var DBa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(), this.runningLocation = e, this.startup = t, this._initDataProvider = n, this._telemetryService = i, this._contextService = r, this._labelService = s, this._logService = o, this._loggerService = a, this._environmentService = c, this._userDataProfilesService = l, this._productService = u, this._layoutService = h, this._storageService = p, this._privateInferenceEnablementService = g, this.pid = null, this.remoteAuthority = null, this.role = void 0, this.extensions = null, this._onDidExit = this._register(new be()), this.onExit = this._onDidExit.event, this._isTerminating = !1, this._protocolPromise = null, this._protocol = null, this._extensionHostLogsLocation = Zr(this._environmentService.extHostLogsPath, "webWorker");
  }
  async _getWebWorkerExtensionHostIframeSrc() {
    const e = new URLSearchParams();
    this._environmentService.debugExtensionHost && this._environmentService.debugRenderer && e.set("debugged", "1"), Qvn.addSearchParam(e, !0, !0);
    const t = `?${e.toString()}`,
      n = "vs/workbench/services/extensions/worker/webWorkerExtensionHostIframe.html";
    if (Fl) {
      const r = this._productService.webEndpointUrlTemplate,
        s = this._productService.commit,
        o = this._productService.quality;
      if (r && s && o) {
        const a = "webWorkerExtensionHostIframeStableOriginUUID";
        let c = this._storageService.get(a, 1);
        typeof c > "u" && (c = zn(), this._storageService.store(a, c, 1, 1));
        const l = await $Uc(rn.origin, c),
          u = r.replace("{{uuid}}", `v--${l}`).replace("{{commit}}", s).replace("{{quality}}", o),
          h = new URL(`${u}/out/${n}${t}`);
        return h.searchParams.set("parentOrigin", rn.origin), h.searchParams.set("salt", c), h.toString();
      }
      console.warn("The web worker extension host is started in a same-origin iframe!");
    }
    return `${$d.asBrowserUri(n).toString(!0)}${t}`;
  }
  async start() {
    return this._protocolPromise || (this._protocolPromise = this._startInsideIframe(), this._protocolPromise.then(e => this._protocol = e)), this._protocolPromise;
  }
  async _startInsideIframe() {
    const e = await this._getWebWorkerExtensionHostIframeSrc(),
      t = this._register(new be()),
      n = document.createElement("iframe");
    n.setAttribute("class", "web-worker-ext-host-iframe"), n.setAttribute("sandbox", "allow-scripts allow-same-origin"), n.setAttribute("allow", "usb; serial; hid; cross-origin-isolated;"), n.setAttribute("aria-hidden", "true"), n.style.display = "none";
    const i = zn();
    n.setAttribute("src", `${e}&vscodeWebWorkerExtHostId=${i}`);
    const r = new L3();
    let s,
      o = null,
      a = !1,
      c = null;
    const l = (f, v, b) => {
        u2(f, {
          captureContext: {
            tags: {
              client_error_type: "local_web_worker_startup_failure",
              extension_host_kind: "LocalWebWorker",
              extension_host_startup: String(this.startup),
              extension_host_affinity: String(this.runningLocation.affinity)
            },
            extra: {
              iframeSrc: e,
              vscodeWebWorkerExtHostId: i,
              exitCode: v,
              startup: this.startup,
              runningLocation: this.runningLocation.asString(),
              remoteAuthority: this._environmentService.remoteAuthority,
              workerErrorData: b?.errorData
            },
            fingerprint: ["local-web-worker-startup-failure", f.name || "Error"]
          }
        });
      },
      u = (f, v, b) => {
        o = v, a = !0, Vr(o), l(o, f, b), clearTimeout(c), this._logService.error(`[LocalWebWorker][${i}] Failed to start extension host from ${e}`), this._logService.error(v), this._onDidExit.fire({
          code: f,
          signal: o.message || o.name || "Unknown LocalWebWorker startup error"
        }), r.open();
      },
      h = f => {
        s = f, clearTimeout(c), r.open();
      };
    if (c = setTimeout(() => {
      const f = `[LocalWebWorker][${i}] The Web Worker Extension Host did not start in 60s. iframeSrc=${e}`;
      console.warn(f), this._logService.warn(f);
    }, 6e4), this._register(Yt(rn, "message", f => {
      if (f.source !== n.contentWindow || f.data.vscodeWebWorkerExtHostId !== i) return;
      if (f.data.error) {
        const b = f.data.error,
          y = [b.source ? `source=${b.source}` : void 0, b.filename ? `filename=${b.filename}` : void 0, typeof b.lineno == "number" && b.lineno > 0 ? `line=${b.lineno}` : void 0, typeof b.colno == "number" && b.colno > 0 ? `column=${b.colno}` : void 0].filter(Boolean),
          w = new Error();
        return w.message = y.length > 0 ? `${b.message || b.name || "Unknown LocalWebWorker startup error"} [${y.join(", ")}]` : b.message || b.name || "Unknown LocalWebWorker startup error", w.name = b.name || "WebWorkerExtensionHostError", w.stack = b.stack || w.stack, this._logService.error(`[LocalWebWorker][${i}] Error received from extension host iframe while starting`, b), u(81, w, {
          errorData: b
        });
      }
      if (f.data.type === "vscode.bootstrap.nls") {
        n.contentWindow.postMessage({
          type: f.data.type,
          data: {
            workerUrl: $d.asBrowserUri("vs/workbench/api/worker/extensionHostWorkerMain.js").toString(!0),
            fileRoot: globalThis._VSCODE_FILE_ROOT,
            nls: {
              messages: dts(),
              language: cyi()
            }
          }
        }, "*");
        return;
      }
      const {
        data: v
      } = f.data;
      if (r.isOpen() || !(v instanceof MessagePort)) {
        console.warn("UNEXPECTED message", f);
        const b = new Error("UNEXPECTED message");
        return u(81, b);
      }
      h(v);
    })), this._layoutService.mainContainer.appendChild(n), this._register(en(() => n.remove())), await r.wait(), a) throw o;
    const p = this._environmentService.options?.messagePorts ?? new Map();
    n.contentWindow.postMessage({
      type: "vscode.init",
      data: p
    }, "*", [...p.values()]), s.onmessage = f => {
      const {
        data: v
      } = f;
      if (!(v instanceof ArrayBuffer)) {
        console.warn("UNKNOWN data received", v), this._onDidExit.fire({
          code: 77,
          signal: "UNKNOWN data received"
        });
        return;
      }
      t.fire(Ai.wrap(new Uint8Array(v, 0, v.byteLength)));
    }, this._register(en(() => {
      s.onmessage = null;
    }));
    const g = {
      onMessage: t.event,
      send: f => {
        const v = f.buffer,
          b = v.buffer;
        if (b instanceof ArrayBuffer && v.byteOffset === 0 && v.byteLength === b.byteLength) s.postMessage(b, [b]);else {
          const y = b.slice(v.byteOffset, v.byteOffset + v.byteLength);
          s.postMessage(y, [y]);
        }
      }
    };
    return this._performHandshake(g);
  }
  async _performHandshake(e) {
    if (await It.toPromise(It.filter(e.onMessage, t => nan(t, 1))), this._isTerminating || (e.send(Ai.fromString(JSON.stringify(await this._createExtHostInitData()))), this._isTerminating) || (await It.toPromise(It.filter(e.onMessage, t => nan(t, 0))), this._isTerminating)) throw Pfe();
    return e;
  }
  dispose() {
    this._isTerminating || (this._isTerminating = !0, this._protocol?.send(CWm(2)), super.dispose(), this._protocol = null, this._protocolPromise = null);
  }
  getInspectPort() {}
  enableInspectPort() {
    return Promise.resolve(!1);
  }
  crashForDev() {
    return Promise.resolve(null);
  }
  async ready() {}
  async _createExtHostInitData() {
    const e = await this._initDataProvider.getInitData();
    this.extensions = e.extensions;
    const t = this._contextService.getWorkspace(),
      n = this._productService.extensionsGallery?.nlsBaseUrl;
    let i;
    return n && this._productService.commit && !Jle.isDefaultVariant() && (i = Ae.joinPath(Ae.parse(n), this._productService.commit, this._productService.version, Jle.value())), {
      commit: this._productService.commit,
      cursorServerCommit: this._productService.nightlyCommit,
      version: this._productService.version,
      vscodeVersion: this._productService.vscodeVersion,
      rendererPerformanceTimeOrigin: performance.timeOrigin,
      quality: this._productService.quality,
      parentPid: 0,
      environment: {
        isExtensionDevelopmentDebug: this._environmentService.debugRenderer,
        appName: this._productService.nameLong,
        appHost: this._productService.embedderIdentifier ?? (Fl ? "web" : "desktop"),
        appUriScheme: this._productService.urlProtocol,
        appLanguage: nw,
        isExtensionTelemetryLoggingOnly: eAo(this._productService, this._environmentService),
        windowWorkspaceId: t.id,
        nativeWindowId: "window" in this._environmentService && typeof this._environmentService.window?.id == "number" ? this._environmentService.window.id : void 0,
        shadowWindowForWorkspaceId: this._environmentService.shadowWindowForWorkspaceId,
        bcIdForThisWindow: yR(this._environmentService.remoteAuthority),
        extensionDevelopmentLocationURI: this._environmentService.extensionDevelopmentLocationURI,
        extensionTestsLocationURI: this._environmentService.extensionTestsLocationURI,
        globalStorageHome: this._userDataProfilesService.defaultProfile.globalStorageHome,
        workspaceStorageHome: this._environmentService.workspaceStorageHome,
        extensionLogLevel: this._environmentService.extensionLogLevel,
        clientLocalMode: Dc.localMode,
        isGlass: this._environmentService.isGlass || void 0,
        clientLayoutTag: pOe({
          isGlass: this._environmentService.isGlass ?? !1,
          storageService: this._storageService
        }),
        privateInferenceEnabled: this._privateInferenceEnablementService.enablement === "enabled"
      },
      workspace: this._contextService.getWorkbenchState() === 1 ? void 0 : {
        configuration: t.configuration || void 0,
        id: t.id,
        name: this._labelService.getWorkspaceLabel(t),
        transient: t.transient
      },
      consoleForward: {
        includeStack: !1,
        logNative: this._environmentService.debugRenderer
      },
      extensions: this.extensions.toSnapshot(),
      nlsBaseUrl: i,
      telemetryInfo: {
        sessionId: this._telemetryService.sessionId,
        machineId: this._telemetryService.machineId,
        macMachineId: this._telemetryService.macMachineId,
        sqmId: this._telemetryService.sqmId,
        devDeviceId: this._telemetryService.devDeviceId,
        firstSessionDate: this._telemetryService.firstSessionDate,
        msftInternal: this._telemetryService.msftInternal
      },
      logLevel: this._logService.getLevel(),
      loggers: [...this._loggerService.getRegisteredLoggers()],
      logsLocation: this._extensionHostLogsLocation,
      autoStart: this.startup === 1,
      remote: {
        authority: this._environmentService.remoteAuthority,
        connectionData: null,
        isRemote: !1
      },
      uiKind: Fl ? tan.Web : tan.Desktop
    };
  }
};
DBa = re([C(3, jh), C(4, ei), C(5, pc), C(6, Gn), C(7, c1), C(8, fH), C(9, zb), C(10, Ko), C(11, kC), C(12, _n), C(13, A1)], DBa), I(), gn(), GS(), Ct(), kg(), Lr(), we(), hi(), Sx(), qn(), Fo(), Ui(), wi(), sR(), Ir(), ut(), Sn(), jc(), iAo(), V_(), Wi(), wm(), nt(), g7o(), Xn(), tr(), Xa(), pr(), OR(), ap(), _4(), di(), jr(), ES(), Vn(), I(), V_(), Ct(), ga(), we(), gn();
var ltw = class {
    constructor(e, t) {
      this.versionId = e, this.removedDueToLooping = t;
    }
  },
  utw = class Xng extends Ee {
    constructor(t, n) {
      super(), this._activationEventsReader = t, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._versionId = 0, this._extensionDescriptions = n, this._initialize();
    }
    static isHostExtension(t, n, i) {
      if (n.getExtensionDescription(t)) return !1;
      const r = i.getExtensionDescription(t);
      return r ? !!((r.main || r.browser) && r.api === "none") : !1;
    }
    _initialize() {
      this._extensionDescriptions.sort(ftw), this._extensionsMap = new CN(), this._extensionsArr = [], this._activationMap = new Map();
      for (const t of this._extensionDescriptions) {
        if (this._extensionsMap.has(t.identifier)) {
          console.error("Extension `" + t.identifier.value + "` is already registered");
          continue;
        }
        this._extensionsMap.set(t.identifier, t), this._extensionsArr.push(t);
        const n = this._activationEventsReader.readActivationEvents(t);
        for (const i of n) this._activationMap.has(i) || this._activationMap.set(i, []), this._activationMap.get(i).push(t);
      }
    }
    set(t) {
      return this._extensionDescriptions = t, this._initialize(), this._versionId++, this._onDidChange.fire(void 0), {
        versionId: this._versionId
      };
    }
    deltaExtensions(t, n) {
      this._extensionDescriptions = TWm(this._extensionDescriptions, n), this._extensionDescriptions = this._extensionDescriptions.concat(t);
      const i = Xng._findLoopingExtensions(this._extensionDescriptions);
      return this._extensionDescriptions = TWm(this._extensionDescriptions, i.map(r => r.identifier)), this._initialize(), this._versionId++, this._onDidChange.fire(void 0), new ltw(this._versionId, i);
    }
    static _findLoopingExtensions(t) {
      const n = new class {
          constructor() {
            this._arcs = new Map(), this._nodesSet = new Set(), this._nodesArr = [];
          }
          addNode(a) {
            this._nodesSet.has(a) || (this._nodesSet.add(a), this._nodesArr.push(a));
          }
          addArc(a, c) {
            this.addNode(a), this.addNode(c), this._arcs.has(a) ? this._arcs.get(a).push(c) : this._arcs.set(a, [c]);
          }
          getArcs(a) {
            return this._arcs.has(a) ? this._arcs.get(a) : [];
          }
          hasOnlyGoodArcs(a, c) {
            const l = n.getArcs(a);
            for (let u = 0; u < l.length; u++) if (!c.has(l[u])) return !1;
            return !0;
          }
          getNodes() {
            return this._nodesArr;
          }
        }(),
        i = new CN();
      for (const a of t) if (i.set(a.identifier, a), a.extensionDependencies) for (const c of a.extensionDependencies) n.addArc(Bu.toKey(a.identifier), Bu.toKey(c));
      const r = new Set();
      n.getNodes().filter(a => n.getArcs(a).length === 0).forEach(a => r.add(a));
      const s = n.getNodes().filter(a => !r.has(a));
      let o;
      do {
        o = !1;
        for (let a = 0; a < s.length; a++) {
          const c = s[a];
          n.hasOnlyGoodArcs(c, r) && (s.splice(a, 1), a--, r.add(c), o = !0);
        }
      } while (o);
      return s.map(a => i.get(a));
    }
    containsActivationEvent(t) {
      return this._activationMap.has(t);
    }
    containsExtension(t) {
      return this._extensionsMap.has(t);
    }
    getExtensionDescriptionsForActivationEvent(t) {
      const n = this._activationMap.get(t);
      return n ? n.slice(0) : [];
    }
    getAllExtensionDescriptions() {
      return this._extensionsArr.slice(0);
    }
    getSnapshot() {
      return new dtw(this._versionId, this.getAllExtensionDescriptions());
    }
    getExtensionDescription(t) {
      const n = this._extensionsMap.get(t);
      return n || void 0;
    }
    getExtensionDescriptionByUUID(t) {
      for (const n of this._extensionsArr) if (n.uuid === t) return n;
    }
    getExtensionDescriptionByIdOrUUID(t, n) {
      return this.getExtensionDescription(t) ?? (n ? this.getExtensionDescriptionByUUID(n) : void 0);
    }
  },
  dtw = class {
    constructor(e, t) {
      this.versionId = e, this.extensions = t;
    }
  },
  htw = class {
    constructor(e) {
      this._lock = new gtw(), this._actual = new utw(e, []);
    }
    async acquireLock(e) {
      const t = await this._lock.acquire(e);
      return new ptw(this, t);
    }
    deltaExtensions(e, t, n) {
      if (!e.isAcquiredFor(this)) throw new Error("Lock is not held");
      return this._actual.deltaExtensions(t, n);
    }
    containsActivationEvent(e) {
      return this._actual.containsActivationEvent(e);
    }
    containsExtension(e) {
      return this._actual.containsExtension(e);
    }
    getExtensionDescriptionsForActivationEvent(e) {
      return this._actual.getExtensionDescriptionsForActivationEvent(e);
    }
    getAllExtensionDescriptions() {
      return this._actual.getAllExtensionDescriptions();
    }
    getSnapshot() {
      return this._actual.getSnapshot();
    }
    getExtensionDescription(e) {
      return this._actual.getExtensionDescription(e);
    }
    getExtensionDescriptionByUUID(e) {
      return this._actual.getExtensionDescriptionByUUID(e);
    }
    getExtensionDescriptionByIdOrUUID(e, t) {
      return this._actual.getExtensionDescriptionByIdOrUUID(e, t);
    }
  },
  ptw = class extends Ee {
    constructor(e, t) {
      super(), this._registry = e, this._isDisposed = !1, this._register(t);
    }
    isAcquiredFor(e) {
      return !this._isDisposed && this._registry === e;
    }
  },
  mtw = class {
    constructor(e) {
      this.name = e;
      const t = Gfe();
      this.promise = t.promise, this._resolve = t.resolve;
    }
    resolve(e) {
      this._resolve(e);
    }
  },
  gtw = class {
    constructor() {
      this._pendingCustomers = [], this._isLocked = !1;
    }
    async acquire(e) {
      const t = new mtw(e);
      return this._pendingCustomers.push(t), this._advance(), t.promise;
    }
    _advance() {
      if (this._isLocked || this._pendingCustomers.length === 0) return;
      const e = this._pendingCustomers.shift();
      this._isLocked = !0;
      let t = !0;
      const n = setTimeout(() => {
          t && console.warn(`The customer named ${e.name} has been holding on to the lock for 30s. This might be a problem.`);
        }, 30 * 1e3),
        i = () => {
          t && (clearTimeout(n), t = !1, this._isLocked = !1, this._advance());
        };
      e.resolve(en(i));
    }
  };
