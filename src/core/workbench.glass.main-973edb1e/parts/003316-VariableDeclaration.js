var tEE = {
  typeName: "agent.v1.ControlService",
  methods: {
    ping: {
      name: "Ping",
      I: ulg,
      O: dlg,
      kind: Se.Unary
    },
    getCapabilities: {
      name: "GetCapabilities",
      I: hlg,
      O: plg,
      kind: Se.Unary
    },
    exec: {
      name: "Exec",
      I: _lg,
      O: blg,
      kind: Se.ServerStreaming
    },
    listDirectory: {
      name: "ListDirectory",
      I: wlg,
      O: Clg,
      kind: Se.Unary
    },
    readTextFile: {
      name: "ReadTextFile",
      I: Elg,
      O: Ilg,
      kind: Se.Unary
    },
    writeTextFile: {
      name: "WriteTextFile",
      I: xlg,
      O: Alg,
      kind: Se.Unary
    },
    readBinaryFile: {
      name: "ReadBinaryFile",
      I: Rlg,
      O: Plg,
      kind: Se.Unary
    },
    writeBinaryFile: {
      name: "WriteBinaryFile",
      I: Llg,
      O: Olg,
      kind: Se.Unary
    },
    exportFile: {
      name: "ExportFile",
      I: Mlg,
      O: Nlg,
      kind: Se.ServerStreaming
    },
    getDiff: {
      name: "GetDiff",
      I: N$e,
      O: jke,
      kind: Se.Unary
    },
    batchGetDiff: {
      name: "BatchGetDiff",
      I: Ulg,
      O: $lg,
      kind: Se.Unary
    },
    getWorkspaceChangesHash: {
      name: "GetWorkspaceChangesHash",
      I: Flg,
      O: Blg,
      kind: Se.Unary
    },
    refreshGithubAccessToken: {
      name: "RefreshGithubAccessToken",
      I: F2l,
      O: B2l,
      kind: Se.Unary
    },
    batchRefreshGithubAccessTokens: {
      name: "BatchRefreshGithubAccessTokens",
      I: qlg,
      O: zlg,
      kind: Se.Unary
    },
    warmRemoteAccessServer: {
      name: "WarmRemoteAccessServer",
      I: Ylg,
      O: Xlg,
      kind: Se.Unary
    },
    listArtifacts: {
      name: "ListArtifacts",
      I: Qlg,
      O: ecg,
      kind: Se.Unary
    },
    uploadArtifacts: {
      name: "UploadArtifacts",
      I: tcg,
      O: rcg,
      kind: Se.Unary
    },
    persistArtifactsToAgentStore: {
      name: "PersistArtifactsToAgentStore",
      I: scg,
      O: ocg,
      kind: Se.Unary
    },
    persistArtifactsToParentStore: {
      name: "PersistArtifactsToParentStore",
      I: acg,
      O: lcg,
      kind: Se.Unary
    },
    restoreArtifacts: {
      name: "RestoreArtifacts",
      I: dcg,
      O: hcg,
      kind: Se.Unary
    },
    getMcpRefreshTokens: {
      name: "GetMcpRefreshTokens",
      I: pcg,
      O: mcg,
      kind: Se.Unary
    },
    downloadCursorServer: {
      name: "DownloadCursorServer",
      I: Scg,
      O: kcg,
      kind: Se.Unary
    },
    updateEnvironmentVariables: {
      name: "UpdateEnvironmentVariables",
      I: fcg,
      O: vcg,
      kind: Se.Unary
    },
    syncScopedSecrets: {
      name: "SyncScopedSecrets",
      I: bcg,
      O: ycg,
      kind: Se.Unary
    },
    reloadAgentSkills: {
      name: "ReloadAgentSkills",
      I: mlg,
      O: flg,
      kind: Se.Unary
    },
    reloadPlugins: {
      name: "ReloadPlugins",
      I: glg,
      O: vlg,
      kind: Se.Unary
    },
    installPluginArtifact: {
      name: "InstallPluginArtifact",
      I: wcg,
      O: Ccg,
      kind: Se.Unary
    },
    loadMcpServers: {
      name: "LoadMcpServers",
      I: Tcg,
      O: Ecg,
      kind: Se.Unary
    },
    desktopLease: {
      name: "DesktopLease",
      I: Rcg,
      O: Mcg,
      kind: Se.Unary
    },
    getResourceUsage: {
      name: "GetResourceUsage",
      I: Ncg,
      O: H2l,
      kind: Se.Unary
    }
  }
};
E(), Zse(), E(), hr(), Zse();
var nEE = x.makeMessageType("agent.v1.ExecStreamElement", () => [{
    no: 1,
    name: "exec_client_message",
    kind: "message",
    T: m6e,
    oneof: "element"
  }, {
    no: 2,
    name: "exec_client_control_message",
    kind: "message",
    T: Eve,
    oneof: "element"
  }]),
  iEE = x.makeMessageType("agent.v1.ReadFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "max_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "offset",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "length",
    kind: "scalar",
    T: 4
  }]),
  rEE = x.makeMessageType("agent.v1.ReadFileHeader", () => [{
    no: 1,
    name: "size",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "real_path",
    kind: "scalar",
    T: 9
  }]),
  sEE = x.makeMessageType("agent.v1.ReadFileComplete", () => [{
    no: 1,
    name: "size",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "sha256",
    kind: "scalar",
    T: 12
  }]),
  oEE = x.makeMessageType("agent.v1.ReadFileResponse", () => [{
    no: 1,
    name: "header",
    kind: "message",
    T: rEE,
    oneof: "payload"
  }, {
    no: 2,
    name: "chunk",
    kind: "scalar",
    T: 12,
    oneof: "payload"
  }, {
    no: 3,
    name: "complete",
    kind: "message",
    T: sEE,
    oneof: "payload"
  }]);
