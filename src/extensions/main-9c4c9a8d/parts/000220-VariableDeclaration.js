const CreateXaiManagementApiKeyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateXaiManagementApiKeyResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "acls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "ip_ranges",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateXaiManagementApiKeyRequest
     */
    const UpdateXaiManagementApiKeyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateXaiManagementApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "acls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateXaiManagementApiKeyResponse
     */
    const UpdateXaiManagementApiKeyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateXaiManagementApiKeyResponse", []);

    /**
     * @generated from message aiserver.v1.DeleteXaiManagementApiKeyRequest
     */
    const DeleteXaiManagementApiKeyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteXaiManagementApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteXaiManagementApiKeyResponse
     */
    const DeleteXaiManagementApiKeyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteXaiManagementApiKeyResponse", []);

    /**
     * @generated from message aiserver.v1.ListXaiManagementApiKeyEndpointAclsRequest
     */
    const ListXaiManagementApiKeyEndpointAclsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListXaiManagementApiKeyEndpointAclsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListXaiManagementApiKeyEndpointAclsResponse
     */
    const ListXaiManagementApiKeyEndpointAclsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListXaiManagementApiKeyEndpointAclsResponse", () => [{
      no: 1,
      name: "acls",
      kind: "message",
      T: XaiManagementApiKeyEndpointAcl,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationApiKey
     */
    const OrganizationApiKey = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationApiKey", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "masked_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "scopes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "expires_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateOrganizationApiKeyRequest
     */
    const CreateOrganizationApiKeyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateOrganizationApiKeyRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "scopes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "expires_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateOrganizationApiKeyResponse
     */
    const CreateOrganizationApiKeyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateOrganizationApiKeyResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RevokeOrganizationApiKeyRequest
     */
    const RevokeOrganizationApiKeyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeOrganizationApiKeyRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RevokeOrganizationApiKeyResponse
     */
    const RevokeOrganizationApiKeyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeOrganizationApiKeyResponse", []);

    /**
     * @generated from message aiserver.v1.ListOrganizationApiKeysRequest
     */
    const ListOrganizationApiKeysRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListOrganizationApiKeysRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListOrganizationApiKeysResponse
     */
    const ListOrganizationApiKeysResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListOrganizationApiKeysResponse", () => [{
      no: 1,
      name: "api_keys",
      kind: "message",
      T: OrganizationApiKey,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamServiceAccountRequest
     */
    const CreateTeamServiceAccountRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamServiceAccountRequest", () => [{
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
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "initial_repo_scope",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "initial_repo_scope_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamServiceAccountResponse
     */
    const CreateTeamServiceAccountResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamServiceAccountResponse", () => [{
      no: 1,
      name: "service_account",
      kind: "message",
      T: ServiceAccountInfo
    }, {
      no: 2,
      name: "api_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamServiceAccountsRequest
     */
    const ListTeamServiceAccountsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamServiceAccountsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "include_archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamServiceAccountsResponse
     */
    const ListTeamServiceAccountsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamServiceAccountsResponse", () => [{
      no: 1,
      name: "service_accounts",
      kind: "message",
      T: ServiceAccountInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ServiceAccountInfo
     */
    const ServiceAccountInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ServiceAccountInfo", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "service_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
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
      name: "created_by_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "owning_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "owning_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "usage_limit_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 10,
      name: "updated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 11,
      name: "default_scopes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 12,
      name: "api_keys",
      kind: "message",
      T: ServiceAccountKeyInfo,
      repeated: true
    }, {
      no: 13,
      name: "archived_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 14,
      name: "current_period_spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 15,
      name: "suspended_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ServiceAccountKeyInfo
     */
    const ServiceAccountKeyInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ServiceAccountKeyInfo", () => [{
      no: 1,
      name: "api_key_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "masked_api_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "scopes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "repo_scope",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "repo_scope_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamServiceAccountRequest
     */
    const DeleteTeamServiceAccountRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamServiceAccountRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamServiceAccountResponse
     */
    const DeleteTeamServiceAccountResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamServiceAccountResponse", []);

    /**
     * @generated from message aiserver.v1.ArchiveTeamServiceAccountRequest
     */
    const ArchiveTeamServiceAccountRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ArchiveTeamServiceAccountRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ArchiveTeamServiceAccountResponse
     */
    const ArchiveTeamServiceAccountResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ArchiveTeamServiceAccountResponse", []);

    /**
     * Updates a team-owned service account's display name and description.
     *
     * @generated from message aiserver.v1.UpdateTeamServiceAccountRequest
     */
    const UpdateTeamServiceAccountRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamServiceAccountRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamServiceAccountResponse
     */
    const UpdateTeamServiceAccountResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamServiceAccountResponse", []);

    /**
     * @generated from message aiserver.v1.RotateServiceAccountApiKeyRequest
     */
    const RotateServiceAccountApiKeyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RotateServiceAccountApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "old_api_key_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RotateServiceAccountApiKeyResponse
     */
    const RotateServiceAccountApiKeyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RotateServiceAccountApiKeyResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "key_info",
      kind: "message",
      T: ServiceAccountKeyInfo
    }]);

    /**
     * Request to get repositories available for service account scoping
     *
     * @generated from message aiserver.v1.GetTeamRepositoriesForServiceAccountScopeRequest
     */
    const GetTeamRepositoriesForServiceAccountScopeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamRepositoriesForServiceAccountScopeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Repository info for service account scoping
     *
     * @generated from message aiserver.v1.ServiceAccountScopeRepository
     */
    const ServiceAccountScopeRepository = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ServiceAccountScopeRepository", () => [{
      no: 1,
      name: "owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "html_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Response containing repositories available for service account scoping
     *
     * @generated from message aiserver.v1.GetTeamRepositoriesForServiceAccountScopeResponse
     */
    const GetTeamRepositoriesForServiceAccountScopeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamRepositoriesForServiceAccountScopeResponse", () => [{
      no: 1,
      name: "repositories",
      kind: "message",
      T: ServiceAccountScopeRepository,
      repeated: true
    }]);

    /**
     * Request to update the repository scope of an API key
     *
     * @generated from message aiserver.v1.UpdateServiceAccountRepoScopeRequest
     */
    const UpdateServiceAccountRepoScopeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateServiceAccountRepoScopeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "api_key_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "repo_scope",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "repo_scope_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateServiceAccountRepoScopeResponse
     */
    const UpdateServiceAccountRepoScopeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateServiceAccountRepoScopeResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "message",
      T: ServiceAccountKeyInfo
    }]);

    /**
     * @generated from message aiserver.v1.CreateUserApiKeyRequest
     */
    const CreateUserApiKeyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateUserApiKeyRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "scopes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "expires_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateUserApiKeyResponse
     */
    const CreateUserApiKeyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateUserApiKeyResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RevokeUserApiKeyRequest
     */
    const RevokeUserApiKeyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeUserApiKeyRequest", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RevokeUserApiKeyResponse
     */
    const RevokeUserApiKeyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeUserApiKeyResponse", []);

    /**
     * @generated from message aiserver.v1.ListUserApiKeysRequest
     */
    const ListUserApiKeysRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListUserApiKeysRequest", []);

    /**
     * @generated from message aiserver.v1.ListUserApiKeysResponse
     */
    const ListUserApiKeysResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListUserApiKeysResponse", () => [{
      no: 1,
      name: "api_keys",
      kind: "message",
      T: ApiKey,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ServiceTokenCreator
     */
    const ServiceTokenCreator = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ServiceTokenCreator", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ServiceToken
     */
    const ServiceToken = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ServiceToken", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "owner_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ServiceTokenOwnerType)
    }, {
      no: 3,
      name: "owner_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "masked_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "permission_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 8,
      name: "updated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 9,
      name: "expires_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 10,
      name: "revoked_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 11,
      name: "created_by",
      kind: "message",
      T: ServiceTokenCreator
    }]);

    /**
     * @generated from message aiserver.v1.CreateServiceTokenRequest
     */
    const CreateServiceTokenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateServiceTokenRequest", () => [{
      no: 1,
      name: "current_user",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "owner"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      oneof: "owner"
    }, {
      no: 3,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "owner"
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "permission_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "expires_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateServiceTokenResponse
     */
    const CreateServiceTokenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateServiceTokenResponse", () => [{
      no: 1,
      name: "secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "service_token",
      kind: "message",
      T: ServiceToken
    }]);

    /**
     * @generated from message aiserver.v1.ListServiceTokensRequest
     */
    const ListServiceTokensRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListServiceTokensRequest", () => [{
      no: 1,
      name: "current_user",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "owner"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      oneof: "owner"
    }, {
      no: 3,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "owner"
    }]);

    /**
     * @generated from message aiserver.v1.ListServiceTokensResponse
     */
    const ListServiceTokensResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListServiceTokensResponse", () => [{
      no: 1,
      name: "service_tokens",
      kind: "message",
      T: ServiceToken,
      repeated: true
    }, {
      no: 2,
      name: "fine_grained_keys_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "team_catalog_permissions_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateServiceTokenPermissionsRequest
     */
    const UpdateServiceTokenPermissionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateServiceTokenPermissionsRequest", () => [{
      no: 1,
      name: "current_user",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "owner"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      oneof: "owner"
    }, {
      no: 3,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "owner"
    }, {
      no: 4,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "permission_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateServiceTokenPermissionsResponse
     */
    const UpdateServiceTokenPermissionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateServiceTokenPermissionsResponse", () => [{
      no: 1,
      name: "service_token",
      kind: "message",
      T: ServiceToken
    }]);

    /**
     * @generated from message aiserver.v1.RevokeServiceTokenRequest
     */
    const RevokeServiceTokenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeServiceTokenRequest", () => [{
      no: 1,
      name: "current_user",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "owner"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      oneof: "owner"
    }, {
      no: 3,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "owner"
    }, {
      no: 4,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RevokeServiceTokenResponse
     */
    const RevokeServiceTokenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RevokeServiceTokenResponse", []);

    /**
     * @generated from message aiserver.v1.RotateServiceTokenRequest
     */
    const RotateServiceTokenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RotateServiceTokenRequest", () => [{
      no: 1,
      name: "current_user",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "owner"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      oneof: "owner"
    }, {
      no: 3,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "owner"
    }, {
      no: 4,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RotateServiceTokenResponse
     */
    const RotateServiceTokenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RotateServiceTokenResponse", () => [{
      no: 1,
      name: "secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "service_token",
      kind: "message",
      T: ServiceToken
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamRequest
     */
    const CreateTeamRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "privacy_mode_forced",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "allow_domain_join",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamResponse
     */
    const CreateTeamResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamResponse", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Domain-based team joining messages
     *
     * @generated from message aiserver.v1.GetJoinableTeamsByDomainRequest
     */
    const GetJoinableTeamsByDomainRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetJoinableTeamsByDomainRequest", () => [{
      no: 1,
      name: "include_pending_invite_code",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.JoinableTeam
     */
    const JoinableTeam = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.JoinableTeam", () => [{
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
      name: "member_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "member_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetJoinableTeamsByDomainResponse
     */
    const GetJoinableTeamsByDomainResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetJoinableTeamsByDomainResponse", () => [{
      no: 1,
      name: "teams",
      kind: "message",
      T: JoinableTeam,
      repeated: true
    }, {
      no: 2,
      name: "email_domain",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pending_invite_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.JoinTeamByDomainRequest
     */
    const JoinTeamByDomainRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.JoinTeamByDomainRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.JoinTeamByDomainResponse
     */
    const JoinTeamByDomainResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.JoinTeamByDomainResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamDomainJoinSettingRequest
     */
    const UpdateTeamDomainJoinSettingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamDomainJoinSettingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "allow_domain_join",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "enabled_domains",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "enforce_invite_domain_on_accept",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamDomainJoinSettingResponse
     */
    const UpdateTeamDomainJoinSettingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamDomainJoinSettingResponse", []);

    /**
     * Get unique professional email domains from team members
     *
     * @generated from message aiserver.v1.GetTeamMemberDomainsRequest
     */
    const GetTeamMemberDomainsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamMemberDomainsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.TeamMemberDomain
     */
    const TeamMemberDomain = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamMemberDomain", () => [{
      no: 1,
      name: "domain",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "member_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "is_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamMemberDomainsResponse
     */
    const GetTeamMemberDomainsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamMemberDomainsResponse", () => [{
      no: 1,
      name: "domains",
      kind: "message",
      T: TeamMemberDomain,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamIdForReactivationRequest
     */
    const GetTeamIdForReactivationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamIdForReactivationRequest", []);

    /**
     * @generated from message aiserver.v1.GetTeamIdForReactivationResponse
     */
    const GetTeamIdForReactivationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamIdForReactivationResponse", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "is_eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);