function t7(e, t) {
  process.env.VSCODE_DEV && (t = "code-oss-dev");
  const i = process.env.VSCODE_PORTABLE;
  if (i) return Zi.join(i, "user-data");
  let r = process.env.VSCODE_APPDATA;
  if (r) return Zi.join(r, t);
  const s = e["user-data-dir"];
  if (s) return s;
  switch (process.platform) {
    case "win32":
      if (r = process.env.APPDATA, !r) {
        const n = process.env.USERPROFILE;
        if (typeof n != "string") throw new Error("Windows: Unexpected undefined %USERPROFILE% environment variable");
        r = Zi.join(n, "AppData", "Roaming");
      }
      break;
    case "darwin":
      r = Zi.join(xm.homedir(), "Library", "Application Support");
      break;
    case "linux":
      r = process.env.XDG_CONFIG_HOME || Zi.join(xm.homedir(), ".config");
      break;
    default:
      throw new Error("Platform not supported");
  }
  return Zi.join(r, t);
}
var i7 = class extends _e {
  constructor(e, t) {
    super(e, {
      homeDir: z9(),
      tmpDir: K9(),
      userDataDir: e7(e, t.nameShort)
    }, t);
  }
};
g();
var eh = {
    exit: "vscode:electron-main->shared-process=exit",
    ipcReady: "vscode:shared-process->electron-main=ipc-ready",
    initDone: "vscode:shared-process->electron-main=init-done"
  },
  r7 = {
    request: "vscode:createSharedProcessRawConnection",
    response: "vscode:createSharedProcessRawConnectionResult"
  };
g();
var Pm = K("tracingService"),
  zk = [E4, ...b4];
g(), g();
var wn = 50,
  s7 = 256 * 1024,
  n7 = 4,
  th = 20,
  ih = 20,
  Rm = 2e3,
  o7 = 50,
  a7 = {
    schedule: (e, t) => setTimeout(e, t),
    cancel: e => clearTimeout(e)
  };
function km(e) {
  return e.length <= Rm ? e : `${e.slice(0, Rm)}\u2026`;
}
function rh(e, t, i) {
  if (e == null) return e;
  if (typeof e == "string") return km(e);
  if (typeof e == "number" || typeof e == "boolean") return e;
  if (typeof e == "bigint") return `[BigInt ${e.toString()}]`;
  if (typeof e == "symbol") return `[Symbol ${String(e.description ?? "")}]`;
  if (typeof e == "function") return `[Function ${e.name || "anonymous"}]`;
  if (typeof e != "object") return String(e);
  if (e instanceof Date) return e.toISOString();
  if (e instanceof Error) return {
    name: e.name,
    message: km(e.message)
  };
  if (i >= n7) return "[Truncated]";
  if (t.has(e)) return "[Circular]";
  if (t.add(e), Array.isArray(e)) {
    const n = [];
    for (const o of e.slice(0, th)) n.push(rh(o, t, i + 1));
    return e.length > th && n.push(`[... ${e.length - th} more items]`), n;
  }
  const r = {},
    s = Object.entries(e);
  for (const [n, o] of s.slice(0, ih)) r[n] = rh(o, t, i + 1);
  return s.length > ih && (r.__truncatedKeys = s.length - ih), r;
}
function Tm(e, t) {
  return sh(e, t, 0);
}
function sh(e, t, i) {
  if (i > t) return i;
  if (e === null) return i + 4;
  const r = typeof e;
  if (r === "string" || r === "number" || r === "boolean") return i + JSON.stringify(e).length;
  if (r !== "object") return i + 4;
  if (Array.isArray(e)) {
    i += 2;
    for (let n = 0; n < e.length; n++) if (n > 0 && (i += 1), i = sh(e[n], t, i), i > t) return i;
    return i;
  }
  i += 2;
  let s = !0;
  for (const [n, o] of Object.entries(e)) if (!(o === void 0 || typeof o == "function" || typeof o == "symbol") && (s || (i += 1), s = !1, i += JSON.stringify(n).length + 1, i = sh(o, t, i), i > t)) return i;
  return i;
}
function c7(e) {
  let t = s7;
  const i = [];
  for (let r = e.length - 1; r >= 0; r--) {
    let s = e[r],
      n = Tm(s, t);
    if (n > t) {
      if (i.length > 0) break;
      if (s = {
        ...s,
        data: {
          __truncatedBytes: n
        }
      }, n = Tm(s, t), n > t) continue;
    }
    t -= n, i.push(s);
  }
  return i.reverse();
}
function l7(e) {
  return e.slice(-wn).map(i => {
    const r = {};
    for (const [s, n] of Object.entries(i)) r[s] = rh(n, new WeakSet(), 0);
    return r;
  });
}
function u7(e, t) {
  const i = t?.coalesceMs ?? o7,
    r = t?.scheduler ?? a7;
  let s = [],
    n,
    o = !1;
  const a = () => {
    if (n !== void 0 && (r.cancel(n), n = void 0), s.length === 0) return;
    const c = c7(s.slice(-wn));
    s = [], c.length !== 0 && e({
      breadcrumbs: c
    });
  };
  return {
    enqueueBreadcrumbs: c => {
      if (o || c.length === 0) return !1;
      const l = l7(c);
      return l.length === 0 ? !1 : (s.length + l.length > wn && a(), s = s.concat(l), s.length > wn && (s = s.slice(-wn)), n === void 0 && (n = r.schedule(a, i)), !0);
    },
    flush: a,
    dispose: () => {
      o || (o = !0, a());
    }
  };
}
g(), g(), g(), g(), g();
var le = !1;
g(), g();
var Te = globalThis;
g(), g(), g(), g();
var Sn = "10.25.0-cursor";
function ss() {
  return nh(Te), Te;
}
function nh(e) {
  const t = e.__SENTRY__ = e.__SENTRY__ || {};
  return t.version = t.version || Sn, t[Sn] = t[Sn] || {};
}
function En(e, t, i = Te) {
  const r = i.__SENTRY__ = i.__SENTRY__ || {},
    s = r[Sn] = r[Sn] || {};
  return s[e] || (s[e] = t());
}
var da = ["debug", "info", "warn", "error", "log", "assert", "trace"],
  h7 = "Sentry Logger ",
  fa = {};
