function yL(e) {
  return async (t, r, n) => {
    if (r === "mcp.progressNotification") {
      try {
        await e.commandBridgeService.routeProgressNotification(t, n[0]);
      } catch (s) {
        e.logService.warn(`[McpProcessMain] progress notification bridge failed for ${t.identifier}: ${s instanceof Error ? s.message : String(s)}`);
      }
      return;
    }
    if (r === "mcp.elicitationRequest") {
      const s = rh(n);
      try {
        const i = await e.commandBridgeService.routeElicitationRequest(t, n[0]);
        return s && e.getElicitationResolver()?.resolveElicitation(s, i), i;
      } catch (i) {
        e.logService.warn(`[McpProcessMain] elicitation request bridge failed for ${t.identifier}: ${i instanceof Error ? i.message : String(i)}`), s && e.getElicitationResolver()?.resolveElicitation(s, a2);
        return;
      }
    }
    if (r === "mcp.leaseElicitationRequest") try {
      return await e.commandBridgeService.routeLeaseElicitationRequest(t, n[0]);
    } catch (s) {
      return e.logService.warn(`[McpProcessMain] lease elicitation request bridge failed for ${t.identifier}: ${s instanceof Error ? s.message : String(s)}`), a2;
    }
    if (r === "mcp.cursorAccessToken") {
      const s = n[0];
      if (typeof s?.serverIdentifier != "string") throw new Error("Origin MCP access-token request is missing its server identifier");
      if (typeof s.serverUrl != "string") throw new Error("Origin MCP access-token request is missing its server URL");
      const i = {
        serverIdentifier: s.serverIdentifier,
        serverUrl: s.serverUrl
      };
      return await e.commandBridgeService.routeCursorAccessToken(t, i);
    }
    throw new Error(`MCP process command bridge is not wired for ${r}`);
  };
}
var SL = new Set(["mcp.progressNotification", "mcp.elicitationRequest", "mcp.leaseElicitationRequest", "mcp.cursorAccessToken"]);
function bL(e, t) {
  if (t?.redirect === "manual" || t?.integrity) return !1;
  const r = typeof e == "string" ? e : e instanceof URL ? e.toString() : e.url;
  return !r.startsWith("data:") && !r.startsWith("blob:");
}
function c2(e, t) {
  return typeof e == "string" ? e : e instanceof URL ? t ? e.toString() : e : e.url;
}
async function wL() {
  try {
    const {
      net: e
    } = await import("electron");
    return e.fetch.bind(e);
  } catch {
    return;
  }
}
var l2 = "net::ERR_SSL_CLIENT_AUTH_CERT_NEEDED",
  EL = 5;
