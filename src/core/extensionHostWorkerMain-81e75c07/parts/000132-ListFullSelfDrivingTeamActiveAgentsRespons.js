ListFullSelfDrivingTeamActiveAgentsResponse = proto3.makeMessageType("aiserver.v1.ListFullSelfDrivingTeamActiveAgentsResponse", () => [{
    no: 1,
    name: "agents",
    kind: "message",
    T: FullSelfDrivingActiveAgent,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }]),
  UpdateFullSelfDrivingPrConfigRequest = proto3.makeMessageType("aiserver.v1.UpdateFullSelfDrivingPrConfigRequest", () => [{
    no: 1,
    name: "pr_url",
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
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(FullSelfDrivingMode),
    opt: !0
  }, {
    no: 4,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  UpdateFullSelfDrivingPrConfigResponse = proto3.makeMessageType("aiserver.v1.UpdateFullSelfDrivingPrConfigResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: FullSelfDrivingActiveAgent
  }]),
  GetBugBotProUserSettingsRequest = proto3.makeMessageType("aiserver.v1.GetBugBotProUserSettingsRequest", []),
  GetBugBotProUserSettingsResponse = proto3.makeMessageType("aiserver.v1.GetBugBotProUserSettingsResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "bugbot_was_enabled_in_this_billing_cycle",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "bugbot_usage_tier",
    kind: "enum",
    T: proto3.getEnumType(BugbotUsageTier)
  }, {
    no: 4,
    name: "bugbot_billing_mode",
    kind: "enum",
    T: proto3.getEnumType(BugbotBillingMode)
  }, {
    no: 5,
    name: "can_migrate_to_usage_based",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "seat_license_count",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "bugbot_usage_based_on_enable",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "bugbot_migration_credit_already_granted",
    kind: "scalar",
    T: 8
  }]),
  UpdateBugBotProUserSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateBugBotProUserSettingsRequest", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  UpdateBugBotProUserSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateBugBotProUserSettingsResponse", []),
  MigrateBugBotProUserToUsageBasedBillingRequest = proto3.makeMessageType("aiserver.v1.MigrateBugBotProUserToUsageBasedBillingRequest", () => [{
    no: 1,
    name: "keep_high_effort_default",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  MigrateBugBotProUserToUsageBasedBillingResponse = proto3.makeMessageType("aiserver.v1.MigrateBugBotProUserToUsageBasedBillingResponse", []),
  GetGlassEarlyPreviewEnrollmentRequest = proto3.makeMessageType("aiserver.v1.GetGlassEarlyPreviewEnrollmentRequest", []),
  GetGlassEarlyPreviewEnrollmentResponse = proto3.makeMessageType("aiserver.v1.GetGlassEarlyPreviewEnrollmentResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "enterprise_glass_self_enroll_eligible",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "glass_access_granted",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  EnrollInGlassEarlyPreviewRequest = proto3.makeMessageType("aiserver.v1.EnrollInGlassEarlyPreviewRequest", []),
  EnrollInGlassEarlyPreviewResponse = proto3.makeMessageType("aiserver.v1.EnrollInGlassEarlyPreviewResponse", []),
  UnenrollFromGlassEarlyPreviewRequest = proto3.makeMessageType("aiserver.v1.UnenrollFromGlassEarlyPreviewRequest", []),
  UnenrollFromGlassEarlyPreviewResponse = proto3.makeMessageType("aiserver.v1.UnenrollFromGlassEarlyPreviewResponse", []),
  RecordBugbotDeeplinkEventRequest = proto3.makeMessageType("aiserver.v1.RecordBugbotDeeplinkEventRequest", () => [{
    no: 1,
    name: "bug_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "event",
    kind: "enum",
    T: proto3.getEnumType(RecordBugbotDeeplinkEventRequest_BugbotDeeplinkEvent)
  }, {
    no: 3,
    name: "comment_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RecordBugbotDeeplinkEventRequest_BugbotDeeplinkEvent = proto3.makeEnum("aiserver.v1.RecordBugbotDeeplinkEventRequest.BugbotDeeplinkEvent", [{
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
  RecordBugbotDeeplinkEventResponse = proto3.makeMessageType("aiserver.v1.RecordBugbotDeeplinkEventResponse", []),
  GetFilteredUsageEventsRequest = proto3.makeMessageType("aiserver.v1.GetFilteredUsageEventsRequest", () => [{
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
  GetFilteredUsageEventsResponse = proto3.makeMessageType("aiserver.v1.GetFilteredUsageEventsResponse", () => [{
    no: 1,
    name: "usage_events",
    kind: "message",
    T: UsageEvent,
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
    T: UsageEventDisplay,
    repeated: !0
  }]),
  GetAggregatedUsageEventsRequest = proto3.makeMessageType("aiserver.v1.GetAggregatedUsageEventsRequest", () => [{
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
  GetAggregatedUsageEventsResponse = proto3.makeMessageType("aiserver.v1.GetAggregatedUsageEventsResponse", () => [{
    no: 1,
    name: "aggregations",
    kind: "message",
    T: GetAggregatedUsageEventsResponse_ModelUsageAggregation,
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
  GetAggregatedUsageEventsResponse_ModelUsageAggregation = proto3.makeMessageType("aiserver.v1.GetAggregatedUsageEventsResponse.ModelUsageAggregation", () => [{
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
  GetAuditLogsRequest = proto3.makeMessageType("aiserver.v1.GetAuditLogsRequest", () => [{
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
  GetAuditLogsResponse = proto3.makeMessageType("aiserver.v1.GetAuditLogsResponse", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: AuditLogEvent,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }]),
  TeamDataExportArchive = proto3.makeMessageType("aiserver.v1.TeamDataExportArchive", () => [{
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
  ListTeamDataExportsRequest = proto3.makeMessageType("aiserver.v1.ListTeamDataExportsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ListTeamDataExportsResponse = proto3.makeMessageType("aiserver.v1.ListTeamDataExportsResponse", () => [{
    no: 1,
    name: "archives",
    kind: "message",
    T: TeamDataExportArchive,
    repeated: !0
  }]),
  CreateTeamDataExportDownloadUrlRequest = proto3.makeMessageType("aiserver.v1.CreateTeamDataExportDownloadUrlRequest", () => [{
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
  CreateTeamDataExportDownloadUrlResponse = proto3.makeMessageType("aiserver.v1.CreateTeamDataExportDownloadUrlResponse", () => [{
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
  GetOrganizationAuditLogsRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationAuditLogsRequest", () => [{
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
  GetOrganizationAuditLogsResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationAuditLogsResponse", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: AuditLogEvent,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }]),
  AuditLogEvent = proto3.makeMessageType("aiserver.v1.AuditLogEvent", () => [{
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
  RevokeTeamInviteLinkRequest = proto3.makeMessageType("aiserver.v1.RevokeTeamInviteLinkRequest", () => [{
    no: 1,
    name: "invite_code",
    kind: "scalar",
    T: 9
  }]),
  RevokeTeamInviteLinkResponse = proto3.makeMessageType("aiserver.v1.RevokeTeamInviteLinkResponse", []),
  ListTeamInviteLinksRequest = proto3.makeMessageType("aiserver.v1.ListTeamInviteLinksRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  InviteLinkInfo = proto3.makeMessageType("aiserver.v1.InviteLinkInfo", () => [{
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
  ListTeamInviteLinksResponse = proto3.makeMessageType("aiserver.v1.ListTeamInviteLinksResponse", () => [{
    no: 1,
    name: "invite_links",
    kind: "message",
    T: InviteLinkInfo,
    repeated: !0
  }]),
  TeamPendingInvite = proto3.makeMessageType("aiserver.v1.TeamPendingInvite", () => [{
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
    T: proto3.getEnumType(TeamRole)
  }, {
    no: 4,
    name: "billing_tier",
    kind: "enum",
    T: proto3.getEnumType(TeamMemberBillingTier),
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
    T: proto3.getEnumType(TeamPendingInvitePurchaseState)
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
    T: proto3.getEnumType(MergedTeamSeatTier),
    opt: !0
  }]),
  ListTeamPendingInvitesRequest = proto3.makeMessageType("aiserver.v1.ListTeamPendingInvitesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ListTeamPendingInvitesResponse = proto3.makeMessageType("aiserver.v1.ListTeamPendingInvitesResponse", () => [{
    no: 1,
    name: "invites",
    kind: "message",
    T: TeamPendingInvite,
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
  RevokeTeamPendingInviteRequest = proto3.makeMessageType("aiserver.v1.RevokeTeamPendingInviteRequest", () => [{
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
  RevokeTeamPendingInviteResponse = proto3.makeMessageType("aiserver.v1.RevokeTeamPendingInviteResponse", []),
  ResendTeamPendingInviteRequest = proto3.makeMessageType("aiserver.v1.ResendTeamPendingInviteRequest", () => [{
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
  ResendTeamPendingInviteResponse = proto3.makeMessageType("aiserver.v1.ResendTeamPendingInviteResponse", () => [{
    no: 1,
    name: "expires_at",
    kind: "scalar",
    T: 3
  }]),
  UpdateUserNameRequest = proto3.makeMessageType("aiserver.v1.UpdateUserNameRequest", () => [{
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
  UpdateUserNameResponse = proto3.makeMessageType("aiserver.v1.UpdateUserNameResponse", []),
  UploadUserProfilePictureRequest = proto3.makeMessageType("aiserver.v1.UploadUserProfilePictureRequest", () => [{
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
  UploadUserProfilePictureResponse = proto3.makeMessageType("aiserver.v1.UploadUserProfilePictureResponse", () => [{
    no: 1,
    name: "profile_picture_url",
    kind: "scalar",
    T: 9
  }]),
  UpdateUserProfilePictureRequest = proto3.makeMessageType("aiserver.v1.UpdateUserProfilePictureRequest", () => [{
    no: 1,
    name: "profile_picture_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateUserProfilePictureResponse = proto3.makeMessageType("aiserver.v1.UpdateUserProfilePictureResponse", () => [{
    no: 1,
    name: "profile_picture_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListInvoicesRequest = proto3.makeMessageType("aiserver.v1.ListInvoicesRequest", () => [{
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
  InvoiceInfo = proto3.makeMessageType("aiserver.v1.InvoiceInfo", () => [{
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
  ListInvoicesResponse = proto3.makeMessageType("aiserver.v1.ListInvoicesResponse", () => [{
    no: 1,
    name: "invoices",
    kind: "message",
    T: InvoiceInfo,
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
  ListUnifiedInvoicesRequest = proto3.makeMessageType("aiserver.v1.ListUnifiedInvoicesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  UnifiedInvoice = proto3.makeMessageType("aiserver.v1.UnifiedInvoice", () => [{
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
    T: proto3.getEnumType(UnifiedInvoiceKind)
  }, {
    no: 4,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(UnifiedInvoiceStatus)
  }, {
    no: 5,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(UnifiedInvoiceSource)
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
  ListUnifiedInvoicesResponse = proto3.makeMessageType("aiserver.v1.ListUnifiedInvoicesResponse", () => [{
    no: 1,
    name: "invoices",
    kind: "message",
    T: UnifiedInvoice,
    repeated: !0
  }, {
    no: 2,
    name: "unavailable_sources",
    kind: "enum",
    T: proto3.getEnumType(UnifiedInvoiceSource),
    repeated: !0
  }]),
  ListBlockingCheckoutInvoicesRequest = proto3.makeMessageType("aiserver.v1.ListBlockingCheckoutInvoicesRequest", []),
  ListBlockingCheckoutInvoicesResponse = proto3.makeMessageType("aiserver.v1.ListBlockingCheckoutInvoicesResponse", () => [{
    no: 1,
    name: "invoices",
    kind: "message",
    T: InvoiceInfo,
    repeated: !0
  }]),
  ListPayableTeamInvoicesRequest = proto3.makeMessageType("aiserver.v1.ListPayableTeamInvoicesRequest", []),
  PayableTeamInvoices = proto3.makeMessageType("aiserver.v1.PayableTeamInvoices", () => [{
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
    T: InvoiceInfo,
    repeated: !0
  }]),
  ListPayableTeamInvoicesResponse = proto3.makeMessageType("aiserver.v1.ListPayableTeamInvoicesResponse", () => [{
    no: 1,
    name: "teams",
    kind: "message",
    T: PayableTeamInvoices,
    repeated: !0
  }]),
  GetUserPrivacyModeRequest = proto3.makeMessageType("aiserver.v1.GetUserPrivacyModeRequest", () => [{
    no: 1,
    name: "inferred_privacy_mode",
    kind: "enum",
    T: proto3.getEnumType(PrivacyMode)
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetUserPrivacyModeResponse = proto3.makeMessageType("aiserver.v1.GetUserPrivacyModeResponse", () => [{
    no: 1,
    name: "privacy_mode",
    kind: "enum",
    T: proto3.getEnumType(PrivacyMode)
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
    T: proto3.getEnumType(PrivacyMode),
    opt: !0
  }]),
  SetUserPrivacyModeRequest = proto3.makeMessageType("aiserver.v1.SetUserPrivacyModeRequest", () => [{
    no: 1,
    name: "privacy_mode",
    kind: "enum",
    T: proto3.getEnumType(PrivacyMode)
  }]),
  SetUserPrivacyModeResponse = proto3.makeMessageType("aiserver.v1.SetUserPrivacyModeResponse", []),
  WebAcknowledgeGracePeriodDisclaimerRequest = proto3.makeMessageType("aiserver.v1.WebAcknowledgeGracePeriodDisclaimerRequest", []),
  WebAcknowledgeGracePeriodDisclaimerResponse = proto3.makeMessageType("aiserver.v1.WebAcknowledgeGracePeriodDisclaimerResponse", []),
  SkipPrivacyModeGracePeriodRequest = proto3.makeMessageType("aiserver.v1.SkipPrivacyModeGracePeriodRequest", []),
  SkipPrivacyModeGracePeriodResponse = proto3.makeMessageType("aiserver.v1.SkipPrivacyModeGracePeriodResponse", []),
  NeedsPrivacyModeMigrationRequest = proto3.makeMessageType("aiserver.v1.NeedsPrivacyModeMigrationRequest", []),
  NeedsPrivacyModeMigrationResponse = proto3.makeMessageType("aiserver.v1.NeedsPrivacyModeMigrationResponse", () => [{
    no: 1,
    name: "needs_migration",
    kind: "scalar",
    T: 8
  }]),
  GetRemainingRefundsRequest = proto3.makeMessageType("aiserver.v1.GetRemainingRefundsRequest", []),
  GetRemainingRefundsResponse = proto3.makeMessageType("aiserver.v1.GetRemainingRefundsResponse", () => [{
    no: 1,
    name: "remaining_refunds",
    kind: "scalar",
    T: 5
  }]),
  GetServiceAccountSpendLimitRequest = proto3.makeMessageType("aiserver.v1.GetServiceAccountSpendLimitRequest", () => [{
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
  GetServiceAccountSpendLimitResponse = proto3.makeMessageType("aiserver.v1.GetServiceAccountSpendLimitResponse", () => [{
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
  SetServiceAccountSpendLimitRequest = proto3.makeMessageType("aiserver.v1.SetServiceAccountSpendLimitRequest", () => [{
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
  SetServiceAccountSpendLimitResponse = proto3.makeMessageType("aiserver.v1.SetServiceAccountSpendLimitResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  SetUserHardLimitRequest = proto3.makeMessageType("aiserver.v1.SetUserHardLimitRequest", () => [{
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
  SetUserHardLimitResponse = proto3.makeMessageType("aiserver.v1.SetUserHardLimitResponse", []),
  SetUserMonthlyLimitRequest = proto3.makeMessageType("aiserver.v1.SetUserMonthlyLimitRequest", () => [{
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
  SetUserMonthlyLimitResponse = proto3.makeMessageType("aiserver.v1.SetUserMonthlyLimitResponse", []),
  SetTeamNoZdrModelConsentRequest = proto3.makeMessageType("aiserver.v1.SetTeamNoZdrModelConsentRequest", () => [{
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
  SetTeamNoZdrModelConsentResponse = proto3.makeMessageType("aiserver.v1.SetTeamNoZdrModelConsentResponse", () => [{
    no: 1,
    name: "consented",
    kind: "scalar",
    T: 8
  }]),
  SetOrganizationNoZdrModelConsentRequest = proto3.makeMessageType("aiserver.v1.SetOrganizationNoZdrModelConsentRequest", () => [{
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
  SetOrganizationNoZdrModelConsentResponse = proto3.makeMessageType("aiserver.v1.SetOrganizationNoZdrModelConsentResponse", () => [{
    no: 1,
    name: "consented",
    kind: "scalar",
    T: 8
  }]),
  GetOrganizationOnDemandSpendDisabledRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationOnDemandSpendDisabledRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  GetOrganizationOnDemandSpendDisabledResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationOnDemandSpendDisabledResponse", () => [{
    no: 1,
    name: "disabled",
    kind: "scalar",
    T: 8
  }]),
  SetOrganizationOnDemandSpendDisabledRequest = proto3.makeMessageType("aiserver.v1.SetOrganizationOnDemandSpendDisabledRequest", () => [{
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
  SetOrganizationOnDemandSpendDisabledResponse = proto3.makeMessageType("aiserver.v1.SetOrganizationOnDemandSpendDisabledResponse", () => [{
    no: 1,
    name: "disabled",
    kind: "scalar",
    T: 8
  }]),
  GetOrganizationCreditRequestButtonHiddenRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationCreditRequestButtonHiddenRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  GetOrganizationCreditRequestButtonHiddenResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationCreditRequestButtonHiddenResponse", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  SetOrganizationCreditRequestButtonHiddenRequest = proto3.makeMessageType("aiserver.v1.SetOrganizationCreditRequestButtonHiddenRequest", () => [{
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
  SetOrganizationCreditRequestButtonHiddenResponse = proto3.makeMessageType("aiserver.v1.SetOrganizationCreditRequestButtonHiddenResponse", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  GetOrganizationSsoJitAutoEnrollmentRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationSsoJitAutoEnrollmentRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  GetOrganizationSsoJitAutoEnrollmentResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationSsoJitAutoEnrollmentResponse", () => [{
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
  SetOrganizationSsoJitAutoEnrollmentRequest = proto3.makeMessageType("aiserver.v1.SetOrganizationSsoJitAutoEnrollmentRequest", () => [{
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
  SetOrganizationSsoJitAutoEnrollmentResponse = proto3.makeMessageType("aiserver.v1.SetOrganizationSsoJitAutoEnrollmentResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  GetTeamSsoJitAutoEnrollmentRequest = proto3.makeMessageType("aiserver.v1.GetTeamSsoJitAutoEnrollmentRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamSsoJitAutoEnrollmentResponse = proto3.makeMessageType("aiserver.v1.GetTeamSsoJitAutoEnrollmentResponse", () => [{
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
  SetTeamSsoJitAutoEnrollmentRequest = proto3.makeMessageType("aiserver.v1.SetTeamSsoJitAutoEnrollmentRequest", () => [{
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
  SetTeamSsoJitAutoEnrollmentResponse = proto3.makeMessageType("aiserver.v1.SetTeamSsoJitAutoEnrollmentResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  GetOrganizationRemoteControlSettingsRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationRemoteControlSettingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  GetOrganizationRemoteControlSettingsResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationRemoteControlSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: RemoteControlV2AdminSettings
  }, {
    no: 2,
    name: "is_enterprise",
    kind: "scalar",
    T: 8
  }]),
  UpdateOrganizationRemoteControlSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateOrganizationRemoteControlSettingsRequest", () => [{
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
  UpdateOrganizationRemoteControlSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateOrganizationRemoteControlSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: RemoteControlV2AdminSettings
  }, {
    no: 2,
    name: "is_enterprise",
    kind: "scalar",
    T: 8
  }]),
  SetUserNoZdrModelConsentRequest = proto3.makeMessageType("aiserver.v1.SetUserNoZdrModelConsentRequest", () => [{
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
  SetUserNoZdrModelConsentResponse = proto3.makeMessageType("aiserver.v1.SetUserNoZdrModelConsentResponse", () => [{
    no: 1,
    name: "consented",
    kind: "scalar",
    T: 8
  }]),
  SetTeamMemberNoZdrModelConsentRequest = proto3.makeMessageType("aiserver.v1.SetTeamMemberNoZdrModelConsentRequest", () => [{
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
  SetTeamMemberNoZdrModelConsentResponse = proto3.makeMessageType("aiserver.v1.SetTeamMemberNoZdrModelConsentResponse", () => [{
    no: 1,
    name: "consented",
    kind: "scalar",
    T: 8
  }]),
  GetNoZdrModelConsentStatusRequest = proto3.makeMessageType("aiserver.v1.GetNoZdrModelConsentStatusRequest", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: proto3.getEnumType(GetNoZdrModelConsentStatusRequest_Scope)
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetNoZdrModelConsentStatusRequest_Scope = proto3.makeEnum("aiserver.v1.GetNoZdrModelConsentStatusRequest.Scope", [{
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
  NoZdrModelConsentStatusEntry = proto3.makeMessageType("aiserver.v1.NoZdrModelConsentStatusEntry", () => [{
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
  GetNoZdrModelConsentStatusResponse = proto3.makeMessageType("aiserver.v1.GetNoZdrModelConsentStatusResponse", () => [{
    no: 1,
    name: "consents",
    kind: "message",
    T: NoZdrModelConsentStatusEntry,
    repeated: !0
  }]),
  ToggleMarketingEmailOptRequest = proto3.makeMessageType("aiserver.v1.ToggleMarketingEmailOptRequest", () => [{
    no: 1,
    name: "opt_out",
    kind: "scalar",
    T: 8
  }]),
  ToggleMarketingEmailOptResponse = proto3.makeMessageType("aiserver.v1.ToggleMarketingEmailOptResponse", () => [{
    no: 1,
    name: "opted_out",
    kind: "scalar",
    T: 8
  }]),
  GetMarketingEmailOptRequest = proto3.makeMessageType("aiserver.v1.GetMarketingEmailOptRequest", [])