var Iu = class {
    constructor(e, t, n = Io()) {
      this._errorHandler = e, this.threshold = t, this.name = n, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, t) {
      const n = this.threshold;
      if (n <= 0 || t < n) return;
      this._stacks || (this._stacks = new Map());
      const a = e.value,
        s = this._stacks.get(a) || 0;
      if (this._stacks.set(a, s + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = n * .5;
        const [r, o] = this.getMostFrequentStack(),
          l = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${o}):`;
        console.warn(l), console.warn(r);
        const c = o / t > .3 ? "dominated" : "popular",
          u = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          d = new No(c, l, r, t, u);
        this._errorHandler(d), yt(d, "emitter_listener_leak");
      }
      return () => {
        const r = this._stacks.get(a) || 0;
        r <= 1 ? this._stacks.delete(a) : this._stacks.set(a, r - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        t = 0;
      for (const [n, a] of this._stacks) (!e || t < a) && (e = [n, a], t = a);
      return e;
    }
  },
  ur = class y1 {
    constructor(t) {
      this.value = t;
    }
    static create() {
      const t = new Error();
      return new y1(t.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  No = class extends Error {
    constructor(e, t, n, a, s) {
      super(s ? `[${s}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = a, this.details = t, this.stack = n;
    }
  },
  Nu = class extends No {
    constructor(e, t, n, a, s) {
      super(e, t, n, a, s), this.name = "ListenerRefusalError";
    }
  },
  Ma = class {
    constructor(e) {
      this.value = e;
    }
  },
  Du = 2,
  Do = (e, t) => {
    if (e instanceof Ma) t(e);else for (let n = 0; n < e.length; n++) {
      const a = e[n];
      a && t(a);
    }
  },
  V = class {
    constructor(e) {
      this._size = 0, this._options = e, (bo > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? bo, this._leakWarningName = this._options?.leakWarningName ?? Io(), this._leakWarningErrorHandler = this._options?.onListenerError ?? at), this._perfMon = this._options?._profName ? new wu(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new Iu(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (wo) {
            const e = this._listeners;
            queueMicrotask(() => {
              Do(e, t => t.stack?.print());
            });
          }
          Do(this._listeners, e => {
            e.value = void 0;
          }), this._listeners = void 0, this._size = 0;
        }
        this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
      }
    }
    get event() {
      return this._event ??= (e, t, n) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const l = this._getLeakageMonitor();
          if (l) {
            const c = `[${l.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${l.threshold})`;
            console.warn(c);
            const u = l.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              d = u[1] / this._size > .3 ? "dominated" : "popular",
              m = new Nu(d, `${c}. HINT: Stack shows most frequent listener (${u[1]}-times)`, u[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || at)(m), yt(m, "emitter_listener_refusal"), Ee.None;
          }
        }
        if (this._disposed) {
          const l = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return yt(l, "emitter_use_after_dispose"), Ee.None;
        }
        t && (e = e.bind(t));
        const a = new Ma(e);
        let s, r;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const l = this._getLeakageMonitor();
          l && (a.stack = ur.create(), s = l.check(a.stack, this._size + 1));
        }
        wo && (a.stack = r ?? ur.create()), this._listeners ? this._listeners instanceof Ma ? (this._deliveryQueue ??= new Ou(), this._listeners = [this._listeners, a]) : this._listeners.push(a) : (this._options?.onWillAddFirstListener?.(this), this._listeners = a, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = Rt(() => {
          s?.(), this._removeListener(a);
        });
        return n instanceof ve ? n.add(o) : Array.isArray(n) && n.push(o), o;
      }, this._event;
    }
    _removeListener(e) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const t = this._listeners,
        n = t.indexOf(e);
      if (n === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, t[n] = void 0;
      const a = this._deliveryQueue.current === this;
      if (this._size * Du <= t.length) {
        let s = 0;
        for (let r = 0; r < t.length; r++) t[r] ? t[s++] = t[r] : a && s < this._deliveryQueue.end && (this._deliveryQueue.end--, s < this._deliveryQueue.i && this._deliveryQueue.i--);
        t.length = s;
      }
    }
    _deliver(e, t) {
      if (!e) return;
      const n = this._options?.onListenerError || at;
      if (!n) {
        e.value(t);
        return;
      }
      try {
        e.value(t);
      } catch (a) {
        n(a);
      }
    }
    _deliverQueue(e) {
      const t = e.current._listeners;
      for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
      e.reset();
    }
    fire(e) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof Ma) this._deliver(this._listeners, e);else {
        const t = this._deliveryQueue;
        t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  Ou = class {
    constructor() {
      this.i = -1, this.end = 0;
    }
    enqueue(e, t, n) {
      this.i = 0, this.end = n, this.current = e, this.value = t;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  },
  Mu = class {
    constructor(e) {
      this.event = e, this._listener = new At();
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
  Lu = class {
    constructor() {
      this.hasListeners = !1, this.sources = [], this.emitter = new V({
        onWillAddFirstListener: () => this.onFirstListenerAdd(),
        onDidRemoveLastListener: () => this.onLastListenerRemove()
      });
    }
    get event() {
      return this.emitter.event;
    }
    add(e) {
      const t = new Mu(e);
      return this.sources.push(t), this.hasListeners && t.hook(this.emitter.fire, this.emitter), Rt(ir(() => {
        t.disposeListener();
        const a = this.sources.indexOf(t);
        a !== -1 && this.sources.splice(a, 1);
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
  Uu = class {
    constructor() {
      this.listening = !1, this.inputEvent = ee.None, this.emitter = new V({
        onDidAddFirstListener: () => {
          this.listening = !0, this.inputEventListener?.dispose(), this.inputEventListener = new At(), this.inputEventListener.value = this.inputEvent(this.emitter.fire, this.emitter);
        },
        onDidRemoveLastListener: () => {
          this.listening = !1, this.inputEventListener?.dispose(), this.inputEventListener = void 0;
        }
      }), this.event = this.emitter.event;
    }
    set input(e) {
      this.inputEvent = e, this.listening && (this.inputEventListener ??= new At(), this.inputEventListener.value = e(this.emitter.fire, this.emitter));
    }
    dispose() {
      this.inputEventListener?.dispose(), this.inputEventListener = void 0, this.inputEvent = ee.None, this.emitter.dispose();
    }
  };
function xu(e) {
  return !!e.parentPort;
}
var Ce = class {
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
  },
  wt = typeof Buffer < "u",
  Pu = new Ce(() => new Uint8Array(256)),
  st,
  dr,
  Cu = 512 * 1024,
  Fe = null,
  mr = !1,
  Oo = !1,
  Fu = 1 / 0,
  Mo,
  Bu = 1 / 0,
  Lo;
function Uo(e, t) {
  if (Lo && e.byteLength >= Bu) try {
    Lo({
      buffer: e,
      byteLength: e.byteLength,
      source: t
    });
  } catch {}
}
var K = class se {
  static alloc(t) {
    let n;
    return wt ? n = new se(Buffer.allocUnsafe(t)) : n = new se(new Uint8Array(t)), Uo(n, "alloc"), n;
  }
  static wrap(t) {
    wt && !Buffer.isBuffer(t) && (t = Buffer.from(t.buffer, t.byteOffset, t.byteLength));
    const n = new se(t);
    return Uo(n, "wrap"), n;
  }
  static fromString(t, n) {
    return !(n?.dontUseNodeBuffer || !1) && wt ? new se(Buffer.from(t)) : (st || (st = new TextEncoder()), new se(st.encode(t)));
  }
  static withPooledString(t, n) {
    if (wt) return n(se.fromString(t));
    if (mr) return Oo || (Oo = !0, console.warn("VSBuffer.withPooledString: nested call while the pooled scratch is in use; falling back to a fresh allocation. Restructure the caller to avoid nesting.")), n(se.fromString(t));
    const a = t.length * 3;
    if (a > Cu) return n(se.fromString(t));
    if (st || (st = new TextEncoder()), !Fe || Fe.byteLength < a) {
      let r = Fe ? Fe.byteLength * 2 : 16384;
      for (; r < a;) r *= 2;
      Fe = new Uint8Array(r);
    }
    const s = st.encodeInto(t, Fe).written;
    mr = !0;
    try {
      return n(new se(Fe.subarray(0, s)));
    } finally {
      mr = !1;
    }
  }
  static fromByteArray(t) {
    const n = se.alloc(t.length);
    for (let a = 0, s = t.length; a < s; a++) n.buffer[a] = t[a];
    return n;
  }
  static concat(t, n) {
    if (typeof n > "u") {
      n = 0;
      for (let r = 0, o = t.length; r < o; r++) n += t[r].byteLength;
    }
    const a = se.alloc(n);
    let s = 0;
    for (let r = 0, o = t.length; r < o; r++) {
      const l = t[r];
      a.set(l, s), s += l.byteLength;
    }
    return a;
  }
  constructor(t) {
    this.buffer = t, this.byteLength = this.buffer.byteLength;
  }
  clone() {
    const t = se.alloc(this.byteLength);
    return t.set(this), t;
  }
  toString() {
    if (wt) return this.buffer.toString();
    if (Mo && this.buffer.byteLength > Fu) try {
      Mo(this.buffer.byteLength);
    } catch {}
    return dr || (dr = new TextDecoder()), dr.decode(this.buffer);
  }
  slice(t, n) {
    return new se(this.buffer.subarray(t, n));
  }
  set(t, n) {
    if (t instanceof se) this.buffer.set(t.buffer, n);else if (t instanceof Uint8Array) this.buffer.set(t, n);else if (t instanceof ArrayBuffer) this.buffer.set(new Uint8Array(t), n);else if (ArrayBuffer.isView(t)) this.buffer.set(new Uint8Array(t.buffer, t.byteOffset, t.byteLength), n);else throw new Error("Unknown argument 'array'");
  }
  readUInt32BE(t) {
    return qu(this.buffer, t);
  }
  writeUInt32BE(t, n) {
    Wu(this.buffer, t, n);
  }
  readUInt32LE(t) {
    return $u(this.buffer, t);
  }
  writeUInt32LE(t, n) {
    Ju(this.buffer, t, n);
  }
  readUInt8(t) {
    return Vu(this.buffer, t);
  }
  writeUInt8(t, n) {
    Hu(this.buffer, t, n);
  }
  indexOf(t, n = 0) {
    return Gu(this.buffer, t instanceof se ? t.buffer : t, n);
  }
  equals(t) {
    return this === t ? !0 : this.byteLength !== t.byteLength ? !1 : this.buffer.every((n, a) => n === t.buffer[a]);
  }
};
function Gu(e, t, n = 0) {
  const a = t.byteLength,
    s = e.byteLength;
  if (a === 0) return 0;
  if (a === 1) return e.indexOf(t[0]);
  if (a > s - n) return -1;
  const r = Pu.value;
  r.fill(t.length);
  for (let u = 0; u < t.length; u++) r[t[u]] = t.length - u - 1;
  let o = n + t.length - 1,
    l = o,
    c = -1;
  for (; o < s;) if (e[o] === t[l]) {
    if (l === 0) {
      c = o;
      break;
    }
    o--, l--;
  } else o += Math.max(t.length - l, r[e[o]]), l = t.length - 1;
  return c;
}
function qu(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function Wu(e, t, n) {
  e[n + 3] = t, t = t >>> 8, e[n + 2] = t, t = t >>> 8, e[n + 1] = t, t = t >>> 8, e[n] = t;
}
function $u(e, t) {
  return e[t + 0] << 0 >>> 0 | e[t + 1] << 8 >>> 0 | e[t + 2] << 16 >>> 0 | e[t + 3] << 24 >>> 0;
}
function Ju(e, t, n) {
  e[n + 0] = t & 255, t = t >>> 8, e[n + 1] = t & 255, t = t >>> 8, e[n + 2] = t & 255, t = t >>> 8, e[n + 3] = t & 255;
}
function Vu(e, t) {
  return e[t];
}
function Hu(e, t, n) {
  e[n] = t;
}
function Yu(e) {
  let t = 0,
    n = 0,
    a = 0;
  const s = new Uint8Array(Math.floor(e.length / 4 * 3)),
    r = l => {
      switch (n) {
        case 3:
          s[a++] = t | l, n = 0;
          break;
        case 2:
          s[a++] = t | l >>> 2, t = l << 6, n = 3;
          break;
        case 1:
          s[a++] = t | l >>> 4, t = l << 4, n = 2;
          break;
        default:
          t = l << 2, n = 1;
      }
    };
  for (let l = 0; l < e.length; l++) {
    const c = e.charCodeAt(l);
    if (c >= 65 && c <= 90) r(c - 65);else if (c >= 97 && c <= 122) r(c - 97 + 26);else if (c >= 48 && c <= 57) r(c - 48 + 52);else if (c === 43 || c === 45) r(62);else if (c === 47 || c === 95) r(63);else {
      if (c === 61) break;
      throw new SyntaxError(`Unexpected base64 character ${e[l]}`);
    }
  }
  const o = a;
  for (; n > 0;) r(0);
  return K.wrap(s).slice(0, o);
}
var xo = Object.freeze(function (e, t) {
    const n = setTimeout(e.bind(t), 0);
    return {
      dispose() {
        clearTimeout(n);
      }
    };
  }),
  rt;
(e => {
  function t(n) {
    return n === e.None || n === e.Cancelled || n instanceof La ? !0 : !n || typeof n != "object" ? !1 : typeof n.isCancellationRequested == "boolean" && typeof n.onCancellationRequested == "function";
  }
  e.isCancellationToken = t, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: ee.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: xo
  });
})(rt || (rt = {}));
var La = class {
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
      return this._isCancelled ? xo : (this._emitter || (this._emitter = new V()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  },
  Po = class {
    constructor(e) {
      this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
    }
    get token() {
      return this._token || (this._token = new La()), this._token;
    }
    cancel() {
      this._token ? this._token instanceof La && this._token.cancel() : this._token = rt.Cancelled;
    }
    dispose(e = !1) {
      e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof La && this._token.dispose() : this._token = rt.None;
    }
  },
  it = "en",
  Ua = !1,
  xa = !1,
  bt = !1,
  Ku = !1,
  Co = !1,
  gr = !1,
  zu = !1,
  Xu = !1,
  ju = !1,
  Qu = !1,
  Pa = void 0,
  Ca = it,
  Fo = it,
  Zu = void 0,
  ye = void 0,
  Se = globalThis,
  ae = void 0;
typeof Se.vscode < "u" && typeof Se.vscode.process < "u" ? ae = Se.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (ae = process);
var Bo = typeof ae?.versions?.electron == "string",
  ed = Bo && ae?.type === "renderer";
if (typeof ae == "object") {
  Ua = ae.platform === "win32", xa = ae.platform === "darwin", bt = ae.platform === "linux", Ku = bt && !!ae.env.SNAP && !!ae.env.SNAP_REVISION, zu = Bo, ju = !!ae.env.CI || !!ae.env.BUILD_ARTIFACTSTAGINGDIRECTORY, Pa = it, Ca = it;
  const e = ae.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const t = JSON.parse(e);
    Pa = t.userLocale, Fo = t.osLocale, Ca = t.resolvedLanguage || it, Zu = t.languagePack?.translationsConfigFile;
  } catch {}
  Co = !0;
} else typeof navigator == "object" && !ed ? (ye = navigator.userAgent, Ua = ye.indexOf("Windows") >= 0, xa = ye.indexOf("Macintosh") >= 0, Xu = (ye.indexOf("Macintosh") >= 0 || ye.indexOf("iPad") >= 0 || ye.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, bt = ye.indexOf("Linux") >= 0, Qu = ye?.indexOf("Mobi") >= 0, gr = !0, Ca = lo() || it, Pa = navigator.language.toLowerCase(), Fo = Pa) : console.error("Unable to resolve platform.");
var hr = 0;
xa ? hr = 1 : Ua ? hr = 3 : bt && (hr = 2);
var Be = Ua,
  pr = xa,
  Go = bt,
  td = Co,
  fr = gr,
  nd = gr && typeof Se.importScripts == "function",
  ad = nd ? Se.origin : void 0,
  fe = ye,
  Me = Ca,
  qo;
(e => {
  function t() {
    return Me;
  }
  e.value = t;
  function n() {
    return Me.length === 2 ? Me === "en" : Me.length >= 3 ? Me[0] === "e" && Me[1] === "n" && Me[2] === "-" : !1;
  }
  e.isDefaultVariant = n;
  function a() {
    return Me === "en";
  }
  e.isDefault = a;
})(qo || (qo = {}));
var sd = typeof Se.postMessage == "function" && !Se.importScripts,
  rd = (() => {
    if (sd) {
      const e = [];
      Se.addEventListener("message", n => {
        if (n.data && n.data.vscodeScheduleAsyncWork) for (let a = 0, s = e.length; a < s; a++) {
          const r = e[a];
          if (r.id === n.data.vscodeScheduleAsyncWork) {
            e.splice(a, 1), r.callback();
            return;
          }
        }
      });
      let t = 0;
      return n => {
        const a = ++t;
        e.push({
          id: a,
          callback: n
        }), Se.postMessage({
          vscodeScheduleAsyncWork: a
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  Wo = !!(fe && fe.indexOf("Chrome") >= 0),
  id = !!(fe && fe.indexOf("Firefox") >= 0),
  od = !!(!Wo && fe && fe.indexOf("Safari") >= 0),
  ld = !!(fe && fe.indexOf("Edg/") >= 0),
  Rv = !!(fe && fe.indexOf("Android") >= 0),
  Av = ae?.arch,
  wv = ae?.platform,
  bv = ae?.versions?.node,
  Ge,
  Tr = globalThis.vscode;
if (typeof Tr < "u" && typeof Tr.process < "u") {
  const e = Tr.process;
  Ge = {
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
} else typeof process < "u" && typeof process?.versions?.node == "string" ? Ge = {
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
} : Ge = {
  get platform() {
    return Be ? "win32" : pr ? "darwin" : "linux";
  },
  get arch() {},
  get env() {
    return {};
  },
  cwd() {
    return "/";
  }
};
var Fa = Ge.cwd,
  cd = Ge.env,
  ud = Ge.platform,
  Iv = Ge.arch,
  dd = 65,
  md = 97,
  gd = 90,
  hd = 122,
  qe = 46,
  Q = 47,
  oe = 92,
  Re = 58,
  pd = 63,
  $o = class extends Error {
    constructor(e, t, n) {
      let a;
      typeof t == "string" && t.indexOf("not ") === 0 ? (a = "must not be", t = t.replace(/^not /, "")) : a = "must be";
      const s = e.indexOf(".") !== -1 ? "property" : "argument";
      let r = `The "${e}" ${s} ${a} of type ${t}`;
      r += `. Received type ${typeof n}`, super(r), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function fd(e, t) {
  if (e === null || typeof e != "object") throw new $o(t, "Object", e);
}
function q(e, t) {
  if (typeof e != "string") throw new $o(t, "string", e);
}
var le = ud === "win32";
function b(e) {
  return e === Q || e === oe;
}
function _r(e) {
  return e === Q;
}
function Ae(e) {
  return e >= dd && e <= gd || e >= md && e <= hd;
}
function Ba(e, t, n, a) {
  let s = "",
    r = 0,
    o = -1,
    l = 0,
    c = 0;
  for (let u = 0; u <= e.length; ++u) {
    if (u < e.length) c = e.charCodeAt(u);else {
      if (a(c)) break;
      c = Q;
    }
    if (a(c)) {
      if (!(o === u - 1 || l === 1)) if (l === 2) {
        if (s.length < 2 || r !== 2 || s.charCodeAt(s.length - 1) !== qe || s.charCodeAt(s.length - 2) !== qe) {
          if (s.length > 2) {
            const d = s.lastIndexOf(n);
            d === -1 ? (s = "", r = 0) : (s = s.slice(0, d), r = s.length - 1 - s.lastIndexOf(n)), o = u, l = 0;
            continue;
          } else if (s.length !== 0) {
            s = "", r = 0, o = u, l = 0;
            continue;
          }
        }
        t && (s += s.length > 0 ? `${n}..` : "..", r = 2);
      } else s.length > 0 ? s += `${n}${e.slice(o + 1, u)}` : s = e.slice(o + 1, u), r = u - o - 1;
      o = u, l = 0;
    } else c === qe && l !== -1 ? ++l : l = -1;
  }
  return s;
}
function Td(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function Jo(e, t) {
  fd(t, "pathObject");
  const n = t.dir || t.root,
    a = t.base || `${t.name || ""}${Td(t.ext)}`;
  return n ? n === t.root ? `${n}${a}` : `${n}${e}${a}` : a;
}