function ftw(e, t) {
  const n = e.isBuiltin ? 0 : e.isUnderDevelopment ? 2 : 1,
    i = t.isBuiltin ? 0 : t.isUnderDevelopment ? 2 : 1;
  if (n !== i) return n - i;
  const r = su.basename(e.extensionLocation.path),
    s = su.basename(t.extensionLocation.path);
  return r < s ? -1 : r > s ? 1 : 0;
}
function TWm(e, t) {
  const n = new _oe(t);
  return e.filter(i => !n.has(i.identifier));
}
k8(), I(), gn(), Fo(), ii(), Ct(), we(), sR(), Qt(), ut(), Uu(), ni(), nt(), Xn(), Ui(), Sn(), OR(), $i(), jr(), k8(), wi(), tr(), ii(), dn(), s_o();
var vtw = !1,
  _tw = !0,
  YMr,
  ian = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this._internalExtensionService = n, this._instantiationService = i, this._environmentService = r, this._logService = s, this._rpcMetricsRecorderProvider = o, this._onDidChangeResponsiveState = this._register(new be()), this.onDidChangeResponsiveState = this._onDidChangeResponsiveState.event, this._onWatchdogReportsUnresponsive = this._register(new be()), this.onWatchdogReportsUnresponsive = this._onWatchdogReportsUnresponsive.event, this._customers = this._register(new We()), this._hasStarted = !1, this._cachedActivationEvents = new Map(), this._resolvedActivationEvents = new Set(), this._rpcProtocol = null, this._extensionHost = e, this.onDidExit = this._extensionHost.onExit, this._extensionHost.onWatchdogReportsUnresponsive && this._register(this._extensionHost.onWatchdogReportsUnresponsive(a => this._onWatchdogReportsUnresponsive.fire(a))), this._proxy = this._extensionHost.start().then(a => this._store.isDisposed ? null : (this._hasStarted = !0, this._createExtensionHostCustomers(this.kind, a)), a => (this._logService.error(`Error received from starting extension host (kind: ${F0(this.kind)})`), this._logService.error(a), null)), this._proxy.then(() => {
        this._store.isDisposed || (t.forEach(a => this.activateByEvent(a, 0)), !this._store.isDisposed && this._register(Ctw({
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
      return n_o(this.kind, this.role, this.pid);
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
      Mk(this._extensionHost, this._rpcProtocol), this.disposeCustomers(), this._proxy = null, super.dispose();
    }
    disposeCustomers() {
      try {
        this._customers.clear();
      } catch (e) {
        if (e instanceof AggregateError) for (const t of e.errors) Vr(t);else Vr(e);
      }
    }
    async measure() {
      const e = await this._proxy;
      if (!e) return null;
      const t = await this._measureLatency(e),
        n = await this._measureDown(e),
        i = await this._measureUp(e);
      return {
        remoteAuthority: this._extensionHost.remoteAuthority,
        latency: t,
        down: n,
        up: i
      };
    }
    async ready() {
      if (!(await this._proxy)) throw new Error(`Extension host (${F0(this.kind)}) did not create a proxy.`);
      await this._extensionHost.ready();
    }
    async healthcheck(e = Szn) {
      const t = this._proxy;
      if (!t) throw new Error(`Extension host (${F0(this.kind)}) is not running.`);
      const n = Math.random(),
        i = await op(t.then(r => {
          if (!r) throw new Error(`Extension host (${F0(this.kind)}) did not create a proxy.`);
          return r.test_latency(n);
        }), e);
      if (i === void 0) throw new Error(`Extension host (${F0(this.kind)}) healthcheck timed out.`);
      if (i !== n) throw new Error(`Extension host (${F0(this.kind)}) returned an invalid healthcheck nonce.`);
    }
    async _measureLatency(e) {
      let n = 0;
      for (let i = 0; i < 10; i++) {
        const r = Dk.create();
        await e.test_latency(i), r.stop(), n += r.elapsed();
      }
      return n / 10;
    }
    static _convert(e, t) {
      return e * 1e3 * 8 / t;
    }
    async _measureUp(e) {
      const n = Ai.alloc(10485760),
        i = Math.ceil(Math.random() * 256);
      for (let s = 0; s < n.byteLength; s++) n.writeUInt8(s, i);
      const r = Dk.create();
      return await e.test_up(n), r.stop(), ian._convert(10485760, r.elapsed());
    }
    async _measureDown(e) {
      const n = Dk.create();
      return await e.test_down(10485760), n.stop(), ian._convert(10485760, n.elapsed());
    }
    _createExtensionHostCustomers(e, t) {
      let n = null;
      try {
        if (this._instantiationService.invokeFunction(u => u.get(qt).getValue("cursor.rpcFileLogger.enabled") ?? !1)) {
          const {
            fileLogger: u
          } = this._instantiationService.invokeFunction(h => {
            const p = h.get(c1),
              f = h.get(qt).getValue("cursor.rpcFileLogger.folder"),
              v = f && f.trim().length ? Ae.file(f) : this._environmentService.extHostLogsPath,
              b = Zr(v, `exthost-rpc-${F0(this.kind)}-${Date.now()}.jsonl`);
            return {
              fileLogger: p.createLogger(b, {
                logLevel: "always",
                donotRotate: !0,
                donotUseFormatters: !0,
                hidden: !0,
                name: "Extension RPC"
              })
            };
          });
          n = this._register(new wtw(e, u));
          try {
            u.info("["), u.flush();
          } catch {}
        }
      } catch {}
      n || (vtw || this._environmentService.logExtensionHostCommunication ? n = new ktw(e) : n = new Stw(e));
      const i = this._rpcMetricsRecorderProvider.create(e, this.role, this.pid);
      i && this._register(i), this._rpcProtocol = new z9S(t, n, null, i, !0), this._register(this._rpcProtocol.onDidChangeResponsiveState(l => this._onDidChangeResponsiveState.fire(l)));
      let r = null,
        s = [];
      const o = {
          remoteAuthority: this._extensionHost.remoteAuthority,
          extensionHostKind: this.kind,
          extensionHostRole: this.role,
          extensionHostAffinity: this._extensionHost.runningLocation.affinity,
          extensionHostLabel: this._extensionHost.runningLocation.asString(),
          getProxy: l => this._rpcProtocol.getProxy(l),
          set: (l, u) => this._rpcProtocol.set(l, u),
          dispose: () => this._rpcProtocol.dispose(),
          assertRegistered: l => this._rpcProtocol.assertRegistered(l),
          drain: () => this._rpcProtocol.drain(),
          getDiagnostics: () => this._rpcProtocol.getDiagnostics(),
          internalExtensionService: this._internalExtensionService,
          _setExtensionHostProxy: l => {
            r = l;
          },
          _setAllMainProxyIdentifiers: l => {
            s = l;
          }
        },
        a = yvr.getNamedCustomers();
      for (let l = 0, u = a.length; l < u; l++) {
        const [h, p] = a[l];
        try {
          const g = this._instantiationService.createInstance(p, o);
          this._customers.add(g), this._rpcProtocol.set(h, g);
        } catch (g) {
          this._logService.error(`Cannot instantiate named customer: '${h?.sid}'`, g), Vr(g);
        }
      }
      const c = yvr.getCustomers();
      for (const l of c) try {
        const u = this._instantiationService.createInstance(l, o);
        this._customers.add(u);
      } catch (u) {
        this._logService.error(u), Vr(u);
      }
      if (!r) throw new Error("Missing IExtensionHostProxy!");
      try {
        this._rpcProtocol.assertRegistered(s);
      } catch (l) {
        this._logService.error(`Proxy registrations missing for ${F0(e)} extension host`, l), Vr(l);
      }
      return r;
    }
    async activate(e, t) {
      const n = await this._proxy;
      return n ? n.activate(e, t) : !1;
    }
    activateByEvent(e, t, n = () => {}, i) {
      return i?.throwIfAborted(), t === 1 && !this._hasStarted ? Promise.resolve() : (this._cachedActivationEvents.has(e) || this._cachedActivationEvents.set(e, this._activateByEvent(e, t, n, i).catch(r => {
        throw this._cachedActivationEvents.delete(e), r;
      })), this._cachedActivationEvents.get(e));
    }
    activationEventIsDone(e) {
      return this._resolvedActivationEvents.has(e);
    }
    async _activateByEvent(e, t, n = () => {}, i) {
      if (i?.throwIfAborted(), !this._proxy) return;
      n(`activateByEvent:${e}:proxy:start:kind=${this.kind}`);
      const r = await j5e(this._proxy, "Extension host proxy not found", i);
      if (n(`activateByEvent:${e}:proxy:end`), !!r) {
        if (!this._extensionHost.extensions.containsActivationEvent(e)) {
          this._resolvedActivationEvents.add(e);
          return;
        }
        n(`activateByEvent:${e}:proxy:activate:start`), await r.activateByEvent(e, t, n, i), n(`activateByEvent:${e}:proxy:activate:end`), this._resolvedActivationEvents.add(e);
      }
    }
    async getInspectPort(e) {
      if (this._extensionHost) {
        e && (await this._extensionHost.enableInspectPort());
        const t = this._extensionHost.getInspectPort();
        if (t) return t;
      }
    }
    async resolveAuthority(e, t, n) {
      const i = Dk.create(!1),
        r = () => `[${F0(this._extensionHost.runningLocation.kind)}${this._extensionHost.runningLocation.affinity}][resolveAuthority(${Ent(e)},${t})][${i.elapsed()}ms] `,
        s = l => this._logService.info(`${r()}${l}`),
        o = (l, u = void 0) => this._logService.error(`${r()}${l}`, u);
      s("obtaining proxy...");
      const a = await this._proxy;
      if (!a) return o("no proxy"), {
        type: "error",
        error: {
          message: "Cannot resolve authority",
          code: Whe.Unknown,
          detail: void 0
        }
      };
      s("invoking...");
      const c = new CI();
      try {
        c.cancelAndSet(() => s("waiting..."), 1e3);
        const l = await a.resolveAuthority(e, t, n);
        return c.dispose(), l.type === "ok" ? s(`returned ${l.value.authority.connectTo}`) : o("returned an error", l.error), l;
      } catch (l) {
        if (c.dispose(), o("returned an error", l), Ia(l)) throw l;
        return {
          type: "error",
          error: {
            message: l.message,
            code: Whe.Unknown,
            detail: l
          }
        };
      }
    }
    async rollbackResolvedAuthority(e) {
      await (await this._proxy)?.rollbackResolvedAuthority(e);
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
    async getCanonicalURI(e, t) {
      const n = await this._proxy;
      if (!n) throw new Error("Cannot resolve canonical URI");
      return n.getCanonicalURI(e, t);
    }
    async start(e, t, n) {
      const i = await this._proxy;
      if (!i) return;
      const r = this._extensionHost.extensions.set(e, t, n);
      return i.startExtensionHost(r);
    }
    async extensionTestsExecute() {
      const e = await this._proxy;
      if (!e) throw new Error("Could not obtain Extension Host Proxy");
      return e.extensionTestsExecute();
    }
    representsRunningLocation(e) {
      return this._extensionHost.runningLocation.equals(e);
    }
    async deltaExtensions(e) {
      const t = await this._proxy;
      if (!t) return;
      const n = this._extensionHost.extensions.delta(e);
      if (n) return t.deltaExtensions(n);
    }
    containsExtension(e) {
      return this._extensionHost.extensions?.containsExtension(e) ?? !1;
    }
    async setRemoteEnvironment(e) {
      const t = await this._proxy;
      if (t) return t.setRemoteEnvironment(e);
    }
  };
ian = re([C(3, wt), C(4, nr), C(5, Gn), C(6, D7m)], ian);
var btw = [["#2977B1", "#FC802D", "#34A13A", "#D3282F", "#9366BA"], ["#8B564C", "#E177C0", "#7F7F7F", "#BBBE3D", "#2EBECD"]];
function EWm(e) {
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object" && typeof e.toString == "function") {
    const t = e.toString();
    if (t !== "[object Object]") return t;
  }
  return e;
}
function ytw(e) {
  return Array.isArray(e) ? e.map(EWm) : EWm(e);
}
var Stw = class {
    constructor(e) {
      this._kind = e;
    }
    logIncoming(e, t, n, i) {
      m7e.instance.recordIncoming(this._kind, e, t, n, i);
    }
    logOutgoing(e, t, n, i) {
      m7e.instance.recordOutgoing(this._kind, e, t, n, i);
    }
  },
  ktw = class {
    constructor(e) {
      this._kind = e, this._totalIncoming = 0, this._totalOutgoing = 0;
    }
    _log(e, t, n, i, r, s, o) {
      o = ytw(o);
      const a = btw[r],
        c = _tw ? a[i % a.length] : "#000000";
      let l = [`%c[${F0(this._kind)}][${e}]%c[${String(t).padStart(7)}]%c[len: ${String(n).padStart(5)}]%c${String(i).padStart(5)} - ${s}`, "color: darkgreen", "color: grey", "color: grey", `color: ${c}`];
      /\($/.test(s) ? (l = l.concat(o), l.push(")")) : l.push(o), ("stdlog" in console ? console.stdlog : console.log).apply(console, l);
    }
    logIncoming(e, t, n, i, r) {
      this._totalIncoming += e, this._log("Ext \u2192 Win", this._totalIncoming, e, t, n, i, r);
    }
    logOutgoing(e, t, n, i, r) {
      this._totalOutgoing += e, this._log("Win \u2192 Ext", this._totalOutgoing, e, t, n, i, r);
    }
  },
  IWm = class Zng {
    constructor(t, n) {
      this._kind = t, this._fileLogger = n, this._totalIncoming = 0, this._totalOutgoing = 0, this._writeCount = 0, this._flushedCount = 0, this._hasEmittedEvent = !1, this._pendingAsyncNames = new Map(), this._pendingLines = [], this._flushScheduler = new sc(() => this._flushPending(), 0);
    }
    _writeEvent(t) {
      try {
        const n = this._hasEmittedEvent ? "," : "";
        this._pendingLines.push(n + JSON.stringify(t) + `
`), this._hasEmittedEvent = !0, this._writeCount++, this._pendingLines.length >= Zng._MAX_PENDING_EVENTS ? this._flushPending() : this._flushScheduler.isScheduled() || this._flushScheduler.schedule();
      } catch {}
    }
    _flushPending() {
      if (this._flushScheduler.cancel(), this._pendingLines.length === 0) return;
      const t = this._pendingLines.join("");
      this._pendingLines.length = 0;
      try {
        this._fileLogger.info(t), this._writeCount - this._flushedCount >= 100 && (this._flushedCount = this._writeCount, this._fileLogger.flush());
      } catch {}
    }
    dispose() {
      this._flushPending(), this._flushScheduler.dispose();
    }
    _logJSON(t, n, i, r, s, o, a) {
      const c = (() => {
          try {
            return Math.round(performance.now() * 1e3);
          } catch {
            return Math.round(Date.now() * 1e3);
          }
        })(),
        l = this._parseCommand(o),
        u = F0(this._kind),
        h = 1,
        p = s === 0 ? 11 : 12,
        g = r,
        f = s === 0 ? "win\u2192ext" : "ext\u2192win",
        b = `${s === 0 ? "rpc,win\u2192ext" : "rpc,ext\u2192win"},${u}`,
        y = o === "ack",
        w = s === 0 && t === "outgoing" && /^request: /.test(o) || s === 1 && t === "incoming" && /^receiveRequest /.test(o),
        E = s === 0 && t === "incoming" && /^receiveReply(Err)?:/.test(o) || s === 1 && t === "outgoing" && /^reply:/.test(o);
      if (!this._hasEmittedEvent) {
        const A = {
            ph: "M",
            name: "process_name",
            pid: h,
            args: {
              name: "Extension RPC"
            }
          },
          M = {
            ph: "M",
            name: "thread_name",
            pid: h,
            tid: 11,
            args: {
              name: "win\u2192ext"
            }
          },
          D = {
            ph: "M",
            name: "thread_name",
            pid: h,
            tid: 12,
            args: {
              name: "ext\u2192win"
            }
          };
        this._writeEvent(A), this._writeEvent(M), this._writeEvent(D);
      }
      let x;
      if (w) x = {
        ph: "b",
        name: l ?? o,
        cat: b,
        ts: c,
        pid: h,
        tid: p,
        id: g,
        scope: f,
        args: {
          req: r,
          initiator: s,
          sendBytes: i
        }
      }, this._pendingAsyncNames.set(`${s}:${r}`, x.name);else if (E) {
        const A = /^receiveReplyErr:/.test(o);
        x = {
          ph: "e",
          name: this._pendingAsyncNames.get(`${s}:${r}`) ?? l ?? o,
          cat: b,
          ts: c,
          pid: h,
          tid: p,
          id: g,
          scope: f,
          args: {
            req: r,
            initiator: s,
            replyBytes: i,
            ...(A ? {
              error: !0
            } : {})
          }
        }, this._pendingAsyncNames.delete(`${s}:${r}`);
      } else y && (x = {
        ph: "i",
        s: "t",
        name: "ack",
        cat: "rpc",
        ts: c,
        pid: h,
        tid: p,
        args: {
          req: r,
          initiator: s
        }
      });
      x && this._writeEvent(x);
    }
    _parseCommand(t) {
      const n = t.match(/^(?:request|receiveRequest):\s*([^ (]+)/);
      return n ? n[1].trim() : null;
    }
    logIncoming(t, n, i, r, s) {
      this._totalIncoming += t, this._logJSON("incoming", this._totalIncoming, t, n, i, r, s);
    }
    logOutgoing(t, n, i, r, s) {
      this._totalOutgoing += t, this._logJSON("outgoing", this._totalOutgoing, t, n, i, r, s);
    }
  };
IWm._MAX_PENDING_EVENTS = 512;
var wtw = IWm,
  Tti = [];
function Ctw(e) {
  return Tti.push(e), {
    dispose: () => {
      for (let t = 0; t < Tti.length; t++) if (Tti[t] === e) {
        Tti.splice(t, 1);
        return;
      }
    }
  };
}
function Ttw() {
  return Tti.slice(0);
}