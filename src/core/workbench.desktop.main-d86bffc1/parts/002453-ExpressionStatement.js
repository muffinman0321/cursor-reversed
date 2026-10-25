yi();
var Vhy = {
  typeName: "aiserver.v1.RelayService",
  methods: {
    listPipelineDefinitions: {
      name: "ListPipelineDefinitions",
      I: Fdy,
      O: Bdy,
      kind: se.Unary
    },
    getPipelineDefinition: {
      name: "GetPipelineDefinition",
      I: Udy,
      O: $dy,
      kind: se.Unary
    },
    ensurePipelineDefinition: {
      name: "EnsurePipelineDefinition",
      I: Hdy,
      O: Wdy,
      kind: se.Unary
    },
    createPipelineRun: {
      name: "CreatePipelineRun",
      I: Gdy,
      O: jdy,
      kind: se.Unary
    },
    getPipelineRun: {
      name: "GetPipelineRun",
      I: Vdy,
      O: qdy,
      kind: se.Unary
    },
    listPipelineRuns: {
      name: "ListPipelineRuns",
      I: zdy,
      O: Kdy,
      kind: se.Unary
    },
    requestPipelineRunCancel: {
      name: "RequestPipelineRunCancel",
      I: Ydy,
      O: Xdy,
      kind: se.Unary
    },
    createSchedule: {
      name: "CreateSchedule",
      I: Zdy,
      O: Qdy,
      kind: se.Unary
    },
    getSchedule: {
      name: "GetSchedule",
      I: Jdy,
      O: ehy,
      kind: se.Unary
    },
    listSchedules: {
      name: "ListSchedules",
      I: thy,
      O: nhy,
      kind: se.Unary
    },
    updateSchedule: {
      name: "UpdateSchedule",
      I: ihy,
      O: rhy,
      kind: se.Unary
    },
    deleteSchedule: {
      name: "DeleteSchedule",
      I: shy,
      O: ohy,
      kind: se.Unary
    },
    createBackfill: {
      name: "CreateBackfill",
      I: ahy,
      O: chy,
      kind: se.Unary
    },
    getBackfill: {
      name: "GetBackfill",
      I: lhy,
      O: uhy,
      kind: se.Unary
    },
    listBackfills: {
      name: "ListBackfills",
      I: dhy,
      O: hhy,
      kind: se.Unary
    },
    requestBackfillCancel: {
      name: "RequestBackfillCancel",
      I: phy,
      O: mhy,
      kind: se.Unary
    },
    retryBackfill: {
      name: "RetryBackfill",
      I: ghy,
      O: fhy,
      kind: se.Unary
    },
    retryPipelineRun: {
      name: "RetryPipelineRun",
      I: vhy,
      O: _hy,
      kind: se.Unary
    },
    emitEvents: {
      name: "EmitEvents",
      I: yhy,
      O: khy,
      kind: se.Unary
    },
    listEvents: {
      name: "ListEvents",
      I: why,
      O: Chy,
      kind: se.Unary
    },
    voidEvent: {
      name: "VoidEvent",
      I: Thy,
      O: Ehy,
      kind: se.Unary
    },
    createSubscription: {
      name: "CreateSubscription",
      I: Ihy,
      O: xhy,
      kind: se.Unary
    },
    getSubscription: {
      name: "GetSubscription",
      I: Ahy,
      O: Rhy,
      kind: se.Unary
    },
    listSubscriptions: {
      name: "ListSubscriptions",
      I: Mhy,
      O: Dhy,
      kind: se.Unary
    },
    updateSubscription: {
      name: "UpdateSubscription",
      I: Phy,
      O: Lhy,
      kind: se.Unary
    },
    listEventDeliveries: {
      name: "ListEventDeliveries",
      I: Nhy,
      O: Ohy,
      kind: se.Unary
    },
    resolveEventDelivery: {
      name: "ResolveEventDelivery",
      I: Fhy,
      O: Bhy,
      kind: se.Unary
    },
    getTemplateBindings: {
      name: "GetTemplateBindings",
      I: Uhy,
      O: $hy,
      kind: se.Unary
    },
    previewInputTemplate: {
      name: "PreviewInputTemplate",
      I: Hhy,
      O: jhy,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var T7p = S.makeMessageType("aiserver.v1.RemoteAgentHostFrame", () => [{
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
    T: S.getEnumType(qhy)
  }, {
    no: 5,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  qhy = S.makeEnum("aiserver.v1.RemoteAgentHostFrame.Kind", [{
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
yi(), I(), yi(), rcd();
var E7p = S.makeEnum("aiserver.v1.RemoteAgentHostControllerMethod", [{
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
  zhy = S.makeEnum("aiserver.v1.RemoteAgentHostTargetPresence", [{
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
  Khy = S.makeEnum("aiserver.v1.RemoteAgentHostControllerPairing", [{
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
  Yhy = S.makeEnum("aiserver.v1.RemoteControlV2RegistrationState", [{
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
  Xhy = S.makeEnum("aiserver.v1.RemoteControlV2RegistrationReason", [{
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
  I7p = S.makeEnum("aiserver.v1.ControllerTrustStatus", [{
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
  Zhy = S.makeMessageType("aiserver.v1.GetRemoteControlV2UserSettingsRequest", []),
  Qhy = S.makeMessageType("aiserver.v1.GetRemoteControlV2UserSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: dVi
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: uVi
  }]),
  Jhy = S.makeMessageType("aiserver.v1.UpdateRemoteControlV2UserSettingsRequest", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: dVi
  }]),
  epy = S.makeMessageType("aiserver.v1.UpdateRemoteControlV2UserSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: dVi
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: uVi
  }]),
  tpy = S.makeMessageType("aiserver.v1.CallAgentHostRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "method",
    kind: "enum",
    T: S.getEnumType(E7p)
  }, {
    no: 3,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  npy = S.makeMessageType("aiserver.v1.CallAgentHostResponse", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  ipy = S.makeMessageType("aiserver.v1.StreamAgentHostRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "method",
    kind: "enum",
    T: S.getEnumType(E7p)
  }, {
    no: 3,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  rpy = S.makeMessageType("aiserver.v1.StreamAgentHostResponse", () => [{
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
  x7p = S.makeMessageType("aiserver.v1.SharedRemoteAgentHostTarget", () => [{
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
    T: S.getEnumType(zhy)
  }, {
    no: 5,
    name: "enrollment_generation",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "controller_pairing",
    kind: "enum",
    T: S.getEnumType(Khy)
  }, {
    no: 7,
    name: "reset_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  spy = S.makeMessageType("aiserver.v1.ListSharedTargetsRequest", () => [{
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
  opy = S.makeMessageType("aiserver.v1.ListSharedTargetsResponse", () => [{
    no: 1,
    name: "targets",
    kind: "message",
    T: x7p,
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
    T: x7p,
    repeated: !0
  }]),
  apy = S.makeMessageType("aiserver.v1.RevokeSharedTargetRequest", () => [{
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
  cpy = S.makeMessageType("aiserver.v1.RevokeSharedTargetResponse", () => [{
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
  lpy = S.makeMessageType("aiserver.v1.GetSharedTargetRegistrationStateRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  upy = S.makeMessageType("aiserver.v1.GetSharedTargetRegistrationStateResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: S.getEnumType(Yhy)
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
  dpy = S.makeMessageType("aiserver.v1.EnableSharedTargetRequest", () => [{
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
    T: S.getEnumType(Xhy),
    opt: !0
  }, {
    no: 5,
    name: "public_key_jwk",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  hpy = S.makeMessageType("aiserver.v1.EnableSharedTargetResponse", () => [{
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
  ppy = S.makeMessageType("aiserver.v1.TrustControllerRequest", () => [{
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
  mpy = S.makeMessageType("aiserver.v1.TrustControllerResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: S.getEnumType(I7p)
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
  gpy = S.makeMessageType("aiserver.v1.GetControllerTrustStatusRequest", () => [{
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
  fpy = S.makeMessageType("aiserver.v1.GetControllerTrustStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: S.getEnumType(I7p)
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
  vpy = S.makeMessageType("aiserver.v1.ListPendingControllerApprovalsRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  _py = S.makeMessageType("aiserver.v1.PendingControllerApproval", () => [{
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
  bpy = S.makeMessageType("aiserver.v1.ListPendingControllerApprovalsResponse", () => [{
    no: 1,
    name: "approvals",
    kind: "message",
    T: _py,
    repeated: !0
  }]),
  ypy = S.makeMessageType("aiserver.v1.ApproveControllerRequest", () => [{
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
  Spy = S.makeMessageType("aiserver.v1.ApproveControllerResponse", () => [{
    no: 1,
    name: "controller",
    kind: "message",
    T: A7p
  }]),
  kpy = S.makeMessageType("aiserver.v1.RejectControllerRequest", () => [{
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
  wpy = S.makeMessageType("aiserver.v1.RejectControllerResponse", []),
  A7p = S.makeMessageType("aiserver.v1.TrustedController", () => [{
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
  Cpy = S.makeMessageType("aiserver.v1.ListControllersRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  Tpy = S.makeMessageType("aiserver.v1.ListControllersResponse", () => [{
    no: 1,
    name: "controllers",
    kind: "message",
    T: A7p,
    repeated: !0
  }]),
  Epy = S.makeMessageType("aiserver.v1.RevokeControllerRequest", () => [{
    no: 1,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }]),
  Ipy = S.makeMessageType("aiserver.v1.RevokeControllerResponse", []),
  xpy = S.makeMessageType("aiserver.v1.UnpairControllerRequest", () => [{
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
  Apy = S.makeMessageType("aiserver.v1.UnpairControllerResponse", []),
  R7p = {
    typeName: "aiserver.v1.RemoteAgentHostPresenceService",
    methods: {
      connectTarget: {
        name: "ConnectTarget",
        I: T7p,
        O: T7p,
        kind: se.BiDiStreaming
      },
      listSharedTargets: {
        name: "ListSharedTargets",
        I: spy,
        O: opy,
        kind: se.Unary
      },
      revokeSharedTarget: {
        name: "RevokeSharedTarget",
        I: apy,
        O: cpy,
        kind: se.Unary
      },
      getSharedTargetRegistrationState: {
        name: "GetSharedTargetRegistrationState",
        I: lpy,
        O: upy,
        kind: se.Unary
      },
      enableSharedTarget: {
        name: "EnableSharedTarget",
        I: dpy,
        O: hpy,
        kind: se.Unary
      },
      callAgentHost: {
        name: "CallAgentHost",
        I: tpy,
        O: npy,
        kind: se.Unary
      },
      streamAgentHost: {
        name: "StreamAgentHost",
        I: ipy,
        O: rpy,
        kind: se.ServerStreaming
      },
      trustController: {
        name: "TrustController",
        I: ppy,
        O: mpy,
        kind: se.Unary
      },
      getControllerTrustStatus: {
        name: "GetControllerTrustStatus",
        I: gpy,
        O: fpy,
        kind: se.Unary
      },
      listPendingControllerApprovals: {
        name: "ListPendingControllerApprovals",
        I: vpy,
        O: bpy,
        kind: se.Unary
      },
      approveController: {
        name: "ApproveController",
        I: ypy,
        O: Spy,
        kind: se.Unary
      },
      rejectController: {
        name: "RejectController",
        I: kpy,
        O: wpy,
        kind: se.Unary
      },
      listControllers: {
        name: "ListControllers",
        I: Cpy,
        O: Tpy,
        kind: se.Unary
      },
      revokeController: {
        name: "RevokeController",
        I: Epy,
        O: Ipy,
        kind: se.Unary
      },
      unpairController: {
        name: "UnpairController",
        I: xpy,
        O: Apy,
        kind: se.Unary
      },
      getRemoteControlV2UserSettings: {
        name: "GetRemoteControlV2UserSettings",
        I: Zhy,
        O: Qhy,
        kind: se.Unary
      },
      updateRemoteControlV2UserSettings: {
        name: "UpdateRemoteControlV2UserSettings",
        I: Jhy,
        O: epy,
        kind: se.Unary
      }
    }
  };
I(), I(), yi();
var Rpy = S.makeMessageType("aiserver.v1.RequestReplayHealthRequest", []),
  Mpy = S.makeMessageType("aiserver.v1.RequestReplayHealthResponse", () => [{
    no: 1,
    name: "healthy",
    kind: "scalar",
    T: 8
  }]),
  Dpy = S.makeMessageType("aiserver.v1.RecordRequestRequest", () => [{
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
  Ppy = S.makeMessageType("aiserver.v1.RecordRequestResponse", []),
  Lpy = S.makeMessageType("aiserver.v1.ReplayRequestRequest", () => [{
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
  Npy = S.makeMessageType("aiserver.v1.ReplayRequestResponse", () => [{
    no: 1,
    name: "json_payload",
    kind: "scalar",
    T: 9
  }]);
yi();
var Opy = {
  typeName: "aiserver.v1.RequestReplayService",
  methods: {
    health: {
      name: "Health",
      I: Rpy,
      O: Mpy,
      kind: se.Unary
    },
    recordRequest: {
      name: "RecordRequest",
      I: Dpy,
      O: Ppy,
      kind: se.Unary
    },
    replayRequest: {
      name: "ReplayRequest",
      I: Lpy,
      O: Npy,
      kind: se.Unary
    }
  }
};
I(), Tih(), yi();
var Fpy = {
  typeName: "aiserver.v1.ReviewService",
  methods: {
    streamReview: {
      name: "StreamReview",
      I: Uvo,
      O: Hvo,
      kind: se.ServerStreaming
    },
    streamReviewChat: {
      name: "StreamReviewChat",
      I: iih,
      O: rih,
      kind: se.ServerStreaming
    },
    streamSlowReview: {
      name: "StreamSlowReview",
      I: Uvo,
      O: Hvo,
      kind: se.ServerStreaming
    },
    streamCodeTour: {
      name: "StreamCodeTour",
      I: sih,
      O: dih,
      kind: se.ServerStreaming
    },
    bugConfig: {
      name: "BugConfig",
      I: Ynh,
      O: Bvo,
      kind: se.Unary
    },
    streamBugBotLinter: {
      name: "StreamBugBotLinter",
      I: Jnh,
      O: eih,
      kind: se.ServerStreaming
    },
    streamBugFinding: {
      name: "StreamBugFinding",
      I: Sih,
      O: bih,
      kind: se.ServerStreaming
    }
  }
};
I(), I(), yi();
var M7p = S.makeEnum("aiserver.v1.SandLimitScenario", [{
    no: 0,
    name: "SAND_LIMIT_SCENARIO_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_LIMIT_SCENARIO_INCLUDED_LIMIT",
    localName: "INCLUDED_LIMIT"
  }, {
    no: 2,
    name: "SAND_LIMIT_SCENARIO_ON_DEMAND_LIMIT",
    localName: "ON_DEMAND_LIMIT"
  }]),
  D7p = S.makeMessageType("aiserver.v1.SandLimitSimulationData", () => [{
    no: 1,
    name: "scenario",
    kind: "enum",
    T: S.getEnumType(M7p)
  }, {
    no: 2,
    name: "set_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  Bpy = S.makeMessageType("aiserver.v1.SandLimitSimulationWithUser", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "simulation",
    kind: "message",
    T: D7p
  }]),
  Upy = S.makeMessageType("aiserver.v1.GetSandLimitSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  $py = S.makeMessageType("aiserver.v1.GetSandLimitSimulationResponse", () => [{
    no: 1,
    name: "simulation",
    kind: "message",
    T: D7p
  }]),
  Hpy = S.makeMessageType("aiserver.v1.SetSandLimitSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "scenario",
    kind: "enum",
    T: S.getEnumType(M7p)
  }]),
  Wpy = S.makeMessageType("aiserver.v1.SetSandLimitSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Gpy = S.makeMessageType("aiserver.v1.ClearSandLimitSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  jpy = S.makeMessageType("aiserver.v1.ClearSandLimitSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Vpy = S.makeMessageType("aiserver.v1.ListSandLimitSimulationsRequest", []),
  qpy = S.makeMessageType("aiserver.v1.ListSandLimitSimulationsResponse", () => [{
    no: 1,
    name: "simulations",
    kind: "message",
    T: Bpy,
    repeated: !0
  }]);
yi();
var zpy = {
  typeName: "aiserver.v1.SandLimitSimulationService",
  methods: {
    getSandLimitSimulation: {
      name: "GetSandLimitSimulation",
      I: Upy,
      O: $py,
      kind: se.Unary
    },
    setSandLimitSimulation: {
      name: "SetSandLimitSimulation",
      I: Hpy,
      O: Wpy,
      kind: se.Unary
    },
    clearSandLimitSimulation: {
      name: "ClearSandLimitSimulation",
      I: Gpy,
      O: jpy,
      kind: se.Unary
    },
    listSandLimitSimulations: {
      name: "ListSandLimitSimulations",
      I: Vpy,
      O: qpy,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var Ebr = S.makeEnum("aiserver.v1.SchedulerAdmissionMode", [{
    no: 0,
    name: "SCHEDULER_ADMISSION_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SCHEDULER_ADMISSION_MODE_REGULAR",
    localName: "REGULAR"
  }, {
    no: 2,
    name: "SCHEDULER_ADMISSION_MODE_BYPASS_QUEUE",
    localName: "BYPASS_QUEUE"
  }]),
  P7p = S.makeEnum("aiserver.v1.RateLimitReason", [{
    no: 0,
    name: "RATE_LIMIT_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RATE_LIMIT_REASON_TIMEOUT",
    localName: "TIMEOUT"
  }, {
    no: 2,
    name: "RATE_LIMIT_REASON_NO_BUDGET",
    localName: "NO_BUDGET"
  }, {
    no: 3,
    name: "RATE_LIMIT_REASON_WORKLOAD_BLOCKED",
    localName: "WORKLOAD_BLOCKED"
  }, {
    no: 4,
    name: "RATE_LIMIT_REASON_QUEUE_FULL",
    localName: "QUEUE_FULL"
  }, {
    no: 5,
    name: "RATE_LIMIT_REASON_CONNECTION_ERROR",
    localName: "CONNECTION_ERROR"
  }, {
    no: 6,
    name: "RATE_LIMIT_REASON_DEPLOYMENT_DISABLED",
    localName: "DEPLOYMENT_DISABLED"
  }]),
  L7p = S.makeEnum("aiserver.v1.ProviderErrorType", [{
    no: 0,
    name: "PROVIDER_ERROR_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PROVIDER_ERROR_TYPE_RATE_LIMIT",
    localName: "RATE_LIMIT"
  }, {
    no: 2,
    name: "PROVIDER_ERROR_TYPE_SERVER",
    localName: "SERVER"
  }, {
    no: 3,
    name: "PROVIDER_ERROR_TYPE_TIMEOUT",
    localName: "TIMEOUT"
  }]),
  Kpy = S.makeMessageType("aiserver.v1.SchedulerStreamRequest", () => [{
    no: 1,
    name: "scheduler_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "demands",
    kind: "message",
    T: tmy,
    repeated: !0
  }, {
    no: 3,
    name: "usage_reports",
    kind: "message",
    T: rmy,
    repeated: !0
  }]),
  Ypy = S.makeMessageType("aiserver.v1.SchedulerStreamResponse", () => [{
    no: 1,
    name: "grants",
    kind: "message",
    T: imy,
    repeated: !0
  }]),
  Xpy = S.makeMessageType("aiserver.v1.AcquireRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "workload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "timeout_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "conversation_group_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "is_stream",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "client_protocol",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "estimated_input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 13,
    name: "within_job_priority",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 14,
    name: "workload_job_id",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "within_workload_priority",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 16,
    name: "admission_mode",
    kind: "enum",
    T: S.getEnumType(Ebr)
  }]),
  Zpy = S.makeMessageType("aiserver.v1.AcquireResponse", () => [{
    no: 1,
    name: "granted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: S.getEnumType(P7p)
  }, {
    no: 4,
    name: "route_result",
    kind: "message",
    T: N7p
  }, {
    no: 5,
    name: "no_deployment_config",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "admission_mode",
    kind: "enum",
    T: S.getEnumType(Ebr)
  }]),
  N7p = S.makeMessageType("aiserver.v1.RouteResult", () => [{
    no: 1,
    name: "deployment_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment_info",
    kind: "message",
    T: Qpy
  }, {
    no: 3,
    name: "full_model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }]),
  Qpy = S.makeMessageType("aiserver.v1.DeploymentInfo", () => [{
    no: 1,
    name: "endpoint",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "protocol",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "api_key_env_var",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "api_model_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "auth_header",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "auth_prefix",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "safe_tokenization",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "raw_slop_wire_format",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "slop_chat_template",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "scheduler_provider",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "scheduler_model",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "scheduler_deployment",
    kind: "scalar",
    T: 9
  }]),
  Jpy = S.makeMessageType("aiserver.v1.ReportUsageRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "workload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "output_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "total_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "duration_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "provider_error_type",
    kind: "enum",
    T: S.getEnumType(L7p)
  }, {
    no: 12,
    name: "conversation_group_id",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "cached_input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 14,
    name: "is_stream",
    kind: "scalar",
    T: 8
  }, {
    no: 15,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "admission_mode",
    kind: "enum",
    T: S.getEnumType(Ebr)
  }]),
  emy = S.makeMessageType("aiserver.v1.ReportUsageResponse", []),
  tmy = S.makeMessageType("aiserver.v1.DeploymentDemand", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "workloads",
    kind: "message",
    T: nmy,
    repeated: !0
  }, {
    no: 4,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }]),
  nmy = S.makeMessageType("aiserver.v1.WorkloadDemand", () => [{
    no: 1,
    name: "workload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "requests",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "output_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "is_stream",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "client_protocol",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "estimated_input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "estimated_input_token_requests",
    kind: "scalar",
    T: 3
  }]),
  imy = S.makeMessageType("aiserver.v1.WorkloadGrant", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "workload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "requests",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "output_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "is_stream",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "route_result",
    kind: "message",
    T: N7p
  }, {
    no: 14,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "client_protocol",
    kind: "scalar",
    T: 9
  }, {
    no: 17,
    name: "deny_reason",
    kind: "enum",
    T: S.getEnumType(P7p)
  }]),
  rmy = S.makeMessageType("aiserver.v1.UsageReport", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "deployment",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "workload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "output_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "provider_error_type",
    kind: "enum",
    T: S.getEnumType(L7p)
  }, {
    no: 9,
    name: "cached_input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "is_stream",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "admission_mode",
    kind: "enum",
    T: S.getEnumType(Ebr)
  }]);
yi();
var smy = {
    typeName: "aiserver.v1.SchedulerService",
    methods: {
      acquire: {
        name: "Acquire",
        I: Xpy,
        O: Zpy,
        kind: se.Unary
      },
      reportUsage: {
        name: "ReportUsage",
        I: Jpy,
        O: emy,
        kind: se.Unary
      }
    }
  },
  omy = {
    typeName: "aiserver.v1.DistributorService",
    methods: {
      schedulerStream: {
        name: "SchedulerStream",
        I: Kpy,
        O: Ypy,
        kind: se.BiDiStreaming
      }
    }
  };
I(), LTe(), yi();
var O7p = {
  typeName: "aiserver.v1.ServerConfigService",
  methods: {
    getServerConfig: {
      name: "GetServerConfig",
      I: trh,
      O: o0t,
      kind: se.Unary
    },
    resolveNewRepoFlowBackendProbe: {
      name: "ResolveNewRepoFlowBackendProbe",
      I: yrh,
      O: Srh,
      kind: se.Unary
    },
    getNewRepoFlowConfig: {
      name: "GetNewRepoFlowConfig",
      I: krh,
      O: wrh,
      kind: se.Unary
    }
  }
};
I(), I(), yi();