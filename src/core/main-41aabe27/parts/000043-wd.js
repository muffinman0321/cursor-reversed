function wd() {
  return bk(Lt), Lt;
}
function bk(e) {
  const t = e.__SENTRY__ = e.__SENTRY__ || {};
  return t.version = t.version || yd, t[yd] = t[yd] || {};
}
function Bp(e, t, n = Lt) {
  const r = n.__SENTRY__ = n.__SENTRY__ || {},
    s = r[yd] = r[yd] || {};
  return s[e] || (s[e] = t());
}
var Bs = g({
  "carrier.js"() {
    "use strict";

    p(), zC(), mn();
  }
});
function Rk(e) {
  if (!("console" in Lt)) return e();
  const t = Lt.console,
    n = {},
    r = Object.keys(Vp);
  r.forEach(s => {
    const i = Vp[s];
    n[s] = t[s], t[s] = i;
  });
  try {
    return e();
  } finally {
    r.forEach(s => {
      t[s] = n[s];
    });
  }
}
function OWe() {
  JC().enabled = !0;
}
function LWe() {
  JC().enabled = !1;
}
function AW() {
  return JC().enabled;
}
function UWe(...e) {
  YC("log", ...e);
}
function xWe(...e) {
  YC("warn", ...e);
}
function FWe(...e) {
  YC("error", ...e);
}
function YC(e, ...t) {
  nt && AW() && Rk(() => {
    Lt.console[e](`${MW}[${e}]:`, ...t);
  });
}
function JC() {
  return nt ? Bp("loggerSettings", () => ({
    enabled: !1
  })) : {
    enabled: !1
  };
}
var Gp,
  MW,
  Vp,
  ut,
  Ke = g({
    "debug-logger.js"() {
      "use strict";

      p(), Bs(), _t(), mn(), Gp = ["debug", "info", "warn", "error", "log", "assert", "trace"], MW = "Sentry Logger ", Vp = {}, ut = {
        enable: OWe,
        disable: LWe,
        isEnabled: AW,
        log: UWe,
        warn: xWe,
        error: FWe
      };
    }
  });
function PW(e) {
  try {
    return !e || typeof e != "function" ? Ck : e.name || Ck;
  } catch {
    return Ck;
  }
}
function XC(e) {
  const t = e.exception;
  if (t) {
    const n = [];
    try {
      return t.values.forEach(r => {
        r.stacktrace.frames && n.push(...r.stacktrace.frames);
      }), n;
    } catch {
      return;
    }
  }
}
var Ck,
  Cc = g({
    "stacktrace.js"() {
      "use strict";

      p(), Ck = "<anonymous>";
    }
  });
function WWe(e, t) {
  $p[e] = $p[e] || [], $p[e].push(t);
}
function BWe(e, t) {
  if (!QC[e]) {
    QC[e] = !0;
    try {
      t();
    } catch (n) {
      nt && ut.error(`Error while instrumenting ${e}`, n);
    }
  }
}
function GWe(e, t) {
  const n = e && $p[e];
  if (n) for (const r of n) try {
    r(t);
  } catch (s) {
    nt && ut.error(`Error while triggering instrumentation handler.
Type: ${e}
Name: ${PW(r)}
Error:`, s);
  }
}
var $p,
  QC,
  jp = g({
    "handlers.js"() {
      "use strict";

      p(), _t(), Ke(), Cc(), $p = {}, QC = {};
    }
  }),
  NW = g({
    "globalError.js"() {
      "use strict";

      p(), mn(), jp();
    }
  }),
  DW = g({
    "globalUnhandledRejection.js"() {
      "use strict";

      p(), mn(), jp();
    }
  });
function Ed(e) {
  switch (tI.call(e)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
    case "[object WebAssembly.Exception]":
      return !0;
    default:
      return Ic(e, Error);
  }
}
function ZC(e, t) {
  return tI.call(e) === `[object ${t}]`;
}
function Ik(e) {
  return ZC(e, "String");
}
function OW(e) {
  return typeof e == "object" && e !== null && "__sentry_template_string__" in e && "__sentry_template_values__" in e;
}
function VWe(e) {
  return e === null || OW(e) || typeof e != "object" && typeof e != "function";
}
function Ak(e) {
  return ZC(e, "Object");
}
function $We(e) {
  return typeof Event < "u" && Ic(e, Event);
}
function jWe(e) {
  return typeof Element < "u" && Ic(e, Element);
}
function HWe(e) {
  return ZC(e, "RegExp");
}
function eI(e) {
  return !!(e?.then && typeof e.then == "function");
}
function qWe(e) {
  return Ak(e) && "nativeEvent" in e && "preventDefault" in e && "stopPropagation" in e;
}
function Ic(e, t) {
  try {
    return e instanceof t;
  } catch {
    return !1;
  }
}
function LW(e) {
  return !!(typeof e == "object" && e !== null && (e.__isVue || e._isVue));
}
var tI,
  _n = g({
    "is.js"() {
      "use strict";

      p(), tI = Object.prototype.toString;
    }
  });
