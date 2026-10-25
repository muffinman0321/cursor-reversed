const UpdateSlackUserSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSlackUserSettingsRequest", () => [{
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
      name: "open_pr_by_default",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "use_github_app_for_auto_draft_prs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "ci_failure_followup_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "branch_prefix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "default_model_selection",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentModelSelection,
      opt: true
    }, {
      no: 10,
      name: "default_environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSlackUserSettingsResponse
     */
    const UpdateSlackUserSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSlackUserSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.SlackRepoRoutingRule
     */
    const SlackRepoRoutingRule = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SlackRepoRoutingRule", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "is_team_rule",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "target_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SlackRoutingRuleTargetType)
    }, {
      no: 6,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetSlackRepoRoutingRulesRequest
     */
    const GetSlackRepoRoutingRulesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSlackRepoRoutingRulesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetSlackRepoRoutingRulesResponse
     */
    const GetSlackRepoRoutingRulesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSlackRepoRoutingRulesResponse", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: SlackRepoRoutingRule,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateSlackRepoRoutingRuleRequest
     */
    const CreateSlackRepoRoutingRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateSlackRepoRoutingRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "target_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SlackRoutingRuleTargetType)
    }, {
      no: 5,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateSlackRepoRoutingRuleResponse
     */
    const CreateSlackRepoRoutingRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateSlackRepoRoutingRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: SlackRepoRoutingRule
    }]);

    /**
     * @generated from message aiserver.v1.DeleteSlackRepoRoutingRuleRequest
     */
    const DeleteSlackRepoRoutingRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteSlackRepoRoutingRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "rule_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteSlackRepoRoutingRuleResponse
     */
    const DeleteSlackRepoRoutingRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteSlackRepoRoutingRuleResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateSlackRepoRoutingRuleRequest
     */
    const UpdateSlackRepoRoutingRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSlackRepoRoutingRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "rule_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "target_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SlackRoutingRuleTargetType)
    }, {
      no: 6,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateSlackRepoRoutingRuleResponse
     */
    const UpdateSlackRepoRoutingRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateSlackRepoRoutingRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: SlackRepoRoutingRule
    }]);

    /**
     * A per-user default-worker rule: Slack @Cursor launches targeting `repo`
     * pin to the My Machines worker named `worker_name` unless the mention
     * carries explicit routing options. Rules are user-scoped only.
     *
     * @generated from message aiserver.v1.SlackDefaultWorkerRule
     */
    const SlackDefaultWorkerRule = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SlackDefaultWorkerRule", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "worker_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetSlackDefaultWorkerRulesRequest
     */
    const GetSlackDefaultWorkerRulesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSlackDefaultWorkerRulesRequest", []);

    /**
     * @generated from message aiserver.v1.GetSlackDefaultWorkerRulesResponse
     */
    const GetSlackDefaultWorkerRulesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSlackDefaultWorkerRulesResponse", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: SlackDefaultWorkerRule,
      repeated: true
    }]);

    /**
     * Upserts by (user, repo); the server normalizes/validates the repo.
     *
     * @generated from message aiserver.v1.SetSlackDefaultWorkerRuleRequest
     */
    const SetSlackDefaultWorkerRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetSlackDefaultWorkerRuleRequest", () => [{
      no: 1,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "worker_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetSlackDefaultWorkerRuleResponse
     */
    const SetSlackDefaultWorkerRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetSlackDefaultWorkerRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: SlackDefaultWorkerRule
    }]);

    /**
     * @generated from message aiserver.v1.DeleteSlackDefaultWorkerRuleRequest
     */
    const DeleteSlackDefaultWorkerRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteSlackDefaultWorkerRuleRequest", () => [{
      no: 1,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteSlackDefaultWorkerRuleResponse
     */
    const DeleteSlackDefaultWorkerRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteSlackDefaultWorkerRuleResponse", []);

    /**
     * @generated from message aiserver.v1.IsOnNewPricingRequest
     */
    const IsOnNewPricingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsOnNewPricingRequest", []);

    /**
     * @generated from message aiserver.v1.IsOnNewPricingResponse
     */
    const IsOnNewPricingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsOnNewPricingResponse", () => [{
      no: 1,
      name: "is_on_new_pricing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "is_opted_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "has_auto_spillover",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "dashboard_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "has_tiered_self_serve_team_spillover",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Slackbot Auth Conversion Funnel Logging
     *
     * @generated from message aiserver.v1.LogSlackbotAuthConversionFunnelRequest
     */
    const LogSlackbotAuthConversionFunnelRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LogSlackbotAuthConversionFunnelRequest", () => [{
      no: 1,
      name: "checkpoints",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 8 /* ScalarType.BOOL */
      }
    }, {
      no: 2,
      name: "privacy_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_privacy_mode_pb_js__WEBPACK_IMPORTED_MODULE_2__.PrivacyMode),
      opt: true
    }, {
      no: 3,
      name: "is_team_admin",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "is_loading",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "is_privacy_mode_loading",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "is_github_loading",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "is_usage_pricing_loading",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "triggered_by_github_connect",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "scm_provider",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.LogSlackbotAuthConversionFunnelResponse
     */
    const LogSlackbotAuthConversionFunnelResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LogSlackbotAuthConversionFunnelResponse", []);

    /**
     * Log Clicked Connect Slack
     *
     * @generated from message aiserver.v1.LogClickedConnectSlackRequest
     */
    const LogClickedConnectSlackRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LogClickedConnectSlackRequest", () => [{
      no: 1,
      name: "origin",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LogClickedConnectSlackRequest_Origin)
    }, {
      no: 2,
      name: "skip_setup_flow",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from enum aiserver.v1.LogClickedConnectSlackRequest.Origin
     */
    const LogClickedConnectSlackRequest_Origin = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LogClickedConnectSlackRequest.Origin", [{
      no: 0,
      name: "ORIGIN_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ORIGIN_APP",
      localName: "APP"
    }, {
      no: 2,
      name: "ORIGIN_WEBSITE",
      localName: "WEBSITE"
    }, {
      no: 3,
      name: "ORIGIN_SLACK",
      localName: "SLACK"
    }, {
      no: 4,
      name: "ORIGIN_PUBLIC_URL",
      localName: "PUBLIC_URL"
    }]);

    /**
     * @generated from message aiserver.v1.LogClickedConnectSlackResponse
     */
    const LogClickedConnectSlackResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LogClickedConnectSlackResponse", []);

    /**
     * Check if the current user has access to user API keys
     *
     * @generated from message aiserver.v1.CheckUserApiKeyAccessRequest
     */
    const CheckUserApiKeyAccessRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckUserApiKeyAccessRequest", []);

    /**
     * @generated from message aiserver.v1.CheckUserApiKeyAccessResponse
     */
    const CheckUserApiKeyAccessResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckUserApiKeyAccessResponse", () => [{
      no: 1,
      name: "has_access",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.IsAllowedFreeTrialUsageRequest
     */
    const IsAllowedFreeTrialUsageRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsAllowedFreeTrialUsageRequest", []);

    /**
     * @generated from message aiserver.v1.IsAllowedFreeTrialUsageResponse
     */
    const IsAllowedFreeTrialUsageResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsAllowedFreeTrialUsageResponse", () => [{
      no: 1,
      name: "is_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.IsNextSetupRunFreeRequest
     */
    const IsNextSetupRunFreeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsNextSetupRunFreeRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.IsNextSetupRunFreeResponse
     */
    const IsNextSetupRunFreeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsNextSetupRunFreeResponse", () => [{
      no: 1,
      name: "is_free",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "remaining_runs",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "is_promotion_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "are_followups_free",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "remaining_followups",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 6,
      name: "is_current_run_free",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.DirectoryGroup
     */
    const DirectoryGroup = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DirectoryGroup", () => [{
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
      name: "member_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "hard_limit_per_user_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "auto_run_controls",
      kind: "message",
      T: AutoRunControls
    }, {
      no: 6,
      name: "external_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "per_user_monthly_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "allowed_mcp_configuration",
      kind: "message",
      T: AllowedMCPConfiguration
    }, {
      no: 9,
      name: "canonical_group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetDirectoryGroupsRequest
     */
    const GetDirectoryGroupsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDirectoryGroupsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "unmigrated_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetDirectoryGroupsResponse
     */
    const GetDirectoryGroupsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDirectoryGroupsResponse", () => [{
      no: 1,
      name: "directory_groups",
      kind: "message",
      T: DirectoryGroup,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateDirectoryGroupSettingsRequest
     */
    const UpdateDirectoryGroupSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateDirectoryGroupSettingsRequest", () => [{
      no: 1,
      name: "directory_group_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "hard_limit_per_user_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "per_user_monthly_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "auto_run_controls",
      kind: "message",
      T: AutoRunControls
    }, {
      no: 5,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "allowed_mcp_configuration",
      kind: "message",
      T: AllowedMCPConfiguration,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateDirectoryGroupSettingsResponse
     */
    const UpdateDirectoryGroupSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateDirectoryGroupSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.DailySpendPoint
     */
    const DailySpendPoint = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DailySpendPoint", () => [{
      no: 1,
      name: "day",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetDailySpendByCategoryRequest
     */
    const GetDailySpendByCategoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDailySpendByCategoryRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "period_start_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "period_end_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "group_by",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SpendGroupByCategory)
    }, {
      no: 6,
      name: "spend_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SpendType),
      opt: true
    }, {
      no: 7,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "cloud_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "automation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "automation_managed_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "client_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "products",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 13,
      name: "include_credit_usage",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DailySpendByCategory
     */
    const DailySpendByCategory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DailySpendByCategory", () => [{
      no: 1,
      name: "day",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "category",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "total_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetDailySpendByCategoryResponse
     */
    const GetDailySpendByCategoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDailySpendByCategoryResponse", () => [{
      no: 1,
      name: "daily_spend",
      kind: "message",
      T: DailySpendByCategory,
      repeated: true
    }, {
      no: 2,
      name: "categories",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "effective_limit_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrgDailySpendByCategoryRequest
     */
    const GetOrgDailySpendByCategoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrgDailySpendByCategoryRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "period_start_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "period_end_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "group_by",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SpendGroupByCategory)
    }, {
      no: 5,
      name: "spend_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SpendType),
      opt: true
    }, {
      no: 6,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "cloud_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "automation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "automation_managed_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "client_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "products",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 13,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.Group
     */
    const Group = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Group", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "directory_group_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "member_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "updated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 8,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GroupType)
    }, {
      no: 9,
      name: "members",
      kind: "message",
      T: GroupMember,
      repeated: true
    }, {
      no: 10,
      name: "spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "directory_group_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "former_members",
      kind: "message",
      T: GroupMember,
      repeated: true
    }, {
      no: 13,
      name: "daily_spend",
      kind: "message",
      T: DailySpendPoint,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GroupMember
     */
    const GroupMember = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GroupMember", () => [{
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
      name: "joined_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "left_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 7,
      name: "effective_per_user_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ServiceAccountSpendInfo
     */
    const ServiceAccountSpendInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ServiceAccountSpendInfo", () => [{
      no: 1,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "service_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "daily_spend",
      kind: "message",
      T: DailySpendPoint,
      repeated: true
    }, {
      no: 6,
      name: "creator_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGroupsRequest
     */
    const GetGroupsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGroupsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GroupType),
      opt: true
    }, {
      no: 3,
      name: "reference_date",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGroupsResponse
     */
    const GetGroupsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGroupsResponse", () => [{
      no: 1,
      name: "groups",
      kind: "message",
      T: Group,
      repeated: true
    }, {
      no: 2,
      name: "unassigned_members",
      kind: "message",
      T: GroupMember,
      repeated: true
    }, {
      no: 3,
      name: "unassigned_group",
      kind: "message",
      T: Group,
      opt: true
    }, {
      no: 4,
      name: "cycle_start",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "cycle_end",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 6,
      name: "team_daily_spend",
      kind: "message",
      T: DailySpendPoint,
      repeated: true
    }, {
      no: 7,
      name: "service_accounts",
      kind: "message",
      T: ServiceAccountSpendInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGroupMembersRequest
     */
    const GetGroupMembersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGroupMembersRequest", () => [{
      no: 1,
      name: "group_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GroupType),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGroupMembersResponse
     */
    const GetGroupMembersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGroupMembersResponse", () => [{
      no: 1,
      name: "members",
      kind: "message",
      T: GroupMember,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateGroupRequest
     */
    const CreateGroupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateGroupRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "directory_group_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GroupType),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateGroupResponse
     */
    const CreateGroupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: Group
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGroupRequest
     */
    const UpdateGroupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGroupRequest", () => [{
      no: 1,
      name: "group_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GroupType),
      opt: true
    }, {
      no: 5,
      name: "directory_group_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGroupResponse
     */
    const UpdateGroupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: Group
    }]);

    /**
     * @generated from message aiserver.v1.DeleteGroupRequest
     */
    const DeleteGroupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteGroupRequest", () => [{
      no: 1,
      name: "group_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GroupType),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DeleteGroupResponse
     */
    const DeleteGroupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteGroupResponse", []);