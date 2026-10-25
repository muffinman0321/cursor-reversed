var ppu = class extends Wpt {
  constructor(t, e, n, i, r, s, o) {
    super(t, i, e, s, o), this.nativeHostService = n, this.instantiationService = r;
  }
  async resolveWindowId(t) {
    ad("code/auxiliaryWindow/willResolveWindowId");
    const e = await t.vscode.ipcRenderer.invoke("vscode:registerAuxiliaryWindow", this.nativeHostService.windowId);
    return ad("code/auxiliaryWindow/didResolveWindowId"), e;
  }
  createContainer(t, e, n) {
    let i;
    return typeof n?.zoomLevel == "number" ? i = n.zoomLevel : i = Ave(al()), Eon(i, t), super.createContainer(t, e, n);
  }
  createAuxiliaryWindow(t, e, n, i) {
    return new Yio(t, e, n, this.configurationService, this.nativeHostService, this.instantiationService, this.hostService, this.environmentService, this.dialogService, i?.supplemental === !0);
  }
};
ppu = Ae([F(0, Td), F(1, fi), F(2, Ah), F(3, ud), F(4, _n), F(5, Ec), F(6, cs)], ppu), Cn(Yjc, ppu, 2), E(), jD(), Un(), E(), za();
function mpu(t) {
  return e2(Ar.fromString(t, {
    dontUseNodeBuffer: !0
  }), !1, !0);
}
function M8x(t) {
  return /^\[profile:[A-Za-z0-9_-]+\] /.test(t);
}
function sry({
  key: t,
  profileId: e,
  isDefaultProfile: n
}) {
  return !e || n ? t : `[profile:${mpu(e)}] ${t}`;
}
function D8x({
  key: t,
  profileId: e,
  isDefaultProfile: n
}) {
  if (!e || n) return t;
  const r = `[profile:${mpu(e)}] `;
  return t.startsWith(r) ? t.slice(r.length) : t;
}
function ory({
  profileId: t,
  isDefaultProfile: e
}) {
  return t && !e ? `${mpu(t)}_` : "";
}
function N8x({
  attemptId: t,
  profileId: e,
  isDefaultProfile: n
}) {
  const i = ory({
    profileId: e,
    isDefaultProfile: n
  });
  return i ? `${i}${t}` : t;
}
function L8x({
  attemptId: t,
  profileId: e,
  isDefaultProfile: n
}) {
  const i = ory({
    profileId: e,
    isDefaultProfile: n
  });
  return i ? t.startsWith(i) ? t.slice(i.length) : void 0 : O8x(t) ? void 0 : t;
}
function O8x(t) {
  return /_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(t);
}
E(), kt();
var F8x = "mcpOAuthStore",
  sd2 = Qn("mcpOAuthStoreMainService");
