function refuseDefaultHomeStorageDirInTests(storageDir, homeDir) {
  if (process.env.VITEST === void 0 && process.env.VITEST_WORKER_ID === void 0) {
    return;
  }
  const resolved = (0, import_node_path97.resolve)(storageDir);
  for (const dev of [false, true]) {
    const agentsDir = (0, import_node_path97.resolve)(cursorAgentsDir({
      homeDir,
      dev
    }));
    if (resolved === agentsDir || resolved.startsWith(agentsDir + import_node_path97.sep)) {
      throw new Error(`agent-host-daemon tests must inject storageDir; refusing ~/${dev ? CURSOR_AGENTS_DEV_DIR_NAME : CURSOR_AGENTS_DIR_NAME}`);
    }
  }
}
var import_node_crypto55, import_node_fs42, import_node_path97, AGENT_HOST_DAEMON_BLOBS_DIR_ENV, stderrHostStorageLogger, realClock, EXEC_CONFIG_KEY_PREFIX, SUBAGENT_CHILD_KEY_PREFIX, SESSION_DELETE_PENDING_KEY_PREFIX, SESSION_CREATE_OWNER_KEY_PREFIX, SUBAGENT_INVOCATION_KEY_PREFIX, REQUESTED_MODEL_KEY_PREFIX, DaemonSessionRecords;
var init_session_storage = __esm({
  "src/session-storage.ts"() {
    "use strict";

    import_node_crypto55 = require("node:crypto");
    import_node_fs42 = require("node:fs");
    import_node_path97 = require("node:path");
    init_runtime();
    init_storage();
    init_agent_host_pb();
    init_agent_host_surface_pb();
    init_listen();
    init_session_storage_reconciliation();
    AGENT_HOST_DAEMON_BLOBS_DIR_ENV = "AGENT_HOST_DAEMON_BLOBS_DIR";
    stderrHostStorageLogger = {
      info: message => {
        console.error(message);
      },
      warn: message => {
        console.error(message);
      },
      error: (message, error3) => {
        console.error(message, error3);
      }
    };
    realClock = {
      now: () => Date.now(),
      schedule: (delayMs, fn) => {
        const timer2 = setTimeout(fn, delayMs);
        return {
          dispose: () => {
            clearTimeout(timer2);
          }
        };
      }
    };
    EXEC_CONFIG_KEY_PREFIX = "agentHostDaemon:execConfig:";
    SUBAGENT_CHILD_KEY_PREFIX = "agentHostDaemon:subagentChild:";
    SESSION_DELETE_PENDING_KEY_PREFIX = "agentHostDaemon:sessionDeletePending:";
    SESSION_CREATE_OWNER_KEY_PREFIX = "agentHostDaemon:sessionCreateOwner:";
    SUBAGENT_INVOCATION_KEY_PREFIX = "agentHostDaemon:subagentInvocation:";
    REQUESTED_MODEL_KEY_PREFIX = "agentHostDaemon:requestedModel:";
    DaemonSessionRecords = class {
      constructor(store, sessions, log5) {
        this.store = store;
        this.sessions = sessions;
        this.log = log5;
      }
      hasSession(sessionId) {
        return this.sessions.hasNativeSession(sessionId);
      }
      readSessionExecConfig(sessionId) {
        const raw = this.store.items.get(`${EXEC_CONFIG_KEY_PREFIX}${sessionId}`);
        return raw === void 0 ? void 0 : decodeSessionExecConfig(raw);
      }
      readSessionExecConfigLenient(sessionId) {
        try {
          return this.readSessionExecConfig(sessionId);
        } catch (error3) {
          this.log.warn(`[hostStorage] exec config for session ${sessionId} is unreadable (${error3 instanceof Error ? error3.name : typeof error3}); treating it as absent`);
          return void 0;
        }
      }
      writeSessionExecConfig(sessionId, config2) {
        this.store.items.set(`${EXEC_CONFIG_KEY_PREFIX}${sessionId}`, encodeSessionExecConfig(config2));
      }
      writeSessionExecConfigUnlessDeleting(sessionId, config2) {
        this.store.transaction(() => {
          if (this.sessionDeletePendingValue(sessionId) !== void 0) {
            throw new Error(`session ${sessionId} has a pending delete; retry after startup reconciliation`);
          }
          this.writeSessionExecConfig(sessionId, config2);
        });
      }
      restoreSessionExecConfigIfCurrent(args) {
        return this.store.transaction(() => {
          const current = this.readSessionExecConfig(args.sessionId);
          if (current === void 0 || !sessionExecConfigsEqual(current, args.expected)) {
            return false;
          }
          if (args.replacement === void 0) {
            this.deleteSessionExecConfig(args.sessionId);
          } else {
            this.writeSessionExecConfig(args.sessionId, args.replacement);
          }
          return true;
        });
      }
      deleteSessionExecConfig(sessionId) {
        this.store.items.delete(`${EXEC_CONFIG_KEY_PREFIX}${sessionId}`);
      }
      listSessionExecConfigSessionIds() {
        return this.store.items.keys(EXEC_CONFIG_KEY_PREFIX).map(key => key.slice(EXEC_CONFIG_KEY_PREFIX.length));
      }
      readSessionRequestedModelLenient(sessionId) {
        try {
          const bytes = this.store.blobs.get(`${REQUESTED_MODEL_KEY_PREFIX}${sessionId}`);
          const model = bytes === void 0 ? void 0 : AgentHostRequestedModel.fromBinary(bytes, {
            readUnknownFields: false
          });
          return model?.modelId.trim() ? model : void 0;
        } catch (error3) {
          this.log.warn(`[hostStorage] requested model for session ${sessionId} is unreadable (${error3 instanceof Error ? error3.name : typeof error3}); treating it as absent`);
          return void 0;
        }
      }
      writeSessionRequestedModel(sessionId, model) {
        this.store.blobs.set(`${REQUESTED_MODEL_KEY_PREFIX}${sessionId}`, model.toBinary());
      }
      deleteSessionRequestedModel(sessionId) {
        this.store.blobs.delete(`${REQUESTED_MODEL_KEY_PREFIX}${sessionId}`);
      }
      tryAcquireSessionCreate(sessionId, pid) {
        return this.store.transaction(() => {
          if (this.sessionDeletePendingValue(sessionId) !== void 0) {
            return false;
          }
          this.store.items.set(sessionCreateOwnerKey(sessionId, pid), pid);
          return true;
        });
      }
      releaseSessionCreate(sessionId, pid) {
        this.store.items.delete(sessionCreateOwnerKey(sessionId, pid));
      }
      readSubagentChildSessionId(args) {
        const value = this.store.items.get(subagentChildKey(args));
        return typeof value === "string" && value.length > 0 ? value : void 0;
      }
      writeSubagentChildSessionId(args) {
        this.store.items.set(subagentChildKey(args), args.childSessionId);
      }
      deleteSubagentChildSessionId(args) {
        const key = subagentChildKey(args);
        this.store.transaction(() => {
          if (this.store.items.get(key) === args.childSessionId) {
            this.store.items.delete(key);
          }
        });
      }
      listSubagentChildSessionIds(parentSessionId) {
        return this.store.items.entries(`${SUBAGENT_CHILD_KEY_PREFIX}${parentSessionId}:`).flatMap(({
          value
        }) => typeof value === "string" && value.length > 0 ? [value] : []);
      }
      deleteSubagentChildIndexForParent(parentSessionId) {
        for (const key of this.store.items.keys(`${SUBAGENT_CHILD_KEY_PREFIX}${parentSessionId}:`)) {
          this.store.items.delete(key);
        }
      }
      markSessionDeletePending(sessionId) {
        this.store.items.set(sessionDeletePendingKey(sessionId), true);
      }
      hasSessionDeletePending(sessionId) {
        return this.sessionDeletePendingValue(sessionId) !== void 0;
      }
      listSessionDeletePendingSessionIds() {
        return this.store.items.keys(SESSION_DELETE_PENDING_KEY_PREFIX).map(key => key.slice(SESSION_DELETE_PENDING_KEY_PREFIX.length));
      }
      claimStartupReconciliation(sessionId, allowOrphanReclaim) {
        return this.store.transaction(() => {
          const owners = this.store.items.entries(sessionCreateOwnerKeyPrefix(sessionId));
          if (owners.some(({
            value
          }) => sessionCreateOwnerBlocksReconciliation(value))) {
            return void 0;
          }
          for (const {
            key
          } of owners) {
            this.store.items.delete(key);
          }
          if (this.sessionDeletePendingValue(sessionId) !== void 0) {
            return {
              kind: "delete-pending"
            };
          }
          if (!allowOrphanReclaim || this.store.items.get(`${EXEC_CONFIG_KEY_PREFIX}${sessionId}`) !== void 0) {
            return void 0;
          }
          const marker17 = {
            kind: "orphan-reclaim",
            token: (0, import_node_crypto55.randomUUID)()
          };
          this.store.items.set(sessionDeletePendingKey(sessionId), marker17);
          return {
            kind: marker17.kind,
            token: marker17.token
          };
        });
      }
      cancelOrphanReclaim(sessionId, token) {
        this.store.transaction(() => {
          const marker17 = this.sessionDeletePendingValue(sessionId);
          if (isOrphanReclaimMarker(marker17) && marker17.token === token) {
            this.store.items.delete(sessionDeletePendingKey(sessionId));
          }
        });
      }
      deleteSessionDeletePending(sessionId) {
        this.store.items.delete(sessionDeletePendingKey(sessionId));
      }
      finishSessionDeleteRecords(sessionId) {
        this.store.transaction(() => {
          this.deleteDurableSubagentInvocationsForSession(sessionId);
          this.deleteSessionExecConfig(sessionId);
          this.deleteSessionRequestedModel(sessionId);
          this.deleteSubagentChildIndexForParent(sessionId);
          for (const key of this.store.items.keys(sessionCreateOwnerKeyPrefix(sessionId))) {
            this.store.items.delete(key);
          }
          this.deleteSessionDeletePending(sessionId);
        });
      }
      reportDeletePending(outcome) {
        let count2;
        try {
          count2 = this.store.items.keys(SESSION_DELETE_PENDING_KEY_PREFIX).length;
        } catch (error3) {
          void (error3 instanceof Error ? error3.name : typeof error3);
          return;
        }
        if (count2 === 0) {
          return;
        }
        this.warnSafely(`[hostStorage] daemon native delete pending outcome=${outcome} count=${count2}`);
      }
      reportPostKernelMetadataPersistenceFailure() {
        this.warnSafely("[hostStorage] daemon native post-kernel metadata persistence failed");
      }
      warnSafely(message) {
        try {
          this.log.warn(message);
        } catch (error3) {
          void (error3 instanceof Error ? error3.name : typeof error3);
        }
      }
      insertDurableSubagentInvocation(args) {
        const key = subagentInvocationKey(args);
        const existing = this.store.blobs.get(key);
        if (existing !== void 0) {
          return {
            inserted: false,
            record: existing
          };
        }
        this.store.blobs.set(key, args.record);
        return {
          inserted: true,
          record: args.record
        };
      }
      readDurableSubagentInvocation(args) {
        return this.store.blobs.get(subagentInvocationKey(args));
      }
      writeDurableSubagentInvocation(args) {
        this.store.blobs.set(subagentInvocationKey(args), args.record);
      }
      listDurableSubagentInvocationsByParentTool(args) {
        return this.listDurableSubagentInvocationsUnder(`${SUBAGENT_INVOCATION_KEY_PREFIX}${args.parentSessionId}:`).filter(row => row.parentToolCallId === args.parentToolCallId);
      }
      listDurableSubagentInvocations() {
        return this.listDurableSubagentInvocationsUnder(SUBAGENT_INVOCATION_KEY_PREFIX);
      }
      listDurableSubagentInvocationsUnder(keyPrefix) {
        return this.store.blobs.entries(keyPrefix).flatMap(({
          key,
          value
        }) => {
          const parsed = parseSubagentInvocationKey(key, value);
          return parsed === void 0 ? [] : [parsed];
        });
      }
      deleteDurableSubagentInvocation(args) {
        this.store.blobs.delete(subagentInvocationKey(args));
      }
      deleteDurableSubagentInvocationsForSession(sessionId) {
        const covered = new Set([sessionId]);
        let grew = true;
        while (grew) {
          grew = false;
          for (const row of this.listDurableSubagentInvocations()) {
            if (!covered.has(row.parentSessionId) && !covered.has(row.rootSessionId)) {
              continue;
            }
            const childSessionId = AgentHostDurableSubagentInvocationRecord.fromBinary(row.record).childSessionId;
            if (childSessionId.length > 0 && !covered.has(childSessionId)) {
              covered.add(childSessionId);
              grew = true;
            }
          }
        }
        for (const row of this.listDurableSubagentInvocations()) {
          const childSessionId = AgentHostDurableSubagentInvocationRecord.fromBinary(row.record).childSessionId;
          if (covered.has(row.parentSessionId) || covered.has(row.rootSessionId) || covered.has(childSessionId)) {
            this.deleteDurableSubagentInvocation(row);
          }
        }
      }
      withDurableSubagentInvocationTransaction(fn) {
        return this.store.transaction(fn);
      }
      sessionDeletePendingValue(sessionId) {
        return this.store.items.get(sessionDeletePendingKey(sessionId));
      }
    };
  }
});
async function prepareUnixSocketPath(path57) {
  if (!(0, import_node_fs43.existsSync)(path57)) {
    return;
  }
  if (!(0, import_node_fs43.lstatSync)(path57).isSocket()) {
    return;
  }
  if (await isUnixSocketLive(path57)) {
    throw new Error(`unix socket already in use: ${path57}`);
  }
  (0, import_node_fs43.unlinkSync)(path57);
}
function ensurePrivateSocketParent(path57) {
  const dir = (0, import_node_path99.dirname)(path57);
  if ((0, import_node_fs43.existsSync)(dir)) {
    return void 0;
  }
  (0, import_node_fs43.mkdirSync)(dir, {
    recursive: true,
    mode: UNIX_SOCKET_PARENT_MODE
  });
  (0, import_node_fs43.chmodSync)(dir, UNIX_SOCKET_PARENT_MODE);
  return dir;
}
function restrictUnixSocketMode(path57) {
  (0, import_node_fs43.chmodSync)(path57, UNIX_SOCKET_MODE);
}
function readUnixSocketIdentity(path57) {
  try {
    const stat25 = (0, import_node_fs43.lstatSync)(path57);
    if (!stat25.isSocket()) {
      return void 0;
    }
    return {
      path: path57,
      dev: stat25.dev,
      ino: stat25.ino
    };
  } catch {
    return void 0;
  }
}
async function unlinkOwnedUnixSocket(owned) {
  const current = readUnixSocketIdentity(owned.path);
  if (current === void 0) {
    await removeCreatedParentDir(owned.createdParentDir);
    return;
  }
  if (current.dev !== owned.dev || current.ino !== owned.ino) {
    return;
  }
  if (await isUnixSocketLive(owned.path)) {
    return;
  }
  try {
    (0, import_node_fs43.unlinkSync)(owned.path);
  } catch {}
  await removeCreatedParentDir(owned.createdParentDir);
}
async function removeCreatedParentDir(createdParentDir) {
  if (createdParentDir === void 0) {
    return;
  }
  try {
    await (0, import_promises54.rmdir)(createdParentDir);
  } catch {}
}
function isUnixSocketLive(path57) {
  return new Promise(resolve31 => {
    const socket = (0, import_node_net3.createConnection)({
      path: path57
    });
    const finish = live => {
      socket.removeAllListeners();
      socket.destroy();
      resolve31(live);
    };
    socket.once("connect", () => {
      finish(true);
    });
    socket.once("error", () => {
      finish(false);
    });
  });
}
var import_node_fs43, import_promises54, import_node_net3, import_node_path99, UNIX_SOCKET_MODE, UNIX_SOCKET_PARENT_MODE;
var init_unix_socket = __esm({
  "src/unix-socket.ts"() {
    "use strict";

    import_node_fs43 = require("node:fs");
    import_promises54 = require("node:fs/promises");
    import_node_net3 = require("node:net");
    import_node_path99 = require("node:path");
    UNIX_SOCKET_MODE = 384;
    UNIX_SOCKET_PARENT_MODE = 448;
  }
});
var daemon_metrics_exports = {};
__export(daemon_metrics_exports, {
  DAEMON_AGENT_HOST_SURFACE: () => DAEMON_AGENT_HOST_SURFACE,
  DaemonMetrics: () => DaemonMetrics
});
function isCursorNetworkHost(runtime) {
  return "getCursorAuthToken" in runtime && "applyRequestHeaders" in runtime;
}
var import_promises55, FINAL_FLUSH_GRACE_MS, DAEMON_AGENT_HOST_SURFACE, DaemonMetrics;
var init_daemon_metrics = __esm({
  "src/metrics/daemon-metrics.ts"() {
    "use strict";

    import_promises55 = require("node:timers/promises");
    init_runtime();
    init_dist35();
    FINAL_FLUSH_GRACE_MS = 1e3;
    DAEMON_AGENT_HOST_SURFACE = "daemon";
    DaemonMetrics = class {
      constructor(enabled, createSink = host => new AggregatingMetricsProvider(host)) {
        this.enabled = enabled;
        this.createSink = createSink;
        this.agentHost = {
          distribution: metric => {
            this.sink?.distribution(metric.stat, metric.value, {
              ...metric.tags
            });
          },
          increment: metric => this.increment(metric),
          gauge: metric => {
            this.sink?.gauge(metric.stat, metric.value, {
              ...metric.tags
            });
          }
        };
        this.attachLocalLoopAttemptContext = createHeadlessLocalLoopAttemptContextHook({
          metrics: this.agentHost,
          surface: DAEMON_AGENT_HOST_SURFACE
        });
        this.createNetworkHost = args => {
          const runtime = createPlatformAgentHostNetworkHost(createHeadlessAgentHostNetworkPlatform({
            ...args,
            metricsIncrement: stat25 => this.increment(stat25)
          }), {
            clientIdentity: args.clientIdentity
          });
          if (isCursorNetworkHost(runtime)) {
            this.attach(runtime);
          }
          return runtime;
        };
      }
      attach(host) {
        if (this.enabled) {
          this.sink ??= this.createSink(host);
        }
      }
      increment(stat25) {
        this.sink?.increment(stat25.stat, stat25.value ?? 1, {
          ...stat25.tags
        });
      }
      dispose() {
        this.disposing ??= this.finalFlush();
        return this.disposing;
      }
      async finalFlush() {
        const sink = this.sink;
        this.enabled = false;
        this.sink = void 0;
        if (sink !== void 0) {
          sink.dispose();
          await (0, import_promises55.setTimeout)(FINAL_FLUSH_GRACE_MS, void 0, {
            ref: false
          });
        }
      }
    };
  }
});
var AgentHostService;
var init_agent_host_connect = __esm({
  "../proto/dist/generated/agent/v1/agent_host_connect.js"() {
    "use strict";

    init_agent_host_pb();
    init_esm2();
    init_agent_host_surface_pb();
    AgentHostService = {
      typeName: "agent.v1.AgentHostService",
      methods: {
        createSession: {
          name: "CreateSession",
          I: CreateAgentHostSessionRequest,
          O: CreateAgentHostSessionResponse,
          kind: MethodKind.Unary
        },
        forkSession: {
          name: "ForkSession",
          I: ForkAgentHostSessionRequest,
          O: ForkAgentHostSessionResponse,
          kind: MethodKind.Unary
        },
        listSessions: {
          name: "ListSessions",
          I: ListAgentHostSessionsRequest,
          O: ListAgentHostSessionsResponse,
          kind: MethodKind.Unary
        },
        hasSession: {
          name: "HasSession",
          I: HasAgentHostSessionRequest,
          O: HasAgentHostSessionResponse,
          kind: MethodKind.Unary
        },
        watchSessions: {
          name: "WatchSessions",
          I: WatchAgentHostSessionsRequest,
          O: WatchAgentHostSessionsEvent,
          kind: MethodKind.ServerStreaming
        },
        listWorkspaces: {
          name: "ListWorkspaces",
          I: ListAgentHostWorkspacesRequest,
          O: ListAgentHostWorkspacesResponse,
          kind: MethodKind.Unary
        },
        listSkills: {
          name: "ListSkills",
          I: ListAgentHostSkillsRequest,
          O: ListAgentHostSkillsResponse,
          kind: MethodKind.Unary
        },
        listModels: {
          name: "ListModels",
          I: ListAgentHostModelsRequest,
          O: ListAgentHostModelsResponse,
          kind: MethodKind.Unary
        },
        resolveModel: {
          name: "ResolveModel",
          I: ResolveAgentHostModelRequest,
          O: ResolveAgentHostModelResponse,
          kind: MethodKind.Unary
        },
        sendMessage: {
          name: "SendMessage",
          I: SendAgentHostMessageRequest,
          O: SendAgentHostMessageResponse,
          kind: MethodKind.Unary
        },
        sendAction: {
          name: "SendAction",
          I: SendAgentHostActionRequest,
          O: SendAgentHostActionResponse,
          kind: MethodKind.Unary
        },
        deleteSession: {
          name: "DeleteSession",
          I: DeleteAgentHostSessionRequest,
          O: DeleteAgentHostSessionResponse,
          kind: MethodKind.Unary
        },
        interruptTurn: {
          name: "InterruptTurn",
          I: InterruptAgentHostTurnRequest,
          O: InterruptAgentHostTurnResponse,
          kind: MethodKind.Unary
        },
        cancelQueuedTurn: {
          name: "CancelQueuedTurn",
          I: CancelQueuedAgentHostTurnRequest,
          O: CancelQueuedAgentHostTurnResponse,
          kind: MethodKind.Unary
        },
        reorderQueuedTurns: {
          name: "ReorderQueuedTurns",
          I: ReorderQueuedAgentHostTurnsRequest,
          O: ReorderQueuedAgentHostTurnsResponse,
          kind: MethodKind.Unary
        },
        editQueuedTurn: {
          name: "EditQueuedTurn",
          I: EditQueuedAgentHostTurnRequest,
          O: EditQueuedAgentHostTurnResponse,
          kind: MethodKind.Unary
        },
        respondToInteraction: {
          name: "RespondToInteraction",
          I: RespondToAgentHostInteractionRequest,
          O: RespondToAgentHostInteractionResponse,
          kind: MethodKind.Unary
        },
        watchSessionInteractions: {
          name: "WatchSessionInteractions",
          I: WatchAgentHostSessionInteractionsRequest,
          O: WatchAgentHostSessionInteractionsEvent,
          kind: MethodKind.ServerStreaming
        },
        watchSessionBackgroundWork: {
          name: "WatchSessionBackgroundWork",
          I: WatchAgentHostSessionBackgroundWorkRequest,
          O: WatchAgentHostSessionBackgroundWorkEvent,
          kind: MethodKind.ServerStreaming
        },
        watchSessionTurnLifecycle: {
          name: "WatchSessionTurnLifecycle",
          I: WatchAgentHostSessionTurnLifecycleRequest,
          O: WatchAgentHostSessionTurnLifecycleEvent,
          kind: MethodKind.ServerStreaming
        },
        watchTurns: {
          name: "WatchTurns",
          I: WatchAgentHostTurnsRequest,
          O: WatchAgentHostTurnsEvent,
          kind: MethodKind.ServerStreaming
        },
        abortBackgroundWork: {
          name: "AbortBackgroundWork",
          I: AbortAgentHostBackgroundWorkRequest,
          O: AbortAgentHostBackgroundWorkResponse,
          kind: MethodKind.Unary
        },
        abortAllBackgroundWork: {
          name: "AbortAllBackgroundWork",
          I: AbortAllAgentHostBackgroundWorkRequest,
          O: AbortAllAgentHostBackgroundWorkResponse,
          kind: MethodKind.Unary
        },
        watchAgentHostSessionShellOutput: {
          name: "WatchAgentHostSessionShellOutput",
          I: WatchAgentHostSessionShellOutputRequest,
          O: WatchAgentHostSessionShellOutputEvent,
          kind: MethodKind.ServerStreaming
        },
        writeAgentHostSessionShellInput: {
          name: "WriteAgentHostSessionShellInput",
          I: WriteAgentHostSessionShellInputRequest,
          O: WriteAgentHostSessionShellInputResponse,
          kind: MethodKind.Unary
        },
        attachSession: {
          name: "AttachSession",
          I: AttachAgentHostSessionRequest,
          O: AgentHostSessionEvent,
          kind: MethodKind.ServerStreaming
        },
        getSessionBlobs: {
          name: "GetSessionBlobs",
          I: GetAgentHostSessionBlobsRequest,
          O: GetAgentHostSessionBlobsResponse,
          kind: MethodKind.Unary
        },
        readFile: {
          name: "ReadFile",
          I: ReadAgentHostFileRequest,
          O: ReadAgentHostFileResponse,
          kind: MethodKind.ServerStreaming
        },
        getDaemonInfo: {
          name: "GetDaemonInfo",
          I: GetAgentHostDaemonInfoRequest,
          O: GetAgentHostDaemonInfoResponse,
          kind: MethodKind.Unary
        },
        shutdownDaemon: {
          name: "ShutdownDaemon",
          I: ShutdownAgentHostDaemonRequest,
          O: ShutdownAgentHostDaemonResponse,
          kind: MethodKind.Unary
        },
        updateDaemonAuth: {
          name: "UpdateDaemonAuth",
          I: UpdateAgentHostDaemonAuthRequest,
          O: UpdateAgentHostDaemonAuthResponse,
          kind: MethodKind.Unary
        },
        setSessionTitle: {
          name: "SetSessionTitle",
          I: SetAgentHostSessionTitleRequest,
          O: SetAgentHostSessionTitleResponse,
          kind: MethodKind.Unary
        },
        pauseGoal: {
          name: "PauseGoal",
          I: PauseAgentHostGoalRequest,
          O: PauseAgentHostGoalResponse,
          kind: MethodKind.Unary
        },
        resumeGoal: {
          name: "ResumeGoal",
          I: ResumeAgentHostGoalRequest,
          O: ResumeAgentHostGoalResponse,
          kind: MethodKind.Unary
        },
        openAgentHostSurfaceChannel: {
          name: "OpenAgentHostSurfaceChannel",
          I: OpenAgentHostSurfaceChannelRequest,
          O: AgentHostSurfaceChannelEvent,
          kind: MethodKind.ServerStreaming
        },
        respondAgentHostSurfaceCallback: {
          name: "RespondAgentHostSurfaceCallback",
          I: RespondAgentHostSurfaceCallbackRequest,
          O: RespondAgentHostSurfaceCallbackResponse,
          kind: MethodKind.Unary
        },
        pushAgentHostSessionPermissions: {
          name: "PushAgentHostSessionPermissions",
          I: PushAgentHostSessionPermissionsRequest,
          O: PushAgentHostSessionPermissionsResponse,
          kind: MethodKind.Unary
        }
      }
    };
  }
});
var HTTP2_MAX_SESSION_MEMORY_MB, unixHttp2MaxSessionMemoryOption;
var init_http2_options = __esm({
  "src/http2-options.ts"() {
    "use strict";

    HTTP2_MAX_SESSION_MEMORY_MB = 128;
    unixHttp2MaxSessionMemoryOption = {
      maxSessionMemory: HTTP2_MAX_SESSION_MEMORY_MB
    };
  }
});
var AGENT_HOST_API_SCHEMA_REVISION, AGENT_HOST_DAEMON_VERSION;
var init_api_schema_revision = __esm({
  "src/api-schema-revision.ts"() {
    "use strict";

    AGENT_HOST_API_SCHEMA_REVISION = "1";
    AGENT_HOST_DAEMON_VERSION = "1.0.0";
  }
});
function registerImplementedDaemonCapability(token) {
  const trimmed = token.trim();
  if (trimmed.length > 0) {
    implemented.add(trimmed);
  }
}
function implementedDaemonCapabilities() {
  return [...implemented].sort();
}
function resolveDaemonBuildIdentity(env = process.env) {
  const override = env.AGENT_HOST_DAEMON_BUILD_IDENTITY;
  if (override !== void 0 && override.trim().length > 0) {
    return override.trim();
  }
  const commit = env.CURSOR_COMMIT_SHA ?? env.GIT_COMMIT;
  if (commit !== void 0 && commit.trim().length > 0) {
    return commit.trim();
  }
  return `1.0.0+start:${String(process.pid)}`;
}
var DAEMON_CAPABILITY_PLUGINS_V1, DAEMON_CAPABILITY_AGENT_STORE_V1, DAEMON_CAPABILITY_AUTH_REFRESH_V1, DAEMON_CAPABILITY_FORK_SESSION_WORKSPACE_V1, implemented;
var init_capabilities2 = __esm({
  "src/capabilities.ts"() {
    "use strict";

    DAEMON_CAPABILITY_PLUGINS_V1 = "agent_host_plugins.v1";
    DAEMON_CAPABILITY_AGENT_STORE_V1 = "agent_host_agent_store.v1";
    DAEMON_CAPABILITY_AUTH_REFRESH_V1 = "auth_refresh.v1";
    DAEMON_CAPABILITY_FORK_SESSION_WORKSPACE_V1 = "fork_session_workspace.v1";
    implemented = new Set();
  }
});
function compareApiSchemaRevision(left, right) {
  if (left === right) {
    return 0;
  }
  if (INTEGER_REVISION_RE.test(left) && INTEGER_REVISION_RE.test(right)) {
    return Number(left) - Number(right);
  }
  if (SEMVER_REVISION_RE.test(left) && SEMVER_REVISION_RE.test(right)) {
    const leftParts = left.split(".").map(Number);
    const rightParts = right.split(".").map(Number);
    for (let i = 0; i < 3; i += 1) {
      const delta = (leftParts[i] ?? 0) - (rightParts[i] ?? 0);
      if (delta !== 0) {
        return delta;
      }
    }
    return 0;
  }
  return void 0;
}
function assertDaemonHandshake(input) {
  if (input.expectedApiSchemaRevision.length === 0) {
    throw new ConnectError("expected_api_schema_revision is required", Code.FailedPrecondition);
  }
  if (input.expectedApiSchemaRevision !== input.daemonApiSchemaRevision) {
    const cmp = compareApiSchemaRevision(input.daemonApiSchemaRevision, input.expectedApiSchemaRevision);
    const daemonNewer = cmp !== void 0 && cmp > 0;
    if (!(input.allowNewerSchema === true && daemonNewer)) {
      throw new ConnectError(`api schema revision mismatch: expected ${input.expectedApiSchemaRevision} daemon ${input.daemonApiSchemaRevision}`, Code.FailedPrecondition);
    }
  }
  if (input.desiredLocalLoopEnabled !== input.localLoopEnabled) {
    throw new ConnectError(`local_loop_enabled mismatch: desired ${String(input.desiredLocalLoopEnabled)} daemon ${String(input.localLoopEnabled)}. Restart the daemon with matching --local-loop; the extension does not silently flip flags.`, Code.FailedPrecondition);
  }
}
function assertShutdownDaemonIdle(onlyIfIdle, runningSessionCount) {
  if (onlyIfIdle && runningSessionCount > 0) {
    throw new ConnectError(`ShutdownDaemon(only_if_idle=true) refused: running_session_count=${String(runningSessionCount)}`, Code.FailedPrecondition);
  }
}
async function resolveRunningSessionCount(host, ctx) {
  const fromRuntime = host.countHostedSessions?.();
  if (fromRuntime !== void 0) {
    return fromRuntime;
  }
  const listed = await host.listSessions(ctx, {
    includeChildren: true
  });
  return listed.sessions.length;
}
function defaultDaemonInfoFields() {
  return {
    daemonVersion: AGENT_HOST_DAEMON_VERSION,
    apiSchemaRevision: AGENT_HOST_API_SCHEMA_REVISION,
    buildIdentity: resolveDaemonBuildIdentity(),
    capabilities: implementedDaemonCapabilities()
  };
}
var INTEGER_REVISION_RE, SEMVER_REVISION_RE;
var init_daemon_info = __esm({
  "src/daemon-info.ts"() {
    "use strict";

    init_esm3();
    init_api_schema_revision();
    init_capabilities2();
    init_api_schema_revision();
    INTEGER_REVISION_RE = /^\d+$/;
    SEMVER_REVISION_RE = /^\d+\.\d+\.\d+$/;
  }
});
function createNoopHeadlessMcpLease() {
  return {
    async getTools() {
      return [];
    },
    async getToolSet() {
      return {
        async execute() {
          throw new Error("MCP lease has not started");
        }
      };
    },
    async getClients() {
      return {};
    },
    async getClient() {
      return void 0;
    },
    async getInstructions() {
      return [];
    },
    async getToolsForServers() {
      return [];
    },
    onDidChange() {
      return {
        dispose() {}
      };
    },
    async dispose() {}
  };
}
function uniqueNonEmpty(paths) {
  const seen = new Set();
  const result = [];
  for (const path57 of paths) {
    if (path57.length === 0 || seen.has(path57)) {
      continue;
    }
    seen.add(path57);
    result.push(path57);
  }
  return result;
}
function sameRoots(left, right) {
  if (left.length !== right.length) {
    return false;
  }
  return left.every((path57, index) => path57 === right[index]);
}
var CatalogRootMcpLease;