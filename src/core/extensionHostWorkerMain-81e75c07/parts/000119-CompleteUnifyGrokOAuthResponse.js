CompleteUnifyGrokOAuthResponse = proto3.makeMessageType("aiserver.v1.CompleteUnifyGrokOAuthResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(CompleteUnifyGrokOAuthOutcome)
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: UnificationIntent,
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
    T: proto3.getEnumType(CompleteUnifyGrokOAuthShadowReplacementBlockReason)
  }, {
    no: 7,
    name: "conflict_reason",
    kind: "enum",
    T: proto3.getEnumType(CompleteUnifyGrokOAuthConflictReason)
  }, {
    no: 8,
    name: "linked_cursor_email_masked",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  StartUnifyXLoginRequest = proto3.makeMessageType("aiserver.v1.StartUnifyXLoginRequest", () => [{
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
    T: proto3.getEnumType(UnifyAppSheetHost)
  }]),
  StartUnifyXLoginResponse = proto3.makeMessageType("aiserver.v1.StartUnifyXLoginResponse", () => [{
    no: 1,
    name: "authorize_url",
    kind: "scalar",
    T: 9
  }]),
  CompleteUnifyXLoginRequest = proto3.makeMessageType("aiserver.v1.CompleteUnifyXLoginRequest", () => [{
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
  CompleteUnifyXLoginResponse = proto3.makeMessageType("aiserver.v1.CompleteUnifyXLoginResponse", () => [{
    no: 1,
    name: "intent",
    kind: "message",
    T: UnificationIntent
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(CompleteUnifyXLoginOutcome)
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
  VerifyUnifyXLoginEmailRequest = proto3.makeMessageType("aiserver.v1.VerifyUnifyXLoginEmailRequest", () => [{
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
  StartCollapseSourceProofRequest = proto3.makeMessageType("aiserver.v1.StartCollapseSourceProofRequest", () => [{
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
  StartCollapseSourceProofResponse = proto3.makeMessageType("aiserver.v1.StartCollapseSourceProofResponse", () => [{
    no: 1,
    name: "authorize_url",
    kind: "scalar",
    T: 9
  }]),
  CompleteCollapseSourceProofRequest = proto3.makeMessageType("aiserver.v1.CompleteCollapseSourceProofRequest", () => [{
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
  CompleteCollapseSourceProofResponse = proto3.makeMessageType("aiserver.v1.CompleteCollapseSourceProofResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(CollapseSourceProofOutcome)
  }]),
  ProvisionUnifyGrokAccountRequest = proto3.makeMessageType("aiserver.v1.ProvisionUnifyGrokAccountRequest", []),
  ProvisionUnifyGrokAccountResponse = proto3.makeMessageType("aiserver.v1.ProvisionUnifyGrokAccountResponse", () => [{
    no: 1,
    name: "intent",
    kind: "message",
    T: UnificationIntent
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(ProvisionUnifyGrokAccountOutcome)
  }]),
  GetUnifyCtaRequest = proto3.makeMessageType("aiserver.v1.GetUnifyCtaRequest", []),
  GetUnifyCtaResponse = proto3.makeMessageType("aiserver.v1.GetUnifyCtaResponse", () => [{
    no: 1,
    name: "show",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "audience",
    kind: "enum",
    T: proto3.getEnumType(UnifyCtaAudience)
  }, {
    no: 3,
    name: "href",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  FinalizeIndividualUnificationRequest = proto3.makeMessageType("aiserver.v1.FinalizeIndividualUnificationRequest", () => [{
    no: 1,
    name: "checkout_outcome",
    kind: "message",
    T: IndividualUnificationCheckoutOutcome,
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
  IndividualUnificationCheckoutOutcome = proto3.makeMessageType("aiserver.v1.IndividualUnificationCheckoutOutcome", () => [{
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
  FinalizeIndividualUnificationResponse = proto3.makeMessageType("aiserver.v1.FinalizeIndividualUnificationResponse", () => [{
    no: 1,
    name: "merge_status",
    kind: "enum",
    T: proto3.getEnumType(IndividualUnificationMergeStatus)
  }, {
    no: 2,
    name: "merged_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 3,
    name: "email_update_status",
    kind: "enum",
    T: proto3.getEnumType(IndividualUnificationEmailUpdateStatus)
  }, {
    no: 4,
    name: "legacy_billing_settlement",
    kind: "message",
    T: LegacyBillingSettlement,
    opt: !0
  }, {
    no: 5,
    name: "x_account_refusal",
    kind: "message",
    T: UnificationIntentXAccountRefusal,
    opt: !0
  }]),
  GetOrCreateXaiUnificationIntentRequest = proto3.makeMessageType("aiserver.v1.GetOrCreateXaiUnificationIntentRequest", () => [{
    no: 1,
    name: "surface",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetOrCreateXaiUnificationIntentResponse = proto3.makeMessageType("aiserver.v1.GetOrCreateXaiUnificationIntentResponse", () => [{
    no: 1,
    name: "intent",
    kind: "message",
    T: UnificationIntent
  }, {
    no: 2,
    name: "created",
    kind: "scalar",
    T: 8
  }]),
  GetXaiUnificationIntentRequest = proto3.makeMessageType("aiserver.v1.GetXaiUnificationIntentRequest", []),
  XaiUnificationLinkedCursorAccount = proto3.makeMessageType("aiserver.v1.XaiUnificationLinkedCursorAccount", () => [{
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
  GetXaiUnificationIntentResponse = proto3.makeMessageType("aiserver.v1.GetXaiUnificationIntentResponse", () => [{
    no: 1,
    name: "intent",
    kind: "message",
    T: UnificationIntent,
    opt: !0
  }, {
    no: 2,
    name: "merge_status",
    kind: "enum",
    T: proto3.getEnumType(IndividualUnificationMergeStatus)
  }, {
    no: 3,
    name: "merged_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 4,
    name: "linked_cursor_account",
    kind: "message",
    T: XaiUnificationLinkedCursorAccount,
    opt: !0
  }, {
    no: 5,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  SelectXaiUnificationCursorAccountRequest = proto3.makeMessageType("aiserver.v1.SelectXaiUnificationCursorAccountRequest", () => [{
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
  SelectXaiUnificationCursorAccountResponse = proto3.makeMessageType("aiserver.v1.SelectXaiUnificationCursorAccountResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(SelectXaiUnificationCursorAccountOutcome)
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: UnificationIntent,
    opt: !0
  }, {
    no: 3,
    name: "block_reasons",
    kind: "enum",
    T: proto3.getEnumType(CollapseCandidateBlockReason),
    repeated: !0
  }, {
    no: 4,
    name: "outstanding_invoice_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DeselectXaiUnificationCursorAccountRequest = proto3.makeMessageType("aiserver.v1.DeselectXaiUnificationCursorAccountRequest", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }]),
  DeselectXaiUnificationCursorAccountResponse = proto3.makeMessageType("aiserver.v1.DeselectXaiUnificationCursorAccountResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(DeselectXaiUnificationCursorAccountOutcome)
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: UnificationIntent,
    opt: !0
  }]),
  ListXaiUnificationCollapseCandidatesRequest = proto3.makeMessageType("aiserver.v1.ListXaiUnificationCollapseCandidatesRequest", []),
  StartXaiUnificationCursorAccountProofRequest = proto3.makeMessageType("aiserver.v1.StartXaiUnificationCursorAccountProofRequest", () => [{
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
  StartXaiUnificationCursorAccountProofResponse = proto3.makeMessageType("aiserver.v1.StartXaiUnificationCursorAccountProofResponse", () => [{
    no: 1,
    name: "authorize_url",
    kind: "scalar",
    T: 9
  }]),
  CompleteXaiUnificationCursorAccountProofRequest = proto3.makeMessageType("aiserver.v1.CompleteXaiUnificationCursorAccountProofRequest", () => [{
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
  CompleteXaiUnificationCursorAccountProofResponse = proto3.makeMessageType("aiserver.v1.CompleteXaiUnificationCursorAccountProofResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(XaiUnificationCursorAccountProofOutcome)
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
  AdvanceXaiUnificationIntentRequest = proto3.makeMessageType("aiserver.v1.AdvanceXaiUnificationIntentRequest", () => [{
    no: 1,
    name: "checkout_outcome",
    kind: "message",
    T: IndividualUnificationCheckoutOutcome,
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
  }]),
  AdvanceXaiUnificationIntentResponse = proto3.makeMessageType("aiserver.v1.AdvanceXaiUnificationIntentResponse", () => [{
    no: 1,
    name: "intent",
    kind: "message",
    T: UnificationIntent
  }, {
    no: 2,
    name: "merge_status",
    kind: "enum",
    T: proto3.getEnumType(IndividualUnificationMergeStatus)
  }, {
    no: 3,
    name: "merged_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 4,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  StartXaiCursorAccountLinkRequest = proto3.makeMessageType("aiserver.v1.StartXaiCursorAccountLinkRequest", () => [{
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
  StartXaiCursorAccountLinkResponse = proto3.makeMessageType("aiserver.v1.StartXaiCursorAccountLinkResponse", () => [{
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
    T: Timestamp,
    opt: !0
  }]),
  CompleteXaiCursorAccountLinkRequest = proto3.makeMessageType("aiserver.v1.CompleteXaiCursorAccountLinkRequest", () => [{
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
  CompleteXaiCursorAccountLinkResponse = proto3.makeMessageType("aiserver.v1.CompleteXaiCursorAccountLinkResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(XaiCursorAccountLinkOutcome)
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
  PeekXaiCursorAccountLinkContinuationRequest = proto3.makeMessageType("aiserver.v1.PeekXaiCursorAccountLinkContinuationRequest", () => [{
    no: 1,
    name: "state",
    kind: "scalar",
    T: 9
  }]),
  PeekXaiCursorAccountLinkContinuationResponse = proto3.makeMessageType("aiserver.v1.PeekXaiCursorAccountLinkContinuationResponse", () => [{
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
    T: Timestamp,
    opt: !0
  }]),
  GetAgenticOnboardingConfigRequest = proto3.makeMessageType("aiserver.v1.GetAgenticOnboardingConfigRequest", []),
  GetAgenticOnboardingConfigResponse = proto3.makeMessageType("aiserver.v1.GetAgenticOnboardingConfigResponse", () => [{
    no: 1,
    name: "agentic_onboarding_enabled",
    kind: "scalar",
    T: 8
  }]),
  GetUserOrganizationsRequest = proto3.makeMessageType("aiserver.v1.GetUserOrganizationsRequest", []),
  GetTeamLinkedOrganizationRequest = proto3.makeMessageType("aiserver.v1.GetTeamLinkedOrganizationRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamLinkedOrganizationResponse = proto3.makeMessageType("aiserver.v1.GetTeamLinkedOrganizationResponse", () => [{
    no: 1,
    name: "organization",
    kind: "message",
    T: GetTeamLinkedOrganizationResponse_Organization,
    opt: !0
  }]),
  GetTeamLinkedOrganizationResponse_Organization = proto3.makeMessageType("aiserver.v1.GetTeamLinkedOrganizationResponse.Organization", () => [{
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
  SetUserDefaultTeamRequest = proto3.makeMessageType("aiserver.v1.SetUserDefaultTeamRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  SetUserDefaultTeamResponse = proto3.makeMessageType("aiserver.v1.SetUserDefaultTeamResponse", []),
  GetUserOrganizationsResponse = proto3.makeMessageType("aiserver.v1.GetUserOrganizationsResponse", () => [{
    no: 1,
    name: "organizations",
    kind: "message",
    T: GetUserOrganizationsResponse_Organization,
    repeated: !0
  }]),
  GetUserOrganizationsResponse_Team = proto3.makeMessageType("aiserver.v1.GetUserOrganizationsResponse.Team", () => [{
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
    T: proto3.getEnumType(TeamRole),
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
  GetUserOrganizationsResponse_Organization = proto3.makeMessageType("aiserver.v1.GetUserOrganizationsResponse.Organization", () => [{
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
    T: proto3.getEnumType(UserOrganizationRole)
  }, {
    no: 5,
    name: "teams",
    kind: "message",
    T: GetUserOrganizationsResponse_Team,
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
  OrganizationMemberTeam = proto3.makeMessageType("aiserver.v1.OrganizationMemberTeam", () => [{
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
    T: proto3.getEnumType(TeamRole)
  }]),
  OrganizationMember = proto3.makeMessageType("aiserver.v1.OrganizationMember", () => [{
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
    T: proto3.getEnumType(UserOrganizationRole)
  }, {
    no: 7,
    name: "teams",
    kind: "message",
    T: OrganizationMemberTeam,
    repeated: !0
  }, {
    no: 8,
    name: "member_public_id",
    kind: "scalar",
    T: 9
  }]),
  GetOrganizationMembersRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationMembersRequest", () => [{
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
    T: proto3.getEnumType(UserOrganizationRole),
    opt: !0
  }]),
  GetOrganizationMembersResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationMembersResponse", () => [{
    no: 1,
    name: "members",
    kind: "message",
    T: OrganizationMember,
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
  OrganizationMemberGroup = proto3.makeMessageType("aiserver.v1.OrganizationMemberGroup", () => [{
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
  GetOrganizationMemberRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationMemberRequest", () => [{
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
  GetOrganizationMemberResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationMemberResponse", () => [{
    no: 1,
    name: "member",
    kind: "message",
    T: OrganizationMember
  }, {
    no: 2,
    name: "groups",
    kind: "message",
    T: OrganizationMemberGroup,
    repeated: !0
  }]),
  OrganizationIdentityProviderUsedByTeam = proto3.makeMessageType("aiserver.v1.OrganizationIdentityProviderUsedByTeam", () => [{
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
  OrganizationIdentityProviderSsoSettings = proto3.makeMessageType("aiserver.v1.OrganizationIdentityProviderSsoSettings", () => [{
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
  OrganizationIdentityProviderDomains = proto3.makeMessageType("aiserver.v1.OrganizationIdentityProviderDomains", () => [{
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
  OrganizationIdentityProviderScimSettings = proto3.makeMessageType("aiserver.v1.OrganizationIdentityProviderScimSettings", () => [{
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
  OrganizationIdentityProviderDomainJoinSettings = proto3.makeMessageType("aiserver.v1.OrganizationIdentityProviderDomainJoinSettings", () => [{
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
  OrganizationIdentityProvider = proto3.makeMessageType("aiserver.v1.OrganizationIdentityProvider", () => [{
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
    T: OrganizationIdentityProviderUsedByTeam,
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
    T: OrganizationIdentityProviderSsoSettings
  }, {
    no: 7,
    name: "domains",
    kind: "message",
    T: OrganizationIdentityProviderDomains
  }, {
    no: 8,
    name: "scim",
    kind: "message",
    T: OrganizationIdentityProviderScimSettings
  }, {
    no: 9,
    name: "domain_join",
    kind: "message",
    T: OrganizationIdentityProviderDomainJoinSettings
  }]),
  ListOrganizationIdentityProvidersRequest = proto3.makeMessageType("aiserver.v1.ListOrganizationIdentityProvidersRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  ListOrganizationIdentityProvidersResponse = proto3.makeMessageType("aiserver.v1.ListOrganizationIdentityProvidersResponse", () => [{
    no: 1,
    name: "providers",
    kind: "message",
    T: OrganizationIdentityProvider,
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
  UpdateOrganizationIdentityProviderSsoSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateOrganizationIdentityProviderSsoSettingsRequest", () => [{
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
  SetOrganizationIdentityProviderAllowDomainJoinRequest = proto3.makeMessageType("aiserver.v1.SetOrganizationIdentityProviderAllowDomainJoinRequest", () => [{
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
  AddOrganizationIdentityProviderDomainJoinRequest = proto3.makeMessageType("aiserver.v1.AddOrganizationIdentityProviderDomainJoinRequest", () => [{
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
  RemoveOrganizationIdentityProviderDomainJoinRequest = proto3.makeMessageType("aiserver.v1.RemoveOrganizationIdentityProviderDomainJoinRequest", () => [{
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
  UpdateOrganizationIdentityProviderResponse = proto3.makeMessageType("aiserver.v1.UpdateOrganizationIdentityProviderResponse", () => [{
    no: 1,
    name: "provider",
    kind: "message",
    T: OrganizationIdentityProvider
  }]),
  MergeOrganizationIdentityProviderRequest = proto3.makeMessageType("aiserver.v1.MergeOrganizationIdentityProviderRequest", () => [{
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
  MergeOrganizationIdentityProviderResponse = proto3.makeMessageType("aiserver.v1.MergeOrganizationIdentityProviderResponse", () => [{
    no: 1,
    name: "request_public_id",
    kind: "scalar",
    T: 9
  }]),
  PreflightMergeOrganizationIdentityProviderRequest = proto3.makeMessageType("aiserver.v1.PreflightMergeOrganizationIdentityProviderRequest", () => [{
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
  OrganizationMergeIdpBlocker = proto3.makeMessageType("aiserver.v1.OrganizationMergeIdpBlocker", () => [{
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
  PreflightMergeOrganizationIdentityProviderResponse = proto3.makeMessageType("aiserver.v1.PreflightMergeOrganizationIdentityProviderResponse", () => [{
    no: 1,
    name: "can_merge",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "blockers",
    kind: "message",
    T: OrganizationMergeIdpBlocker,
    repeated: !0
  }]),
  OrganizationMergeIdpRequestInfo = proto3.makeMessageType("aiserver.v1.OrganizationMergeIdpRequestInfo", () => [{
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
  GetOrganizationMergeIdpRequestRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationMergeIdpRequestRequest", () => [{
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
  GetOrganizationMergeIdpRequestResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationMergeIdpRequestResponse", () => [{
    no: 1,
    name: "request",
    kind: "message",
    T: OrganizationMergeIdpRequestInfo
  }]),
  ListOrganizationMergeIdpRequestsRequest = proto3.makeMessageType("aiserver.v1.ListOrganizationMergeIdpRequestsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  ListOrganizationMergeIdpRequestsResponse = proto3.makeMessageType("aiserver.v1.ListOrganizationMergeIdpRequestsResponse", () => [{
    no: 1,
    name: "requests",
    kind: "message",
    T: OrganizationMergeIdpRequestInfo,
    repeated: !0
  }]),
  MoveOrganizationMemberToTeamRequest = proto3.makeMessageType("aiserver.v1.MoveOrganizationMemberToTeamRequest", () => [{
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
  MoveOrganizationMemberToTeamResponse = proto3.makeMessageType("aiserver.v1.MoveOrganizationMemberToTeamResponse", () => [{
    no: 1,
    name: "moved",
    kind: "scalar",
    T: 8
  }]),
  SetOrganizationMemberTeamsRequest = proto3.makeMessageType("aiserver.v1.SetOrganizationMemberTeamsRequest", () => [{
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
  SetOrganizationMemberTeamsResponse = proto3.makeMessageType("aiserver.v1.SetOrganizationMemberTeamsResponse", () => [{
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
  RemoveOrganizationMemberRequest = proto3.makeMessageType("aiserver.v1.RemoveOrganizationMemberRequest", () => [{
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
  RemoveOrganizationMemberResponse = proto3.makeMessageType("aiserver.v1.RemoveOrganizationMemberResponse", () => [{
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
  OrganizationMemberTeamMove = proto3.makeMessageType("aiserver.v1.OrganizationMemberTeamMove", () => [{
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
  BulkMoveOrganizationMembersRequest = proto3.makeMessageType("aiserver.v1.BulkMoveOrganizationMembersRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "moves",
    kind: "message",
    T: OrganizationMemberTeamMove,
    repeated: !0
  }]),
  BulkOrganizationMemberMoveResult = proto3.makeMessageType("aiserver.v1.BulkOrganizationMemberMoveResult", () => [{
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
  BulkMoveOrganizationMembersResponse = proto3.makeMessageType("aiserver.v1.BulkMoveOrganizationMembersResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: BulkOrganizationMemberMoveResult,
    repeated: !0
  }]),
  StartBulkMoveOrganizationMembersRequest = proto3.makeMessageType("aiserver.v1.StartBulkMoveOrganizationMembersRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "moves",
    kind: "message",
    T: OrganizationMemberTeamMove,
    repeated: !0
  }]),
  StartBulkMoveOrganizationMembersResponse = proto3.makeMessageType("aiserver.v1.StartBulkMoveOrganizationMembersResponse", () => [{
    no: 1,
    name: "job_handle",
    kind: "scalar",
    T: 9
  }]),
  GetBackgroundJobRequest = proto3.makeMessageType("aiserver.v1.GetBackgroundJobRequest", () => [{
    no: 1,
    name: "job_handle",
    kind: "scalar",
    T: 9
  }]),
  BackgroundJobStatus = proto3.makeMessageType("aiserver.v1.BackgroundJobStatus", () => [{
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
  GetBackgroundJobResponse = proto3.makeMessageType("aiserver.v1.GetBackgroundJobResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: BackgroundJobStatus,
    opt: !0
  }]),
  SetOrganizationMemberRoleRequest = proto3.makeMessageType("aiserver.v1.SetOrganizationMemberRoleRequest", () => [{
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
    T: proto3.getEnumType(UserOrganizationRole)
  }]),
  SetOrganizationMemberRoleResponse = proto3.makeMessageType("aiserver.v1.SetOrganizationMemberRoleResponse", () => [{
    no: 1,
    name: "updated",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "role",
    kind: "enum",
    T: proto3.getEnumType(UserOrganizationRole)
  }]),
  UpdateOrganizationRequest = proto3.makeMessageType("aiserver.v1.UpdateOrganizationRequest", () => [{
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
  UpdateOrganizationResponse = proto3.makeMessageType("aiserver.v1.UpdateOrganizationResponse", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  UpdateOrganizationTeamRequest = proto3.makeMessageType("aiserver.v1.UpdateOrganizationTeamRequest", () => [{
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
  UpdateOrganizationTeamResponse = proto3.makeMessageType("aiserver.v1.UpdateOrganizationTeamResponse", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slug",
    kind: "scalar",
    T: 9
  }])