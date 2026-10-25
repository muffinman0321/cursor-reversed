T(), T();
var ble = t.makeMessageType("aiserver.v1.RemoteAgentHostFrame", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "method",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 4,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(Z8a)
  }, {
    no: 5,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  Z8a = t.makeEnum("aiserver.v1.RemoteAgentHostFrame.Kind", [{
    no: 0,
    name: "KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KIND_REQUEST",
    localName: "REQUEST"
  }, {
    no: 2,
    name: "KIND_RESPONSE",
    localName: "RESPONSE"
  }, {
    no: 3,
    name: "KIND_ERROR",
    localName: "ERROR"
  }]);
T();
var Dle = t.makeEnum("aiserver.v1.RemoteAgentHostControllerMethod", [{
    no: 0,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_LIST_SESSIONS",
    localName: "LIST_SESSIONS"
  }, {
    no: 2,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_WATCH_SESSIONS",
    localName: "WATCH_SESSIONS"
  }, {
    no: 3,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_ATTACH_SESSION",
    localName: "ATTACH_SESSION"
  }, {
    no: 4,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_GET_SESSION_BLOBS",
    localName: "GET_SESSION_BLOBS"
  }, {
    no: 5,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_SEND_MESSAGE",
    localName: "SEND_MESSAGE"
  }, {
    no: 6,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_INTERRUPT_TURN",
    localName: "INTERRUPT_TURN"
  }, {
    no: 7,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_CANCEL_QUEUED_TURN",
    localName: "CANCEL_QUEUED_TURN"
  }, {
    no: 8,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_CREATE_SESSION",
    localName: "CREATE_SESSION"
  }, {
    no: 9,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_RESPOND_TO_INTERACTION",
    localName: "RESPOND_TO_INTERACTION"
  }, {
    no: 10,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_LIST_WORKSPACES",
    localName: "LIST_WORKSPACES"
  }, {
    no: 12,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_SEND_ACTION",
    localName: "SEND_ACTION"
  }, {
    no: 13,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_READ_FILE",
    localName: "READ_FILE"
  }, {
    no: 14,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_LIST_SKILLS",
    localName: "LIST_SKILLS"
  }, {
    no: 15,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_REORDER_QUEUED_TURNS",
    localName: "REORDER_QUEUED_TURNS"
  }, {
    no: 16,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_EDIT_QUEUED_TURN",
    localName: "EDIT_QUEUED_TURN"
  }]),
  eqa = t.makeEnum("aiserver.v1.RemoteAgentHostTargetPresence", [{
    no: 0,
    name: "REMOTE_AGENT_HOST_TARGET_PRESENCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REMOTE_AGENT_HOST_TARGET_PRESENCE_ONLINE",
    localName: "ONLINE"
  }, {
    no: 2,
    name: "REMOTE_AGENT_HOST_TARGET_PRESENCE_OFFLINE",
    localName: "OFFLINE"
  }]),
  nqa = t.makeEnum("aiserver.v1.RemoteAgentHostControllerPairing", [{
    no: 0,
    name: "REMOTE_AGENT_HOST_CONTROLLER_PAIRING_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REMOTE_AGENT_HOST_CONTROLLER_PAIRING_PAIRED",
    localName: "PAIRED"
  }, {
    no: 2,
    name: "REMOTE_AGENT_HOST_CONTROLLER_PAIRING_PENDING",
    localName: "PENDING"
  }, {
    no: 3,
    name: "REMOTE_AGENT_HOST_CONTROLLER_PAIRING_UNPAIRED",
    localName: "UNPAIRED"
  }, {
    no: 4,
    name: "REMOTE_AGENT_HOST_CONTROLLER_PAIRING_REVOKED",
    localName: "REVOKED"
  }]),
  aqa = t.makeEnum("aiserver.v1.RemoteControlV2RegistrationState", [{
    no: 0,
    name: "REMOTE_CONTROL_V2_REGISTRATION_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REMOTE_CONTROL_V2_REGISTRATION_STATE_NOT_ENROLLED",
    localName: "NOT_ENROLLED"
  }, {
    no: 2,
    name: "REMOTE_CONTROL_V2_REGISTRATION_STATE_ENABLED",
    localName: "ENABLED"
  }, {
    no: 3,
    name: "REMOTE_CONTROL_V2_REGISTRATION_STATE_DISABLED",
    localName: "DISABLED"
  }]),
  tqa = t.makeEnum("aiserver.v1.RemoteControlV2RegistrationReason", [{
    no: 0,
    name: "REMOTE_CONTROL_V2_REGISTRATION_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REMOTE_CONTROL_V2_REGISTRATION_REASON_MANUAL",
    localName: "MANUAL"
  }, {
    no: 2,
    name: "REMOTE_CONTROL_V2_REGISTRATION_REASON_AUTOMATIC",
    localName: "AUTOMATIC"
  }]),
  Ule = t.makeEnum("aiserver.v1.ControllerTrustStatus", [{
    no: 0,
    name: "CONTROLLER_TRUST_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CONTROLLER_TRUST_STATUS_PENDING",
    localName: "PENDING"
  }, {
    no: 2,
    name: "CONTROLLER_TRUST_STATUS_TRUSTED",
    localName: "TRUSTED"
  }, {
    no: 3,
    name: "CONTROLLER_TRUST_STATUS_REVOKED",
    localName: "REVOKED"
  }, {
    no: 4,
    name: "CONTROLLER_TRUST_STATUS_REJECTED",
    localName: "REJECTED"
  }, {
    no: 5,
    name: "CONTROLLER_TRUST_STATUS_NONE",
    localName: "NONE"
  }]),
  rqa = t.makeMessageType("aiserver.v1.GetRemoteControlV2UserSettingsRequest", []),
  sqa = t.makeMessageType("aiserver.v1.GetRemoteControlV2UserSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: Dw
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: bw
  }]),
  oqa = t.makeMessageType("aiserver.v1.UpdateRemoteControlV2UserSettingsRequest", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: Dw
  }]),
  iqa = t.makeMessageType("aiserver.v1.UpdateRemoteControlV2UserSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: Dw
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: bw
  }]),
  lqa = t.makeMessageType("aiserver.v1.CallAgentHostRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "method",
    kind: "enum",
    T: t.getEnumType(Dle)
  }, {
    no: 3,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  mqa = t.makeMessageType("aiserver.v1.CallAgentHostResponse", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  cqa = t.makeMessageType("aiserver.v1.StreamAgentHostRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "method",
    kind: "enum",
    T: t.getEnumType(Dle)
  }, {
    no: 3,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  dqa = t.makeMessageType("aiserver.v1.StreamAgentHostResponse", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "keepalive",
    kind: "scalar",
    T: 8
  }]),
  wle = t.makeMessageType("aiserver.v1.SharedRemoteAgentHostTarget", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "agent_host_version",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "presence",
    kind: "enum",
    T: t.getEnumType(eqa)
  }, {
    no: 5,
    name: "enrollment_generation",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "controller_pairing",
    kind: "enum",
    T: t.getEnumType(nqa)
  }, {
    no: 7,
    name: "reset_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  uqa = t.makeMessageType("aiserver.v1.ListSharedTargetsRequest", () => [{
    no: 1,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "controller_thumbprint",
    kind: "scalar",
    T: 9
  }]),
  pqa = t.makeMessageType("aiserver.v1.ListSharedTargetsResponse", () => [{
    no: 1,
    name: "targets",
    kind: "message",
    T: wle,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "recently_reset_targets",
    kind: "message",
    T: wle,
    repeated: !0
  }]),
  _qa = t.makeMessageType("aiserver.v1.RevokeSharedTargetRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expected_enrollment_generation",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Tqa = t.makeMessageType("aiserver.v1.RevokeSharedTargetResponse", () => [{
    no: 1,
    name: "affected_generation",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "current_generation",
    kind: "scalar",
    T: 5
  }]),
  gqa = t.makeMessageType("aiserver.v1.GetSharedTargetRegistrationStateRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  kqa = t.makeMessageType("aiserver.v1.GetSharedTargetRegistrationStateResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: t.getEnumType(aqa)
  }, {
    no: 2,
    name: "enrollment_generation",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "has_enrollment_history",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  vqa = t.makeMessageType("aiserver.v1.EnableSharedTargetRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "agent_host_version",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "registration_reason",
    kind: "enum",
    T: t.getEnumType(tqa),
    opt: !0
  }, {
    no: 5,
    name: "public_key_jwk",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  hqa = t.makeMessageType("aiserver.v1.EnableSharedTargetResponse", () => [{
    no: 1,
    name: "enrollment_generation",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  fqa = t.makeMessageType("aiserver.v1.TrustControllerRequest", () => [{
    no: 1,
    name: "public_key_jwk",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  Eqa = t.makeMessageType("aiserver.v1.TrustControllerResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Ule)
  }, {
    no: 2,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "challenge_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "verification_code",
    kind: "scalar",
    T: 9
  }]),
  Rqa = t.makeMessageType("aiserver.v1.GetControllerTrustStatusRequest", () => [{
    no: 1,
    name: "public_key_jwk",
    kind: "scalar",
    T: 9,
    oneof: "key"
  }, {
    no: 2,
    name: "thumbprint",
    kind: "scalar",
    T: 9,
    oneof: "key"
  }, {
    no: 3,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  Sqa = t.makeMessageType("aiserver.v1.GetControllerTrustStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Ule)
  }, {
    no: 2,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "challenge_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "verification_code",
    kind: "scalar",
    T: 9
  }]),
  yqa = t.makeMessageType("aiserver.v1.ListPendingControllerApprovalsRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  Cqa = t.makeMessageType("aiserver.v1.PendingControllerApproval", () => [{
    no: 1,
    name: "challenge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "challenge",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "created_at_unix",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "verification_code",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  Iqa = t.makeMessageType("aiserver.v1.ListPendingControllerApprovalsResponse", () => [{
    no: 1,
    name: "approvals",
    kind: "message",
    T: Cqa,
    repeated: !0
  }]),
  Aqa = t.makeMessageType("aiserver.v1.ApproveControllerRequest", () => [{
    no: 1,
    name: "challenge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "signature",
    kind: "scalar",
    T: 9
  }]),
  Nqa = t.makeMessageType("aiserver.v1.ApproveControllerResponse", () => [{
    no: 1,
    name: "controller",
    kind: "message",
    T: Lle
  }]),
  Mqa = t.makeMessageType("aiserver.v1.RejectControllerRequest", () => [{
    no: 1,
    name: "challenge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "signature",
    kind: "scalar",
    T: 9
  }]),
  Oqa = t.makeMessageType("aiserver.v1.RejectControllerResponse", []),
  Lle = t.makeMessageType("aiserver.v1.TrustedController", () => [{
    no: 1,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "created_at_unix",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "last_used_at_unix",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "paired_target_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Pqa = t.makeMessageType("aiserver.v1.ListControllersRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  bqa = t.makeMessageType("aiserver.v1.ListControllersResponse", () => [{
    no: 1,
    name: "controllers",
    kind: "message",
    T: Lle,
    repeated: !0
  }]),
  Dqa = t.makeMessageType("aiserver.v1.RevokeControllerRequest", () => [{
    no: 1,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }]),
  Uqa = t.makeMessageType("aiserver.v1.RevokeControllerResponse", []),
  wqa = t.makeMessageType("aiserver.v1.UnpairControllerRequest", () => [{
    no: 1,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  Lqa = t.makeMessageType("aiserver.v1.UnpairControllerResponse", []),
  Gqa = {
    typeName: "aiserver.v1.RemoteAgentHostPresenceService",
    methods: {
      connectTarget: {
        name: "ConnectTarget",
        I: ble,
        O: ble,
        kind: c.BiDiStreaming
      },
      listSharedTargets: {
        name: "ListSharedTargets",
        I: uqa,
        O: pqa,
        kind: c.Unary
      },
      revokeSharedTarget: {
        name: "RevokeSharedTarget",
        I: _qa,
        O: Tqa,
        kind: c.Unary
      },
      getSharedTargetRegistrationState: {
        name: "GetSharedTargetRegistrationState",
        I: gqa,
        O: kqa,
        kind: c.Unary
      },
      enableSharedTarget: {
        name: "EnableSharedTarget",
        I: vqa,
        O: hqa,
        kind: c.Unary
      },
      callAgentHost: {
        name: "CallAgentHost",
        I: lqa,
        O: mqa,
        kind: c.Unary
      },
      streamAgentHost: {
        name: "StreamAgentHost",
        I: cqa,
        O: dqa,
        kind: c.ServerStreaming
      },
      trustController: {
        name: "TrustController",
        I: fqa,
        O: Eqa,
        kind: c.Unary
      },
      getControllerTrustStatus: {
        name: "GetControllerTrustStatus",
        I: Rqa,
        O: Sqa,
        kind: c.Unary
      },
      listPendingControllerApprovals: {
        name: "ListPendingControllerApprovals",
        I: yqa,
        O: Iqa,
        kind: c.Unary
      },
      approveController: {
        name: "ApproveController",
        I: Aqa,
        O: Nqa,
        kind: c.Unary
      },
      rejectController: {
        name: "RejectController",
        I: Mqa,
        O: Oqa,
        kind: c.Unary
      },
      listControllers: {
        name: "ListControllers",
        I: Pqa,
        O: bqa,
        kind: c.Unary
      },
      revokeController: {
        name: "RevokeController",
        I: Dqa,
        O: Uqa,
        kind: c.Unary
      },
      unpairController: {
        name: "UnpairController",
        I: wqa,
        O: Lqa,
        kind: c.Unary
      },
      getRemoteControlV2UserSettings: {
        name: "GetRemoteControlV2UserSettings",
        I: rqa,
        O: sqa,
        kind: c.Unary
      },
      updateRemoteControlV2UserSettings: {
        name: "UpdateRemoteControlV2UserSettings",
        I: oqa,
        O: iqa,
        kind: c.Unary
      }
    }
  };
T(), T();
var xqa = t.makeMessageType("aiserver.v1.RequestReplayHealthRequest", []),
  Bqa = t.makeMessageType("aiserver.v1.RequestReplayHealthResponse", () => [{
    no: 1,
    name: "healthy",
    kind: "scalar",
    T: 8
  }]),
  Fqa = t.makeMessageType("aiserver.v1.RecordRequestRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "json_payload",
    kind: "scalar",
    T: 9
  }]),
  qqa = t.makeMessageType("aiserver.v1.RecordRequestResponse", []),
  Hqa = t.makeMessageType("aiserver.v1.ReplayRequestRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }]),
  Vqa = t.makeMessageType("aiserver.v1.ReplayRequestResponse", () => [{
    no: 1,
    name: "json_payload",
    kind: "scalar",
    T: 9
  }]),
  Wqa = {
    typeName: "aiserver.v1.RequestReplayService",
    methods: {
      health: {
        name: "Health",
        I: xqa,
        O: Bqa,
        kind: c.Unary
      },
      recordRequest: {
        name: "RecordRequest",
        I: Fqa,
        O: qqa,
        kind: c.Unary
      },
      replayRequest: {
        name: "ReplayRequest",
        I: Hqa,
        O: Vqa,
        kind: c.Unary
      }
    }
  };
T(), T();
var Gle = t.makeEnum("aiserver.v1.CodeTourDoneReason", [{
    no: 0,
    name: "CODE_TOUR_DONE_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CODE_TOUR_DONE_REASON_OK",
    localName: "OK"
  }, {
    no: 2,
    name: "CODE_TOUR_DONE_REASON_INVALID_REQUEST",
    localName: "INVALID_REQUEST"
  }, {
    no: 3,
    name: "CODE_TOUR_DONE_REASON_DIFF_TOO_LONG",
    localName: "DIFF_TOO_LONG"
  }, {
    no: 4,
    name: "CODE_TOUR_DONE_REASON_ERROR",
    localName: "ERROR"
  }, {
    no: 5,
    name: "CODE_TOUR_DONE_REASON_CANCELLED",
    localName: "CANCELLED"
  }]),
  Kqa = t.makeMessageType("aiserver.v1.BugConfigRequest", () => [{
    no: 1,
    name: "telem_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "bug_bot_dismissed_notification_last_10_times_unix_ms",
    kind: "scalar",
    T: 1,
    repeated: !0
  }, {
    no: 3,
    name: "bug_bot_viewed_notification_last_10_times_unix_ms",
    kind: "scalar",
    T: 1,
    repeated: !0
  }]),
  xle = t.makeMessageType("aiserver.v1.BugConfigResponse", () => [{
    no: 1,
    name: "linter_strategy_v1",
    kind: "message",
    T: $qa
  }, {
    no: 2,
    name: "bug_bot_v1",
    kind: "message",
    T: Yqa
  }, {
    no: 3,
    name: "linter_strategy_v2",
    kind: "message",
    T: zqa
  }]),
  $qa = t.makeMessageType("aiserver.v1.BugConfigResponse.LinterStrategyV1", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "try_trigger_on_save",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "wait_between_triggers_ms",
    kind: "scalar",
    T: 1
  }], {
    localName: "BugConfigResponse_LinterStrategyV1"
  }),
  zqa = t.makeMessageType("aiserver.v1.BugConfigResponse.LinterStrategyV2", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "wait_between_triggers_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "debounce_triggers_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "keep_lines_around_chunk",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "prevent_triggering_for_files_with_this_many_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "prevent_triggering_when_lints",
    kind: "scalar",
    T: 8
  }], {
    localName: "BugConfigResponse_LinterStrategyV2"
  }),
  Yqa = t.makeMessageType("aiserver.v1.BugConfigResponse.BugBotV1", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "is_subsidized",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "background_call_frequency_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "kill_switch",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "show_intrusive_notification_only_if_last_time_was_more_than_ms_ago",
    kind: "scalar",
    T: 1
  }, {
    no: 6,
    name: "background_diff_absolute_max_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "background_diff_min_min_token_threshold",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "background_diff_min_max_token_threshold",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "background_diff_last_commit_less_than_this_many_ms_ago",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 15,
    name: "background_unified_context_lines",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 16,
    name: "background_diff_include_uncommitted",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "default_diff_context_lines",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 11,
    name: "diff_absolute_max_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "custom_instructions_max_char_length",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 13,
    name: "default_fallback_iterations",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 14,
    name: "threshold_for_expensive_run_modal_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 17,
    name: "cheap_model_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 18,
    name: "cheap_absolute_max_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 19,
    name: "expensive_absolute_max_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }], {
    localName: "BugConfigResponse_BugBotV1"
  }),
  jqa = t.makeMessageType("aiserver.v1.StreamBugBotLinterRequest", () => [{
    no: 1,
    name: "git_diff",
    kind: "message",
    T: Mt
  }, {
    no: 2,
    name: "active_file",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "cursor_line_number_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "telem_enabled",
    kind: "scalar",
    T: 8
  }]),
  Xqa = t.makeMessageType("aiserver.v1.StreamBugBotLinterResponse", () => [{
    no: 1,
    name: "bugs",
    kind: "message",
    T: mT,
    repeated: !0
  }]),
  Jqa = t.makeMessageType("aiserver.v1.ChunkDiff", () => [{
    no: 1,
    name: "diff_string",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "old_start",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "new_start",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "old_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "new_lines",
    kind: "scalar",
    T: 5
  }]),
  Ble = t.makeMessageType("aiserver.v1.ReviewRequestV2", () => [{
    no: 1,
    name: "file_diffs",
    kind: "message",
    T: Qqa,
    repeated: !0
  }, {
    no: 2,
    name: "linter_rules",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "also_find_hard_bugs",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "save_request_as",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Qqa = t.makeMessageType("aiserver.v1.ReviewRequestV2.FileDiff", () => [{
    no: 1,
    name: "file",
    kind: "message",
    T: ls
  }, {
    no: 2,
    name: "chunk_diffs",
    kind: "message",
    T: Jqa,
    repeated: !0
  }], {
    localName: "ReviewRequestV2_FileDiff"
  }),
  Fle = t.makeMessageType("aiserver.v1.ReviewBugV2", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "chunk_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "end_line",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "severity",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "tldr",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "diff",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "full_chunk_start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 11,
    name: "full_chunk_end_line",
    kind: "scalar",
    T: 5
  }, {
    no: 12,
    name: "full_chunk_total_lines",
    kind: "scalar",
    T: 5
  }]),
  qle = t.makeMessageType("aiserver.v1.ReviewResponseV2", () => [{
    no: 1,
    name: "bug",
    kind: "message",
    T: Fle
  }]),
  Zqa = t.makeMessageType("aiserver.v1.ReviewChatRequestV2", () => [{
    no: 1,
    name: "file",
    kind: "message",
    T: ls
  }, {
    no: 2,
    name: "bug",
    kind: "message",
    T: Fle
  }, {
    no: 3,
    name: "linter_rules",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "messages",
    kind: "message",
    T: rZ,
    repeated: !0
  }]),
  e6a = t.makeMessageType("aiserver.v1.ReviewChatResponseV2", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  n6a = t.makeMessageType("aiserver.v1.StreamCodeTourRequest", () => [{
    no: 1,
    name: "pull_request",
    kind: "message",
    T: t6a
  }, {
    no: 2,
    name: "diff",
    kind: "message",
    T: Mt
  }, {
    no: 3,
    name: "user_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "idempotency_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "max_steps",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "model_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "commit_hashes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "system_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "diff_references_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "prompt_construction_mode",
    kind: "enum",
    T: t.getEnumType(a6a),
    opt: !0
  }, {
    no: 11,
    name: "raw_user_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "background_composer_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "reviewer_intent",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "diff_scope",
    kind: "message",
    T: r6a,
    opt: !0
  }, {
    no: 15,
    name: "section_regeneration",
    kind: "message",
    T: o6a,
    opt: !0
  }, {
    no: 16,
    name: "tour_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  a6a = t.makeEnum("aiserver.v1.StreamCodeTourRequest.PromptConstructionMode", [{
    no: 0,
    name: "PROMPT_CONSTRUCTION_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PROMPT_CONSTRUCTION_MODE_SERVER_COMPACT",
    localName: "SERVER_COMPACT"
  }, {
    no: 2,
    name: "PROMPT_CONSTRUCTION_MODE_CLIENT_RAW",
    localName: "CLIENT_RAW"
  }]),
  t6a = t.makeMessageType("aiserver.v1.StreamCodeTourRequest.PullRequestReference", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owner",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repository",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "pull_request_number",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "body",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "base_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "StreamCodeTourRequest_PullRequestReference"
  }),
  r6a = t.makeMessageType("aiserver.v1.StreamCodeTourRequest.DiffScope", () => [{
    no: 1,
    name: "base_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "commit_hashes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "depth",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "stack",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "stack_heads",
    kind: "message",
    T: s6a,
    repeated: !0
  }, {
    no: 8,
    name: "stack_tip",
    kind: "scalar",
    T: 4,
    opt: !0
  }], {
    localName: "StreamCodeTourRequest_DiffScope"
  }),
  s6a = t.makeMessageType("aiserver.v1.StreamCodeTourRequest.StackMemberHead", () => [{
    no: 1,
    name: "number",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamCodeTourRequest_StackMemberHead"
  }),
  o6a = t.makeMessageType("aiserver.v1.StreamCodeTourRequest.SectionRegeneration", () => [{
    no: 1,
    name: "heading_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "heading_text",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "StreamCodeTourRequest_SectionRegeneration"
  }),
  i6a = t.makeMessageType("aiserver.v1.StreamCodeTourResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: l6a,
    oneof: "event"
  }, {
    no: 2,
    name: "done",
    kind: "message",
    T: c6a,
    oneof: "event"
  }, {
    no: 3,
    name: "error",
    kind: "message",
    T: d6a,
    oneof: "event"
  }, {
    no: 7,
    name: "markdown_delta",
    kind: "message",
    T: u6a,
    oneof: "event"
  }, {
    no: 8,
    name: "thinking_delta",
    kind: "message",
    T: p6a,
    oneof: "event"
  }, {
    no: 4,
    name: "request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "blame",
    kind: "message",
    T: _6a,
    opt: !0
  }]),
  l6a = t.makeMessageType("aiserver.v1.StreamCodeTourResponse.StatusEvent", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(m6a)
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "structured_inputs_accepted",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "depth_accepted",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "stack_scope_accepted",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "stack_heads_accepted",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "tour_type_accepted",
    kind: "scalar",
    T: 8,
    opt: !0
  }], {
    localName: "StreamCodeTourResponse_StatusEvent"
  }),
  m6a = t.makeEnum("aiserver.v1.StreamCodeTourResponse.StatusEvent.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_STARTED",
    localName: "STARTED"
  }, {
    no: 2,
    name: "STATUS_PROCESSING",
    localName: "PROCESSING"
  }]),
  c6a = t.makeMessageType("aiserver.v1.StreamCodeTourResponse.DoneEvent", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(Gle)
  }, {
    no: 2,
    name: "regenerated_tour_markdown",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "base_tour_markdown_sha256",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "StreamCodeTourResponse_DoneEvent"
  }),
  d6a = t.makeMessageType("aiserver.v1.StreamCodeTourResponse.ErrorEvent", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(Gle)
  }], {
    localName: "StreamCodeTourResponse_ErrorEvent"
  }),
  u6a = t.makeMessageType("aiserver.v1.StreamCodeTourResponse.MarkdownDeltaEvent", () => [{
    no: 1,
    name: "markdown_delta",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamCodeTourResponse_MarkdownDeltaEvent"
  }),
  p6a = t.makeMessageType("aiserver.v1.StreamCodeTourResponse.ThinkingDeltaEvent", () => [{
    no: 1,
    name: "thinking_delta",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamCodeTourResponse_ThinkingDeltaEvent"
  }),
  _6a = t.makeMessageType("aiserver.v1.StreamCodeTourResponse.Blame", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: nse,
    repeated: !0
  }, {
    no: 2,
    name: "conversations",
    kind: "message",
    T: ase,
    repeated: !0
  }], {
    localName: "StreamCodeTourResponse_Blame"
  }),
  T6a = t.makeMessageType("aiserver.v1.StreamBugFindingResponse", () => [{
    no: 1,
    name: "bugs",
    kind: "message",
    T: g6a,
    repeated: !0
  }]),
  g6a = t.makeMessageType("aiserver.v1.StreamBugFindingResponse.Bug", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "code_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "severity",
    kind: "scalar",
    T: 1
  }, {
    no: 6,
    name: "confidence",
    kind: "scalar",
    T: 1
  }, {
    no: 7,
    name: "description",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamBugFindingResponse_Bug"
  }),
  k6a = t.makeMessageType("aiserver.v1.StreamBugFindingRequest", () => [{
    no: 1,
    name: "file_diffs",
    kind: "message",
    T: v6a,
    repeated: !0
  }]),
  v6a = t.makeMessageType("aiserver.v1.StreamBugFindingRequest.FileDiff", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lines",
    kind: "message",
    T: f6a,
    repeated: !0
  }, {
    no: 3,
    name: "hunks",
    kind: "message",
    T: h6a,
    repeated: !0
  }, {
    no: 4,
    name: "old_relative_workspace_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "not_truncated",
    kind: "scalar",
    T: 8
  }], {
    localName: "StreamBugFindingRequest_FileDiff"
  }),
  h6a = t.makeMessageType("aiserver.v1.StreamBugFindingRequest.FileDiff.Hunk", () => [{
    no: 1,
    name: "old_start_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "new_start_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "old_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "new_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "StreamBugFindingRequest_FileDiff_Hunk"
  }),
  f6a = t.makeMessageType("aiserver.v1.StreamBugFindingRequest.FileDiff.Line", () => [{
    no: 1,
    name: "one_indexed_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "line",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamBugFindingRequest_FileDiff_Line"
  }),
  E6a = {
    typeName: "aiserver.v1.ReviewService",
    methods: {
      streamReview: {
        name: "StreamReview",
        I: Ble,
        O: qle,
        kind: c.ServerStreaming
      },
      streamReviewChat: {
        name: "StreamReviewChat",
        I: Zqa,
        O: e6a,
        kind: c.ServerStreaming
      },
      streamSlowReview: {
        name: "StreamSlowReview",
        I: Ble,
        O: qle,
        kind: c.ServerStreaming
      },
      streamCodeTour: {
        name: "StreamCodeTour",
        I: n6a,
        O: i6a,
        kind: c.ServerStreaming
      },
      bugConfig: {
        name: "BugConfig",
        I: Kqa,
        O: xle,
        kind: c.Unary
      },
      streamBugBotLinter: {
        name: "StreamBugBotLinter",
        I: jqa,
        O: Xqa,
        kind: c.ServerStreaming
      },
      streamBugFinding: {
        name: "StreamBugFinding",
        I: k6a,
        O: T6a,
        kind: c.ServerStreaming
      }
    }
  };
T(), T();