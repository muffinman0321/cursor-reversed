function t2o(t, e, n, i, r, s, o, a) {
  if (s.length >= n + 1) return s;
  let l = [...s];
  if (Gje(i[r], Error)) {
    Lld(o, a);
    const c = t(e, i[r]),
      u = l.length;
    Old(c, r, u, a), l = t2o(t, e, n, i[r], r, [c, ...l], c, u);
  }
  return Array.isArray(i.errors) && i.errors.forEach((c, u) => {
    if (Gje(c, Error)) {
      Lld(o, a);
      const d = t(e, c),
        h = l.length;
      Old(d, `errors[${u}]`, h, a), l = t2o(t, e, n, c, r, [d, ...l], d, h);
    }
  }), l;
}
function Lld(t, e) {
  t.mechanism = {
    handled: !0,
    type: "auto.core.linked_errors",
    ...t.mechanism,
    ...(t.type === "AggregateError" && {
      is_exception_group: !0
    }),
    exception_id: e
  };
}
function Old(t, e, n, i) {
  t.mechanism = {
    handled: !0,
    ...t.mechanism,
    type: "chained",
    source: e,
    exception_id: n,
    parent_id: i
  };
}
var Fld = L({
    "aggregate-errors.js"() {
      "use strict";

      E(), Cj();
    }
  }),
  Bld,
  Uld,
  jld,
  $ld,
  Hld,
  TGy = L({
    "linkederrors.js"() {
      "use strict";

      E(), sZ(), Fld(), jRo(), Bld = "cause", Uld = 5, jld = "LinkedErrors", $ld = (t = {}) => {
        const e = t.limit || Uld,
          n = t.key || Bld;
        return {
          name: jld,
          preprocessEvent(i, r, s) {
            const o = s.getOptions();
            M_r(URo, o.stackParser, n, e, i, r);
          }
        };
      }, Hld = $ld;
    }
  });
function EGy(t) {
  if (t_._sentryModuleMetadata) for (const e of Object.keys(t_._sentryModuleMetadata)) {
    const n = t_._sentryModuleMetadata[e];
    if (i2o.has(e)) continue;
    i2o.add(e);
    const i = t(e);
    for (const r of i.reverse()) if (r.filename) {
      n2o.set(r.filename, n);
      break;
    }
  }
}
function IGy(t, e) {
  return EGy(t), n2o.get(e);
}
function Wld(t, e) {
  e.exception?.values?.forEach(n => {
    n.stacktrace?.frames?.forEach(i => {
      if (!i.filename || i.module_metadata) return;
      const r = IGy(t, i.filename);
      r && (i.module_metadata = r);
    });
  });
}
function Gld(t) {
  t.exception?.values?.forEach(e => {
    e.stacktrace?.frames?.forEach(n => {
      delete n.module_metadata;
    });
  });
}
var n2o,
  i2o,
  qld = L({
    "metadata.js"() {
      "use strict";

      E(), m8(), n2o = new Map(), i2o = new Set();
    }
  }),
  D_r,
  xGy = L({
    "moduleMetadata.js"() {
      "use strict";

      E(), sZ(), qld(), Ske(), D_r = () => ({
        name: "ModuleMetadata",
        setup(t) {
          t.on("beforeEnvelope", e => {
            Yje(e, (n, i) => {
              if (i === "event") {
                const r = Array.isArray(n) ? n[1] : void 0;
                r && (Gld(r), n[1] = r);
              }
            });
          }), t.on("applyFrameMetadata", e => {
            if (e.type) return;
            const n = t.getOptions().stackParser;
            Wld(n, e);
          });
        }
      });
    }
  });
