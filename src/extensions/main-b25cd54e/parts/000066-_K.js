_K = $e.makeMessageType("aiserver.v1.SetOrgTeamBudgetRequest", () => [{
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
      name: "limit_dollars",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    kK = $e.makeMessageType("aiserver.v1.SetOrgTeamBudgetResponse", []),
    uK = $e.makeMessageType("aiserver.v1.EnableOnDemandSpendRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    gK = $e.makeMessageType("aiserver.v1.EnableOnDemandSpendResponse", () => [{
      no: 1,
      name: "hard_limit",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "hard_limit_per_user",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    EK = $e.makeMessageType("aiserver.v1.Team", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "role",
      kind: "enum",
      T: $e.getEnumType(ZC)
    }, {
      no: 4,
      name: "seats",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "has_billing",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "request_quota_per_seat",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "privacy_mode_forced",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "allow_sso",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "admin_only_usage_pricing",
      kind: "scalar",
      T: 8
    }, {
      no: 10,
      name: "subscription_status",
      kind: "scalar",
      T: 9
    }, {
      no: 11,
      name: "bedrock_iam_role",
      kind: "scalar",
      T: 9
    }, {
      no: 12,
      name: "verified",
      kind: "scalar",
      T: 8
    }, {
      no: 13,
      name: "is_enterprise",
      kind: "scalar",
      T: 8
    }, {
      no: 14,
      name: "privacy_mode_migration_opted_out",
      kind: "scalar",
      T: 8
    }, {
      no: 15,
      name: "bedrock_external_id",
      kind: "scalar",
      T: 9
    }, {
      no: 16,
      name: "membership_type",
      kind: "scalar",
      T: 9
    }, {
      no: 17,
      name: "purchased_seats",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 18,
      name: "billing_cycle_start",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 19,
      name: "billing_cycle_end",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 20,
      name: "pricing_strategy",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 21,
      name: "total_committed_dollars",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 22,
      name: "data_sharing_discount_eligible",
      kind: "scalar",
      T: 8
    }, {
      no: 23,
      name: "dashboard_analytics_requires_admin",
      kind: "scalar",
      T: 8
    }, {
      no: 24,
      name: "individual_spend_limits_blocked",
      kind: "scalar",
      T: 8
    }, {
      no: 25,
      name: "allow_domain_join",
      kind: "scalar",
      T: 8
    }, {
      no: 26,
      name: "domain_join_domains",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 27,
      name: "sso_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 28,
      name: "customer_balance_cents",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 29,
      name: "scim_require_user_directory",
      kind: "scalar",
      T: 8
    }, {
      no: 30,
      name: "self_serve_tiered_pricing_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 31,
      name: "new_member_usage_promo_eligible",
      kind: "scalar",
      T: 8
    }, {
      no: 34,
      name: "deleted_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 35,
      name: "granted_permissions",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 36,
      name: "is_direct_member",
      kind: "scalar",
      T: 8
    }, {
      no: 37,
      name: "team_slug",
      kind: "scalar",
      T: 9
    }, {
      no: 38,
      name: "private_inference_enablement",
      kind: "enum",
      T: $e.getEnumType(nb)
    }, {
      no: 39,
      name: "default_member_billing_tier",
      kind: "enum",
      T: $e.getEnumType(eb),
      opt: !0
    }, {
      no: 40,
      name: "private_inference_mode_switch_allowed",
      kind: "scalar",
      T: 8
    }, {
      no: 41,
      name: "private_inference_available",
      kind: "scalar",
      T: 8
    }, {
      no: 42,
      name: "bedrock_assumer_role_arn",
      kind: "scalar",
      T: 9
    }]),
    vK = $e.makeMessageType("aiserver.v1.GetTeamsRequest", () => [{
      no: 1,
      name: "active_only",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    yK = $e.makeMessageType("aiserver.v1.GetTeamsResponse", () => [{
      no: 1,
      name: "teams",
      kind: "message",
      T: EK,
      repeated: !0
    }]),
    SK = $e.makeMessageType("aiserver.v1.ScimRequireUserDirectoryImpactedUser", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    RK = $e.makeMessageType("aiserver.v1.GetTeamScimRequireUserDirectoryPreviewRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    IK = $e.makeMessageType("aiserver.v1.GetTeamScimRequireUserDirectoryPreviewResponse", () => [{
      no: 1,
      name: "impacted_user_count",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "impacted_users",
      kind: "message",
      T: SK,
      repeated: !0
    }]),
    NK = $e.makeMessageType("aiserver.v1.GetActivationCheckoutUrlRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "seats",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "yearly",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "request_quota_per_seat",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "code",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "radar_session_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "include_bugbot",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 8,
      name: "billing_tier",
      kind: "enum",
      T: $e.getEnumType(eb),
      opt: !0
    }]),
    fK = $e.makeMessageType("aiserver.v1.GetActivationCheckoutUrlResponse", () => [{
      no: 1,
      name: "checkout_url",
      kind: "scalar",
      T: 9
    }]),
    OK = $e.makeMessageType("aiserver.v1.CheckPromotionEligibilityRequest", () => [{
      no: 1,
      name: "promo_type_id",
      kind: "scalar",
      T: 9
    }]),
    hK = $e.makeMessageType("aiserver.v1.CheckPromotionEligibilityResponse", () => [{
      no: 1,
      name: "can_activate",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "activation_status",
      kind: "message",
      T: AK,
      opt: !0
    }]),
    AK = $e.makeMessageType("aiserver.v1.ActivationStatus", () => [{
      no: 1,
      name: "is_activated",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "activated_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    MK = $e.makeMessageType("aiserver.v1.ActivatePromotionRequest", () => [{
      no: 1,
      name: "promo_type_id",
      kind: "scalar",
      T: 9
    }]),
    CK = $e.makeMessageType("aiserver.v1.ActivatePromotionResponse", () => [{
      no: 1,
      name: "type",
      kind: "enum",
      T: $e.getEnumType(bK)
    }, {
      no: 2,
      name: "checkout_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "success",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    bK = $e.makeEnum("aiserver.v1.ActivatePromotionResponse.ActivationType", [{
      no: 0,
      name: "ACTIVATION_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ACTIVATION_TYPE_CHECKOUT",
      localName: "CHECKOUT"
    }, {
      no: 2,
      name: "ACTIVATION_TYPE_SUBSCRIPTION",
      localName: "SUBSCRIPTION"
    }]),
    UK = $e.makeMessageType("aiserver.v1.GetTeamCustomerPortalUrlRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    PK = $e.makeMessageType("aiserver.v1.GetTeamCustomerPortalUrlResponse", () => [{
      no: 1,
      name: "portal_url",
      kind: "scalar",
      T: 9
    }]),
    DK = $e.makeMessageType("aiserver.v1.CancelPendingTeamSubscriptionNowRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    LK = $e.makeMessageType("aiserver.v1.CancelPendingTeamSubscriptionNowResponse", []),
    GK = $e.makeMessageType("aiserver.v1.CreatePendingTeamProCheckoutRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    wK = $e.makeMessageType("aiserver.v1.CreatePendingTeamProCheckoutResponse", () => [{
      no: 1,
      name: "checkout_url",
      kind: "scalar",
      T: 9
    }]),
    FK = $e.makeMessageType("aiserver.v1.PrepaidAutoTopUpRule", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "threshold_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "top_up_amount_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "monthly_cap_cents",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    BK = $e.makeMessageType("aiserver.v1.PrepaidTopUpEntry", () => [{
      no: 1,
      name: "ticket",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "origin",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "amount_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "failure_code",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 7,
      name: "succeeded_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 8,
      name: "invoice_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "invoice_pdf_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    qK = $e.makeMessageType("aiserver.v1.GetTeamPrepaidBillingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "limit",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "skip_balance_cache",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    xK = $e.makeMessageType("aiserver.v1.GetTeamPrepaidBillingResponse", () => [{
      no: 1,
      name: "billing_mode",
      kind: "enum",
      T: $e.getEnumType(sb)
    }, {
      no: 2,
      name: "eligible",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "available_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "funded_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "spent_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 6,
      name: "auto_top_up",
      kind: "message",
      T: FK,
      opt: !0
    }, {
      no: 7,
      name: "top_ups",
      kind: "message",
      T: BK,
      repeated: !0
    }, {
      no: 8,
      name: "has_payment_method",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "pending_top_ups",
      kind: "scalar",
      T: 5
    }, {
      no: 10,
      name: "auto_top_up_charged_this_month_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 11,
      name: "spent_this_month_cents",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    VK = $e.makeMessageType("aiserver.v1.SetTeamPrepaidAutoTopUpRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "rule",
      kind: "message",
      T: FK,
      opt: !0
    }]),
    KK = $e.makeMessageType("aiserver.v1.SetTeamPrepaidAutoTopUpResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: FK,
      opt: !0
    }]),
    YK = $e.makeMessageType("aiserver.v1.CreatePrepaidTopUpRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "amount_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "payment_method_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    jK = $e.makeMessageType("aiserver.v1.CreatePrepaidTopUpResponse", () => [{
      no: 1,
      name: "ticket",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "invoice_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "failure_code",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    WK = $e.makeMessageType("aiserver.v1.GetUserPrepaidBillingRequest", () => [{
      no: 1,
      name: "limit",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "skip_balance_cache",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    HK = $e.makeMessageType("aiserver.v1.GetUserPrepaidBillingResponse", () => [{
      no: 1,
      name: "billing_mode",
      kind: "enum",
      T: $e.getEnumType(sb)
    }, {
      no: 2,
      name: "eligible",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "available_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "funded_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "spent_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 6,
      name: "auto_top_up",
      kind: "message",
      T: FK,
      opt: !0
    }, {
      no: 7,
      name: "top_ups",
      kind: "message",
      T: BK,
      repeated: !0
    }, {
      no: 8,
      name: "has_payment_method",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "pending_top_ups",
      kind: "scalar",
      T: 5
    }, {
      no: 10,
      name: "auto_top_up_charged_this_month_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 11,
      name: "spent_this_month_cents",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    JK = $e.makeMessageType("aiserver.v1.SetUserPrepaidAutoTopUpRequest", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: FK,
      opt: !0
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    zK = $e.makeMessageType("aiserver.v1.SetUserPrepaidAutoTopUpResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: FK,
      opt: !0
    }]),
    XK = $e.makeMessageType("aiserver.v1.CreateUserPrepaidTopUpRequest", () => [{
      no: 1,
      name: "amount_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "payment_method_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    $K = $e.makeMessageType("aiserver.v1.CreateUserPrepaidTopUpResponse", () => [{
      no: 1,
      name: "ticket",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "invoice_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "failure_code",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    QK = $e.makeMessageType("aiserver.v1.GetXaiCommerceBearerTokenRequest", () => [{
      no: 1,
      name: "purpose",
      kind: "enum",
      T: $e.getEnumType(ob)
    }]),
    ZK = $e.makeMessageType("aiserver.v1.XaiCommerceBearerCredential", () => [{
      no: 1,
      name: "token",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "edge_base_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "token_source",
      kind: "enum",
      T: $e.getEnumType(rb)
    }, {
      no: 4,
      name: "expires_in_seconds",
      kind: "scalar",
      T: 13
    }, {
      no: 5,
      name: "asset_server_base_url",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "country",
      kind: "scalar",
      T: 9
    }]),
    eY = $e.makeMessageType("aiserver.v1.XaiCommerceBearerRefusal", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(tb)
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    aY = $e.makeMessageType("aiserver.v1.GetXaiCommerceBearerTokenResponse", () => [{
      no: 1,
      name: "credential",
      kind: "message",
      T: ZK,
      oneof: "result"
    }, {
      no: 2,
      name: "refusal",
      kind: "message",
      T: eY,
      oneof: "result"
    }]),
    nY = $e.makeMessageType("aiserver.v1.SetSlackAuthRequest", () => [{
      no: 1,
      name: "slack_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "slack_user_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "nonce",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "setup_complete",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "cursor_team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    sY = $e.makeMessageType("aiserver.v1.SetSlackAuthResponse", []),
    oY = $e.makeMessageType("aiserver.v1.GetSlackTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    rY = $e.makeMessageType("aiserver.v1.SlackChannelRepoMapping", () => [{
      no: 1,
      name: "slack_channel",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "repo",
      kind: "scalar",
      T: 9
    }]),
    tY = $e.makeMessageType("aiserver.v1.GetSlackTeamSettingsResponse", () => [{
      no: 1,
      name: "default_repo",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "default_branch",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "default_model",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "share_summary",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "share_summary_in_external_channel",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "channel_repo_mappings",
      kind: "message",
      T: rY,
      repeated: !0
    }, {
      no: 7,
      name: "auto_draft_enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 8,
      name: "use_github_app_for_auto_draft_prs",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 9,
      name: "branch_prefix",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "default_model_selection",
      kind: "message",
      T: Ks,
      opt: !0
    }, {
      no: 12,
      name: "default_environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    iY = $e.makeMessageType("aiserver.v1.UpdateSlackTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "default_repo",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "default_branch",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "default_model",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "share_summary",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "share_summary_in_external_channel",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "channel_repo_mappings",
      kind: "message",
      T: rY,
      repeated: !0
    }, {
      no: 8,
      name: "use_github_app_for_auto_draft_prs",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 9,
      name: "branch_prefix",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "default_model_selection",
      kind: "message",
      T: Ks,
      opt: !0
    }, {
      no: 12,
      name: "default_environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    mY = $e.makeMessageType("aiserver.v1.UpdateSlackTeamSettingsResponse", []),
    lY = $e.makeMessageType("aiserver.v1.GetSlackSettingsRequest", []),
    dY = $e.makeMessageType("aiserver.v1.GetSlackSettingsResponse", () => [{
      no: 1,
      name: "available",
      kind: "scalar",
      T: 8
    }]),
    cY = $e.makeMessageType("aiserver.v1.GetSlackInstallUrlRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(ib),
      opt: !0
    }, {
      no: 4,
      name: "attempt_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "grok_bot_callback_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "site",
      kind: "enum",
      T: $e.getEnumType(mb),
      opt: !0
    }]),
    TY = $e.makeMessageType("aiserver.v1.GetSlackInstallUrlResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(ib)
    }, {
      no: 3,
      name: "attempt_id",
      kind: "scalar",
      T: 9
    }]),
    pY = $e.makeMessageType("aiserver.v1.GetPublicSlackInstallUrlRequest", () => [{
      no: 1,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(ib),
      opt: !0
    }, {
      no: 2,
      name: "attempt_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    _Y = $e.makeMessageType("aiserver.v1.GetPublicSlackInstallUrlResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(ib)
    }, {
      no: 3,
      name: "attempt_id",
      kind: "scalar",
      T: 9
    }]),
    kY = $e.makeMessageType("aiserver.v1.GetPublicSlackInstallUrlWithUserScopesRequest", () => [{
      no: 1,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(ib),
      opt: !0
    }, {
      no: 2,
      name: "attempt_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    uY = $e.makeMessageType("aiserver.v1.GetPublicSlackInstallUrlWithUserScopesResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(ib)
    }, {
      no: 3,
      name: "attempt_id",
      kind: "scalar",
      T: 9
    }]),
    gY = $e.makeMessageType("aiserver.v1.GetSlackModelOptionsRequest", []),
    EY = $e.makeMessageType("aiserver.v1.GetSlackModelOptionsResponse", () => [{
      no: 1,
      name: "model_options",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    vY = $e.makeMessageType("aiserver.v1.GetTeamMembersRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "include_org_admins",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    yY = $e.makeMessageType("aiserver.v1.TeamMember", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "email",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "role",
      kind: "enum",
      T: $e.getEnumType(ZC)
    }, {
      no: 5,
      name: "is_removed",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "billing_tier",
      kind: "enum",
      T: $e.getEnumType(eb)
    }, {
      no: 7,
      name: "pending_billing_tier",
      kind: "enum",
      T: $e.getEnumType(eb)
    }, {
      no: 8,
      name: "role_is_managed",
      kind: "scalar",
      T: 8
    }, {
      no: 10,
      name: "is_org_admin",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "merged_seat_tier",
      kind: "enum",
      T: $e.getEnumType(ab),
      opt: !0
    }, {
      no: 12,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    SY = $e.makeMessageType("aiserver.v1.TeamOrgAdmin", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9
    }]),
    RY = $e.makeMessageType("aiserver.v1.GetTeamMembersResponse", () => [{
      no: 1,
      name: "team_members",
      kind: "message",
      T: yY,
      repeated: !0
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "is_scim_synced",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "org_admins",
      kind: "message",
      T: SY,
      repeated: !0
    }, {
      no: 5,
      name: "merged_seat_rail",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "team_linked_to_organization",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "invite_seat_tier_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "former_personal_owner_user_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    IY = $e.makeMessageType("aiserver.v1.GetTeamInviteLinkRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "create_if_missing",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "billing_tier",
      kind: "enum",
      T: $e.getEnumType(eb),
      opt: !0
    }, {
      no: 5,
      name: "role",
      kind: "enum",
      T: $e.getEnumType(ZC),
      opt: !0
    }, {
      no: 6,
      name: "merged_seat_tier",
      kind: "enum",
      T: $e.getEnumType(ab),
      opt: !0
    }]),
    NY = $e.makeMessageType("aiserver.v1.GetTeamInviteLinkResponse", () => [{
      no: 1,
      name: "invite_link",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    fY = $e.makeMessageType("aiserver.v1.SendTeamInviteRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "email",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "role",
      kind: "enum",
      T: $e.getEnumType(ZC)
    }, {
      no: 4,
      name: "message",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "billing_tier",
      kind: "enum",
      T: $e.getEnumType(eb),
      opt: !0
    }, {
      no: 7,
      name: "onboarding",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "merged_seat_tier",
      kind: "enum",
      T: $e.getEnumType(ab),
      opt: !0
    }]),
    OY = $e.makeMessageType("aiserver.v1.SendTeamInviteResponse", () => [{
      no: 1,
      name: "valid_until",
      kind: "scalar",
      T: 3
    }]),
    hY = $e.makeMessageType("aiserver.v1.ContactImportConnectionSummary", () => [{
      no: 1,
      name: "connection_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "provider",
      kind: "enum",
      T: $e.getEnumType(lb)
    }, {
      no: 3,
      name: "provider_account_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "provider_workspace_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "provider_account_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "last_synced_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 7,
      name: "latest_sync_status",
      kind: "enum",
      T: $e.getEnumType(db),
      opt: !0
    }, {
      no: 8,
      name: "latest_sync_total_contacts",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 9,
      name: "latest_sync_completed_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    AY = $e.makeMessageType("aiserver.v1.ListContactImportConnectionsRequest", []),
    MY = $e.makeMessageType("aiserver.v1.ListContactImportConnectionsResponse", () => [{
      no: 1,
      name: "connections",
      kind: "message",
      T: hY,
      repeated: !0
    }]),
    CY = $e.makeMessageType("aiserver.v1.GetGoogleContactImportAuthUrlRequest", []),
    bY = $e.makeMessageType("aiserver.v1.GetGoogleContactImportAuthUrlResponse", () => [{
      no: 1,
      name: "auth_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "csrf_token",
      kind: "scalar",
      T: 9
    }]),
    UY = $e.makeMessageType("aiserver.v1.ConnectGoogleContactImportCallbackRequest", () => [{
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
    PY = $e.makeMessageType("aiserver.v1.ConnectGoogleContactImportCallbackResponse", () => [{
      no: 1,
      name: "connection_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "sync_run_id",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "total_contacts",
      kind: "scalar",
      T: 5
    }]),
    DY = $e.makeMessageType("aiserver.v1.ContactImportContactRow", () => [{
      no: 1,
      name: "contact_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "provider_contact_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "display_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "given_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "family_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "primary_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "normalized_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "photo_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    LY = $e.makeMessageType("aiserver.v1.ListContactImportContactsRequest", () => [{
      no: 1,
      name: "connection_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "limit",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "normalized_email_query",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "after_contact_id",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    GY = $e.makeMessageType("aiserver.v1.ListContactImportContactsResponse", () => [{
      no: 1,
      name: "contacts",
      kind: "message",
      T: DY,
      repeated: !0
    }, {
      no: 2,
      name: "total_count",
      kind: "scalar",
      T: 5
    }]),
    wY = $e.makeMessageType("aiserver.v1.GetContactImportAvatarRequest", () => [{
      no: 1,
      name: "contact_id",
      kind: "scalar",
      T: 3
    }]),
    FY = $e.makeMessageType("aiserver.v1.GetContactImportAvatarResponse", () => [{
      no: 1,
      name: "bytes",
      kind: "scalar",
      T: 12
    }, {
      no: 2,
      name: "content_type",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "etag",
      kind: "scalar",
      T: 9
    }]),
    BY = $e.makeMessageType("aiserver.v1.DisconnectContactImportConnectionRequest", () => [{
      no: 1,
      name: "connection_id",
      kind: "scalar",
      T: 3
    }]),
    qY = $e.makeMessageType("aiserver.v1.DisconnectContactImportConnectionResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    xY = $e.makeMessageType("aiserver.v1.AcceptInviteRequest", () => [{
      no: 1,
      name: "invite_code",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "castle_request_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "invite_ref",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    VY = $e.makeMessageType("aiserver.v1.AcceptInviteResponse", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    KY = $e.makeMessageType("aiserver.v1.GetTeamInviteMetadataRequest", () => [{
      no: 1,
      name: "invite_code",
      kind: "scalar",
      T: 9
    }]),
    YY = $e.makeMessageType("aiserver.v1.GetTeamInviteMetadataResponse", () => [{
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
      name: "inviter_name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "inviter_email",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "invitee_email_matches_authenticated_user",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "invite_has_bound_recipient",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    jY = $e.makeMessageType("aiserver.v1.CreateTeamApiKeyRequest", () => [{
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
      name: "scopes",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "expires_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    WY = $e.makeMessageType("aiserver.v1.CreateTeamApiKeyResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9
    }]),
    HY = $e.makeMessageType("aiserver.v1.CreateAutomationWebhookApiKeyRequest", () => [{
      no: 1,
      name: "automation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    JY = $e.makeMessageType("aiserver.v1.CreateAutomationWebhookApiKeyResponse", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9
    }]),
    zY = $e.makeMessageType("aiserver.v1.RevokeTeamApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 5
    }]),
    XY = $e.makeMessageType("aiserver.v1.RevokeTeamApiKeyResponse", []),
    $Y = $e.makeMessageType("aiserver.v1.ApiKey", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "masked_key",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "service_account_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "scopes",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 7,
      name: "expires_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    QY = $e.makeMessageType("aiserver.v1.ListTeamApiKeysRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    ZY = $e.makeMessageType("aiserver.v1.ListTeamApiKeysResponse", () => [{
      no: 1,
      name: "api_keys",
      kind: "message",
      T: $Y,
      repeated: !0
    }]),
    ej = $e.makeMessageType("aiserver.v1.GrokApiKey", () => [{
      no: 1,
      name: "api_key_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "masked_key",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "expires_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 6,
      name: "disabled",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "acls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    aj = $e.makeMessageType("aiserver.v1.GetPersonalGrokApiKeyTeamRequest", [])