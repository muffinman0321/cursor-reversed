var xo = class extends xe {
    constructor() {
      super(...arguments), this.level = qu, this._onDidChangeLogLevel = this._register(new j()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event;
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    setLevel(e) {
      this.level !== e && (this.level = e, this._onDidChangeLogLevel.fire(this.level));
    }
    getLevel() {
      return this.level;
    }
    checkLogLevel(e) {
      return iR(this.level, e);
    }
    canLog(e) {
      return this._store.isDisposed ? !1 : this.checkLogLevel(e);
    }
  },
  oR = class extends xo {
    constructor(e) {
      super(), this.logAlways = e;
    }
    checkLogLevel(e) {
      return this.logAlways || super.checkLogLevel(e);
    }
    trace(e, ...t) {
      this.canLog(1) && this.log(1, Sn([e, ...t], !0));
    }
    debug(e, ...t) {
      this.canLog(2) && this.log(2, Sn([e, ...t]));
    }
    info(e, ...t) {
      this.canLog(3) && this.log(3, Sn([e, ...t]));
    }
    warn(e, ...t) {
      this.canLog(4) && this.log(4, Sn([e, ...t]));
    }
    error(e, ...t) {
      if (this.canLog(5)) if (e instanceof Error) {
        const r = Array.prototype.slice.call(arguments);
        r[0] = e.stack, this.log(5, Sn(r));
      } else this.log(5, Sn([e, ...t]));
    }
    flush() {}
  },
  aR = class extends xo {
    constructor(e = qu, t = !0) {
      super(), this.useColors = t, this.setLevel(e);
    }
    trace(e, ...t) {
      this.canLog(1) && (this.useColors ? console.log("%cTRACE", "color: #888", e, ...t) : console.log(e, ...t));
    }
    debug(e, ...t) {
      this.canLog(2) && (this.useColors ? console.log("%cDEBUG", "background: #eee; color: #888", e, ...t) : console.log(e, ...t));
    }
    info(e, ...t) {
      this.canLog(3) && (this.useColors ? console.log("%c INFO", "color: #33f", e, ...t) : console.log(e, ...t));
    }
    warn(e, ...t) {
      this.canLog(4) && (this.useColors ? console.warn("%c WARN", "color: #993", e, ...t) : console.log(e, ...t));
    }
    error(e, ...t) {
      this.canLog(5) && (this.useColors ? console.error("%c  ERR", "color: #f33", e, ...t) : console.error(e, ...t));
    }
    flush() {}
  },
  cR = class extends xo {
    constructor(e, t = qu) {
      super(), this.adapter = e, this.setLevel(t);
    }
    trace(e, ...t) {
      this.canLog(1) && this.adapter.log(1, [this.extractMessage(e), ...t]);
    }
    debug(e, ...t) {
      this.canLog(2) && this.adapter.log(2, [this.extractMessage(e), ...t]);
    }
    info(e, ...t) {
      this.canLog(3) && this.adapter.log(3, [this.extractMessage(e), ...t]);
    }
    warn(e, ...t) {
      this.canLog(4) && this.adapter.log(4, [this.extractMessage(e), ...t]);
    }
    error(e, ...t) {
      this.canLog(5) && this.adapter.log(5, [this.extractMessage(e), ...t]);
    }
    extractMessage(e) {
      return typeof e == "string" ? e : co(e, this.canLog(1));
    }
    flush() {}
  },
  lR = class extends xo {
    constructor(e) {
      super(), this.loggers = e, e.length && this.setLevel(e[0].getLevel());
    }
    setLevel(e) {
      for (const t of this.loggers) t.setLevel(e);
      super.setLevel(e);
    }
    trace(e, ...t) {
      for (const r of this.loggers) r.trace(e, ...t);
    }
    debug(e, ...t) {
      for (const r of this.loggers) r.debug(e, ...t);
    }
    info(e, ...t) {
      for (const r of this.loggers) r.info(e, ...t);
    }
    warn(e, ...t) {
      for (const r of this.loggers) r.warn(e, ...t);
    }
    error(e, ...t) {
      for (const r of this.loggers) r.error(e, ...t);
    }
    flush() {
      for (const e of this.loggers) e.flush();
    }
    dispose() {
      for (const e of this.loggers) e.dispose();
      super.dispose();
    }
  },
  uR = class extends xe {
    constructor(e, t, r) {
      if (super(), this.logLevel = e, this.logsHome = t, this._loggers = new cu(), this._onDidChangeLoggers = this._register(new j()), this.onDidChangeLoggers = this._onDidChangeLoggers.event, this._onDidChangeLogLevel = this._register(new j()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event, this._onDidChangeVisibility = this._register(new j()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, r) for (const n of r) this._loggers.set(n.resource, {
        logger: void 0,
        info: n
      });
    }
    getLoggerEntry(e) {
      return ao(e) ? [...this._loggers.values()].find(t => t.info.id === e) : this._loggers.get(e);
    }
    getLogger(e) {
      return this.getLoggerEntry(e)?.logger;
    }
    createLogger(e, t) {
      const r = this.toResource(e),
        n = ao(e) ? e : t?.id ?? U3(r.toString()).toString(16);
      let s = this._loggers.get(r)?.logger;
      const i = t?.logLevel === "always" ? 1 : t?.logLevel;
      s || (s = this.doCreateLogger(r, i ?? this.getLogLevel(r) ?? this.logLevel, {
        ...t,
        id: n
      }));
      const o = {
        logger: s,
        info: {
          resource: r,
          id: n,
          logLevel: i,
          name: t?.name,
          hidden: t?.hidden,
          group: t?.group,
          extensionId: t?.extensionId,
          workspaceId: t?.workspaceId,
          when: t?.when
        }
      };
      return this.registerLogger(o.info), this._loggers.set(r, o), s;
    }
    toResource(e) {
      return ao(e) ? ut(this.logsHome, `${e}.log`) : e;
    }
    setLogLevel(e, t) {
      if (te.isUri(e)) {
        const r = e,
          n = t,
          s = this._loggers.get(r);
        s && n !== s.info.logLevel && (s.info.logLevel = n === this.logLevel ? void 0 : n, s.logger?.setLevel(n), this._loggers.set(s.info.resource, s), this._onDidChangeLogLevel.fire([r, n]));
      } else {
        this.logLevel = e;
        for (const [r, n] of this._loggers.entries()) this._loggers.get(r)?.info.logLevel === void 0 && n.logger?.setLevel(this.logLevel);
        this._onDidChangeLogLevel.fire(this.logLevel);
      }
    }
    setVisibility(e, t) {
      const r = this.getLoggerEntry(e);
      r && t !== !r.info.hidden && (r.info.hidden = !t, this._loggers.set(r.info.resource, r), this._onDidChangeVisibility.fire([r.info.resource, t]));
    }
    getLogLevel(e) {
      let t;
      return e && (t = this._loggers.get(e)?.info.logLevel), t ?? this.logLevel;
    }
    registerLogger(e) {
      const t = this._loggers.get(e.resource);
      t ? t.info.hidden !== e.hidden && this.setVisibility(e.resource, !e.hidden) : (this._loggers.set(e.resource, {
        info: e,
        logger: void 0
      }), this._onDidChangeLoggers.fire({
        added: [e],
        removed: []
      }));
    }
    deregisterLogger(e) {
      const t = this.toResource(e),
        r = this._loggers.get(t);
      r && (r.logger && r.logger.dispose(), this._loggers.delete(t), this._onDidChangeLoggers.fire({
        added: [],
        removed: [r.info]
      }));
    }
    *getRegisteredLoggers() {
      for (const e of this._loggers.values()) yield e.info;
    }
    getRegisteredLogger(e) {
      return this._loggers.get(e)?.info;
    }
    dispose() {
      this._loggers.forEach(e => e.logger?.dispose()), this._loggers.clear(), super.dispose();
    }
  };
function dR(e) {
  switch (e) {
    case 1:
      return "trace";
    case 2:
      return "debug";
    case 3:
      return "info";
    case 4:
      return "warn";
    case 5:
      return "error";
    case 0:
      return "off";
  }
}
var Wx = new nR("logLevel", dR(3));
h();
var hR = class extends xe {
  get vscodeService() {
    return this;
  }
  get isDisposed() {
    return this._store.isDisposed;
  }
  constructor(e, t = []) {
    super(), this.logger = new lR([e, ...t]), e.isDisposed || this._register(e.onDidChangeLogLevel(r => this.setLevel(r)));
  }
  get onDidChangeLogLevel() {
    return this.logger.onDidChangeLogLevel;
  }
  setLevel(e) {
    this.logger.setLevel(e);
  }
  getLevel() {
    return this.logger.getLevel();
  }
  trace(e, ...t) {
    this.logger.trace(e, ...t);
  }
  debug(e, ...t) {
    this.logger.debug(e, ...t);
  }
  info(e, ...t) {
    this.logger.info(e, ...t);
  }
  warn(e, ...t) {
    this.logger.warn(e, ...t);
  }
  error(e, ...t) {
    this.logger.error(e, ...t);
  }
  flush() {
    this.logger.flush();
  }
};
h();
var fR = class extends uR {
    constructor(e, t, r, n, s) {
      super(t, r, n), this.windowId = e, this.channel = s, this._register(s.listen("onDidChangeLogLevel", e)(i => {
        sR(i) ? super.setLogLevel(i) : super.setLogLevel(te.revive(i[0]), i[1]);
      })), this._register(s.listen("onDidChangeVisibility", e)(([i, o]) => super.setVisibility(te.revive(i), o))), this._register(s.listen("onDidChangeLoggers", e)(({
        added: i,
        removed: o
      }) => {
        for (const a of i) super.registerLogger({
          ...a,
          resource: te.revive(a.resource)
        });
        for (const a of o) super.deregisterLogger(a.resource);
      }));
    }
    createConsoleMainLogger() {
      return new cR({
        log: (e, t) => {
          this.channel.call("consoleLog", [e, t]);
        }
      });
    }
    registerLogger(e) {
      super.registerLogger(e), this.channel.call("registerLogger", [e, this.windowId]);
    }
    deregisterLogger(e) {
      const t = this.toResource(e);
      super.deregisterLogger(t), this.channel.call("deregisterLogger", [t, this.windowId]);
    }
    setLogLevel(e, t) {
      super.setLogLevel(e, t), this.channel.call("setLogLevel", [e, t]);
    }
    setVisibility(e, t) {
      super.setVisibility(e, t), this.channel.call("setVisibility", [this.toResource(e), t]);
    }
    doCreateLogger(e, t, r) {
      return new pR(this.channel, e, t, r, this.windowId);
    }
    static setLogLevel(e, t, r) {
      return e.call("setLogLevel", [t, r]);
    }
  },
  xv = class ti extends oR {
    constructor(t, r, n, s, i) {
      super(s?.logLevel === "always"), this.channel = t, this.file = r, this.isLoggerCreated = !1, this.buffer = [], this.flushScheduled = !1, this.setLevel(n), this.channel.call("createLogger", [r, s, i]).then(() => {
        this.isLoggerCreated = !0, this.flush();
      });
    }
    log(t, r) {
      this.buffer.push([t, r]), this.isLoggerCreated && (this.buffer.length >= ti.maxBatchSize ? this.flush() : this.flushScheduled || (this.flushScheduled = !0, queueMicrotask(() => {
        this.flushScheduled = !1, this.flush();
      })));
    }
    flush() {
      if (!this.isLoggerCreated || !this.buffer.length) return;
      const t = this.buffer;
      if (this.buffer = [], t.length <= ti.maxBatchSize) this.doLog(t);else for (let r = 0; r < t.length; r += ti.maxBatchSize) this.doLog(t.slice(r, r + ti.maxBatchSize));
    }
    dispose() {
      this.flush(), super.dispose();
    }
    doLog(t) {
      this.channel.call("log", [this.file, t]);
    }
  };
xv.maxBatchSize = 256;
var pR = xv;
h(), h();
var bn = class {
  constructor(e, t = [], r = !1, n = !1) {
    this.ctor = e, this.staticArguments = t, this.supportsDelayedInstantiation = r, this.supportsLazyInstantiation = n;
  }
};
h();
var gR = class {
    constructor(e, t) {
      this.key = e, this.data = t, this.incoming = new Map(), this.outgoing = new Map();
    }
  },
  Mv = class {
    constructor(e) {
      this._hashFn = e, this._nodes = new Map();
    }
    roots() {
      const e = [];
      for (const t of this._nodes.values()) t.outgoing.size === 0 && e.push(t);
      return e;
    }
    insertEdge(e, t) {
      const r = this.lookupOrInsertNode(e),
        n = this.lookupOrInsertNode(t);
      r.outgoing.set(n.key, n), n.incoming.set(r.key, r);
    }
    removeNode(e) {
      const t = this._hashFn(e);
      this._nodes.delete(t);
      for (const r of this._nodes.values()) r.outgoing.delete(t), r.incoming.delete(t);
    }
    lookupOrInsertNode(e) {
      const t = this._hashFn(e);
      let r = this._nodes.get(t);
      return r || (r = new gR(t, e), this._nodes.set(t, r)), r;
    }
    lookup(e) {
      return this._nodes.get(this._hashFn(e));
    }
    isEmpty() {
      return this._nodes.size === 0;
    }
    toString() {
      const e = [];
      for (const [t, r] of this._nodes) e.push(`${t}
	(-> incoming)[${[...r.incoming.keys()].join(", ")}]
	(outgoing ->)[${[...r.outgoing.keys()].join(",")}]
`);
      return e.join(`
`);
    }
    findCycleSlow() {
      for (const [e, t] of this._nodes) {
        const r = new Set([e]),
          n = this._findCycle(t, r);
        if (n) return n;
      }
    }
    _findCycle(e, t) {
      for (const [r, n] of e.outgoing) {
        if (t.has(r)) return [...t, r].join(" -> ");
        t.add(r);
        const s = this._findCycle(n, t);
        if (s) return s;
        t.delete(r);
      }
    }
  };
h();
var Dv = class {
    constructor(...e) {
      this._entries = new Map();
      for (const [t, r] of e) this.set(t, r);
    }
    set(e, t) {
      const r = this._entries.get(e);
      return this._entries.set(e, t), r;
    }
    has(e) {
      return this._entries.has(e);
    }
    get(e) {
      return this._entries.get(e);
    }
  },
  _R = class {
    constructor(e) {
      this._lazy = new fo(e);
    }
    get value() {
      return this._lazy.value;
    }
    get isInitialized() {
      return this._lazy.hasValue;
    }
    dispose() {}
  },
  mR = !1,
  Nv = class extends Error {
    constructor(e, t) {
      super("cyclic dependency between services"), this.message = `REASON: ${t}
` + (e.findCycleSlow() ?? `UNABLE to detect cycle, dumping graph: 
${e.toString()}`);
    }
  },
  vR = class fh {
    constructor(t = new Dv(), r = !1, n, s = mR, i = !1, o) {
      this._services = t, this._strict = r, this._parent = n, this._enableTracing = s, this._enableLazyInstantiation = i, this._label = o, this._isDisposed = !1, this._servicesToMaybeDispose = new Set(), this._children = new Set(), this._activeInstantiations = new Set(), this._services.set(Oo, this), this._globalGraph = s ? n?._globalGraph ?? new Mv(a => a) : void 0;
    }
    dispose() {
      if (!this._isDisposed) {
        this._isDisposed = !0, this._disposedAt = new Error("InstantiationService disposed here");
        for (const t of [...this._children]) try {
          t.dispose();
        } catch (r) {
          Ct(r);
        }
        this._children.clear();
        for (const t of this._servicesToMaybeDispose) if (hu(t)) try {
          t.dispose();
        } catch (r) {
          Ct(r);
        }
        this._servicesToMaybeDispose.clear();
      }
    }
    _throwIfDisposed() {
      if (this._isDisposed) {
        const t = this._findLabel();
        let r = t ? `InstantiationService has been disposed (${t})` : "InstantiationService has been disposed";
        throw this._disposedAt?.stack && (r += `
--- disposed at: ---
${this._disposedAt.stack}
---`), new Error(r);
      }
    }
    _findLabel() {
      return this._label ?? this._parent?._findLabel();
    }
    createChild(t, r) {
      this._throwIfDisposed();
      const n = this,
        s = new class extends fh {
          dispose() {
            n._children.delete(s), super.dispose();
          }
        }(t, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
      return this._children.add(s), r?.add(s), s;
    }
    invokeFunction(t, ...r) {
      this._throwIfDisposed();
      const n = ju.traceInvocation(this._enableTracing, t);
      let s = !1;
      try {
        return t({
          get: o => {
            if (s) throw u0("service accessor is only valid during the invocation of its target method");
            const a = this._getOrCreateServiceInstance(o, n);
            if (!a) throw new Error(`[invokeFunction] unknown service '${o}'`);
            return a;
          }
        }, ...r);
      } finally {
        s = !0, n.stop();
      }
    }
    createInstance(t, ...r) {
      this._throwIfDisposed();
      let n, s;
      return t instanceof bn ? (n = ju.traceCreation(this._enableTracing, t.ctor), s = this._createInstance(t.ctor, t.staticArguments.concat(r), n)) : (n = ju.traceCreation(this._enableTracing, t), s = this._createInstance(t, r, n)), n.stop(), s;
    }
    _createInstance(t, r = [], n) {
      const s = dt.getServiceDependencies(t).sort((a, c) => a.index - c.index),
        i = [];
      for (const a of s) {
        const c = this._getOrCreateServiceInstance(a.id, n);
        c || this._throwIfStrict(`[createInstance] ${t.name} depends on UNKNOWN service ${a.id}.`, !1), i.push(c);
      }
      const o = s.length > 0 ? s[0].index : r.length;
      if (r.length !== o) {
        console.trace(`[createInstance] First service dependency of ${t.name} at position ${o + 1} conflicts with ${r.length} static arguments`);
        const a = o - r.length;
        a > 0 ? r = r.concat(new Array(a)) : r = r.slice(0, o);
      }
      return Reflect.construct(t, r.concat(i));
    }
    _setCreatedServiceInstance(t, r) {
      if (this._services.get(t) instanceof bn) this._services.set(t, r);else if (this._parent) this._parent._setCreatedServiceInstance(t, r);else throw new Error("illegalState - setting UNKNOWN service instance");
    }
    _getServiceInstanceOrDescriptor(t) {
      const r = this._services.get(t);
      return !r && this._parent ? this._parent._getServiceInstanceOrDescriptor(t) : r;
    }
    _getOrCreateServiceInstance(t, r) {
      this._globalGraph && this._globalGraphImplicitDependency && this._globalGraph.insertEdge(this._globalGraphImplicitDependency, String(t));
      const n = this._getServiceInstanceOrDescriptor(t);
      return n instanceof bn ? this._safeCreateAndCacheServiceInstance(t, n, r.branch(t, !0)) : (r.branch(t, !1), n);
    }
    _safeCreateAndCacheServiceInstance(t, r, n) {
      if (this._activeInstantiations.has(t)) throw new Error(`illegal state - RECURSIVELY instantiating service '${t}'`);
      this._activeInstantiations.add(t);
      try {
        return this._createAndCacheServiceInstance(t, r, n);
      } finally {
        this._activeInstantiations.delete(t);
      }
    }
    _createAndCacheServiceInstance(t, r, n) {
      const s = new Mv(c => c.id.toString());
      let i = 0;
      const o = [{
          id: t,
          desc: r,
          _trace: n
        }],
        a = new Set();
      for (; o.length;) {
        const c = o.pop();
        if (!a.has(String(c.id))) {
          if (a.add(String(c.id)), s.lookupOrInsertNode(c), i++ > 1e4) throw new Nv(s, "cycle count more than 1000");
          for (const l of dt.getServiceDependencies(c.desc.ctor)) {
            const u = this._getServiceInstanceOrDescriptor(l.id);
            if (u || this._throwIfStrict(`[createInstance] ${t} depends on ${l.id} which is NOT registered.`, !0), this._globalGraph?.insertEdge(String(c.id), String(l.id)), u instanceof bn) {
              const d = {
                id: l.id,
                desc: u,
                _trace: c._trace.branch(l.id, !0)
              };
              s.insertEdge(c, d), o.push(d);
            }
          }
        }
      }
      for (;;) {
        const c = s.roots();
        if (c.length === 0) {
          if (!s.isEmpty()) throw new Nv(s, "no more roots but still nodes in the graph");
          break;
        }
        for (const {
          data: l
        } of c) {
          if (this._getServiceInstanceOrDescriptor(l.id) instanceof bn) {
            const d = this._createServiceInstanceWithOwner(l.id, l.desc.ctor, l.desc.staticArguments, l.desc.supportsDelayedInstantiation, l.desc.supportsLazyInstantiation, l._trace);
            this._setCreatedServiceInstance(l.id, d);
          }
          s.removeNode(l);
        }
      }
      return this._getServiceInstanceOrDescriptor(t);
    }
    _createServiceInstanceWithOwner(t, r, n = [], s, i, o) {
      if (this._services.get(t) instanceof bn) return this._createServiceInstance(t, r, n, s, i, o, this._servicesToMaybeDispose);
      if (this._parent) return this._parent._createServiceInstanceWithOwner(t, r, n, s, i, o);
      throw new Error(`illegalState - creating UNKNOWN service instance ${r.name}`);
    }
    _createServiceInstance(t, r, n = [], s, i, o, a) {
      if (s) {
        const c = new fh(void 0, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
        c._globalGraphImplicitDependency = String(t);
        const l = new Map(),
          u = i && this._enableLazyInstantiation,
          d = () => {
            if (this._isDisposed) {
              l.clear();
              return;
            }
            const p = c._createInstance(r, n, o);
            if (this._isDisposed) {
              if (hu(p)) try {
                p.dispose();
              } catch (g) {
                Ct(g);
              }
              l.clear();
              return;
            }
            for (const [g, _] of l) {
              const m = p[g];
              if (typeof m == "function") for (const v of _) v.disposable = m.apply(p, v.listener);
            }
            return l.clear(), a.add(p), p;
          },
          f = u ? new _R(d) : new A3(d);
        return a.add(f), new Proxy(Object.create(null), {
          get(p, g) {
            if (!f.isInitialized && typeof g == "string" && (g.startsWith("onDid") || g.startsWith("onWill"))) {
              let v = l.get(g);
              return v || (v = new rA(), l.set(g, v)), (y, b, S) => {
                if (f.isInitialized) {
                  const I = f.value;
                  return I ? I[g](y, b, S) : Pe.None(y, b, S);
                } else {
                  const I = {
                      listener: [y, b, S],
                      disposable: void 0
                    },
                    P = v.push(I);
                  return nr(() => {
                    P(), I.disposable?.dispose();
                  });
                }
              };
            }
            if (g in p) return p[g];
            const _ = f.value;
            if (!_) return;
            let m = _[g];
            return typeof m != "function" || (m = m.bind(_), p[g] = m), m;
          },
          set(p, g, _) {
            const m = f.value;
            return m && (m[g] = _), !0;
          },
          getPrototypeOf(p) {
            return r.prototype;
          }
        });
      } else {
        const c = this._createInstance(r, n, o);
        return a.add(c), c;
      }
    }
    _throwIfStrict(t, r) {
      if (r && console.warn(t), this._strict) throw new Error(t);
    }
  },
  Cs = class Bt {
    constructor(t, r) {
      this.type = t, this.name = r, this._start = Date.now(), this._dep = [];
    }
    static traceInvocation(t, r) {
      return t ? new Bt(2, r.name || new Error().stack.split(`
`).slice(3, 4).join(`
`)) : Bt._None;
    }
    static traceCreation(t, r) {
      return t ? new Bt(1, r.name) : Bt._None;
    }
    branch(t, r) {
      const n = new Bt(3, t.toString());
      return this._dep.push([t, r, n]), n;
    }
    stop() {
      const t = Date.now() - this._start;
      Bt._totals += t;
      let r = !1;
      function n(i, o) {
        const a = [],
          c = new Array(i + 1).join("	");
        for (const [l, u, d] of o._dep) if (u && d) {
          r = !0, a.push(`${c}CREATES -> ${l}`);
          const f = n(i + 1, d);
          f && a.push(f);
        } else a.push(`${c}uses -> ${l}`);
        return a.join(`
`);
      }
      const s = [`${this.type === 1 ? "CREATE" : "CALL"} ${this.name}`, `${n(1, this)}`, `DONE, took ${t.toFixed(2)}ms (grand total ${Bt._totals.toFixed(2)}ms)`];
      (t > 2 || r) && Bt.all.add(s.join(`
`));
    }
  };
Cs.all = new Set(), Cs._None = new class extends Cs {
  constructor() {
    super(0, null);
  }
  stop() {}
  branch() {
    return this;
  }
}(), Cs._totals = 0;
var ju = Cs;
h();
var Uv = ar("mainProcessService"),
  yR = class {
    constructor(e, t) {
      this.server = e, this.router = t;
    }
    getChannel(e) {
      return this.server.getChannel(e, this.router);
    }
    registerChannel(e, t) {
      this.server.registerChannel(e, t);
    }
    sendRawMessage(e, t) {}
  };
h(), h(), h(), h(), h(), h(), h();
var V = !1;
h(), h();
var ge = globalThis;
h(), h(), h(), h();
var xs = "10.25.0-cursor";
function wn() {
  return Vu(ge), ge;
}
function Vu(e) {
  const t = e.__SENTRY__ = e.__SENTRY__ || {};
  return t.version = t.version || xs, t[xs] = t[xs] || {};
}
function Ms(e, t, r = ge) {
  const n = r.__SENTRY__ = r.__SENTRY__ || {},
    s = n[xs] = n[xs] || {};
  return s[e] || (s[e] = t());
}
var Mo = ["debug", "info", "warn", "error", "log", "assert", "trace"],
  SR = "Sentry Logger ",
  Do = {};
function No(e) {
  if (!("console" in ge)) return e();
  const t = ge.console,
    r = {},
    n = Object.keys(Do);
  n.forEach(s => {
    const i = Do[s];
    r[s] = t[s], t[s] = i;
  });
  try {
    return e();
  } finally {
    n.forEach(s => {
      t[s] = r[s];
    });
  }
}
function bR() {
  Xu().enabled = !0;
}
function wR() {
  Xu().enabled = !1;
}
function $v() {
  return Xu().enabled;
}
function ER(...e) {
  Yu("log", ...e);
}
function AR(...e) {
  Yu("warn", ...e);
}
function RR(...e) {
  Yu("error", ...e);
}
function Yu(e, ...t) {
  V && $v() && No(() => {
    ge.console[e](`${SR}[${e}]:`, ...t);
  });
}
function Xu() {
  return V ? Ms("loggerSettings", () => ({
    enabled: !1
  })) : {
    enabled: !1
  };
}
var re = {
  enable: bR,
  disable: wR,
  isEnabled: $v,
  log: ER,
  warn: AR,
  error: RR
};
h();
var Ju = "<anonymous>";
function Fv(e) {
  try {
    return !e || typeof e != "function" ? Ju : e.name || Ju;
  } catch {
    return Ju;
  }
}
function Zu(e) {
  const t = e.exception;
  if (t) {
    const r = [];
    try {
      return t.values.forEach(n => {
        n.stacktrace.frames && r.push(...n.stacktrace.frames);
      }), r;
    } catch {
      return;
    }
  }
}
var Uo = {},
  Hv = {};
function TR(e, t) {
  Uo[e] = Uo[e] || [], Uo[e].push(t);
}
function kR(e, t) {
  if (!Hv[e]) {
    Hv[e] = !0;
    try {
      t();
    } catch (r) {
      V && re.error(`Error while instrumenting ${e}`, r);
    }
  }
}
function IR(e, t) {
  const r = e && Uo[e];
  if (r) for (const n of r) try {
    n(t);
  } catch (s) {
    V && re.error(`Error while triggering instrumentation handler.
Type: ${e}
Name: ${Fv(n)}
Error:`, s);
  }
}
h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h();
var Bv = Object.prototype.toString;
function En(e) {
  switch (Bv.call(e)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
    case "[object WebAssembly.Exception]":
      return !0;
    default:
      return Cr(e, Error);
  }
}
function Qu(e, t) {
  return Bv.call(e) === `[object ${t}]`;
}
function $o(e) {
  return Qu(e, "String");
}
function zv(e) {
  return typeof e == "object" && e !== null && "__sentry_template_string__" in e && "__sentry_template_values__" in e;
}
function PR(e) {
  return e === null || zv(e) || typeof e != "object" && typeof e != "function";
}
function Fo(e) {
  return Qu(e, "Object");
}
function OR(e) {
  return typeof Event < "u" && Cr(e, Event);
}
function LR(e) {
  return typeof Element < "u" && Cr(e, Element);
}
function CR(e) {
  return Qu(e, "RegExp");
}
function Wv(e) {
  return !!(e?.then && typeof e.then == "function");
}
function xR(e) {
  return Fo(e) && "nativeEvent" in e && "preventDefault" in e && "stopPropagation" in e;
}
function Cr(e, t) {
  try {
    return e instanceof t;
  } catch {
    return !1;
  }
}
function Gv(e) {
  return !!(typeof e == "object" && e !== null && (e.__isVue || e._isVue));
}
var MR = ge,
  DR = 80;
function NR(e, t = {}) {
  if (!e) return "<unknown>";
  try {
    let r = e;
    const n = 5,
      s = [];
    let i = 0,
      o = 0;
    const a = " > ",
      c = a.length;
    let l;
    const u = Array.isArray(t) ? t : t.keyAttrs,
      d = !Array.isArray(t) && t.maxStringLength || DR;
    for (; r && i++ < n && (l = UR(r, u), !(l === "html" || i > 1 && o + s.length * c + l.length >= d));) s.push(l), o += l.length, r = r.parentNode;
    return s.reverse().join(a);
  } catch {
    return "<unknown>";
  }
}
function UR(e, t) {
  const r = e,
    n = [];
  if (!r?.tagName) return "";
  if (MR.HTMLElement && r instanceof HTMLElement && r.dataset) {
    if (r.dataset.sentryComponent) return r.dataset.sentryComponent;
    if (r.dataset.sentryElement) return r.dataset.sentryElement;
  }
  n.push(r.tagName.toLowerCase());
  const s = t?.length ? t.filter(o => r.getAttribute(o)).map(o => [o, r.getAttribute(o)]) : null;
  if (s?.length) s.forEach(o => {
    n.push(`[${o[0]}="${o[1]}"]`);
  });else {
    r.id && n.push(`#${r.id}`);
    const o = r.className;
    if (o && $o(o)) {
      const a = o.split(/\s+/);
      for (const c of a) n.push(`.${c}`);
    }
  }
  const i = ["aria-label", "type", "name", "title", "alt"];
  for (const o of i) {
    const a = r.getAttribute(o);
    a && n.push(`[${o}="${a}"]`);
  }
  return n.join("");
}
function ed(e, t, r) {
  if (!(t in e)) return;
  const n = e[t];
  if (typeof n != "function") return;
  const s = r(n);
  typeof s == "function" && $R(s, n);
  try {
    e[t] = s;
  } catch {
    V && re.log(`Failed to replace method "${t}" in object`, e);
  }
}
function cr(e, t, r) {
  try {
    Object.defineProperty(e, t, {
      value: r,
      writable: !0,
      configurable: !0
    });
  } catch {
    V && re.log(`Failed to add non-enumerable property "${t}" to object`, e);
  }
}
function $R(e, t) {
  try {
    const r = t.prototype || {};
    e.prototype = t.prototype = r, cr(e, "__sentry_original__", t);
  } catch {}
}
function FR(e) {
  return e.__sentry_original__;
}
function HR(e) {
  if (En(e)) return {
    message: e.message,
    name: e.name,
    stack: e.stack,
    ...qv(e)
  };
  if (OR(e)) {
    const t = {
      type: e.type,
      target: Kv(e.target),
      currentTarget: Kv(e.currentTarget),
      ...qv(e)
    };
    return typeof CustomEvent < "u" && Cr(e, CustomEvent) && (t.detail = e.detail), t;
  } else return e;
}
function Kv(e) {
  try {
    return LR(e) ? NR(e) : Object.prototype.toString.call(e);
  } catch {
    return "<unknown>";
  }
}
function qv(e) {
  if (typeof e == "object" && e !== null) {
    const t = {};
    for (const r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
    return t;
  } else return {};
}
h(), h();
function td(e, t = 0) {
  return typeof e != "string" || t === 0 || e.length <= t ? e : `${e.slice(0, t)}...`;
}
function rd(e, t) {
  if (!Array.isArray(e)) return "";
  const r = [];
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    try {
      Gv(s) ? r.push("[VueViewModel]") : r.push(String(s));
    } catch {
      r.push("[value cannot be serialized]");
    }
  }
  return r.join(t);
}
function Ho(e, t, r = !1) {
  return $o(e) ? CR(t) ? t.test(e) : $o(t) ? r ? e === t : e.includes(t) : !1 : !1;
}
function Bo(e, t = [], r = !1) {
  return t.some(n => Ho(e, n, r));
}
function BR() {
  const e = ge;
  return e.crypto || e.msCrypto;
}
var nd;
function zR() {
  return Math.random() * 16;
}
function An(e = BR()) {
  try {
    if (e?.randomUUID) return e.randomUUID().replace(/-/g, "");
  } catch {}
  return nd || (nd = "10000000100040008000" + 1e11), nd.replace(/[018]/g, t => (t ^ (zR() & 15) >> t / 4).toString(16));
}
function jv(e) {
  return e.exception?.values?.[0];
}
function Rn(e) {
  const {
    message: t,
    event_id: r
  } = e;
  if (t) return t;
  const n = jv(e);
  return n ? n.type && n.value ? `${n.type}: ${n.value}` : n.type || n.value || r || "<unknown>" : r || "<unknown>";
}
function Vv(e, t) {
  const r = jv(e);
  if (!r) return;
  const n = {
      type: "generic",
      handled: !0
    },
    s = r.mechanism;
  if (r.mechanism = {
    ...n,
    ...s,
    ...t
  }, t && "data" in t) {
    const i = {
      ...s?.data,
      ...t.data
    };
    r.mechanism.data = i;
  }
}
h();
var Yv = 1e3;
function sd() {
  return Date.now() / Yv;
}
function WR() {
  const {
    performance: e
  } = ge;
  if (!e?.now || !e.timeOrigin) return sd;
  const t = e.timeOrigin;
  return () => (t + e.now()) / Yv;
}
var Xv;
function Ds() {
  return (Xv ?? (Xv = WR()))();
}
function GR(e, t = {}) {
  if (t.user && (!e.ipAddress && t.user.ip_address && (e.ipAddress = t.user.ip_address), !e.did && !t.did && (e.did = t.user.id || t.user.email || t.user.username)), e.timestamp = t.timestamp || Ds(), t.abnormal_mechanism && (e.abnormal_mechanism = t.abnormal_mechanism), t.ignoreDuration && (e.ignoreDuration = t.ignoreDuration), t.sid && (e.sid = t.sid.length === 32 ? t.sid : An()), t.init !== void 0 && (e.init = t.init), !e.did && t.did && (e.did = `${t.did}`), typeof t.started == "number" && (e.started = t.started), e.ignoreDuration) e.duration = void 0;else if (typeof t.duration == "number") e.duration = t.duration;else {
    const r = e.timestamp - e.started;
    e.duration = r >= 0 ? r : 0;
  }
  t.release && (e.release = t.release), t.environment && (e.environment = t.environment), !e.ipAddress && t.ipAddress && (e.ipAddress = t.ipAddress), !e.userAgent && t.userAgent && (e.userAgent = t.userAgent), typeof t.errors == "number" && (e.errors = t.errors), t.status && (e.status = t.status);
}
h();
function zo(e, t, r = 2) {
  if (!t || typeof t != "object" || r <= 0) return t;
  if (e && Object.keys(t).length === 0) return e;
  const n = {
    ...e
  };
  for (const s in t) Object.prototype.hasOwnProperty.call(t, s) && (n[s] = zo(n[s], t[s], r - 1));
  return n;
}
h();
function Wo() {
  return An();
}
function Go() {
  return An().substring(16);
}
h();
var id = "_sentrySpan";
function Ko(e, t) {
  t ? cr(e, id, t) : delete e[id];
}
function Ns(e) {
  return e[id];
}