function AGy(t) {
  const e = {};
  let n = 0;
  for (; n < t.length;) {
    const i = t.indexOf("=", n);
    if (i === -1) break;
    let r = t.indexOf(";", n);
    if (r === -1) r = t.length;else if (r < i) {
      n = t.lastIndexOf(";", i - 1) + 1;
      continue;
    }
    const s = t.slice(n, i).trim();
    if (e[s] === void 0) {
      let o = t.slice(i + 1, r).trim();
      o.charCodeAt(0) === 34 && (o = o.slice(1, -1));
      try {
        e[s] = o.indexOf("%") !== -1 ? decodeURIComponent(o) : o;
      } catch {
        e[s] = o;
      }
    }
    n = r + 1;
  }
  return e;
}
var RGy = L({
  "cookie.js"() {
    "use strict";

    E();
  }
});
function PGy(t) {
  return r2o.map(r => {
    const s = t[r],
      o = Array.isArray(s) ? s.join(";") : s;
    return r === "Forwarded" ? MGy(o) : o?.split(",").map(a => a.trim());
  }).reduce((r, s) => s ? r.concat(s) : r, []).find(r => r !== null && DGy(r)) || null;
}
function MGy(t) {
  if (!t) return null;
  for (const e of t.split(";")) if (e.startsWith("for=")) return e.slice(4);
  return null;
}
function DGy(t) {
  return /(?:^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}$)|(?:^(?:(?:[a-fA-F\d]{1,4}:){7}(?:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,2}|:)|(?:[a-fA-F\d]{1,4}:){4}(?:(?::[a-fA-F\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,3}|:)|(?:[a-fA-F\d]{1,4}:){3}(?:(?::[a-fA-F\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,4}|:)|(?:[a-fA-F\d]{1,4}:){2}(?:(?::[a-fA-F\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,5}|:)|(?:[a-fA-F\d]{1,4}:){1}(?:(?::[a-fA-F\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,6}|:)|(?::(?:(?::[a-fA-F\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,7}|:)))(?:%[0-9a-zA-Z]{1,})?$)/.test(t);
}
var r2o,
  NGy = L({
    "getIpAddress.js"() {
      "use strict";

      E(), r2o = ["X-Client-IP", "X-Forwarded-For", "Fly-Client-IP", "CF-Connecting-IP", "Fastly-Client-Ip", "True-Client-Ip", "X-Real-IP", "X-Cluster-Client-IP", "X-Forwarded", "Forwarded-For", "Forwarded", "X-Vercel-Forwarded-For"];
    }
  });
function LGy(t, e, n, i) {
  if (t.request = {
    ...t.request,
    ...OGy(e, i)
  }, i.ip) {
    const r = e.headers && PGy(e.headers) || n.ipAddress;
    r && (t.user = {
      ...t.user,
      ip_address: r
    });
  }
}
function OGy(t, e) {
  const n = {},
    i = {
      ...t.headers
    };
  if (e.headers && (n.headers = i, e.cookies || delete i.cookie, e.ip || r2o.forEach(r => {
    delete i[r];
  })), n.method = t.method, e.url && (n.url = t.url), e.cookies) {
    const r = t.cookies || (i?.cookie ? AGy(i.cookie) : void 0);
    n.cookies = r || {};
  }
  return e.query_string && (n.query_string = t.query_string), e.data && (n.data = t.data), n;
}
var zld,
  Vld,
  Kld,
  Yld,
  FGy = L({
    "requestdata.js"() {
      "use strict";

      E(), sZ(), RGy(), NGy(), zld = {
        cookies: !0,
        data: !0,
        headers: !0,
        query_string: !0,
        url: !0
      }, Vld = "RequestData", Kld = (t = {}) => {
        const e = {
          ...zld,
          ...t.include
        };
        return {
          name: Vld,
          processEvent(n, i, r) {
            const {
                sdkProcessingMetadata: s = {}
              } = n,
              {
                normalizedRequest: o,
                ipAddress: a
              } = s,
              l = {
                ...e,
                ip: e.ip ?? r.getOptions().sendDefaultPii
              };
            return o && LGy(n, o, {
              ipAddress: a
            }, l), n;
          }
        };
      }, Yld = Kld;
    }
  });
function spn(t) {
  const e = "console";
  Oet(e, t), Fet(e, BGy);
}
function BGy() {
  "console" in t_ && Fhn.forEach(function (t) {
    t in t_.console && cD(t_.console, t, function (e) {
      return Bhn[t] = e, function (...n) {
        const i = Bhn[t];
        if (N_r) {
          i?.apply(t_.console, n);
          return;
        }
        const r = {
          args: n,
          level: t
        };
        N_r = !0;
        try {
          pke("console", r);
        } finally {
          N_r = !1;
        }
        i?.apply(t_.console, n);
      };
    });
  });
}
var N_r,
  L_r = L({
    "console.js"() {
      "use strict";

      E(), JC(), Ste(), m8(), eJn(), N_r = !1;
    }
  });
function opn(t) {
  return t === "warn" ? "warning" : ["fatal", "error", "warning", "log", "info", "debug"].includes(t) ? t : "log";
}
var s2o = L({
  "severity.js"() {
    "use strict";

    E();
  }
});
function UGy(t, e, n) {
  const i = {
    level: opn(e),
    extra: {
      arguments: t
    }
  };
  f8(r => {
    if (r.addEventProcessor(a => (a.logger = "console", nZ(a, {
      handled: n,
      type: "auto.core.capture_console"
    }), a)), e === "assert") {
      if (!t[0]) {
        const a = `Assertion failed: ${E_t(t.slice(1), " ") || "console.assert"}`;
        r.setExtra("arguments", t.slice(1)), Jxe(a, i);
      }
      return;
    }
    const s = t.find(a => a instanceof Error);
    if (s) {
      mv(s, i);
      return;
    }
    const o = E_t(t, " ");
    Jxe(o, i);
  });
}
var Xld,
  Qld,
  O_r,
  jGy = L({
    "captureconsole.js"() {
      "use strict";

      E(), nR(), Ede(), L_r(), sZ(), JC(), Qge(), s2o(), qje(), m8(), Xld = "CaptureConsole", Qld = (t = {}) => {
        const e = t.levels || Fhn,
          n = t.handled ?? !0;
        return {
          name: Xld,
          setup(i) {
            "console" in t_ && spn(({
              args: r,
              level: s
            }) => {
              lh() !== i || !e.includes(s) || UGy(r, s, n);
            });
          }
        };
      }, O_r = Qld;
    }
  });
function $Gy(t, e) {
  return e ? !!(HGy(t, e) || WGy(t, e)) : !1;
}
function HGy(t, e) {
  const n = t.message,
    i = e.message;
  return !(!n && !i || n && !i || !n && i || n !== i || !Jld(t, e) || !Zld(t, e));
}
function WGy(t, e) {
  const n = ecd(e),
    i = ecd(t);
  return !(!n || !i || n.type !== i.type || n.value !== i.value || !Jld(t, e) || !Zld(t, e));
}
function Zld(t, e) {
  let n = jvr(t),
    i = jvr(e);
  if (!n && !i) return !0;
  if (n && !i || !n && i || (n = n, i = i, i.length !== n.length)) return !1;
  for (let r = 0; r < i.length; r++) {
    const s = i[r],
      o = n[r];
    if (s.filename !== o.filename || s.lineno !== o.lineno || s.colno !== o.colno || s.function !== o.function) return !1;
  }
  return !0;
}
function Jld(t, e) {
  let n = t.fingerprint,
    i = e.fingerprint;
  if (!n && !i) return !0;
  if (n && !i || !n && i) return !1;
  n = n, i = i;
  try {
    return n.join("") === i.join("");
  } catch {
    return !1;
  }
}
function ecd(t) {
  return t.exception?.values?.[0];
}
var tcd,
  ncd,
  I4t,
  GGy = L({
    "dedupe.js"() {
      "use strict";

      E(), QR(), sZ(), JC(), l4t(), tcd = "Dedupe", ncd = () => {
        let t;
        return {
          name: tcd,
          processEvent(e) {
            if (e.type) return e;
            try {
              if ($Gy(e, t)) return of && so.warn("Event dropped due to being a duplicate of previously captured event."), null;
            } catch {}
            return t = e;
          }
        };
      }, I4t = ncd;
    }
  });
function qGy(t, e = {}, n, i, r) {
  if (!e.originalException || !IOe(e.originalException)) return t;
  const s = e.originalException.name || e.originalException.constructor.name,
    o = icd(e.originalException, i, r);
  if (o) {
    const a = {
        ...t.contexts
      },
      l = wte(o, n);
    return Ase(l) && (tZ(l, "__sentry_skip_normalization__", !0), a[s] = l), {
      ...t,
      contexts: a
    };
  }
  return t;
}
function icd(t, e, n) {
  try {
    const i = ["name", "message", "stack", "line", "column", "fileName", "lineNumber", "columnNumber", "toJSON"],
      r = {};
    for (const s of Object.keys(t)) {
      if (i.indexOf(s) !== -1) continue;
      const o = t[s];
      r[s] = IOe(o) || typeof o == "string" ? n ? Hhn(`${o}`, n) : `${o}` : o;
    }
    if (e && t.cause !== void 0) if (IOe(t.cause)) {
      const s = t.cause.name || t.cause.constructor.name;
      r.cause = {
        [s]: icd(t.cause, !1, n)
      };
    } else r.cause = t.cause;
    if (typeof t.toJSON == "function") {
      const s = t.toJSON();
      for (const o of Object.keys(s)) {
        const a = s[o];
        r[o] = IOe(a) ? a.toString() : a;
      }
    }
    return r;
  } catch (i) {
    of && so.error("Unable to extract extra data from the Error object:", i);
  }
  return null;
}
var rcd,
  scd,
  F_r,
  zGy = L({
    "extraerrordata.js"() {
      "use strict";

      E(), QR(), sZ(), JC(), Cj(), _4t(), Ste(), qje(), rcd = "ExtraErrorData", scd = (t = {}) => {
        const {
          depth: e = 3,
          captureErrorCause: n = !0
        } = t;
        return {
          name: rcd,
          processEvent(i, r, s) {
            const {
              maxValueLength: o
            } = s.getOptions();
            return qGy(i, r, e, n, o);
          }
        };
      }, F_r = scd;
    }
  });
function ocd(t, e) {
  let n = 0;
  for (let i = t.length - 1; i >= 0; i--) {
    const r = t[i];
    r === "." ? t.splice(i, 1) : r === ".." ? (t.splice(i, 1), n++) : n && (t.splice(i, 1), n--);
  }
  if (e) for (; n--; n) t.unshift("..");
  return t;
}
function acd(t) {
  const e = t.length > 1024 ? `<truncated>${t.slice(-1024)}` : t,
    n = pcd.exec(e);
  return n ? n.slice(1) : [];
}
function o2o(...t) {
  let e = "",
    n = !1;
  for (let i = t.length - 1; i >= -1 && !n; i--) {
    const r = i >= 0 ? t[i] : "/";
    r && (e = `${r}/${e}`, n = r.charAt(0) === "/");
  }
  return e = ocd(e.split("/").filter(i => !!i), !n).join("/"), (n ? "/" : "") + e || ".";
}
function lcd(t) {
  let e = 0;
  for (; e < t.length && t[e] === ""; e++);
  let n = t.length - 1;
  for (; n >= 0 && t[n] === ""; n--);
  return e > n ? [] : t.slice(e, n - e + 1);
}
function ccd(t, e) {
  t = o2o(t).slice(1), e = o2o(e).slice(1);
  const n = lcd(t.split("/")),
    i = lcd(e.split("/")),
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
function ucd(t) {
  const e = dcd(t),
    n = t.slice(-1) === "/";
  let i = ocd(t.split("/").filter(r => !!r), !e).join("/");
  return !i && !e && (i = "."), i && n && (i += "/"), (e ? "/" : "") + i;
}
function dcd(t) {
  return t.charAt(0) === "/";
}
function VGy(...t) {
  return ucd(t.join("/"));
}
function KGy(t) {
  const e = acd(t),
    n = e[0] || "";
  let i = e[1];
  return !n && !i ? "." : (i && (i = i.slice(0, i.length - 1)), n + i);
}
function hcd(t, e) {
  let n = acd(t)[2] || "";
  return e && n.slice(e.length * -1) === e && (n = n.slice(0, n.length - e.length)), n;
}
var pcd,
  mcd = L({
    "path.js"() {
      "use strict";

      E(), pcd = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;
    }
  });
function YGy({
  isBrowser: t,
  root: e,
  prefix: n
}) {
  return i => {
    if (!i.filename) return i;
    const r = /^[a-zA-Z]:\\/.test(i.filename) || i.filename.includes("\\") && !i.filename.includes("/"),
      s = /^\//.test(i.filename);
    if (t) {
      if (e) {
        const o = i.filename;
        o.indexOf(e) === 0 && (i.filename = o.replace(e, n));
      }
    } else if (r || s) {
      const o = r ? i.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : i.filename,
        a = e ? ccd(e, o) : hcd(o);
      i.filename = `${n}${a}`;
    }
    return i;
  };
}
var fcd,
  a2o,
  XGy = L({
    "rewriteframes.js"() {
      "use strict";

      E(), sZ(), mcd(), m8(), fcd = "RewriteFrames", a2o = (t = {}) => {
        const e = t.root,
          n = t.prefix || "app:///",
          i = "window" in t_ && !!t_.window,
          r = t.iteratee || YGy({
            isBrowser: i,
            root: e,
            prefix: n
          });
        function s(a) {
          try {
            return {
              ...a,
              exception: {
                ...a.exception,
                values: a.exception.values.map(l => ({
                  ...l,
                  ...(l.stacktrace && {
                    stacktrace: o(l.stacktrace)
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
            frames: a?.frames?.map(l => r(l))
          };
        }
        return {
          name: fcd,
          processEvent(a) {
            let l = a;
            return a.exception && Array.isArray(a.exception.values) && (l = s(l)), l;
          }
        };
      };
    }
  });
function B_r(t) {
  try {
    t.__SENTRY_INSTRUMENTED__ = !0;
  } catch {}
}
function U_r(t) {
  try {
    return t.__SENTRY_INSTRUMENTED__;
  } catch {
    return !1;
  }
}
function QGy(t, e = {}) {
  switch (t) {
    case "GET":
      return "select";
    case "POST":
      return e.Prefer?.includes("resolution=") ? "upsert" : "insert";
    case "PATCH":
      return "update";
    case "DELETE":
      return "delete";
    default:
      return "<unknown-op>";
  }
}
function ZGy(t, e) {
  if (e === "" || e === "*") return "select(*)";
  if (t === "select") return `select(${e})`;
  if (t === "or" || t.endsWith(".or")) return `${t}${e}`;
  const [n, ...i] = e.split(".");
  let r;
  return n?.startsWith("fts") ? r = "textSearch" : n?.startsWith("plfts") ? r = "textSearch[plain]" : n?.startsWith("phfts") ? r = "textSearch[phrase]" : n?.startsWith("wfts") ? r = "textSearch[websearch]" : r = n && bcd[n] || "filter", `${r}(${t}, ${i.join(".")})`;
}
function gcd(t, e = !1) {
  return new Proxy(t, {
    apply(n, i, r) {
      return Uet({
        name: `auth ${e ? "(admin) " : ""}${t.name}`,
        attributes: {
          [YE]: "auto.db.supabase",
          [Ax]: "db",
          "db.system": "postgresql",
          "db.operation": `auth.${e ? "admin." : ""}${t.name}`
        }
      }, s => Reflect.apply(n, i, r).then(o => (o && typeof o == "object" && "error" in o && o.error ? (s.setStatus({
        code: DI
      }), mv(o.error, {
        mechanism: {
          handled: !1,
          type: "auto.db.supabase.auth"
        }
      })) : s.setStatus({
        code: dJn
      }), s.end(), o)).catch(o => {
        throw s.setStatus({
          code: DI
        }), s.end(), mv(o, {
          mechanism: {
            handled: !1,
            type: "auto.db.supabase.auth"
          }
        }), o;
      }).then(...r));
    }
  });
}
function JGy(t) {
  const e = t.auth;
  if (!(!e || U_r(t.auth))) {
    for (const n of vcd) {
      const i = e[n];
      i && typeof t.auth[n] == "function" && (t.auth[n] = gcd(i));
    }
    for (const n of _cd) {
      const i = e.admin[n];
      i && typeof t.auth.admin[n] == "function" && (t.auth.admin[n] = gcd(i, !0));
    }
    B_r(t.auth);
  }
}
function eqy(t) {
  U_r(t.prototype.from) || (t.prototype.from = new Proxy(t.prototype.from, {
    apply(e, n, i) {
      const r = Reflect.apply(e, n, i),
        s = r.constructor;
      return nqy(s), r;
    }
  }), B_r(t.prototype.from));
}
function tqy(t) {
  U_r(t.prototype.then) || (t.prototype.then = new Proxy(t.prototype.then, {
    apply(e, n, i) {
      const r = l2o,
        s = n,
        o = QGy(s.method, s.headers);
      if (!r.includes(o) || !s?.url?.pathname || typeof s.url.pathname != "string") return Reflect.apply(e, n, i);
      const a = s.url.pathname.split("/"),
        l = a.length > 0 ? a[a.length - 1] : "",
        c = [];
      for (const [p, f] of s.url.searchParams.entries()) c.push(ZGy(p, f));
      const u = Object.create(null);
      if (Ase(s.body)) for (const [p, f] of Object.entries(s.body)) u[p] = f;
      const d = `${o === "select" ? "" : `${o}${u ? "(...) " : ""}`}${c.join(" ")} from(${l})`,
        h = {
          "db.table": l,
          "db.schema": s.schema,
          "db.url": s.url.origin,
          "db.sdk": s.headers["X-Client-Info"],
          "db.system": "postgresql",
          "db.operation": o,
          [YE]: "auto.db.supabase",
          [Ax]: "db"
        };
      return c.length && (h["db.query"] = c), Object.keys(u).length && (h["db.body"] = u), Uet({
        name: d,
        attributes: h
      }, p => Reflect.apply(e, n, []).then(f => {
        if (p && (f && typeof f == "object" && "status" in f && f4t(p, f.status || 500), p.end()), f.error) {
          const b = new Error(f.error.message);
          f.error.code && (b.code = f.error.code), f.error.details && (b.details = f.error.details);
          const y = {};
          c.length && (y.query = c), Object.keys(u).length && (y.body = u), mv(b, S => (S.addEventProcessor(k => (nZ(k, {
            handled: !1,
            type: "auto.db.supabase.postgres"
          }), k)), S.setContext("supabase", y), S));
        }
        const g = {
            type: "supabase",
            category: `db.${o}`,
            message: d
          },
          _ = {};
        return c.length && (_.query = c), Object.keys(u).length && (_.body = u), Object.keys(_).length && (g.data = _), Tj(g), f;
      }, f => {
        throw p && (f4t(p, 500), p.end()), f;
      }).then(...i));
    }
  }), B_r(t.prototype.then));
}
function nqy(t) {
  for (const e of l2o) U_r(t.prototype[e]) || (t.prototype[e] = new Proxy(t.prototype[e], {
    apply(n, i, r) {
      const s = Reflect.apply(n, i, r),
        o = s.constructor;
      return of && so.log(`Instrumenting ${e} operation's PostgRESTFilterBuilder`), tqy(o), s;
    }
  }), B_r(t.prototype[e]));
}
var vcd,
  _cd,
  bcd,
  l2o,
  MJn,
  ycd,
  Scd,
  j_r,
  iqy = L({
    "supabase.js"() {
      "use strict";

      E(), JRo(), QR(), Ede(), sZ(), rW(), rZ(), JC(), Cj(), Qge(), vcd = ["reauthenticate", "signInAnonymously", "signInWithOAuth", "signInWithIdToken", "signInWithOtp", "signInWithPassword", "signInWithSSO", "signOut", "signUp", "verifyOtp"], _cd = ["createUser", "deleteUser", "listUsers", "getUserById", "updateUserById", "inviteUserByEmail"], bcd = {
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
      }, l2o = ["select", "insert", "upsert", "update", "delete"], MJn = t => {
        if (!t) {
          of && so.warn("Supabase integration was not installed because no Supabase client was provided.");
          return;
        }
        const e = t.constructor === Function ? t : t.constructor;
        eqy(e), JGy(t);
      }, ycd = "Supabase", Scd = t => ({
        setupOnce() {
          MJn(t);
        },
        name: ycd
      }), j_r = t => Scd(t.supabaseClient);
    }
  });
function rqy(t) {
  return IOe(t) && t.name === "ZodError" && Array.isArray(t.issues);
}
function sqy(t) {
  return {
    ...t,
    path: "path" in t && Array.isArray(t.path) ? t.path.join(".") : void 0,
    keys: "keys" in t ? JSON.stringify(t.keys) : void 0,
    unionErrors: "unionErrors" in t ? JSON.stringify(t.unionErrors) : void 0
  };
}
function oqy(t) {
  return t.map(e => typeof e == "number" ? "<array>" : e).join(".");
}
function aqy(t) {
  const e = new Set();
  for (const i of t.issues) {
    const r = oqy(i.path);
    r.length > 0 && e.add(r);
  }
  const n = Array.from(e);
  if (n.length === 0) {
    let i = "variable";
    if (t.issues.length > 0) {
      const r = t.issues[0];
      r !== void 0 && "expected" in r && typeof r.expected == "string" && (i = r.expected);
    }
    return `Failed to validate ${i}`;
  }
  return `Failed to validate keys: ${Hhn(n.join(", "), 100)}`;
}
function lqy(t, e = !1, n, i) {
  if (!n.exception?.values || !i.originalException || !rqy(i.originalException) || i.originalException.issues.length === 0) return n;
  try {
    const s = (e ? i.originalException.issues : i.originalException.issues.slice(0, t)).map(sqy);
    return e && (Array.isArray(i.attachments) || (i.attachments = []), i.attachments.push({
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
          value: aqy(i.originalException)
        }, ...n.exception.values.slice(1)]
      },
      extra: {
        ...n.extra,
        "zoderror.issues": s.slice(0, t)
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
var kcd,
  wcd,
  Ccd,
  $_r,
  cqy = L({
    "zoderrors.js"() {
      "use strict";

      E(), sZ(), Cj(), qje(), kcd = 10, wcd = "ZodErrors", Ccd = (t = {}) => {
        const e = t.limit ?? kcd;
        return {
          name: wcd,
          processEvent(n, i) {
            return lqy(e, t.saveZodIssuesAsAttachment, n, i);
          }
        };
      }, $_r = Ccd;
    }
  });
function uqy(t) {
  const e = jvr(t);
  if (e) return e.filter(n => !!n.filename && (n.lineno ?? n.colno) != null).map(n => n.module_metadata ? Object.keys(n.module_metadata).filter(i => i.startsWith(c2o)).map(i => i.slice(c2o.length)) : []);
}
var H_r,
  c2o,
  dqy = L({
    "third-party-errors-filter.js"() {
      "use strict";

      E(), sZ(), qld(), Ske(), l4t(), H_r = t => ({
        name: "ThirdPartyErrorsFilter",
        setup(e) {
          e.on("beforeEnvelope", n => {
            Yje(n, (i, r) => {
              if (r === "event") {
                const s = Array.isArray(i) ? i[1] : void 0;
                s && (Gld(s), i[1] = s);
              }
            });
          }), e.on("applyFrameMetadata", n => {
            if (n.type) return;
            const i = e.getOptions().stackParser;
            Wld(i, n);
          });
        },
        processEvent(e) {
          const n = uqy(e);
          if (n) {
            const i = t.behaviour === "drop-error-if-contains-third-party-frames" || t.behaviour === "apply-tag-if-contains-third-party-frames" ? "some" : "every";
            if (n[i](s => !s.some(o => t.filterKeys.includes(o)))) {
              if (t.behaviour === "drop-error-if-contains-third-party-frames" || t.behaviour === "drop-error-if-exclusively-contains-third-party-frames") return null;
              e.tags = {
                ...e.tags,
                third_party_code: !0
              };
            }
          }
          return e;
        }
      }), c2o = "_sentryBundlerPluginAppKey:";
    }
  });
function hqy(t, e) {
  const n = {
    category: "console",
    data: {
      arguments: e,
      logger: "console"
    },
    level: opn(t),
    message: Tcd(e)
  };
  if (t === "assert") if (e[0] === !1) {
    const i = e.slice(1);
    n.message = i.length > 0 ? `Assertion failed: ${Tcd(i)}` : "Assertion failed", n.data.arguments = i;
  } else return;
  Tj(n, {
    input: e,
    level: t
  });
}
function Tcd(t) {
  return "util" in t_ && typeof t_.util.format == "function" ? t_.util.format(...t) : E_t(t, " ");
}
var Ecd,
  Icd,
  pqy = L({
    "console.js"() {
      "use strict";

      E(), JRo(), nR(), L_r(), sZ(), JC(), s2o(), qje(), m8(), Ecd = "Console", Icd = (t = {}) => {
        const e = new Set(t.levels || Fhn);
        return {
          name: Ecd,
          setup(n) {
            spn(({
              args: i,
              level: r
            }) => {
              lh() !== n || !e.has(r) || hqy(r, i);
            });
          }
        };
      };
    }
  });
function x4t(t) {
  const n = qb().getScopeData().contexts.flags,
    i = n ? n.values : [];
  return i.length && (t.contexts === void 0 && (t.contexts = {}), t.contexts.flags = {
    values: [...i]
  }), t;
}
function F_t(t, e, n = u2o) {
  const i = qb().getScopeData().contexts;
  i.flags || (i.flags = {
    values: []
  });
  const r = i.flags.values;
  mqy(r, t, e, n);
}
function mqy(t, e, n, i) {
  if (typeof n != "boolean") return;
  if (t.length > i) {
    of && so.error(`[Feature Flags] insertToFlagBuffer called on a buffer larger than maxSize=${i}`);
    return;
  }
  const r = t.findIndex(s => s.flag === e);
  r !== -1 && t.splice(r, 1), t.length === i && t.shift(), t.push({
    flag: e,
    result: n
  });
}
function B_t(t, e, n = d2o) {
  if (typeof e != "boolean") return;
  const i = HN();
  if (!i) return;
  const r = zb(i).data;
  if (`${DJn}${t}` in r) {
    i.setAttribute(`${DJn}${t}`, e);
    return;
  }
  Object.keys(r).filter(o => o.startsWith(DJn)).length < n && i.setAttribute(`${DJn}${t}`, e);
}
var u2o,
  d2o,
  DJn,
  h2o = L({
    "featureFlags.js"() {
      "use strict";

      E(), nR(), QR(), JC(), iZ(), u2o = 100, d2o = 10, DJn = "flag.evaluation.";
    }
  }),
  W_r,
  fqy = L({
    "featureFlagsIntegration.js"() {
      "use strict";

      E(), sZ(), h2o(), W_r = () => ({
        name: "FeatureFlags",
        processEvent(t, e, n) {
          return x4t(t);
        },
        addFeatureFlag(t, e) {
          F_t(t, e), B_t(t, e);
        }
      });
    }
  });
function xcd(t) {
  return function (...e) {
    const n = e[0],
      i = t.apply(this, e);
    return typeof n == "string" && typeof i == "boolean" && (F_t(n, i), B_t(n, i)), i;
  };
}
var p2o,
  Acd = L({
    "growthbook.js"() {
      "use strict";

      E(), sZ(), h2o(), Ste(), p2o = ({
        growthbookClass: t
      }) => ({
        name: "GrowthBook",
        setupOnce() {
          const e = t.prototype;
          typeof e.isOn == "function" && cD(e, "isOn", xcd), typeof e.getFeatureValue == "function" && cD(e, "getFeatureValue", xcd);
        },
        processEvent(e, n, i) {
          return x4t(e);
        }
      });
    }
  }),
  gqy = L({
    "index.js"() {
      "use strict";

      E(), fqy(), Acd();
    }
  });
function Rcd(t) {
  return !!t && typeof t._profiler < "u" && typeof t._profiler.start == "function" && typeof t._profiler.stop == "function";
}
function vqy() {
  const t = lh();
  if (!t) {
    of && so.warn("No Sentry client available, profiling is not started");
    return;
  }
  const e = t.getIntegrationByName("ProfilingIntegration");
  if (!e) {
    of && so.warn("ProfilingIntegration is not available");
    return;
  }
  if (!Rcd(e)) {
    of && so.warn("Profiler is not available on profiling integration.");
    return;
  }
  e._profiler.start();
}
function _qy() {
  const t = lh();
  if (!t) {
    of && so.warn("No Sentry client available, profiling is not started");
    return;
  }
  const e = t.getIntegrationByName("ProfilingIntegration");
  if (!e) {
    of && so.warn("ProfilingIntegration is not available");
    return;
  }
  if (!Rcd(e)) {
    of && so.warn("Profiler is not available on profiling integration.");
    return;
  }
  e._profiler.stop();
}
var Pcd,
  bqy = L({
    "profiling.js"() {
      "use strict";

      E(), nR(), QR(), JC(), Pcd = {
        startProfiler: vqy,
        stopProfiler: _qy
      };
    }
  });
function m2o(t, e, n, i, r) {
  if (!t.fetchData) return;
  const {
      method: s,
      url: o
    } = t.fetchData,
    a = dY() && e(o);
  if (t.endTimestamp && a) {
    const p = t.fetchData.__span;
    if (!p) return;
    const f = i[p];
    f && (kqy(f, t), yqy(f, t, r), delete i[p]);
    return;
  }
  const {
      spanOrigin: l = "auto.http.browser",
      propagateTraceparent: c = !1
    } = typeof r == "object" ? r : {
      spanOrigin: r
    },
    u = !!HN(),
    d = a && u ? POe(Cqy(o, s, l)) : new Zxe();
  if (t.fetchData.__span = d.spanContext().spanId, i[d.spanContext().spanId] = d, n(t.fetchData.url)) {
    const p = t.args[0],
      f = t.args[1] || {},
      g = Sqy(p, f, dY() && u ? d : void 0, c);
    g && (t.args[1] = f, f.headers = g);
  }
  const h = lh();
  if (h) {
    const p = {
      input: t.args,
      response: t.response,
      startTimestamp: t.startTimestamp,
      endTimestamp: t.endTimestamp
    };
    h.emit("beforeOutgoingRequestSpan", d, p);
  }
  return d;
}
function yqy(t, e, n) {
  (typeof n == "object" && n !== null ? n.onRequestSpanEnd : void 0)?.(t, {
    headers: e.response?.headers,
    error: e.error
  });
}
function Sqy(t, e, n, i) {
  const r = T4t({
      span: n,
      propagateTraceparent: i
    }),
    s = r["sentry-trace"],
    o = r.baggage,
    a = r.traceparent;
  if (!s) return;
  const l = e.headers || (Iod(t) ? t.headers : void 0);
  if (l) {
    if (wqy(l)) {
      const c = new Headers(l);
      if (c.get("sentry-trace") || c.set("sentry-trace", s), i && a && !c.get("traceparent") && c.set("traceparent", a), o) {
        const u = c.get("baggage");
        u ? G_r(u) || c.set("baggage", `${u},${o}`) : c.set("baggage", o);
      }
      return c;
    } else if (Array.isArray(l)) {
      const c = [...l];
      l.find(d => d[0] === "sentry-trace") || c.push(["sentry-trace", s]), i && a && !l.find(d => d[0] === "traceparent") && c.push(["traceparent", a]);
      const u = l.find(d => d[0] === "baggage" && G_r(d[1]));
      return o && !u && c.push(["baggage", o]), c;
    } else {
      const c = "sentry-trace" in l ? l["sentry-trace"] : void 0,
        u = "traceparent" in l ? l.traceparent : void 0,
        d = "baggage" in l ? l.baggage : void 0,
        h = d ? Array.isArray(d) ? [...d] : [d] : [],
        p = d && (Array.isArray(d) ? d.find(g => G_r(g)) : G_r(d));
      o && !p && h.push(o);
      const f = {
        ...l,
        "sentry-trace": c ?? s,
        baggage: h.length > 0 ? h.join(",") : void 0
      };
      return i && a && !u && (f.traceparent = a), f;
    }
  } else return {
    ...r
  };
}
function kqy(t, e) {
  if (e.response) {
    f4t(t, e.response.status);
    const n = e.response?.headers?.get("content-length");
    if (n) {
      const i = parseInt(n);
      i > 0 && t.setAttribute("http.response_content_length", i);
    }
  } else e.error && t.setStatus({
    code: DI,
    message: "internal_error"
  });
  t.end();
}
function G_r(t) {
  return t.split(",").some(e => e.trim().startsWith(mJn));
}
function wqy(t) {
  return typeof Headers < "u" && Gje(t, Headers);
}
function Cqy(t, e, n) {
  const i = npn(t);
  return {
    name: i ? `${e} ${KRo(i)}` : e,
    attributes: Tqy(t, i, e, n)
  };
}
function Tqy(t, e, n, i) {
  const r = {
    url: t,
    type: "fetch",
    "http.method": n,
    [YE]: i,
    [Ax]: "http.client"
  };
  return e && (tpn(e) || (r["http.url"] = e.href, r["server.address"] = e.host), e.search && (r["http.query"] = e.search), e.hash && (r["http.fragment"] = e.hash)), r;
}
var Eqy = L({
  "fetch.js"() {
    "use strict";

    E(), nR(), rW(), rZ(), d_r(), Vhn(), Khn(), Cj(), iZ(), QRo(), I_r();
  }
});
function Iqy(t) {
  typeof t == "object" && t !== null && "ok" in t && !t.ok && "error" in t && mv(t.error, f2o);
}
function xqy(t = {}) {
  return async function (e) {
    const {
        path: n,
        type: i,
        next: r,
        rawInput: s,
        getRawInput: o
      } = e,
      l = lh()?.getOptions(),
      c = {
        procedure_path: n,
        procedure_type: i
      };
    if (tZ(c, "__sentry_override_normalization_depth__", 1 + (l?.normalizeDepth ?? 5)), (t.attachRpcInput !== void 0 ? t.attachRpcInput : l?.sendDefaultPii) && (s !== void 0 && (c.input = wte(s)), o !== void 0 && typeof o == "function")) try {
      const u = await o();
      c.input = wte(u);
    } catch {}
    return qhn(u => (u.setContext("trpc", c), ROe({
      name: `trpc/${n}`,
      op: "rpc.server",
      attributes: {
        [tF]: "route",
        [YE]: "auto.rpc.trpc"
      },
      forceTransaction: !!t.forceTransaction
    }, async d => {
      try {
        const h = await r();
        return Iqy(h), d.end(), h;
      } catch (h) {
        throw mv(h, f2o), d.end(), h;
      }
    })));
  };
}
var f2o,
  Aqy = L({
    "trpc.js"() {
      "use strict";

      E(), nR(), Ede(), rW(), rZ(), _4t(), Ste(), f2o = {
        mechanism: {
          handled: !1,
          type: "auto.rpc.trpc.middleware"
        }
      };
    }
  });
function A4t(t, e, n) {
  try {
    if (!lh()) return;
    const r = HN();
    r?.isRecording() && r.setStatus({
      code: DI,
      message: "internal_error"
    }), mv(t, {
      mechanism: {
        type: "auto.ai.mcp_server",
        handled: !1,
        data: {
          error_type: e || "handler_execution",
          ...n
        }
      }
    });
  } catch {}
}
var Mcd = L({
  "errorCapture.js"() {
    "use strict";

    E(), nR(), Ede(), rZ(), iZ();
  }
});