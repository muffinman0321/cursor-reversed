const PrepareGithubConnectFlowRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrepareGithubConnectFlowRequest", () => [{
      no: 1,
      name: "github_repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrepareGithubConnectFlowRequest_Source)
    }, {
      no: 4,
      name: "verifier_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "force_oauth",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "connect_target",
      kind: "message",
      T: ScmConnectIntentTarget,
      opt: true
    }, {
      no: 7,
      name: "connect_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ScmConnectIntentSource),
      opt: true
    }, {
      no: 8,
      name: "completion_binding",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrepareGithubConnectFlowRequest_CompletionBinding)
    }, {
      no: 9,
      name: "grok_bot_callback_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.PrepareGithubConnectFlowRequest.Source
     */
    const PrepareGithubConnectFlowRequest_Source = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PrepareGithubConnectFlowRequest.Source", [{
      no: 0,
      name: "SOURCE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SOURCE_GLASS_CLOUD_AGENT",
      localName: "GLASS_CLOUD_AGENT"
    }, {
      no: 2,
      name: "SOURCE_GLASS_DIFF",
      localName: "GLASS_DIFF"
    }, {
      no: 3,
      name: "SOURCE_GLASS_AUTOMATIONS",
      localName: "GLASS_AUTOMATIONS"
    }, {
      no: 4,
      name: "SOURCE_GROK_BOT",
      localName: "GROK_BOT"
    }]);

    /**
     * What CompleteGithubConnectFlow requires of the caller beyond the state.
     *
     * @generated from enum aiserver.v1.PrepareGithubConnectFlowRequest.CompletionBinding
     */
    const PrepareGithubConnectFlowRequest_CompletionBinding = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PrepareGithubConnectFlowRequest.CompletionBinding", [{
      no: 0,
      name: "COMPLETION_BINDING_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "COMPLETION_BINDING_CLIENT_VERIFIER",
      localName: "CLIENT_VERIFIER"
    }, {
      no: 2,
      name: "COMPLETION_BINDING_ACCOUNT",
      localName: "ACCOUNT"
    }]);

    /**
     * @generated from message aiserver.v1.PrepareGithubConnectFlowResponse
     */
    const PrepareGithubConnectFlowResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrepareGithubConnectFlowResponse", () => [{
      no: 1,
      name: "flow_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "github_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "should_install",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CompleteGithubConnectFlowRequest
     */
    const CompleteGithubConnectFlowRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteGithubConnectFlowRequest", () => [{
      no: 1,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "verifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "installation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "setup_action",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CompleteGithubConnectFlowResponse
     */
    const CompleteGithubConnectFlowResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteGithubConnectFlowResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CompleteGithubConnectFlowResponse_Outcome)
    }, {
      no: 2,
      name: "installation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "confirmation_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "github_login",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.CompleteGithubConnectFlowResponse.Outcome
     */
    const CompleteGithubConnectFlowResponse_Outcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CompleteGithubConnectFlowResponse.Outcome", [{
      no: 0,
      name: "OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OUTCOME_CONNECTED",
      localName: "CONNECTED"
    }, {
      no: 2,
      name: "OUTCOME_PENDING_APPROVAL",
      localName: "PENDING_APPROVAL"
    }, {
      no: 3,
      name: "OUTCOME_NEEDS_CONFIRMATION",
      localName: "NEEDS_CONFIRMATION"
    }]);

    /**
     * @generated from message aiserver.v1.PrepareSetupGithubEnterpriseAppRequest
     */
    const PrepareSetupGithubEnterpriseAppRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrepareSetupGithubEnterpriseAppRequest", () => [{
      no: 1,
      name: "hostname",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "external_host",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PrepareSetupGithubEnterpriseAppResponse
     */
    const PrepareSetupGithubEnterpriseAppResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrepareSetupGithubEnterpriseAppResponse", () => [{
      no: 1,
      name: "pending_app_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "serialized_manifest",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.FinishSetupGithubEnterpriseAppRequest
     */
    const FinishSetupGithubEnterpriseAppRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinishSetupGithubEnterpriseAppRequest", () => [{
      no: 1,
      name: "installation_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "pending_app_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.FinishSetupGithubEnterpriseAppResponse
     */
    const FinishSetupGithubEnterpriseAppResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinishSetupGithubEnterpriseAppResponse", () => [{
      no: 1,
      name: "install_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListGithubEnterpriseAppsRequest
     */
    const ListGithubEnterpriseAppsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListGithubEnterpriseAppsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListGithubEnterpriseAppsResponse
     */
    const ListGithubEnterpriseAppsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListGithubEnterpriseAppsResponse", () => [{
      no: 1,
      name: "apps",
      kind: "message",
      T: ListGithubEnterpriseAppsResponse_GithubEnterpriseApp,
      repeated: true
    }, {
      no: 2,
      name: "can_manage",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListGithubEnterpriseAppsResponse.GithubEnterpriseApp
     */
    const ListGithubEnterpriseAppsResponse_GithubEnterpriseApp = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListGithubEnterpriseAppsResponse.GithubEnterpriseApp", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "hostname",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "can_delete",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "html_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "ListGithubEnterpriseAppsResponse_GithubEnterpriseApp"
    });

    /**
     * @generated from message aiserver.v1.DeleteGithubEnterpriseAppRequest
     */
    const DeleteGithubEnterpriseAppRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteGithubEnterpriseAppRequest", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteGithubEnterpriseAppResponse
     */
    const DeleteGithubEnterpriseAppResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteGithubEnterpriseAppResponse", []);

    /**
     * @generated from message aiserver.v1.SetupGitlabEnterpriseInstanceRequest
     */
    const SetupGitlabEnterpriseInstanceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetupGitlabEnterpriseInstanceRequest", () => [{
      no: 1,
      name: "hostname",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "access_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "group_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "client_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "client_secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "external_host",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetupGitlabEnterpriseInstanceResponse
     */
    const SetupGitlabEnterpriseInstanceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetupGitlabEnterpriseInstanceResponse", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListGitlabEnterpriseInstancesRequest
     */
    const ListGitlabEnterpriseInstancesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListGitlabEnterpriseInstancesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListGitlabEnterpriseInstancesResponse
     */
    const ListGitlabEnterpriseInstancesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListGitlabEnterpriseInstancesResponse", () => [{
      no: 1,
      name: "instances",
      kind: "message",
      T: ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance,
      repeated: true
    }, {
      no: 2,
      name: "gitlab_service_account_token_configured",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "can_manage_gitlab_service_account_token",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListGitlabEnterpriseInstancesResponse.GitlabEnterpriseInstance
     */
    const ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListGitlabEnterpriseInstancesResponse.GitlabEnterpriseInstance", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "hostname",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "username",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "can_delete",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "host_controlled_webhook_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "host_controlled_webhook_secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "host_controlled_service_account_token_configured",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "external_host",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "ListGitlabEnterpriseInstancesResponse_GitlabEnterpriseInstance"
    });

    /**
     * @generated from message aiserver.v1.SetGitlabEnterpriseHostControlledServiceAccountTokenRequest
     */
    const SetGitlabEnterpriseHostControlledServiceAccountTokenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetGitlabEnterpriseHostControlledServiceAccountTokenRequest", () => [{
      no: 1,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "access_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "clear_token",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetGitlabEnterpriseHostControlledServiceAccountTokenResponse
     */
    const SetGitlabEnterpriseHostControlledServiceAccountTokenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetGitlabEnterpriseHostControlledServiceAccountTokenResponse", []);

    /**
     * @generated from message aiserver.v1.RotateGitlabEnterpriseWebhookSecretRequest
     */
    const RotateGitlabEnterpriseWebhookSecretRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RotateGitlabEnterpriseWebhookSecretRequest", () => [{
      no: 1,
      name: "git_enterprise_uuid",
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
     * @generated from message aiserver.v1.RotateGitlabEnterpriseWebhookSecretResponse
     */
    const RotateGitlabEnterpriseWebhookSecretResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RotateGitlabEnterpriseWebhookSecretResponse", []);

    /**
     * @generated from message aiserver.v1.DeleteGitlabEnterpriseInstanceRequest
     */
    const DeleteGitlabEnterpriseInstanceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteGitlabEnterpriseInstanceRequest", () => [{
      no: 1,
      name: "uuid",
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
     * @generated from message aiserver.v1.DeleteGitlabEnterpriseInstanceResponse
     */
    const DeleteGitlabEnterpriseInstanceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteGitlabEnterpriseInstanceResponse", []);

    /**
     * @generated from message aiserver.v1.SetupBitbucketServerInstanceRequest
     */
    const SetupBitbucketServerInstanceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetupBitbucketServerInstanceRequest", () => [{
      no: 1,
      name: "hostname",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "external_host",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "access_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetupBitbucketServerInstanceResponse
     */
    const SetupBitbucketServerInstanceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetupBitbucketServerInstanceResponse", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListBitbucketServerInstancesRequest
     */
    const ListBitbucketServerInstancesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBitbucketServerInstancesRequest", []);

    /**
     * @generated from message aiserver.v1.ListBitbucketServerInstancesResponse
     */
    const ListBitbucketServerInstancesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBitbucketServerInstancesResponse", () => [{
      no: 1,
      name: "instances",
      kind: "message",
      T: ListBitbucketServerInstancesResponse_BitbucketServerInstance,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListBitbucketServerInstancesResponse.BitbucketServerInstance
     */
    const ListBitbucketServerInstancesResponse_BitbucketServerInstance = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBitbucketServerInstancesResponse.BitbucketServerInstance", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "hostname",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "external_host",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "can_delete",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "service_account_token_configured",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "browser_base_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "outbound_base_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "oauth_app_configured",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "current_user_connected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "ListBitbucketServerInstancesResponse_BitbucketServerInstance"
    });

    /**
     * @generated from message aiserver.v1.UpdateBitbucketServerInstanceTokenRequest
     */
    const UpdateBitbucketServerInstanceTokenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenRequest", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "set_token",
      kind: "message",
      T: UpdateBitbucketServerInstanceTokenRequest_SetToken,
      oneof: "action"
    }, {
      no: 3,
      name: "clear_token",
      kind: "message",
      T: UpdateBitbucketServerInstanceTokenRequest_ClearToken,
      oneof: "action"
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBitbucketServerInstanceTokenRequest.SetToken
     */
    const UpdateBitbucketServerInstanceTokenRequest_SetToken = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenRequest.SetToken", () => [{
      no: 1,
      name: "access_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "UpdateBitbucketServerInstanceTokenRequest_SetToken"
    });

    /**
     * @generated from message aiserver.v1.UpdateBitbucketServerInstanceTokenRequest.ClearToken
     */
    const UpdateBitbucketServerInstanceTokenRequest_ClearToken = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenRequest.ClearToken", [], {
      localName: "UpdateBitbucketServerInstanceTokenRequest_ClearToken"
    });

    /**
     * @generated from message aiserver.v1.UpdateBitbucketServerInstanceTokenResponse
     */
    const UpdateBitbucketServerInstanceTokenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenResponse", []);

    /**
     * @generated from message aiserver.v1.DeleteBitbucketServerInstanceRequest
     */
    const DeleteBitbucketServerInstanceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteBitbucketServerInstanceRequest", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteBitbucketServerInstanceResponse
     */
    const DeleteBitbucketServerInstanceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteBitbucketServerInstanceResponse", []);

    /**
     * @generated from message aiserver.v1.SyncGitlabReposRequest
     */
    const SyncGitlabReposRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SyncGitlabReposRequest", () => [{
      no: 1,
      name: "git_enterprise_uuid",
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
     * @generated from message aiserver.v1.SyncGitlabReposResponse
     */
    const SyncGitlabReposResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SyncGitlabReposResponse", () => [{
      no: 1,
      name: "started",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetGitlabReposSyncStatusRequest
     */
    const GetGitlabReposSyncStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGitlabReposSyncStatusRequest", () => [{
      no: 1,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetGitlabReposSyncStatusResponse
     */
    const GetGitlabReposSyncStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGitlabReposSyncStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GitlabReposSyncStatus)
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "repos_populated",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ConfirmGithubInstallationRequest
     */
    const ConfirmGithubInstallationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConfirmGithubInstallationRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "confirmation_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ConfirmGithubInstallationResponse
     */
    const ConfirmGithubInstallationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConfirmGithubInstallationResponse", () => [{
      no: 1,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RegisterGithubCursorCodeRequest
     */
    const RegisterGithubCursorCodeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterGithubCursorCodeRequest", () => [{
      no: 1,
      name: "github_repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "connect_target",
      kind: "message",
      T: ScmConnectIntentTarget,
      opt: true
    }, {
      no: 5,
      name: "connect_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ScmConnectIntentSource),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RegisterGithubCursorCodeResponse
     */
    const RegisterGithubCursorCodeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterGithubCursorCodeResponse", () => [{
      no: 1,
      name: "cursor_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "should_install",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "ghe_hostname",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "ghe_app_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "ghe_client_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "github_oauth_client_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "github_app_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "ghe_app_html_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DisconnectGithubRequest
     */
    const DisconnectGithubRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisconnectGithubRequest", () => [{
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "user_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DisconnectGithubResponse
     */
    const DisconnectGithubResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisconnectGithubResponse", () => [{
      no: 1,
      name: "removed_connections_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateFastRequestsRequest
     */
    const UpdateFastRequestsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateFastRequestsRequest", () => [{
      no: 1,
      name: "request_quota",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateFastRequestsResponse
     */
    const UpdateFastRequestsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateFastRequestsResponse", []);

    /**
     * @generated from message aiserver.v1.GetFastRequestsRequest
     */
    const GetFastRequestsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetFastRequestsRequest", []);

    /**
     * @generated from message aiserver.v1.GetFastRequestsResponse
     */
    const GetFastRequestsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetFastRequestsResponse", () => [{
      no: 1,
      name: "request_quota",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteAccountRequest
     */
    const DeleteAccountRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteAccountRequest", []);

    /**
     * @generated from message aiserver.v1.DeleteAccountResponse
     */
    const DeleteAccountResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteAccountResponse", []);

    /**
     * @generated from message aiserver.v1.GetAccountSettingsRequest
     */
    const GetAccountSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAccountSettingsRequest", []);

    /**
     * @generated from message aiserver.v1.AccountSettings
     */
    const AccountSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AccountSettings", () => [{
      no: 1,
      name: "profile",
      kind: "message",
      T: AccountProfile
    }, {
      no: 2,
      name: "xai_link",
      kind: "message",
      T: AccountXaiLink
    }, {
      no: 3,
      name: "cursor",
      kind: "message",
      T: AccountCursorControls
    }]);

    /**
     * Cursor's copy, not the xAI account's.
     *
     * @generated from message aiserver.v1.AccountProfile
     */
    const AccountProfile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AccountProfile", () => [{
      no: 1,
      name: "given_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "family_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "profile_image_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AccountXaiLink
     */
    const AccountXaiLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AccountXaiLink", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AccountSectionStatus)
    }]);

    /**
     * @generated from message aiserver.v1.AccountCursorControls
     */
    const AccountCursorControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AccountCursorControls", () => [{
      no: 1,
      name: "on_paid_team",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "pricing_opted_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.CreateAccountHandoffRequest
     */
    const CreateAccountHandoffRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateAccountHandoffRequest", () => [{
      no: 1,
      name: "target",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AccountHandoffTarget)
    }]);

    /**
     * @generated from message aiserver.v1.CreateAccountHandoffResponse
     */
    const CreateAccountHandoffResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateAccountHandoffResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "signed_in",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Durable account-collapse resource returned by Create, Get, and Confirm.
     *
     * @generated from message aiserver.v1.AccountCollapseRun
     */
    const AccountCollapseRun = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AccountCollapseRun", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "target_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "sources",
      kind: "message",
      T: AccountCollapseRunSource,
      repeated: true
    }, {
      no: 5,
      name: "created_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }, {
      no: 6,
      name: "updated_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }]);