r3l,
  A0g,
  s3l,
  R0g,
  o3l,
  P0g,
  M0g,
  D0g,
  N0g,
  L0g,
  a3l = L({
    "in_app_ad_pb.js"() {
      "use strict";

      E(), hr(), r3l = x.makeMessageType("aiserver.v1.HasSeenAdRequest", () => [{
        no: 1,
        name: "ad_id",
        kind: "scalar",
        T: 9
      }]), A0g = x.makeMessageType("aiserver.v1.HasSeenAdResponse", () => [{
        no: 1,
        name: "has_seen",
        kind: "scalar",
        T: 8
      }]), s3l = x.makeMessageType("aiserver.v1.MarkAdAsSeenRequest", () => [{
        no: 1,
        name: "ad_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "analytics_variant",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), R0g = x.makeMessageType("aiserver.v1.MarkAdAsSeenResponse", []), o3l = x.makeMessageType("aiserver.v1.ResetUserAdViewsRequest", []), P0g = x.makeMessageType("aiserver.v1.ResetUserAdViewsResponse", []), M0g = x.makeMessageType("aiserver.v1.GetAllAdPreviewsRequest", []), D0g = x.makeMessageType("aiserver.v1.InAppAdVariantPreview", () => [{
        no: 1,
        name: "variant_label",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "ad_bytes",
        kind: "scalar",
        T: 12
      }]), N0g = x.makeMessageType("aiserver.v1.InAppAdPreview", () => [{
        no: 1,
        name: "ad_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "gates",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "experiments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "source_file_url",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "variants",
        kind: "message",
        T: D0g,
        repeated: !0
      }]), L0g = x.makeMessageType("aiserver.v1.GetAllAdPreviewsResponse", () => [{
        no: 1,
        name: "ads",
        kind: "message",
        T: N0g,
        repeated: !0
      }]);
    }
  }),
  tNi,
  l3l = L({
    "in_app_ad_connectweb.js"() {
      "use strict";

      E(), a3l(), hr(), tNi = {
        typeName: "aiserver.v1.InAppAdService",
        methods: {
          hasSeenAd: {
            name: "HasSeenAd",
            I: r3l,
            O: A0g,
            kind: Se.Unary
          },
          markAdAsSeen: {
            name: "MarkAdAsSeen",
            I: s3l,
            O: R0g,
            kind: Se.Unary
          },
          resetUserAdViews: {
            name: "ResetUserAdViews",
            I: o3l,
            O: P0g,
            kind: Se.Unary
          },
          getAllAdPreviews: {
            name: "GetAllAdPreviews",
            I: M0g,
            O: L0g,
            kind: Se.Unary
          }
        }
      };
    }
  }),
  TSs,
  O0g,
  F0g,
  c3l,
  ESs,
  u3l,
  d3l,
  h3l,
  B0g,
  p3l,
  U0g,
  JDn = L({
    "recommended_actions_pb.js"() {
      "use strict";

      E(), hr(), TSs = x.makeEnum("aiserver.v1.RecommendedActionSurface", [{
        no: 0,
        name: "RECOMMENDED_ACTION_SURFACE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "RECOMMENDED_ACTION_SURFACE_GLASS_EMPTY_STATE_QUICKSTART",
        localName: "GLASS_EMPTY_STATE_QUICKSTART"
      }]), O0g = x.makeMessageType("aiserver.v1.InstallPluginAndPrefillPromptPayload", () => [{
        no: 1,
        name: "plugin_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "prompt",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "plugin_id",
        kind: "scalar",
        T: 3
      }]), F0g = x.makeMessageType("aiserver.v1.PrefillPromptPayload", () => [{
        no: 1,
        name: "prompt",
        kind: "scalar",
        T: 9
      }]), c3l = x.makeMessageType("aiserver.v1.RecommendedAction", () => [{
        no: 1,
        name: "action_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "subtitle",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "icon_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "icon_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "surface",
        kind: "enum",
        T: x.getEnumType(TSs)
      }, {
        no: 7,
        name: "install_plugin_and_prefill_prompt",
        kind: "message",
        T: O0g,
        oneof: "payload"
      }, {
        no: 8,
        name: "prefill_prompt",
        kind: "message",
        T: F0g,
        oneof: "payload"
      }]), ESs = x.makeMessageType("aiserver.v1.RecommendedActionOwnerScope", () => [{
        no: 1,
        name: "team_id",
        kind: "scalar",
        T: 3,
        opt: !0
      }]), u3l = x.makeMessageType("aiserver.v1.ListRecommendedActionsRequest", () => [{
        no: 1,
        name: "surface",
        kind: "enum",
        T: x.getEnumType(TSs)
      }, {
        no: 2,
        name: "owner_scope",
        kind: "message",
        T: ESs
      }]), d3l = x.makeMessageType("aiserver.v1.ListRecommendedActionsResponse", () => [{
        no: 1,
        name: "actions",
        kind: "message",
        T: c3l,
        repeated: !0
      }]), h3l = x.makeMessageType("aiserver.v1.DismissRecommendedActionRequest", () => [{
        no: 1,
        name: "action_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "owner_scope",
        kind: "message",
        T: ESs
      }]), B0g = x.makeMessageType("aiserver.v1.DismissRecommendedActionResponse", []), p3l = x.makeMessageType("aiserver.v1.CompleteRecommendedActionRequest", () => [{
        no: 1,
        name: "action_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "owner_scope",
        kind: "message",
        T: ESs
      }]), U0g = x.makeMessageType("aiserver.v1.CompleteRecommendedActionResponse", []);
    }
  }),
  m3l,
  j0g = L({
    "recommended_actions_connectweb.js"() {
      "use strict";

      E(), JDn(), hr(), m3l = {
        typeName: "aiserver.v1.RecommendedActionsService",
        methods: {
          listRecommendedActions: {
            name: "ListRecommendedActions",
            I: u3l,
            O: d3l,
            kind: Se.Unary
          },
          dismissRecommendedAction: {
            name: "DismissRecommendedAction",
            I: h3l,
            O: B0g,
            kind: Se.Unary
          },
          completeRecommendedAction: {
            name: "CompleteRecommendedAction",
            I: p3l,
            O: U0g,
            kind: Se.Unary
          }
        }
      };
    }
  }),
  e3n,
  VMe,
  $0g,
  H0g,
  ISs = L({
    "remote_agent_host_tunnel_pb.js"() {
      "use strict";

      E(), hr(), e3n = x.makeMessageType("aiserver.v1.RemoteAgentHostFrame", () => [{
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
        T: x.getEnumType(VMe)
      }, {
        no: 5,
        name: "error",
        kind: "scalar",
        T: 9
      }]), VMe = x.makeEnum("aiserver.v1.RemoteAgentHostFrame.Kind", [{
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
      }]), $0g = x.makeMessageType("aiserver.v1.RemoteAgentHostTunnelSettings", () => [{
        no: 1,
        name: "protocol_revision",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "initial_window_bytes",
        kind: "scalar",
        T: 13
      }, {
        no: 3,
        name: "initial_window_frames",
        kind: "scalar",
        T: 13
      }]), H0g = x.makeMessageType("aiserver.v1.RemoteAgentHostWindowUpdate", () => [{
        no: 1,
        name: "bytes",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "frames",
        kind: "scalar",
        T: 13
      }]);
    }
  }),
  f3l,
  W0g,
  G0g,
  t3n,
  xSs,
  g3l,
  v3l,
  q0g,
  z0g,
  V0g,
  K0g,
  Y0g,
  X0g,
  Q0g,
  Z0g,
  _3l,
  J0g,
  ewg,
  twg,
  nwg,
  iwg,
  rwg,
  swg,
  owg,
  awg,
  lwg,
  cwg,
  uwg,
  dwg,
  hwg,
  pwg,
  mwg,
  fwg,
  gwg,
  vwg,
  _wg,
  bwg,
  b3l,
  ywg,
  Swg,
  kwg,
  wwg,
  Cwg,
  Twg,
  Ewg = L({
    "remote_agent_host_presence_pb.js"() {
      "use strict";

      E(), hr(), hrm(), f3l = x.makeEnum("aiserver.v1.RemoteAgentHostControllerMethod", [{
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
      }]), W0g = x.makeEnum("aiserver.v1.RemoteAgentHostTargetPresence", [{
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
      }]), G0g = x.makeEnum("aiserver.v1.RemoteAgentHostControllerPairing", [{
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
      }]), t3n = x.makeEnum("aiserver.v1.RemoteControlV2RegistrationState", [{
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
      }]), xSs = x.makeEnum("aiserver.v1.RemoteControlV2RegistrationReason", [{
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
      }]), g3l = x.makeEnum("aiserver.v1.RemoteAgentHostDisabledReason", [{
        no: 0,
        name: "REMOTE_AGENT_HOST_DISABLED_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "REMOTE_AGENT_HOST_DISABLED_REASON_DISABLED",
        localName: "DISABLED"
      }, {
        no: 2,
        name: "REMOTE_AGENT_HOST_DISABLED_REASON_KEY_MISMATCH",
        localName: "KEY_MISMATCH"
      }, {
        no: 3,
        name: "REMOTE_AGENT_HOST_DISABLED_REASON_KEYLESS",
        localName: "KEYLESS"
      }, {
        no: 4,
        name: "REMOTE_AGENT_HOST_DISABLED_REASON_RETIRED",
        localName: "RETIRED"
      }]), v3l = x.makeEnum("aiserver.v1.ControllerTrustStatus", [{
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
      }]), q0g = x.makeMessageType("aiserver.v1.GetRemoteControlV2UserSettingsRequest", []), z0g = x.makeMessageType("aiserver.v1.GetRemoteControlV2UserSettingsResponse", () => [{
        no: 1,
        name: "settings",
        kind: "message",
        T: uZr
      }, {
        no: 2,
        name: "policy",
        kind: "message",
        T: cZr
      }]), V0g = x.makeMessageType("aiserver.v1.UpdateRemoteControlV2UserSettingsRequest", () => [{
        no: 1,
        name: "settings",
        kind: "message",
        T: uZr
      }]), K0g = x.makeMessageType("aiserver.v1.UpdateRemoteControlV2UserSettingsResponse", () => [{
        no: 1,
        name: "settings",
        kind: "message",
        T: uZr
      }, {
        no: 2,
        name: "policy",
        kind: "message",
        T: cZr
      }]), Y0g = x.makeMessageType("aiserver.v1.CallAgentHostRequest", () => [{
        no: 1,
        name: "target_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "method",
        kind: "enum",
        T: x.getEnumType(f3l)
      }, {
        no: 3,
        name: "data",
        kind: "scalar",
        T: 12
      }]), X0g = x.makeMessageType("aiserver.v1.CallAgentHostResponse", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 12
      }]), Q0g = x.makeMessageType("aiserver.v1.StreamAgentHostRequest", () => [{
        no: 1,
        name: "target_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "method",
        kind: "enum",
        T: x.getEnumType(f3l)
      }, {
        no: 3,
        name: "data",
        kind: "scalar",
        T: 12
      }]), Z0g = x.makeMessageType("aiserver.v1.StreamAgentHostResponse", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "keepalive",
        kind: "scalar",
        T: 8
      }]), _3l = x.makeMessageType("aiserver.v1.SharedRemoteAgentHostTarget", () => [{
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
        T: x.getEnumType(W0g)
      }, {
        no: 5,
        name: "enrollment_generation",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "controller_pairing",
        kind: "enum",
        T: x.getEnumType(G0g)
      }, {
        no: 7,
        name: "reset_at_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }]), J0g = x.makeMessageType("aiserver.v1.ListSharedTargetsRequest", () => [{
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
      }]), ewg = x.makeMessageType("aiserver.v1.ListSharedTargetsResponse", () => [{
        no: 1,
        name: "targets",
        kind: "message",
        T: _3l,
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
        T: _3l,
        repeated: !0
      }]), twg = x.makeMessageType("aiserver.v1.RevokeSharedTargetRequest", () => [{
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
      }]), nwg = x.makeMessageType("aiserver.v1.RevokeSharedTargetResponse", () => [{
        no: 1,
        name: "affected_generation",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "current_generation",
        kind: "scalar",
        T: 5
      }]), iwg = x.makeMessageType("aiserver.v1.GetSharedTargetRegistrationStateRequest", () => [{
        no: 1,
        name: "target_id",
        kind: "scalar",
        T: 9
      }]), rwg = x.makeMessageType("aiserver.v1.GetSharedTargetRegistrationStateResponse", () => [{
        no: 1,
        name: "state",
        kind: "enum",
        T: x.getEnumType(t3n)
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
      }]), swg = x.makeMessageType("aiserver.v1.EnableSharedTargetRequest", () => [{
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
        T: x.getEnumType(xSs),
        opt: !0
      }, {
        no: 5,
        name: "public_key_jwk",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), owg = x.makeMessageType("aiserver.v1.EnableSharedTargetResponse", () => [{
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
      }]), awg = x.makeMessageType("aiserver.v1.RemoteAgentHostDisabledDetail", () => [{
        no: 1,
        name: "reason",
        kind: "enum",
        T: x.getEnumType(g3l)
      }, {
        no: 2,
        name: "affected_generation",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "current_generation",
        kind: "scalar",
        T: 5
      }]), lwg = x.makeMessageType("aiserver.v1.RemoteAgentHostSupersededDetail", []), cwg = x.makeMessageType("aiserver.v1.TrustControllerRequest", () => [{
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
      }]), uwg = x.makeMessageType("aiserver.v1.TrustControllerResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: x.getEnumType(v3l)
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
      }]), dwg = x.makeMessageType("aiserver.v1.GetControllerTrustStatusRequest", () => [{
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
      }]), hwg = x.makeMessageType("aiserver.v1.GetControllerTrustStatusResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: x.getEnumType(v3l)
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
      }]), pwg = x.makeMessageType("aiserver.v1.ListPendingControllerApprovalsRequest", () => [{
        no: 1,
        name: "target_id",
        kind: "scalar",
        T: 9
      }]), mwg = x.makeMessageType("aiserver.v1.PendingControllerApproval", () => [{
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
      }]), fwg = x.makeMessageType("aiserver.v1.ListPendingControllerApprovalsResponse", () => [{
        no: 1,
        name: "approvals",
        kind: "message",
        T: mwg,
        repeated: !0
      }]), gwg = x.makeMessageType("aiserver.v1.ApproveControllerRequest", () => [{
        no: 1,
        name: "challenge_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "signature",
        kind: "scalar",
        T: 9
      }]), vwg = x.makeMessageType("aiserver.v1.ApproveControllerResponse", () => [{
        no: 1,
        name: "controller",
        kind: "message",
        T: b3l
      }]), _wg = x.makeMessageType("aiserver.v1.RejectControllerRequest", () => [{
        no: 1,
        name: "challenge_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "signature",
        kind: "scalar",
        T: 9
      }]), bwg = x.makeMessageType("aiserver.v1.RejectControllerResponse", []), b3l = x.makeMessageType("aiserver.v1.TrustedController", () => [{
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
      }]), ywg = x.makeMessageType("aiserver.v1.ListControllersRequest", () => [{
        no: 1,
        name: "target_id",
        kind: "scalar",
        T: 9
      }]), Swg = x.makeMessageType("aiserver.v1.ListControllersResponse", () => [{
        no: 1,
        name: "controllers",
        kind: "message",
        T: b3l,
        repeated: !0
      }]), kwg = x.makeMessageType("aiserver.v1.RevokeControllerRequest", () => [{
        no: 1,
        name: "thumbprint",
        kind: "scalar",
        T: 9
      }]), wwg = x.makeMessageType("aiserver.v1.RevokeControllerResponse", []), Cwg = x.makeMessageType("aiserver.v1.UnpairControllerRequest", () => [{
        no: 1,
        name: "thumbprint",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "target_id",
        kind: "scalar",
        T: 9
      }]), Twg = x.makeMessageType("aiserver.v1.UnpairControllerResponse", []);
    }
  }),
  nNi,
  Iwg = L({
    "remote_agent_host_presence_connectweb.js"() {
      "use strict";

      E(), ISs(), hr(), Ewg(), nNi = {
        typeName: "aiserver.v1.RemoteAgentHostPresenceService",
        methods: {
          connectTarget: {
            name: "ConnectTarget",
            I: e3n,
            O: e3n,
            kind: Se.BiDiStreaming
          },
          listSharedTargets: {
            name: "ListSharedTargets",
            I: J0g,
            O: ewg,
            kind: Se.Unary
          },
          revokeSharedTarget: {
            name: "RevokeSharedTarget",
            I: twg,
            O: nwg,
            kind: Se.Unary
          },
          getSharedTargetRegistrationState: {
            name: "GetSharedTargetRegistrationState",
            I: iwg,
            O: rwg,
            kind: Se.Unary
          },
          enableSharedTarget: {
            name: "EnableSharedTarget",
            I: swg,
            O: owg,
            kind: Se.Unary
          },
          callAgentHost: {
            name: "CallAgentHost",
            I: Y0g,
            O: X0g,
            kind: Se.Unary
          },
          streamAgentHost: {
            name: "StreamAgentHost",
            I: Q0g,
            O: Z0g,
            kind: Se.ServerStreaming
          },
          trustController: {
            name: "TrustController",
            I: cwg,
            O: uwg,
            kind: Se.Unary
          },
          getControllerTrustStatus: {
            name: "GetControllerTrustStatus",
            I: dwg,
            O: hwg,
            kind: Se.Unary
          },
          listPendingControllerApprovals: {
            name: "ListPendingControllerApprovals",
            I: pwg,
            O: fwg,
            kind: Se.Unary
          },
          approveController: {
            name: "ApproveController",
            I: gwg,
            O: vwg,
            kind: Se.Unary
          },
          rejectController: {
            name: "RejectController",
            I: _wg,
            O: bwg,
            kind: Se.Unary
          },
          listControllers: {
            name: "ListControllers",
            I: ywg,
            O: Swg,
            kind: Se.Unary
          },
          revokeController: {
            name: "RevokeController",
            I: kwg,
            O: wwg,
            kind: Se.Unary
          },
          unpairController: {
            name: "UnpairController",
            I: Cwg,
            O: Twg,
            kind: Se.Unary
          },
          getRemoteControlV2UserSettings: {
            name: "GetRemoteControlV2UserSettings",
            I: q0g,
            O: z0g,
            kind: Se.Unary
          },
          updateRemoteControlV2UserSettings: {
            name: "UpdateRemoteControlV2UserSettings",
            I: V0g,
            O: K0g,
            kind: Se.Unary
          }
        }
      };
    }
  }),
  Ic,
  ASs,
  j$ = L({
    "origin_common_pb.js"() {
      "use strict";

      E(), hr(), Ic = x.makeMessageType("origin.v1.ClientRepoIdentifier", () => [{
        no: 1,
        name: "org",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }]), ASs = x.makeMessageType("origin.v1.GithubRepoIdentifier", () => [{
        no: 1,
        name: "owner",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repo",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "enterprise_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
    }
  }),
  y3l,
  z9e,
  QVe,
  S3l,
  xwg,
  Awg,
  $V,
  lQt,
  RSs,
  Rwg,
  k3l,
  w3l,
  Pwg,
  iNi,
  PSs,
  Mwg,
  Dwg,
  Nwg,
  Lwg,
  Owg,
  Fwg,
  Bwg,
  Uwg,
  jwg,
  $wg,
  C3l,
  Hwg,
  Wwg,
  Gwg,
  qwg,
  zwg,
  Vwg,
  Kwg,
  Ywg,
  Xwg,
  Qwg,
  Zwg,
  Jwg,
  eCg,
  tCg,
  nCg,
  iCg,
  rCg,
  n3n,
  sCg,
  oCg,
  aCg,
  lCg,
  FTe,
  cCg,
  uCg,
  dCg,
  hCg,
  pCg,
  mCg,
  fCg,
  T3l,
  gCg,
  vCg,
  _Cg,
  Jxt,
  bCg,
  yCg,
  SCg,
  kCg,
  wCg,
  CCg,
  TCg,
  MSs,
  DSs,
  E3l,
  ECg,
  ICg,
  xCg,
  BTe,
  ACg,
  RCg,
  PCg,
  MCg,
  DCg,
  NCg,
  LCg,
  OCg,
  FCg,
  BCg,
  UCg,
  jCg,
  I3l,
  $Cg,
  HCg