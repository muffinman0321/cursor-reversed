var y1e = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/, /^Can't find variable: gmo$/, /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/, `can't redefine non-configurable property "solana"`, "vv().getRestrictions is not a function. (In 'vv().getRestrictions(1,a)', 'vv().getRestrictions' is undefined)", "Can't find variable: _AutofillCallbackHandler", /^Non-Error promise rejection captured with value: Object Not Found Matching Id:\d+, MethodName:simulateEvent, ParamCount:\d+$/, /^Java exception was raised during method invocation$/],
  C1e = "EventFilters",
  I1e = (e = {}) => {
    let n;
    return {
      name: C1e,
      setup(a) {
        const r = a.getOptions();
        n = k4(e, r);
      },
      processEvent(a, r, s) {
        if (!n) {
          const o = s.getOptions();
          n = k4(e, o);
        }
        return A1e(a, n) ? null : a;
      }
    };
  },
  sgt = (e = {}) => ({
    ...I1e(e),
    name: "InboundFilters"
  });
function k4(e = {}, n = {}) {
  return {
    allowUrls: [...(e.allowUrls || []), ...(n.allowUrls || [])],
    denyUrls: [...(e.denyUrls || []), ...(n.denyUrls || [])],
    ignoreErrors: [...(e.ignoreErrors || []), ...(n.ignoreErrors || []), ...(e.disableErrorDefaults ? [] : y1e)],
    ignoreTransactions: [...(e.ignoreTransactions || []), ...(n.ignoreTransactions || [])]
  };
}
function A1e(e, n) {
  if (e.type) {
    if (e.type === "transaction" && M1e(e, n.ignoreTransactions)) return gn && Sn.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${Kc(e)}`), !0;
  } else {
    if (N1e(e, n.ignoreErrors)) return gn && Sn.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${Kc(e)}`), !0;
    if (D1e(e)) return gn && Sn.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${Kc(e)}`), !0;
    if (O1e(e, n.denyUrls)) return gn && Sn.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${Kc(e)}.
Url: ${cf(e)}`), !0;
    if (!P1e(e, n.allowUrls)) return gn && Sn.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${Kc(e)}.
Url: ${cf(e)}`), !0;
  }
  return !1;
}
function N1e(e, n) {
  return n?.length ? g1e(e).some(a => ef(a, n)) : !1;
}
function M1e(e, n) {
  if (!n?.length) return !1;
  const a = e.transaction;
  return a ? ef(a, n) : !1;
}
function O1e(e, n) {
  if (!n?.length) return !1;
  const a = cf(e);
  return a ? ef(a, n) : !1;
}
function P1e(e, n) {
  if (!n?.length) return !0;
  const a = cf(e);
  return a ? ef(a, n) : !0;
}
function b1e(e = []) {
  for (let n = e.length - 1; n >= 0; n--) {
    const a = e[n];
    if (a && a.filename !== "<anonymous>" && a.filename !== "[native code]") return a.filename || null;
  }
  return null;
}
function cf(e) {
  try {
    const a = [...(e.exception?.values ?? [])].reverse().find(r => r.mechanism?.parent_id === void 0 && r.stacktrace?.frames?.length)?.stacktrace?.frames;
    return a ? b1e(a) : null;
  } catch {
    return gn && Sn.error(`Cannot extract url for event ${Kc(e)}`), null;
  }
}
function D1e(e) {
  return e.exception?.values?.length ? !e.message && !e.exception.values.some(n => n.stacktrace || n.type && n.type !== "Error" || n.value) : !1;
}
T(), T();
function U1e(e, n, a, r, s, o) {
  if (!s.exception?.values || !o || !Vl(o.originalException, Error)) return;
  const i = s.exception.values.length > 0 ? s.exception.values[s.exception.values.length - 1] : void 0;
  i && (s.exception.values = eM(e, n, r, o.originalException, a, s.exception.values, i, 0));
}
function eM(e, n, a, r, s, o, i, l) {
  if (o.length >= a + 1) return o;
  let m = [...o];
  if (Vl(r[s], Error)) {
    v4(i, l);
    const d = e(n, r[s]),
      u = m.length;
    h4(d, s, u, l), m = eM(e, n, a, r[s], s, [d, ...m], d, u);
  }
  return Array.isArray(r.errors) && r.errors.forEach((d, u) => {
    if (Vl(d, Error)) {
      v4(i, l);
      const p = e(n, d),
        _ = m.length;
      h4(p, `errors[${u}]`, _, l), m = eM(e, n, a, d, s, [p, ...m], p, _);
    }
  }), m;
}
function v4(e, n) {
  e.mechanism = {
    handled: !0,
    type: "auto.core.linked_errors",
    ...e.mechanism,
    ...(e.type === "AggregateError" && {
      is_exception_group: !0
    }),
    exception_id: n
  };
}
function h4(e, n, a, r) {
  e.mechanism = {
    handled: !0,
    ...e.mechanism,
    type: "chained",
    source: n,
    exception_id: a,
    parent_id: r
  };
}
var w1e = "cause",
  L1e = 5,
  G1e = "LinkedErrors",
  x1e = (e = {}) => {
    const n = e.limit || L1e,
      a = e.key || w1e;
    return {
      name: G1e,
      preprocessEvent(r, s, o) {
        const i = o.getOptions();
        U1e(v1e, i.stackParser, a, n, r, s);
      }
    };
  },
  ogt = x1e;
