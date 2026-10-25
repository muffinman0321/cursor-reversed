var amy = S.makeMessageType("aiserver.v1.PreflightPairReleaseRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  cmy = S.makeMessageType("aiserver.v1.PreflightPairReleaseResponse", () => [{
    no: 1,
    name: "preflight",
    kind: "message",
    T: hmy,
    oneof: "outcome"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: F7p,
    oneof: "outcome"
  }]),
  lmy = S.makeMessageType("aiserver.v1.ApplyPairReleaseRequest", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "operator_email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }]),
  umy = S.makeMessageType("aiserver.v1.ApplyPairReleaseResponse", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: pmy,
    oneof: "outcome"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: F7p,
    oneof: "outcome"
  }]),
  F7p = S.makeMessageType("aiserver.v1.SuperGrokPairReleaseError", () => [{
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
  B7p = S.makeMessageType("aiserver.v1.SuperGrokRelinkHistory", () => [{
    no: 1,
    name: "xai_subject",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "identity_join_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "live_identity_join_exists",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "anytool_release_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "grok_account_link_total_rows",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "grok_account_link_granted_rows",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "grok_account_link_revoked_rows",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "high_activity",
    kind: "scalar",
    T: 8
  }]),
  dmy = S.makeMessageType("aiserver.v1.SuperGrokPairReleaseGrokAccountLink", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "grok_sub",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "grant_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "granted_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "revoked_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  hmy = S.makeMessageType("aiserver.v1.SuperGrokPairReleasePreflight", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "xai_subject",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "account_deleted",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "live_user_row_exists",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "identitydb_pair_xai_subject",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "grok_account_link",
    kind: "message",
    T: dmy
  }, {
    no: 7,
    name: "relink_history",
    kind: "message",
    T: B7p
  }, {
    no: 8,
    name: "can_release",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "refuse_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "refuse_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  pmy = S.makeMessageType("aiserver.v1.SuperGrokPairReleaseResult", () => [{
    no: 1,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "xai_subject",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "identity_join_outcome",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "grok_account_link_outcome",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "relink_history",
    kind: "message",
    T: B7p
  }, {
    no: 7,
    name: "operator_email",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "audit_recorded",
    kind: "scalar",
    T: 8
  }]);
yi();
var mmy = {
  typeName: "aiserver.v1.SuperGrokPairReleaseService",
  methods: {
    preflightPairRelease: {
      name: "PreflightPairRelease",
      I: amy,
      O: cmy,
      kind: se.Unary
    },
    applyPairRelease: {
      name: "ApplyPairRelease",
      I: lmy,
      O: umy,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var gmy = S.makeMessageType("aiserver.v1.GetTeamCreditsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  fmy = S.makeMessageType("aiserver.v1.GetTeamCreditsResponse", () => [{
    no: 1,
    name: "credit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "is_override",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "is_expired",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "config_credit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "used_dollars",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  vmy = S.makeMessageType("aiserver.v1.SetTeamCreditsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "credit_dollars",
    kind: "scalar",
    T: 5
  }]),
  _my = S.makeMessageType("aiserver.v1.SetTeamCreditsResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  bmy = S.makeMessageType("aiserver.v1.ClearTeamCreditsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ymy = S.makeMessageType("aiserver.v1.ClearTeamCreditsResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]);
yi();
var Smy = {
  typeName: "aiserver.v1.TeamCreditsService",
  methods: {
    getTeamCredits: {
      name: "GetTeamCredits",
      I: gmy,
      O: fmy,
      kind: se.Unary
    },
    setTeamCredits: {
      name: "SetTeamCredits",
      I: vmy,
      O: _my,
      kind: se.Unary
    },
    clearTeamCredits: {
      name: "ClearTeamCredits",
      I: bmy,
      O: ymy,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var kmy = S.makeEnum("aiserver.v1.ChatRequestEventType", [{
    no: 0,
    name: "CHAT_REQUEST_EVENT_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CHAT_REQUEST_EVENT_TYPE_REQUEST_START",
    localName: "REQUEST_START"
  }, {
    no: 2,
    name: "CHAT_REQUEST_EVENT_TYPE_MODEL_PROVIDER_REQUEST_START",
    localName: "MODEL_PROVIDER_REQUEST_START"
  }, {
    no: 3,
    name: "CHAT_REQUEST_EVENT_TYPE_START_STREAMING",
    localName: "START_STREAMING"
  }, {
    no: 4,
    name: "CHAT_REQUEST_EVENT_TYPE_END_STREAMING",
    localName: "END_STREAMING"
  }, {
    no: 5,
    name: "CHAT_REQUEST_EVENT_TYPE_TOOL_CALL_START",
    localName: "TOOL_CALL_START"
  }, {
    no: 6,
    name: "CHAT_REQUEST_EVENT_TYPE_TOOL_CALL_END",
    localName: "TOOL_CALL_END"
  }, {
    no: 8,
    name: "CHAT_REQUEST_EVENT_TYPE_TOOL_CALL_STREAM_FINISHED",
    localName: "TOOL_CALL_STREAM_FINISHED"
  }, {
    no: 7,
    name: "CHAT_REQUEST_EVENT_TYPE_REQUEST_END",
    localName: "REQUEST_END"
  }, {
    no: 9,
    name: "CHAT_REQUEST_EVENT_TYPE_PARALLEL_TOOL_CALL_START",
    localName: "PARALLEL_TOOL_CALL_START"
  }, {
    no: 10,
    name: "CHAT_REQUEST_EVENT_TYPE_PARALLEL_TOOL_CALL_END",
    localName: "PARALLEL_TOOL_CALL_END"
  }, {
    no: 11,
    name: "CHAT_REQUEST_EVENT_TYPE_STREAM_STATE_CHANGE",
    localName: "STREAM_STATE_CHANGE"
  }]),
  wmy = S.makeMessageType("aiserver.v1.SubmitChatRequestEventsV2Request", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "events",
    kind: "message",
    T: Tmy,
    repeated: !0
  }, {
    no: 3,
    name: "client_version",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "client_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "platform_tags",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 6,
    name: "window_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Cmy = S.makeMessageType("aiserver.v1.SubmitChatRequestEventsV2Response", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "events_processed",
    kind: "scalar",
    T: 5
  }]),
  Tmy = S.makeMessageType("aiserver.v1.ChatRequestTelemetryEventV2", () => [{
    no: 1,
    name: "server_timestamp",
    kind: "message",
    T: Mr
  }, {
    no: 2,
    name: "chat_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "event_type",
    kind: "enum",
    T: S.getEnumType(kmy)
  }, {
    no: 4,
    name: "is_first_model_response",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "is_last_response",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "tool_call_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "tool_call_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "output_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "elapsed_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 10,
    name: "sequence_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 11,
    name: "metadata",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 12,
    name: "actual_model_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "dsv3_deployment_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "requested_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "output_chars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 17,
    name: "is_new_agent_loop",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 18,
    name: "input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 19,
    name: "cached_read_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 20,
    name: "parallel_tool_call_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 21,
    name: "region",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 22,
    name: "user_location",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 23,
    name: "is_dev",
    kind: "scalar",
    T: 8,
    opt: !0
  }]);
yi();
var Emy = {
  typeName: "aiserver.v1.ChatRequestEventV2Service",
  methods: {
    submitChatRequestEventsV2: {
      name: "SubmitChatRequestEventsV2",
      I: wmy,
      O: Cmy,
      kind: se.Unary
    }
  }
};
I(), I(), yi(), $u(), $I();