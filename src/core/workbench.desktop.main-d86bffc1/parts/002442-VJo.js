VJo = S.makeMessageType("aiserver.v1.GrokBotTranscriptEntry", () => [{
    no: 1,
    name: "seq",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "entry_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 12,
    opt: !0
  }, {
    no: 4,
    name: "blob_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "updated_seq",
    kind: "scalar",
    T: 4
  }, {
    no: 6,
    name: "entry_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "body_omitted",
    kind: "scalar",
    T: 8
  }]),
  _8p = S.makeMessageType("aiserver.v1.GrokBotTranscriptEntryDelete", () => [{
    no: 1,
    name: "seq",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "updated_seq",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "entry_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  KZb = S.makeMessageType("aiserver.v1.GrokBotTranscriptCursor", () => [{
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
    name: "after_updated_seq",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  YZb = S.makeMessageType("aiserver.v1.WatchGrokBotTranscriptsRequest", () => [{
    no: 1,
    name: "cursors",
    kind: "message",
    T: KZb,
    repeated: !0
  }, {
    no: 2,
    name: "include_unlisted_agents",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "inline_body_max_bytes",
    kind: "scalar",
    T: 13
  }]),
  XZb = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchConnected", () => [{
    no: 1,
    name: "stream_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "server_time_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "absolute_lifetime_ms",
    kind: "scalar",
    T: 3
  }]),
  ZZb = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchRows", () => [{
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
    name: "replay",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  QZb = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchCleared", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_generation",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  JZb = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchCursorTooOld", () => [{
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
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  eQb = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchHeartbeat", () => [{
    no: 1,
    name: "server_time_ms",
    kind: "scalar",
    T: 3
  }]),
  tQb = S.makeMessageType("aiserver.v1.GrokBotAgentLiveActivity", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "detail",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "target",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "call_id",
    kind: "scalar",
    T: 9
  }]),
  nQb = S.makeMessageType("aiserver.v1.GrokBotAgentAwaitingState", () => [{
    no: 1,
    name: "tab_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "since_ms",
    kind: "scalar",
    T: 3
  }]),
  b8p = S.makeMessageType("aiserver.v1.GrokBotAgentLiveState", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_running",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "is_composing_message",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_retrying",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "activity",
    kind: "message",
    T: tQb,
    opt: !0
  }, {
    no: 6,
    name: "awaiting",
    kind: "message",
    T: nQb,
    opt: !0
  }, {
    no: 7,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "stale_after_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "box_handoff_request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "box_handoff_instruction",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "active_group_member_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "has_running_subagents",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "surface_task_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  qJo = S.makeMessageType("aiserver.v1.GrokBotAgentClientState", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "last_viewed_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 3,
    name: "unread_count",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "last_activity_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "last_entry_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "last_entry_kind",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "last_message_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "last_message_preview",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "notifications_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "notify_on_updates_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "hidden_from_sidebar",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 13,
    name: "last_entry_preview",
    kind: "message",
    T: iQb,
    opt: !0
  }, {
    no: 14,
    name: "last_message_task_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  iQb = S.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview", () => [{
    no: 1,
    name: "text",
    kind: "message",
    T: rQb,
    oneof: "preview"
  }, {
    no: 2,
    name: "sent_agent_message",
    kind: "message",
    T: y8p,
    oneof: "preview"
  }, {
    no: 3,
    name: "received_agent_message",
    kind: "message",
    T: y8p,
    oneof: "preview"
  }, {
    no: 4,
    name: "attachments",
    kind: "message",
    T: oQb,
    oneof: "preview"
  }, {
    no: 5,
    name: "link",
    kind: "message",
    T: aQb,
    oneof: "preview"
  }, {
    no: 6,
    name: "widget_prompt",
    kind: "message",
    T: cQb,
    oneof: "preview"
  }, {
    no: 7,
    name: "widget_answered",
    kind: "message",
    T: lQb,
    oneof: "preview"
  }, {
    no: 8,
    name: "widget_options",
    kind: "message",
    T: uQb,
    oneof: "preview"
  }]),
  rQb = S.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.Text", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "copy_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "GrokBotAgentEntryPreview_Text"
  }),
  y8p = S.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.AgentMessage", () => [{
    no: 1,
    name: "peer_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "GrokBotAgentEntryPreview_AgentMessage"
  }),
  sQb = S.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.AttachmentKindCount", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "count",
    kind: "scalar",
    T: 13
  }], {
    localName: "GrokBotAgentEntryPreview_AttachmentKindCount"
  }),
  oQb = S.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.Attachments", () => [{
    no: 1,
    name: "count",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "kinds",
    kind: "message",
    T: sQb,
    repeated: !0
  }], {
    localName: "GrokBotAgentEntryPreview_Attachments"
  }),
  aQb = S.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.Link", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }], {
    localName: "GrokBotAgentEntryPreview_Link"
  }),
  cQb = S.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.WidgetPrompt", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }], {
    localName: "GrokBotAgentEntryPreview_WidgetPrompt"
  }),
  lQb = S.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.WidgetAnswered", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "answer",
    kind: "scalar",
    T: 9
  }], {
    localName: "GrokBotAgentEntryPreview_WidgetAnswered"
  }),
  uQb = S.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.WidgetOptions", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "options",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "GrokBotAgentEntryPreview_WidgetOptions"
  }),
  dQb = S.makeMessageType("aiserver.v1.GrokBotAgentSession", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(BYb)
  }, {
    no: 4,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "last_activity_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  hQb = S.makeMessageType("aiserver.v1.ListGrokBotAgentSessionsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  pQb = S.makeMessageType("aiserver.v1.ListGrokBotAgentSessionsResponse", () => [{
    no: 1,
    name: "sessions",
    kind: "message",
    T: dQb,
    repeated: !0
  }]),
  mQb = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchAgentState", () => [{
    no: 1,
    name: "live",
    kind: "message",
    T: b8p,
    repeated: !0
  }, {
    no: 2,
    name: "snapshot",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "client",
    kind: "message",
    T: qJo,
    repeated: !0
  }]),
  gQb = S.makeMessageType("aiserver.v1.SetGrokBotAgentClientStateRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mark_read",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "mark_unread",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "notifications_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "notify_on_updates_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "hidden_from_sidebar",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  fQb = S.makeMessageType("aiserver.v1.SetGrokBotAgentClientStateResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: qJo
  }]),
  vQb = S.makeMessageType("aiserver.v1.ListGrokBotAgentStatusesRequest", () => [{
    no: 1,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  _Qb = S.makeMessageType("aiserver.v1.GrokBotAgentStatus", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "live",
    kind: "message",
    T: b8p,
    opt: !0
  }, {
    no: 3,
    name: "client",
    kind: "message",
    T: qJo,
    opt: !0
  }, {
    no: 4,
    name: "is_running",
    kind: "scalar",
    T: 8
  }]),
  bQb = S.makeMessageType("aiserver.v1.ListGrokBotAgentStatusesResponse", () => [{
    no: 1,
    name: "statuses",
    kind: "message",
    T: _Qb,
    repeated: !0
  }]),
  yQb = S.makeMessageType("aiserver.v1.ReadGrokBotAgentAttachmentChunkRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "offset",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "length",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SQb = S.makeMessageType("aiserver.v1.ReadGrokBotAgentAttachmentChunkResponse", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "total_size",
    kind: "scalar",
    T: 3
  }]),
  kQb = S.makeMessageType("aiserver.v1.ResolveGrokBotAttachmentReadsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  wQb = S.makeMessageType("aiserver.v1.GrokBotAttachmentRead", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(UYb)
  }, {
    no: 3,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "content_type",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  CQb = S.makeMessageType("aiserver.v1.ResolveGrokBotAttachmentReadsResponse", () => [{
    no: 1,
    name: "reads",
    kind: "message",
    T: wQb,
    repeated: !0
  }]),
  TQb = S.makeMessageType("aiserver.v1.ReadGrokBotGroupChatDocumentRequest", () => [{
    no: 1,
    name: "group_chat_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "document_id",
    kind: "scalar",
    T: 9
  }]),
  EQb = S.makeMessageType("aiserver.v1.GrokBotGroupChatDocumentAssetUrl", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  IQb = S.makeMessageType("aiserver.v1.ReadGrokBotGroupChatDocumentResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "assets",
    kind: "message",
    T: EQb,
    repeated: !0
  }]),
  xQb = S.makeMessageType("aiserver.v1.ReadGrokBotGroupChatCanvasRequest", () => [{
    no: 1,
    name: "group_chat_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }]),
  AQb = S.makeMessageType("aiserver.v1.ReadGrokBotGroupChatCanvasResponse", () => [{
    no: 1,
    name: "render_bundle_gzip",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "data_json",
    kind: "scalar",
    T: 12,
    opt: !0
  }]),
  RQb = S.makeMessageType("aiserver.v1.ReadGrokBotMcpAppDocumentRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }]),
  MQb = S.makeMessageType("aiserver.v1.ReadGrokBotMcpAppDocumentResponse", () => [{
    no: 1,
    name: "html",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "meta_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DQb = S.makeMessageType("aiserver.v1.UploadGrokBotAgentAttachmentChunkRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "upload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "file_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "offset",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "total_size",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 7,
    name: "sha256_hex",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  PQb = S.makeMessageType("aiserver.v1.UploadGrokBotAgentAttachmentChunkResponse", () => [{
    no: 1,
    name: "received_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  zJo = S.makeMessageType("aiserver.v1.GrokBotAttachmentUploadRequestTarget", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "headers",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  LQb = S.makeMessageType("aiserver.v1.BeginGrokBotAttachmentUploadRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "file_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "supports_store_attachment_refs",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "supports_multipart",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "sha256_hex",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  NQb = S.makeMessageType("aiserver.v1.BeginGrokBotAttachmentUploadResponse", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: S.getEnumType($Yb)
  }, {
    no: 2,
    name: "use_box_reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "refusal",
    kind: "enum",
    T: S.getEnumType(WJo)
  }, {
    no: 4,
    name: "limit_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "upload_token",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "session_expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "put",
    kind: "message",
    T: zJo
  }, {
    no: 8,
    name: "part_size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "part_count",
    kind: "scalar",
    T: 13
  }]),
  OQb = S.makeMessageType("aiserver.v1.GrokBotAttachmentUploadPartChecksum", () => [{
    no: 1,
    name: "part_number",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "checksum_sha256",
    kind: "scalar",
    T: 12
  }]),
  FQb = S.makeMessageType("aiserver.v1.GrokBotAttachmentUploadPart", () => [{
    no: 1,
    name: "part_number",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "offset_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "target",
    kind: "message",
    T: zJo
  }]),
  BQb = S.makeMessageType("aiserver.v1.PresignGrokBotAttachmentUploadPartsRequest", () => [{
    no: 1,
    name: "upload_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: OQb,
    repeated: !0
  }]),
  UQb = S.makeMessageType("aiserver.v1.PresignGrokBotAttachmentUploadPartsResponse", () => [{
    no: 1,
    name: "refusal",
    kind: "enum",
    T: S.getEnumType(WJo)
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: FQb,
    repeated: !0
  }, {
    no: 3,
    name: "put",
    kind: "message",
    T: zJo
  }]),
  $Qb = S.makeMessageType("aiserver.v1.CompleteGrokBotAttachmentUploadRequest", () => [{
    no: 1,
    name: "upload_token",
    kind: "scalar",
    T: 9
  }]),
  HQb = S.makeMessageType("aiserver.v1.CompleteGrokBotAttachmentUploadResponse", () => [{
    no: 1,
    name: "refusal",
    kind: "enum",
    T: S.getEnumType(WJo)
  }, {
    no: 2,
    name: "limit_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "alias",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "file_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "content_type",
    kind: "scalar",
    T: 9
  }]),
  WQb = S.makeMessageType("aiserver.v1.AbortGrokBotAttachmentUploadRequest", () => [{
    no: 1,
    name: "upload_token",
    kind: "scalar",
    T: 9
  }]),
  GQb = S.makeMessageType("aiserver.v1.AbortGrokBotAttachmentUploadResponse", []),
  jQb = S.makeMessageType("aiserver.v1.GrokBotComputerAction", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "x",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "y",
    kind: "scalar",
    T: 1
  }, {
    no: 5,
    name: "button",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "count",
    kind: "scalar",
    T: 13
  }, {
    no: 7,
    name: "at_ms",
    kind: "scalar",
    T: 3
  }]),
  VQb = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchComputerActions", () => [{
    no: 1,
    name: "actions",
    kind: "message",
    T: jQb,
    repeated: !0
  }]),
  qQb = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchAgentStateChanged", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "families",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "changed_at_ms",
    kind: "scalar",
    T: 3
  }]),
  zQb = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchTurnFailed", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "turn_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "code",
    kind: "enum",
    T: S.getEnumType(HYb)
  }, {
    no: 5,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "failed_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "error_details",
    kind: "message",
    T: Mb,
    opt: !0
  }, {
    no: 8,
    name: "account",
    kind: "enum",
    T: S.getEnumType(WYb)
  }]),
  KQb = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchRosterChanged", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(GYb)
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "changed_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "agent",
    kind: "message",
    T: bQ,
    opt: !0
  }, {
    no: 5,
    name: "changed_fields",
    kind: "enum",
    T: S.getEnumType(jYb),
    repeated: !0
  }]),
  YQb = S.makeMessageType("aiserver.v1.ReportGrokBotClientPresenceRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "viewing",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "surface",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "trigger",
    kind: "enum",
    T: S.getEnumType(VYb)
  }, {
    no: 5,
    name: "intent",
    kind: "enum",
    T: S.getEnumType(qYb),
    opt: !0
  }]),
  XQb = S.makeMessageType("aiserver.v1.ReportGrokBotClientPresenceResponse", () => [{
    no: 1,
    name: "presence_ttl_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "intent_action",
    kind: "enum",
    T: S.getEnumType(zYb),
    opt: !0
  }, {
    no: 3,
    name: "intent_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ZQb = S.makeMessageType("aiserver.v1.ReportGrokBotDesktopActivityRequest", () => [{
    no: 1,
    name: "install_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "active",
    kind: "scalar",
    T: 8
  }]),
  QQb = S.makeMessageType("aiserver.v1.ReportGrokBotDesktopActivityResponse", () => [{
    no: 1,
    name: "lease_ms",
    kind: "scalar",
    T: 3
  }]),
  JQb = S.makeMessageType("aiserver.v1.ReportGrokBotNotificationPermissionRequest", () => [{
    no: 1,
    name: "platform",
    kind: "enum",
    T: S.getEnumType(KYb)
  }, {
    no: 2,
    name: "device_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "os_permission",
    kind: "enum",
    T: S.getEnumType(YYb)
  }, {
    no: 4,
    name: "os_setting",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "alert_setting",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "can_ask_again",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "in_app_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  eJb = S.makeMessageType("aiserver.v1.ReportGrokBotNotificationPermissionResponse", []),
  tJb = S.makeMessageType("aiserver.v1.GrokBotBoxState", () => [{
    no: 1,
    name: "run_state",
    kind: "enum",
    T: S.getEnumType(LJo)
  }, {
    no: 2,
    name: "recreate_in_flight",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "image_update_available",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "host_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "host_update_available",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "disk_pressure",
    kind: "enum",
    T: S.getEnumType(a8p)
  }, {
    no: 7,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }]),
  nJb = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchBoxState", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: tJb
  }, {
    no: 2,
    name: "snapshot",
    kind: "scalar",
    T: 8
  }]),
  iJb = S.makeMessageType("aiserver.v1.GrokBotTranscriptWatchPageTitleChanged", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "canvas_id",
    kind: "scalar",
    T: 9,
    oneof: "page"
  }, {
    no: 3,
    name: "document_id",
    kind: "scalar",
    T: 9,
    oneof: "page"
  }, {
    no: 4,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "changed_at_ms",
    kind: "scalar",
    T: 3
  }]),
  rJb = S.makeMessageType("aiserver.v1.ReportSandBoxHostStateRequest", () => [{
    no: 1,
    name: "disk_pressure",
    kind: "enum",
    T: S.getEnumType(a8p),
    opt: !0
  }, {
    no: 2,
    name: "host_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "host_update_available",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  sJb = S.makeMessageType("aiserver.v1.ReportSandBoxHostStateResponse", []),
  oJb = S.makeMessageType("aiserver.v1.ListGrokBotAgentAutomationsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "time_zone",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  uGn = S.makeMessageType("aiserver.v1.GrokBotAgentAutomation", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "record_json",
    kind: "scalar",
    T: 9
  }]),
  aJb = S.makeMessageType("aiserver.v1.ListGrokBotAgentAutomationsResponse", () => [{
    no: 1,
    name: "automations",
    kind: "message",
    T: uGn,
    repeated: !0
  }]),
  cJb = S.makeMessageType("aiserver.v1.ListGrokBotAccountAutomationsRequest", () => [{
    no: 1,
    name: "time_zone",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  lJb = S.makeMessageType("aiserver.v1.GrokBotAccountAutomationGroup", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "automations",
    kind: "message",
    T: uGn,
    repeated: !0
  }, {
    no: 3,
    name: "unavailable",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "read_individually",
    kind: "scalar",
    T: 8
  }]),
  uJb = S.makeMessageType("aiserver.v1.ListGrokBotAccountAutomationsResponse", () => [{
    no: 1,
    name: "agents",
    kind: "message",
    T: lJb,
    repeated: !0
  }]),
  gbr = S.makeMessageType("aiserver.v1.GrokBotAgentTask", () => [{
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
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "unread_entry_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "unread_preview",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "unread_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 9,
    name: "pinned_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  dJb = S.makeMessageType("aiserver.v1.ListGrokBotAgentTasksRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "include_recently_done",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  hJb = S.makeMessageType("aiserver.v1.ListGrokBotAgentTasksResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: gbr,
    repeated: !0
  }]),
  pJb = S.makeMessageType("aiserver.v1.GrokBotRunningSubagent", () => [{
    no: 1,
    name: "subagent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "subagent_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "started_at_ms",
    kind: "scalar",
    T: 3
  }]),
  mJb = S.makeMessageType("aiserver.v1.ListGrokBotSubagentsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  gJb = S.makeMessageType("aiserver.v1.ListGrokBotSubagentsResponse", () => [{
    no: 1,
    name: "subagents",
    kind: "message",
    T: pJb,
    repeated: !0
  }]),
  fJb = S.makeMessageType("aiserver.v1.MarkGrokBotAgentTaskDoneRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "task_id",
    kind: "scalar",
    T: 9
  }]),
  vJb = S.makeMessageType("aiserver.v1.MarkGrokBotAgentTaskDoneResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: gbr,
    repeated: !0
  }]),
  _Jb = S.makeMessageType("aiserver.v1.MarkGrokBotAgentTaskReadRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "task_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }]),
  bJb = S.makeMessageType("aiserver.v1.MarkGrokBotAgentTaskReadResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: gbr,
    repeated: !0
  }]),
  yJb = S.makeMessageType("aiserver.v1.SetGrokBotAgentTaskPinnedRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "task_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pinned",
    kind: "scalar",
    T: 8
  }]),
  SJb = S.makeMessageType("aiserver.v1.SetGrokBotAgentTaskPinnedResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: gbr,
    repeated: !0
  }]),
  kJb = S.makeMessageType("aiserver.v1.ListGrokBotAgentTodosRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  wJb = S.makeMessageType("aiserver.v1.ListGrokBotAgentTodosResponse", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: mbe,
    repeated: !0
  }]),
  CJb = S.makeMessageType("aiserver.v1.ListGrokBotLibraryDocsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  TJb = S.makeMessageType("aiserver.v1.GrokBotLibraryDoc", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "external_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "created_by_bot",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "last_action",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "first_touched_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "last_touched_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "kind",
    kind: "scalar",
    T: 9
  }]),
  EJb = S.makeMessageType("aiserver.v1.ListGrokBotLibraryDocsResponse", () => [{
    no: 1,
    name: "docs",
    kind: "message",
    T: TJb,
    repeated: !0
  }]),
  fbr = S.makeMessageType("aiserver.v1.GrokBotTask", () => [{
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
    name: "state",
    kind: "enum",
    T: S.getEnumType(XYb)
  }, {
    no: 4,
    name: "note",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "done_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "seen_done_at_ms",
    kind: "scalar",
    T: 3
  }]),
  IJb = S.makeMessageType("aiserver.v1.GrokBotTaskListMessage", () => [{
    no: 1,
    name: "is_user",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  xJb = S.makeMessageType("aiserver.v1.GrokBotTaskListFinishedWork", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_failed",
    kind: "scalar",
    T: 8
  }]),
  AJb = S.makeMessageType("aiserver.v1.KeepGrokBotTaskListRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "messages",
    kind: "message",
    T: IJb,
    repeated: !0
  }, {
    no: 3,
    name: "is_awaiting_user",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "has_background_work",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "turn_end",
    kind: "enum",
    T: S.getEnumType(ZYb)
  }, {
    no: 6,
    name: "finished_work",
    kind: "message",
    T: xJb,
    repeated: !0
  }]),
  RJb = S.makeMessageType("aiserver.v1.KeepGrokBotTaskListResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: fbr,
    repeated: !0
  }]),
  MJb = S.makeMessageType("aiserver.v1.ListGrokBotTasksRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  DJb = S.makeMessageType("aiserver.v1.ListGrokBotTasksResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: fbr,
    repeated: !0
  }]),
  PJb = S.makeMessageType("aiserver.v1.DismissGrokBotTaskRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "task_id",
    kind: "scalar",
    T: 9
  }]),
  LJb = S.makeMessageType("aiserver.v1.DismissGrokBotTaskResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: fbr,
    repeated: !0
  }]),
  NJb = S.makeMessageType("aiserver.v1.MarkGrokBotTasksSeenRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "task_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  OJb = S.makeMessageType("aiserver.v1.MarkGrokBotTasksSeenResponse", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: fbr,
    repeated: !0
  }]),
  FJb = S.makeMessageType("aiserver.v1.SetGrokBotAgentAutomationEnabledRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "time_zone",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  BJb = S.makeMessageType("aiserver.v1.SetGrokBotAgentAutomationEnabledResponse", () => [{
    no: 1,
    name: "automations",
    kind: "message",
    T: uGn,
    repeated: !0
  }]),
  UJb = S.makeMessageType("aiserver.v1.DeleteGrokBotAgentAutomationRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "time_zone",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $Jb = S.makeMessageType("aiserver.v1.DeleteGrokBotAgentAutomationResponse", () => [{
    no: 1,
    name: "automations",
    kind: "message",
    T: uGn,
    repeated: !0
  }]),
  HJb = S.makeMessageType("aiserver.v1.ListGrokBotAgentSkillsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }])