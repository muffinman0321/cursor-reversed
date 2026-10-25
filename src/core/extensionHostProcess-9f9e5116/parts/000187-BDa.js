BDa = t.makeMessageType("aiserver.v1.GrokBotAgentSkill", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "source",
    kind: "scalar",
    T: 9
  }]),
  FDa = t.makeMessageType("aiserver.v1.ListGrokBotAgentSkillsResponse", () => [{
    no: 1,
    name: "skills",
    kind: "message",
    T: BDa,
    repeated: !0
  }]),
  qDa = t.makeMessageType("aiserver.v1.GrokBotUserMcpServerSettings", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "custom_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "disabled_tools",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  p0 = t.makeMessageType("aiserver.v1.GrokBotUserAutoReviewInstructions", () => [{
    no: 1,
    name: "is_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "allow_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "block_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  UC = t.makeMessageType("aiserver.v1.GrokBotUserMcpSettings", () => [{
    no: 1,
    name: "servers",
    kind: "message",
    T: qDa,
    repeated: !0
  }, {
    no: 2,
    name: "custom_instructions_by_name",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 3,
    name: "user_time_zone",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "user_time_zone_override",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "auto_review_instructions",
    kind: "message",
    T: p0,
    opt: !0
  }]),
  HDa = t.makeMessageType("aiserver.v1.GetGrokBotUserMcpSettingsRequest", []),
  VDa = t.makeMessageType("aiserver.v1.GetGrokBotUserMcpSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: UC
  }]),
  WDa = t.makeMessageType("aiserver.v1.SetGrokBotUserMcpSettingsRequest", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: UC
  }, {
    no: 2,
    name: "keep_disabled_tools",
    kind: "scalar",
    T: 8
  }]),
  KDa = t.makeMessageType("aiserver.v1.SetGrokBotUserMcpSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: UC
  }]),
  Nie = t.makeMessageType("aiserver.v1.GrokBotPinnedAgents", () => [{
    no: 1,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  $Da = t.makeMessageType("aiserver.v1.GrokBotSidebarSection", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Mie = t.makeMessageType("aiserver.v1.GrokBotSidebarSections", () => [{
    no: 1,
    name: "sections",
    kind: "message",
    T: $Da,
    repeated: !0
  }]),
  _0 = t.makeMessageType("aiserver.v1.GrokBotUserRuntimeSettings", () => [{
    no: 5,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "pinned_agents",
    kind: "message",
    T: Nie,
    opt: !0
  }, {
    no: 7,
    name: "sidebar_sections",
    kind: "message",
    T: Mie,
    opt: !0
  }, {
    no: 8,
    name: "has_seen_onboarding",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "main_agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "terms_seen_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 11,
    name: "auto_review_instructions",
    kind: "message",
    T: p0,
    opt: !0
  }, {
    no: 12,
    name: "email_provider",
    kind: "enum",
    T: t.getEnumType(jMa)
  }, {
    no: 13,
    name: "x_tool_access",
    kind: "enum",
    T: t.getEnumType(Tie)
  }, {
    no: 14,
    name: "tool_permissions",
    kind: "message",
    T: JDa,
    opt: !0
  }]),
  Oie = t.makeMessageType("aiserver.v1.GrokBotToolPermissionPolicy", () => [{
    no: 1,
    name: "tools",
    kind: "map",
    K: 9,
    V: {
      kind: "enum",
      T: t.getEnumType(Gu)
    }
  }, {
    no: 2,
    name: "reads",
    kind: "enum",
    T: t.getEnumType(Gu)
  }, {
    no: 3,
    name: "writes",
    kind: "enum",
    T: t.getEnumType(Gu)
  }]),
  Pie = t.makeMessageType("aiserver.v1.GrokBotMcpServerToolPermissions", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "disabled_tools",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "policy",
    kind: "message",
    T: Oie
  }]),
  zDa = t.makeMessageType("aiserver.v1.GetGrokBotMcpToolPermissionsRequest", []),
  YDa = t.makeMessageType("aiserver.v1.GetGrokBotMcpToolPermissionsResponse", () => [{
    no: 1,
    name: "servers",
    kind: "message",
    T: Pie,
    repeated: !0
  }]),
  jDa = t.makeMessageType("aiserver.v1.SetGrokBotMcpToolPermissionsRequest", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tools",
    kind: "map",
    K: 9,
    V: {
      kind: "enum",
      T: t.getEnumType(Gu)
    }
  }, {
    no: 3,
    name: "reads",
    kind: "enum",
    T: t.getEnumType(Gu),
    opt: !0
  }, {
    no: 4,
    name: "writes",
    kind: "enum",
    T: t.getEnumType(Gu),
    opt: !0
  }]),
  XDa = t.makeMessageType("aiserver.v1.SetGrokBotMcpToolPermissionsResponse", () => [{
    no: 1,
    name: "server",
    kind: "message",
    T: Pie
  }]),
  JDa = t.makeMessageType("aiserver.v1.GrokBotToolPermissions", () => [{
    no: 1,
    name: "scopes",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: Oie
    }
  }]),
  QDa = t.makeMessageType("aiserver.v1.GetGrokBotUserRuntimeSettingsRequest", []),
  ZDa = t.makeMessageType("aiserver.v1.GetGrokBotUserRuntimeSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: _0
  }]),
  e9a = t.makeMessageType("aiserver.v1.UpdateGrokBotUserRuntimeSettingsRequest", () => [{
    no: 5,
    name: "pinned_agents",
    kind: "message",
    T: Nie,
    opt: !0
  }, {
    no: 6,
    name: "sidebar_sections",
    kind: "message",
    T: Mie,
    opt: !0
  }, {
    no: 7,
    name: "has_seen_onboarding",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "auto_review_instructions",
    kind: "message",
    T: p0,
    opt: !0
  }, {
    no: 9,
    name: "x_tool_access",
    kind: "enum",
    T: t.getEnumType(Tie),
    opt: !0
  }]),
  n9a = t.makeMessageType("aiserver.v1.UpdateGrokBotUserRuntimeSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: _0
  }]),
  a9a = t.makeMessageType("aiserver.v1.SetGrokBotMainAgentRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  t9a = t.makeMessageType("aiserver.v1.SetGrokBotMainAgentResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: _0
  }]),
  r9a = t.makeMessageType("aiserver.v1.EnsureGrokBotDefaultMainAgentRequest", []),
  s9a = t.makeMessageType("aiserver.v1.EnsureGrokBotDefaultMainAgentResponse", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(o9a)
  }]),
  o9a = t.makeEnum("aiserver.v1.EnsureGrokBotDefaultMainAgentResponse.Outcome", [{
    no: 0,
    name: "OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "OUTCOME_CREATED",
    localName: "CREATED"
  }, {
    no: 2,
    name: "OUTCOME_PRESENT",
    localName: "PRESENT"
  }, {
    no: 3,
    name: "OUTCOME_HAS_MAIN_AGENT",
    localName: "HAS_MAIN_AGENT"
  }, {
    no: 4,
    name: "OUTCOME_TOMBSTONED",
    localName: "TOMBSTONED"
  }, {
    no: 5,
    name: "OUTCOME_PINNED_FULL",
    localName: "PINNED_FULL"
  }, {
    no: 6,
    name: "OUTCOME_BUSY",
    localName: "BUSY"
  }]),
  i9a = t.makeMessageType("aiserver.v1.MarkGrokBotTermsSeenRequest", []),
  l9a = t.makeMessageType("aiserver.v1.MarkGrokBotTermsSeenResponse", () => [{
    no: 1,
    name: "terms_seen_at_ms",
    kind: "scalar",
    T: 3
  }]),
  m9a = t.makeMessageType("aiserver.v1.GetGrokBotTermsSeenRequest", []),
  c9a = t.makeMessageType("aiserver.v1.GetGrokBotTermsSeenResponse", () => [{
    no: 1,
    name: "terms_seen_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  d9a = t.makeMessageType("aiserver.v1.GrokBotTranscriptWatchFrame", () => [{
    no: 1,
    name: "connected",
    kind: "message",
    T: zPa,
    oneof: "frame"
  }, {
    no: 2,
    name: "rows",
    kind: "message",
    T: YPa,
    oneof: "frame"
  }, {
    no: 3,
    name: "cleared",
    kind: "message",
    T: jPa,
    oneof: "frame"
  }, {
    no: 4,
    name: "cursor_too_old",
    kind: "message",
    T: XPa,
    oneof: "frame"
  }, {
    no: 5,
    name: "heartbeat",
    kind: "message",
    T: JPa,
    oneof: "frame"
  }, {
    no: 6,
    name: "agent_state",
    kind: "message",
    T: dba,
    oneof: "frame"
  }, {
    no: 7,
    name: "computer_actions",
    kind: "message",
    T: Hba,
    oneof: "frame"
  }, {
    no: 8,
    name: "agent_state_changed",
    kind: "message",
    T: Vba,
    oneof: "frame"
  }, {
    no: 9,
    name: "turn_failed",
    kind: "message",
    T: Wba,
    oneof: "frame"
  }, {
    no: 10,
    name: "roster_changed",
    kind: "message",
    T: Kba,
    oneof: "frame"
  }, {
    no: 11,
    name: "box_state",
    kind: "message",
    T: Zba,
    oneof: "frame"
  }, {
    no: 12,
    name: "page_title_changed",
    kind: "message",
    T: eDa,
    oneof: "frame"
  }]),
  u9a = t.makeMessageType("aiserver.v1.CommitGrokBotTranscriptEntriesRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "generation",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "entries",
    kind: "message",
    T: c0,
    repeated: !0
  }, {
    no: 4,
    name: "deletes",
    kind: "message",
    T: Cie,
    repeated: !0
  }, {
    no: 5,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  p9a = t.makeMessageType("aiserver.v1.CommitGrokBotTranscriptEntriesResponse", () => [{
    no: 1,
    name: "committed_count",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "deleted_count",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "rejections",
    kind: "message",
    T: _9a,
    repeated: !0
  }]),
  _9a = t.makeMessageType("aiserver.v1.GrokBotTranscriptEntryRejection", () => [{
    no: 1,
    name: "seq",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "current_updated_seq",
    kind: "scalar",
    T: 4
  }]),
  T9a = t.makeMessageType("aiserver.v1.ListGrokBotTranscriptEntriesRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "generation",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 3,
    name: "before_seq",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 4,
    name: "limit",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "unread_boundary_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  g9a = t.makeMessageType("aiserver.v1.GrokBotTranscriptUnreadAnchor", () => [{
    no: 1,
    name: "has_newer_rows",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "seq",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "newer_rows",
    kind: "scalar",
    T: 13
  }]),
  bie = t.makeMessageType("aiserver.v1.ListGrokBotTranscriptEntriesResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: c0,
    repeated: !0
  }, {
    no: 2,
    name: "generation",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "cloud_agent_peer_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "cloud_agent_peer_ids_known",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "unread_anchor",
    kind: "message",
    T: g9a,
    opt: !0
  }]),
  vt = t.makeMessageType("aiserver.v1.GrokBotAgent", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "legacy_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "avatar_shape",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "avatar_color",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "avatar_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 11,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 12,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "harness",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "role",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(kie),
    opt: !0
  }, {
    no: 16,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 17,
    name: "viewer_is_owner",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 18,
    name: "viewer_session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 19,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(XMa)
  }, {
    no: 20,
    name: "member_agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 21,
    name: "owner_display_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 22,
    name: "people",
    kind: "message",
    T: k9a,
    repeated: !0
  }, {
    no: 23,
    name: "published_at",
    kind: "message",
    T: D,
    opt: !0
  }, {
    no: 24,
    name: "team_default_for_viewer",
    kind: "scalar",
    T: 8
  }, {
    no: 25,
    name: "voice_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 26,
    name: "voice_speed",
    kind: "scalar",
    T: 2,
    opt: !0
  }, {
    no: 27,
    name: "voice_language",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 28,
    name: "viewer_can_manage",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 29,
    name: "drafting_disabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  k9a = t.makeMessageType("aiserver.v1.GrokBotRoomPerson", () => [{
    no: 1,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "is_viewer",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  v9a = t.makeMessageType("aiserver.v1.CreateGrokBotRoomRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "member_agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "human_member_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  h9a = t.makeMessageType("aiserver.v1.CreateGrokBotRoomResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: vt
  }]),
  f9a = t.makeMessageType("aiserver.v1.SetGrokBotRoomMembersRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "member_agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  E9a = t.makeMessageType("aiserver.v1.SetGrokBotRoomMembersResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: vt
  }]),
  R9a = t.makeMessageType("aiserver.v1.EnsureGrokBotPullRequestChatRequest", () => [{
    no: 1,
    name: "origin_org",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "origin_repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  S9a = t.makeMessageType("aiserver.v1.GrokBotPullRequestChatBlocked", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(JMa)
  }, {
    no: 2,
    name: "author_display_name",
    kind: "scalar",
    T: 9
  }]),
  y9a = t.makeMessageType("aiserver.v1.GrokBotPullRequestChatRoom", () => [{
    no: 1,
    name: "room_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "created",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "bot_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "bot_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "bot_avatar_url",
    kind: "scalar",
    T: 9
  }]),
  C9a = t.makeMessageType("aiserver.v1.EnsureGrokBotPullRequestChatResponse", () => [{
    no: 1,
    name: "room",
    kind: "message",
    T: y9a,
    oneof: "outcome"
  }, {
    no: 2,
    name: "blocked",
    kind: "message",
    T: S9a,
    oneof: "outcome"
  }]),
  I9a = t.makeMessageType("aiserver.v1.ListGrokBotPullRequestChatEntriesRequest", () => [{
    no: 1,
    name: "room_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "before_seq",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 13
  }]),
  A9a = t.makeMessageType("aiserver.v1.SendGrokBotPullRequestChatMessageRequest", () => [{
    no: 1,
    name: "room_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "sent_at_ms",
    kind: "scalar",
    T: 3
  }]),
  N9a = t.makeMessageType("aiserver.v1.SendGrokBotPullRequestChatMessageResponse", () => [{
    no: 1,
    name: "delivery",
    kind: "enum",
    T: t.getEnumType(fie)
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  M9a = t.makeMessageType("aiserver.v1.AddGrokBotRoomPeopleRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  O9a = t.makeMessageType("aiserver.v1.AddGrokBotRoomPeopleResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: vt
  }]),
  P9a = t.makeMessageType("aiserver.v1.RemoveGrokBotRoomPeopleRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  b9a = t.makeMessageType("aiserver.v1.RemoveGrokBotRoomPeopleResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: vt
  }]),
  Die = t.makeMessageType("aiserver.v1.CreateGrokBotAgentRequest", () => [{
    no: 1,
    name: "legacy_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "avatar_shape",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "avatar_color",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "avatar_data_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "harness",
    kind: "enum",
    T: t.getEnumType(gie)
  }, {
    no: 10,
    name: "kickstart_requested",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "introduction_suppressed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "purpose",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "origin",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "language",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "create_intent",
    kind: "enum",
    T: t.getEnumType(QMa)
  }, {
    no: 16,
    name: "create_caller",
    kind: "enum",
    T: t.getEnumType(ZMa)
  }, {
    no: 17,
    name: "created_automatically",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Uie = t.makeMessageType("aiserver.v1.CreateGrokBotAgentResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: vt
  }, {
    no: 2,
    name: "harness",
    kind: "enum",
    T: t.getEnumType(gie)
  }]),
  D9a = t.makeMessageType("aiserver.v1.ListGrokBotAgentsRequest", () => [{
    no: 1,
    name: "role",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "include_team_agents",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "added_team_agents_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  U9a = t.makeMessageType("aiserver.v1.ListGrokBotAgentsResponse", () => [{
    no: 1,
    name: "agents",
    kind: "message",
    T: vt,
    repeated: !0
  }, {
    no: 2,
    name: "slack_connections",
    kind: "message",
    T: Kie,
    repeated: !0
  }, {
    no: 3,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "teams_connections",
    kind: "message",
    T: zie,
    repeated: !0
  }]),
  w9a = t.makeMessageType("aiserver.v1.ListGrokBotTeamAgentsRequest", () => [{
    no: 1,
    name: "role",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  L9a = t.makeMessageType("aiserver.v1.GrokBotAgentTeamSignals", () => [{
    no: 1,
    name: "user_turns",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "teammate_user_turns",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "last_user_turn_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 4,
    name: "slack_linked",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "slack_workspace_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "owner_avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  G9a = t.makeMessageType("aiserver.v1.GrokBotTeamAgentEntry", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: vt
  }, {
    no: 2,
    name: "signals",
    kind: "message",
    T: L9a
  }]),
  x9a = t.makeMessageType("aiserver.v1.ListGrokBotTeamAgentsResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: G9a,
    repeated: !0
  }, {
    no: 2,
    name: "slack_connections",
    kind: "message",
    T: Kie,
    repeated: !0
  }, {
    no: 3,
    name: "teams_connections",
    kind: "message",
    T: zie,
    repeated: !0
  }]),
  B9a = t.makeMessageType("aiserver.v1.SetGrokBotAgentVisibilityRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(kie)
  }, {
    no: 3,
    name: "personal_secret_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  F9a = t.makeMessageType("aiserver.v1.SetGrokBotAgentVisibilityResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: vt
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(eOa)
  }]),
  q9a = t.makeMessageType("aiserver.v1.CloneGrokBotAgentToTeamRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "personal_secret_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "offer_entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "in_place",
    kind: "scalar",
    T: 8
  }]),
  H9a = t.makeMessageType("aiserver.v1.CloneGrokBotAgentToTeamResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(nOa)
  }, {
    no: 2,
    name: "agent",
    kind: "message",
    T: vt
  }]),
  V9a = t.makeMessageType("aiserver.v1.PublishGrokBotAgentRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  W9a = t.makeMessageType("aiserver.v1.PublishGrokBotAgentResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: vt
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(aOa)
  }]),
  K9a = t.makeMessageType("aiserver.v1.UnpublishGrokBotAgentRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  $9a = t.makeMessageType("aiserver.v1.UnpublishGrokBotAgentResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: vt
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(tOa)
  }]),
  z9a = t.makeMessageType("aiserver.v1.AddGrokBotAgentManagerRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  Y9a = t.makeMessageType("aiserver.v1.AddGrokBotAgentManagerResponse", []),
  j9a = t.makeMessageType("aiserver.v1.RemoveGrokBotAgentManagerRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  X9a = t.makeMessageType("aiserver.v1.RemoveGrokBotAgentManagerResponse", []),
  J9a = t.makeMessageType("aiserver.v1.ListGrokBotAgentManagersRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  Q9a = t.makeMessageType("aiserver.v1.ListGrokBotAgentManagersResponse", () => [{
    no: 1,
    name: "manager_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  Z9a = t.makeMessageType("aiserver.v1.ListGrokBotAgentMeetingsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "fresh",
    kind: "scalar",
    T: 8
  }]),
  eUa = t.makeMessageType("aiserver.v1.ListGrokBotAgentMeetingsResponse", () => [{
    no: 1,
    name: "visible",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "meetings",
    kind: "message",
    T: k0,
    repeated: !0
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(rOa)
  }, {
    no: 4,
    name: "own_meeting_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  T0 = t.makeMessageType("aiserver.v1.GrokBotAgentAccessPrincipal", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: t.getEnumType(sOa)
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  nUa = t.makeMessageType("aiserver.v1.AddGrokBotAgentAccessPrincipalRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "principal",
    kind: "message",
    T: T0
  }]),
  aUa = t.makeMessageType("aiserver.v1.AddGrokBotAgentAccessPrincipalResponse", []),
  tUa = t.makeMessageType("aiserver.v1.RemoveGrokBotAgentAccessPrincipalRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "principal",
    kind: "message",
    T: T0
  }]),
  rUa = t.makeMessageType("aiserver.v1.RemoveGrokBotAgentAccessPrincipalResponse", []),
  sUa = t.makeMessageType("aiserver.v1.ListGrokBotAgentAccessPrincipalsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  oUa = t.makeMessageType("aiserver.v1.ListGrokBotAgentAccessPrincipalsResponse", () => [{
    no: 1,
    name: "principals",
    kind: "message",
    T: T0,
    repeated: !0
  }, {
    no: 2,
    name: "creator_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "team_row_on",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  iUa = t.makeMessageType("aiserver.v1.GetGrokBotAgentAccessRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lists_cross_tier_principals",
    kind: "scalar",
    T: 8
  }]),
  lUa = t.makeMessageType("aiserver.v1.GetGrokBotAgentAccessResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: Pw
  }, {
    no: 2,
    name: "creator_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "deleted_group_ids",
    kind: "scalar",
    T: 3,
    repeated: !0
  }]),
  mUa = t.makeMessageType("aiserver.v1.UpdateGrokBotAgentAccessRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "update",
    kind: "message",
    T: fee
  }]),
  cUa = t.makeMessageType("aiserver.v1.UpdateGrokBotAgentAccessResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: Pw
  }, {
    no: 2,
    name: "creator_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "deleted_group_ids",
    kind: "scalar",
    T: 3,
    repeated: !0
  }]),
  dUa = t.makeMessageType("aiserver.v1.GetGrokBotAgentLinkAccessRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  uUa = t.makeMessageType("aiserver.v1.GetGrokBotAgentLinkAccessResponse", () => [{
    no: 1,
    name: "access",
    kind: "enum",
    T: t.getEnumType(oOa)
  }]),
  pUa = t.makeMessageType("aiserver.v1.UpdateGrokBotAgentRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "avatar_shape",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "avatar_color",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "clear_avatar",
    kind: "message",
    T: aa,
    oneof: "avatar_change"
  }, {
    no: 8,
    name: "avatar_data_url",
    kind: "scalar",
    T: 9,
    oneof: "avatar_change"
  }, {
    no: 9,
    name: "partial_update",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  _Ua = t.makeMessageType("aiserver.v1.UpdateGrokBotAgentResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: vt
  }]),
  TUa = t.makeMessageType("aiserver.v1.SetGrokBotAgentVoiceRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "voice_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "voice_speed",
    kind: "scalar",
    T: 2,
    opt: !0
  }, {
    no: 4,
    name: "voice_language",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  gUa = t.makeMessageType("aiserver.v1.SetGrokBotAgentVoiceResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: vt
  }]),
  kUa = t.makeMessageType("aiserver.v1.SetGrokBotAgentDraftingDisabledRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "disabled",
    kind: "scalar",
    T: 8
  }]),
  vUa = t.makeMessageType("aiserver.v1.SetGrokBotAgentDraftingDisabledResponse", []),
  hUa = t.makeMessageType("aiserver.v1.DeleteGrokBotAgentRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  fUa = t.makeMessageType("aiserver.v1.DeleteGrokBotAgentResponse", []),
  wie = t.makeMessageType("aiserver.v1.GrokBotSecret", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }]),
  EUa = t.makeMessageType("aiserver.v1.ListGrokBotSecretsRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  RUa = t.makeMessageType("aiserver.v1.ListGrokBotSecretsResponse", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: wie,
    repeated: !0
  }]),
  SUa = t.makeMessageType("aiserver.v1.PutGrokBotSecretRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "value",
    kind: "scalar",
    T: 9
  }]),
  yUa = t.makeMessageType("aiserver.v1.PutGrokBotSecretResponse", () => [{
    no: 1,
    name: "secret",
    kind: "message",
    T: wie
  }]),
  CUa = t.makeMessageType("aiserver.v1.DeleteGrokBotSecretRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  IUa = t.makeMessageType("aiserver.v1.DeleteGrokBotSecretResponse", []),
  wC = t.makeMessageType("aiserver.v1.GrokBotVaultCredential", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "username",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "notes",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "sites",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "card",
    kind: "message",
    T: AUa,
    opt: !0
  }]),
  AUa = t.makeMessageType("aiserver.v1.GrokBotVaultCard", () => [{
    no: 1,
    name: "brand",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "last4",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "exp_month",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "exp_year",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "holder_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "billing_address",
    kind: "message",
    T: Lie,
    opt: !0
  }]),
  Lie = t.makeMessageType("aiserver.v1.GrokBotVaultCardBillingAddress", () => [{
    no: 1,
    name: "line1",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "line2",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "city",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "region",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "postal_code",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "country",
    kind: "scalar",
    T: 9
  }]),
  NUa = t.makeMessageType("aiserver.v1.UpdateGrokBotVaultCardRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "holder_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expiry",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "billing_address",
    kind: "message",
    T: Lie
  }]),
  MUa = t.makeMessageType("aiserver.v1.UpdateGrokBotVaultCardResponse", () => [{
    no: 1,
    name: "credential",
    kind: "message",
    T: wC
  }]),
  OUa = t.makeMessageType("aiserver.v1.CreateGrokBotVaultCardRequest", () => [{
    no: 1,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  PUa = t.makeMessageType("aiserver.v1.CreateGrokBotVaultCardResponse", () => [{
    no: 1,
    name: "credential",
    kind: "message",
    T: wC
  }]),
  bUa = t.makeMessageType("aiserver.v1.ListGrokBotVaultCredentialsRequest", []),
  DUa = t.makeMessageType("aiserver.v1.ListGrokBotVaultCredentialsResponse", () => [{
    no: 1,
    name: "credentials",
    kind: "message",
    T: wC,
    repeated: !0
  }]),
  UUa = t.makeMessageType("aiserver.v1.PutGrokBotVaultCredentialRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "username",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "notes",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "sites",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "password",
    kind: "scalar",
    T: 9
  }]),
  wUa = t.makeMessageType("aiserver.v1.PutGrokBotVaultCredentialResponse", () => [{
    no: 1,
    name: "credential",
    kind: "message",
    T: wC
  }]),
  LUa = t.makeMessageType("aiserver.v1.DeleteGrokBotVaultCredentialRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  GUa = t.makeMessageType("aiserver.v1.DeleteGrokBotVaultCredentialResponse", []),
  Gie = t.makeMessageType("aiserver.v1.GrokBotEmailInbox", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "domain",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }]),
  xUa = t.makeMessageType("aiserver.v1.CreateGrokBotEmailInboxRequest", () => [{
    no: 1,
    name: "username",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }]),
  BUa = t.makeMessageType("aiserver.v1.CreateGrokBotEmailInboxResponse", () => [{
    no: 1,
    name: "inbox",
    kind: "message",
    T: Gie
  }])