function pa(e) {
  if (!("console" in Te)) return e();
  const t = Te.console,
    i = {},
    r = Object.keys(fa);
  r.forEach(s => {
    const n = fa[s];
    i[s] = t[s], t[s] = n;
  });
  try {
    return e();
  } finally {
    r.forEach(s => {
      t[s] = i[s];
    });
  }
}
function d7() {
  ah().enabled = !0;
}
function f7() {
  ah().enabled = !1;
}
function Am() {
  return ah().enabled;
}
function p7(...e) {
  oh("log", ...e);
}
function g7(...e) {
  oh("warn", ...e);
}
function m7(...e) {
  oh("error", ...e);
}
function oh(e, ...t) {
  le && Am() && pa(() => {
    Te.console[e](`${h7}[${e}]:`, ...t);
  });
}
function ah() {
  return le ? En("loggerSettings", () => ({
    enabled: !1
  })) : {
    enabled: !1
  };
}
var fe = {
  enable: d7,
  disable: f7,
  isEnabled: Am,
  log: p7,
  warn: g7,
  error: m7
};
g();
var ch = "<anonymous>";
function Dm(e) {
  try {
    return !e || typeof e != "function" ? ch : e.name || ch;
  } catch {
    return ch;
  }
}
function lh(e) {
  const t = e.exception;
  if (t) {
    const i = [];
    try {
      return t.values.forEach(r => {
        r.stacktrace.frames && i.push(...r.stacktrace.frames);
      }), i;
    } catch {
      return;
    }
  }
}
var ga = {},
  Cm = {};
function v7(e, t) {
  ga[e] = ga[e] || [], ga[e].push(t);
}
function _7(e, t) {
  if (!Cm[e]) {
    Cm[e] = !0;
    try {
      t();
    } catch (i) {
      le && fe.error(`Error while instrumenting ${e}`, i);
    }
  }
}
function y7(e, t) {
  const i = e && ga[e];
  if (i) for (const r of i) try {
    r(t);
  } catch (s) {
    le && fe.error(`Error while triggering instrumentation handler.
Type: ${e}
Name: ${Dm(r)}
Error:`, s);
  }
}
g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g();
var Lm = Object.prototype.toString;
function ns(e) {
  switch (Lm.call(e)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
    case "[object WebAssembly.Exception]":
      return !0;
    default:
      return mr(e, Error);
  }
}
function uh(e, t) {
  return Lm.call(e) === `[object ${t}]`;
}
function ma(e) {
  return uh(e, "String");
}
function Om(e) {
  return typeof e == "object" && e !== null && "__sentry_template_string__" in e && "__sentry_template_values__" in e;
}
function w7(e) {
  return e === null || Om(e) || typeof e != "object" && typeof e != "function";
}
function va(e) {
  return uh(e, "Object");
}
function S7(e) {
  return typeof Event < "u" && mr(e, Event);
}
function E7(e) {
  return typeof Element < "u" && mr(e, Element);
}
function b7(e) {
  return uh(e, "RegExp");
}
function hh(e) {
  return !!(e?.then && typeof e.then == "function");
}
function I7(e) {
  return va(e) && "nativeEvent" in e && "preventDefault" in e && "stopPropagation" in e;
}
function mr(e, t) {
  try {
    return e instanceof t;
  } catch {
    return !1;
  }
}
function Nm(e) {
  return !!(typeof e == "object" && e !== null && (e.__isVue || e._isVue));
}
var x7 = Te,
  P7 = 80;