hr();
var aEE = {
  typeName: "agent.v1.ExecService",
  methods: {
    exec: {
      name: "Exec",
      I: Qde,
      O: nEE,
      kind: Se.ServerStreaming
    },
    readFile: {
      name: "ReadFile",
      I: iEE,
      O: oEE,
      kind: Se.ServerStreaming
    }
  }
};
E(), hr(), E(), hr();
var lEE = x.makeEnum("agent.v1.PrivateWorkerStatus", [{
    no: 0,
    name: "PRIVATE_WORKER_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PRIVATE_WORKER_STATUS_DISCONNECTED",
    localName: "DISCONNECTED"
  }, {
    no: 2,
    name: "PRIVATE_WORKER_STATUS_READY",
    localName: "READY"
  }, {
    no: 3,
    name: "PRIVATE_WORKER_STATUS_CLAIMED",
    localName: "CLAIMED"
  }]),
  cEE = x.makeEnum("agent.v1.PrivateWorkerRefusal", [{
    no: 0,
    name: "PRIVATE_WORKER_REFUSAL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PRIVATE_WORKER_REFUSAL_WORKER_LIMIT",
    localName: "WORKER_LIMIT"
  }, {
    no: 2,
    name: "PRIVATE_WORKER_REFUSAL_RECONNECT_RATE_LIMIT",
    localName: "RECONNECT_RATE_LIMIT"
  }, {
    no: 3,
    name: "PRIVATE_WORKER_REFUSAL_AUTH_INVALID",
    localName: "AUTH_INVALID"
  }]),
  uEE = x.makeMessageType("agent.v1.GetWorkerIdResponse", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }]),
  dEE = x.makeMessageType("agent.v1.WatchStatusResponse", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: x.getEnumType(lEE)
  }, {
    no: 3,
    name: "connected",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "claimed",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "reports_bridge_acceptance",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "refusal",
    kind: "enum",
    T: x.getEnumType(cEE)
  }, {
    no: 7,
    name: "refusal_detail",
    kind: "scalar",
    T: 9
  }]),
  hEE = {
    typeName: "agent.v1.PrivateWorkerApiService",
    methods: {
      getWorkerId: {
        name: "GetWorkerId",
        I: P6,
        O: uEE,
        kind: Se.Unary
      },
      watchStatus: {
        name: "WatchStatus",
        I: P6,
        O: dEE,
        kind: Se.ServerStreaming
      }
    }
  };