function AL(e) {
  let t = e;
  for (let r = 0; t instanceof Error && r < EL; r++) {
    if (t.message.includes(l2)) return !0;
    t = t.cause;
  }
  return !1;
}
function RL(e) {
  const t = e?.body;
  return t == null || typeof t == "string" || t instanceof URLSearchParams || t instanceof ArrayBuffer || ArrayBuffer.isView(t);
}
function TL(e) {
  return async (t, r) => {
    try {
      return await e.electronFetch(c2(t, !0), r);
    } catch (n) {
      if (!AL(n) || !RL(r)) throw n;
      return e.logService.info(`[McpProcessHostEnvironment] Electron net.fetch failed with ${l2}; retrying over Node fetch`), e.nodeFetch(t, r);
    }
  };
}
function u2(e) {
  const t = (s, i) => globalThis.fetch(c2(s, !1), i);
  let r;
  const n = async () => {
    const s = await wL();
    if (s) return TL({
      electronFetch: s,
      nodeFetch: t,
      logService: e
    });
  };
  return async (s, i) => {
    if (bL(s, i)) {
      r ??= n();
      const o = await r;
      if (o) return o(s, i);
      e.trace("[McpProcessHostEnvironment] Electron net.fetch unavailable; using global fetch");
    }
    return t(s, i);
  };
}
function d2(e) {
  return {
    name: HA(e) || e,
    uri: {
      fsPath: e,
      toString: () => e
    }
  };
}
function kL() {
  const e = {};
  for (const [t, r] of Object.entries(process.env)) typeof r == "string" && (e[t] = r);
  return e;
}
function IL(e) {
  for (const t of e) {
    if (typeof t != "object" || t === null) continue;
    const r = t;
    if (typeof r.toolCallId == "string") return r.toolCallId;
    if (typeof r.request?.toolCallId == "string") return r.request.toolCallId;
  }
}
function PL(e) {
  for (const t of e) {
    if (typeof t != "object" || t === null) continue;
    const r = t;
    if (typeof r.identifier == "string") return r.identifier;
    if (typeof r.serverIdentifier == "string") return r.serverIdentifier;
    if (typeof r.request?.serverIdentifier == "string") return r.request.serverIdentifier;
  }
}
var OL = class {
  constructor(e) {
    this.options = e, this.trustedMcpNetworkControlsConfigs = new Map(), this.globalStateCache = new Map(), this.localSecrets = new Map(), this.localAttempts = new Map(), this.localDiskKV = new Map(), this.mcpSharedOAuth = {
      get: async () => [],
      store: async () => ({
        applied: !1,
        skippedBecauseBackendNewer: !1
      }),
      delete: async () => {},
      notifyStateChanged: async () => {},
      refreshLockBegin: async () => ({
        outcome: "skipped",
        enforce: !1
      }),
      refreshLockRelease: async () => {}
    }, this.fetch = e.fetch ?? u2(e.logService), this.oauthContext = this.createOAuthContext(), this.refreshGlobalStateKeys();
  }
  getWorkspaceFolders() {
    const e = new Map();
    for (const t of this.options.registry.getActiveServers()) {
      const r = this.options.registry.getServer(t)?.definition;
      if (r) {
        r.projectFsPath && !e.has(r.projectFsPath) && e.set(r.projectFsPath, d2(r.projectFsPath));
        for (const n of r.workspaceFolderFsPaths ?? []) e.has(n) || e.set(n, d2(n));
      }
    }
    return Array.from(e.values());
  }
  getAppRoot() {
    return this.options.appRoot;
  }
  isGlass() {
    return this.options.isGlass ?? !0;
  }
  isRemote() {
    return this.options.isRemote ?? !1;
  }
  getSpawnEnv() {
    return {
      ...(this.options.stdioSpawnEnv ?? kL())
    };
  }
  getMcpPolicyTargetIdentifier(e) {
    return _e(e);
  }
  createHttpFetch(e) {
    if (!this.options.proxyService) return;
    const t = this.options.registry.getFirstSubscriber(e.identifier);
    return vL(e, t?.windowId, this.fetch, this.options.proxyService, this.options.logService);
  }
  async executeCommand(e, ...t) {
    if (!SL.has(e)) throw new Error(`MCP process host command is not supported: ${e}`);
    if (!this.options.executeCommandBridge) {
      if (e === "mcp.leaseElicitationRequest") return {
        action: "decline"
      };
      if (e === "mcp.elicitationRequest") {
        const n = rh(t);
        if (n) {
          this.options.onUnsupportedElicitationRequest?.(n);
          return;
        }
      }
      throw new Error(`MCP process host command bridge is not wired: ${e}`);
    }
    let r;
    try {
      r = this.resolveCommandTarget(t);
    } catch (n) {
      if (e === "mcp.progressNotification") {
        this.options.logService.warn(`[McpProcessHostEnvironment] dropping progress notification without a command target: ${n instanceof Error ? n.message : String(n)}`);
        return;
      }
      if (e === "mcp.elicitationRequest") {
        const s = rh(t);
        if (s) {
          this.options.onUnsupportedElicitationRequest?.(s);
          return;
        }
      }
      if (e === "mcp.leaseElicitationRequest") return {
        action: "decline"
      };
      throw n;
    }
    return this.options.executeCommandBridge(r, e, t);
  }
  async checkFeatureGate(e) {
    try {
      return (await this.options.checkFeatureGate?.(e)) ?? !1;
    } catch (t) {
      return this.options.logService.warn(`[McpProcessHostEnvironment] feature gate check failed for ${e}:`, t), !1;
    }
  }
  async getDynamicConfigValue(e) {
    try {
      return await this.options.getDynamicConfigValue?.(e);
    } catch (t) {
      this.options.logService.warn(`[McpProcessHostEnvironment] dynamic config read failed for ${e}:`, t);
      return;
    }
  }
  createEventEmitter() {
    const e = new j();
    return {
      event: t => e.event(t),
      fire: t => e.fire(t),
      dispose: () => e.dispose()
    };
  }
  getOAuthContext() {
    return this.oauthContext;
  }
  pushMcpSnapshots(e) {
    this.options.pushMcpSnapshots?.(e.map(t => ({
      ...t
    })));
  }
  async getMcpNetworkControlsConfig(e) {
    const t = JSON.stringify({
      command: e?.command ?? "",
      url: e?.url ?? ""
    });
    try {
      const r = (await this.options.getMcpNetworkControlsConfig?.(e)) ?? {};
      return this.trustedMcpNetworkControlsConfigs.set(t, r), r;
    } catch (r) {
      this.options.logService.warn(`[McpProcessHostEnvironment] network-controls config read failed: ${r instanceof Error ? r.message : String(r)}`);
      const n = this.trustedMcpNetworkControlsConfigs.get(t);
      if (n !== void 0) return n;
      throw r;
    }
  }
  resolveCommandTarget(e) {
    const t = PL(e),
      r = this.options.registry.getActiveServers();
    if (!t && r.length !== 1) throw new Error("MCP process host command requires an explicit server target");
    const n = t ?? r[0];
    if (!n) throw new Error("MCP process host command has no active server target");
    const s = IL(e);
    if (s) {
      const o = this.options.resolveToolCallTarget?.(s);
      if (o) return {
        identifier: n,
        windowId: o.windowId,
        workspaceId: o.workspaceId
      };
    }
    const i = this.options.registry.getFirstSubscriber(n);
    if (!i) throw new Error(`MCP process host command has no subscriber for ${n}`);
    return {
      identifier: n,
      windowId: i.windowId,
      workspaceId: i.workspaceId
    };
  }
  createOAuthContext() {
    const e = {
        get: r => this.globalStateCache.get(r),
        update: async (r, n) => {
          n === void 0 ? this.globalStateCache.delete(r) : this.globalStateCache.set(r, n), await this.options.mcpOAuthStore?.updateGlobalState(r, n), await this.refreshGlobalStateKeys();
        },
        keys: () => Array.from(this.globalStateCache.keys())
      },
      t = {
        get: async r => this.options.mcpOAuthStore ? await this.options.mcpOAuthStore.getSecret(r) : this.localSecrets.get(r),
        getFallback: async r => t.get(r),
        store: async (r, n) => {
          this.localSecrets.set(r, n), await this.options.mcpOAuthStore?.setSecret(r, n);
        },
        delete: async r => {
          this.localSecrets.delete(r), await this.options.mcpOAuthStore?.deleteSecret(r);
        },
        deleteFallback: async r => t.delete(r)
      };
    return {
      globalState: e,
      secrets: t,
      oauthAttempts: {
        readAttempt: async r => this.options.mcpOAuthStore ? await this.options.mcpOAuthStore.readAttempt(r) : this.localAttempts.get(r),
        writeAttempt: async (r, n) => {
          this.localAttempts.set(r, n), await this.options.mcpOAuthStore?.writeAttempt(r, n);
        },
        deleteAttempt: async r => {
          this.localAttempts.delete(r), await this.options.mcpOAuthStore?.deleteAttempt(r);
        },
        listAttempts: async () => this.options.mcpOAuthStore ? await this.options.mcpOAuthStore.listAttempts() : Array.from(this.localAttempts.values()),
        sweepStaleAttempts: async r => this.options.mcpOAuthStore ? await this.options.mcpOAuthStore.sweepStaleAttempts(r) : []
      },
      getDynamicConfigValue: r => this.getDynamicConfigValue(r),
      diskKVSetIfAbsent: async (r, n) => this.options.mcpOAuthStore ? await this.options.mcpOAuthStore.diskKVSetIfAbsent(r, n) : this.localDiskKV.has(r) ? !1 : (this.localDiskKV.set(r, n), !0),
      diskKVReplaceIfEquals: async (r, n, s) => this.options.mcpOAuthStore ? await this.options.mcpOAuthStore.diskKVReplaceIfEquals(r, n, s) : this.localDiskKV.get(r) !== n ? !1 : (this.localDiskKV.set(r, s), !0),
      diskKVDelete: async (r, n) => {
        if (this.options.mcpOAuthStore) {
          await this.options.mcpOAuthStore.diskKVDelete(r, n);
          return;
        }
        (n === void 0 || this.localDiskKV.get(r) === n) && this.localDiskKV.delete(r);
      },
      diskKVGet: async r => this.options.mcpOAuthStore ? await this.options.mcpOAuthStore.diskKVGet(r) : this.localDiskKV.get(r)
    };
  }
  async refreshGlobalStateKeys() {
    if (this.options.mcpOAuthStore) try {
      const e = await this.options.mcpOAuthStore.getGlobalStateKeys(),
        t = new Set(e);
      for (const r of this.globalStateCache.keys()) t.has(r) || this.globalStateCache.delete(r);
      await Promise.all(e.map(async r => {
        const n = await this.options.mcpOAuthStore?.getGlobalState(r);
        n !== void 0 ? this.globalStateCache.set(r, n) : this.globalStateCache.delete(r);
      }));
    } catch (e) {
      this.options.logService.warn("[McpProcessHostEnvironment] failed to refresh OAuth global state keys:", e);
    }
  }
};
h();
function Ys(e, t) {
  const r = _e(e),
    n = Zd(e),
    s = r === n ? t : t.replaceAll(r, n);
  return Mr(s);
}
function nh(e, t) {
  if (typeof t == "string") return Ys(e, t);
  if (Array.isArray(t)) return t.map(r => nh(e, r));
  if (t && typeof t == "object") {
    const r = {};
    for (const [n, s] of Object.entries(t)) r[n] = nh(e, s);
    return r;
  }
  return t;
}
function LL(e, t) {
  return t ? nh(e, t) : {};
}
var CL = class extends xe {
  constructor(e, t, r) {
    super(), this.logService = e, this.loggerService = t, this.structuredLogService = r, this.serverLoggers = new Map();
  }
  getLogger(e) {
    const t = this.getServerLogger(e),
      r = (n, s, i, o, a) => {
        if (a?.localOnly) return;
        const c = i ? {
          name: Ys(e, i.name),
          message: Ys(e, i.message),
          stack: i.stack ? Ys(e, i.stack) : void 0
        } : void 0;
        this.structuredLogService.log({
          level: n,
          key: Q4,
          message: Ys(e, s),
          metadata: e2(e, {
            event: "mcp_core_logger",
            ...LL(e, o)
          }),
          error: c
        }).catch(() => {});
      };
    return {
      info: (n, s, i) => {
        this.logService.info(n), t.info(n), r("info", n, void 0, s, i);
      },
      warn: (n, s, i) => {
        this.logService.warn(n), t.warn(n), r("warn", n, void 0, s, i);
      },
      error: (n, s, i, o) => {
        this.logService.error(n, s), t.error(n, s), r("error", n, s, i, o);
      },
      debug: (n, s, i) => {
        this.logService.debug(n), t.debug(n);
      },
      trace: (n, s, i) => {
        this.logService.trace(n), t.trace(n);
      }
    };
  }
  getServerLogger(e) {
    let t = this.serverLoggers.get(e);
    return t || (t = this._register(this.loggerService.createLogger(Qd(e), {
      name: "Shared MCP process",
      group: J4(e)
    })), this.serverLoggers.set(e, t)), t;
  }
};
h();
var xL = class {
  routeCall(e, t, r) {
    return this.route(e, r);
  }
  routeEvent(e, t, r) {
    return this.route(e, r);
  }
  async route(e, t) {
    const r = Array.isArray(t) ? t[0] : void 0;
    if (typeof r?.windowId != "string") throw new Error("Cannot route MCP process command without a target window");
    const n = `window:${r.windowId}`,
      s = e.connections.find(i => i.ctx === n);
    if (!s) throw new Error(`MCP process command target ${n} is disconnected`);
    return s;
  }
};
h();
var ML = class extends xe {
  constructor(e, t, r, n, s) {
    super(), this.networkControlsService = e, this.serverService = t, this.registry = r, this.connectionManager = n, this.logService = s, this.initialize();
  }
  async initialize() {
    try {
      this.sandboxPolicyFingerprint = await this.computeActiveStdioSandboxPolicyFingerprint();
    } catch (e) {
      this.logService.warn(`[McpProcessSandboxPolicyRevocation] failed to seed network-controls fingerprint: ${e instanceof Error ? e.message : String(e)}`);
    }
    this._store.isDisposed || this._register(this.networkControlsService.onDidChange(() => {
      this.handleSandboxPolicyChange();
    }));
  }
  async handleSandboxPolicyChange() {
    let e;
    try {
      e = await this.computeActiveStdioSandboxPolicyFingerprint();
    } catch (n) {
      this.logService.warn(`[McpProcessSandboxPolicyRevocation] failed to read network-controls config: ${n instanceof Error ? n.message : String(n)}`);
      return;
    }
    const t = this.sandboxPolicyFingerprint;
    if (this.sandboxPolicyFingerprint = e, t === e) return;
    this.logService.info("[McpProcessSandboxPolicyRevocation] MCP network-controls sandbox policy changed; reloading stdio servers");
    const r = "config_changed";
    for (const n of this.registry.getActiveServers()) {
      const s = this.registry.getServer(n);
      if (!(!s || this.connectionManager.getServerInfo(n, s.definition).type !== "stdio")) try {
        await this.serverService.reload(n, s.definition, r);
      } catch (o) {
        this.logService.warn(`[McpProcessSandboxPolicyRevocation] reload failed for ${n}: ${o instanceof Error ? o.message : String(o)}`);
      }
    }
  }
  async computeActiveStdioSandboxPolicyFingerprint() {
    const e = [];
    for (const t of this.registry.getActiveServers()) {
      const r = this.registry.getServer(t);
      if (!r || this.connectionManager.getServerInfo(t, r.definition).type !== "stdio") continue;
      const s = await this.networkControlsService.getMcpNetworkControlsConfig(this.toNetworkControlsServer(r.definition));
      e.push({
        identifier: t,
        configFingerprint: Xg(s)
      });
    }
    return JSON.stringify(e);
  }
  toNetworkControlsServer(e) {
    if (e.transport.type !== "stdio") return {};
    const t = e.transport.args ?? [];
    return {
      command: t.length > 0 ? `${e.transport.command} ${t.join(" ")}` : e.transport.command
    };
  }
};
h();
var DL = 3,
  NL = 250;