function R7(e, t = {}) {
  if (!e) return "<unknown>";
  try {
    let i = e;
    const r = 5,
      s = [];
    let n = 0,
      o = 0;
    const a = " > ",
      c = a.length;
    let l;
    const h = Array.isArray(t) ? t : t.keyAttrs,
      d = !Array.isArray(t) && t.maxStringLength || P7;
    for (; i && n++ < r && (l = k7(i, h), !(l === "html" || n > 1 && o + s.length * c + l.length >= d));) s.push(l), o += l.length, i = i.parentNode;
    return s.reverse().join(a);
  } catch {
    return "<unknown>";
  }
}
function k7(e, t) {
  const i = e,
    r = [];
  if (!i?.tagName) return "";
  if (x7.HTMLElement && i instanceof HTMLElement && i.dataset) {
    if (i.dataset.sentryComponent) return i.dataset.sentryComponent;
    if (i.dataset.sentryElement) return i.dataset.sentryElement;
  }
  r.push(i.tagName.toLowerCase());
  const s = t?.length ? t.filter(o => i.getAttribute(o)).map(o => [o, i.getAttribute(o)]) : null;
  if (s?.length) s.forEach(o => {
    r.push(`[${o[0]}="${o[1]}"]`);
  });else {
    i.id && r.push(`#${i.id}`);
    const o = i.className;
    if (o && ma(o)) {
      const a = o.split(/\s+/);
      for (const c of a) r.push(`.${c}`);
    }
  }
  const n = ["aria-label", "type", "name", "title", "alt"];
  for (const o of n) {
    const a = i.getAttribute(o);
    a && r.push(`[${o}="${a}"]`);
  }
  return r.join("");
}
function dh(e, t, i) {
  if (!(t in e)) return;
  const r = e[t];
  if (typeof r != "function") return;
  const s = i(r);
  typeof s == "function" && T7(s, r);
  try {
    e[t] = s;
  } catch {
    le && fe.log(`Failed to replace method "${t}" in object`, e);
  }
}
function er(e, t, i) {
  try {
    Object.defineProperty(e, t, {
      value: i,
      writable: !0,
      configurable: !0
    });
  } catch {
    le && fe.log(`Failed to add non-enumerable property "${t}" to object`, e);
  }
}
function T7(e, t) {
  try {
    const i = t.prototype || {};
    e.prototype = t.prototype = i, er(e, "__sentry_original__", t);
  } catch {}
}
function A7(e) {
  return e.__sentry_original__;
}
function D7(e) {
  if (ns(e)) return {
    message: e.message,
    name: e.name,
    stack: e.stack,
    ...Mm(e)
  };
  if (S7(e)) {
    const t = {
      type: e.type,
      target: Fm(e.target),
      currentTarget: Fm(e.currentTarget),
      ...Mm(e)
    };
    return typeof CustomEvent < "u" && mr(e, CustomEvent) && (t.detail = e.detail), t;
  } else return e;
}
function Fm(e) {
  try {
    return E7(e) ? R7(e) : Object.prototype.toString.call(e);
  } catch {
    return "<unknown>";
  }
}
function Mm(e) {
  if (typeof e == "object" && e !== null) {
    const t = {};
    for (const i in e) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
    return t;
  } else return {};
}
g(), g();
function fh(e, t = 0) {
  return typeof e != "string" || t === 0 || e.length <= t ? e : `${e.slice(0, t)}...`;
}
function ph(e, t) {
  if (!Array.isArray(e)) return "";
  const i = [];
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    try {
      Nm(s) ? i.push("[VueViewModel]") : i.push(String(s));
    } catch {
      i.push("[value cannot be serialized]");
    }
  }
  return i.join(t);
}
function _a(e, t, i = !1) {
  return ma(e) ? b7(t) ? t.test(e) : ma(t) ? i ? e === t : e.includes(t) : !1 : !1;
}
function ya(e, t = [], i = !1) {
  return t.some(r => _a(e, r, i));
}
function C7() {
  const e = Te;
  return e.crypto || e.msCrypto;
}
var gh;
function L7() {
  return Math.random() * 16;
}
function os(e = C7()) {
  try {
    if (e?.randomUUID) return e.randomUUID().replace(/-/g, "");
  } catch {}
  return gh || (gh = "10000000100040008000" + 1e11), gh.replace(/[018]/g, t => (t ^ (L7() & 15) >> t / 4).toString(16));
}
function Um(e) {
  return e.exception?.values?.[0];
}
function as(e) {
  const {
    message: t,
    event_id: i
  } = e;
  if (t) return t;
  const r = Um(e);
  return r ? r.type && r.value ? `${r.type}: ${r.value}` : r.type || r.value || i || "<unknown>" : i || "<unknown>";
}
function $m(e, t) {
  const i = Um(e);
  if (!i) return;
  const r = {
      type: "generic",
      handled: !0
    },
    s = i.mechanism;
  if (i.mechanism = {
    ...r,
    ...s,
    ...t
  }, t && "data" in t) {
    const n = {
      ...s?.data,
      ...t.data
    };
    i.mechanism.data = n;
  }
}
g();
var Wm = 1e3;
function mh() {
  return Date.now() / Wm;
}
function O7() {
  const {
    performance: e
  } = Te;
  if (!e?.now || !e.timeOrigin) return mh;
  const t = e.timeOrigin;
  return () => (t + e.now()) / Wm;
}
var Vm;
function bn() {
  return (Vm ?? (Vm = O7()))();
}
function N7(e, t = {}) {
  if (t.user && (!e.ipAddress && t.user.ip_address && (e.ipAddress = t.user.ip_address), !e.did && !t.did && (e.did = t.user.id || t.user.email || t.user.username)), e.timestamp = t.timestamp || bn(), t.abnormal_mechanism && (e.abnormal_mechanism = t.abnormal_mechanism), t.ignoreDuration && (e.ignoreDuration = t.ignoreDuration), t.sid && (e.sid = t.sid.length === 32 ? t.sid : os()), t.init !== void 0 && (e.init = t.init), !e.did && t.did && (e.did = `${t.did}`), typeof t.started == "number" && (e.started = t.started), e.ignoreDuration) e.duration = void 0;else if (typeof t.duration == "number") e.duration = t.duration;else {
    const i = e.timestamp - e.started;
    e.duration = i >= 0 ? i : 0;
  }
  t.release && (e.release = t.release), t.environment && (e.environment = t.environment), !e.ipAddress && t.ipAddress && (e.ipAddress = t.ipAddress), !e.userAgent && t.userAgent && (e.userAgent = t.userAgent), typeof t.errors == "number" && (e.errors = t.errors), t.status && (e.status = t.status);
}
g();
function wa(e, t, i = 2) {
  if (!t || typeof t != "object" || i <= 0) return t;
  if (e && Object.keys(t).length === 0) return e;
  const r = {
    ...e
  };
  for (const s in t) Object.prototype.hasOwnProperty.call(t, s) && (r[s] = wa(r[s], t[s], i - 1));
  return r;
}
g();
function Sa() {
  return os();
}
function Ea() {
  return os().substring(16);
}
g();
var vh = "_sentrySpan";
function ba(e, t) {
  t ? er(e, vh, t) : delete e[vh];
}
function In(e) {
  return e[vh];
}
var F7 = 100,
  cs = class ud {
    constructor() {
      this._notifyingListeners = !1, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, this._propagationContext = {
        traceId: Sa(),
        sampleRand: Math.random()
      };
    }
    clone() {
      const t = new ud();
      return t._breadcrumbs = [...this._breadcrumbs], t._tags = {
        ...this._tags
      }, t._extra = {
        ...this._extra
      }, t._contexts = {
        ...this._contexts
      }, this._contexts.flags && (t._contexts.flags = {
        values: [...this._contexts.flags.values]
      }), t._user = this._user, t._level = this._level, t._session = this._session, t._transactionName = this._transactionName, t._fingerprint = this._fingerprint, t._eventProcessors = [...this._eventProcessors], t._attachments = [...this._attachments], t._sdkProcessingMetadata = {
        ...this._sdkProcessingMetadata
      }, t._propagationContext = {
        ...this._propagationContext
      }, t._client = this._client, t._lastEventId = this._lastEventId, ba(t, In(this)), t;
    }
    setClient(t) {
      this._client = t;
    }
    setLastEventId(t) {
      this._lastEventId = t;
    }
    getClient() {
      return this._client;
    }
    lastEventId() {
      return this._lastEventId;
    }
    addScopeListener(t) {
      this._scopeListeners.push(t);
    }
    addEventProcessor(t) {
      return this._eventProcessors.push(t), this;
    }
    setUser(t) {
      return this._user = t || {
        email: void 0,
        id: void 0,
        ip_address: void 0,
        username: void 0
      }, this._session && N7(this._session, {
        user: t
      }), this._notifyScopeListeners(), this;
    }
    getUser() {
      return this._user;
    }
    setTags(t) {
      return this._tags = {
        ...this._tags,
        ...t
      }, this._notifyScopeListeners(), this;
    }
    setTag(t, i) {
      return this._tags = {
        ...this._tags,
        [t]: i
      }, this._notifyScopeListeners(), this;
    }
    setExtras(t) {
      return this._extra = {
        ...this._extra,
        ...t
      }, this._notifyScopeListeners(), this;
    }
    setExtra(t, i) {
      return this._extra = {
        ...this._extra,
        [t]: i
      }, this._notifyScopeListeners(), this;
    }
    setFingerprint(t) {
      return this._fingerprint = t, this._notifyScopeListeners(), this;
    }
    setLevel(t) {
      return this._level = t, this._notifyScopeListeners(), this;
    }
    setTransactionName(t) {
      return this._transactionName = t, this._notifyScopeListeners(), this;
    }
    setContext(t, i) {
      return i === null ? delete this._contexts[t] : this._contexts[t] = i, this._notifyScopeListeners(), this;
    }
    setSession(t) {
      return t ? this._session = t : delete this._session, this._notifyScopeListeners(), this;
    }
    getSession() {
      return this._session;
    }
    update(t) {
      if (!t) return this;
      const i = typeof t == "function" ? t(this) : t,
        r = i instanceof ud ? i.getScopeData() : va(i) ? t : void 0,
        {
          tags: s,
          extra: n,
          user: o,
          contexts: a,
          level: c,
          fingerprint: l = [],
          propagationContext: h
        } = r || {};
      return this._tags = {
        ...this._tags,
        ...s
      }, this._extra = {
        ...this._extra,
        ...n
      }, this._contexts = {
        ...this._contexts,
        ...a
      }, o && Object.keys(o).length && (this._user = o), c && (this._level = c), l.length && (this._fingerprint = l), h && (this._propagationContext = h), this;
    }
    clear() {
      return this._breadcrumbs = [], this._tags = {}, this._extra = {}, this._user = {}, this._contexts = {}, this._level = void 0, this._transactionName = void 0, this._fingerprint = void 0, this._session = void 0, ba(this, void 0), this._attachments = [], this.setPropagationContext({
        traceId: Sa(),
        sampleRand: Math.random()
      }), this._notifyScopeListeners(), this;
    }
    addBreadcrumb(t, i) {
      const r = typeof i == "number" ? i : F7;
      if (r <= 0) return this;
      const s = {
        timestamp: mh(),
        ...t,
        message: t.message ? fh(t.message, 2048) : t.message
      };
      return this._breadcrumbs.push(s), this._breadcrumbs.length > r && (this._breadcrumbs = this._breadcrumbs.slice(-r), this._client?.recordDroppedEvent("buffer_overflow", "log_item")), this._notifyScopeListeners(), this;
    }
    getLastBreadcrumb() {
      return this._breadcrumbs[this._breadcrumbs.length - 1];
    }
    clearBreadcrumbs() {
      return this._breadcrumbs = [], this._notifyScopeListeners(), this;
    }
    addAttachment(t) {
      return this._attachments.push(t), this;
    }
    clearAttachments() {
      return this._attachments = [], this;
    }
    getScopeData() {
      return {
        breadcrumbs: this._breadcrumbs,
        attachments: this._attachments,
        contexts: this._contexts,
        tags: this._tags,
        extra: this._extra,
        user: this._user,
        level: this._level,
        fingerprint: this._fingerprint || [],
        eventProcessors: this._eventProcessors,
        propagationContext: this._propagationContext,
        sdkProcessingMetadata: this._sdkProcessingMetadata,
        transactionName: this._transactionName,
        span: In(this)
      };
    }
    setSDKProcessingMetadata(t) {
      return this._sdkProcessingMetadata = wa(this._sdkProcessingMetadata, t, 2), this;
    }
    setPropagationContext(t) {
      return this._propagationContext = t, this;
    }
    getPropagationContext() {
      return this._propagationContext;
    }
    captureException(t, i) {
      const r = i?.event_id || os();
      if (!this._client) return le && fe.warn("No client configured on scope - will not capture exception!"), r;
      const s = new Error("Sentry syntheticException");
      return this._client.captureException(t, {
        originalException: t,
        syntheticException: s,
        ...i,
        event_id: r
      }, this), r;
    }
    captureMessage(t, i, r) {
      const s = r?.event_id || os();
      if (!this._client) return le && fe.warn("No client configured on scope - will not capture message!"), s;
      const n = new Error(t);
      return this._client.captureMessage(t, i, {
        originalException: t,
        syntheticException: n,
        ...r,
        event_id: s
      }, this), s;
    }
    captureEvent(t, i) {
      const r = i?.event_id || os();
      return this._client ? (this._client.captureEvent(t, {
        ...i,
        event_id: r
      }, this), r) : (le && fe.warn("No client configured on scope - will not capture event!"), r);
    }
    _notifyScopeListeners() {
      this._notifyingListeners || (this._notifyingListeners = !0, this._scopeListeners.forEach(t => {
        t(this);
      }), this._notifyingListeners = !1);
    }
  };
