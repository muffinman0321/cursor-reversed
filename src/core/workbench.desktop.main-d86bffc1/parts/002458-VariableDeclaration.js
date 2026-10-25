var Sea = S.makeEnum("origin.v1.SlackReviewReminderDayOfWeek", [{
    no: 0,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_MONDAY",
    localName: "MONDAY"
  }, {
    no: 2,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_TUESDAY",
    localName: "TUESDAY"
  }, {
    no: 3,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_WEDNESDAY",
    localName: "WEDNESDAY"
  }, {
    no: 4,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_THURSDAY",
    localName: "THURSDAY"
  }, {
    no: 5,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_FRIDAY",
    localName: "FRIDAY"
  }, {
    no: 6,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_SATURDAY",
    localName: "SATURDAY"
  }, {
    no: 7,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_SUNDAY",
    localName: "SUNDAY"
  }]),
  kea = S.makeMessageType("origin.v1.OriginSlackReviewReminderFilters", () => [{
    no: 1,
    name: "include_team_review_requests",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "ignore_drafts",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "require_review_request",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "remind_authors_after_reviews",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "ignore_approved_count",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "required_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  mGn = S.makeMessageType("origin.v1.OriginSlackReviewReminder", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "slack_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "days_of_week",
    kind: "enum",
    T: S.getEnumType(Sea),
    repeated: !0
  }, {
    no: 6,
    name: "times_of_day",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "time_zone",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "filters",
    kind: "message",
    T: kea
  }, {
    no: 9,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "last_sent_at",
    kind: "message",
    T: Mr,
    opt: !0
  }, {
    no: 11,
    name: "last_outcome",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "created_at",
    kind: "message",
    T: Mr
  }, {
    no: 13,
    name: "updated_at",
    kind: "message",
    T: Mr
  }]),
  mby = S.makeMessageType("origin.v1.CreateOriginUserSlackReviewReminderRequest", () => [{
    no: 1,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slack_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "days_of_week",
    kind: "enum",
    T: S.getEnumType(Sea),
    repeated: !0
  }, {
    no: 5,
    name: "times_of_day",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "time_zone",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "filters",
    kind: "message",
    T: kea
  }, {
    no: 8,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  gby = S.makeMessageType("origin.v1.CreateOriginUserSlackReviewReminderResponse", () => [{
    no: 1,
    name: "reminder",
    kind: "message",
    T: mGn
  }]),
  fby = S.makeMessageType("origin.v1.UpdateOriginUserSlackReviewReminderRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "slack_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "days_of_week",
    kind: "enum",
    T: S.getEnumType(Sea),
    repeated: !0
  }, {
    no: 6,
    name: "times_of_day",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "time_zone",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "filters",
    kind: "message",
    T: kea
  }, {
    no: 9,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  vby = S.makeMessageType("origin.v1.UpdateOriginUserSlackReviewReminderResponse", () => [{
    no: 1,
    name: "reminder",
    kind: "message",
    T: mGn
  }]),
  _by = S.makeMessageType("origin.v1.ListOriginUserSlackReviewRemindersRequest", () => [{
    no: 1,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slack_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  bby = S.makeMessageType("origin.v1.ListOriginUserSlackReviewRemindersResponse", () => [{
    no: 1,
    name: "reminders",
    kind: "message",
    T: mGn,
    repeated: !0
  }]),
  yby = S.makeMessageType("origin.v1.GetOriginUserSlackReviewReminderRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }]),
  Sby = S.makeMessageType("origin.v1.GetOriginUserSlackReviewReminderResponse", () => [{
    no: 1,
    name: "reminder",
    kind: "message",
    T: mGn
  }]),
  kby = S.makeMessageType("origin.v1.DisableOriginUserSlackReviewReminderRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }]),
  wby = S.makeMessageType("origin.v1.DisableOriginUserSlackReviewReminderResponse", () => [{
    no: 1,
    name: "reminder",
    kind: "message",
    T: mGn
  }]);
I(), yi(), D2e();
var wea = S.makeEnum("origin.v1.OriginSlackChannelSubscriptionFeature", [{
    no: 0,
    name: "ORIGIN_SLACK_CHANNEL_SUBSCRIPTION_FEATURE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ORIGIN_SLACK_CHANNEL_SUBSCRIPTION_FEATURE_PULLS",
    localName: "PULLS"
  }, {
    no: 2,
    name: "ORIGIN_SLACK_CHANNEL_SUBSCRIPTION_FEATURE_REVIEWS",
    localName: "REVIEWS"
  }, {
    no: 3,
    name: "ORIGIN_SLACK_CHANNEL_SUBSCRIPTION_FEATURE_COMMENTS",
    localName: "COMMENTS"
  }, {
    no: 4,
    name: "ORIGIN_SLACK_CHANNEL_SUBSCRIPTION_FEATURE_COMMITS",
    localName: "COMMITS"
  }, {
    no: 5,
    name: "ORIGIN_SLACK_CHANNEL_SUBSCRIPTION_FEATURE_BRANCHES",
    localName: "BRANCHES"
  }]),
  Cby = S.makeEnum("origin.v1.OriginSlackChannelExposureReason", [{
    no: 0,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_REASON_SLACK_CONNECT",
    localName: "SLACK_CONNECT"
  }, {
    no: 2,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_REASON_ORG_SHARED",
    localName: "ORG_SHARED"
  }, {
    no: 3,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_REASON_GUESTS",
    localName: "GUESTS"
  }]),
  Tby = S.makeEnum("origin.v1.OriginSlackChannelExposureStatus", [{
    no: 0,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_STATUS_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_STATUS_EXPOSED",
    localName: "EXPOSED"
  }, {
    no: 3,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_STATUS_UNKNOWN",
    localName: "UNKNOWN"
  }]),
  Cea = S.makeMessageType("origin.v1.OriginSlackChannelSubscription", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slack_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "slack_channel_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "features",
    kind: "enum",
    T: S.getEnumType(wea),
    repeated: !0
  }, {
    no: 7,
    name: "commit_ref_pattern",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "required_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "created_at",
    kind: "message",
    T: Mr
  }, {
    no: 10,
    name: "updated_at",
    kind: "message",
    T: Mr
  }]),
  Eby = S.makeMessageType("origin.v1.SubscribeOriginSlackChannelRequest", () => [{
    no: 1,
    name: "slack_channel_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slack_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "features",
    kind: "enum",
    T: S.getEnumType(wea),
    repeated: !0
  }, {
    no: 6,
    name: "commit_ref_pattern",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "required_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Iby = S.makeMessageType("origin.v1.OriginSlackChannelExposure", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: S.getEnumType(Tby)
  }, {
    no: 2,
    name: "reasons",
    kind: "enum",
    T: S.getEnumType(Cby),
    repeated: !0
  }, {
    no: 3,
    name: "repo_visibility",
    kind: "enum",
    T: S.getEnumType(jEt)
  }]),
  xby = S.makeMessageType("origin.v1.SubscribeOriginSlackChannelResponse", () => [{
    no: 1,
    name: "subscription",
    kind: "message",
    T: Cea
  }, {
    no: 2,
    name: "exposure",
    kind: "message",
    T: Iby
  }]),
  Aby = S.makeMessageType("origin.v1.UnsubscribeOriginSlackChannelRequest", () => [{
    no: 1,
    name: "slack_channel_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slack_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "features",
    kind: "enum",
    T: S.getEnumType(wea),
    repeated: !0
  }, {
    no: 6,
    name: "required_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Rby = S.makeMessageType("origin.v1.UnsubscribeOriginSlackChannelResponse", () => [{
    no: 1,
    name: "subscription",
    kind: "message",
    T: Cea,
    opt: !0
  }]),
  Mby = S.makeMessageType("origin.v1.ListOriginSlackChannelSubscriptionsRequest", () => [{
    no: 1,
    name: "slack_channel_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slack_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Dby = S.makeMessageType("origin.v1.ListOriginSlackChannelSubscriptionsResponse", () => [{
    no: 1,
    name: "subscriptions",
    kind: "message",
    T: Cea,
    repeated: !0
  }]);
kup(), lZt(), I(), yi(), EH();
var Pby = S.makeEnum("origin.v1.CodeIntelligenceProvenance", [{
    no: 0,
    name: "CODE_INTELLIGENCE_PROVENANCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CODE_INTELLIGENCE_PROVENANCE_EXACT_SCIP",
    localName: "EXACT_SCIP"
  }, {
    no: 2,
    name: "CODE_INTELLIGENCE_PROVENANCE_HYBRID",
    localName: "HYBRID"
  }, {
    no: 3,
    name: "CODE_INTELLIGENCE_PROVENANCE_SEARCH",
    localName: "SEARCH"
  }]),
  s$p = S.makeMessageType("origin.v1.CodeIntelligenceIndex", () => [{
    no: 1,
    name: "indexed_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "provenance",
    kind: "enum",
    T: S.getEnumType(Pby)
  }]),
  o$p = S.makeMessageType("origin.v1.CodeIntelligencePosition", () => [{
    no: 1,
    name: "line",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "utf16_column",
    kind: "scalar",
    T: 13
  }]),
  a$p = S.makeMessageType("origin.v1.CodeIntelligenceRange", () => [{
    no: 1,
    name: "start_line",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "start_utf16_column",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "end_line",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "end_utf16_column",
    kind: "scalar",
    T: 13
  }]),
  Tea = S.makeMessageType("origin.v1.CodeIntelligenceLocation", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: a$p
  }]),
  c$p = S.makeMessageType("origin.v1.ResolvedCodeIntelligenceSymbol", () => [{
    no: 1,
    name: "opaque_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "occurrence_range",
    kind: "message",
    T: a$p
  }, {
    no: 3,
    name: "definition",
    kind: "message",
    T: Tea,
    opt: !0
  }, {
    no: 4,
    name: "signature",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "documentation",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "definitions",
    kind: "message",
    T: Tea,
    repeated: !0
  }, {
    no: 7,
    name: "kind",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Lby = S.makeMessageType("origin.v1.ResolveCodeIntelligenceSymbolAtPositionRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "position",
    kind: "message",
    T: o$p
  }]),
  Nby = S.makeMessageType("origin.v1.ResolveCodeIntelligenceSymbolAtPositionResponse", () => [{
    no: 1,
    name: "index",
    kind: "message",
    T: s$p
  }, {
    no: 2,
    name: "symbol",
    kind: "message",
    T: c$p,
    opt: !0
  }]),
  Oby = S.makeMessageType("origin.v1.FindCodeIntelligenceReferencesAtPositionRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "position",
    kind: "message",
    T: o$p
  }]),
  Fby = S.makeMessageType("origin.v1.FindCodeIntelligenceReferencesAtPositionHeader", () => [{
    no: 1,
    name: "index",
    kind: "message",
    T: s$p
  }, {
    no: 2,
    name: "symbol",
    kind: "message",
    T: c$p,
    opt: !0
  }]),
  Bby = S.makeMessageType("origin.v1.FindCodeIntelligenceReferencesAtPositionResult", () => [{
    no: 1,
    name: "location",
    kind: "message",
    T: Tea
  }, {
    no: 2,
    name: "is_definition",
    kind: "scalar",
    T: 8
  }]),
  Uby = S.makeMessageType("origin.v1.FindCodeIntelligenceReferencesAtPositionTrailer", () => [{
    no: 1,
    name: "total_count",
    kind: "scalar",
    T: 13
  }]),
  $by = S.makeMessageType("origin.v1.FindCodeIntelligenceReferencesAtPositionResponse", () => [{
    no: 1,
    name: "header",
    kind: "message",
    T: Fby,
    oneof: "chunk"
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Bby,
    oneof: "chunk"
  }, {
    no: 3,
    name: "trailer",
    kind: "message",
    T: Uby,
    oneof: "chunk"
  }]);
I(), yi(), EH();
var Hby = S.makeEnum("origin.v1.DiffRelayOwnerPrivacyClass", [{
    no: 0,
    name: "DIFF_RELAY_OWNER_PRIVACY_CLASS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DIFF_RELAY_OWNER_PRIVACY_CLASS_NO_DURABLE",
    localName: "NO_DURABLE"
  }, {
    no: 2,
    name: "DIFF_RELAY_OWNER_PRIVACY_CLASS_NO_TRAINING",
    localName: "NO_TRAINING"
  }, {
    no: 3,
    name: "DIFF_RELAY_OWNER_PRIVACY_CLASS_TRAINING_ALLOWED",
    localName: "TRAINING_ALLOWED"
  }]),
  Wby = S.makeEnum("origin.v1.DiffRelayContentEncoding", [{
    no: 0,
    name: "DIFF_RELAY_CONTENT_ENCODING_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DIFF_RELAY_CONTENT_ENCODING_IDENTITY",
    localName: "IDENTITY"
  }]),
  Gby = S.makeEnum("origin.v1.DiffRelayNotServedReason", [{
    no: 0,
    name: "DIFF_RELAY_NOT_SERVED_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DIFF_RELAY_NOT_SERVED_REASON_RELAY_DISABLED",
    localName: "RELAY_DISABLED"
  }, {
    no: 2,
    name: "DIFF_RELAY_NOT_SERVED_REASON_VIEWER_GATE_OFF",
    localName: "VIEWER_GATE_OFF"
  }, {
    no: 3,
    name: "DIFF_RELAY_NOT_SERVED_REASON_REPO_KILL_SWITCH",
    localName: "REPO_KILL_SWITCH"
  }, {
    no: 4,
    name: "DIFF_RELAY_NOT_SERVED_REASON_GITHUB_FACT_MISSING",
    localName: "GITHUB_FACT_MISSING"
  }, {
    no: 5,
    name: "DIFF_RELAY_NOT_SERVED_REASON_GITHUB_FACT_STALE",
    localName: "GITHUB_FACT_STALE"
  }, {
    no: 6,
    name: "DIFF_RELAY_NOT_SERVED_REASON_MIRROR_INCOMPLETE",
    localName: "MIRROR_INCOMPLETE"
  }, {
    no: 7,
    name: "DIFF_RELAY_NOT_SERVED_REASON_MIRROR_STATE_CHANGED",
    localName: "MIRROR_STATE_CHANGED"
  }, {
    no: 8,
    name: "DIFF_RELAY_NOT_SERVED_REASON_MIRROR_UNVERIFIED",
    localName: "MIRROR_UNVERIFIED"
  }]),
  gGn = S.makeMessageType("origin.v1.DiffRelayTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 3,
    name: "version_number",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 4,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "base_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "base_is_merge_base",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "from",
    kind: "message",
    T: jby,
    opt: !0
  }]),
  jby = S.makeMessageType("origin.v1.DiffRelayCommitPair", () => [{
    no: 1,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "base_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "base_is_merge_base",
    kind: "scalar",
    T: 8
  }]),
  Vby = S.makeMessageType("origin.v1.GetDiffListingClientRequest", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: gGn
  }, {
    no: 2,
    name: "service_request",
    kind: "scalar",
    T: 12
  }, {
    no: 3,
    name: "shadow",
    kind: "scalar",
    T: 8
  }]),
  qby = S.makeMessageType("origin.v1.StreamDiffFilesClientRequest", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: gGn
  }, {
    no: 2,
    name: "service_request",
    kind: "scalar",
    T: 12
  }, {
    no: 3,
    name: "thread_anchors",
    kind: "message",
    T: zby,
    opt: !0
  }]),
  zby = S.makeMessageType("origin.v1.DiffRelayStreamThreadAnchorSource", () => [{
    no: 1,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  Kby = S.makeMessageType("origin.v1.GetDiffFileClientRequest", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: gGn
  }, {
    no: 2,
    name: "service_request",
    kind: "scalar",
    T: 12
  }, {
    no: 3,
    name: "shadow",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "thread_anchors",
    kind: "message",
    T: Yby,
    opt: !0
  }]),
  Yby = S.makeMessageType("origin.v1.DiffRelayThreadAnchorSource", () => [{
    no: 1,
    name: "change_number",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "from_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "to_path",
    kind: "scalar",
    T: 9
  }]),
  Xby = S.makeMessageType("origin.v1.GetDiffEngineInfoClientRequest", () => [{
    no: 1,
    name: "service_request",
    kind: "scalar",
    T: 12
  }]),
  Zby = S.makeMessageType("origin.v1.PortAnchorsClientRequest", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: gGn
  }, {
    no: 2,
    name: "source",
    kind: "message",
    T: gGn
  }, {
    no: 3,
    name: "service_request",
    kind: "scalar",
    T: 12
  }]),
  fGn = S.makeMessageType("origin.v1.OriginDiffEnvelope", () => [{
    no: 1,
    name: "payload",
    kind: "scalar",
    T: 12,
    oneof: "body"
  }, {
    no: 2,
    name: "oversized",
    kind: "message",
    T: Qby,
    oneof: "body"
  }, {
    no: 3,
    name: "not_served",
    kind: "message",
    T: Jby,
    oneof: "body"
  }, {
    no: 4,
    name: "content_encoding",
    kind: "enum",
    T: S.getEnumType(Wby)
  }, {
    no: 5,
    name: "chunk_index",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "done",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "owner_privacy_class",
    kind: "enum",
    T: S.getEnumType(Hby)
  }]),
  Qby = S.makeMessageType("origin.v1.DiffRelayOversized", () => [{
    no: 1,
    name: "size_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "max_bytes",
    kind: "scalar",
    T: 4
  }]),
  Jby = S.makeMessageType("origin.v1.DiffRelayNotServed", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: S.getEnumType(Gby)
  }]);
I(), yi(), I(), yi();
var RB = S.makeMessageType("origin.v1.ActorWithDisplay", () => [{
  no: 1,
  name: "id",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "kind",
  kind: "scalar",
  T: 9
}, {
  no: 3,
  name: "display_name",
  kind: "scalar",
  T: 9
}, {
  no: 4,
  name: "avatar_url",
  kind: "scalar",
  T: 9
}, {
  no: 5,
  name: "performed_via",
  kind: "message",
  T: RB
}, {
  no: 7,
  name: "profile_handle",
  kind: "scalar",
  T: 9
}]);
EH(), lZt();