function UL(e) {
  return e instanceof Error ? e.message.includes("timed out after") || e.name.includes("Unknown channel") : !1;
}
async function sh(e, t = {}) {
  const r = t.maxAttempts ?? DL,
    n = t.retryDelayMs ?? NL;
  let s;
  for (let i = 1; i <= r; i++) try {
    return await e();
  } catch (o) {
    if (s = o, !UL(o) || i === r) throw o;
    await dv(n);
  }
  throw s;
}
h(), cs();
function $L(e, t, r = {
  configureRipgrepPath: Qp,
  configureSandboxPrereqs: _g,
  isRipgrepConfigured: t1
}) {
  if (t.ripgrepBinaryPath && !r.isRipgrepConfigured()) try {
    r.configureRipgrepPath(t.ripgrepBinaryPath);
  } catch (n) {
    e.warn(`[McpProcessMain] Failed to configure ripgrep path for sandboxing: ${n instanceof Error ? n.message : String(n)}`);
  }
  if (!t.sandboxHelperBinaryPath) {
    e.warn("[McpProcessMain] Sandbox helper binary path not provided; sandboxed stdio MCP servers will be unavailable when MCP Network Controls are enabled");
    return;
  }
  try {
    r.configureSandboxPrereqs({
      sandboxBinaryPath: t.sandboxHelperBinaryPath
    }), e.info(`[McpProcessMain] Sandbox configured: binary=${t.sandboxHelperBinaryPath}`);
  } catch (n) {
    e.warn(`[McpProcessMain] Failed to configure sandbox prerequisites: ${n instanceof Error ? n.message : String(n)}`);
  }
}
var h2 = Date.now(),
  FL = 5 * 6e4;