function M7() {
  return En("defaultCurrentScope", () => new cs());
}
function U7() {
  return En("defaultIsolationScope", () => new cs());
}
var $7 = class {
  constructor(e, t) {
    let i;
    e ? i = e : i = new cs();
    let r;
    t ? r = t : r = new cs(), this._stack = [{
      scope: i
    }], this._isolationScope = r;
  }
  withScope(e) {
    const t = this._pushScope();
    let i;
    try {
      i = e(t);
    } catch (r) {
      throw this._popScope(), r;
    }
    return hh(i) ? i.then(r => (this._popScope(), r), r => {
      throw this._popScope(), r;
    }) : (this._popScope(), i);
  }
  getClient() {
    return this.getStackTop().client;
  }
  getScope() {
    return this.getStackTop().scope;
  }
  getIsolationScope() {
    return this._isolationScope;
  }
  getStackTop() {
    return this._stack[this._stack.length - 1];
  }
  _pushScope() {
    const e = this.getScope().clone();
    return this._stack.push({
      client: this.getClient(),
      scope: e
    }), e;
  }
  _popScope() {
    return this._stack.length <= 1 ? !1 : !!this._stack.pop();
  }
};
function ls() {
  const e = ss(),
    t = nh(e);
  return t.stack = t.stack || new $7(M7(), U7());
}
function W7(e) {
  return ls().withScope(e);
}
function V7(e, t) {
  const i = ls();
  return i.withScope(() => (i.getStackTop().scope = e, t(e)));
}
function Bm(e) {
  return ls().withScope(() => e(ls().getIsolationScope()));
}
function B7() {
  return {
    withIsolationScope: Bm,
    withScope: W7,
    withSetScope: V7,
    withSetIsolationScope: (e, t) => Bm(t),
    getCurrentScope: () => ls().getScope(),
    getIsolationScope: () => ls().getIsolationScope()
  };
}
function xn(e) {
  const t = nh(e);
  return t.acs ? t.acs : B7();
}
g();
function Li() {
  const e = ss();
  return xn(e).getCurrentScope();
}
function vr() {
  const e = ss();
  return xn(e).getIsolationScope();
}
function G7() {
  return En("globalScope", () => new cs());
}
function Ia(...e) {
  const t = ss(),
    i = xn(t);
  if (e.length === 2) {
    const [r, s] = e;
    return r ? i.withSetScope(r, s) : i.withScope(s);
  }
  return i.withScope(e[0]);
}
function St() {
  return Li().getClient();
}
function q7(e) {
  const t = e.getPropagationContext(),
    {
      traceId: i,
      parentSpanId: r,
      propagationSpanId: s
    } = t,
    n = {
      trace_id: i,
      span_id: s || Ea()
    };
  return r && (n.parent_span_id = r), n;
}
g();
var xa = "sentry.source",
  Gm = "sentry.sample_rate",
  H7 = "sentry.previous_trace_sample_rate",
  Pn = "sentry.op",
  us = "sentry.origin",
  z7 = "sentry.measurement_unit",
  K7 = "sentry.measurement_value",
  qm = "sentry.custom_span_name",
  j7 = "sentry.profile_id",
  X7 = "sentry.exclusive_time";
