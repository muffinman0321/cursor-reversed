var Mve = class {
    constructor(e, n, a = PB()) {
      this._errorHandler = e, this.threshold = n, this.name = a, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, n) {
      const a = this.threshold;
      if (a <= 0 || n < a) return;
      this._stacks || (this._stacks = new Map());
      const r = e.value,
        s = this._stacks.get(r) || 0;
      if (this._stacks.set(r, s + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = a * .5;
        const [o, i] = this.getMostFrequentStack(),
          l = `[${this.name}] potential listener LEAK detected, having ${n} listeners already. MOST frequent listener (${i}):`;
        console.warn(l), console.warn(o);
        const m = i / n > .3 ? "dominated" : "popular",
          d = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          u = new bB(m, l, o, n, d);
        this._errorHandler(u), Pc(u, "emitter_listener_leak");
      }
      return () => {
        const o = this._stacks.get(r) || 0;
        o <= 1 ? this._stacks.delete(r) : this._stacks.set(r, o - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        n = 0;
      for (const [a, r] of this._stacks) (!e || n < r) && (e = [a, r], n = r);
      return e;
    }
  },
  WA = class n_e {
    constructor(n) {
      this.value = n;
    }
    static create() {
      const n = new Error();
      return new n_e(n.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  bB = class extends Error {
    constructor(e, n, a, r, s) {
      super(s ? `[${s}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = r, this.details = n, this.stack = a;
    }
  },
  Ove = class extends bB {
    constructor(e, n, a, r, s) {
      super(e, n, a, r, s), this.name = "ListenerRefusalError";
    }
  },
  Th = class {
    constructor(e) {
      this.value = e;
    }
  },
  Pve = 2,
  KA = (e, n) => {
    if (e instanceof Th) n(e);else for (let a = 0; a < e.length; a++) {
      const r = e[a];
      r && n(r);
    }
  },
  w = class {
    constructor(e) {
      this._size = 0, this._options = e, (OB > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? OB, this._leakWarningName = this._options?.leakWarningName ?? PB(), this._leakWarningErrorHandler = this._options?.onListenerError ?? On), this._perfMon = this._options?._profName ? new Ave(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new Mve(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (MB) {
            const e = this._listeners;
            queueMicrotask(() => {
              KA(e, n => n.stack?.print());
            });
          }
          KA(this._listeners, e => {
            e.value = void 0;
          }), this._listeners = void 0, this._size = 0;
        }
        this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
      }
    }
    get event() {
      return this._event ??= (e, n, a) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const l = this._getLeakageMonitor();
          if (l) {
            const m = `[${l.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${l.threshold})`;
            console.warn(m);
            const d = l.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              u = d[1] / this._size > .3 ? "dominated" : "popular",
              p = new Ove(u, `${m}. HINT: Stack shows most frequent listener (${d[1]}-times)`, d[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || On)(p), Pc(p, "emitter_listener_refusal"), pe.None;
          }
        }
        if (this._disposed) {
          const l = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return Pc(l, "emitter_use_after_dispose"), pe.None;
        }
        n && (e = e.bind(n));
        const r = new Th(e);
        let s, o;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const l = this._getLeakageMonitor();
          l && (r.stack = WA.create(), s = l.check(r.stack, this._size + 1));
        }
        MB && (r.stack = o ?? WA.create()), this._listeners ? this._listeners instanceof Th ? (this._deliveryQueue ??= new bve(), this._listeners = [this._listeners, r]) : this._listeners.push(r) : (this._options?.onWillAddFirstListener?.(this), this._listeners = r, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const i = de(() => {
          s?.(), this._removeListener(r);
        });
        return a instanceof ke ? a.add(i) : Array.isArray(a) && a.push(i), i;
      }, this._event;
    }
    _removeListener(e) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const n = this._listeners,
        a = n.indexOf(e);
      if (a === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, n[a] = void 0;
      const r = this._deliveryQueue.current === this;
      if (this._size * Pve <= n.length) {
        let s = 0;
        for (let o = 0; o < n.length; o++) n[o] ? n[s++] = n[o] : r && s < this._deliveryQueue.end && (this._deliveryQueue.end--, s < this._deliveryQueue.i && this._deliveryQueue.i--);
        n.length = s;
      }
    }
    _deliver(e, n) {
      if (!e) return;
      const a = this._options?.onListenerError || On;
      if (!a) {
        e.value(n);
        return;
      }
      try {
        e.value(n);
      } catch (r) {
        a(r);
      }
    }
    _deliverQueue(e) {
      const n = e.current._listeners;
      for (; e.i < e.end;) this._deliver(n[e.i++], e.value);
      e.reset();
    }
    fire(e) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof Th) this._deliver(this._listeners, e);else {
        const n = this._deliveryQueue;
        n.enqueue(this, e, this._listeners.length), this._deliverQueue(n);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  bve = class {
    constructor() {
      this.i = -1, this.end = 0;
    }
    enqueue(e, n, a) {
      this.i = 0, this.end = a, this.current = e, this.value = n;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  },
  gh = class extends w {
    async fireAsync(e, n, a) {
      if (this._listeners) for (this._asyncDeliveryQueue || (this._asyncDeliveryQueue = new yp()), KA(this._listeners, r => this._asyncDeliveryQueue.push([r.value, e])); this._asyncDeliveryQueue.size > 0 && !n.isCancellationRequested;) {
        const [r, s] = this._asyncDeliveryQueue.shift(),
          o = [],
          i = {
            ...s,
            token: n,
            waitUntil: l => {
              if (Object.isFrozen(o)) throw new Error("waitUntil can NOT be called asynchronous");
              a && (l = a(l, r)), o.push(l);
            }
          };
        try {
          r(i);
        } catch (l) {
          On(l);
          continue;
        }
        Object.freeze(o), await Promise.allSettled(o).then(l => {
          for (const m of l) m.status === "rejected" && On(m.reason);
        });
      }
    }
  },
  Cp = class extends w {
    constructor(e) {
      super(e), this._isPaused = 0, this._eventQueue = new yp(), this._mergeFn = e?.merge;
    }
    get isPaused() {
      return this._isPaused !== 0;
    }
    pause() {
      this._isPaused++;
    }
    resume() {
      if (this._isPaused !== 0 && --this._isPaused === 0) if (this._mergeFn) {
        if (this._eventQueue.size > 0) {
          const e = Array.from(this._eventQueue);
          this._eventQueue.clear(), super.fire(this._mergeFn(e));
        }
      } else for (; !this._isPaused && this._eventQueue.size !== 0;) super.fire(this._eventQueue.shift());
    }
    fire(e) {
      this._size && (this._isPaused !== 0 ? this._eventQueue.push(e) : super.fire(e));
    }
  },
  Dve = class extends Cp {
    constructor(e) {
      super(e), this._delay = e.delay ?? 100;
    }
    fire(e) {
      this._handle || (this.pause(), this._handle = setTimeout(() => {
        this._handle = void 0, this.resume();
      }, this._delay)), super.fire(e);
    }
  },
  DB = class {
    constructor() {
      this.listening = !1, this.inputEvent = De.None, this.emitter = new w({
        onDidAddFirstListener: () => {
          this.listening = !0, this.inputEventListener?.dispose(), this.inputEventListener = new va(), this.inputEventListener.value = this.inputEvent(this.emitter.fire, this.emitter);
        },
        onDidRemoveLastListener: () => {
          this.listening = !1, this.inputEventListener?.dispose(), this.inputEventListener = void 0;
        }
      }), this.event = this.emitter.event;
    }
    set input(e) {
      this.inputEvent = e, this.listening && (this.inputEventListener ??= new va(), this.inputEventListener.value = e(this.emitter.fire, this.emitter));
    }
    dispose() {
      this.inputEventListener?.dispose(), this.inputEventListener = void 0, this.inputEvent = De.None, this.emitter.dispose();
    }
  },
  UB = Object.freeze(function (e, n) {
    const a = setTimeout(e.bind(n), 0);
    return {
      dispose() {
        clearTimeout(a);
      }
    };
  }),
  Cn;
(e => {
  function n(a) {
    return a === e.None || a === e.Cancelled || a instanceof kh ? !0 : !a || typeof a != "object" ? !1 : typeof a.isCancellationRequested == "boolean" && typeof a.onCancellationRequested == "function";
  }
  e.isCancellationToken = n, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: De.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: UB
  });
})(Cn || (Cn = {}));
var kh = class {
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
      return this._isCancelled ? UB : (this._emitter || (this._emitter = new w()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  },
  on = class {
    constructor(e) {
      this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
    }
    get token() {
      return this._token || (this._token = new kh()), this._token;
    }
    cancel() {
      this._token ? this._token instanceof kh && this._token.cancel() : this._token = Cn.Cancelled;
    }
    dispose(e = !1) {
      e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof kh && this._token.dispose() : this._token = Cn.None;
    }
  };
function Uve(e) {
  const n = new on();
  let a;
  e && (e.aborted ? n.cancel() : (a = () => n.cancel(), e.addEventListener("abort", a, {
    once: !0
  })));
  const r = () => {
    e && a && e.removeEventListener("abort", a), n.dispose();
  };
  return {
    get token() {
      return n.token;
    },
    dispose: r,
    [Symbol.dispose]: r
  };
}
T(), T(), T();
var wve = 65,
  Lve = 97,
  Gve = 90,
  xve = 122,
  Dl = 46,
  $a = 47,
  Vt = 92,
  ko = 58,
  Bve = 63,
  wB = class extends Error {
    constructor(e, n, a) {
      let r;
      typeof n == "string" && n.indexOf("not ") === 0 ? (r = "must not be", n = n.replace(/^not /, "")) : r = "must be";
      const s = e.indexOf(".") !== -1 ? "property" : "argument";
      let o = `The "${e}" ${s} ${r} of type ${n}`;
      o += `. Received type ${typeof a}`, super(o), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function Fve(e, n) {
  if (e === null || typeof e != "object") throw new wB(n, "Object", e);
}
function ha(e, n) {
  if (typeof e != "string") throw new wB(n, "string", e);
}
var Wt = Eke === "win32";
function an(e) {
  return e === $a || e === Vt;
}
function $A(e) {
  return e === $a;
}
function vo(e) {
  return e >= wve && e <= Gve || e >= Lve && e <= xve;
}
function vh(e, n, a, r) {
  let s = "",
    o = 0,
    i = -1,
    l = 0,
    m = 0;
  for (let d = 0; d <= e.length; ++d) {
    if (d < e.length) m = e.charCodeAt(d);else {
      if (r(m)) break;
      m = $a;
    }
    if (r(m)) {
      if (!(i === d - 1 || l === 1)) if (l === 2) {
        if (s.length < 2 || o !== 2 || s.charCodeAt(s.length - 1) !== Dl || s.charCodeAt(s.length - 2) !== Dl) {
          if (s.length > 2) {
            const u = s.lastIndexOf(a);
            u === -1 ? (s = "", o = 0) : (s = s.slice(0, u), o = s.length - 1 - s.lastIndexOf(a)), i = d, l = 0;
            continue;
          } else if (s.length !== 0) {
            s = "", o = 0, i = d, l = 0;
            continue;
          }
        }
        n && (s += s.length > 0 ? `${a}..` : "..", o = 2);
      } else s.length > 0 ? s += `${a}${e.slice(i + 1, d)}` : s = e.slice(i + 1, d), o = d - i - 1;
      i = d, l = 0;
    } else m === Dl && l !== -1 ? ++l : l = -1;
  }
  return s;
}
function qve(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function LB(e, n) {
  Fve(n, "pathObject");
  const a = n.dir || n.root,
    r = n.base || `${n.name || ""}${qve(n.ext)}`;
  return a ? a === n.root ? `${a}${r}` : `${a}${e}${r}` : r;
}
var fa = {
    resolve(...e) {
      let n = "",
        a = "",
        r = !1;
      for (let s = e.length - 1; s >= -1; s--) {
        let o;
        if (s >= 0) {
          if (o = e[s], ha(o, `paths[${s}]`), o.length === 0) continue;
        } else n.length === 0 ? o = Il() : (o = Al[`=${n}`] || Il(), (o === void 0 || o.slice(0, 2).toLowerCase() !== n.toLowerCase() && o.charCodeAt(2) === Vt) && (o = `${n}\\`));
        const i = o.length;
        let l = 0,
          m = "",
          d = !1;
        const u = o.charCodeAt(0);
        if (i === 1) an(u) && (l = 1, d = !0);else if (an(u)) {
          if (d = !0, an(o.charCodeAt(1))) {
            let p = 2,
              _ = p;
            for (; p < i && !an(o.charCodeAt(p));) p++;
            if (p < i && p !== _) {
              const g = o.slice(_, p);
              for (_ = p; p < i && an(o.charCodeAt(p));) p++;
              if (p < i && p !== _) {
                for (_ = p; p < i && !an(o.charCodeAt(p));) p++;
                (p === i || p !== _) && (m = `\\\\${g}\\${o.slice(_, p)}`, l = p);
              }
            }
          } else l = 1;
        } else vo(u) && o.charCodeAt(1) === ko && (m = o.slice(0, 2), l = 2, i > 2 && an(o.charCodeAt(2)) && (d = !0, l = 3));
        if (m.length > 0) if (n.length > 0) {
          if (m.toLowerCase() !== n.toLowerCase()) continue;
        } else n = m;
        if (r) {
          if (n.length > 0) break;
        } else if (a = `${o.slice(l)}\\${a}`, r = d, d && n.length > 0) break;
      }
      return a = vh(a, !r, "\\", an), r ? `${n}\\${a}` : `${n}${a}` || ".";
    },
    normalize(e) {
      ha(e, "path");
      const n = e.length;
      if (n === 0) return ".";
      let a = 0,
        r,
        s = !1;
      const o = e.charCodeAt(0);
      if (n === 1) return $A(o) ? "\\" : e;
      if (an(o)) {
        if (s = !0, an(e.charCodeAt(1))) {
          let l = 2,
            m = l;
          for (; l < n && !an(e.charCodeAt(l));) l++;
          if (l < n && l !== m) {
            const d = e.slice(m, l);
            for (m = l; l < n && an(e.charCodeAt(l));) l++;
            if (l < n && l !== m) {
              for (m = l; l < n && !an(e.charCodeAt(l));) l++;
              if (l === n) return `\\\\${d}\\${e.slice(m)}\\`;
              l !== m && (r = `\\\\${d}\\${e.slice(m, l)}`, a = l);
            }
          }
        } else a = 1;
      } else vo(o) && e.charCodeAt(1) === ko && (r = e.slice(0, 2), a = 2, n > 2 && an(e.charCodeAt(2)) && (s = !0, a = 3));
      let i = a < n ? vh(e.slice(a), !s, "\\", an) : "";
      if (i.length === 0 && !s && (i = "."), i.length > 0 && an(e.charCodeAt(n - 1)) && (i += "\\"), !s && r === void 0 && e.includes(":")) {
        if (i.length >= 2 && vo(i.charCodeAt(0)) && i.charCodeAt(1) === ko) return `.\\${i}`;
        let l = e.indexOf(":");
        do if (l === n - 1 || an(e.charCodeAt(l + 1))) return `.\\${i}`; while ((l = e.indexOf(":", l + 1)) !== -1);
      }
      return r === void 0 ? s ? `\\${i}` : i : s ? `${r}\\${i}` : `${r}${i}`;
    },
    isAbsolute(e) {
      ha(e, "path");
      const n = e.length;
      if (n === 0) return !1;
      const a = e.charCodeAt(0);
      return an(a) || n > 2 && vo(a) && e.charCodeAt(1) === ko && an(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let n, a;
      for (let o = 0; o < e.length; ++o) {
        const i = e[o];
        ha(i, "path"), i.length > 0 && (n === void 0 ? n = a = i : n += `\\${i}`);
      }
      if (n === void 0) return ".";
      let r = !0,
        s = 0;
      if (typeof a == "string" && an(a.charCodeAt(0))) {
        ++s;
        const o = a.length;
        o > 1 && an(a.charCodeAt(1)) && (++s, o > 2 && (an(a.charCodeAt(2)) ? ++s : r = !1));
      }
      if (r) {
        for (; s < n.length && an(n.charCodeAt(s));) s++;
        s >= 2 && (n = `\\${n.slice(s)}`);
      }
      return fa.normalize(n);
    },
    relative(e, n) {
      if (ha(e, "from"), ha(n, "to"), e === n) return "";
      const a = fa.resolve(e),
        r = fa.resolve(n);
      if (a === r || (e = a.toLowerCase(), n = r.toLowerCase(), e === n)) return "";
      if (a.length !== e.length || r.length !== n.length) {
        const v = a.split("\\"),
          R = r.split("\\");
        v[v.length - 1] === "" && v.pop(), R[R.length - 1] === "" && R.pop();
        const E = v.length,
          S = R.length,
          C = E < S ? E : S;
        let I;
        for (I = 0; I < C && v[I].toLowerCase() === R[I].toLowerCase(); I++);
        return I === 0 ? r : I === C ? S > C ? R.slice(I).join("\\") : E > C ? "..\\".repeat(E - 1 - I) + ".." : "" : "..\\".repeat(E - I) + R.slice(I).join("\\");
      }
      let s = 0;
      for (; s < e.length && e.charCodeAt(s) === Vt;) s++;
      let o = e.length;
      for (; o - 1 > s && e.charCodeAt(o - 1) === Vt;) o--;
      const i = o - s;
      let l = 0;
      for (; l < n.length && n.charCodeAt(l) === Vt;) l++;
      let m = n.length;
      for (; m - 1 > l && n.charCodeAt(m - 1) === Vt;) m--;
      const d = m - l,
        u = i < d ? i : d;
      let p = -1,
        _ = 0;
      for (; _ < u; _++) {
        const v = e.charCodeAt(s + _);
        if (v !== n.charCodeAt(l + _)) break;
        v === Vt && (p = _);
      }
      if (_ !== u) {
        if (p === -1) return r;
      } else {
        if (d > u) {
          if (n.charCodeAt(l + _) === Vt) return r.slice(l + _ + 1);
          if (_ === 2) return r.slice(l + _);
        }
        i > u && (e.charCodeAt(s + _) === Vt ? p = _ : _ === 2 && (p = 3)), p === -1 && (p = 0);
      }
      let g = "";
      for (_ = s + p + 1; _ <= o; ++_) (_ === o || e.charCodeAt(_) === Vt) && (g += g.length === 0 ? ".." : "\\..");
      return l += p, g.length > 0 ? `${g}${r.slice(l, m)}` : (r.charCodeAt(l) === Vt && ++l, r.slice(l, m));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const n = fa.resolve(e);
      if (n.length <= 2) return e;
      if (n.charCodeAt(0) === Vt) {
        if (n.charCodeAt(1) === Vt) {
          const a = n.charCodeAt(2);
          if (a !== Bve && a !== Dl) return `\\\\?\\UNC\\${n.slice(2)}`;
        }
      } else if (vo(n.charCodeAt(0)) && n.charCodeAt(1) === ko && n.charCodeAt(2) === Vt) return `\\\\?\\${n}`;
      return n;
    },
    dirname(e) {
      ha(e, "path");
      const n = e.length;
      if (n === 0) return ".";
      let a = -1,
        r = 0;
      const s = e.charCodeAt(0);
      if (n === 1) return an(s) ? e : ".";
      if (an(s)) {
        if (a = r = 1, an(e.charCodeAt(1))) {
          let l = 2,
            m = l;
          for (; l < n && !an(e.charCodeAt(l));) l++;
          if (l < n && l !== m) {
            for (m = l; l < n && an(e.charCodeAt(l));) l++;
            if (l < n && l !== m) {
              for (m = l; l < n && !an(e.charCodeAt(l));) l++;
              if (l === n) return e;
              l !== m && (a = r = l + 1);
            }
          }
        }
      } else vo(s) && e.charCodeAt(1) === ko && (a = n > 2 && an(e.charCodeAt(2)) ? 3 : 2, r = a);
      let o = -1,
        i = !0;
      for (let l = n - 1; l >= r; --l) if (an(e.charCodeAt(l))) {
        if (!i) {
          o = l;
          break;
        }
      } else i = !1;
      if (o === -1) {
        if (a === -1) return ".";
        o = a;
      }
      return e.slice(0, o);
    },
    basename(e, n) {
      n !== void 0 && ha(n, "suffix"), ha(e, "path");
      let a = 0,
        r = -1,
        s = !0,
        o;
      if (e.length >= 2 && vo(e.charCodeAt(0)) && e.charCodeAt(1) === ko && (a = 2), n !== void 0 && n.length > 0 && n.length <= e.length) {
        if (n === e) return "";
        let i = n.length - 1,
          l = -1;
        for (o = e.length - 1; o >= a; --o) {
          const m = e.charCodeAt(o);
          if (an(m)) {
            if (!s) {
              a = o + 1;
              break;
            }
          } else l === -1 && (s = !1, l = o + 1), i >= 0 && (m === n.charCodeAt(i) ? --i === -1 && (r = o) : (i = -1, r = l));
        }
        return a === r ? r = l : r === -1 && (r = e.length), e.slice(a, r);
      }
      for (o = e.length - 1; o >= a; --o) if (an(e.charCodeAt(o))) {
        if (!s) {
          a = o + 1;
          break;
        }
      } else r === -1 && (s = !1, r = o + 1);
      return r === -1 ? "" : e.slice(a, r);
    },
    extname(e) {
      ha(e, "path");
      let n = 0,
        a = -1,
        r = 0,
        s = -1,
        o = !0,
        i = 0;
      e.length >= 2 && e.charCodeAt(1) === ko && vo(e.charCodeAt(0)) && (n = r = 2);
      for (let l = e.length - 1; l >= n; --l) {
        const m = e.charCodeAt(l);
        if (an(m)) {
          if (!o) {
            r = l + 1;
            break;
          }
          continue;
        }
        s === -1 && (o = !1, s = l + 1), m === Dl ? a === -1 ? a = l : i !== 1 && (i = 1) : a !== -1 && (i = -1);
      }
      return a === -1 || s === -1 || i === 0 || i === 1 && a === s - 1 && a === r + 1 ? "" : e.slice(a, s);
    },
    format: LB.bind(null, "\\"),
    parse(e) {
      ha(e, "path");
      const n = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return n;
      const a = e.length;
      let r = 0,
        s = e.charCodeAt(0);
      if (a === 1) return an(s) ? (n.root = n.dir = e, n) : (n.base = n.name = e, n);
      if (an(s)) {
        if (r = 1, an(e.charCodeAt(1))) {
          let p = 2,
            _ = p;
          for (; p < a && !an(e.charCodeAt(p));) p++;
          if (p < a && p !== _) {
            for (_ = p; p < a && an(e.charCodeAt(p));) p++;
            if (p < a && p !== _) {
              for (_ = p; p < a && !an(e.charCodeAt(p));) p++;
              p === a ? r = p : p !== _ && (r = p + 1);
            }
          }
        }
      } else if (vo(s) && e.charCodeAt(1) === ko) {
        if (a <= 2) return n.root = n.dir = e, n;
        if (r = 2, an(e.charCodeAt(2))) {
          if (a === 3) return n.root = n.dir = e, n;
          r = 3;
        }
      }
      r > 0 && (n.root = e.slice(0, r));
      let o = -1,
        i = r,
        l = -1,
        m = !0,
        d = e.length - 1,
        u = 0;
      for (; d >= r; --d) {
        if (s = e.charCodeAt(d), an(s)) {
          if (!m) {
            i = d + 1;
            break;
          }
          continue;
        }
        l === -1 && (m = !1, l = d + 1), s === Dl ? o === -1 ? o = d : u !== 1 && (u = 1) : o !== -1 && (u = -1);
      }
      return l !== -1 && (o === -1 || u === 0 || u === 1 && o === l - 1 && o === i + 1 ? n.base = n.name = e.slice(i, l) : (n.name = e.slice(i, o), n.base = e.slice(i, l), n.ext = e.slice(o, l))), i > 0 && i !== r ? n.dir = e.slice(0, i - 1) : n.dir = n.root, n;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  Hve = (() => {
    if (Wt) {
      const e = /\\/g;
      return () => {
        const n = Il().replace(e, "/");
        return n.slice(n.indexOf("/"));
      };
    }
    return () => Il();
  })(),
  ln = {
    resolve(...e) {
      let n = "",
        a = !1;
      for (let r = e.length - 1; r >= 0 && !a; r--) {
        const s = e[r];
        ha(s, `paths[${r}]`), s.length !== 0 && (n = `${s}/${n}`, a = s.charCodeAt(0) === $a);
      }
      if (!a) {
        const r = Hve();
        n = `${r}/${n}`, a = r.charCodeAt(0) === $a;
      }
      return n = vh(n, !a, "/", $A), a ? `/${n}` : n.length > 0 ? n : ".";
    },
    normalize(e) {
      if (ha(e, "path"), e.length === 0) return ".";
      const n = e.charCodeAt(0) === $a,
        a = e.charCodeAt(e.length - 1) === $a;
      return e = vh(e, !n, "/", $A), e.length === 0 ? n ? "/" : a ? "./" : "." : (a && (e += "/"), n ? `/${e}` : e);
    },
    isAbsolute(e) {
      return ha(e, "path"), e.length > 0 && e.charCodeAt(0) === $a;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const n = [];
      for (let a = 0; a < e.length; ++a) {
        const r = e[a];
        ha(r, "path"), r.length > 0 && n.push(r);
      }
      return n.length === 0 ? "." : ln.normalize(n.join("/"));
    },
    relative(e, n) {
      if (ha(e, "from"), ha(n, "to"), e === n || (e = ln.resolve(e), n = ln.resolve(n), e === n)) return "";
      const a = 1,
        r = e.length,
        s = r - a,
        o = 1,
        i = n.length - o,
        l = s < i ? s : i;
      let m = -1,
        d = 0;
      for (; d < l; d++) {
        const p = e.charCodeAt(a + d);
        if (p !== n.charCodeAt(o + d)) break;
        p === $a && (m = d);
      }
      if (d === l) if (i > l) {
        if (n.charCodeAt(o + d) === $a) return n.slice(o + d + 1);
        if (d === 0) return n.slice(o + d);
      } else s > l && (e.charCodeAt(a + d) === $a ? m = d : d === 0 && (m = 0));
      let u = "";
      for (d = a + m + 1; d <= r; ++d) (d === r || e.charCodeAt(d) === $a) && (u += u.length === 0 ? ".." : "/..");
      return `${u}${n.slice(o + m)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (ha(e, "path"), e.length === 0) return ".";
      const n = e.charCodeAt(0) === $a;
      let a = -1,
        r = !0;
      for (let s = e.length - 1; s >= 1; --s) if (e.charCodeAt(s) === $a) {
        if (!r) {
          a = s;
          break;
        }
      } else r = !1;
      return a === -1 ? n ? "/" : "." : n && a === 1 ? "//" : e.slice(0, a);
    },
    basename(e, n) {
      n !== void 0 && ha(n, "suffix"), ha(e, "path");
      let a = 0,
        r = -1,
        s = !0,
        o;
      if (n !== void 0 && n.length > 0 && n.length <= e.length) {
        if (n === e) return "";
        let i = n.length - 1,
          l = -1;
        for (o = e.length - 1; o >= 0; --o) {
          const m = e.charCodeAt(o);
          if (m === $a) {
            if (!s) {
              a = o + 1;
              break;
            }
          } else l === -1 && (s = !1, l = o + 1), i >= 0 && (m === n.charCodeAt(i) ? --i === -1 && (r = o) : (i = -1, r = l));
        }
        return a === r ? r = l : r === -1 && (r = e.length), e.slice(a, r);
      }
      for (o = e.length - 1; o >= 0; --o) if (e.charCodeAt(o) === $a) {
        if (!s) {
          a = o + 1;
          break;
        }
      } else r === -1 && (s = !1, r = o + 1);
      return r === -1 ? "" : e.slice(a, r);
    },
    extname(e) {
      ha(e, "path");
      let n = -1,
        a = 0,
        r = -1,
        s = !0,
        o = 0;
      for (let i = e.length - 1; i >= 0; --i) {
        const l = e[i];
        if (l === "/") {
          if (!s) {
            a = i + 1;
            break;
          }
          continue;
        }
        r === -1 && (s = !1, r = i + 1), l === "." ? n === -1 ? n = i : o !== 1 && (o = 1) : n !== -1 && (o = -1);
      }
      return n === -1 || r === -1 || o === 0 || o === 1 && n === r - 1 && n === a + 1 ? "" : e.slice(n, r);
    },
    format: LB.bind(null, "/"),
    parse(e) {
      ha(e, "path");
      const n = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return n;
      const a = e.charCodeAt(0) === $a;
      let r;
      a ? (n.root = "/", r = 1) : r = 0;
      let s = -1,
        o = 0,
        i = -1,
        l = !0,
        m = e.length - 1,
        d = 0;
      for (; m >= r; --m) {
        const u = e.charCodeAt(m);
        if (u === $a) {
          if (!l) {
            o = m + 1;
            break;
          }
          continue;
        }
        i === -1 && (l = !1, i = m + 1), u === Dl ? s === -1 ? s = m : d !== 1 && (d = 1) : s !== -1 && (d = -1);
      }
      if (i !== -1) {
        const u = o === 0 && a ? 1 : o;
        s === -1 || d === 0 || d === 1 && s === i - 1 && s === o + 1 ? n.base = n.name = e.slice(u, i) : (n.name = e.slice(u, s), n.base = e.slice(u, i), n.ext = e.slice(s, i));
      }
      return o > 0 ? n.dir = e.slice(0, o - 1) : a && (n.dir = "/"), n;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null
  };
ln.win32 = fa.win32 = fa, ln.posix = fa.posix = ln;
var ho = Wt ? fa.normalize : ln.normalize,
  Sr = Wt ? fa.isAbsolute : ln.isAbsolute,
  dn = Wt ? fa.join : ln.join,
  Vve = Wt ? fa.resolve : ln.resolve,
  Ul = Wt ? fa.relative : ln.relative,
  Et = Wt ? fa.dirname : ln.dirname,
  Zn = Wt ? fa.basename : ln.basename,
  hh = Wt ? fa.extname : ln.extname,
  OTt = Wt ? fa.format : ln.format,
  PTt = Wt ? fa.parse : ln.parse,
  bTt = Wt ? fa.toNamespacedPath : ln.toNamespacedPath,
  Yn = Wt ? fa.sep : ln.sep,
  GB = Wt ? fa.delimiter : ln.delimiter;
T(), T();
function Wve(e) {
  return e;
}
var Kve = class {
  constructor(e, n) {
    this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = Wve) : (this._fn = n, this._computeKey = e.getCacheKey);
  }
  get(e) {
    const n = this._computeKey(e);
    return this.lastArgKey !== n && (this.lastArgKey = n, this.lastCache = this._fn(e)), this.lastCache;
  }
};
T();
var nt = class {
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
T();
function fh(e) {
  return !e || typeof e != "string" ? !0 : e.trim().length === 0;
}
var $ve = /{([^}]+)}/g;
function xB(e, n) {
  return Object.keys(n).length === 0 ? e : e.replace($ve, (a, r) => n[r] ?? a);
}
function Ei(e) {
  return e.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
}
function zve(e, n) {
  let a = 0,
    r = e.indexOf(n);
  for (; r !== -1;) a++, r = e.indexOf(n, r + n.length);
  return a;
}
function Ri(e, n) {
  if (!e || !n) return e;
  const a = n.length,
    r = e.length;
  if (a === 1) {
    let o = r;
    const i = n.charCodeAt(0);
    for (; o > 0 && e.charCodeAt(o - 1) === i;) o--;
    return e.substring(0, o);
  }
  let s = r;
  for (; s > 0 && e.endsWith(n, s);) s -= a;
  return e.substring(0, s);
}
function Yve(e) {
  return e.replace(/\*/g, "");
}
function BB(e, n, a = {}) {
  if (!e) throw new Error("Cannot create regex from empty string");
  n || (e = Ei(e)), a.wholeWord && (/\B/.test(e.charAt(0)) || (e = "\\b" + e), /\B/.test(e.charAt(e.length - 1)) || (e = e + "\\b"));
  let r = "";
  return a.global && (r += "g"), a.matchCase || (r += "i"), a.multiline && (r += "m"), a.unicode && (r += "u"), new RegExp(e, r);
}
function FB(e) {
  return e.source === "^" || e.source === "^$" || e.source === "$" || e.source === "^\\s*$" ? !1 : !!(e.exec("") && e.lastIndex === 0);
}
function zA(e) {
  return e.split(/\r\n|\r|\n/);
}
function YA(e) {
  for (let n = 0, a = e.length; n < a; n++) {
    const r = e.charCodeAt(n);
    if (r !== 32 && r !== 9) return n;
  }
  return -1;
}
function jve(e, n = e.length - 1) {
  for (let a = n; a >= 0; a--) {
    const r = e.charCodeAt(a);
    if (r !== 32 && r !== 9) return a;
  }
  return -1;
}
function wl(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function jA(e, n, a = 0, r = e.length, s = 0, o = n.length) {
  for (; a < r && s < o; a++, s++) {
    const m = e.charCodeAt(a),
      d = n.charCodeAt(s);
    if (m < d) return -1;
    if (m > d) return 1;
  }
  const i = r - a,
    l = o - s;
  return i < l ? -1 : i > l ? 1 : 0;
}
function qB(e, n) {
  return Ll(e, n, 0, e.length, 0, n.length);
}
function Ll(e, n, a = 0, r = e.length, s = 0, o = n.length) {
  for (; a < r && s < o; a++, s++) {
    let m = e.charCodeAt(a),
      d = n.charCodeAt(s);
    if (m === d) continue;
    if (m >= 128 || d >= 128) return jA(e.toLowerCase(), n.toLowerCase(), a, r, s, o);
    HB(m) && (m -= 32), HB(d) && (d -= 32);
    const u = m - d;
    if (u !== 0) return u;
  }
  const i = r - a,
    l = o - s;
  return i < l ? -1 : i > l ? 1 : 0;
}
function HB(e) {
  return e >= 97 && e <= 122;
}
function VB(e) {
  return e >= 65 && e <= 90;
}
function yr(e, n) {
  return e.length === n.length && Ll(e, n) === 0;
}
function XA(e, n) {
  const a = n.length;
  return n.length > e.length ? !1 : Ll(e, n, 0, a) === 0;
}
function Xve(e, n) {
  const a = e.length,
    r = a - n.length;
  return r >= 0 && Ll(e, n, r, a) === 0;
}
function Jve(e, n) {
  const a = Math.min(e.length, n.length);
  let r;
  for (r = 0; r < a; r++) if (e.charCodeAt(r) !== n.charCodeAt(r)) return r;
  return a;
}
function Eh(e) {
  return 55296 <= e && e <= 56319;
}
function Rh(e) {
  return 56320 <= e && e <= 57343;
}
function JA(e, n) {
  return (e - 55296 << 10) + (n - 56320) + 65536;
}
function WB(e, n, a) {
  const r = e.charCodeAt(a);
  if (Eh(r) && a + 1 < n) {
    const s = e.charCodeAt(a + 1);
    if (Rh(s)) return JA(r, s);
  }
  return r;
}
function Qve(e, n) {
  const a = e.charCodeAt(n - 1);
  if (Rh(a) && n > 1) {
    const r = e.charCodeAt(n - 2);
    if (Eh(r)) return JA(r, a);
  }
  return a;
}