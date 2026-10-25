const UpdateRoleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateRoleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "role",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamRole)
    }, {
      no: 4,
      name: "castle_request_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateRoleResponse
     */
    const UpdateRoleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateRoleResponse", []);

    /**
     * @generated from message aiserver.v1.RemoveMemberRequest
     */
    const RemoveMemberRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveMemberRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "castle_request_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RemoveMemberResponse
     */
    const RemoveMemberResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveMemberResponse", () => [{
      no: 1,
      name: "has_billing_cycle_usage",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetMemberRemovalInsightsRequest
     */
    const GetMemberRemovalInsightsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMemberRemovalInsightsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetMemberRemovalInsightsResponse
     */
    const GetMemberRemovalInsightsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetMemberRemovalInsightsResponse", () => [{
      no: 1,
      name: "last_active_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 2,
      name: "accepted_generated_lines_last_30_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ChangeSeatRequest
     */
    const ChangeSeatRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeSeatRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "new_seats",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ChangeSeatResponse
     */
    const ChangeSeatResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeSeatResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ChangeTeamSubscriptionRequest
     */
    const ChangeTeamSubscriptionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeTeamSubscriptionRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "new_num_seats",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "new_request_quota_per_seat",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ChangeTeamSubscriptionResponse
     */
    const ChangeTeamSubscriptionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeTeamSubscriptionResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetSignUpTypeRequest
     */
    const GetSignUpTypeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSignUpTypeRequest", []);

    /**
     * @generated from message aiserver.v1.GetSignUpTypeResponse
     */
    const GetSignUpTypeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSignUpTypeResponse", () => [{
      no: 1,
      name: "sign_up_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetSignUpTypeResponse_SignUpType)
    }]);

    /**
     * @generated from enum aiserver.v1.GetSignUpTypeResponse.SignUpType
     */
    const GetSignUpTypeResponse_SignUpType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetSignUpTypeResponse.SignUpType", [{
      no: 0,
      name: "SIGN_UP_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SIGN_UP_TYPE_AUTH_0",
      localName: "AUTH_0"
    }, {
      no: 2,
      name: "SIGN_UP_TYPE_GOOGLE",
      localName: "GOOGLE"
    }, {
      no: 3,
      name: "SIGN_UP_TYPE_GITHUB",
      localName: "GITHUB"
    }, {
      no: 4,
      name: "SIGN_UP_TYPE_WORKOS",
      localName: "WORKOS"
    }, {
      no: 5,
      name: "SIGN_UP_TYPE_GROK",
      localName: "GROK"
    }, {
      no: 6,
      name: "SIGN_UP_TYPE_X",
      localName: "X"
    }]);

    /**
     * @generated from message aiserver.v1.GetDownloadLinkRequest
     */
    const GetDownloadLinkRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDownloadLinkRequest", () => [{
      no: 1,
      name: "platform",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetDownloadLinkRequest_Platform)
    }]);

    /**
     * @generated from enum aiserver.v1.GetDownloadLinkRequest.Platform
     */
    const GetDownloadLinkRequest_Platform = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetDownloadLinkRequest.Platform", [{
      no: 0,
      name: "PLATFORM_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PLATFORM_MAC_APPLE_SILICON",
      localName: "MAC_APPLE_SILICON"
    }, {
      no: 2,
      name: "PLATFORM_MAC_INTEL",
      localName: "MAC_INTEL"
    }, {
      no: 3,
      name: "PLATFORM_MAC_UNIVERSAL",
      localName: "MAC_UNIVERSAL"
    }, {
      no: 4,
      name: "PLATFORM_WINDOWS",
      localName: "WINDOWS"
    }, {
      no: 5,
      name: "PLATFORM_LINUX",
      localName: "LINUX"
    }]);

    /**
     * @generated from message aiserver.v1.GetDownloadLinkResponse
     */
    const GetDownloadLinkResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDownloadLinkResponse", () => [{
      no: 1,
      name: "cached_download_link",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCliDownloadUrlRequest
     */
    const GetCliDownloadUrlRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCliDownloadUrlRequest", () => [{
      no: 1,
      name: "current_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "channel",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCliDownloadUrlResponse
     */
    const GetCliDownloadUrlResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCliDownloadUrlResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetSsoConfigurationLinksRequest
     */
    const GetSsoConfigurationLinksRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSsoConfigurationLinksRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetSsoConfigurationLinksResponse
     */
    const GetSsoConfigurationLinksResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSsoConfigurationLinksResponse", () => [{
      no: 1,
      name: "sso_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "domain_verification_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "sso_status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetScimConfigurationLinksRequest
     */
    const GetScimConfigurationLinksRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetScimConfigurationLinksRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetScimConfigurationLinksResponse
     */
    const GetScimConfigurationLinksResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetScimConfigurationLinksResponse", () => [{
      no: 1,
      name: "scim_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "scim_status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Org-scoped variant of GetScimConfigurationLinksResponse used by the new
     * organization-owned SCIM admin surface (ENT-1850). Exposes the per-
     * directory WorkOS `type` values as a list so the UI can pick its own
     * display rather than parsing a backend-joined string. We did not change
     * the cardinality of `GetScimConfigurationLinksResponse.scim_status` to
     * avoid a wire-breaking change for the existing team-level Directory
     * Groups flow that already ships this RPC to enterprise customers.
     *
     * @generated from message aiserver.v1.GetOrganizationScimConfigurationLinksResponse
     */
    const GetOrganizationScimConfigurationLinksResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationScimConfigurationLinksResponse", () => [{
      no: 1,
      name: "scim_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "scim_statuses",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SetAdminOnlyUsagePricingRequest
     */
    const SetAdminOnlyUsagePricingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetAdminOnlyUsagePricingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "admin_only_usage_pricing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetAdminOnlyUsagePricingResponse
     */
    const SetAdminOnlyUsagePricingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetAdminOnlyUsagePricingResponse", []);

    /**
     * @generated from message aiserver.v1.GetYearlyUpgradeEligibilityRequest
     */
    const GetYearlyUpgradeEligibilityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetYearlyUpgradeEligibilityRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetYearlyUpgradeEligibilityResponse
     */
    const GetYearlyUpgradeEligibilityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetYearlyUpgradeEligibilityResponse", () => [{
      no: 1,
      name: "eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpgradeToYearlyRequest
     */
    const UpgradeToYearlyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpgradeToYearlyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.UpgradeToYearlyResponse
     */
    const UpgradeToYearlyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpgradeToYearlyResponse", []);

    /**
     * @generated from message aiserver.v1.GetEnterpriseCTAEligibilityRequest
     */
    const GetEnterpriseCTAEligibilityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnterpriseCTAEligibilityRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetEnterpriseCTAEligibilityResponse
     */
    const GetEnterpriseCTAEligibilityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnterpriseCTAEligibilityResponse", () => [{
      no: 1,
      name: "eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetUsageBasedPremiumRequestsRequest
     */
    const GetUsageBasedPremiumRequestsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUsageBasedPremiumRequestsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetUsageBasedPremiumRequestsResponse
     */
    const GetUsageBasedPremiumRequestsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUsageBasedPremiumRequestsResponse", () => [{
      no: 1,
      name: "usage_based_premium_requests",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetUsageBasedPremiumRequestsRequest
     */
    const SetUsageBasedPremiumRequestsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUsageBasedPremiumRequestsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "usage_based_premium_requests",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetUsageBasedPremiumRequestsResponse
     */
    const SetUsageBasedPremiumRequestsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetUsageBasedPremiumRequestsResponse", []);

    /**
     * @generated from message aiserver.v1.GetReferralsRequest
     */
    const GetReferralsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetReferralsRequest", []);

    /**
     * @generated from message aiserver.v1.GetReferralsResponse
     */
    const GetReferralsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetReferralsResponse", () => [{
      no: 1,
      name: "num_referrals",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "referral_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetReferralCodesRequest
     */
    const GetReferralCodesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetReferralCodesRequest", []);

    /**
     * @generated from message aiserver.v1.GetReferralCodesResponse
     */
    const GetReferralCodesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetReferralCodesResponse", () => [{
      no: 1,
      name: "referral_codes",
      kind: "message",
      T: ReferralCodeEntry,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateP2PReferralLinkRequest
     */
    const CreateP2PReferralLinkRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateP2PReferralLinkRequest", []);

    /**
     * @generated from message aiserver.v1.CreateP2PReferralLinkResponse
     */
    const CreateP2PReferralLinkResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateP2PReferralLinkResponse", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "url_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetP2PReferralStatusRequest
     */
    const GetP2PReferralStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetP2PReferralStatusRequest", []);

    /**
     * @generated from message aiserver.v1.GetP2PReferralStatusResponse
     */
    const GetP2PReferralStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetP2PReferralStatusResponse", () => [{
      no: 1,
      name: "is_eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "url_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "successful_referrals",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "pending_referrals",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "remaining_cap",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "total_credit_cents_earned",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 22,
      name: "cycle_credit_cents_earned",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 8,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "cycle_start_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 11,
      name: "invited_referrals",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 12,
      name: "invited_reward_earned",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 13,
      name: "invited_signed_up",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 14,
      name: "invited_not_eligible",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 15,
      name: "invited_clawed_back",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 16,
      name: "cap_window_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 17,
      name: "referrer_credit_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 18,
      name: "referee_credit_cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 19,
      name: "currency",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 20,
      name: "referrer_mode",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 21,
      name: "referee_mode",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 23,
      name: "remaining_redemption_cap",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 24,
      name: "rewarded_referrals",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.SendP2PReferralInvitesRequest
     */
    const SendP2PReferralInvitesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SendP2PReferralInvitesRequest", () => [{
      no: 1,
      name: "emails",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SendP2PReferralInvitesResponse
     */
    const SendP2PReferralInvitesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SendP2PReferralInvitesResponse", () => [{
      no: 1,
      name: "sent_emails",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "failures",
      kind: "message",
      T: SendP2PReferralInvitesFailure,
      repeated: true
    }, {
      no: 3,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "url_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SendP2PReferralInvitesFailure
     */
    const SendP2PReferralInvitesFailure = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SendP2PReferralInvitesFailure", () => [{
      no: 1,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetP2PReferralHistoryRequest
     */
    const GetP2PReferralHistoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetP2PReferralHistoryRequest", []);

    /**
     * @generated from message aiserver.v1.GetP2PReferralHistoryResponse
     */
    const GetP2PReferralHistoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetP2PReferralHistoryResponse", () => [{
      no: 1,
      name: "entries",
      kind: "message",
      T: P2PReferralHistoryEntry,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.P2PReferralHistoryEntry
     */
    const P2PReferralHistoryEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.P2PReferralHistoryEntry", () => [{
      no: 1,
      name: "referee_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "display_status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "credit_cents_earned",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.CheckReferralAllowlistRequest
     */
    const CheckReferralAllowlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckReferralAllowlistRequest", []);

    /**
     * @generated from message aiserver.v1.CheckReferralAllowlistResponse
     */
    const CheckReferralAllowlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckReferralAllowlistResponse", () => [{
      no: 1,
      name: "is_in_allowlist",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ReferralCodeEntry
     */
    const ReferralCodeEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReferralCodeEntry", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "redeemed_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "redeemer_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CheckReferralCodeRequest
     */
    const CheckReferralCodeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckReferralCodeRequest", () => [{
      no: 1,
      name: "referral_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CheckReferralCodeResponse
     */
    const CheckReferralCodeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckReferralCodeResponse", () => [{
      no: 1,
      name: "is_valid",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "user_is_eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "max_redemptions",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "metadata",
      kind: "message",
      T: Metadata,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.Metadata
     */
    const Metadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Metadata", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "discount_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamReposRequest
     */
    const GetTeamReposRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamReposRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamReposResponse
     */
    const GetTeamReposResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamReposResponse", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: GetTeamReposResponse_Repo,
      repeated: true
    }, {
      no: 2,
      name: "team_repo_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "allowed_repos",
      kind: "message",
      T: GetTeamReposResponse_Repo,
      repeated: true
    }, {
      no: 4,
      name: "disable_local_exec_allowlist_enforcement",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamReposResponse.Repo
     */
    const GetTeamReposResponse_Repo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamReposResponse.Repo", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "patterns",
      kind: "message",
      T: GetTeamReposResponse_Pattern,
      repeated: true
    }], {
      localName: "GetTeamReposResponse_Repo"
    });

    /**
     * @generated from message aiserver.v1.GetTeamReposResponse.Pattern
     */
    const GetTeamReposResponse_Pattern = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamReposResponse.Pattern", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "GetTeamReposResponse_Pattern"
    });

    /**
     * @generated from message aiserver.v1.CreateTeamRepoRequest
     */
    const CreateTeamRepoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamRepoRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "repo_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamRepoResponse
     */
    const CreateTeamRepoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamRepoResponse", () => [{
      no: 1,
      name: "repo_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamRepoRequest
     */
    const DeleteTeamRepoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamRepoRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "repo_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamRepoResponse
     */
    const DeleteTeamRepoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamRepoResponse", []);

    /**
     * @generated from message aiserver.v1.AddRepoPatternRequest
     */
    const AddRepoPatternRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddRepoPatternRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "repo_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AddRepoPatternResponse
     */
    const AddRepoPatternResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddRepoPatternResponse", () => [{
      no: 1,
      name: "pattern_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveRepoPatternRequest
     */
    const RemoveRepoPatternRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveRepoPatternRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "repo_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "pattern_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveRepoPatternResponse
     */
    const RemoveRepoPatternResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveRepoPatternResponse", []);

    /**
     * @generated from message aiserver.v1.ProtectedGitScope
     */
    const ProtectedGitScope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProtectedGitScope", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "git_org_owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "git_provider",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ProtectedGitProvider)
    }, {
      no: 6,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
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
    }]);

    /**
     * @generated from message aiserver.v1.GetProtectedGitScopesRequest
     */
    const GetProtectedGitScopesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetProtectedGitScopesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetProtectedGitScopesResponse
     */
    const GetProtectedGitScopesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetProtectedGitScopesResponse", () => [{
      no: 1,
      name: "scopes",
      kind: "message",
      T: ProtectedGitScope,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateProtectedGitScopeRequest
     */
    const CreateProtectedGitScopeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateProtectedGitScopeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateProtectedGitScopeResponse
     */
    const CreateProtectedGitScopeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateProtectedGitScopeResponse", () => [{
      no: 1,
      name: "scope",
      kind: "message",
      T: ProtectedGitScope
    }]);