g();
var Y7 = 0,
  _h = 1,
  dt = 2;
function J7(e) {
  if (e < 400 && e >= 100) return {
    code: _h
  };
  if (e >= 400 && e < 500) switch (e) {
    case 401:
      return {
        code: dt,
        message: "unauthenticated"
      };
    case 403:
      return {
        code: dt,
        message: "permission_denied"
      };
    case 404:
      return {
        code: dt,
        message: "not_found"
      };
    case 409:
      return {
        code: dt,
        message: "already_exists"
      };
    case 413:
      return {
        code: dt,
        message: "failed_precondition"
      };
    case 429:
      return {
        code: dt,
        message: "resource_exhausted"
      };
    case 499:
      return {
        code: dt,
        message: "cancelled"
      };
    default:
      return {
        code: dt,
        message: "invalid_argument"
      };
  }
  if (e >= 500 && e < 600) switch (e) {
    case 501:
      return {
        code: dt,
        message: "unimplemented"
      };
    case 503:
      return {
        code: dt,
        message: "unavailable"
      };
    case 504:
      return {
        code: dt,
        message: "deadline_exceeded"
      };
    default:
      return {
        code: dt,
        message: "internal_error"
      };
  }
  return {
    code: dt,
    message: "internal_error"
  };
}
function Hm(e, t) {
  e.setAttribute("http.response.status_code", t);
  const i = J7(t);
  i.message !== "unknown_error" && e.setStatus(i);
}
g();
var zm = "_sentryScope",
  Km = "_sentryIsolationScope";