Rw();
var fpu = class {
  constructor(t, e) {
    this.mainProcessService = t, this.userDataProfileService = e;
  }
  async call(t) {
    const e = this.getMcpOAuthStore();
    switch (t.kind) {
      case "globalState.get":
        return e.getGlobalState(this.getProfileScopedKey(t.key));
      case "globalState.update":
        await e.updateGlobalState(this.getProfileScopedKey(t.key), t.value);
        return;
      case "globalState.keys":
        return this.getUnscopedKeys(await e.getGlobalStateKeys());
      case "secrets.get":
        return e.getSecret(this.getProfileScopedKey(t.key));
      case "secrets.store":
        await e.setSecret(this.getProfileScopedKey(t.key), t.value);
        return;
      case "secrets.storeIfAbsent":
        return e.setSecretIfAbsent(this.getProfileScopedKey(t.key), t.value);
      case "secrets.delete":
        await e.deleteSecret(this.getProfileScopedKey(t.key));
        return;
      case "secrets.deleteIfEquals":
        return e.deleteSecretIfEquals(this.getProfileScopedKey(t.key), t.expectedValue);
      case "attempts.read":
        return this.fromStoredAttemptValue(await e.readAttempt(this.getProfileScopedAttemptId(t.attemptId)));
      case "attempts.write":
        await e.writeAttempt(this.getProfileScopedAttemptId(t.attemptId), this.toStoredAttemptValue(t.attemptId, t.value));
        return;
      case "attempts.delete":
        await e.deleteAttempt(this.getProfileScopedAttemptId(t.attemptId));
        return;
      case "attempts.list":
        return (await e.listAttempts()).map(i => this.fromStoredAttemptValue(i)).filter(i => i !== void 0);
      case "attempts.sweep":
        return this.sweepCurrentProfileAttempts(e, t.maxAgeMs);
      case "diskKV.setIfAbsent":
        return e.diskKVSetIfAbsent(this.getProfileScopedKey(t.key), t.value);
      case "diskKV.replaceIfEquals":
        return e.diskKVReplaceIfEquals(this.getProfileScopedKey(t.key), t.expectedValue, t.newValue);
      case "diskKV.delete":
        await e.diskKVDelete(this.getProfileScopedKey(t.key), t.expectedValue);
        return;
      case "diskKV.get":
        return e.diskKVGet(this.getProfileScopedKey(t.key));
      case "migration.markComplete":
        await e.markExtensionMigrationComplete();
        return;
      case "migration.isComplete":
        return e.isExtensionMigrationComplete();
    }
    const n = t;
    throw new Error(`Unhandled MCP OAuth store request kind: ${n.kind ?? "<unknown>"}`);
  }
  getMcpOAuthStore() {
    return this._mcpOAuthStore ??= EP.toService(this.mainProcessService.getChannel(F8x)), this._mcpOAuthStore;
  }
  getProfileScopedKey(t) {
    if (M8x(t)) throw new Error("MCP OAuth store keys must be unscoped");
    return sry({
      key: t,
      profileId: this.userDataProfileService.currentProfile.id,
      isDefaultProfile: this.userDataProfileService.currentProfile.isDefault
    });
  }
  getProfileScopedAttemptId(t) {
    const e = this.userDataProfileService.currentProfile;
    return N8x({
      attemptId: t,
      profileId: e.id,
      isDefaultProfile: e.isDefault
    });
  }
  fromStoredAttemptId(t) {
    const e = this.userDataProfileService.currentProfile;
    return L8x({
      attemptId: t,
      profileId: e.id,
      isDefaultProfile: e.isDefault
    });
  }
  toStoredAttemptValue(t, e) {
    if (!e || typeof e != "object") return e;
    const n = this.getProfileScopedAttemptId(t),
      i = this.userDataProfileService.currentProfile;
    return {
      ...e,
      attemptId: n,
      ...(i.isDefault ? {} : {
        profileId: i.id
      })
    };
  }
  fromStoredAttemptValue(t) {
    if (!t || typeof t != "object") return t;
    const e = t.attemptId;
    if (typeof e != "string") return t;
    const n = t.profileId,
      i = this.userDataProfileService.currentProfile;
    if (typeof n == "string" && n !== i.id || typeof n == "string" && i.isDefault) return;
    const r = this.fromStoredAttemptId(e);
    if (r !== void 0) return {
      ...t,
      attemptId: r
    };
  }
  async sweepCurrentProfileAttempts(t, e) {
    const n = Date.now(),
      i = [];
    for (const r of await t.listAttempts()) {
      const s = this.fromStoredAttemptValue(r);
      if (!s || typeof s != "object") continue;
      const o = s;
      typeof o.attemptId != "string" || typeof o.createdAtMs != "number" || n - o.createdAtMs <= e || (await t.deleteAttempt(this.getProfileScopedAttemptId(o.attemptId)), i.push(o.attemptId));
    }
    return i;
  }
  getUnscopedKeys(t) {
    const e = this.userDataProfileService.currentProfile;
    if (e.isDefault) return t.filter(i => !i.startsWith("[profile:")).filter((i, r, s) => s.indexOf(i) === r);
    const n = sry({
      key: "",
      profileId: e.id,
      isDefaultProfile: !1
    });
    return t.filter(i => i.startsWith(n)).map(i => D8x({
      key: i,
      profileId: e.id,
      isDefaultProfile: !1
    })).filter((i, r, s) => s.indexOf(i) === r);
  }
};
fpu = Ae([F(0, XF), F(1, O0)], fpu), Cn(R8c, fpu, 1), E(), jD(), Un(), E(), kt();
var B8x = "mcpGrantMigration",
  od2 = Qn("mcpGrantMigrationMainService");
