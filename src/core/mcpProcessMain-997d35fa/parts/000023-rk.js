function rk(e) {
  switch (typeof e) {
    case "number":
      return Number.isInteger(e) ? {
        value: e,
        type: "integer"
      } : {
        value: e,
        type: "double"
      };
    case "boolean":
      return {
        value: e,
        type: "boolean"
      };
    case "string":
      return {
        value: e,
        type: "string"
      };
    default:
      {
        let t = "";
        try {
          t = JSON.stringify(e) ?? "";
        } catch {}
        return {
          value: t,
          type: "string"
        };
      }
  }
}
function St(e, t, r, n = !0) {
  r && (!e[t] || n) && (e[t] = r);
}
function nk(e, t) {
  const r = gd(),
    n = Oy(e);
  n === void 0 ? r.set(e, [t]) : (r.set(e, [...n, t]), n.length >= tk && sk(e, n));
}
function Py(e, t = Ht(), r = nk) {
  const n = t?.getClient() ?? tt();
  if (!n) {
    V && re.warn("No client available to capture log.");
    return;
  }
  const {
    release: s,
    environment: i,
    enableLogs: o = !1,
    beforeSendLog: a
  } = n.getOptions();
  if (!o) {
    V && re.warn("logging option not enabled, log will not be captured.");
    return;
  }
  const [, c] = JT(n, t),
    l = {
      ...e.attributes
    },
    {
      user: {
        id: u,
        email: d,
        username: f
      }
    } = ik(t);
  St(l, "user.id", u, !1), St(l, "user.email", d, !1), St(l, "user.name", f, !1), St(l, "sentry.release", s), St(l, "sentry.environment", i);
  const {
    name: p,
    version: g
  } = n.getSdkMetadata()?.sdk ?? {};
  St(l, "sentry.sdk.name", p), St(l, "sentry.sdk.version", g);
  const _ = n.getIntegrationByName("Replay"),
    m = _?.getReplayId(!0);
  St(l, "sentry.replay_id", m), m && _?.getRecordingMode() === "buffer" && St(l, "sentry._internal.replay_is_buffering", !0);
  const v = e.message;
  if (zv(v)) {
    const {
      __sentry_template_string__: H,
      __sentry_template_values__: z = []
    } = v;
    z?.length && (l["sentry.message.template"] = H), z.forEach((Z, Q) => {
      l[`sentry.message.parameter.${Q}`] = Z;
    });
  }
  const A = Ns(t);
  St(l, "sentry.trace.parent_span_id", A?.spanContext().spanId);
  const y = {
    ...e,
    attributes: l
  };
  n.emit("beforeCaptureLog", y);
  const b = a ? No(() => a(y)) : y;
  if (!b) {
    n.recordDroppedEvent("before_send", "log_item", 1), V && re.warn("beforeSendLog returned null, log will not be captured.");
    return;
  }
  const {
      level: S,
      message: I,
      attributes: P = {},
      severityNumber: M
    } = b,
    F = {
      timestamp: Ds(),
      level: S,
      body: I,
      trace_id: c?.trace_id,
      severity_number: M ?? ZT[S],
      attributes: Object.keys(P).reduce((H, z) => (H[z] = rk(P[z]), H), {})
    };
  r(n, F), n.emit("afterCaptureLog", b);
}
function sk(e, t) {
  const r = t ?? Oy(e) ?? [];
  if (r.length === 0) return;
  const n = e.getOptions(),
    s = ek(r, n._metadata, n.tunnel, e.getDsn());
  gd().set(e, []), e.emit("flushLogs"), e.sendEnvelope(s);
}
function Oy(e) {
  return gd().get(e);
}
function ik(e) {
  const t = ZR().getScopeData();
  return ky(t, od().getScopeData()), ky(t, e.getScopeData()), t;
}
function gd() {
  return Ms("clientToLogBufferMap", () => new WeakMap());
}
h(), h(), h(), h();
function ok(e) {
  const t = [];
  e.message && t.push(e.message);
  try {
    const r = e.exception.values[e.exception.values.length - 1];
    r?.value && (t.push(r.value), r.type && t.push(`${r.type}: ${r.value}`));
  } catch {}
  return t;
}
h();
var qx = Symbol.for("SentryInternalError"),
  jx = Symbol.for("SentryDoNotSendEventError");
h(), h(), h(), h();
function ak(e, t) {
  return e(t.stack || "", 1);
}
function ck(e, t) {
  const r = {
      type: t.name || t.constructor.name,
      value: t.message
    },
    n = ak(e, t);
  return n.length && (r.stacktrace = {
    frames: n
  }), r;
}
h(), h(), h();
var Vx = Symbol.for("SentryBufferFullError");
h();
var Yx = 60 * 1e3;
h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h();
var lk = 100;
function Ly(e, t) {
  const r = tt(),
    n = od();
  if (!r) return;
  const {
    beforeBreadcrumb: s = null,
    maxBreadcrumbs: i = lk
  } = r.getOptions();
  if (i <= 0) return;
  const a = {
      timestamp: sd(),
      ...e
    },
    c = s ? No(() => s(a, t)) : a;
  c !== null && (r.emit && r.emit("beforeAddBreadcrumb", c, t), n.addBreadcrumb(c, i));
}
h();
var Cy,
  uk = "FunctionToString",
  xy = new WeakMap(),
  dk = () => ({
    name: uk,
    setupOnce() {
      Cy = Function.prototype.toString;
      try {
        Function.prototype.toString = function (...e) {
          const t = FR(this),
            r = xy.has(tt()) && t !== void 0 ? t : this;
          return Cy.apply(r, e);
        };
      } catch {}
    },
    setup(e) {
      xy.set(e, !0);
    }
  }),
  Xx = dk;