function Q7(e) {
  try {
    const t = Te.WeakRef;
    if (typeof t == "function") return new t(e);
  } catch {}
  return e;
}
function Z7(e) {
  if (e) {
    if (typeof e == "object" && "deref" in e && typeof e.deref == "function") try {
      return e.deref();
    } catch {
      return;
    }
    return e;
  }
}
function e8(e, t, i) {
  e && (er(e, Km, Q7(i)), er(e, zm, t));
}
function Pa(e) {
  const t = e;
  return {
    scope: t[zm],
    isolationScope: Z7(t[Km])
  };
}
g(), g();
var t8 = "sentry-",
  i8 = /^sentry-/;
function r8(e) {
  const t = s8(e);
  if (!t) return;
  const i = Object.entries(t).reduce((r, [s, n]) => {
    if (s.match(i8)) {
      const o = s.slice(t8.length);
      r[o] = n;
    }
    return r;
  }, {});
  if (Object.keys(i).length > 0) return i;
}
function s8(e) {
  if (!(!e || !ma(e) && !Array.isArray(e))) return Array.isArray(e) ? e.reduce((t, i) => {
    const r = jm(i);
    return Object.entries(r).forEach(([s, n]) => {
      t[s] = n;
    }), t;
  }, {}) : jm(e);
}
function jm(e) {
  return e.split(",").map(t => {
    const i = t.indexOf("=");
    if (i === -1) return [];
    const r = t.slice(0, i),
      s = t.slice(i + 1);
    return [r, s].map(n => {
      try {
        return decodeURIComponent(n.trim());
      } catch {
        return;
      }
    });
  }).reduce((t, [i, r]) => (i && r && (t[i] = r), t), {});
}
g();
var n8 = /^o(\d+)\./;
function Xm(e, t = !1) {
  const {
    host: i,
    path: r,
    pass: s,
    port: n,
    projectId: o,
    protocol: a,
    publicKey: c
  } = e;
  return `${a}://${c}${t && s ? `:${s}` : ""}@${i}${n ? `:${n}` : ""}/${r && `${r}/`}${o}`;
}
function o8(e) {
  return e.match(n8)?.[1];
}
function a8(e) {
  const t = e.getOptions(),
    {
      host: i
    } = e.getDsn() || {};
  let r;
  return t.orgId ? r = String(t.orgId) : i && (r = o8(i)), r;
}
g();
function Ym(e) {
  if (typeof e == "boolean") return Number(e);
  const t = typeof e == "string" ? parseFloat(e) : e;
  if (!(typeof t != "number" || isNaN(t) || t < 0 || t > 1)) return t;
}
var Kk = new RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$"),
  Jm = 0,
  yh = 1,
  Qm = !1;