bs(), hps(), Rw(), wr(), I2();
var gpu = class {
  constructor(t, e, n, i, r) {
    this.mcpService = e, this.experimentService = n, this.userDataProfileService = i, this.workspaceContextService = r, this.mainService = EP.toService(t.getChannel(B8x));
  }
  isEnabled() {
    return this.experimentService.checkFeatureGate(GxI, {
      disableExposureLog: !0
    });
  }
  async migrateServerPlacedGrants() {
    return this.isEnabled() ? {
      enabled: !0,
      outcome: await this.mainService.migrateGrants(this.describeLocalServers())
    } : {
      enabled: !1
    };
  }
  convertGrantHoldsAfterServerLogin(t) {
    return this.mainService.convertGrantHoldsAfterServerLogin(t, this.describeLocalServers());
  }
  releaseHoldsForRow(t) {
    return this.mainService.releaseHoldsForRow(t, this.describeLocalServers());
  }
  describeLocalServers() {
    const t = this.userDataProfileService.currentProfile,
      e = this.workspaceContextService.getWorkspace().id,
      n = [];
    for (const i of this.mcpService.allServers()) i.type !== "streamableHttp" || !i.url || n.push({
      identifier: i.identifier,
      serverUrl: i.url,
      processRouted: this.mcpService.shouldUseMcpProcessOutput(i),
      oauthScope: {
        identifier: j6f({
          serverId: i.identifier,
          profileId: t.id,
          isDefaultProfile: t.isDefault,
          projectScopeHash: U8x(i, e)
        }),
        profileId: t.id,
        isDefaultProfile: t.isDefault
      }
    });
    return n;
  }
};
gpu = Ae([F(0, XF), F(1, Iw), F(2, Pr), F(3, O0), F(4, kr)], gpu);
function U8x(t, e) {
  return t.projectManaged === !0 && t.projectPath ? dps(e, t.projectPath) : void 0;
}
Cn(F$n, gpu, 1), E(), Ve(), ta(), ur(), E(), Xn(), za(), qt(), Ve();
var j8x = "cursorStartupHttp",
  $8x = "fetch",
  H8x = "open",
  W8x = "close";
function G8x(t) {
  return [t.url, t.method, t.headers, t.body];
}
function q8x(t) {
  switch (t[0]) {
    case "head":
      return {
        type: "head",
        status: t[1],
        headers: t[2]
      };
    case "chunk":
      return {
        type: "chunk",
        data: t[1]
      };
    case "end":
      return {
        type: "end"
      };
    case "error":
      return {
        type: "error",
        message: t[1],
        aborted: t[2],
        refused: t[3]
      };
  }
}
var z8x = new Set(["localhost", "127.0.0.1", "lclhst.build"]);
function V8x(t) {
  try {
    return new URL(t);
  } catch {
    return;
  }
}
function K8x(t, e) {
  const n = V8x(t);
  return n === void 0 || n.username !== "" || n.password !== "" ? !1 : e.origins.includes(n.origin) ? !0 : e.allowDevLoopback && (n.protocol === "https:" || n.protocol === "http:") && z8x.has(n.hostname);
}
var Y8x = new Set(["authorization", "content-type", "connect-protocol-version", "connect-timeout-ms", "connect-accept-encoding", "connect-content-encoding", "user-agent", "traceparent", "x-request-id", "x-amzn-trace-id", "x-ghost-mode", "x-new-onboarding-completed", "x-session-id", "x-client-key", "x-dev-experiment-overrides", "local-client-mode"]),
  X8x = "x-cursor-";