function KWe(e, t = {}) {
  if (!e) return "<unknown>";
  try {
    let n = e;
    const r = 5,
      s = [];
    let i = 0,
      a = 0;
    const o = " > ",
      l = o.length;
    let d;
    const u = Array.isArray(t) ? t : t.keyAttrs,
      m = !Array.isArray(t) && t.maxStringLength || xW;
    for (; n && i++ < r && (d = zWe(n, u), !(d === "html" || i > 1 && a + s.length * l + d.length >= m));) s.push(d), a += d.length, n = n.parentNode;
    return s.reverse().join(o);
  } catch {
    return "<unknown>";
  }
}
function zWe(e, t) {
  const n = e,
    r = [];
  if (!n?.tagName) return "";
  if (UW.HTMLElement && n instanceof HTMLElement && n.dataset) {
    if (n.dataset.sentryComponent) return n.dataset.sentryComponent;
    if (n.dataset.sentryElement) return n.dataset.sentryElement;
  }
  r.push(n.tagName.toLowerCase());
  const s = t?.length ? t.filter(a => n.getAttribute(a)).map(a => [a, n.getAttribute(a)]) : null;
  if (s?.length) s.forEach(a => {
    r.push(`[${a[0]}="${a[1]}"]`);
  });else {
    n.id && r.push(`#${n.id}`);
    const a = n.className;
    if (a && Ik(a)) {
      const o = a.split(/\s+/);
      for (const l of o) r.push(`.${l}`);
    }
  }
  const i = ["aria-label", "type", "name", "title", "alt"];
  for (const a of i) {
    const o = n.getAttribute(a);
    o && r.push(`[${a}="${o}"]`);
  }
  return r.join("");
}
var UW,
  xW,
  FW = g({
    "browser.js"() {
      "use strict";

      p(), _n(), mn(), UW = Lt, xW = 80;
    }
  });
function nI(e, t, n) {
  if (!(t in e)) return;
  const r = e[t];
  if (typeof r != "function") return;
  const s = n(r);
  typeof s == "function" && YWe(s, r);
  try {
    e[t] = s;
  } catch {
    nt && ut.log(`Failed to replace method "${t}" in object`, e);
  }
}
function po(e, t, n) {
  try {
    Object.defineProperty(e, t, {
      value: n,
      writable: !0,
      configurable: !0
    });
  } catch {
    nt && ut.log(`Failed to add non-enumerable property "${t}" to object`, e);
  }
}
function YWe(e, t) {
  try {
    const n = t.prototype || {};
    e.prototype = t.prototype = n, po(e, "__sentry_original__", t);
  } catch {}
}
function JWe(e) {
  return e.__sentry_original__;
}
function XWe(e) {
  if (Ed(e)) return {
    message: e.message,
    name: e.name,
    stack: e.stack,
    ...BW(e)
  };
  if ($We(e)) {
    const t = {
      type: e.type,
      target: WW(e.target),
      currentTarget: WW(e.currentTarget),
      ...BW(e)
    };
    return typeof CustomEvent < "u" && Ic(e, CustomEvent) && (t.detail = e.detail), t;
  } else return e;
}
function WW(e) {
  try {
    return jWe(e) ? KWe(e) : Object.prototype.toString.call(e);
  } catch {
    return "<unknown>";
  }
}
function BW(e) {
  if (typeof e == "object" && e !== null) {
    const t = {};
    for (const n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
    return t;
  } else return {};
}
var vr = g({
    "object.js"() {
      "use strict";

      p(), _t(), FW(), Ke(), _n();
    }
  }),
  GW = g({
    "escapeStringForRegex.js"() {
      "use strict";

      p();
    }
  });
function rI(e, t = 0) {
  return typeof e != "string" || t === 0 || e.length <= t ? e : `${e.slice(0, t)}...`;
}
function sI(e, t) {
  if (!Array.isArray(e)) return "";
  const n = [];
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    try {
      LW(s) ? n.push("[VueViewModel]") : n.push(String(s));
    } catch {
      n.push("[value cannot be serialized]");
    }
  }
  return n.join(t);
}
function Mk(e, t, n = !1) {
  return Ik(e) ? HWe(t) ? t.test(e) : Ik(t) ? n ? e === t : e.includes(t) : !1 : !1;
}
function Pk(e, t = [], n = !1) {
  return t.some(r => Mk(e, r, n));
}
var Gi = g({
  "string.js"() {
    "use strict";

    p(), _n(), GW();
  }
});
function QWe() {
  const e = Lt;
  return e.crypto || e.msCrypto;
}
function ZWe() {
  return Math.random() * 16;
}
function bd(e = QWe()) {
  try {
    if (e?.randomUUID) return e.randomUUID().replace(/-/g, "");
  } catch {}
  return iI || (iI = "10000000100040008000" + 1e11), iI.replace(/[018]/g, t => (t ^ (ZWe() & 15) >> t / 4).toString(16));
}
function VW(e) {
  return e.exception?.values?.[0];
}
function Rd(e) {
  const {
    message: t,
    event_id: n
  } = e;
  if (t) return t;
  const r = VW(e);
  return r ? r.type && r.value ? `${r.type}: ${r.value}` : r.type || r.value || n || "<unknown>" : n || "<unknown>";
}
function $W(e, t) {
  const n = VW(e);
  if (!n) return;
  const r = {
      type: "generic",
      handled: !0
    },
    s = n.mechanism;
  if (n.mechanism = {
    ...r,
    ...s,
    ...t
  }, t && "data" in t) {
    const i = {
      ...s?.data,
      ...t.data
    };
    n.mechanism.data = i;
  }
}
var iI,
  ns = g({
    "misc.js"() {
      "use strict";

      p(), vr(), Gi(), mn();
    }
  });
