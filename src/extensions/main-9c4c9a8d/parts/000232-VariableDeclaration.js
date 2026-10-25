const FullSelfDrivingActiveAgent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FullSelfDrivingActiveAgent", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pull_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_full_self_driving_pb_js__WEBPACK_IMPORTED_MODULE_11__.FullSelfDrivingMode)
    }, {
      no: 7,
      name: "owner_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "owner_display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "owner_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "mergeable_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "is_mergeable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "visible_findings_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 13,
      name: "latest_status_update",
      kind: "message",
      T: FullSelfDrivingStatusUpdate,
      opt: true
    }, {
      no: 14,
      name: "pr_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FullSelfDrivingStatusUpdate
     */
    const FullSelfDrivingStatusUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FullSelfDrivingStatusUpdate", () => [{
      no: 1,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "loading_messages",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "updated_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }]);

    /**
     * @generated from message aiserver.v1.ListFullSelfDrivingActiveAgentsRequest
     */
    const ListFullSelfDrivingActiveAgentsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingActiveAgentsRequest", () => [{
      no: 1,
      name: "search_query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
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
      name: "archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "status_visual",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListFullSelfDrivingActiveAgentsResponse
     */
    const ListFullSelfDrivingActiveAgentsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingActiveAgentsResponse", () => [{
      no: 1,
      name: "agents",
      kind: "message",
      T: FullSelfDrivingActiveAgent,
      repeated: true
    }, {
      no: 2,
      name: "total_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListFullSelfDrivingTeamActiveAgentsRequest
     */
    const ListFullSelfDrivingTeamActiveAgentsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingTeamActiveAgentsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "search_query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListFullSelfDrivingTeamActiveAgentsResponse
     */
    const ListFullSelfDrivingTeamActiveAgentsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingTeamActiveAgentsResponse", () => [{
      no: 1,
      name: "agents",
      kind: "message",
      T: FullSelfDrivingActiveAgent,
      repeated: true
    }, {
      no: 2,
      name: "total_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateFullSelfDrivingPrConfigRequest
     */
    const UpdateFullSelfDrivingPrConfigRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateFullSelfDrivingPrConfigRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_full_self_driving_pb_js__WEBPACK_IMPORTED_MODULE_11__.FullSelfDrivingMode),
      opt: true
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateFullSelfDrivingPrConfigResponse
     */
    const UpdateFullSelfDrivingPrConfigResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateFullSelfDrivingPrConfigResponse", () => [{
      no: 1,
      name: "agent",
      kind: "message",
      T: FullSelfDrivingActiveAgent
    }]);

    /**
     * @generated from message aiserver.v1.GetBugBotProUserSettingsRequest
     */
    const GetBugBotProUserSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugBotProUserSettingsRequest", []);

    /**
     * @generated from message aiserver.v1.GetBugBotProUserSettingsResponse
     */
    const GetBugBotProUserSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBugBotProUserSettingsResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "bugbot_was_enabled_in_this_billing_cycle",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "bugbot_usage_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotUsageTier)
    }, {
      no: 4,
      name: "bugbot_billing_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotBillingMode)
    }, {
      no: 5,
      name: "can_migrate_to_usage_based",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "seat_license_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "bugbot_usage_based_on_enable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "bugbot_migration_credit_already_granted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBugBotProUserSettingsRequest
     */
    const UpdateBugBotProUserSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBugBotProUserSettingsRequest", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBugBotProUserSettingsResponse
     */
    const UpdateBugBotProUserSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBugBotProUserSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.MigrateBugBotProUserToUsageBasedBillingRequest
     */
    const MigrateBugBotProUserToUsageBasedBillingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MigrateBugBotProUserToUsageBasedBillingRequest", () => [{
      no: 1,
      name: "keep_high_effort_default",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.MigrateBugBotProUserToUsageBasedBillingResponse
     */
    const MigrateBugBotProUserToUsageBasedBillingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MigrateBugBotProUserToUsageBasedBillingResponse", []);

    /**
     * @generated from message aiserver.v1.GetGlassEarlyPreviewEnrollmentRequest
     */
    const GetGlassEarlyPreviewEnrollmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGlassEarlyPreviewEnrollmentRequest", []);

    /**
     * @generated from message aiserver.v1.GetGlassEarlyPreviewEnrollmentResponse
     */
    const GetGlassEarlyPreviewEnrollmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGlassEarlyPreviewEnrollmentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "enterprise_glass_self_enroll_eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "glass_access_granted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EnrollInGlassEarlyPreviewRequest
     */
    const EnrollInGlassEarlyPreviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnrollInGlassEarlyPreviewRequest", []);

    /**
     * @generated from message aiserver.v1.EnrollInGlassEarlyPreviewResponse
     */
    const EnrollInGlassEarlyPreviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnrollInGlassEarlyPreviewResponse", []);

    /**
     * @generated from message aiserver.v1.UnenrollFromGlassEarlyPreviewRequest
     */
    const UnenrollFromGlassEarlyPreviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnenrollFromGlassEarlyPreviewRequest", []);

    /**
     * @generated from message aiserver.v1.UnenrollFromGlassEarlyPreviewResponse
     */
    const UnenrollFromGlassEarlyPreviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnenrollFromGlassEarlyPreviewResponse", []);

    /**
     * @generated from message aiserver.v1.RecordBugbotDeeplinkEventRequest
     */
    const RecordBugbotDeeplinkEventRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RecordBugbotDeeplinkEventRequest", () => [{
      no: 1,
      name: "bug_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "event",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RecordBugbotDeeplinkEventRequest_BugbotDeeplinkEvent)
    }, {
      no: 3,
      name: "comment_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.RecordBugbotDeeplinkEventRequest.BugbotDeeplinkEvent
     */
    const RecordBugbotDeeplinkEventRequest_BugbotDeeplinkEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RecordBugbotDeeplinkEventRequest.BugbotDeeplinkEvent", [{
      no: 0,
      name: "BUGBOT_DEEPLINK_EVENT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BUGBOT_DEEPLINK_EVENT_CLICKED",
      localName: "CLICKED"
    }, {
      no: 2,
      name: "BUGBOT_DEEPLINK_EVENT_HANDLED_DIALOG_SHOWN",
      localName: "HANDLED_DIALOG_SHOWN"
    }, {
      no: 3,
      name: "BUGBOT_DEEPLINK_EVENT_HANDLED_CHAT_CREATED",
      localName: "HANDLED_CHAT_CREATED"
    }, {
      no: 4,
      name: "BUGBOT_DEEPLINK_EVENT_ERROR",
      localName: "ERROR"
    }, {
      no: 5,
      name: "BUGBOT_DEEPLINK_EVENT_HANDLED_FIX_IN_WEB",
      localName: "HANDLED_FIX_IN_WEB"
    }]);

    /**
     * @generated from message aiserver.v1.RecordBugbotDeeplinkEventResponse
     */
    const RecordBugbotDeeplinkEventResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RecordBugbotDeeplinkEventResponse", []);

    /**
     * @generated from message aiserver.v1.GetFilteredUsageEventsRequest
     */
    const GetFilteredUsageEventsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetFilteredUsageEventsRequest", () => [{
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
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "cloud_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "automation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "automation_managed_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "client_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetFilteredUsageEventsResponse
     */
    const GetFilteredUsageEventsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetFilteredUsageEventsResponse", () => [{
      no: 1,
      name: "usage_events",
      kind: "message",
      T: _usage_pb_js__WEBPACK_IMPORTED_MODULE_6__.UsageEvent,
      repeated: true
    }, {
      no: 2,
      name: "total_usage_events_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "usage_events_display",
      kind: "message",
      T: _usage_pb_js__WEBPACK_IMPORTED_MODULE_6__.UsageEventDisplay,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetAggregatedUsageEventsRequest
     */
    const GetAggregatedUsageEventsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAggregatedUsageEventsRequest", () => [{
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
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetAggregatedUsageEventsResponse
     */
    const GetAggregatedUsageEventsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAggregatedUsageEventsResponse", () => [{
      no: 1,
      name: "aggregations",
      kind: "message",
      T: GetAggregatedUsageEventsResponse_ModelUsageAggregation,
      repeated: true
    }, {
      no: 2,
      name: "total_input_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "total_output_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "total_cache_write_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "total_cache_read_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "total_cost_cents",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 7,
      name: "percent_of_burst_used",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 8,
      name: "total_request_cost",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetAggregatedUsageEventsResponse.ModelUsageAggregation
     */
    const GetAggregatedUsageEventsResponse_ModelUsageAggregation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAggregatedUsageEventsResponse.ModelUsageAggregation", () => [{
      no: 1,
      name: "model_intent",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "input_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "output_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "cache_write_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "cache_read_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "total_cents",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 7,
      name: "request_cost",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 8,
      name: "tier",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "GetAggregatedUsageEventsResponse_ModelUsageAggregation"
    });

    /**
     * @generated from message aiserver.v1.GetAuditLogsRequest
     */
    const GetAuditLogsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAuditLogsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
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
      name: "event_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "search",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "application_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetAuditLogsResponse
     */
    const GetAuditLogsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAuditLogsResponse", () => [{
      no: 1,
      name: "events",
      kind: "message",
      T: AuditLogEvent,
      repeated: true
    }, {
      no: 2,
      name: "total_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * One completed data-export archive belonging to a team. `task_handle` is the
     * export run's opaque id and the only thing a client ever sends back: the
     * server rebuilds the S3 key from it, so no client-supplied path reaches S3.
     *
     * @generated from message aiserver.v1.TeamDataExportArchive
     */
    const TeamDataExportArchive = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamDataExportArchive", () => [{
      no: 1,
      name: "task_handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "size_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamDataExportsRequest
     */
    const ListTeamDataExportsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamDataExportsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamDataExportsResponse
     */
    const ListTeamDataExportsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamDataExportsResponse", () => [{
      no: 1,
      name: "archives",
      kind: "message",
      T: TeamDataExportArchive,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamDataExportDownloadUrlRequest
     */
    const CreateTeamDataExportDownloadUrlRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamDataExportDownloadUrlRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "task_handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamDataExportDownloadUrlResponse
     */
    const CreateTeamDataExportDownloadUrlResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamDataExportDownloadUrlResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationAuditLogsRequest
     */
    const GetOrganizationAuditLogsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationAuditLogsRequest", () => [{
      no: 1,
      name: "organization_id",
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
      name: "event_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "search",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "application_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationAuditLogsResponse
     */
    const GetOrganizationAuditLogsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationAuditLogsResponse", () => [{
      no: 1,
      name: "events",
      kind: "message",
      T: AuditLogEvent,
      repeated: true
    }, {
      no: 2,
      name: "total_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.AuditLogEvent
     */
    const AuditLogEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AuditLogEvent", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "event_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "timestamp",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "ghost_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "ip_address",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "user_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 11,
      name: "event_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "event_data",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 13,
      name: "org_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 14,
      name: "application_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Request message for revoking a previously created invite link. The client should supply the invite code (the `code` query parameter value in the invite URL).
     *
     * @generated from message aiserver.v1.RevokeTeamInviteLinkRequest
     */
    const RevokeTeamInviteLinkRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeTeamInviteLinkRequest", () => [{
      no: 1,
      name: "invite_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Empty success response for RevokeTeamInviteLink.
     *
     * @generated from message aiserver.v1.RevokeTeamInviteLinkResponse
     */
    const RevokeTeamInviteLinkResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeTeamInviteLinkResponse", []);

    /**
     * Request message for listing all active invite links for a team
     *
     * @generated from message aiserver.v1.ListTeamInviteLinksRequest
     */
    const ListTeamInviteLinksRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamInviteLinksRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * A single invite link entry with its expiration timestamp (unix ms)
     *
     * @generated from message aiserver.v1.InviteLinkInfo
     */
    const InviteLinkInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InviteLinkInfo", () => [{
      no: 1,
      name: "invite_link",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "valid_until",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * Response message containing all active invite links for a team
     *
     * @generated from message aiserver.v1.ListTeamInviteLinksResponse
     */
    const ListTeamInviteLinksResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamInviteLinksResponse", () => [{
      no: 1,
      name: "invite_links",
      kind: "message",
      T: InviteLinkInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.TeamPendingInvite
     */
    const TeamPendingInvite = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamPendingInvite", () => [{
      no: 1,
      name: "invite_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRole)
    }, {
      no: 4,
      name: "billing_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMemberBillingTier),
      opt: true
    }, {
      no: 5,
      name: "invited_by_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 7,
      name: "expires_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 8,
      name: "purchase_state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamPendingInvitePurchaseState)
    }, {
      no: 9,
      name: "purchase_attempt",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "can_resend",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "recipient_joined",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "merged_seat_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MergedTeamSeatTier),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamPendingInvitesRequest
     */
    const ListTeamPendingInvitesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamPendingInvitesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamPendingInvitesResponse
     */
    const ListTeamPendingInvitesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamPendingInvitesResponse", () => [{
      no: 1,
      name: "invites",
      kind: "message",
      T: TeamPendingInvite,
      repeated: true
    }, {
      no: 2,
      name: "membership_managed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.RevokeTeamPendingInviteRequest
     */
    const RevokeTeamPendingInviteRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeTeamPendingInviteRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "invite_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RevokeTeamPendingInviteResponse
     */
    const RevokeTeamPendingInviteResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeTeamPendingInviteResponse", []);

    /**
     * @generated from message aiserver.v1.ResendTeamPendingInviteRequest
     */
    const ResendTeamPendingInviteRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResendTeamPendingInviteRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "invite_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ResendTeamPendingInviteResponse
     */
    const ResendTeamPendingInviteResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResendTeamPendingInviteResponse", () => [{
      no: 1,
      name: "expires_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * Request to update a user's display name
     *
     * @generated from message aiserver.v1.UpdateUserNameRequest
     */
    const UpdateUserNameRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserNameRequest", () => [{
      no: 1,
      name: "first_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "last_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Response for updating a user's display name
     *
     * @generated from message aiserver.v1.UpdateUserNameResponse
     */
    const UpdateUserNameResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserNameResponse", []);

    /**
     * @generated from message aiserver.v1.UploadUserProfilePictureRequest
     */
    const UploadUserProfilePictureRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UploadUserProfilePictureRequest", () => [{
      no: 1,
      name: "content_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "bytes",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * @generated from message aiserver.v1.UploadUserProfilePictureResponse
     */
    const UploadUserProfilePictureResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UploadUserProfilePictureResponse", () => [{
      no: 1,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);