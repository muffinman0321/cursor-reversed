const GetTeamBugbotSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamBugbotSettingsResponse", () => [{
      no: 1,
      name: "bugbot_licenses_hard_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "bugbot_plan_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "current_cycle_unique_users",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "bugbot_license_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "allowlist_config",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AllowlistConfig)
    }, {
      no: 7,
      name: "bugbot_was_enabled_in_this_billing_cycle",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "license_usage",
      kind: "message",
      T: BugbotLicenseUsage,
      repeated: true
    }, {
      no: 9,
      name: "bugbot_usage_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotUsageTier)
    }, {
      no: 10,
      name: "bugbot_globally_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "mcp_server_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 12,
      name: "bugbot_billing_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugbotBillingMode)
    }, {
      no: 13,
      name: "bugbot_usage_based_on_enable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "can_migrate_to_usage_based",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 15,
      name: "seat_license_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 16,
      name: "bugbot_migration_credit_already_granted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 17,
      name: "is_incremental_review_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 18,
      name: "merged_pr_scan_opted_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamBugbotSettingsRequest
     */
    const UpdateTeamBugbotSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamBugbotSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "bugbot_licenses_hard_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "bugbot_plan_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "allowlist_config",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AllowlistConfig),
      opt: true
    }, {
      no: 6,
      name: "bugbot_globally_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "mcp_server_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 8,
      name: "is_incremental_review_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "merged_pr_scan_opt_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "apply_onboarding_high_effort_learning_defaults",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamBugbotSettingsResponse
     */
    const UpdateTeamBugbotSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamBugbotSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.MigrateTeamBugbotToUsageBasedBillingRequest
     */
    const MigrateTeamBugbotToUsageBasedBillingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MigrateTeamBugbotToUsageBasedBillingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "keep_high_effort_default",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.MigrateTeamBugbotToUsageBasedBillingResponse
     */
    const MigrateTeamBugbotToUsageBasedBillingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MigrateTeamBugbotToUsageBasedBillingResponse", []);

    /**
     * Write-only credential header map. Wrapped in a message (rather than a bare
     * map field) so update requests get presence semantics: absent = leave stored
     * credentials unchanged, present with empty `values` = clear stored
     * credentials, present with entries = replace them wholesale.
     *
     * @generated from message aiserver.v1.TeamCustomerTelemetryDestinationHeaders
     */
    const TeamCustomerTelemetryDestinationHeaders = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamCustomerTelemetryDestinationHeaders", () => [{
      no: 1,
      name: "values",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }]);

    /**
     * One per-event-family override list for create/update, wrapped for
     * presence semantics mirroring the headers pattern: absent = default
     * (create stores no overrides; update leaves the stored list unchanged).
     * Present with empty `ids` clears the override list back to the default
     * posture (nothing overridden).
     *
     * @generated from message aiserver.v1.TeamCustomerTelemetryDestinationFamilyList
     */
    const TeamCustomerTelemetryDestinationFamilyList = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamCustomerTelemetryDestinationFamilyList", () => [{
      no: 1,
      name: "ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * One entry of the server's event-family catalog, derived from the delivery
     * worker's family catalog (customerTelemetryFamilyCatalog.ts). The UI
     * renders family toggles exclusively from this list — never from a
     * hardcoded client-side copy — so new families appear without a client
     * change.
     *
     * @generated from message aiserver.v1.TeamCustomerTelemetryDestinationFamily
     */
    const TeamCustomerTelemetryDestinationFamily = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamCustomerTelemetryDestinationFamily", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "metrics",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "logs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "requires_explicit_enable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Redacted view of one destination. Deliberately has NO field that could
     * carry secret material (header values). Header names are non-secret and are
     * returned so the UI can prefill Replace.
     *
     * @generated from message aiserver.v1.TeamCustomerTelemetryDestination
     */
    const TeamCustomerTelemetryDestination = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamCustomerTelemetryDestination", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamCustomerTelemetryDestinationKind)
    }, {
      no: 3,
      name: "endpoint_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "metrics_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "logs_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "has_credentials",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "activated_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 9,
      name: "created_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 10,
      name: "updated_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 11,
      name: "credential_header_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 12,
      name: "disabled_families",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 13,
      name: "enabled_families",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 14,
      name: "auto_enable_new_families",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 15,
      name: "content_prompts_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 16,
      name: "content_responses_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 17,
      name: "content_tool_io_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamCustomerTelemetryDestinationsRequest
     */
    const GetTeamCustomerTelemetryDestinationsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamCustomerTelemetryDestinationsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamCustomerTelemetryDestinationsResponse
     */
    const GetTeamCustomerTelemetryDestinationsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamCustomerTelemetryDestinationsResponse", () => [{
      no: 1,
      name: "destinations",
      kind: "message",
      T: TeamCustomerTelemetryDestination,
      repeated: true
    }, {
      no: 2,
      name: "available_families",
      kind: "message",
      T: TeamCustomerTelemetryDestinationFamily,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamCustomerTelemetryDestinationRequest
     */
    const CreateTeamCustomerTelemetryDestinationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamCustomerTelemetryDestinationRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "endpoint_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "headers",
      kind: "message",
      T: TeamCustomerTelemetryDestinationHeaders,
      opt: true
    }, {
      no: 4,
      name: "metrics_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "logs_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "disabled_families",
      kind: "message",
      T: TeamCustomerTelemetryDestinationFamilyList,
      opt: true
    }, {
      no: 8,
      name: "enabled_families",
      kind: "message",
      T: TeamCustomerTelemetryDestinationFamilyList,
      opt: true
    }, {
      no: 9,
      name: "auto_enable_new_families",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "content_prompts_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "content_responses_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "content_tool_io_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamCustomerTelemetryDestinationResponse
     */
    const CreateTeamCustomerTelemetryDestinationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamCustomerTelemetryDestinationResponse", () => [{
      no: 1,
      name: "destination",
      kind: "message",
      T: TeamCustomerTelemetryDestination
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamCustomerTelemetryDestinationRequest
     */
    const UpdateTeamCustomerTelemetryDestinationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamCustomerTelemetryDestinationRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "destination_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "endpoint_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "headers",
      kind: "message",
      T: TeamCustomerTelemetryDestinationHeaders,
      opt: true
    }, {
      no: 5,
      name: "metrics_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "logs_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "disabled_families",
      kind: "message",
      T: TeamCustomerTelemetryDestinationFamilyList,
      opt: true
    }, {
      no: 9,
      name: "enabled_families",
      kind: "message",
      T: TeamCustomerTelemetryDestinationFamilyList,
      opt: true
    }, {
      no: 10,
      name: "auto_enable_new_families",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "content_prompts_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "content_responses_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "content_tool_io_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamCustomerTelemetryDestinationResponse
     */
    const UpdateTeamCustomerTelemetryDestinationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamCustomerTelemetryDestinationResponse", () => [{
      no: 1,
      name: "destination",
      kind: "message",
      T: TeamCustomerTelemetryDestination
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamCustomerTelemetryDestinationRequest
     */
    const DeleteTeamCustomerTelemetryDestinationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamCustomerTelemetryDestinationRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "destination_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamCustomerTelemetryDestinationResponse
     */
    const DeleteTeamCustomerTelemetryDestinationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamCustomerTelemetryDestinationResponse", []);

    /**
     * @generated from message aiserver.v1.TestTeamCustomerTelemetryDestinationConnectionRequest
     */
    const TestTeamCustomerTelemetryDestinationConnectionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TestTeamCustomerTelemetryDestinationConnectionRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "endpoint_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "headers",
      kind: "message",
      T: TeamCustomerTelemetryDestinationHeaders,
      opt: true
    }, {
      no: 4,
      name: "signal",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamCustomerTelemetryDestinationTestSignal)
    }]);

    /**
     * @generated from message aiserver.v1.TestTeamCustomerTelemetryDestinationConnectionResponse
     */
    const TestTeamCustomerTelemetryDestinationConnectionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TestTeamCustomerTelemetryDestinationConnectionResponse", () => [{
      no: 1,
      name: "ok",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamCustomerTelemetryDestinationTestOutcome)
    }, {
      no: 3,
      name: "status_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "latency_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * One minute of delivery-outcome counters, rolled up across signals.
     *
     * @generated from message aiserver.v1.TeamCustomerTelemetryDestinationHealthBucket
     */
    const TeamCustomerTelemetryDestinationHealthBucket = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamCustomerTelemetryDestinationHealthBucket", () => [{
      no: 1,
      name: "bucket_start_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "exported",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "failed",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "dropped",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * One recent delivery error: class + optional HTTP status only, never a
     * response body or credential material.
     *
     * @generated from message aiserver.v1.TeamCustomerTelemetryDestinationRecentError
     */
    const TeamCustomerTelemetryDestinationRecentError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamCustomerTelemetryDestinationRecentError", () => [{
      no: 1,
      name: "at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "error_class",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "status_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "signal",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamCustomerTelemetryDestinationHealthRequest
     */
    const GetTeamCustomerTelemetryDestinationHealthRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamCustomerTelemetryDestinationHealthRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "destination_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamCustomerTelemetryDestinationHealthResponse
     */
    const GetTeamCustomerTelemetryDestinationHealthResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamCustomerTelemetryDestinationHealthResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamCustomerTelemetryDestinationHealthStatus)
    }, {
      no: 2,
      name: "buckets",
      kind: "message",
      T: TeamCustomerTelemetryDestinationHealthBucket,
      repeated: true
    }, {
      no: 3,
      name: "last_success_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "last_error_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "last_error_class",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "last_error_status",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "queue_depth",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 8,
      name: "breaker_state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "oldest_batch_age_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 10,
      name: "recent_errors",
      kind: "message",
      T: TeamCustomerTelemetryDestinationRecentError,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamCustomerTelemetryContentExportOptInRequest
     */
    const GetTeamCustomerTelemetryContentExportOptInRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamCustomerTelemetryContentExportOptInRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamCustomerTelemetryContentExportOptInResponse
     */
    const GetTeamCustomerTelemetryContentExportOptInResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamCustomerTelemetryContentExportOptInResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamCustomerTelemetryContentExportOptInRequest
     */
    const UpdateTeamCustomerTelemetryContentExportOptInRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamCustomerTelemetryContentExportOptInRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamCustomerTelemetryContentExportOptInResponse
     */
    const UpdateTeamCustomerTelemetryContentExportOptInResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamCustomerTelemetryContentExportOptInResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Write-only custom header values, wrapped for presence. The spec requires
     * re-entering every value on any header change, so a present wrapper always
     * replaces the whole set; present with empty `values` clears it.
     *
     * @generated from message aiserver.v1.InferenceHookHeaders
     */
    const InferenceHookHeaders = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InferenceHookHeaders", () => [{
      no: 1,
      name: "values",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }]);

    /**
     * Coverage list for updates, wrapped for presence: absent = leave unchanged.
     *
     * @generated from message aiserver.v1.InferenceHookSurfaceList
     */
    const InferenceHookSurfaceList = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InferenceHookSurfaceList", () => [{
      no: 1,
      name: "surfaces",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(InferenceHookSurface),
      repeated: true
    }]);

    /**
     * Redacted view of a team's saved configuration. Deliberately has no field
     * that could carry a header value or the signing secret.
     *
     * @generated from message aiserver.v1.TeamInferenceHookConfig
     */
    const TeamInferenceHookConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamInferenceHookConfig", () => [{
      no: 1,
      name: "enforce_verdicts",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(InferenceHookMode)
    }, {
      no: 3,
      name: "endpoint_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "header_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "has_header_values",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "has_signing_secret",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "signing_secret_created_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "verdict_timeout_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "rollout_percent",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 10,
      name: "enabled_surfaces",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(InferenceHookSurface),
      repeated: true
    }, {
      no: 11,
      name: "blocked_message_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "blocked_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "config_version",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 14,
      name: "breaker_tripped_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 15,
      name: "created_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 16,
      name: "updated_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamInferenceHookConfigRequest
     */
    const GetTeamInferenceHookConfigRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamInferenceHookConfigRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamInferenceHookConfigResponse
     */
    const GetTeamInferenceHookConfigResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamInferenceHookConfigResponse", () => [{
      no: 1,
      name: "config",
      kind: "message",
      T: TeamInferenceHookConfig
    }, {
      no: 2,
      name: "available_surfaces",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(InferenceHookSurface),
      repeated: true
    }, {
      no: 3,
      name: "effective_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(InferenceHookMode)
    }, {
      no: 4,
      name: "source_ip_ranges",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "default_blocked_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Partial update: every field is optional and absent means unchanged.
     *
     * @generated from message aiserver.v1.UpdateTeamInferenceHookConfigRequest
     */
    const UpdateTeamInferenceHookConfigRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamInferenceHookConfigRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "enforce_verdicts",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(InferenceHookMode),
      opt: true
    }, {
      no: 4,
      name: "endpoint_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "headers",
      kind: "message",
      T: InferenceHookHeaders
    }, {
      no: 6,
      name: "verdict_timeout_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "rollout_percent",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "enabled_surfaces",
      kind: "message",
      T: InferenceHookSurfaceList
    }, {
      no: 9,
      name: "blocked_message_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "blocked_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "expected_config_version",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamInferenceHookConfigResponse
     */
    const UpdateTeamInferenceHookConfigResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamInferenceHookConfigResponse", () => [{
      no: 1,
      name: "config",
      kind: "message",
      T: TeamInferenceHookConfig
    }, {
      no: 2,
      name: "effective_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(InferenceHookMode)
    }, {
      no: 3,
      name: "signing_secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RotateTeamInferenceHookSigningSecretRequest
     */
    const RotateTeamInferenceHookSigningSecretRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RotateTeamInferenceHookSigningSecretRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RotateTeamInferenceHookSigningSecretResponse
     */
    const RotateTeamInferenceHookSigningSecretResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RotateTeamInferenceHookSigningSecretResponse", () => [{
      no: 1,
      name: "config",
      kind: "message",
      T: TeamInferenceHookConfig
    }, {
      no: 2,
      name: "signing_secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * One recent webhook failure: when, what kind, and a one-line reason. Never
     * content, header values, or the URL.
     *
     * @generated from message aiserver.v1.InferenceHookRecentError
     */
    const InferenceHookRecentError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InferenceHookRecentError", () => [{
      no: 1,
      name: "at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "status_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamInferenceHookHealthRequest
     */
    const GetTeamInferenceHookHealthRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamInferenceHookHealthRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamInferenceHookHealthResponse
     */
    const GetTeamInferenceHookHealthResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamInferenceHookHealthResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(InferenceHookEndpointStatus)
    }, {
      no: 2,
      name: "failures_per_minute",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 3,
      name: "block_rate",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 4,
      name: "breaker_tripped_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "recent_errors",
      kind: "message",
      T: InferenceHookRecentError,
      repeated: true
    }, {
      no: 6,
      name: "verdict_latency_p50_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 7,
      name: "verdict_latency_p95_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "verdicts_last_24h",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 9,
      name: "allowed_uninspected_last_24h",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);