function Q8x(t) {
  const e = t.toLowerCase();
  return Y8x.has(e) || e.startsWith(X8x);
}
var ad2 = {
  maxRequestBodyBytes: 4 * 1024 * 1024,
  maxResponseBytes: 32 * 1024 * 1024,
  headTimeoutMs: 3e4,
  maxLifetimeMs: 5 * 6e4,
  maxInFlight: 64,
  sessionMaxMs: 12e4
};
kt(), Hm(), jm(), i9t(), g_(), sa(), Rs(), ao(), bs(), uI(), uat(), s_(), E(), Gd(), hr(), Xn(), za(), uP();
var ary = new WeakSet();
function lry(t) {
  return t instanceof Error && ary.has(t);
}
function Z8x(t) {
  const e = new Ts(t, tr.Unavailable);
  return ary.add(e), e;
}
function J8x(t) {
  return async e => {
    e.signal?.throwIfAborted();
    const n = e.body ? await tUx(e.body) : void 0,
      i = {
        url: e.url,
        method: e.method,
        headers: [...e.header],
        body: n === void 0 ? void 0 : Ar.wrap(n)
      },
      r = new df();
    let s = !1;
    const o = new eUx(() => l()),
      a = t.listen($8x, G8x(i))(p => {
        const f = q8x(p);
        switch (f.type) {
          case "head":
            r.complete({
              status: f.status,
              headers: f.headers
            });
            return;
          case "chunk":
            o.push(f.data.buffer);
            return;
          case "end":
            o.end(), l();
            return;
          case "error":
            c(f.refused ? Z8x(f.message) : new Ts(f.message, f.aborted ? tr.Canceled : tr.Unavailable));
            return;
        }
      });
    function l() {
      s || (s = !0, a.dispose(), e.signal?.removeEventListener("abort", u));
    }
    function c(p) {
      r.isSettled || r.error(p), o.fail(p), l();
    }
    function u() {
      c(new Ts("The operation was aborted", tr.Canceled));
    }
    e.signal?.addEventListener("abort", u);
    const {
      status: d,
      headers: h
    } = await r.p;
    return {
      status: d,
      header: new Headers(h),
      body: o.iterate(),
      trailer: new Headers()
    };
  };
}
var eUx = class {
  constructor(t) {
    this.onSettled = t, this.chunks = [], this.done = !1;
  }
  push(t) {
    this.chunks.push(t), this.signal();
  }
  end() {
    this.done = !0, this.signal();
  }
  fail(t) {
    this.error ??= t, this.signal();
  }
  async *iterate() {
    try {
      for (;;) {
        const t = this.chunks.shift();
        if (t !== void 0) {
          yield t;
          continue;
        }
        if (this.error !== void 0) throw this.error;
        if (this.done) return;
        await new Promise(e => this.wake = e);
      }
    } finally {
      this.onSettled();
    }
  }
  signal() {
    const t = this.wake;
    this.wake = void 0, t?.();
  }
};
async function tUx(t) {
  const e = [];
  let n = 0;
  for await (const s of t) e.push(s), n += s.byteLength;
  if (n === 0) return;
  const i = new Uint8Array(n);
  let r = 0;
  for (const s of e) i.set(s, r), r += s.byteLength;
  return i;
}
var nUx = new Set(["StreamNextCursorPrediction", "GetCppEditClassification", "CppConfig", "StreamCpp", "CppEditHistoryAppend", "CppAppend", "StreamUnifiedChatWithTools", "StreamUnifiedChatWithToolsIdempotent", "WarmStreamUnifiedChatWithTools", "StreamStt", "StreamBugBotAgentic", "StreamUiBestOfNJudge", "Run", "RunInference"]),
  iUx = new Set(["ListBackgroundComposerSecrets", "CreateBackgroundComposerSecret", "RevokeBackgroundComposerSecret"]),
  rUx = new Set(["aiserver.v1.RepositoryService", "aiserver.v1.GitIndexService", "aiserver.v1.UploadService", "aiserver.v1.CmdKService", "aiserver.v1.FileSyncService", "aiserver.v1.HealthService", "agent.v1.AgentService", "aiserver.v1.RemoteAgentHostPresenceService", "aiserver.v1.PrivateInferenceService"]),
  sUx = "aiserver.v1.BackgroundComposerService",
  oUx = "origin.v1.OriginService";