E(), E(), hr();
var pEE = x.makeEnum("agent.v1.WorkerExitReason", [{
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
  mEE = x.makeEnum("agent.v1.AgentStoreClaimMountKind", [{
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
  fEE = x.makeEnum("agent.v1.DesktopControlMode", [{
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
  H_b = x.makeMessageType("agent.v1.Frame", () => [{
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
    T: x.getEnumType(gEE)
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
    T: _EE
  }, {
    no: 8,
    name: "goodbye",
    kind: "message",
    T: vEE
  }]),
  gEE = x.makeEnum("agent.v1.Frame.Kind", [{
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
  vEE = x.makeMessageType("agent.v1.WorkerGoodbye", () => [{
    no: 1,
    name: "exit_reason",
    kind: "enum",
    T: x.getEnumType(pEE)
  }]),
  _EE = x.makeMessageType("agent.v1.WorkerHealth", () => [{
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
  yUn = x.makeMessageType("agent.v1.Empty", []),
  bEE = x.makeMessageType("agent.v1.AgentStoreClaimConfig", () => [{
    no: 1,
    name: "self",
    kind: "message",
    T: yEE
  }, {
    no: 2,
    name: "mounts",
    kind: "message",
    T: SEE,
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
  yEE = x.makeMessageType("agent.v1.AgentStoreSelfClaimConfig", []),
  SEE = x.makeMessageType("agent.v1.AgentStoreClaimMount", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: x.getEnumType(mEE)
  }, {
    no: 2,
    name: "source_id",
    kind: "scalar",
    T: 9
  }]),
  kEE = x.makeMessageType("agent.v1.ClaimWorkerRequest", () => [{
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
    T: bEE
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
    T: wEE,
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
  wEE = x.makeMessageType("agent.v1.ClaimWorkerRepo", () => [{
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
  CEE = x.makeMessageType("agent.v1.ReleaseWorkerRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  TEE = x.makeMessageType("agent.v1.OpenDesktopSessionRequest", () => [{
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
    T: x.getEnumType(fEE)
  }]),
  EEE = x.makeMessageType("agent.v1.OpenDesktopSessionResponse", () => [{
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
  IEE = x.makeMessageType("agent.v1.DesktopStreamStart", () => [{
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
  W_b = x.makeMessageType("agent.v1.DesktopChunk", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  xEE = x.makeMessageType("agent.v1.DesktopStreamClientMessage", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: IEE,
    oneof: "message"
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: W_b,
    oneof: "message"
  }, {
    no: 3,
    name: "ping",
    kind: "message",
    T: G_b,
    oneof: "message"
  }, {
    no: 4,
    name: "close",
    kind: "message",
    T: q_b,
    oneof: "message"
  }]),
  AEE = x.makeMessageType("agent.v1.DesktopStreamServerMessage", () => [{
    no: 1,
    name: "chunk",
    kind: "message",
    T: W_b,
    oneof: "message"
  }, {
    no: 2,
    name: "ping",
    kind: "message",
    T: G_b,
    oneof: "message"
  }, {
    no: 3,
    name: "close",
    kind: "message",
    T: q_b,
    oneof: "message"
  }]),
  G_b = x.makeMessageType("agent.v1.DesktopPing", () => [{
    no: 1,
    name: "nonce",
    kind: "scalar",
    T: 4
  }]),
  q_b = x.makeMessageType("agent.v1.DesktopClose", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  REE = x.makeMessageType("agent.v1.PrefetchCursorServerRequest", () => [{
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
  PEE = x.makeMessageType("agent.v1.PrefetchCursorServerResponse", () => [{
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
  MEE = x.makeMessageType("agent.v1.StartCursorServerRequest", () => [{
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
  DEE = x.makeMessageType("agent.v1.StartCursorServerResponse", () => [{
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
  NEE = x.makeMessageType("agent.v1.OpenCursorServerConnectionRequest", () => [{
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
  LEE = x.makeMessageType("agent.v1.OpenCursorServerConnectionResponse", () => [{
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
  OEE = x.makeMessageType("agent.v1.CursorServerStreamStart", () => [{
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
  z_b = x.makeMessageType("agent.v1.CursorServerChunk", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  V_b = x.makeMessageType("agent.v1.CursorServerPing", () => [{
    no: 1,
    name: "nonce",
    kind: "scalar",
    T: 4
  }]),
  K_b = x.makeMessageType("agent.v1.CursorServerClose", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  FEE = x.makeMessageType("agent.v1.CursorServerStreamClientMessage", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: OEE,
    oneof: "message"
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: z_b,
    oneof: "message"
  }, {
    no: 3,
    name: "ping",
    kind: "message",
    T: V_b,
    oneof: "message"
  }, {
    no: 4,
    name: "close",
    kind: "message",
    T: K_b,
    oneof: "message"
  }]),
  BEE = x.makeMessageType("agent.v1.CursorServerStreamServerMessage", () => [{
    no: 1,
    name: "chunk",
    kind: "message",
    T: z_b,
    oneof: "message"
  }, {
    no: 2,
    name: "ping",
    kind: "message",
    T: V_b,
    oneof: "message"
  }, {
    no: 3,
    name: "close",
    kind: "message",
    T: K_b,
    oneof: "message"
  }]);
hr();
var UEE = {
    typeName: "agent.v1.PrivateWorkerBridgeExternalService",
    methods: {
      connect: {
        name: "Connect",
        I: H_b,
        O: H_b,
        kind: Se.BiDiStreaming
      },
      desktopStream: {
        name: "DesktopStream",
        I: xEE,
        O: AEE,
        kind: Se.BiDiStreaming
      },
      cursorServerStream: {
        name: "CursorServerStream",
        I: FEE,
        O: BEE,
        kind: Se.BiDiStreaming
      }
    }
  },
  jEE = {
    typeName: "agent.v1.LifecycleService",
    methods: {
      resetInstance: {
        name: "ResetInstance",
        I: yUn,
        O: yUn,
        kind: Se.Unary
      },
      renewInstance: {
        name: "RenewInstance",
        I: yUn,
        O: yUn,
        kind: Se.Unary
      },
      claimWorker: {
        name: "ClaimWorker",
        I: kEE,
        O: yUn,
        kind: Se.Unary
      },
      releaseWorker: {
        name: "ReleaseWorker",
        I: CEE,
        O: yUn,
        kind: Se.Unary
      },
      openDesktopSession: {
        name: "OpenDesktopSession",
        I: TEE,
        O: EEE,
        kind: Se.Unary
      },
      prefetchCursorServer: {
        name: "PrefetchCursorServer",
        I: REE,
        O: PEE,
        kind: Se.Unary
      },
      startCursorServer: {
        name: "StartCursorServer",
        I: MEE,
        O: DEE,
        kind: Se.Unary
      },
      openCursorServerConnection: {
        name: "OpenCursorServerConnection",
        I: NEE,
        O: LEE,
        kind: Se.Unary
      }
    }
  };
E(), Xcg(), hr();
var $EE = {
  typeName: "agent.v1.PtyHostService",
  methods: {
    spawnPty: {
      name: "SpawnPty",
      I: Lcg,
      O: Ocg,
      kind: Se.Unary
    },
    attachPty: {
      name: "AttachPty",
      I: Fcg,
      O: Bcg,
      kind: Se.ServerStreaming
    },
    sendInput: {
      name: "SendInput",
      I: $cg,
      O: Hcg,
      kind: Se.Unary
    },
    resizePty: {
      name: "ResizePty",
      I: Wcg,
      O: Gcg,
      kind: Se.Unary
    },
    listPtys: {
      name: "ListPtys",
      I: qcg,
      O: zcg,
      kind: Se.Unary
    },
    terminatePty: {
      name: "TerminatePty",
      I: Kcg,
      O: Ycg,
      kind: Se.Unary
    }
  }
};
sug();
var Y_b = {
  "agent.v1.AgentHostService": rue,
  "agent.v1.AgentService": w2i,
  "agent.v1.ControlService": tEE,
  "agent.v1.ExecService": aEE,
  "agent.v1.PrivateWorkerApiService": hEE,
  "agent.v1.PrivateWorkerBridgeExternalService": UEE,
  "agent.v1.LifecycleService": jEE,
  "agent.v1.PtyHostService": $EE,
  "agent.v1.TmuxSessionService": q2l
};
E(), E(), oZr(), hr();
var X_b = {
  typeName: "aiserver.v1.AgentStoreService",
  methods: {
    listAgentStores: {
      name: "ListAgentStores",
      I: _$a,
      O: y$a,
      kind: Se.Unary
    },
    listAgentStoreEntries: {
      name: "ListAgentStoreEntries",
      I: S$a,
      O: k$a,
      kind: Se.Unary
    },
    readAgentStoreFile: {
      name: "ReadAgentStoreFile",
      I: w$a,
      O: C$a,
      kind: Se.Unary
    },
    writeAgentStoreDocument: {
      name: "WriteAgentStoreDocument",
      I: I$a,
      O: x$a,
      kind: Se.Unary
    },
    setAgentStoreDocumentVisibility: {
      name: "SetAgentStoreDocumentVisibility",
      I: T$a,
      O: E$a,
      kind: Se.Unary
    },
    mintAgentStoreToken: {
      name: "MintAgentStoreToken",
      I: iZr,
      O: A$a,
      kind: Se.Unary
    },
    listAgentStoreFiles: {
      name: "ListAgentStoreFiles",
      I: P$a,
      O: M$a,
      kind: Se.Unary
    },
    listAgentStoreDirectory: {
      name: "ListAgentStoreDirectory",
      I: D$a,
      O: N$a,
      kind: Se.Unary
    },
    checkAgentStoreVersions: {
      name: "CheckAgentStoreVersions",
      I: L$a,
      O: O$a,
      kind: Se.Unary
    },
    presignAgentStoreReads: {
      name: "PresignAgentStoreReads",
      I: F$a,
      O: B$a,
      kind: Se.Unary
    },
    presignAgentStoreWrites: {
      name: "PresignAgentStoreWrites",
      I: j$a,
      O: $$a,
      kind: Se.Unary
    },
    completeAgentStoreMultipartWrites: {
      name: "CompleteAgentStoreMultipartWrites",
      I: H$a,
      O: G$a,
      kind: Se.Unary
    },
    abortAgentStoreMultipartWrites: {
      name: "AbortAgentStoreMultipartWrites",
      I: q$a,
      O: z$a,
      kind: Se.Unary
    },
    acquireAgentStoreFileLock: {
      name: "AcquireAgentStoreFileLock",
      I: V$a,
      O: K$a,
      kind: Se.Unary
    },
    renewAgentStoreFileLock: {
      name: "RenewAgentStoreFileLock",
      I: Y$a,
      O: X$a,
      kind: Se.Unary
    },
    releaseAgentStoreFileLock: {
      name: "ReleaseAgentStoreFileLock",
      I: Q$a,
      O: Z$a,
      kind: Se.Unary
    },
    getAgentStoreFileLock: {
      name: "GetAgentStoreFileLock",
      I: J$a,
      O: eHa,
      kind: Se.Unary
    },
    deleteAgentStoreFiles: {
      name: "DeleteAgentStoreFiles",
      I: tHa,
      O: nHa,
      kind: Se.Unary
    },
    rmdirAgentStore: {
      name: "RmdirAgentStore",
      I: iHa,
      O: rHa,
      kind: Se.Unary
    },
    undeleteAgentStoreFiles: {
      name: "UndeleteAgentStoreFiles",
      I: sHa,
      O: oHa,
      kind: Se.Unary
    },
    listAgentStoreTombstones: {
      name: "ListAgentStoreTombstones",
      I: aHa,
      O: lHa,
      kind: Se.Unary
    },
    shareAgentStore: {
      name: "ShareAgentStore",
      I: cHa,
      O: uHa,
      kind: Se.Unary
    },
    unshareAgentStore: {
      name: "UnshareAgentStore",
      I: dHa,
      O: hHa,
      kind: Se.Unary
    },
    listSharedAgentStores: {
      name: "ListSharedAgentStores",
      I: pHa,
      O: mHa,
      kind: Se.Unary
    }
  }
};
vdl(), vdl(), E(), E(), hr(), qu(), Lu();
var aKs = x.makeEnum("aiserver.v1.AiProjectStepType", [{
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
  HEE = x.makeMessageType("aiserver.v1.AiProjectAgentInitRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Ff
  }, {
    no: 2,
    name: "prompt",
    kind: "scalar",
    T: 9
  }]),
  lKs = x.makeMessageType("aiserver.v1.MessagePayload", () => [{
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
  WEE = x.makeMessageType("aiserver.v1.AiProjectClarification", () => [{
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
    T: lKs,
    oneof: "response"
  }]),
  GEE = x.makeMessageType("aiserver.v1.AiProjectClarificationRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Ff
  }, {
    no: 2,
    name: "clarification_response",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "previous_messages",
    kind: "message",
    T: Xfn,
    repeated: !0
  }]),
  Q_b = x.makeMessageType("aiserver.v1.AiProjectClarificationResponse", () => [{
    no: 1,
    name: "clarification",
    kind: "message",
    T: WEE,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_clarification",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  qEE = x.makeMessageType("aiserver.v1.AiProjectAgentPlanRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Ff
  }, {
    no: 3,
    name: "previous_messages",
    kind: "message",
    T: Xfn,
    repeated: !0
  }]),
  Z_b = x.makeMessageType("aiserver.v1.AiProjectAgentPlanResponse", () => [{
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
    T: lKs,
    oneof: "response"
  }]),
  zEE = x.makeMessageType("aiserver.v1.AiProjectPlanFeedbackRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Ff
  }, {
    no: 2,
    name: "previous_messages",
    kind: "message",
    T: Xfn,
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
  VEE = x.makeMessageType("aiserver.v1.AiProjectPlanFeedbackResponse", () => [{
    no: 1,
    name: "revised_plan",
    kind: "message",
    T: Z_b,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_feedback",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  KEE = x.makeMessageType("aiserver.v1.AiProjectBreakdownRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Ff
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
  J_b = x.makeMessageType("aiserver.v1.AiProjectBreakdownResponse", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "step",
    kind: "message",
    T: YEE,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: lKs,
    oneof: "response"
  }]),
  YEE = x.makeMessageType("aiserver.v1.AiProjectBreakdownResponse.Step", () => [{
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
    T: x.getEnumType(aKs)
  }], {
    localName: "AiProjectBreakdownResponse_Step"
  }),
  XEE = x.makeMessageType("aiserver.v1.AiProjectBreakdownFeedbackRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Ff
  }, {
    no: 2,
    name: "previous_messages",
    kind: "message",
    T: Xfn,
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
  QEE = x.makeMessageType("aiserver.v1.AiProjectBreakdownFeedbackResponse", () => [{
    no: 1,
    name: "revised_breakdown",
    kind: "message",
    T: J_b,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_feedback",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  ZEE = x.makeMessageType("aiserver.v1.AiProjectStepRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Ff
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
    T: x.getEnumType(aKs)
  }, {
    no: 6,
    name: "shell_type",
    kind: "enum",
    T: x.getEnumType(eCr)
  }]),
  ebb = x.makeMessageType("aiserver.v1.AiProjectStepResponse", () => [{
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
    T: lKs,
    oneof: "response"
  }, {
    no: 5,
    name: "step_payload",
    kind: "message",
    T: iIE,
    oneof: "response"
  }, {
    no: 4,
    name: "step_type",
    kind: "enum",
    T: x.getEnumType(aKs)
  }]),
  JEE = x.makeMessageType("aiserver.v1.AiProjectStepResponse.WriteCode", () => [{
    no: 1,
    name: "filename",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepResponse_WriteCode"
  }),
  eIE = x.makeMessageType("aiserver.v1.AiProjectStepResponse.ReviseCode", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepResponse_ReviseCode"
  }),
  tIE = x.makeMessageType("aiserver.v1.AiProjectStepResponse.RunTerm", () => [{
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
  nIE = x.makeMessageType("aiserver.v1.AiProjectStepResponse.CreatingFiles", () => [{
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
  iIE = x.makeMessageType("aiserver.v1.AiProjectStepResponse.StepPayload", () => [{
    no: 5,
    name: "write_code",
    kind: "message",
    T: JEE,
    oneof: "payload"
  }, {
    no: 6,
    name: "run_term",
    kind: "message",
    T: tIE,
    oneof: "payload"
  }, {
    no: 7,
    name: "creating_files",
    kind: "message",
    T: nIE,
    oneof: "payload"
  }, {
    no: 8,
    name: "revise_code",
    kind: "message",
    T: eIE,
    oneof: "payload"
  }], {
    localName: "AiProjectStepResponse_StepPayload"
  }),
  rIE = x.makeMessageType("aiserver.v1.AiProjectStepResponseWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: ebb,
    oneof: "response"
  }, {
    no: 2,
    name: "background_task_uuid",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }]),
  sIE = x.makeMessageType("aiserver.v1.AiProjectStepFeedbackRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: Ff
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
    T: x.getEnumType(aKs)
  }, {
    no: 6,
    name: "shell_type",
    kind: "enum",
    T: x.getEnumType(eCr)
  }, {
    no: 7,
    name: "previous_feedback_messages",
    kind: "message",
    T: Xfn,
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
    T: oIE,
    oneof: "feedback_payload"
  }]),
  oIE = x.makeMessageType("aiserver.v1.AiProjectStepFeedbackRequest.ModifyCodePayload", () => [{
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
  aIE = x.makeMessageType("aiserver.v1.AiProjectStepFeedbackResponse", () => [{
    no: 1,
    name: "response_from_feedback",
    kind: "message",
    T: ebb,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_feedback",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  lIE = x.makeMessageType("aiserver.v1.AiProjectStepFeedbackResponseWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: aIE,
    oneof: "response"
  }, {
    no: 2,
    name: "background_task_uuid",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }]);
hr();
var cIE = {
  typeName: "aiserver.v1.AiProjectService",
  methods: {
    aiProjectAgentInit: {
      name: "AiProjectAgentInit",
      I: HEE,
      O: Q_b,
      kind: Se.ServerStreaming
    },
    aiProjectClarification: {
      name: "AiProjectClarification",
      I: GEE,
      O: Q_b,
      kind: Se.ServerStreaming
    },
    aiProjectPlan: {
      name: "AiProjectPlan",
      I: qEE,
      O: Z_b,
      kind: Se.ServerStreaming
    },
    aiProjectPlanFeedback: {
      name: "AiProjectPlanFeedback",
      I: zEE,
      O: VEE,
      kind: Se.ServerStreaming
    },
    aiProjectBreakdown: {
      name: "AiProjectBreakdown",
      I: KEE,
      O: J_b,
      kind: Se.ServerStreaming
    },
    aiProjectBreakdownFeedback: {
      name: "AiProjectBreakdownFeedback",
      I: XEE,
      O: QEE,
      kind: Se.ServerStreaming
    },
    aiProjectStep: {
      name: "AiProjectStep",
      I: ZEE,
      O: rIE,
      kind: Se.ServerStreaming
    },
    aiProjectStepFeedback: {
      name: "AiProjectStepFeedback",
      I: sIE,
      O: lIE,
      kind: Se.ServerStreaming
    }
  }
};
E(), E(), hr(), qu(), rvn(), Vse();