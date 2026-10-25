const ResetTeamInferenceHookBreakerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResetTeamInferenceHookBreakerRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ResetTeamInferenceHookBreakerResponse
     */
    const ResetTeamInferenceHookBreakerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResetTeamInferenceHookBreakerResponse", () => [{
      no: 1,
      name: "config",
      kind: "message",
      T: TeamInferenceHookConfig
    }]);

    /**
     * @generated from message aiserver.v1.GetBugbotMergedPrScanSummaryRequest
     */
    const GetBugbotMergedPrScanSummaryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotMergedPrScanSummaryRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetBugbotMergedPrScanSummaryResponse
     */
    const GetBugbotMergedPrScanSummaryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotMergedPrScanSummaryResponse", () => [{
      no: 1,
      name: "has_scan",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "scanned_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "window_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "prs_sampled",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "prs_with_findings",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "bugs_found",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "findings",
      kind: "message",
      T: GetBugbotMergedPrScanSummaryResponse_Finding,
      repeated: true
    }, {
      no: 8,
      name: "total_merged_prs",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetBugbotMergedPrScanSummaryResponse.Finding
     */
    const GetBugbotMergedPrScanSummaryResponse_Finding = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotMergedPrScanSummaryResponse.Finding", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "severity",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "category",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "repo_owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "repo_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "pr_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "file",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 10,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 11,
      name: "code_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 12,
      name: "installation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 13,
      name: "repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 14,
      name: "pr_merged_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 15,
      name: "pr_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 16,
      name: "diff_hunk",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "GetBugbotMergedPrScanSummaryResponse_Finding"
    });

    /**
     * @generated from message aiserver.v1.BugbotModePrompt
     */
    const BugbotModePrompt = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugbotModePrompt", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "sort_order",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetBugbotModeRequest
     */
    const GetBugbotModeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotModeRequest", []);

    /**
     * @generated from message aiserver.v1.GetBugbotModeResponse
     */
    const GetBugbotModeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugbotModeResponse", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotMode)
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: BugbotModePrompt,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBugbotModeRequest
     */
    const UpdateBugbotModeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBugbotModeRequest", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotMode)
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: BugbotModePrompt,
      repeated: true
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBugbotModeResponse
     */
    const UpdateBugbotModeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBugbotModeResponse", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotMode)
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: BugbotModePrompt,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBugBotProUserModeRequest
     */
    const GetBugBotProUserModeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugBotProUserModeRequest", []);

    /**
     * @generated from message aiserver.v1.GetBugBotProUserModeResponse
     */
    const GetBugBotProUserModeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugBotProUserModeResponse", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotMode)
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: BugbotModePrompt,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBugBotProUserModeRequest
     */
    const UpdateBugBotProUserModeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBugBotProUserModeRequest", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotMode)
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: BugbotModePrompt,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBugBotProUserModeResponse
     */
    const UpdateBugBotProUserModeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBugBotProUserModeResponse", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotMode)
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: BugbotModePrompt,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RevokeBugBotLicensesRequest
     */
    const RevokeBugBotLicensesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeBugBotLicensesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "new_num_licenses",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RevokeBugBotLicensesResponse
     */
    const RevokeBugBotLicensesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeBugBotLicensesResponse", []);

    /**
     * @generated from message aiserver.v1.RevokeUserBugbotLicenseRequest
     */
    const RevokeUserBugbotLicenseRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeUserBugbotLicenseRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "github_user_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RevokeUserBugbotLicenseResponse
     */
    const RevokeUserBugbotLicenseResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeUserBugbotLicenseResponse", []);

    /**
     * @generated from message aiserver.v1.RedeemGiftCodeRequest
     */
    const RedeemGiftCodeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RedeemGiftCodeRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RedeemGiftCodeResponse
     */
    const RedeemGiftCodeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RedeemGiftCodeResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "credit_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "currency",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetEventCodeInfoRequest
     */
    const GetEventCodeInfoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEventCodeInfoRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetEventCodeInfoResponse
     */
    const GetEventCodeInfoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEventCodeInfoResponse", () => [{
      no: 1,
      name: "found",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "event_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "credit_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "claim_state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EventCodeClaimState)
    }, {
      no: 5,
      name: "claim_starts_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "claim_ends_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "credit_ttl_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "credit_destination",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EventCodeCreditDestination)
    }]);

    /**
     * @generated from message aiserver.v1.RedeemEventCodeRequest
     */
    const RedeemEventCodeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RedeemEventCodeRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Clients derive user-facing copy from claim_state, already_claimed, and success.
     *
     * @generated from message aiserver.v1.RedeemEventCodeResponse
     */
    const RedeemEventCodeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RedeemEventCodeResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "claim_state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EventCodeClaimState)
    }, {
      no: 3,
      name: "already_claimed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "credit_cents",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "grant_expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "credit_destination",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EventCodeCreditDestination)
    }]);

    /**
     * @generated from message aiserver.v1.GetActiveOffboardingBannerRequest
     */
    const GetActiveOffboardingBannerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetActiveOffboardingBannerRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetActiveOffboardingBannerResponse
     */
    const GetActiveOffboardingBannerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetActiveOffboardingBannerResponse", () => [{
      no: 1,
      name: "has_banner",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "banner",
      kind: "message",
      T: OffboardingBanner,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.OffboardingBanner
     */
    const OffboardingBanner = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OffboardingBanner", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "severity",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "message_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "countdown_date_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "dismissible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "flow_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "phase_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "action_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ClientActionRequest
     */
    const ClientActionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClientActionRequest", () => [{
      no: 1,
      name: "action",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "args",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }]);

    /**
     * @generated from message aiserver.v1.ClientActionResponse
     */
    const ClientActionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClientActionResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "info_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "open_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "confirmation",
      kind: "message",
      T: ClientActionConfirmation,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ClientActionConfirmation
     */
    const ClientActionConfirmation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClientActionConfirmation", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "confirm_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "action",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_7__.DashboardAction
    }]);

    /**
     * @generated from message aiserver.v1.Rule
     */
    const Rule = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Rule", () => [{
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
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "globs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "is_active",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "is_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "agent_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRuleAgentType)
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamRulesRequest
     */
    const GetTeamRulesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamRulesRequest", () => [{
      no: 1,
      name: "active_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "include_member_group_rules",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamRulesResponse
     */
    const GetTeamRulesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamRulesResponse", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: Rule,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamRuleRequest
     */
    const CreateTeamRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamRuleRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "globs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "is_active",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "is_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "agent_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRuleAgentType)
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamRuleResponse
     */
    const CreateTeamRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: Rule
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamRuleRequest
     */
    const UpdateTeamRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamRuleRequest", () => [{
      no: 1,
      name: "rule_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "globs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "is_active",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "is_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "agent_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRuleAgentType),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamRuleResponse
     */
    const UpdateTeamRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: Rule
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamRuleRequest
     */
    const DeleteTeamRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamRuleRequest", () => [{
      no: 1,
      name: "rule_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamRuleResponse
     */
    const DeleteTeamRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamRuleResponse", []);

    /**
     * GROUP-owned Grok Bot rules ("Group Rules" on the group detail Grok Bot tab).
     * Additive on top of the team's rules for the group's members; Sand surface
     * only. Gate `grok_bot_group_settings`; writes require team.groups.manage.
     *
     * @generated from message aiserver.v1.GetTeamGroupRulesRequest
     */
    const GetTeamGroupRulesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupRulesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "active_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupRulesResponse
     */
    const GetTeamGroupRulesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupRulesResponse", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: Rule,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamGroupRuleRequest
     */
    const CreateTeamGroupRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamGroupRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "globs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "is_active",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "is_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "agent_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRuleAgentType)
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamGroupRuleResponse
     */
    const CreateTeamGroupRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamGroupRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: Rule
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupRuleRequest
     */
    const UpdateTeamGroupRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "rule_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "globs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "is_active",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "is_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "agent_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRuleAgentType),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupRuleResponse
     */
    const UpdateTeamGroupRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: Rule
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamGroupRuleRequest
     */
    const DeleteTeamGroupRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamGroupRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "rule_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamGroupRuleResponse
     */
    const DeleteTeamGroupRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamGroupRuleResponse", []);

    /**
     * @generated from message aiserver.v1.TeamHook
     */
    const TeamHook = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamHook", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "hook_step",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "script_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "operating_systems",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "is_active",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "script_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "hook_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "prompt_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "prompt_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamHooksRequest
     */
    const GetTeamHooksRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamHooksRequest", () => [{
      no: 1,
      name: "active_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamHooksResponse
     */
    const GetTeamHooksResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamHooksResponse", () => [{
      no: 1,
      name: "hooks",
      kind: "message",
      T: TeamHook,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamHookRequest
     */
    const CreateTeamHookRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamHookRequest", () => [{
      no: 1,
      name: "hook_step",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "script_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "operating_systems",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "is_active",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "script_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "hook_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "prompt_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "prompt_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamHookResponse
     */
    const CreateTeamHookResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamHookResponse", () => [{
      no: 1,
      name: "hook",
      kind: "message",
      T: TeamHook
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamHookRequest
     */
    const UpdateTeamHookRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamHookRequest", () => [{
      no: 1,
      name: "hook_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "script_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "operating_systems",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "is_active",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "script_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "hook_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "prompt_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "prompt_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamHookResponse
     */
    const UpdateTeamHookResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamHookResponse", () => [{
      no: 1,
      name: "hook",
      kind: "message",
      T: TeamHook
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamHookRequest
     */
    const DeleteTeamHookRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamHookRequest", () => [{
      no: 1,
      name: "hook_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamHookResponse
     */
    const DeleteTeamHookResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamHookResponse", []);

    /**
     * @generated from message aiserver.v1.TeamCommand
     */
    const TeamCommand = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamCommand", () => [{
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
      name: "content",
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
      name: "is_active",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);