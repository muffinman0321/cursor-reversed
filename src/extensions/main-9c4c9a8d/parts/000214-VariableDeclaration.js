const BackgroundComposerSecretOwner = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerSecretOwner", () => [{
      no: 1,
      name: "user",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "kind"
    }, {
      no: 2,
      name: "team",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "kind"
    }, {
      no: 3,
      name: "environment_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "kind"
    }]);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposerSecretsRequest
     */
    const ListBackgroundComposerSecretsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSecretsRequest", () => [{
      no: 1,
      name: "team_scope",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "owner",
      kind: "message",
      T: BackgroundComposerSecretOwner
    }, {
      no: 3,
      name: "surface",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSecretSurface)
    }]);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposerSecretsResponse
     */
    const ListBackgroundComposerSecretsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSecretsResponse", () => [{
      no: 1,
      name: "secrets",
      kind: "message",
      T: ListBackgroundComposerSecretsResponse_Secret,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposerSecretsResponse.Secret
     */
    const ListBackgroundComposerSecretsResponse_Secret = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSecretsResponse.Secret", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created_at",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 3,
      name: "scoped_to_repos",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "level",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSecretLevel)
    }, {
      no: 5,
      name: "id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "owner",
      kind: "message",
      T: BackgroundComposerSecretOwner
    }, {
      no: 7,
      name: "surface",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSecretSurface)
    }], {
      localName: "ListBackgroundComposerSecretsResponse_Secret"
    });

    /**
     * @generated from message aiserver.v1.CreateBackgroundComposerSecretRequest
     */
    const CreateBackgroundComposerSecretRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "team_scope",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "scoped_to_repos",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "level",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSecretLevel)
    }, {
      no: 6,
      name: "owner",
      kind: "message",
      T: BackgroundComposerSecretOwner
    }, {
      no: 7,
      name: "surface",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSecretSurface)
    }]);

    /**
     * @generated from message aiserver.v1.CreateBackgroundComposerSecretResponse
     */
    const CreateBackgroundComposerSecretResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretResponse", []);

    /**
     * @generated from message aiserver.v1.CreateBackgroundComposerSecretBatchRequest
     */
    const CreateBackgroundComposerSecretBatchRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchRequest", () => [{
      no: 1,
      name: "secrets",
      kind: "message",
      T: CreateBackgroundComposerSecretBatchRequest_Secret,
      repeated: true
    }, {
      no: 2,
      name: "team_scope",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "scoped_to_repos",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "owner",
      kind: "message",
      T: BackgroundComposerSecretOwner
    }, {
      no: 5,
      name: "surface",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSecretSurface)
    }]);

    /**
     * @generated from message aiserver.v1.CreateBackgroundComposerSecretBatchRequest.Secret
     */
    const CreateBackgroundComposerSecretBatchRequest_Secret = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchRequest.Secret", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "level",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSecretLevel)
    }], {
      localName: "CreateBackgroundComposerSecretBatchRequest_Secret"
    });

    /**
     * @generated from message aiserver.v1.CreateBackgroundComposerSecretBatchResponse
     */
    const CreateBackgroundComposerSecretBatchResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: CreateBackgroundComposerSecretBatchResponse_Result,
      repeated: true
    }]);

    /**
     * @generated from enum aiserver.v1.CreateBackgroundComposerSecretBatchResponse.Status
     */
    const CreateBackgroundComposerSecretBatchResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CreateBackgroundComposerSecretBatchResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_CREATED",
      localName: "CREATED"
    }, {
      no: 2,
      name: "STATUS_UPDATED",
      localName: "UPDATED"
    }, {
      no: 3,
      name: "STATUS_ERROR",
      localName: "ERROR"
    }]);

    /**
     * @generated from enum aiserver.v1.CreateBackgroundComposerSecretBatchResponse.ErrorType
     */
    const CreateBackgroundComposerSecretBatchResponse_ErrorType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CreateBackgroundComposerSecretBatchResponse.ErrorType", [{
      no: 0,
      name: "ERROR_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ERROR_TYPE_BAD_REQUEST",
      localName: "BAD_REQUEST"
    }, {
      no: 2,
      name: "ERROR_TYPE_UNAUTHORIZED",
      localName: "UNAUTHORIZED"
    }, {
      no: 3,
      name: "ERROR_TYPE_INTERNAL",
      localName: "INTERNAL"
    }]);

    /**
     * @generated from message aiserver.v1.CreateBackgroundComposerSecretBatchResponse.Result
     */
    const CreateBackgroundComposerSecretBatchResponse_Result = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchResponse.Result", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CreateBackgroundComposerSecretBatchResponse_Status)
    }, {
      no: 3,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "error_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CreateBackgroundComposerSecretBatchResponse_ErrorType),
      opt: true
    }], {
      localName: "CreateBackgroundComposerSecretBatchResponse_Result"
    });

    /**
     * @generated from message aiserver.v1.RevokeBackgroundComposerSecretRequest
     */
    const RevokeBackgroundComposerSecretRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeBackgroundComposerSecretRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_scope",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "owner",
      kind: "message",
      T: BackgroundComposerSecretOwner
    }, {
      no: 5,
      name: "surface",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSecretSurface)
    }]);

    /**
     * @generated from message aiserver.v1.RevokeBackgroundComposerSecretResponse
     */
    const RevokeBackgroundComposerSecretResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeBackgroundComposerSecretResponse", []);

    /**
     * Updates a secret's metadata (scoped_to_repos and level) without changing the encrypted value
     * If value is provided, the secret value will also be updated
     *
     * @generated from message aiserver.v1.UpdateBackgroundComposerSecretRequest
     */
    const UpdateBackgroundComposerSecretRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBackgroundComposerSecretRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_scope",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "scoped_to_repos",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "level",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSecretLevel)
    }, {
      no: 5,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "owner",
      kind: "message",
      T: BackgroundComposerSecretOwner
    }, {
      no: 8,
      name: "surface",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSecretSurface)
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBackgroundComposerSecretResponse
     */
    const UpdateBackgroundComposerSecretResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBackgroundComposerSecretResponse", []);

    /**
     * @generated from message aiserver.v1.GetMcpConfigRequest
     */
    const GetMcpConfigRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMcpConfigRequest", () => [{
      no: 1,
      name: "team_scope",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "redact_secrets",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "expand_plugin_variables",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "local_override_rows_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.McpServerMetadata
     */
    const McpServerMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpServerMetadata", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 2,
      name: "server_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "team_list_client_skip_reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetMcpConfigResponse
     */
    const GetMcpConfigResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMcpConfigResponse", () => [{
      no: 1,
      name: "config_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "server_metadata_by_name",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: McpServerMetadata
      }
    }]);

    /**
     * @generated from message aiserver.v1.GetEffectiveMcpConfigForUserRequest
     */
    const GetEffectiveMcpConfigForUserRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEffectiveMcpConfigForUserRequest", []);

    /**
     * @generated from message aiserver.v1.GetEffectiveMcpConfigForUserResponse
     */
    const GetEffectiveMcpConfigForUserResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEffectiveMcpConfigForUserResponse", () => [{
      no: 1,
      name: "config_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A Grok Bot turn's plugin scope. Set only by the server-side turn harness
     * (in-process client); wire callers omit it. The server re-derives marketplace
     * and team from the agent row and never trusts ids in the request.
     *
     * @generated from message aiserver.v1.GrokBotPluginScope
     */
    const GrokBotPluginScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokBotPluginScope", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "session_kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetAvailableMcpServersRequest
     */
    const GetAvailableMcpServersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAvailableMcpServersRequest", () => [{
      no: 1,
      name: "grok_bot_plugin_scope",
      kind: "message",
      T: GrokBotPluginScope,
      opt: true
    }, {
      no: 2,
      name: "grok_bot_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetAvailableMcpServersResponse
     */
    const GetAvailableMcpServersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAvailableMcpServersResponse", () => [{
      no: 1,
      name: "servers",
      kind: "message",
      T: GetAvailableMcpServersResponse_McpServerInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetAvailableMcpServersResponse.McpServerInfo
     */
    const GetAvailableMcpServersResponse_McpServerInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAvailableMcpServersResponse.McpServerInfo", () => [{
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
      name: "is_team_server",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "args",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 8,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 10,
      name: "is_unseen",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "user_has_access_token",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "is_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "managed_by_team_plugin_policy",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "disabled_by_team_admin_policy",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 15,
      name: "server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "owning_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 17,
      name: "accounts",
      kind: "message",
      T: GetAvailableMcpServersResponse_McpAccountInfo,
      repeated: true
    }, {
      no: 18,
      name: "has_static_credential_headers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 19,
      name: "served_by",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(McpServedBy)
    }, {
      no: 20,
      name: "cursor_scm_provider",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 21,
      name: "logo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 22,
      name: "needs_grant",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 23,
      name: "credential_is_cursor_account",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 24,
      name: "merge_connector_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 25,
      name: "grok_connector_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 26,
      name: "single_account",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "GetAvailableMcpServersResponse_McpServerInfo"
    });

    /**
     * @generated from message aiserver.v1.GetAvailableMcpServersResponse.McpAccountInfo
     */
    const GetAvailableMcpServersResponse_McpAccountInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAvailableMcpServersResponse.McpAccountInfo", () => [{
      no: 1,
      name: "account_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "user_has_access_token",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "account_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "GetAvailableMcpServersResponse_McpAccountInfo"
    });

    /**
     * @generated from message aiserver.v1.GetMcpServerUsageSummaryRequest
     */
    const GetMcpServerUsageSummaryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMcpServerUsageSummaryRequest", () => [{
      no: 1,
      name: "team_scope",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "server_ids",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.McpServerUsageSummary
     */
    const McpServerUsageSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpServerUsageSummary", () => [{
      no: 1,
      name: "server_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "enabled_user_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "automation_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetMcpServerUsageSummaryResponse
     */
    const GetMcpServerUsageSummaryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMcpServerUsageSummaryResponse", () => [{
      no: 1,
      name: "summaries",
      kind: "message",
      T: McpServerUsageSummary,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SetMcpConfigRequest
     */
    const SetMcpConfigRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetMcpConfigRequest", () => [{
      no: 1,
      name: "team_scope",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "config_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "server_renames",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 5,
      name: "server_ids_by_name",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 3 /* ScalarType.INT64 */
      }
    }]);

    /**
     * @generated from message aiserver.v1.SetMcpConfigResponse
     */
    const SetMcpConfigResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetMcpConfigResponse", []);

    /**
     * @generated from message aiserver.v1.MoveUserMcpServerToTeamRequest
     */
    const MoveUserMcpServerToTeamRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MoveUserMcpServerToTeamRequest", () => [{
      no: 1,
      name: "server_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.MoveUserMcpServerToTeamResponse
     */
    const MoveUserMcpServerToTeamResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MoveUserMcpServerToTeamResponse", []);

    /**
     * @generated from message aiserver.v1.GetTeamMcpPlacementDefaultRequest
     */
    const GetTeamMcpPlacementDefaultRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamMcpPlacementDefaultRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamMcpPlacementDefaultResponse
     */
    const GetTeamMcpPlacementDefaultResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamMcpPlacementDefaultResponse", () => [{
      no: 1,
      name: "placement_default",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMcpPlacementDefault)
    }]);

    /**
     * `UNSET` clears the stored setting; `CLIENT` sets it. `UNSPECIFIED` is
     * rejected rather than read as a clear.
     *
     * @generated from message aiserver.v1.UpdateTeamMcpPlacementDefaultRequest
     */
    const UpdateTeamMcpPlacementDefaultRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamMcpPlacementDefaultRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "placement_default",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMcpPlacementDefault)
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamMcpPlacementDefaultResponse
     */
    const UpdateTeamMcpPlacementDefaultResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamMcpPlacementDefaultResponse", () => [{
      no: 1,
      name: "placement_default",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMcpPlacementDefault)
    }]);

    /**
     * Migrate a team's existing "standalone" MCP servers (rows with no plugin_id)
     * into per-server inline plugins in the team's default (`__DEFAULT__`)
     * marketplace, so IDE / CLI users can install them through the normal plugin
     * flow. Idempotent: servers already backed by a plugin are skipped.
     *
     * @generated from message aiserver.v1.MigrateTeamMcpServersToDefaultMarketplaceRequest
     */
    const MigrateTeamMcpServersToDefaultMarketplaceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MigrateTeamMcpServersToDefaultMarketplaceRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.MigrateTeamMcpServersToDefaultMarketplaceResponse
     */
    const MigrateTeamMcpServersToDefaultMarketplaceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MigrateTeamMcpServersToDefaultMarketplaceResponse", () => [{
      no: 1,
      name: "migrated_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "skipped_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "default_marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateUserDefaultMcpSettingsRequest
     */
    const UpdateUserDefaultMcpSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserDefaultMcpSettingsRequest", () => [{
      no: 1,
      name: "enabled_server_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateUserDefaultMcpSettingsResponse
     */
    const UpdateUserDefaultMcpSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateUserDefaultMcpSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.MarkMcpServersSeenRequest
     */
    const MarkMcpServersSeenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkMcpServersSeenRequest", () => [{
      no: 1,
      name: "server_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.MarkMcpServersSeenResponse
     */
    const MarkMcpServersSeenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkMcpServersSeenResponse", []);

    /**
     * @generated from message aiserver.v1.StoreMcpOAuthTokenRequest
     */
    const StoreMcpOAuthTokenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StoreMcpOAuthTokenRequest", () => [{
      no: 1,
      name: "server_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "refresh_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "client_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "client_secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "redirect_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "access_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "client_token_created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 9,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "account_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StoreMcpOAuthTokenResponse
     */
    const StoreMcpOAuthTokenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StoreMcpOAuthTokenResponse", () => [{
      no: 1,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 2,
      name: "applied",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "skipped_because_backend_newer",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetMcpOAuthTokensRequest
     */
    const GetMcpOAuthTokensRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMcpOAuthTokensRequest", () => [{
      no: 1,
      name: "server_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "account_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetMcpOAuthTokensResponse
     */
    const GetMcpOAuthTokensResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMcpOAuthTokensResponse", () => [{
      no: 1,
      name: "entries",
      kind: "message",
      T: GetMcpOAuthTokensResponse_Entry,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetMcpOAuthTokensResponse.Entry
     */
    const GetMcpOAuthTokensResponse_Entry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMcpOAuthTokensResponse.Entry", () => [{
      no: 1,
      name: "server_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "token_data",
      kind: "message",
      T: _mcp_pb_js__WEBPACK_IMPORTED_MODULE_3__.McpOAuthStoredData
    }, {
      no: 3,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "account_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "GetMcpOAuthTokensResponse_Entry"
    });

    /**
     * Discover the calling user's HTTP/SSE MCP tools server-side (the Sand
     * backend-execution path). Mirrors what the cloud-agent HTTP MCP lease exposes:
     * each server's live tool set plus a connection status, resolved with the
     * user's backend-held OAuth credentials.
     *
     * @generated from message aiserver.v1.ListSandMcpToolsRequest
     */
    const ListSandMcpToolsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSandMcpToolsRequest", () => [{
      no: 1,
      name: "server_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "mcp_config_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "grok_bot_plugin_scope",
      kind: "message",
      T: GrokBotPluginScope,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListSandMcpToolsResponse
     */
    const ListSandMcpToolsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSandMcpToolsResponse", () => [{
      no: 1,
      name: "servers",
      kind: "message",
      T: ListSandMcpToolsResponse_Server,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListSandMcpToolsResponse.Server
     */
    const ListSandMcpToolsResponse_Server = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSandMcpToolsResponse.Server", () => [{
      no: 1,
      name: "server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "tools",
      kind: "message",
      T: _agent_v1_mcp_pb_js__WEBPACK_IMPORTED_MODULE_1__.McpToolDefinition,
      repeated: true
    }, {
      no: 4,
      name: "account_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "row_server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "served_by",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(McpServedBy)
    }, {
      no: 7,
      name: "status_detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "grok_connector_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "ListSandMcpToolsResponse_Server"
    });

    /**
     * @generated from message aiserver.v1.PreviewTeamMcpToolsRequest
     */
    const PreviewTeamMcpToolsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewTeamMcpToolsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "server_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "oauth_redirect_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);