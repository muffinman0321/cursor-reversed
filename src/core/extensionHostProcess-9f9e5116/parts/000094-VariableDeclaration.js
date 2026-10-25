var fcn = t.makeEnum("agent.v1.WorkerExitReason", [{
    no: 0,
    name: "WORKER_EXIT_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "WORKER_EXIT_REASON_USER_SIGNAL",
    localName: "USER_SIGNAL"
  }, {
    no: 2,
    name: "WORKER_EXIT_REASON_RELEASED_BY_BRIDGE",
    localName: "RELEASED_BY_BRIDGE"
  }, {
    no: 3,
    name: "WORKER_EXIT_REASON_CLAIM_MISMATCH",
    localName: "CLAIM_MISMATCH"
  }, {
    no: 4,
    name: "WORKER_EXIT_REASON_COMPUTER_USE_DISPLAY_EXITED",
    localName: "COMPUTER_USE_DISPLAY_EXITED"
  }]),
  Ecn = t.makeEnum("agent.v1.AgentStoreClaimMountKind", [{
    no: 0,
    name: "AGENT_STORE_CLAIM_MOUNT_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_STORE_CLAIM_MOUNT_KIND_SELF",
    localName: "SELF"
  }, {
    no: 2,
    name: "AGENT_STORE_CLAIM_MOUNT_KIND_USER",
    localName: "USER"
  }, {
    no: 3,
    name: "AGENT_STORE_CLAIM_MOUNT_KIND_TEAM",
    localName: "TEAM"
  }, {
    no: 4,
    name: "AGENT_STORE_CLAIM_MOUNT_KIND_AUTOMATION",
    localName: "AUTOMATION"
  }, {
    no: 5,
    name: "AGENT_STORE_CLAIM_MOUNT_KIND_CLOUD_PEER",
    localName: "CLOUD_PEER"
  }]),
  Rcn = t.makeEnum("agent.v1.DesktopControlMode", [{
    no: 0,
    name: "DESKTOP_CONTROL_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DESKTOP_CONTROL_MODE_VIEW_ONLY",
    localName: "VIEW_ONLY"
  }, {
    no: 2,
    name: "DESKTOP_CONTROL_MODE_CONTROL",
    localName: "CONTROL"
  }]),
  PX = t.makeMessageType("agent.v1.Frame", () => [{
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
    T: t.getEnumType(Scn)
  }, {
    no: 5,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "worker_health",
    kind: "message",
    T: Ccn
  }, {
    no: 8,
    name: "goodbye",
    kind: "message",
    T: ycn
  }]),
  Scn = t.makeEnum("agent.v1.Frame.Kind", [{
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
  }]),
  ycn = t.makeMessageType("agent.v1.WorkerGoodbye", () => [{
    no: 1,
    name: "exit_reason",
    kind: "enum",
    T: t.getEnumType(fcn)
  }]),
  Ccn = t.makeMessageType("agent.v1.WorkerHealth", () => [{
    no: 1,
    name: "window_closed_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "event_loop_delay_p99_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "event_loop_delay_max_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "host_cpu_busy_ratio",
    kind: "scalar",
    T: 1
  }, {
    no: 5,
    name: "load_avg_1m",
    kind: "scalar",
    T: 1
  }, {
    no: 6,
    name: "cpu_count",
    kind: "scalar",
    T: 13
  }, {
    no: 7,
    name: "memory_used_ratio",
    kind: "scalar",
    T: 1
  }, {
    no: 8,
    name: "inflight_requests",
    kind: "scalar",
    T: 13
  }, {
    no: 9,
    name: "process_uptime_ms",
    kind: "scalar",
    T: 3
  }]),
  hu = t.makeMessageType("agent.v1.Empty", []),
  Icn = t.makeMessageType("agent.v1.AgentStoreClaimConfig", () => [{
    no: 1,
    name: "self",
    kind: "message",
    T: Acn
  }, {
    no: 2,
    name: "mounts",
    kind: "message",
    T: Ncn,
    repeated: !0
  }, {
    no: 3,
    name: "store_backed_artifacts_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "user_store_skills_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Acn = t.makeMessageType("agent.v1.AgentStoreSelfClaimConfig", []),
  Ncn = t.makeMessageType("agent.v1.AgentStoreClaimMount", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(Ecn)
  }, {
    no: 2,
    name: "source_id",
    kind: "scalar",
    T: 9
  }]),
  Mcn = t.makeMessageType("agent.v1.ClaimWorkerRequest", () => [{
    no: 1,
    name: "http_mcp_config_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mcp_config_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "agent_store_claim_config",
    kind: "message",
    T: Icn
  }, {
    no: 5,
    name: "user_email",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "repo_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "repos",
    kind: "message",
    T: Ocn,
    repeated: !0
  }, {
    no: 8,
    name: "machine_resources_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "windows_shell_routing_disabled",
    kind: "scalar",
    T: 8
  }]),
  Ocn = t.makeMessageType("agent.v1.ClaimWorkerRepo", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "ref",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "primary",
    kind: "scalar",
    T: 8
  }]),
  Pcn = t.makeMessageType("agent.v1.ReleaseWorkerRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  bcn = t.makeMessageType("agent.v1.OpenDesktopSessionRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "worker_session_secret",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "control_mode",
    kind: "enum",
    T: t.getEnumType(Rcn)
  }]),
  Dcn = t.makeMessageType("agent.v1.OpenDesktopSessionResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "unavailable_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Ucn = t.makeMessageType("agent.v1.DesktopStreamStart", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "worker_session_secret",
    kind: "scalar",
    T: 9
  }]),
  bX = t.makeMessageType("agent.v1.DesktopChunk", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  wcn = t.makeMessageType("agent.v1.DesktopStreamClientMessage", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: Ucn,
    oneof: "message"
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: bX,
    oneof: "message"
  }, {
    no: 3,
    name: "ping",
    kind: "message",
    T: DX,
    oneof: "message"
  }, {
    no: 4,
    name: "close",
    kind: "message",
    T: UX,
    oneof: "message"
  }]),
  Lcn = t.makeMessageType("agent.v1.DesktopStreamServerMessage", () => [{
    no: 1,
    name: "chunk",
    kind: "message",
    T: bX,
    oneof: "message"
  }, {
    no: 2,
    name: "ping",
    kind: "message",
    T: DX,
    oneof: "message"
  }, {
    no: 3,
    name: "close",
    kind: "message",
    T: UX,
    oneof: "message"
  }]),
  DX = t.makeMessageType("agent.v1.DesktopPing", () => [{
    no: 1,
    name: "nonce",
    kind: "scalar",
    T: 4
  }]),
  UX = t.makeMessageType("agent.v1.DesktopClose", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  Gcn = t.makeMessageType("agent.v1.PrefetchCursorServerRequest", () => [{
    no: 1,
    name: "commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  xcn = t.makeMessageType("agent.v1.PrefetchCursorServerResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "already_downloaded",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "unavailable_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Bcn = t.makeMessageType("agent.v1.StartCursorServerRequest", () => [{
    no: 1,
    name: "commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "hold_if_pinned",
    kind: "scalar",
    T: 8
  }]),
  Fcn = t.makeMessageType("agent.v1.StartCursorServerResponse", () => [{
    no: 1,
    name: "port",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "connection_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "unavailable_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  qcn = t.makeMessageType("agent.v1.OpenCursorServerConnectionRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "worker_connection_secret",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "port",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  Hcn = t.makeMessageType("agent.v1.OpenCursorServerConnectionResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "unavailable_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Vcn = t.makeMessageType("agent.v1.CursorServerStreamStart", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "worker_connection_secret",
    kind: "scalar",
    T: 9
  }]),
  wX = t.makeMessageType("agent.v1.CursorServerChunk", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  LX = t.makeMessageType("agent.v1.CursorServerPing", () => [{
    no: 1,
    name: "nonce",
    kind: "scalar",
    T: 4
  }]),
  GX = t.makeMessageType("agent.v1.CursorServerClose", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  Wcn = t.makeMessageType("agent.v1.CursorServerStreamClientMessage", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: Vcn,
    oneof: "message"
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: wX,
    oneof: "message"
  }, {
    no: 3,
    name: "ping",
    kind: "message",
    T: LX,
    oneof: "message"
  }, {
    no: 4,
    name: "close",
    kind: "message",
    T: GX,
    oneof: "message"
  }]),
  Kcn = t.makeMessageType("agent.v1.CursorServerStreamServerMessage", () => [{
    no: 1,
    name: "chunk",
    kind: "message",
    T: wX,
    oneof: "message"
  }, {
    no: 2,
    name: "ping",
    kind: "message",
    T: LX,
    oneof: "message"
  }, {
    no: 3,
    name: "close",
    kind: "message",
    T: GX,
    oneof: "message"
  }]),
  $cn = {
    typeName: "agent.v1.PrivateWorkerBridgeExternalService",
    methods: {
      connect: {
        name: "Connect",
        I: PX,
        O: PX,
        kind: c.BiDiStreaming
      },
      desktopStream: {
        name: "DesktopStream",
        I: wcn,
        O: Lcn,
        kind: c.BiDiStreaming
      },
      cursorServerStream: {
        name: "CursorServerStream",
        I: Wcn,
        O: Kcn,
        kind: c.BiDiStreaming
      }
    }
  },
  zcn = {
    typeName: "agent.v1.LifecycleService",
    methods: {
      resetInstance: {
        name: "ResetInstance",
        I: hu,
        O: hu,
        kind: c.Unary
      },
      renewInstance: {
        name: "RenewInstance",
        I: hu,
        O: hu,
        kind: c.Unary
      },
      claimWorker: {
        name: "ClaimWorker",
        I: Mcn,
        O: hu,
        kind: c.Unary
      },
      releaseWorker: {
        name: "ReleaseWorker",
        I: Pcn,
        O: hu,
        kind: c.Unary
      },
      openDesktopSession: {
        name: "OpenDesktopSession",
        I: bcn,
        O: Dcn,
        kind: c.Unary
      },
      prefetchCursorServer: {
        name: "PrefetchCursorServer",
        I: Gcn,
        O: xcn,
        kind: c.Unary
      },
      startCursorServer: {
        name: "StartCursorServer",
        I: Bcn,
        O: Fcn,
        kind: c.Unary
      },
      openCursorServerConnection: {
        name: "OpenCursorServerConnection",
        I: qcn,
        O: Hcn,
        kind: c.Unary
      }
    }
  };
T(), T();
var xX = t.makeMessageType("agent.v1.Process", () => [{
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
  }]),
  Ycn = t.makeMessageType("agent.v1.SpawnPtyRequest", () => [{
    no: 1,
    name: "process",
    kind: "message",
    T: xX,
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
  }]),
  jcn = t.makeMessageType("agent.v1.SpawnPtyResponse", () => [{
    no: 1,
    name: "pty_id",
    kind: "scalar",
    T: 9
  }]),
  Xcn = t.makeMessageType("agent.v1.AttachPtyRequest", () => [{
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
  }]),
  Jcn = t.makeMessageType("agent.v1.PtyEvent", () => [{
    no: 1,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pty_data",
    kind: "message",
    T: Qcn,
    oneof: "data"
  }, {
    no: 3,
    name: "pty_exited",
    kind: "message",
    T: Zcn,
    oneof: "data"
  }]),
  Qcn = t.makeMessageType("agent.v1.PtyData", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  Zcn = t.makeMessageType("agent.v1.PtyExited", () => [{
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
  }]),
  edn = t.makeMessageType("agent.v1.SendInputRequest", () => [{
    no: 1,
    name: "pty_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  ndn = t.makeMessageType("agent.v1.SendInputResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  adn = t.makeMessageType("agent.v1.ResizePtyRequest", () => [{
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
  }]),
  tdn = t.makeMessageType("agent.v1.ResizePtyResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  rdn = t.makeMessageType("agent.v1.ListPtysRequest", []),
  sdn = t.makeMessageType("agent.v1.ListPtysResponse", () => [{
    no: 1,
    name: "ptys",
    kind: "message",
    T: odn,
    repeated: !0
  }]),
  odn = t.makeMessageType("agent.v1.PtyInfo", () => [{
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
  }]),
  idn = t.makeMessageType("agent.v1.TerminatePtyRequest", () => [{
    no: 1,
    name: "pty_id",
    kind: "scalar",
    T: 9
  }]),
  ldn = t.makeMessageType("agent.v1.TerminatePtyResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  mdn = {
    typeName: "agent.v1.PtyHostService",
    methods: {
      spawnPty: {
        name: "SpawnPty",
        I: Ycn,
        O: jcn,
        kind: c.Unary
      },
      attachPty: {
        name: "AttachPty",
        I: Xcn,
        O: Jcn,
        kind: c.ServerStreaming
      },
      sendInput: {
        name: "SendInput",
        I: edn,
        O: ndn,
        kind: c.Unary
      },
      resizePty: {
        name: "ResizePty",
        I: adn,
        O: tdn,
        kind: c.Unary
      },
      listPtys: {
        name: "ListPtys",
        I: rdn,
        O: sdn,
        kind: c.Unary
      },
      terminatePty: {
        name: "TerminatePty",
        I: idn,
        O: ldn,
        kind: c.Unary
      }
    }
  };
T(), T();
var BX = t.makeEnum("agent.v1.TmuxSessionKind", [{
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
  }]),
  rw = t.makeMessageType("agent.v1.TmuxSession", () => [{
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
    T: t.getEnumType(BX)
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
  }]),
  cdn = t.makeMessageType("agent.v1.CreateTmuxSessionRequest", () => [{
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
    T: t.getEnumType(BX)
  }, {
    no: 4,
    name: "process",
    kind: "message",
    T: xX,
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
  }]),
  ddn = t.makeMessageType("agent.v1.CreateTmuxSessionResponse", () => [{
    no: 1,
    name: "session",
    kind: "message",
    T: rw
  }]),
  udn = t.makeMessageType("agent.v1.ListTmuxSessionsRequest", []),
  pdn = t.makeMessageType("agent.v1.ListTmuxSessionsResponse", () => [{
    no: 1,
    name: "sessions",
    kind: "message",
    T: rw,
    repeated: !0
  }]),
  _dn = t.makeMessageType("agent.v1.KillTmuxSessionRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  Tdn = t.makeMessageType("agent.v1.KillTmuxSessionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  gdn = t.makeMessageType("agent.v1.AttachTmuxSessionRequest", () => [{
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
  }]),
  kdn = t.makeMessageType("agent.v1.AttachTmuxSessionResponse", () => [{
    no: 1,
    name: "pty_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session",
    kind: "message",
    T: rw
  }]),
  vdn = {
    typeName: "agent.v1.TmuxSessionService",
    methods: {
      createSession: {
        name: "CreateSession",
        I: cdn,
        O: ddn,
        kind: c.Unary
      },
      listSessions: {
        name: "ListSessions",
        I: udn,
        O: pdn,
        kind: c.Unary
      },
      killSession: {
        name: "KillSession",
        I: _dn,
        O: Tdn,
        kind: c.Unary
      },
      attachSession: {
        name: "AttachSession",
        I: gdn,
        O: kdn,
        kind: c.Unary
      }
    }
  },
  FX = {
    "agent.v1.AgentHostService": yin,
    "agent.v1.AgentService": yln,
    "agent.v1.ControlService": lcn,
    "agent.v1.ExecService": _cn,
    "agent.v1.PrivateWorkerApiService": hcn,
    "agent.v1.PrivateWorkerBridgeExternalService": $cn,
    "agent.v1.LifecycleService": zcn,
    "agent.v1.PtyHostService": mdn,
    "agent.v1.TmuxSessionService": vdn
  };
T(), T(), T();