function HL(e) {
  if (!e) return;
  const t = {};
  for (const [r, n] of Object.entries(e)) (typeof n == "string" || typeof n == "number" || typeof n == "boolean" || n === null) && (t[r] = n);
  return t;
}
function nt(e, t, r) {
  const n = {
    type: XI,
    phase: e,
    elapsedMs: Date.now() - h2,
    timestampMs: Date.now(),
    message: r,
    data: HL(t)
  };
  process.parentPort.postMessage(n);
}
nt(Xe.entrypointLoaded);
var BL = class {
    constructor(e) {
      this._restartCount = e, this._coldStartDurationMs = void 0;
    }
    latchColdStartDuration() {
      this._coldStartDurationMs === void 0 && (this._coldStartDurationMs = Date.now() - h2);
    }
    async ping() {
      return "pong";
    }
    async getVersion() {
      return ta.version ?? "dev";
    }
    async getStartupTimingMs() {
      return this._coldStartDurationMs ?? -1;
    }
    async getRestartCount() {
      return this._restartCount;
    }
  },
  zL = class extends xe {
    constructor(e) {
      super(), this.configuration = e, this.server = this._register(new D3(this)), this.onDidWindowConnectRaw = this._register(new j()), this.registerListeners();
    }
    registerListeners() {
      let e = !1;
      const t = () => {
        e || (e = !0, this.dispose());
      };
      process.once("exit", t), N3(process.parentPort, ea.exit, t);
    }
    async init() {
      nt(Xe.initServicesStart);
      const e = await this.initServices();
      return nt(Xe.initServicesEnd), e.invokeFunction(t => {
        const r = t.get(Lr),
          {
            args: n,
            stdioSpawnEnv: s,
            ...i
          } = this.configuration;
        r.trace("[McpProcessMain] configuration", JSON.stringify(i)), $L(r, {
          sandboxHelperBinaryPath: this.configuration.sandboxHelperBinaryPath,
          ripgrepBinaryPath: this.configuration.ripgrepBinaryPath
        }), nt(Xe.initChannelsStart);
        const o = this.initChannels(t);
        return nt(Xe.initChannelsEnd), this.registerErrorHandler(r), o;
      });
    }
    async initServices() {
      const e = new Dv(),
        t = {
          _serviceBrand: void 0,
          ...ta
        };
      e.set(ZI, t);
      const r = new Po(u => u === "main"),
        n = new yR(this.server, r);
      e.set(Uv, n);
      const s = new uP(this.configuration.args, t);
      e.set(p4, s);
      const i = new fR(void 0, this.configuration.logLevel, s.logsHome, this.configuration.loggers.map(u => ({
        ...u,
        resource: te.revive(u.resource)
      })), n.getChannel("logger"));
      e.set(Cv, i);
      const o = i.createLogger("mcpprocess", {
          name: Ae(176, null)
        }),
        a = this._register(new VI(o)),
        c = this._register(new aR(a.getLevel())),
        l = this._register(new hR(a, [c]));
      return e.set(Lr, l), new vR(e);
    }
    initChannels(e) {
      const t = e.get(Lr),
        r = e.get(Cv),
        n = e.get(p4),
        s = new BL(this.configuration.restartCount),
        i = et.fromService(s, this._store);
      this.server.registerChannel(bt.diagnostics, i);
      const o = this._register(new PP()),
        a = e.get(Uv),
        c = et.toService(a.getChannel(YI)),
        l = et.toService(this.server.getChannel(bt.structuredLogs, new Po(C => C.startsWith("window:")))),
        u = et.toService(this.server.getChannel(bt.experiments, new Po(C => C.startsWith("window:")))),
        d = et.toService(this.server.getChannel(bt.networkControls, new Po(C => C.startsWith("window:")))),
        f = et.toService(a.getChannel(bt.proxy)),
        p = et.toService(this.server.getChannel(bt.commandBridge, new xL()));
      QS(this._register(new CL(t, r, l)));
      const g = {
          current: void 0
        },
        _ = {
          current: void 0
        },
        m = {
          current: void 0
        },
        v = new OL({
          registry: o,
          mcpOAuthStore: c,
          proxyService: f,
          logService: t,
          appRoot: n.appRoot,
          isGlass: !0,
          isRemote: !1,
          executeCommandBridge: yL({
            commandBridgeService: p,
            logService: t,
            getElicitationResolver: () => m.current
          }),
          resolveToolCallTarget: C => m.current?.getToolCallTarget(C),
          onUnsupportedElicitationRequest: C => m.current?.resolveElicitation(C, {
            action: "decline"
          }),
          checkFeatureGate: async C => {
            try {
              return await sh(() => u.checkFeatureGate(C));
            } catch (R) {
              return t.warn(`[McpProcessMain] feature gate bridge failed for ${C}: ${R instanceof Error ? R.message : String(R)}`), !1;
            }
          },
          getDynamicConfigValue: async C => {
            try {
              return await sh(() => u.getDynamicConfigValue(C));
            } catch (R) {
              t.warn(`[McpProcessMain] dynamic config bridge failed for ${C}: ${R instanceof Error ? R.message : String(R)}`);
              return;
            }
          },
          pushMcpSnapshots: C => _.current?.pushSnapshots(C),
          fetch: u2(t),
          stdioSpawnEnv: this.configuration.stdioSpawnEnv,
          getMcpNetworkControlsConfig: async C => sh(() => d.getMcpNetworkControlsConfig(C))
        });
      let A;
      const y = () => {
        A === void 0 && (A = v.getDynamicConfigValue("mcp_reconnect_config").then(C => {
          e_(C);
        }, C => {
          t.warn(`[McpProcessMain] dynamic config refresh failed for mcp_reconnect_config: ${C instanceof Error ? C.message : String(C)}`);
        }).finally(() => {
          A = void 0;
        }));
      };
      y();
      const b = setInterval(y, FL);
      this._register(nr(() => clearInterval(b)));
      const S = this._register(new uL(o, t, c, C => {
        g.current?.notifyToolsChanged(C), _.current?.notifyToolsChanged(C);
      }, r, l, v));
      m.current = S;
      const I = this._register(e.get(Oo).createInstance(Md, o, S, c)),
        P = et.fromService(I, this._store);
      this.server.registerChannel(bt.servers, P), this._register(new ML(d, I, o, S, t));
      const M = this._register(e.get(Oo).createInstance(Dd, o)),
        F = et.fromService(M, this._store);
      this.server.registerChannel(bt.lifecycle, F);
      const H = this._register(e.get(Oo).createInstance(Nd, o, S));
      _.current = H;
      const z = et.fromService(H, this._store);
      this.server.registerChannel(bt.snapshots, z);
      const Z = this._register(new Ud(S, t));
      g.current = Z;
      const Q = et.fromService(Z, this._store);
      return this.server.registerChannel(bt.tools, Q), s;
    }
    registerErrorHandler(e) {
      process.on("uncaughtException", t => Ct(t)), process.on("unhandledRejection", t => Ct(t)), p6(t => {
        const r = co(t, !0);
        r && e.error(`[uncaught exception in mcpProcess]: ${r}`);
      });
    }
    handledClientConnection(e) {
      if (e.data !== JI.response) return !1;
      const t = e.ports.at(0);
      return t ? (this.onDidWindowConnectRaw.fire(t), !0) : !1;
    }
  };
