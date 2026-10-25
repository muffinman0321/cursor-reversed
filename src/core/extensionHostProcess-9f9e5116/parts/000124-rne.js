rne = t.makeMessageType("aiserver.v1.StartAccountCollapseRunRequest", () => [{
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
  sne = t.makeMessageType("aiserver.v1.StartAccountCollapseRunResponse", () => [{
    no: 1,
    name: "run",
    kind: "message",
    T: Gy
  }]),
  one = t.makeMessageType("aiserver.v1.GetAccountCollapseRunRequest", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }]),
  ine = t.makeMessageType("aiserver.v1.GetAccountCollapseRunResponse", () => [{
    no: 1,
    name: "run",
    kind: "message",
    T: Gy
  }]),
  lne = t.makeMessageType("aiserver.v1.StartCursorAccountCollapseRequest", () => [{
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
  Vw = t.makeMessageType("aiserver.v1.StartCursorAccountCollapseResponse", () => [{
    no: 1,
    name: "run",
    kind: "message",
    T: Gy
  }]),
  mne = t.makeMessageType("aiserver.v1.GetCursorAccountCollapseByTargetRequest", () => [{
    no: 1,
    name: "target_cursor_user_id",
    kind: "scalar",
    T: 5
  }]),
  Ww = t.makeMessageType("aiserver.v1.GetCursorAccountCollapseByTargetResponse", () => [{
    no: 1,
    name: "run",
    kind: "message",
    T: Gy,
    opt: !0
  }]),
  Mwn = t.makeMessageType("aiserver.v1.StartCursorSessionAccountCollapseRequest", () => [{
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
  Own = t.makeMessageType("aiserver.v1.GetCursorSessionAccountCollapseRequest", []),
  Pwn = t.makeMessageType("aiserver.v1.ListCursorSessionAccountCollapseCandidatesRequest", []),
  bwn = t.makeMessageType("aiserver.v1.StartCursorSessionAccountCollapseProofRequest", () => [{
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
  Dwn = t.makeMessageType("aiserver.v1.CompleteCursorSessionAccountCollapseProofRequest", () => [{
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
  cne = t.makeMessageType("aiserver.v1.GetMeRequest", () => [{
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
  Uwn = t.makeMessageType("aiserver.v1.GetUnificationLegacySuperGrokPlanRequest", []),
  wwn = t.makeMessageType("aiserver.v1.GetUnificationLegacySuperGrokPlanResponse", () => [{
    no: 1,
    name: "plan",
    kind: "scalar",
    T: 9
  }]),
  dne = t.makeMessageType("aiserver.v1.GetMeResponse", () => [{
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
  Lwn = t.makeMessageType("aiserver.v1.ListCollapseCandidatesRequest", []),
  Gwn = t.makeMessageType("aiserver.v1.CollapseCandidateMembershipSummary", () => [{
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
  xwn = t.makeMessageType("aiserver.v1.CollapseCandidateApiKey", () => [{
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
  Bwn = t.makeMessageType("aiserver.v1.CollapseCandidate", () => [{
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
    T: Gwn
  }, {
    no: 7,
    name: "last_sign_in_at",
    kind: "message",
    T: D,
    opt: !0
  }, {
    no: 8,
    name: "match_reasons",
    kind: "enum",
    T: t.getEnumType(ADn),
    repeated: !0
  }, {
    no: 9,
    name: "mergeability",
    kind: "enum",
    T: t.getEnumType(NDn)
  }, {
    no: 10,
    name: "block_reasons",
    kind: "enum",
    T: t.getEnumType(yee),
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
    T: t.getEnumType(MDn),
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
    T: xwn,
    repeated: !0
  }]),
  une = t.makeMessageType("aiserver.v1.CollapseLinkedGrokAccount", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  xy = t.makeMessageType("aiserver.v1.ListCollapseCandidatesResponse", () => [{
    no: 1,
    name: "candidates",
    kind: "message",
    T: Bwn,
    repeated: !0
  }, {
    no: 2,
    name: "linked_grok_account",
    kind: "message",
    T: une,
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
  By = t.makeMessageType("aiserver.v1.LegacyBillingSettlement", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(ODn)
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
  wr = t.makeMessageType("aiserver.v1.UnificationIntent", () => [{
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
    T: D
  }, {
    no: 7,
    name: "updated_at",
    kind: "message",
    T: D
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
    T: t.getEnumType(Cee)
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
    T: D,
    opt: !0
  }, {
    no: 14,
    name: "x_link_state",
    kind: "enum",
    T: t.getEnumType(bDn)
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
    T: t.getEnumType(PDn)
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
    T: Nte,
    opt: !0
  }]),
  Fwn = t.makeMessageType("aiserver.v1.GetUnificationIntentRequest", []),
  qwn = t.makeMessageType("aiserver.v1.GetStoreSubscriptionsToCancelRequest", () => [{
    no: 1,
    name: "for_duplicate_subscription_reminder",
    kind: "scalar",
    T: 8
  }]),
  Hwn = t.makeMessageType("aiserver.v1.StoreSubscriptionToCancel", () => [{
    no: 1,
    name: "store",
    kind: "enum",
    T: t.getEnumType(Vwn)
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
  Vwn = t.makeEnum("aiserver.v1.StoreSubscriptionToCancel.Store", [{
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
  Wwn = t.makeMessageType("aiserver.v1.GetStoreSubscriptionsToCancelResponse", () => [{
    no: 1,
    name: "subscriptions",
    kind: "message",
    T: Hwn,
    repeated: !0
  }, {
    no: 2,
    name: "duplicate_subscription_reminder_eligible",
    kind: "scalar",
    T: 8
  }]),
  Kwn = t.makeMessageType("aiserver.v1.GetUnificationIntentResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: wr,
    opt: !0
  }, {
    no: 3,
    name: "merge_status",
    kind: "enum",
    T: t.getEnumType(Oy)
  }, {
    no: 4,
    name: "merged_at",
    kind: "message",
    T: D,
    opt: !0
  }, {
    no: 5,
    name: "email_update_status",
    kind: "enum",
    T: t.getEnumType(Iee)
  }, {
    no: 6,
    name: "linked_grok_account",
    kind: "message",
    T: une,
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
    T: By,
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
  $wn = t.makeMessageType("aiserver.v1.GetIndividualUnificationPrepaidPreviewRequest", []),
  zwn = t.makeMessageType("aiserver.v1.GetIndividualUnificationPrepaidPreviewResponse", () => [{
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
    T: ol,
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
  Ywn = t.makeMessageType("aiserver.v1.UpsertUnificationIntentRequest", () => [{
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
  jwn = t.makeMessageType("aiserver.v1.UpsertUnificationIntentResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: wr,
    opt: !0
  }]),
  Xwn = t.makeMessageType("aiserver.v1.StartUnifyGrokOAuthRequest", () => [{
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
    T: t.getEnumType(Aee)
  }]),
  Jwn = t.makeMessageType("aiserver.v1.StartUnifyGrokOAuthResponse", () => [{
    no: 1,
    name: "authorize_url",
    kind: "scalar",
    T: 9
  }]),
  Qwn = t.makeMessageType("aiserver.v1.CompleteUnifyGrokOAuthRequest", () => [{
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
  pne = t.makeMessageType("aiserver.v1.CompleteUnifyGrokOAuthResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(DDn)
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: wr,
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
    T: t.getEnumType(UDn)
  }, {
    no: 7,
    name: "conflict_reason",
    kind: "enum",
    T: t.getEnumType(wDn)
  }, {
    no: 8,
    name: "linked_cursor_email_masked",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Zwn = t.makeMessageType("aiserver.v1.StartUnifyXLoginRequest", () => [{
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
    T: t.getEnumType(Aee)
  }]),
  eLn = t.makeMessageType("aiserver.v1.StartUnifyXLoginResponse", () => [{
    no: 1,
    name: "authorize_url",
    kind: "scalar",
    T: 9
  }]),
  nLn = t.makeMessageType("aiserver.v1.CompleteUnifyXLoginRequest", () => [{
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
  Kw = t.makeMessageType("aiserver.v1.CompleteUnifyXLoginResponse", () => [{
    no: 1,
    name: "intent",
    kind: "message",
    T: wr
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(LDn)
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
  aLn = t.makeMessageType("aiserver.v1.VerifyUnifyXLoginEmailRequest", () => [{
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
  tLn = t.makeMessageType("aiserver.v1.StartCollapseSourceProofRequest", () => [{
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
  _ne = t.makeMessageType("aiserver.v1.StartCollapseSourceProofResponse", () => [{
    no: 1,
    name: "authorize_url",
    kind: "scalar",
    T: 9
  }]),
  rLn = t.makeMessageType("aiserver.v1.CompleteCollapseSourceProofRequest", () => [{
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
  Tne = t.makeMessageType("aiserver.v1.CompleteCollapseSourceProofResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(GDn)
  }]),
  sLn = t.makeMessageType("aiserver.v1.ProvisionUnifyGrokAccountRequest", []),
  oLn = t.makeMessageType("aiserver.v1.ProvisionUnifyGrokAccountResponse", () => [{
    no: 1,
    name: "intent",
    kind: "message",
    T: wr
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(xDn)
  }]),
  iLn = t.makeMessageType("aiserver.v1.GetUnifyCtaRequest", []),
  lLn = t.makeMessageType("aiserver.v1.GetUnifyCtaResponse", () => [{
    no: 1,
    name: "show",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "audience",
    kind: "enum",
    T: t.getEnumType(BDn)
  }, {
    no: 3,
    name: "href",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  mLn = t.makeMessageType("aiserver.v1.FinalizeIndividualUnificationRequest", () => [{
    no: 1,
    name: "checkout_outcome",
    kind: "message",
    T: Fy,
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
  Fy = t.makeMessageType("aiserver.v1.IndividualUnificationCheckoutOutcome", () => [{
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
  cLn = t.makeMessageType("aiserver.v1.FinalizeIndividualUnificationResponse", () => [{
    no: 1,
    name: "merge_status",
    kind: "enum",
    T: t.getEnumType(Oy)
  }, {
    no: 2,
    name: "merged_at",
    kind: "message",
    T: D,
    opt: !0
  }, {
    no: 3,
    name: "email_update_status",
    kind: "enum",
    T: t.getEnumType(Iee)
  }, {
    no: 4,
    name: "legacy_billing_settlement",
    kind: "message",
    T: By,
    opt: !0
  }, {
    no: 5,
    name: "x_account_refusal",
    kind: "message",
    T: Nte,
    opt: !0
  }]),
  dLn = t.makeMessageType("aiserver.v1.GetOrCreateXaiUnificationIntentRequest", () => [{
    no: 1,
    name: "surface",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  uLn = t.makeMessageType("aiserver.v1.GetOrCreateXaiUnificationIntentResponse", () => [{
    no: 1,
    name: "intent",
    kind: "message",
    T: wr
  }, {
    no: 2,
    name: "created",
    kind: "scalar",
    T: 8
  }]),
  pLn = t.makeMessageType("aiserver.v1.GetXaiUnificationIntentRequest", []),
  _Ln = t.makeMessageType("aiserver.v1.XaiUnificationLinkedCursorAccount", () => [{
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
  TLn = t.makeMessageType("aiserver.v1.GetXaiUnificationIntentResponse", () => [{
    no: 1,
    name: "intent",
    kind: "message",
    T: wr,
    opt: !0
  }, {
    no: 2,
    name: "merge_status",
    kind: "enum",
    T: t.getEnumType(Oy)
  }, {
    no: 3,
    name: "merged_at",
    kind: "message",
    T: D,
    opt: !0
  }, {
    no: 4,
    name: "linked_cursor_account",
    kind: "message",
    T: _Ln,
    opt: !0
  }, {
    no: 5,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  gLn = t.makeMessageType("aiserver.v1.SelectXaiUnificationCursorAccountRequest", () => [{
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
  kLn = t.makeMessageType("aiserver.v1.SelectXaiUnificationCursorAccountResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(FDn)
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: wr,
    opt: !0
  }, {
    no: 3,
    name: "block_reasons",
    kind: "enum",
    T: t.getEnumType(yee),
    repeated: !0
  }, {
    no: 4,
    name: "outstanding_invoice_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  vLn = t.makeMessageType("aiserver.v1.DeselectXaiUnificationCursorAccountRequest", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }]),
  hLn = t.makeMessageType("aiserver.v1.DeselectXaiUnificationCursorAccountResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(qDn)
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: wr,
    opt: !0
  }]),
  fLn = t.makeMessageType("aiserver.v1.ListXaiUnificationCollapseCandidatesRequest", []),
  ELn = t.makeMessageType("aiserver.v1.StartXaiUnificationCursorAccountProofRequest", () => [{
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
  RLn = t.makeMessageType("aiserver.v1.StartXaiUnificationCursorAccountProofResponse", () => [{
    no: 1,
    name: "authorize_url",
    kind: "scalar",
    T: 9
  }]),
  SLn = t.makeMessageType("aiserver.v1.CompleteXaiUnificationCursorAccountProofRequest", () => [{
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
  yLn = t.makeMessageType("aiserver.v1.CompleteXaiUnificationCursorAccountProofResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(HDn)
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
  CLn = t.makeMessageType("aiserver.v1.AdvanceXaiUnificationIntentRequest", () => [{
    no: 1,
    name: "checkout_outcome",
    kind: "message",
    T: Fy,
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
  ILn = t.makeMessageType("aiserver.v1.AdvanceXaiUnificationIntentResponse", () => [{
    no: 1,
    name: "intent",
    kind: "message",
    T: wr
  }, {
    no: 2,
    name: "merge_status",
    kind: "enum",
    T: t.getEnumType(Oy)
  }, {
    no: 3,
    name: "merged_at",
    kind: "message",
    T: D,
    opt: !0
  }, {
    no: 4,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }]),
  ALn = t.makeMessageType("aiserver.v1.StartXaiCursorAccountLinkRequest", () => [{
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
  NLn = t.makeMessageType("aiserver.v1.StartXaiCursorAccountLinkResponse", () => [{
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
    T: D,
    opt: !0
  }]),
  MLn = t.makeMessageType("aiserver.v1.CompleteXaiCursorAccountLinkRequest", () => [{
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
  OLn = t.makeMessageType("aiserver.v1.CompleteXaiCursorAccountLinkResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(VDn)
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
  PLn = t.makeMessageType("aiserver.v1.PeekXaiCursorAccountLinkContinuationRequest", () => [{
    no: 1,
    name: "state",
    kind: "scalar",
    T: 9
  }]),
  bLn = t.makeMessageType("aiserver.v1.PeekXaiCursorAccountLinkContinuationResponse", () => [{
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
    T: D,
    opt: !0
  }]),
  DLn = t.makeMessageType("aiserver.v1.GetAgenticOnboardingConfigRequest", []),
  ULn = t.makeMessageType("aiserver.v1.GetAgenticOnboardingConfigResponse", () => [{
    no: 1,
    name: "agentic_onboarding_enabled",
    kind: "scalar",
    T: 8
  }]),
  wLn = t.makeMessageType("aiserver.v1.GetUserOrganizationsRequest", []),
  LLn = t.makeMessageType("aiserver.v1.GetTeamLinkedOrganizationRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GLn = t.makeMessageType("aiserver.v1.GetTeamLinkedOrganizationResponse", () => [{
    no: 1,
    name: "organization",
    kind: "message",
    T: xLn,
    opt: !0
  }]),
  xLn = t.makeMessageType("aiserver.v1.GetTeamLinkedOrganizationResponse.Organization", () => [{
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
  BLn = t.makeMessageType("aiserver.v1.SetUserDefaultTeamRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  FLn = t.makeMessageType("aiserver.v1.SetUserDefaultTeamResponse", []),
  qLn = t.makeMessageType("aiserver.v1.GetUserOrganizationsResponse", () => [{
    no: 1,
    name: "organizations",
    kind: "message",
    T: VLn,
    repeated: !0
  }]),
  HLn = t.makeMessageType("aiserver.v1.GetUserOrganizationsResponse.Team", () => [{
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
    T: t.getEnumType(ot),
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
  VLn = t.makeMessageType("aiserver.v1.GetUserOrganizationsResponse.Organization", () => [{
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
    T: t.getEnumType(pg)
  }, {
    no: 5,
    name: "teams",
    kind: "message",
    T: HLn,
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
  WLn = t.makeMessageType("aiserver.v1.OrganizationMemberTeam", () => [{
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
    T: t.getEnumType(ot)
  }]),
  gne = t.makeMessageType("aiserver.v1.OrganizationMember", () => [{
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
    T: t.getEnumType(pg)
  }, {
    no: 7,
    name: "teams",
    kind: "message",
    T: WLn,
    repeated: !0
  }, {
    no: 8,
    name: "member_public_id",
    kind: "scalar",
    T: 9
  }]),
  KLn = t.makeMessageType("aiserver.v1.GetOrganizationMembersRequest", () => [{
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
    T: t.getEnumType(pg),
    opt: !0
  }]),
  $Ln = t.makeMessageType("aiserver.v1.GetOrganizationMembersResponse", () => [{
    no: 1,
    name: "members",
    kind: "message",
    T: gne,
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
  zLn = t.makeMessageType("aiserver.v1.OrganizationMemberGroup", () => [{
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
  YLn = t.makeMessageType("aiserver.v1.GetOrganizationMemberRequest", () => [{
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
  jLn = t.makeMessageType("aiserver.v1.GetOrganizationMemberResponse", () => [{
    no: 1,
    name: "member",
    kind: "message",
    T: gne
  }, {
    no: 2,
    name: "groups",
    kind: "message",
    T: zLn,
    repeated: !0
  }]),
  XLn = t.makeMessageType("aiserver.v1.OrganizationIdentityProviderUsedByTeam", () => [{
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
  JLn = t.makeMessageType("aiserver.v1.OrganizationIdentityProviderSsoSettings", () => [{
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
  QLn = t.makeMessageType("aiserver.v1.OrganizationIdentityProviderDomains", () => [{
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
  ZLn = t.makeMessageType("aiserver.v1.OrganizationIdentityProviderScimSettings", () => [{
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
  e0n = t.makeMessageType("aiserver.v1.OrganizationIdentityProviderDomainJoinSettings", () => [{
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
  kne = t.makeMessageType("aiserver.v1.OrganizationIdentityProvider", () => [{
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
    T: XLn,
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
    T: JLn
  }, {
    no: 7,
    name: "domains",
    kind: "message",
    T: QLn
  }, {
    no: 8,
    name: "scim",
    kind: "message",
    T: ZLn
  }, {
    no: 9,
    name: "domain_join",
    kind: "message",
    T: e0n
  }]),
  n0n = t.makeMessageType("aiserver.v1.ListOrganizationIdentityProvidersRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  a0n = t.makeMessageType("aiserver.v1.ListOrganizationIdentityProvidersResponse", () => [{
    no: 1,
    name: "providers",
    kind: "message",
    T: kne,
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
  t0n = t.makeMessageType("aiserver.v1.UpdateOrganizationIdentityProviderSsoSettingsRequest", () => [{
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
  }])