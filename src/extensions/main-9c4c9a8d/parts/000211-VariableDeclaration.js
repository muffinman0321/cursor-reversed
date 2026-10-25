const EnterpriseGrokMigrationIssue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnterpriseGrokMigrationIssue", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "members",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "member_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "team_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Whether the organization can migrate into Grok, as of one eligibility check.
     * Starting the migration checks again before anything is written.
     *
     * @generated from message aiserver.v1.EnterpriseGrokMigrationEligibility
     */
    const EnterpriseGrokMigrationEligibility = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnterpriseGrokMigrationEligibility", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnterpriseGrokMigrationEligibilityStatus)
    }, {
      no: 2,
      name: "issues",
      kind: "message",
      T: EnterpriseGrokMigrationIssue,
      repeated: true
    }, {
      no: 3,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "started_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }, {
      no: 5,
      name: "completed_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CheckEnterpriseGrokMigrationEligibilityRequest
     */
    const CheckEnterpriseGrokMigrationEligibilityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckEnterpriseGrokMigrationEligibilityRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CheckEnterpriseGrokMigrationEligibilityResponse
     */
    const CheckEnterpriseGrokMigrationEligibilityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckEnterpriseGrokMigrationEligibilityResponse", () => [{
      no: 1,
      name: "eligibility",
      kind: "message",
      T: EnterpriseGrokMigrationEligibility
    }]);

    /**
     * @generated from message aiserver.v1.StartEnterpriseGrokMigrationRequest
     */
    const StartEnterpriseGrokMigrationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartEnterpriseGrokMigrationRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "acknowledgments",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "terms_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "marketing_opted_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StartEnterpriseGrokMigrationResponse
     */
    const StartEnterpriseGrokMigrationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartEnterpriseGrokMigrationResponse", () => [{
      no: 1,
      name: "migration",
      kind: "message",
      T: EnterpriseGrokMigration
    }]);

    /**
     * @generated from message aiserver.v1.GetEnterpriseGrokMigrationStatusRequest
     */
    const GetEnterpriseGrokMigrationStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnterpriseGrokMigrationStatusRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetEnterpriseGrokMigrationStatusResponse
     */
    const GetEnterpriseGrokMigrationStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnterpriseGrokMigrationStatusResponse", () => [{
      no: 1,
      name: "migration",
      kind: "message",
      T: EnterpriseGrokMigration,
      opt: true
    }, {
      no: 2,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "eligibility",
      kind: "message",
      T: EnterpriseGrokMigrationEligibility,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationTeamAdminCandidatesRequest
     */
    const GetOrganizationTeamAdminCandidatesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationTeamAdminCandidatesRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationTeamAdminCandidate
     */
    const OrganizationTeamAdminCandidate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationTeamAdminCandidate", () => [{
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
      name: "first_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "last_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationTeamAdminCandidatesResponse
     */
    const GetOrganizationTeamAdminCandidatesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationTeamAdminCandidatesResponse", () => [{
      no: 1,
      name: "candidates",
      kind: "message",
      T: OrganizationTeamAdminCandidate,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationGroup
     */
    const OrganizationGroup = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationGroup", () => [{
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
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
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
      name: "anthropic_efs_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AnthropicEfsStatus)
    }, {
      no: 13,
      name: "is_idp_synced",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationGroupsRequest
     */
    const GetOrganizationGroupsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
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
     * @generated from message aiserver.v1.GetOrganizationGroupsResponse
     */
    const GetOrganizationGroupsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupsResponse", () => [{
      no: 1,
      name: "groups",
      kind: "message",
      T: OrganizationGroup,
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
     * @generated from message aiserver.v1.GetOrganizationGroupRequest
     */
    const GetOrganizationGroupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationGroupResponse
     */
    const GetOrganizationGroupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: OrganizationGroup
    }]);

    /**
     * @generated from message aiserver.v1.OrganizationGroupMember
     */
    const OrganizationGroupMember = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OrganizationGroupMember", () => [{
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
      name: "is_admin",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "monthly_spending_limit_dollars",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "monthly_usage_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationGroupMembersRequest
     */
    const GetOrganizationGroupMembersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupMembersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "page",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "search_term",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "sort_by",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "sort_direction",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationGroupMembersResponse
     */
    const GetOrganizationGroupMembersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupMembersResponse", () => [{
      no: 1,
      name: "members",
      kind: "message",
      T: OrganizationGroupMember,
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
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationGroupMemberRequest
     */
    const UpdateOrganizationGroupMemberRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupMemberRequest", () => [{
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
     * @generated from message aiserver.v1.UpdateOrganizationGroupMemberResponse
     */
    const UpdateOrganizationGroupMemberResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupMemberResponse", () => [{
      no: 1,
      name: "member",
      kind: "message",
      T: OrganizationGroupMember
    }]);

    /**
     * @generated from message aiserver.v1.CreateOrganizationGroupRequest
     */
    const CreateOrganizationGroupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateOrganizationGroupRequest", () => [{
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
      name: "scim_mapping",
      kind: "message",
      T: CreateOrganizationGroupScimMapping,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateOrganizationGroupScimMapping
     */
    const CreateOrganizationGroupScimMapping = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateOrganizationGroupScimMapping", () => [{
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
     * @generated from message aiserver.v1.CreateOrganizationGroupResponse
     */
    const CreateOrganizationGroupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateOrganizationGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: OrganizationGroup
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationGroupRequest
     */
    const UpdateOrganizationGroupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupRequest", () => [{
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
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationGroupResponse
     */
    const UpdateOrganizationGroupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: OrganizationGroup
    }]);

    /**
     * @generated from message aiserver.v1.DeleteOrganizationGroupRequest
     */
    const DeleteOrganizationGroupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteOrganizationGroupRequest", () => [{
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
     * @generated from message aiserver.v1.DeleteOrganizationGroupResponse
     */
    const DeleteOrganizationGroupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteOrganizationGroupResponse", []);

    /**
     * @generated from message aiserver.v1.GetOrganizationGroupAutorunSettingsRequest
     */
    const GetOrganizationGroupAutorunSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupAutorunSettingsRequest", () => [{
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
     * @generated from message aiserver.v1.GetOrganizationGroupAutorunSettingsResponse
     */
    const GetOrganizationGroupAutorunSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupAutorunSettingsResponse", () => [{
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
     * @generated from message aiserver.v1.UpdateOrganizationGroupAutorunSettingsRequest
     */
    const UpdateOrganizationGroupAutorunSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutorunSettingsRequest", () => [{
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
      name: "auto_run_controls",
      kind: "message",
      T: AutoRunControls
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationGroupAutorunSettingsResponse
     */
    const UpdateOrganizationGroupAutorunSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutorunSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.GetOrganizationGroupMcpSettingsRequest
     */
    const GetOrganizationGroupMcpSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupMcpSettingsRequest", () => [{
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
     * @generated from message aiserver.v1.GetOrganizationGroupMcpSettingsResponse
     */
    const GetOrganizationGroupMcpSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupMcpSettingsResponse", () => [{
      no: 1,
      name: "allowed_mcp_configuration",
      kind: "message",
      T: AllowedMCPConfiguration
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationGroupMcpSettingsRequest
     */
    const UpdateOrganizationGroupMcpSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupMcpSettingsRequest", () => [{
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
      name: "allowed_mcp_configuration",
      kind: "message",
      T: AllowedMCPConfiguration
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationGroupMcpSettingsResponse
     */
    const UpdateOrganizationGroupMcpSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupMcpSettingsResponse", []);

    /**
     * `file_json` is a versioned JSON document holding only the allowed and denied
     * MCP server lists of one team or organization group. Export writes it; import
     * reads it and only adds rows.
     *
     * @generated from message aiserver.v1.ExportOrganizationGroupMcpAllowlistRequest
     */
    const ExportOrganizationGroupMcpAllowlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExportOrganizationGroupMcpAllowlistRequest", () => [{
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
     * @generated from message aiserver.v1.ExportOrganizationGroupMcpAllowlistResponse
     */
    const ExportOrganizationGroupMcpAllowlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExportOrganizationGroupMcpAllowlistResponse", () => [{
      no: 1,
      name: "file_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ExportTeamMcpAllowlistRequest
     */
    const ExportTeamMcpAllowlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExportTeamMcpAllowlistRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ExportTeamMcpAllowlistResponse
     */
    const ExportTeamMcpAllowlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExportTeamMcpAllowlistResponse", () => [{
      no: 1,
      name: "file_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.McpAllowlistImportIssue
     */
    const McpAllowlistImportIssue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpAllowlistImportIssue", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.McpAllowlistImportRow
     */
    const McpAllowlistImportRow = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpAllowlistImportRow", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "list",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(McpAllowlistImportList)
    }, {
      no: 3,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(McpAllowlistImportRowStatus)
    }, {
      no: 4,
      name: "incoming",
      kind: "message",
      T: AllowedMCPServer
    }, {
      no: 5,
      name: "existing",
      kind: "message",
      T: AllowedMCPServer,
      opt: true
    }, {
      no: 6,
      name: "existing_list",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(McpAllowlistImportList)
    }]);

    /**
     * @generated from message aiserver.v1.McpAllowlistImportPlan
     */
    const McpAllowlistImportPlan = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpAllowlistImportPlan", () => [{
      no: 1,
      name: "rows",
      kind: "message",
      T: McpAllowlistImportRow,
      repeated: true
    }, {
      no: 2,
      name: "base_fingerprint",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "target_inherits_team_policy",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.McpAllowlistImportResult
     */
    const McpAllowlistImportResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.McpAllowlistImportResult", () => [{
      no: 1,
      name: "issues",
      kind: "message",
      T: McpAllowlistImportIssue,
      repeated: true
    }, {
      no: 2,
      name: "plan",
      kind: "message",
      T: McpAllowlistImportPlan
    }, {
      no: 3,
      name: "applied",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ImportOrganizationGroupMcpAllowlistRequest
     */
    const ImportOrganizationGroupMcpAllowlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ImportOrganizationGroupMcpAllowlistRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "file_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "dry_run",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "base_fingerprint",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "use_file_row_keys",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "acknowledge_replaces_team_policy",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ImportOrganizationGroupMcpAllowlistResponse
     */
    const ImportOrganizationGroupMcpAllowlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ImportOrganizationGroupMcpAllowlistResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: McpAllowlistImportResult
    }]);

    /**
     * @generated from message aiserver.v1.ImportTeamMcpAllowlistRequest
     */
    const ImportTeamMcpAllowlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ImportTeamMcpAllowlistRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "file_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "dry_run",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "base_fingerprint",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "use_file_row_keys",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ImportTeamMcpAllowlistResponse
     */
    const ImportTeamMcpAllowlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ImportTeamMcpAllowlistResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: McpAllowlistImportResult
    }]);

    /**
     * @generated from message aiserver.v1.ResetOrganizationGroupAgentRunModeToAutoReviewRequest
     */
    const ResetOrganizationGroupAgentRunModeToAutoReviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResetOrganizationGroupAgentRunModeToAutoReviewRequest", () => [{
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
     * @generated from message aiserver.v1.ResetOrganizationGroupAgentRunModeToAutoReviewResponse
     */
    const ResetOrganizationGroupAgentRunModeToAutoReviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResetOrganizationGroupAgentRunModeToAutoReviewResponse", () => [{
      no: 1,
      name: "issued_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationGroupModelAllowlistRequest
     */
    const GetOrganizationGroupModelAllowlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupModelAllowlistRequest", () => [{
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
     * @generated from message aiserver.v1.GetOrganizationGroupModelAllowlistResponse
     */
    const GetOrganizationGroupModelAllowlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupModelAllowlistResponse", () => [{
      no: 1,
      name: "model_allowlist",
      kind: "message",
      T: ModelAllowlist,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationGroupModelAllowlistRequest
     */
    const UpdateOrganizationGroupModelAllowlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupModelAllowlistRequest", () => [{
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
      name: "model_allowlist",
      kind: "message",
      T: ModelAllowlist,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationGroupModelAllowlistResponse
     */
    const UpdateOrganizationGroupModelAllowlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupModelAllowlistResponse", []);

    /**
     * @generated from message aiserver.v1.GetOrganizationGroupAutoReviewSettingsRequest
     */
    const GetOrganizationGroupAutoReviewSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupAutoReviewSettingsRequest", () => [{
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
     * @generated from message aiserver.v1.GetOrganizationGroupAutoReviewSettingsResponse
     */
    const GetOrganizationGroupAutoReviewSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupAutoReviewSettingsResponse", () => [{
      no: 1,
      name: "auto_review",
      kind: "message",
      T: AutoReviewInstructions
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationGroupAutoReviewSettingsRequest
     */
    const UpdateOrganizationGroupAutoReviewSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutoReviewSettingsRequest", () => [{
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
      name: "auto_review",
      kind: "message",
      T: AutoReviewInstructions
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationGroupAutoReviewSettingsResponse
     */
    const UpdateOrganizationGroupAutoReviewSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutoReviewSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.GetOrganizationGroupSmartAutoSettingsRequest
     */
    const GetOrganizationGroupSmartAutoSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationGroupSmartAutoSettingsRequest", () => [{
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