function nGe(e) {
  return /(?:^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}$)|(?:^(?:(?:[a-fA-F\d]{1,4}:){7}(?:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,2}|:)|(?:[a-fA-F\d]{1,4}:){4}(?:(?::[a-fA-F\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,3}|:)|(?:[a-fA-F\d]{1,4}:){3}(?:(?::[a-fA-F\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,4}|:)|(?:[a-fA-F\d]{1,4}:){2}(?:(?::[a-fA-F\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,5}|:)|(?:[a-fA-F\d]{1,4}:){1}(?:(?::[a-fA-F\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,6}|:)|(?::(?:(?::[a-fA-F\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,7}|:)))(?:%[0-9a-zA-Z]{1,})?$)/.test(e);
}
var jI,
  rGe = g({
    "getIpAddress.js"() {
      "use strict";

      p(), jI = ["X-Client-IP", "X-Forwarded-For", "Fly-Client-IP", "CF-Connecting-IP", "Fastly-Client-Ip", "True-Client-Ip", "X-Real-IP", "X-Cluster-Client-IP", "X-Forwarded", "Forwarded-For", "Forwarded", "X-Vercel-Forwarded-For"];
    }
  });
function sGe(e, t, n, r) {
  if (e.request = {
    ...e.request,
    ...iGe(t, r)
  }, r.ip) {
    const s = t.headers && eGe(t.headers) || n.ipAddress;
    s && (e.user = {
      ...e.user,
      ip_address: s
    });
  }
}
function iGe(e, t) {
  const n = {},
    r = {
      ...e.headers
    };
  if (t.headers && (n.headers = r, t.cookies || delete r.cookie, t.ip || jI.forEach(s => {
    delete r[s];
  })), n.method = e.method, t.url && (n.url = e.url), t.cookies) {
    const s = e.cookies || (r?.cookie ? Q7e(r.cookie) : void 0);
    n.cookies = s || {};
  }
  return t.query_string && (n.query_string = e.query_string), t.data && (n.data = e.data), n;
}
var m7,
  p7,
  h7,
  aGe,
  oGe = g({
    "requestdata.js"() {
      "use strict";

      p(), or(), Z7e(), rGe(), m7 = {
        cookies: !0,
        data: !0,
        headers: !0,
        query_string: !0,
        url: !0
      }, p7 = "RequestData", h7 = (e = {}) => {
        const t = {
          ...m7,
          ...e.include
        };
        return {
          name: p7,
          processEvent(n, r, s) {
            const {
                sdkProcessingMetadata: i = {}
              } = n,
              {
                normalizedRequest: a,
                ipAddress: o
              } = i,
              l = {
                ...t,
                ip: t.ip ?? s.getOptions().sendDefaultPii
              };
            return a && sGe(n, a, {
              ipAddress: o
            }, l), n;
          }
        };
      }, aGe = h7;
    }
  });
function HI(e) {
  const t = "console";
  WWe(t, e), BWe(t, cGe);
}
function cGe() {
  "console" in Lt && Gp.forEach(function (e) {
    e in Lt.console && nI(Lt.console, e, function (t) {
      return Vp[e] = t, function (...n) {
        const r = Vp[e];
        if (eS) {
          r?.apply(Lt.console, n);
          return;
        }
        const s = {
          args: n,
          level: e
        };
        eS = !0;
        try {
          GWe("console", s);
        } finally {
          eS = !1;
        }
        r?.apply(Lt.console, n);
      };
    });
  });
}
var eS,
  tS = g({
    "console.js"() {
      "use strict";

      p(), Ke(), vr(), mn(), jp(), eS = !1;
    }
  });
function g7(e) {
  return e === "warn" ? "warning" : ["fatal", "error", "warning", "log", "info", "debug"].includes(e) ? e : "log";
}
var qI = g({
  "severity.js"() {
    "use strict";

    p();
  }
});
function lGe(e, t, n) {
  const r = {
    level: g7(t),
    extra: {
      arguments: e
    }
  };
  Fk(s => {
    if (s.addEventProcessor(o => (o.logger = "console", $W(o, {
      handled: n,
      type: "auto.core.capture_console"
    }), o)), t === "assert") {
      if (!e[0]) {
        const o = `Assertion failed: ${sI(e.slice(1), " ") || "console.assert"}`;
        s.setExtra("arguments", e.slice(1)), PB(o, r);
      }
      return;
    }
    const i = e.find(o => o instanceof Error);
    if (i) {
      Ts(i, r);
      return;
    }
    const a = sI(e, " ");
    PB(a, r);
  });
}
var f7,
  _7,
  dGe,
  uGe = g({
    "captureconsole.js"() {
      "use strict";

      p(), mt(), jr(), tS(), or(), Ke(), ns(), qI(), Gi(), mn(), f7 = "CaptureConsole", _7 = (e = {}) => {
        const t = e.levels || Gp,
          n = e.handled ?? !0;
        return {
          name: f7,
          setup(r) {
            "console" in Lt && HI(({
              args: s,
              level: i
            }) => {
              Kn() !== r || !t.includes(i) || lGe(s, i, n);
            });
          }
        };
      }, dGe = _7;
    }
  });
function mGe(e, t) {
  return t ? !!(pGe(e, t) || hGe(e, t)) : !1;
}
function pGe(e, t) {
  const n = e.message,
    r = t.message;
  return !(!n && !r || n && !r || !n && r || n !== r || !T7(e, t) || !v7(e, t));
}
function hGe(e, t) {
  const n = k7(t),
    r = k7(e);
  return !(!n || !r || n.type !== r.type || n.value !== r.value || !T7(e, t) || !v7(e, t));
}
function v7(e, t) {
  let n = XC(e),
    r = XC(t);
  if (!n && !r) return !0;
  if (n && !r || !n && r || (n = n, r = r, r.length !== n.length)) return !1;
  for (let s = 0; s < r.length; s++) {
    const i = r[s],
      a = n[s];
    if (i.filename !== a.filename || i.lineno !== a.lineno || i.colno !== a.colno || i.function !== a.function) return !1;
  }
  return !0;
}
function T7(e, t) {
  let n = e.fingerprint,
    r = t.fingerprint;
  if (!n && !r) return !0;
  if (n && !r || !n && r) return !1;
  n = n, r = r;
  try {
    return n.join("") === r.join("");
  } catch {
    return !1;
  }
}
function k7(e) {
  return e.exception?.values?.[0];
}
var S7,
  y7,
  gGe,
  fGe = g({
    "dedupe.js"() {
      "use strict";

      p(), _t(), or(), Ke(), Cc(), S7 = "Dedupe", y7 = () => {
        let e;
        return {
          name: S7,
          processEvent(t) {
            if (t.type) return t;
            try {
              if (mGe(t, e)) return nt && ut.warn("Event dropped due to being a duplicate of previously captured event."), null;
            } catch {}
            return e = t;
          }
        };
      }, gGe = y7;
    }
  });
function _Ge(e, t = {}, n, r, s) {
  if (!t.originalException || !Ed(t.originalException)) return e;
  const i = t.originalException.name || t.originalException.constructor.name,
    a = w7(t.originalException, r, s);
  if (a) {
    const o = {
        ...e.contexts
      },
      l = TI(a, n);
    return Ak(l) && (po(l, "__sentry_skip_normalization__", !0), o[i] = l), {
      ...e,
      contexts: o
    };
  }
  return e;
}
function w7(e, t, n) {
  try {
    const r = ["name", "message", "stack", "line", "column", "fileName", "lineNumber", "columnNumber", "toJSON"],
      s = {};
    for (const i of Object.keys(e)) {
      if (r.indexOf(i) !== -1) continue;
      const a = e[i];
      s[i] = Ed(a) || typeof a == "string" ? n ? rI(`${a}`, n) : `${a}` : a;
    }
    if (t && e.cause !== void 0) if (Ed(e.cause)) {
      const i = e.cause.name || e.cause.constructor.name;
      s.cause = {
        [i]: w7(e.cause, !1, n)
      };
    } else s.cause = e.cause;
    if (typeof e.toJSON == "function") {
      const i = e.toJSON();
      for (const a of Object.keys(i)) {
        const o = i[a];
        s[a] = Ed(o) ? o.toString() : o;
      }
    }
    return s;
  } catch (r) {
    nt && ut.error("Unable to extract extra data from the Error object:", r);
  }
  return null;
}
var E7,
  b7,
  vGe,
  TGe = g({
    "extraerrordata.js"() {
      "use strict";

      p(), _t(), or(), Ke(), _n(), Dc(), vr(), Gi(), E7 = "ExtraErrorData", b7 = (e = {}) => {
        const {
          depth: t = 3,
          captureErrorCause: n = !0
        } = e;
        return {
          name: E7,
          processEvent(r, s, i) {
            const {
              maxValueLength: a
            } = i.getOptions();
            return _Ge(r, s, t, n, a);
          }
        };
      }, vGe = b7;
    }
  });
function kGe(e, t) {
  let n = 0;
  for (let r = e.length - 1; r >= 0; r--) {
    const s = e[r];
    s === "." ? e.splice(r, 1) : s === ".." ? (e.splice(r, 1), n++) : n && (e.splice(r, 1), n--);
  }
  if (t) for (; n--; n) e.unshift("..");
  return e;
}
function SGe(e) {
  const t = e.length > 1024 ? `<truncated>${e.slice(-1024)}` : e,
    n = I7.exec(t);
  return n ? n.slice(1) : [];
}
function R7(...e) {
  let t = "",
    n = !1;
  for (let r = e.length - 1; r >= -1 && !n; r--) {
    const s = r >= 0 ? e[r] : "/";
    s && (t = `${s}/${t}`, n = s.charAt(0) === "/");
  }
  return t = kGe(t.split("/").filter(r => !!r), !n).join("/"), (n ? "/" : "") + t || ".";
}
function C7(e) {
  let t = 0;
  for (; t < e.length && e[t] === ""; t++);
  let n = e.length - 1;
  for (; n >= 0 && e[n] === ""; n--);
  return t > n ? [] : e.slice(t, n - t + 1);
}
function yGe(e, t) {
  e = R7(e).slice(1), t = R7(t).slice(1);
  const n = C7(e.split("/")),
    r = C7(t.split("/")),
    s = Math.min(n.length, r.length);
  let i = s;
  for (let o = 0; o < s; o++) if (n[o] !== r[o]) {
    i = o;
    break;
  }
  let a = [];
  for (let o = i; o < n.length; o++) a.push("..");
  return a = a.concat(r.slice(i)), a.join("/");
}
function wGe(e, t) {
  let n = SGe(e)[2] || "";
  return t && n.slice(t.length * -1) === t && (n = n.slice(0, n.length - t.length)), n;
}
var I7,
  A7 = g({
    "path.js"() {
      "use strict";

      p(), I7 = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;
    }
  });
function EGe({
  isBrowser: e,
  root: t,
  prefix: n
}) {
  return r => {
    if (!r.filename) return r;
    const s = /^[a-zA-Z]:\\/.test(r.filename) || r.filename.includes("\\") && !r.filename.includes("/"),
      i = /^\//.test(r.filename);
    if (e) {
      if (t) {
        const a = r.filename;
        a.indexOf(t) === 0 && (r.filename = a.replace(t, n));
      }
    } else if (s || i) {
      const a = s ? r.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : r.filename,
        o = t ? yGe(t, a) : wGe(a);
      r.filename = `${n}${o}`;
    }
    return r;
  };
}
var M7,
  bGe,
  RGe = g({
    "rewriteframes.js"() {
      "use strict";

      p(), or(), A7(), mn(), M7 = "RewriteFrames", bGe = (e = {}) => {
        const t = e.root,
          n = e.prefix || "app:///",
          r = "window" in Lt && !!Lt.window,
          s = e.iteratee || EGe({
            isBrowser: r,
            root: t,
            prefix: n
          });
        function i(o) {
          try {
            return {
              ...o,
              exception: {
                ...o.exception,
                values: o.exception.values.map(l => ({
                  ...l,
                  ...(l.stacktrace && {
                    stacktrace: a(l.stacktrace)
                  })
                }))
              }
            };
          } catch {
            return o;
          }
        }
        function a(o) {
          return {
            ...o,
            frames: o?.frames?.map(l => s(l))
          };
        }
        return {
          name: M7,
          processEvent(o) {
            let l = o;
            return o.exception && Array.isArray(o.exception.values) && (l = i(l)), l;
          }
        };
      };
    }
  });
function nS(e) {
  try {
    e.__SENTRY_INSTRUMENTED__ = !0;
  } catch {}
}
function rS(e) {
  try {
    return e.__SENTRY_INSTRUMENTED__;
  } catch {
    return !1;
  }
}
function CGe(e, t = {}) {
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
function IGe(e, t) {
  if (t === "" || t === "*") return "select(*)";
  if (e === "select") return `select(${t})`;
  if (e === "or" || e.endsWith(".or")) return `${e}${t}`;
  const [n, ...r] = t.split(".");
  let s;
  return n?.startsWith("fts") ? s = "textSearch" : n?.startsWith("plfts") ? s = "textSearch[plain]" : n?.startsWith("phfts") ? s = "textSearch[phrase]" : n?.startsWith("wfts") ? s = "textSearch[websearch]" : s = n && O7[n] || "filter", `${s}(${e}, ${r.join(".")})`;
}
function P7(e, t = !1) {
  return new Proxy(e, {
    apply(n, r, s) {
      return EB({
        name: `auth ${t ? "(admin) " : ""}${e.name}`,
        attributes: {
          [Pc]: "auto.db.supabase",
          [Id]: "db",
          "db.system": "postgresql",
          "db.operation": `auth.${t ? "admin." : ""}${e.name}`
        }
      }, i => Reflect.apply(n, r, s).then(a => (a && typeof a == "object" && "error" in a && a.error ? (i.setStatus({
        code: Tr
      }), Ts(a.error, {
        mechanism: {
          handled: !1,
          type: "auto.db.supabase.auth"
        }
      })) : i.setStatus({
        code: Wk
      }), i.end(), a)).catch(a => {
        throw i.setStatus({
          code: Tr
        }), i.end(), Ts(a, {
          mechanism: {
            handled: !1,
            type: "auto.db.supabase.auth"
          }
        }), a;
      }).then(...s));
    }
  });
}
function AGe(e) {
  const t = e.auth;
  if (!(!t || rS(e.auth))) {
    for (const n of N7) {
      const r = t[n];
      r && typeof e.auth[n] == "function" && (e.auth[n] = P7(r));
    }
    for (const n of D7) {
      const r = t.admin[n];
      r && typeof e.auth.admin[n] == "function" && (e.auth.admin[n] = P7(r, !0));
    }
    nS(e.auth);
  }
}
function MGe(e) {
  rS(e.prototype.from) || (e.prototype.from = new Proxy(e.prototype.from, {
    apply(t, n, r) {
      const s = Reflect.apply(t, n, r),
        i = s.constructor;
      return NGe(i), s;
    }
  }), nS(e.prototype.from));
}
function PGe(e) {
  rS(e.prototype.then) || (e.prototype.then = new Proxy(e.prototype.then, {
    apply(t, n, r) {
      const s = KI,
        i = n,
        a = CGe(i.method, i.headers);
      if (!s.includes(a) || !i?.url?.pathname || typeof i.url.pathname != "string") return Reflect.apply(t, n, r);
      const o = i.url.pathname.split("/"),
        l = o.length > 0 ? o[o.length - 1] : "",
        d = [];
      for (const [v, T] of i.url.searchParams.entries()) d.push(IGe(v, T));
      const u = Object.create(null);
      if (Ak(i.body)) for (const [v, T] of Object.entries(i.body)) u[v] = T;
      const m = `${a === "select" ? "" : `${a}${u ? "(...) " : ""}`}${d.join(" ")} from(${l})`,
        f = {
          "db.table": l,
          "db.schema": i.schema,
          "db.url": i.url.origin,
          "db.sdk": i.headers["X-Client-Info"],
          "db.system": "postgresql",
          "db.operation": a,
          [Pc]: "auto.db.supabase",
          [Id]: "db"
        };
      return d.length && (f["db.query"] = d), Object.keys(u).length && (f["db.body"] = u), EB({
        name: m,
        attributes: f
      }, v => Reflect.apply(t, n, []).then(T => {
        if (v && (T && typeof T == "object" && "status" in T && eB(v, T.status || 500), v.end()), T.error) {
          const y = new Error(T.error.message);
          T.error.code && (y.code = T.error.code), T.error.details && (y.details = T.error.details);
          const b = {};
          d.length && (b.query = d), Object.keys(u).length && (b.body = u), Ts(y, I => (I.addEventProcessor(B => ($W(B, {
            handled: !1,
            type: "auto.db.supabase.postgres"
          }), B)), I.setContext("supabase", b), I));
        }
        const S = {
            type: "supabase",
            category: `db.${a}`,
            message: m
          },
          k = {};
        return d.length && (k.query = d), Object.keys(u).length && (k.body = u), Object.keys(k).length && (S.data = k), qB(S), T;
      }, T => {
        throw v && (eB(v, 500), v.end()), T;
      }).then(...r));
    }
  }), nS(e.prototype.then));
}
function NGe(e) {
  for (const t of KI) rS(e.prototype[t]) || (e.prototype[t] = new Proxy(e.prototype[t], {
    apply(n, r, s) {
      const i = Reflect.apply(n, r, s),
        a = i.constructor;
      return nt && ut.log(`Instrumenting ${t} operation's PostgRESTFilterBuilder`), PGe(a), i;
    }
  }), nS(e.prototype[t]));
}
var N7,
  D7,
  O7,
  KI,
  L7,
  U7,
  x7,
  DGe,
  OGe = g({
    "supabase.js"() {
      "use strict";

      p(), WI(), _t(), jr(), or(), In(), ar(), Ke(), _n(), ns(), N7 = ["reauthenticate", "signInAnonymously", "signInWithOAuth", "signInWithIdToken", "signInWithOtp", "signInWithPassword", "signInWithSSO", "signOut", "signUp", "verifyOtp"], D7 = ["createUser", "deleteUser", "listUsers", "getUserById", "updateUserById", "inviteUserByEmail"], O7 = {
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
      }, KI = ["select", "insert", "upsert", "update", "delete"], L7 = e => {
        if (!e) {
          nt && ut.warn("Supabase integration was not installed because no Supabase client was provided.");
          return;
        }
        const t = e.constructor === Function ? e : e.constructor;
        MGe(t), AGe(e);
      }, U7 = "Supabase", x7 = e => ({
        setupOnce() {
          L7(e);
        },
        name: U7
      }), DGe = e => x7(e.supabaseClient);
    }
  });
function LGe(e) {
  return Ed(e) && e.name === "ZodError" && Array.isArray(e.issues);
}
function UGe(e) {
  return {
    ...e,
    path: "path" in e && Array.isArray(e.path) ? e.path.join(".") : void 0,
    keys: "keys" in e ? JSON.stringify(e.keys) : void 0,
    unionErrors: "unionErrors" in e ? JSON.stringify(e.unionErrors) : void 0
  };
}
function xGe(e) {
  return e.map(t => typeof t == "number" ? "<array>" : t).join(".");
}
function FGe(e) {
  const t = new Set();
  for (const r of e.issues) {
    const s = xGe(r.path);
    s.length > 0 && t.add(s);
  }
  const n = Array.from(t);
  if (n.length === 0) {
    let r = "variable";
    if (e.issues.length > 0) {
      const s = e.issues[0];
      s !== void 0 && "expected" in s && typeof s.expected == "string" && (r = s.expected);
    }
    return `Failed to validate ${r}`;
  }
  return `Failed to validate keys: ${rI(n.join(", "), 100)}`;
}
function WGe(e, t = !1, n, r) {
  if (!n.exception?.values || !r.originalException || !LGe(r.originalException) || r.originalException.issues.length === 0) return n;
  try {
    const i = (t ? r.originalException.issues : r.originalException.issues.slice(0, e)).map(UGe);
    return t && (Array.isArray(r.attachments) || (r.attachments = []), r.attachments.push({
      filename: "zod_issues.json",
      data: JSON.stringify({
        issues: i
      })
    })), {
      ...n,
      exception: {
        ...n.exception,
        values: [{
          ...n.exception.values[0],
          value: FGe(r.originalException)
        }, ...n.exception.values.slice(1)]
      },
      extra: {
        ...n.extra,
        "zoderror.issues": i.slice(0, e)
      }
    };
  } catch (s) {
    return {
      ...n,
      extra: {
        ...n.extra,
        "zoderrors sentry integration parse error": {
          message: "an exception was thrown while processing ZodError within applyZodErrorsToEvent()",
          error: s instanceof Error ? `${s.name}: ${s.message}
${s.stack}` : "unknown"
        }
      }
    };
  }
}
var F7,
  W7,
  B7,
  BGe,
  GGe = g({
    "zoderrors.js"() {
      "use strict";

      p(), or(), _n(), Gi(), F7 = 10, W7 = "ZodErrors", B7 = (e = {}) => {
        const t = e.limit ?? F7;
        return {
          name: W7,
          processEvent(n, r) {
            return WGe(t, e.saveZodIssuesAsAttachment, n, r);
          }
        };
      }, BGe = B7;
    }
  });
function VGe(e) {
  const t = XC(e);
  if (t) return t.filter(n => !!n.filename && (n.lineno ?? n.colno) != null).map(n => n.module_metadata ? Object.keys(n.module_metadata).filter(r => r.startsWith(zI)).map(r => r.slice(zI.length)) : []);
}
var $Ge,
  zI,
  jGe = g({
    "third-party-errors-filter.js"() {
      "use strict";

      p(), or(), u7(), vs(), Cc(), $Ge = e => ({
        name: "ThirdPartyErrorsFilter",
        setup(t) {
          t.on("beforeEnvelope", n => {
            SI(n, (r, s) => {
              if (s === "event") {
                const i = Array.isArray(r) ? r[1] : void 0;
                i && (d7(i), r[1] = i);
              }
            });
          }), t.on("applyFrameMetadata", n => {
            if (n.type) return;
            const r = t.getOptions().stackParser;
            l7(r, n);
          });
        },
        processEvent(t) {
          const n = VGe(t);
          if (n) {
            const r = e.behaviour === "drop-error-if-contains-third-party-frames" || e.behaviour === "apply-tag-if-contains-third-party-frames" ? "some" : "every";
            if (n[r](i => !i.some(a => e.filterKeys.includes(a)))) {
              if (e.behaviour === "drop-error-if-contains-third-party-frames" || e.behaviour === "drop-error-if-exclusively-contains-third-party-frames") return null;
              t.tags = {
                ...t.tags,
                third_party_code: !0
              };
            }
          }
          return t;
        }
      }), zI = "_sentryBundlerPluginAppKey:";
    }
  });
function HGe(e, t) {
  const n = {
    category: "console",
    data: {
      arguments: t,
      logger: "console"
    },
    level: g7(e),
    message: G7(t)
  };
  if (e === "assert") if (t[0] === !1) {
    const r = t.slice(1);
    n.message = r.length > 0 ? `Assertion failed: ${G7(r)}` : "Assertion failed", n.data.arguments = r;
  } else return;
  qB(n, {
    input: t,
    level: e
  });
}
function G7(e) {
  return "util" in Lt && typeof Lt.util.format == "function" ? Lt.util.format(...e) : sI(e, " ");
}
var V7,
  qGe,
  KGe = g({
    "console.js"() {
      "use strict";

      p(), WI(), mt(), tS(), or(), Ke(), qI(), Gi(), mn(), V7 = "Console", qGe = (e = {}) => {
        const t = new Set(e.levels || Gp);
        return {
          name: V7,
          setup(n) {
            HI(({
              args: r,
              level: s
            }) => {
              Kn() !== n || !t.has(s) || HGe(s, r);
            });
          }
        };
      };
    }
  });
function $7(e) {
  const n = Ar().getScopeData().contexts.flags,
    r = n ? n.values : [];
  return r.length && (e.contexts === void 0 && (e.contexts = {}), e.contexts.flags = {
    values: [...r]
  }), e;
}
function j7(e, t, n = q7) {
  const r = Ar().getScopeData().contexts;
  r.flags || (r.flags = {
    values: []
  });
  const s = r.flags.values;
  zGe(s, e, t, n);
}
function zGe(e, t, n, r) {
  if (typeof n != "boolean") return;
  if (e.length > r) {
    nt && ut.error(`[Feature Flags] insertToFlagBuffer called on a buffer larger than maxSize=${r}`);
    return;
  }
  const s = e.findIndex(i => i.flag === t);
  s !== -1 && e.splice(s, 1), e.length === r && e.shift(), e.push({
    flag: t,
    result: n
  });
}
function H7(e, t, n = K7) {
  if (typeof t != "boolean") return;
  const r = mB();
  if (!r) return;
  const s = _s(r).data;
  if (`${rh}${e}` in s) {
    r.setAttribute(`${rh}${e}`, t);
    return;
  }
  Object.keys(s).filter(a => a.startsWith(rh)).length < n && r.setAttribute(`${rh}${e}`, t);
}
var q7,
  K7,
  rh,
  YI = g({
    "featureFlags.js"() {
      "use strict";

      p(), mt(), _t(), Ke(), ir(), q7 = 100, K7 = 10, rh = "flag.evaluation.";
    }
  }),
  YGe,
  JGe = g({
    "featureFlagsIntegration.js"() {
      "use strict";

      p(), or(), YI(), YGe = () => ({
        name: "FeatureFlags",
        processEvent(e, t, n) {
          return $7(e);
        },
        addFeatureFlag(e, t) {
          j7(e, t), H7(e, t);
        }
      });
    }
  });
function z7(e) {
  return function (...t) {
    const n = t[0],
      r = e.apply(this, t);
    return typeof n == "string" && typeof r == "boolean" && (j7(n, r), H7(n, r)), r;
  };
}
var XGe,
  Y7 = g({
    "growthbook.js"() {
      "use strict";

      p(), or(), YI(), vr(), XGe = ({
        growthbookClass: e
      }) => ({
        name: "GrowthBook",
        setupOnce() {
          const t = e.prototype;
          typeof t.isOn == "function" && nI(t, "isOn", z7), typeof t.getFeatureValue == "function" && nI(t, "getFeatureValue", z7);
        },
        processEvent(t, n, r) {
          return $7(t);
        }
      });
    }
  }),
  QGe = g({
    "index.js"() {
      "use strict";

      p(), JGe(), Y7();
    }
  }),
  ZGe = g({
    "profiling.js"() {
      "use strict";

      p(), mt(), _t(), Ke();
    }
  }),
  eVe = g({
    "fetch.js"() {
      "use strict";

      p(), mt(), In(), ar(), qk(), Md(), Dd(), _n(), ir(), FI(), Qk();
    }
  }),
  tVe = g({
    "trpc.js"() {
      "use strict";

      p(), mt(), jr(), In(), ar(), Dc(), vr();
    }
  }),
  J7 = g({
    "errorCapture.js"() {
      "use strict";

      p(), mt(), jr(), ar(), ir();
    }
  }),
  nVe = g({
    "handlers.js"() {
      "use strict";

      p(), _t(), Ke(), vr(), J7();
    }
  }),
  Ld = g({
    "attributes.js"() {
      "use strict";

      p();
    }
  }),
  X7 = g({
    "piiFiltering.js"() {
      "use strict";

      p(), Ld();
    }
  }),
  sS = g({
    "validation.js"() {
      "use strict";

      p(), _t(), Ke();
    }
  }),
  rVe = g({
    "resultExtraction.js"() {
      "use strict";

      p(), Ld(), sS();
    }
  }),
  sVe = g({
    "correlation.js"() {
      "use strict";

      p(), mt(), ar(), X7(), rVe();
    }
  }),
  Q7 = g({
    "sessionManagement.js"() {
      "use strict";

      p();
    }
  }),
  Z7 = g({
    "sessionExtraction.js"() {
      "use strict";

      p(), Ld(), Q7(), sS();
    }
  }),
  eG = g({
    "methodConfig.js"() {
      "use strict";

      p(), Ld();
    }
  }),
  iVe = g({
    "attributeExtraction.js"() {
      "use strict";

      p(), Qk(), Ld(), eG(), Z7();
    }
  }),
  aVe = g({
    "spans.js"() {
      "use strict";

      p(), mt(), In(), ar(), iVe(), Ld(), eG(), X7();
    }
  }),
  oVe = g({
    "transport.js"() {
      "use strict";

      p(), mt(), ar(), vr(), sVe(), J7(), Z7(), Q7(), aVe(), sS();
    }
  }),
  cVe = g({
    "index.js"() {
      "use strict";

      p(), vr(), nVe(), oVe(), sS();
    }
  }),
  lVe = g({
    "feedback.js"() {
      "use strict";

      p(), mt();
    }
  }),
  dVe = g({
    "public-api.js"() {
      "use strict";

      p(), nh(), jB();
    }
  });
function tG(e, t, n) {
  return "util" in Lt && typeof Lt.util.format == "function" ? Lt.util.format(...e) : uVe(e, t, n);
}
function uVe(e, t, n) {
  return e.map(r => VWe(r) ? String(r) : JSON.stringify(TI(r, t, n))).join(" ");
}
function mVe(e) {
  return /%[sdifocO]/.test(e);
}
function pVe(e, t) {
  const n = {},
    r = new Array(t.length).fill("{}").join(" ");
  return n["sentry.message.template"] = `${e} ${r}`, t.forEach((s, i) => {
    n[`sentry.message.parameter.${i}`] = s;
  }), n;
}
var nG = g({
    "utils.js"() {
      "use strict";

      p(), _n(), Dc(), mn();
    }
  }),
  rG,
  JI,
  sG,
  hVe,
  gVe = g({
    "console-integration.js"() {
      "use strict";

      p(), mt(), _t(), tS(), or(), In(), Ke(), nh(), nG(), rG = "ConsoleLogs", JI = {
        [Pc]: "auto.log.console"
      }, sG = (e = {}) => {
        const t = e.levels || Gp;
        return {
          name: rG,
          setup(n) {
            const {
              enableLogs: r,
              normalizeDepth: s = 3,
              normalizeMaxBreadth: i = 1e3
            } = n.getOptions();
            if (!r) {
              nt && ut.warn("`enableLogs` is not enabled, ConsoleLogs integration disabled");
              return;
            }
            HI(({
              args: a,
              level: o
            }) => {
              if (Kn() !== n || !t.includes(o)) return;
              const l = a[0],
                d = a.slice(1);
              if (o === "assert") {
                if (!l) {
                  const v = d.length > 0 ? `Assertion failed: ${tG(d, s, i)}` : "Assertion failed";
                  UB({
                    level: "error",
                    message: v,
                    attributes: JI
                  });
                }
                return;
              }
              const u = o === "log",
                m = a.length > 1 && typeof a[0] == "string" && !mVe(a[0]),
                f = {
                  ...JI,
                  ...(m ? pVe(l, d) : {})
                };
              UB({
                level: u ? "info" : o,
                message: tG(a, s, i),
                severityNumber: u ? 10 : void 0,
                attributes: f
              });
            });
          }
        };
      }, hVe = sG;
    }
  }),
  fVe = g({
    "public-api.js"() {
      "use strict";

      p(), OI();
    }
  }),
  _Ve = g({
    "consola.js"() {
      "use strict";

      p(), mt(), nh(), nG();
    }
  }),
  Gs = g({
    "gen-ai-attributes.js"() {
      "use strict";

      p();
    }
  }),
  vVe = g({
    "messageTruncation.js"() {
      "use strict";

      p();
    }
  }),
  sh = g({
    "utils.js"() {
      "use strict";

      p(), Gs(), vVe();
    }
  }),
  iG = g({
    "constants.js"() {
      "use strict";

      p();
    }
  }),
  aG = g({
    "utils.js"() {
      "use strict";

      p(), Gs(), iG();
    }
  }),
  TVe = g({
    "vercel-ai-attributes.js"() {
      "use strict";

      p();
    }
  }),
  kVe = g({
    "index.js"() {
      "use strict";

      p(), In(), Gs(), sh(), ir(), iG(), aG(), TVe();
    }
  }),
  oG,
  SVe,
  iS = g({
    "constants.js"() {
      "use strict";

      p(), oG = ["response.output_item.added", "response.function_call_arguments.delta", "response.function_call_arguments.done", "response.output_item.done"], SVe = ["response.created", "response.in_progress", "response.failed", "response.completed", "response.incomplete", "response.queued", "response.output_text.delta", ...oG];
    }
  }),
  cG = g({
    "utils.js"() {
      "use strict";

      p(), Gs(), iS();
    }
  }),
  yVe = g({
    "streaming.js"() {
      "use strict";

      p(), jr(), ar(), Gs(), iS(), cG();
    }
  }),
  wVe = g({
    "index.js"() {
      "use strict";

      p(), mt(), jr(), In(), ar(), Od(), Gs(), sh(), iS(), yVe(), cG();
    }
  }),
  EVe = g({
    "streaming.js"() {
      "use strict";

      p(), jr(), ar(), Gs(), sh();
    }
  }),
  lG = g({
    "constants.js"() {
      "use strict";

      p();
    }
  }),
  bVe = g({
    "utils.js"() {
      "use strict";

      p(), jr(), ar(), lG();
    }
  }),
  RVe = g({
    "index.js"() {
      "use strict";

      p(), mt(), jr(), In(), ar(), Od(), Gs(), sh(), zk(), EVe(), bVe();
    }
  }),
  XI = g({
    "constants.js"() {
      "use strict";

      p();
    }
  }),
  CVe = g({
    "streaming.js"() {
      "use strict";

      p(), jr(), ar(), Gs();
    }
  }),
  IVe = g({
    "utils.js"() {
      "use strict";

      p(), XI();
    }
  }),
  AVe = g({
    "index.js"() {
      "use strict";

      p(), mt(), jr(), In(), ar(), Od(), Gs(), sh(), zk(), XI(), CVe(), IVe();
    }
  }),
  QI = g({
    "constants.js"() {
      "use strict";

      p();
    }
  }),
  MVe = g({
    "utils.js"() {
      "use strict";

      p(), In(), Gs(), QI();
    }
  }),
  PVe = g({
    "index.js"() {
      "use strict";

      p(), jr(), In(), ar(), Od(), Gs(), QI(), MVe();
    }
  }),
  NVe = g({
    "breadcrumb-log-level.js"() {
      "use strict";

      p();
    }
  }),
  dG,
  uG = g({
    "error.js"() {
      "use strict";

      p(), dG = class extends Error {
        constructor(e, t = "warn") {
          super(e), this.message = e, this.logLevel = t;
        }
      };
    }
  }),
  mG = g({
    "supports.js"() {
      "use strict";

      p(), _t(), Ke(), mn();
    }
  }),
  DVe = g({
    "fetch.js"() {
      "use strict";

      p(), _n(), vr(), mG(), gs(), mn(), jp();
    }
  }),
  pG = g({
    "env.js"() {
      "use strict";

      p();
    }
  }),
  hG = g({
    "node.js"() {
      "use strict";

      p(), pG();
    }
  }),
  OVe = g({
    "isBrowser.js"() {
      "use strict";

      p(), hG(), mn();
    }
  }),
  LVe = g({
    "exports.js"() {
      "use strict";

      p();
    }
  }),
  gG = g({
    "node-stack-trace.js"() {
      "use strict";

      p(), Cc();
    }
  }),
  UVe = g({
    "anr.js"() {
      "use strict";

      p(), gG(), Cc();
    }
  }),
  xVe = g({
    "lru.js"() {
      "use strict";

      p();
    }
  }),
  fG = g({
    "vercelWaitUntil.js"() {
      "use strict";

      p(), mn();
    }
  }),
  FVe = g({
    "flushIfServerless.js"() {
      "use strict";

      p(), jr(), Ke(), fG(), mn();
    }
  }),
  ih = g({
    "index.js"() {
      "use strict";

      p(), ar(), In(), yI(), jr(), mt(), qW(), Yp(), Bs(), Nk(), Kp(), CB(), PI(), GB(), w7e(), E7e(), C7e(), I7e(), A7e(), or(), Xk(), MI(), VB(), Dd(), M7e(), zk(), jB(), HB(), HB(), ir(), Ac(), Qp(), P7e(), FI(), N7e(), D7e(), O7e(), jk(), WI(), U7e(), t7(), t7(), K7e(), X7e(), oGe(), uGe(), fGe(), TGe(), RGe(), OGe(), GGe(), jGe(), KGe(), QGe(), Y7(), ZGe(), eVe(), tVe(), cVe(), lVe(), nh(), dVe(), gVe(), OI(), fVe(), _Ve(), kVe(), aG(), wVe(), iS(), RVe(), lG(), AVe(), XI(), PVe(), QI(), YI(), s7(), NVe(), FW(), di(), uG(), mn(), tS(), DVe(), NW(), DW(), jp(), _n(), OVe(), Ke(), ns(), hG(), Dc(), vr(), A7(), UI(), qI(), LVe(), Cc(), gG(), Gi(), mG(), th(), gs(), Gk(), pG(), vs(), WB(), xI(), Md(), Qk(), LI(), UVe(), xVe(), ho(), fG(), FVe(), zC(), AB(), GW();
    }
  });
function _G(e) {
  let t;
  const n = [];
  let r;
  return SI(e, (s, i) => {
    if (i === "event" || i === "transaction" || i === "feedback") t = Array.isArray(s) ? s[1] : void 0;else if (i === "attachment") {
      const [a, o] = s;
      n.push({
        filename: a.filename,
        attachmentType: a.attachment_type,
        contentType: a.content_type,
        data: o
      });
    } else i === "profile" && (r = s[1]);
  }), t ? [t, n, r] : void 0;
}
var vG = g({
    "envelope.js"() {
      "use strict";

      p(), ih();
    }
  }),
  ya = g({
    "sentry.js"() {
      "use strict";

      p(), ih(), In(), vG(), ih(), vs(), uG(), ns(), UI();
    }
  }),
  $i,
  WVe,
  ZI,
  eA,
  TG,
  Ud,
  xd,
  tA,
  aS,
  kG,
  ah,
  nA,
  oS,
  BVe,
  rs = g({
    "telemetry.js"() {
      "use strict";

      p(), ne(), $i = Q("telemetryService"), WVe = Q("customEndpointTelemetryService"), ZI = "telemetry.currentSessionDate", eA = "telemetry.firstSessionDate", TG = "telemetry.lastSessionDate", Ud = "telemetry.machineId", xd = "telemetry.macMachineId", tA = "telemetry.sqmId", aS = "telemetry.devDeviceId", kG = "crashReporting", ah = "crashReporting.enabled", nA = "telemetry.enableCrashReporter", oS = "telemetry.enableTelemetry", BVe = Q("mainProcessPerformanceTelemetryService");
    }
  });
import * as GVe from "fs";
function VVe(e) {
  return e < 5e3 ? "2s-5s" : e < 1e4 ? "5s-10s" : e < 3e4 ? "10s-30s" : e < 6e4 ? "30s-60s" : "60s+";
}
function $Ve(e) {
  const t = e / 1048576;
  return t < 100 ? "<100MB" : t < 500 ? "100MB-500MB" : t < 1024 ? "500MB-1GB" : t < 4 * 1024 ? "1GB-4GB" : t < 16 * 1024 ? "4GB-16GB" : "16GB+";
}