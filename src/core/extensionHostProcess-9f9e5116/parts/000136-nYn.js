nYn = t.makeEnum("aiserver.v1.RecordBugbotDeeplinkEventRequest.BugbotDeeplinkEvent", [{
    no: 0,
    name: "BUGBOT_DEEPLINK_EVENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BUGBOT_DEEPLINK_EVENT_CLICKED",
    localName: "CLICKED"
  }, {
    no: 2,
    name: "BUGBOT_DEEPLINK_EVENT_HANDLED_DIALOG_SHOWN",
    localName: "HANDLED_DIALOG_SHOWN"
  }, {
    no: 3,
    name: "BUGBOT_DEEPLINK_EVENT_HANDLED_CHAT_CREATED",
    localName: "HANDLED_CHAT_CREATED"
  }, {
    no: 4,
    name: "BUGBOT_DEEPLINK_EVENT_ERROR",
    localName: "ERROR"
  }, {
    no: 5,
    name: "BUGBOT_DEEPLINK_EVENT_HANDLED_FIX_IN_WEB",
    localName: "HANDLED_FIX_IN_WEB"
  }]),
  zae = t.makeMessageType("aiserver.v1.RecordBugbotDeeplinkEventResponse", []),
  aYn = t.makeMessageType("aiserver.v1.GetFilteredUsageEventsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "start_date",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 3,
    name: "end_date",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 4,
    name: "user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "model_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "page",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "page_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "service_account_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "cloud_agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "automation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "automation_managed_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "client_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  tYn = t.makeMessageType("aiserver.v1.GetFilteredUsageEventsResponse", () => [{
    no: 1,
    name: "usage_events",
    kind: "message",
    T: GQ,
    repeated: !0
  }, {
    no: 2,
    name: "total_usage_events_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "usage_events_display",
    kind: "message",
    T: zkn,
    repeated: !0
  }]),
  rYn = t.makeMessageType("aiserver.v1.GetAggregatedUsageEventsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "start_date",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 3,
    name: "end_date",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 4,
    name: "user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  sYn = t.makeMessageType("aiserver.v1.GetAggregatedUsageEventsResponse", () => [{
    no: 1,
    name: "aggregations",
    kind: "message",
    T: oYn,
    repeated: !0
  }, {
    no: 2,
    name: "total_input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "total_output_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "total_cache_write_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "total_cache_read_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "total_cost_cents",
    kind: "scalar",
    T: 1
  }, {
    no: 7,
    name: "percent_of_burst_used",
    kind: "scalar",
    T: 1
  }, {
    no: 8,
    name: "total_request_cost",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  oYn = t.makeMessageType("aiserver.v1.GetAggregatedUsageEventsResponse.ModelUsageAggregation", () => [{
    no: 1,
    name: "model_intent",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "output_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "cache_write_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "cache_read_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "total_cents",
    kind: "scalar",
    T: 1
  }, {
    no: 7,
    name: "request_cost",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 8,
    name: "tier",
    kind: "scalar",
    T: 5,
    opt: !0
  }], {
    localName: "GetAggregatedUsageEventsResponse_ModelUsageAggregation"
  }),
  iYn = t.makeMessageType("aiserver.v1.GetAuditLogsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "start_date",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 3,
    name: "end_date",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 4,
    name: "event_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "search",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "page",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "page_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "application_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  lYn = t.makeMessageType("aiserver.v1.GetAuditLogsResponse", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: Yae,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }]),
  mYn = t.makeMessageType("aiserver.v1.TeamDataExportArchive", () => [{
    no: 1,
    name: "task_handle",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }]),
  cYn = t.makeMessageType("aiserver.v1.ListTeamDataExportsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  dYn = t.makeMessageType("aiserver.v1.ListTeamDataExportsResponse", () => [{
    no: 1,
    name: "archives",
    kind: "message",
    T: mYn,
    repeated: !0
  }]),
  uYn = t.makeMessageType("aiserver.v1.CreateTeamDataExportDownloadUrlRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "task_handle",
    kind: "scalar",
    T: 9
  }]),
  pYn = t.makeMessageType("aiserver.v1.CreateTeamDataExportDownloadUrlResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  _Yn = t.makeMessageType("aiserver.v1.GetOrganizationAuditLogsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "start_date",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 4,
    name: "end_date",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "event_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "search",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "page",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "page_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "application_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  TYn = t.makeMessageType("aiserver.v1.GetOrganizationAuditLogsResponse", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: Yae,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }]),
  Yae = t.makeMessageType("aiserver.v1.AuditLogEvent", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "timestamp",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "ghost_mode",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "ip_address",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "user_email",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "event_type",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "event_data",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "org_id",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "application_type",
    kind: "scalar",
    T: 9
  }]),
  gYn = t.makeMessageType("aiserver.v1.RevokeTeamInviteLinkRequest", () => [{
    no: 1,
    name: "invite_code",
    kind: "scalar",
    T: 9
  }]),
  kYn = t.makeMessageType("aiserver.v1.RevokeTeamInviteLinkResponse", []),
  vYn = t.makeMessageType("aiserver.v1.ListTeamInviteLinksRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  hYn = t.makeMessageType("aiserver.v1.InviteLinkInfo", () => [{
    no: 1,
    name: "invite_link",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "valid_until",
    kind: "scalar",
    T: 3
  }]),
  fYn = t.makeMessageType("aiserver.v1.ListTeamInviteLinksResponse", () => [{
    no: 1,
    name: "invite_links",
    kind: "message",
    T: hYn,
    repeated: !0
  }]),
  EYn = t.makeMessageType("aiserver.v1.TeamPendingInvite", () => [{
    no: 1,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "role",
    kind: "enum",
    T: t.getEnumType(ot)
  }, {
    no: 4,
    name: "billing_tier",
    kind: "enum",
    T: t.getEnumType(Dr),
    opt: !0
  }, {
    no: 5,
    name: "invited_by_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "created_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 7,
    name: "expires_at",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "purchase_state",
    kind: "enum",
    T: t.getEnumType(F9n)
  }, {
    no: 9,
    name: "purchase_attempt",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "can_resend",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "recipient_joined",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "merged_seat_tier",
    kind: "enum",
    T: t.getEnumType(vs),
    opt: !0
  }]),
  RYn = t.makeMessageType("aiserver.v1.ListTeamPendingInvitesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  SYn = t.makeMessageType("aiserver.v1.ListTeamPendingInvitesResponse", () => [{
    no: 1,
    name: "invites",
    kind: "message",
    T: EYn,
    repeated: !0
  }, {
    no: 2,
    name: "membership_managed",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "truncated",
    kind: "scalar",
    T: 8
  }]),
  yYn = t.makeMessageType("aiserver.v1.RevokeTeamPendingInviteRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }]),
  CYn = t.makeMessageType("aiserver.v1.RevokeTeamPendingInviteResponse", []),
  IYn = t.makeMessageType("aiserver.v1.ResendTeamPendingInviteRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }]),
  AYn = t.makeMessageType("aiserver.v1.ResendTeamPendingInviteResponse", () => [{
    no: 1,
    name: "expires_at",
    kind: "scalar",
    T: 3
  }]),
  NYn = t.makeMessageType("aiserver.v1.UpdateUserNameRequest", () => [{
    no: 1,
    name: "first_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "last_name",
    kind: "scalar",
    T: 9
  }]),
  MYn = t.makeMessageType("aiserver.v1.UpdateUserNameResponse", []),
  OYn = t.makeMessageType("aiserver.v1.UploadUserProfilePictureRequest", () => [{
    no: 1,
    name: "content_type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bytes",
    kind: "scalar",
    T: 12
  }]),
  PYn = t.makeMessageType("aiserver.v1.UploadUserProfilePictureResponse", () => [{
    no: 1,
    name: "profile_picture_url",
    kind: "scalar",
    T: 9
  }]),
  bYn = t.makeMessageType("aiserver.v1.UpdateUserProfilePictureRequest", () => [{
    no: 1,
    name: "profile_picture_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DYn = t.makeMessageType("aiserver.v1.UpdateUserProfilePictureResponse", () => [{
    no: 1,
    name: "profile_picture_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UYn = t.makeMessageType("aiserver.v1.ListInvoicesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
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
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  nC = t.makeMessageType("aiserver.v1.InvoiceInfo", () => [{
    no: 1,
    name: "invoice_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "date",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "amount_cents",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "currency",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "hosted_invoice_url",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "refund_amount",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "is_mid_month_invoice",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "invoice_pdf_url",
    kind: "scalar",
    T: 9
  }]),
  wYn = t.makeMessageType("aiserver.v1.ListInvoicesResponse", () => [{
    no: 1,
    name: "invoices",
    kind: "message",
    T: nC,
    repeated: !0
  }, {
    no: 2,
    name: "total",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "total_pages",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "has_more",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  LYn = t.makeMessageType("aiserver.v1.ListUnifiedInvoicesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GYn = t.makeMessageType("aiserver.v1.UnifiedInvoice", () => [{
    no: 1,
    name: "invoice_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "invoice_reference",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(q9n)
  }, {
    no: 4,
    name: "status",
    kind: "enum",
    T: t.getEnumType(H9n)
  }, {
    no: 5,
    name: "source",
    kind: "enum",
    T: t.getEnumType(qee)
  }, {
    no: 6,
    name: "issued_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "period_start_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "period_end_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 9,
    name: "amount_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "currency",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "pdf_url",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "pdf_asset_key",
    kind: "scalar",
    T: 9
  }]),
  xYn = t.makeMessageType("aiserver.v1.ListUnifiedInvoicesResponse", () => [{
    no: 1,
    name: "invoices",
    kind: "message",
    T: GYn,
    repeated: !0
  }, {
    no: 2,
    name: "unavailable_sources",
    kind: "enum",
    T: t.getEnumType(qee),
    repeated: !0
  }]),
  BYn = t.makeMessageType("aiserver.v1.ListBlockingCheckoutInvoicesRequest", []),
  FYn = t.makeMessageType("aiserver.v1.ListBlockingCheckoutInvoicesResponse", () => [{
    no: 1,
    name: "invoices",
    kind: "message",
    T: nC,
    repeated: !0
  }]),
  qYn = t.makeMessageType("aiserver.v1.ListPayableTeamInvoicesRequest", []),
  HYn = t.makeMessageType("aiserver.v1.PayableTeamInvoices", () => [{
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
    name: "subscription_status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "invoices",
    kind: "message",
    T: nC,
    repeated: !0
  }]),
  VYn = t.makeMessageType("aiserver.v1.ListPayableTeamInvoicesResponse", () => [{
    no: 1,
    name: "teams",
    kind: "message",
    T: HYn,
    repeated: !0
  }]),
  WYn = t.makeMessageType("aiserver.v1.GetUserPrivacyModeRequest", () => [{
    no: 1,
    name: "inferred_privacy_mode",
    kind: "enum",
    T: t.getEnumType(Pr)
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  KYn = t.makeMessageType("aiserver.v1.GetUserPrivacyModeResponse", () => [{
    no: 1,
    name: "privacy_mode",
    kind: "enum",
    T: t.getEnumType(Pr)
  }, {
    no: 2,
    name: "hours_remaining_in_grace_period",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "is_enforced_by_team",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_not_migrated_to_server_source_of_truth",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "partner_data_share",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "has_acknowledged_grace_period_disclaimer",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "account_privacy_mode",
    kind: "enum",
    T: t.getEnumType(Pr),
    opt: !0
  }]),
  $Yn = t.makeMessageType("aiserver.v1.SetUserPrivacyModeRequest", () => [{
    no: 1,
    name: "privacy_mode",
    kind: "enum",
    T: t.getEnumType(Pr)
  }]),
  zYn = t.makeMessageType("aiserver.v1.SetUserPrivacyModeResponse", []),
  YYn = t.makeMessageType("aiserver.v1.WebAcknowledgeGracePeriodDisclaimerRequest", []),
  jYn = t.makeMessageType("aiserver.v1.WebAcknowledgeGracePeriodDisclaimerResponse", []),
  XYn = t.makeMessageType("aiserver.v1.SkipPrivacyModeGracePeriodRequest", []),
  JYn = t.makeMessageType("aiserver.v1.SkipPrivacyModeGracePeriodResponse", []),
  QYn = t.makeMessageType("aiserver.v1.NeedsPrivacyModeMigrationRequest", []),
  ZYn = t.makeMessageType("aiserver.v1.NeedsPrivacyModeMigrationResponse", () => [{
    no: 1,
    name: "needs_migration",
    kind: "scalar",
    T: 8
  }]),
  ejn = t.makeMessageType("aiserver.v1.GetRemainingRefundsRequest", []),
  njn = t.makeMessageType("aiserver.v1.GetRemainingRefundsResponse", () => [{
    no: 1,
    name: "remaining_refunds",
    kind: "scalar",
    T: 5
  }]),
  ajn = t.makeMessageType("aiserver.v1.GetServiceAccountSpendLimitRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "service_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "service_account_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  tjn = t.makeMessageType("aiserver.v1.GetServiceAccountSpendLimitResponse", () => [{
    no: 1,
    name: "spend_limit_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "current_spend_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "is_in_free_trial",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "free_trial_expires_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  rjn = t.makeMessageType("aiserver.v1.SetServiceAccountSpendLimitRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "service_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "spend_limit_cents",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "service_account_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "clear_spend_limit",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  sjn = t.makeMessageType("aiserver.v1.SetServiceAccountSpendLimitResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  ojn = t.makeMessageType("aiserver.v1.SetUserHardLimitRequest", () => [{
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
    name: "hard_limit_dollars",
    kind: "scalar",
    T: 5
  }]),
  ijn = t.makeMessageType("aiserver.v1.SetUserHardLimitResponse", []),
  ljn = t.makeMessageType("aiserver.v1.SetUserMonthlyLimitRequest", () => [{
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
    name: "monthly_limit_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "first_party_models_additional_budget_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "clear_first_party_models_additional_budget_dollars",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "first_party_models_additional_budget_unlimited",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "clear_first_party_models_additional_budget_unlimited",
    kind: "scalar",
    T: 8
  }]),
  mjn = t.makeMessageType("aiserver.v1.SetUserMonthlyLimitResponse", []),
  cjn = t.makeMessageType("aiserver.v1.SetTeamNoZdrModelConsentRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "acknowledged",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "consent_version",
    kind: "scalar",
    T: 9
  }]),
  djn = t.makeMessageType("aiserver.v1.SetTeamNoZdrModelConsentResponse", () => [{
    no: 1,
    name: "consented",
    kind: "scalar",
    T: 8
  }]),
  ujn = t.makeMessageType("aiserver.v1.SetOrganizationNoZdrModelConsentRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "acknowledged",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "consent_version",
    kind: "scalar",
    T: 9
  }]),
  pjn = t.makeMessageType("aiserver.v1.SetOrganizationNoZdrModelConsentResponse", () => [{
    no: 1,
    name: "consented",
    kind: "scalar",
    T: 8
  }]),
  _jn = t.makeMessageType("aiserver.v1.GetOrganizationOnDemandSpendDisabledRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  Tjn = t.makeMessageType("aiserver.v1.GetOrganizationOnDemandSpendDisabledResponse", () => [{
    no: 1,
    name: "disabled",
    kind: "scalar",
    T: 8
  }]),
  gjn = t.makeMessageType("aiserver.v1.SetOrganizationOnDemandSpendDisabledRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "disabled",
    kind: "scalar",
    T: 8
  }]),
  kjn = t.makeMessageType("aiserver.v1.SetOrganizationOnDemandSpendDisabledResponse", () => [{
    no: 1,
    name: "disabled",
    kind: "scalar",
    T: 8
  }]),
  vjn = t.makeMessageType("aiserver.v1.GetOrganizationCreditRequestButtonHiddenRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  hjn = t.makeMessageType("aiserver.v1.GetOrganizationCreditRequestButtonHiddenResponse", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  fjn = t.makeMessageType("aiserver.v1.SetOrganizationCreditRequestButtonHiddenRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  Ejn = t.makeMessageType("aiserver.v1.SetOrganizationCreditRequestButtonHiddenResponse", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  Rjn = t.makeMessageType("aiserver.v1.GetOrganizationSsoJitAutoEnrollmentRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  Sjn = t.makeMessageType("aiserver.v1.GetOrganizationSsoJitAutoEnrollmentResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "configured",
    kind: "scalar",
    T: 8
  }]),
  yjn = t.makeMessageType("aiserver.v1.SetOrganizationSsoJitAutoEnrollmentRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  Cjn = t.makeMessageType("aiserver.v1.SetOrganizationSsoJitAutoEnrollmentResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  Ijn = t.makeMessageType("aiserver.v1.GetTeamSsoJitAutoEnrollmentRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Ajn = t.makeMessageType("aiserver.v1.GetTeamSsoJitAutoEnrollmentResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "available",
    kind: "scalar",
    T: 8
  }]),
  Njn = t.makeMessageType("aiserver.v1.SetTeamSsoJitAutoEnrollmentRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  Mjn = t.makeMessageType("aiserver.v1.SetTeamSsoJitAutoEnrollmentResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  Ojn = t.makeMessageType("aiserver.v1.GetOrganizationRemoteControlSettingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  Pjn = t.makeMessageType("aiserver.v1.GetOrganizationRemoteControlSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: Eee
  }, {
    no: 2,
    name: "is_enterprise",
    kind: "scalar",
    T: 8
  }]),
  bjn = t.makeMessageType("aiserver.v1.UpdateOrganizationRemoteControlSettingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "automatic_registration_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Djn = t.makeMessageType("aiserver.v1.UpdateOrganizationRemoteControlSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: Eee
  }, {
    no: 2,
    name: "is_enterprise",
    kind: "scalar",
    T: 8
  }]),
  Ujn = t.makeMessageType("aiserver.v1.SetUserNoZdrModelConsentRequest", () => [{
    no: 1,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "acknowledged",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "consent_version",
    kind: "scalar",
    T: 9
  }]),
  wjn = t.makeMessageType("aiserver.v1.SetUserNoZdrModelConsentResponse", () => [{
    no: 1,
    name: "consented",
    kind: "scalar",
    T: 8
  }]),
  Ljn = t.makeMessageType("aiserver.v1.SetTeamMemberNoZdrModelConsentRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "acknowledged",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "consent_version",
    kind: "scalar",
    T: 9
  }]),
  Gjn = t.makeMessageType("aiserver.v1.SetTeamMemberNoZdrModelConsentResponse", () => [{
    no: 1,
    name: "consented",
    kind: "scalar",
    T: 8
  }]),
  xjn = t.makeMessageType("aiserver.v1.GetNoZdrModelConsentStatusRequest", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: t.getEnumType(Bjn)
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Bjn = t.makeEnum("aiserver.v1.GetNoZdrModelConsentStatusRequest.Scope", [{
    no: 0,
    name: "SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SCOPE_TEAM",
    localName: "TEAM"
  }, {
    no: 2,
    name: "SCOPE_TEAM_MEMBER",
    localName: "TEAM_MEMBER"
  }, {
    no: 3,
    name: "SCOPE_USER",
    localName: "USER"
  }]),
  Fjn = t.makeMessageType("aiserver.v1.NoZdrModelConsentStatusEntry", () => [{
    no: 1,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "consent_version",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "accepted_at",
    kind: "scalar",
    T: 9
  }]),
  qjn = t.makeMessageType("aiserver.v1.GetNoZdrModelConsentStatusResponse", () => [{
    no: 1,
    name: "consents",
    kind: "message",
    T: Fjn,
    repeated: !0
  }]),
  Hjn = t.makeMessageType("aiserver.v1.ToggleMarketingEmailOptRequest", () => [{
    no: 1,
    name: "opt_out",
    kind: "scalar",
    T: 8
  }]),
  Vjn = t.makeMessageType("aiserver.v1.ToggleMarketingEmailOptResponse", () => [{
    no: 1,
    name: "opted_out",
    kind: "scalar",
    T: 8
  }]),
  Wjn = t.makeMessageType("aiserver.v1.GetMarketingEmailOptRequest", []),
  Kjn = t.makeMessageType("aiserver.v1.GetMarketingEmailOptResponse", () => [{
    no: 1,
    name: "opted_out",
    kind: "scalar",
    T: 8
  }]),
  $jn = t.makeMessageType("aiserver.v1.GetGlobalLeaderboardOptInRequest", []),
  zjn = t.makeMessageType("aiserver.v1.GetGlobalLeaderboardOptInResponse", () => [{
    no: 1,
    name: "opted_in",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Yjn = t.makeMessageType("aiserver.v1.SetGlobalLeaderboardOptInRequest", () => [{
    no: 1,
    name: "opted_in",
    kind: "scalar",
    T: 8
  }]),
  jjn = t.makeMessageType("aiserver.v1.SetGlobalLeaderboardOptInResponse", []),
  Xjn = t.makeMessageType("aiserver.v1.UpdateTeamNameRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "new_name",
    kind: "scalar",
    T: 9
  }]),
  Jjn = t.makeMessageType("aiserver.v1.UpdateTeamNameResponse", []),
  Qjn = t.makeMessageType("aiserver.v1.UpdateTeamDashboardAnalyticsSettingRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "dashboard_analytics_requires_admin",
    kind: "scalar",
    T: 8
  }]),
  Zjn = t.makeMessageType("aiserver.v1.UpdateTeamDashboardAnalyticsSettingResponse", []),
  eXn = t.makeMessageType("aiserver.v1.UpdateTeamOriginSettingRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "origin_disabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "origin_allow_public_repos",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  nXn = t.makeMessageType("aiserver.v1.UpdateTeamOriginSettingResponse", []),
  aXn = t.makeMessageType("aiserver.v1.UpdateTeamScimRequireUserDirectorySettingRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "scim_require_user_directory",
    kind: "scalar",
    T: 8
  }]),
  tXn = t.makeMessageType("aiserver.v1.UpdateTeamScimRequireUserDirectorySettingResponse", []),
  rXn = t.makeMessageType("aiserver.v1.GetLinearAuthUrlRequest", () => [{
    no: 1,
    name: "actor",
    kind: "enum",
    T: t.getEnumType(V9n)
  }, {
    no: 2,
    name: "use_portal_callback",
    kind: "scalar",
    T: 8
  }]),
  sXn = t.makeMessageType("aiserver.v1.GetLinearAuthUrlResponse", () => [{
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
  oXn = t.makeMessageType("aiserver.v1.ConnectLinearCallbackRequest", () => [{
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
  iXn = t.makeMessageType("aiserver.v1.ConnectLinearCallbackResponse", () => [{
    no: 1,
    name: "success_type",
    kind: "scalar",
    T: 9
  }]),
  lXn = t.makeMessageType("aiserver.v1.GetMicrosoftTeamsLinkContextRequest", () => [{
    no: 1,
    name: "link_id",
    kind: "scalar",
    T: 9
  }]),
  mXn = t.makeMessageType("aiserver.v1.GetMicrosoftTeamsLinkContextResponse", () => [{
    no: 1,
    name: "team_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "user_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  cXn = t.makeMessageType("aiserver.v1.SetMicrosoftTeamsAuthRequest", () => [{
    no: 1,
    name: "link_id",
    kind: "scalar",
    T: 9
  }]),
  dXn = t.makeMessageType("aiserver.v1.SetMicrosoftTeamsAuthResponse", () => [{
    no: 1,
    name: "success_type",
    kind: "scalar",
    T: 9
  }]),
  uXn = t.makeMessageType("aiserver.v1.GetLinearStatusRequest", []),
  pXn = t.makeMessageType("aiserver.v1.GetLinearStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "autodrafting_enabled",
    kind: "scalar",
    T: 8
  }]),
  _Xn = t.makeMessageType("aiserver.v1.DisconnectLinearRequest", []),
  TXn = t.makeMessageType("aiserver.v1.DisconnectLinearResponse", []),
  gXn = t.makeMessageType("aiserver.v1.GetXaiTeamLinkStatusRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  kXn = t.makeMessageType("aiserver.v1.GetXaiTeamLinkStatusResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "linked",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "linked_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "has_pending_proposal",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "proposed_xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "proposal_expires_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "can_confirm_proposal",
    kind: "scalar",
    T: 8
  }]),
  vXn = t.makeMessageType("aiserver.v1.StartXaiTeamLinkRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  hXn = t.makeMessageType("aiserver.v1.StartXaiTeamLinkResponse", () => [{
    no: 1,
    name: "connect_url",
    kind: "scalar",
    T: 9
  }]),
  fXn = t.makeMessageType("aiserver.v1.ConfirmXaiTeamLinkRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }]),
  EXn = t.makeMessageType("aiserver.v1.ConfirmXaiTeamLinkResponse", () => [{
    no: 1,
    name: "linked",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }]),
  RXn = t.makeMessageType("aiserver.v1.CancelXaiTeamLinkProposalRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  SXn = t.makeMessageType("aiserver.v1.CancelXaiTeamLinkProposalResponse", []),
  yXn = t.makeMessageType("aiserver.v1.UnlinkXaiTeamRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  CXn = t.makeMessageType("aiserver.v1.UnlinkXaiTeamResponse", []),
  IXn = t.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  AXn = t.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeStatusResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "merged",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "merged_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "has_pending_proposal",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "proposed_xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "proposal_expires_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "can_confirm_proposal",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "checkout_state",
    kind: "enum",
    T: t.getEnumType(Uy)
  }, {
    no: 10,
    name: "cart",
    kind: "message",
    T: jae,
    repeated: !0
  }, {
    no: 11,
    name: "has_pending_purchase",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "can_create_xai_team",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "proposed_xai_team_name",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "acting_admin_grok_linked",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 15,
    name: "legacy_billing_settlement",
    kind: "message",
    T: By,
    opt: !0
  }, {
    no: 16,
    name: "acting_admin_grok_email",
    kind: "scalar",
    T: 9
  }, {
    no: 17,
    name: "cursor_stripe_credit_balance_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 18,
    name: "admin_ready",
    kind: "scalar",
    T: 8
  }, {
    no: 19,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }, {
    no: 20,
    name: "wallet_ready",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 21,
    name: "intent_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 22,
    name: "processing_block_code",
    kind: "scalar",
    T: 9
  }])