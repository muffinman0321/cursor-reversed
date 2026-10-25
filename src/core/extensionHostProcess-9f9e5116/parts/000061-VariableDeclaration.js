var _9 = class extends pe {
  constructor(e) {
    super(), this._onProcessConfigUpdate = this._register(new w()), this.onProcessConfigUpdate = this._onProcessConfigUpdate.event, this._proxy = e.getProxy(Te.MainThreadCursor);
  }
  processConfigUpdate(e) {
    this._onProcessConfigUpdate.fire(e);
  }
  async captureAndSendDebuggingData(e, n) {
    throw new Error("Method not implemented.");
  }
  async getIsWatchingForCrashes() {
    throw new Error("Method not implemented.");
  }
  async sendEnvelope(e, n) {
    const a = GSe(n);
    typeof a == "string" ? await this._proxy.$sendEnvelope(e, a) : await this._proxy.$sendEnvelope(e, $.wrap(a));
  }
  async sendScopeUpdate(e, n) {
    await this._proxy.$sendScopeUpdate(e, n);
  }
  async setClientTracingConfig(e) {
    throw new Error("Method not implemented.");
  }
  async setSessionReplayConfig(e) {
    throw new Error("Method not implemented.");
  }
  async setDebuggingDataUploadUrl(e) {
    throw new Error("Method not implemented.");
  }
  async setIsPrivacyModeEnabled(e) {
    throw new Error("Method not implemented.");
  }
  async setIsLegacyPrivacyMode(e) {
    throw new Error("Method not implemented.");
  }
  async setPrivateInferenceLockdown(e) {
    throw new Error("Method not implemented.");
  }
  async getIsLegacyPrivacyMode() {
    throw new Error("Method not implemented.");
  }
  async setUser(e, n) {
    throw new Error("Method not implemented.");
  }
  async toggleWatchForCrashes() {
    throw new Error("Method not implemented.");
  }
  async uploadDebuggingData(e) {
    throw new Error("Method not implemented.");
  }
  async registerRendererTagsForCrashReporting() {
    throw new Error("Method not implemented.");
  }
  async unregisterRendererTagsForCrashReporting() {
    throw new Error("Method not implemented.");
  }
  async uploadEmergencyProfile(e, n) {
    throw new Error("Method not implemented.");
  }
  async incrementMainMetric(e, n) {
    throw new Error("Method not implemented.");
  }
  async distributionMainMetric(e, n, a) {
    throw new Error("Method not implemented.");
  }
};
_9 = J([L(0, ze)], _9);
var FW = _e("IExtHostTracingService");
T(), T();
function e3e(e, n) {
  return Dn.toKey(e) + "/" + n;
}
var qW;
(e => {
  function n(a, r) {
    return a.id === r.id && a.remoteAuthority === r.remoteAuthority && a.label === r.label && a.isTrustedByDefault === r.isTrustedByDefault;
  }
  e.equals = n;
})(qW || (qW = {}));
var HW;
(e => {
  function n(s) {
    return s;
  }
  e.toSerialized = n;
  function a(s) {
    return {
      id: s.id,
      label: s.label,
      launch: f1.fromSerialized(s.launch),
      variableReplacement: s.variableReplacement ? T9.fromSerialized(s.variableReplacement) : void 0
    };
  }
  e.fromSerialized = a;
  function r(s, o) {
    return s.id === o.id && s.label === o.label && fr(s.roots, o.roots, (i, l) => i.toString() === l.toString()) && Kt(s.launch, o.launch) && Kt(s.presentation, o.presentation) && Kt(s.variableReplacement, o.variableReplacement);
  }
  e.equals = r;
})(HW || (HW = {}));
var T9;
(e => {
  function n(r) {
    return r;
  }
  e.toSerialized = n;
  function a(r) {
    return {
      section: r.section,
      folder: r.folder ? {
        ...r.folder,
        uri: A.revive(r.folder.uri)
      } : void 0,
      target: r.target
    };
  }
  e.fromSerialized = a;
})(T9 || (T9 = {}));
var Tvt = _e("IMcpService"),
  f1;
