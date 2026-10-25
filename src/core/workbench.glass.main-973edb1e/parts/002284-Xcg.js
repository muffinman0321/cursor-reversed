Xcg = L({
    "pty_host_service_pb.js"() {
      "use strict";

      E(), hr(), G2l = x.makeMessageType("agent.v1.Process", () => [{
        no: 1,
        name: "shell",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "args",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Lcg = x.makeMessageType("agent.v1.SpawnPtyRequest", () => [{
        no: 1,
        name: "process",
        kind: "message",
        T: G2l,
        opt: !0
      }, {
        no: 2,
        name: "cwd",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "env",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 9
        }
      }, {
        no: 4,
        name: "cols",
        kind: "scalar",
        T: 13
      }, {
        no: 5,
        name: "rows",
        kind: "scalar",
        T: 13
      }]), Ocg = x.makeMessageType("agent.v1.SpawnPtyResponse", () => [{
        no: 1,
        name: "pty_id",
        kind: "scalar",
        T: 9
      }]), Fcg = x.makeMessageType("agent.v1.AttachPtyRequest", () => [{
        no: 1,
        name: "pty_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "last_event_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Bcg = x.makeMessageType("agent.v1.PtyEvent", () => [{
        no: 1,
        name: "event_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "pty_data",
        kind: "message",
        T: Ucg,
        oneof: "data"
      }, {
        no: 3,
        name: "pty_exited",
        kind: "message",
        T: jcg,
        oneof: "data"
      }]), Ucg = x.makeMessageType("agent.v1.PtyData", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 12
      }]), jcg = x.makeMessageType("agent.v1.PtyExited", () => [{
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "signal",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), $cg = x.makeMessageType("agent.v1.SendInputRequest", () => [{
        no: 1,
        name: "pty_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "data",
        kind: "scalar",
        T: 12
      }]), Hcg = x.makeMessageType("agent.v1.SendInputResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]), Wcg = x.makeMessageType("agent.v1.ResizePtyRequest", () => [{
        no: 1,
        name: "pty_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "cols",
        kind: "scalar",
        T: 13
      }, {
        no: 3,
        name: "rows",
        kind: "scalar",
        T: 13
      }]), Gcg = x.makeMessageType("agent.v1.ResizePtyResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]), qcg = x.makeMessageType("agent.v1.ListPtysRequest", []), zcg = x.makeMessageType("agent.v1.ListPtysResponse", () => [{
        no: 1,
        name: "ptys",
        kind: "message",
        T: Vcg,
        repeated: !0
      }]), Vcg = x.makeMessageType("agent.v1.PtyInfo", () => [{
        no: 1,
        name: "pty_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "shell",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "cwd",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "cols",
        kind: "scalar",
        T: 13
      }, {
        no: 5,
        name: "rows",
        kind: "scalar",
        T: 13
      }, {
        no: 6,
        name: "pid",
        kind: "scalar",
        T: 5
      }, {
        no: 7,
        name: "process_args",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Kcg = x.makeMessageType("agent.v1.TerminatePtyRequest", () => [{
        no: 1,
        name: "pty_id",
        kind: "scalar",
        T: 9
      }]), Ycg = x.makeMessageType("agent.v1.TerminatePtyResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  XVe,
  Z1s,
  Qcg,
  Zcg,
  Jcg,
  eug,
  tug,
  nug,
  iug,
  rug,
  L3i = L({
    "tmux_session_service_pb.js"() {
      "use strict";

      E(), hr(), Xcg(), XVe = x.makeEnum("agent.v1.TmuxSessionKind", [{
        no: 0,
        name: "TMUX_SESSION_KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "TMUX_SESSION_KIND_USER_MANUAL",
        localName: "USER_MANUAL"
      }, {
        no: 2,
        name: "TMUX_SESSION_KIND_AGENT_BACKGROUND",
        localName: "AGENT_BACKGROUND"
      }, {
        no: 3,
        name: "TMUX_SESSION_KIND_AGENT_INTERACTIVE",
        localName: "AGENT_INTERACTIVE"
      }]), Z1s = x.makeMessageType("agent.v1.TmuxSession", () => [{
        no: 1,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "session_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "display_name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "kind",
        kind: "enum",
        T: x.getEnumType(XVe)
      }, {
        no: 5,
        name: "cwd",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "shell",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "process_args",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 8,
        name: "created_at_unix_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 9,
        name: "attached_client_count",
        kind: "scalar",
        T: 13
      }]), Qcg = x.makeMessageType("agent.v1.CreateTmuxSessionRequest", () => [{
        no: 1,
        name: "session_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "display_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "kind",
        kind: "enum",
        T: x.getEnumType(XVe)
      }, {
        no: 4,
        name: "process",
        kind: "message",
        T: G2l,
        opt: !0
      }, {
        no: 5,
        name: "cwd",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "env",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 9
        }
      }]), Zcg = x.makeMessageType("agent.v1.CreateTmuxSessionResponse", () => [{
        no: 1,
        name: "session",
        kind: "message",
        T: Z1s
      }]), Jcg = x.makeMessageType("agent.v1.ListTmuxSessionsRequest", []), eug = x.makeMessageType("agent.v1.ListTmuxSessionsResponse", () => [{
        no: 1,
        name: "sessions",
        kind: "message",
        T: Z1s,
        repeated: !0
      }]), tug = x.makeMessageType("agent.v1.KillTmuxSessionRequest", () => [{
        no: 1,
        name: "session_id",
        kind: "scalar",
        T: 9
      }]), nug = x.makeMessageType("agent.v1.KillTmuxSessionResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]), iug = x.makeMessageType("agent.v1.AttachTmuxSessionRequest", () => [{
        no: 1,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "cols",
        kind: "scalar",
        T: 13
      }, {
        no: 3,
        name: "rows",
        kind: "scalar",
        T: 13
      }]), rug = x.makeMessageType("agent.v1.AttachTmuxSessionResponse", () => [{
        no: 1,
        name: "pty_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "session",
        kind: "message",
        T: Z1s
      }]);
    }
  }),
  q2l,
  sug = L({
    "tmux_session_service_connectweb.js"() {
      "use strict";

      E(), L3i(), hr(), q2l = {
        typeName: "agent.v1.TmuxSessionService",
        methods: {
          createSession: {
            name: "CreateSession",
            I: Qcg,
            O: Zcg,
            kind: Se.Unary
          },
          listSessions: {
            name: "ListSessions",
            I: Jcg,
            O: eug,
            kind: Se.Unary
          },
          killSession: {
            name: "KillSession",
            I: tug,
            O: nug,
            kind: Se.Unary
          },
          attachSession: {
            name: "AttachSession",
            I: iug,
            O: rug,
            kind: Se.Unary
          }
        }
      };
    }
  }),
  z2l,
  oug = L({
    "bugbot_connectweb.js"() {
      "use strict";

      E(), lBt(), hr(), z2l = {
        typeName: "aiserver.v1.BugbotService",
        methods: {
          logDeeplinkEvent: {
            name: "LogDeeplinkEvent",
            I: Jxd,
            O: eAd,
            kind: Se.Unary
          },
          getEncryptedBugData: {
            name: "GetEncryptedBugData",
            I: I9o,
            O: tAd,
            kind: Se.Unary
          },
          getEncryptedBugDataMultiple: {
            name: "GetEncryptedBugDataMultiple",
            I: x9o,
            O: nAd,
            kind: Se.Unary
          },
          addBugbotFeedback: {
            name: "AddBugbotFeedback",
            I: iAd,
            O: rAd,
            kind: Se.Unary
          },
          getBugBotRunEta: {
            name: "GetBugBotRunEta",
            I: sAd,
            O: oAd,
            kind: Se.Unary
          }
        }
      };
    }
  }),
  aug,
  J1s,
  rQt,
  V2l,
  lug,
  O3i,
  W9e,
  _ye,
  K2l,
  Y2l,
  WDn,
  X2l,
  cug,
  GDn,
  F3i,
  uug,
  Q2l,
  dug,
  Z2l,
  hug,
  J2l,
  pug,
  ePl,
  mug,
  tPl,
  fug,
  gug,
  vug,
  B3i,
  _ug,
  bug,
  nPl,
  yug,
  Sug,
  iPl,
  rPl,
  kug,
  sPl,
  wug,
  oPl,
  Cug,
  U3i,
  Tug,
  Eug,
  aPl,
  lPl,
  Iug,
  cPl,
  uPl,
  dPl,
  xug,
  hPl,
  Aug,
  pPl,
  Rug,
  Pug,
  Mug,
  Dug,
  Nug,
  Lug,
  Oug,
  Fug,
  Bug