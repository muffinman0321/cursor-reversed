var v$b = S.makeEnum("agent.v1.WorkerExitReason", [{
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
  _$b = S.makeEnum("agent.v1.AgentStoreClaimMountKind", [{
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
  b$b = S.makeEnum("agent.v1.DesktopControlMode", [{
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
  Q9p = S.makeMessageType("agent.v1.Frame", () => [{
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
    T: S.getEnumType(y$b)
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
    T: k$b
  }, {
    no: 8,
    name: "goodbye",
    kind: "message",
    T: S$b
  }]),
  y$b = S.makeEnum("agent.v1.Frame.Kind", [{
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
  S$b = S.makeMessageType("agent.v1.WorkerGoodbye", () => [{
    no: 1,
    name: "exit_reason",
    kind: "enum",
    T: S.getEnumType(v$b)
  }]),
  k$b = S.makeMessageType("agent.v1.WorkerHealth", () => [{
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
  wJt = S.makeMessageType("agent.v1.Empty", []),
  w$b = S.makeMessageType("agent.v1.AgentStoreClaimConfig", () => [{
    no: 1,
    name: "self",
    kind: "message",
    T: C$b
  }, {
    no: 2,
    name: "mounts",
    kind: "message",
    T: T$b,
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
  C$b = S.makeMessageType("agent.v1.AgentStoreSelfClaimConfig", []),
  T$b = S.makeMessageType("agent.v1.AgentStoreClaimMount", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(_$b)
  }, {
    no: 2,
    name: "source_id",
    kind: "scalar",
    T: 9
  }]),
  E$b = S.makeMessageType("agent.v1.ClaimWorkerRequest", () => [{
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
    T: w$b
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
    T: I$b,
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
  I$b = S.makeMessageType("agent.v1.ClaimWorkerRepo", () => [{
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
  x$b = S.makeMessageType("agent.v1.ReleaseWorkerRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  A$b = S.makeMessageType("agent.v1.OpenDesktopSessionRequest", () => [{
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
    T: S.getEnumType(b$b)
  }]),
  R$b = S.makeMessageType("agent.v1.OpenDesktopSessionResponse", () => [{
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
  M$b = S.makeMessageType("agent.v1.DesktopStreamStart", () => [{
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
  J9p = S.makeMessageType("agent.v1.DesktopChunk", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  D$b = S.makeMessageType("agent.v1.DesktopStreamClientMessage", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: M$b,
    oneof: "message"
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: J9p,
    oneof: "message"
  }, {
    no: 3,
    name: "ping",
    kind: "message",
    T: e6p,
    oneof: "message"
  }, {
    no: 4,
    name: "close",
    kind: "message",
    T: t6p,
    oneof: "message"
  }]),
  P$b = S.makeMessageType("agent.v1.DesktopStreamServerMessage", () => [{
    no: 1,
    name: "chunk",
    kind: "message",
    T: J9p,
    oneof: "message"
  }, {
    no: 2,
    name: "ping",
    kind: "message",
    T: e6p,
    oneof: "message"
  }, {
    no: 3,
    name: "close",
    kind: "message",
    T: t6p,
    oneof: "message"
  }]),
  e6p = S.makeMessageType("agent.v1.DesktopPing", () => [{
    no: 1,
    name: "nonce",
    kind: "scalar",
    T: 4
  }]),
  t6p = S.makeMessageType("agent.v1.DesktopClose", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  L$b = S.makeMessageType("agent.v1.PrefetchCursorServerRequest", () => [{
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
  N$b = S.makeMessageType("agent.v1.PrefetchCursorServerResponse", () => [{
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
  O$b = S.makeMessageType("agent.v1.StartCursorServerRequest", () => [{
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
  F$b = S.makeMessageType("agent.v1.StartCursorServerResponse", () => [{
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
  B$b = S.makeMessageType("agent.v1.OpenCursorServerConnectionRequest", () => [{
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
  U$b = S.makeMessageType("agent.v1.OpenCursorServerConnectionResponse", () => [{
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
  $$b = S.makeMessageType("agent.v1.CursorServerStreamStart", () => [{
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
  n6p = S.makeMessageType("agent.v1.CursorServerChunk", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  i6p = S.makeMessageType("agent.v1.CursorServerPing", () => [{
    no: 1,
    name: "nonce",
    kind: "scalar",
    T: 4
  }]),
  r6p = S.makeMessageType("agent.v1.CursorServerClose", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  H$b = S.makeMessageType("agent.v1.CursorServerStreamClientMessage", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: $$b,
    oneof: "message"
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: n6p,
    oneof: "message"
  }, {
    no: 3,
    name: "ping",
    kind: "message",
    T: i6p,
    oneof: "message"
  }, {
    no: 4,
    name: "close",
    kind: "message",
    T: r6p,
    oneof: "message"
  }]),
  W$b = S.makeMessageType("agent.v1.CursorServerStreamServerMessage", () => [{
    no: 1,
    name: "chunk",
    kind: "message",
    T: n6p,
    oneof: "message"
  }, {
    no: 2,
    name: "ping",
    kind: "message",
    T: i6p,
    oneof: "message"
  }, {
    no: 3,
    name: "close",
    kind: "message",
    T: r6p,
    oneof: "message"
  }]);
yi();
var G$b = {
    typeName: "agent.v1.PrivateWorkerBridgeExternalService",
    methods: {
      connect: {
        name: "Connect",
        I: Q9p,
        O: Q9p,
        kind: se.BiDiStreaming
      },
      desktopStream: {
        name: "DesktopStream",
        I: D$b,
        O: P$b,
        kind: se.BiDiStreaming
      },
      cursorServerStream: {
        name: "CursorServerStream",
        I: H$b,
        O: W$b,
        kind: se.BiDiStreaming
      }
    }
  },
  j$b = {
    typeName: "agent.v1.LifecycleService",
    methods: {
      resetInstance: {
        name: "ResetInstance",
        I: wJt,
        O: wJt,
        kind: se.Unary
      },
      renewInstance: {
        name: "RenewInstance",
        I: wJt,
        O: wJt,
        kind: se.Unary
      },
      claimWorker: {
        name: "ClaimWorker",
        I: E$b,
        O: wJt,
        kind: se.Unary
      },
      releaseWorker: {
        name: "ReleaseWorker",
        I: x$b,
        O: wJt,
        kind: se.Unary
      },
      openDesktopSession: {
        name: "OpenDesktopSession",
        I: A$b,
        O: R$b,
        kind: se.Unary
      },
      prefetchCursorServer: {
        name: "PrefetchCursorServer",
        I: L$b,
        O: N$b,
        kind: se.Unary
      },
      startCursorServer: {
        name: "StartCursorServer",
        I: O$b,
        O: F$b,
        kind: se.Unary
      },
      openCursorServerConnection: {
        name: "OpenCursorServerConnection",
        I: B$b,
        O: U$b,
        kind: se.Unary
      }
    }
  };
I(), I(), yi();
var s6p = S.makeMessageType("agent.v1.Process", () => [{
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
  V$b = S.makeMessageType("agent.v1.SpawnPtyRequest", () => [{
    no: 1,
    name: "process",
    kind: "message",
    T: s6p,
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
  q$b = S.makeMessageType("agent.v1.SpawnPtyResponse", () => [{
    no: 1,
    name: "pty_id",
    kind: "scalar",
    T: 9
  }]),
  z$b = S.makeMessageType("agent.v1.AttachPtyRequest", () => [{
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
  K$b = S.makeMessageType("agent.v1.PtyEvent", () => [{
    no: 1,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pty_data",
    kind: "message",
    T: Y$b,
    oneof: "data"
  }, {
    no: 3,
    name: "pty_exited",
    kind: "message",
    T: X$b,
    oneof: "data"
  }]),
  Y$b = S.makeMessageType("agent.v1.PtyData", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  X$b = S.makeMessageType("agent.v1.PtyExited", () => [{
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
  Z$b = S.makeMessageType("agent.v1.SendInputRequest", () => [{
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
  Q$b = S.makeMessageType("agent.v1.SendInputResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  J$b = S.makeMessageType("agent.v1.ResizePtyRequest", () => [{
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
  eHb = S.makeMessageType("agent.v1.ResizePtyResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  tHb = S.makeMessageType("agent.v1.ListPtysRequest", []),
  nHb = S.makeMessageType("agent.v1.ListPtysResponse", () => [{
    no: 1,
    name: "ptys",
    kind: "message",
    T: iHb,
    repeated: !0
  }]),
  iHb = S.makeMessageType("agent.v1.PtyInfo", () => [{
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
  rHb = S.makeMessageType("agent.v1.TerminatePtyRequest", () => [{
    no: 1,
    name: "pty_id",
    kind: "scalar",
    T: 9
  }]),
  sHb = S.makeMessageType("agent.v1.TerminatePtyResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]);
yi();
var oHb = {
  typeName: "agent.v1.PtyHostService",
  methods: {
    spawnPty: {
      name: "SpawnPty",
      I: V$b,
      O: q$b,
      kind: se.Unary
    },
    attachPty: {
      name: "AttachPty",
      I: z$b,
      O: K$b,
      kind: se.ServerStreaming
    },
    sendInput: {
      name: "SendInput",
      I: Z$b,
      O: Q$b,
      kind: se.Unary
    },
    resizePty: {
      name: "ResizePty",
      I: J$b,
      O: eHb,
      kind: se.Unary
    },
    listPtys: {
      name: "ListPtys",
      I: tHb,
      O: nHb,
      kind: se.Unary
    },
    terminatePty: {
      name: "TerminatePty",
      I: rHb,
      O: sHb,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var o6p = S.makeEnum("agent.v1.TmuxSessionKind", [{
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
  wJo = S.makeMessageType("agent.v1.TmuxSession", () => [{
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
    T: S.getEnumType(o6p)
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
  aHb = S.makeMessageType("agent.v1.CreateTmuxSessionRequest", () => [{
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
    T: S.getEnumType(o6p)
  }, {
    no: 4,
    name: "process",
    kind: "message",
    T: s6p,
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
  cHb = S.makeMessageType("agent.v1.CreateTmuxSessionResponse", () => [{
    no: 1,
    name: "session",
    kind: "message",
    T: wJo
  }]),
  lHb = S.makeMessageType("agent.v1.ListTmuxSessionsRequest", []),
  uHb = S.makeMessageType("agent.v1.ListTmuxSessionsResponse", () => [{
    no: 1,
    name: "sessions",
    kind: "message",
    T: wJo,
    repeated: !0
  }]),
  dHb = S.makeMessageType("agent.v1.KillTmuxSessionRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  hHb = S.makeMessageType("agent.v1.KillTmuxSessionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  pHb = S.makeMessageType("agent.v1.AttachTmuxSessionRequest", () => [{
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
  mHb = S.makeMessageType("agent.v1.AttachTmuxSessionResponse", () => [{
    no: 1,
    name: "pty_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session",
    kind: "message",
    T: wJo
  }]);
yi();
var gHb = {
    typeName: "agent.v1.TmuxSessionService",
    methods: {
      createSession: {
        name: "CreateSession",
        I: aHb,
        O: cHb,
        kind: se.Unary
      },
      listSessions: {
        name: "ListSessions",
        I: lHb,
        O: uHb,
        kind: se.Unary
      },
      killSession: {
        name: "KillSession",
        I: dHb,
        O: hHb,
        kind: se.Unary
      },
      attachSession: {
        name: "AttachSession",
        I: pHb,
        O: mHb,
        kind: se.Unary
      }
    }
  },
  a6p = {
    "agent.v1.AgentHostService": S8b,
    "agent.v1.AgentService": Msr,
    "agent.v1.ControlService": s$b,
    "agent.v1.ExecService": d$b,
    "agent.v1.PrivateWorkerApiService": f$b,
    "agent.v1.PrivateWorkerBridgeExternalService": G$b,
    "agent.v1.LifecycleService": j$b,
    "agent.v1.PtyHostService": oHb,
    "agent.v1.TmuxSessionService": gHb
  };
I(), I(), yoo(), yi();
var fHb = {
  typeName: "aiserver.v1.AgentStoreService",
  methods: {
    listAgentStores: {
      name: "ListAgentStores",
      I: kso,
      O: Cso,
      kind: se.Unary
    },
    listAgentStoreEntries: {
      name: "ListAgentStoreEntries",
      I: Tso,
      O: Eso,
      kind: se.Unary
    },
    readAgentStoreFile: {
      name: "ReadAgentStoreFile",
      I: Iso,
      O: xso,
      kind: se.Unary
    },
    writeAgentStoreDocument: {
      name: "WriteAgentStoreDocument",
      I: Mso,
      O: Dso,
      kind: se.Unary
    },
    setAgentStoreDocumentVisibility: {
      name: "SetAgentStoreDocumentVisibility",
      I: Aso,
      O: Rso,
      kind: se.Unary
    },
    mintAgentStoreToken: {
      name: "MintAgentStoreToken",
      I: Pso,
      O: Lso,
      kind: se.Unary
    },
    listAgentStoreFiles: {
      name: "ListAgentStoreFiles",
      I: Oso,
      O: Fso,
      kind: se.Unary
    },
    listAgentStoreDirectory: {
      name: "ListAgentStoreDirectory",
      I: Bso,
      O: Uso,
      kind: se.Unary
    },
    checkAgentStoreVersions: {
      name: "CheckAgentStoreVersions",
      I: $so,
      O: Hso,
      kind: se.Unary
    },
    presignAgentStoreReads: {
      name: "PresignAgentStoreReads",
      I: Wso,
      O: Gso,
      kind: se.Unary
    },
    presignAgentStoreWrites: {
      name: "PresignAgentStoreWrites",
      I: Vso,
      O: qso,
      kind: se.Unary
    },
    completeAgentStoreMultipartWrites: {
      name: "CompleteAgentStoreMultipartWrites",
      I: zso,
      O: Yso,
      kind: se.Unary
    },
    abortAgentStoreMultipartWrites: {
      name: "AbortAgentStoreMultipartWrites",
      I: Xso,
      O: Zso,
      kind: se.Unary
    },
    acquireAgentStoreFileLock: {
      name: "AcquireAgentStoreFileLock",
      I: Qso,
      O: Jso,
      kind: se.Unary
    },
    renewAgentStoreFileLock: {
      name: "RenewAgentStoreFileLock",
      I: eoo,
      O: too,
      kind: se.Unary
    },
    releaseAgentStoreFileLock: {
      name: "ReleaseAgentStoreFileLock",
      I: noo,
      O: ioo,
      kind: se.Unary
    },
    getAgentStoreFileLock: {
      name: "GetAgentStoreFileLock",
      I: roo,
      O: soo,
      kind: se.Unary
    },
    deleteAgentStoreFiles: {
      name: "DeleteAgentStoreFiles",
      I: ooo,
      O: aoo,
      kind: se.Unary
    },
    rmdirAgentStore: {
      name: "RmdirAgentStore",
      I: coo,
      O: loo,
      kind: se.Unary
    },
    undeleteAgentStoreFiles: {
      name: "UndeleteAgentStoreFiles",
      I: uoo,
      O: doo,
      kind: se.Unary
    },
    listAgentStoreTombstones: {
      name: "ListAgentStoreTombstones",
      I: hoo,
      O: poo,
      kind: se.Unary
    },
    shareAgentStore: {
      name: "ShareAgentStore",
      I: moo,
      O: goo,
      kind: se.Unary
    },
    unshareAgentStore: {
      name: "UnshareAgentStore",
      I: foo,
      O: voo,
      kind: se.Unary
    },
    listSharedAgentStores: {
      name: "ListSharedAgentStores",
      I: _oo,
      O: boo,
      kind: se.Unary
    }
  }
};
KEo(), KEo(), I(), I(), yi(), Su(), uu();
var ebr = S.makeEnum("aiserver.v1.AiProjectStepType", [{
    no: 0,
    name: "AI_PROJECT_STEP_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AI_PROJECT_STEP_TYPE_READ_WRITE_FILE",
    localName: "READ_WRITE_FILE"
  }, {
    no: 2,
    name: "AI_PROJECT_STEP_TYPE_RUN_TERM",
    localName: "RUN_TERM"
  }, {
    no: 3,
    name: "AI_PROJECT_STEP_TYPE_CREATE_RM_FILES",
    localName: "CREATE_RM_FILES"
  }]),
  vHb = S.makeMessageType("aiserver.v1.AiProjectAgentInitRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Cf
  }, {
    no: 2,
    name: "prompt",
    kind: "scalar",
    T: 9
  }]),
  tbr = S.makeMessageType("aiserver.v1.MessagePayload", () => [{
    no: 1,
    name: "full_user_message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "full_bot_message",
    kind: "scalar",
    T: 9
  }]),
  _Hb = S.makeMessageType("aiserver.v1.AiProjectClarification", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: tbr,
    oneof: "response"
  }]),
  bHb = S.makeMessageType("aiserver.v1.AiProjectClarificationRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Cf
  }, {
    no: 2,
    name: "clarification_response",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "previous_messages",
    kind: "message",
    T: U9t,
    repeated: !0
  }]),
  c6p = S.makeMessageType("aiserver.v1.AiProjectClarificationResponse", () => [{
    no: 1,
    name: "clarification",
    kind: "message",
    T: _Hb,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_clarification",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  yHb = S.makeMessageType("aiserver.v1.AiProjectAgentPlanRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Cf
  }, {
    no: 3,
    name: "previous_messages",
    kind: "message",
    T: U9t,
    repeated: !0
  }]),
  l6p = S.makeMessageType("aiserver.v1.AiProjectAgentPlanResponse", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "output",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: tbr,
    oneof: "response"
  }]),
  SHb = S.makeMessageType("aiserver.v1.AiProjectPlanFeedbackRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Cf
  }, {
    no: 2,
    name: "previous_messages",
    kind: "message",
    T: U9t,
    repeated: !0
  }, {
    no: 3,
    name: "feedback_or_progress",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "force_move_to_next_step",
    kind: "scalar",
    T: 8
  }]),
  kHb = S.makeMessageType("aiserver.v1.AiProjectPlanFeedbackResponse", () => [{
    no: 1,
    name: "revised_plan",
    kind: "message",
    T: l6p,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_feedback",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  wHb = S.makeMessageType("aiserver.v1.AiProjectBreakdownRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Cf
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "spec",
    kind: "scalar",
    T: 9
  }]),
  u6p = S.makeMessageType("aiserver.v1.AiProjectBreakdownResponse", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "step",
    kind: "message",
    T: CHb,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: tbr,
    oneof: "response"
  }]),
  CHb = S.makeMessageType("aiserver.v1.AiProjectBreakdownResponse.Step", () => [{
    no: 1,
    name: "step_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "step_description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "step_type",
    kind: "enum",
    T: S.getEnumType(ebr)
  }], {
    localName: "AiProjectBreakdownResponse_Step"
  }),
  THb = S.makeMessageType("aiserver.v1.AiProjectBreakdownFeedbackRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Cf
  }, {
    no: 2,
    name: "previous_messages",
    kind: "message",
    T: U9t,
    repeated: !0
  }, {
    no: 3,
    name: "feedback_or_progress",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "force_move_to_next_step",
    kind: "scalar",
    T: 8
  }]),
  EHb = S.makeMessageType("aiserver.v1.AiProjectBreakdownFeedbackResponse", () => [{
    no: 1,
    name: "revised_breakdown",
    kind: "message",
    T: u6p,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_feedback",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  IHb = S.makeMessageType("aiserver.v1.AiProjectStepRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Cf
  }, {
    no: 2,
    name: "step_description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "project_plan",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "project_breakdown",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "step_type",
    kind: "enum",
    T: S.getEnumType(ebr)
  }, {
    no: 6,
    name: "shell_type",
    kind: "enum",
    T: S.getEnumType(o8i)
  }]),
  d6p = S.makeMessageType("aiserver.v1.AiProjectStepResponse", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "output",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: tbr,
    oneof: "response"
  }, {
    no: 5,
    name: "step_payload",
    kind: "message",
    T: DHb,
    oneof: "response"
  }, {
    no: 4,
    name: "step_type",
    kind: "enum",
    T: S.getEnumType(ebr)
  }]),
  xHb = S.makeMessageType("aiserver.v1.AiProjectStepResponse.WriteCode", () => [{
    no: 1,
    name: "filename",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepResponse_WriteCode"
  }),
  AHb = S.makeMessageType("aiserver.v1.AiProjectStepResponse.ReviseCode", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepResponse_ReviseCode"
  }),
  RHb = S.makeMessageType("aiserver.v1.AiProjectStepResponse.RunTerm", () => [{
    no: 1,
    name: "command_batch_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "response",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepResponse_RunTerm"
  }),
  MHb = S.makeMessageType("aiserver.v1.AiProjectStepResponse.CreatingFiles", () => [{
    no: 1,
    name: "filename",
    kind: "scalar",
    T: 9,
    oneof: "payload"
  }, {
    no: 2,
    name: "directory",
    kind: "scalar",
    T: 9,
    oneof: "payload"
  }], {
    localName: "AiProjectStepResponse_CreatingFiles"
  }),
  DHb = S.makeMessageType("aiserver.v1.AiProjectStepResponse.StepPayload", () => [{
    no: 5,
    name: "write_code",
    kind: "message",
    T: xHb,
    oneof: "payload"
  }, {
    no: 6,
    name: "run_term",
    kind: "message",
    T: RHb,
    oneof: "payload"
  }, {
    no: 7,
    name: "creating_files",
    kind: "message",
    T: MHb,
    oneof: "payload"
  }, {
    no: 8,
    name: "revise_code",
    kind: "message",
    T: AHb,
    oneof: "payload"
  }], {
    localName: "AiProjectStepResponse_StepPayload"
  }),
  PHb = S.makeMessageType("aiserver.v1.AiProjectStepResponseWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: d6p,
    oneof: "response"
  }, {
    no: 2,
    name: "background_task_uuid",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }]),
  LHb = S.makeMessageType("aiserver.v1.AiProjectStepFeedbackRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Cf
  }, {
    no: 2,
    name: "step_description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "project_plan",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "project_breakdown",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "step_type",
    kind: "enum",
    T: S.getEnumType(ebr)
  }, {
    no: 6,
    name: "shell_type",
    kind: "enum",
    T: S.getEnumType(o8i)
  }, {
    no: 7,
    name: "previous_feedback_messages",
    kind: "message",
    T: U9t,
    repeated: !0
  }, {
    no: 8,
    name: "force_move_to_next_step",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "modify_code_payload",
    kind: "message",
    T: NHb,
    oneof: "feedback_payload"
  }]),
  NHb = S.makeMessageType("aiserver.v1.AiProjectStepFeedbackRequest.ModifyCodePayload", () => [{
    no: 1,
    name: "files_to_modify",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "feedback_text",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepFeedbackRequest_ModifyCodePayload"
  }),
  OHb = S.makeMessageType("aiserver.v1.AiProjectStepFeedbackResponse", () => [{
    no: 1,
    name: "response_from_feedback",
    kind: "message",
    T: d6p,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_feedback",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  FHb = S.makeMessageType("aiserver.v1.AiProjectStepFeedbackResponseWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: OHb,
    oneof: "response"
  }, {
    no: 2,
    name: "background_task_uuid",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }]);
yi();
var BHb = {
  typeName: "aiserver.v1.AiProjectService",
  methods: {
    aiProjectAgentInit: {
      name: "AiProjectAgentInit",
      I: vHb,
      O: c6p,
      kind: se.ServerStreaming
    },
    aiProjectClarification: {
      name: "AiProjectClarification",
      I: bHb,
      O: c6p,
      kind: se.ServerStreaming
    },
    aiProjectPlan: {
      name: "AiProjectPlan",
      I: yHb,
      O: l6p,
      kind: se.ServerStreaming
    },
    aiProjectPlanFeedback: {
      name: "AiProjectPlanFeedback",
      I: SHb,
      O: kHb,
      kind: se.ServerStreaming
    },
    aiProjectBreakdown: {
      name: "AiProjectBreakdown",
      I: wHb,
      O: u6p,
      kind: se.ServerStreaming
    },
    aiProjectBreakdownFeedback: {
      name: "AiProjectBreakdownFeedback",
      I: THb,
      O: EHb,
      kind: se.ServerStreaming
    },
    aiProjectStep: {
      name: "AiProjectStep",
      I: IHb,
      O: PHb,
      kind: se.ServerStreaming
    },
    aiProjectStepFeedback: {
      name: "AiProjectStepFeedback",
      I: LHb,
      O: FHb,
      kind: se.ServerStreaming
    }
  }
};
I(), I(), yi(), Su(), UGt(), QX();