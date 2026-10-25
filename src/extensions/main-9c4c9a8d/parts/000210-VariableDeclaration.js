const ListOrganizationIdentityProvidersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListOrganizationIdentityProvidersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListOrganizationIdentityProvidersResponse
     */
    const ListOrganizationIdentityProvidersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListOrganizationIdentityProvidersResponse", () => [{
      no: 1,
      name: "providers",
      kind: "message",
      T: OrganizationIdentityProvider,
      repeated: true
    }, {
      no: 2,
      name: "merge_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "scim_inside_identity_provider_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationIdentityProviderSsoSettingsRequest
     */
    const UpdateOrganizationIdentityProviderSsoSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationIdentityProviderSsoSettingsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "identity_provider_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "allow_sso",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationIdentityProviderAllowDomainJoinRequest
     */
    const SetOrganizationIdentityProviderAllowDomainJoinRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationIdentityProviderAllowDomainJoinRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "identity_provider_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "allow_domain_join",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.AddOrganizationIdentityProviderDomainJoinRequest
     */
    const AddOrganizationIdentityProviderDomainJoinRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddOrganizationIdentityProviderDomainJoinRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "identity_provider_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "domain",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveOrganizationIdentityProviderDomainJoinRequest
     */
    const RemoveOrganizationIdentityProviderDomainJoinRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveOrganizationIdentityProviderDomainJoinRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "identity_provider_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "domain",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationIdentityProviderResponse
     */
    const UpdateOrganizationIdentityProviderResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationIdentityProviderResponse", () => [{
      no: 1,
      name: "provider",
      kind: "message",
      T: OrganizationIdentityProvider
    }]);

    /**
     * Enqueue an async merge of a (non-default) identity provider into the
     * organization-level identity provider. The merge runs in the background; the
     * returned request_public_id identifies the OrganizationMergeIdpRequest.
     *
     * @generated from message aiserver.v1.MergeOrganizationIdentityProviderRequest
     */
    const MergeOrganizationIdentityProviderRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MergeOrganizationIdentityProviderRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "source_identity_provider_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.MergeOrganizationIdentityProviderResponse
     */
    const MergeOrganizationIdentityProviderResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MergeOrganizationIdentityProviderResponse", () => [{
      no: 1,
      name: "request_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Dry-run the merge preconditions for a source→target pair without mutating
     * anything, so the UI can show exactly the prerequisites that apply to this
     * specific merge (and disable the action when it would be blocked).
     *
     * @generated from message aiserver.v1.PreflightMergeOrganizationIdentityProviderRequest
     */
    const PreflightMergeOrganizationIdentityProviderRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreflightMergeOrganizationIdentityProviderRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "source_identity_provider_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A reason a merge can't proceed (e.g. source has SCIM connected, a team uses
     * domain join, the target requires a user directory, or the target SSO can't
     * authenticate the source's users). code is a stable machine-readable key;
     * message is the human-readable explanation.
     *
     * @generated from message aiserver.v1.OrganizationMergeIdpBlocker
     */
    const OrganizationMergeIdpBlocker = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationMergeIdpBlocker", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PreflightMergeOrganizationIdentityProviderResponse
     */
    const PreflightMergeOrganizationIdentityProviderResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreflightMergeOrganizationIdentityProviderResponse", () => [{
      no: 1,
      name: "can_merge",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "blockers",
      kind: "message",
      T: OrganizationMergeIdpBlocker,
      repeated: true
    }]);

    /**
     * Status/progress of an OrganizationMergeIdpRequest, for operator/admin
     * visibility. status/current_phase mirror the backend enum string values.
     *
     * @generated from message aiserver.v1.OrganizationMergeIdpRequestInfo
     */
    const OrganizationMergeIdpRequestInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationMergeIdpRequestInfo", () => [{
      no: 1,
      name: "request_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "current_phase",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "source_identity_provider_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "target_identity_provider_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "total_users",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "processed_users",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "moved_membership_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "skipped_membership_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 10,
      name: "failed_membership_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 11,
      name: "last_error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 13,
      name: "started_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 14,
      name: "completed_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 15,
      name: "source_deletion_eligible_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationMergeIdpRequestRequest
     */
    const GetOrganizationMergeIdpRequestRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationMergeIdpRequestRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "request_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationMergeIdpRequestResponse
     */
    const GetOrganizationMergeIdpRequestResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationMergeIdpRequestResponse", () => [{
      no: 1,
      name: "request",
      kind: "message",
      T: OrganizationMergeIdpRequestInfo
    }]);

    /**
     * @generated from message aiserver.v1.ListOrganizationMergeIdpRequestsRequest
     */
    const ListOrganizationMergeIdpRequestsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListOrganizationMergeIdpRequestsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListOrganizationMergeIdpRequestsResponse
     */
    const ListOrganizationMergeIdpRequestsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListOrganizationMergeIdpRequestsResponse", () => [{
      no: 1,
      name: "requests",
      kind: "message",
      T: OrganizationMergeIdpRequestInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.MoveOrganizationMemberToTeamRequest
     */
    const MoveOrganizationMemberToTeamRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MoveOrganizationMemberToTeamRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "destination_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.MoveOrganizationMemberToTeamResponse
     */
    const MoveOrganizationMemberToTeamResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MoveOrganizationMemberToTeamResponse", () => [{
      no: 1,
      name: "moved",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationMemberTeamsRequest
     */
    const SetOrganizationMemberTeamsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationMemberTeamsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "team_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationMemberTeamsResponse
     */
    const SetOrganizationMemberTeamsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationMemberTeamsResponse", () => [{
      no: 1,
      name: "changed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "added_team_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 3,
      name: "removed_team_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RemoveOrganizationMemberRequest
     */
    const RemoveOrganizationMemberRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveOrganizationMemberRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveOrganizationMemberResponse
     */
    const RemoveOrganizationMemberResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveOrganizationMemberResponse", () => [{
      no: 1,
      name: "removed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "removed_team_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationMemberTeamMove
     */
    const OrganizationMemberTeamMove = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationMemberTeamMove", () => [{
      no: 1,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "destination_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "destination_team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.BulkMoveOrganizationMembersRequest
     */
    const BulkMoveOrganizationMembersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BulkMoveOrganizationMembersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "moves",
      kind: "message",
      T: OrganizationMemberTeamMove,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.BulkOrganizationMemberMoveResult
     */
    const BulkOrganizationMemberMoveResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BulkOrganizationMemberMoveResult", () => [{
      no: 1,
      name: "added_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "removed_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.BulkMoveOrganizationMembersResponse
     */
    const BulkMoveOrganizationMembersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BulkMoveOrganizationMembersResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: BulkOrganizationMemberMoveResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StartBulkMoveOrganizationMembersRequest
     */
    const StartBulkMoveOrganizationMembersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartBulkMoveOrganizationMembersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "moves",
      kind: "message",
      T: OrganizationMemberTeamMove,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StartBulkMoveOrganizationMembersResponse
     */
    const StartBulkMoveOrganizationMembersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartBulkMoveOrganizationMembersResponse", () => [{
      no: 1,
      name: "job_handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundJobRequest
     */
    const GetBackgroundJobRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundJobRequest", () => [{
      no: 1,
      name: "job_handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Generic, job-agnostic status snapshot for a background job. `phase` mirrors
     * the task-progress phase (e.g. "initializing"/"started"/"completed"); a
     * non-empty `error` indicates failure regardless of phase. `result_json` is an
     * opaque, job-defined result payload.
     *
     * @generated from message aiserver.v1.BackgroundJobStatus
     */
    const BackgroundJobStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundJobStatus", () => [{
      no: 1,
      name: "phase",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "percent_done",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 3,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "metadata",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 6,
      name: "result_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundJobResponse
     */
    const GetBackgroundJobResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundJobResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: BackgroundJobStatus,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationMemberRoleRequest
     */
    const SetOrganizationMemberRoleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationMemberRoleRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UserOrganizationRole)
    }]);

    /**
     * @generated from message aiserver.v1.SetOrganizationMemberRoleResponse
     */
    const SetOrganizationMemberRoleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetOrganizationMemberRoleResponse", () => [{
      no: 1,
      name: "updated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UserOrganizationRole)
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationRequest
     */
    const UpdateOrganizationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationResponse
     */
    const UpdateOrganizationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationResponse", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationTeamRequest
     */
    const UpdateOrganizationTeamRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationTeamRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationTeamResponse
     */
    const UpdateOrganizationTeamResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationTeamResponse", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateOrganizationTeamRequest
     */
    const CreateOrganizationTeamRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateOrganizationTeamRequest", () => [{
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
      name: "slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "owner_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "scim_mapping",
      kind: "message",
      T: CreateOrganizationTeamScimMapping,
      opt: true
    }, {
      no: 6,
      name: "identity_provider_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CreateOrganizationTeamIdentityProviderMode)
    }, {
      no: 7,
      name: "settings_copy",
      kind: "message",
      T: OrganizationTeamSettingsCopy,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationTeamSettingsCopy
     */
    const OrganizationTeamSettingsCopy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopy", () => [{
      no: 1,
      name: "source_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "categories",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OrganizationTeamSettingsCopyCategory),
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationTeamSettingsCopyCategoryResult
     */
    const OrganizationTeamSettingsCopyCategoryResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopyCategoryResult", () => [{
      no: 1,
      name: "category",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OrganizationTeamSettingsCopyCategory)
    }, {
      no: 2,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OrganizationTeamSettingsCopyOutcome)
    }, {
      no: 3,
      name: "item_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PreviewOrganizationTeamSettingsCopyRequest
     */
    const PreviewOrganizationTeamSettingsCopyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewOrganizationTeamSettingsCopyRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "settings_copy",
      kind: "message",
      T: OrganizationTeamSettingsCopy
    }, {
      no: 3,
      name: "target_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PreviewOrganizationTeamSettingsCopyResponse
     */
    const PreviewOrganizationTeamSettingsCopyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewOrganizationTeamSettingsCopyResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: OrganizationTeamSettingsCopyCategoryResult,
      repeated: true
    }, {
      no: 2,
      name: "reconnect_types",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "existing_team",
      kind: "message",
      T: OrganizationTeamSettingsCopyExistingTeamPreview
    }]);

    /**
     * What a copy onto an existing team would change there.
     *
     * @generated from message aiserver.v1.OrganizationTeamSettingsCopyExistingTeamPreview
     */
    const OrganizationTeamSettingsCopyExistingTeamPreview = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopyExistingTeamPreview", () => [{
      no: 1,
      name: "changed_areas",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "setup_scripts_removed_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "team_rules",
      kind: "message",
      T: OrganizationTeamSettingsCopyGrokBotTeamRules
    }, {
      no: 4,
      name: "refused_reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Grok Bot team rules (team-owned, agent type SAND) a copy onto an existing
     * team adds. Additive: a source rule whose name the destination already uses
     * for a team rule is skipped, and the destination's own rules are never
     * changed or removed.
     *
     * @generated from message aiserver.v1.OrganizationTeamSettingsCopyGrokBotTeamRules
     */
    const OrganizationTeamSettingsCopyGrokBotTeamRules = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopyGrokBotTeamRules", () => [{
      no: 1,
      name: "added_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "skipped_existing_name_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "not_copied_reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * One-time copy of selected team-owned policy from one active team onto
     * another active enterprise team of the same organization. Unlike the
     * create-time copy, the destination already has policy: each selected
     * category is replaced wholesale by the source's (sections the source never
     * set are cleared on the destination). Exactly one of
     * ORGANIZATION_TEAM_SETTINGS_COPY_CATEGORY_MODELS and
     * ORGANIZATION_TEAM_SETTINGS_COPY_CATEGORY_GROK_BOT is accepted per request;
     * other categories have no defined replace semantics for a team with existing
     * rows and members. A models copy is written through the regular team
     * settings save, with the validation the destination's Models page save runs.
     * Grok Bot team rules are the exception to replace: see
     * OrganizationTeamSettingsCopyGrokBotTeamRules.
     *
     * @generated from message aiserver.v1.CopyOrganizationTeamSettingsToTeamRequest
     */
    const CopyOrganizationTeamSettingsToTeamRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CopyOrganizationTeamSettingsToTeamRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "target_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "settings_copy",
      kind: "message",
      T: OrganizationTeamSettingsCopy
    }]);

    /**
     * @generated from message aiserver.v1.CopyOrganizationTeamSettingsToTeamResponse
     */
    const CopyOrganizationTeamSettingsToTeamResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CopyOrganizationTeamSettingsToTeamResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: OrganizationTeamSettingsCopyCategoryResult,
      repeated: true
    }, {
      no: 2,
      name: "team_rules",
      kind: "message",
      T: OrganizationTeamSettingsCopyGrokBotTeamRules
    }]);

    /**
     * The teams CopyOrganizationTeamSettingsToTeam can copy `category` from onto
     * target_team_id: the organization's other active teams whose copy would not
     * be refused as empty. For Grok Bot that is a policy section that survives
     * the target's privacy mode, or a team setup script; for models it is a model
     * setting that differs from the defaults. Refused under the same preflight as
     * the copy: its rollout gates, organization containment, and an enterprise
     * target.
     *
     * @generated from message aiserver.v1.ListOrganizationTeamSettingsCopySourcesRequest
     */
    const ListOrganizationTeamSettingsCopySourcesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListOrganizationTeamSettingsCopySourcesRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "target_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "category",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OrganizationTeamSettingsCopyCategory),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListOrganizationTeamSettingsCopySourcesResponse
     */
    const ListOrganizationTeamSettingsCopySourcesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListOrganizationTeamSettingsCopySourcesResponse", () => [{
      no: 1,
      name: "source_teams",
      kind: "message",
      T: OrganizationTeamSettingsCopySourceTeam,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationTeamSettingsCopySourceTeam
     */
    const OrganizationTeamSettingsCopySourceTeam = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopySourceTeam", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Subset of CreateScimTargetMappingRequest used when creating a team and its
     * SCIM mapping in a single transaction. `target_id` and `target_type` are
     * derived server-side from the team that's being created.
     *
     * @generated from message aiserver.v1.CreateOrganizationTeamScimMapping
     */
    const CreateOrganizationTeamScimMapping = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateOrganizationTeamScimMapping", () => [{
      no: 1,
      name: "scim_directory_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "scim_group_external_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateOrganizationTeamResponse
     */
    const CreateOrganizationTeamResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateOrganizationTeamResponse", () => [{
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
      name: "slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "settings_copy_results",
      kind: "message",
      T: OrganizationTeamSettingsCopyCategoryResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.EnterpriseGrokMigration
     */
    const EnterpriseGrokMigration = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnterpriseGrokMigration", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnterpriseGrokMigrationStatus)
    }, {
      no: 3,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "reason_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "consented_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }, {
      no: 6,
      name: "completed_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }, {
      no: 7,
      name: "issues",
      kind: "message",
      T: EnterpriseGrokMigrationIssue,
      repeated: true
    }]);