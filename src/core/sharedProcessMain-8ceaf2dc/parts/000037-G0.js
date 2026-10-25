function G0(e) {
  let t = 0;
  for (; t < e.length && e[t] === ""; t++);
  let i = e.length - 1;
  for (; i >= 0 && e[i] === ""; i--);
  return t > i ? [] : e.slice(t, i - t + 1);
}
function j3(e, t) {
  e = B0(e).slice(1), t = B0(t).slice(1);
  const i = G0(e.split("/")),
    r = G0(t.split("/")),
    s = Math.min(i.length, r.length);
  let n = s;
  for (let a = 0; a < s; a++) if (i[a] !== r[a]) {
    n = a;
    break;
  }
  let o = [];
  for (let a = n; a < i.length; a++) o.push("..");
  return o = o.concat(r.slice(n)), o.join("/");
}
function X3(e, t) {
  let i = K3(e)[2] || "";
  return t && i.slice(t.length * -1) === t && (i = i.slice(0, i.length - t.length)), i;
}
var Y3 = "RewriteFrames",
  oT = (e = {}) => {
    const t = e.root,
      i = e.prefix || "app:///",
      r = "window" in Te && !!Te.window,
      s = e.iteratee || J3({
        isBrowser: r,
        root: t,
        prefix: i
      });
    function n(a) {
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
      name: Y3,
      processEvent(a) {
        let c = a;
        return a.exception && Array.isArray(a.exception.values) && (c = n(c)), c;
      }
    };
  };
