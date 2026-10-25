WJb = S.makeMessageType("aiserver.v1.GrokBotAgentSkill", () => [{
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
  GJb = S.makeMessageType("aiserver.v1.ListGrokBotAgentSkillsResponse", () => [{
    no: 1,
    name: "skills",
    kind: "message",
    T: WJb,
    repeated: !0
  }]),
  jJb = S.makeMessageType("aiserver.v1.GrokBotUserMcpServerSettings", () => [{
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
  KJo = S.makeMessageType("aiserver.v1.GrokBotUserAutoReviewInstructions", () => [{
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
  vbr = S.makeMessageType("aiserver.v1.GrokBotUserMcpSettings", () => [{
    no: 1,
    name: "servers",
    kind: "message",
    T: jJb,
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
    T: KJo,
    opt: !0
  }]),
  VJb = S.makeMessageType("aiserver.v1.GetGrokBotUserMcpSettingsRequest", []),
  qJb = S.makeMessageType("aiserver.v1.GetGrokBotUserMcpSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: vbr
  }]),
  zJb = S.makeMessageType("aiserver.v1.SetGrokBotUserMcpSettingsRequest", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: vbr
  }, {
    no: 2,
    name: "keep_disabled_tools",
    kind: "scalar",
    T: 8
  }]),
  KJb = S.makeMessageType("aiserver.v1.SetGrokBotUserMcpSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: vbr
  }]),
  S8p = S.makeMessageType("aiserver.v1.GrokBotPinnedAgents", () => [{
    no: 1,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  YJb = S.makeMessageType("aiserver.v1.GrokBotSidebarSection", () => [{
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
  k8p = S.makeMessageType("aiserver.v1.GrokBotSidebarSections", () => [{
    no: 1,
    name: "sections",
    kind: "message",
    T: YJb,
    repeated: !0
  }]),
  YJo = S.makeMessageType("aiserver.v1.GrokBotUserRuntimeSettings", () => [{
    no: 5,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "pinned_agents",
    kind: "message",
    T: S8p,
    opt: !0
  }, {
    no: 7,
    name: "sidebar_sections",
    kind: "message",
    T: k8p,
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
    T: KJo,
    opt: !0
  }, {
    no: 12,
    name: "email_provider",
    kind: "enum",
    T: S.getEnumType(QYb)
  }, {
    no: 13,
    name: "x_tool_access",
    kind: "enum",
    T: S.getEnumType(c8p)
  }, {
    no: 14,
    name: "tool_permissions",
    kind: "message",
    T: eey,
    opt: !0
  }]),
  w8p = S.makeMessageType("aiserver.v1.GrokBotToolPermissionPolicy", () => [{
    no: 1,
    name: "tools",
    kind: "map",
    K: 9,
    V: {
      kind: "enum",
      T: S.getEnumType(EJt)
    }
  }, {
    no: 2,
    name: "reads",
    kind: "enum",
    T: S.getEnumType(EJt)
  }, {
    no: 3,
    name: "writes",
    kind: "enum",
    T: S.getEnumType(EJt)
  }]),
  C8p = S.makeMessageType("aiserver.v1.GrokBotMcpServerToolPermissions", () => [{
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
    T: w8p
  }]),
  XJb = S.makeMessageType("aiserver.v1.GetGrokBotMcpToolPermissionsRequest", []),
  ZJb = S.makeMessageType("aiserver.v1.GetGrokBotMcpToolPermissionsResponse", () => [{
    no: 1,
    name: "servers",
    kind: "message",
    T: C8p,
    repeated: !0
  }]),
  QJb = S.makeMessageType("aiserver.v1.SetGrokBotMcpToolPermissionsRequest", () => [{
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
      T: S.getEnumType(EJt)
    }
  }, {
    no: 3,
    name: "reads",
    kind: "enum",
    T: S.getEnumType(EJt),
    opt: !0
  }, {
    no: 4,
    name: "writes",
    kind: "enum",
    T: S.getEnumType(EJt),
    opt: !0
  }]),
  JJb = S.makeMessageType("aiserver.v1.SetGrokBotMcpToolPermissionsResponse", () => [{
    no: 1,
    name: "server",
    kind: "message",
    T: C8p
  }]),
  eey = S.makeMessageType("aiserver.v1.GrokBotToolPermissions", () => [{
    no: 1,
    name: "scopes",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: w8p
    }
  }]),
  tey = S.makeMessageType("aiserver.v1.GetGrokBotUserRuntimeSettingsRequest", []),
  ney = S.makeMessageType("aiserver.v1.GetGrokBotUserRuntimeSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: YJo
  }]),
  iey = S.makeMessageType("aiserver.v1.UpdateGrokBotUserRuntimeSettingsRequest", () => [{
    no: 5,
    name: "pinned_agents",
    kind: "message",
    T: S8p,
    opt: !0
  }, {
    no: 6,
    name: "sidebar_sections",
    kind: "message",
    T: k8p,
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
    T: KJo,
    opt: !0
  }, {
    no: 9,
    name: "x_tool_access",
    kind: "enum",
    T: S.getEnumType(c8p),
    opt: !0
  }]),
  rey = S.makeMessageType("aiserver.v1.UpdateGrokBotUserRuntimeSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: YJo
  }]),
  sey = S.makeMessageType("aiserver.v1.SetGrokBotMainAgentRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  oey = S.makeMessageType("aiserver.v1.SetGrokBotMainAgentResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: YJo
  }]),
  aey = S.makeMessageType("aiserver.v1.EnsureGrokBotDefaultMainAgentRequest", []),
  cey = S.makeMessageType("aiserver.v1.EnsureGrokBotDefaultMainAgentResponse", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(ley)
  }]),
  ley = S.makeEnum("aiserver.v1.EnsureGrokBotDefaultMainAgentResponse.Outcome", [{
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
  uey = S.makeMessageType("aiserver.v1.MarkGrokBotTermsSeenRequest", []),
  dey = S.makeMessageType("aiserver.v1.MarkGrokBotTermsSeenResponse", () => [{
    no: 1,
    name: "terms_seen_at_ms",
    kind: "scalar",
    T: 3
  }]),
  hey = S.makeMessageType("aiserver.v1.GetGrokBotTermsSeenRequest", []),
  pey = S.makeMessageType("aiserver.v1.GetGrokBotTermsSeenResponse", () => [{
    no: 1,
    name: "terms_seen_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  mey = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchFrame", () => [{
    no: 1,
    name: "connected",
    kind: "message",
    T: XZb,
    oneof: "frame"
  }, {
    no: 2,
    name: "rows",
    kind: "message",
    T: ZZb,
    oneof: "frame"
  }, {
    no: 3,
    name: "cleared",
    kind: "message",
    T: QZb,
    oneof: "frame"
  }, {
    no: 4,
    name: "cursor_too_old",
    kind: "message",
    T: JZb,
    oneof: "frame"
  }, {
    no: 5,
    name: "heartbeat",
    kind: "message",
    T: eQb,
    oneof: "frame"
  }, {
    no: 6,
    name: "agent_state",
    kind: "message",
    T: mQb,
    oneof: "frame"
  }, {
    no: 7,
    name: "computer_actions",
    kind: "message",
    T: VQb,
    oneof: "frame"
  }, {
    no: 8,
    name: "agent_state_changed",
    kind: "message",
    T: qQb,
    oneof: "frame"
  }, {
    no: 9,
    name: "turn_failed",
    kind: "message",
    T: zQb,
    oneof: "frame"
  }, {
    no: 10,
    name: "roster_changed",
    kind: "message",
    T: KQb,
    oneof: "frame"
  }, {
    no: 11,
    name: "box_state",
    kind: "message",
    T: nJb,
    oneof: "frame"
  }, {
    no: 12,
    name: "page_title_changed",
    kind: "message",
    T: iJb,
    oneof: "frame"
  }]),
  gey = S.makeMessageType("aiserver.v1.CommitGrokBotTranscriptEntriesRequest", () => [{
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
    T: VJo,
    repeated: !0
  }, {
    no: 4,
    name: "deletes",
    kind: "message",
    T: _8p,
    repeated: !0
  }, {
    no: 5,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  fey = S.makeMessageType("aiserver.v1.CommitGrokBotTranscriptEntriesResponse", () => [{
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
    T: vey,
    repeated: !0
  }]),
  vey = S.makeMessageType("aiserver.v1.GrokBotTranscriptEntryRejection", () => [{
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
  _ey = S.makeMessageType("aiserver.v1.ListGrokBotTranscriptEntriesRequest", () => [{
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
  bey = S.makeMessageType("aiserver.v1.GrokBotTranscriptUnreadAnchor", () => [{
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
  T8p = S.makeMessageType("aiserver.v1.ListGrokBotTranscriptEntriesResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: VJo,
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
    T: bey,
    opt: !0
  }]),
  bQ = S.makeMessageType("aiserver.v1.GrokBotAgent", () => [{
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
    T: S.getEnumType(u8p),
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
    T: S.getEnumType(JYb)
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
    T: yey,
    repeated: !0
  }, {
    no: 23,
    name: "published_at",
    kind: "message",
    T: Mr,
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
  yey = S.makeMessageType("aiserver.v1.GrokBotRoomPerson", () => [{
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
  Sey = S.makeMessageType("aiserver.v1.CreateGrokBotRoomRequest", () => [{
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
  key = S.makeMessageType("aiserver.v1.CreateGrokBotRoomResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: bQ
  }]),
  wey = S.makeMessageType("aiserver.v1.SetGrokBotRoomMembersRequest", () => [{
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
  Cey = S.makeMessageType("aiserver.v1.SetGrokBotRoomMembersResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: bQ
  }]),
  Tey = S.makeMessageType("aiserver.v1.EnsureGrokBotPullRequestChatRequest", () => [{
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
  Eey = S.makeMessageType("aiserver.v1.GrokBotPullRequestChatBlocked", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: S.getEnumType(eXb)
  }, {
    no: 2,
    name: "author_display_name",
    kind: "scalar",
    T: 9
  }]),
  Iey = S.makeMessageType("aiserver.v1.GrokBotPullRequestChatRoom", () => [{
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
  xey = S.makeMessageType("aiserver.v1.EnsureGrokBotPullRequestChatResponse", () => [{
    no: 1,
    name: "room",
    kind: "message",
    T: Iey,
    oneof: "outcome"
  }, {
    no: 2,
    name: "blocked",
    kind: "message",
    T: Eey,
    oneof: "outcome"
  }]),
  Aey = S.makeMessageType("aiserver.v1.ListGrokBotPullRequestChatEntriesRequest", () => [{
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
  Rey = S.makeMessageType("aiserver.v1.SendGrokBotPullRequestChatMessageRequest", () => [{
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
  Mey = S.makeMessageType("aiserver.v1.SendGrokBotPullRequestChatMessageResponse", () => [{
    no: 1,
    name: "delivery",
    kind: "enum",
    T: S.getEnumType(p8p)
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: Dne,
    opt: !0
  }]),
  Dey = S.makeMessageType("aiserver.v1.AddGrokBotRoomPeopleRequest", () => [{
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
  Pey = S.makeMessageType("aiserver.v1.AddGrokBotRoomPeopleResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: bQ
  }]),
  Ley = S.makeMessageType("aiserver.v1.RemoveGrokBotRoomPeopleRequest", () => [{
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
  Ney = S.makeMessageType("aiserver.v1.RemoveGrokBotRoomPeopleResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: bQ
  }]),
  E8p = S.makeMessageType("aiserver.v1.CreateGrokBotAgentRequest", () => [{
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
    T: S.getEnumType(l8p)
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
    T: S.getEnumType(tXb)
  }, {
    no: 16,
    name: "create_caller",
    kind: "enum",
    T: S.getEnumType(nXb)
  }, {
    no: 17,
    name: "created_automatically",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  I8p = S.makeMessageType("aiserver.v1.CreateGrokBotAgentResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: bQ
  }, {
    no: 2,
    name: "harness",
    kind: "enum",
    T: S.getEnumType(l8p)
  }]),
  Oey = S.makeMessageType("aiserver.v1.ListGrokBotAgentsRequest", () => [{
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
  Fey = S.makeMessageType("aiserver.v1.ListGrokBotAgentsResponse", () => [{
    no: 1,
    name: "agents",
    kind: "message",
    T: bQ,
    repeated: !0
  }, {
    no: 2,
    name: "slack_connections",
    kind: "message",
    T: B8p,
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
    T: $8p,
    repeated: !0
  }]),
  Bey = S.makeMessageType("aiserver.v1.ListGrokBotTeamAgentsRequest", () => [{
    no: 1,
    name: "role",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Uey = S.makeMessageType("aiserver.v1.GrokBotAgentTeamSignals", () => [{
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
  $ey = S.makeMessageType("aiserver.v1.GrokBotTeamAgentEntry", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: bQ
  }, {
    no: 2,
    name: "signals",
    kind: "message",
    T: Uey
  }]),
  Hey = S.makeMessageType("aiserver.v1.ListGrokBotTeamAgentsResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: $ey,
    repeated: !0
  }, {
    no: 2,
    name: "slack_connections",
    kind: "message",
    T: B8p,
    repeated: !0
  }, {
    no: 3,
    name: "teams_connections",
    kind: "message",
    T: $8p,
    repeated: !0
  }]),
  Wey = S.makeMessageType("aiserver.v1.SetGrokBotAgentVisibilityRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: S.getEnumType(u8p)
  }, {
    no: 3,
    name: "personal_secret_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Gey = S.makeMessageType("aiserver.v1.SetGrokBotAgentVisibilityResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: bQ
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(iXb)
  }]),
  jey = S.makeMessageType("aiserver.v1.CloneGrokBotAgentToTeamRequest", () => [{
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
  Vey = S.makeMessageType("aiserver.v1.CloneGrokBotAgentToTeamResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(rXb)
  }, {
    no: 2,
    name: "agent",
    kind: "message",
    T: bQ
  }]),
  qey = S.makeMessageType("aiserver.v1.PublishGrokBotAgentRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  zey = S.makeMessageType("aiserver.v1.PublishGrokBotAgentResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: bQ
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(sXb)
  }]),
  Key = S.makeMessageType("aiserver.v1.UnpublishGrokBotAgentRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  Yey = S.makeMessageType("aiserver.v1.UnpublishGrokBotAgentResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: bQ
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(oXb)
  }]),
  Xey = S.makeMessageType("aiserver.v1.AddGrokBotAgentManagerRequest", () => [{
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
  Zey = S.makeMessageType("aiserver.v1.AddGrokBotAgentManagerResponse", []),
  Qey = S.makeMessageType("aiserver.v1.RemoveGrokBotAgentManagerRequest", () => [{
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
  Jey = S.makeMessageType("aiserver.v1.RemoveGrokBotAgentManagerResponse", []),
  ety = S.makeMessageType("aiserver.v1.ListGrokBotAgentManagersRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  tty = S.makeMessageType("aiserver.v1.ListGrokBotAgentManagersResponse", () => [{
    no: 1,
    name: "manager_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  nty = S.makeMessageType("aiserver.v1.ListGrokBotAgentMeetingsRequest", () => [{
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
  ity = S.makeMessageType("aiserver.v1.ListGrokBotAgentMeetingsResponse", () => [{
    no: 1,
    name: "visible",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "meetings",
    kind: "message",
    T: QJo,
    repeated: !0
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: S.getEnumType(aXb)
  }, {
    no: 4,
    name: "own_meeting_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  XJo = S.makeMessageType("aiserver.v1.GrokBotAgentAccessPrincipal", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: S.getEnumType(cXb)
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  rty = S.makeMessageType("aiserver.v1.AddGrokBotAgentAccessPrincipalRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "principal",
    kind: "message",
    T: XJo
  }]),
  sty = S.makeMessageType("aiserver.v1.AddGrokBotAgentAccessPrincipalResponse", []),
  oty = S.makeMessageType("aiserver.v1.RemoveGrokBotAgentAccessPrincipalRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "principal",
    kind: "message",
    T: XJo
  }]),
  aty = S.makeMessageType("aiserver.v1.RemoveGrokBotAgentAccessPrincipalResponse", []),
  cty = S.makeMessageType("aiserver.v1.ListGrokBotAgentAccessPrincipalsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  lty = S.makeMessageType("aiserver.v1.ListGrokBotAgentAccessPrincipalsResponse", () => [{
    no: 1,
    name: "principals",
    kind: "message",
    T: XJo,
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
  uty = S.makeMessageType("aiserver.v1.GetGrokBotAgentAccessRequest", () => [{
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
  dty = S.makeMessageType("aiserver.v1.GetGrokBotAgentAccessResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: lVi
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
  hty = S.makeMessageType("aiserver.v1.UpdateGrokBotAgentAccessRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "update",
    kind: "message",
    T: Roo
  }]),
  pty = S.makeMessageType("aiserver.v1.UpdateGrokBotAgentAccessResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: lVi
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
  mty = S.makeMessageType("aiserver.v1.GetGrokBotAgentLinkAccessRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  gty = S.makeMessageType("aiserver.v1.GetGrokBotAgentLinkAccessResponse", () => [{
    no: 1,
    name: "access",
    kind: "enum",
    T: S.getEnumType(lXb)
  }]),
  fty = S.makeMessageType("aiserver.v1.UpdateGrokBotAgentRequest", () => [{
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
    T: JP,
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
  vty = S.makeMessageType("aiserver.v1.UpdateGrokBotAgentResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: bQ
  }]),
  _ty = S.makeMessageType("aiserver.v1.SetGrokBotAgentVoiceRequest", () => [{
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
  bty = S.makeMessageType("aiserver.v1.SetGrokBotAgentVoiceResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: bQ
  }]),
  yty = S.makeMessageType("aiserver.v1.SetGrokBotAgentDraftingDisabledRequest", () => [{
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
  Sty = S.makeMessageType("aiserver.v1.SetGrokBotAgentDraftingDisabledResponse", []),
  kty = S.makeMessageType("aiserver.v1.DeleteGrokBotAgentRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  wty = S.makeMessageType("aiserver.v1.DeleteGrokBotAgentResponse", []),
  x8p = S.makeMessageType("aiserver.v1.GrokBotSecret", () => [{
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
  Cty = S.makeMessageType("aiserver.v1.ListGrokBotSecretsRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  Tty = S.makeMessageType("aiserver.v1.ListGrokBotSecretsResponse", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: x8p,
    repeated: !0
  }]),
  Ety = S.makeMessageType("aiserver.v1.PutGrokBotSecretRequest", () => [{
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
  Ity = S.makeMessageType("aiserver.v1.PutGrokBotSecretResponse", () => [{
    no: 1,
    name: "secret",
    kind: "message",
    T: x8p
  }]),
  xty = S.makeMessageType("aiserver.v1.DeleteGrokBotSecretRequest", () => [{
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
  Aty = S.makeMessageType("aiserver.v1.DeleteGrokBotSecretResponse", []),
  _br = S.makeMessageType("aiserver.v1.GrokBotVaultCredential", () => [{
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
    T: Rty,
    opt: !0
  }]),
  Rty = S.makeMessageType("aiserver.v1.GrokBotVaultCard", () => [{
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
    T: A8p,
    opt: !0
  }]),
  A8p = S.makeMessageType("aiserver.v1.GrokBotVaultCardBillingAddress", () => [{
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
  Mty = S.makeMessageType("aiserver.v1.UpdateGrokBotVaultCardRequest", () => [{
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
    T: A8p
  }]),
  Dty = S.makeMessageType("aiserver.v1.UpdateGrokBotVaultCardResponse", () => [{
    no: 1,
    name: "credential",
    kind: "message",
    T: _br
  }]),
  Pty = S.makeMessageType("aiserver.v1.CreateGrokBotVaultCardRequest", () => [{
    no: 1,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  Lty = S.makeMessageType("aiserver.v1.CreateGrokBotVaultCardResponse", () => [{
    no: 1,
    name: "credential",
    kind: "message",
    T: _br
  }]),
  Nty = S.makeMessageType("aiserver.v1.ListGrokBotVaultCredentialsRequest", []),
  Oty = S.makeMessageType("aiserver.v1.ListGrokBotVaultCredentialsResponse", () => [{
    no: 1,
    name: "credentials",
    kind: "message",
    T: _br,
    repeated: !0
  }]),
  Fty = S.makeMessageType("aiserver.v1.PutGrokBotVaultCredentialRequest", () => [{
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
  Bty = S.makeMessageType("aiserver.v1.PutGrokBotVaultCredentialResponse", () => [{
    no: 1,
    name: "credential",
    kind: "message",
    T: _br
  }]),
  Uty = S.makeMessageType("aiserver.v1.DeleteGrokBotVaultCredentialRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  $ty = S.makeMessageType("aiserver.v1.DeleteGrokBotVaultCredentialResponse", []),
  R8p = S.makeMessageType("aiserver.v1.GrokBotEmailInbox", () => [{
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
  Hty = S.makeMessageType("aiserver.v1.CreateGrokBotEmailInboxRequest", () => [{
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
  Wty = S.makeMessageType("aiserver.v1.CreateGrokBotEmailInboxResponse", () => [{
    no: 1,
    name: "inbox",
    kind: "message",
    T: R8p
  }])