T(), T();
var f4 = new Map(),
  E4 = new Set();
function B1e(e) {
  if (Wn._sentryModuleMetadata) for (const n of Object.keys(Wn._sentryModuleMetadata)) {
    const a = Wn._sentryModuleMetadata[n];
    if (E4.has(n)) continue;
    E4.add(n);
    const r = e(n);
    for (const s of r.reverse()) if (s.filename) {
      f4.set(s.filename, a);
      break;
    }
  }
}
function F1e(e, n) {
  return B1e(e), f4.get(n);
}
function R4(e, n) {
  n.exception?.values?.forEach(a => {
    a.stacktrace?.frames?.forEach(r => {
      if (!r.filename || r.module_metadata) return;
      const s = F1e(e, r.filename);
      s && (r.module_metadata = s);
    });
  });
}
function S4(e) {
  e.exception?.values?.forEach(n => {
    n.stacktrace?.frames?.forEach(a => {
      delete a.module_metadata;
    });
  });
}
var igt = () => ({
  name: "ModuleMetadata",
  setup(e) {
    e.on("beforeEnvelope", n => {
      J5(n, (a, r) => {
        if (r === "event") {
          const s = Array.isArray(a) ? a[1] : void 0;
          s && (S4(s), a[1] = s);
        }
      });
    }), e.on("applyFrameMetadata", n => {
      if (n.type) return;
      const a = e.getOptions().stackParser;
      R4(a, n);
    });
  }
});
T(), T();
function q1e(e) {
  const n = {};
  let a = 0;
  for (; a < e.length;) {
    const r = e.indexOf("=", a);
    if (r === -1) break;
    let s = e.indexOf(";", a);
    if (s === -1) s = e.length;else if (s < r) {
      a = e.lastIndexOf(";", r - 1) + 1;
      continue;
    }
    const o = e.slice(a, r).trim();
    if (n[o] === void 0) {
      let i = e.slice(r + 1, s).trim();
      i.charCodeAt(0) === 34 && (i = i.slice(1, -1));
      try {
        n[o] = i.indexOf("%") !== -1 ? decodeURIComponent(i) : i;
      } catch {
        n[o] = i;
      }
    }
    a = s + 1;
  }
  return n;
}
T();
var y4 = ["X-Client-IP", "X-Forwarded-For", "Fly-Client-IP", "CF-Connecting-IP", "Fastly-Client-Ip", "True-Client-Ip", "X-Real-IP", "X-Cluster-Client-IP", "X-Forwarded", "Forwarded-For", "Forwarded", "X-Vercel-Forwarded-For"];
function H1e(e) {
  return y4.map(s => {
    const o = e[s],
      i = Array.isArray(o) ? o.join(";") : o;
    return s === "Forwarded" ? V1e(i) : i?.split(",").map(l => l.trim());
  }).reduce((s, o) => o ? s.concat(o) : s, []).find(s => s !== null && W1e(s)) || null;
}
function V1e(e) {
  if (!e) return null;
  for (const n of e.split(";")) if (n.startsWith("for=")) return n.slice(4);
  return null;
}
function W1e(e) {
  return /(?:^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}$)|(?:^(?:(?:[a-fA-F\d]{1,4}:){7}(?:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,2}|:)|(?:[a-fA-F\d]{1,4}:){4}(?:(?::[a-fA-F\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,3}|:)|(?:[a-fA-F\d]{1,4}:){3}(?:(?::[a-fA-F\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,4}|:)|(?:[a-fA-F\d]{1,4}:){2}(?:(?::[a-fA-F\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,5}|:)|(?:[a-fA-F\d]{1,4}:){1}(?:(?::[a-fA-F\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,6}|:)|(?::(?:(?::[a-fA-F\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,7}|:)))(?:%[0-9a-zA-Z]{1,})?$)/.test(e);
}
var K1e = {
    cookies: !0,
    data: !0,
    headers: !0,
    query_string: !0,
    url: !0
  },
  $1e = "RequestData",
  z1e = (e = {}) => {
    const n = {
      ...K1e,
      ...e.include
    };
    return {
      name: $1e,
      processEvent(a, r, s) {
        const {
            sdkProcessingMetadata: o = {}
          } = a,
          {
            normalizedRequest: i,
            ipAddress: l
          } = o,
          m = {
            ...n,
            ip: n.ip ?? s.getOptions().sendDefaultPii
          };
        return i && Y1e(a, i, {
          ipAddress: l
        }, m), a;
      }
    };
  },
  lgt = z1e;
function Y1e(e, n, a, r) {
  if (e.request = {
    ...e.request,
    ...j1e(n, r)
  }, r.ip) {
    const s = n.headers && H1e(n.headers) || a.ipAddress;
    s && (e.user = {
      ...e.user,
      ip_address: s
    });
  }
}
function j1e(e, n) {
  const a = {},
    r = {
      ...e.headers
    };
  if (n.headers && (a.headers = r, n.cookies || delete r.cookie, n.ip || y4.forEach(s => {
    delete r[s];
  })), a.method = e.method, n.url && (a.url = e.url), n.cookies) {
    const s = e.cookies || (r?.cookie ? q1e(r.cookie) : void 0);
    a.cookies = s || {};
  }
  return n.query_string && (a.query_string = e.query_string), n.data && (a.data = e.data), a;
}
T(), T();
var nM = !1;
function aM(e) {
  const n = "console";
  bRe(n, e), DRe(n, X1e);
}
function X1e() {
  "console" in Wn && zh.forEach(function (e) {
    e in Wn.console && LN(Wn.console, e, function (n) {
      return Yh[e] = n, function (...a) {
        const r = Yh[e];
        if (nM) {
          r?.apply(Wn.console, a);
          return;
        }
        const s = {
          args: a,
          level: e
        };
        nM = !0;
        try {
          URe("console", s);
        } finally {
          nM = !1;
        }
        r?.apply(Wn.console, a);
      };
    });
  });
}
T();
function C4(e) {
  return e === "warn" ? "warning" : ["fatal", "error", "warning", "log", "info", "debug"].includes(e) ? e : "log";
}
var J1e = "CaptureConsole",
  Q1e = (e = {}) => {
    const n = e.levels || zh,
      a = e.handled ?? !0;
    return {
      name: J1e,
      setup(r) {
        "console" in Wn && aM(({
          args: s,
          level: o
        }) => {
          yt() !== r || !n.includes(o) || Z1e(s, o, a);
        });
      }
    };
  },
  mgt = Q1e;
function Z1e(e, n, a) {
  const r = {
    level: C4(n),
    extra: {
      arguments: e
    }
  };
  sf(s => {
    if (s.addEventProcessor(l => (l.logger = "console", A5(l, {
      handled: a,
      type: "auto.core.capture_console"
    }), l)), n === "assert") {
      if (!e[0]) {
        const l = `Assertion failed: ${xN(e.slice(1), " ") || "console.assert"}`;
        s.setExtra("arguments", e.slice(1)), d4(l, r);
      }
      return;
    }
    const o = e.find(l => l instanceof Error);
    if (o) {
      Oo(o, r);
      return;
    }
    const i = xN(e, " ");
    d4(i, r);
  });
}
T();
var eye = "Dedupe",
  nye = () => {
    let e;
    return {
      name: eye,
      processEvent(n) {
        if (n.type) return n;
        try {
          if (aye(n, e)) return gn && Sn.warn("Event dropped due to being a duplicate of previously captured event."), null;
        } catch {}
        return e = n;
      }
    };
  },
  cgt = nye;
function aye(e, n) {
  return n ? !!(tye(e, n) || rye(e, n)) : !1;
}
function tye(e, n) {
  const a = e.message,
    r = n.message;
  return !(!a && !r || a && !r || !a && r || a !== r || !A4(e, n) || !I4(e, n));
}
function rye(e, n) {
  const a = N4(n),
    r = N4(e);
  return !(!a || !r || a.type !== r.type || a.value !== r.value || !A4(e, n) || !I4(e, n));
}
function I4(e, n) {
  let a = DN(e),
    r = DN(n);
  if (!a && !r) return !0;
  if (a && !r || !a && r || (a = a, r = r, r.length !== a.length)) return !1;
  for (let s = 0; s < r.length; s++) {
    const o = r[s],
      i = a[s];
    if (o.filename !== i.filename || o.lineno !== i.lineno || o.colno !== i.colno || o.function !== i.function) return !1;
  }
  return !0;
}
function A4(e, n) {
  let a = e.fingerprint,
    r = n.fingerprint;
  if (!a && !r) return !0;
  if (a && !r || !a && r) return !1;
  a = a, r = r;
  try {
    return a.join("") === r.join("");
  } catch {
    return !1;
  }
}
function N4(e) {
  return e.exception?.values?.[0];
}
T();
var sye = "ExtraErrorData",
  oye = (e = {}) => {
    const {
      depth: n = 3,
      captureErrorCause: a = !0
    } = e;
    return {
      name: sye,
      processEvent(r, s, o) {
        const {
          maxValueLength: i
        } = o.getOptions();
        return iye(r, s, n, a, i);
      }
    };
  },
  dgt = oye;
function iye(e, n = {}, a, r, s) {
  if (!n.originalException || !Vc(n.originalException)) return e;
  const o = n.originalException.name || n.originalException.constructor.name,
    i = M4(n.originalException, r, s);
  if (i) {
    const l = {
        ...e.contexts
      },
      m = YN(i, a);
    return Qh(m) && (Ii(m, "__sentry_skip_normalization__", !0), l[o] = m), {
      ...e,
      contexts: l
    };
  }
  return e;
}
function M4(e, n, a) {
  try {
    const r = ["name", "message", "stack", "line", "column", "fileName", "lineNumber", "columnNumber", "toJSON"],
      s = {};
    for (const o of Object.keys(e)) {
      if (r.indexOf(o) !== -1) continue;
      const i = e[o];
      s[o] = Vc(i) || typeof i == "string" ? a ? GN(`${i}`, a) : `${i}` : i;
    }
    if (n && e.cause !== void 0) if (Vc(e.cause)) {
      const o = e.cause.name || e.cause.constructor.name;
      s.cause = {
        [o]: M4(e.cause, !1, a)
      };
    } else s.cause = e.cause;
    if (typeof e.toJSON == "function") {
      const o = e.toJSON();
      for (const i of Object.keys(o)) {
        const l = o[i];
        s[i] = Vc(l) ? l.toString() : l;
      }
    }
    return s;
  } catch (r) {
    gn && Sn.error("Unable to extract extra data from the Error object:", r);
  }
  return null;
}
T(), T();
function lye(e, n) {
  let a = 0;
  for (let r = e.length - 1; r >= 0; r--) {
    const s = e[r];
    s === "." ? e.splice(r, 1) : s === ".." ? (e.splice(r, 1), a++) : a && (e.splice(r, 1), a--);
  }
  if (n) for (; a--; a) e.unshift("..");
  return e;
}
var mye = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;
function cye(e) {
  const n = e.length > 1024 ? `<truncated>${e.slice(-1024)}` : e,
    a = mye.exec(n);
  return a ? a.slice(1) : [];
}
function O4(...e) {
  let n = "",
    a = !1;
  for (let r = e.length - 1; r >= -1 && !a; r--) {
    const s = r >= 0 ? e[r] : "/";
    s && (n = `${s}/${n}`, a = s.charAt(0) === "/");
  }
  return n = lye(n.split("/").filter(r => !!r), !a).join("/"), (a ? "/" : "") + n || ".";
}
function P4(e) {
  let n = 0;
  for (; n < e.length && e[n] === ""; n++);
  let a = e.length - 1;
  for (; a >= 0 && e[a] === ""; a--);
  return n > a ? [] : e.slice(n, a - n + 1);
}
function dye(e, n) {
  e = O4(e).slice(1), n = O4(n).slice(1);
  const a = P4(e.split("/")),
    r = P4(n.split("/")),
    s = Math.min(a.length, r.length);
  let o = s;
  for (let l = 0; l < s; l++) if (a[l] !== r[l]) {
    o = l;
    break;
  }
  let i = [];
  for (let l = o; l < a.length; l++) i.push("..");
  return i = i.concat(r.slice(o)), i.join("/");
}
function uye(e, n) {
  let a = cye(e)[2] || "";
  return n && a.slice(n.length * -1) === n && (a = a.slice(0, a.length - n.length)), a;
}
var pye = "RewriteFrames",
  ugt = (e = {}) => {
    const n = e.root,
      a = e.prefix || "app:///",
      r = "window" in Wn && !!Wn.window,
      s = e.iteratee || _ye({
        isBrowser: r,
        root: n,
        prefix: a
      });
    function o(l) {
      try {
        return {
          ...l,
          exception: {
            ...l.exception,
            values: l.exception.values.map(m => ({
              ...m,
              ...(m.stacktrace && {
                stacktrace: i(m.stacktrace)
              })
            }))
          }
        };
      } catch {
        return l;
      }
    }
    function i(l) {
      return {
        ...l,
        frames: l?.frames?.map(m => s(m))
      };
    }
    return {
      name: pye,
      processEvent(l) {
        let m = l;
        return l.exception && Array.isArray(l.exception.values) && (m = o(m)), m;
      }
    };
  };
function _ye({
  isBrowser: e,
  root: n,
  prefix: a
}) {
  return r => {
    if (!r.filename) return r;
    const s = /^[a-zA-Z]:\\/.test(r.filename) || r.filename.includes("\\") && !r.filename.includes("/"),
      o = /^\//.test(r.filename);
    if (e) {
      if (n) {
        const i = r.filename;
        i.indexOf(n) === 0 && (r.filename = i.replace(n, a));
      }
    } else if (s || o) {
      const i = s ? r.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : r.filename,
        l = n ? dye(n, i) : uye(i);
      r.filename = `${a}${l}`;
    }
    return r;
  };
}
T();
var Tye = ["reauthenticate", "signInAnonymously", "signInWithOAuth", "signInWithIdToken", "signInWithOtp", "signInWithPassword", "signInWithSSO", "signOut", "signUp", "verifyOtp"],
  gye = ["createUser", "deleteUser", "listUsers", "getUserById", "updateUserById", "inviteUserByEmail"],
  kye = {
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
  b4 = ["select", "insert", "upsert", "update", "delete"];
function df(e) {
  try {
    e.__SENTRY_INSTRUMENTED__ = !0;
  } catch {}
}
function uf(e) {
  try {
    return e.__SENTRY_INSTRUMENTED__;
  } catch {
    return !1;
  }
}
function vye(e, n = {}) {
  switch (e) {
    case "GET":
      return "select";
    case "POST":
      return n.Prefer?.includes("resolution=") ? "upsert" : "insert";
    case "PATCH":
      return "update";
    case "DELETE":
      return "delete";
    default:
      return "<unknown-op>";
  }
}
function hye(e, n) {
  if (n === "" || n === "*") return "select(*)";
  if (e === "select") return `select(${n})`;
  if (e === "or" || e.endsWith(".or")) return `${e}${n}`;
  const [a, ...r] = n.split(".");
  let s;
  return a?.startsWith("fts") ? s = "textSearch" : a?.startsWith("plfts") ? s = "textSearch[plain]" : a?.startsWith("phfts") ? s = "textSearch[phrase]" : a?.startsWith("wfts") ? s = "textSearch[websearch]" : s = a && kye[a] || "filter", `${s}(${e}, ${r.join(".")})`;
}
function D4(e, n = !1) {
  return new Proxy(e, {
    apply(a, r, s) {
      return r4({
        name: `auth ${n ? "(admin) " : ""}${e.name}`,
        attributes: {
          [Yc]: "auto.db.supabase",
          [Fp]: "db",
          "db.system": "postgresql",
          "db.operation": `auth.${n ? "admin." : ""}${e.name}`
        }
      }, o => Reflect.apply(a, r, s).then(i => (i && typeof i == "object" && "error" in i && i.error ? (o.setStatus({
        code: ct
      }), Oo(i.error, {
        mechanism: {
          handled: !1,
          type: "auto.db.supabase.auth"
        }
      })) : o.setStatus({
        code: HN
      }), o.end(), i)).catch(i => {
        throw o.setStatus({
          code: ct
        }), o.end(), Oo(i, {
          mechanism: {
            handled: !1,
            type: "auto.db.supabase.auth"
          }
        }), i;
      }).then(...s));
    }
  });
}
function fye(e) {
  const n = e.auth;
  if (!(!n || uf(e.auth))) {
    for (const a of Tye) {
      const r = n[a];
      r && typeof e.auth[a] == "function" && (e.auth[a] = D4(r));
    }
    for (const a of gye) {
      const r = n.admin[a];
      r && typeof e.auth.admin[a] == "function" && (e.auth.admin[a] = D4(r, !0));
    }
    df(e.auth);
  }
}
function Eye(e) {
  uf(e.prototype.from) || (e.prototype.from = new Proxy(e.prototype.from, {
    apply(n, a, r) {
      const s = Reflect.apply(n, a, r),
        o = s.constructor;
      return Sye(o), s;
    }
  }), df(e.prototype.from));
}
function Rye(e) {
  uf(e.prototype.then) || (e.prototype.then = new Proxy(e.prototype.then, {
    apply(n, a, r) {
      const s = b4,
        o = a,
        i = vye(o.method, o.headers);
      if (!s.includes(i) || !o?.url?.pathname || typeof o.url.pathname != "string") return Reflect.apply(n, a, r);
      const l = o.url.pathname.split("/"),
        m = l.length > 0 ? l[l.length - 1] : "",
        d = [];
      for (const [g, v] of o.url.searchParams.entries()) d.push(hye(g, v));
      const u = Object.create(null);
      if (Qh(o.body)) for (const [g, v] of Object.entries(o.body)) u[g] = v;
      const p = `${i === "select" ? "" : `${i}${u ? "(...) " : ""}`}${d.join(" ")} from(${m})`,
        _ = {
          "db.table": m,
          "db.schema": o.schema,
          "db.url": o.url.origin,
          "db.sdk": o.headers["X-Client-Info"],
          "db.system": "postgresql",
          "db.operation": i,
          [Yc]: "auto.db.supabase",
          [Fp]: "db"
        };
      return d.length && (_["db.query"] = d), Object.keys(u).length && (_["db.body"] = u), r4({
        name: p,
        attributes: _
      }, g => Reflect.apply(n, a, []).then(v => {
        if (g && (v && typeof v == "object" && "status" in v && U5(g, v.status || 500), g.end()), v.error) {
          const S = new Error(v.error.message);
          v.error.code && (S.code = v.error.code), v.error.details && (S.details = v.error.details);
          const C = {};
          d.length && (C.query = d), Object.keys(u).length && (C.body = u), Oo(S, I => (I.addEventProcessor(M => (A5(M, {
            handled: !1,
            type: "auto.db.supabase.postgres"
          }), M)), I.setContext("supabase", C), I));
        }
        const R = {
            type: "supabase",
            category: `db.${i}`,
            message: p
          },
          E = {};
        return d.length && (E.query = d), Object.keys(u).length && (E.body = u), Object.keys(E).length && (R.data = E), ZN(R), v;
      }, v => {
        throw g && (U5(g, 500), g.end()), v;
      }).then(...r));
    }
  }), df(e.prototype.then));
}
function Sye(e) {
  for (const n of b4) uf(e.prototype[n]) || (e.prototype[n] = new Proxy(e.prototype[n], {
    apply(a, r, s) {
      const o = Reflect.apply(a, r, s),
        i = o.constructor;
      return gn && Sn.log(`Instrumenting ${n} operation's PostgRESTFilterBuilder`), Rye(i), o;
    }
  }), df(e.prototype[n]));
}
var yye = e => {
    if (!e) {
      gn && Sn.warn("Supabase integration was not installed because no Supabase client was provided.");
      return;
    }
    const n = e.constructor === Function ? e : e.constructor;
    Eye(n), fye(e);
  },
  Cye = "Supabase",
  Iye = e => ({
    setupOnce() {
      yye(e);
    },
    name: Cye
  }),
  pgt = e => Iye(e.supabaseClient);
T();
var Aye = 10,
  Nye = "ZodErrors";
function Mye(e) {
  return Vc(e) && e.name === "ZodError" && Array.isArray(e.issues);
}
function Oye(e) {
  return {
    ...e,
    path: "path" in e && Array.isArray(e.path) ? e.path.join(".") : void 0,
    keys: "keys" in e ? JSON.stringify(e.keys) : void 0,
    unionErrors: "unionErrors" in e ? JSON.stringify(e.unionErrors) : void 0
  };
}
function Pye(e) {
  return e.map(n => typeof n == "number" ? "<array>" : n).join(".");
}
function bye(e) {
  const n = new Set();
  for (const r of e.issues) {
    const s = Pye(r.path);
    s.length > 0 && n.add(s);
  }
  const a = Array.from(n);
  if (a.length === 0) {
    let r = "variable";
    if (e.issues.length > 0) {
      const s = e.issues[0];
      s !== void 0 && "expected" in s && typeof s.expected == "string" && (r = s.expected);
    }
    return `Failed to validate ${r}`;
  }
  return `Failed to validate keys: ${GN(a.join(", "), 100)}`;
}
function Dye(e, n = !1, a, r) {
  if (!a.exception?.values || !r.originalException || !Mye(r.originalException) || r.originalException.issues.length === 0) return a;
  try {
    const o = (n ? r.originalException.issues : r.originalException.issues.slice(0, e)).map(Oye);
    return n && (Array.isArray(r.attachments) || (r.attachments = []), r.attachments.push({
      filename: "zod_issues.json",
      data: JSON.stringify({
        issues: o
      })
    })), {
      ...a,
      exception: {
        ...a.exception,
        values: [{
          ...a.exception.values[0],
          value: bye(r.originalException)
        }, ...a.exception.values.slice(1)]
      },
      extra: {
        ...a.extra,
        "zoderror.issues": o.slice(0, e)
      }
    };
  } catch (s) {
    return {
      ...a,
      extra: {
        ...a.extra,
        "zoderrors sentry integration parse error": {
          message: "an exception was thrown while processing ZodError within applyZodErrorsToEvent()",
          error: s instanceof Error ? `${s.name}: ${s.message}
${s.stack}` : "unknown"
        }
      }
    };
  }
}
var Uye = (e = {}) => {
    const n = e.limit ?? Aye;
    return {
      name: Nye,
      processEvent(a, r) {
        return Dye(n, e.saveZodIssuesAsAttachment, a, r);
      }
    };
  },
  _gt = Uye;
T();
var Tgt = e => ({
  name: "ThirdPartyErrorsFilter",
  setup(n) {
    n.on("beforeEnvelope", a => {
      J5(a, (r, s) => {
        if (s === "event") {
          const o = Array.isArray(r) ? r[1] : void 0;
          o && (S4(o), r[1] = o);
        }
      });
    }), n.on("applyFrameMetadata", a => {
      if (a.type) return;
      const r = n.getOptions().stackParser;
      R4(r, a);
    });
  },
  processEvent(n) {
    const a = wye(n);
    if (a) {
      const r = e.behaviour === "drop-error-if-contains-third-party-frames" || e.behaviour === "apply-tag-if-contains-third-party-frames" ? "some" : "every";
      if (a[r](o => !o.some(i => e.filterKeys.includes(i)))) {
        if (e.behaviour === "drop-error-if-contains-third-party-frames" || e.behaviour === "drop-error-if-exclusively-contains-third-party-frames") return null;
        n.tags = {
          ...n.tags,
          third_party_code: !0
        };
      }
    }
    return n;
  }
});
function wye(e) {
  const n = DN(e);
  if (n) return n.filter(a => !!a.filename && (a.lineno ?? a.colno) != null).map(a => a.module_metadata ? Object.keys(a.module_metadata).filter(r => r.startsWith(U4)).map(r => r.slice(U4.length)) : []);
}
var U4 = "_sentryBundlerPluginAppKey:";
T();
var Lye = "Console",
  ggt = (e = {}) => {
    const n = new Set(e.levels || zh);
    return {
      name: Lye,
      setup(a) {
        aM(({
          args: r,
          level: s
        }) => {
          yt() !== a || !n.has(s) || Gye(s, r);
        });
      }
    };
  };
function Gye(e, n) {
  const a = {
    category: "console",
    data: {
      arguments: n,
      logger: "console"
    },
    level: C4(e),
    message: w4(n)
  };
  if (e === "assert") if (n[0] === !1) {
    const r = n.slice(1);
    a.message = r.length > 0 ? `Assertion failed: ${w4(r)}` : "Assertion failed", a.data.arguments = r;
  } else return;
  ZN(a, {
    input: n,
    level: e
  });
}
function w4(e) {
  return "util" in Wn && typeof Wn.util.format == "function" ? Wn.util.format(...e) : xN(e, " ");
}
T(), T(), T();
var xye = 100,
  Bye = 10,
  pf = "flag.evaluation.";
function L4(e) {
  const a = Mo().getScopeData().contexts.flags,
    r = a ? a.values : [];
  return r.length && (e.contexts === void 0 && (e.contexts = {}), e.contexts.flags = {
    values: [...r]
  }), e;
}
function G4(e, n, a = xye) {
  const r = Mo().getScopeData().contexts;
  r.flags || (r.flags = {
    values: []
  });
  const s = r.flags.values;
  Fye(s, e, n, a);
}
function Fye(e, n, a, r) {
  if (typeof a != "boolean") return;
  if (e.length > r) {
    gn && Sn.error(`[Feature Flags] insertToFlagBuffer called on a buffer larger than maxSize=${r}`);
    return;
  }
  const s = e.findIndex(o => o.flag === n);
  s !== -1 && e.splice(s, 1), e.length === r && e.shift(), e.push({
    flag: n,
    result: a
  });
}
function x4(e, n, a = Bye) {
  if (typeof n != "boolean") return;
  const r = $5();
  if (!r) return;
  const s = ir(r).data;
  if (`${pf}${e}` in s) {
    r.setAttribute(`${pf}${e}`, n);
    return;
  }
  Object.keys(s).filter(i => i.startsWith(pf)).length < a && r.setAttribute(`${pf}${e}`, n);
}
var kgt = () => ({
  name: "FeatureFlags",
  processEvent(e, n, a) {
    return L4(e);
  },
  addFeatureFlag(e, n) {
    G4(e, n), x4(e, n);
  }
});
T();
var vgt = ({
  growthbookClass: e
}) => ({
  name: "GrowthBook",
  setupOnce() {
    const n = e.prototype;
    typeof n.isOn == "function" && LN(n, "isOn", B4), typeof n.getFeatureValue == "function" && LN(n, "getFeatureValue", B4);
  },
  processEvent(n, a, r) {
    return L4(n);
  }
});
function B4(e) {
  return function (...n) {
    const a = n[0],
      r = e.apply(this, n);
    return typeof a == "string" && typeof r == "boolean" && (G4(a, r), x4(a, r)), r;
  };
}
T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T();
function F4(e, n, a) {
  return "util" in Wn && typeof Wn.util.format == "function" ? Wn.util.format(...e) : qye(e, n, a);
}
function qye(e, n, a) {
  return e.map(r => wRe(r) ? String(r) : JSON.stringify(YN(r, n, a))).join(" ");
}
function Hye(e) {
  return /%[sdifocO]/.test(e);
}
function Vye(e, n) {
  const a = {},
    r = new Array(n.length).fill("{}").join(" ");
  return a["sentry.message.template"] = `${e} ${r}`, n.forEach((s, o) => {
    a[`sentry.message.parameter.${o}`] = s;
  }), a;
}
var Wye = "ConsoleLogs",
  q4 = {
    [Yc]: "auto.log.console"
  },
  Kye = (e = {}) => {
    const n = e.levels || zh;
    return {
      name: Wye,
      setup(a) {
        const {
          enableLogs: r,
          normalizeDepth: s = 3,
          normalizeMaxBreadth: o = 1e3
        } = a.getOptions();
        if (!r) {
          gn && Sn.warn("`enableLogs` is not enabled, ConsoleLogs integration disabled");
          return;
        }
        aM(({
          args: i,
          level: l
        }) => {
          if (yt() !== a || !n.includes(l)) return;
          const m = i[0],
            d = i.slice(1);
          if (l === "assert") {
            if (!m) {
              const g = d.length > 0 ? `Assertion failed: ${F4(d, s, o)}` : "Assertion failed";
              p4({
                level: "error",
                message: g,
                attributes: q4
              });
            }
            return;
          }
          const u = l === "log",
            p = i.length > 1 && typeof i[0] == "string" && !Hye(i[0]),
            _ = {
              ...q4,
              ...(p ? Vye(m, d) : {})
            };
          p4({
            level: u ? "info" : l,
            message: F4(i, s, o),
            severityNumber: u ? 10 : void 0,
            attributes: _
          });
        });
      }
    };
  },
  hgt = Kye;
T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T();
var $ye = ["response.output_item.added", "response.function_call_arguments.delta", "response.function_call_arguments.done", "response.output_item.done"],
  fgt = ["response.created", "response.in_progress", "response.failed", "response.completed", "response.incomplete", "response.queued", "response.output_text.delta", ...$ye];
T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T();
var zye = class extends Error {
  constructor(e, n = "warn") {
    super(e), this.message = e, this.logLevel = n;
  }
};
T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T();
var H4 = [],
  V4 = [];
function _f(e, n) {
  H4.push(e);
  try {
    return n();
  } finally {
    H4.pop();
  }
}
function Yye(e, n) {
  V4.push(e);
  try {
    return n();
  } finally {
    V4.pop();
  }
}
T();
var W4 = class {
    constructor() {
      this._actual = null, this._actualOk = null, this._actualErr = null, this._hasValue = !1, this._value = null, this._hasErr = !1, this._err = null;
    }
    get [Symbol.toStringTag]() {
      return this.toString();
    }
    _ensureActual() {
      return this._actual || (this._actual = new Promise((e, n) => {
        this._actualOk = e, this._actualErr = n, this._hasValue && this._actualOk(this._value), this._hasErr && this._actualErr(this._err);
      })), this._actual;
    }
    resolveOk(e) {
      this._hasValue || this._hasErr || (this._hasValue = !0, this._value = e, this._actual && this._actualOk(e));
    }
    resolveErr(e) {
      this._hasValue || this._hasErr || (this._hasErr = !0, this._err = e, this._actual ? this._actualErr(e) : On(e));
    }
    then(e, n) {
      return this._ensureActual().then(e, n);
    }
    catch(e) {
      return this._ensureActual().then(void 0, e);
    }
    finally(e) {
      return this._ensureActual().finally(e);
    }
  },
  jye = class extends W4 {
    constructor() {
      super(), this._hasErr = !0, this._err = new Fa();
    }
  };
T();
var Xye = !1;
function Kl() {
  return Xye;
}
var K4, $4;
function tM(e, n) {
  try {
    return JSON.stringify(e, n);
  } catch {
    return "null";
  }
}
function Wp(e, n = null, a) {
  return a ? Yye(a, () => JSON.parse(e, n)) : JSON.parse(e, n);
}
var rM = "$$ref$$",
  Jye = {
    [rM]: -1
  };
function z4(e, n = null, a = !1) {
  const r = [];
  return {
    jsonString: (a ? tM : JSON.stringify)(e, (o, i) => {
      if (typeof i > "u") return Jye;
      if (typeof i == "object") {
        if (i instanceof $) {
          const l = r.push(i) - 1;
          return {
            [rM]: l
          };
        }
        if (n) return n(o, i);
      }
      return i;
    }),
    referencedBuffers: r
  };
}
function Y4(e, n, a, r) {
  return Wp(e, (s, o) => {
    if (o) {
      const i = o[rM];
      if (typeof i == "number") return n[i];
      if (a && o.$mid === Vn.Uri) return a.transformIncoming(o);
    }
    return o;
  }, r);
}
function j4(e, n) {
  return JSON.stringify(e, n);
}
var sM = /^[\w\-.:]+$/;
function oM(e, n) {
  if ((e.endsWith(".$acceptValue") || e.endsWith(".$initializeExtensionStorage") || e.endsWith(".$setValue")) && n.length >= 2 && typeof n[1] == "string") return {
    extensionId: n[1]
  };
  if ((e === "MainThreadCommands.$executeCommand" || e === "ExtHostCommands.$executeContributedCommand") && typeof n[0] == "string" && n[0].length > 0 && n[0].length <= Tf && sM.test(n[0])) return {
    commandId: n[0]
  };
  if (e === "ExtHostDocuments.$acceptModelChanged" && n.length >= 2 && n[1] && typeof n[1] == "object") {
    const a = n[1],
      r = Array.isArray(a.changes) ? a.changes : void 0;
    let s;
    if (r) {
      s = 0;
      for (const o of r) {
        const i = typeof o?.text == "string" ? o.text.length : 0;
        i > s && (s = i);
      }
    }
    return {
      uriScheme: typeof n[0]?.scheme == "string" ? n[0].scheme : void 0,
      isFlush: typeof a.isFlush == "boolean" ? a.isFlush : void 0,
      numChanges: r?.length,
      maxChangeLength: s
    };
  }
  return {};
}
var Tf = 96;
function Kp(e, n) {
  switch (e) {
    case "ExtHostCommands.$executeContributedCommand":
    case "ExtHostCursor.$getEverythingProviderRunCommand":
      {
        const a = n.length > 0 ? n[0] : void 0;
        return typeof a == "string" && a.length > 0 && a.length <= Tf ? `${e}[${a}]` : e;
      }
    default:
      return e;
  }
}
var Qye = new Set(["ExtHostTunnelService.$registerCandidateFinder"]);
function Zye(e) {
  return e ? (n, a) => a && a.$mid === Vn.Uri ? e.transformOutgoing(a) : a : null;
}
var $t = !1,
  X4 = !1;
function J4(e) {
  X4 = e;
}
var gf = 0;
function Q4(e, n) {
  const a = e === "MainThreadCommands.$executeCommand";
  if (!a && e !== "MainThreadCommands.$fireCommandActivationEvent") return;
  const r = n[0];
  if (!(typeof r != "string" || r.length === 0 || r.length > Tf || !sM.test(r))) {
    if (a && r === "setContext") {
      const s = Array.isArray(n[1]) ? n[1][0] : void 0;
      if (typeof s == "string" && s.length > 0 && s.length <= Tf && sM.test(s)) return `setContext:${s}`;
    }
    return r;
  }
}