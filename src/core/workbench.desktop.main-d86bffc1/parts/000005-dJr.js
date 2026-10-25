function dJr(e, t, n, i, r, s, o, a) {
  if (s.length >= n + 1) return s;
  let c = [...s];
  if (FRe(i[r], Error)) {
    GFc(o, a);
    const l = e(t, i[r]),
      u = c.length;
    jFc(l, r, u, a), c = dJr(e, t, n, i[r], r, [l, ...c], l, u);
  }
  return Array.isArray(i.errors) && i.errors.forEach((l, u) => {
    if (FRe(l, Error)) {
      GFc(o, a);
      const h = e(t, l),
        p = c.length;
      jFc(h, `errors[${u}]`, p, a), c = dJr(e, t, n, l, r, [h, ...c], h, p);
    }
  }), c;
}
function GFc(e, t) {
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
function jFc(e, t, n, i) {
  e.mechanism = {
    handled: !0,
    ...e.mechanism,
    type: "chained",
    source: t,
    exception_id: n,
    parent_id: i
  };
}
var VFc = W({
    "aggregate-errors.js"() {
      "use strict";

      I(), g5();
    }
  }),
  qFc,
  zFc,
  KFc,
  YFc,
  XFc,
  XFg = W({
    "linkederrors.js"() {
      "use strict";

      I(), RW(), VFc(), XQr(), qFc = "cause", zFc = 5, KFc = "LinkedErrors", YFc = (e = {}) => {
        const t = e.limit || zFc,
          n = e.key || qFc;
        return {
          name: KFc,
          preprocessEvent(i, r, s) {
            const o = s.getOptions();
            z_i(YQr, o.stackParser, n, t, i, r);
          }
        };
      }, XFc = YFc;
    }
  });
function ZFg(e) {
  if (Og._sentryModuleMetadata) for (const t of Object.keys(Og._sentryModuleMetadata)) {
    const n = Og._sentryModuleMetadata[t];
    if (pJr.has(t)) continue;
    pJr.add(t);
    const i = e(t);
    for (const r of i.reverse()) if (r.filename) {
      hJr.set(r.filename, n);
      break;
    }
  }
}
function QFg(e, t) {
  return ZFg(e), hJr.get(t);
}
function ZFc(e, t) {
  t.exception?.values?.forEach(n => {
    n.stacktrace?.frames?.forEach(i => {
      if (!i.filename || i.module_metadata) return;
      const r = QFg(e, i.filename);
      r && (i.module_metadata = r);
    });
  });
}
function QFc(e) {
  e.exception?.values?.forEach(t => {
    t.stacktrace?.frames?.forEach(n => {
      delete n.module_metadata;
    });
  });
}
var hJr,
  pJr,
  JFc = W({
    "metadata.js"() {
      "use strict";

      I(), M3(), hJr = new Map(), pJr = new Set();
    }
  }),
  K_i,
  JFg = W({
    "moduleMetadata.js"() {
      "use strict";

      I(), RW(), JFc(), Xle(), K_i = () => ({
        name: "ModuleMetadata",
        setup(e) {
          e.on("beforeEnvelope", t => {
            WRe(t, (n, i) => {
              if (i === "event") {
                const r = Array.isArray(n) ? n[1] : void 0;
                r && (QFc(r), n[1] = r);
              }
            });
          }), e.on("applyFrameMetadata", t => {
            if (t.type) return;
            const n = e.getOptions().stackParser;
            ZFc(n, t);
          });
        }
      });
    }
  });
function e3g(e) {
  const t = {};
  let n = 0;
  for (; n < e.length;) {
    const i = e.indexOf("=", n);
    if (i === -1) break;
    let r = e.indexOf(";", n);
    if (r === -1) r = e.length;else if (r < i) {
      n = e.lastIndexOf(";", i - 1) + 1;
      continue;
    }
    const s = e.slice(n, i).trim();
    if (t[s] === void 0) {
      let o = e.slice(i + 1, r).trim();
      o.charCodeAt(0) === 34 && (o = o.slice(1, -1));
      try {
        t[s] = o.indexOf("%") !== -1 ? decodeURIComponent(o) : o;
      } catch {
        t[s] = o;
      }
    }
    n = r + 1;
  }
  return t;
}
var t3g = W({
  "cookie.js"() {
    "use strict";

    I();
  }
});
function n3g(e) {
  return mJr.map(r => {
    const s = e[r],
      o = Array.isArray(s) ? s.join(";") : s;
    return r === "Forwarded" ? i3g(o) : o?.split(",").map(a => a.trim());
  }).reduce((r, s) => s ? r.concat(s) : r, []).find(r => r !== null && r3g(r)) || null;
}
function i3g(e) {
  if (!e) return null;
  for (const t of e.split(";")) if (t.startsWith("for=")) return t.slice(4);
  return null;
}
function r3g(e) {
  return /(?:^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}$)|(?:^(?:(?:[a-fA-F\d]{1,4}:){7}(?:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,2}|:)|(?:[a-fA-F\d]{1,4}:){4}(?:(?::[a-fA-F\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,3}|:)|(?:[a-fA-F\d]{1,4}:){3}(?:(?::[a-fA-F\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,4}|:)|(?:[a-fA-F\d]{1,4}:){2}(?:(?::[a-fA-F\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,5}|:)|(?:[a-fA-F\d]{1,4}:){1}(?:(?::[a-fA-F\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,6}|:)|(?::(?:(?::[a-fA-F\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,7}|:)))(?:%[0-9a-zA-Z]{1,})?$)/.test(e);
}
var mJr,
  s3g = W({
    "getIpAddress.js"() {
      "use strict";

      I(), mJr = ["X-Client-IP", "X-Forwarded-For", "Fly-Client-IP", "CF-Connecting-IP", "Fastly-Client-Ip", "True-Client-Ip", "X-Real-IP", "X-Cluster-Client-IP", "X-Forwarded", "Forwarded-For", "Forwarded", "X-Vercel-Forwarded-For"];
    }
  });
function o3g(e, t, n, i) {
  if (e.request = {
    ...e.request,
    ...a3g(t, i)
  }, i.ip) {
    const r = t.headers && n3g(t.headers) || n.ipAddress;
    r && (e.user = {
      ...e.user,
      ip_address: r
    });
  }
}
function a3g(e, t) {
  const n = {},
    i = {
      ...e.headers
    };
  if (t.headers && (n.headers = i, t.cookies || delete i.cookie, t.ip || mJr.forEach(r => {
    delete i[r];
  })), n.method = e.method, t.url && (n.url = e.url), t.cookies) {
    const r = e.cookies || (i?.cookie ? e3g(i.cookie) : void 0);
    n.cookies = r || {};
  }
  return t.query_string && (n.query_string = e.query_string), t.data && (n.data = e.data), n;
}
var e3c,
  t3c,
  n3c,
  i3c,
  c3g = W({
    "requestdata.js"() {
      "use strict";

      I(), RW(), t3g(), s3g(), e3c = {
        cookies: !0,
        data: !0,
        headers: !0,
        query_string: !0,
        url: !0
      }, t3c = "RequestData", n3c = (e = {}) => {
        const t = {
          ...e3c,
          ...e.include
        };
        return {
          name: t3c,
          processEvent(n, i, r) {
            const {
                sdkProcessingMetadata: s = {}
              } = n,
              {
                normalizedRequest: o,
                ipAddress: a
              } = s,
              c = {
                ...t,
                ip: t.ip ?? r.getOptions().sendDefaultPii
              };
            return o && o3g(n, o, {
              ipAddress: a
            }, c), n;
          }
        };
      }, i3c = n3c;
    }
  });
function KOt(e) {
  const t = "console";
  N5e(t, e), O5e(t, l3g);
}
function l3g() {
  "console" in Og && EOt.forEach(function (e) {
    e in Og.console && dA(Og.console, e, function (t) {
      return IOt[e] = t, function (...n) {
        const i = IOt[e];
        if (Y_i) {
          i?.apply(Og.console, n);
          return;
        }
        const r = {
          args: n,
          level: e
        };
        Y_i = !0;
        try {
          Wle("console", r);
        } finally {
          Y_i = !1;
        }
        i?.apply(Og.console, n);
      };
    });
  });
}
var Y_i,
  X_i = W({
    "console.js"() {
      "use strict";

      I(), tw(), pV(), M3(), Cfn(), Y_i = !1;
    }
  });
function YOt(e) {
  return e === "warn" ? "warning" : ["fatal", "error", "warning", "log", "info", "debug"].includes(e) ? e : "log";
}
var gJr = W({
  "severity.js"() {
    "use strict";

    I();
  }
});
function u3g(e, t, n) {
  const i = {
    level: YOt(t),
    extra: {
      arguments: e
    }
  };
  f5(r => {
    if (r.addEventProcessor(a => (a.logger = "console", IW(a, {
      handled: n,
      type: "auto.core.capture_console"
    }), a)), t === "assert") {
      if (!e[0]) {
        const a = `Assertion failed: ${fKe(e.slice(1), " ") || "console.assert"}`;
        r.setExtra("arguments", e.slice(1)), Efe(a, i);
      }
      return;
    }
    const s = e.find(a => a instanceof Error);
    if (s) {
      Jm(s, i);
      return;
    }
    const o = fKe(e, " ");
    Efe(o, i);
  });
}
var r3c,
  s3c,
  Z_i,
  d3g = W({
    "captureconsole.js"() {
      "use strict";

      I(), UT(), QJ(), X_i(), RW(), tw(), Mre(), gJr(), BRe(), M3(), r3c = "CaptureConsole", s3c = (e = {}) => {
        const t = e.levels || EOt,
          n = e.handled ?? !0;
        return {
          name: r3c,
          setup(i) {
            "console" in Og && KOt(({
              args: r,
              level: s
            }) => {
              Gu() !== i || !t.includes(s) || u3g(r, s, n);
            });
          }
        };
      }, Z_i = s3c;
    }
  });
function h3g(e, t) {
  return t ? !!(p3g(e, t) || m3g(e, t)) : !1;
}
function p3g(e, t) {
  const n = e.message,
    i = t.message;
  return !(!n && !i || n && !i || !n && i || n !== i || !a3c(e, t) || !o3c(e, t));
}
function m3g(e, t) {
  const n = c3c(t),
    i = c3c(e);
  return !(!n || !i || n.type !== i.type || n.value !== i.value || !a3c(e, t) || !o3c(e, t));
}
function o3c(e, t) {
  let n = t_i(e),
    i = t_i(t);
  if (!n && !i) return !0;
  if (n && !i || !n && i || (n = n, i = i, i.length !== n.length)) return !1;
  for (let r = 0; r < i.length; r++) {
    const s = i[r],
      o = n[r];
    if (s.filename !== o.filename || s.lineno !== o.lineno || s.colno !== o.colno || s.function !== o.function) return !1;
  }
  return !0;
}
function a3c(e, t) {
  let n = e.fingerprint,
    i = t.fingerprint;
  if (!n && !i) return !0;
  if (n && !i || !n && i) return !1;
  n = n, i = i;
  try {
    return n.join("") === i.join("");
  } catch {
    return !1;
  }
}
function c3c(e) {
  return e.exception?.values?.[0];
}
var l3c,
  u3c,
  Mmt,
  g3g = W({
    "dedupe.js"() {
      "use strict";

      I(), EE(), RW(), tw(), hmt(), l3c = "Dedupe", u3c = () => {
        let e;
        return {
          name: l3c,
          processEvent(t) {
            if (t.type) return t;
            try {
              if (h3g(t, e)) return np && Jr.warn("Event dropped due to being a duplicate of previously captured event."), null;
            } catch {}
            return e = t;
          }
        };
      }, Mmt = u3c;
    }
  });
function f3g(e, t = {}, n, i, r) {
  if (!t.originalException || !CCe(t.originalException)) return e;
  const s = t.originalException.name || t.originalException.constructor.name,
    o = d3c(t.originalException, i, r);
  if (o) {
    const a = {
        ...e.contexts
      },
      c = gV(o, n);
    return aY(c) && (EW(c, "__sentry_skip_normalization__", !0), a[s] = c), {
      ...e,
      contexts: a
    };
  }
  return e;
}
function d3c(e, t, n) {
  try {
    const i = ["name", "message", "stack", "line", "column", "fileName", "lineNumber", "columnNumber", "toJSON"],
      r = {};
    for (const s of Object.keys(e)) {
      if (i.indexOf(s) !== -1) continue;
      const o = e[s];
      r[s] = CCe(o) || typeof o == "string" ? n ? MOt(`${o}`, n) : `${o}` : o;
    }
    if (t && e.cause !== void 0) if (CCe(e.cause)) {
      const s = e.cause.name || e.cause.constructor.name;
      r.cause = {
        [s]: d3c(e.cause, !1, n)
      };
    } else r.cause = e.cause;
    if (typeof e.toJSON == "function") {
      const s = e.toJSON();
      for (const o of Object.keys(s)) {
        const a = s[o];
        r[o] = CCe(a) ? a.toString() : a;
      }
    }
    return r;
  } catch (i) {
    np && Jr.error("Unable to extract extra data from the Error object:", i);
  }
  return null;
}
var h3c,
  p3c,
  Q_i,
  v3g = W({
    "extraerrordata.js"() {
      "use strict";

      I(), EE(), RW(), tw(), g5(), kmt(), pV(), BRe(), h3c = "ExtraErrorData", p3c = (e = {}) => {
        const {
          depth: t = 3,
          captureErrorCause: n = !0
        } = e;
        return {
          name: h3c,
          processEvent(i, r, s) {
            const {
              maxValueLength: o
            } = s.getOptions();
            return f3g(i, r, t, n, o);
          }
        };
      }, Q_i = p3c;
    }
  });
function m3c(e, t) {
  let n = 0;
  for (let i = e.length - 1; i >= 0; i--) {
    const r = e[i];
    r === "." ? e.splice(i, 1) : r === ".." ? (e.splice(i, 1), n++) : n && (e.splice(i, 1), n--);
  }
  if (t) for (; n--; n) e.unshift("..");
  return e;
}
function g3c(e) {
  const t = e.length > 1024 ? `<truncated>${e.slice(-1024)}` : e,
    n = S3c.exec(t);
  return n ? n.slice(1) : [];
}
function fJr(...e) {
  let t = "",
    n = !1;
  for (let i = e.length - 1; i >= -1 && !n; i--) {
    const r = i >= 0 ? e[i] : "/";
    r && (t = `${r}/${t}`, n = r.charAt(0) === "/");
  }
  return t = m3c(t.split("/").filter(i => !!i), !n).join("/"), (n ? "/" : "") + t || ".";
}
function f3c(e) {
  let t = 0;
  for (; t < e.length && e[t] === ""; t++);
  let n = e.length - 1;
  for (; n >= 0 && e[n] === ""; n--);
  return t > n ? [] : e.slice(t, n - t + 1);
}
function v3c(e, t) {
  e = fJr(e).slice(1), t = fJr(t).slice(1);
  const n = f3c(e.split("/")),
    i = f3c(t.split("/")),
    r = Math.min(n.length, i.length);
  let s = r;
  for (let a = 0; a < r; a++) if (n[a] !== i[a]) {
    s = a;
    break;
  }
  let o = [];
  for (let a = s; a < n.length; a++) o.push("..");
  return o = o.concat(i.slice(s)), o.join("/");
}
function _3c(e) {
  const t = b3c(e),
    n = e.slice(-1) === "/";
  let i = m3c(e.split("/").filter(r => !!r), !t).join("/");
  return !i && !t && (i = "."), i && n && (i += "/"), (t ? "/" : "") + i;
}
function b3c(e) {
  return e.charAt(0) === "/";
}
function _3g(...e) {
  return _3c(e.join("/"));
}
function b3g(e) {
  const t = g3c(e),
    n = t[0] || "";
  let i = t[1];
  return !n && !i ? "." : (i && (i = i.slice(0, i.length - 1)), n + i);
}
function y3c(e, t) {
  let n = g3c(e)[2] || "";
  return t && n.slice(t.length * -1) === t && (n = n.slice(0, n.length - t.length)), n;
}
var S3c,
  k3c = W({
    "path.js"() {
      "use strict";

      I(), S3c = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;
    }
  });
function y3g({
  isBrowser: e,
  root: t,
  prefix: n
}) {
  return i => {
    if (!i.filename) return i;
    const r = /^[a-zA-Z]:\\/.test(i.filename) || i.filename.includes("\\") && !i.filename.includes("/"),
      s = /^\//.test(i.filename);
    if (e) {
      if (t) {
        const o = i.filename;
        o.indexOf(t) === 0 && (i.filename = o.replace(t, n));
      }
    } else if (r || s) {
      const o = r ? i.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : i.filename,
        a = t ? v3c(t, o) : y3c(o);
      i.filename = `${n}${a}`;
    }
    return i;
  };
}
var w3c,
  vJr,
  S3g = W({
    "rewriteframes.js"() {
      "use strict";

      I(), RW(), k3c(), M3(), w3c = "RewriteFrames", vJr = (e = {}) => {
        const t = e.root,
          n = e.prefix || "app:///",
          i = "window" in Og && !!Og.window,
          r = e.iteratee || y3g({
            isBrowser: i,
            root: t,
            prefix: n
          });
        function s(a) {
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
            frames: a?.frames?.map(c => r(c))
          };
        }
        return {
          name: w3c,
          processEvent(a) {
            let c = a;
            return a.exception && Array.isArray(a.exception.values) && (c = s(c)), c;
          }
        };
      };
    }
  });
function J_i(e) {
  try {
    e.__SENTRY_INSTRUMENTED__ = !0;
  } catch {}
}
function ebi(e) {
  try {
    return e.__SENTRY_INSTRUMENTED__;
  } catch {
    return !1;
  }
}
function k3g(e, t = {}) {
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
function w3g(e, t) {
  if (t === "" || t === "*") return "select(*)";
  if (e === "select") return `select(${t})`;
  if (e === "or" || e.endsWith(".or")) return `${e}${t}`;
  const [n, ...i] = t.split(".");
  let r;
  return n?.startsWith("fts") ? r = "textSearch" : n?.startsWith("plfts") ? r = "textSearch[plain]" : n?.startsWith("phfts") ? r = "textSearch[phrase]" : n?.startsWith("wfts") ? r = "textSearch[websearch]" : r = n && I3c[n] || "filter", `${r}(${e}, ${i.join(".")})`;
}
function C3c(e, t = !1) {
  return new Proxy(e, {
    apply(n, i, r) {
      return B5e({
        name: `auth ${t ? "(admin) " : ""}${e.name}`,
        attributes: {
          [VC]: "auto.db.supabase",
          [r1]: "db",
          "db.system": "postgresql",
          "db.operation": `auth.${t ? "admin." : ""}${e.name}`
        }
      }, s => Reflect.apply(n, i, r).then(o => (o && typeof o == "object" && "error" in o && o.error ? (s.setStatus({
        code: A0
      }), Jm(o.error, {
        mechanism: {
          handled: !1,
          type: "auto.db.supabase.auth"
        }
      })) : s.setStatus({
        code: Nfn
      }), s.end(), o)).catch(o => {
        throw s.setStatus({
          code: A0
        }), s.end(), Jm(o, {
          mechanism: {
            handled: !1,
            type: "auto.db.supabase.auth"
          }
        }), o;
      }).then(...r));
    }
  });
}
function C3g(e) {
  const t = e.auth;
  if (!(!t || ebi(e.auth))) {
    for (const n of T3c) {
      const i = t[n];
      i && typeof e.auth[n] == "function" && (e.auth[n] = C3c(i));
    }
    for (const n of E3c) {
      const i = t.admin[n];
      i && typeof e.auth.admin[n] == "function" && (e.auth.admin[n] = C3c(i, !0));
    }
    J_i(e.auth);
  }
}
function T3g(e) {
  ebi(e.prototype.from) || (e.prototype.from = new Proxy(e.prototype.from, {
    apply(t, n, i) {
      const r = Reflect.apply(t, n, i),
        s = r.constructor;
      return I3g(s), r;
    }
  }), J_i(e.prototype.from));
}
function E3g(e) {
  ebi(e.prototype.then) || (e.prototype.then = new Proxy(e.prototype.then, {
    apply(t, n, i) {
      const r = _Jr,
        s = n,
        o = k3g(s.method, s.headers);
      if (!r.includes(o) || !s?.url?.pathname || typeof s.url.pathname != "string") return Reflect.apply(t, n, i);
      const a = s.url.pathname.split("/"),
        c = a.length > 0 ? a[a.length - 1] : "",
        l = [];
      for (const [g, f] of s.url.searchParams.entries()) l.push(w3g(g, f));
      const u = Object.create(null);
      if (aY(s.body)) for (const [g, f] of Object.entries(s.body)) u[g] = f;
      const h = `${o === "select" ? "" : `${o}${u ? "(...) " : ""}`}${l.join(" ")} from(${c})`,
        p = {
          "db.table": c,
          "db.schema": s.schema,
          "db.url": s.url.origin,
          "db.sdk": s.headers["X-Client-Info"],
          "db.system": "postgresql",
          "db.operation": o,
          [VC]: "auto.db.supabase",
          [r1]: "db"
        };
      return l.length && (p["db.query"] = l), Object.keys(u).length && (p["db.body"] = u), B5e({
        name: h,
        attributes: p
      }, g => Reflect.apply(t, n, []).then(f => {
        if (g && (f && typeof f == "object" && "status" in f && bmt(g, f.status || 500), g.end()), f.error) {
          const y = new Error(f.error.message);
          f.error.code && (y.code = f.error.code), f.error.details && (y.details = f.error.details);
          const w = {};
          l.length && (w.query = l), Object.keys(u).length && (w.body = u), Jm(y, E => (E.addEventProcessor(x => (IW(x, {
            handled: !1,
            type: "auto.db.supabase.postgres"
          }), x)), E.setContext("supabase", w), E));
        }
        const v = {
            type: "supabase",
            category: `db.${o}`,
            message: h
          },
          b = {};
        return l.length && (b.query = l), Object.keys(u).length && (b.body = u), Object.keys(b).length && (v.data = b), v5(v), f;
      }, f => {
        throw g && (bmt(g, 500), g.end()), f;
      }).then(...i));
    }
  }), J_i(e.prototype.then));
}
function I3g(e) {
  for (const t of _Jr) ebi(e.prototype[t]) || (e.prototype[t] = new Proxy(e.prototype[t], {
    apply(n, i, r) {
      const s = Reflect.apply(n, i, r),
        o = s.constructor;
      return np && Jr.log(`Instrumenting ${t} operation's PostgRESTFilterBuilder`), E3g(o), s;
    }
  }), J_i(e.prototype[t]));
}
var T3c,
  E3c,
  I3c,
  _Jr,
  nvn,
  x3c,
  A3c,
  tbi,
  x3g = W({
    "supabase.js"() {
      "use strict";

      I(), lJr(), EE(), QJ(), RW(), g6(), AW(), tw(), g5(), Mre(), T3c = ["reauthenticate", "signInAnonymously", "signInWithOAuth", "signInWithIdToken", "signInWithOtp", "signInWithPassword", "signInWithSSO", "signOut", "signUp", "verifyOtp"], E3c = ["createUser", "deleteUser", "listUsers", "getUserById", "updateUserById", "inviteUserByEmail"], I3c = {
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
      }, _Jr = ["select", "insert", "upsert", "update", "delete"], nvn = e => {
        if (!e) {
          np && Jr.warn("Supabase integration was not installed because no Supabase client was provided.");
          return;
        }
        const t = e.constructor === Function ? e : e.constructor;
        T3g(t), C3g(e);
      }, x3c = "Supabase", A3c = e => ({
        setupOnce() {
          nvn(e);
        },
        name: x3c
      }), tbi = e => A3c(e.supabaseClient);
    }
  });
function A3g(e) {
  return CCe(e) && e.name === "ZodError" && Array.isArray(e.issues);
}
function R3g(e) {
  return {
    ...e,
    path: "path" in e && Array.isArray(e.path) ? e.path.join(".") : void 0,
    keys: "keys" in e ? JSON.stringify(e.keys) : void 0,
    unionErrors: "unionErrors" in e ? JSON.stringify(e.unionErrors) : void 0
  };
}
function M3g(e) {
  return e.map(t => typeof t == "number" ? "<array>" : t).join(".");
}
function D3g(e) {
  const t = new Set();
  for (const i of e.issues) {
    const r = M3g(i.path);
    r.length > 0 && t.add(r);
  }
  const n = Array.from(t);
  if (n.length === 0) {
    let i = "variable";
    if (e.issues.length > 0) {
      const r = e.issues[0];
      r !== void 0 && "expected" in r && typeof r.expected == "string" && (i = r.expected);
    }
    return `Failed to validate ${i}`;
  }
  return `Failed to validate keys: ${MOt(n.join(", "), 100)}`;
}
function P3g(e, t = !1, n, i) {
  if (!n.exception?.values || !i.originalException || !A3g(i.originalException) || i.originalException.issues.length === 0) return n;
  try {
    const s = (t ? i.originalException.issues : i.originalException.issues.slice(0, e)).map(R3g);
    return t && (Array.isArray(i.attachments) || (i.attachments = []), i.attachments.push({
      filename: "zod_issues.json",
      data: JSON.stringify({
        issues: s
      })
    })), {
      ...n,
      exception: {
        ...n.exception,
        values: [{
          ...n.exception.values[0],
          value: D3g(i.originalException)
        }, ...n.exception.values.slice(1)]
      },
      extra: {
        ...n.extra,
        "zoderror.issues": s.slice(0, e)
      }
    };
  } catch (r) {
    return {
      ...n,
      extra: {
        ...n.extra,
        "zoderrors sentry integration parse error": {
          message: "an exception was thrown while processing ZodError within applyZodErrorsToEvent()",
          error: r instanceof Error ? `${r.name}: ${r.message}
${r.stack}` : "unknown"
        }
      }
    };
  }
}
var R3c,
  M3c,
  D3c,
  nbi,
  L3g = W({
    "zoderrors.js"() {
      "use strict";

      I(), RW(), g5(), BRe(), R3c = 10, M3c = "ZodErrors", D3c = (e = {}) => {
        const t = e.limit ?? R3c;
        return {
          name: M3c,
          processEvent(n, i) {
            return P3g(t, e.saveZodIssuesAsAttachment, n, i);
          }
        };
      }, nbi = D3c;
    }
  });
function N3g(e) {
  const t = t_i(e);
  if (t) return t.filter(n => !!n.filename && (n.lineno ?? n.colno) != null).map(n => n.module_metadata ? Object.keys(n.module_metadata).filter(i => i.startsWith(bJr)).map(i => i.slice(bJr.length)) : []);
}
var ibi,
  bJr,
  O3g = W({
    "third-party-errors-filter.js"() {
      "use strict";

      I(), RW(), JFc(), Xle(), hmt(), ibi = e => ({
        name: "ThirdPartyErrorsFilter",
        setup(t) {
          t.on("beforeEnvelope", n => {
            WRe(n, (i, r) => {
              if (r === "event") {
                const s = Array.isArray(i) ? i[1] : void 0;
                s && (QFc(s), i[1] = s);
              }
            });
          }), t.on("applyFrameMetadata", n => {
            if (n.type) return;
            const i = t.getOptions().stackParser;
            ZFc(i, n);
          });
        },
        processEvent(t) {
          const n = N3g(t);
          if (n) {
            const i = e.behaviour === "drop-error-if-contains-third-party-frames" || e.behaviour === "apply-tag-if-contains-third-party-frames" ? "some" : "every";
            if (n[i](s => !s.some(o => e.filterKeys.includes(o)))) {
              if (e.behaviour === "drop-error-if-contains-third-party-frames" || e.behaviour === "drop-error-if-exclusively-contains-third-party-frames") return null;
              t.tags = {
                ...t.tags,
                third_party_code: !0
              };
            }
          }
          return t;
        }
      }), bJr = "_sentryBundlerPluginAppKey:";
    }
  });
function F3g(e, t) {
  const n = {
    category: "console",
    data: {
      arguments: t,
      logger: "console"
    },
    level: YOt(e),
    message: P3c(t)
  };
  if (e === "assert") if (t[0] === !1) {
    const i = t.slice(1);
    n.message = i.length > 0 ? `Assertion failed: ${P3c(i)}` : "Assertion failed", n.data.arguments = i;
  } else return;
  v5(n, {
    input: t,
    level: e
  });
}
function P3c(e) {
  return "util" in Og && typeof Og.util.format == "function" ? Og.util.format(...e) : fKe(e, " ");
}
var L3c,
  N3c,
  B3g = W({
    "console.js"() {
      "use strict";

      I(), lJr(), UT(), X_i(), RW(), tw(), gJr(), BRe(), M3(), L3c = "Console", N3c = (e = {}) => {
        const t = new Set(e.levels || EOt);
        return {
          name: L3c,
          setup(n) {
            KOt(({
              args: i,
              level: r
            }) => {
              Gu() !== n || !t.has(r) || F3g(r, i);
            });
          }
        };
      };
    }
  });
function Dmt(e) {
  const n = tv().getScopeData().contexts.flags,
    i = n ? n.values : [];
  return i.length && (e.contexts === void 0 && (e.contexts = {}), e.contexts.flags = {
    values: [...i]
  }), e;
}
function IKe(e, t, n = yJr) {
  const i = tv().getScopeData().contexts;
  i.flags || (i.flags = {
    values: []
  });
  const r = i.flags.values;
  U3g(r, e, t, n);
}
function U3g(e, t, n, i) {
  if (typeof n != "boolean") return;
  if (e.length > i) {
    np && Jr.error(`[Feature Flags] insertToFlagBuffer called on a buffer larger than maxSize=${i}`);
    return;
  }
  const r = e.findIndex(s => s.flag === t);
  r !== -1 && e.splice(r, 1), e.length === i && e.shift(), e.push({
    flag: t,
    result: n
  });
}
function xKe(e, t, n = SJr) {
  if (typeof t != "boolean") return;
  const i = bM();
  if (!i) return;
  const r = nv(i).data;
  if (`${ivn}${e}` in r) {
    i.setAttribute(`${ivn}${e}`, t);
    return;
  }
  Object.keys(r).filter(o => o.startsWith(ivn)).length < n && i.setAttribute(`${ivn}${e}`, t);
}
var yJr,
  SJr,
  ivn,
  kJr = W({
    "featureFlags.js"() {
      "use strict";

      I(), UT(), EE(), tw(), xW(), yJr = 100, SJr = 10, ivn = "flag.evaluation.";
    }
  }),
  rbi,
  $3g = W({
    "featureFlagsIntegration.js"() {
      "use strict";

      I(), RW(), kJr(), rbi = () => ({
        name: "FeatureFlags",
        processEvent(e, t, n) {
          return Dmt(e);
        },
        addFeatureFlag(e, t) {
          IKe(e, t), xKe(e, t);
        }
      });
    }
  });
function O3c(e) {
  return function (...t) {
    const n = t[0],
      i = e.apply(this, t);
    return typeof n == "string" && typeof i == "boolean" && (IKe(n, i), xKe(n, i)), i;
  };
}
var wJr,
  F3c = W({
    "growthbook.js"() {
      "use strict";

      I(), RW(), kJr(), pV(), wJr = ({
        growthbookClass: e
      }) => ({
        name: "GrowthBook",
        setupOnce() {
          const t = e.prototype;
          typeof t.isOn == "function" && dA(t, "isOn", O3c), typeof t.getFeatureValue == "function" && dA(t, "getFeatureValue", O3c);
        },
        processEvent(t, n, i) {
          return Dmt(t);
        }
      });
    }
  }),
  H3g = W({
    "index.js"() {
      "use strict";

      I(), $3g(), F3c();
    }
  });
function B3c(e) {
  return !!e && typeof e._profiler < "u" && typeof e._profiler.start == "function" && typeof e._profiler.stop == "function";
}
function W3g() {
  const e = Gu();
  if (!e) {
    np && Jr.warn("No Sentry client available, profiling is not started");
    return;
  }
  const t = e.getIntegrationByName("ProfilingIntegration");
  if (!t) {
    np && Jr.warn("ProfilingIntegration is not available");
    return;
  }
  if (!B3c(t)) {
    np && Jr.warn("Profiler is not available on profiling integration.");
    return;
  }
  t._profiler.start();
}
function G3g() {
  const e = Gu();
  if (!e) {
    np && Jr.warn("No Sentry client available, profiling is not started");
    return;
  }
  const t = e.getIntegrationByName("ProfilingIntegration");
  if (!t) {
    np && Jr.warn("ProfilingIntegration is not available");
    return;
  }
  if (!B3c(t)) {
    np && Jr.warn("Profiler is not available on profiling integration.");
    return;
  }
  t._profiler.stop();
}
var U3c,
  j3g = W({
    "profiling.js"() {
      "use strict";

      I(), UT(), EE(), tw(), U3c = {
        startProfiler: W3g,
        stopProfiler: G3g
      };
    }
  });
function CJr(e, t, n, i, r) {
  if (!e.fetchData) return;
  const {
      method: s,
      url: o
    } = e.fetchData,
    a = i$() && t(o);
  if (e.endTimestamp && a) {
    const g = e.fetchData.__span;
    if (!g) return;
    const f = i[g];
    f && (z3g(f, e), V3g(f, e, r), delete i[g]);
    return;
  }
  const {
      spanOrigin: c = "auto.http.browser",
      propagateTraceparent: l = !1
    } = typeof r == "object" ? r : {
      spanOrigin: r
    },
    u = !!bM(),
    h = a && u ? xCe(Y3g(o, s, c)) : new Tfe();
  if (e.fetchData.__span = h.spanContext().spanId, i[h.spanContext().spanId] = h, n(e.fetchData.url)) {
    const g = e.args[0],
      f = e.args[1] || {},
      v = q3g(g, f, i$() && u ? h : void 0, l);
    v && (e.args[1] = f, f.headers = v);
  }
  const p = Gu();
  if (p) {
    const g = {
      input: e.args,
      response: e.response,
      startTimestamp: e.startTimestamp,
      endTimestamp: e.endTimestamp
    };
    p.emit("beforeOutgoingRequestSpan", h, g);
  }
  return h;
}
function V3g(e, t, n) {
  (typeof n == "object" && n !== null ? n.onRequestSpanEnd : void 0)?.(e, {
    headers: t.response?.headers,
    error: t.error
  });
}
function q3g(e, t, n, i) {
  const r = Amt({
      span: n,
      propagateTraceparent: i
    }),
    s = r["sentry-trace"],
    o = r.baggage,
    a = r.traceparent;
  if (!s) return;
  const c = t.headers || (N2c(e) ? e.headers : void 0);
  if (c) {
    if (K3g(c)) {
      const l = new Headers(c);
      if (l.get("sentry-trace") || l.set("sentry-trace", s), i && a && !l.get("traceparent") && l.set("traceparent", a), o) {
        const u = l.get("baggage");
        u ? sbi(u) || l.set("baggage", `${u},${o}`) : l.set("baggage", o);
      }
      return l;
    } else if (Array.isArray(c)) {
      const l = [...c];
      c.find(h => h[0] === "sentry-trace") || l.push(["sentry-trace", s]), i && a && !c.find(h => h[0] === "traceparent") && l.push(["traceparent", a]);
      const u = c.find(h => h[0] === "baggage" && sbi(h[1]));
      return o && !u && l.push(["baggage", o]), l;
    } else {
      const l = "sentry-trace" in c ? c["sentry-trace"] : void 0,
        u = "traceparent" in c ? c.traceparent : void 0,
        h = "baggage" in c ? c.baggage : void 0,
        p = h ? Array.isArray(h) ? [...h] : [h] : [],
        g = h && (Array.isArray(h) ? h.find(v => sbi(v)) : sbi(h));
      o && !g && p.push(o);
      const f = {
        ...c,
        "sentry-trace": l ?? s,
        baggage: p.length > 0 ? p.join(",") : void 0
      };
      return i && a && !u && (f.traceparent = a), f;
    }
  } else return {
    ...r
  };
}
function z3g(e, t) {
  if (t.response) {
    bmt(e, t.response.status);
    const n = t.response?.headers?.get("content-length");
    if (n) {
      const i = parseInt(n);
      i > 0 && e.setAttribute("http.response_content_length", i);
    }
  } else t.error && e.setStatus({
    code: A0,
    message: "internal_error"
  });
  e.end();
}
function sbi(e) {
  return e.split(",").some(t => t.trim().startsWith(Bfn));
}
function K3g(e) {
  return typeof Headers < "u" && FRe(e, Headers);
}
function Y3g(e, t, n) {
  const i = VOt(e);
  return {
    name: i ? `${t} ${rJr(i)}` : t,
    attributes: X3g(e, i, t, n)
  };
}
function X3g(e, t, n, i) {
  const r = {
    url: e,
    type: "fetch",
    "http.method": n,
    [VC]: i,
    [r1]: "http.client"
  };
  return t && (jOt(t) || (r["http.url"] = t.href, r["server.address"] = t.host), t.search && (r["http.query"] = t.search), t.hash && (r["http.fragment"] = t.hash)), r;
}
var Z3g = W({
  "fetch.js"() {
    "use strict";

    I(), UT(), g6(), AW(), E_i(), OOt(), FOt(), g5(), xW(), aJr(), W_i();
  }
});
function Q3g(e) {
  typeof e == "object" && e !== null && "ok" in e && !e.ok && "error" in e && Jm(e.error, TJr);
}
function J3g(e = {}) {
  return async function (t) {
    const {
        path: n,
        type: i,
        next: r,
        rawInput: s,
        getRawInput: o
      } = t,
      c = Gu()?.getOptions(),
      l = {
        procedure_path: n,
        procedure_type: i
      };
    if (EW(l, "__sentry_override_normalization_depth__", 1 + (c?.normalizeDepth ?? 5)), (e.attachRpcInput !== void 0 ? e.attachRpcInput : c?.sendDefaultPii) && (s !== void 0 && (l.input = gV(s)), o !== void 0 && typeof o == "function")) try {
      const u = await o();
      l.input = gV(u);
    } catch {}
    return LOt(u => (u.setContext("trpc", l), ICe({
      name: `trpc/${n}`,
      op: "rpc.server",
      attributes: {
        [JL]: "route",
        [VC]: "auto.rpc.trpc"
      },
      forceTransaction: !!e.forceTransaction
    }, async h => {
      try {
        const p = await r();
        return Q3g(p), h.end(), p;
      } catch (p) {
        throw Jm(p, TJr), h.end(), p;
      }
    })));
  };
}
var TJr,
  eBg = W({
    "trpc.js"() {
      "use strict";

      I(), UT(), QJ(), g6(), AW(), kmt(), pV(), TJr = {
        mechanism: {
          handled: !1,
          type: "auto.rpc.trpc.middleware"
        }
      };
    }
  });
function Pmt(e, t, n) {
  try {
    if (!Gu()) return;
    const r = bM();
    r?.isRecording() && r.setStatus({
      code: A0,
      message: "internal_error"
    }), Jm(e, {
      mechanism: {
        type: "auto.ai.mcp_server",
        handled: !1,
        data: {
          error_type: t || "handler_execution",
          ...n
        }
      }
    });
  } catch {}
}
var $3c = W({
  "errorCapture.js"() {
    "use strict";

    I(), UT(), QJ(), AW(), xW();
  }
});
function EJr(e, t) {
  dA(e, t, n => function (i, ...r) {
    const s = r[r.length - 1];
    if (typeof s != "function") return n.call(this, i, ...r);
    const o = tBg(s, t, i);
    return n.call(this, i, ...r.slice(0, -1), o);
  });
}