function aUx(t, e, n) {
  if (!(nUx.has(n) || rUx.has(e))) return e === sUx || iUx.has(n) ? t.bcProxyUrl : e === oUx ? t.originBackendUrl : t.backendUrl;
}
function lUx(t) {
  const e = s => async o => (await t.applyHeaders(o), s(o)),
    n = new Map(),
    i = s => {
      let o = n.get(s);
      if (o === void 0) {
        const a = kxk({
          httpClient: t.httpClient,
          baseUrl: s,
          useBinaryFormat: !0,
          interceptors: [e],
          acceptCompression: [],
          sendCompression: null,
          compressMinBytes: Number.MAX_SAFE_INTEGER,
          readMaxBytes: Number.MAX_SAFE_INTEGER,
          writeMaxBytes: Number.MAX_SAFE_INTEGER
        });
        o = t.wrapRouted?.(a) ?? a, n.set(s, o);
      }
      return o;
    },
    r = (s, o, a, l) => {
      if (!t.isOpen() || a !== Se.Unary && a !== Se.ServerStreaming) return;
      for (const [u] of new Headers(l)) if (!Q8x(u)) return;
      const c = t.resolveBaseUrl(s, o);
      return c !== void 0 && K8x(c, t.originPolicy) ? i(c) : void 0;
    };
  return {
    unary: async (s, o, a, l, c, u, d) => {
      const h = r(s.typeName, o.name, o.kind, c);
      if (h !== void 0) try {
        return await h.unary(s, o, a, l, c, u, d);
      } catch (p) {
        if (!lry(p)) throw p;
      }
      return (await t.fallback()).unary(s, o, a, l, c, u, d);
    },
    stream: async (s, o, a, l, c, u, d) => {
      const h = r(s.typeName, o.name, o.kind, c);
      if (h === void 0) return (await t.fallback()).stream(s, o, a, l, c, u, d);
      const p = [];
      for await (const f of u) p.push(f);
      try {
        return await h.stream(s, o, a, l, c, ury(p), d);
      } catch (f) {
        if (!lry(f)) throw f;
      }
      return (await t.fallback()).stream(s, o, a, l, c, ury(p), d);
    }
  };
}
var cUx = "code/cursor/didReceiveFirstConnectResponse/startup",
  vpu = !1;