(e => {
  function n(r) {
    return r;
  }
  e.toSerialized = n;
  function a(r) {
    switch (r.type) {
      case 2:
        return {
          type: r.type,
          uri: A.revive(r.uri),
          headers: r.headers
        };
      case 1:
        return {
          type: r.type,
          cwd: r.cwd ? A.revive(r.cwd) : void 0,
          command: r.command,
          args: r.args,
          env: r.env,
          envFile: r.envFile
        };
    }
  }
  e.fromSerialized = a;
})(f1 || (f1 = {}));
var Tr;
(e => {
  let n;
  (a => {
    a[a.Stopped = 0] = "Stopped", a[a.Starting = 1] = "Starting", a[a.Running = 2] = "Running", a[a.Error = 3] = "Error";
  })(n = e.Kind || (e.Kind = {})), e.toString = a => {
    switch (a.state) {
      case 0:
        return h(7694, null);
      case 1:
        return h(7695, null);
      case 2:
        return h(7696, null);
      case 3:
        return h(7697, null, a.message);
      default:
        GA(a);
    }
  }, e.toKindString = a => {
    switch (a) {
      case 0:
        return "stopped";
      case 1:
        return "starting";
      case 2:
        return "running";
      case 3:
        return "error";
      default:
        GA(a);
    }
  }, e.canBeStarted = a => a === 3 || a === 0, e.isRunning = a => !(0, e.canBeStarted)(a.state);
})(Tr || (Tr = {}));
var E1 = _e("IExtHostMpcService"),
  R1 = class extends pe {
    constructor(e) {
      super(), this._initialProviderPromises = new Set(), this._sseEventSources = this._register(new Er()), this._eventSource = new nt(async () => (await MS("@c4312/eventsource-umd", "dist/index.umd.js")).EventSource), this._proxy = e.getProxy(Te.MainThreadMcp);
    }
    $startMcp(e, n) {
      this._startMcp(e, f1.fromSerialized(n));
    }
    _startMcp(e, n) {
      if (n.type === 2) {
        this._sseEventSources.set(e, new n3e(this._eventSource.value, e, n, this._proxy));
        return;
      }
      throw new Error("not implemented");
    }
    $stopMcp(e) {
      this._sseEventSources.has(e) && (this._sseEventSources.deleteAndDispose(e), this._proxy.$onDidChangeState(e, {
        state: Tr.Kind.Stopped
      }));
    }
    $sendMessage(e, n) {
      this._sseEventSources.get(e)?.send(n);
    }
    async $waitForInitialCollectionProviders() {
      await Promise.all(this._initialProviderPromises);
    }
    registerMcpConfigurationProvider(e, n, a) {
      const r = new ke(),
        s = e.contributes?.modelContextServerCollections?.find(m => m.id === n);
      if (!s) throw new Error(`MCP configuration providers must be registered in the contributes.modelContextServerCollections array within your package.json, but "${n}" was not`);
      const o = {
          id: e3e(e.identifier, n),
          isTrustedByDefault: !0,
          label: s?.label ?? e.displayName ?? e.name,
          scope: 1
        },
        i = async () => {
          const m = await a.provideMcpServerDefinitions(Cn.None);
          function d(p) {
            return !!p.uri;
          }
          const u = [];
          for (const p of m ?? []) u.push({
            id: Dn.toKey(e.identifier),
            label: p.label,
            launch: d(p) ? {
              type: 2,
              uri: p.uri,
              headers: p.headers
            } : {
              type: 1,
              cwd: p.cwd,
              args: p.args,
              command: p.command,
              env: p.env,
              envFile: void 0
            }
          });
          this._proxy.$upsertMcpCollection(o, u);
        };
      r.add(de(() => {
        this._proxy.$deleteMcpCollection(o.id);
      })), a.onDidChange && r.add(a.onDidChange(i));
      const l = new Promise(m => {
        setTimeout(() => i().finally(() => {
          this._initialProviderPromises.delete(l), m();
        }), 0);
      });
      return this._initialProviderPromises.add(l), r;
    }
  };
R1 = J([L(0, ze)], R1);
var n3e = class extends pe {
  constructor(e, n, a, r) {
    super(), this._id = n, this._proxy = r, this._requestSequencer = new EF(), this._postEndpoint = new Co(), e.then(s => this._attach(s, a));
  }
  _attach(e, n) {
    if (this._store.isDisposed) return;
    const a = new e(n.uri.toString(), {
      fetch: (r, s) => fetch(r, {
        ...s,
        headers: {
          ...Object.fromEntries(n.headers),
          ...s?.headers
        }
      }).then(async o => (o.status >= 300 && (this._proxy.$onDidChangeState(this._id, {
        state: Tr.Kind.Error,
        message: `${o.status} status connecting to ${n.uri}: ${await this._getErrText(o)}`
      }), a.close()), o), o => (this._proxy.$onDidChangeState(this._id, {
        state: Tr.Kind.Error,
        message: `Error connecting to ${n.uri}: ${String(o)}`
      }), a.close(), Promise.reject(o)))
    });
    this._register(de(() => a.close())), a.addEventListener("endpoint", r => {
      this._postEndpoint.complete(new URL(r.data, n.uri.toString()).toString());
    }), a.addEventListener("message", r => {
      this._proxy.$onDidReceiveMessage(this._id, r.data);
    }), a.addEventListener("open", () => {
      this._proxy.$onDidChangeState(this._id, {
        state: Tr.Kind.Running
      });
    }), a.addEventListener("error", r => {
      this._postEndpoint.cancel(), this._proxy.$onDidChangeState(this._id, {
        state: Tr.Kind.Error,
        message: `Error connecting to ${n.uri}: ${r.code || 0} ${r.message || JSON.stringify(r)}`
      }), a.close();
    });
  }
  async send(e) {
    try {
      const n = await this._requestSequencer.queue(async () => {
        const a = await this._postEndpoint.p,
          r = new TextEncoder().encode(e);
        return fetch(a, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Content-Length": String(r.length)
          },
          body: r
        });
      });
      n.status >= 300 && this._proxy.$onDidPublishLog(this._id, Xn.Warning, `${n.status} status sending message to ${this._postEndpoint}: ${await this._getErrText(n)}`);
    } catch {}
  }
  async _getErrText(e) {
    try {
      return await e.text();
    } catch {
      return e.statusText;
    }
  }
};
T(), T();
var tr = class {
  constructor() {
    this.listeners = new Set(), this.state = {
      state: "pending"
    }, this.writeVersion = 0;
  }
  onChange(e) {
    return this.listeners.add(e), {
      dispose: () => {
        this.listeners.delete(e);
      }
    };
  }
  notifyListeners() {
    for (const e of this.listeners) e(this.state);
  }
  getState() {
    return this.state;
  }
  peekWriteVersion() {
    return this.writeVersion;
  }
  set(e) {
    const n = ++this.writeVersion;
    return this.state = {
      state: "fulfilled",
      value: e
    }, this.notifyListeners(), {
      dispose: () => {
        this.writeVersion === n && this.clear();
      }
    };
  }
  error(e) {
    this.writeVersion++, this.state = {
      state: "rejected",
      error: e
    }, this.notifyListeners();
  }
  clear() {
    this.writeVersion++, this.state = {
      state: "pending"
    }, this.notifyListeners();
  }
};
async function nn(e, n) {
  return await new Promise((r, s) => {
    if (n?.aborted) {
      s(n.reason ?? new Error("Aborted"));
      return;
    }
    let o = !1;
    const i = () => {
        o || (o = !0, m.dispose(), n && n.removeEventListener("abort", l));
      },
      l = () => {
        i(), s(n.reason ?? new Error("Aborted"));
      };
    n && n.addEventListener("abort", l);
    const m = e.onChange(u => {
        u.state === "fulfilled" ? (i(), r(u.value)) : u.state === "rejected" && (i(), s(u.error));
      }),
      d = e.getState();
    d.state === "fulfilled" ? (i(), r(d.value)) : d.state === "rejected" && (i(), s(d.error));
  });
}
var g9 = _e("IExtHostSocketProvider");
function a3e(e) {
  if (!e) return;
  const n = e,
    a = typeof n.code == "string" ? n.code : void 0;
  return {
    message: e.message || String(e),
    ...(a ? {
      code: a
    } : {})
  };
}
var k9 = class extends pe {
  constructor(e) {
    super(), this._socketProvider = new tr(), this._serverProvider = new tr(), this._sockets = new Map(), this._socketListenerDisposables = this._register(new Er()), this._servers = new Map(), this._serverListenerDisposables = this._register(new Er()), this._proxy = e.getProxy(Te.MainThreadSocketProvider);
  }
  registerSocketConnectionProvider(e) {
    const n = this._socketProvider.set(e);
    return this._proxy.$registerSocketProvider(), de(() => {
      n.dispose(), this._proxy.$unregisterSocketProvider();
    });
  }
  registerSocketServerProvider(e) {
    const n = this._serverProvider.set(e);
    return this._proxy.$registerServerProvider(), de(() => {
      n.dispose(), this._proxy.$unregisterServerProvider();
    });
  }
  async tryCreateDirectConnection(e) {
    const n = this._socketProvider.getState();
    if (n.state === "fulfilled") return n.value.provideConnection(e, Cn.None);
  }
  async tryCreateDirectServer(e, n) {
    const a = this._serverProvider.getState();
    if (a.state === "fulfilled") return a.value.provideServer(e, n, Cn.None);
  }
  async $openSocket(e, n, a, r) {
    const o = await (await nn(this._socketProvider)).provideConnection({
      host: n,
      port: a,
      tls: r
    }, Cn.None);
    this._sockets.set(e, o);
    const i = new ke();
    this._socketListenerDisposables.set(e, i);
    const l = () => {
      this._sockets.delete(e), this._socketListenerDisposables.deleteAndDispose(e);
    };
    i.add(o.onDidReceiveData(m => {
      this._proxy.$notifySocketOnData(e, $.wrap(m));
    })), i.add(o.onDidClose(m => {
      l(), this._proxy.$socketOnClose(e, a3e(m));
    }));
  }
  $notifyWriteSocket(e, n) {
    this._sockets.get(e)?.send(n.buffer);
  }
  $closeSocket(e) {
    const n = this._sockets.get(e);
    n && (n.close(), this._sockets.delete(e));
  }
  async $createServer(e, n, a) {
    const s = await (await nn(this._serverProvider)).provideServer(n, a, Cn.None);
    this._servers.set(e, s);
    const o = new ke();
    return this._serverListenerDisposables.set(e, o), o.add(s.onDidAccept(({
      connectionId: i
    }) => {
      this._proxy.$serverOnAccept(e, i);
    })), o.add(s.onDidReceiveData(({
      connectionId: i,
      data: l
    }) => {
      this._proxy.$notifyServerOnConnectionData(e, i, $.wrap(l));
    })), o.add(s.onDidCloseConnection(({
      connectionId: i,
      error: l
    }) => {
      this._proxy.$serverOnConnectionClose(e, i, l);
    })), {
      localPort: s.localPort
    };
  }
  $notifyWriteServerConnection(e, n, a) {
    this._servers.get(e)?.write(n, a.buffer);
  }
  $closeServerConnection(e, n) {
    this._servers.get(e)?.closeConnection(n);
  }
  $closeServer(e, n) {
    const a = this._servers.get(e);
    a && (a.close(n), this._servers.delete(e), this._serverListenerDisposables.deleteAndDispose(e));
  }
};
k9 = J([L(0, ze)], k9), T(), T();
var t3e = (e, n, a, r) => {
    const s = new Uint8Array(16);
    for (let l = 0; l < 16; l++) s[l] = Math.round(Math.random() * 256);
    const o = Ap($.wrap(s));
    return [`GET ${r?.doNotIncludeWsLocalhostPrefix === !0 ? "" : "ws://localhost"}${r?.path ?? e}?${n}&skipWebSocketFrames=true HTTP/1.1`, ...(r?.headers ?? []), "Connection: Upgrade", "Upgrade: websocket", `Sec-WebSocket-Key: ${o}`].join(`\r
`) + `\r
\r
`;
  },
  VW = $.fromString(`\r
\r
`);
async function WW(e, n, a, r, s) {
  e.write($.fromString(t3e(n, a, r, e.connectionOptions)));
  const o = new ke();
  try {
    return await new Promise((i, l) => {
      let m;
      o.add(e.onData(d => {
        m ? m = $.concat([m, d], m.byteLength + d.byteLength) : m = d;
        const u = m.indexOf(VW);
        if (u === -1) return;
        i(e), e.pauseData();
        const p = m.slice(u + VW.byteLength);
        p.byteLength && s.onData.fire(p);
      })), o.add(e.onClose(d => l(d ?? new Error("socket closed")))), o.add(e.onEnd(() => l(new Error("socket ended"))));
    });
  } catch (i) {
    throw e.dispose(), i;
  } finally {
    o.dispose();
  }
}
var KW = class extends pe {
  constructor(e, n) {
    super(), this.debugLabel = e, this.pausableDataEmitter = this._register(new Cp()), this.onData = (...a) => (this.pausableDataEmitter.isPaused && queueMicrotask(() => this.pausableDataEmitter.resume()), this.pausableDataEmitter.event(...a)), this.didDisposeEmitter = this._register(new w()), this.onDidDispose = this.didDisposeEmitter.event, this.ended = !1, this._register(n.onData), this._register(n.onData.event(a => this.pausableDataEmitter.fire(a))), this.onClose = this._register(n.onClose).event, this.onEnd = this._register(n.onEnd).event;
  }
  pauseData() {
    this.pausableDataEmitter.pause();
  }
  drain() {
    return Promise.resolve();
  }
  end() {
    this.ended = !0, this.closeRemote();
  }
  traceSocketEvent(e, n) {
    qh.traceSocketEvent(this, this.debugLabel, e, n);
  }
  dispose() {
    this.ended || this.closeRemote(), this.didDisposeEmitter.fire(), super.dispose();
  }
};
T(), T();
var r3e = _e("dialogService"),
  gvt = _e("fileDialogService");
T(), T(), T();
var $W = ["chats", "messages", "agentBlobs", "agentCheckpoints", "agentArtifacts", "checkpoints", "diffs", "cloudAgents", "composerIndex", "settings", "otherKv", "sqliteOverhead", "wal", "sqliteFree"],
  kvt = new Map($W.map((e, n) => [e, n])),
  vvt = $W.filter(e => e !== "wal" && e !== "sqliteFree" && e !== "sqliteOverhead"),
  s3e = ["cloudAgents", "diffs", "checkpoints", "agentArtifacts", "agentCheckpoints"],
  o3e = ["chats", "messages", "agentBlobs", "otherKv"],
  i3e = ["settings", "composerIndex", ...s3e],
  hvt = [...i3e, ...o3e],
  fvt = 3600 * 1e3,
  Evt = 1024 * 1024,
  Rvt = 512 * 1024 * 1024,
  Svt = 900 * 1e3,
  l3e = class x_e extends pe {
    constructor(n, a = Object.create(null)) {
      super(), this.database = n, this.options = a, this._onDidChangeStorage = this._register(new Cp()), this.onDidChangeStorage = this._onDidChangeStorage.event, this.state = 0, this.cache = new Map(), this.flushDelayer = this._register(new Uh(x_e.DEFAULT_FLUSH_DELAY)), this.pendingDeletes = new Set(), this.pendingInserts = new Map(), this.unacknowledgedKeys = new Set(), this.pendingClose = void 0, this.whenFlushedCallbacks = [], this.registerListeners();
    }
    registerListeners() {
      this._register(this.database.onDidChangeItemsExternal(n => this.onDidChangeItemsExternal(n)));
    }
    onDidChangeItemsExternal(n) {
      this._onDidChangeStorage.pause();
      try {
        n.changed?.forEach((a, r) => this.acceptExternal(r, a)), n.deleted?.forEach(a => this.acceptExternal(a, void 0));
      } finally {
        this._onDidChangeStorage.resume();
      }
    }
    acceptExternal(n, a) {
      if (this.state === 2 || this.hasUnacknowledgedWrite(n)) return;
      let r = !1;
      pa(a) ? r = this.cache.delete(n) : this.cache.get(n) !== a && (this.cache.set(n, a), r = !0), r && this._onDidChangeStorage.fire({
        key: n,
        external: !0
      });
    }
    get items() {
      return this.cache;
    }
    get size() {
      return this.cache.size;
    }
    async init() {
      this.state === 0 && (this.state = 1, this.options.hint !== 0 && (this.cache = await this.database.getItems()));
    }
    collectionBulkInsert(n, a) {
      return this.database.collectionBulkInsert(n, a);
    }
    collectionUpsertIfPreferred(n, a) {
      return this.database.collectionUpsertIfPreferred(n, a);
    }
    collectionDeleteMany(n, a) {
      return this.database.collectionDeleteMany(n, a);
    }
    collectionQuery(n, a) {
      return this.database.collectionQuery(n, a);
    }
    cursorDiskKVGet(n, a) {
      return this.database.cursorDiskKVGet(n, a);
    }
    cursorDiskKVGetWithLogs(n) {
      return this.database.cursorDiskKVGetWithLogs(n);
    }
    cursorDiskKVGetBatch(n) {
      return this.database.cursorDiskKVGetBatch(n);
    }
    cursorDiskKVSet(n, a) {
      return this.database.cursorDiskKVSet(n, a);
    }
    cursorDiskKVSetIfAbsent(n, a) {
      return this.database.cursorDiskKVSetIfAbsent(n, a);
    }
    cursorDiskKVReplaceIfEquals(n, a, r) {
      return this.database.cursorDiskKVReplaceIfEquals(n, a, r);
    }
    cursorDiskKVSetBinary(n, a) {
      return this.database.cursorDiskKVSetBinary(n, a);
    }
    cursorDiskKVSetBinaryBatch(n) {
      return this.database.cursorDiskKVSetBinaryBatch(n);
    }
    cursorDiskKVSetBatch(n, a) {
      return this.database.cursorDiskKVSetBatch(n, a);
    }
    cursorDiskKVGetBinary(n) {
      return this.database.cursorDiskKVGetBinary(n);
    }
    cursorDiskKVDelete(n, a) {
      return this.database.cursorDiskKVDelete(n, a);
    }
    cursorDiskKVClearPrefix(n) {
      return this.database.cursorDiskKVClearPrefix(n);
    }
    cursorDiskKVGetPrefix(n) {
      return this.database.cursorDiskKVGetPrefix(n);
    }
    cursorDiskKVGetPrefixKeys(n) {
      return this.database.cursorDiskKVGetPrefixKeys(n);
    }
    cursorDiskKVGetPrefixBinary(n) {
      return this.database.cursorDiskKVGetPrefixBinary(n);
    }
    get(n, a) {
      const r = this.cache.get(n);
      return pa(r) ? a : r;
    }
    getBoolean(n, a) {
      const r = this.get(n);
      return pa(r) ? a : r === "true";
    }
    getNumber(n, a) {
      const r = this.get(n);
      return pa(r) ? a : parseFloat(r);
    }
    getObject(n, a) {
      const r = this.get(n);
      return pa(r) ? a : qF(r);
    }
    async set(n, a, r = !1) {
      if (this.state === 2) return;
      if (pa(a)) return this.delete(n, r);
      const s = Hn(a) || Array.isArray(a) ? $fe(a) : String(a);
      if (this.cache.get(n) !== s) return this.cache.set(n, s), this.pendingInserts.set(n, s), this.pendingDeletes.delete(n), this._onDidChangeStorage.fire({
        key: n,
        external: r
      }), this.doFlush();
    }
    async delete(n, a = !1) {
      if (!(this.state === 2 || !this.cache.delete(n))) return this.pendingDeletes.has(n) || this.pendingDeletes.add(n), this.pendingInserts.delete(n), this._onDidChangeStorage.fire({
        key: n,
        external: a
      }), this.doFlush();
    }
    async optimize(n) {
      if (this.state !== 2) return await this.flush(0), this.database.optimize(n);
    }
    async getStorageStats() {
      return this.database.getStorageStats?.();
    }
    async getVacuumState() {
      if (this.state !== 2) return this.database.getVacuumState?.();
    }
    async getStorageSizeBreakdown(n) {
      return this.database.getStorageSizeBreakdown?.(n);
    }
    async cancelStorageSizeBreakdown() {
      await this.database.cancelStorageSizeBreakdown?.();
    }
    async close() {
      return this.pendingClose || (this.pendingClose = this.doClose()), this.pendingClose;
    }
    async doClose() {
      this.state = 2;
      try {
        await this.doFlush(0);
      } catch {}
      await this.database.close(() => this.cache), this.cache = new Map(), this.pendingInserts = new Map(), this.pendingDeletes = new Set();
    }
    get hasPending() {
      return this.pendingInserts.size > 0 || this.pendingDeletes.size > 0;
    }
    hasUnacknowledgedWrite(n) {
      return this.pendingInserts.has(n) || this.pendingDeletes.has(n) || this.unacknowledgedKeys.has(n);
    }
    markAcknowledged(n) {
      n.insert?.forEach((a, r) => this.unacknowledgedKeys.delete(r)), n.delete?.forEach(a => this.unacknowledgedKeys.delete(a));
    }
    async flushPending() {
      if (!this.hasPending) return;
      const n = {
        insert: this.pendingInserts,
        delete: this.pendingDeletes
      };
      return this.pendingDeletes = new Set(), this.pendingInserts = new Map(), n.insert.forEach((a, r) => this.unacknowledgedKeys.add(r)), n.delete.forEach(a => this.unacknowledgedKeys.add(a)), this.database.updateItems(n, a => this.markAcknowledged(a)).finally(() => {
        if (this.markAcknowledged(n), !this.hasPending) for (; this.whenFlushedCallbacks.length;) this.whenFlushedCallbacks.pop()?.();
      });
    }
    async flush(n) {
      if (!(this.state === 2 || this.pendingClose)) return this.doFlush(n);
    }
    async doFlush(n) {
      return this.options.hint === 1 ? this.flushPending() : this.flushDelayer.trigger(() => this.flushPending(), n);
    }
    async whenFlushed() {
      if (this.hasPending) return new Promise(n => this.whenFlushedCallbacks.push(n));
    }
    isInMemory() {
      return this.options.hint === 1;
    }
  };
l3e.DEFAULT_FLUSH_DELAY = 100, T();
function m3e(e) {
  const n = e;
  return !!(n && typeof n == "object" && typeof n.id == "string" && typeof n.isDefault == "boolean" && typeof n.name == "string" && A.isUri(n.location) && A.isUri(n.globalStorageHome) && A.isUri(n.settingsResource) && A.isUri(n.keybindingsResource) && A.isUri(n.tasksResource) && A.isUri(n.snippetsHome) && A.isUri(n.promptsHome) && A.isUri(n.extensionsResource));
}
var c3e = _e("IUserDataProfilesService");
function S1(e, n, a, r, s, o) {
  return {
    id: e,
    name: n,
    location: a,
    isDefault: !1,
    icon: s?.icon,
    globalStorageHome: o && s?.useDefaultFlags?.globalState ? o.globalStorageHome : ea(a, "globalStorage"),
    settingsResource: o && s?.useDefaultFlags?.settings ? o.settingsResource : ea(a, "settings.json"),
    keybindingsResource: o && s?.useDefaultFlags?.keybindings ? o.keybindingsResource : ea(a, "keybindings.json"),
    tasksResource: o && s?.useDefaultFlags?.tasks ? o.tasksResource : ea(a, "tasks.json"),
    snippetsHome: o && s?.useDefaultFlags?.snippets ? o.snippetsHome : ea(a, "snippets"),
    promptsHome: o && s?.useDefaultFlags?.prompts ? o.promptsHome : ea(a, "prompts"),
    extensionsResource: o && s?.useDefaultFlags?.extensions ? o.extensionsResource : ea(a, "extensions.json"),
    cacheHome: ea(r, e),
    useDefaultFlags: s?.useDefaultFlags,
    isTransient: s?.transient,
    workspaces: s?.workspaces
  };
}
var y1 = class extends pe {
  constructor(e, n, a, r) {
    super(), this.environmentService = e, this.fileService = n, this.uriIdentityService = a, this.logService = r, this._onDidChangeProfiles = this._register(new w()), this.onDidChangeProfiles = this._onDidChangeProfiles.event, this._onWillCreateProfile = this._register(new w()), this.onWillCreateProfile = this._onWillCreateProfile.event, this._onWillRemoveProfile = this._register(new w()), this.onWillRemoveProfile = this._onWillRemoveProfile.event, this._onDidResetWorkspaces = this._register(new w()), this.onDidResetWorkspaces = this._onDidResetWorkspaces.event, this.profileCreationPromises = new Map(), this.transientProfilesObject = {
      profiles: [],
      emptyWindows: new Map()
    }, this.profilesHome = ea(this.environmentService.userRoamingDataHome, "profiles"), this.profilesCacheHome = ea(this.environmentService.cacheHome, "CachedProfilesData");
  }
  get defaultProfile() {
    return this.profiles[0];
  }
  get profiles() {
    return [...this.profilesObject.profiles, ...this.transientProfilesObject.profiles];
  }
  init() {
    this._profilesObject = void 0;
  }
  get profilesObject() {
    if (!this._profilesObject) {
      const e = this.createDefaultProfile(),
        n = [e];
      try {
        for (const r of this.getStoredProfiles()) {
          if (!r.name || !Ke(r.name) || !r.location) {
            this.logService.warn("Skipping the invalid stored profile", r.location || r.name);
            continue;
          }
          n.push(S1(fo(r.location), r.name, r.location, this.profilesCacheHome, {
            icon: r.icon,
            useDefaultFlags: r.useDefaultFlags
          }, e));
        }
      } catch (r) {
        this.logService.error(r);
      }
      const a = new Map();
      if (n.length) try {
        const r = this.getStoredProfileAssociations();
        if (r.workspaces) for (const [s, o] of Object.entries(r.workspaces)) {
          const i = A.parse(s),
            l = n.find(m => m.id === o);
          if (l) {
            const m = l.workspaces ? l.workspaces.slice(0) : [];
            m.push(i), l.workspaces = m;
          }
        }
        if (r.emptyWindows) for (const [s, o] of Object.entries(r.emptyWindows)) {
          const i = n.find(l => l.id === o);
          i && a.set(s, i);
        }
      } catch (r) {
        this.logService.error(r);
      }
      this._profilesObject = {
        profiles: n,
        emptyWindows: a
      };
    }
    return this._profilesObject;
  }
  createDefaultProfile() {
    const e = S1("__default__profile__", h(2635, null), this.environmentService.userRoamingDataHome, this.profilesCacheHome);
    return {
      ...e,
      extensionsResource: this.getDefaultProfileExtensionsLocation() ?? e.extensionsResource,
      isDefault: !0
    };
  }
  async createTransientProfile(e) {
    const n = "Temp",
      a = new RegExp(`${Ei(n)}\\s(\\d+)`);
    let r = 0;
    for (const o of this.profiles) {
      const i = a.exec(o.name),
        l = i ? parseInt(i[1]) : 0;
      r = l > r ? l : r;
    }
    const s = `${n} ${r + 1}`;
    return this.createProfile(Mi(qn()).toString(16), s, {
      transient: !0
    }, e);
  }
  async createNamedProfile(e, n, a) {
    return this.createProfile(Mi(qn()).toString(16), e, n, a);
  }
  async createProfile(e, n, a, r) {
    return await this.doCreateProfile(e, n, a, r);
  }
  async doCreateProfile(e, n, a, r) {
    if (!Ke(n) || !n) throw new Error("Name of the profile is mandatory and must be of type `string`");
    let s = this.profileCreationPromises.get(n);
    return s || (s = (async () => {
      try {
        if (this.profiles.find(d => d.id === e || !d.isTransient && !a?.transient && d.name === n)) throw new Error(`Profile with ${n} name already exists`);
        const i = r ? this.getWorkspace(r) : void 0;
        A.isUri(i) && (a = {
          ...a,
          workspaces: [i]
        });
        const l = S1(e, n, ea(this.profilesHome, e), this.profilesCacheHome, a, this.defaultProfile);
        await this.fileService.createFolder(l.location);
        const m = [];
        return this._onWillCreateProfile.fire({
          profile: l,
          join(d) {
            m.push(d);
          }
        }), await yi.settled(m), i && !A.isUri(i) && this.updateEmptyWindowAssociation(i, l, !!l.isTransient), this.updateProfiles([l], [], []), l;
      } finally {
        this.profileCreationPromises.delete(n);
      }
    })(), this.profileCreationPromises.set(n, s)), s;
  }
  async updateProfile(e, n) {
    const a = [];
    for (const s of this.profiles) {
      let o;
      if (e.id === s.id) s.isDefault ? n.workspaces && (o = s, o.workspaces = n.workspaces) : o = S1(s.id, n.name ?? s.name, s.location, this.profilesCacheHome, {
        icon: n.icon === null ? void 0 : n.icon ?? s.icon,
        transient: n.transient ?? s.isTransient,
        useDefaultFlags: n.useDefaultFlags ?? s.useDefaultFlags,
        workspaces: n.workspaces ?? s.workspaces
      }, this.defaultProfile);else if (n.workspaces) {
        const i = s.workspaces?.filter(l => !n.workspaces?.some(m => this.uriIdentityService.extUri.isEqual(l, m)));
        s.workspaces?.length !== i?.length && (o = s, o.workspaces = i);
      }
      o && a.push(o);
    }
    if (!a.length) throw e.isDefault ? new Error("Cannot update default profile") : new Error(`Profile '${e.name}' does not exist`);
    this.updateProfiles([], [], a);
    const r = this.profiles.find(s => s.id === e.id);
    if (!r) throw new Error(`Profile '${e.name}' was not updated`);
    return r;
  }
  async removeProfile(e) {
    if (e.isDefault) throw new Error("Cannot remove default profile");
    const n = this.profiles.find(r => r.id === e.id);
    if (!n) throw new Error(`Profile '${e.name}' does not exist`);
    const a = [];
    this._onWillRemoveProfile.fire({
      profile: n,
      join(r) {
        a.push(r);
      }
    });
    try {
      await Promise.allSettled(a);
    } catch (r) {
      this.logService.error(r);
    }
    this.updateProfiles([], [n], []);
    try {
      await this.fileService.del(n.cacheHome, {
        recursive: !0
      });
    } catch (r) {
      HIe(r) !== 1 && this.logService.error(r);
    }
  }
  async setProfileForWorkspace(e, n) {
    const a = this.profiles.find(s => s.id === n.id);
    if (!a) throw new Error(`Profile '${n.name}' does not exist`);
    const r = this.getWorkspace(e);
    if (A.isUri(r)) {
      const s = a.workspaces ? [...a.workspaces] : [];
      s.some(o => this.uriIdentityService.extUri.isEqual(o, r)) || (s.push(r), await this.updateProfile(a, {
        workspaces: s
      }));
    } else this.updateEmptyWindowAssociation(r, a, !1), this.updateStoredProfiles(this.profiles);
  }
  unsetWorkspace(e, n = !1) {
    const a = this.getWorkspace(e);
    if (A.isUri(a)) {
      const r = this.getProfileForWorkspace(e);
      r && this.updateProfile(r, {
        workspaces: r.workspaces?.filter(s => !this.uriIdentityService.extUri.isEqual(s, a))
      });
    } else this.updateEmptyWindowAssociation(a, void 0, n), this.updateStoredProfiles(this.profiles);
  }
  async resetWorkspaces() {
    this.transientProfilesObject.emptyWindows.clear(), this.profilesObject.emptyWindows.clear();
    for (const e of this.profiles) e.workspaces = void 0;
    this.updateProfiles([], [], this.profiles), this._onDidResetWorkspaces.fire();
  }
  async cleanUp() {
    if (await this.fileService.exists(this.profilesHome)) {
      const e = await this.fileService.resolve(this.profilesHome);
      await Promise.all((e.children || []).filter(n => n.isDirectory && this.profiles.every(a => !this.uriIdentityService.extUri.isEqual(a.location, n.resource))).map(n => this.fileService.del(n.resource, {
        recursive: !0
      })));
    }
  }
  async cleanUpTransientProfiles() {
    const e = this.transientProfilesObject.profiles.filter(n => !this.isProfileAssociatedToWorkspace(n));
    await Promise.allSettled(e.map(n => this.removeProfile(n)));
  }
  getProfileForWorkspace(e) {
    const n = this.getWorkspace(e);
    return A.isUri(n) ? this.profiles.find(a => a.workspaces?.some(r => this.uriIdentityService.extUri.isEqual(r, n))) : this.profilesObject.emptyWindows.get(n) ?? this.transientProfilesObject.emptyWindows.get(n);
  }
  getWorkspace(e) {
    return DMe(e) ? e.uri : wMe(e) ? e.configPath : e.id;
  }
  isProfileAssociatedToWorkspace(e) {
    return !!(e.workspaces?.length || [...this.profilesObject.emptyWindows.values()].some(n => this.uriIdentityService.extUri.isEqual(n.location, e.location)) || [...this.transientProfilesObject.emptyWindows.values()].some(n => this.uriIdentityService.extUri.isEqual(n.location, e.location)));
  }
  updateProfiles(e, n, a) {
    const r = [...this.profiles, ...e],
      s = this.transientProfilesObject.profiles;
    this.transientProfilesObject.profiles = [];
    const o = [];
    for (let i of r) {
      if (n.some(l => i.id === l.id)) {
        for (const l of [...this.profilesObject.emptyWindows.keys()]) i.id === this.profilesObject.emptyWindows.get(l)?.id && this.profilesObject.emptyWindows.delete(l);
        continue;
      }
      if (!i.isDefault) {
        i = a.find(m => i.id === m.id) ?? i;
        const l = s.find(m => i.id === m.id);
        if (i.isTransient) this.transientProfilesObject.profiles.push(i);else if (l) {
          for (const [m, d] of this.transientProfilesObject.emptyWindows.entries()) if (i.id === d.id) {
            this.transientProfilesObject.emptyWindows.delete(m), this.profilesObject.emptyWindows.set(m, i);
            break;
          }
        }
      }
      i.workspaces?.length === 0 && (i.workspaces = void 0), o.push(i);
    }
    this.updateStoredProfiles(o), this.triggerProfilesChanges(e, n, a);
  }
  triggerProfilesChanges(e, n, a) {
    this._onDidChangeProfiles.fire({
      added: e,
      removed: n,
      updated: a,
      all: this.profiles
    });
  }
  updateEmptyWindowAssociation(e, n, a) {
    a = n?.isTransient ? !0 : a, a ? n ? this.transientProfilesObject.emptyWindows.set(e, n) : this.transientProfilesObject.emptyWindows.delete(e) : (this.transientProfilesObject.emptyWindows.delete(e), n ? this.profilesObject.emptyWindows.set(e, n) : this.profilesObject.emptyWindows.delete(e));
  }
  updateStoredProfiles(e) {
    const n = [],
      a = {},
      r = {};
    for (const s of e) if (!s.isTransient && (s.isDefault || n.push({
      location: s.location,
      name: s.name,
      icon: s.icon,
      useDefaultFlags: s.useDefaultFlags
    }), s.workspaces)) for (const o of s.workspaces) a[o.toString()] = s.id;
    for (const [s, o] of this.profilesObject.emptyWindows.entries()) r[s.toString()] = o.id;
    this.saveStoredProfileAssociations({
      workspaces: a,
      emptyWindows: r
    }), this.saveStoredProfiles(n), this._profilesObject = void 0;
  }
  getStoredProfiles() {
    return [];
  }
  saveStoredProfiles(e) {
    throw new Error("not implemented");
  }
  getStoredProfileAssociations() {
    return {};
  }
  saveStoredProfileAssociations(e) {
    throw new Error("not implemented");
  }
  getDefaultProfileExtensionsLocation() {}
};
y1.PROFILES_KEY = "userDataProfiles", y1.PROFILE_ASSOCIATIONS_KEY = "profileAssociations", y1 = J([L(0, _D), L(1, BIe), L(2, IV), L(3, en)], y1);
var d3e = "__$__isNewStorageMarker",
  C1 = "__$__targetStorageMarker",
  u3e = _e("storageService");
function p3e(e) {
  const n = e.get(C1);
  if (n) try {
    return JSON.parse(n);
  } catch {}
  return Object.create(null);
}