h();
var hk = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/, /^Can't find variable: gmo$/, /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/, `can't redefine non-configurable property "solana"`, "vv().getRestrictions is not a function. (In 'vv().getRestrictions(1,a)', 'vv().getRestrictions' is undefined)", "Can't find variable: _AutofillCallbackHandler", /^Non-Error promise rejection captured with value: Object Not Found Matching Id:\d+, MethodName:simulateEvent, ParamCount:\d+$/, /^Java exception was raised during method invocation$/],
  fk = "EventFilters",
  pk = (e = {}) => {
    let t;
    return {
      name: fk,
      setup(r) {
        const n = r.getOptions();
        t = My(e, n);
      },
      processEvent(r, n, s) {
        if (!t) {
          const i = s.getOptions();
          t = My(e, i);
        }
        return gk(r, t) ? null : r;
      }
    };
  },
  Jx = (e = {}) => ({
    ...pk(e),
    name: "InboundFilters"
  });
function My(e = {}, t = {}) {
  return {
    allowUrls: [...(e.allowUrls || []), ...(t.allowUrls || [])],
    denyUrls: [...(e.denyUrls || []), ...(t.denyUrls || [])],
    ignoreErrors: [...(e.ignoreErrors || []), ...(t.ignoreErrors || []), ...(e.disableErrorDefaults ? [] : hk)],
    ignoreTransactions: [...(e.ignoreTransactions || []), ...(t.ignoreTransactions || [])]
  };
}
function gk(e, t) {
  if (e.type) {
    if (e.type === "transaction" && mk(e, t.ignoreTransactions)) return V && re.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${Rn(e)}`), !0;
  } else {
    if (_k(e, t.ignoreErrors)) return V && re.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${Rn(e)}`), !0;
    if (bk(e)) return V && re.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${Rn(e)}`), !0;
    if (vk(e, t.denyUrls)) return V && re.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${Rn(e)}.
Url: ${Xo(e)}`), !0;
    if (!yk(e, t.allowUrls)) return V && re.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${Rn(e)}.
Url: ${Xo(e)}`), !0;
  }
  return !1;
}
function _k(e, t) {
  return t?.length ? ok(e).some(r => Bo(r, t)) : !1;
}
function mk(e, t) {
  if (!t?.length) return !1;
  const r = e.transaction;
  return r ? Bo(r, t) : !1;
}
function vk(e, t) {
  if (!t?.length) return !1;
  const r = Xo(e);
  return r ? Bo(r, t) : !1;
}
function yk(e, t) {
  if (!t?.length) return !0;
  const r = Xo(e);
  return r ? Bo(r, t) : !0;
}
function Sk(e = []) {
  for (let t = e.length - 1; t >= 0; t--) {
    const r = e[t];
    if (r && r.filename !== "<anonymous>" && r.filename !== "[native code]") return r.filename || null;
  }
  return null;
}
function Xo(e) {
  try {
    const r = [...(e.exception?.values ?? [])].reverse().find(n => n.mechanism?.parent_id === void 0 && n.stacktrace?.frames?.length)?.stacktrace?.frames;
    return r ? Sk(r) : null;
  } catch {
    return V && re.error(`Cannot extract url for event ${Rn(e)}`), null;
  }
}
function bk(e) {
  return e.exception?.values?.length ? !e.message && !e.exception.values.some(t => t.stacktrace || t.type && t.type !== "Error" || t.value) : !1;
}
h(), h();
function wk(e, t, r, n, s, i) {
  if (!s.exception?.values || !i || !Cr(i.originalException, Error)) return;
  const o = s.exception.values.length > 0 ? s.exception.values[s.exception.values.length - 1] : void 0;
  o && (s.exception.values = _d(e, t, n, i.originalException, r, s.exception.values, o, 0));
}
function _d(e, t, r, n, s, i, o, a) {
  if (i.length >= r + 1) return i;
  let c = [...i];
  if (Cr(n[s], Error)) {
    Dy(o, a);
    const l = e(t, n[s]),
      u = c.length;
    Ny(l, s, u, a), c = _d(e, t, r, n[s], s, [l, ...c], l, u);
  }
  return Array.isArray(n.errors) && n.errors.forEach((l, u) => {
    if (Cr(l, Error)) {
      Dy(o, a);
      const d = e(t, l),
        f = c.length;
      Ny(d, `errors[${u}]`, f, a), c = _d(e, t, r, l, s, [d, ...c], d, f);
    }
  }), c;
}
function Dy(e, t) {
  e.mechanism = {
    handled: !0,
    type: "auto.core.linked_errors",
    ...e.mechanism,
    ...(e.type === "AggregateError" && {
      is_exception_group: !0
    }),
    exception_id: t
  };
}
function Ny(e, t, r, n) {
  e.mechanism = {
    handled: !0,
    ...e.mechanism,
    type: "chained",
    source: t,
    exception_id: r,
    parent_id: n
  };
}
var Ek = "cause",
  Ak = 5,
  Rk = "LinkedErrors",
  Tk = (e = {}) => {
    const t = e.limit || Ak,
      r = e.key || Ek;
    return {
      name: Rk,
      preprocessEvent(n, s, i) {
        const o = i.getOptions();
        wk(ck, o.stackParser, r, t, n, s);
      }
    };
  },
  Zx = Tk;
