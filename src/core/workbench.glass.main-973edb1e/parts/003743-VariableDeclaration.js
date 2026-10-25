var QMx = class {
    constructor(t, e) {
      this.versionId = t, this.removedDueToLooping = e;
    }
  },
  ZMx = class fgy extends at {
    constructor(e, n) {
      super(), this._activationEventsReader = e, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._versionId = 0, this._extensionDescriptions = n, this._initialize();
    }
    static isHostExtension(e, n, i) {
      if (n.getExtensionDescription(e)) return !1;
      const r = i.getExtensionDescription(e);
      return r ? !!((r.main || r.browser) && r.api === "none") : !1;
    }
    _initialize() {
      this._extensionDescriptions.sort(rDx), this._extensionsMap = new D4(), this._extensionsArr = [], this._activationMap = new Map();
      for (const e of this._extensionDescriptions) {
        if (this._extensionsMap.has(e.identifier)) {
          console.error("Extension `" + e.identifier.value + "` is already registered");
          continue;
        }
        this._extensionsMap.set(e.identifier, e), this._extensionsArr.push(e);
        const n = this._activationEventsReader.readActivationEvents(e);
        for (const i of n) this._activationMap.has(i) || this._activationMap.set(i, []), this._activationMap.get(i).push(e);
      }
    }
    set(e) {
      return this._extensionDescriptions = e, this._initialize(), this._versionId++, this._onDidChange.fire(void 0), {
        versionId: this._versionId
      };
    }
    deltaExtensions(e, n) {
      this._extensionDescriptions = BJb(this._extensionDescriptions, n), this._extensionDescriptions = this._extensionDescriptions.concat(e);
      const i = fgy._findLoopingExtensions(this._extensionDescriptions);
      return this._extensionDescriptions = BJb(this._extensionDescriptions, i.map(r => r.identifier)), this._initialize(), this._versionId++, this._onDidChange.fire(void 0), new QMx(this._versionId, i);
    }
    static _findLoopingExtensions(e) {
      const n = new class {
          constructor() {
            this._arcs = new Map(), this._nodesSet = new Set(), this._nodesArr = [];
          }
          addNode(a) {
            this._nodesSet.has(a) || (this._nodesSet.add(a), this._nodesArr.push(a));
          }
          addArc(a, l) {
            this.addNode(a), this.addNode(l), this._arcs.has(a) ? this._arcs.get(a).push(l) : this._arcs.set(a, [l]);
          }
          getArcs(a) {
            return this._arcs.has(a) ? this._arcs.get(a) : [];
          }
          hasOnlyGoodArcs(a, l) {
            const c = n.getArcs(a);
            for (let u = 0; u < c.length; u++) if (!l.has(c[u])) return !1;
            return !0;
          }
          getNodes() {
            return this._nodesArr;
          }
        }(),
        i = new D4();
      for (const a of e) if (i.set(a.identifier, a), a.extensionDependencies) for (const l of a.extensionDependencies) n.addArc(am.toKey(a.identifier), am.toKey(l));
      const r = new Set();
      n.getNodes().filter(a => n.getArcs(a).length === 0).forEach(a => r.add(a));
      const s = n.getNodes().filter(a => !r.has(a));
      let o;
      do {
        o = !1;
        for (let a = 0; a < s.length; a++) {
          const l = s[a];
          n.hasOnlyGoodArcs(l, r) && (s.splice(a, 1), a--, r.add(l), o = !0);
        }
      } while (o);
      return s.map(a => i.get(a));
    }
    containsActivationEvent(e) {
      return this._activationMap.has(e);
    }
    containsExtension(e) {
      return this._extensionsMap.has(e);
    }
    getExtensionDescriptionsForActivationEvent(e) {
      const n = this._activationMap.get(e);
      return n ? n.slice(0) : [];
    }
    getAllExtensionDescriptions() {
      return this._extensionsArr.slice(0);
    }
    getSnapshot() {
      return new JMx(this._versionId, this.getAllExtensionDescriptions());
    }
    getExtensionDescription(e) {
      const n = this._extensionsMap.get(e);
      return n || void 0;
    }
    getExtensionDescriptionByUUID(e) {
      for (const n of this._extensionsArr) if (n.uuid === e) return n;
    }
    getExtensionDescriptionByIdOrUUID(e, n) {
      return this.getExtensionDescription(e) ?? (n ? this.getExtensionDescriptionByUUID(n) : void 0);
    }
  },
  JMx = class {
    constructor(t, e) {
      this.versionId = t, this.extensions = e;
    }
  },
  eDx = class {
    constructor(t) {
      this._lock = new iDx(), this._actual = new ZMx(t, []);
    }
    async acquireLock(t) {
      const e = await this._lock.acquire(t);
      return new tDx(this, e);
    }
    deltaExtensions(t, e, n) {
      if (!t.isAcquiredFor(this)) throw new Error("Lock is not held");
      return this._actual.deltaExtensions(e, n);
    }
    containsActivationEvent(t) {
      return this._actual.containsActivationEvent(t);
    }
    containsExtension(t) {
      return this._actual.containsExtension(t);
    }
    getExtensionDescriptionsForActivationEvent(t) {
      return this._actual.getExtensionDescriptionsForActivationEvent(t);
    }
    getAllExtensionDescriptions() {
      return this._actual.getAllExtensionDescriptions();
    }
    getSnapshot() {
      return this._actual.getSnapshot();
    }
    getExtensionDescription(t) {
      return this._actual.getExtensionDescription(t);
    }
    getExtensionDescriptionByUUID(t) {
      return this._actual.getExtensionDescriptionByUUID(t);
    }
    getExtensionDescriptionByIdOrUUID(t, e) {
      return this._actual.getExtensionDescriptionByIdOrUUID(t, e);
    }
  },
  tDx = class extends at {
    constructor(t, e) {
      super(), this._registry = t, this._isDisposed = !1, this._register(e);
    }
    isAcquiredFor(t) {
      return !this._isDisposed && this._registry === t;
    }
  },
  nDx = class {
    constructor(t) {
      this.name = t;
      const e = $Oe();
      this.promise = e.promise, this._resolve = e.resolve;
    }
    resolve(t) {
      this._resolve(t);
    }
  },
  iDx = class {
    constructor() {
      this._pendingCustomers = [], this._isLocked = !1;
    }
    async acquire(t) {
      const e = new nDx(t);
      return this._pendingCustomers.push(e), this._advance(), e.promise;
    }
    _advance() {
      if (this._isLocked || this._pendingCustomers.length === 0) return;
      const t = this._pendingCustomers.shift();
      this._isLocked = !0;
      let e = !0;
      const n = setTimeout(() => {
          e && console.warn(`The customer named ${t.name} has been holding on to the lock for 30s. This might be a problem.`);
        }, 30 * 1e3),
        i = () => {
          e && (clearTimeout(n), e = !1, this._isLocked = !1, this._advance());
        };
      t.resolve(On(i));
    }
  };
function rDx(t, e) {
  const n = t.isBuiltin ? 0 : t.isUnderDevelopment ? 2 : 1,
    i = e.isBuiltin ? 0 : e.isUnderDevelopment ? 2 : 1;
  if (n !== i) return n - i;
  const r = Cd.basename(t.extensionLocation.path),
    s = Cd.basename(e.extensionLocation.path);
  return r < s ? -1 : r > s ? 1 : 0;
}
function BJb(t, e) {
  const n = new ebe(e);
  return t.filter(i => !n.has(i.identifier));
}
cV(), E(), Xn(), za(), bi(), qt(), Ve(), GN(), Sn(), Lt(), Wm(), ss(), kt(), Xi(), Rr(), ur(), AM(), $o(), ao(), cV(), ds(), Gs(), bi(), Vi(), sis();
var sDx = !1,
  oDx = !0,
  Uno,
  dWn = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this._internalExtensionService = n, this._instantiationService = i, this._environmentService = r, this._logService = s, this._rpcMetricsRecorderProvider = o, this._onDidChangeResponsiveState = this._register(new Ze()), this.onDidChangeResponsiveState = this._onDidChangeResponsiveState.event, this._onWatchdogReportsUnresponsive = this._register(new Ze()), this.onWatchdogReportsUnresponsive = this._onWatchdogReportsUnresponsive.event, this._customers = this._register(new Pt()), this._hasStarted = !1, this._cachedActivationEvents = new Map(), this._resolvedActivationEvents = new Set(), this._rpcProtocol = null, this._extensionHost = t, this.onDidExit = this._extensionHost.onExit, this._extensionHost.onWatchdogReportsUnresponsive && this._register(this._extensionHost.onWatchdogReportsUnresponsive(a => this._onWatchdogReportsUnresponsive.fire(a))), this._proxy = this._extensionHost.start().then(a => this._store.isDisposed ? null : (this._hasStarted = !0, this._createExtensionHostCustomers(this.kind, a)), a => (this._logService.error(`Error received from starting extension host (kind: ${XI(this.kind)})`), this._logService.error(a), null)), this._proxy.then(() => {
        this._store.isDisposed || (e.forEach(a => this.activateByEvent(a, 0)), !this._store.isDisposed && this._register(hDx({
          measure: () => this.measure()
        })));
      });
    }
    get pid() {
      return this._extensionHost.pid;
    }
    get kind() {
      return this._extensionHost.runningLocation.kind;
    }
    get startup() {
      return this._extensionHost.startup;
    }
    get friendyName() {
      return BJa(this.kind, this.role, this.pid);
    }
    get role() {
      return this._extensionHost.role;
    }
    get remoteAuthority() {
      return this._extensionHost.remoteAuthority ?? null;
    }
    async disconnect() {
      await this._extensionHost?.disconnect?.();
    }
    dispose() {
      x1(this._extensionHost, this._rpcProtocol), this.disposeCustomers(), this._proxy = null, super.dispose();
    }
    disposeCustomers() {
      try {
        this._customers.clear();
      } catch (t) {
        if (t instanceof AggregateError) for (const e of t.errors) Sr(e);else Sr(t);
      }
    }
    async measure() {
      const t = await this._proxy;
      if (!t) return null;
      const e = await this._measureLatency(t),
        n = await this._measureDown(t),
        i = await this._measureUp(t);
      return {
        remoteAuthority: this._extensionHost.remoteAuthority,
        latency: e,
        down: n,
        up: i
      };
    }
    async ready() {
      if (!(await this._proxy)) throw new Error(`Extension host (${XI(this.kind)}) did not create a proxy.`);
      await this._extensionHost.ready();
    }
    async healthcheck(t = qVi) {
      const e = this._proxy;
      if (!e) throw new Error(`Extension host (${XI(this.kind)}) is not running.`);
      const n = Math.random(),
        i = await Xd(e.then(r => {
          if (!r) throw new Error(`Extension host (${XI(this.kind)}) did not create a proxy.`);
          return r.test_latency(n);
        }), t);
      if (i === void 0) throw new Error(`Extension host (${XI(this.kind)}) healthcheck timed out.`);
      if (i !== n) throw new Error(`Extension host (${XI(this.kind)}) returned an invalid healthcheck nonce.`);
    }
    async _measureLatency(t) {
      let n = 0;
      for (let i = 0; i < 10; i++) {
        const r = eT.create();
        await t.test_latency(i), r.stop(), n += r.elapsed();
      }
      return n / 10;
    }
    static _convert(t, e) {
      return t * 1e3 * 8 / e;
    }
    async _measureUp(t) {
      const n = Ar.alloc(10485760),
        i = Math.ceil(Math.random() * 256);
      for (let s = 0; s < n.byteLength; s++) n.writeUInt8(s, i);
      const r = eT.create();
      return await t.test_up(n), r.stop(), dWn._convert(10485760, r.elapsed());
    }
    async _measureDown(t) {
      const n = eT.create();
      return await t.test_down(10485760), n.stop(), dWn._convert(10485760, n.elapsed());
    }
    _createExtensionHostCustomers(t, e) {
      let n = null;
      try {
        if (this._instantiationService.invokeFunction(u => u.get(fi).getValue("cursor.rpcFileLogger.enabled") ?? !1)) {
          const {
            fileLogger: u
          } = this._instantiationService.invokeFunction(d => {
            const h = d.get(gA),
              f = d.get(fi).getValue("cursor.rpcFileLogger.folder"),
              g = f && f.trim().length ? st.file(f) : this._environmentService.extHostLogsPath,
              _ = js(g, `exthost-rpc-${XI(this.kind)}-${Date.now()}.jsonl`);
            return {
              fileLogger: h.createLogger(_, {
                logLevel: "always",
                donotRotate: !0,
                donotUseFormatters: !0,
                hidden: !0,
                name: "Extension RPC"
              })
            };
          });
          n = this._register(new dDx(t, u));
          try {
            u.info("["), u.flush();
          } catch {}
        }
      } catch {}
      n || (sDx || this._environmentService.logExtensionHostCommunication ? n = new uDx(t) : n = new cDx(t));
      const i = this._rpcMetricsRecorderProvider.create(t, this.role, this.pid);
      i && this._register(i), this._rpcProtocol = new WZE(e, n, null, i, !0), this._register(this._rpcProtocol.onDidChangeResponsiveState(c => this._onDidChangeResponsiveState.fire(c)));
      let r = null,
        s = [];
      const o = {
          remoteAuthority: this._extensionHost.remoteAuthority,
          extensionHostKind: this.kind,
          extensionHostRole: this.role,
          extensionHostAffinity: this._extensionHost.runningLocation.affinity,
          extensionHostLabel: this._extensionHost.runningLocation.asString(),
          getProxy: c => this._rpcProtocol.getProxy(c),
          set: (c, u) => this._rpcProtocol.set(c, u),
          dispose: () => this._rpcProtocol.dispose(),
          assertRegistered: c => this._rpcProtocol.assertRegistered(c),
          drain: () => this._rpcProtocol.drain(),
          getDiagnostics: () => this._rpcProtocol.getDiagnostics(),
          internalExtensionService: this._internalExtensionService,
          _setExtensionHostProxy: c => {
            r = c;
          },
          _setAllMainProxyIdentifiers: c => {
            s = c;
          }
        },
        a = qzs.getNamedCustomers();
      for (let c = 0, u = a.length; c < u; c++) {
        const [d, h] = a[c];
        try {
          const p = this._instantiationService.createInstance(h, o);
          this._customers.add(p), this._rpcProtocol.set(d, p);
        } catch (p) {
          this._logService.error(`Cannot instantiate named customer: '${d?.sid}'`, p), Sr(p);
        }
      }
      const l = qzs.getCustomers();
      for (const c of l) try {
        const u = this._instantiationService.createInstance(c, o);
        this._customers.add(u);
      } catch (u) {
        this._logService.error(u), Sr(u);
      }
      if (!r) throw new Error("Missing IExtensionHostProxy!");
      try {
        this._rpcProtocol.assertRegistered(s);
      } catch (c) {
        this._logService.error(`Proxy registrations missing for ${XI(t)} extension host`, c), Sr(c);
      }
      return r;
    }
    async activate(t, e) {
      const n = await this._proxy;
      return n ? n.activate(t, e) : !1;
    }
    activateByEvent(t, e, n = () => {}, i) {
      return i?.throwIfAborted(), e === 1 && !this._hasStarted ? Promise.resolve() : (this._cachedActivationEvents.has(t) || this._cachedActivationEvents.set(t, this._activateByEvent(t, e, n, i).catch(r => {
        throw this._cachedActivationEvents.delete(t), r;
      })), this._cachedActivationEvents.get(t));
    }
    activationEventIsDone(t) {
      return this._resolvedActivationEvents.has(t);
    }
    async _activateByEvent(t, e, n = () => {}, i) {
      if (i?.throwIfAborted(), !this._proxy) return;
      n(`activateByEvent:${t}:proxy:start:kind=${this.kind}`);
      const r = await n$e(this._proxy, "Extension host proxy not found", i);
      if (n(`activateByEvent:${t}:proxy:end`), !!r) {
        if (!this._extensionHost.extensions.containsActivationEvent(t)) {
          this._resolvedActivationEvents.add(t);
          return;
        }
        n(`activateByEvent:${t}:proxy:activate:start`), await r.activateByEvent(t, e, n, i), n(`activateByEvent:${t}:proxy:activate:end`), this._resolvedActivationEvents.add(t);
      }
    }
    async getInspectPort(t) {
      if (this._extensionHost) {
        t && (await this._extensionHost.enableInspectPort());
        const e = this._extensionHost.getInspectPort();
        if (e) return e;
      }
    }
    async resolveAuthority(t, e, n) {
      const i = eT.create(!1),
        r = () => `[${XI(this._extensionHost.runningLocation.kind)}${this._extensionHost.runningLocation.affinity}][resolveAuthority(${e4e(t)},${e})][${i.elapsed()}ms] `,
        s = c => this._logService.info(`${r()}${c}`),
        o = (c, u = void 0) => this._logService.error(`${r()}${c}`, u);
      s("obtaining proxy...");
      const a = await this._proxy;
      if (!a) return o("no proxy"), {
        type: "error",
        error: {
          message: "Cannot resolve authority",
          code: ICe.Unknown,
          detail: void 0
        }
      };
      s("invoking...");
      const l = new JE();
      try {
        l.cancelAndSet(() => s("waiting..."), 1e3);
        const c = await a.resolveAuthority(t, e, n);
        return l.dispose(), c.type === "ok" ? s(`returned ${c.value.authority.connectTo}`) : o("returned an error", c.error), c;
      } catch (c) {
        if (l.dispose(), o("returned an error", c), Ra(c)) throw c;
        return {
          type: "error",
          error: {
            message: c.message,
            code: ICe.Unknown,
            detail: c
          }
        };
      }
    }
    async rollbackResolvedAuthority(t) {
      await (await this._proxy)?.rollbackResolvedAuthority(t);
    }
    getRpcProtocolDiagnostics() {
      return this._rpcProtocol?.getDiagnostics();
    }
    async dumpRecentEventLoopDelay() {
      return (await this._proxy)?.dumpRecentEventLoopDelay();
    }
    async dumpActiveResources() {
      return (await this._proxy)?.dumpActiveResources();
    }
    async dumpChildProcesses() {
      return (await this._proxy)?.dumpChildProcesses();
    }
    crashForDev() {
      return this._extensionHost.crashForDev();
    }
    async getCanonicalURI(t, e) {
      const n = await this._proxy;
      if (!n) throw new Error("Cannot resolve canonical URI");
      return n.getCanonicalURI(t, e);
    }
    async start(t, e, n) {
      const i = await this._proxy;
      if (!i) return;
      const r = this._extensionHost.extensions.set(t, e, n);
      return i.startExtensionHost(r);
    }
    async extensionTestsExecute() {
      const t = await this._proxy;
      if (!t) throw new Error("Could not obtain Extension Host Proxy");
      return t.extensionTestsExecute();
    }
    representsRunningLocation(t) {
      return this._extensionHost.runningLocation.equals(t);
    }
    async deltaExtensions(t) {
      const e = await this._proxy;
      if (!e) return;
      const n = this._extensionHost.extensions.delta(t);
      if (n) return e.deltaExtensions(n);
    }
    containsExtension(t) {
      return this._extensionHost.extensions?.containsExtension(t) ?? !1;
    }
    async setRemoteEnvironment(t) {
      const e = await this._proxy;
      if (e) return e.setRemoteEnvironment(t);
    }
  };
dWn = Ae([F(3, _n), F(4, cs), F(5, Ni), F(6, F9b)], dWn);
var aDx = [["#2977B1", "#FC802D", "#34A13A", "#D3282F", "#9366BA"], ["#8B564C", "#E177C0", "#7F7F7F", "#BBBE3D", "#2EBECD"]];
function UJb(t) {
  if (Array.isArray(t)) return t;
  if (t && typeof t == "object" && typeof t.toString == "function") {
    const e = t.toString();
    if (e !== "[object Object]") return e;
  }
  return t;
}
function lDx(t) {
  return Array.isArray(t) ? t.map(UJb) : UJb(t);
}
var cDx = class {
    constructor(t) {
      this._kind = t;
    }
    logIncoming(t, e, n, i) {
      bbe.instance.recordIncoming(this._kind, t, e, n, i);
    }
    logOutgoing(t, e, n, i) {
      bbe.instance.recordOutgoing(this._kind, t, e, n, i);
    }
  },
  uDx = class {
    constructor(t) {
      this._kind = t, this._totalIncoming = 0, this._totalOutgoing = 0;
    }
    _log(t, e, n, i, r, s, o) {
      o = lDx(o);
      const a = aDx[r],
        l = oDx ? a[i % a.length] : "#000000";
      let c = [`%c[${XI(this._kind)}][${t}]%c[${String(e).padStart(7)}]%c[len: ${String(n).padStart(5)}]%c${String(i).padStart(5)} - ${s}`, "color: darkgreen", "color: grey", "color: grey", `color: ${l}`];
      /\($/.test(s) ? (c = c.concat(o), c.push(")")) : c.push(o), ("stdlog" in console ? console.stdlog : console.log).apply(console, c);
    }
    logIncoming(t, e, n, i, r) {
      this._totalIncoming += t, this._log("Ext \u2192 Win", this._totalIncoming, t, e, n, i, r);
    }
    logOutgoing(t, e, n, i, r) {
      this._totalOutgoing += t, this._log("Win \u2192 Ext", this._totalOutgoing, t, e, n, i, r);
    }
  },
  jJb = class ggy {
    constructor(e, n) {
      this._kind = e, this._fileLogger = n, this._totalIncoming = 0, this._totalOutgoing = 0, this._writeCount = 0, this._flushedCount = 0, this._hasEmittedEvent = !1, this._pendingAsyncNames = new Map(), this._pendingLines = [], this._flushScheduler = new Wu(() => this._flushPending(), 0);
    }
    _writeEvent(e) {
      try {
        const n = this._hasEmittedEvent ? "," : "";
        this._pendingLines.push(n + JSON.stringify(e) + `
`), this._hasEmittedEvent = !0, this._writeCount++, this._pendingLines.length >= ggy._MAX_PENDING_EVENTS ? this._flushPending() : this._flushScheduler.isScheduled() || this._flushScheduler.schedule();
      } catch {}
    }
    _flushPending() {
      if (this._flushScheduler.cancel(), this._pendingLines.length === 0) return;
      const e = this._pendingLines.join("");
      this._pendingLines.length = 0;
      try {
        this._fileLogger.info(e), this._writeCount - this._flushedCount >= 100 && (this._flushedCount = this._writeCount, this._fileLogger.flush());
      } catch {}
    }
    dispose() {
      this._flushPending(), this._flushScheduler.dispose();
    }
    _logJSON(e, n, i, r, s, o, a) {
      const l = (() => {
          try {
            return Math.round(performance.now() * 1e3);
          } catch {
            return Math.round(Date.now() * 1e3);
          }
        })(),
        c = this._parseCommand(o),
        u = XI(this._kind),
        d = 1,
        h = s === 0 ? 11 : 12,
        p = r,
        f = s === 0 ? "win\u2192ext" : "ext\u2192win",
        _ = `${s === 0 ? "rpc,win\u2192ext" : "rpc,ext\u2192win"},${u}`,
        b = o === "ack",
        y = s === 0 && e === "outgoing" && /^request: /.test(o) || s === 1 && e === "incoming" && /^receiveRequest /.test(o),
        S = s === 0 && e === "incoming" && /^receiveReply(Err)?:/.test(o) || s === 1 && e === "outgoing" && /^reply:/.test(o);
      if (!this._hasEmittedEvent) {
        const w = {
            ph: "M",
            name: "process_name",
            pid: d,
            args: {
              name: "Extension RPC"
            }
          },
          T = {
            ph: "M",
            name: "thread_name",
            pid: d,
            tid: 11,
            args: {
              name: "win\u2192ext"
            }
          },
          I = {
            ph: "M",
            name: "thread_name",
            pid: d,
            tid: 12,
            args: {
              name: "ext\u2192win"
            }
          };
        this._writeEvent(w), this._writeEvent(T), this._writeEvent(I);
      }
      let k;
      if (y) k = {
        ph: "b",
        name: c ?? o,
        cat: _,
        ts: l,
        pid: d,
        tid: h,
        id: p,
        scope: f,
        args: {
          req: r,
          initiator: s,
          sendBytes: i
        }
      }, this._pendingAsyncNames.set(`${s}:${r}`, k.name);else if (S) {
        const w = /^receiveReplyErr:/.test(o);
        k = {
          ph: "e",
          name: this._pendingAsyncNames.get(`${s}:${r}`) ?? c ?? o,
          cat: _,
          ts: l,
          pid: d,
          tid: h,
          id: p,
          scope: f,
          args: {
            req: r,
            initiator: s,
            replyBytes: i,
            ...(w ? {
              error: !0
            } : {})
          }
        }, this._pendingAsyncNames.delete(`${s}:${r}`);
      } else b && (k = {
        ph: "i",
        s: "t",
        name: "ack",
        cat: "rpc",
        ts: l,
        pid: d,
        tid: h,
        args: {
          req: r,
          initiator: s
        }
      });
      k && this._writeEvent(k);
    }
    _parseCommand(e) {
      const n = e.match(/^(?:request|receiveRequest):\s*([^ (]+)/);
      return n ? n[1].trim() : null;
    }
    logIncoming(e, n, i, r, s) {
      this._totalIncoming += e, this._logJSON("incoming", this._totalIncoming, e, n, i, r, s);
    }
    logOutgoing(e, n, i, r, s) {
      this._totalOutgoing += e, this._logJSON("outgoing", this._totalOutgoing, e, n, i, r, s);
    }
  };
jJb._MAX_PENDING_EVENTS = 512;
var dDx = jJb,
  ter = [];
function hDx(t) {
  return ter.push(t), {
    dispose: () => {
      for (let e = 0; e < ter.length; e++) if (ter[e] === t) {
        ter.splice(e, 1);
        return;
      }
    }
  };
}
function pDx() {
  return ter.slice(0);
}
Ht(class Noo extends ln {
  constructor() {
    super({
      id: "editor.action.measureExtHostLatency",
      title: xt(12701, "Measure Extension Host Latency"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(mr),
      i = await Promise.all(pDx().map(r => r.measure()));
    n.openEditor({
      resource: void 0,
      contents: i.map(Noo._print).join(`

`),
      options: {
        pinned: !0
      }
    });
  }
  static _print(e) {
    return e ? `${e.remoteAuthority ? `Authority: ${e.remoteAuthority}
` : ""}Roundtrip latency: ${e.latency.toFixed(3)}ms
Up: ${Noo._printSpeed(e.up)}
Down: ${Noo._printSpeed(e.down)}
` : "";
  }
  static _printSpeed(e) {
    return e <= 1024 ? `${e} bps` : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)} kbps` : `${(e / 1024 / 1024).toFixed(1)} Mbps`;
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "exthost.action.toggleExtHostProfiler",
      title: xt(12702, "Start Network & IPC Profiler"),
      category: Zi.Developer,
      f1: !0,
      precondition: iis
    });
  }
  async run(e) {
    const n = e.get(mr),
      i = e.get(sr),
      r = e.get($r),
      s = e.get(Dr);
    if (!VQm(s)) {
      r.warn(D(12700, null));
      return;
    }
    const o = async () => {
      const c = bbe.instance.generateReport();
      bbe.instance.reset(), Uno?.close(), Uno = void 0;
      const u = await n.openEditor({
        resource: void 0,
        contents: c
      });
      u?.input?.resource && (await i.executeCommand("markdown.showPreview", u.input.resource));
    };
    if (bbe.instance.isProfiling()) {
      await o();
      return;
    }
    bbe.instance.start();
    const a = {
      id: "stopExtHostStats",
      label: "Stop",
      tooltip: "Stop profiler and show results",
      enabled: !0,
      class: "codicon codicon-graph-line",
      run: async () => {
        a.enabled = !1, bbe.instance.isProfiling() && (await o());
      }
    };
    Uno?.close(), Uno = await r.notify({
      severity: ii.Info,
      message: "Network & IPC Profiler is running",
      progress: {
        infinite: !0
      },
      actions: {
        primary: [a]
      }
    });
  }
}), NTe(), KMs(), QMs(), id(), d5(), E(), Xn(), bi(), qt(), Ve(), kt(), Xi(), AM(), cV(), id();
var xcu = class extends at {
  constructor(t, e, n, i) {
    super(), this._internalExtensionService = e, this._instantiationService = n, this._logService = i, this._onDidChangeResponsiveState = this._register(new Ze()), this.onDidChangeResponsiveState = this._onDidChangeResponsiveState.event, this._onWatchdogReportsUnresponsive = this._register(new Ze()), this.onWatchdogReportsUnresponsive = this._onWatchdogReportsUnresponsive.event, this._extensionHost = t, this.onDidExit = t.onExit, this._startCalled = new b8(), this._actual = null, this._lazyStartExtensions = null;
  }
  get pid() {
    return this._actual ? this._actual.pid : null;
  }
  get kind() {
    return this._extensionHost.runningLocation.kind;
  }
  get startup() {
    return this._extensionHost.startup;
  }
  get friendyName() {
    return BJa(this.kind, this.role, this.pid);
  }
  get role() {
    return this._extensionHost.role;
  }
  get remoteAuthority() {
    return this._extensionHost.remoteAuthority ?? null;
  }
  _createActual(t) {
    return this._logService.info(`Creating lazy extension host (${this.friendyName}). Reason: ${t}`), this._actual = this._register(this._instantiationService.createInstance(dWn, this._extensionHost, [], this._internalExtensionService)), this._register(this._actual.onDidChangeResponsiveState(e => this._onDidChangeResponsiveState.fire(e))), this._register(this._actual.onWatchdogReportsUnresponsive(e => this._onWatchdogReportsUnresponsive.fire(e))), this._actual;
  }
  async _getOrCreateActualAndStart(t) {
    if (this._actual) return this._actual;
    const e = this._createActual(t);
    return await e.start(this._lazyStartExtensions.versionId, this._lazyStartExtensions.allExtensions, this._lazyStartExtensions.myExtensions), e;
  }
  async ready() {
    await this._startCalled.wait(), this._actual && (await this._actual.ready());
  }
  healthcheck(t) {
    return this._actual?.healthcheck(t);
  }
  async disconnect() {
    await this._actual?.disconnect();
  }
  disposeCustomers() {
    this._actual?.disposeCustomers();
  }
  dispose() {
    !this._actual && !this._store.isDisposed && this._extensionHost.dispose(), super.dispose();
  }
  representsRunningLocation(t) {
    return this._extensionHost.runningLocation.equals(t);
  }
  async deltaExtensions(t) {
    if (await this._startCalled.wait(), this._actual) return this._actual.deltaExtensions(t);
    if (this._lazyStartExtensions.delta(t), t.myToAdd.length > 0) {
      await this._createActual(`contains ${t.myToAdd.length} new extension(s) (installed or enabled): ${t.myToAdd.map(n => n.value)}`).start(this._lazyStartExtensions.versionId, this._lazyStartExtensions.allExtensions, this._lazyStartExtensions.myExtensions);
      return;
    }
  }
  containsExtension(t) {
    return this._extensionHost.extensions?.containsExtension(t) ?? !1;
  }
  async activate(t, e) {
    return await this._startCalled.wait(), this._actual ? this._actual.activate(t, e) : !1;
  }
  async activateByEvent(t, e, n = () => {}, i) {
    if (i?.throwIfAborted(), e === 1) return this._actual ? this._actual.activateByEvent(t, e, n, i) : void 0;
    if (n(`activateByEvent:${t}:start`), await n$e(this._startCalled.wait(), "Start called aborted", i), n(`activateByEvent:${t}:wait:end`), this._actual) return this._actual.activateByEvent(t, e, n, i);
  }
  activationEventIsDone(t) {
    return this._startCalled.isOpen() ? this._actual ? this._actual.activationEventIsDone(t) : !0 : !1;
  }
  async getInspectPort(t) {
    return await this._startCalled.wait(), this._actual?.getInspectPort(t);
  }
  async resolveAuthority(t, e, n) {
    return await this._startCalled.wait(), this._actual ? this._actual.resolveAuthority(t, e, n) : {
      type: "error",
      error: {
        message: "Cannot resolve authority",
        code: ICe.Unknown,
        detail: void 0
      }
    };
  }
  async rollbackResolvedAuthority(t) {
    await this._startCalled.wait(), await this._actual?.rollbackResolvedAuthority(t);
  }
  getRpcProtocolDiagnostics() {
    return this._actual?.getRpcProtocolDiagnostics();
  }
  async dumpRecentEventLoopDelay() {
    return await this._startCalled.wait(), this._actual?.dumpRecentEventLoopDelay();
  }
  async dumpActiveResources() {
    return await this._startCalled.wait(), this._actual?.dumpActiveResources();
  }
  async dumpChildProcesses() {
    return await this._startCalled.wait(), this._actual?.dumpChildProcesses();
  }
  async crashForDev() {
    return await this._startCalled.wait(), this._actual?.crashForDev() ?? null;
  }
  async getCanonicalURI(t, e) {
    if (await this._startCalled.wait(), this._actual) return this._actual.getCanonicalURI(t, e);
    throw new Error("Cannot resolve canonical URI");
  }
  async start(t, e, n) {
    if (n.length > 0) {
      const r = this._createActual(`contains ${n.length} extension(s): ${n.map(s => s.value)}.`).start(t, e, n);
      return this._startCalled.open(), r;
    }
    this._lazyStartExtensions = new gKt(t, e, n), this._startCalled.open();
  }
  async extensionTestsExecute() {
    return await this._startCalled.wait(), (await this._getOrCreateActualAndStart("execute tests.")).extensionTestsExecute();
  }
  async setRemoteEnvironment(t) {
    if (await this._startCalled.wait(), this._actual) return this._actual.setRemoteEnvironment(t);
  }
};
xcu = Ae([F(2, _n), F(3, Ni)], xcu), jp(), If(), g_(), Zw(), bi();
var Acu = Object.hasOwnProperty,
  $Jb = Promise.resolve(void 0),
  mDx = 3e4,
  HJb = 6e4,
  Rcu = 250,
  fDx = -1,
  Pcu = 4e3,
  WJb = new am("anysphere.cursor-agent-exec"),
  gDx = new am("anysphere.cursor-agent-host"),
  Mcu = new am("anysphere.cursor-retrieval"),
  Dcu = new am("vscode.git");
function vDx(t) {
  return t <= 1 ? "1" : t <= 4 ? "2-4" : t <= 16 ? "5-16" : "17plus";
}
function GJb(t) {
  return t !== null && (t.code === null || t.code !== 0);
}