function cry() {
  vpu || (vpu = !0, ad(cUx));
}
function uUx(t, e) {
  return {
    [Symbol.asyncIterator]() {
      const n = t[Symbol.asyncIterator]();
      let i = !1;
      const r = {
        next: async (...s) => {
          const o = await n.next(...s);
          return !i && !o.done && (i = !0, e()), o;
        }
      };
      return n.return && (r.return = s => n.return(s)), n.throw && (r.throw = s => n.throw(s)), r;
    }
  };
}
function dUx(t) {
  return {
    unary: async (e, n, i, r, s, o, a) => {
      const l = await t.unary(e, n, i, r, s, o, a);
      return cry(), l;
    },
    stream: async (e, n, i, r, s, o, a) => {
      const l = await t.stream(e, n, i, r, s, o, a);
      return vpu ? l : {
        ...l,
        message: uUx(l.message, cry)
      };
    }
  };
}
async function* ury(t) {
  yield* t;
}
E(), OEd();
function hUx(t, e, n) {
  const i = no1(t);
  if (!i || n()) return "ineligible";
  const r = e.checkFeatureGate("glass_startup_connect_transport", {
    disableExposureLog: !0
  });
  return io1({
    settingEnabled: i,
    gateEnabled: r
  }) ? "treatment" : "control";
}
function dry(t) {
  t.checkFeatureGate("glass_startup_connect_transport", {
    disableExposureLog: !1
  });
}
var Jer = class extends at {
  constructor(t, e, n, i) {
    if (super(), e.glassWorkspaceRole === "agentWorkspace") return;
    const r = hUx(t, i, () => n.invokeFunction(s => s.get(zT).enablement === "enabled"));
    r === "control" && dry(i), r === "treatment" && this._register(n.createInstance(_pu));
  }
};
Jer.ID = "workbench.contrib.startupConnectTransport", Jer = Ae([F(0, fi), F(1, cs), F(2, _n), F(3, Pr)], Jer);
var _pu = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.environmentService = t, this.mainProcessService = e, this.aiConnectRequestService = n, this.cursorAuthenticationService = i, this.cursorCredsService = r, this.experimentService = s, this.structuredLogService = o, this.open = !1, this.start();
  }
  async start() {
    const t = this.mainProcessService.getChannel(j8x);
    let e;
    try {
      e = await t.call(H8x);
    } catch (r) {
      this.structuredLogService.info("transport", "Startup HTTP channel unavailable", {
        subkey: "startup_connect_transport_unavailable",
        reason: r instanceof Error ? r.message : String(r)
      });
      return;
    }
    if (this._store.isDisposed) return;
    dry(this.experimentService), this.open = !0;
    const n = lUx({
      httpClient: J8x(t),
      originPolicy: e,
      isOpen: () => this.open,
      resolveBaseUrl: (r, s) => aUx(this.getCreds(), r, s),
      applyHeaders: r => this.applyHeaders(r),
      fallback: () => this.aiConnectRequestService.extensionHostTransport(),
      wrapRouted: r => this.withRendererTracing(dUx(r))
    });
    this.aiConnectRequestService.registerStartupConnectTransportProvider(n), this.signalAuthReadyOnceTokenIsWired();
    const i = () => {
      this.open && (this.open = !1, t.call(W8x).catch(() => {}));
    };
    this._register(On(i)), this.aiConnectRequestService.extensionHostTransport().then(i, i);
  }
  getCreds() {
    const t = this.cursorCredsService.getCredentials(),
      e = this.environmentService.testBackendUrl;
    return e ? {
      ...t,
      backendUrl: e
    } : t;
  }
  async signalAuthReadyOnceTokenIsWired() {
    const t = Date.now();
    let e = !1;
    try {
      e = (await this.cursorAuthenticationService.getAccessToken()) !== void 0;
    } finally {
      this.aiConnectRequestService.signalAuthReady(e), this.structuredLogService.info("auth", "Startup Connect transport signalled auth ready", {
        subkey: "startup_connect_transport_auth_ready",
        hasToken: String(e),
        waitedMs: String(Date.now() - t)
      });
    }
  }
  async applyHeaders(t) {
    const e = t.header.get("x-request-id") ?? xi();
    t.header.set("x-request-id", e), t.header.has("x-amzn-trace-id") || t.header.set("x-amzn-trace-id", `Root=${e}`), this.cursorAuthenticationService.setCommonHeaders(t), t.header.set("x-cursor-streaming", "true");
    const n = await this.cursorAuthenticationService.getAccessToken();
    n !== void 0 && t.header.set("Authorization", `Bearer ${n}`);
    const i = this.cursorAuthenticationService.getTeamId();
    i !== void 0 && !t.header.has(Mns) && t.header.set(Mns, i.toString());
  }
  withRendererTracing(t) {
    const e = (i, r) => i.typeName === sKs.typeName ? Lde : fA(`${i.typeName}.${r.name}`),
      n = (i, r) => {
        const s = new Headers(r);
        s.set(Lei, Ayr(i));
        const o = this.experimentService.getOverridesForHeader();
        return o !== void 0 && s.set("X-Dev-Experiment-Overrides", o), Object.fromEntries(s);
      };
    return {
      unary: (i, r, s, o, a, l, c) => fAe(e(i, r), u => t.unary(i, r, s, o, n(u, a), l, c)),
      stream: (i, r, s, o, a, l, c) => fAe(e(i, r), u => t.stream(i, r, s, o, n(u, a), l, c))
    };
  }
};
_pu = Ae([F(0, cs), F(1, XF), F(2, jqe), F(3, ts), F(4, Fv), F(5, Pr), F(6, qh)], _pu), Wo(Jer.ID, Jer, Ho.BlockRestore), E(), Xi(), s2(), zp(), Nfc(), fs(), hb(), Sn(), Un();
var bpu = class extends N5s {
  constructor(t, e, n, i, r) {
    super(st.file(t.extensionsPath), e, n, i, r);
  }
};
bpu = Ae([F(0, Mke), F(1, Vr), F(2, dP), F(3, rh), F(4, Ni)], bpu), Cn(GFn, bpu, 1), E(), E(), kt();
var pUx = Qn("IWebContentExtractorService"),
  mUx = Qn("ISharedWebContentExtractorService");
