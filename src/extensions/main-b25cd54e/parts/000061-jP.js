jP = $e.makeMessageType("aiserver.v1.DeleteGitlabEnterpriseInstanceResponse", []),
    WP = $e.makeMessageType("aiserver.v1.SetupBitbucketServerInstanceRequest", () => [{
      no: 1,
      name: "hostname",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "external_host",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "access_token",
      kind: "scalar",
      T: 9
    }]),
    HP = $e.makeMessageType("aiserver.v1.SetupBitbucketServerInstanceResponse", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }]),
    JP = $e.makeMessageType("aiserver.v1.ListBitbucketServerInstancesRequest", []),
    zP = $e.makeMessageType("aiserver.v1.ListBitbucketServerInstancesResponse", () => [{
      no: 1,
      name: "instances",
      kind: "message",
      T: XP,
      repeated: !0
    }]),
    XP = $e.makeMessageType("aiserver.v1.ListBitbucketServerInstancesResponse.BitbucketServerInstance", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "hostname",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "external_host",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "can_delete",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "service_account_token_configured",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "browser_base_url",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "outbound_base_url",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "oauth_app_configured",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "current_user_connected",
      kind: "scalar",
      T: 8
    }], {
      localName: "ListBitbucketServerInstancesResponse_BitbucketServerInstance"
    }),
    $P = $e.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenRequest", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "set_token",
      kind: "message",
      T: QP,
      oneof: "action"
    }, {
      no: 3,
      name: "clear_token",
      kind: "message",
      T: ZP,
      oneof: "action"
    }]),
    QP = $e.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenRequest.SetToken", () => [{
      no: 1,
      name: "access_token",
      kind: "scalar",
      T: 9
    }], {
      localName: "UpdateBitbucketServerInstanceTokenRequest_SetToken"
    }),
    ZP = $e.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenRequest.ClearToken", [], {
      localName: "UpdateBitbucketServerInstanceTokenRequest_ClearToken"
    }),
    eD = $e.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceTokenResponse", []),
    aD = $e.makeMessageType("aiserver.v1.DeleteBitbucketServerInstanceRequest", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }]),
    nD = $e.makeMessageType("aiserver.v1.DeleteBitbucketServerInstanceResponse", []),
    sD = $e.makeMessageType("aiserver.v1.SyncGitlabReposRequest", () => [{
      no: 1,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    oD = $e.makeMessageType("aiserver.v1.SyncGitlabReposResponse", () => [{
      no: 1,
      name: "started",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9
    }]),
    rD = $e.makeMessageType("aiserver.v1.GetGitlabReposSyncStatusRequest", () => [{
      no: 1,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9
    }]),
    tD = $e.makeMessageType("aiserver.v1.GetGitlabReposSyncStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(oC)
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "repos_populated",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    iD = $e.makeMessageType("aiserver.v1.ConfirmGithubInstallationRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "confirmation_code",
      kind: "scalar",
      T: 9
    }]),
    mD = $e.makeMessageType("aiserver.v1.ConfirmGithubInstallationResponse", () => [{
      no: 1,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    lD = $e.makeMessageType("aiserver.v1.RegisterGithubCursorCodeRequest", () => [{
      no: 1,
      name: "github_repo",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "connect_target",
      kind: "message",
      T: gP,
      opt: !0
    }, {
      no: 5,
      name: "connect_source",
      kind: "enum",
      T: $e.getEnumType(sC),
      opt: !0
    }]),
    dD = $e.makeMessageType("aiserver.v1.RegisterGithubCursorCodeResponse", () => [{
      no: 1,
      name: "cursor_code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "should_install",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "ghe_hostname",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "ghe_app_slug",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "ghe_client_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "github_oauth_client_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "github_app_slug",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "ghe_app_html_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    cD = $e.makeMessageType("aiserver.v1.DisconnectGithubRequest", () => [{
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "user_only",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    TD = $e.makeMessageType("aiserver.v1.DisconnectGithubResponse", () => [{
      no: 1,
      name: "removed_connections_count",
      kind: "scalar",
      T: 5
    }]),
    pD = $e.makeMessageType("aiserver.v1.UpdateFastRequestsRequest", () => [{
      no: 1,
      name: "request_quota",
      kind: "scalar",
      T: 5
    }]),
    _D = $e.makeMessageType("aiserver.v1.UpdateFastRequestsResponse", []),
    kD = $e.makeMessageType("aiserver.v1.GetFastRequestsRequest", []),
    uD = $e.makeMessageType("aiserver.v1.GetFastRequestsResponse", () => [{
      no: 1,
      name: "request_quota",
      kind: "scalar",
      T: 5
    }]),
    gD = $e.makeMessageType("aiserver.v1.DeleteAccountRequest", []),
    ED = $e.makeMessageType("aiserver.v1.DeleteAccountResponse", []),
    vD = $e.makeMessageType("aiserver.v1.GetAccountSettingsRequest", []),
    yD = $e.makeMessageType("aiserver.v1.AccountSettings", () => [{
      no: 1,
      name: "profile",
      kind: "message",
      T: SD
    }, {
      no: 2,
      name: "xai_link",
      kind: "message",
      T: RD
    }, {
      no: 3,
      name: "cursor",
      kind: "message",
      T: ID
    }]),
    SD = $e.makeMessageType("aiserver.v1.AccountProfile", () => [{
      no: 1,
      name: "given_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "family_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "profile_image_url",
      kind: "scalar",
      T: 9
    }]),
    RD = $e.makeMessageType("aiserver.v1.AccountXaiLink", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(rC)
    }]),
    ID = $e.makeMessageType("aiserver.v1.AccountCursorControls", () => [{
      no: 1,
      name: "on_paid_team",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "pricing_opted_out",
      kind: "scalar",
      T: 8
    }]),
    ND = $e.makeMessageType("aiserver.v1.CreateAccountHandoffRequest", () => [{
      no: 1,
      name: "target",
      kind: "enum",
      T: $e.getEnumType(tC)
    }]),
    fD = $e.makeMessageType("aiserver.v1.CreateAccountHandoffResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "signed_in",
      kind: "scalar",
      T: 8
    }]),
    OD = $e.makeMessageType("aiserver.v1.AccountCollapseRun", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "target_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "sources",
      kind: "message",
      T: hD,
      repeated: !0
    }, {
      no: 5,
      name: "created_at",
      kind: "message",
      T: Mn
    }, {
      no: 6,
      name: "updated_at",
      kind: "message",
      T: Mn
    }]),
    hD = $e.makeMessageType("aiserver.v1.AccountCollapseRunSource", () => [{
      no: 1,
      name: "source_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "steps",
      kind: "message",
      T: AD,
      repeated: !0
    }, {
      no: 4,
      name: "total_steps",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "done_steps",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "progress_percent",
      kind: "scalar",
      T: 5
    }]),
    AD = $e.makeMessageType("aiserver.v1.AccountCollapseStep", () => [{
      no: 1,
      name: "step_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "attempt_count",
      kind: "scalar",
      T: 5
    }]),
    MD = $e.makeMessageType("aiserver.v1.StartAccountCollapseRunRequest", () => [{
      no: 1,
      name: "target_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "source_user_ids",
      kind: "scalar",
      T: 5,
      repeated: !0
    }]),
    CD = $e.makeMessageType("aiserver.v1.StartAccountCollapseRunResponse", () => [{
      no: 1,
      name: "run",
      kind: "message",
      T: OD
    }]),
    bD = $e.makeMessageType("aiserver.v1.GetAccountCollapseRunRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }]),
    UD = $e.makeMessageType("aiserver.v1.GetAccountCollapseRunResponse", () => [{
      no: 1,
      name: "run",
      kind: "message",
      T: OD
    }]),
    PD = $e.makeMessageType("aiserver.v1.StartCursorAccountCollapseRequest", () => [{
      no: 1,
      name: "target_cursor_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "source_cursor_user_ids",
      kind: "scalar",
      T: 5,
      repeated: !0
    }, {
      no: 3,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8
    }]),
    DD = $e.makeMessageType("aiserver.v1.StartCursorAccountCollapseResponse", () => [{
      no: 1,
      name: "run",
      kind: "message",
      T: OD
    }]),
    LD = $e.makeMessageType("aiserver.v1.GetCursorAccountCollapseByTargetRequest", () => [{
      no: 1,
      name: "target_cursor_user_id",
      kind: "scalar",
      T: 5
    }]),
    GD = $e.makeMessageType("aiserver.v1.GetCursorAccountCollapseByTargetResponse", () => [{
      no: 1,
      name: "run",
      kind: "message",
      T: OD,
      opt: !0
    }]),
    wD = $e.makeMessageType("aiserver.v1.StartCursorSessionAccountCollapseRequest", () => [{
      no: 1,
      name: "source_cursor_user_ids",
      kind: "scalar",
      T: 5,
      repeated: !0
    }, {
      no: 2,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8
    }]),
    FD = $e.makeMessageType("aiserver.v1.GetCursorSessionAccountCollapseRequest", []),
    BD = $e.makeMessageType("aiserver.v1.ListCursorSessionAccountCollapseCandidatesRequest", []),
    qD = $e.makeMessageType("aiserver.v1.StartCursorSessionAccountCollapseProofRequest", () => [{
      no: 1,
      name: "redirect_uri",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "candidate_reference",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    xD = $e.makeMessageType("aiserver.v1.CompleteCursorSessionAccountCollapseProofRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9
    }]),
    VD = $e.makeMessageType("aiserver.v1.GetMeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "source_site_hostname",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "include_mobile_app_status",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    KD = $e.makeMessageType("aiserver.v1.GetUnificationLegacySuperGrokPlanRequest", []),
    YD = $e.makeMessageType("aiserver.v1.GetUnificationLegacySuperGrokPlanResponse", () => [{
      no: 1,
      name: "plan",
      kind: "scalar",
      T: 9
    }]),
    jD = $e.makeMessageType("aiserver.v1.GetMeResponse", () => [{
      no: 1,
      name: "auth_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5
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
      name: "workos_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 8,
      name: "created_at",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "is_enterprise_user",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 10,
      name: "team_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 11,
      name: "email_domain_type",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 12,
      name: "country",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 13,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 14,
      name: "cursor_review_onboarding_use_cursor_github_app",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 15,
      name: "organization_id",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 16,
      name: "organization_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 17,
      name: "is_team_admin",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 18,
      name: "has_active_mobile_session",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 19,
      name: "public_user_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 20,
      name: "scm_only_restricted",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    WD = $e.makeMessageType("aiserver.v1.ListCollapseCandidatesRequest", []),
    HD = $e.makeMessageType("aiserver.v1.CollapseCandidateMembershipSummary", () => [{
      no: 1,
      name: "individual_plan",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "active_team_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "has_enterprise_membership",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "has_sso_or_scim_membership",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "active_organization_count",
      kind: "scalar",
      T: 5
    }]),
    JD = $e.makeMessageType("aiserver.v1.CollapseCandidateApiKey", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "masked_key",
      kind: "scalar",
      T: 9
    }]),
    zD = $e.makeMessageType("aiserver.v1.CollapseCandidate", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "auth_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "display_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "workos_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "membership",
      kind: "message",
      T: HD
    }, {
      no: 7,
      name: "last_sign_in_at",
      kind: "message",
      T: Mn,
      opt: !0
    }, {
      no: 8,
      name: "match_reasons",
      kind: "enum",
      T: $e.getEnumType(iC),
      repeated: !0
    }, {
      no: 9,
      name: "mergeability",
      kind: "enum",
      T: $e.getEnumType(mC)
    }, {
      no: 10,
      name: "block_reasons",
      kind: "enum",
      T: $e.getEnumType(lC),
      repeated: !0
    }, {
      no: 11,
      name: "suggested_target",
      kind: "scalar",
      T: 8
    }, {
      no: 12,
      name: "suggestion_reason",
      kind: "enum",
      T: $e.getEnumType(dC),
      opt: !0
    }, {
      no: 13,
      name: "requires_proof",
      kind: "scalar",
      T: 8
    }, {
      no: 14,
      name: "candidate_reference",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 15,
      name: "xai_jit_shadow",
      kind: "scalar",
      T: 8
    }, {
      no: 16,
      name: "api_keys",
      kind: "message",
      T: JD,
      repeated: !0
    }]),
    XD = $e.makeMessageType("aiserver.v1.CollapseLinkedGrokAccount", () => [{
      no: 1,
      name: "email",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    $D = $e.makeMessageType("aiserver.v1.ListCollapseCandidatesResponse", () => [{
      no: 1,
      name: "candidates",
      kind: "message",
      T: zD,
      repeated: !0
    }, {
      no: 2,
      name: "linked_grok_account",
      kind: "message",
      T: XD,
      opt: !0
    }, {
      no: 3,
      name: "session_account_created_by_unification",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "grok_bot_data_transfer_blocked",
      kind: "scalar",
      T: 8
    }]),
    QD = $e.makeMessageType("aiserver.v1.LegacyBillingSettlement", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(TC)
    }, {
      no: 2,
      name: "hosted_invoice_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "amount_cents",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 4,
      name: "currency",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ZD = $e.makeMessageType("aiserver.v1.UnificationIntent", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "initiated_from",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "subject_type",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "intended_xai_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "created_at",
      kind: "message",
      T: Mn
    }, {
      no: 7,
      name: "updated_at",
      kind: "message",
      T: Mn
    }, {
      no: 8,
      name: "intended_cursor_resource_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "intended_xai_resource_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 10,
      name: "joined_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 11,
      name: "step",
      kind: "enum",
      T: $e.getEnumType(cC)
    }, {
      no: 12,
      name: "collapse_run_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 13,
      name: "x_hosted_flow_returned_at",
      kind: "message",
      T: Mn,
      opt: !0
    }, {
      no: 14,
      name: "x_link_state",
      kind: "enum",
      T: $e.getEnumType(uC)
    }, {
      no: 15,
      name: "pending_x_username",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 16,
      name: "xai_selection_kind",
      kind: "enum",
      T: $e.getEnumType(kC)
    }, {
      no: 17,
      name: "background_grok_account_selected",
      kind: "scalar",
      T: 8
    }, {
      no: 18,
      name: "cursor_stripe_credit_balance_cents",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 19,
      name: "x_account_refusal",
      kind: "message",
      T: Ele,
      opt: !0
    }]),
    eL = $e.makeMessageType("aiserver.v1.GetUnificationIntentRequest", []),
    aL = $e.makeMessageType("aiserver.v1.GetStoreSubscriptionsToCancelRequest", () => [{
      no: 1,
      name: "for_duplicate_subscription_reminder",
      kind: "scalar",
      T: 8
    }]),
    nL = $e.makeMessageType("aiserver.v1.StoreSubscriptionToCancel", () => [{
      no: 1,
      name: "store",
      kind: "enum",
      T: $e.getEnumType(sL)
    }, {
      no: 2,
      name: "app",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "app_name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "plan_label",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "manage_url",
      kind: "scalar",
      T: 9
    }]),
    sL = $e.makeEnum("aiserver.v1.StoreSubscriptionToCancel.Store", [{
      no: 0,
      name: "STORE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STORE_APPLE",
      localName: "APPLE"
    }, {
      no: 2,
      name: "STORE_GOOGLE",
      localName: "GOOGLE"
    }]),
    oL = $e.makeMessageType("aiserver.v1.GetStoreSubscriptionsToCancelResponse", () => [{
      no: 1,
      name: "subscriptions",
      kind: "message",
      T: nL,
      repeated: !0
    }, {
      no: 2,
      name: "duplicate_subscription_reminder_eligible",
      kind: "scalar",
      T: 8
    }]),
    rL = $e.makeMessageType("aiserver.v1.GetUnificationIntentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "intent",
      kind: "message",
      T: ZD,
      opt: !0
    }, {
      no: 3,
      name: "merge_status",
      kind: "enum",
      T: $e.getEnumType(pC)
    }, {
      no: 4,
      name: "merged_at",
      kind: "message",
      T: Mn,
      opt: !0
    }, {
      no: 5,
      name: "email_update_status",
      kind: "enum",
      T: $e.getEnumType(_C)
    }, {
      no: 6,
      name: "linked_grok_account",
      kind: "message",
      T: XD,
      opt: !0
    }, {
      no: 7,
      name: "grok_reselection_allowed",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "cursor_account_linking_eligible",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "linked_grok_account_has_grok_bot_entitlement",
      kind: "scalar",
      T: 8
    }, {
      no: 10,
      name: "has_previously_selected_grok_account",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "continue_with_free_eligible",
      kind: "scalar",
      T: 8
    }, {
      no: 12,
      name: "legacy_billing_settlement",
      kind: "message",
      T: QD,
      opt: !0
    }, {
      no: 13,
      name: "x_first_linking_available",
      kind: "scalar",
      T: 8
    }, {
      no: 14,
      name: "blocked_by_cursor_team",
      kind: "scalar",
      T: 8
    }, {
      no: 15,
      name: "same_email_grok_account_linked",
      kind: "scalar",
      T: 8
    }, {
      no: 16,
      name: "grok_email_account_exists",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 17,
      name: "grok_email_can_proceed_without_suggestion",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 18,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8
    }, {
      no: 19,
      name: "grok_email_linked_to_different_email",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 20,
      name: "held_unified_plan_carry_over_eligible",
      kind: "scalar",
      T: 8
    }, {
      no: 21,
      name: "x_waits_for_grok_sign_in",
      kind: "scalar",
      T: 8
    }, {
      no: 23,
      name: "grok_bot_data_transfer_blocked",
      kind: "scalar",
      T: 8
    }]),
    tL = $e.makeMessageType("aiserver.v1.GetIndividualUnificationPrepaidPreviewRequest", []),
    iL = $e.makeMessageType("aiserver.v1.GetIndividualUnificationPrepaidPreviewResponse", () => [{
      no: 1,
      name: "available",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "prepaid_balance_cents",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 3,
      name: "grok_auto_top_up",
      kind: "message",
      T: FK,
      opt: !0
    }, {
      no: 4,
      name: "xai_team_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "grok_monthly_cap_cents",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    mL = $e.makeMessageType("aiserver.v1.UpsertUnificationIntentRequest", () => [{
      no: 1,
      name: "deselect_xai_account",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "clear_pending_x_account",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "acknowledge_x_account_refusal",
      kind: "scalar",
      T: 8
    }]),
    lL = $e.makeMessageType("aiserver.v1.UpsertUnificationIntentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "intent",
      kind: "message",
      T: ZD,
      opt: !0
    }]),
    dL = $e.makeMessageType("aiserver.v1.StartUnifyGrokOAuthRequest", () => [{
      no: 1,
      name: "redirect_uri",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "app_sheet_verifier_hash",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "app_sheet_host",
      kind: "enum",
      T: $e.getEnumType(gC)
    }]),
    cL = $e.makeMessageType("aiserver.v1.StartUnifyGrokOAuthResponse", () => [{
      no: 1,
      name: "authorize_url",
      kind: "scalar",
      T: 9
    }]),
    TL = $e.makeMessageType("aiserver.v1.CompleteUnifyGrokOAuthRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9
    }]),
    pL = $e.makeMessageType("aiserver.v1.CompleteUnifyGrokOAuthResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(EC)
    }, {
      no: 2,
      name: "intent",
      kind: "message",
      T: ZD,
      opt: !0
    }, {
      no: 3,
      name: "return_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "continue_url",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "xai_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "shadow_replacement_block_reason",
      kind: "enum",
      T: $e.getEnumType(vC)
    }, {
      no: 7,
      name: "conflict_reason",
      kind: "enum",
      T: $e.getEnumType(yC)
    }, {
      no: 8,
      name: "linked_cursor_email_masked",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    _L = $e.makeMessageType("aiserver.v1.StartUnifyXLoginRequest", () => [{
      no: 1,
      name: "redirect_uri",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "app_sheet_verifier_hash",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "app_sheet_host",
      kind: "enum",
      T: $e.getEnumType(gC)
    }]),
    kL = $e.makeMessageType("aiserver.v1.StartUnifyXLoginResponse", () => [{
      no: 1,
      name: "authorize_url",
      kind: "scalar",
      T: 9
    }]),
    uL = $e.makeMessageType("aiserver.v1.CompleteUnifyXLoginRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9
    }]),
    gL = $e.makeMessageType("aiserver.v1.CompleteUnifyXLoginResponse", () => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: ZD
    }, {
      no: 2,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(SC)
    }, {
      no: 3,
      name: "authkit_authorize_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "email_verification_state",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    EL = $e.makeMessageType("aiserver.v1.VerifyUnifyXLoginEmailRequest", () => [{
      no: 1,
      name: "email_verification_state",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "code",
      kind: "scalar",
      T: 9
    }]),
    vL = $e.makeMessageType("aiserver.v1.StartCollapseSourceProofRequest", () => [{
      no: 1,
      name: "redirect_uri",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "login_hint",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "candidate_reference",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    yL = $e.makeMessageType("aiserver.v1.StartCollapseSourceProofResponse", () => [{
      no: 1,
      name: "authorize_url",
      kind: "scalar",
      T: 9
    }]),
    SL = $e.makeMessageType("aiserver.v1.CompleteCollapseSourceProofRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9
    }]),
    RL = $e.makeMessageType("aiserver.v1.CompleteCollapseSourceProofResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(RC)
    }]),
    IL = $e.makeMessageType("aiserver.v1.ProvisionUnifyGrokAccountRequest", []),
    NL = $e.makeMessageType("aiserver.v1.ProvisionUnifyGrokAccountResponse", () => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: ZD
    }, {
      no: 2,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(IC)
    }]),
    fL = $e.makeMessageType("aiserver.v1.GetUnifyCtaRequest", []),
    OL = $e.makeMessageType("aiserver.v1.GetUnifyCtaResponse", () => [{
      no: 1,
      name: "show",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "audience",
      kind: "enum",
      T: $e.getEnumType(NC)
    }, {
      no: 3,
      name: "href",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    hL = $e.makeMessageType("aiserver.v1.FinalizeIndividualUnificationRequest", () => [{
      no: 1,
      name: "checkout_outcome",
      kind: "message",
      T: AL,
      opt: !0
    }, {
      no: 2,
      name: "continue_with_free",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "marketing_opted_out",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "carry_over_held_plan",
      kind: "scalar",
      T: 8
    }]),
    AL = $e.makeMessageType("aiserver.v1.IndividualUnificationCheckoutOutcome", () => [{
      no: 1,
      name: "purchase_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "subscription_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ML = $e.makeMessageType("aiserver.v1.FinalizeIndividualUnificationResponse", () => [{
      no: 1,
      name: "merge_status",
      kind: "enum",
      T: $e.getEnumType(pC)
    }, {
      no: 2,
      name: "merged_at",
      kind: "message",
      T: Mn,
      opt: !0
    }, {
      no: 3,
      name: "email_update_status",
      kind: "enum",
      T: $e.getEnumType(_C)
    }, {
      no: 4,
      name: "legacy_billing_settlement",
      kind: "message",
      T: QD,
      opt: !0
    }, {
      no: 5,
      name: "x_account_refusal",
      kind: "message",
      T: Ele,
      opt: !0
    }]),
    CL = $e.makeMessageType("aiserver.v1.GetOrCreateXaiUnificationIntentRequest", () => [{
      no: 1,
      name: "surface",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    bL = $e.makeMessageType("aiserver.v1.GetOrCreateXaiUnificationIntentResponse", () => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: ZD
    }, {
      no: 2,
      name: "created",
      kind: "scalar",
      T: 8
    }]),
    UL = $e.makeMessageType("aiserver.v1.GetXaiUnificationIntentRequest", []),
    PL = $e.makeMessageType("aiserver.v1.XaiUnificationLinkedCursorAccount", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "email",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    DL = $e.makeMessageType("aiserver.v1.GetXaiUnificationIntentResponse", () => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: ZD,
      opt: !0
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
      name: "linked_cursor_account",
      kind: "message",
      T: PL,
      opt: !0
    }, {
      no: 5,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8
    }]),
    LL = $e.makeMessageType("aiserver.v1.SelectXaiUnificationCursorAccountRequest", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "surface",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    GL = $e.makeMessageType("aiserver.v1.SelectXaiUnificationCursorAccountResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(fC)
    }, {
      no: 2,
      name: "intent",
      kind: "message",
      T: ZD,
      opt: !0
    }, {
      no: 3,
      name: "block_reasons",
      kind: "enum",
      T: $e.getEnumType(lC),
      repeated: !0
    }, {
      no: 4,
      name: "outstanding_invoice_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    wL = $e.makeMessageType("aiserver.v1.DeselectXaiUnificationCursorAccountRequest", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5
    }]),
    FL = $e.makeMessageType("aiserver.v1.DeselectXaiUnificationCursorAccountResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(OC)
    }, {
      no: 2,
      name: "intent",
      kind: "message",
      T: ZD,
      opt: !0
    }]),
    BL = $e.makeMessageType("aiserver.v1.ListXaiUnificationCollapseCandidatesRequest", []),
    qL = $e.makeMessageType("aiserver.v1.StartXaiUnificationCursorAccountProofRequest", () => [{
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
    }]),
    xL = $e.makeMessageType("aiserver.v1.StartXaiUnificationCursorAccountProofResponse", () => [{
      no: 1,
      name: "authorize_url",
      kind: "scalar",
      T: 9
    }]),
    VL = $e.makeMessageType("aiserver.v1.CompleteXaiUnificationCursorAccountProofRequest", () => [{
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
    }]),
    KL = $e.makeMessageType("aiserver.v1.CompleteXaiUnificationCursorAccountProofResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(hC)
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
    }]),
    YL = $e.makeMessageType("aiserver.v1.AdvanceXaiUnificationIntentRequest", () => [{
      no: 1,
      name: "checkout_outcome",
      kind: "message",
      T: AL,
      opt: !0
    }, {
      no: 2,
      name: "continue_with_free",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "existing_subscription_id",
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
      name: "surface",
      kind: "scalar",
      T: 9,
      opt: !0
    }])