function c8(e) {
  const {
      spanId: t,
      traceId: i
    } = e.spanContext(),
    {
      data: r,
      op: s,
      parent_span_id: n,
      status: o,
      origin: a,
      links: c
    } = Nt(e);
  return {
    parent_span_id: n,
    span_id: t,
    trace_id: i,
    data: r,
    op: s,
    status: o,
    origin: a,
    links: c
  };
}
function l8(e) {
  const {
      spanId: t,
      traceId: i,
      isRemote: r
    } = e.spanContext(),
    s = r ? t : Nt(e).parent_span_id,
    n = Pa(e).scope,
    o = r ? n?.getPropagationContext().propagationSpanId || Ea() : t;
  return {
    parent_span_id: s,
    span_id: o,
    trace_id: i
  };
}
function Zm(e) {
  if (e && e.length > 0) return e.map(({
    context: {
      spanId: t,
      traceId: i,
      traceFlags: r,
      ...s
    },
    attributes: n
  }) => ({
    span_id: t,
    trace_id: i,
    sampled: r === yh,
    attributes: n,
    ...s
  }));
}
function hs(e) {
  return typeof e == "number" ? e0(e) : Array.isArray(e) ? e[0] + e[1] / 1e9 : e instanceof Date ? e0(e.getTime()) : bn();
}
function e0(e) {
  return e > 9999999999 ? e / 1e3 : e;
}
function Nt(e) {
  if (h8(e)) return e.getSpanJSON();
  const {
    spanId: t,
    traceId: i
  } = e.spanContext();
  if (u8(e)) {
    const {
        attributes: r,
        startTime: s,
        name: n,
        endTime: o,
        status: a,
        links: c
      } = e,
      l = "parentSpanId" in e ? e.parentSpanId : "parentSpanContext" in e ? e.parentSpanContext?.spanId : void 0;
    return {
      span_id: t,
      trace_id: i,
      data: r,
      description: n,
      parent_span_id: l,
      start_timestamp: hs(s),
      timestamp: hs(o) || void 0,
      status: t0(a),
      op: r[Pn],
      origin: r[us],
      links: Zm(c)
    };
  }
  return {
    span_id: t,
    trace_id: i,
    start_timestamp: 0,
    data: {}
  };
}
function u8(e) {
  const t = e;
  return !!t.attributes && !!t.startTime && !!t.name && !!t.endTime && !!t.status;
}
function h8(e) {
  return typeof e.getSpanJSON == "function";
}
function Rn(e) {
  const {
    traceFlags: t
  } = e.spanContext();
  return t === yh;
}
function t0(e) {
  if (!(!e || e.code === Y7)) return e.code === _h ? "ok" : e.message || "internal_error";
}
var kn = "_sentryChildSpans",
  wh = "_sentryRootSpan";
function i0(e, t) {
  const i = e[wh] || e;
  er(t, wh, i), e[kn] ? e[kn].add(t) : er(e, kn, new Set([t]));
}
function d8(e) {
  const t = new Set();
  function i(r) {
    if (!t.has(r) && Rn(r)) {
      t.add(r);
      const s = r[kn] ? Array.from(r[kn]) : [];
      for (const n of s) i(n);
    }
  }
  return i(e), Array.from(t);
}
function _r(e) {
  return e[wh] || e;
}
function r0() {
  const e = ss(),
    t = xn(e);
  return t.getActiveSpan ? t.getActiveSpan() : In(Li());
}
function f8() {
  Qm || (pa(() => {
    console.warn("[Sentry] Returning null from `beforeSendSpan` is disallowed. To drop certain spans, configure the respective integrations directly or use `ignoreSpans`.");
  }), Qm = !0);
}
g(), g();
function Sh(e) {
  if (typeof __SENTRY_TRACING__ == "boolean" && !__SENTRY_TRACING__) return !1;
  const t = e || St()?.getOptions();
  return !!t && (t.tracesSampleRate != null || !!t.tracesSampler);
}
g();
function s0(e) {
  fe.log(`Ignoring span ${e.op} - ${e.description} because it matches \`ignoreSpans\`.`);
}
function p8(e, t) {
  if (!t?.length || !e.description) return !1;
  for (const i of t) {
    if (g8(i)) {
      if (_a(e.description, i)) return le && s0(e), !0;
      continue;
    }
    if (!i.name && !i.op) continue;
    const r = i.name ? _a(e.description, i.name) : !0,
      s = i.op ? e.op && _a(e.op, i.op) : !0;
    if (r && s) return le && s0(e), !0;
  }
  return !1;
}
function g8(e) {
  return typeof e == "string" || e instanceof RegExp;
}
g(), g();
var m8 = "production",
  n0 = "_frozenDsc";