function J3({
  isBrowser: e,
  root: t,
  prefix: i
}) {
  return r => {
    if (!r.filename) return r;
    const s = /^[a-zA-Z]:\\/.test(r.filename) || r.filename.includes("\\") && !r.filename.includes("/"),
      n = /^\//.test(r.filename);
    if (e) {
      if (t) {
        const o = r.filename;
        o.indexOf(t) === 0 && (r.filename = o.replace(t, i));
      }
    } else if (s || n) {
      const o = s ? r.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : r.filename,
        a = t ? j3(t, o) : X3(o);
      r.filename = `${i}${a}`;
    }
    return r;
  };
}
g();
var Q3 = ["reauthenticate", "signInAnonymously", "signInWithOAuth", "signInWithIdToken", "signInWithOtp", "signInWithPassword", "signInWithSSO", "signOut", "signUp", "verifyOtp"],
  Z3 = ["createUser", "deleteUser", "listUsers", "getUserById", "updateUserById", "inviteUserByEmail"],
  eI = {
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
  q0 = ["select", "insert", "upsert", "update", "delete"];
function Ta(e) {
  try {
    e.__SENTRY_INSTRUMENTED__ = !0;
  } catch {}
}
function Aa(e) {
  try {
    return e.__SENTRY_INSTRUMENTED__;
  } catch {
    return !1;
  }
}
function tI(e, t = {}) {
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
function iI(e, t) {
  if (t === "" || t === "*") return "select(*)";
  if (e === "select") return `select(${t})`;
  if (e === "or" || e.endsWith(".or")) return `${e}${t}`;
  const [i, ...r] = t.split(".");
  let s;
  return i?.startsWith("fts") ? s = "textSearch" : i?.startsWith("plfts") ? s = "textSearch[plain]" : i?.startsWith("phfts") ? s = "textSearch[phrase]" : i?.startsWith("wfts") ? s = "textSearch[websearch]" : s = i && eI[i] || "filter", `${s}(${e}, ${r.join(".")})`;
}
function H0(e, t = !1) {
  return new Proxy(e, {
    apply(i, r, s) {
      return g0({
        name: `auth ${t ? "(admin) " : ""}${e.name}`,
        attributes: {
          [us]: "auto.db.supabase",
          [Pn]: "db",
          "db.system": "postgresql",
          "db.operation": `auth.${t ? "admin." : ""}${e.name}`
        }
      }, n => Reflect.apply(i, r, s).then(o => (o && typeof o == "object" && "error" in o && o.error ? (n.setStatus({
        code: dt
      }), An(o.error, {
        mechanism: {
          handled: !1,
          type: "auto.db.supabase.auth"
        }
      })) : n.setStatus({
        code: _h
      }), n.end(), o)).catch(o => {
        throw n.setStatus({
          code: dt
        }), n.end(), An(o, {
          mechanism: {
            handled: !1,
            type: "auto.db.supabase.auth"
          }
        }), o;
      }).then(...s));
    }
  });
}
function rI(e) {
  const t = e.auth;
  if (!(!t || Aa(e.auth))) {
    for (const i of Q3) {
      const r = t[i];
      r && typeof e.auth[i] == "function" && (e.auth[i] = H0(r));
    }
    for (const i of Z3) {
      const r = t.admin[i];
      r && typeof e.auth.admin[i] == "function" && (e.auth.admin[i] = H0(r, !0));
    }
    Ta(e.auth);
  }
}
function sI(e) {
  Aa(e.prototype.from) || (e.prototype.from = new Proxy(e.prototype.from, {
    apply(t, i, r) {
      const s = Reflect.apply(t, i, r),
        n = s.constructor;
      return oI(n), s;
    }
  }), Ta(e.prototype.from));
}
function nI(e) {
  Aa(e.prototype.then) || (e.prototype.then = new Proxy(e.prototype.then, {
    apply(t, i, r) {
      const s = q0,
        n = i,
        o = tI(n.method, n.headers);
      if (!s.includes(o) || !n?.url?.pathname || typeof n.url.pathname != "string") return Reflect.apply(t, i, r);
      const a = n.url.pathname.split("/"),
        c = a.length > 0 ? a[a.length - 1] : "",
        l = [];
      for (const [p, m] of n.url.searchParams.entries()) l.push(iI(p, m));
      const h = Object.create(null);
      if (va(n.body)) for (const [p, m] of Object.entries(n.body)) h[p] = m;
      const d = `${o === "select" ? "" : `${o}${h ? "(...) " : ""}`}${l.join(" ")} from(${c})`,
        f = {
          "db.table": c,
          "db.schema": n.schema,
          "db.url": n.url.origin,
          "db.sdk": n.headers["X-Client-Info"],
          "db.system": "postgresql",
          "db.operation": o,
          [us]: "auto.db.supabase",
          [Pn]: "db"
        };
      return l.length && (f["db.query"] = l), Object.keys(h).length && (f["db.body"] = h), g0({
        name: d,
        attributes: f
      }, p => Reflect.apply(t, i, []).then(m => {
        if (p && (m && typeof m == "object" && "status" in m && Hm(p, m.status || 500), p.end()), m.error) {
          const S = new Error(m.error.message);
          m.error.code && (S.code = m.error.code), m.error.details && (S.details = m.error.details);
          const x = {};
          l.length && (x.query = l), Object.keys(h).length && (x.body = h), An(S, k => (k.addEventProcessor(W => ($m(W, {
            handled: !1,
            type: "auto.db.supabase.postgres"
          }), W)), k.setContext("supabase", x), k));
        }
        const v = {
            type: "supabase",
            category: `db.${o}`,
            message: d
          },
          w = {};
        return l.length && (w.query = l), Object.keys(h).length && (w.body = h), Object.keys(w).length && (v.data = w), P0(v), m;
      }, m => {
        throw p && (Hm(p, 500), p.end()), m;
      }).then(...r));
    }
  }), Ta(e.prototype.then));
}
function oI(e) {
  for (const t of q0) Aa(e.prototype[t]) || (e.prototype[t] = new Proxy(e.prototype[t], {
    apply(i, r, s) {
      const n = Reflect.apply(i, r, s),
        o = n.constructor;
      return le && fe.log(`Instrumenting ${t} operation's PostgRESTFilterBuilder`), nI(o), n;
    }
  }), Ta(e.prototype[t]));
}
var aI = e => {
    if (!e) {
      le && fe.warn("Supabase integration was not installed because no Supabase client was provided.");
      return;
    }
    const t = e.constructor === Function ? e : e.constructor;
    sI(t), rI(e);
  },
  cI = "Supabase",
  lI = e => ({
    setupOnce() {
      aI(e);
    },
    name: cI
  }),
  aT = e => lI(e.supabaseClient);
g();
var uI = 10,
  hI = "ZodErrors";
function dI(e) {
  return ns(e) && e.name === "ZodError" && Array.isArray(e.issues);
}
function fI(e) {
  return {
    ...e,
    path: "path" in e && Array.isArray(e.path) ? e.path.join(".") : void 0,
    keys: "keys" in e ? JSON.stringify(e.keys) : void 0,
    unionErrors: "unionErrors" in e ? JSON.stringify(e.unionErrors) : void 0
  };
}
function pI(e) {
  return e.map(t => typeof t == "number" ? "<array>" : t).join(".");
}
function gI(e) {
  const t = new Set();
  for (const r of e.issues) {
    const s = pI(r.path);
    s.length > 0 && t.add(s);
  }
  const i = Array.from(t);
  if (i.length === 0) {
    let r = "variable";
    if (e.issues.length > 0) {
      const s = e.issues[0];
      s !== void 0 && "expected" in s && typeof s.expected == "string" && (r = s.expected);
    }
    return `Failed to validate ${r}`;
  }
  return `Failed to validate keys: ${fh(i.join(", "), 100)}`;
}
function mI(e, t = !1, i, r) {
  if (!i.exception?.values || !r.originalException || !dI(r.originalException) || r.originalException.issues.length === 0) return i;
  try {
    const n = (t ? r.originalException.issues : r.originalException.issues.slice(0, e)).map(fI);
    return t && (Array.isArray(r.attachments) || (r.attachments = []), r.attachments.push({
      filename: "zod_issues.json",
      data: JSON.stringify({
        issues: n
      })
    })), {
      ...i,
      exception: {
        ...i.exception,
        values: [{
          ...i.exception.values[0],
          value: gI(r.originalException)
        }, ...i.exception.values.slice(1)]
      },
      extra: {
        ...i.extra,
        "zoderror.issues": n.slice(0, e)
      }
    };
  } catch (s) {
    return {
      ...i,
      extra: {
        ...i.extra,
        "zoderrors sentry integration parse error": {
          message: "an exception was thrown while processing ZodError within applyZodErrorsToEvent()",
          error: s instanceof Error ? `${s.name}: ${s.message}
${s.stack}` : "unknown"
        }
      }
    };
  }
}
var vI = (e = {}) => {
    const t = e.limit ?? uI;
    return {
      name: hI,
      processEvent(i, r) {
        return mI(t, e.saveZodIssuesAsAttachment, i, r);
      }
    };
  },
  cT = vI;
g();
var lT = e => ({
  name: "ThirdPartyErrorsFilter",
  setup(t) {
    t.on("beforeEnvelope", i => {
      l0(i, (r, s) => {
        if (s === "event") {
          const n = Array.isArray(r) ? r[1] : void 0;
          n && (N0(n), r[1] = n);
        }
      });
    }), t.on("applyFrameMetadata", i => {
      if (i.type) return;
      const r = t.getOptions().stackParser;
      O0(r, i);
    });
  },
  processEvent(t) {
    const i = _I(t);
    if (i) {
      const r = e.behaviour === "drop-error-if-contains-third-party-frames" || e.behaviour === "apply-tag-if-contains-third-party-frames" ? "some" : "every";
      if (i[r](n => !n.some(o => e.filterKeys.includes(o)))) {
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
function _I(e) {
  const t = lh(e);
  if (t) return t.filter(i => !!i.filename && (i.lineno ?? i.colno) != null).map(i => i.module_metadata ? Object.keys(i.module_metadata).filter(r => r.startsWith(z0)).map(r => r.slice(z0.length)) : []);
}
var z0 = "_sentryBundlerPluginAppKey:";
g();
var yI = "Console",
  uT = (e = {}) => {
    const t = new Set(e.levels || da);
    return {
      name: yI,
      setup(i) {
        Ah(({
          args: r,
          level: s
        }) => {
          St() !== i || !t.has(s) || wI(s, r);
        });
      }
    };
  };
function wI(e, t) {
  const i = {
    category: "console",
    data: {
      arguments: t,
      logger: "console"
    },
    level: M0(e),
    message: K0(t)
  };
  if (e === "assert") if (t[0] === !1) {
    const r = t.slice(1);
    i.message = r.length > 0 ? `Assertion failed: ${K0(r)}` : "Assertion failed", i.data.arguments = r;
  } else return;
  P0(i, {
    input: t,
    level: e
  });
}
function K0(e) {
  return "util" in Te && typeof Te.util.format == "function" ? Te.util.format(...e) : ph(e, " ");
}
g(), g(), g();
var SI = 100,
  EI = 10,
  Da = "flag.evaluation.";
function j0(e) {
  const i = Li().getScopeData().contexts.flags,
    r = i ? i.values : [];
  return r.length && (e.contexts === void 0 && (e.contexts = {}), e.contexts.flags = {
    values: [...r]
  }), e;
}
function X0(e, t, i = SI) {
  const r = Li().getScopeData().contexts;
  r.flags || (r.flags = {
    values: []
  });
  const s = r.flags.values;
  bI(s, e, t, i);
}
function bI(e, t, i, r) {
  if (typeof i != "boolean") return;
  if (e.length > r) {
    le && fe.error(`[Feature Flags] insertToFlagBuffer called on a buffer larger than maxSize=${r}`);
    return;
  }
  const s = e.findIndex(n => n.flag === t);
  s !== -1 && e.splice(s, 1), e.length === r && e.shift(), e.push({
    flag: t,
    result: i
  });
}
function Y0(e, t, i = EI) {
  if (typeof t != "boolean") return;
  const r = r0();
  if (!r) return;
  const s = Nt(r).data;
  if (`${Da}${e}` in s) {
    r.setAttribute(`${Da}${e}`, t);
    return;
  }
  Object.keys(s).filter(o => o.startsWith(Da)).length < i && r.setAttribute(`${Da}${e}`, t);
}
var hT = () => ({
  name: "FeatureFlags",
  processEvent(e, t, i) {
    return j0(e);
  },
  addFeatureFlag(e, t) {
    X0(e, t), Y0(e, t);
  }
});
g();
var dT = ({
  growthbookClass: e
}) => ({
  name: "GrowthBook",
  setupOnce() {
    const t = e.prototype;
    typeof t.isOn == "function" && dh(t, "isOn", J0), typeof t.getFeatureValue == "function" && dh(t, "getFeatureValue", J0);
  },
  processEvent(t, i, r) {
    return j0(t);
  }
});
function J0(e) {
  return function (...t) {
    const i = t[0],
      r = e.apply(this, t);
    return typeof i == "string" && typeof r == "boolean" && (X0(i, r), Y0(i, r)), r;
  };
}
g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g();
function Q0(e, t, i) {
  return "util" in Te && typeof Te.util.format == "function" ? Te.util.format(...e) : II(e, t, i);
}
function II(e, t, i) {
  return e.map(r => w7(r) ? String(r) : JSON.stringify(a0(r, t, i))).join(" ");
}
function xI(e) {
  return /%[sdifocO]/.test(e);
}
function PI(e, t) {
  const i = {},
    r = new Array(t.length).fill("{}").join(" ");
  return i["sentry.message.template"] = `${e} ${r}`, t.forEach((s, n) => {
    i[`sentry.message.parameter.${n}`] = s;
  }), i;
}
var RI = "ConsoleLogs",
  Z0 = {
    [us]: "auto.log.console"
  },
  kI = (e = {}) => {
    const t = e.levels || da;
    return {
      name: RI,
      setup(i) {
        const {
          enableLogs: r,
          normalizeDepth: s = 3,
          normalizeMaxBreadth: n = 1e3
        } = i.getOptions();
        if (!r) {
          le && fe.warn("`enableLogs` is not enabled, ConsoleLogs integration disabled");
          return;
        }
        Ah(({
          args: o,
          level: a
        }) => {
          if (St() !== i || !t.includes(a)) return;
          const c = o[0],
            l = o.slice(1);
          if (a === "assert") {
            if (!c) {
              const p = l.length > 0 ? `Assertion failed: ${Q0(l, s, n)}` : "Assertion failed";
              I0({
                level: "error",
                message: p,
                attributes: Z0
              });
            }
            return;
          }
          const h = a === "log",
            d = o.length > 1 && typeof o[0] == "string" && !xI(o[0]),
            f = {
              ...Z0,
              ...(d ? PI(c, l) : {})
            };
          I0({
            level: h ? "info" : a,
            message: Q0(o, s, n),
            severityNumber: h ? 10 : void 0,
            attributes: f
          });
        });
      }
    };
  },
  fT = kI;
g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g();
var TI = ["response.output_item.added", "response.function_call_arguments.delta", "response.function_call_arguments.done", "response.output_item.done"],
  pT = ["response.created", "response.in_progress", "response.failed", "response.completed", "response.incomplete", "response.queued", "response.output_text.delta", ...TI];
g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g();
var AI = class extends Error {
  constructor(e, t = "warn") {
    super(e), this.message = e, this.logLevel = t;
  }
};
g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g();
var DI = {
    maskAllText: !1,
    maskAllInputs: !1,
    blockAllMedia: !1,
    useCompression: !0
  },
  Dh,
  ev = !1;
function CI() {
  if (!ev) {
    ev = !0;
    try {
      const e = Bi.asBrowserUri("vs/platform/tracing/browser/media/sentryReplayCompressionWorker.js").toString(!0),
        t = globalThis.trustedTypes?.createPolicy("sentryReplayWorker", {
          createScriptURL: i => i
        });
      Dh = t ? t.createScriptURL(e) : e;
    } catch {
      Dh = void 0;
    }
  }
  return Dh;
}
async function LI(e) {
  const t = e.getIntegrationByName("Replay");
  if (t) return t;
  try {
    const {
      replayIntegration: i,
      breadcrumbsIntegration: r
    } = await import("@sentry/browser");
    e.getIntegrationByName("Breadcrumbs") || b0(r({
      console: !0,
      dom: !1,
      fetch: !1,
      history: !1,
      xhr: !1
    }));
    const s = CI();
    return b0(i({
      ...DI,
      ...(s !== void 0 ? {
        workerUrl: s
      } : {})
    })), e.getIntegrationByName("Replay");
  } catch {
    return;
  }
}
var tv = Promise.resolve();
function OI(e) {
  const {
    fromProcess: t,
    enabled: i,
    isInternalUser: r,
    replaysSessionSampleRate: s,
    previousReplaysSessionSampleRate: n
  } = e;
  if (t !== "renderer") return;
  const o = St();
  if (!o) return;
  const a = o.getOptions();
  a.replaysSessionSampleRate = s;
  const c = i && r;
  tv = tv.then(() => FI({
    client: o,
    previousSampleRate: n,
    newSampleRate: s,
    replayAllowed: c
  })).catch(() => {});
}
function NI(e) {
  const {
    previousSampleRate: t,
    newSampleRate: i,
    isRecording: r,
    roll: s
  } = e;
  if (r) {
    const o = t <= 0 || i >= t ? 1 : i / t;
    return s < o ? "none" : "stop";
  }
  const n = t <= 0 ? i : t >= 1 ? 0 : Math.max(0, i - t) / (1 - t);
  return s < n ? "start" : "none";
}
async function FI(e) {
  const {
    client: t,
    previousSampleRate: i,
    newSampleRate: r,
    replayAllowed: s
  } = e;
  if (!(s && r > 0)) {
    await t.getIntegrationByName("Replay")?.stop?.();
    return;
  }
  const o = await LI(t);
  if (!o || i === r) return;
  const a = o.getReplayId?.() !== void 0,
    c = NI({
      previousSampleRate: i,
      newSampleRate: r,
      isRecording: a,
      roll: Math.random()
    });
  c === "stop" ? await o.stop?.() : c === "start" && o.start?.();
}
function MI(e, t) {
  return t.onProcessConfigUpdate(i => {
    const r = Ke().replaysSessionSampleRate,
      s = i.isInternalUser === !0,
      o = i.enabled && s ? i.replaysSessionSampleRate : 0;
    Ke().enabled = i.enabled, Ke().allowCrashReportsWhenDisabled = i.allowCrashReportsWhenDisabled, Ke().loggerSampleRate = i.loggerSampleRate, Ke().profilesSampleRate = i.profilesSampleRate, Ke().jsonStringifySampleRate = i.jsonStringifySampleRate, Ke().replaysSessionSampleRate = o, Ke().isInternalUser = s, OI({
      fromProcess: e,
      enabled: i.enabled,
      isInternalUser: s,
      replaysSessionSampleRate: o,
      previousReplaysSessionSampleRate: r
    });
  });
}
function UI(e, t, i, r = r3(64)) {
  const s = {
      flush: o => (i?.flush(), r.drain(o)),
      send: o => (i?.flush(), r.add(() => t.sendEnvelope(e, o)).then(() => ({
        statusCode: 200
      }), a => {
        if (a instanceof AI) return {};
        throw a;
      }))
    },
    n = Ke().buffer;
  for (const o of n) s.send(o);
  return Ke().buffer = [], Ke().transport = s, $.None;
}
function $I(e, t, i) {
  return e === "main" || i === void 0 || (vr().addScopeListener(r => {
    i.enqueueBreadcrumbs(r.getScopeData().breadcrumbs) && vr().clearBreadcrumbs();
  }), i.enqueueBreadcrumbs(vr().getScopeData().breadcrumbs) && (i.flush(), vr().clearBreadcrumbs())), $.None;
}
function WI(e, t) {
  const i = new ge();
  i.add(MI(e, t));
  const r = e === "main" ? void 0 : u7(s => {
    t.sendScopeUpdate(e, s);
  });
  return r !== void 0 && i.add({
    dispose: () => r.dispose()
  }), i.add(UI(e, t, r)), i.add($I(e, t, r)), i;
}
g(), g(), g();
var Ch;
function Lh(e) {
  return {
    traceId: e.traceId,
    spanId: e.spanId,
    parentSpanId: e.parentSpanId,
    name: e.name,
    startTime: e.startTime,
    endTime: e.endTime,
    attributes: e.attributes,
    error: e.status?.code === 2
  };
}
function VI(e) {
  try {
    Ch?.spanStarted(Lh(e));
  } catch {}
}
function BI(e) {
  try {
    Ch?.spanEnded(Lh(e));
  } catch {}
}
function iv(e) {
  try {
    Ch?.spanUpdated(Lh(e));
  } catch {}
}
g();
var GI = 1e3,
  qI = 20,
  HI = class {
    constructor() {
      this._buffer = [], this._droppedByName = new Map(), this._dropped = 0, this._totalSeen = 0, this._maxBuffer = GI, this._random = Math.random;
    }
    configure(e) {
      e.maxBuffer !== void 0 && (this._maxBuffer = e.maxBuffer), e.random !== void 0 && (this._random = e.random);
    }
    collect(e) {
      if (!e || !Ke().enabled) return;
      const t = "traceId" in e && typeof e.traceId == "string" && !("createChild" in e) ? e : this._convert(e);
      if (this._totalSeen++, this._buffer.length < this._maxBuffer) {
        this._buffer.push(t);
        return;
      }
      const i = Math.floor(this._random() * this._totalSeen),
        r = i < this._maxBuffer ? this._replaceAt(i, t) : t;
      this._incrementCount(this._droppedByName, r.name), this._dropped++;
    }
    takeAll() {
      const e = this._buffer,
        t = this._dropped,
        i = new Map();
      for (const n of e) this._incrementCount(i, n.name);
      const r = this._topCounts(i),
        s = this._topCounts(this._droppedByName);
      return this._buffer = [], this._droppedByName.clear(), this._dropped = 0, this._totalSeen = 0, {
        spans: e,
        dropped: t,
        topEmittedNames: r,
        topDroppedNames: s,
        totalEmittedAttributeCount: e.reduce((n, o) => n + Object.keys(o.attributes).length, 0)
      };
    }
    _replaceAt(e, t) {
      const i = this._buffer[e];
      return this._buffer[e] = t, i;
    }
    _convert(e) {
      return {
        traceId: e.traceId,
        spanId: e.spanId,
        parentSpanId: e.parentSpanId,
        name: e.name,
        startTime: e.startTime,
        endTime: e.endTime ?? Date.now(),
        attributes: e.attributes,
        error: e.status?.code === 2,
        traceState: e.traceState,
        flags: e.traceFlags,
        kind: e.kind,
        statusCode: e.status?.code,
        statusMessage: e.status?.message,
        links: e.links.map(t => ({
          traceId: t.traceId,
          spanId: t.spanId,
          attributes: t.attributes,
          traceState: t.traceState,
          flags: t.flags
        }))
      };
    }
    _incrementCount(e, t) {
      e.set(t, (e.get(t) ?? 0) + 1);
    }
    _topCounts(e, t = qI) {
      return [...e.entries()].sort((i, r) => r[1] - i[1] || i[0].localeCompare(r[0])).slice(0, t).map(([i, r]) => ({
        name: i,
        count: r
      }));
    }
  },
  Oh = new HI();
g(), g();
var zI;
function KI() {
  return zI;
}
var Nh = (e => (e[e.UNSPECIFIED = 0] = "UNSPECIFIED", e[e.OK = 1] = "OK", e[e.ERROR = 2] = "ERROR", e))(Nh || {}),
  Fh,
  Mh = new Array(256);
for (let e = 0; e < 256; e++) Mh[e] = (e < 16 ? "0" : "") + e.toString(16);
var Uh = 4096,
  $h = Uh * 2,
  rv = "",
  Dn = $h;
function jI() {
  const e = new Uint8Array(Uh);
  crypto.getRandomValues(e);
  let t = "";
  for (let i = 0; i < Uh; i++) t += Mh[e[i]];
  rv = t, Dn = 0;
}
function sv(e) {
  if (e > $h) {
    const i = new Uint8Array(e / 2);
    crypto.getRandomValues(i);
    let r = "";
    for (let s = 0; s < i.length; s++) r += Mh[i[s]];
    return r;
  }
  Dn + e > $h && jI();
  const t = rv.slice(Dn, Dn + e);
  return Dn += e, t;
}
var XI = class jv {
  constructor(t) {
    if (this._attributes = {}, this._inheritableAttributes = {}, this._kind = 1, this._links = [], this._traceFlags = 1, this._ended = !1, this._name = t.name, this._traceId = t.traceId || this._generateTraceId(), this._spanId = t.spanId || this._generateSpanId(), this._parentSpanId = t.parentSpanId, this._kind = t.kind || 1, this._startTime = t.startTime || Date.now(), this._traceFlags = t.traceFlags || 1, this._performanceTraceName = `span/${this._name}/${this._traceId}/${this._spanId}`, t.inheritableAttributes) {
      this._inheritableAttributes = {
        ...t.inheritableAttributes
      };
      for (const [i, r] of Object.entries(this._inheritableAttributes)) this._attributes[i] = r;
    }
    try {
      Fh?.mark(this._performanceTraceName, "start");
    } catch {}
    VI(this);
  }
  spanContext() {
    return {
      traceId: this._traceId,
      spanId: this._spanId,
      traceFlags: this._traceFlags,
      traceState: this._traceState,
      isRemote: !1
    };
  }
  end(t) {
    if (!this._ended) {
      this._endTime = t || Date.now(), this._ended = !0;
      try {
        this._attachOverlappingSleepSummary();
      } catch {}
      try {
        Fh?.mark(this._performanceTraceName, "end"), Fh?.measure(this._performanceTraceName);
      } catch {}
      BI(this);
    }
  }
  _attachOverlappingSleepSummary() {
    const t = this._endTime;
    if (t === void 0) return;
    const i = KI();
    if (i === void 0) return;
    const r = i.getEventsInRange(this._startTime, t);
    if (r.length === 0) return;
    let s = 0;
    const n = new Set();
    for (const c of r) {
      const l = Math.max(this._startTime, c.suspendTime),
        h = Math.min(t, c.resumeTime);
      s += Math.max(0, h - l), n.add(c.source);
    }
    const o = Math.max(0, t - this._startTime),
      a = Math.max(0, o - s);
    this._attributes["cursor.os.suspended"] = "true", this._attributes["cursor.os.suspend_count"] = String(r.length), this._attributes["cursor.os.suspended_duration_ms"] = String(s), this._attributes["cursor.os.active_duration_ms"] = String(a), this._attributes["cursor.os.sleep_sources"] = [...n].sort().join(",");
  }
  setAttribute(t, i) {
    return i === void 0 ? delete this._attributes[t] : this._attributes[t] = String(i), iv(this), this;
  }
  setAttributes(t) {
    for (const [i, r] of Object.entries(t)) this.setAttribute(i, r);
    return this;
  }
  setInheritableAttribute(t, i) {
    const r = String(i);
    return this._attributes[t] = r, this._inheritableAttributes[t] = r, iv(this), this;
  }
  setStatus(t) {
    return this._status = t, this;
  }
  updateName(t) {
    return this._name = t, this;
  }
  isRecording() {
    return !this._ended;
  }
  addLink(t) {
    return this._links.push(t), this;
  }
  createChild(t, i) {
    return new jv({
      name: t,
      traceId: this._traceId,
      parentSpanId: this._spanId,
      kind: i || 1,
      inheritableAttributes: this._inheritableAttributes
    });
  }
  get name() {
    return this._name;
  }
  get traceId() {
    return this._traceId;
  }
  get spanId() {
    return this._spanId;
  }
  get parentSpanId() {
    return this._parentSpanId;
  }
  get startTime() {
    return this._startTime;
  }
  get endTime() {
    return this._endTime;
  }
  get attributes() {
    return {
      ...this._attributes
    };
  }
  get status() {
    return this._status;
  }
  get kind() {
    return this._kind;
  }
  get links() {
    return [...this._links];
  }
  get traceState() {
    return this._traceState;
  }
  get traceFlags() {
    return this._traceFlags;
  }
  get ended() {
    return this._ended;
  }
  _generateTraceId() {
    return sv(32);
  }
  _generateSpanId() {
    return sv(16);
  }
  addEvent(t) {
    return this;
  }
  addLinks(t) {
    return this;
  }
  recordException(t, i) {}
};
function Wh(e, t) {
  return new XI({
    name: e,
    kind: t
  });
}
function Vh(e, t, i) {
  return e.createChild(t, i);
}
g(), g(), g(), g();
var nv, ov;
typeof Symbol.dispose != "symbol" && Object.defineProperty(Symbol, "dispose", {
  value: Symbol("Symbol.dispose")
}), typeof Symbol.asyncDispose != "symbol" && Object.defineProperty(Symbol, "asyncDispose", {
  value: Symbol("Symbol.asyncDispose")
});
function av() {
  return !Ke().enabled;
}
function cv(e, t, i) {
  if (e.setAttribute("cursor.eventType", t), !!i) for (const [r, s] of Object.entries(i)) e.setAttribute(r, s === void 0 ? "undefined" : s);
}
function YI(e, t) {
  let i;
  return t ? i = Vh(t, e) : i = Wh(e), new ZI(i);
}
var lv = "__tracingCtx",
  JI = class {
    constructor() {
      this[nv] = !0;
    }
    spanContext() {}
    setAttribute(e, t) {}
    setInheritableAttribute(e, t) {}
    setError(e) {}
    end() {}
    startSpan(e) {
      return QI;
    }
    reportEvent(e, t) {}
    reportException(e, t) {}
    [(nv = lv, Symbol.dispose)]() {}
  },
  QI = new JI(),
  ZI = class {
    constructor(e, t = !1) {
      this[ov] = !0, this._ended = !1, this._doNotReport = !1, this._span = e, this._doNotReport = t;
    }
    end() {
      this._ended || (this._span?.end(), this._doNotReport || Oh.collect(this._span), this._ended = !0);
    }
    spanContext() {
      const e = this._span?.spanContext();
      if (e) return {
        traceId: e.traceId,
        spanId: e.spanId,
        traceFlags: e.traceFlags
      };
    }
    setAttribute(e, t) {
      this._span?.setAttribute(e, t);
    }
    setInheritableAttribute(e, t) {
      this._span?.setInheritableAttribute(e, t);
    }
    setError(e) {
      if (!this._span) return;
      let t = "internal_error";
      e instanceof Error ? (t = e.message || t, this._span.setAttribute("error.stack", e.stack ?? ""), this._span.setAttribute("error.type", e.name ?? e.constructor?.name ?? "Error")) : typeof e == "string" ? t = e : e != null && (t = String(e)), this._span.setAttribute("error.message", t), this._span.setStatus({
        code: Nh.ERROR,
        message: t
      });
    }
    startSpan(e) {
      return YI(e, this._span);
    }
    reportEvent(e, t) {
      if (av()) return;
      const i = this._span ? Vh(this._span, e) : Wh(e);
      cv(i, "event", t), i.end(), Oh.collect(i);
    }
    reportException(e, t) {
      if (av()) return;
      const i = this._span ? Vh(this._span, "exception") : Wh("exception");
      let r = "internal_error",
        s = "",
        n = "Error";
      e instanceof Error ? (r = e.message || r, s = e.stack ?? "", n = e.name ?? e.constructor?.name ?? n) : (r = String(e), n = "StringError"), cv(i, "error", t), i.setAttribute("error.message", r), i.setAttribute("error.stack", s), i.setAttribute("error.type", n), i.setStatus({
        code: Nh.ERROR,
        message: r
      }), i.end(), Oh.collect(i);
    }
    [(ov = lv, Symbol.dispose)]() {
      this.end();
    }
  };
function uv(e, t) {
  ii(e) || Fi.isErrorNoTelemetry(e) || An(e, t);
}
var ex = class {
  constructor(e) {
    this.baseLogger = e, this.onDidChangeLogLevel = this.baseLogger.onDidChangeLogLevel;
  }
  get isDisposed() {
    return this.baseLogger.isDisposed;
  }
  getLevel() {
    return this.baseLogger.getLevel();
  }
  setLevel(e) {
    this.baseLogger.setLevel(e);
  }
  trace(e, ...t) {
    this.baseLogger.trace(e, ...t);
  }
  debug(e, ...t) {
    this.baseLogger.debug(e, ...t);
  }
  info(e, ...t) {
    this.baseLogger.info(e, ...t);
  }
  warn(e, ...t) {
    this.baseLogger.warn(e, ...t);
  }
  error(e, ...t) {
    if (this.baseLogger.error(e, ...t), !(Ke().enabled && Math.random() >= Ke().loggerSampleRate)) {
      if (e instanceof Error) {
        uv(e);
        return;
      }
      for (const i of t) if (i instanceof Error) {
        uv(i);
        return;
      }
    }
  }
  flush() {
    this.baseLogger.flush();
  }
  dispose() {
    this.baseLogger.dispose();
  }
};
g();
import { net as tx } from "electron";
g();
import * as ix from "tls";
import { parse as hv } from "url";
g();
import { spawn as rx } from "child_process";
g();
import { userInfo as sx } from "os";
g();
import * as dv from "os";
var fv = /^\d+$/,
  nx = /^Microsoft.PowerShell_.*/,
  ox = /^Microsoft.PowerShellPreview_.*/,
  Cn;
switch (process.arch) {
  case "ia32":
    Cn = 1;
    break;
  case "arm":
  case "arm64":
    Cn = 2;
    break;
  default:
    Cn = 0;
    break;
}
var ds;
process.env.PROCESSOR_ARCHITEW6432 ? ds = process.env.PROCESSOR_ARCHITEW6432 === "ARM64" ? 2 : 0 : process.env.PROCESSOR_ARCHITECTURE === "ARM64" ? ds = 2 : process.env.PROCESSOR_ARCHITECTURE === "X86" ? ds = 1 : ds = 0;
var Ln = class {
  constructor(e, t, i) {
    this.exePath = e, this.displayName = t, this.knownToExist = i;
  }
  async exists() {
    return this.knownToExist === void 0 && (this.knownToExist = await xt.existsFile(this.exePath)), this.knownToExist;
  }
};
function ax({
  useAlternateBitness: e = !1
} = {}) {
  return e ? Cn === 0 ? process.env["ProgramFiles(x86)"] || null : ds === 0 && process.env.ProgramW6432 || null : process.env.ProgramFiles || null;
}
async function Ca({
  useAlternateBitness: e = !1,
  findPreview: t = !1
} = {}) {
  const i = ax({
    useAlternateBitness: e
  });
  if (!i) return null;
  const r = q(i, "PowerShell");
  if (!(await xt.existsDirectory(r))) return null;
  let s = -1,
    n = null;
  for (const c of await re.readdir(r)) {
    let l = -1;
    if (t) {
      const d = c.indexOf("-");
      if (d < 0) continue;
      const f = c.substring(0, d);
      if (!fv.test(f) || c.substring(d + 1) !== "preview") continue;
      l = parseInt(f, 10);
    } else {
      if (!fv.test(c)) continue;
      l = parseInt(c, 10);
    }
    if (l <= s) continue;
    const h = q(r, c, "pwsh.exe");
    (await xt.existsFile(h)) && (n = h, s = l);
  }
  if (!n) return null;
  const o = i.includes("x86") ? " (x86)" : "",
    a = t ? " Preview" : "";
  return new Ln(n, `PowerShell${a}${o}`, !0);
}
async function pv({
  findPreview: e
} = {}) {
  if (!process.env.LOCALAPPDATA) return null;
  const t = q(process.env.LOCALAPPDATA, "Microsoft", "WindowsApps");
  if (!(await xt.existsDirectory(t))) return null;
  const {
    pwshMsixDirRegex: i,
    pwshMsixName: r
  } = e ? {
    pwshMsixDirRegex: ox,
    pwshMsixName: "PowerShell Preview (Store)"
  } : {
    pwshMsixDirRegex: nx,
    pwshMsixName: "PowerShell (Store)"
  };
  for (const s of await re.readdir(t)) if (i.test(s)) {
    const n = q(t, s, "pwsh.exe");
    return new Ln(n, r);
  }
  return null;
}
function cx() {
  const e = q(dv.homedir(), ".dotnet", "tools", "pwsh.exe");
  return new Ln(e, ".NET Core PowerShell Global Tool");
}
function lx() {
  const e = q(dv.homedir(), "scoop", "apps"),
    t = q(e, "pwsh", "current", "pwsh.exe");
  return new Ln(t, "PowerShell (Scoop)");
}
function ux() {
  const e = q(process.env.windir, Cn === 1 && ds !== 1 ? "SysNative" : "System32", "WindowsPowerShell", "v1.0", "powershell.exe");
  return new Ln(e, "Windows PowerShell", !0);
}
async function* hx() {
  let e = await Ca();
  e && (yield e), e = await Ca({
    useAlternateBitness: !0
  }), e && (yield e), e = await pv(), e && (yield e), e = cx(), e && (yield e), e = await Ca({
    findPreview: !0
  }), e && (yield e), e = await pv({
    findPreview: !0
  }), e && (yield e), e = await Ca({
    useAlternateBitness: !0,
    findPreview: !0
  }), e && (yield e), e = await lx(), e && (yield e), e = ux(), e && (yield e);
}
async function* dx() {
  for await (const e of hx()) (await e.exists()) && (yield e);
}
async function fx() {
  for await (const e of dx()) return e;
  return null;
}
async function px(e, t) {
  return e === $i.Windows ? Ae ? mx() : G6(t) : gx(e, t);
}
var Bh = null;
function gx(e, t) {
  if (Ze && e === $i.Macintosh || Si && e === $i.Linux) return "/bin/bash";
  if (!Bh) {
    let i;
    if (Ae) i = "/bin/bash";else {
      if (i = t.SHELL, !i) try {
        i = sx().shell;
      } catch {}
      i || (i = "sh"), i === "/bin/false" && (i = "/bin/bash");
    }
    Bh = i;
  }
  return Bh;
}
var Gh = null;
async function mx() {
  return Gh || (Gh = (await fx()).exePath), Gh;
}
g();
import "assert";
g(), g();