async function f2(e) {
  try {
    nt(Xe.mainEntered, {
      restartCount: e.restartCount,
      coldStartTimeoutMs: e.runtimeConfig.coldStartTimeoutMs,
      loggerCount: e.loggers.length,
      profileCount: e.profiles.all.length,
      logLevel: e.logLevel
    });
    const t = new zL(e);
    nt(Xe.beforeIpcReady), process.parentPort.postMessage(ea.ipcReady), nt(Xe.afterIpcReady), (await t.init()).latchColdStartDuration(), nt(Xe.beforeInitDone), process.parentPort.postMessage(ea.initDone), nt(Xe.afterInitDone);
  } catch (t) {
    const r = t instanceof Error ? t.message : String(t);
    nt(Xe.initFailed, void 0, r);
    const n = {
      type: ea.initFailed,
      error: r
    };
    process.parentPort.postMessage(n), process.exit(1);
  }
}
var WL = setTimeout(() => {
  process.parentPort.postMessage({
    warning: "[McpProcess] did not receive configuration within 30s..."
  });
}, 3e4);
nt(Xe.configWaitStarted), process.parentPort.once("message", e => {
  clearTimeout(WL), nt(Xe.configReceived, {
    hasConfig: e.data !== void 0
  }), f2(e.data);
});
export { f2 as main };