f9(pUx, "webContentExtractor"), Ton(mUx, "sharedWebContentExtractor"), E(), f9(O1e, "tracing"), E(), f9(x8c, "abuse"), E(), f9(W4b, DDI), E(), E(), kt();
var ypu = Qn("browserSessionDataMainService");
f9(ypu, "browserSessionData"), E(), ahs(), f9(URi, "power"), E(), Ve(), jD(), mYt(), Un();
var Spu = class extends at {
  constructor(t) {
    super(), this._mainProcessOperationsService = EP.toService(t.getChannel("agentAnalyticsOperations"));
  }
  async getGitRoot(t) {
    return this._mainProcessOperationsService.getGitRoot(t);
  }
  async getRemotes(t) {
    return this._mainProcessOperationsService.getRemotes(t);
  }
  async getGitUser(t) {
    return this._mainProcessOperationsService.getGitUser(t);
  }
  async getCommitsByAuthor(t, e, n, i, r) {
    const s = typeof e == "string" ? {
      author: e,
      limit: n ?? 0,
      sinceMs: i,
      allRefs: r
    } : e;
    return this._mainProcessOperationsService.getCommitsByAuthor(t, s);
  }
  async getRecentCommits(t, e, n) {
    return this._mainProcessOperationsService.getRecentCommits(t, e, n);
  }
  async getCurrentBranch(t) {
    return this._mainProcessOperationsService.getCurrentBranch(t);
  }
  async getDefaultBranch(t) {
    return this._mainProcessOperationsService.getDefaultBranch(t);
  }
  async getUpstreamUrl(t) {
    return this._mainProcessOperationsService.getUpstreamUrl(t);
  }
  async getSubmodules(t) {
    return this._mainProcessOperationsService.getSubmodules(t);
  }
  async commitExists(t, e) {
    return this._mainProcessOperationsService.commitExists(t, e);
  }
  async hashObject(t, e) {
    return this._mainProcessOperationsService.hashObject(t, e);
  }
  async catBlob(t, e) {
    return this._mainProcessOperationsService.catBlob(t, e);
  }
  async discoverRepos(t) {
    return this._mainProcessOperationsService.discoverRepos(t);
  }
  async getRepoInfo(t) {
    return this._mainProcessOperationsService.getRepoInfo(t);
  }
  async getUserCommits(t, e) {
    return this._mainProcessOperationsService.getUserCommits(t, e);
  }
  async gitRelativePath(t, e) {
    return this._mainProcessOperationsService.gitRelativePath(t, e);
  }
  async getAiCodeTrackingDbPath() {
    return this._mainProcessOperationsService.getAiCodeTrackingDbPath();
  }
  async storeAiCodeHashes(t, e, n, i, r) {
    return this._mainProcessOperationsService.storeAiCodeHashes(t, e, n, i, r);
  }
  async storePreGeneratedHashes(t) {
    return this._mainProcessOperationsService.storePreGeneratedHashes(t);
  }
  async getAiCodeHashes(t, e, n, i) {
    return e !== void 0 && typeof e == "object" && e !== null ? await this._mainProcessOperationsService.getAiCodeHashes(t, e, n, i) : await this._mainProcessOperationsService.getAiCodeHashes(t, e, n);
  }
  async markCommitsScored(t) {
    return this._mainProcessOperationsService.markCommitsScored(t);
  }
  async areCommitsScored(t) {
    return await this._mainProcessOperationsService.areCommitsScored(t);
  }
  async getTrackingStartTime() {
    return this._mainProcessOperationsService.getTrackingStartTime();
  }
  async setTrackingStartTime(t) {
    return this._mainProcessOperationsService.setTrackingStartTime(t);
  }
  async getOrCreateAllAiTrackingStartTime(t) {
    return this._mainProcessOperationsService.getOrCreateAllAiTrackingStartTime(t);
  }
  async storeConversationSummary(t) {
    return this._mainProcessOperationsService.storeConversationSummary(t);
  }
  async storeConversationSummaries(t) {
    return this._mainProcessOperationsService.storeConversationSummaries(t);
  }
  async getConversationSummaries(t) {
    return this._mainProcessOperationsService.getConversationSummaries(t);
  }
  async recordAiDeletedFile(t, e) {
    return this._mainProcessOperationsService.recordAiDeletedFile(t, e);
  }
  async getAiDeletedFiles(t, e) {
    return this._mainProcessOperationsService.getAiDeletedFiles(t, e);
  }
};
Spu = Ae([F(0, XF)], Spu), Cn(Jze, Spu, 1), E(), E(), Un(), kie(), pRn(), E(), kt();
var hry = gl("teamCommandsService");
fs(), Xi(), Sn(), Rr(), Xn(), Ve(), wr(), $o(), Nd(), qt(), Ss(), ao(), sh(), er(), za(), ds(), yR(), VAe(), wu(), bs(), kt(), xw();
function fUx(t) {
  const e = t.fullPath?.replace(/\\/g, "/");
  if (!e || !e.endsWith("SKILL.md") || !Qat(e) && !$be(e)) return;
  const n = e.split("/"),
    i = n[n.length - 2];
  return i && i.length > 0 ? i : void 0;
}