function Eh(e, t) {
  er(e, n0, t);
}
function o0(e, t) {
  const i = t.getOptions(),
    {
      publicKey: r
    } = t.getDsn() || {},
    s = {
      environment: i.environment || m8,
      release: i.release,
      public_key: r,
      trace_id: e,
      org_id: a8(t)
    };
  return t.emit("createDsc", s), s;
}
function v8(e, t) {
  const i = t.getPropagationContext();
  return i.dsc || o0(i.traceId, e);
}
function Tn(e) {
  const t = St();
  if (!t) return {};
  const i = _r(e),
    r = Nt(i),
    s = r.data,
    n = i.spanContext().traceState,
    o = n?.get("sentry.sample_rate") ?? s[Gm] ?? s[H7];
  function a(m) {
    return (typeof o == "number" || typeof o == "string") && (m.sample_rate = `${o}`), m;
  }
  const c = i[n0];
  if (c) return a(c);
  const l = n?.get("sentry.dsc"),
    h = l && r8(l);
  if (h) return a(h);
  const d = o0(e.spanContext().traceId, t),
    f = s[xa],
    p = r.description;
  return f !== "url" && p && (d.transaction = p), Sh() && (d.sampled = String(Rn(i)), d.sample_rand = n?.get("sentry.sample_rand") ?? Pa(i).scope?.getPropagationContext().sampleRand.toString()), a(d), t.emit("createDsc", d, i), d;
}
g();
var bh = class {
  constructor(e = {}) {
    this._traceId = e.traceId || Sa(), this._spanId = e.spanId || Ea();
  }
  spanContext() {
    return {
      spanId: this._spanId,
      traceId: this._traceId,
      traceFlags: Jm
    };
  }
  end(e) {}
  setAttribute(e, t) {
    return this;
  }
  setAttributes(e) {
    return this;
  }
  setStatus(e) {
    return this;
  }
  updateName(e) {
    return this;
  }
  isRecording() {
    return !1;
  }
  addEvent(e, t, i) {
    return this;
  }
  addLink(e) {
    return this;
  }
  addLinks(e) {
    return this;
  }
  recordException(e, t) {}
};
g(), g(), g(), g();
var _8 = "solid-proxy";
function a0(e, t = 100, i = 1 / 0) {
  try {
    return Ih("", e, t, i);
  } catch (r) {
    return {
      ERROR: `**non-serializable** (${r})`
    };
  }
}
function Ih(e, t, i = 1 / 0, r = 1 / 0, s = E8()) {
  const [n, o] = s;
  if (t == null || ["boolean", "string"].includes(typeof t) || typeof t == "number" && Number.isFinite(t)) return t;
  if (w8(t)) return "[SolidStore]";
  const a = y8(e, t);
  if (!a.startsWith("[object ")) return a;
  if (t.__sentry_skip_normalization__) return t;
  const c = typeof t.__sentry_override_normalization_depth__ == "number" ? t.__sentry_override_normalization_depth__ : i;
  if (c === 0) return a.replace("object ", "");
  if (n(t)) return "[Circular ~]";
  const l = t;
  if (l && typeof l.toJSON == "function") try {
    const p = l.toJSON();
    return Ih("", p, c - 1, r, s);
  } catch {}
  const h = Array.isArray(t) ? [] : {};
  let d = 0;
  const f = D7(t);
  for (const p in f) {
    if (!Object.prototype.hasOwnProperty.call(f, p)) continue;
    if (d >= r) {
      h[p] = "[MaxProperties ~]";
      break;
    }
    const m = Object.getOwnPropertyDescriptor(f, p);
    if (p === "children" && m && !("value" in m)) {
      h[p] = "[Getter]", d++;
      continue;
    }
    const v = f[p];
    h[p] = Ih(p, v, c - 1, r, s), d++;
  }
  return o(t), h;
}
function y8(e, t) {
  try {
    if (e === "domain" && t && typeof t == "object" && t._events) return "[Domain]";
    if (e === "domainEmitter") return "[DomainEmitter]";
    if (typeof global < "u" && t === global) return "[Global]";
    if (typeof window < "u" && t === window) return "[Window]";
    if (typeof document < "u" && t === document) return "[Document]";
    if (Nm(t)) return "[VueViewModel]";
    if (I7(t)) return "[SyntheticEvent]";
    if (typeof t == "number" && !Number.isFinite(t)) return `[${t}]`;
    if (typeof t == "function") return `[Function: ${Dm(t)}]`;
    if (typeof t == "symbol") return `[${String(t)}]`;
    if (typeof t == "bigint") return `[BigInt: ${String(t)}]`;
    const i = S8(t);
    return /^HTML(\w*)Element$/.test(i) ? `[HTMLElement: ${i}]` : `[object ${i}]`;
  } catch (i) {
    return `**non-serializable** (${i})`;
  }
}
function w8(e) {
  if (e === null || typeof e != "object") return !1;
  try {
    return Object.getOwnPropertySymbols(e).some(t => t.description === _8);
  } catch {
    return !1;
  }
}
function S8(e) {
  const t = Object.getPrototypeOf(e);
  return t?.constructor ? t.constructor.name : "null prototype";
}
function E8() {
  const e = new WeakSet();
  function t(r) {
    return e.has(r) ? !0 : (e.add(r), !1);
  }
  function i(r) {
    e.delete(r);
  }
  return [t, i];
}
function c0(e, t = []) {
  return [e, t];
}
function l0(e, t) {
  const i = e[1];
  for (const r of i) {
    const s = r[0].type;
    if (t(r, s)) return !0;
  }
  return !1;
}
function b8(e) {
  return [{
    type: "span"
  }, e];
}