h(), h();
var Uy = new Map(),
  $y = new Set();
function kk(e) {
  if (ge._sentryModuleMetadata) for (const t of Object.keys(ge._sentryModuleMetadata)) {
    const r = ge._sentryModuleMetadata[t];
    if ($y.has(t)) continue;
    $y.add(t);
    const n = e(t);
    for (const s of n.reverse()) if (s.filename) {
      Uy.set(s.filename, r);
      break;
    }
  }
}
function Ik(e, t) {
  return kk(e), Uy.get(t);
}
function Fy(e, t) {
  t.exception?.values?.forEach(r => {
    r.stacktrace?.frames?.forEach(n => {
      if (!n.filename || n.module_metadata) return;
      const s = Ik(e, n.filename);
      s && (n.module_metadata = s);
    });
  });
}
function Hy(e) {
  e.exception?.values?.forEach(t => {
    t.stacktrace?.frames?.forEach(r => {
      delete r.module_metadata;
    });
  });
}
var Qx = () => ({
  name: "ModuleMetadata",
  setup(e) {
    e.on("beforeEnvelope", t => {
      vy(t, (r, n) => {
        if (n === "event") {
          const s = Array.isArray(r) ? r[1] : void 0;
          s && (Hy(s), r[1] = s);
        }
      });
    }), e.on("applyFrameMetadata", t => {
      if (t.type) return;
      const r = e.getOptions().stackParser;
      Fy(r, t);
    });
  }
});
h(), h();
function Pk(e) {
  const t = {};
  let r = 0;
  for (; r < e.length;) {
    const n = e.indexOf("=", r);
    if (n === -1) break;
    let s = e.indexOf(";", r);
    if (s === -1) s = e.length;else if (s < n) {
      r = e.lastIndexOf(";", n - 1) + 1;
      continue;
    }
    const i = e.slice(r, n).trim();
    if (t[i] === void 0) {
      let o = e.slice(n + 1, s).trim();
      o.charCodeAt(0) === 34 && (o = o.slice(1, -1));
      try {
        t[i] = o.indexOf("%") !== -1 ? decodeURIComponent(o) : o;
      } catch {
        t[i] = o;
      }
    }
    r = s + 1;
  }
  return t;
}
h();
var By = ["X-Client-IP", "X-Forwarded-For", "Fly-Client-IP", "CF-Connecting-IP", "Fastly-Client-Ip", "True-Client-Ip", "X-Real-IP", "X-Cluster-Client-IP", "X-Forwarded", "Forwarded-For", "Forwarded", "X-Vercel-Forwarded-For"];
function Ok(e) {
  return By.map(s => {
    const i = e[s],
      o = Array.isArray(i) ? i.join(";") : i;
    return s === "Forwarded" ? Lk(o) : o?.split(",").map(a => a.trim());
  }).reduce((s, i) => i ? s.concat(i) : s, []).find(s => s !== null && Ck(s)) || null;
}
function Lk(e) {
  if (!e) return null;
  for (const t of e.split(";")) if (t.startsWith("for=")) return t.slice(4);
  return null;
}
function Ck(e) {
  return /(?:^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}$)|(?:^(?:(?:[a-fA-F\d]{1,4}:){7}(?:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,2}|:)|(?:[a-fA-F\d]{1,4}:){4}(?:(?::[a-fA-F\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,3}|:)|(?:[a-fA-F\d]{1,4}:){3}(?:(?::[a-fA-F\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,4}|:)|(?:[a-fA-F\d]{1,4}:){2}(?:(?::[a-fA-F\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,5}|:)|(?:[a-fA-F\d]{1,4}:){1}(?:(?::[a-fA-F\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,6}|:)|(?::(?:(?::[a-fA-F\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,7}|:)))(?:%[0-9a-zA-Z]{1,})?$)/.test(e);
}
var xk = {
    cookies: !0,
    data: !0,
    headers: !0,
    query_string: !0,
    url: !0
  },
  Mk = "RequestData",
  Dk = (e = {}) => {
    const t = {
      ...xk,
      ...e.include
    };
    return {
      name: Mk,
      processEvent(r, n, s) {
        const {
            sdkProcessingMetadata: i = {}
          } = r,
          {
            normalizedRequest: o,
            ipAddress: a
          } = i,
          c = {
            ...t,
            ip: t.ip ?? s.getOptions().sendDefaultPii
          };
        return o && Nk(r, o, {
          ipAddress: a
        }, c), r;
      }
    };
  },
  eM = Dk;
function Nk(e, t, r, n) {
  if (e.request = {
    ...e.request,
    ...Uk(t, n)
  }, n.ip) {
    const s = t.headers && Ok(t.headers) || r.ipAddress;
    s && (e.user = {
      ...e.user,
      ip_address: s
    });
  }
}
function Uk(e, t) {
  const r = {},
    n = {
      ...e.headers
    };
  if (t.headers && (r.headers = n, t.cookies || delete n.cookie, t.ip || By.forEach(s => {
    delete n[s];
  })), r.method = e.method, t.url && (r.url = e.url), t.cookies) {
    const s = e.cookies || (n?.cookie ? Pk(n.cookie) : void 0);
    r.cookies = s || {};
  }
  return t.query_string && (r.query_string = e.query_string), t.data && (r.data = e.data), r;
}
h(), h();
var md = !1;
function vd(e) {
  const t = "console";
  TR(t, e), kR(t, $k);
}
function $k() {
  "console" in ge && Mo.forEach(function (e) {
    e in ge.console && ed(ge.console, e, function (t) {
      return Do[e] = t, function (...r) {
        const n = Do[e];
        if (md) {
          n?.apply(ge.console, r);
          return;
        }
        const s = {
          args: r,
          level: e
        };
        md = !0;
        try {
          IR("console", s);
        } finally {
          md = !1;
        }
        n?.apply(ge.console, r);
      };
    });
  });
}
h();
function zy(e) {
  return e === "warn" ? "warning" : ["fatal", "error", "warning", "log", "info", "debug"].includes(e) ? e : "log";
}
var Fk = "CaptureConsole",
  Hk = (e = {}) => {
    const t = e.levels || Mo,
      r = e.handled ?? !0;
    return {
      name: Fk,
      setup(n) {
        "console" in ge && vd(({
          args: s,
          level: i
        }) => {
          tt() !== n || !t.includes(i) || Bk(s, i, r);
        });
      }
    };
  },
  tM = Hk;
function Bk(e, t, r) {
  const n = {
    level: zy(t),
    extra: {
      arguments: e
    }
  };
  qo(s => {
    if (s.addEventProcessor(a => (a.logger = "console", Vv(a, {
      handled: r,
      type: "auto.core.capture_console"
    }), a)), t === "assert") {
      if (!e[0]) {
        const a = `Assertion failed: ${rd(e.slice(1), " ") || "console.assert"}`;
        s.setExtra("arguments", e.slice(1)), Iy(a, n);
      }
      return;
    }
    const i = e.find(a => a instanceof Error);
    if (i) {
      zs(i, n);
      return;
    }
    const o = rd(e, " ");
    Iy(o, n);
  });
}
h();
var zk = "Dedupe",
  Wk = () => {
    let e;
    return {
      name: zk,
      processEvent(t) {
        if (t.type) return t;
        try {
          if (Gk(t, e)) return V && re.warn("Event dropped due to being a duplicate of previously captured event."), null;
        } catch {}
        return e = t;
      }
    };
  },
  rM = Wk;
function Gk(e, t) {
  return t ? !!(Kk(e, t) || qk(e, t)) : !1;
}
function Kk(e, t) {
  const r = e.message,
    n = t.message;
  return !(!r && !n || r && !n || !r && n || r !== n || !Gy(e, t) || !Wy(e, t));
}
function qk(e, t) {
  const r = Ky(t),
    n = Ky(e);
  return !(!r || !n || r.type !== n.type || r.value !== n.value || !Gy(e, t) || !Wy(e, t));
}
function Wy(e, t) {
  let r = Zu(e),
    n = Zu(t);
  if (!r && !n) return !0;
  if (r && !n || !r && n || (r = r, n = n, n.length !== r.length)) return !1;
  for (let s = 0; s < n.length; s++) {
    const i = n[s],
      o = r[s];
    if (i.filename !== o.filename || i.lineno !== o.lineno || i.colno !== o.colno || i.function !== o.function) return !1;
  }
  return !0;
}
function Gy(e, t) {
  let r = e.fingerprint,
    n = t.fingerprint;
  if (!r && !n) return !0;
  if (r && !n || !r && n) return !1;
  r = r, n = n;
  try {
    return r.join("") === n.join("");
  } catch {
    return !1;
  }
}
function Ky(e) {
  return e.exception?.values?.[0];
}
h();
var jk = "ExtraErrorData",
  Vk = (e = {}) => {
    const {
      depth: t = 3,
      captureErrorCause: r = !0
    } = e;
    return {
      name: jk,
      processEvent(n, s, i) {
        const {
          maxValueLength: o
        } = i.getOptions();
        return Yk(n, s, t, r, o);
      }
    };
  },
  nM = Vk;
function Yk(e, t = {}, r, n, s) {
  if (!t.originalException || !En(t.originalException)) return e;
  const i = t.originalException.name || t.originalException.constructor.name,
    o = qy(t.originalException, n, s);
  if (o) {
    const a = {
        ...e.contexts
      },
      c = _y(o, r);
    return Fo(c) && (cr(c, "__sentry_skip_normalization__", !0), a[i] = c), {
      ...e,
      contexts: a
    };
  }
  return e;
}
function qy(e, t, r) {
  try {
    const n = ["name", "message", "stack", "line", "column", "fileName", "lineNumber", "columnNumber", "toJSON"],
      s = {};
    for (const i of Object.keys(e)) {
      if (n.indexOf(i) !== -1) continue;
      const o = e[i];
      s[i] = En(o) || typeof o == "string" ? r ? td(`${o}`, r) : `${o}` : o;
    }
    if (t && e.cause !== void 0) if (En(e.cause)) {
      const i = e.cause.name || e.cause.constructor.name;
      s.cause = {
        [i]: qy(e.cause, !1, r)
      };
    } else s.cause = e.cause;
    if (typeof e.toJSON == "function") {
      const i = e.toJSON();
      for (const o of Object.keys(i)) {
        const a = i[o];
        s[o] = En(a) ? a.toString() : a;
      }
    }
    return s;
  } catch (n) {
    V && re.error("Unable to extract extra data from the Error object:", n);
  }
  return null;
}
h(), h();
function Xk(e, t) {
  let r = 0;
  for (let n = e.length - 1; n >= 0; n--) {
    const s = e[n];
    s === "." ? e.splice(n, 1) : s === ".." ? (e.splice(n, 1), r++) : r && (e.splice(n, 1), r--);
  }
  if (t) for (; r--; r) e.unshift("..");
  return e;
}
var Jk = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;
function Zk(e) {
  const t = e.length > 1024 ? `<truncated>${e.slice(-1024)}` : e,
    r = Jk.exec(t);
  return r ? r.slice(1) : [];
}
function jy(...e) {
  let t = "",
    r = !1;
  for (let n = e.length - 1; n >= -1 && !r; n--) {
    const s = n >= 0 ? e[n] : "/";
    s && (t = `${s}/${t}`, r = s.charAt(0) === "/");
  }
  return t = Xk(t.split("/").filter(n => !!n), !r).join("/"), (r ? "/" : "") + t || ".";
}
function Vy(e) {
  let t = 0;
  for (; t < e.length && e[t] === ""; t++);
  let r = e.length - 1;
  for (; r >= 0 && e[r] === ""; r--);
  return t > r ? [] : e.slice(t, r - t + 1);
}
function Qk(e, t) {
  e = jy(e).slice(1), t = jy(t).slice(1);
  const r = Vy(e.split("/")),
    n = Vy(t.split("/")),
    s = Math.min(r.length, n.length);
  let i = s;
  for (let a = 0; a < s; a++) if (r[a] !== n[a]) {
    i = a;
    break;
  }
  let o = [];
  for (let a = i; a < r.length; a++) o.push("..");
  return o = o.concat(n.slice(i)), o.join("/");
}
function eI(e, t) {
  let r = Zk(e)[2] || "";
  return t && r.slice(t.length * -1) === t && (r = r.slice(0, r.length - t.length)), r;
}
var tI = "RewriteFrames",
  sM = (e = {}) => {
    const t = e.root,
      r = e.prefix || "app:///",
      n = "window" in ge && !!ge.window,
      s = e.iteratee || rI({
        isBrowser: n,
        root: t,
        prefix: r
      });
    function i(a) {
      try {
        return {
          ...a,
          exception: {
            ...a.exception,
            values: a.exception.values.map(c => ({
              ...c,
              ...(c.stacktrace && {
                stacktrace: o(c.stacktrace)
              })
            }))
          }
        };
      } catch {
        return a;
      }
    }
    function o(a) {
      return {
        ...a,
        frames: a?.frames?.map(c => s(c))
      };
    }
    return {
      name: tI,
      processEvent(a) {
        let c = a;
        return a.exception && Array.isArray(a.exception.values) && (c = i(c)), c;
      }
    };
  };
function rI({
  isBrowser: e,
  root: t,
  prefix: r
}) {
  return n => {
    if (!n.filename) return n;
    const s = /^[a-zA-Z]:\\/.test(n.filename) || n.filename.includes("\\") && !n.filename.includes("/"),
      i = /^\//.test(n.filename);
    if (e) {
      if (t) {
        const o = n.filename;
        o.indexOf(t) === 0 && (n.filename = o.replace(t, r));
      }
    } else if (s || i) {
      const o = s ? n.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : n.filename,
        a = t ? Qk(t, o) : eI(o);
      n.filename = `${r}${a}`;
    }
    return n;
  };
}
h();
var nI = ["reauthenticate", "signInAnonymously", "signInWithOAuth", "signInWithIdToken", "signInWithOtp", "signInWithPassword", "signInWithSSO", "signOut", "signUp", "verifyOtp"],
  sI = ["createUser", "deleteUser", "listUsers", "getUserById", "updateUserById", "inviteUserByEmail"],
  iI = {
    eq: "eq",
    neq: "neq",
    gt: "gt",
    gte: "gte",
    lt: "lt",
    lte: "lte",
    like: "like",
    "like(all)": "likeAllOf",
    "like(any)": "likeAnyOf",
    ilike: "ilike",
    "ilike(all)": "ilikeAllOf",
    "ilike(any)": "ilikeAnyOf",
    is: "is",
    in: "in",
    cs: "contains",
    cd: "containedBy",
    sr: "rangeGt",
    nxl: "rangeGte",
    sl: "rangeLt",
    nxr: "rangeLte",
    adj: "rangeAdjacent",
    ov: "overlaps",
    fts: "",
    plfts: "plain",
    phfts: "phrase",
    wfts: "websearch",
    not: "not"
  },
  Yy = ["select", "insert", "upsert", "update", "delete"];
function Jo(e) {
  try {
    e.__SENTRY_INSTRUMENTED__ = !0;
  } catch {}
}
function Zo(e) {
  try {
    return e.__SENTRY_INSTRUMENTED__;
  } catch {
    return !1;
  }
}
function oI(e, t = {}) {
  switch (e) {
    case "GET":
      return "select";
    case "POST":
      return t.Prefer?.includes("resolution=") ? "upsert" : "insert";
    case "PATCH":
      return "update";
    case "DELETE":
      return "delete";
    default:
      return "<unknown-op>";
  }
}
function aI(e, t) {
  if (t === "" || t === "*") return "select(*)";
  if (e === "select") return `select(${t})`;
  if (e === "or" || e.endsWith(".or")) return `${e}${t}`;
  const [r, ...n] = t.split(".");
  let s;
  return r?.startsWith("fts") ? s = "textSearch" : r?.startsWith("plfts") ? s = "textSearch[plain]" : r?.startsWith("phfts") ? s = "textSearch[phrase]" : r?.startsWith("wfts") ? s = "textSearch[websearch]" : s = r && iI[r] || "filter", `${s}(${e}, ${n.join(".")})`;
}
function Xy(e, t = !1) {
  return new Proxy(e, {
    apply(r, n, s) {
      return Ay({
        name: `auth ${t ? "(admin) " : ""}${e.name}`,
        attributes: {
          [In]: "auto.db.supabase",
          [$s]: "db",
          "db.system": "postgresql",
          "db.operation": `auth.${t ? "admin." : ""}${e.name}`
        }
      }, i => Reflect.apply(r, n, s).then(o => (o && typeof o == "object" && "error" in o && o.error ? (i.setStatus({
        code: Fe
      }), zs(o.error, {
        mechanism: {
          handled: !1,
          type: "auto.db.supabase.auth"
        }
      })) : i.setStatus({
        code: ad
      }), i.end(), o)).catch(o => {
        throw i.setStatus({
          code: Fe
        }), i.end(), zs(o, {
          mechanism: {
            handled: !1,
            type: "auto.db.supabase.auth"
          }
        }), o;
      }).then(...s));
    }
  });
}
function cI(e) {
  const t = e.auth;
  if (!(!t || Zo(e.auth))) {
    for (const r of nI) {
      const n = t[r];
      n && typeof e.auth[r] == "function" && (e.auth[r] = Xy(n));
    }
    for (const r of sI) {
      const n = t.admin[r];
      n && typeof e.auth.admin[r] == "function" && (e.auth.admin[r] = Xy(n, !0));
    }
    Jo(e.auth);
  }
}
function lI(e) {
  Zo(e.prototype.from) || (e.prototype.from = new Proxy(e.prototype.from, {
    apply(t, r, n) {
      const s = Reflect.apply(t, r, n),
        i = s.constructor;
      return dI(i), s;
    }
  }), Jo(e.prototype.from));
}
function uI(e) {
  Zo(e.prototype.then) || (e.prototype.then = new Proxy(e.prototype.then, {
    apply(t, r, n) {
      const s = Yy,
        i = r,
        o = oI(i.method, i.headers);
      if (!s.includes(o) || !i?.url?.pathname || typeof i.url.pathname != "string") return Reflect.apply(t, r, n);
      const a = i.url.pathname.split("/"),
        c = a.length > 0 ? a[a.length - 1] : "",
        l = [];
      for (const [p, g] of i.url.searchParams.entries()) l.push(aI(p, g));
      const u = Object.create(null);
      if (Fo(i.body)) for (const [p, g] of Object.entries(i.body)) u[p] = g;
      const d = `${o === "select" ? "" : `${o}${u ? "(...) " : ""}`}${l.join(" ")} from(${c})`,
        f = {
          "db.table": c,
          "db.schema": i.schema,
          "db.url": i.url.origin,
          "db.sdk": i.headers["X-Client-Info"],
          "db.system": "postgresql",
          "db.operation": o,
          [In]: "auto.db.supabase",
          [$s]: "db"
        };
      return l.length && (f["db.query"] = l), Object.keys(u).length && (f["db.body"] = u), Ay({
        name: d,
        attributes: f
      }, p => Reflect.apply(t, r, []).then(g => {
        if (p && (g && typeof g == "object" && "status" in g && ey(p, g.status || 500), p.end()), g.error) {
          const v = new Error(g.error.message);
          g.error.code && (v.code = g.error.code), g.error.details && (v.details = g.error.details);
          const A = {};
          l.length && (A.query = l), Object.keys(u).length && (A.body = u), zs(v, y => (y.addEventProcessor(b => (Vv(b, {
            handled: !1,
            type: "auto.db.supabase.postgres"
          }), b)), y.setContext("supabase", A), y));
        }
        const _ = {
            type: "supabase",
            category: `db.${o}`,
            message: d
          },
          m = {};
        return l.length && (m.query = l), Object.keys(u).length && (m.body = u), Object.keys(m).length && (_.data = m), Ly(_), g;
      }, g => {
        throw p && (ey(p, 500), p.end()), g;
      }).then(...n));
    }
  }), Jo(e.prototype.then));
}
function dI(e) {
  for (const t of Yy) Zo(e.prototype[t]) || (e.prototype[t] = new Proxy(e.prototype[t], {
    apply(r, n, s) {
      const i = Reflect.apply(r, n, s),
        o = i.constructor;
      return V && re.log(`Instrumenting ${t} operation's PostgRESTFilterBuilder`), uI(o), i;
    }
  }), Jo(e.prototype[t]));
}
var hI = e => {
    if (!e) {
      V && re.warn("Supabase integration was not installed because no Supabase client was provided.");
      return;
    }
    const t = e.constructor === Function ? e : e.constructor;
    lI(t), cI(e);
  },
  fI = "Supabase",
  pI = e => ({
    setupOnce() {
      hI(e);
    },
    name: fI
  }),
  iM = e => pI(e.supabaseClient);
h();
var gI = 10,
  _I = "ZodErrors";
function mI(e) {
  return En(e) && e.name === "ZodError" && Array.isArray(e.issues);
}
function vI(e) {
  return {
    ...e,
    path: "path" in e && Array.isArray(e.path) ? e.path.join(".") : void 0,
    keys: "keys" in e ? JSON.stringify(e.keys) : void 0,
    unionErrors: "unionErrors" in e ? JSON.stringify(e.unionErrors) : void 0
  };
}
function yI(e) {
  return e.map(t => typeof t == "number" ? "<array>" : t).join(".");
}
function SI(e) {
  const t = new Set();
  for (const n of e.issues) {
    const s = yI(n.path);
    s.length > 0 && t.add(s);
  }
  const r = Array.from(t);
  if (r.length === 0) {
    let n = "variable";
    if (e.issues.length > 0) {
      const s = e.issues[0];
      s !== void 0 && "expected" in s && typeof s.expected == "string" && (n = s.expected);
    }
    return `Failed to validate ${n}`;
  }
  return `Failed to validate keys: ${td(r.join(", "), 100)}`;
}
function bI(e, t = !1, r, n) {
  if (!r.exception?.values || !n.originalException || !mI(n.originalException) || n.originalException.issues.length === 0) return r;
  try {
    const i = (t ? n.originalException.issues : n.originalException.issues.slice(0, e)).map(vI);
    return t && (Array.isArray(n.attachments) || (n.attachments = []), n.attachments.push({
      filename: "zod_issues.json",
      data: JSON.stringify({
        issues: i
      })
    })), {
      ...r,
      exception: {
        ...r.exception,
        values: [{
          ...r.exception.values[0],
          value: SI(n.originalException)
        }, ...r.exception.values.slice(1)]
      },
      extra: {
        ...r.extra,
        "zoderror.issues": i.slice(0, e)
      }
    };
  } catch (s) {
    return {
      ...r,
      extra: {
        ...r.extra,
        "zoderrors sentry integration parse error": {
          message: "an exception was thrown while processing ZodError within applyZodErrorsToEvent()",
          error: s instanceof Error ? `${s.name}: ${s.message}
${s.stack}` : "unknown"
        }
      }
    };
  }
}
var wI = (e = {}) => {
    const t = e.limit ?? gI;
    return {
      name: _I,
      processEvent(r, n) {
        return bI(t, e.saveZodIssuesAsAttachment, r, n);
      }
    };
  },
  oM = wI;
h();
var aM = e => ({
  name: "ThirdPartyErrorsFilter",
  setup(t) {
    t.on("beforeEnvelope", r => {
      vy(r, (n, s) => {
        if (s === "event") {
          const i = Array.isArray(n) ? n[1] : void 0;
          i && (Hy(i), n[1] = i);
        }
      });
    }), t.on("applyFrameMetadata", r => {
      if (r.type) return;
      const n = t.getOptions().stackParser;
      Fy(n, r);
    });
  },
  processEvent(t) {
    const r = EI(t);
    if (r) {
      const n = e.behaviour === "drop-error-if-contains-third-party-frames" || e.behaviour === "apply-tag-if-contains-third-party-frames" ? "some" : "every";
      if (r[n](i => !i.some(o => e.filterKeys.includes(o)))) {
        if (e.behaviour === "drop-error-if-contains-third-party-frames" || e.behaviour === "drop-error-if-exclusively-contains-third-party-frames") return null;
        t.tags = {
          ...t.tags,
          third_party_code: !0
        };
      }
    }
    return t;
  }
});
function EI(e) {
  const t = Zu(e);
  if (t) return t.filter(r => !!r.filename && (r.lineno ?? r.colno) != null).map(r => r.module_metadata ? Object.keys(r.module_metadata).filter(n => n.startsWith(Jy)).map(n => n.slice(Jy.length)) : []);
}
var Jy = "_sentryBundlerPluginAppKey:";
h();
var AI = "Console",
  cM = (e = {}) => {
    const t = new Set(e.levels || Mo);
    return {
      name: AI,
      setup(r) {
        vd(({
          args: n,
          level: s
        }) => {
          tt() !== r || !t.has(s) || RI(s, n);
        });
      }
    };
  };
function RI(e, t) {
  const r = {
    category: "console",
    data: {
      arguments: t,
      logger: "console"
    },
    level: zy(e),
    message: Zy(t)
  };
  if (e === "assert") if (t[0] === !1) {
    const n = t.slice(1);
    r.message = n.length > 0 ? `Assertion failed: ${Zy(n)}` : "Assertion failed", r.data.arguments = n;
  } else return;
  Ly(r, {
    input: t,
    level: e
  });
}
function Zy(e) {
  return "util" in ge && typeof ge.util.format == "function" ? ge.util.format(...e) : rd(e, " ");
}
h(), h(), h();
var TI = 100,
  kI = 10,
  Qo = "flag.evaluation.";
function Qy(e) {
  const r = Ht().getScopeData().contexts.flags,
    n = r ? r.values : [];
  return n.length && (e.contexts === void 0 && (e.contexts = {}), e.contexts.flags = {
    values: [...n]
  }), e;
}
function e4(e, t, r = TI) {
  const n = Ht().getScopeData().contexts;
  n.flags || (n.flags = {
    values: []
  });
  const s = n.flags.values;
  II(s, e, t, r);
}
function II(e, t, r, n) {
  if (typeof r != "boolean") return;
  if (e.length > n) {
    V && re.error(`[Feature Flags] insertToFlagBuffer called on a buffer larger than maxSize=${n}`);
    return;
  }
  const s = e.findIndex(i => i.flag === t);
  s !== -1 && e.splice(s, 1), e.length === n && e.shift(), e.push({
    flag: t,
    result: r
  });
}
function t4(e, t, r = kI) {
  if (typeof t != "boolean") return;
  const n = hy();
  if (!n) return;
  const s = rt(n).data;
  if (`${Qo}${e}` in s) {
    n.setAttribute(`${Qo}${e}`, t);
    return;
  }
  Object.keys(s).filter(o => o.startsWith(Qo)).length < r && n.setAttribute(`${Qo}${e}`, t);
}
var lM = () => ({
  name: "FeatureFlags",
  processEvent(e, t, r) {
    return Qy(e);
  },
  addFeatureFlag(e, t) {
    e4(e, t), t4(e, t);
  }
});
h();
var uM = ({
  growthbookClass: e
}) => ({
  name: "GrowthBook",
  setupOnce() {
    const t = e.prototype;
    typeof t.isOn == "function" && ed(t, "isOn", r4), typeof t.getFeatureValue == "function" && ed(t, "getFeatureValue", r4);
  },
  processEvent(t, r, n) {
    return Qy(t);
  }
});
function r4(e) {
  return function (...t) {
    const r = t[0],
      n = e.apply(this, t);
    return typeof r == "string" && typeof n == "boolean" && (e4(r, n), t4(r, n)), n;
  };
}
h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h();
function n4(e, t, r) {
  return "util" in ge && typeof ge.util.format == "function" ? ge.util.format(...e) : PI(e, t, r);
}
function PI(e, t, r) {
  return e.map(n => PR(n) ? String(n) : JSON.stringify(_y(n, t, r))).join(" ");
}
function OI(e) {
  return /%[sdifocO]/.test(e);
}
function LI(e, t) {
  const r = {},
    n = new Array(t.length).fill("{}").join(" ");
  return r["sentry.message.template"] = `${e} ${n}`, t.forEach((s, i) => {
    r[`sentry.message.parameter.${i}`] = s;
  }), r;
}
var CI = "ConsoleLogs",
  s4 = {
    [In]: "auto.log.console"
  },
  xI = (e = {}) => {
    const t = e.levels || Mo;
    return {
      name: CI,
      setup(r) {
        const {
          enableLogs: n,
          normalizeDepth: s = 3,
          normalizeMaxBreadth: i = 1e3
        } = r.getOptions();
        if (!n) {
          V && re.warn("`enableLogs` is not enabled, ConsoleLogs integration disabled");
          return;
        }
        vd(({
          args: o,
          level: a
        }) => {
          if (tt() !== r || !t.includes(a)) return;
          const c = o[0],
            l = o.slice(1);
          if (a === "assert") {
            if (!c) {
              const p = l.length > 0 ? `Assertion failed: ${n4(l, s, i)}` : "Assertion failed";
              Py({
                level: "error",
                message: p,
                attributes: s4
              });
            }
            return;
          }
          const u = a === "log",
            d = o.length > 1 && typeof o[0] == "string" && !OI(o[0]),
            f = {
              ...s4,
              ...(d ? LI(c, l) : {})
            };
          Py({
            level: u ? "info" : a,
            message: n4(o, s, i),
            severityNumber: u ? 10 : void 0,
            attributes: f
          });
        });
      }
    };
  },
  dM = xI;
h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h();
var MI = ["response.output_item.added", "response.function_call_arguments.delta", "response.function_call_arguments.done", "response.output_item.done"],
  hM = ["response.created", "response.in_progress", "response.failed", "response.completed", "response.incomplete", "response.queued", "response.output_text.delta", ...MI];
h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h(), h();
var yd;