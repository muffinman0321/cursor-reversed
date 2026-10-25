var Node3 = class {
    constructor(e, a) {
      this.key = e, this.data = a, this.incoming = new Map(), this.outgoing = new Map();
    }
  },
  Graph = class {
    constructor(e) {
      this._hashFn = e, this._nodes = new Map();
    }
    roots() {
      const e = [];
      for (const a of this._nodes.values()) a.outgoing.size === 0 && e.push(a);
      return e;
    }
    insertEdge(e, a) {
      const n = this.lookupOrInsertNode(e),
        t = this.lookupOrInsertNode(a);
      n.outgoing.set(t.key, t), t.incoming.set(n.key, n);
    }
    removeNode(e) {
      const a = this._hashFn(e);
      this._nodes.delete(a);
      for (const n of this._nodes.values()) n.outgoing.delete(a), n.incoming.delete(a);
    }
    lookupOrInsertNode(e) {
      const a = this._hashFn(e);
      let n = this._nodes.get(a);
      return n || (n = new Node3(a, e), this._nodes.set(a, n)), n;
    }
    lookup(e) {
      return this._nodes.get(this._hashFn(e));
    }
    isEmpty() {
      return this._nodes.size === 0;
    }
    toString() {
      const e = [];
      for (const [a, n] of this._nodes) e.push(`${a}
	(-> incoming)[${[...n.incoming.keys()].join(", ")}]
	(outgoing ->)[${[...n.outgoing.keys()].join(",")}]
`);
      return e.join(`
`);
    }
    findCycleSlow() {
      for (const [e, a] of this._nodes) {
        const n = new Set([e]),
          t = this._findCycle(a, n);
        if (t) return t;
      }
    }
    _findCycle(e, a) {
      for (const [n, t] of e.outgoing) {
        if (a.has(n)) return [...a, n].join(" -> ");
        a.add(n);
        const s = this._findCycle(t, a);
        if (s) return s;
        a.delete(n);
      }
    }
  },
  LazyIdleValue = class {
    constructor(e) {
      this._lazy = new Lazy(e);
    }
    get value() {
      return this._lazy.value;
    }
    get isInitialized() {
      return this._lazy.hasValue;
    }
    dispose() {}
  },
  _enableAllTracing = !1,
  CyclicDependencyError = class extends Error {
    constructor(e, a) {
      super("cyclic dependency between services"), this.message = `REASON: ${a}
` + (e.findCycleSlow() ?? `UNABLE to detect cycle, dumping graph: 
${e.toString()}`);
    }
  },
  InstantiationService = class ft {
    constructor(a = new ServiceCollection(), n = !1, t, s = _enableAllTracing, r = !1, o) {
      this._services = a, this._strict = n, this._parent = t, this._enableTracing = s, this._enableLazyInstantiation = r, this._label = o, this._isDisposed = !1, this._servicesToMaybeDispose = new Set(), this._children = new Set(), this._activeInstantiations = new Set(), this._services.set(IInstantiationService, this), this._globalGraph = s ? t?._globalGraph ?? new Graph(i => i) : void 0;
    }
    dispose() {
      if (!this._isDisposed) {
        this._isDisposed = !0, this._disposedAt = new Error("InstantiationService disposed here");
        for (const a of [...this._children]) try {
          a.dispose();
        } catch (n) {
          onUnexpectedError(n);
        }
        this._children.clear();
        for (const a of this._servicesToMaybeDispose) if (isDisposable(a)) try {
          a.dispose();
        } catch (n) {
          onUnexpectedError(n);
        }
        this._servicesToMaybeDispose.clear();
      }
    }
    _throwIfDisposed() {
      if (this._isDisposed) {
        const a = this._findLabel();
        let n = a ? `InstantiationService has been disposed (${a})` : "InstantiationService has been disposed";
        throw this._disposedAt?.stack && (n += `
--- disposed at: ---
${this._disposedAt.stack}
---`), new Error(n);
      }
    }
    _findLabel() {
      return this._label ?? this._parent?._findLabel();
    }
    createChild(a, n) {
      this._throwIfDisposed();
      const t = this,
        s = new class extends ft {
          dispose() {
            t._children.delete(s), super.dispose();
          }
        }(a, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
      return this._children.add(s), n?.add(s), s;
    }
    invokeFunction(a, ...n) {
      this._throwIfDisposed();
      const t = Trace.traceInvocation(this._enableTracing, a);
      let s = !1;
      try {
        return a({
          get: o => {
            if (s) throw illegalState("service accessor is only valid during the invocation of its target method");
            const i = this._getOrCreateServiceInstance(o, t);
            if (!i) throw new Error(`[invokeFunction] unknown service '${o}'`);
            return i;
          }
        }, ...n);
      } finally {
        s = !0, t.stop();
      }
    }
    createInstance(a, ...n) {
      this._throwIfDisposed();
      let t, s;
      return a instanceof SyncDescriptor ? (t = Trace.traceCreation(this._enableTracing, a.ctor), s = this._createInstance(a.ctor, a.staticArguments.concat(n), t)) : (t = Trace.traceCreation(this._enableTracing, a), s = this._createInstance(a, n, t)), t.stop(), s;
    }
    _createInstance(a, n = [], t) {
      const s = _util.getServiceDependencies(a).sort((i, l) => i.index - l.index),
        r = [];
      for (const i of s) {
        const l = this._getOrCreateServiceInstance(i.id, t);
        l || this._throwIfStrict(`[createInstance] ${a.name} depends on UNKNOWN service ${i.id}.`, !1), r.push(l);
      }
      const o = s.length > 0 ? s[0].index : n.length;
      if (n.length !== o) {
        console.trace(`[createInstance] First service dependency of ${a.name} at position ${o + 1} conflicts with ${n.length} static arguments`);
        const i = o - n.length;
        i > 0 ? n = n.concat(new Array(i)) : n = n.slice(0, o);
      }
      return Reflect.construct(a, n.concat(r));
    }
    _setCreatedServiceInstance(a, n) {
      if (this._services.get(a) instanceof SyncDescriptor) this._services.set(a, n);else if (this._parent) this._parent._setCreatedServiceInstance(a, n);else throw new Error("illegalState - setting UNKNOWN service instance");
    }
    _getServiceInstanceOrDescriptor(a) {
      const n = this._services.get(a);
      return !n && this._parent ? this._parent._getServiceInstanceOrDescriptor(a) : n;
    }
    _getOrCreateServiceInstance(a, n) {
      this._globalGraph && this._globalGraphImplicitDependency && this._globalGraph.insertEdge(this._globalGraphImplicitDependency, String(a));
      const t = this._getServiceInstanceOrDescriptor(a);
      return t instanceof SyncDescriptor ? this._safeCreateAndCacheServiceInstance(a, t, n.branch(a, !0)) : (n.branch(a, !1), t);
    }
    _safeCreateAndCacheServiceInstance(a, n, t) {
      if (this._activeInstantiations.has(a)) throw new Error(`illegal state - RECURSIVELY instantiating service '${a}'`);
      this._activeInstantiations.add(a);
      try {
        return this._createAndCacheServiceInstance(a, n, t);
      } finally {
        this._activeInstantiations.delete(a);
      }
    }
    _createAndCacheServiceInstance(a, n, t) {
      const s = new Graph(l => l.id.toString());
      let r = 0;
      const o = [{
          id: a,
          desc: n,
          _trace: t
        }],
        i = new Set();
      for (; o.length;) {
        const l = o.pop();
        if (!i.has(String(l.id))) {
          if (i.add(String(l.id)), s.lookupOrInsertNode(l), r++ > 1e4) throw new CyclicDependencyError(s, "cycle count more than 1000");
          for (const m of _util.getServiceDependencies(l.desc.ctor)) {
            const d = this._getServiceInstanceOrDescriptor(m.id);
            if (d || this._throwIfStrict(`[createInstance] ${a} depends on ${m.id} which is NOT registered.`, !0), this._globalGraph?.insertEdge(String(l.id), String(m.id)), d instanceof SyncDescriptor) {
              const c = {
                id: m.id,
                desc: d,
                _trace: l._trace.branch(m.id, !0)
              };
              s.insertEdge(l, c), o.push(c);
            }
          }
        }
      }
      for (;;) {
        const l = s.roots();
        if (l.length === 0) {
          if (!s.isEmpty()) throw new CyclicDependencyError(s, "no more roots but still nodes in the graph");
          break;
        }
        for (const {
          data: m
        } of l) {
          if (this._getServiceInstanceOrDescriptor(m.id) instanceof SyncDescriptor) {
            const c = this._createServiceInstanceWithOwner(m.id, m.desc.ctor, m.desc.staticArguments, m.desc.supportsDelayedInstantiation, m.desc.supportsLazyInstantiation, m._trace);
            this._setCreatedServiceInstance(m.id, c);
          }
          s.removeNode(m);
        }
      }
      return this._getServiceInstanceOrDescriptor(a);
    }
    _createServiceInstanceWithOwner(a, n, t = [], s, r, o) {
      if (this._services.get(a) instanceof SyncDescriptor) return this._createServiceInstance(a, n, t, s, r, o, this._servicesToMaybeDispose);
      if (this._parent) return this._parent._createServiceInstanceWithOwner(a, n, t, s, r, o);
      throw new Error(`illegalState - creating UNKNOWN service instance ${n.name}`);
    }
    _createServiceInstance(a, n, t = [], s, r, o, i) {
      if (s) {
        const l = new ft(void 0, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
        l._globalGraphImplicitDependency = String(a);
        const m = new Map(),
          d = r && this._enableLazyInstantiation,
          c = () => {
            if (this._isDisposed) {
              m.clear();
              return;
            }
            const _ = l._createInstance(n, t, o);
            if (this._isDisposed) {
              if (isDisposable(_)) try {
                _.dispose();
              } catch (T) {
                onUnexpectedError(T);
              }
              m.clear();
              return;
            }
            for (const [T, v] of m) {
              const g = _[T];
              if (typeof g == "function") for (const h of v) h.disposable = g.apply(_, h.listener);
            }
            return m.clear(), i.add(_), _;
          },
          u = d ? new LazyIdleValue(c) : new GlobalIdleValue(c);
        return i.add(u), new Proxy(Object.create(null), {
          get(_, T) {
            if (!u.isInitialized && typeof T == "string" && (T.startsWith("onDid") || T.startsWith("onWill"))) {
              let h = m.get(T);
              return h || (h = new LinkedList(), m.set(T, h)), (y, A, C) => {
                if (u.isInitialized) {
                  const M = u.value;
                  return M ? M[T](y, A, C) : Event2.None(y, A, C);
                } else {
                  const M = {
                      listener: [y, A, C],
                      disposable: void 0
                    },
                    b = h.push(M);
                  return toDisposable(() => {
                    b(), M.disposable?.dispose();
                  });
                }
              };
            }
            if (T in _) return _[T];
            const v = u.value;
            if (!v) return;
            let g = v[T];
            return typeof g != "function" || (g = g.bind(v), _[T] = g), g;
          },
          set(_, T, v) {
            const g = u.value;
            return g && (g[T] = v), !0;
          },
          getPrototypeOf(_) {
            return n.prototype;
          }
        });
      } else {
        const l = this._createInstance(n, t, o);
        return i.add(l), l;
      }
    }
    _throwIfStrict(a, n) {
      if (n && console.warn(a), this._strict) throw new Error(a);
    }
  },
  _Trace = class Ue {
    constructor(a, n) {
      this.type = a, this.name = n, this._start = Date.now(), this._dep = [];
    }
    static traceInvocation(a, n) {
      return a ? new Ue(2, n.name || new Error().stack.split(`
`).slice(3, 4).join(`
`)) : Ue._None;
    }
    static traceCreation(a, n) {
      return a ? new Ue(1, n.name) : Ue._None;
    }
    branch(a, n) {
      const t = new Ue(3, a.toString());
      return this._dep.push([a, n, t]), t;
    }
    stop() {
      const a = Date.now() - this._start;
      Ue._totals += a;
      let n = !1;
      function t(r, o) {
        const i = [],
          l = new Array(r + 1).join("	");
        for (const [m, d, c] of o._dep) if (d && c) {
          n = !0, i.push(`${l}CREATES -> ${m}`);
          const u = t(r + 1, c);
          u && i.push(u);
        } else i.push(`${l}uses -> ${m}`);
        return i.join(`
`);
      }
      const s = [`${this.type === 1 ? "CREATE" : "CALL"} ${this.name}`, `${t(1, this)}`, `DONE, took ${a.toFixed(2)}ms (grand total ${Ue._totals.toFixed(2)}ms)`];
      (a > 2 || n) && Ue.all.add(s.join(`
`));
    }
  };
_Trace.all = new Set(), _Trace._None = new class extends _Trace {
  constructor() {
    super(0, null);
  }
  stop() {}
  branch() {
    return this;
  }
}(), _Trace._totals = 0;
var Trace = _Trace,
  ErrorHandler2 = class {
    static async installEarlyHandler(e) {
      Error.stackTraceLimit = 100;
      const a = e.get(ILogService),
        t = e.get(IExtHostRpcService).getProxy(MainContext.MainThreadErrors);
      setUnexpectedErrorHandler(s => {
        a.error(s);
        const r = transformErrorForSerialization(s);
        t.$onUnexpectedError(r);
      });
    }
    static async installFullHandler(e) {
      const a = e.get(ILogService),
        n = e.get(IExtHostRpcService),
        t = e.get(IExtHostExtensionService),
        s = e.get(IExtHostTelemetry),
        r = n.getProxy(MainContext.MainThreadExtensionService),
        o = n.getProxy(MainContext.MainThreadErrors),
        i = await t.getExtensionPathIndex(),
        l = new WeakMap();
      function m(u, _) {
        if (l.has(u)) return l.get(u).stack;
        let T = "",
          v,
          g;
        for (const S of _) T += `
	at ${S.toString()}`, g = S.getFileName(), !v && g && (v = i.findSubstr(URI.file(g)));
        const h = `${u.name || "Error"}: ${u.message || ""}${T}`;
        return l.set(u, {
          extensionIdentifier: v?.identifier,
          stack: h
        }), h;
      }
      const d = Symbol("prepareStackTrace wrapped");
      let c = m;
      Object.defineProperty(Error, "prepareStackTrace", {
        configurable: !1,
        get() {
          return c;
        },
        set(u) {
          if (u === m || !u || u[d]) {
            c = u || m;
            return;
          }
          c = function (_, T) {
            return m(_, T), u.call(Error, _, T);
          }, Object.assign(c, {
            [d]: !0
          });
        }
      }), setUnexpectedErrorHandler(u => {
        a.error(u);
        const _ = transformErrorForSerialization(u);
        let T;
        if (u instanceof ExtensionError ? T = u.extension : T = l.get(u)?.extensionIdentifier, T) {
          r.$onExtensionRuntimeError(T, _);
          const v = s.onExtensionError(T, u);
          a.trace("forwarded error to extension?", v, T);
        }
      }), errorHandler.addListener(u => {
        o.$onUnexpectedError(u);
      });
    }
  },
  ExtensionHostMain = class ps {
    constructor(a, n, t, s, r) {
      this._hostUtils = t, this._rpcProtocol = new RPCProtocol(a, null, s), n = ps._transform(n, this._rpcProtocol);
      const o = new ServiceCollection(...getSingletonServiceDescriptors());
      n.environment.isGlass && (o.set(IExtHostEditorTabs, new SyncDescriptor(GlassExtHostEditorTabs)), o.set(IExtHostDebugService, new SyncDescriptor(GlassExtHostDebugService))), o.set(IExtHostInitDataService, {
        _serviceBrand: void 0,
        ...n,
        messagePorts: r
      }), o.set(IExtHostRpcService, new ExtHostRpcService(this._rpcProtocol)), o.set(IURITransformerService, new URITransformerService(s)), o.set(IHostUtils, t);
      const i = new InstantiationService(o, !0);
      i.invokeFunction(ErrorHandler2.installEarlyHandler), this._logService = i.invokeFunction(l => l.get(ILogService)), mark("code/extHost/didCreateServices"), this._hostUtils.pid ? this._logService.info(`Extension host with pid ${this._hostUtils.pid} started`) : this._logService.info("Extension host started"), this._logService.trace("initData", n), this._extensionService = i.invokeFunction(l => l.get(IExtHostExtensionService)), this._extensionService.initialize(), i.invokeFunction(ErrorHandler2.installFullHandler);
    }
    async asBrowserUri(a) {
      const n = this._rpcProtocol.getProxy(MainContext.MainThreadExtensionService);
      return URI.revive(await n.$asBrowserUri(a));
    }
    terminate(a) {
      this._extensionService.terminate(a);
    }
    static _transform(a, n) {
      a.extensions.allExtensions.forEach(s => {
        s.extensionLocation = URI.revive(n.transformIncomingURIs(s.extensionLocation));
      }), a.environment.appRoot = URI.revive(n.transformIncomingURIs(a.environment.appRoot));
      const t = a.environment.extensionDevelopmentLocationURI;
      return t && (a.environment.extensionDevelopmentLocationURI = t.map(s => URI.revive(n.transformIncomingURIs(s)))), a.environment.extensionTestsLocationURI = URI.revive(n.transformIncomingURIs(a.environment.extensionTestsLocationURI)), a.environment.globalStorageHome = URI.revive(n.transformIncomingURIs(a.environment.globalStorageHome)), a.environment.workspaceStorageHome = URI.revive(n.transformIncomingURIs(a.environment.workspaceStorageHome)), a.nlsBaseUrl = URI.revive(n.transformIncomingURIs(a.nlsBaseUrl)), a.logsLocation = URI.revive(n.transformIncomingURIs(a.logsLocation)), a.workspace = n.transformIncomingURIs(a.workspace), a;
    }
  },
  _bootstrapFnSource = (function (a) {
    const n = t => {
      globalThis.removeEventListener("message", n);
      const s = t.data;
      Object.defineProperties(globalThis, {
        postMessage: {
          value(r, o) {
            s.postMessage(r, o);
          }
        },
        onmessage: {
          get() {
            return s.onmessage;
          },
          set(r) {
            s.onmessage = r;
          }
        }
      }), s.addEventListener("message", r => {
        globalThis.dispatchEvent(new MessageEvent("message", {
          data: r.data,
          ports: r.ports ? [...r.ports] : void 0
        }));
      }), s.start(), globalThis.Worker = class {
        constructor() {
          throw new TypeError("Nested workers from within nested worker are NOT supported.");
        }
      }, importScripts(a);
    };
    globalThis.addEventListener("message", n);
  }).toString(),
  NestedWorker = class extends EventTarget {
    constructor(e, a, n) {
      super(), this.onmessage = null, this.onmessageerror = null, this.onerror = null;
      const t = `((${_bootstrapFnSource})('${a}'))`,
        s = new Blob([t], {
          type: "application/javascript"
        }),
        r = URL.createObjectURL(s),
        o = new MessageChannel(),
        i = r,
        l = {
          type: "_newWorker",
          id: i,
          port: o.port2,
          url: r,
          options: n
        };
      e(l, [o.port2]), this.postMessage = o.port1.postMessage.bind(o.port1), this.terminate = () => {
        e({
          type: "_terminateWorker",
          id: i
        }), URL.revokeObjectURL(r), o.port1.close(), o.port2.close();
      }, Object.defineProperties(this, {
        onmessage: {
          get() {
            return o.port1.onmessage;
          },
          set(m) {
            o.port1.onmessage = m;
          }
        },
        onmessageerror: {
          get() {
            return o.port1.onmessageerror;
          },
          set(m) {
            o.port1.onmessageerror = m;
          }
        }
      }), o.port1.addEventListener("messageerror", m => {
        const d = new MessageEvent("messageerror", {
          data: m.data
        });
        this.dispatchEvent(d);
      }), o.port1.addEventListener("message", m => {
        const d = new MessageEvent("message", {
          data: m.data
        });
        this.dispatchEvent(d);
      }), o.port1.start();
    }
  },
  CONTEXT_IN_OUTPUT = new RawContextKey("inOutput", !1),
  CONTEXT_ACTIVE_FILE_OUTPUT = new RawContextKey("activeLogOutput", !1),
  CONTEXT_ACTIVE_LOG_FILE_OUTPUT = new RawContextKey("activeLogOutput.isLog", !1),
  CONTEXT_ACTIVE_OUTPUT_LEVEL_SETTABLE = new RawContextKey("activeLogOutput.levelSettable", !1),
  CONTEXT_ACTIVE_OUTPUT_LEVEL = new RawContextKey("activeLogOutput.level", ""),
  CONTEXT_ACTIVE_OUTPUT_LEVEL_IS_DEFAULT = new RawContextKey("activeLogOutput.levelIsDefault", !1),
  CONTEXT_OUTPUT_SCROLL_LOCK = new RawContextKey("outputView.scrollLock", !1),
  ACTIVE_OUTPUT_CHANNEL_CONTEXT = new RawContextKey("activeOutputChannel", ""),
  SHOW_TRACE_FILTER_CONTEXT = new RawContextKey("output.filter.trace", !0),
  SHOW_DEBUG_FILTER_CONTEXT = new RawContextKey("output.filter.debug", !0),
  SHOW_INFO_FILTER_CONTEXT = new RawContextKey("output.filter.info", !0),
  SHOW_WARNING_FILTER_CONTEXT = new RawContextKey("output.filter.warning", !0),
  SHOW_ERROR_FILTER_CONTEXT = new RawContextKey("output.filter.error", !0),
  OUTPUT_FILTER_FOCUS_CONTEXT = new RawContextKey("outputFilterFocus", !1),
  HIDE_CATEGORY_FILTER_CONTEXT = new RawContextKey("output.filter.categories", ""),
  IOutputService = createDecorator("outputService"),
  OutputChannelUpdateMode = (e => (e[e.Append = 1] = "Append", e[e.Replace = 2] = "Replace", e[e.Clear = 3] = "Clear", e))(OutputChannelUpdateMode || {}),
  Extensions3 = {
    OutputChannels: "workbench.contributions.outputChannels"
  };
function sanitizeOutputChannelName(e) {
  return e.replace(/[\\/:\*\?"<>\|]/g, "");
}
function toWorkspaceScopedLogFileName(e, a) {
  return a ? `${e}.workspaceId-${a}` : e;
}
function getExtensionLogChannelFileUri(e, a, n, t) {
  const s = toWorkspaceScopedLogFileName(sanitizeOutputChannelName(a), n),
    r = t ? `${s}.${t}` : s;
  return joinPath(e, `${r}.log`);
}
function isMultiSourceOutputChannelDescriptor(e) {
  return Array.isArray(e.source);
}
var OutputChannelRegistry = class extends Disposable {
  constructor() {
    super(...arguments), this.channels = new Map(), this._onDidRegisterChannel = this._register(new Emitter()), this.onDidRegisterChannel = this._onDidRegisterChannel.event, this._onDidRemoveChannel = this._register(new Emitter()), this.onDidRemoveChannel = this._onDidRemoveChannel.event, this._onDidUpdateChannelFiles = this._register(new Emitter()), this.onDidUpdateChannelSources = this._onDidUpdateChannelFiles.event;
  }
  registerChannel(e) {
    this.channels.has(e.id) || (this.channels.set(e.id, e), this._onDidRegisterChannel.fire(e.id));
  }
  replaceOrRegisterChannel(e) {
    const a = this.channels.get(e.id);
    a && !isMultiSourceOutputChannelDescriptor(a) && (this.channels.delete(e.id), this._onDidRemoveChannel.fire(a)), this.registerChannel(e);
  }
  getChannels() {
    const e = [];
    return this.channels.forEach(a => e.push(a)), e;
  }
  getChannel(e) {
    return this.channels.get(e);
  }
  updateChannelSources(e, a) {
    const n = this.channels.get(e);
    n && isMultiSourceOutputChannelDescriptor(n) && (n.source = a, this._onDidUpdateChannelFiles.fire(n));
  }
  removeChannel(e) {
    const a = this.channels.get(e);
    a && (this.channels.delete(e), this._onDidRemoveChannel.fire(a));
  }
};
Registry.add(Extensions3.OutputChannels, new OutputChannelRegistry());
function addToChannelStore(e, a) {
  return e.isDisposed ? a.dispose() : e.add(a), a;
}
var ExtHostOutputChannel = class extends AbstractMessageLogger {
    constructor(e, a, n, t, s) {
      super(), this.id = e, this.name = a, this.logger = n, this.proxy = t, this.extension = s, this.offset = 0, this.visible = !1, this.setLevel(n.getLevel()), this._register(n.onDidChangeLogLevel(r => this.setLevel(r))), this._register(toDisposable(() => this.proxy.$dispose(this.id)));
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
      this.logger.flush(), this.proxy.$update(this.id, OutputChannelUpdateMode.Clear, e);
    }
    replace(e) {
      const a = this.offset;
      this.info(e), this.proxy.$update(this.id, OutputChannelUpdateMode.Replace, a), this.visible && this.logger.flush();
    }
    show(e, a) {
      this.logger.flush(), this.proxy.$reveal(this.id, !!(typeof e == "boolean" ? e : a));
    }
    hide() {
      this.proxy.$close(this.id);
    }
    log(e, a) {
      this.offset += VSBuffer.fromString(a).byteLength, log2(this.logger, e, a), this.visible && (this.logger.flush(), this.proxy.$update(this.id, OutputChannelUpdateMode.Append));
    }
  },
  ExtHostLogOutputChannel = class extends ExtHostOutputChannel {
    appendLine(e) {
      this.append(e);
    }
  },
  ExtHostOutputService = class {
    constructor(e, a, n, t, s, r) {
      this.initData = a, this.extHostFileSystem = n, this.extHostFileSystemInfo = t, this.loggerService = s, this.logService = r, this.extensionLogDirectoryPromise = new Map(), this.namePool = 1, this.channels = new Map(), this.visibleChannelId = null, this.proxy = e.getProxy(MainContext.MainThreadOutputService);
      const o = toLocalISOString(new Date()).replace(/-|:|\.\d+Z$/g, "");
      this.extHostInstanceId = `${o}_${generateUuid().slice(0, 8)}`, this.outputsLocation = this.extHostFileSystemInfo.extUri.joinPath(a.logsLocation, `output_logging_${this.extHostInstanceId}`);
    }
    $setVisibleChannel(e) {
      this.visibleChannelId = e;
      for (const [a, n] of this.channels) n.visible = a === this.visibleChannelId;
    }
    createOutputChannel(e, a, n) {
      if (e = e.trim(), !e) throw new Error("illegal argument `name`. must not be falsy");
      const t = typeof a == "object" && a.log,
        s = isString(a) ? a : void 0;
      if (isString(s) && !s.trim()) throw new Error("illegal argument `languageId`. must not be empty");
      let r;
      const o = this.initData.environment.extensionLogLevel?.find(([m]) => ExtensionIdentifier.equals(n.identifier, m))?.[1];
      o && (r = parseLogLevel(o));
      const i = new DisposableStore(),
        l = t ? this.doCreateLogOutputChannel(e, r, n, this.initData.workspace?.id, i) : this.doCreateOutputChannel(e, s, n, i);
      return l.then(m => {
        this.channels.set(m.id, m), m.visible = m.id === this.visibleChannelId, addToChannelStore(i, toDisposable(() => this.channels.delete(m.id)));
      }), t ? this.createExtHostLogOutputChannel(e, r ?? this.logService.getLevel(), l, i) : this.createExtHostOutputChannel(e, l, i);
    }
    async doCreateOutputChannel(e, a, n, t) {
      this.outputDirectoryPromise || (this.outputDirectoryPromise = this.extHostFileSystem.value.createDirectory(this.outputsLocation).then(() => this.outputsLocation));
      const s = await this.outputDirectoryPromise,
        r = this.extHostFileSystemInfo.extUri.joinPath(s, `${this.namePool++}-${sanitizeOutputChannelName(e)}.log`),
        o = addToChannelStore(t, this.loggerService.createLogger(r, {
          logLevel: "always",
          donotRotate: !0,
          donotUseFormatters: !0,
          hidden: !0
        })),
        i = await this.proxy.$register(e, r, a, n.identifier.value);
      return addToChannelStore(t, toDisposable(() => this.loggerService.deregisterLogger(r))), new ExtHostOutputChannel(i, e, o, this.proxy, n);
    }
    async doCreateLogOutputChannel(e, a, n, t, s) {
      const r = await this.createExtensionLogDirectory(n),
        o = !!this.initData.environment.isGlass,
        i = getExtensionLogChannelFileUri(r, e, o ? t : void 0, o ? this.extHostInstanceId : void 0),
        l = `${n.identifier.value}.${sanitizeOutputChannelName(e)}`,
        m = addToChannelStore(s, this.loggerService.createLogger(i, {
          id: l,
          name: e,
          logLevel: a,
          extensionId: n.identifier.value,
          workspaceId: t
        }));
      return addToChannelStore(s, toDisposable(() => this.loggerService.deregisterLogger(i))), new ExtHostLogOutputChannel(l, e, m, this.proxy, n);
    }
    createExtensionLogDirectory(e) {
      let a = this.extensionLogDirectoryPromise.get(e.identifier.value);
      if (!a) {
        const n = this.extHostFileSystemInfo.extUri.joinPath(this.initData.logsLocation, e.identifier.value);
        this.extensionLogDirectoryPromise.set(e.identifier.value, a = (async () => {
          try {
            await this.extHostFileSystem.value.createDirectory(n);
          } catch (t) {
            if (toFileSystemProviderErrorCode(t) !== FileSystemProviderErrorCode.FileExists) throw t;
          }
          return n;
        })());
      }
      return a;
    }
    createExtHostOutputChannel(e, a, n) {
      const t = () => {
        if (n.isDisposed) throw new Error("Channel has been closed");
      };
      return a.then(s => addToChannelStore(n, s)), {
        get name() {
          return e;
        },
        append(s) {
          t(), a.then(r => r.append(s));
        },
        appendLine(s) {
          t(), a.then(r => r.appendLine(s));
        },
        clear() {
          t(), a.then(s => s.clear());
        },
        replace(s) {
          t(), a.then(r => r.replace(s));
        },
        show(s, r) {
          t(), a.then(o => o.show(s, r));
        },
        hide() {
          t(), a.then(s => s.hide());
        },
        dispose() {
          n.dispose();
        }
      };
    }
    createExtHostLogOutputChannel(e, a, n, t) {
      const s = () => {
          if (t.isDisposed) throw new Error("Channel has been closed");
        },
        r = t.add(new Emitter());
      function o(l) {
        a = l, r.fire(l);
      }
      n.then(l => {
        l.logLevel !== a && o(l.logLevel), addToChannelStore(t, l.onDidChangeLogLevel(m => o(m)));
      });
      const i = this.proxy;
      return {
        ...this.createExtHostOutputChannel(e, n, t),
        get logLevel() {
          return a;
        },
        onDidChangeLogLevel: r.event,
        trace(l, ...m) {
          s(), n.then(d => d.trace(l, ...m));
        },
        debug(l, ...m) {
          s(), n.then(d => d.debug(l, ...m));
        },
        info(l, ...m) {
          s(), n.then(d => d.info(l, ...m));
        },
        warn(l, ...m) {
          s(), n.then(d => d.warn(l, ...m));
        },
        error(l, ...m) {
          s(), n.then(d => d.error(l, ...m));
        }
      };
    }
  };
ExtHostOutputService = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostInitDataService), __param(2, IExtHostConsumerFileSystem), __param(3, IExtHostFileSystemInfo), __param(4, ILoggerService), __param(5, ILogService)], ExtHostOutputService);
var IExtHostOutputService = createDecorator("IExtHostOutputService"),
  ExtHostDecorations = class {
    constructor(e, a) {
      this._logService = a, this._provider = new Map(), this._proxy = e.getProxy(MainContext.MainThreadDecorations);
    }
    registerFileDecorationProvider(e, a) {
      const n = ExtHostDecorations._handlePool++;
      this._provider.set(n, {
        provider: e,
        extensionDescription: a
      }), this._proxy.$registerDecorationProvider(n, a.identifier.value);
      const t = e.onDidChangeFileDecorations && e.onDidChangeFileDecorations(s => {
        if (!s) {
          this._proxy.$onDidChange(n, null);
          return;
        }
        const r = asArray(s);
        if (r.length <= ExtHostDecorations._maxEventSize) {
          this._proxy.$onDidChange(n, r);
          return;
        }
        this._logService.warn("[Decorations] CAPPING events from decorations provider", a.identifier.value, r.length);
        const o = r.map(m => ({
            uri: m,
            rank: count(m.path, "/")
          })),
          i = groupBy(o, (m, d) => m.rank - d.rank || compare(m.uri.path, d.uri.path)),
          l = [];
        e: for (const m of i) {
          let d;
          for (const c of m) {
            const u = dirname(c.uri.path);
            if (d !== u && (d = u, l.push(c.uri) >= ExtHostDecorations._maxEventSize)) break e;
          }
        }
        this._proxy.$onDidChange(n, l);
      });
      return new Disposable2(() => {
        t?.dispose(), this._proxy.$unregisterDecorationProvider(n), this._provider.delete(n);
      });
    }
    async $provideDecorations(e, a, n) {
      if (!this._provider.has(e)) return Object.create(null);
      const t = Object.create(null),
        {
          provider: s,
          extensionDescription: r
        } = this._provider.get(e);
      return await Promise.all(a.map(async o => {
        try {
          const {
              uri: i,
              id: l
            } = o,
            m = await Promise.resolve(s.provideFileDecoration(URI.revive(i), n));
          if (!m) return;
          try {
            FileDecoration.validate(m), m.badge && typeof m.badge != "string" && checkProposedApiEnabled(r, "codiconDecoration"), t[l] = [m.propagate, m.tooltip, m.badge, m.color];
          } catch (d) {
            this._logService.warn(`INVALID decoration from extension '${r.identifier.value}': ${d}`);
          }
        } catch (i) {
          this._logService.error(i);
        }
      })), t;
    }
  };
ExtHostDecorations._handlePool = 0, ExtHostDecorations._maxEventSize = 250, ExtHostDecorations = __decorate([__param(0, IExtHostRpcService), __param(1, ILogService)], ExtHostDecorations);
var IExtHostDecorations = createDecorator("IExtHostDecorations"),
  IExtHostApiDeprecationService = createDecorator("IExtHostApiDeprecationService"),
  ExtHostApiDeprecationService = class {
    constructor(e) {
      this._extHostLogService = e, this._reportedUsages = new Set();
    }
    report(e, a, n) {
      const t = this.getUsageKey(e, a);
      this._reportedUsages.has(t) || (this._reportedUsages.add(t), a.isUnderDevelopment && this._extHostLogService.warn(`[Deprecation Warning] '${e}' is deprecated. ${n}`));
    }
    getUsageKey(e, a) {
      return `${e}-${a.identifier.value}`;
    }
  };
ExtHostApiDeprecationService = __decorate([__param(0, ILogService)], ExtHostApiDeprecationService);