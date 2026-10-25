ArtifactUploadInstruction = proto3.makeMessageType("agent.v1.ArtifactUploadInstruction", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "upload_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "method",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "headers",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 5,
    name: "content_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "slack_upload_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "slack_file_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "artifact_relative_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ArtifactUploadDispatchResult = proto3.makeMessageType("agent.v1.ArtifactUploadDispatchResult", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(ArtifactUploadDispatchStatus)
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "slack_file_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UploadArtifactsResponse = proto3.makeMessageType("agent.v1.UploadArtifactsResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: ArtifactUploadDispatchResult,
    repeated: !0
  }]),
  PersistArtifactToAgentStoreInstruction = proto3.makeMessageType("agent.v1.PersistArtifactToAgentStoreInstruction", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "artifact_relative_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  PersistArtifactsToAgentStoreRequest = proto3.makeMessageType("agent.v1.PersistArtifactsToAgentStoreRequest", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: PersistArtifactToAgentStoreInstruction,
    repeated: !0
  }]),
  PersistArtifactToAgentStoreResult = proto3.makeMessageType("agent.v1.PersistArtifactToAgentStoreResult", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(PersistArtifactToAgentStoreStatus)
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  PersistArtifactsToAgentStoreResponse = proto3.makeMessageType("agent.v1.PersistArtifactsToAgentStoreResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: PersistArtifactToAgentStoreResult,
    repeated: !0
  }]),
  PersistArtifactsToParentStoreRequest = proto3.makeMessageType("agent.v1.PersistArtifactsToParentStoreRequest", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: PersistArtifactToAgentStoreInstruction,
    repeated: !0
  }]),
  PersistArtifactsToParentStoreResponse = proto3.makeMessageType("agent.v1.PersistArtifactsToParentStoreResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: PersistArtifactToAgentStoreResult,
    repeated: !0
  }]),
  RestoreArtifactInstruction = proto3.makeMessageType("agent.v1.RestoreArtifactInstruction", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "download_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "updated_at_unix_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "artifact_relative_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RestoreArtifactResult = proto3.makeMessageType("agent.v1.RestoreArtifactResult", () => [{
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(ArtifactRestoreStatus)
  }, {
    no: 3,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  RestoreArtifactsRequest = proto3.makeMessageType("agent.v1.RestoreArtifactsRequest", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: RestoreArtifactInstruction,
    repeated: !0
  }]),
  RestoreArtifactsResponse = proto3.makeMessageType("agent.v1.RestoreArtifactsResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: RestoreArtifactResult,
    repeated: !0
  }]),
  GetMcpRefreshTokensRequest = proto3.makeMessageType("agent.v1.GetMcpRefreshTokensRequest", []),
  GetMcpRefreshTokensResponse = proto3.makeMessageType("agent.v1.GetMcpRefreshTokensResponse", () => [{
    no: 1,
    name: "refresh_tokens",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  UpdateEnvironmentVariablesRequest = proto3.makeMessageType("agent.v1.UpdateEnvironmentVariablesRequest", () => [{
    no: 1,
    name: "env",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 2,
    name: "replace",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "restore_previous_values",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "run_scoped_overlay",
    kind: "message",
    T: RunScopedOverlay
  }]),
  RunScopedOverlay = proto3.makeMessageType("agent.v1.RunScopedOverlay", () => [{
    no: 1,
    name: "run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "release",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "holder",
    kind: "scalar",
    T: 9
  }]),
  UpdateEnvironmentVariablesResponse = proto3.makeMessageType("agent.v1.UpdateEnvironmentVariablesResponse", () => [{
    no: 1,
    name: "applied",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "removed",
    kind: "scalar",
    T: 13
  }]),
  ScopedSecretValues = proto3.makeMessageType("agent.v1.ScopedSecretValues", () => [{
    no: 1,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  SyncScopedSecretsRequest = proto3.makeMessageType("agent.v1.SyncScopedSecretsRequest", () => [{
    no: 1,
    name: "scope_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "revision",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "secrets",
    kind: "message",
    T: ScopedSecretValues,
    opt: !0
  }]),
  SyncScopedSecretsResponse = proto3.makeMessageType("agent.v1.SyncScopedSecretsResponse", () => [{
    no: 1,
    name: "revision",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  DownloadCursorServerRequest = proto3.makeMessageType("agent.v1.DownloadCursorServerRequest", () => [{
    no: 1,
    name: "commit",
    kind: "scalar",
    T: 9
  }]),
  DownloadCursorServerResponse = proto3.makeMessageType("agent.v1.DownloadCursorServerResponse", () => [{
    no: 1,
    name: "already_downloaded",
    kind: "scalar",
    T: 8
  }]),
  InstallPluginArtifactRequest = proto3.makeMessageType("agent.v1.InstallPluginArtifactRequest", () => [{
    no: 1,
    name: "download_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_root",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "artifact_digest",
    kind: "scalar",
    T: 9
  }]),
  InstallPluginArtifactResponse = proto3.makeMessageType("agent.v1.InstallPluginArtifactResponse", []),
  LoadMcpServersRequest = proto3.makeMessageType("agent.v1.LoadMcpServersRequest", () => [{
    no: 1,
    name: "mcp_config_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "remove_missing",
    kind: "scalar",
    T: 8
  }]),
  LoadMcpServersResponse = proto3.makeMessageType("agent.v1.LoadMcpServersResponse", () => [{
    no: 1,
    name: "loaded_server_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  DesktopLeaseAcquire = proto3.makeMessageType("agent.v1.DesktopLeaseAcquire", () => [{
    no: 1,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }]),
  DesktopLeaseRelease = proto3.makeMessageType("agent.v1.DesktopLeaseRelease", () => [{
    no: 1,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }]),
  DesktopLeaseGetState = proto3.makeMessageType("agent.v1.DesktopLeaseGetState", []),
  DesktopLeaseRequest = proto3.makeMessageType("agent.v1.DesktopLeaseRequest", () => [{
    no: 1,
    name: "acquire",
    kind: "message",
    T: DesktopLeaseAcquire,
    oneof: "action"
  }, {
    no: 2,
    name: "release",
    kind: "message",
    T: DesktopLeaseRelease,
    oneof: "action"
  }, {
    no: 3,
    name: "get_state",
    kind: "message",
    T: DesktopLeaseGetState,
    oneof: "action"
  }]),
  DesktopLeaseOwner = proto3.makeMessageType("agent.v1.DesktopLeaseOwner", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(DesktopLeaseActorKind)
  }, {
    no: 2,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expires_at_unix_ms",
    kind: "scalar",
    T: 3
  }]),
  DesktopLeaseResponse = proto3.makeMessageType("agent.v1.DesktopLeaseResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(DesktopLeaseStatus)
  }, {
    no: 2,
    name: "owner",
    kind: "message",
    T: DesktopLeaseOwner,
    opt: !0
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  ResourceLimits = proto3.makeMessageType("agent.v1.ResourceLimits", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: proto3.getEnumType(ResourceScope)
  }, {
    no: 2,
    name: "memory_limit_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "cpu_limit_mcores",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "disk_limit_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 5,
    name: "workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "display_label",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ResourceSample = proto3.makeMessageType("agent.v1.ResourceSample", () => [{
    no: 1,
    name: "sampled_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "memory_used_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "memory_available_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "cpu_used_mcores",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "disk_used_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 6,
    name: "pressure",
    kind: "enum",
    T: proto3.getEnumType(ResourcePressure)
  }]),
  GetResourceUsageRequest = proto3.makeMessageType("agent.v1.GetResourceUsageRequest", () => [{
    no: 1,
    name: "cursor",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "omit_history",
    kind: "scalar",
    T: 8
  }]),
  GetResourceUsageResponse = proto3.makeMessageType("agent.v1.GetResourceUsageResponse", () => [{
    no: 1,
    name: "limits",
    kind: "message",
    T: ResourceLimits
  }, {
    no: 2,
    name: "current",
    kind: "message",
    T: ResourceSample
  }, {
    no: 3,
    name: "history",
    kind: "message",
    T: ResourceSample,
    repeated: !0
  }, {
    no: 4,
    name: "next_cursor",
    kind: "scalar",
    T: 9
  }]),
  ControlService = {
    typeName: "agent.v1.ControlService",
    methods: {
      ping: {
        name: "Ping",
        I: PingRequest,
        O: PingResponse,
        kind: MethodKind.Unary
      },
      getCapabilities: {
        name: "GetCapabilities",
        I: GetCapabilitiesRequest,
        O: GetCapabilitiesResponse,
        kind: MethodKind.Unary
      },
      exec: {
        name: "Exec",
        I: ExecRequest,
        O: ExecResponse,
        kind: MethodKind.ServerStreaming
      },
      listDirectory: {
        name: "ListDirectory",
        I: ListDirectoryRequest,
        O: ListDirectoryResponse,
        kind: MethodKind.Unary
      },
      readTextFile: {
        name: "ReadTextFile",
        I: ReadTextFileRequest,
        O: ReadTextFileResponse,
        kind: MethodKind.Unary
      },
      writeTextFile: {
        name: "WriteTextFile",
        I: WriteTextFileRequest,
        O: WriteTextFileResponse,
        kind: MethodKind.Unary
      },
      readBinaryFile: {
        name: "ReadBinaryFile",
        I: ReadBinaryFileRequest,
        O: ReadBinaryFileResponse,
        kind: MethodKind.Unary
      },
      writeBinaryFile: {
        name: "WriteBinaryFile",
        I: WriteBinaryFileRequest,
        O: WriteBinaryFileResponse,
        kind: MethodKind.Unary
      },
      exportFile: {
        name: "ExportFile",
        I: ExportFileRequest,
        O: ExportFileResponse,
        kind: MethodKind.ServerStreaming
      },
      getDiff: {
        name: "GetDiff",
        I: GetDiffRequest,
        O: GetDiffResponse,
        kind: MethodKind.Unary
      },
      batchGetDiff: {
        name: "BatchGetDiff",
        I: BatchGetDiffRequest,
        O: BatchGetDiffResponse,
        kind: MethodKind.Unary
      },
      getWorkspaceChangesHash: {
        name: "GetWorkspaceChangesHash",
        I: GetWorkspaceChangesHashRequest,
        O: GetWorkspaceChangesHashResponse,
        kind: MethodKind.Unary
      },
      refreshGithubAccessToken: {
        name: "RefreshGithubAccessToken",
        I: RefreshGithubAccessTokenRequest,
        O: RefreshGithubAccessTokenResponse,
        kind: MethodKind.Unary
      },
      batchRefreshGithubAccessTokens: {
        name: "BatchRefreshGithubAccessTokens",
        I: BatchRefreshGithubAccessTokensRequest,
        O: BatchRefreshGithubAccessTokensResponse,
        kind: MethodKind.Unary
      },
      warmRemoteAccessServer: {
        name: "WarmRemoteAccessServer",
        I: WarmRemoteAccessServerRequest,
        O: WarmRemoteAccessServerResponse,
        kind: MethodKind.Unary
      },
      listArtifacts: {
        name: "ListArtifacts",
        I: ListArtifactsRequest,
        O: ListArtifactsResponse,
        kind: MethodKind.Unary
      },
      uploadArtifacts: {
        name: "UploadArtifacts",
        I: UploadArtifactsRequest,
        O: UploadArtifactsResponse,
        kind: MethodKind.Unary
      },
      persistArtifactsToAgentStore: {
        name: "PersistArtifactsToAgentStore",
        I: PersistArtifactsToAgentStoreRequest,
        O: PersistArtifactsToAgentStoreResponse,
        kind: MethodKind.Unary
      },
      persistArtifactsToParentStore: {
        name: "PersistArtifactsToParentStore",
        I: PersistArtifactsToParentStoreRequest,
        O: PersistArtifactsToParentStoreResponse,
        kind: MethodKind.Unary
      },
      restoreArtifacts: {
        name: "RestoreArtifacts",
        I: RestoreArtifactsRequest,
        O: RestoreArtifactsResponse,
        kind: MethodKind.Unary
      },
      getMcpRefreshTokens: {
        name: "GetMcpRefreshTokens",
        I: GetMcpRefreshTokensRequest,
        O: GetMcpRefreshTokensResponse,
        kind: MethodKind.Unary
      },
      downloadCursorServer: {
        name: "DownloadCursorServer",
        I: DownloadCursorServerRequest,
        O: DownloadCursorServerResponse,
        kind: MethodKind.Unary
      },
      updateEnvironmentVariables: {
        name: "UpdateEnvironmentVariables",
        I: UpdateEnvironmentVariablesRequest,
        O: UpdateEnvironmentVariablesResponse,
        kind: MethodKind.Unary
      },
      syncScopedSecrets: {
        name: "SyncScopedSecrets",
        I: SyncScopedSecretsRequest,
        O: SyncScopedSecretsResponse,
        kind: MethodKind.Unary
      },
      reloadAgentSkills: {
        name: "ReloadAgentSkills",
        I: ReloadAgentSkillsRequest,
        O: ReloadAgentSkillsResponse,
        kind: MethodKind.Unary
      },
      reloadPlugins: {
        name: "ReloadPlugins",
        I: ReloadPluginsRequest,
        O: ReloadPluginsResponse,
        kind: MethodKind.Unary
      },
      installPluginArtifact: {
        name: "InstallPluginArtifact",
        I: InstallPluginArtifactRequest,
        O: InstallPluginArtifactResponse,
        kind: MethodKind.Unary
      },
      loadMcpServers: {
        name: "LoadMcpServers",
        I: LoadMcpServersRequest,
        O: LoadMcpServersResponse,
        kind: MethodKind.Unary
      },
      desktopLease: {
        name: "DesktopLease",
        I: DesktopLeaseRequest,
        O: DesktopLeaseResponse,
        kind: MethodKind.Unary
      },
      getResourceUsage: {
        name: "GetResourceUsage",
        I: GetResourceUsageRequest,
        O: GetResourceUsageResponse,
        kind: MethodKind.Unary
      }
    }
  },
  ExecStreamElement = proto3.makeMessageType("agent.v1.ExecStreamElement", () => [{
    no: 1,
    name: "exec_client_message",
    kind: "message",
    T: ExecClientMessage,
    oneof: "element"
  }, {
    no: 2,
    name: "exec_client_control_message",
    kind: "message",
    T: ExecClientControlMessage,
    oneof: "element"
  }]),
  ReadFileRequest = proto3.makeMessageType("agent.v1.ReadFileRequest", () => [{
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
  ReadFileHeader = proto3.makeMessageType("agent.v1.ReadFileHeader", () => [{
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
  ReadFileComplete = proto3.makeMessageType("agent.v1.ReadFileComplete", () => [{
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
  ReadFileResponse = proto3.makeMessageType("agent.v1.ReadFileResponse", () => [{
    no: 1,
    name: "header",
    kind: "message",
    T: ReadFileHeader,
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
    T: ReadFileComplete,
    oneof: "payload"
  }]),
  ExecService = {
    typeName: "agent.v1.ExecService",
    methods: {
      exec: {
        name: "Exec",
        I: ExecServerMessage,
        O: ExecStreamElement,
        kind: MethodKind.ServerStreaming
      },
      readFile: {
        name: "ReadFile",
        I: ReadFileRequest,
        O: ReadFileResponse,
        kind: MethodKind.ServerStreaming
      }
    }
  },
  PrivateWorkerStatus = proto3.makeEnum("agent.v1.PrivateWorkerStatus", [{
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
  PrivateWorkerRefusal = proto3.makeEnum("agent.v1.PrivateWorkerRefusal", [{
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
  GetWorkerIdResponse = proto3.makeMessageType("agent.v1.GetWorkerIdResponse", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }]),
  WatchStatusResponse = proto3.makeMessageType("agent.v1.WatchStatusResponse", () => [{
    no: 1,
    name: "worker_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(PrivateWorkerStatus)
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
    T: proto3.getEnumType(PrivateWorkerRefusal)
  }, {
    no: 7,
    name: "refusal_detail",
    kind: "scalar",
    T: 9
  }]),
  PrivateWorkerApiService = {
    typeName: "agent.v1.PrivateWorkerApiService",
    methods: {
      getWorkerId: {
        name: "GetWorkerId",
        I: Empty,
        O: GetWorkerIdResponse,
        kind: MethodKind.Unary
      },
      watchStatus: {
        name: "WatchStatus",
        I: Empty,
        O: WatchStatusResponse,
        kind: MethodKind.ServerStreaming
      }
    }
  },
  WorkerExitReason = proto3.makeEnum("agent.v1.WorkerExitReason", [{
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
  AgentStoreClaimMountKind = proto3.makeEnum("agent.v1.AgentStoreClaimMountKind", [{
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
  DesktopControlMode = proto3.makeEnum("agent.v1.DesktopControlMode", [{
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
  Frame = proto3.makeMessageType("agent.v1.Frame", () => [{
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
    T: proto3.getEnumType(Frame_Kind)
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
    T: WorkerHealth
  }, {
    no: 8,
    name: "goodbye",
    kind: "message",
    T: WorkerGoodbye
  }]),
  Frame_Kind = proto3.makeEnum("agent.v1.Frame.Kind", [{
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
  WorkerGoodbye = proto3.makeMessageType("agent.v1.WorkerGoodbye", () => [{
    no: 1,
    name: "exit_reason",
    kind: "enum",
    T: proto3.getEnumType(WorkerExitReason)
  }]),
  WorkerHealth = proto3.makeMessageType("agent.v1.WorkerHealth", () => [{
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
  Empty2 = proto3.makeMessageType("agent.v1.Empty", []),
  AgentStoreClaimConfig = proto3.makeMessageType("agent.v1.AgentStoreClaimConfig", () => [{
    no: 1,
    name: "self",
    kind: "message",
    T: AgentStoreSelfClaimConfig
  }, {
    no: 2,
    name: "mounts",
    kind: "message",
    T: AgentStoreClaimMount,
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
  AgentStoreSelfClaimConfig = proto3.makeMessageType("agent.v1.AgentStoreSelfClaimConfig", []),
  AgentStoreClaimMount = proto3.makeMessageType("agent.v1.AgentStoreClaimMount", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreClaimMountKind)
  }, {
    no: 2,
    name: "source_id",
    kind: "scalar",
    T: 9
  }]),
  ClaimWorkerRequest = proto3.makeMessageType("agent.v1.ClaimWorkerRequest", () => [{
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
    T: AgentStoreClaimConfig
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
    T: ClaimWorkerRepo,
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
  ClaimWorkerRepo = proto3.makeMessageType("agent.v1.ClaimWorkerRepo", () => [{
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
  ReleaseWorkerRequest = proto3.makeMessageType("agent.v1.ReleaseWorkerRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  OpenDesktopSessionRequest = proto3.makeMessageType("agent.v1.OpenDesktopSessionRequest", () => [{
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
    T: proto3.getEnumType(DesktopControlMode)
  }]),
  OpenDesktopSessionResponse = proto3.makeMessageType("agent.v1.OpenDesktopSessionResponse", () => [{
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
  DesktopStreamStart = proto3.makeMessageType("agent.v1.DesktopStreamStart", () => [{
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
  DesktopChunk = proto3.makeMessageType("agent.v1.DesktopChunk", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  DesktopStreamClientMessage = proto3.makeMessageType("agent.v1.DesktopStreamClientMessage", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: DesktopStreamStart,
    oneof: "message"
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: DesktopChunk,
    oneof: "message"
  }, {
    no: 3,
    name: "ping",
    kind: "message",
    T: DesktopPing,
    oneof: "message"
  }, {
    no: 4,
    name: "close",
    kind: "message",
    T: DesktopClose,
    oneof: "message"
  }]),
  DesktopStreamServerMessage = proto3.makeMessageType("agent.v1.DesktopStreamServerMessage", () => [{
    no: 1,
    name: "chunk",
    kind: "message",
    T: DesktopChunk,
    oneof: "message"
  }, {
    no: 2,
    name: "ping",
    kind: "message",
    T: DesktopPing,
    oneof: "message"
  }, {
    no: 3,
    name: "close",
    kind: "message",
    T: DesktopClose,
    oneof: "message"
  }]),
  DesktopPing = proto3.makeMessageType("agent.v1.DesktopPing", () => [{
    no: 1,
    name: "nonce",
    kind: "scalar",
    T: 4
  }]),
  DesktopClose = proto3.makeMessageType("agent.v1.DesktopClose", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  PrefetchCursorServerRequest = proto3.makeMessageType("agent.v1.PrefetchCursorServerRequest", () => [{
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
  PrefetchCursorServerResponse = proto3.makeMessageType("agent.v1.PrefetchCursorServerResponse", () => [{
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
  StartCursorServerRequest = proto3.makeMessageType("agent.v1.StartCursorServerRequest", () => [{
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
  StartCursorServerResponse = proto3.makeMessageType("agent.v1.StartCursorServerResponse", () => [{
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
  OpenCursorServerConnectionRequest = proto3.makeMessageType("agent.v1.OpenCursorServerConnectionRequest", () => [{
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
  OpenCursorServerConnectionResponse = proto3.makeMessageType("agent.v1.OpenCursorServerConnectionResponse", () => [{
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
  CursorServerStreamStart = proto3.makeMessageType("agent.v1.CursorServerStreamStart", () => [{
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
  CursorServerChunk = proto3.makeMessageType("agent.v1.CursorServerChunk", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  CursorServerPing = proto3.makeMessageType("agent.v1.CursorServerPing", () => [{
    no: 1,
    name: "nonce",
    kind: "scalar",
    T: 4
  }]),
  CursorServerClose = proto3.makeMessageType("agent.v1.CursorServerClose", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  CursorServerStreamClientMessage = proto3.makeMessageType("agent.v1.CursorServerStreamClientMessage", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: CursorServerStreamStart,
    oneof: "message"
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: CursorServerChunk,
    oneof: "message"
  }, {
    no: 3,
    name: "ping",
    kind: "message",
    T: CursorServerPing,
    oneof: "message"
  }, {
    no: 4,
    name: "close",
    kind: "message",
    T: CursorServerClose,
    oneof: "message"
  }]),
  CursorServerStreamServerMessage = proto3.makeMessageType("agent.v1.CursorServerStreamServerMessage", () => [{
    no: 1,
    name: "chunk",
    kind: "message",
    T: CursorServerChunk,
    oneof: "message"
  }, {
    no: 2,
    name: "ping",
    kind: "message",
    T: CursorServerPing,
    oneof: "message"
  }, {
    no: 3,
    name: "close",
    kind: "message",
    T: CursorServerClose,
    oneof: "message"
  }]),
  PrivateWorkerBridgeExternalService = {
    typeName: "agent.v1.PrivateWorkerBridgeExternalService",
    methods: {
      connect: {
        name: "Connect",
        I: Frame,
        O: Frame,
        kind: MethodKind.BiDiStreaming
      },
      desktopStream: {
        name: "DesktopStream",
        I: DesktopStreamClientMessage,
        O: DesktopStreamServerMessage,
        kind: MethodKind.BiDiStreaming
      },
      cursorServerStream: {
        name: "CursorServerStream",
        I: CursorServerStreamClientMessage,
        O: CursorServerStreamServerMessage,
        kind: MethodKind.BiDiStreaming
      }
    }
  },
  LifecycleService = {
    typeName: "agent.v1.LifecycleService",
    methods: {
      resetInstance: {
        name: "ResetInstance",
        I: Empty2,
        O: Empty2,
        kind: MethodKind.Unary
      },
      renewInstance: {
        name: "RenewInstance",
        I: Empty2,
        O: Empty2,
        kind: MethodKind.Unary
      },
      claimWorker: {
        name: "ClaimWorker",
        I: ClaimWorkerRequest,
        O: Empty2,
        kind: MethodKind.Unary
      },
      releaseWorker: {
        name: "ReleaseWorker",
        I: ReleaseWorkerRequest,
        O: Empty2,
        kind: MethodKind.Unary
      },
      openDesktopSession: {
        name: "OpenDesktopSession",
        I: OpenDesktopSessionRequest,
        O: OpenDesktopSessionResponse,
        kind: MethodKind.Unary
      },
      prefetchCursorServer: {
        name: "PrefetchCursorServer",
        I: PrefetchCursorServerRequest,
        O: PrefetchCursorServerResponse,
        kind: MethodKind.Unary
      },
      startCursorServer: {
        name: "StartCursorServer",
        I: StartCursorServerRequest,
        O: StartCursorServerResponse,
        kind: MethodKind.Unary
      },
      openCursorServerConnection: {
        name: "OpenCursorServerConnection",
        I: OpenCursorServerConnectionRequest,
        O: OpenCursorServerConnectionResponse,
        kind: MethodKind.Unary
      }
    }
  },
  Process = proto3.makeMessageType("agent.v1.Process", () => [{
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
  SpawnPtyRequest = proto3.makeMessageType("agent.v1.SpawnPtyRequest", () => [{
    no: 1,
    name: "process",
    kind: "message",
    T: Process,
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
  SpawnPtyResponse = proto3.makeMessageType("agent.v1.SpawnPtyResponse", () => [{
    no: 1,
    name: "pty_id",
    kind: "scalar",
    T: 9
  }]),
  AttachPtyRequest = proto3.makeMessageType("agent.v1.AttachPtyRequest", () => [{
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
  PtyEvent = proto3.makeMessageType("agent.v1.PtyEvent", () => [{
    no: 1,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pty_data",
    kind: "message",
    T: PtyData,
    oneof: "data"
  }, {
    no: 3,
    name: "pty_exited",
    kind: "message",
    T: PtyExited,
    oneof: "data"
  }]),
  PtyData = proto3.makeMessageType("agent.v1.PtyData", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  PtyExited = proto3.makeMessageType("agent.v1.PtyExited", () => [{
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
  SendInputRequest = proto3.makeMessageType("agent.v1.SendInputRequest", () => [{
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
  SendInputResponse = proto3.makeMessageType("agent.v1.SendInputResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  ResizePtyRequest = proto3.makeMessageType("agent.v1.ResizePtyRequest", () => [{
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
  ResizePtyResponse = proto3.makeMessageType("agent.v1.ResizePtyResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  ListPtysRequest = proto3.makeMessageType("agent.v1.ListPtysRequest", []),
  ListPtysResponse = proto3.makeMessageType("agent.v1.ListPtysResponse", () => [{
    no: 1,
    name: "ptys",
    kind: "message",
    T: PtyInfo,
    repeated: !0
  }])