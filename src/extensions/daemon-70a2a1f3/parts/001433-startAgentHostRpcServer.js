async function startAgentHostRpcServer(options2) {
  const surfaceHub = options2.surfaceHub ?? new SurfaceChannelHub();
  const resolveOwningClientInstanceId = options2.resolveOwningClientInstanceId ?? (sessionId => owningClientInstanceIdFromHost(options2.host, sessionId));
  const handler = connectNodeAdapter({
    interceptors: [...(options2.interceptors ?? [])],
    routes: router => {
      router.service(AgentHostService, createAgentHostService(options2.host, options2.sessionStorage, {
        listenAddress: formatListenAddress(options2.listen),
        localLoopEnabled: options2.localLoopEnabled === true,
        processPid: process.pid,
        scheduleShutdown: options2.scheduleShutdown,
        surfaceHub,
        resolveOwningClientInstanceId,
        applySessionPermissions: options2.applySessionPermissions,
        shellOutput: options2.shellOutput,
        models: options2.models
      }, options2.auth));
      if (options2.enableSurfaceTestHooks === true) {
        router.service(AgentHostSurfaceTestHooksService, createSurfaceTestHooksService({
          hub: surfaceHub,
          resolveOwningClientInstanceId,
          sessionStorage: options2.sessionStorage
        }));
      }
      if (options2.spawnDemoShell !== void 0) {
        router.service(AgentHostDebugShellHooksService, createDebugShellHooksService({
          spawnDemoShell: options2.spawnDemoShell
        }));
      }
    },
    requireConnectProtocolHeader: false
  });
  const server = http23.createServer({
    ...unixHttp2MaxSessionMemoryOption
  }, handler);
  const sessions = new Set();
  const sockets = new Set();
  server.on("session", session => {
    sessions.add(session);
    session.on("close", () => {
      sessions.delete(session);
    });
  });
  server.on("connection", socket => {
    sockets.add(socket);
    socket.on("close", () => {
      sockets.delete(socket);
    });
  });
  const bound = await bindUnixServer(server, options2);
  let closing;
  return {
    listen: bound.listen,
    close: () => {
      closing ??= (async () => {
        await closeHttp2Server(server, sessions, sockets);
        if (bound.unixSocket !== void 0) {
          await unlinkOwnedUnixSocket(bound.unixSocket);
        }
      })();
      return closing;
    }
  };
}
async function bindUnixServer(server, options2) {
  const createdParentDir = ensurePrivateSocketParent(options2.listen.path);
  if (options2.unlinkExistingSocket !== false) {
    await prepareUnixSocketPath(options2.listen.path);
  }
  await listenUnix(server, options2.listen.path);
  if (!(0, import_node_fs44.existsSync)(options2.listen.path)) {
    throw new Error(`unix socket missing after listen: ${options2.listen.path} (path may exceed the OS limit)`);
  }
  restrictUnixSocketMode(options2.listen.path);
  const identity = readUnixSocketIdentity(options2.listen.path);
  return {
    listen: options2.listen,
    unixSocket: identity === void 0 ? void 0 : createdParentDir === void 0 ? identity : {
      ...identity,
      createdParentDir
    }
  };
}
function listenUnix(server, path57) {
  return new Promise((resolve31, reject2) => {
    const onError = error3 => {
      reject2(error3);
    };
    server.once("error", onError);
    server.listen(path57, () => {
      server.off("error", onError);
      resolve31();
    });
  });
}
function closeHttp2Server(server, sessions, sockets) {
  return new Promise((resolve31, reject2) => {
    server.close(error3 => {
      if (error3 !== void 0 && error3.code !== "ERR_SERVER_NOT_RUNNING") {
        reject2(error3);
        return;
      }
      resolve31();
    });
    for (const session of sessions) {
      session.destroy();
    }
    for (const socket of sockets) {
      socket.destroy();
    }
  });
}
var import_node_fs44, http23;
var init_server3 = __esm({
  "src/server.ts"() {
    "use strict";

    import_node_fs44 = require("node:fs");
    http23 = __toESM(require("node:http2"), 1);
    init_agent_host_connect();
    init_esm4();
    init_http2_options();
    init_listen();
    init_service();
    init_surface_channel_hub();
    init_surface_test_hooks();
    init_unix_socket();
  }
});
var __protoPackage171, __protoMessage3162, McpToolCaller, McpPlacement, McpPlacementSource, McpLocalOverride, McpPlacementProbe, McpPlacementRequestSource, McpRowKind, McpLocalOverrideChange, AddMcpServerSurface, AddMcpServerRefusalReason, ListMcpToolsRequest, ListMcpToolsResponse, ListMcpToolsResponse_Server, CallMcpToolRequest, McpToolCallProgress, McpElicitationRequest2, NotReachableFromBackend, NotReachableFromBackend_Reason, McpToolNeedsAuth, McpToolNotRoutable, McpToolNotDialed, CallMcpToolOutcome, McpElicitationClosed, CallMcpToolResponse, McpElicitationResponse2, McpElicitationResponse_Action2, RespondToMcpElicitationRequest, RespondToMcpElicitationResponse, RespondToMcpElicitationResponse_Status, MigrateMcpOAuthGrantRequest, McpToolServiceNotImplemented, MigrateMcpOAuthGrantResponse, MigrateMcpOAuthGrantResponse_Migrated, MigrateMcpOAuthGrantResponse_ServerCopyKept, MigrateMcpOAuthGrantResponse_InvalidGrant, MigrateMcpOAuthGrantResponse_ReuseDetected, MigrateMcpOAuthGrantResponse_ProviderError, MigrateMcpOAuthGrantResponse_RejectedGrokRow, MigrateMcpOAuthGrantResponse_PersistFailed, MigrateMcpOAuthGrantResponse_RejectedClientPlaced, SetMcpServerPlacementRequest, SetMcpServerPlacementResponse, SetMcpServerPlacementResponse_Updated, SetMcpServerPlacementResponse_PreconditionFailed, SetMcpServerPlacementResponse_RejectedDeclaredPlacement, SetMcpServerPlacementResponse_RejectedGrokRow, AddMcpServerRequest, AddMcpServerRefused, AddMcpServerAdded, AddMcpServerResponse, UpdateMcpServerRequest, UpdateMcpServerUpdated, UpdateMcpServerResponse, DeleteMcpServerRequest, DeleteMcpServerResponse, SetMcpServerEnabledRequest, SetMcpServerEnabledResponse;