CommitGrokBotTranscriptEntriesRequest = proto3.makeMessageType("aiserver.v1.CommitGrokBotTranscriptEntriesRequest", () => [{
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
    T: GrokBotTranscriptEntry,
    repeated: !0
  }, {
    no: 4,
    name: "deletes",
    kind: "message",
    T: GrokBotTranscriptEntryDelete,
    repeated: !0
  }, {
    no: 5,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  CommitGrokBotTranscriptEntriesResponse = proto3.makeMessageType("aiserver.v1.CommitGrokBotTranscriptEntriesResponse", () => [{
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
    T: GrokBotTranscriptEntryRejection,
    repeated: !0
  }]),
  GrokBotTranscriptEntryRejection = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptEntryRejection", () => [{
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
  ListGrokBotTranscriptEntriesRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotTranscriptEntriesRequest", () => [{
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
  GrokBotTranscriptUnreadAnchor = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptUnreadAnchor", () => [{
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
  ListGrokBotTranscriptEntriesResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotTranscriptEntriesResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: GrokBotTranscriptEntry,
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
    T: GrokBotTranscriptUnreadAnchor,
    opt: !0
  }]),
  GrokBotAgent = proto3.makeMessageType("aiserver.v1.GrokBotAgent", () => [{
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
    T: proto3.getEnumType(GrokBotAgentVisibility),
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
    T: proto3.getEnumType(GrokBotAgentKind)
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
    T: GrokBotRoomPerson,
    repeated: !0
  }, {
    no: 23,
    name: "published_at",
    kind: "message",
    T: Timestamp,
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
  GrokBotRoomPerson = proto3.makeMessageType("aiserver.v1.GrokBotRoomPerson", () => [{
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
  CreateGrokBotRoomRequest = proto3.makeMessageType("aiserver.v1.CreateGrokBotRoomRequest", () => [{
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
  CreateGrokBotRoomResponse = proto3.makeMessageType("aiserver.v1.CreateGrokBotRoomResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }]),
  SetGrokBotRoomMembersRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotRoomMembersRequest", () => [{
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
  SetGrokBotRoomMembersResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotRoomMembersResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }]),
  EnsureGrokBotPullRequestChatRequest = proto3.makeMessageType("aiserver.v1.EnsureGrokBotPullRequestChatRequest", () => [{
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
  GrokBotPullRequestChatBlocked = proto3.makeMessageType("aiserver.v1.GrokBotPullRequestChatBlocked", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(GrokBotPullRequestChatBlockReason)
  }, {
    no: 2,
    name: "author_display_name",
    kind: "scalar",
    T: 9
  }]),
  GrokBotPullRequestChatRoom = proto3.makeMessageType("aiserver.v1.GrokBotPullRequestChatRoom", () => [{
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
  EnsureGrokBotPullRequestChatResponse = proto3.makeMessageType("aiserver.v1.EnsureGrokBotPullRequestChatResponse", () => [{
    no: 1,
    name: "room",
    kind: "message",
    T: GrokBotPullRequestChatRoom,
    oneof: "outcome"
  }, {
    no: 2,
    name: "blocked",
    kind: "message",
    T: GrokBotPullRequestChatBlocked,
    oneof: "outcome"
  }]),
  ListGrokBotPullRequestChatEntriesRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotPullRequestChatEntriesRequest", () => [{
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
  SendGrokBotPullRequestChatMessageRequest = proto3.makeMessageType("aiserver.v1.SendGrokBotPullRequestChatMessageRequest", () => [{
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
  SendGrokBotPullRequestChatMessageResponse = proto3.makeMessageType("aiserver.v1.SendGrokBotPullRequestChatMessageResponse", () => [{
    no: 1,
    name: "delivery",
    kind: "enum",
    T: proto3.getEnumType(GrokBotUserMessageDelivery)
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  AddGrokBotRoomPeopleRequest = proto3.makeMessageType("aiserver.v1.AddGrokBotRoomPeopleRequest", () => [{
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
  AddGrokBotRoomPeopleResponse = proto3.makeMessageType("aiserver.v1.AddGrokBotRoomPeopleResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }]),
  RemoveGrokBotRoomPeopleRequest = proto3.makeMessageType("aiserver.v1.RemoveGrokBotRoomPeopleRequest", () => [{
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
  RemoveGrokBotRoomPeopleResponse = proto3.makeMessageType("aiserver.v1.RemoveGrokBotRoomPeopleResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }]),
  CreateGrokBotAgentRequest = proto3.makeMessageType("aiserver.v1.CreateGrokBotAgentRequest", () => [{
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
    T: proto3.getEnumType(GrokBotAgentHarnessKind)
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
    T: proto3.getEnumType(GrokBotAgentCreateIntent)
  }, {
    no: 16,
    name: "create_caller",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAgentCreateCaller)
  }, {
    no: 17,
    name: "created_automatically",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  CreateGrokBotAgentResponse = proto3.makeMessageType("aiserver.v1.CreateGrokBotAgentResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }, {
    no: 2,
    name: "harness",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAgentHarnessKind)
  }]),
  ListGrokBotAgentsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentsRequest", () => [{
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
  ListGrokBotAgentsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentsResponse", () => [{
    no: 1,
    name: "agents",
    kind: "message",
    T: GrokBotAgent,
    repeated: !0
  }, {
    no: 2,
    name: "slack_connections",
    kind: "message",
    T: GrokBotSlackConnection,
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
    T: GrokBotTeamsConnection,
    repeated: !0
  }]),
  ListGrokBotTeamAgentsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotTeamAgentsRequest", () => [{
    no: 1,
    name: "role",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GrokBotAgentTeamSignals = proto3.makeMessageType("aiserver.v1.GrokBotAgentTeamSignals", () => [{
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
  GrokBotTeamAgentEntry = proto3.makeMessageType("aiserver.v1.GrokBotTeamAgentEntry", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }, {
    no: 2,
    name: "signals",
    kind: "message",
    T: GrokBotAgentTeamSignals
  }]),
  ListGrokBotTeamAgentsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotTeamAgentsResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: GrokBotTeamAgentEntry,
    repeated: !0
  }, {
    no: 2,
    name: "slack_connections",
    kind: "message",
    T: GrokBotSlackConnection,
    repeated: !0
  }, {
    no: 3,
    name: "teams_connections",
    kind: "message",
    T: GrokBotTeamsConnection,
    repeated: !0
  }]),
  SetGrokBotAgentVisibilityRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentVisibilityRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAgentVisibility)
  }, {
    no: 3,
    name: "personal_secret_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SetGrokBotAgentVisibilityResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentVisibilityResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(SetGrokBotAgentVisibilityOutcome)
  }]),
  CloneGrokBotAgentToTeamRequest = proto3.makeMessageType("aiserver.v1.CloneGrokBotAgentToTeamRequest", () => [{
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
  CloneGrokBotAgentToTeamResponse = proto3.makeMessageType("aiserver.v1.CloneGrokBotAgentToTeamResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(CloneGrokBotAgentToTeamOutcome)
  }, {
    no: 2,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }]),
  PublishGrokBotAgentRequest = proto3.makeMessageType("aiserver.v1.PublishGrokBotAgentRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  PublishGrokBotAgentResponse = proto3.makeMessageType("aiserver.v1.PublishGrokBotAgentResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(PublishGrokBotAgentOutcome)
  }]),
  UnpublishGrokBotAgentRequest = proto3.makeMessageType("aiserver.v1.UnpublishGrokBotAgentRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  UnpublishGrokBotAgentResponse = proto3.makeMessageType("aiserver.v1.UnpublishGrokBotAgentResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(UnpublishGrokBotAgentOutcome)
  }]),
  AddGrokBotAgentManagerRequest = proto3.makeMessageType("aiserver.v1.AddGrokBotAgentManagerRequest", () => [{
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
  AddGrokBotAgentManagerResponse = proto3.makeMessageType("aiserver.v1.AddGrokBotAgentManagerResponse", []),
  RemoveGrokBotAgentManagerRequest = proto3.makeMessageType("aiserver.v1.RemoveGrokBotAgentManagerRequest", () => [{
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
  RemoveGrokBotAgentManagerResponse = proto3.makeMessageType("aiserver.v1.RemoveGrokBotAgentManagerResponse", []),
  ListGrokBotAgentManagersRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentManagersRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotAgentManagersResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentManagersResponse", () => [{
    no: 1,
    name: "manager_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  ListGrokBotAgentMeetingsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentMeetingsRequest", () => [{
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
  ListGrokBotAgentMeetingsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentMeetingsResponse", () => [{
    no: 1,
    name: "visible",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "meetings",
    kind: "message",
    T: GrokBotServerMeeting,
    repeated: !0
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(GrokBotMeetingsVisibility)
  }, {
    no: 4,
    name: "own_meeting_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GrokBotAgentAccessPrincipal = proto3.makeMessageType("aiserver.v1.GrokBotAgentAccessPrincipal", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAgentAccessPrincipalType)
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  AddGrokBotAgentAccessPrincipalRequest = proto3.makeMessageType("aiserver.v1.AddGrokBotAgentAccessPrincipalRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "principal",
    kind: "message",
    T: GrokBotAgentAccessPrincipal
  }]),
  AddGrokBotAgentAccessPrincipalResponse = proto3.makeMessageType("aiserver.v1.AddGrokBotAgentAccessPrincipalResponse", []),
  RemoveGrokBotAgentAccessPrincipalRequest = proto3.makeMessageType("aiserver.v1.RemoveGrokBotAgentAccessPrincipalRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "principal",
    kind: "message",
    T: GrokBotAgentAccessPrincipal
  }]),
  RemoveGrokBotAgentAccessPrincipalResponse = proto3.makeMessageType("aiserver.v1.RemoveGrokBotAgentAccessPrincipalResponse", []),
  ListGrokBotAgentAccessPrincipalsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentAccessPrincipalsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotAgentAccessPrincipalsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentAccessPrincipalsResponse", () => [{
    no: 1,
    name: "principals",
    kind: "message",
    T: GrokBotAgentAccessPrincipal,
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
  GetGrokBotAgentAccessRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotAgentAccessRequest", () => [{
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
  GetGrokBotAgentAccessResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotAgentAccessResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: GrokBotAgentAccessState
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
  UpdateGrokBotAgentAccessRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokBotAgentAccessRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "update",
    kind: "message",
    T: GrokBotAgentAccessUpdate
  }]),
  UpdateGrokBotAgentAccessResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokBotAgentAccessResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: GrokBotAgentAccessState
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
  GetGrokBotAgentLinkAccessRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotAgentLinkAccessRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotAgentLinkAccessResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotAgentLinkAccessResponse", () => [{
    no: 1,
    name: "access",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAgentLinkAccess)
  }]),
  UpdateGrokBotAgentRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokBotAgentRequest", () => [{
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
    T: Empty,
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
  UpdateGrokBotAgentResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokBotAgentResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }]),
  SetGrokBotAgentVoiceRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentVoiceRequest", () => [{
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
  SetGrokBotAgentVoiceResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentVoiceResponse", () => [{
    no: 1,
    name: "agent",
    kind: "message",
    T: GrokBotAgent
  }]),
  SetGrokBotAgentDraftingDisabledRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentDraftingDisabledRequest", () => [{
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
  SetGrokBotAgentDraftingDisabledResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentDraftingDisabledResponse", []),
  DeleteGrokBotAgentRequest = proto3.makeMessageType("aiserver.v1.DeleteGrokBotAgentRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  DeleteGrokBotAgentResponse = proto3.makeMessageType("aiserver.v1.DeleteGrokBotAgentResponse", []),
  GrokBotSecret = proto3.makeMessageType("aiserver.v1.GrokBotSecret", () => [{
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
  ListGrokBotSecretsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotSecretsRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotSecretsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotSecretsResponse", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: GrokBotSecret,
    repeated: !0
  }]),
  PutGrokBotSecretRequest = proto3.makeMessageType("aiserver.v1.PutGrokBotSecretRequest", () => [{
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
  PutGrokBotSecretResponse = proto3.makeMessageType("aiserver.v1.PutGrokBotSecretResponse", () => [{
    no: 1,
    name: "secret",
    kind: "message",
    T: GrokBotSecret
  }]),
  DeleteGrokBotSecretRequest = proto3.makeMessageType("aiserver.v1.DeleteGrokBotSecretRequest", () => [{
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
  DeleteGrokBotSecretResponse = proto3.makeMessageType("aiserver.v1.DeleteGrokBotSecretResponse", []),
  GrokBotVaultCredential = proto3.makeMessageType("aiserver.v1.GrokBotVaultCredential", () => [{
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
    T: GrokBotVaultCard,
    opt: !0
  }]),
  GrokBotVaultCard = proto3.makeMessageType("aiserver.v1.GrokBotVaultCard", () => [{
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
    T: GrokBotVaultCardBillingAddress,
    opt: !0
  }]),
  GrokBotVaultCardBillingAddress = proto3.makeMessageType("aiserver.v1.GrokBotVaultCardBillingAddress", () => [{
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
  UpdateGrokBotVaultCardRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokBotVaultCardRequest", () => [{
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
    T: GrokBotVaultCardBillingAddress
  }]),
  UpdateGrokBotVaultCardResponse = proto3.makeMessageType("aiserver.v1.UpdateGrokBotVaultCardResponse", () => [{
    no: 1,
    name: "credential",
    kind: "message",
    T: GrokBotVaultCredential
  }]),
  CreateGrokBotVaultCardRequest = proto3.makeMessageType("aiserver.v1.CreateGrokBotVaultCardRequest", () => [{
    no: 1,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  CreateGrokBotVaultCardResponse = proto3.makeMessageType("aiserver.v1.CreateGrokBotVaultCardResponse", () => [{
    no: 1,
    name: "credential",
    kind: "message",
    T: GrokBotVaultCredential
  }]),
  ListGrokBotVaultCredentialsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotVaultCredentialsRequest", []),
  ListGrokBotVaultCredentialsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotVaultCredentialsResponse", () => [{
    no: 1,
    name: "credentials",
    kind: "message",
    T: GrokBotVaultCredential,
    repeated: !0
  }]),
  PutGrokBotVaultCredentialRequest = proto3.makeMessageType("aiserver.v1.PutGrokBotVaultCredentialRequest", () => [{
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
  PutGrokBotVaultCredentialResponse = proto3.makeMessageType("aiserver.v1.PutGrokBotVaultCredentialResponse", () => [{
    no: 1,
    name: "credential",
    kind: "message",
    T: GrokBotVaultCredential
  }]),
  DeleteGrokBotVaultCredentialRequest = proto3.makeMessageType("aiserver.v1.DeleteGrokBotVaultCredentialRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  DeleteGrokBotVaultCredentialResponse = proto3.makeMessageType("aiserver.v1.DeleteGrokBotVaultCredentialResponse", []),
  GrokBotEmailInbox = proto3.makeMessageType("aiserver.v1.GrokBotEmailInbox", () => [{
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
  CreateGrokBotEmailInboxRequest = proto3.makeMessageType("aiserver.v1.CreateGrokBotEmailInboxRequest", () => [{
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
  CreateGrokBotEmailInboxResponse = proto3.makeMessageType("aiserver.v1.CreateGrokBotEmailInboxResponse", () => [{
    no: 1,
    name: "inbox",
    kind: "message",
    T: GrokBotEmailInbox
  }]),
  ListGrokBotEmailInboxesRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotEmailInboxesRequest", []),
  ListGrokBotEmailInboxesResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotEmailInboxesResponse", () => [{
    no: 1,
    name: "inboxes",
    kind: "message",
    T: GrokBotEmailInbox,
    repeated: !0
  }]),
  CheckGrokBotEmailAddressAvailabilityRequest = proto3.makeMessageType("aiserver.v1.CheckGrokBotEmailAddressAvailabilityRequest", () => [{
    no: 1,
    name: "usernames",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GrokBotEmailAddressAvailabilityResult = proto3.makeMessageType("aiserver.v1.GrokBotEmailAddressAvailabilityResult", () => [{
    no: 1,
    name: "username",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "availability",
    kind: "enum",
    T: proto3.getEnumType(GrokBotEmailAddressAvailability)
  }, {
    no: 4,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  CheckGrokBotEmailAddressAvailabilityResponse = proto3.makeMessageType("aiserver.v1.CheckGrokBotEmailAddressAvailabilityResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: GrokBotEmailAddressAvailabilityResult,
    repeated: !0
  }]),
  DeleteGrokBotEmailInboxRequest = proto3.makeMessageType("aiserver.v1.DeleteGrokBotEmailInboxRequest", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  DeleteGrokBotEmailInboxResponse = proto3.makeMessageType("aiserver.v1.DeleteGrokBotEmailInboxResponse", []),
  SendGrokBotEmailRequest = proto3.makeMessageType("aiserver.v1.SendGrokBotEmailRequest", () => [{
    no: 1,
    name: "from_inbox_email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "to",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "cc",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "bcc",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "subject",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "text_body",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "html_body",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "in_reply_to_message_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "from_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "reply_to",
    kind: "message",
    T: GrokBotEmailAddress,
    repeated: !0
  }, {
    no: 11,
    name: "unsolicited",
    kind: "scalar",
    T: 8
  }]),
  SendGrokBotEmailResponse = proto3.makeMessageType("aiserver.v1.SendGrokBotEmailResponse", () => [{
    no: 1,
    name: "message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "thread_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "provider_message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "suppressed_recipients",
    kind: "message",
    T: GrokBotEmailSuppressedRecipient,
    repeated: !0
  }]),
  GrokBotEmailSuppressedRecipient = proto3.makeMessageType("aiserver.v1.GrokBotEmailSuppressedRecipient", () => [{
    no: 1,
    name: "address",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(GrokBotEmailSuppressionReason)
  }]),
  GrokBotEmailAddress = proto3.makeMessageType("aiserver.v1.GrokBotEmailAddress", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  SearchGrokBotEmailThreadsRequest = proto3.makeMessageType("aiserver.v1.SearchGrokBotEmailThreadsRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "inbox_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "from_address",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "after_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "before_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 6,
    name: "limit",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(GrokBotEmailSearchMode)
  }]),
  GrokBotEmailMatchingMessage = proto3.makeMessageType("aiserver.v1.GrokBotEmailMatchingMessage", () => [{
    no: 1,
    name: "message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "from",
    kind: "message",
    T: GrokBotEmailAddress
  }, {
    no: 3,
    name: "occurred_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "direction",
    kind: "enum",
    T: proto3.getEnumType(GrokBotEmailDirection)
  }, {
    no: 5,
    name: "snippet",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GrokBotEmailThreadSummary = proto3.makeMessageType("aiserver.v1.GrokBotEmailThreadSummary", () => [{
    no: 1,
    name: "thread_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "subject",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "last_message_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "participants",
    kind: "message",
    T: GrokBotEmailAddress,
    repeated: !0
  }, {
    no: 6,
    name: "matching_messages",
    kind: "message",
    T: GrokBotEmailMatchingMessage,
    repeated: !0
  }]),
  SearchGrokBotEmailThreadsResponse = proto3.makeMessageType("aiserver.v1.SearchGrokBotEmailThreadsResponse", () => [{
    no: 1,
    name: "threads",
    kind: "message",
    T: GrokBotEmailThreadSummary,
    repeated: !0
  }])