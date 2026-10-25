$8n = t.makeMessageType("aiserver.v1.CreateUserApiKeyRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "expires_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  z8n = t.makeMessageType("aiserver.v1.CreateUserApiKeyResponse", () => [{
    no: 1,
    name: "api_key",
    kind: "scalar",
    T: 9
  }]),
  Y8n = t.makeMessageType("aiserver.v1.RevokeUserApiKeyRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }]),
  j8n = t.makeMessageType("aiserver.v1.RevokeUserApiKeyResponse", []),
  X8n = t.makeMessageType("aiserver.v1.ListUserApiKeysRequest", []),
  J8n = t.makeMessageType("aiserver.v1.ListUserApiKeysResponse", () => [{
    no: 1,
    name: "api_keys",
    kind: "message",
    T: Lne,
    repeated: !0
  }]),
  Q8n = t.makeMessageType("aiserver.v1.ServiceTokenCreator", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Wy = t.makeMessageType("aiserver.v1.ServiceToken", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owner_type",
    kind: "enum",
    T: t.getEnumType(d9n)
  }, {
    no: 3,
    name: "owner_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "masked_key",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "permission_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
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
  }, {
    no: 9,
    name: "expires_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 10,
    name: "revoked_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 11,
    name: "created_by",
    kind: "message",
    T: Q8n
  }]),
  Z8n = t.makeMessageType("aiserver.v1.CreateServiceTokenRequest", () => [{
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
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "permission_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "expires_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  eqn = t.makeMessageType("aiserver.v1.CreateServiceTokenResponse", () => [{
    no: 1,
    name: "secret",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "service_token",
    kind: "message",
    T: Wy
  }]),
  nqn = t.makeMessageType("aiserver.v1.ListServiceTokensRequest", () => [{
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
  aqn = t.makeMessageType("aiserver.v1.ListServiceTokensResponse", () => [{
    no: 1,
    name: "service_tokens",
    kind: "message",
    T: Wy,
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
  tqn = t.makeMessageType("aiserver.v1.UpdateServiceTokenPermissionsRequest", () => [{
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
  rqn = t.makeMessageType("aiserver.v1.UpdateServiceTokenPermissionsResponse", () => [{
    no: 1,
    name: "service_token",
    kind: "message",
    T: Wy
  }]),
  sqn = t.makeMessageType("aiserver.v1.RevokeServiceTokenRequest", () => [{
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
  oqn = t.makeMessageType("aiserver.v1.RevokeServiceTokenResponse", []),
  iqn = t.makeMessageType("aiserver.v1.RotateServiceTokenRequest", () => [{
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
  lqn = t.makeMessageType("aiserver.v1.RotateServiceTokenResponse", () => [{
    no: 1,
    name: "secret",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "service_token",
    kind: "message",
    T: Wy
  }]),
  Jw = t.makeMessageType("aiserver.v1.CreateTeamRequest", () => [{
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
  mqn = t.makeMessageType("aiserver.v1.CreateTeamResponse", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  cqn = t.makeMessageType("aiserver.v1.GetJoinableTeamsByDomainRequest", () => [{
    no: 1,
    name: "include_pending_invite_code",
    kind: "scalar",
    T: 8
  }]),
  dqn = t.makeMessageType("aiserver.v1.JoinableTeam", () => [{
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
  uqn = t.makeMessageType("aiserver.v1.GetJoinableTeamsByDomainResponse", () => [{
    no: 1,
    name: "teams",
    kind: "message",
    T: dqn,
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
  pqn = t.makeMessageType("aiserver.v1.JoinTeamByDomainRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  _qn = t.makeMessageType("aiserver.v1.JoinTeamByDomainResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Tqn = t.makeMessageType("aiserver.v1.UpdateTeamDomainJoinSettingRequest", () => [{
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
  gqn = t.makeMessageType("aiserver.v1.UpdateTeamDomainJoinSettingResponse", []),
  kqn = t.makeMessageType("aiserver.v1.GetTeamMemberDomainsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  vqn = t.makeMessageType("aiserver.v1.TeamMemberDomain", () => [{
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
  hqn = t.makeMessageType("aiserver.v1.GetTeamMemberDomainsResponse", () => [{
    no: 1,
    name: "domains",
    kind: "message",
    T: vqn,
    repeated: !0
  }]),
  fqn = t.makeMessageType("aiserver.v1.GetTeamIdForReactivationRequest", []),
  Eqn = t.makeMessageType("aiserver.v1.GetTeamIdForReactivationResponse", () => [{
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
  Rqn = t.makeMessageType("aiserver.v1.UpdateRoleRequest", () => [{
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
    T: t.getEnumType(ot)
  }, {
    no: 4,
    name: "castle_request_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Sqn = t.makeMessageType("aiserver.v1.UpdateRoleResponse", []),
  yqn = t.makeMessageType("aiserver.v1.RemoveMemberRequest", () => [{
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
  Cqn = t.makeMessageType("aiserver.v1.RemoveMemberResponse", () => [{
    no: 1,
    name: "has_billing_cycle_usage",
    kind: "scalar",
    T: 8
  }]),
  Iqn = t.makeMessageType("aiserver.v1.GetMemberRemovalInsightsRequest", () => [{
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
  Aqn = t.makeMessageType("aiserver.v1.GetMemberRemovalInsightsResponse", () => [{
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
  Nqn = t.makeMessageType("aiserver.v1.ChangeSeatRequest", () => [{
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
  Mqn = t.makeMessageType("aiserver.v1.ChangeSeatResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Oqn = t.makeMessageType("aiserver.v1.ChangeTeamSubscriptionRequest", () => [{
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
  Pqn = t.makeMessageType("aiserver.v1.ChangeTeamSubscriptionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  bqn = t.makeMessageType("aiserver.v1.GetSignUpTypeRequest", []),
  Dqn = t.makeMessageType("aiserver.v1.GetSignUpTypeResponse", () => [{
    no: 1,
    name: "sign_up_type",
    kind: "enum",
    T: t.getEnumType(Uqn)
  }]),
  Uqn = t.makeEnum("aiserver.v1.GetSignUpTypeResponse.SignUpType", [{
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
  wqn = t.makeMessageType("aiserver.v1.GetDownloadLinkRequest", () => [{
    no: 1,
    name: "platform",
    kind: "enum",
    T: t.getEnumType(Lqn)
  }]),
  Lqn = t.makeEnum("aiserver.v1.GetDownloadLinkRequest.Platform", [{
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
  Gqn = t.makeMessageType("aiserver.v1.GetDownloadLinkResponse", () => [{
    no: 1,
    name: "cached_download_link",
    kind: "scalar",
    T: 9
  }]),
  xqn = t.makeMessageType("aiserver.v1.GetCliDownloadUrlRequest", () => [{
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
  Bqn = t.makeMessageType("aiserver.v1.GetCliDownloadUrlResponse", () => [{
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
  Fqn = t.makeMessageType("aiserver.v1.GetSsoConfigurationLinksRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  qqn = t.makeMessageType("aiserver.v1.GetSsoConfigurationLinksResponse", () => [{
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
  Hqn = t.makeMessageType("aiserver.v1.GetScimConfigurationLinksRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Vqn = t.makeMessageType("aiserver.v1.GetScimConfigurationLinksResponse", () => [{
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
  Wqn = t.makeMessageType("aiserver.v1.GetOrganizationScimConfigurationLinksResponse", () => [{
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
  Kqn = t.makeMessageType("aiserver.v1.SetAdminOnlyUsagePricingRequest", () => [{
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
  $qn = t.makeMessageType("aiserver.v1.SetAdminOnlyUsagePricingResponse", []),
  zqn = t.makeMessageType("aiserver.v1.GetYearlyUpgradeEligibilityRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Yqn = t.makeMessageType("aiserver.v1.GetYearlyUpgradeEligibilityResponse", () => [{
    no: 1,
    name: "eligible",
    kind: "scalar",
    T: 8
  }]),
  jqn = t.makeMessageType("aiserver.v1.UpgradeToYearlyRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Xqn = t.makeMessageType("aiserver.v1.UpgradeToYearlyResponse", []),
  Jqn = t.makeMessageType("aiserver.v1.GetEnterpriseCTAEligibilityRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Qqn = t.makeMessageType("aiserver.v1.GetEnterpriseCTAEligibilityResponse", () => [{
    no: 1,
    name: "eligible",
    kind: "scalar",
    T: 8
  }]),
  Zqn = t.makeMessageType("aiserver.v1.GetUsageBasedPremiumRequestsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  e6n = t.makeMessageType("aiserver.v1.GetUsageBasedPremiumRequestsResponse", () => [{
    no: 1,
    name: "usage_based_premium_requests",
    kind: "scalar",
    T: 8
  }]),
  n6n = t.makeMessageType("aiserver.v1.SetUsageBasedPremiumRequestsRequest", () => [{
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
  a6n = t.makeMessageType("aiserver.v1.SetUsageBasedPremiumRequestsResponse", []),
  t6n = t.makeMessageType("aiserver.v1.GetReferralsRequest", []),
  r6n = t.makeMessageType("aiserver.v1.GetReferralsResponse", () => [{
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
  s6n = t.makeMessageType("aiserver.v1.GetReferralCodesRequest", []),
  o6n = t.makeMessageType("aiserver.v1.GetReferralCodesResponse", () => [{
    no: 1,
    name: "referral_codes",
    kind: "message",
    T: h6n,
    repeated: !0
  }]),
  i6n = t.makeMessageType("aiserver.v1.CreateP2PReferralLinkRequest", []),
  l6n = t.makeMessageType("aiserver.v1.CreateP2PReferralLinkResponse", () => [{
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
  m6n = t.makeMessageType("aiserver.v1.GetP2PReferralStatusRequest", []),
  c6n = t.makeMessageType("aiserver.v1.GetP2PReferralStatusResponse", () => [{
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
  d6n = t.makeMessageType("aiserver.v1.SendP2PReferralInvitesRequest", () => [{
    no: 1,
    name: "emails",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  u6n = t.makeMessageType("aiserver.v1.SendP2PReferralInvitesResponse", () => [{
    no: 1,
    name: "sent_emails",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "failures",
    kind: "message",
    T: p6n,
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
  p6n = t.makeMessageType("aiserver.v1.SendP2PReferralInvitesFailure", () => [{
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
  _6n = t.makeMessageType("aiserver.v1.GetP2PReferralHistoryRequest", []),
  T6n = t.makeMessageType("aiserver.v1.GetP2PReferralHistoryResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: g6n,
    repeated: !0
  }]),
  g6n = t.makeMessageType("aiserver.v1.P2PReferralHistoryEntry", () => [{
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
  k6n = t.makeMessageType("aiserver.v1.CheckReferralAllowlistRequest", []),
  v6n = t.makeMessageType("aiserver.v1.CheckReferralAllowlistResponse", () => [{
    no: 1,
    name: "is_in_allowlist",
    kind: "scalar",
    T: 8
  }]),
  h6n = t.makeMessageType("aiserver.v1.ReferralCodeEntry", () => [{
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
  f6n = t.makeMessageType("aiserver.v1.CheckReferralCodeRequest", () => [{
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
  E6n = t.makeMessageType("aiserver.v1.CheckReferralCodeResponse", () => [{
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
    T: R6n,
    opt: !0
  }]),
  R6n = t.makeMessageType("aiserver.v1.Metadata", () => [{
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
  qne = t.makeMessageType("aiserver.v1.GetTeamReposRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Hne = t.makeMessageType("aiserver.v1.GetTeamReposResponse", () => [{
    no: 1,
    name: "repos",
    kind: "message",
    T: Vne,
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
    T: Vne,
    repeated: !0
  }, {
    no: 4,
    name: "disable_local_exec_allowlist_enforcement",
    kind: "scalar",
    T: 8
  }]),
  Vne = t.makeMessageType("aiserver.v1.GetTeamReposResponse.Repo", () => [{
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
    T: S6n,
    repeated: !0
  }], {
    localName: "GetTeamReposResponse_Repo"
  }),
  S6n = t.makeMessageType("aiserver.v1.GetTeamReposResponse.Pattern", () => [{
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
  y6n = t.makeMessageType("aiserver.v1.CreateTeamRepoRequest", () => [{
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
  C6n = t.makeMessageType("aiserver.v1.CreateTeamRepoResponse", () => [{
    no: 1,
    name: "repo_id",
    kind: "scalar",
    T: 5
  }]),
  I6n = t.makeMessageType("aiserver.v1.DeleteTeamRepoRequest", () => [{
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
  A6n = t.makeMessageType("aiserver.v1.DeleteTeamRepoResponse", []),
  N6n = t.makeMessageType("aiserver.v1.AddRepoPatternRequest", () => [{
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
  M6n = t.makeMessageType("aiserver.v1.AddRepoPatternResponse", () => [{
    no: 1,
    name: "pattern_id",
    kind: "scalar",
    T: 5
  }]),
  O6n = t.makeMessageType("aiserver.v1.RemoveRepoPatternRequest", () => [{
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
  P6n = t.makeMessageType("aiserver.v1.RemoveRepoPatternResponse", []),
  Wne = t.makeMessageType("aiserver.v1.ProtectedGitScope", () => [{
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
    T: t.getEnumType(Tg)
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
  b6n = t.makeMessageType("aiserver.v1.GetProtectedGitScopesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  D6n = t.makeMessageType("aiserver.v1.GetProtectedGitScopesResponse", () => [{
    no: 1,
    name: "scopes",
    kind: "message",
    T: Wne,
    repeated: !0
  }]),
  U6n = t.makeMessageType("aiserver.v1.CreateProtectedGitScopeRequest", () => [{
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
  w6n = t.makeMessageType("aiserver.v1.CreateProtectedGitScopeResponse", () => [{
    no: 1,
    name: "scope",
    kind: "message",
    T: Wne
  }]),
  L6n = t.makeMessageType("aiserver.v1.DeleteProtectedGitScopeRequest", () => [{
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
  G6n = t.makeMessageType("aiserver.v1.DeleteProtectedGitScopeResponse", []),
  Kne = t.makeMessageType("aiserver.v1.GetTeamAdminSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  x6n = t.makeMessageType("aiserver.v1.GetTeamOriginDisabledRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  B6n = t.makeMessageType("aiserver.v1.GetTeamOriginDisabledResponse", () => [{
    no: 1,
    name: "origin_disabled",
    kind: "scalar",
    T: 8
  }]),
  F6n = t.makeMessageType("aiserver.v1.AdminCommandDenylist", () => [{
    no: 1,
    name: "rules",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  il = t.makeMessageType("aiserver.v1.AutoRunControls", () => [{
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
    T: e7n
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
    T: F6n
  }, {
    no: 13,
    name: "admin_command_denylist_replaces_team",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Mu = t.makeMessageType("aiserver.v1.AutoReviewInstructions", () => [{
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
  $ne = t.makeMessageType("aiserver.v1.CursorIgnoreControls", () => [{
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
  fg = t.makeMessageType("aiserver.v1.AllowedMCPServer", () => [{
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
  ll = t.makeMessageType("aiserver.v1.AllowedMCPConfiguration", () => [{
    no: 1,
    name: "disable_all",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "allowed_mcp_servers",
    kind: "message",
    T: fg,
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
    T: fg,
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
    T: fg,
    repeated: !0
  }]),
  zne = t.makeMessageType("aiserver.v1.FirstPartyPluginConfiguration", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(u9n)
  }, {
    no: 2,
    name: "allowed_plugin_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Yne = t.makeMessageType("aiserver.v1.PullRequestPreferences", () => [{
    no: 1,
    name: "pr_review_open_destination",
    kind: "enum",
    T: t.getEnumType(Py)
  }]),
  q6n = t.makeMessageType("aiserver.v1.GetRepoSourcePreferenceRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  H6n = t.makeMessageType("aiserver.v1.GetRepoSourcePreferenceResponse", () => [{
    no: 1,
    name: "user_preference",
    kind: "enum",
    T: t.getEnumType(gg)
  }, {
    no: 2,
    name: "team_preference",
    kind: "enum",
    T: t.getEnumType(gg)
  }, {
    no: 3,
    name: "effective_preference",
    kind: "enum",
    T: t.getEnumType(gg)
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
  V6n = t.makeMessageType("aiserver.v1.UpdateUserRepoSourcePreferenceRequest", () => [{
    no: 1,
    name: "preference",
    kind: "enum",
    T: t.getEnumType(gg)
  }]),
  W6n = t.makeMessageType("aiserver.v1.UpdateUserRepoSourcePreferenceResponse", []),
  K6n = t.makeMessageType("aiserver.v1.UpdateTeamRepoSourcePreferenceRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "preference",
    kind: "enum",
    T: t.getEnumType(gg)
  }]),
  $6n = t.makeMessageType("aiserver.v1.UpdateTeamRepoSourcePreferenceResponse", []),
  z6n = t.makeMessageType("aiserver.v1.ResolvePrCreationForgeRequest", () => [{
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
  Y6n = t.makeMessageType("aiserver.v1.ResolvePrCreationForgeResponse", () => [{
    no: 1,
    name: "forge",
    kind: "enum",
    T: t.getEnumType(j6n)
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
  j6n = t.makeEnum("aiserver.v1.ResolvePrCreationForgeResponse.PrCreationForge", [{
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
  Ky = t.makeMessageType("aiserver.v1.BackgroundAgentSettings", () => [{
    no: 1,
    name: "allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "allowlist_config",
    kind: "enum",
    T: t.getEnumType(Su)
  }, {
    no: 3,
    name: "team_followup_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "auto_create_pr",
    kind: "enum",
    T: t.getEnumType(p9n)
  }, {
    no: 5,
    name: "pr_review_open_destination",
    kind: "enum",
    T: t.getEnumType(Py)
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
    T: t.getEnumType(Gw)
  }, {
    no: 8,
    name: "team_followup_enabled_v2",
    kind: "enum",
    T: t.getEnumType(T9n),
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
    T: t.getEnumType(by)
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
    T: t.getEnumType(_9n),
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
    T: X6n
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
    T: t.getEnumType(g9n),
    opt: !0
  }, {
    no: 26,
    name: "auto_allow_project_placements",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  X6n = t.makeMessageType("aiserver.v1.DataRetentionPolicy", () => [{
    no: 1,
    name: "indefinite",
    kind: "message",
    T: J6n,
    oneof: "kind"
  }, {
    no: 2,
    name: "limited",
    kind: "message",
    T: Q6n,
    oneof: "kind"
  }]),
  J6n = t.makeMessageType("aiserver.v1.DataRetentionPolicy.Indefinite", [], {
    localName: "DataRetentionPolicy_Indefinite"
  }),
  Q6n = t.makeMessageType("aiserver.v1.DataRetentionPolicy.Limited", () => [{
    no: 1,
    name: "hours",
    kind: "scalar",
    T: 13
  }], {
    localName: "DataRetentionPolicy_Limited"
  }),
  jne = t.makeMessageType("aiserver.v1.CliSettings", () => [{
    no: 1,
    name: "allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "allowlist_config",
    kind: "enum",
    T: t.getEnumType(Su)
  }, {
    no: 3,
    name: "disable_headless",
    kind: "scalar",
    T: 8
  }]),
  Z6n = t.makeMessageType("aiserver.v1.BrowserAccessControl", () => [{
    no: 1,
    name: "allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "allowlist_config",
    kind: "enum",
    T: t.getEnumType(Su)
  }]),
  Xne = t.makeMessageType("aiserver.v1.BrowserSettings", () => [{
    no: 1,
    name: "access_control",
    kind: "message",
    T: Z6n
  }]),
  Jne = t.makeMessageType("aiserver.v1.MCPControls", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "allowed_tools",
    kind: "scalar",
    T: 9,
    repeated: !0
  }])