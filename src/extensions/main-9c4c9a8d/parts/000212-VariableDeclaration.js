const GetOrganizationGroupSmartAutoSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupSmartAutoSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: SmartAutoSettings
    }, {
      no: 2,
      name: "can_enable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "new_chat_nudge_all_to_smart_auto",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "member_team_conflicts",
      kind: "message",
      T: SmartAutoMemberTeamConflict,
      repeated: true
    }, {
      no: 5,
      name: "models_auto_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "new_chat_nudge_all_to_smart_auto_optimize_for",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationGroupSmartAutoSettingsRequest
     */
    const UpdateOrganizationGroupSmartAutoSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupSmartAutoSettingsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "settings",
      kind: "message",
      T: SmartAutoSettings
    }, {
      no: 4,
      name: "new_chat_nudge_all_to_smart_auto",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "models_auto_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "new_chat_nudge_all_to_smart_auto_optimize_for",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationGroupSmartAutoSettingsResponse
     */
    const UpdateOrganizationGroupSmartAutoSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupSmartAutoSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest
     */
    const CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse
     */
    const CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse", () => [{
      no: 1,
      name: "enrollment_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_profile_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RequestOrganizationGroupAnthropicEfsRequest
     */
    const RequestOrganizationGroupAnthropicEfsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RequestOrganizationGroupAnthropicEfsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.RequestOrganizationGroupAnthropicEfsResponse
     */
    const RequestOrganizationGroupAnthropicEfsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RequestOrganizationGroupAnthropicEfsResponse", () => [{
      no: 1,
      name: "anthropic_efs_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AnthropicEfsStatus)
    }]);

    /**
     * @generated from message aiserver.v1.RequestOrganizationAnthropicEfsRequest
     */
    const RequestOrganizationAnthropicEfsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RequestOrganizationAnthropicEfsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RequestOrganizationAnthropicEfsResponse
     */
    const RequestOrganizationAnthropicEfsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RequestOrganizationAnthropicEfsResponse", () => [{
      no: 1,
      name: "anthropic_efs_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AnthropicEfsStatus)
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationAnthropicEfsStatusRequest
     */
    const GetOrganizationAnthropicEfsStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationAnthropicEfsStatusRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationAnthropicEfsStatusResponse
     */
    const GetOrganizationAnthropicEfsStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationAnthropicEfsStatusResponse", () => [{
      no: 1,
      name: "anthropic_efs_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AnthropicEfsStatus)
    }, {
      no: 2,
      name: "can_request_anthropic_efs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ReviewAnthropicEfsRequestInternalRequest
     */
    const ReviewAnthropicEfsRequestInternalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReviewAnthropicEfsRequestInternalRequest", () => [{
      no: 1,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      oneof: "target"
    }, {
      no: 3,
      name: "organization_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      oneof: "target"
    }, {
      no: 2,
      name: "decision",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AnthropicEfsReviewDecision)
    }]);

    /**
     * @generated from message aiserver.v1.ReviewAnthropicEfsRequestInternalResponse
     */
    const ReviewAnthropicEfsRequestInternalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReviewAnthropicEfsRequestInternalResponse", () => [{
      no: 1,
      name: "anthropic_efs_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AnthropicEfsStatus)
    }]);

    /**
     * @generated from message aiserver.v1.AddOrganizationGroupMembersRequest
     */
    const AddOrganizationGroupMembersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddOrganizationGroupMembersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "user_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AddOrganizationGroupMembersResponse
     */
    const AddOrganizationGroupMembersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddOrganizationGroupMembersResponse", () => [{
      no: 1,
      name: "added_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveOrganizationGroupMembersRequest
     */
    const RemoveOrganizationGroupMembersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveOrganizationGroupMembersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "user_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RemoveOrganizationGroupMembersResponse
     */
    const RemoveOrganizationGroupMembersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveOrganizationGroupMembersResponse", () => [{
      no: 1,
      name: "removed_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * A service account holding an active SERVICE_ACCOUNT -> GROUP membership
     * edge on an organization group — the same edge shape user members have.
     *
     * @generated from message aiserver.v1.OrganizationGroupServiceAccountMember
     */
    const OrganizationGroupServiceAccountMember = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationGroupServiceAccountMember", () => [{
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
      name: "owning_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "owning_team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "joined_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationGroupServiceAccountMembersRequest
     */
    const GetOrganizationGroupServiceAccountMembersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupServiceAccountMembersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationGroupServiceAccountMembersResponse
     */
    const GetOrganizationGroupServiceAccountMembersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupServiceAccountMembersResponse", () => [{
      no: 1,
      name: "service_accounts",
      kind: "message",
      T: OrganizationGroupServiceAccountMember,
      repeated: true
    }]);

    /**
     * A service account eligible for organization-group membership: unarchived
     * and owned by one of the organization's linked teams.
     *
     * @generated from message aiserver.v1.OrganizationServiceAccount
     */
    const OrganizationServiceAccount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationServiceAccount", () => [{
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
      name: "owning_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "owning_team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationServiceAccountsRequest
     */
    const GetOrganizationServiceAccountsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationServiceAccountsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationServiceAccountsResponse
     */
    const GetOrganizationServiceAccountsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationServiceAccountsResponse", () => [{
      no: 1,
      name: "service_accounts",
      kind: "message",
      T: OrganizationServiceAccount,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AddOrganizationGroupServiceAccountsRequest
     */
    const AddOrganizationGroupServiceAccountsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddOrganizationGroupServiceAccountsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "service_account_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AddOrganizationGroupServiceAccountsResponse
     */
    const AddOrganizationGroupServiceAccountsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddOrganizationGroupServiceAccountsResponse", () => [{
      no: 1,
      name: "added_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveOrganizationGroupServiceAccountsRequest
     */
    const RemoveOrganizationGroupServiceAccountsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveOrganizationGroupServiceAccountsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "service_account_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RemoveOrganizationGroupServiceAccountsResponse
     */
    const RemoveOrganizationGroupServiceAccountsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveOrganizationGroupServiceAccountsResponse", () => [{
      no: 1,
      name: "removed_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.TeamGroup
     */
    const TeamGroup = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamGroup", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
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
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "updated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "member_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "monthly_spending_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "ant_cyber_approved",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "ant_cyber_verification_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AnthropicCyberVerificationStatus),
      opt: true
    }, {
      no: 11,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GroupVisibility)
    }, {
      no: 12,
      name: "grok_bot_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "cloud_agent_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "anthropic_efs_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AnthropicEfsStatus)
    }, {
      no: 14,
      name: "is_idp_synced",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 16,
      name: "slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupsRequest
     */
    const GetTeamGroupsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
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
      name: "search_term",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupsResponse
     */
    const GetTeamGroupsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupsResponse", () => [{
      no: 1,
      name: "groups",
      kind: "message",
      T: TeamGroup,
      repeated: true
    }, {
      no: 2,
      name: "total_groups",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "total_pages",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupRequest
     */
    const GetTeamGroupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupResponse
     */
    const GetTeamGroupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: TeamGroup
    }]);

    /**
     * @generated from message aiserver.v1.TeamGroupMember
     */
    const TeamGroupMember = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamGroupMember", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "first_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "last_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "joined_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "monthly_spending_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "included_spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "overall_spend_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "fast_premium_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupMembersRequest
     */
    const GetTeamGroupMembersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupMembersRequest", () => [{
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
      name: "search_term",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "sort_by",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "sort_direction",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupMembersResponse
     */
    const GetTeamGroupMembersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupMembersResponse", () => [{
      no: 1,
      name: "members",
      kind: "message",
      T: TeamGroupMember,
      repeated: true
    }, {
      no: 2,
      name: "total_members",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "total_pages",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "is_pooled_plan",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "has_token_based_pricing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamGroupRequest
     */
    const CreateTeamGroupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamGroupRequest", () => [{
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
      name: "scim_mapping",
      kind: "message",
      T: CreateOrganizationGroupScimMapping,
      opt: true
    }, {
      no: 4,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GroupVisibility)
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamGroupResponse
     */
    const CreateTeamGroupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: TeamGroup
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupRequest
     */
    const UpdateTeamGroupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupRequest", () => [{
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
      name: "monthly_spending_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "clear_monthly_spending_limit_dollars",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GroupVisibility)
    }, {
      no: 7,
      name: "grok_bot_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "cloud_agent_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupResponse
     */
    const UpdateTeamGroupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: TeamGroup
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamGroupRequest
     */
    const DeleteTeamGroupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamGroupRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamGroupResponse
     */
    const DeleteTeamGroupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamGroupResponse", []);

    /**
     * @generated from message aiserver.v1.AddTeamGroupMembersRequest
     */
    const AddTeamGroupMembersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddTeamGroupMembersRequest", () => [{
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
      name: "user_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AddTeamGroupMembersResponse
     */
    const AddTeamGroupMembersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddTeamGroupMembersResponse", () => [{
      no: 1,
      name: "added_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveTeamGroupMembersRequest
     */
    const RemoveTeamGroupMembersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveTeamGroupMembersRequest", () => [{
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
      name: "user_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RemoveTeamGroupMembersResponse
     */
    const RemoveTeamGroupMembersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveTeamGroupMembersResponse", () => [{
      no: 1,
      name: "removed_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupMemberRequest
     */
    const UpdateTeamGroupMemberRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupMemberRequest", () => [{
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
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "monthly_spending_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "clear_monthly_spending_limit_dollars",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupMemberResponse
     */
    const UpdateTeamGroupMemberResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupMemberResponse", () => [{
      no: 1,
      name: "member",
      kind: "message",
      T: TeamGroupMember
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupAutorunSettingsRequest
     */
    const GetTeamGroupAutorunSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupAutorunSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupAutorunSettingsResponse
     */
    const GetTeamGroupAutorunSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupAutorunSettingsResponse", () => [{
      no: 1,
      name: "auto_run_controls",
      kind: "message",
      T: AutoRunControls
    }, {
      no: 2,
      name: "auto_review_run_mode_reset",
      kind: "message",
      T: AutoReviewRunModeReset
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupAutorunSettingsRequest
     */
    const UpdateTeamGroupAutorunSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupAutorunSettingsRequest", () => [{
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
      name: "auto_run_controls",
      kind: "message",
      T: AutoRunControls
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupAutorunSettingsResponse
     */
    const UpdateTeamGroupAutorunSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupAutorunSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.GetTeamGroupMcpSettingsRequest
     */
    const GetTeamGroupMcpSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupMcpSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupMcpSettingsResponse
     */
    const GetTeamGroupMcpSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupMcpSettingsResponse", () => [{
      no: 1,
      name: "allowed_mcp_configuration",
      kind: "message",
      T: AllowedMCPConfiguration
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupMcpSettingsRequest
     */
    const UpdateTeamGroupMcpSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupMcpSettingsRequest", () => [{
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
      name: "allowed_mcp_configuration",
      kind: "message",
      T: AllowedMCPConfiguration
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupMcpSettingsResponse
     */
    const UpdateTeamGroupMcpSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupMcpSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.ListBuiltinMcpServerToolsRequest
     */
    const ListBuiltinMcpServerToolsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBuiltinMcpServerToolsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "builtin_server",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListBuiltinMcpServerToolsResponse
     */
    const ListBuiltinMcpServerToolsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBuiltinMcpServerToolsResponse", () => [{
      no: 1,
      name: "tools",
      kind: "message",
      T: _agent_v1_mcp_pb_js__WEBPACK_IMPORTED_MODULE_1__.McpToolDefinition,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ExportTeamGroupMcpAllowlistRequest
     */
    const ExportTeamGroupMcpAllowlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExportTeamGroupMcpAllowlistRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ExportTeamGroupMcpAllowlistResponse
     */
    const ExportTeamGroupMcpAllowlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExportTeamGroupMcpAllowlistResponse", () => [{
      no: 1,
      name: "file_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);