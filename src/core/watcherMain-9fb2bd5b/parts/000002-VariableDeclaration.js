var zr = class {
    constructor(e, t, s = l1()) {
      this._errorHandler = e, this.threshold = t, this.name = s, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, t) {
      const s = this.threshold;
      if (s <= 0 || t < s) return;
      this._stacks || (this._stacks = new Map());
      const i = e.value,
        r = this._stacks.get(i) || 0;
      if (this._stacks.set(i, r + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = s * .5;
        const [n, o] = this.getMostFrequentStack(),
          a = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${o}):`;
        console.warn(a), console.warn(n);
        const l = o / t > .3 ? "dominated" : "popular",
          h = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          u = new h1(l, a, n, t, h);
        this._errorHandler(u), Ye(u, "emitter_listener_leak");
      }
      return () => {
        const n = this._stacks.get(i) || 0;
        n <= 1 ? this._stacks.delete(i) : this._stacks.set(i, n - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        t = 0;
      for (const [s, i] of this._stacks) (!e || t < i) && (e = [s, i], t = i);
      return e;
    }
  },
  is = class Gi {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new Gi(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  h1 = class extends Error {
    constructor(e, t, s, i, r) {
      super(r ? `[${r}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = i, this.details = t, this.stack = s;
    }
  },
  Hr = class extends h1 {
    constructor(e, t, s, i, r) {
      super(e, t, s, i, r), this.name = "ListenerRefusalError";
    }
  },
  _t = class {
    constructor(e) {
      this.value = e;
    }
  },
  jr = 2,
  c1 = (e, t) => {
    if (e instanceof _t) t(e);else for (let s = 0; s < e.length; s++) {
      const i = e[s];
      i && t(i);
    }
  },
  W = class {
    constructor(e) {
      this._size = 0, this._options = e, (a1 > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? a1, this._leakWarningName = this._options?.leakWarningName ?? l1(), this._leakWarningErrorHandler = this._options?.onListenerError ?? Qe), this._perfMon = this._options?._profName ? new Ur(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new zr(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (o1) {
            const e = this._listeners;
            queueMicrotask(() => {
              c1(e, t => t.stack?.print());
            });
          }
          c1(this._listeners, e => {
            e.value = void 0;
          }), this._listeners = void 0, this._size = 0;
        }
        this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
      }
    }
    get event() {
      return this._event ??= (e, t, s) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const a = this._getLeakageMonitor();
          if (a) {
            const l = `[${a.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${a.threshold})`;
            console.warn(l);
            const h = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              u = h[1] / this._size > .3 ? "dominated" : "popular",
              c = new Hr(u, `${l}. HINT: Stack shows most frequent listener (${h[1]}-times)`, h[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || Qe)(c), Ye(c, "emitter_listener_refusal"), ee.None;
          }
        }
        if (this._disposed) {
          const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return Ye(a, "emitter_use_after_dispose"), ee.None;
        }
        t && (e = e.bind(t));
        const i = new _t(e);
        let r, n;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const a = this._getLeakageMonitor();
          a && (i.stack = is.create(), r = a.check(i.stack, this._size + 1));
        }
        o1 && (i.stack = n ?? is.create()), this._listeners ? this._listeners instanceof _t ? (this._deliveryQueue ??= new Kr(), this._listeners = [this._listeners, i]) : this._listeners.push(i) : (this._options?.onWillAddFirstListener?.(this), this._listeners = i, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = G(() => {
          r?.(), this._removeListener(i);
        });
        return s instanceof V ? s.add(o) : Array.isArray(s) && s.push(o), o;
      }, this._event;
    }
    _removeListener(e) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const t = this._listeners,
        s = t.indexOf(e);
      if (s === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, t[s] = void 0;
      const i = this._deliveryQueue.current === this;
      if (this._size * jr <= t.length) {
        let r = 0;
        for (let n = 0; n < t.length; n++) t[n] ? t[r++] = t[n] : i && r < this._deliveryQueue.end && (this._deliveryQueue.end--, r < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = r;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const s = this._options?.onListenerError || Qe;
      if (!s) {
        e.value(t);
        return;
      }
      try {
        e.value(t);
      } catch (i) {
        s(i);
      }
    }
    _deliverQueue(e) {
      const t = e.current._listeners;
      for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
      e.reset();
    }
    fire(e) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof _t) this._deliver(this._listeners, e);else {
        const t = this._deliveryQueue;
        t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  Kr = class {
    constructor() {
      this.i = -1, this.end = 0;
    }
    enqueue(e, t, s) {
      this.i = 0, this.end = s, this.current = e, this.value = t;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  },
  Gr = class {
    constructor(e) {
      this.event = e, this._listener = new Ce();
    }
    hook(e, t) {
      this._listener.value = this.event(e, t);
    }
    unhook() {
      this._listener.clear();
    }
    disposeListener() {
      this._listener.dispose();
    }
  },
  Vr = class {
    constructor() {
      this.hasListeners = !1, this.sources = [], this.emitter = new W({
        onWillAddFirstListener: () => this.onFirstListenerAdd(),
        onDidRemoveLastListener: () => this.onLastListenerRemove()
      });
    }
    get event() {
      return this.emitter.event;
    }
    add(e) {
      const t = new Gr(e);
      return this.sources.push(t), this.hasListeners && t.hook(this.emitter.fire, this.emitter), G(Yt(() => {
        t.disposeListener();
        const i = this.sources.indexOf(t);
        i !== -1 && this.sources.splice(i, 1);
      }));
    }
    onFirstListenerAdd() {
      this.hasListeners = !0, this.sources.forEach(e => e.hook(this.emitter.fire, this.emitter));
    }
    onLastListenerRemove() {
      this.hasListeners = !1, this.sources.forEach(e => e.unhook());
    }
    dispose() {
      this.emitter.dispose();
      for (const e of this.sources) e.disposeListener();
      this.sources.length = 0;
    }
  },
  Qr = class {
    constructor() {
      this.listening = !1, this.inputEvent = x.None, this.emitter = new W({
        onDidAddFirstListener: () => {
          this.listening = !0, this.inputEventListener?.dispose(), this.inputEventListener = new Ce(), this.inputEventListener.value = this.inputEvent(this.emitter.fire, this.emitter);
        },
        onDidRemoveLastListener: () => {
          this.listening = !1, this.inputEventListener?.dispose(), this.inputEventListener = void 0;
        }
      }), this.event = this.emitter.event;
    }
    set input(e) {
      this.inputEvent = e, this.listening && (this.inputEventListener ??= new Ce(), this.inputEventListener.value = e(this.emitter.fire, this.emitter));
    }
    dispose() {
      this.inputEventListener?.dispose(), this.inputEventListener = void 0, this.inputEvent = x.None, this.emitter.dispose();
    }
  },
  u1 = Object.freeze(function (e, t) {
    const s = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(s);
      }
    };
  }),
  st;
(e => {
  function t(s) {
    return s === e.None || s === e.Cancelled || s instanceof wt ? !0 : !s || typeof s != "object" ? !1 : typeof s.isCancellationRequested == "boolean" && typeof s.onCancellationRequested == "function";
  }
  e.isCancellationToken = t, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: x.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: u1
  });
})(st || (st = {}));
var wt = class {
    constructor() {
      this._isCancelled = !1, this._emitter = null;
    }
    cancel() {
      this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
    }
    get isCancellationRequested() {
      return this._isCancelled;
    }
    get onCancellationRequested() {
      return this._isCancelled ? u1 : (this._emitter || (this._emitter = new W()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  },
  Ne = class {
    constructor(e) {
      this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
    }
    get token() {
      return this._token || (this._token = new wt()), this._token;
    }
    cancel() {
      this._token ? this._token instanceof wt && this._token.cancel() : this._token = st.Cancelled;
    }
    dispose(e = !1) {
      e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof wt && this._token.dispose() : this._token = st.None;
    }
  };
function Jr() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function f1() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var Yr = f1() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function d1(e, t) {
  let s;
  return t.length === 0 ? s = e : s = e.replace(/\{(\d+)\}/g, (i, r) => {
    const n = parseInt(r, 10),
      o = t[n];
    let a = i;
    return typeof o == "string" ? a = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (a = String(o)), a;
  }), Yr && (s = "\uFF3B" + s.replace(/[aouei]/g, "$&$&") + "\uFF3D"), s;
}
function ne(e, t, ...s) {
  return d1(typeof e == "number" ? Xr(e, t) : t, s);
}
function Xr(e, t) {
  const s = Jr()?.[e];
  if (typeof s != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return s;
}
var Fe = "en",
  yt = !1,
  Ct = !1,
  it = !1,
  Zr = !1,
  g1 = !1,
  rs = !1,
  en = !1,
  tn = !1,
  sn = !1,
  rn = !1,
  bt = void 0,
  Et = Fe,
  p1 = Fe,
  nn = void 0,
  fe = void 0,
  de = globalThis,
  j = void 0;
typeof de.vscode < "u" && typeof de.vscode.process < "u" ? j = de.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (j = process);
var m1 = typeof j?.versions?.electron == "string",
  on = m1 && j?.type === "renderer";
if (typeof j == "object") {
  yt = j.platform === "win32", Ct = j.platform === "darwin", it = j.platform === "linux", Zr = it && !!j.env.SNAP && !!j.env.SNAP_REVISION, en = m1, sn = !!j.env.CI || !!j.env.BUILD_ARTIFACTSTAGINGDIRECTORY, bt = Fe, Et = Fe;
  const e = j.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const t = JSON.parse(e);
    bt = t.userLocale, p1 = t.osLocale, Et = t.resolvedLanguage || Fe, nn = t.languagePack?.translationsConfigFile;
  } catch {}
  g1 = !0;
} else typeof navigator == "object" && !on ? (fe = navigator.userAgent, yt = fe.indexOf("Windows") >= 0, Ct = fe.indexOf("Macintosh") >= 0, tn = (fe.indexOf("Macintosh") >= 0 || fe.indexOf("iPad") >= 0 || fe.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, it = fe.indexOf("Linux") >= 0, rn = fe?.indexOf("Mobi") >= 0, rs = !0, Et = f1() || Fe, bt = navigator.language.toLowerCase(), p1 = bt) : console.error("Unable to resolve platform.");
var ns = 0;
Ct ? ns = 1 : yt ? ns = 3 : it && (ns = 2);
var Y = yt,
  Oe = Ct,
  F = it,
  an = g1,
  ln = rs,
  hn = rs && typeof de.importScripts == "function",
  cn = hn ? de.origin : void 0,
  le = fe,
  be = Et,
  v1;
(e => {
  function t() {
    return be;
  }
  e.value = t;
  function s() {
    return be.length === 2 ? be === "en" : be.length >= 3 ? be[0] === "e" && be[1] === "n" && be[2] === "-" : !1;
  }
  e.isDefaultVariant = s;
  function i() {
    return be === "en";
  }
  e.isDefault = i;
})(v1 || (v1 = {}));
var un = typeof de.postMessage == "function" && !de.importScripts,
  fn = (() => {
    if (un) {
      const e = [];
      de.addEventListener("message", s => {
        if (s.data && s.data.vscodeScheduleAsyncWork) for (let i = 0, r = e.length; i < r; i++) {
          const n = e[i];
          if (n.id === s.data.vscodeScheduleAsyncWork) {
            e.splice(i, 1), n.callback();
            return;
          }
        }
      });
      let t = 0;
      return s => {
        const i = ++t;
        e.push({
          id: i,
          callback: s
        }), de.postMessage({
          vscodeScheduleAsyncWork: i
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  dn = !!(le && le.indexOf("Chrome") >= 0),
  o2 = !!(le && le.indexOf("Firefox") >= 0),
  a2 = !!(!dn && le && le.indexOf("Safari") >= 0),
  l2 = !!(le && le.indexOf("Edg/") >= 0),
  h2 = !!(le && le.indexOf("Android") >= 0),
  c2 = j?.arch,
  u2 = j?.platform,
  f2 = j?.versions?.node,
  Le,
  os = globalThis.vscode;
if (typeof os < "u" && typeof os.process < "u") {
  const e = os.process;
  Le = {
    get platform() {
      return e.platform;
    },
    get arch() {
      return e.arch;
    },
    get env() {
      return e.env;
    },
    cwd() {
      return e.cwd();
    }
  };
} else typeof process < "u" && typeof process?.versions?.node == "string" ? Le = {
  get platform() {
    return process.platform;
  },
  get arch() {
    return process.arch;
  },
  get env() {
    return process.env;
  },
  cwd() {
    return process.env.VSCODE_CWD || process.cwd();
  }
} : Le = {
  get platform() {
    return Y ? "win32" : Oe ? "darwin" : "linux";
  },
  get arch() {},
  get env() {
    return {};
  },
  cwd() {
    return "/";
  }
};
var At = Le.cwd,
  gn = Le.env,
  pn = Le.platform,
  d2 = Le.arch,
  mn = 65,
  vn = 97,
  _n = 90,
  wn = 122,
  De = 46,
  O = 47,
  X = 92,
  ge = 58,
  yn = 63,
  _1 = class extends Error {
    constructor(e, t, s) {
      let i;
      typeof t == "string" && t.indexOf("not ") === 0 ? (i = "must not be", t = t.replace(/^not /, "")) : i = "must be";
      const r = e.indexOf(".") !== -1 ? "property" : "argument";
      let n = `The "${e}" ${r} ${i} of type ${t}`;
      n += `. Received type ${typeof s}`, super(n), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function Cn(e, t) {
  if (e === null || typeof e != "object") throw new _1(t, "Object", e);
}
function $(e, t) {
  if (typeof e != "string") throw new _1(t, "string", e);
}
var Z = pn === "win32";
function A(e) {
  return e === O || e === X;
}
function as(e) {
  return e === O;
}
function pe(e) {
  return e >= mn && e <= _n || e >= vn && e <= wn;
}
function Lt(e, t, s, i) {
  let r = "",
    n = 0,
    o = -1,
    a = 0,
    l = 0;
  for (let h = 0; h <= e.length; ++h) {
    if (h < e.length) l = e.charCodeAt(h);else {
      if (i(l)) break;
      l = O;
    }
    if (i(l)) {
      if (!(o === h - 1 || a === 1)) if (a === 2) {
        if (r.length < 2 || n !== 2 || r.charCodeAt(r.length - 1) !== De || r.charCodeAt(r.length - 2) !== De) {
          if (r.length > 2) {
            const u = r.lastIndexOf(s);
            u === -1 ? (r = "", n = 0) : (r = r.slice(0, u), n = r.length - 1 - r.lastIndexOf(s)), o = h, a = 0;
            continue;
          } else if (r.length !== 0) {
            r = "", n = 0, o = h, a = 0;
            continue;
          }
        }
        t && (r += r.length > 0 ? `${s}..` : "..", n = 2);
      } else r.length > 0 ? r += `${s}${e.slice(o + 1, h)}` : r = e.slice(o + 1, h), n = h - o - 1;
      o = h, a = 0;
    } else l === De && a !== -1 ? ++a : a = -1;
  }
  return r;
}
function bn(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function w1(e, t) {
  Cn(t, "pathObject");
  const s = t.dir || t.root,
    i = t.base || `${t.name || ""}${bn(t.ext)}`;
  return s ? s === t.root ? `${s}${i}` : `${s}${e}${i}` : i;
}
var q = {
    resolve(...e) {
      let t = "",
        s = "",
        i = !1;
      for (let r = e.length - 1; r >= -1; r--) {
        let n;
        if (r >= 0) {
          if (n = e[r], $(n, `paths[${r}]`), n.length === 0) continue;
        } else t.length === 0 ? n = At() : (n = gn[`=${t}`] || At(), (n === void 0 || n.slice(0, 2).toLowerCase() !== t.toLowerCase() && n.charCodeAt(2) === X) && (n = `${t}\\`));
        const o = n.length;
        let a = 0,
          l = "",
          h = !1;
        const u = n.charCodeAt(0);
        if (o === 1) A(u) && (a = 1, h = !0);else if (A(u)) {
          if (h = !0, A(n.charCodeAt(1))) {
            let c = 2,
              f = c;
            for (; c < o && !A(n.charCodeAt(c));) c++;
            if (c < o && c !== f) {
              const d = n.slice(f, c);
              for (f = c; c < o && A(n.charCodeAt(c));) c++;
              if (c < o && c !== f) {
                for (f = c; c < o && !A(n.charCodeAt(c));) c++;
                (c === o || c !== f) && (l = `\\\\${d}\\${n.slice(f, c)}`, a = c);
              }
            }
          } else a = 1;
        } else pe(u) && n.charCodeAt(1) === ge && (l = n.slice(0, 2), a = 2, o > 2 && A(n.charCodeAt(2)) && (h = !0, a = 3));
        if (l.length > 0) if (t.length > 0) {
          if (l.toLowerCase() !== t.toLowerCase()) continue;
        } else t = l;
        if (i) {
          if (t.length > 0) break;
        } else if (s = `${n.slice(a)}\\${s}`, i = h, h && t.length > 0) break;
      }
      return s = Lt(s, !i, "\\", A), i ? `${t}\\${s}` : `${t}${s}` || ".";
    },
    normalize(e) {
      $(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let s = 0,
        i,
        r = !1;
      const n = e.charCodeAt(0);
      if (t === 1) return as(n) ? "\\" : e;
      if (A(n)) {
        if (r = !0, A(e.charCodeAt(1))) {
          let a = 2,
            l = a;
          for (; a < t && !A(e.charCodeAt(a));) a++;
          if (a < t && a !== l) {
            const h = e.slice(l, a);
            for (l = a; a < t && A(e.charCodeAt(a));) a++;
            if (a < t && a !== l) {
              for (l = a; a < t && !A(e.charCodeAt(a));) a++;
              if (a === t) return `\\\\${h}\\${e.slice(l)}\\`;
              a !== l && (i = `\\\\${h}\\${e.slice(l, a)}`, s = a);
            }
          }
        } else s = 1;
      } else pe(n) && e.charCodeAt(1) === ge && (i = e.slice(0, 2), s = 2, t > 2 && A(e.charCodeAt(2)) && (r = !0, s = 3));
      let o = s < t ? Lt(e.slice(s), !r, "\\", A) : "";
      if (o.length === 0 && !r && (o = "."), o.length > 0 && A(e.charCodeAt(t - 1)) && (o += "\\"), !r && i === void 0 && e.includes(":")) {
        if (o.length >= 2 && pe(o.charCodeAt(0)) && o.charCodeAt(1) === ge) return `.\\${o}`;
        let a = e.indexOf(":");
        do if (a === t - 1 || A(e.charCodeAt(a + 1))) return `.\\${o}`; while ((a = e.indexOf(":", a + 1)) !== -1);
      }
      return i === void 0 ? r ? `\\${o}` : o : r ? `${i}\\${o}` : `${i}${o}`;
    },
    isAbsolute(e) {
      $(e, "path");
      const t = e.length;
      if (t === 0) return !1;
      const s = e.charCodeAt(0);
      return A(s) || t > 2 && pe(s) && e.charCodeAt(1) === ge && A(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let t, s;
      for (let n = 0; n < e.length; ++n) {
        const o = e[n];
        $(o, "path"), o.length > 0 && (t === void 0 ? t = s = o : t += `\\${o}`);
      }
      if (t === void 0) return ".";
      let i = !0,
        r = 0;
      if (typeof s == "string" && A(s.charCodeAt(0))) {
        ++r;
        const n = s.length;
        n > 1 && A(s.charCodeAt(1)) && (++r, n > 2 && (A(s.charCodeAt(2)) ? ++r : i = !1));
      }
      if (i) {
        for (; r < t.length && A(t.charCodeAt(r));) r++;
        r >= 2 && (t = `\\${t.slice(r)}`);
      }
      return q.normalize(t);
    },
    relative(e, t) {
      if ($(e, "from"), $(t, "to"), e === t) return "";
      const s = q.resolve(e),
        i = q.resolve(t);
      if (s === i || (e = s.toLowerCase(), t = i.toLowerCase(), e === t)) return "";
      if (s.length !== e.length || i.length !== t.length) {
        const _ = s.split("\\"),
          C = i.split("\\");
        _[_.length - 1] === "" && _.pop(), C[C.length - 1] === "" && C.pop();
        const b = _.length,
          k = C.length,
          z = b < k ? b : k;
        let M;
        for (M = 0; M < z && _[M].toLowerCase() === C[M].toLowerCase(); M++);
        return M === 0 ? i : M === z ? k > z ? C.slice(M).join("\\") : b > z ? "..\\".repeat(b - 1 - M) + ".." : "" : "..\\".repeat(b - M) + C.slice(M).join("\\");
      }
      let r = 0;
      for (; r < e.length && e.charCodeAt(r) === X;) r++;
      let n = e.length;
      for (; n - 1 > r && e.charCodeAt(n - 1) === X;) n--;
      const o = n - r;
      let a = 0;
      for (; a < t.length && t.charCodeAt(a) === X;) a++;
      let l = t.length;
      for (; l - 1 > a && t.charCodeAt(l - 1) === X;) l--;
      const h = l - a,
        u = o < h ? o : h;
      let c = -1,
        f = 0;
      for (; f < u; f++) {
        const _ = e.charCodeAt(r + f);
        if (_ !== t.charCodeAt(a + f)) break;
        _ === X && (c = f);
      }
      if (f !== u) {
        if (c === -1) return i;
      } else {
        if (h > u) {
          if (t.charCodeAt(a + f) === X) return i.slice(a + f + 1);
          if (f === 2) return i.slice(a + f);
        }
        o > u && (e.charCodeAt(r + f) === X ? c = f : f === 2 && (c = 3)), c === -1 && (c = 0);
      }
      let d = "";
      for (f = r + c + 1; f <= n; ++f) (f === n || e.charCodeAt(f) === X) && (d += d.length === 0 ? ".." : "\\..");
      return a += c, d.length > 0 ? `${d}${i.slice(a, l)}` : (i.charCodeAt(a) === X && ++a, i.slice(a, l));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const t = q.resolve(e);
      if (t.length <= 2) return e;
      if (t.charCodeAt(0) === X) {
        if (t.charCodeAt(1) === X) {
          const s = t.charCodeAt(2);
          if (s !== yn && s !== De) return `\\\\?\\UNC\\${t.slice(2)}`;
        }
      } else if (pe(t.charCodeAt(0)) && t.charCodeAt(1) === ge && t.charCodeAt(2) === X) return `\\\\?\\${t}`;
      return t;
    },
    dirname(e) {
      $(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let s = -1,
        i = 0;
      const r = e.charCodeAt(0);
      if (t === 1) return A(r) ? e : ".";
      if (A(r)) {
        if (s = i = 1, A(e.charCodeAt(1))) {
          let a = 2,
            l = a;
          for (; a < t && !A(e.charCodeAt(a));) a++;
          if (a < t && a !== l) {
            for (l = a; a < t && A(e.charCodeAt(a));) a++;
            if (a < t && a !== l) {
              for (l = a; a < t && !A(e.charCodeAt(a));) a++;
              if (a === t) return e;
              a !== l && (s = i = a + 1);
            }
          }
        }
      } else pe(r) && e.charCodeAt(1) === ge && (s = t > 2 && A(e.charCodeAt(2)) ? 3 : 2, i = s);
      let n = -1,
        o = !0;
      for (let a = t - 1; a >= i; --a) if (A(e.charCodeAt(a))) {
        if (!o) {
          n = a;
          break;
        }
      } else o = !1;
      if (n === -1) {
        if (s === -1) return ".";
        n = s;
      }
      return e.slice(0, n);
    },
    basename(e, t) {
      t !== void 0 && $(t, "suffix"), $(e, "path");
      let s = 0,
        i = -1,
        r = !0,
        n;
      if (e.length >= 2 && pe(e.charCodeAt(0)) && e.charCodeAt(1) === ge && (s = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (n = e.length - 1; n >= s; --n) {
          const l = e.charCodeAt(n);
          if (A(l)) {
            if (!r) {
              s = n + 1;
              break;
            }
          } else a === -1 && (r = !1, a = n + 1), o >= 0 && (l === t.charCodeAt(o) ? --o === -1 && (i = n) : (o = -1, i = a));
        }
        return s === i ? i = a : i === -1 && (i = e.length), e.slice(s, i);
      }
      for (n = e.length - 1; n >= s; --n) if (A(e.charCodeAt(n))) {
        if (!r) {
          s = n + 1;
          break;
        }
      } else i === -1 && (r = !1, i = n + 1);
      return i === -1 ? "" : e.slice(s, i);
    },
    extname(e) {
      $(e, "path");
      let t = 0,
        s = -1,
        i = 0,
        r = -1,
        n = !0,
        o = 0;
      e.length >= 2 && e.charCodeAt(1) === ge && pe(e.charCodeAt(0)) && (t = i = 2);
      for (let a = e.length - 1; a >= t; --a) {
        const l = e.charCodeAt(a);
        if (A(l)) {
          if (!n) {
            i = a + 1;
            break;
          }
          continue;
        }
        r === -1 && (n = !1, r = a + 1), l === De ? s === -1 ? s = a : o !== 1 && (o = 1) : s !== -1 && (o = -1);
      }
      return s === -1 || r === -1 || o === 0 || o === 1 && s === r - 1 && s === i + 1 ? "" : e.slice(s, r);
    },
    format: w1.bind(null, "\\"),
    parse(e) {
      $(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const s = e.length;
      let i = 0,
        r = e.charCodeAt(0);
      if (s === 1) return A(r) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (A(r)) {
        if (i = 1, A(e.charCodeAt(1))) {
          let c = 2,
            f = c;
          for (; c < s && !A(e.charCodeAt(c));) c++;
          if (c < s && c !== f) {
            for (f = c; c < s && A(e.charCodeAt(c));) c++;
            if (c < s && c !== f) {
              for (f = c; c < s && !A(e.charCodeAt(c));) c++;
              c === s ? i = c : c !== f && (i = c + 1);
            }
          }
        }
      } else if (pe(r) && e.charCodeAt(1) === ge) {
        if (s <= 2) return t.root = t.dir = e, t;
        if (i = 2, A(e.charCodeAt(2))) {
          if (s === 3) return t.root = t.dir = e, t;
          i = 3;
        }
      }
      i > 0 && (t.root = e.slice(0, i));
      let n = -1,
        o = i,
        a = -1,
        l = !0,
        h = e.length - 1,
        u = 0;
      for (; h >= i; --h) {
        if (r = e.charCodeAt(h), A(r)) {
          if (!l) {
            o = h + 1;
            break;
          }
          continue;
        }
        a === -1 && (l = !1, a = h + 1), r === De ? n === -1 ? n = h : u !== 1 && (u = 1) : n !== -1 && (u = -1);
      }
      return a !== -1 && (n === -1 || u === 0 || u === 1 && n === a - 1 && n === o + 1 ? t.base = t.name = e.slice(o, a) : (t.name = e.slice(o, n), t.base = e.slice(o, a), t.ext = e.slice(n, a))), o > 0 && o !== i ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  En = (() => {
    if (Z) {
      const e = /\\/g;
      return () => {
        const t = At().replace(e, "/");
        return t.slice(t.indexOf("/"));
      };
    }
    return () => At();
  })(),
  D = {
    resolve(...e) {
      let t = "",
        s = !1;
      for (let i = e.length - 1; i >= 0 && !s; i--) {
        const r = e[i];
        $(r, `paths[${i}]`), r.length !== 0 && (t = `${r}/${t}`, s = r.charCodeAt(0) === O);
      }
      if (!s) {
        const i = En();
        t = `${i}/${t}`, s = i.charCodeAt(0) === O;
      }
      return t = Lt(t, !s, "/", as), s ? `/${t}` : t.length > 0 ? t : ".";
    },
    normalize(e) {
      if ($(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === O,
        s = e.charCodeAt(e.length - 1) === O;
      return e = Lt(e, !t, "/", as), e.length === 0 ? t ? "/" : s ? "./" : "." : (s && (e += "/"), t ? `/${e}` : e);
    },
    isAbsolute(e) {
      return $(e, "path"), e.length > 0 && e.charCodeAt(0) === O;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const t = [];
      for (let s = 0; s < e.length; ++s) {
        const i = e[s];
        $(i, "path"), i.length > 0 && t.push(i);
      }
      return t.length === 0 ? "." : D.normalize(t.join("/"));
    },
    relative(e, t) {
      if ($(e, "from"), $(t, "to"), e === t || (e = D.resolve(e), t = D.resolve(t), e === t)) return "";
      const s = 1,
        i = e.length,
        r = i - s,
        n = 1,
        o = t.length - n,
        a = r < o ? r : o;
      let l = -1,
        h = 0;
      for (; h < a; h++) {
        const c = e.charCodeAt(s + h);
        if (c !== t.charCodeAt(n + h)) break;
        c === O && (l = h);
      }
      if (h === a) if (o > a) {
        if (t.charCodeAt(n + h) === O) return t.slice(n + h + 1);
        if (h === 0) return t.slice(n + h);
      } else r > a && (e.charCodeAt(s + h) === O ? l = h : h === 0 && (l = 0));
      let u = "";
      for (h = s + l + 1; h <= i; ++h) (h === i || e.charCodeAt(h) === O) && (u += u.length === 0 ? ".." : "/..");
      return `${u}${t.slice(n + l)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if ($(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === O;
      let s = -1,
        i = !0;
      for (let r = e.length - 1; r >= 1; --r) if (e.charCodeAt(r) === O) {
        if (!i) {
          s = r;
          break;
        }
      } else i = !1;
      return s === -1 ? t ? "/" : "." : t && s === 1 ? "//" : e.slice(0, s);
    },
    basename(e, t) {
      t !== void 0 && $(t, "suffix"), $(e, "path");
      let s = 0,
        i = -1,
        r = !0,
        n;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (n = e.length - 1; n >= 0; --n) {
          const l = e.charCodeAt(n);
          if (l === O) {
            if (!r) {
              s = n + 1;
              break;
            }
          } else a === -1 && (r = !1, a = n + 1), o >= 0 && (l === t.charCodeAt(o) ? --o === -1 && (i = n) : (o = -1, i = a));
        }
        return s === i ? i = a : i === -1 && (i = e.length), e.slice(s, i);
      }
      for (n = e.length - 1; n >= 0; --n) if (e.charCodeAt(n) === O) {
        if (!r) {
          s = n + 1;
          break;
        }
      } else i === -1 && (r = !1, i = n + 1);
      return i === -1 ? "" : e.slice(s, i);
    },
    extname(e) {
      $(e, "path");
      let t = -1,
        s = 0,
        i = -1,
        r = !0,
        n = 0;
      for (let o = e.length - 1; o >= 0; --o) {
        const a = e[o];
        if (a === "/") {
          if (!r) {
            s = o + 1;
            break;
          }
          continue;
        }
        i === -1 && (r = !1, i = o + 1), a === "." ? t === -1 ? t = o : n !== 1 && (n = 1) : t !== -1 && (n = -1);
      }
      return t === -1 || i === -1 || n === 0 || n === 1 && t === i - 1 && t === s + 1 ? "" : e.slice(t, i);
    },
    format: w1.bind(null, "/"),
    parse(e) {
      $(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const s = e.charCodeAt(0) === O;
      let i;
      s ? (t.root = "/", i = 1) : i = 0;
      let r = -1,
        n = 0,
        o = -1,
        a = !0,
        l = e.length - 1,
        h = 0;
      for (; l >= i; --l) {
        const u = e.charCodeAt(l);
        if (u === O) {
          if (!a) {
            n = l + 1;
            break;
          }
          continue;
        }
        o === -1 && (a = !1, o = l + 1), u === De ? r === -1 ? r = l : h !== 1 && (h = 1) : r !== -1 && (h = -1);
      }
      if (o !== -1) {
        const u = n === 0 && s ? 1 : n;
        r === -1 || h === 0 || h === 1 && r === o - 1 && r === n + 1 ? t.base = t.name = e.slice(u, o) : (t.name = e.slice(u, r), t.base = e.slice(u, o), t.ext = e.slice(r, o));
      }
      return n > 0 ? t.dir = e.slice(0, n - 1) : s && (t.dir = "/"), t;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null
  };
D.win32 = q.win32 = q, D.posix = q.posix = D;
var Dt = Z ? q.normalize : D.normalize,
  y1 = Z ? q.isAbsolute : D.isAbsolute,
  te = Z ? q.join : D.join,
  An = Z ? q.resolve : D.resolve,
  Ln = Z ? q.relative : D.relative,
  ls = Z ? q.dirname : D.dirname,
  Rt = Z ? q.basename : D.basename,
  Dn = Z ? q.extname : D.extname,
  g2 = Z ? q.format : D.format,
  p2 = Z ? q.parse : D.parse,
  m2 = Z ? q.toNamespacedPath : D.toNamespacedPath,
  se = Z ? q.sep : D.sep,
  v2 = Z ? q.delimiter : D.delimiter;
function Rn(e) {
  return e;
}
var Pn = class {
    constructor(e, t) {
      this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = Rn) : (this._fn = t, this._computeKey = e.getCacheKey);
    }
    get(e) {
      const t = this._computeKey(e);
      return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
    }
  },
  Re = class {
    constructor(e) {
      this.executor = e, this._didRun = !1;
    }
    get hasValue() {
      return this._didRun;
    }
    get value() {
      if (!this._didRun) try {
        this._value = this.executor();
      } catch (e) {
        this._error = e;
      } finally {
        this._didRun = !0;
      }
      if (this._error) throw this._error;
      return this._value;
    }
    get rawValue() {
      return this._value;
    }
  };
function C1(e) {
  return e.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
}
function Sn(e, t) {
  if (!e || !t) return e;
  const s = t.length,
    i = e.length;
  if (s === 1) {
    let n = i;
    const o = t.charCodeAt(0);
    for (; n > 0 && e.charCodeAt(n - 1) === o;) n--;
    return e.substring(0, n);
  }
  let r = i;
  for (; r > 0 && e.endsWith(t, r);) r -= s;
  return e.substring(0, r);
}
function hs(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function cs(e, t, s = 0, i = e.length, r = 0, n = t.length) {
  for (; s < i && r < n; s++, r++) {
    const l = e.charCodeAt(s),
      h = t.charCodeAt(r);
    if (l < h) return -1;
    if (l > h) return 1;
  }
  const o = i - s,
    a = n - r;
  return o < a ? -1 : o > a ? 1 : 0;
}
function b1(e, t) {
  return Pe(e, t, 0, e.length, 0, t.length);
}
function Pe(e, t, s = 0, i = e.length, r = 0, n = t.length) {
  for (; s < i && r < n; s++, r++) {
    let l = e.charCodeAt(s),
      h = t.charCodeAt(r);
    if (l === h) continue;
    if (l >= 128 || h >= 128) return cs(e.toLowerCase(), t.toLowerCase(), s, i, r, n);
    E1(l) && (l -= 32), E1(h) && (h -= 32);
    const u = l - h;
    if (u !== 0) return u;
  }
  const o = i - s,
    a = n - r;
  return o < a ? -1 : o > a ? 1 : 0;
}
function E1(e) {
  return e >= 97 && e <= 122;
}
function A1(e) {
  return e >= 65 && e <= 90;
}