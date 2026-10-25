var Zr = class {
    constructor(e, t, r = ot()) {
      this._errorHandler = e, this.threshold = t, this.name = r, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, t) {
      const r = this.threshold;
      if (r <= 0 || t < r) return;
      this._stacks || (this._stacks = new Map());
      const s = e.value,
        i = this._stacks.get(s) || 0;
      if (this._stacks.set(s, i + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = r * .5;
        const [n, o] = this.getMostFrequentStack(),
          a = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${o}):`;
        console.warn(a), console.warn(n);
        const c = o / t > .3 ? "dominated" : "popular",
          l = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          u = new at(c, a, n, t, l);
        this._errorHandler(u), S1(u, "emitter_listener_leak");
      }
      return () => {
        const n = this._stacks.get(s) || 0;
        n <= 1 ? this._stacks.delete(s) : this._stacks.set(s, n - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        t = 0;
      for (const [r, s] of this._stacks) (!e || t < s) && (e = [r, s], t = s);
      return e;
    }
  },
  ye = class hr {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new hr(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  at = class extends Error {
    constructor(e, t, r, s, i) {
      super(i ? `[${i}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = s, this.details = t, this.stack = r;
    }
  },
  Xr = class extends at {
    constructor(e, t, r, s, i) {
      super(e, t, r, s, i), this.name = "ListenerRefusalError";
    }
  },
  J1 = class {
    constructor(e) {
      this.value = e;
    }
  },
  es = 2,
  lt = (e, t) => {
    if (e instanceof J1) t(e);else for (let r = 0; r < e.length; r++) {
      const s = e[r];
      s && t(s);
    }
  },
  V = class {
    constructor(e) {
      this._size = 0, this._options = e, (nt > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? nt, this._leakWarningName = this._options?.leakWarningName ?? ot(), this._leakWarningErrorHandler = this._options?.onListenerError ?? K1), this._perfMon = this._options?._profName ? new Jr(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new Zr(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (it) {
            const e = this._listeners;
            queueMicrotask(() => {
              lt(e, t => t.stack?.print());
            });
          }
          lt(this._listeners, e => {
            e.value = void 0;
          }), this._listeners = void 0, this._size = 0;
        }
        this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
      }
    }
    get event() {
      return this._event ??= (e, t, r) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const a = this._getLeakageMonitor();
          if (a) {
            const c = `[${a.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${a.threshold})`;
            console.warn(c);
            const l = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              u = l[1] / this._size > .3 ? "dominated" : "popular",
              h = new Xr(u, `${c}. HINT: Stack shows most frequent listener (${l[1]}-times)`, l[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || K1)(h), S1(h, "emitter_listener_refusal"), b1.None;
          }
        }
        if (this._disposed) {
          const a = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return S1(a, "emitter_use_after_dispose"), b1.None;
        }
        t && (e = e.bind(t));
        const s = new J1(e);
        let i, n;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const a = this._getLeakageMonitor();
          a && (s.stack = ye.create(), i = a.check(s.stack, this._size + 1));
        }
        it && (s.stack = n ?? ye.create()), this._listeners ? this._listeners instanceof J1 ? (this._deliveryQueue ??= new ts(), this._listeners = [this._listeners, s]) : this._listeners.push(s) : (this._options?.onWillAddFirstListener?.(this), this._listeners = s, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = Q1(() => {
          i?.(), this._removeListener(s);
        });
        return r instanceof w1 ? r.add(o) : Array.isArray(r) && r.push(o), o;
      }, this._event;
    }
    _removeListener(e) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const t = this._listeners,
        r = t.indexOf(e);
      if (r === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, t[r] = void 0;
      const s = this._deliveryQueue.current === this;
      if (this._size * es <= t.length) {
        let i = 0;
        for (let n = 0; n < t.length; n++) t[n] ? t[i++] = t[n] : s && i < this._deliveryQueue.end && (this._deliveryQueue.end--, i < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = i;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const r = this._options?.onListenerError || K1;
      if (!r) {
        e.value(t);
        return;
      }
      try {
        e.value(t);
      } catch (s) {
        r(s);
      }
    }
    _deliverQueue(e) {
      const t = e.current._listeners;
      for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
      e.reset();
    }
    fire(e) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof J1) this._deliver(this._listeners, e);else {
        const t = this._deliveryQueue;
        t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  ts = class {
    constructor() {
      this.i = -1, this.end = 0;
    }
    enqueue(e, t, r) {
      this.i = 0, this.end = r, this.current = e, this.value = t;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  },
  ct = Object.freeze(function (e, t) {
    const r = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(r);
      }
    };
  }),
  x1;
(e => {
  function t(r) {
    return r === e.None || r === e.Cancelled || r instanceof Y1 ? !0 : !r || typeof r != "object" ? !1 : typeof r.isCancellationRequested == "boolean" && typeof r.onCancellationRequested == "function";
  }
  e.isCancellationToken = t, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: X.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: ct
  });
})(x1 || (x1 = {}));
var Y1 = class {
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
      return this._isCancelled ? ct : (this._emitter || (this._emitter = new V()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  },
  ht = class {
    constructor(e) {
      this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
    }
    get token() {
      return this._token || (this._token = new Y1()), this._token;
    }
    cancel() {
      this._token ? this._token instanceof Y1 && this._token.cancel() : this._token = x1.Cancelled;
    }
    dispose(e = !1) {
      e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof Y1 && this._token.dispose() : this._token = x1.None;
    }
  };
function rs() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function ut() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var ss = ut() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function ft(e, t) {
  let r;
  return t.length === 0 ? r = e : r = e.replace(/\{(\d+)\}/g, (s, i) => {
    const n = parseInt(i, 10),
      o = t[n];
    let a = s;
    return typeof o == "string" ? a = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (a = String(o)), a;
  }), ss && (r = "\uFF3B" + r.replace(/[aouei]/g, "$&$&") + "\uFF3D"), r;
}
function is(e, t, ...r) {
  return ft(typeof e == "number" ? ns(e, t) : t, r);
}
function ns(e, t) {
  const r = rs()?.[e];
  if (typeof r != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return r;
}
var C1 = "en",
  Z1 = !1,
  X1 = !1,
  O1 = !1,
  os = !1,
  dt = !1,
  we = !1,
  as = !1,
  ls = !1,
  cs = !1,
  hs = !1,
  ee = void 0,
  te = C1,
  pt = C1,
  us = void 0,
  t1 = void 0,
  r1 = globalThis,
  F = void 0;
typeof r1.vscode < "u" && typeof r1.vscode.process < "u" ? F = r1.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (F = process);
var gt = typeof F?.versions?.electron == "string",
  fs = gt && F?.type === "renderer";
if (typeof F == "object") {
  Z1 = F.platform === "win32", X1 = F.platform === "darwin", O1 = F.platform === "linux", os = O1 && !!F.env.SNAP && !!F.env.SNAP_REVISION, as = gt, cs = !!F.env.CI || !!F.env.BUILD_ARTIFACTSTAGINGDIRECTORY, ee = C1, te = C1;
  const e = F.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const t = JSON.parse(e);
    ee = t.userLocale, pt = t.osLocale, te = t.resolvedLanguage || C1, us = t.languagePack?.translationsConfigFile;
  } catch {}
  dt = !0;
} else typeof navigator == "object" && !fs ? (t1 = navigator.userAgent, Z1 = t1.indexOf("Windows") >= 0, X1 = t1.indexOf("Macintosh") >= 0, ls = (t1.indexOf("Macintosh") >= 0 || t1.indexOf("iPad") >= 0 || t1.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, O1 = t1.indexOf("Linux") >= 0, hs = t1?.indexOf("Mobi") >= 0, we = !0, te = ut() || C1, ee = navigator.language.toLowerCase(), pt = ee) : console.error("Unable to resolve platform.");
var be = 0;
X1 ? be = 1 : Z1 ? be = 3 : O1 && (be = 2);
var Y = Z1,
  Ce = X1,
  mt = O1,
  ds = dt,
  ps = we,
  gs = we && typeof r1.importScripts == "function",
  ms = gs ? r1.origin : void 0,
  e1 = t1,
  c1 = te,
  vt;
(e => {
  function t() {
    return c1;
  }
  e.value = t;
  function r() {
    return c1.length === 2 ? c1 === "en" : c1.length >= 3 ? c1[0] === "e" && c1[1] === "n" && c1[2] === "-" : !1;
  }
  e.isDefaultVariant = r;
  function s() {
    return c1 === "en";
  }
  e.isDefault = s;
})(vt || (vt = {}));
var vs = typeof r1.postMessage == "function" && !r1.importScripts,
  _s = (() => {
    if (vs) {
      const e = [];
      r1.addEventListener("message", r => {
        if (r.data && r.data.vscodeScheduleAsyncWork) for (let s = 0, i = e.length; s < i; s++) {
          const n = e[s];
          if (n.id === r.data.vscodeScheduleAsyncWork) {
            e.splice(s, 1), n.callback();
            return;
          }
        }
      });
      let t = 0;
      return r => {
        const s = ++t;
        e.push({
          id: s,
          callback: r
        }), r1.postMessage({
          vscodeScheduleAsyncWork: s
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  ys = !!(e1 && e1.indexOf("Chrome") >= 0),
  m2 = !!(e1 && e1.indexOf("Firefox") >= 0),
  v2 = !!(!ys && e1 && e1.indexOf("Safari") >= 0),
  _2 = !!(e1 && e1.indexOf("Edg/") >= 0),
  y2 = !!(e1 && e1.indexOf("Android") >= 0),
  w2 = F?.arch,
  b2 = F?.platform,
  C2 = F?.versions?.node,
  u1,
  Ae = globalThis.vscode;
if (typeof Ae < "u" && typeof Ae.process < "u") {
  const e = Ae.process;
  u1 = {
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
} else typeof process < "u" && typeof process?.versions?.node == "string" ? u1 = {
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
} : u1 = {
  get platform() {
    return Y ? "win32" : Ce ? "darwin" : "linux";
  },
  get arch() {},
  get env() {
    return {};
  },
  cwd() {
    return "/";
  }
};
var re = u1.cwd,
  ws = u1.env,
  bs = u1.platform,
  A2 = u1.arch,
  Cs = 65,
  As = 97,
  Ls = 90,
  Es = 122,
  f1 = 46,
  $ = 47,
  j = 92,
  s1 = 58,
  Ds = 63,
  _t = class extends Error {
    constructor(e, t, r) {
      let s;
      typeof t == "string" && t.indexOf("not ") === 0 ? (s = "must not be", t = t.replace(/^not /, "")) : s = "must be";
      const i = e.indexOf(".") !== -1 ? "property" : "argument";
      let n = `The "${e}" ${i} ${s} of type ${t}`;
      n += `. Received type ${typeof r}`, super(n), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function ks(e, t) {
  if (e === null || typeof e != "object") throw new _t(t, "Object", e);
}
function T(e, t) {
  if (typeof e != "string") throw new _t(t, "string", e);
}
var H = bs === "win32";
function w(e) {
  return e === $ || e === j;
}
function Le(e) {
  return e === $;
}
function i1(e) {
  return e >= Cs && e <= Ls || e >= As && e <= Es;
}
function se(e, t, r, s) {
  let i = "",
    n = 0,
    o = -1,
    a = 0,
    c = 0;
  for (let l = 0; l <= e.length; ++l) {
    if (l < e.length) c = e.charCodeAt(l);else {
      if (s(c)) break;
      c = $;
    }
    if (s(c)) {
      if (!(o === l - 1 || a === 1)) if (a === 2) {
        if (i.length < 2 || n !== 2 || i.charCodeAt(i.length - 1) !== f1 || i.charCodeAt(i.length - 2) !== f1) {
          if (i.length > 2) {
            const u = i.lastIndexOf(r);
            u === -1 ? (i = "", n = 0) : (i = i.slice(0, u), n = i.length - 1 - i.lastIndexOf(r)), o = l, a = 0;
            continue;
          } else if (i.length !== 0) {
            i = "", n = 0, o = l, a = 0;
            continue;
          }
        }
        t && (i += i.length > 0 ? `${r}..` : "..", n = 2);
      } else i.length > 0 ? i += `${r}${e.slice(o + 1, l)}` : i = e.slice(o + 1, l), n = l - o - 1;
      o = l, a = 0;
    } else c === f1 && a !== -1 ? ++a : a = -1;
  }
  return i;
}
function Ss(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function yt(e, t) {
  ks(t, "pathObject");
  const r = t.dir || t.root,
    s = t.base || `${t.name || ""}${Ss(t.ext)}`;
  return r ? r === t.root ? `${r}${s}` : `${r}${e}${s}` : s;
}
var O = {
    resolve(...e) {
      let t = "",
        r = "",
        s = !1;
      for (let i = e.length - 1; i >= -1; i--) {
        let n;
        if (i >= 0) {
          if (n = e[i], T(n, `paths[${i}]`), n.length === 0) continue;
        } else t.length === 0 ? n = re() : (n = ws[`=${t}`] || re(), (n === void 0 || n.slice(0, 2).toLowerCase() !== t.toLowerCase() && n.charCodeAt(2) === j) && (n = `${t}\\`));
        const o = n.length;
        let a = 0,
          c = "",
          l = !1;
        const u = n.charCodeAt(0);
        if (o === 1) w(u) && (a = 1, l = !0);else if (w(u)) {
          if (l = !0, w(n.charCodeAt(1))) {
            let h = 2,
              p = h;
            for (; h < o && !w(n.charCodeAt(h));) h++;
            if (h < o && h !== p) {
              const b = n.slice(p, h);
              for (p = h; h < o && w(n.charCodeAt(h));) h++;
              if (h < o && h !== p) {
                for (p = h; h < o && !w(n.charCodeAt(h));) h++;
                (h === o || h !== p) && (c = `\\\\${b}\\${n.slice(p, h)}`, a = h);
              }
            }
          } else a = 1;
        } else i1(u) && n.charCodeAt(1) === s1 && (c = n.slice(0, 2), a = 2, o > 2 && w(n.charCodeAt(2)) && (l = !0, a = 3));
        if (c.length > 0) if (t.length > 0) {
          if (c.toLowerCase() !== t.toLowerCase()) continue;
        } else t = c;
        if (s) {
          if (t.length > 0) break;
        } else if (r = `${n.slice(a)}\\${r}`, s = l, l && t.length > 0) break;
      }
      return r = se(r, !s, "\\", w), s ? `${t}\\${r}` : `${t}${r}` || ".";
    },
    normalize(e) {
      T(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let r = 0,
        s,
        i = !1;
      const n = e.charCodeAt(0);
      if (t === 1) return Le(n) ? "\\" : e;
      if (w(n)) {
        if (i = !0, w(e.charCodeAt(1))) {
          let a = 2,
            c = a;
          for (; a < t && !w(e.charCodeAt(a));) a++;
          if (a < t && a !== c) {
            const l = e.slice(c, a);
            for (c = a; a < t && w(e.charCodeAt(a));) a++;
            if (a < t && a !== c) {
              for (c = a; a < t && !w(e.charCodeAt(a));) a++;
              if (a === t) return `\\\\${l}\\${e.slice(c)}\\`;
              a !== c && (s = `\\\\${l}\\${e.slice(c, a)}`, r = a);
            }
          }
        } else r = 1;
      } else i1(n) && e.charCodeAt(1) === s1 && (s = e.slice(0, 2), r = 2, t > 2 && w(e.charCodeAt(2)) && (i = !0, r = 3));
      let o = r < t ? se(e.slice(r), !i, "\\", w) : "";
      if (o.length === 0 && !i && (o = "."), o.length > 0 && w(e.charCodeAt(t - 1)) && (o += "\\"), !i && s === void 0 && e.includes(":")) {
        if (o.length >= 2 && i1(o.charCodeAt(0)) && o.charCodeAt(1) === s1) return `.\\${o}`;
        let a = e.indexOf(":");
        do if (a === t - 1 || w(e.charCodeAt(a + 1))) return `.\\${o}`; while ((a = e.indexOf(":", a + 1)) !== -1);
      }
      return s === void 0 ? i ? `\\${o}` : o : i ? `${s}\\${o}` : `${s}${o}`;
    },
    isAbsolute(e) {
      T(e, "path");
      const t = e.length;
      if (t === 0) return !1;
      const r = e.charCodeAt(0);
      return w(r) || t > 2 && i1(r) && e.charCodeAt(1) === s1 && w(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let t, r;
      for (let n = 0; n < e.length; ++n) {
        const o = e[n];
        T(o, "path"), o.length > 0 && (t === void 0 ? t = r = o : t += `\\${o}`);
      }
      if (t === void 0) return ".";
      let s = !0,
        i = 0;
      if (typeof r == "string" && w(r.charCodeAt(0))) {
        ++i;
        const n = r.length;
        n > 1 && w(r.charCodeAt(1)) && (++i, n > 2 && (w(r.charCodeAt(2)) ? ++i : s = !1));
      }
      if (s) {
        for (; i < t.length && w(t.charCodeAt(i));) i++;
        i >= 2 && (t = `\\${t.slice(i)}`);
      }
      return O.normalize(t);
    },
    relative(e, t) {
      if (T(e, "from"), T(t, "to"), e === t) return "";
      const r = O.resolve(e),
        s = O.resolve(t);
      if (r === s || (e = r.toLowerCase(), t = s.toLowerCase(), e === t)) return "";
      if (r.length !== e.length || s.length !== t.length) {
        const A = r.split("\\"),
          I = s.split("\\");
        A[A.length - 1] === "" && A.pop(), I[I.length - 1] === "" && I.pop();
        const E = A.length,
          x = I.length,
          G = E < x ? E : x;
        let M;
        for (M = 0; M < G && A[M].toLowerCase() === I[M].toLowerCase(); M++);
        return M === 0 ? s : M === G ? x > G ? I.slice(M).join("\\") : E > G ? "..\\".repeat(E - 1 - M) + ".." : "" : "..\\".repeat(E - M) + I.slice(M).join("\\");
      }
      let i = 0;
      for (; i < e.length && e.charCodeAt(i) === j;) i++;
      let n = e.length;
      for (; n - 1 > i && e.charCodeAt(n - 1) === j;) n--;
      const o = n - i;
      let a = 0;
      for (; a < t.length && t.charCodeAt(a) === j;) a++;
      let c = t.length;
      for (; c - 1 > a && t.charCodeAt(c - 1) === j;) c--;
      const l = c - a,
        u = o < l ? o : l;
      let h = -1,
        p = 0;
      for (; p < u; p++) {
        const A = e.charCodeAt(i + p);
        if (A !== t.charCodeAt(a + p)) break;
        A === j && (h = p);
      }
      if (p !== u) {
        if (h === -1) return s;
      } else {
        if (l > u) {
          if (t.charCodeAt(a + p) === j) return s.slice(a + p + 1);
          if (p === 2) return s.slice(a + p);
        }
        o > u && (e.charCodeAt(i + p) === j ? h = p : p === 2 && (h = 3)), h === -1 && (h = 0);
      }
      let b = "";
      for (p = i + h + 1; p <= n; ++p) (p === n || e.charCodeAt(p) === j) && (b += b.length === 0 ? ".." : "\\..");
      return a += h, b.length > 0 ? `${b}${s.slice(a, c)}` : (s.charCodeAt(a) === j && ++a, s.slice(a, c));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const t = O.resolve(e);
      if (t.length <= 2) return e;
      if (t.charCodeAt(0) === j) {
        if (t.charCodeAt(1) === j) {
          const r = t.charCodeAt(2);
          if (r !== Ds && r !== f1) return `\\\\?\\UNC\\${t.slice(2)}`;
        }
      } else if (i1(t.charCodeAt(0)) && t.charCodeAt(1) === s1 && t.charCodeAt(2) === j) return `\\\\?\\${t}`;
      return t;
    },
    dirname(e) {
      T(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let r = -1,
        s = 0;
      const i = e.charCodeAt(0);
      if (t === 1) return w(i) ? e : ".";
      if (w(i)) {
        if (r = s = 1, w(e.charCodeAt(1))) {
          let a = 2,
            c = a;
          for (; a < t && !w(e.charCodeAt(a));) a++;
          if (a < t && a !== c) {
            for (c = a; a < t && w(e.charCodeAt(a));) a++;
            if (a < t && a !== c) {
              for (c = a; a < t && !w(e.charCodeAt(a));) a++;
              if (a === t) return e;
              a !== c && (r = s = a + 1);
            }
          }
        }
      } else i1(i) && e.charCodeAt(1) === s1 && (r = t > 2 && w(e.charCodeAt(2)) ? 3 : 2, s = r);
      let n = -1,
        o = !0;
      for (let a = t - 1; a >= s; --a) if (w(e.charCodeAt(a))) {
        if (!o) {
          n = a;
          break;
        }
      } else o = !1;
      if (n === -1) {
        if (r === -1) return ".";
        n = r;
      }
      return e.slice(0, n);
    },
    basename(e, t) {
      t !== void 0 && T(t, "suffix"), T(e, "path");
      let r = 0,
        s = -1,
        i = !0,
        n;
      if (e.length >= 2 && i1(e.charCodeAt(0)) && e.charCodeAt(1) === s1 && (r = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (n = e.length - 1; n >= r; --n) {
          const c = e.charCodeAt(n);
          if (w(c)) {
            if (!i) {
              r = n + 1;
              break;
            }
          } else a === -1 && (i = !1, a = n + 1), o >= 0 && (c === t.charCodeAt(o) ? --o === -1 && (s = n) : (o = -1, s = a));
        }
        return r === s ? s = a : s === -1 && (s = e.length), e.slice(r, s);
      }
      for (n = e.length - 1; n >= r; --n) if (w(e.charCodeAt(n))) {
        if (!i) {
          r = n + 1;
          break;
        }
      } else s === -1 && (i = !1, s = n + 1);
      return s === -1 ? "" : e.slice(r, s);
    },
    extname(e) {
      T(e, "path");
      let t = 0,
        r = -1,
        s = 0,
        i = -1,
        n = !0,
        o = 0;
      e.length >= 2 && e.charCodeAt(1) === s1 && i1(e.charCodeAt(0)) && (t = s = 2);
      for (let a = e.length - 1; a >= t; --a) {
        const c = e.charCodeAt(a);
        if (w(c)) {
          if (!n) {
            s = a + 1;
            break;
          }
          continue;
        }
        i === -1 && (n = !1, i = a + 1), c === f1 ? r === -1 ? r = a : o !== 1 && (o = 1) : r !== -1 && (o = -1);
      }
      return r === -1 || i === -1 || o === 0 || o === 1 && r === i - 1 && r === s + 1 ? "" : e.slice(r, i);
    },
    format: yt.bind(null, "\\"),
    parse(e) {
      T(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const r = e.length;
      let s = 0,
        i = e.charCodeAt(0);
      if (r === 1) return w(i) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (w(i)) {
        if (s = 1, w(e.charCodeAt(1))) {
          let h = 2,
            p = h;
          for (; h < r && !w(e.charCodeAt(h));) h++;
          if (h < r && h !== p) {
            for (p = h; h < r && w(e.charCodeAt(h));) h++;
            if (h < r && h !== p) {
              for (p = h; h < r && !w(e.charCodeAt(h));) h++;
              h === r ? s = h : h !== p && (s = h + 1);
            }
          }
        }
      } else if (i1(i) && e.charCodeAt(1) === s1) {
        if (r <= 2) return t.root = t.dir = e, t;
        if (s = 2, w(e.charCodeAt(2))) {
          if (r === 3) return t.root = t.dir = e, t;
          s = 3;
        }
      }
      s > 0 && (t.root = e.slice(0, s));
      let n = -1,
        o = s,
        a = -1,
        c = !0,
        l = e.length - 1,
        u = 0;
      for (; l >= s; --l) {
        if (i = e.charCodeAt(l), w(i)) {
          if (!c) {
            o = l + 1;
            break;
          }
          continue;
        }
        a === -1 && (c = !1, a = l + 1), i === f1 ? n === -1 ? n = l : u !== 1 && (u = 1) : n !== -1 && (u = -1);
      }
      return a !== -1 && (n === -1 || u === 0 || u === 1 && n === a - 1 && n === o + 1 ? t.base = t.name = e.slice(o, a) : (t.name = e.slice(o, n), t.base = e.slice(o, a), t.ext = e.slice(n, a))), o > 0 && o !== s ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  Ps = (() => {
    if (H) {
      const e = /\\/g;
      return () => {
        const t = re().replace(e, "/");
        return t.slice(t.indexOf("/"));
      };
    }
    return () => re();
  })(),
  D = {
    resolve(...e) {
      let t = "",
        r = !1;
      for (let s = e.length - 1; s >= 0 && !r; s--) {
        const i = e[s];
        T(i, `paths[${s}]`), i.length !== 0 && (t = `${i}/${t}`, r = i.charCodeAt(0) === $);
      }
      if (!r) {
        const s = Ps();
        t = `${s}/${t}`, r = s.charCodeAt(0) === $;
      }
      return t = se(t, !r, "/", Le), r ? `/${t}` : t.length > 0 ? t : ".";
    },
    normalize(e) {
      if (T(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === $,
        r = e.charCodeAt(e.length - 1) === $;
      return e = se(e, !t, "/", Le), e.length === 0 ? t ? "/" : r ? "./" : "." : (r && (e += "/"), t ? `/${e}` : e);
    },
    isAbsolute(e) {
      return T(e, "path"), e.length > 0 && e.charCodeAt(0) === $;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const t = [];
      for (let r = 0; r < e.length; ++r) {
        const s = e[r];
        T(s, "path"), s.length > 0 && t.push(s);
      }
      return t.length === 0 ? "." : D.normalize(t.join("/"));
    },
    relative(e, t) {
      if (T(e, "from"), T(t, "to"), e === t || (e = D.resolve(e), t = D.resolve(t), e === t)) return "";
      const r = 1,
        s = e.length,
        i = s - r,
        n = 1,
        o = t.length - n,
        a = i < o ? i : o;
      let c = -1,
        l = 0;
      for (; l < a; l++) {
        const h = e.charCodeAt(r + l);
        if (h !== t.charCodeAt(n + l)) break;
        h === $ && (c = l);
      }
      if (l === a) if (o > a) {
        if (t.charCodeAt(n + l) === $) return t.slice(n + l + 1);
        if (l === 0) return t.slice(n + l);
      } else i > a && (e.charCodeAt(r + l) === $ ? c = l : l === 0 && (c = 0));
      let u = "";
      for (l = r + c + 1; l <= s; ++l) (l === s || e.charCodeAt(l) === $) && (u += u.length === 0 ? ".." : "/..");
      return `${u}${t.slice(n + c)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (T(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === $;
      let r = -1,
        s = !0;
      for (let i = e.length - 1; i >= 1; --i) if (e.charCodeAt(i) === $) {
        if (!s) {
          r = i;
          break;
        }
      } else s = !1;
      return r === -1 ? t ? "/" : "." : t && r === 1 ? "//" : e.slice(0, r);
    },
    basename(e, t) {
      t !== void 0 && T(t, "suffix"), T(e, "path");
      let r = 0,
        s = -1,
        i = !0,
        n;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (n = e.length - 1; n >= 0; --n) {
          const c = e.charCodeAt(n);
          if (c === $) {
            if (!i) {
              r = n + 1;
              break;
            }
          } else a === -1 && (i = !1, a = n + 1), o >= 0 && (c === t.charCodeAt(o) ? --o === -1 && (s = n) : (o = -1, s = a));
        }
        return r === s ? s = a : s === -1 && (s = e.length), e.slice(r, s);
      }
      for (n = e.length - 1; n >= 0; --n) if (e.charCodeAt(n) === $) {
        if (!i) {
          r = n + 1;
          break;
        }
      } else s === -1 && (i = !1, s = n + 1);
      return s === -1 ? "" : e.slice(r, s);
    },
    extname(e) {
      T(e, "path");
      let t = -1,
        r = 0,
        s = -1,
        i = !0,
        n = 0;
      for (let o = e.length - 1; o >= 0; --o) {
        const a = e[o];
        if (a === "/") {
          if (!i) {
            r = o + 1;
            break;
          }
          continue;
        }
        s === -1 && (i = !1, s = o + 1), a === "." ? t === -1 ? t = o : n !== 1 && (n = 1) : t !== -1 && (n = -1);
      }
      return t === -1 || s === -1 || n === 0 || n === 1 && t === s - 1 && t === r + 1 ? "" : e.slice(t, s);
    },
    format: yt.bind(null, "/"),
    parse(e) {
      T(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const r = e.charCodeAt(0) === $;
      let s;
      r ? (t.root = "/", s = 1) : s = 0;
      let i = -1,
        n = 0,
        o = -1,
        a = !0,
        c = e.length - 1,
        l = 0;
      for (; c >= s; --c) {
        const u = e.charCodeAt(c);
        if (u === $) {
          if (!a) {
            n = c + 1;
            break;
          }
          continue;
        }
        o === -1 && (a = !1, o = c + 1), u === f1 ? i === -1 ? i = c : l !== 1 && (l = 1) : i !== -1 && (l = -1);
      }
      if (o !== -1) {
        const u = n === 0 && r ? 1 : n;
        i === -1 || l === 0 || l === 1 && i === o - 1 && i === n + 1 ? t.base = t.name = e.slice(u, o) : (t.name = e.slice(u, i), t.base = e.slice(u, o), t.ext = e.slice(i, o));
      }
      return n > 0 ? t.dir = e.slice(0, n - 1) : r && (t.dir = "/"), t;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null
  };
D.win32 = O.win32 = O, D.posix = O.posix = D;
var wt = H ? O.normalize : D.normalize,
  L2 = H ? O.isAbsolute : D.isAbsolute,
  d1 = H ? O.join : D.join,
  Rs = H ? O.resolve : D.resolve,
  Is = H ? O.relative : D.relative,
  Ts = H ? O.dirname : D.dirname,
  E2 = H ? O.basename : D.basename,
  D2 = H ? O.extname : D.extname,
  k2 = H ? O.format : D.format,
  S2 = H ? O.parse : D.parse,
  P2 = H ? O.toNamespacedPath : D.toNamespacedPath,
  ie = H ? O.sep : D.sep,
  R2 = H ? O.delimiter : D.delimiter;
function xs(e) {
  return e;
}
var Os = class {
    constructor(e, t) {
      this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = xs) : (this._fn = t, this._computeKey = e.getCacheKey);
    }
    get(e) {
      const t = this._computeKey(e);
      return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
    }
  },
  Ee = class {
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
function Ms(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function Ns(e, t, r = 0, s = e.length, i = 0, n = t.length) {
  for (; r < s && i < n; r++, i++) {
    const c = e.charCodeAt(r),
      l = t.charCodeAt(i);
    if (c < l) return -1;
    if (c > l) return 1;
  }
  const o = s - r,
    a = n - i;
  return o < a ? -1 : o > a ? 1 : 0;
}
function bt(e, t, r = 0, s = e.length, i = 0, n = t.length) {
  for (; r < s && i < n; r++, i++) {
    let c = e.charCodeAt(r),
      l = t.charCodeAt(i);
    if (c === l) continue;
    if (c >= 128 || l >= 128) return Ns(e.toLowerCase(), t.toLowerCase(), r, s, i, n);
    Ct(c) && (c -= 32), Ct(l) && (l -= 32);
    const u = c - l;
    if (u !== 0) return u;
  }
  const o = s - r,
    a = n - i;
  return o < a ? -1 : o > a ? 1 : 0;
}
function Ct(e) {
  return e >= 97 && e <= 122;
}
function At(e) {
  return e >= 65 && e <= 90;
}
function $s(e, t) {
  return e.length === t.length && bt(e, t) === 0;
}
var Us = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/,
  zs = /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/,
  qs = /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/,
  I2 = new RegExp("(?:" + [Us.source, zs.source, qs.source].join("|") + ")", "g"),
  T2 = "\uFEFF",
  Fs = class B1 {
    static getInstance() {
      return B1._INSTANCE || (B1._INSTANCE = new B1()), B1._INSTANCE;
    }
    constructor() {
      this._data = Ws();
    }
    getGraphemeBreakType(t) {
      if (t < 32) return t === 10 ? 3 : t === 13 ? 2 : 4;
      if (t < 127) return 0;
      const r = this._data,
        s = r.length / 3;
      let i = 1;
      for (; i <= s;) if (t < r[3 * i]) i = 2 * i;else if (t > r[3 * i + 1]) i = 2 * i + 1;else return r[3 * i + 2];
      return 0;
    }
  };
Fs._INSTANCE = null;