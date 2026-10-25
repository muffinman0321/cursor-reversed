jL = $e.makeMessageType("aiserver.v1.AdvanceXaiUnificationIntentResponse", () => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: ZD
    }, {
      no: 2,
      name: "merge_status",
      kind: "enum",
      T: $e.getEnumType(pC)
    }, {
      no: 3,
      name: "merged_at",
      kind: "message",
      T: Mn,
      opt: !0
    }, {
      no: 4,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8
    }]),
    WL = $e.makeMessageType("aiserver.v1.StartXaiCursorAccountLinkRequest", () => [{
      no: 1,
      name: "redirect_uri",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "return_uri",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "login_hint",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "replace_linked_shadow",
      kind: "scalar",
      T: 8
    }]),
    HL = $e.makeMessageType("aiserver.v1.StartXaiCursorAccountLinkResponse", () => [{
      no: 1,
      name: "authorize_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "replaced_shadow_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "replaced_shadow_created_at",
      kind: "message",
      T: Mn,
      opt: !0
    }]),
    JL = $e.makeMessageType("aiserver.v1.CompleteXaiCursorAccountLinkRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "oauth_error",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "consent_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    zL = $e.makeMessageType("aiserver.v1.CompleteXaiCursorAccountLinkResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(AC)
    }, {
      no: 2,
      name: "return_uri",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "continuation_state",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 5,
      name: "cursor_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "consent_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "xai_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "replaced_shadow_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    XL = $e.makeMessageType("aiserver.v1.PeekXaiCursorAccountLinkContinuationRequest", () => [{
      no: 1,
      name: "state",
      kind: "scalar",
      T: 9
    }]),
    $L = $e.makeMessageType("aiserver.v1.PeekXaiCursorAccountLinkContinuationResponse", () => [{
      no: 1,
      name: "cursor_email",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "replaced_shadow_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "replaced_shadow_created_at",
      kind: "message",
      T: Mn,
      opt: !0
    }]),
    QL = $e.makeMessageType("aiserver.v1.GetAgenticOnboardingConfigRequest", []),
    ZL = $e.makeMessageType("aiserver.v1.GetAgenticOnboardingConfigResponse", () => [{
      no: 1,
      name: "agentic_onboarding_enabled",
      kind: "scalar",
      T: 8
    }]),
    eG = $e.makeMessageType("aiserver.v1.GetUserOrganizationsRequest", []),
    aG = $e.makeMessageType("aiserver.v1.GetTeamLinkedOrganizationRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    nG = $e.makeMessageType("aiserver.v1.GetTeamLinkedOrganizationResponse", () => [{
      no: 1,
      name: "organization",
      kind: "message",
      T: sG,
      opt: !0
    }]),
    sG = $e.makeMessageType("aiserver.v1.GetTeamLinkedOrganizationResponse.Organization", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "organization_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "organization_slug",
      kind: "scalar",
      T: 9
    }], {
      localName: "GetTeamLinkedOrganizationResponse_Organization"
    }),
    oG = $e.makeMessageType("aiserver.v1.SetUserDefaultTeamRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    rG = $e.makeMessageType("aiserver.v1.SetUserDefaultTeamResponse", []),
    tG = $e.makeMessageType("aiserver.v1.GetUserOrganizationsResponse", () => [{
      no: 1,
      name: "organizations",
      kind: "message",
      T: mG,
      repeated: !0
    }]),
    iG = $e.makeMessageType("aiserver.v1.GetUserOrganizationsResponse.Team", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "team_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "team_slug",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "team_organization_membership_created_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 5,
      name: "viewer_team_role",
      kind: "enum",
      T: $e.getEnumType(ZC),
      opt: !0
    }, {
      no: 6,
      name: "team_deleted_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }], {
      localName: "GetUserOrganizationsResponse_Team"
    }),
    mG = $e.makeMessageType("aiserver.v1.GetUserOrganizationsResponse.Organization", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "organization_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "organization_slug",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "role",
      kind: "enum",
      T: $e.getEnumType(MC)
    }, {
      no: 5,
      name: "teams",
      kind: "message",
      T: iG,
      repeated: !0
    }, {
      no: 6,
      name: "default_team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "effective_max_teams",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 8,
      name: "granted_permissions",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 9,
      name: "can_create_organization_teams",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 10,
      name: "root_team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 11,
      name: "xai_team_linked",
      kind: "scalar",
      T: 8,
      opt: !0
    }], {
      localName: "GetUserOrganizationsResponse_Organization"
    }),
    lG = $e.makeMessageType("aiserver.v1.OrganizationMemberTeam", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "team_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "team_slug",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "team_role",
      kind: "enum",
      T: $e.getEnumType(ZC)
    }]),
    dG = $e.makeMessageType("aiserver.v1.OrganizationMember", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "auth_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "first_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "last_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "role",
      kind: "enum",
      T: $e.getEnumType(MC)
    }, {
      no: 7,
      name: "teams",
      kind: "message",
      T: lG,
      repeated: !0
    }, {
      no: 8,
      name: "member_public_id",
      kind: "scalar",
      T: 9
    }]),
    cG = $e.makeMessageType("aiserver.v1.GetOrganizationMembersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "page",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "page_size",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "search_term",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "sort_by",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "sort_direction",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "role_filter",
      kind: "enum",
      T: $e.getEnumType(MC),
      opt: !0
    }]),
    TG = $e.makeMessageType("aiserver.v1.GetOrganizationMembersResponse", () => [{
      no: 1,
      name: "members",
      kind: "message",
      T: dG,
      repeated: !0
    }, {
      no: 2,
      name: "total_members",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "total_pages",
      kind: "scalar",
      T: 5
    }]),
    pG = $e.makeMessageType("aiserver.v1.OrganizationMemberGroup", () => [{
      no: 1,
      name: "group_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "group_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "joined_at",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "is_admin",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "monthly_spending_limit_dollars",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    _G = $e.makeMessageType("aiserver.v1.GetOrganizationMemberRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "member_public_id",
      kind: "scalar",
      T: 9
    }]),
    kG = $e.makeMessageType("aiserver.v1.GetOrganizationMemberResponse", () => [{
      no: 1,
      name: "member",
      kind: "message",
      T: dG
    }, {
      no: 2,
      name: "groups",
      kind: "message",
      T: pG,
      repeated: !0
    }]),
    uG = $e.makeMessageType("aiserver.v1.OrganizationIdentityProviderUsedByTeam", () => [{
      no: 1,
      name: "team_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "team_name",
      kind: "scalar",
      T: 9
    }]),
    gG = $e.makeMessageType("aiserver.v1.OrganizationIdentityProviderSsoSettings", () => [{
      no: 1,
      name: "connected",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "summary",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "manage_link",
      kind: "scalar",
      T: 9
    }]),
    EG = $e.makeMessageType("aiserver.v1.OrganizationIdentityProviderDomains", () => [{
      no: 1,
      name: "verified",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "pending",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "verify_link",
      kind: "scalar",
      T: 9
    }]),
    vG = $e.makeMessageType("aiserver.v1.OrganizationIdentityProviderScimSettings", () => [{
      no: 1,
      name: "connected",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "summary",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "manage_link",
      kind: "scalar",
      T: 9
    }]),
    yG = $e.makeMessageType("aiserver.v1.OrganizationIdentityProviderDomainJoinSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "allowed_domains",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    SG = $e.makeMessageType("aiserver.v1.OrganizationIdentityProvider", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "is_default",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "used_by_teams",
      kind: "message",
      T: uG,
      repeated: !0
    }, {
      no: 5,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "sso",
      kind: "message",
      T: gG
    }, {
      no: 7,
      name: "domains",
      kind: "message",
      T: EG
    }, {
      no: 8,
      name: "scim",
      kind: "message",
      T: vG
    }, {
      no: 9,
      name: "domain_join",
      kind: "message",
      T: yG
    }]),
    RG = $e.makeMessageType("aiserver.v1.ListOrganizationIdentityProvidersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    IG = $e.makeMessageType("aiserver.v1.ListOrganizationIdentityProvidersResponse", () => [{
      no: 1,
      name: "providers",
      kind: "message",
      T: SG,
      repeated: !0
    }, {
      no: 2,
      name: "merge_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "scim_inside_identity_provider_enabled",
      kind: "scalar",
      T: 8
    }]),
    NG = $e.makeMessageType("aiserver.v1.UpdateOrganizationIdentityProviderSsoSettingsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "identity_provider_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "allow_sso",
      kind: "scalar",
      T: 8
    }]),
    fG = $e.makeMessageType("aiserver.v1.SetOrganizationIdentityProviderAllowDomainJoinRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "identity_provider_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "allow_domain_join",
      kind: "scalar",
      T: 8
    }]),
    OG = $e.makeMessageType("aiserver.v1.AddOrganizationIdentityProviderDomainJoinRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "identity_provider_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "domain",
      kind: "scalar",
      T: 9
    }]),
    hG = $e.makeMessageType("aiserver.v1.RemoveOrganizationIdentityProviderDomainJoinRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "identity_provider_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "domain",
      kind: "scalar",
      T: 9
    }]),
    AG = $e.makeMessageType("aiserver.v1.UpdateOrganizationIdentityProviderResponse", () => [{
      no: 1,
      name: "provider",
      kind: "message",
      T: SG
    }]),
    MG = $e.makeMessageType("aiserver.v1.MergeOrganizationIdentityProviderRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "source_identity_provider_public_id",
      kind: "scalar",
      T: 9
    }]),
    CG = $e.makeMessageType("aiserver.v1.MergeOrganizationIdentityProviderResponse", () => [{
      no: 1,
      name: "request_public_id",
      kind: "scalar",
      T: 9
    }]),
    bG = $e.makeMessageType("aiserver.v1.PreflightMergeOrganizationIdentityProviderRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "source_identity_provider_public_id",
      kind: "scalar",
      T: 9
    }]),
    UG = $e.makeMessageType("aiserver.v1.OrganizationMergeIdpBlocker", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    PG = $e.makeMessageType("aiserver.v1.PreflightMergeOrganizationIdentityProviderResponse", () => [{
      no: 1,
      name: "can_merge",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "blockers",
      kind: "message",
      T: UG,
      repeated: !0
    }]),
    DG = $e.makeMessageType("aiserver.v1.OrganizationMergeIdpRequestInfo", () => [{
      no: 1,
      name: "request_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "current_phase",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "source_identity_provider_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "target_identity_provider_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "total_users",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "processed_users",
      kind: "scalar",
      T: 5
    }, {
      no: 8,
      name: "moved_membership_count",
      kind: "scalar",
      T: 5
    }, {
      no: 9,
      name: "skipped_membership_count",
      kind: "scalar",
      T: 5
    }, {
      no: 10,
      name: "failed_membership_count",
      kind: "scalar",
      T: 5
    }, {
      no: 11,
      name: "last_error",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 12,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 13,
      name: "started_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 14,
      name: "completed_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 15,
      name: "source_deletion_eligible_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    LG = $e.makeMessageType("aiserver.v1.GetOrganizationMergeIdpRequestRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "request_public_id",
      kind: "scalar",
      T: 9
    }]),
    GG = $e.makeMessageType("aiserver.v1.GetOrganizationMergeIdpRequestResponse", () => [{
      no: 1,
      name: "request",
      kind: "message",
      T: DG
    }]),
    wG = $e.makeMessageType("aiserver.v1.ListOrganizationMergeIdpRequestsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    FG = $e.makeMessageType("aiserver.v1.ListOrganizationMergeIdpRequestsResponse", () => [{
      no: 1,
      name: "requests",
      kind: "message",
      T: DG,
      repeated: !0
    }]),
    BG = $e.makeMessageType("aiserver.v1.MoveOrganizationMemberToTeamRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "destination_team_id",
      kind: "scalar",
      T: 5
    }]),
    qG = $e.makeMessageType("aiserver.v1.MoveOrganizationMemberToTeamResponse", () => [{
      no: 1,
      name: "moved",
      kind: "scalar",
      T: 8
    }]),
    xG = $e.makeMessageType("aiserver.v1.SetOrganizationMemberTeamsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "team_ids",
      kind: "scalar",
      T: 5,
      repeated: !0
    }]),
    VG = $e.makeMessageType("aiserver.v1.SetOrganizationMemberTeamsResponse", () => [{
      no: 1,
      name: "changed",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "added_team_ids",
      kind: "scalar",
      T: 5,
      repeated: !0
    }, {
      no: 3,
      name: "removed_team_ids",
      kind: "scalar",
      T: 5,
      repeated: !0
    }]),
    KG = $e.makeMessageType("aiserver.v1.RemoveOrganizationMemberRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5
    }]),
    YG = $e.makeMessageType("aiserver.v1.RemoveOrganizationMemberResponse", () => [{
      no: 1,
      name: "removed",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "removed_team_ids",
      kind: "scalar",
      T: 5,
      repeated: !0
    }]),
    jG = $e.makeMessageType("aiserver.v1.OrganizationMemberTeamMove", () => [{
      no: 1,
      name: "email",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "destination_team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "destination_team_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    WG = $e.makeMessageType("aiserver.v1.BulkMoveOrganizationMembersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "moves",
      kind: "message",
      T: jG,
      repeated: !0
    }]),
    HG = $e.makeMessageType("aiserver.v1.BulkOrganizationMemberMoveResult", () => [{
      no: 1,
      name: "added_count",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "removed_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "error_message",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    JG = $e.makeMessageType("aiserver.v1.BulkMoveOrganizationMembersResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: HG,
      repeated: !0
    }]),
    zG = $e.makeMessageType("aiserver.v1.StartBulkMoveOrganizationMembersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "moves",
      kind: "message",
      T: jG,
      repeated: !0
    }]),
    XG = $e.makeMessageType("aiserver.v1.StartBulkMoveOrganizationMembersResponse", () => [{
      no: 1,
      name: "job_handle",
      kind: "scalar",
      T: 9
    }]),
    $G = $e.makeMessageType("aiserver.v1.GetBackgroundJobRequest", () => [{
      no: 1,
      name: "job_handle",
      kind: "scalar",
      T: 9
    }]),
    QG = $e.makeMessageType("aiserver.v1.BackgroundJobStatus", () => [{
      no: 1,
      name: "phase",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "percent_done",
      kind: "scalar",
      T: 2
    }, {
      no: 3,
      name: "message",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "metadata",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }, {
      no: 6,
      name: "result_json",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ZG = $e.makeMessageType("aiserver.v1.GetBackgroundJobResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: QG,
      opt: !0
    }]),
    ew = $e.makeMessageType("aiserver.v1.SetOrganizationMemberRoleRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "role",
      kind: "enum",
      T: $e.getEnumType(MC)
    }]),
    aw = $e.makeMessageType("aiserver.v1.SetOrganizationMemberRoleResponse", () => [{
      no: 1,
      name: "updated",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "role",
      kind: "enum",
      T: $e.getEnumType(MC)
    }]),
    nw = $e.makeMessageType("aiserver.v1.UpdateOrganizationRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    sw = $e.makeMessageType("aiserver.v1.UpdateOrganizationResponse", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    ow = $e.makeMessageType("aiserver.v1.UpdateOrganizationTeamRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "slug",
      kind: "scalar",
      T: 9
    }]),
    rw = $e.makeMessageType("aiserver.v1.UpdateOrganizationTeamResponse", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "slug",
      kind: "scalar",
      T: 9
    }]),
    tw = $e.makeMessageType("aiserver.v1.CreateOrganizationTeamRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "slug",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "owner_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "scim_mapping",
      kind: "message",
      T: Ew,
      opt: !0
    }, {
      no: 6,
      name: "identity_provider_mode",
      kind: "enum",
      T: $e.getEnumType(UC)
    }, {
      no: 7,
      name: "settings_copy",
      kind: "message",
      T: iw,
      opt: !0
    }]),
    iw = $e.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopy", () => [{
      no: 1,
      name: "source_team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "categories",
      kind: "enum",
      T: $e.getEnumType(CC),
      repeated: !0
    }]),
    mw = $e.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopyCategoryResult", () => [{
      no: 1,
      name: "category",
      kind: "enum",
      T: $e.getEnumType(CC)
    }, {
      no: 2,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(bC)
    }, {
      no: 3,
      name: "item_count",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "detail",
      kind: "scalar",
      T: 9
    }]),
    lw = $e.makeMessageType("aiserver.v1.PreviewOrganizationTeamSettingsCopyRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "settings_copy",
      kind: "message",
      T: iw
    }, {
      no: 3,
      name: "target_team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    dw = $e.makeMessageType("aiserver.v1.PreviewOrganizationTeamSettingsCopyResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: mw,
      repeated: !0
    }, {
      no: 2,
      name: "reconnect_types",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "existing_team",
      kind: "message",
      T: cw
    }]),
    cw = $e.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopyExistingTeamPreview", () => [{
      no: 1,
      name: "changed_areas",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "setup_scripts_removed_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "team_rules",
      kind: "message",
      T: Tw
    }, {
      no: 4,
      name: "refused_reason",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Tw = $e.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopyGrokBotTeamRules", () => [{
      no: 1,
      name: "added_count",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "skipped_existing_name_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "not_copied_reason",
      kind: "scalar",
      T: 9
    }]),
    pw = $e.makeMessageType("aiserver.v1.CopyOrganizationTeamSettingsToTeamRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "target_team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "settings_copy",
      kind: "message",
      T: iw
    }]),
    _w = $e.makeMessageType("aiserver.v1.CopyOrganizationTeamSettingsToTeamResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: mw,
      repeated: !0
    }, {
      no: 2,
      name: "team_rules",
      kind: "message",
      T: Tw
    }]),
    kw = $e.makeMessageType("aiserver.v1.ListOrganizationTeamSettingsCopySourcesRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "target_team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "category",
      kind: "enum",
      T: $e.getEnumType(CC),
      opt: !0
    }]),
    uw = $e.makeMessageType("aiserver.v1.ListOrganizationTeamSettingsCopySourcesResponse", () => [{
      no: 1,
      name: "source_teams",
      kind: "message",
      T: gw,
      repeated: !0
    }]),
    gw = $e.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopySourceTeam", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "team_name",
      kind: "scalar",
      T: 9
    }]),
    Ew = $e.makeMessageType("aiserver.v1.CreateOrganizationTeamScimMapping", () => [{
      no: 1,
      name: "scim_directory_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "scim_group_external_id",
      kind: "scalar",
      T: 9
    }]),
    vw = $e.makeMessageType("aiserver.v1.CreateOrganizationTeamResponse", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "slug",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "settings_copy_results",
      kind: "message",
      T: mw,
      repeated: !0
    }]),
    yw = $e.makeMessageType("aiserver.v1.EnterpriseGrokMigration", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(PC)
    }, {
      no: 3,
      name: "reason",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "reason_code",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "consented_at",
      kind: "message",
      T: Mn
    }, {
      no: 6,
      name: "completed_at",
      kind: "message",
      T: Mn,
      opt: !0
    }, {
      no: 7,
      name: "issues",
      kind: "message",
      T: Sw,
      repeated: !0
    }]),
    Sw = $e.makeMessageType("aiserver.v1.EnterpriseGrokMigrationIssue", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "members",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "member_count",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "team_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Rw = $e.makeMessageType("aiserver.v1.EnterpriseGrokMigrationEligibility", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(DC)
    }, {
      no: 2,
      name: "issues",
      kind: "message",
      T: Sw,
      repeated: !0
    }, {
      no: 3,
      name: "reason",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "started_at",
      kind: "message",
      T: Mn,
      opt: !0
    }, {
      no: 5,
      name: "completed_at",
      kind: "message",
      T: Mn,
      opt: !0
    }]),
    Iw = $e.makeMessageType("aiserver.v1.CheckEnterpriseGrokMigrationEligibilityRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    Nw = $e.makeMessageType("aiserver.v1.CheckEnterpriseGrokMigrationEligibilityResponse", () => [{
      no: 1,
      name: "eligibility",
      kind: "message",
      T: Rw
    }]),
    fw = $e.makeMessageType("aiserver.v1.StartEnterpriseGrokMigrationRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "acknowledgments",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "terms_version",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "marketing_opted_out",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8
    }]),
    Ow = $e.makeMessageType("aiserver.v1.StartEnterpriseGrokMigrationResponse", () => [{
      no: 1,
      name: "migration",
      kind: "message",
      T: yw
    }]),
    hw = $e.makeMessageType("aiserver.v1.GetEnterpriseGrokMigrationStatusRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    Aw = $e.makeMessageType("aiserver.v1.GetEnterpriseGrokMigrationStatusResponse", () => [{
      no: 1,
      name: "migration",
      kind: "message",
      T: yw,
      opt: !0
    }, {
      no: 2,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "eligibility",
      kind: "message",
      T: Rw,
      opt: !0
    }]),
    Mw = $e.makeMessageType("aiserver.v1.GetOrganizationTeamAdminCandidatesRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    Cw = $e.makeMessageType("aiserver.v1.OrganizationTeamAdminCandidate", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "email",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "first_name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "last_name",
      kind: "scalar",
      T: 9
    }]),
    bw = $e.makeMessageType("aiserver.v1.GetOrganizationTeamAdminCandidatesResponse", () => [{
      no: 1,
      name: "candidates",
      kind: "message",
      T: Cw,
      repeated: !0
    }]),
    Uw = $e.makeMessageType("aiserver.v1.OrganizationGroup", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "updated_at",
      kind: "scalar",
      T: 3
    }, {
      no: 6,
      name: "member_count",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "monthly_spending_limit_dollars",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 9,
      name: "ant_cyber_approved",
      kind: "scalar",
      T: 8
    }, {
      no: 10,
      name: "ant_cyber_verification_status",
      kind: "enum",
      T: $e.getEnumType(LC),
      opt: !0
    }, {
      no: 11,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(wC)
    }, {
      no: 12,
      name: "anthropic_efs_status",
      kind: "enum",
      T: $e.getEnumType(GC)
    }, {
      no: 13,
      name: "is_idp_synced",
      kind: "scalar",
      T: 8
    }, {
      no: 14,
      name: "slug",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Pw = $e.makeMessageType("aiserver.v1.GetOrganizationGroupsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "page",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "page_size",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "search_term",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Dw = $e.makeMessageType("aiserver.v1.GetOrganizationGroupsResponse", () => [{
      no: 1,
      name: "groups",
      kind: "message",
      T: Uw,
      repeated: !0
    }, {
      no: 2,
      name: "total_groups",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "total_pages",
      kind: "scalar",
      T: 5
    }]),
    Lw = $e.makeMessageType("aiserver.v1.GetOrganizationGroupRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "group_public_id",
      kind: "scalar",
      T: 9
    }]),
    Gw = $e.makeMessageType("aiserver.v1.GetOrganizationGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: Uw
    }])