function aI() {
  return Date.now() / oI;
}
function eBe() {
  const {
    performance: e
  } = Lt;
  if (!e?.now || !e.timeOrigin) return aI;
  const t = e.timeOrigin;
  return () => (t + e.now()) / oI;
}
function Hp() {
  return (jW ?? (jW = eBe()))();
}
var oI,
  jW,
  gs = g({
    "time.js"() {
      "use strict";

      p(), mn(), oI = 1e3;
    }
  });
function tBe(e, t = {}) {
  if (t.user && (!e.ipAddress && t.user.ip_address && (e.ipAddress = t.user.ip_address), !e.did && !t.did && (e.did = t.user.id || t.user.email || t.user.username)), e.timestamp = t.timestamp || Hp(), t.abnormal_mechanism && (e.abnormal_mechanism = t.abnormal_mechanism), t.ignoreDuration && (e.ignoreDuration = t.ignoreDuration), t.sid && (e.sid = t.sid.length === 32 ? t.sid : bd()), t.init !== void 0 && (e.init = t.init), !e.did && t.did && (e.did = `${t.did}`), typeof t.started == "number" && (e.started = t.started), e.ignoreDuration) e.duration = void 0;else if (typeof t.duration == "number") e.duration = t.duration;else {
    const n = e.timestamp - e.started;
    e.duration = n >= 0 ? n : 0;
  }
  t.release && (e.release = t.release), t.environment && (e.environment = t.environment), !e.ipAddress && t.ipAddress && (e.ipAddress = t.ipAddress), !e.userAgent && t.userAgent && (e.userAgent = t.userAgent), typeof t.errors == "number" && (e.errors = t.errors), t.status && (e.status = t.status);
}
var Nk = g({
  "session.js"() {
    "use strict";

    p(), ns(), gs();
  }
});
function Dk(e, t, n = 2) {
  if (!t || typeof t != "object" || n <= 0) return t;
  if (e && Object.keys(t).length === 0) return e;
  const r = {
    ...e
  };
  for (const s in t) Object.prototype.hasOwnProperty.call(t, s) && (r[s] = Dk(r[s], t[s], n - 1));
  return r;
}
var cI = g({
  "merge.js"() {
    "use strict";

    p();
  }
});
function Ok() {
  return bd();
}
function Lk() {
  return bd().substring(16);
}
var ho = g({
  "propagationContext.js"() {
    "use strict";

    p(), ns();
  }
});
function Uk(e, t) {
  t ? po(e, xk, t) : delete e[xk];
}
function qp(e) {
  return e[xk];
}
var xk,
  Ac = g({
    "spanOnScope.js"() {
      "use strict";

      p(), vr(), xk = "_sentrySpan";
    }
  }),
  HW,
  Mc,
  Kp = g({
    "scope.js"() {
      "use strict";

      p(), _t(), Nk(), Ke(), _n(), cI(), ns(), ho(), Ac(), Gi(), gs(), HW = 100, Mc = class H4 {
        constructor() {
          this._notifyingListeners = !1, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, this._propagationContext = {
            traceId: Ok(),
            sampleRand: Math.random()
          };
        }
        clone() {
          const t = new H4();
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
          }, t._client = this._client, t._lastEventId = this._lastEventId, Uk(t, qp(this)), t;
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
          }, this._session && tBe(this._session, {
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
        setTag(t, n) {
          return this._tags = {
            ...this._tags,
            [t]: n
          }, this._notifyScopeListeners(), this;
        }
        setExtras(t) {
          return this._extra = {
            ...this._extra,
            ...t
          }, this._notifyScopeListeners(), this;
        }
        setExtra(t, n) {
          return this._extra = {
            ...this._extra,
            [t]: n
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
        setContext(t, n) {
          return n === null ? delete this._contexts[t] : this._contexts[t] = n, this._notifyScopeListeners(), this;
        }
        setSession(t) {
          return t ? this._session = t : delete this._session, this._notifyScopeListeners(), this;
        }
        getSession() {
          return this._session;
        }
        update(t) {
          if (!t) return this;
          const n = typeof t == "function" ? t(this) : t,
            r = n instanceof H4 ? n.getScopeData() : Ak(n) ? t : void 0,
            {
              tags: s,
              extra: i,
              user: a,
              contexts: o,
              level: l,
              fingerprint: d = [],
              propagationContext: u
            } = r || {};
          return this._tags = {
            ...this._tags,
            ...s
          }, this._extra = {
            ...this._extra,
            ...i
          }, this._contexts = {
            ...this._contexts,
            ...o
          }, a && Object.keys(a).length && (this._user = a), l && (this._level = l), d.length && (this._fingerprint = d), u && (this._propagationContext = u), this;
        }
        clear() {
          return this._breadcrumbs = [], this._tags = {}, this._extra = {}, this._user = {}, this._contexts = {}, this._level = void 0, this._transactionName = void 0, this._fingerprint = void 0, this._session = void 0, Uk(this, void 0), this._attachments = [], this.setPropagationContext({
            traceId: Ok(),
            sampleRand: Math.random()
          }), this._notifyScopeListeners(), this;
        }
        addBreadcrumb(t, n) {
          const r = typeof n == "number" ? n : HW;
          if (r <= 0) return this;
          const s = {
            timestamp: aI(),
            ...t,
            message: t.message ? rI(t.message, 2048) : t.message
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
            span: qp(this)
          };
        }
        setSDKProcessingMetadata(t) {
          return this._sdkProcessingMetadata = Dk(this._sdkProcessingMetadata, t, 2), this;
        }
        setPropagationContext(t) {
          return this._propagationContext = t, this;
        }
        getPropagationContext() {
          return this._propagationContext;
        }
        captureException(t, n) {
          const r = n?.event_id || bd();
          if (!this._client) return nt && ut.warn("No client configured on scope - will not capture exception!"), r;
          const s = new Error("Sentry syntheticException");
          return this._client.captureException(t, {
            originalException: t,
            syntheticException: s,
            ...n,
            event_id: r
          }, this), r;
        }
        captureMessage(t, n, r) {
          const s = r?.event_id || bd();
          if (!this._client) return nt && ut.warn("No client configured on scope - will not capture message!"), s;
          const i = new Error(t);
          return this._client.captureMessage(t, n, {
            originalException: t,
            syntheticException: i,
            ...r,
            event_id: s
          }, this), s;
        }
        captureEvent(t, n) {
          const r = n?.event_id || bd();
          return this._client ? (this._client.captureEvent(t, {
            ...n,
            event_id: r
          }, this), r) : (nt && ut.warn("No client configured on scope - will not capture event!"), r);
        }
        _notifyScopeListeners() {
          this._notifyingListeners || (this._notifyingListeners = !0, this._scopeListeners.forEach(t => {
            t(this);
          }), this._notifyingListeners = !1);
        }
      };
    }
  });
function nBe() {
  return Bp("defaultCurrentScope", () => new Mc());
}
function rBe() {
  return Bp("defaultIsolationScope", () => new Mc());
}
var qW = g({
  "defaultScopes.js"() {
    "use strict";

    p(), Bs(), Kp();
  }
});
function Cd() {
  const e = wd(),
    t = bk(e);
  return t.stack = t.stack || new zW(nBe(), rBe());
}
function sBe(e) {
  return Cd().withScope(e);
}
function iBe(e, t) {
  const n = Cd();
  return n.withScope(() => (n.getStackTop().scope = e, t(e)));
}
function KW(e) {
  return Cd().withScope(() => e(Cd().getIsolationScope()));
}
function aBe() {
  return {
    withIsolationScope: KW,
    withScope: sBe,
    withSetScope: iBe,
    withSetIsolationScope: (e, t) => KW(t),
    getCurrentScope: () => Cd().getScope(),
    getIsolationScope: () => Cd().getIsolationScope()
  };
}
var zW,
  oBe = g({
    "stackStrategy.js"() {
      "use strict";

      p(), qW(), Kp(), _n(), Bs(), zW = class {
        constructor(e, t) {
          let n;
          e ? n = e : n = new Mc();
          let r;
          t ? r = t : r = new Mc(), this._stack = [{
            scope: n
          }], this._isolationScope = r;
        }
        withScope(e) {
          const t = this._pushScope();
          let n;
          try {
            n = e(t);
          } catch (r) {
            throw this._popScope(), r;
          }
          return eI(n) ? n.then(r => (this._popScope(), r), r => {
            throw this._popScope(), r;
          }) : (this._popScope(), n);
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
    }
  });
function zp(e) {
  const t = bk(e);
  return t.acs ? t.acs : aBe();
}
var Yp = g({
  "index.js"() {
    "use strict";

    p(), Bs(), oBe();
  }
});
function Ar() {
  const e = wd();
  return zp(e).getCurrentScope();
}
function fs() {
  const e = wd();
  return zp(e).getIsolationScope();
}
function cBe() {
  return Bp("globalScope", () => new Mc());
}
function Fk(...e) {
  const t = wd(),
    n = zp(t);
  if (e.length === 2) {
    const [r, s] = e;
    return r ? n.withSetScope(r, s) : n.withScope(s);
  }
  return n.withScope(e[0]);
}
function Kn() {
  return Ar().getClient();
}
function lBe(e) {
  const t = e.getPropagationContext(),
    {
      traceId: n,
      parentSpanId: r,
      propagationSpanId: s
    } = t,
    i = {
      trace_id: n,
      span_id: s || Lk()
    };
  return r && (i.parent_span_id = r), i;
}
var mt = g({
    "currentScopes.js"() {
      "use strict";

      p(), Yp(), Bs(), Kp(), ho();
    }
  }),
  Jp,
  lI,
  YW,
  Id,
  Pc,
  JW,
  XW,
  dI,
  QW,
  ZW,
  In = g({
    "semanticAttributes.js"() {
      "use strict";

      p(), Jp = "sentry.source", lI = "sentry.sample_rate", YW = "sentry.previous_trace_sample_rate", Id = "sentry.op", Pc = "sentry.origin", JW = "sentry.measurement_unit", XW = "sentry.measurement_value", dI = "sentry.custom_span_name", QW = "sentry.profile_id", ZW = "sentry.exclusive_time";
    }
  });
function dBe(e) {
  if (e < 400 && e >= 100) return {
    code: Wk
  };
  if (e >= 400 && e < 500) switch (e) {
    case 401:
      return {
        code: Tr,
        message: "unauthenticated"
      };
    case 403:
      return {
        code: Tr,
        message: "permission_denied"
      };
    case 404:
      return {
        code: Tr,
        message: "not_found"
      };
    case 409:
      return {
        code: Tr,
        message: "already_exists"
      };
    case 413:
      return {
        code: Tr,
        message: "failed_precondition"
      };
    case 429:
      return {
        code: Tr,
        message: "resource_exhausted"
      };
    case 499:
      return {
        code: Tr,
        message: "cancelled"
      };
    default:
      return {
        code: Tr,
        message: "invalid_argument"
      };
  }
  if (e >= 500 && e < 600) switch (e) {
    case 501:
      return {
        code: Tr,
        message: "unimplemented"
      };
    case 503:
      return {
        code: Tr,
        message: "unavailable"
      };
    case 504:
      return {
        code: Tr,
        message: "deadline_exceeded"
      };
    default:
      return {
        code: Tr,
        message: "internal_error"
      };
  }
  return {
    code: Tr,
    message: "internal_error"
  };
}
function eB(e, t) {
  e.setAttribute("http.response.status_code", t);
  const n = dBe(t);
  n.message !== "unknown_error" && e.setStatus(n);
}
var tB,
  Wk,
  Tr,
  Ad = g({
    "spanstatus.js"() {
      "use strict";

      p(), tB = 0, Wk = 1, Tr = 2;
    }
  });
function uBe(e) {
  try {
    const t = Lt.WeakRef;
    if (typeof t == "function") return new t(e);
  } catch {}
  return e;
}
function mBe(e) {
  if (e) {
    if (typeof e == "object" && "deref" in e && typeof e.deref == "function") try {
      return e.deref();
    } catch {
      return;
    }
    return e;
  }
}
function pBe(e, t, n) {
  e && (po(e, mI, uBe(n)), po(e, uI, t));
}
function Bk(e) {
  const t = e;
  return {
    scope: t[uI],
    isolationScope: mBe(t[mI])
  };
}
var uI,
  mI,
  Xp = g({
    "utils.js"() {
      "use strict";

      p(), vr(), mn(), uI = "_sentryScope", mI = "_sentryIsolationScope";
    }
  });
function hBe(e) {
  const t = gBe(e);
  if (!t) return;
  const n = Object.entries(t).reduce((r, [s, i]) => {
    if (s.match(sB)) {
      const a = s.slice(rB.length);
      r[a] = i;
    }
    return r;
  }, {});
  if (Object.keys(n).length > 0) return n;
}
function gBe(e) {
  if (!(!e || !Ik(e) && !Array.isArray(e))) return Array.isArray(e) ? e.reduce((t, n) => {
    const r = nB(n);
    return Object.entries(r).forEach(([s, i]) => {
      t[s] = i;
    }), t;
  }, {}) : nB(e);
}
function nB(e) {
  return e.split(",").map(t => {
    const n = t.indexOf("=");
    if (n === -1) return [];
    const r = t.slice(0, n),
      s = t.slice(n + 1);
    return [r, s].map(i => {
      try {
        return decodeURIComponent(i.trim());
      } catch {
        return;
      }
    });
  }).reduce((t, [n, r]) => (n && r && (t[n] = r), t), {});
}
var rB,
  sB,
  Md = g({
    "baggage.js"() {
      "use strict";

      p(), _t(), Ke(), _n(), rB = "sentry-", sB = /^sentry-/;
    }
  });
function iB(e, t = !1) {
  const {
    host: n,
    path: r,
    pass: s,
    port: i,
    projectId: a,
    protocol: o,
    publicKey: l
  } = e;
  return `${o}://${l}${t && s ? `:${s}` : ""}@${n}${i ? `:${i}` : ""}/${r && `${r}/`}${a}`;
}
function fBe(e) {
  return e.match(aB)?.[1];
}
function _Be(e) {
  const t = e.getOptions(),
    {
      host: n
    } = e.getDsn() || {};
  let r;
  return t.orgId ? r = String(t.orgId) : n && (r = fBe(n)), r;
}
var aB,
  di = g({
    "dsn.js"() {
      "use strict";

      p(), _t(), Ke(), aB = /^o(\d+)\./;
    }
  });
function oB(e) {
  if (typeof e == "boolean") return Number(e);
  const t = typeof e == "string" ? parseFloat(e) : e;
  if (!(typeof t != "number" || isNaN(t) || t < 0 || t > 1)) return t;
}
var Qp = g({
    "parseSampleRate.js"() {
      "use strict";

      p();
    }
  }),
  vBe,
  Gk = g({
    "tracing.js"() {
      "use strict";

      p(), Ke(), Md(), di(), Qp(), ho(), vBe = new RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$");
    }
  });
function TBe(e) {
  const {
      spanId: t,
      traceId: n
    } = e.spanContext(),
    {
      data: r,
      op: s,
      parent_span_id: i,
      status: a,
      origin: o,
      links: l
    } = _s(e);
  return {
    parent_span_id: i,
    span_id: t,
    trace_id: n,
    data: r,
    op: s,
    status: a,
    origin: o,
    links: l
  };
}
function kBe(e) {
  const {
      spanId: t,
      traceId: n,
      isRemote: r
    } = e.spanContext(),
    s = r ? t : _s(e).parent_span_id,
    i = Bk(e).scope,
    a = r ? i?.getPropagationContext().propagationSpanId || Lk() : t;
  return {
    parent_span_id: s,
    span_id: a,
    trace_id: n
  };
}
function cB(e) {
  if (e && e.length > 0) return e.map(({
    context: {
      spanId: t,
      traceId: n,
      traceFlags: r,
      ...s
    },
    attributes: i
  }) => ({
    span_id: t,
    trace_id: n,
    sampled: r === Vk,
    attributes: i,
    ...s
  }));
}
function Pd(e) {
  return typeof e == "number" ? lB(e) : Array.isArray(e) ? e[0] + e[1] / 1e9 : e instanceof Date ? lB(e.getTime()) : Hp();
}
function lB(e) {
  return e > 9999999999 ? e / 1e3 : e;
}
function _s(e) {
  if (yBe(e)) return e.getSpanJSON();
  const {
    spanId: t,
    traceId: n
  } = e.spanContext();
  if (SBe(e)) {
    const {
        attributes: r,
        startTime: s,
        name: i,
        endTime: a,
        status: o,
        links: l
      } = e,
      d = "parentSpanId" in e ? e.parentSpanId : "parentSpanContext" in e ? e.parentSpanContext?.spanId : void 0;
    return {
      span_id: t,
      trace_id: n,
      data: r,
      description: i,
      parent_span_id: d,
      start_timestamp: Pd(s),
      timestamp: Pd(a) || void 0,
      status: dB(o),
      op: r[Id],
      origin: r[Pc],
      links: cB(l)
    };
  }
  return {
    span_id: t,
    trace_id: n,
    start_timestamp: 0,
    data: {}
  };
}
function SBe(e) {
  const t = e;
  return !!t.attributes && !!t.startTime && !!t.name && !!t.endTime && !!t.status;
}
function yBe(e) {
  return typeof e.getSpanJSON == "function";
}
function Zp(e) {
  const {
    traceFlags: t
  } = e.spanContext();
  return t === Vk;
}
function dB(e) {
  if (!(!e || e.code === tB)) return e.code === Wk ? "ok" : e.message || "internal_error";
}
function uB(e, t) {
  const n = e[$k] || e;
  po(t, $k, n), e[Nd] ? e[Nd].add(t) : po(e, Nd, new Set([t]));
}
function wBe(e) {
  const t = new Set();
  function n(r) {
    if (!t.has(r) && Zp(r)) {
      t.add(r);
      const s = r[Nd] ? Array.from(r[Nd]) : [];
      for (const i of s) n(i);
    }
  }
  return n(e), Array.from(t);
}
function Nc(e) {
  return e[$k] || e;
}
function mB() {
  const e = wd(),
    t = zp(e);
  return t.getActiveSpan ? t.getActiveSpan() : qp(Ar());
}
function EBe() {
  hI || (Rk(() => {
    console.warn("[Sentry] Returning null from `beforeSendSpan` is disallowed. To drop certain spans, configure the respective integrations directly or use `ignoreSpans`.");
  }), hI = !0);
}
var pI,
  Vk,
  hI,
  Nd,
  $k,
  ir = g({
    "spanUtils.js"() {
      "use strict";

      p(), Yp(), Bs(), mt(), In(), Ad(), Xp(), vr(), ho(), gs(), Gk(), Ke(), Ac(), pI = 0, Vk = 1, hI = !1, Nd = "_sentryChildSpans", $k = "_sentryRootSpan";
    }
  }),
  bBe = g({
    "errors.js"() {
      "use strict";

      p(), _t(), NW(), DW(), Ke(), ir(), Ad();
    }
  });
function gI(e) {
  if (typeof __SENTRY_TRACING__ == "boolean" && !__SENTRY_TRACING__) return !1;
  const t = e || Kn()?.getOptions();
  return !!t && (t.tracesSampleRate != null || !!t.tracesSampler);
}
var Dd = g({
  "hasSpansEnabled.js"() {
    "use strict";

    p(), mt();
  }
});
function pB(e) {
  ut.log(`Ignoring span ${e.op} - ${e.description} because it matches \`ignoreSpans\`.`);
}
function RBe(e, t) {
  if (!t?.length || !e.description) return !1;
  for (const n of t) {
    if (CBe(n)) {
      if (Mk(e.description, n)) return nt && pB(e), !0;
      continue;
    }
    if (!n.name && !n.op) continue;
    const r = n.name ? Mk(e.description, n.name) : !0,
      s = n.op ? e.op && Mk(e.op, n.op) : !0;
    if (r && s) return nt && pB(e), !0;
  }
  return !1;
}
function CBe(e) {
  return typeof e == "string" || e instanceof RegExp;
}
var fI = g({
    "should-ignore-span.js"() {
      "use strict";

      p(), _t(), Ke(), Gi();
    }
  }),
  hB,
  jk = g({
    "constants.js"() {
      "use strict";

      p(), hB = "production";
    }
  });
function _I(e, t) {
  po(e, vI, t);
}
function gB(e, t) {
  const n = t.getOptions(),
    {
      publicKey: r
    } = t.getDsn() || {},
    s = {
      environment: n.environment || hB,
      release: n.release,
      public_key: r,
      trace_id: e,
      org_id: _Be(t)
    };
  return t.emit("createDsc", s), s;
}
function IBe(e, t) {
  const n = t.getPropagationContext();
  return n.dsc || gB(n.traceId, e);
}
function eh(e) {
  const t = Kn();
  if (!t) return {};
  const n = Nc(e),
    r = _s(n),
    s = r.data,
    i = n.spanContext().traceState,
    a = i?.get("sentry.sample_rate") ?? s[lI] ?? s[YW];
  function o(T) {
    return (typeof a == "number" || typeof a == "string") && (T.sample_rate = `${a}`), T;
  }
  const l = n[vI];
  if (l) return o(l);
  const d = i?.get("sentry.dsc"),
    u = d && hBe(d);
  if (u) return o(u);
  const m = gB(e.spanContext().traceId, t),
    f = s[Jp],
    v = r.description;
  return f !== "url" && v && (m.transaction = v), gI() && (m.sampled = String(Zp(n)), m.sample_rand = i?.get("sentry.sample_rand") ?? Bk(n).scope?.getPropagationContext().sampleRand.toString()), o(m), t.emit("createDsc", m, n), m;
}
var vI,
  go = g({
    "dynamicSamplingContext.js"() {
      "use strict";

      p(), jk(), mt(), In(), Md(), di(), Dd(), vr(), ir(), Xp(), vI = "_frozenDsc";
    }
  }),
  Hk,
  qk = g({
    "sentryNonRecordingSpan.js"() {
      "use strict";

      p(), ho(), ir(), Hk = class {
        constructor(e = {}) {
          this._traceId = e.traceId || Ok(), this._spanId = e.spanId || Lk();
        }
        spanContext() {
          return {
            spanId: this._spanId,
            traceId: this._traceId,
            traceFlags: pI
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
        addEvent(e, t, n) {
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
    }
  });
function TI(e, t = 100, n = 1 / 0) {
  try {
    return kI("", e, t, n);
  } catch (r) {
    return {
      ERROR: `**non-serializable** (${r})`
    };
  }
}
function kI(e, t, n = 1 / 0, r = 1 / 0, s = NBe()) {
  const [i, a] = s;
  if (t == null || ["boolean", "string"].includes(typeof t) || typeof t == "number" && Number.isFinite(t)) return t;
  if (MBe(t)) return "[SolidStore]";
  const o = ABe(e, t);
  if (!o.startsWith("[object ")) return o;
  if (t.__sentry_skip_normalization__) return t;
  const l = typeof t.__sentry_override_normalization_depth__ == "number" ? t.__sentry_override_normalization_depth__ : n;
  if (l === 0) return o.replace("object ", "");
  if (i(t)) return "[Circular ~]";
  const d = t;
  if (d && typeof d.toJSON == "function") try {
    const v = d.toJSON();
    return kI("", v, l - 1, r, s);
  } catch {}
  const u = Array.isArray(t) ? [] : {};
  let m = 0;
  const f = XWe(t);
  for (const v in f) {
    if (!Object.prototype.hasOwnProperty.call(f, v)) continue;
    if (m >= r) {
      u[v] = "[MaxProperties ~]";
      break;
    }
    const T = Object.getOwnPropertyDescriptor(f, v);
    if (v === "children" && T && !("value" in T)) {
      u[v] = "[Getter]", m++;
      continue;
    }
    const S = f[v];
    u[v] = kI(v, S, l - 1, r, s), m++;
  }
  return a(t), u;
}
function ABe(e, t) {
  try {
    if (e === "domain" && t && typeof t == "object" && t._events) return "[Domain]";
    if (e === "domainEmitter") return "[DomainEmitter]";
    if (typeof global < "u" && t === global) return "[Global]";
    if (typeof window < "u" && t === window) return "[Window]";
    if (typeof document < "u" && t === document) return "[Document]";
    if (LW(t)) return "[VueViewModel]";
    if (qWe(t)) return "[SyntheticEvent]";
    if (typeof t == "number" && !Number.isFinite(t)) return `[${t}]`;
    if (typeof t == "function") return `[Function: ${PW(t)}]`;
    if (typeof t == "symbol") return `[${String(t)}]`;
    if (typeof t == "bigint") return `[BigInt: ${String(t)}]`;
    const n = PBe(t);
    return /^HTML(\w*)Element$/.test(n) ? `[HTMLElement: ${n}]` : `[object ${n}]`;
  } catch (n) {
    return `**non-serializable** (${n})`;
  }
}
function MBe(e) {
  if (e === null || typeof e != "object") return !1;
  try {
    return Object.getOwnPropertySymbols(e).some(t => t.description === fB);
  } catch {
    return !1;
  }
}
function PBe(e) {
  const t = Object.getPrototypeOf(e);
  return t?.constructor ? t.constructor.name : "null prototype";
}
function NBe() {
  const e = new WeakSet();
  function t(r) {
    return e.has(r) ? !0 : (e.add(r), !1);
  }
  function n(r) {
    e.delete(r);
  }
  return [t, n];
}
var fB,
  Dc = g({
    "normalize.js"() {
      "use strict";

      p(), _n(), vr(), Cc(), fB = "solid-proxy";
    }
  });
function _B(e, t = []) {
  return [e, t];
}
function DBe(e, t) {
  const [n, r] = e;
  return [n, [...r, t]];
}
function SI(e, t) {
  const n = e[1];
  for (const r of n) {
    const s = r[0].type;
    if (t(r, s)) return !0;
  }
  return !1;
}
function vB(e) {
  const t = bk(Lt);
  return t.encodePolyfill ? t.encodePolyfill(e) : new TextEncoder().encode(e);
}