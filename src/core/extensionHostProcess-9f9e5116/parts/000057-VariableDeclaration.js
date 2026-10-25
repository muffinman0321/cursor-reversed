var Qxe = class {
    constructor(e, n, a, r, s, o, i) {
      this._debugServiceProxy = e, this._id = n, this._type = a, this._name = r, this._workspaceFolder = s, this._configuration = o, this._parentSession = i;
    }
    get api() {
      const e = this;
      return this.apiSession ??= Object.freeze({
        id: e._id,
        type: e._type,
        get name() {
          return e._name;
        },
        set name(n) {
          e._name = n, e._debugServiceProxy.$setDebugSessionName(e._id, n);
        },
        parentSession: e._parentSession,
        workspaceFolder: e._workspaceFolder,
        configuration: e._configuration,
        customRequest(n, a) {
          return e._debugServiceProxy.$customDebugAdapterRequest(e._id, n, a);
        },
        getDebugProtocolBreakpoint(n) {
          return e._debugServiceProxy.$getDebugProtocolBreakpoint(e._id, n.id);
        }
      });
    }
    get id() {
      return this._id;
    }
    get type() {
      return this._type;
    }
    _acceptNameChanged(e) {
      this._name = e;
    }
    get configuration() {
      return this._configuration;
    }
  },
  Zxe = class {
    constructor(e) {
      this.value = Object.freeze({
        append(n) {
          e.$appendDebugConsole(n);
        },
        appendLine(n) {
          this.append(n + `
`);
        }
      });
    }
  },
  e2e = class {
    constructor(e) {
      this.trackers = e;
    }
    onWillStartSession() {
      this.trackers.forEach(e => e.onWillStartSession ? e.onWillStartSession() : void 0);
    }
    onWillReceiveMessage(e) {
      this.trackers.forEach(n => n.onWillReceiveMessage ? n.onWillReceiveMessage(e) : void 0);
    }
    onDidSendMessage(e) {
      this.trackers.forEach(n => n.onDidSendMessage ? n.onDidSendMessage(e) : void 0);
    }
    onWillStopSession() {
      this.trackers.forEach(e => e.onWillStopSession ? e.onWillStopSession() : void 0);
    }
    onError(e) {
      this.trackers.forEach(n => n.onError ? n.onError(e) : void 0);
    }
    onExit(e, n) {
      this.trackers.forEach(a => a.onExit ? a.onExit(e, n) : void 0);
    }
  },
  n2e = class extends Y6 {
    constructor(e) {
      super(), this.implementation = e, this._messageListener = e.onDidSendMessage(n => {
        this.acceptMessage(n);
      });
    }
    dispose() {
      this._messageListener.dispose(), super.dispose();
    }
    startSession() {
      return Promise.resolve(void 0);
    }
    sendMessage(e) {
      this.implementation.handleMessage(e);
    }
    stopSession() {
      return this.dispose(), this.implementation.dispose(), Promise.resolve(void 0);
    }
  },
  wD = class extends NT {
    constructor(e, n, a, r, s, o, i, l) {
      super(e, n, a, r, s, o, i, l);
    }
  };
wD = J([L(0, ze), L(1, _r), L(2, Xs), L(3, er), L(4, Bi), L(5, Nm), L(6, Mr), L(7, su)], wD);
var a2e = "Debugging is not supported in Glass.",
  MT = class extends NT {
    constructor(e, n, a, r, s, o, i, l) {
      super(e, n, a, r, s, o, i, l);
    }
    registerAllDebugTypes(e) {}
    get onDidStartDebugSession() {
      return De.None;
    }
    get onDidTerminateDebugSession() {
      return De.None;
    }
    get onDidChangeActiveDebugSession() {
      return De.None;
    }
    get onDidReceiveDebugSessionCustomEvent() {
      return De.None;
    }
    get onDidChangeBreakpoints() {
      return De.None;
    }
    get onDidChangeActiveStackItem() {
      return De.None;
    }
    get activeDebugConsole() {
      return MT._inertDebugConsole;
    }
    addBreakpoints(e) {
      return Promise.resolve();
    }
    removeBreakpoints(e) {
      return Promise.resolve();
    }
    startDebugging(e, n, a) {
      return Promise.reject(new Error(a2e));
    }
    stopDebugging(e) {
      return Promise.resolve();
    }
    registerDebugConfigurationProvider(e, n, a) {
      return new Xe(() => {});
    }
    registerDebugAdapterDescriptorFactory(e, n, a) {
      return new Xe(() => {});
    }
    registerDebugAdapterTrackerFactory(e, n) {
      return new Xe(() => {});
    }
    registerDebugVisualizationProvider(e, n, a) {
      return new Xe(() => {});
    }
    registerDebugVisualizationTree(e, n, a) {
      return new Xe(() => {});
    }
  };
