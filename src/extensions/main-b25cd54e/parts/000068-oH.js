oH = $e.makeMessageType("aiserver.v1.CreateServiceTokenResponse", () => [{
      no: 1,
      name: "secret",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "service_token",
      kind: "message",
      T: nH
    }]),
    rH = $e.makeMessageType("aiserver.v1.ListServiceTokensRequest", () => [{
      no: 1,
      name: "current_user",
      kind: "scalar",
      T: 8,
      oneof: "owner"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      oneof: "owner"
    }, {
      no: 3,
      name: "organization_id",
      kind: "scalar",
      T: 9,
      oneof: "owner"
    }]),
    tH = $e.makeMessageType("aiserver.v1.ListServiceTokensResponse", () => [{
      no: 1,
      name: "service_tokens",
      kind: "message",
      T: nH,
      repeated: !0
    }, {
      no: 2,
      name: "fine_grained_keys_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "team_catalog_permissions_enabled",
      kind: "scalar",
      T: 8
    }]),
    iH = $e.makeMessageType("aiserver.v1.UpdateServiceTokenPermissionsRequest", () => [{
      no: 1,
      name: "current_user",
      kind: "scalar",
      T: 8,
      oneof: "owner"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      oneof: "owner"
    }, {
      no: 3,
      name: "organization_id",
      kind: "scalar",
      T: 9,
      oneof: "owner"
    }, {
      no: 4,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "permission_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    mH = $e.makeMessageType("aiserver.v1.UpdateServiceTokenPermissionsResponse", () => [{
      no: 1,
      name: "service_token",
      kind: "message",
      T: nH
    }]),
    lH = $e.makeMessageType("aiserver.v1.RevokeServiceTokenRequest", () => [{
      no: 1,
      name: "current_user",
      kind: "scalar",
      T: 8,
      oneof: "owner"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      oneof: "owner"
    }, {
      no: 3,
      name: "organization_id",
      kind: "scalar",
      T: 9,
      oneof: "owner"
    }, {
      no: 4,
      name: "public_id",
      kind: "scalar",
      T: 9
    }]),
    dH = $e.makeMessageType("aiserver.v1.RevokeServiceTokenResponse", []),
    cH = $e.makeMessageType("aiserver.v1.RotateServiceTokenRequest", () => [{
      no: 1,
      name: "current_user",
      kind: "scalar",
      T: 8,
      oneof: "owner"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      oneof: "owner"
    }, {
      no: 3,
      name: "organization_id",
      kind: "scalar",
      T: 9,
      oneof: "owner"
    }, {
      no: 4,
      name: "public_id",
      kind: "scalar",
      T: 9
    }]),
    TH = $e.makeMessageType("aiserver.v1.RotateServiceTokenResponse", () => [{
      no: 1,
      name: "secret",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "service_token",
      kind: "message",
      T: nH
    }]),
    pH = $e.makeMessageType("aiserver.v1.CreateTeamRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "privacy_mode_forced",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "allow_domain_join",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "source",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    _H = $e.makeMessageType("aiserver.v1.CreateTeamResponse", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    kH = $e.makeMessageType("aiserver.v1.GetJoinableTeamsByDomainRequest", () => [{
      no: 1,
      name: "include_pending_invite_code",
      kind: "scalar",
      T: 8
    }]),
    uH = $e.makeMessageType("aiserver.v1.JoinableTeam", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "member_count",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "member_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    gH = $e.makeMessageType("aiserver.v1.GetJoinableTeamsByDomainResponse", () => [{
      no: 1,
      name: "teams",
      kind: "message",
      T: uH,
      repeated: !0
    }, {
      no: 2,
      name: "email_domain",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "pending_invite_code",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    EH = $e.makeMessageType("aiserver.v1.JoinTeamByDomainRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    vH = $e.makeMessageType("aiserver.v1.JoinTeamByDomainResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    yH = $e.makeMessageType("aiserver.v1.UpdateTeamDomainJoinSettingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "allow_domain_join",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "enabled_domains",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "enforce_invite_domain_on_accept",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    SH = $e.makeMessageType("aiserver.v1.UpdateTeamDomainJoinSettingResponse", []),
    RH = $e.makeMessageType("aiserver.v1.GetTeamMemberDomainsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    IH = $e.makeMessageType("aiserver.v1.TeamMemberDomain", () => [{
      no: 1,
      name: "domain",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "member_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "is_enabled",
      kind: "scalar",
      T: 8
    }]),
    NH = $e.makeMessageType("aiserver.v1.GetTeamMemberDomainsResponse", () => [{
      no: 1,
      name: "domains",
      kind: "message",
      T: IH,
      repeated: !0
    }]),
    fH = $e.makeMessageType("aiserver.v1.GetTeamIdForReactivationRequest", []),
    OH = $e.makeMessageType("aiserver.v1.GetTeamIdForReactivationResponse", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "is_eligible",
      kind: "scalar",
      T: 8
    }]),
    hH = $e.makeMessageType("aiserver.v1.UpdateRoleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "role",
      kind: "enum",
      T: $e.getEnumType(ZC)
    }, {
      no: 4,
      name: "castle_request_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    AH = $e.makeMessageType("aiserver.v1.UpdateRoleResponse", []),
    MH = $e.makeMessageType("aiserver.v1.RemoveMemberRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "castle_request_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    CH = $e.makeMessageType("aiserver.v1.RemoveMemberResponse", () => [{
      no: 1,
      name: "has_billing_cycle_usage",
      kind: "scalar",
      T: 8
    }]),
    bH = $e.makeMessageType("aiserver.v1.GetMemberRemovalInsightsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5
    }]),
    UH = $e.makeMessageType("aiserver.v1.GetMemberRemovalInsightsResponse", () => [{
      no: 1,
      name: "last_active_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 2,
      name: "accepted_generated_lines_last_30_days",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    PH = $e.makeMessageType("aiserver.v1.ChangeSeatRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "new_seats",
      kind: "scalar",
      T: 5
    }]),
    DH = $e.makeMessageType("aiserver.v1.ChangeSeatResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    LH = $e.makeMessageType("aiserver.v1.ChangeTeamSubscriptionRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "new_num_seats",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "new_request_quota_per_seat",
      kind: "scalar",
      T: 5
    }]),
    GH = $e.makeMessageType("aiserver.v1.ChangeTeamSubscriptionResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    wH = $e.makeMessageType("aiserver.v1.GetSignUpTypeRequest", []),
    FH = $e.makeMessageType("aiserver.v1.GetSignUpTypeResponse", () => [{
      no: 1,
      name: "sign_up_type",
      kind: "enum",
      T: $e.getEnumType(BH)
    }]),
    BH = $e.makeEnum("aiserver.v1.GetSignUpTypeResponse.SignUpType", [{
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
    }]),
    qH = $e.makeMessageType("aiserver.v1.GetDownloadLinkRequest", () => [{
      no: 1,
      name: "platform",
      kind: "enum",
      T: $e.getEnumType(xH)
    }]),
    xH = $e.makeEnum("aiserver.v1.GetDownloadLinkRequest.Platform", [{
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
    }]),
    VH = $e.makeMessageType("aiserver.v1.GetDownloadLinkResponse", () => [{
      no: 1,
      name: "cached_download_link",
      kind: "scalar",
      T: 9
    }]),
    KH = $e.makeMessageType("aiserver.v1.GetCliDownloadUrlRequest", () => [{
      no: 1,
      name: "current_version",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "channel",
      kind: "scalar",
      T: 9
    }]),
    YH = $e.makeMessageType("aiserver.v1.GetCliDownloadUrlResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "version",
      kind: "scalar",
      T: 9
    }]),
    jH = $e.makeMessageType("aiserver.v1.GetSsoConfigurationLinksRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    WH = $e.makeMessageType("aiserver.v1.GetSsoConfigurationLinksResponse", () => [{
      no: 1,
      name: "sso_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "domain_verification_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "sso_status",
      kind: "scalar",
      T: 9
    }]),
    HH = $e.makeMessageType("aiserver.v1.GetScimConfigurationLinksRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    JH = $e.makeMessageType("aiserver.v1.GetScimConfigurationLinksResponse", () => [{
      no: 1,
      name: "scim_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "scim_status",
      kind: "scalar",
      T: 9
    }]),
    zH = $e.makeMessageType("aiserver.v1.GetOrganizationScimConfigurationLinksResponse", () => [{
      no: 1,
      name: "scim_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "scim_statuses",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    XH = $e.makeMessageType("aiserver.v1.SetAdminOnlyUsagePricingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "admin_only_usage_pricing",
      kind: "scalar",
      T: 8
    }]),
    $H = $e.makeMessageType("aiserver.v1.SetAdminOnlyUsagePricingResponse", []),
    QH = $e.makeMessageType("aiserver.v1.GetYearlyUpgradeEligibilityRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    ZH = $e.makeMessageType("aiserver.v1.GetYearlyUpgradeEligibilityResponse", () => [{
      no: 1,
      name: "eligible",
      kind: "scalar",
      T: 8
    }]),
    eJ = $e.makeMessageType("aiserver.v1.UpgradeToYearlyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    aJ = $e.makeMessageType("aiserver.v1.UpgradeToYearlyResponse", []),
    nJ = $e.makeMessageType("aiserver.v1.GetEnterpriseCTAEligibilityRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    sJ = $e.makeMessageType("aiserver.v1.GetEnterpriseCTAEligibilityResponse", () => [{
      no: 1,
      name: "eligible",
      kind: "scalar",
      T: 8
    }]),
    oJ = $e.makeMessageType("aiserver.v1.GetUsageBasedPremiumRequestsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    rJ = $e.makeMessageType("aiserver.v1.GetUsageBasedPremiumRequestsResponse", () => [{
      no: 1,
      name: "usage_based_premium_requests",
      kind: "scalar",
      T: 8
    }]),
    tJ = $e.makeMessageType("aiserver.v1.SetUsageBasedPremiumRequestsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "usage_based_premium_requests",
      kind: "scalar",
      T: 8
    }]),
    iJ = $e.makeMessageType("aiserver.v1.SetUsageBasedPremiumRequestsResponse", []),
    mJ = $e.makeMessageType("aiserver.v1.GetReferralsRequest", []),
    lJ = $e.makeMessageType("aiserver.v1.GetReferralsResponse", () => [{
      no: 1,
      name: "num_referrals",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "referral_code",
      kind: "scalar",
      T: 9
    }]),
    dJ = $e.makeMessageType("aiserver.v1.GetReferralCodesRequest", []),
    cJ = $e.makeMessageType("aiserver.v1.GetReferralCodesResponse", () => [{
      no: 1,
      name: "referral_codes",
      kind: "message",
      T: NJ,
      repeated: !0
    }]),
    TJ = $e.makeMessageType("aiserver.v1.CreateP2PReferralLinkRequest", []),
    pJ = $e.makeMessageType("aiserver.v1.CreateP2PReferralLinkResponse", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "url_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "description",
      kind: "scalar",
      T: 9
    }]),
    _J = $e.makeMessageType("aiserver.v1.GetP2PReferralStatusRequest", []),
    kJ = $e.makeMessageType("aiserver.v1.GetP2PReferralStatusResponse", () => [{
      no: 1,
      name: "is_eligible",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "code",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "url_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "successful_referrals",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "pending_referrals",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "remaining_cap",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "total_credit_cents_earned",
      kind: "scalar",
      T: 3
    }, {
      no: 22,
      name: "cycle_credit_cents_earned",
      kind: "scalar",
      T: 3
    }, {
      no: 8,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "cycle_start_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 11,
      name: "invited_referrals",
      kind: "scalar",
      T: 5
    }, {
      no: 12,
      name: "invited_reward_earned",
      kind: "scalar",
      T: 5
    }, {
      no: 13,
      name: "invited_signed_up",
      kind: "scalar",
      T: 5
    }, {
      no: 14,
      name: "invited_not_eligible",
      kind: "scalar",
      T: 5
    }, {
      no: 15,
      name: "invited_clawed_back",
      kind: "scalar",
      T: 5
    }, {
      no: 16,
      name: "cap_window_label",
      kind: "scalar",
      T: 9
    }, {
      no: 17,
      name: "referrer_credit_cents",
      kind: "scalar",
      T: 5
    }, {
      no: 18,
      name: "referee_credit_cents",
      kind: "scalar",
      T: 5
    }, {
      no: 19,
      name: "currency",
      kind: "scalar",
      T: 9
    }, {
      no: 20,
      name: "referrer_mode",
      kind: "scalar",
      T: 9
    }, {
      no: 21,
      name: "referee_mode",
      kind: "scalar",
      T: 9
    }, {
      no: 23,
      name: "remaining_redemption_cap",
      kind: "scalar",
      T: 5
    }, {
      no: 24,
      name: "rewarded_referrals",
      kind: "scalar",
      T: 5
    }]),
    uJ = $e.makeMessageType("aiserver.v1.SendP2PReferralInvitesRequest", () => [{
      no: 1,
      name: "emails",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    gJ = $e.makeMessageType("aiserver.v1.SendP2PReferralInvitesResponse", () => [{
      no: 1,
      name: "sent_emails",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "failures",
      kind: "message",
      T: EJ,
      repeated: !0
    }, {
      no: 3,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "url_path",
      kind: "scalar",
      T: 9
    }]),
    EJ = $e.makeMessageType("aiserver.v1.SendP2PReferralInvitesFailure", () => [{
      no: 1,
      name: "email",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    vJ = $e.makeMessageType("aiserver.v1.GetP2PReferralHistoryRequest", []),
    yJ = $e.makeMessageType("aiserver.v1.GetP2PReferralHistoryResponse", () => [{
      no: 1,
      name: "entries",
      kind: "message",
      T: SJ,
      repeated: !0
    }]),
    SJ = $e.makeMessageType("aiserver.v1.P2PReferralHistoryEntry", () => [{
      no: 1,
      name: "referee_label",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "display_status",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "credit_cents_earned",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }]),
    RJ = $e.makeMessageType("aiserver.v1.CheckReferralAllowlistRequest", []),
    IJ = $e.makeMessageType("aiserver.v1.CheckReferralAllowlistResponse", () => [{
      no: 1,
      name: "is_in_allowlist",
      kind: "scalar",
      T: 8
    }]),
    NJ = $e.makeMessageType("aiserver.v1.ReferralCodeEntry", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "redeemed_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 4,
      name: "redeemer_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    fJ = $e.makeMessageType("aiserver.v1.CheckReferralCodeRequest", () => [{
      no: 1,
      name: "referral_code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "auth_id",
      kind: "scalar",
      T: 9
    }]),
    OJ = $e.makeMessageType("aiserver.v1.CheckReferralCodeResponse", () => [{
      no: 1,
      name: "is_valid",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "user_is_eligible",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "max_redemptions",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "metadata",
      kind: "message",
      T: hJ,
      opt: !0
    }]),
    hJ = $e.makeMessageType("aiserver.v1.Metadata", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "discount_type",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    AJ = $e.makeMessageType("aiserver.v1.GetTeamReposRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    MJ = $e.makeMessageType("aiserver.v1.GetTeamReposResponse", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: CJ,
      repeated: !0
    }, {
      no: 2,
      name: "team_repo_type",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "allowed_repos",
      kind: "message",
      T: CJ,
      repeated: !0
    }, {
      no: 4,
      name: "disable_local_exec_allowlist_enforcement",
      kind: "scalar",
      T: 8
    }]),
    CJ = $e.makeMessageType("aiserver.v1.GetTeamReposResponse.Repo", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "patterns",
      kind: "message",
      T: bJ,
      repeated: !0
    }], {
      localName: "GetTeamReposResponse_Repo"
    }),
    bJ = $e.makeMessageType("aiserver.v1.GetTeamReposResponse.Pattern", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "pattern",
      kind: "scalar",
      T: 9
    }], {
      localName: "GetTeamReposResponse_Pattern"
    }),
    UJ = $e.makeMessageType("aiserver.v1.CreateTeamRepoRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "repo_type",
      kind: "scalar",
      T: 9
    }]),
    PJ = $e.makeMessageType("aiserver.v1.CreateTeamRepoResponse", () => [{
      no: 1,
      name: "repo_id",
      kind: "scalar",
      T: 5
    }]),
    DJ = $e.makeMessageType("aiserver.v1.DeleteTeamRepoRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "repo_id",
      kind: "scalar",
      T: 5
    }]),
    LJ = $e.makeMessageType("aiserver.v1.DeleteTeamRepoResponse", []),
    GJ = $e.makeMessageType("aiserver.v1.AddRepoPatternRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "repo_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "pattern",
      kind: "scalar",
      T: 9
    }]),
    wJ = $e.makeMessageType("aiserver.v1.AddRepoPatternResponse", () => [{
      no: 1,
      name: "pattern_id",
      kind: "scalar",
      T: 5
    }]),
    FJ = $e.makeMessageType("aiserver.v1.RemoveRepoPatternRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "repo_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "pattern_id",
      kind: "scalar",
      T: 5
    }]),
    BJ = $e.makeMessageType("aiserver.v1.RemoveRepoPatternResponse", []),
    qJ = $e.makeMessageType("aiserver.v1.ProtectedGitScope", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "team_name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "git_org_owner",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "git_provider",
      kind: "enum",
      T: $e.getEnumType(vb)
    }, {
      no: 6,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "created_at",
      kind: "scalar",
      T: 3
    }, {
      no: 8,
      name: "updated_at",
      kind: "scalar",
      T: 3
    }]),
    xJ = $e.makeMessageType("aiserver.v1.GetProtectedGitScopesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    VJ = $e.makeMessageType("aiserver.v1.GetProtectedGitScopesResponse", () => [{
      no: 1,
      name: "scopes",
      kind: "message",
      T: qJ,
      repeated: !0
    }]),
    KJ = $e.makeMessageType("aiserver.v1.CreateProtectedGitScopeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }]),
    YJ = $e.makeMessageType("aiserver.v1.CreateProtectedGitScopeResponse", () => [{
      no: 1,
      name: "scope",
      kind: "message",
      T: qJ
    }]),
    jJ = $e.makeMessageType("aiserver.v1.DeleteProtectedGitScopeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "scope_id",
      kind: "scalar",
      T: 3
    }]),
    WJ = $e.makeMessageType("aiserver.v1.DeleteProtectedGitScopeResponse", []),
    HJ = $e.makeMessageType("aiserver.v1.GetTeamAdminSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    JJ = $e.makeMessageType("aiserver.v1.GetTeamOriginDisabledRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    zJ = $e.makeMessageType("aiserver.v1.GetTeamOriginDisabledResponse", () => [{
      no: 1,
      name: "origin_disabled",
      kind: "scalar",
      T: 8
    }]),
    XJ = $e.makeMessageType("aiserver.v1.AdminCommandDenylist", () => [{
      no: 1,
      name: "rules",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    $J = $e.makeMessageType("aiserver.v1.AutoRunControls", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "allowed",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "blocked",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "disable_mcp_auto_run",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "delete_file_protection",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "enable_run_everything",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "mcp_tool_allowlist",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 8,
      name: "sandboxing_controls",
      kind: "message",
      T: Sz
    }, {
      no: 9,
      name: "browser_protection",
      kind: "scalar",
      T: 8
    }, {
      no: 10,
      name: "enable_smart_auto",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 11,
      name: "enable_allowlist_mode",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 12,
      name: "admin_command_denylist",
      kind: "message",
      T: XJ
    }, {
      no: 13,
      name: "admin_command_denylist_replaces_team",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    QJ = $e.makeMessageType("aiserver.v1.AutoReviewInstructions", () => [{
      no: 1,
      name: "allow_instructions",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "block_instructions",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    ZJ = $e.makeMessageType("aiserver.v1.CursorIgnoreControls", () => [{
      no: 1,
      name: "hierarchical_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "ignore_symlinks",
      kind: "scalar",
      T: 8
    }]),
    ez = $e.makeMessageType("aiserver.v1.AllowedMCPServer", () => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "server_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "network_allowlist",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 5,
      name: "tool_allowlist",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 6,
      name: "network_mode",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "tool_allowlist_mode",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "builtin_server",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "is_derived",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    az = $e.makeMessageType("aiserver.v1.AllowedMCPConfiguration", () => [{
      no: 1,
      name: "disable_all",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 2,
      name: "allowed_mcp_servers",
      kind: "message",
      T: ez,
      repeated: !0
    }, {
      no: 3,
      name: "require_mcp_servers_in_team_network_allowlist",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "allow_user_override_mcp_servers",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 10,
      name: "denied_mcp_servers",
      kind: "message",
      T: ez,
      repeated: !0
    }, {
      no: 11,
      name: "enable_cursor_cloud_mcp",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 12,
      name: "builtin_mcp_servers",
      kind: "message",
      T: ez,
      repeated: !0
    }]),
    nz = $e.makeMessageType("aiserver.v1.FirstPartyPluginConfiguration", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(yb)
    }, {
      no: 2,
      name: "allowed_plugin_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    sz = $e.makeMessageType("aiserver.v1.PullRequestPreferences", () => [{
      no: 1,
      name: "pr_review_open_destination",
      kind: "enum",
      T: $e.getEnumType(Rb)
    }]),
    oz = $e.makeMessageType("aiserver.v1.GetRepoSourcePreferenceRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    rz = $e.makeMessageType("aiserver.v1.GetRepoSourcePreferenceResponse", () => [{
      no: 1,
      name: "user_preference",
      kind: "enum",
      T: $e.getEnumType(Ab)
    }, {
      no: 2,
      name: "team_preference",
      kind: "enum",
      T: $e.getEnumType(Ab)
    }, {
      no: 3,
      name: "effective_preference",
      kind: "enum",
      T: $e.getEnumType(Ab)
    }, {
      no: 4,
      name: "can_configure",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "origin_repos_enabled",
      kind: "scalar",
      T: 8
    }]),
    tz = $e.makeMessageType("aiserver.v1.UpdateUserRepoSourcePreferenceRequest", () => [{
      no: 1,
      name: "preference",
      kind: "enum",
      T: $e.getEnumType(Ab)
    }]),
    iz = $e.makeMessageType("aiserver.v1.UpdateUserRepoSourcePreferenceResponse", []),
    mz = $e.makeMessageType("aiserver.v1.UpdateTeamRepoSourcePreferenceRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "preference",
      kind: "enum",
      T: $e.getEnumType(Ab)
    }]),
    lz = $e.makeMessageType("aiserver.v1.UpdateTeamRepoSourcePreferenceResponse", []),
    dz = $e.makeMessageType("aiserver.v1.ResolvePrCreationForgeRequest", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    cz = $e.makeMessageType("aiserver.v1.ResolvePrCreationForgeResponse", () => [{
      no: 1,
      name: "forge",
      kind: "enum",
      T: $e.getEnumType(Tz)
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "switched",
      kind: "scalar",
      T: 8
    }]),
    Tz = $e.makeEnum("aiserver.v1.ResolvePrCreationForgeResponse.PrCreationForge", [{
      no: 0,
      name: "PR_CREATION_FORGE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PR_CREATION_FORGE_GITHUB",
      localName: "GITHUB"
    }, {
      no: 2,
      name: "PR_CREATION_FORGE_ORIGIN",
      localName: "ORIGIN"
    }]),
    pz = $e.makeMessageType("aiserver.v1.BackgroundAgentSettings", () => [{
      no: 1,
      name: "allowlist",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "allowlist_config",
      kind: "enum",
      T: $e.getEnumType(oU)
    }, {
      no: 3,
      name: "team_followup_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "auto_create_pr",
      kind: "enum",
      T: $e.getEnumType(Sb)
    }, {
      no: 5,
      name: "pr_review_open_destination",
      kind: "enum",
      T: $e.getEnumType(Rb)
    }, {
      no: 6,
      name: "require_private_workers",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 7,
      name: "github_artifact_posting",
      kind: "enum",
      T: $e.getEnumType(Nb)
    }, {
      no: 8,
      name: "team_followup_enabled_v2",
      kind: "enum",
      T: $e.getEnumType(hb),
      opt: !0
    }, {
      no: 9,
      name: "enable_long_running_agent_mode",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 10,
      name: "egress_protection_mode",
      kind: "enum",
      T: $e.getEnumType(Ob)
    }, {
      no: 11,
      name: "lock_egress_protection_mode",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 12,
      name: "enable_cloud_agent_testing",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 13,
      name: "restrict_team_secrets_to_admins",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 14,
      name: "enable_automations",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 15,
      name: "allow_vm_sharing",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 16,
      name: "allow_private_workers",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 17,
      name: "public_artifact_sharing",
      kind: "enum",
      T: $e.getEnumType(fb),
      opt: !0
    }, {
      no: 18,
      name: "ci_failure_followup_enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 19,
      name: "data_retention",
      kind: "message",
      T: _z
    }, {
      no: 20,
      name: "restrict_team_environment_writes_to_admins",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 21,
      name: "allow_remote_control",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 22,
      name: "allow_private_worker_github_token_mint",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 23,
      name: "allow_private_worker_secret_sync",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 24,
      name: "disable_cloud_agents_in_sand",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 25,
      name: "automation_default_visibility",
      kind: "enum",
      T: $e.getEnumType(Mb),
      opt: !0
    }, {
      no: 26,
      name: "auto_allow_project_placements",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    _z = $e.makeMessageType("aiserver.v1.DataRetentionPolicy", () => [{
      no: 1,
      name: "indefinite",
      kind: "message",
      T: kz,
      oneof: "kind"
    }, {
      no: 2,
      name: "limited",
      kind: "message",
      T: uz,
      oneof: "kind"
    }]),
    kz = $e.makeMessageType("aiserver.v1.DataRetentionPolicy.Indefinite", [], {
      localName: "DataRetentionPolicy_Indefinite"
    }),
    uz = $e.makeMessageType("aiserver.v1.DataRetentionPolicy.Limited", () => [{
      no: 1,
      name: "hours",
      kind: "scalar",
      T: 13
    }], {
      localName: "DataRetentionPolicy_Limited"
    }),
    gz = $e.makeMessageType("aiserver.v1.CliSettings", () => [{
      no: 1,
      name: "allowlist",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "allowlist_config",
      kind: "enum",
      T: $e.getEnumType(oU)
    }, {
      no: 3,
      name: "disable_headless",
      kind: "scalar",
      T: 8
    }])