MT._inertDebugConsole = {
  append(e) {},
  appendLine(e) {}
}, MT = J([L(0, ze), L(1, _r), L(2, Xs), L(3, er), L(4, Bi), L(5, Nm), L(6, Mr), L(7, su)], MT), T(), T();
var t2e = class {
    constructor(e, n) {
      this.key = e, this.data = n, this.incoming = new Map(), this.outgoing = new Map();
    }
  },
  sW = class {
    constructor(e) {
      this._hashFn = e, this._nodes = new Map();
    }
    roots() {
      const e = [];
      for (const n of this._nodes.values()) n.outgoing.size === 0 && e.push(n);
      return e;
    }
    insertEdge(e, n) {
      const a = this.lookupOrInsertNode(e),
        r = this.lookupOrInsertNode(n);
      a.outgoing.set(r.key, r), r.incoming.set(a.key, a);
    }
    removeNode(e) {
      const n = this._hashFn(e);
      this._nodes.delete(n);
      for (const a of this._nodes.values()) a.outgoing.delete(n), a.incoming.delete(n);
    }
    lookupOrInsertNode(e) {
      const n = this._hashFn(e);
      let a = this._nodes.get(n);
      return a || (a = new t2e(n, e), this._nodes.set(n, a)), a;
    }
    lookup(e) {
      return this._nodes.get(this._hashFn(e));
    }
    isEmpty() {
      return this._nodes.size === 0;
    }
    toString() {
      const e = [];
      for (const [n, a] of this._nodes) e.push(`${n}
	(-> incoming)[${[...a.incoming.keys()].join(", ")}]
	(outgoing ->)[${[...a.outgoing.keys()].join(",")}]
`);
      return e.join(`
`);
    }
    findCycleSlow() {
      for (const [e, n] of this._nodes) {
        const a = new Set([e]),
          r = this._findCycle(n, a);
        if (r) return r;
      }
    }
    _findCycle(e, n) {
      for (const [a, r] of e.outgoing) {
        if (n.has(a)) return [...n, a].join(" -> ");
        n.add(a);
        const s = this._findCycle(r, n);
        if (s) return s;
        n.delete(a);
      }
    }
  },
  r2e = class {
    constructor(e) {
      this._lazy = new nt(e);
    }
    get value() {
      return this._lazy.value;
    }
    get isInitialized() {
      return this._lazy.hasValue;
    }
    dispose() {}
  },
  s2e = !1,
  oW = class extends Error {
    constructor(e, n) {
      super("cyclic dependency between services"), this.message = `REASON: ${n}
` + (e.findCycleSlow() ?? `UNABLE to detect cycle, dumping graph: 
${e.toString()}`);
    }
  },
  o2e = class L2 {
    constructor(n = new IM(), a = !1, r, s = s2e, o = !1, i) {
      this._services = n, this._strict = a, this._parent = r, this._enableTracing = s, this._enableLazyInstantiation = o, this._label = i, this._isDisposed = !1, this._servicesToMaybeDispose = new Set(), this._children = new Set(), this._activeInstantiations = new Set(), this._services.set(kf, this), this._globalGraph = s ? r?._globalGraph ?? new sW(l => l) : void 0;
    }
    dispose() {
      if (!this._isDisposed) {
        this._isDisposed = !0, this._disposedAt = new Error("InstantiationService disposed here");
        for (const n of [...this._children]) try {
          n.dispose();
        } catch (a) {
          On(a);
        }
        this._children.clear();
        for (const n of this._servicesToMaybeDispose) if (FA(n)) try {
          n.dispose();
        } catch (a) {
          On(a);
        }
        this._servicesToMaybeDispose.clear();
      }
    }
    _throwIfDisposed() {
      if (this._isDisposed) {
        const n = this._findLabel();
        let a = n ? `InstantiationService has been disposed (${n})` : "InstantiationService has been disposed";
        throw this._disposedAt?.stack && (a += `
--- disposed at: ---
${this._disposedAt.stack}
---`), new Error(a);
      }
    }
    _findLabel() {
      return this._label ?? this._parent?._findLabel();
    }
    createChild(n, a) {
      this._throwIfDisposed();
      const r = this,
        s = new class extends L2 {
          dispose() {
            r._children.delete(s), super.dispose();
          }
        }(n, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
      return this._children.add(s), a?.add(s), s;
    }
    invokeFunction(n, ...a) {
      this._throwIfDisposed();
      const r = LD.traceInvocation(this._enableTracing, n);
      let s = !1;
      try {
        return n({
          get: i => {
            if (s) throw bA("service accessor is only valid during the invocation of its target method");
            const l = this._getOrCreateServiceInstance(i, r);
            if (!l) throw new Error(`[invokeFunction] unknown service '${i}'`);
            return l;
          }
        }, ...a);
      } finally {
        s = !0, r.stop();
      }
    }
    createInstance(n, ...a) {
      this._throwIfDisposed();
      let r, s;
      return n instanceof Ir ? (r = LD.traceCreation(this._enableTracing, n.ctor), s = this._createInstance(n.ctor, n.staticArguments.concat(a), r)) : (r = LD.traceCreation(this._enableTracing, n), s = this._createInstance(n, a, r)), r.stop(), s;
    }
    _createInstance(n, a = [], r) {
      const s = ns.getServiceDependencies(n).sort((l, m) => l.index - m.index),
        o = [];
      for (const l of s) {
        const m = this._getOrCreateServiceInstance(l.id, r);
        m || this._throwIfStrict(`[createInstance] ${n.name} depends on UNKNOWN service ${l.id}.`, !1), o.push(m);
      }
      const i = s.length > 0 ? s[0].index : a.length;
      if (a.length !== i) {
        console.trace(`[createInstance] First service dependency of ${n.name} at position ${i + 1} conflicts with ${a.length} static arguments`);
        const l = i - a.length;
        l > 0 ? a = a.concat(new Array(l)) : a = a.slice(0, i);
      }
      return Reflect.construct(n, a.concat(o));
    }
    _setCreatedServiceInstance(n, a) {
      if (this._services.get(n) instanceof Ir) this._services.set(n, a);else if (this._parent) this._parent._setCreatedServiceInstance(n, a);else throw new Error("illegalState - setting UNKNOWN service instance");
    }
    _getServiceInstanceOrDescriptor(n) {
      const a = this._services.get(n);
      return !a && this._parent ? this._parent._getServiceInstanceOrDescriptor(n) : a;
    }
    _getOrCreateServiceInstance(n, a) {
      this._globalGraph && this._globalGraphImplicitDependency && this._globalGraph.insertEdge(this._globalGraphImplicitDependency, String(n));
      const r = this._getServiceInstanceOrDescriptor(n);
      return r instanceof Ir ? this._safeCreateAndCacheServiceInstance(n, r, a.branch(n, !0)) : (a.branch(n, !1), r);
    }
    _safeCreateAndCacheServiceInstance(n, a, r) {
      if (this._activeInstantiations.has(n)) throw new Error(`illegal state - RECURSIVELY instantiating service '${n}'`);
      this._activeInstantiations.add(n);
      try {
        return this._createAndCacheServiceInstance(n, a, r);
      } finally {
        this._activeInstantiations.delete(n);
      }
    }
    _createAndCacheServiceInstance(n, a, r) {
      const s = new sW(m => m.id.toString());
      let o = 0;
      const i = [{
          id: n,
          desc: a,
          _trace: r
        }],
        l = new Set();
      for (; i.length;) {
        const m = i.pop();
        if (!l.has(String(m.id))) {
          if (l.add(String(m.id)), s.lookupOrInsertNode(m), o++ > 1e4) throw new oW(s, "cycle count more than 1000");
          for (const d of ns.getServiceDependencies(m.desc.ctor)) {
            const u = this._getServiceInstanceOrDescriptor(d.id);
            if (u || this._throwIfStrict(`[createInstance] ${n} depends on ${d.id} which is NOT registered.`, !0), this._globalGraph?.insertEdge(String(m.id), String(d.id)), u instanceof Ir) {
              const p = {
                id: d.id,
                desc: u,
                _trace: m._trace.branch(d.id, !0)
              };
              s.insertEdge(m, p), i.push(p);
            }
          }
        }
      }
      for (;;) {
        const m = s.roots();
        if (m.length === 0) {
          if (!s.isEmpty()) throw new oW(s, "no more roots but still nodes in the graph");
          break;
        }
        for (const {
          data: d
        } of m) {
          if (this._getServiceInstanceOrDescriptor(d.id) instanceof Ir) {
            const p = this._createServiceInstanceWithOwner(d.id, d.desc.ctor, d.desc.staticArguments, d.desc.supportsDelayedInstantiation, d.desc.supportsLazyInstantiation, d._trace);
            this._setCreatedServiceInstance(d.id, p);
          }
          s.removeNode(d);
        }
      }
      return this._getServiceInstanceOrDescriptor(n);
    }
    _createServiceInstanceWithOwner(n, a, r = [], s, o, i) {
      if (this._services.get(n) instanceof Ir) return this._createServiceInstance(n, a, r, s, o, i, this._servicesToMaybeDispose);
      if (this._parent) return this._parent._createServiceInstanceWithOwner(n, a, r, s, o, i);
      throw new Error(`illegalState - creating UNKNOWN service instance ${a.name}`);
    }
    _createServiceInstance(n, a, r = [], s, o, i, l) {
      if (s) {
        const m = new L2(void 0, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
        m._globalGraphImplicitDependency = String(n);
        const d = new Map(),
          u = o && this._enableLazyInstantiation,
          p = () => {
            if (this._isDisposed) {
              d.clear();
              return;
            }
            const g = m._createInstance(a, r, i);
            if (this._isDisposed) {
              if (FA(g)) try {
                g.dispose();
              } catch (v) {
                On(v);
              }
              d.clear();
              return;
            }
            for (const [v, R] of d) {
              const E = g[v];
              if (typeof E == "function") for (const S of R) S.disposable = E.apply(g, S.listener);
            }
            return d.clear(), l.add(g), g;
          },
          _ = u ? new r2e(p) : new Efe(p);
        return l.add(_), new Proxy(Object.create(null), {
          get(g, v) {
            if (!_.isInitialized && typeof v == "string" && (v.startsWith("onDid") || v.startsWith("onWill"))) {
              let S = d.get(v);
              return S || (S = new yp(), d.set(v, S)), (I, M, N) => {
                if (_.isInitialized) {
                  const U = _.value;
                  return U ? U[v](I, M, N) : De.None(I, M, N);
                } else {
                  const U = {
                      listener: [I, M, N],
                      disposable: void 0
                    },
                    B = S.push(U);
                  return de(() => {
                    B(), U.disposable?.dispose();
                  });
                }
              };
            }
            if (v in g) return g[v];
            const R = _.value;
            if (!R) return;
            let E = R[v];
            return typeof E != "function" || (E = E.bind(R), g[v] = E), E;
          },
          set(g, v, R) {
            const E = _.value;
            return E && (E[v] = R), !0;
          },
          getPrototypeOf(g) {
            return a.prototype;
          }
        });
      } else {
        const m = this._createInstance(a, r, i);
        return l.add(m), m;
      }
    }
    _throwIfStrict(n, a) {
      if (a && console.warn(n), this._strict) throw new Error(n);
    }
  },
  OT = class ii {
    constructor(n, a) {
      this.type = n, this.name = a, this._start = Date.now(), this._dep = [];
    }
    static traceInvocation(n, a) {
      return n ? new ii(2, a.name || new Error().stack.split(`
`).slice(3, 4).join(`
`)) : ii._None;
    }
    static traceCreation(n, a) {
      return n ? new ii(1, a.name) : ii._None;
    }
    branch(n, a) {
      const r = new ii(3, n.toString());
      return this._dep.push([n, a, r]), r;
    }
    stop() {
      const n = Date.now() - this._start;
      ii._totals += n;
      let a = !1;
      function r(o, i) {
        const l = [],
          m = new Array(o + 1).join("	");
        for (const [d, u, p] of i._dep) if (u && p) {
          a = !0, l.push(`${m}CREATES -> ${d}`);
          const _ = r(o + 1, p);
          _ && l.push(_);
        } else l.push(`${m}uses -> ${d}`);
        return l.join(`
`);
      }
      const s = [`${this.type === 1 ? "CREATE" : "CALL"} ${this.name}`, `${r(1, this)}`, `DONE, took ${n.toFixed(2)}ms (grand total ${ii._totals.toFixed(2)}ms)`];
      (n > 2 || a) && ii.all.add(s.join(`
`));
    }
  };
OT.all = new Set(), OT._None = new class extends OT {
  constructor() {
    super(0, null);
  }
  stop() {}
  branch() {
    return this;
  }
}(), OT._totals = 0;
var LD = OT,
  iW = class {
    static async installEarlyHandler(e) {
      Error.stackTraceLimit = 100;
      const n = e.get(en),
        r = e.get(ze).getProxy(Te.MainThreadErrors);
      PA(s => {
        n.error(s);
        const o = vi(s);
        r.$onUnexpectedError(o);
      });
    }
    static async installFullHandler(e) {
      const n = e.get(en),
        a = e.get(ze),
        r = e.get(Xs),
        s = e.get(TR),
        o = a.getProxy(Te.MainThreadExtensionService),
        i = a.getProxy(Te.MainThreadErrors),
        l = await r.getExtensionPathIndex(),
        m = new WeakMap();
      function d(_, g) {
        if (m.has(_)) return m.get(_).stack;
        let v = "",
          R,
          E;
        for (const C of g) v += `
	at ${C.toString()}`, E = C.getFileName(), !R && E && (R = l.findSubstr(A.file(E)));
        const S = `${_.name || "Error"}: ${_.message || ""}${v}`;
        return m.set(_, {
          extensionIdentifier: R?.identifier,
          stack: S
        }), S;
      }
      const u = Symbol("prepareStackTrace wrapped");
      let p = d;
      Object.defineProperty(Error, "prepareStackTrace", {
        configurable: !1,
        get() {
          return p;
        },
        set(_) {
          if (_ === d || !_ || _[u]) {
            p = _ || d;
            return;
          }
          p = function (g, v) {
            return d(g, v), _.call(Error, g, v);
          }, Object.assign(p, {
            [u]: !0
          });
        }
      }), PA(_ => {
        n.error(_);
        const g = vi(_);
        let v;
        if (_ instanceof a8 ? v = _.extension : v = m.get(_)?.extensionIdentifier, v) {
          o.$onExtensionRuntimeError(v, g);
          const R = s.onExtensionError(v, _);
          n.trace("forwarded error to extension?", R, v);
        }
      }), dh.addListener(_ => {
        i.$onUnexpectedError(_);
      });
    }
  },
  i2e = class D_e {
    constructor(n, a, r, s, o) {
      this._hostUtils = r, this._rpcProtocol = new tCe(n, null, s), a = D_e._transform(a, this._rpcProtocol);
      const i = new IM(...UCe());
      a.environment.isGlass && (i.set(Bi, new Ir(EP)), i.set(m1, new Ir(MT))), i.set(Ea, {
        _serviceBrand: void 0,
        ...a,
        messagePorts: o
      }), i.set(ze, new wCe(this._rpcProtocol)), i.set(W_, new FMe(s)), i.set(jV, r);
      const l = new o2e(i, !0);
      l.invokeFunction(iW.installEarlyHandler), this._logService = l.invokeFunction(m => m.get(en)), ia("code/extHost/didCreateServices"), this._hostUtils.pid ? this._logService.info(`Extension host with pid ${this._hostUtils.pid} started`) : this._logService.info("Extension host started"), this._logService.trace("initData", a), this._extensionService = l.invokeFunction(m => m.get(Xs)), this._extensionService.initialize(), l.invokeFunction(iW.installFullHandler);
    }
    async asBrowserUri(n) {
      const a = this._rpcProtocol.getProxy(Te.MainThreadExtensionService);
      return A.revive(await a.$asBrowserUri(n));
    }
    terminate(n) {
      this._extensionService.terminate(n);
    }
    static _transform(n, a) {
      n.extensions.allExtensions.forEach(s => {
        s.extensionLocation = A.revive(a.transformIncomingURIs(s.extensionLocation));
      }), n.environment.appRoot = A.revive(a.transformIncomingURIs(n.environment.appRoot));
      const r = n.environment.extensionDevelopmentLocationURI;
      return r && (n.environment.extensionDevelopmentLocationURI = r.map(s => A.revive(a.transformIncomingURIs(s)))), n.environment.extensionTestsLocationURI = A.revive(a.transformIncomingURIs(n.environment.extensionTestsLocationURI)), n.environment.globalStorageHome = A.revive(a.transformIncomingURIs(n.environment.globalStorageHome)), n.environment.workspaceStorageHome = A.revive(a.transformIncomingURIs(n.environment.workspaceStorageHome)), n.nlsBaseUrl = A.revive(a.transformIncomingURIs(n.nlsBaseUrl)), n.logsLocation = A.revive(a.transformIncomingURIs(n.logsLocation)), n.workspace = a.transformIncomingURIs(n.workspace), n;
    }
  };
T();
function l2e(e) {
  return {
    transformIncoming: n => n.scheme === "vscode-remote" ? {
      scheme: "file",
      path: n.path,
      query: n.query,
      fragment: n.fragment
    } : n.scheme === "file" ? {
      scheme: "vscode-local",
      path: n.path,
      query: n.query,
      fragment: n.fragment
    } : n,
    transformOutgoing: n => n.scheme === "file" ? {
      scheme: "vscode-remote",
      authority: e,
      path: n.path,
      query: n.query,
      fragment: n.fragment
    } : n.scheme === "vscode-local" ? {
      scheme: "file",
      path: n.path,
      query: n.query,
      fragment: n.fragment
    } : n,
    transformOutgoingScheme: n => n === "file" ? "vscode-remote" : n === "vscode-local" ? "file" : n
  };
}
function m2e(e) {
  return new CRe(l2e(e));
}
T();
var lW = class U_e {
  constructor(n) {
    this.pipeName = n, this.type = 1;
  }
  serialize(n) {
    n[U_e.ENV_KEY] = this.pipeName;
  }
};
lW.ENV_KEY = "VSCODE_EXTHOST_IPC_HOOK";
var c1 = lW,
  mW = class w_e {
    constructor() {
      this.type = 2;
    }
    serialize(n) {
      n[w_e.ENV_KEY] = "1";
    }
  };
mW.ENV_KEY = "VSCODE_EXTHOST_WILL_SEND_SOCKET";
var GD = mW,
  cW = class L_e {
    constructor() {
      this.type = 3;
    }
    serialize(n) {
      n[L_e.ENV_KEY] = "1";
    }
  };
cW.ENV_KEY = "VSCODE_WILL_SEND_MESSAGE_PORT";
var xD = cW;
function c2e(e) {
  delete e[c1.ENV_KEY], delete e[GD.ENV_KEY], delete e[xD.ENV_KEY];
}
function d2e(e) {
  if (e[c1.ENV_KEY]) return BD(e, new c1(e[c1.ENV_KEY]));
  if (e[GD.ENV_KEY]) return BD(e, new GD());
  if (e[xD.ENV_KEY]) return BD(e, new xD());
  throw new Error("No connection information defined in environment!");
}
function BD(e, n) {
  return c2e(e), n;
}
T();
var dW = "VSCODE_EXTHOST_WATCHDOG_IPC_HOOK";
T(), T(), T();
var qkt = new ve("inOutput", !1),
  Hkt = new ve("activeLogOutput", !1),
  Vkt = new ve("activeLogOutput.isLog", !1),
  Wkt = new ve("activeLogOutput.levelSettable", !1),
  Kkt = new ve("activeLogOutput.level", ""),
  $kt = new ve("activeLogOutput.levelIsDefault", !1),
  zkt = new ve("outputView.scrollLock", !1),
  Ykt = new ve("activeOutputChannel", ""),
  jkt = new ve("output.filter.trace", !0),
  Xkt = new ve("output.filter.debug", !0),
  Jkt = new ve("output.filter.info", !0),
  Qkt = new ve("output.filter.warning", !0),
  Zkt = new ve("output.filter.error", !0),
  evt = new ve("outputFilterFocus", !1),
  nvt = new ve("output.filter.categories", ""),
  avt = _e("outputService"),
  d1 = (e => (e[e.Append = 1] = "Append", e[e.Replace = 2] = "Replace", e[e.Clear = 3] = "Clear", e))(d1 || {}),
  u2e = {
    OutputChannels: "workbench.contributions.outputChannels"
  };
function FD(e) {
  return e.replace(/[\\/:\*\?"<>\|]/g, "");
}
function p2e(e, n) {
  return n ? `${e}.workspaceId-${n}` : e;
}
function _2e(e, n, a, r) {
  const s = p2e(FD(n), a),
    o = r ? `${s}.${r}` : s;
  return ea(e, `${o}.log`);
}
function uW(e) {
  return Array.isArray(e.source);
}
var T2e = class extends pe {
  constructor() {
    super(...arguments), this.channels = new Map(), this._onDidRegisterChannel = this._register(new w()), this.onDidRegisterChannel = this._onDidRegisterChannel.event, this._onDidRemoveChannel = this._register(new w()), this.onDidRemoveChannel = this._onDidRemoveChannel.event, this._onDidUpdateChannelFiles = this._register(new w()), this.onDidUpdateChannelSources = this._onDidUpdateChannelFiles.event;
  }
  registerChannel(e) {
    this.channels.has(e.id) || (this.channels.set(e.id, e), this._onDidRegisterChannel.fire(e.id));
  }
  replaceOrRegisterChannel(e) {
    const n = this.channels.get(e.id);
    n && !uW(n) && (this.channels.delete(e.id), this._onDidRemoveChannel.fire(n)), this.registerChannel(e);
  }
  getChannels() {
    const e = [];
    return this.channels.forEach(n => e.push(n)), e;
  }
  getChannel(e) {
    return this.channels.get(e);
  }
  updateChannelSources(e, n) {
    const a = this.channels.get(e);
    a && uW(a) && (a.source = n, this._onDidUpdateChannelFiles.fire(a));
  }
  removeChannel(e) {
    const n = this.channels.get(e);
    n && (this.channels.delete(e), this._onDidRemoveChannel.fire(n));
  }
};
Ya.add(u2e.OutputChannels, new T2e());
function Mm(e, n) {
  return e.isDisposed ? n.dispose() : e.add(n), n;
}
var pW = class extends CM {
    constructor(e, n, a, r, s) {
      super(), this.id = e, this.name = n, this.logger = a, this.proxy = r, this.extension = s, this.offset = 0, this.visible = !1, this.setLevel(a.getLevel()), this._register(a.onDidChangeLogLevel(o => this.setLevel(o))), this._register(de(() => this.proxy.$dispose(this.id)));
    }
    get logLevel() {
      return this.getLevel();
    }
    appendLine(e) {
      this.append(e + `
`);
    }
    append(e) {
      this.info(e);
    }
    clear() {
      const e = this.offset;
      this.logger.flush(), this.proxy.$update(this.id, d1.Clear, e);
    }
    replace(e) {
      const n = this.offset;
      this.info(e), this.proxy.$update(this.id, d1.Replace, n), this.visible && this.logger.flush();
    }
    show(e, n) {
      this.logger.flush(), this.proxy.$reveal(this.id, !!(typeof e == "boolean" ? e : n));
    }
    hide() {
      this.proxy.$close(this.id);
    }
    log(e, n) {
      this.offset += $.fromString(n).byteLength, NCe(this.logger, e, n), this.visible && (this.logger.flush(), this.proxy.$update(this.id, d1.Append));
    }
  },
  g2e = class extends pW {
    appendLine(e) {
      this.append(e);
    }
  },
  qD = class {
    constructor(e, n, a, r, s, o) {
      this.initData = n, this.extHostFileSystem = a, this.extHostFileSystemInfo = r, this.loggerService = s, this.logService = o, this.extensionLogDirectoryPromise = new Map(), this.namePool = 1, this.channels = new Map(), this.visibleChannelId = null, this.proxy = e.getProxy(Te.MainThreadOutputService);
      const i = _Ge(new Date()).replace(/-|:|\.\d+Z$/g, "");
      this.extHostInstanceId = `${i}_${qn().slice(0, 8)}`, this.outputsLocation = this.extHostFileSystemInfo.extUri.joinPath(n.logsLocation, `output_logging_${this.extHostInstanceId}`);
    }
    $setVisibleChannel(e) {
      this.visibleChannelId = e;
      for (const [n, a] of this.channels) a.visible = n === this.visibleChannelId;
    }
    createOutputChannel(e, n, a) {
      if (e = e.trim(), !e) throw new Error("illegal argument `name`. must not be falsy");
      const r = typeof n == "object" && n.log,
        s = Ke(n) ? n : void 0;
      if (Ke(s) && !s.trim()) throw new Error("illegal argument `languageId`. must not be empty");
      let o;
      const i = this.initData.environment.extensionLogLevel?.find(([d]) => Dn.equals(a.identifier, d))?.[1];
      i && (o = bCe(i));
      const l = new ke(),
        m = r ? this.doCreateLogOutputChannel(e, o, a, this.initData.workspace?.id, l) : this.doCreateOutputChannel(e, s, a, l);
      return m.then(d => {
        this.channels.set(d.id, d), d.visible = d.id === this.visibleChannelId, Mm(l, de(() => this.channels.delete(d.id)));
      }), r ? this.createExtHostLogOutputChannel(e, o ?? this.logService.getLevel(), m, l) : this.createExtHostOutputChannel(e, m, l);
    }
    async doCreateOutputChannel(e, n, a, r) {
      this.outputDirectoryPromise || (this.outputDirectoryPromise = this.extHostFileSystem.value.createDirectory(this.outputsLocation).then(() => this.outputsLocation));
      const s = await this.outputDirectoryPromise,
        o = this.extHostFileSystemInfo.extUri.joinPath(s, `${this.namePool++}-${FD(e)}.log`),
        i = Mm(r, this.loggerService.createLogger(o, {
          logLevel: "always",
          donotRotate: !0,
          donotUseFormatters: !0,
          hidden: !0
        })),
        l = await this.proxy.$register(e, o, n, a.identifier.value);
      return Mm(r, de(() => this.loggerService.deregisterLogger(o))), new pW(l, e, i, this.proxy, a);
    }
    async doCreateLogOutputChannel(e, n, a, r, s) {
      const o = await this.createExtensionLogDirectory(a),
        i = !!this.initData.environment.isGlass,
        l = _2e(o, e, i ? r : void 0, i ? this.extHostInstanceId : void 0),
        m = `${a.identifier.value}.${FD(e)}`,
        d = Mm(s, this.loggerService.createLogger(l, {
          id: m,
          name: e,
          logLevel: n,
          extensionId: a.identifier.value,
          workspaceId: r
        }));
      return Mm(s, de(() => this.loggerService.deregisterLogger(l))), new g2e(m, e, d, this.proxy, a);
    }
    createExtensionLogDirectory(e) {
      let n = this.extensionLogDirectoryPromise.get(e.identifier.value);
      if (!n) {
        const a = this.extHostFileSystemInfo.extUri.joinPath(this.initData.logsLocation, e.identifier.value);
        this.extensionLogDirectoryPromise.set(e.identifier.value, n = (async () => {
          try {
            await this.extHostFileSystem.value.createDirectory(a);
          } catch (r) {
            if (Uf(r) !== pn.FileExists) throw r;
          }
          return a;
        })());
      }
      return n;
    }
    createExtHostOutputChannel(e, n, a) {
      const r = () => {
        if (a.isDisposed) throw new Error("Channel has been closed");
      };
      return n.then(s => Mm(a, s)), {
        get name() {
          return e;
        },
        append(s) {
          r(), n.then(o => o.append(s));
        },
        appendLine(s) {
          r(), n.then(o => o.appendLine(s));
        },
        clear() {
          r(), n.then(s => s.clear());
        },
        replace(s) {
          r(), n.then(o => o.replace(s));
        },
        show(s, o) {
          r(), n.then(i => i.show(s, o));
        },
        hide() {
          r(), n.then(s => s.hide());
        },
        dispose() {
          a.dispose();
        }
      };
    }
    createExtHostLogOutputChannel(e, n, a, r) {
      const s = () => {
          if (r.isDisposed) throw new Error("Channel has been closed");
        },
        o = r.add(new w());
      function i(m) {
        n = m, o.fire(m);
      }
      a.then(m => {
        m.logLevel !== n && i(m.logLevel), Mm(r, m.onDidChangeLogLevel(d => i(d)));
      });
      const l = this.proxy;
      return {
        ...this.createExtHostOutputChannel(e, a, r),
        get logLevel() {
          return n;
        },
        onDidChangeLogLevel: o.event,
        trace(m, ...d) {
          s(), a.then(u => u.trace(m, ...d));
        },
        debug(m, ...d) {
          s(), a.then(u => u.debug(m, ...d));
        },
        info(m, ...d) {
          s(), a.then(u => u.info(m, ...d));
        },
        warn(m, ...d) {
          s(), a.then(u => u.warn(m, ...d));
        },
        error(m, ...d) {
          s(), a.then(u => u.error(m, ...d));
        }
      };
    }
  };
qD = J([L(0, ze), L(1, Ea), L(2, RT), L(3, Hd), L(4, Zc), L(5, en)], qD);
var _W = _e("IExtHostOutputService");
T();
var Xi = class {
  constructor(e, n) {
    this._logService = n, this._provider = new Map(), this._proxy = e.getProxy(Te.MainThreadDecorations);
  }
  registerFileDecorationProvider(e, n) {
    const a = Xi._handlePool++;
    this._provider.set(a, {
      provider: e,
      extensionDescription: n
    }), this._proxy.$registerDecorationProvider(a, n.identifier.value);
    const r = e.onDidChangeFileDecorations && e.onDidChangeFileDecorations(s => {
      if (!s) {
        this._proxy.$onDidChange(a, null);
        return;
      }
      const o = As(s);
      if (o.length <= Xi._maxEventSize) {
        this._proxy.$onDidChange(a, o);
        return;
      }
      this._logService.warn("[Decorations] CAPPING events from decorations provider", n.identifier.value, o.length);
      const i = o.map(d => ({
          uri: d,
          rank: zve(d.path, "/")
        })),
        l = nve(i, (d, u) => d.rank - u.rank || wl(d.uri.path, u.uri.path)),
        m = [];
      e: for (const d of l) {
        let u;
        for (const p of d) {
          const _ = Et(p.uri.path);
          if (u !== _ && (u = _, m.push(p.uri) >= Xi._maxEventSize)) break e;
        }
      }
      this._proxy.$onDidChange(a, m);
    });
    return new Xe(() => {
      r?.dispose(), this._proxy.$unregisterDecorationProvider(a), this._provider.delete(a);
    });
  }
  async $provideDecorations(e, n, a) {
    if (!this._provider.has(e)) return Object.create(null);
    const r = Object.create(null),
      {
        provider: s,
        extensionDescription: o
      } = this._provider.get(e);
    return await Promise.all(n.map(async i => {
      try {
        const {
            uri: l,
            id: m
          } = i,
          d = await Promise.resolve(s.provideFileDecoration(A.revive(l), a));
        if (!d) return;
        try {
          DO.validate(d), d.badge && typeof d.badge != "string" && Q(o, "codiconDecoration"), r[m] = [d.propagate, d.tooltip, d.badge, d.color];
        } catch (u) {
          this._logService.warn(`INVALID decoration from extension '${o.identifier.value}': ${u}`);
        }
      } catch (l) {
        this._logService.error(l);
      }
    })), r;
  }
};
Xi._handlePool = 0, Xi._maxEventSize = 250, Xi = J([L(0, ze), L(1, en)], Xi);
var TW = _e("IExtHostDecorations");
T(), T();
var PT = _e("IExtHostApiDeprecationService"),
  HD = class {
    constructor(e) {
      this._extHostLogService = e, this._reportedUsages = new Set();
    }
    report(e, n, a) {
      const r = this.getUsageKey(e, n);
      this._reportedUsages.has(r) || (this._reportedUsages.add(r), n.isUnderDevelopment && this._extHostLogService.warn(`[Deprecation Warning] '${e}' is deprecated. ${a}`));
    }
    getUsageKey(e, n) {
      return `${e}-${n.identifier.value}`;
    }
  };
HD = J([L(0, en)], HD);
var tvt = Object.freeze(new class {
  report(e, n, a) {}
}());
T(), T(), T(), T();
var VD = _e("productService"),
  k2e = "vscode://schemas/vscode-product";
T();