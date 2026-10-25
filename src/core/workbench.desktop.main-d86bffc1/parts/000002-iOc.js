function iOc(e) {
  return e.split(",").map(t => {
    const n = t.indexOf("=");
    if (n === -1) return [];
    const i = t.slice(0, n),
      r = t.slice(n + 1);
    return [i, r].map(s => {
      try {
        return decodeURIComponent(s.trim());
      } catch {
        return;
      }
    });
  }).reduce((t, [n, i]) => (n && i && (t[n] = i), t), {});
}
function rOc(e) {
  if (Object.keys(e).length !== 0) return Object.entries(e).reduce((t, [n, i], r) => {
    const s = `${encodeURIComponent(n)}=${encodeURIComponent(i)}`,
      o = r === 0 ? s : `${t},${s}`;
    return o.length > UZr ? (np && Jr.warn(`Not adding key: ${n} with val: ${i} to baggage header due to exceeding baggage size limits.`), t) : o;
  }, "");
}
var Bfn,
  BZr,
  UZr,
  OOt = W({
    "baggage.js"() {
      "use strict";

      I(), EE(), tw(), g5(), Bfn = "sentry-", BZr = /^sentry-/, UZr = 8192;
    }
  });
function X2g(e) {
  return e === "http" || e === "https";
}
function Kle(e, t = !1) {
  const {
    host: n,
    path: i,
    pass: r,
    port: s,
    projectId: o,
    protocol: a,
    publicKey: c
  } = e;
  return `${a}://${c}${t && r ? `:${r}` : ""}@${n}${s ? `:${s}` : ""}/${i && `${i}/`}${o}`;
}
function $Zr(e) {
  const t = cOc.exec(e);
  if (!t) {
    ORe(() => {
      console.error(`Invalid Sentry Dsn: ${e}`);
    });
    return;
  }
  const [n, i, r = "", s = "", o = "", a = ""] = t.slice(1);
  let c = "",
    l = a;
  const u = l.split("/");
  if (u.length > 1 && (c = u.slice(0, -1).join("/"), l = u.pop()), l) {
    const h = l.match(/^\d+/);
    h && (l = h[0]);
  }
  return sOc({
    host: s,
    pass: r,
    path: c,
    projectId: l,
    port: o,
    protocol: n,
    publicKey: i
  });
}
function sOc(e) {
  return {
    protocol: e.protocol,
    publicKey: e.publicKey || "",
    pass: e.pass || "",
    host: e.host,
    port: e.port || "",
    path: e.path || "",
    projectId: e.projectId
  };
}
function Z2g(e) {
  if (!np) return !0;
  const {
    port: t,
    projectId: n,
    protocol: i
  } = e;
  return ["protocol", "publicKey", "host", "projectId"].find(o => e[o] ? !1 : (Jr.error(`Invalid Sentry Dsn: ${o} missing`), !0)) ? !1 : n.match(/^\d+$/) ? X2g(i) ? t && isNaN(parseInt(t, 10)) ? (Jr.error(`Invalid Sentry Dsn: Invalid port ${t}`), !1) : !0 : (Jr.error(`Invalid Sentry Dsn: Invalid protocol ${i}`), !1) : (Jr.error(`Invalid Sentry Dsn: Invalid projectId ${n}`), !1);
}
function Q2g(e) {
  return e.match(aOc)?.[1];
}
function oOc(e) {
  const t = e.getOptions(),
    {
      host: n
    } = e.getDsn() || {};
  let i;
  return t.orgId ? i = String(t.orgId) : n && (i = Q2g(n)), i;
}
function HZr(e) {
  const t = typeof e == "string" ? $Zr(e) : sOc(e);
  if (!(!t || !Z2g(t))) return t;
}
var aOc,
  cOc,
  ECe = W({
    "dsn.js"() {
      "use strict";

      I(), EE(), tw(), aOc = /^o(\d+)\./, cOc = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)([\w.-]+)(?::(\d+))?\/(.+)/;
    }
  });
function kKe(e) {
  if (typeof e == "boolean") return Number(e);
  const t = typeof e == "string" ? parseFloat(e) : e;
  if (!(typeof t != "number" || isNaN(t) || t < 0 || t > 1)) return t;
}
var Ufn = W({
  "parseSampleRate.js"() {
    "use strict";

    I();
  }
});
function lOc(e) {
  if (!e) return;
  const t = e.match(v_i);
  if (!t) return;
  let n;
  return t[3] === "1" ? n = !0 : t[3] === "0" && (n = !1), {
    traceId: t[1],
    parentSampled: n,
    parentSpanId: t[2]
  };
}
function f_i(e, t) {
  const n = lOc(e),
    i = g_i(t);
  if (!n?.traceId) return {
    traceId: qle(),
    sampleRand: Math.random()
  };
  const r = J2g(n, i);
  i && (i.sample_rand = r.toString());
  const {
    traceId: s,
    parentSpanId: o,
    parentSampled: a
  } = n;
  return {
    traceId: s,
    parentSpanId: o,
    sampled: a,
    dsc: i || {},
    sampleRand: r
  };
}
function WZr(e = qle(), t = zle(), n) {
  let i = "";
  return n !== void 0 && (i = n ? "-1" : "-0"), `${e}-${t}${i}`;
}
function uOc(e = qle(), t = zle(), n) {
  return `00-${e}-${t}-${n ? "01" : "00"}`;
}
function J2g(e, t) {
  const n = kKe(t?.sample_rand);
  if (n !== void 0) return n;
  const i = kKe(t?.sample_rate);
  return i && e?.parentSampled !== void 0 ? e.parentSampled ? Math.random() * i : i + Math.random() * (1 - i) : Math.random();
}
function dOc(e, t) {
  const n = oOc(e);
  return t && n && t !== n ? (Jr.log(`Won't continue trace because org IDs don't match (incoming baggage: ${t}, SDK options: ${n})`), !1) : (e.getOptions().strictTraceContinuation || !1) && (t && !n || !t && n) ? (Jr.log(`Starting a new trace because strict trace continuation is enabled but one org ID is missing (incoming baggage: ${t}, Sentry client: ${n})`), !1) : !0;
}
var v_i,
  __i = W({
    "tracing.js"() {
      "use strict";

      I(), tw(), OOt(), ECe(), Ufn(), _Ke(), v_i = new RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$");
    }
  });
function eOg(e) {
  const {
      spanId: t,
      traceId: n
    } = e.spanContext(),
    {
      data: i,
      op: r,
      parent_span_id: s,
      status: o,
      origin: a,
      links: c
    } = nv(e);
  return {
    parent_span_id: s,
    span_id: t,
    trace_id: n,
    data: i,
    op: r,
    status: o,
    origin: a,
    links: c
  };
}
function GZr(e) {
  const {
      spanId: t,
      traceId: n,
      isRemote: i
    } = e.spanContext(),
    r = i ? t : nv(e).parent_span_id,
    s = Ofn(e).scope,
    o = i ? s?.getPropagationContext().propagationSpanId || zle() : t;
  return {
    parent_span_id: r,
    span_id: o,
    trace_id: n
  };
}
function b_i(e) {
  const {
      traceId: t,
      spanId: n
    } = e.spanContext(),
    i = HRe(e);
  return WZr(t, n, i);
}
function tOg(e) {
  const {
      traceId: t,
      spanId: n
    } = e.spanContext(),
    i = HRe(e);
  return uOc(t, n, i);
}
function jZr(e) {
  if (e && e.length > 0) return e.map(({
    context: {
      spanId: t,
      traceId: n,
      traceFlags: i,
      ...r
    },
    attributes: s
  }) => ({
    span_id: t,
    trace_id: n,
    sampled: i === y_i,
    attributes: s,
    ...r
  }));
}
function wKe(e) {
  return typeof e == "number" ? hOc(e) : Array.isArray(e) ? e[0] + e[1] / 1e9 : e instanceof Date ? hOc(e.getTime()) : rR();
}
function hOc(e) {
  return e > 9999999999 ? e / 1e3 : e;
}
function nv(e) {
  if (iOg(e)) return e.getSpanJSON();
  const {
    spanId: t,
    traceId: n
  } = e.spanContext();
  if (nOg(e)) {
    const {
        attributes: i,
        startTime: r,
        name: s,
        endTime: o,
        status: a,
        links: c
      } = e,
      l = "parentSpanId" in e ? e.parentSpanId : "parentSpanContext" in e ? e.parentSpanContext?.spanId : void 0;
    return {
      span_id: t,
      trace_id: n,
      data: i,
      description: s,
      parent_span_id: l,
      start_timestamp: wKe(r),
      timestamp: wKe(o) || void 0,
      status: VZr(a),
      op: i[r1],
      origin: i[VC],
      links: jZr(c)
    };
  }
  return {
    span_id: t,
    trace_id: n,
    start_timestamp: 0,
    data: {}
  };
}
function nOg(e) {
  const t = e;
  return !!t.attributes && !!t.startTime && !!t.name && !!t.endTime && !!t.status;
}
function iOg(e) {
  return typeof e.getSpanJSON == "function";
}
function HRe(e) {
  const {
    traceFlags: t
  } = e.spanContext();
  return t === y_i;
}
function VZr(e) {
  if (!(!e || e.code === LZr)) return e.code === Nfn ? "ok" : e.message || "internal_error";
}
function qZr(e, t) {
  const n = e[S_i] || e;
  EW(t, S_i, n), e[CKe] ? e[CKe].add(t) : EW(e, CKe, new Set([t]));
}
function rOg(e, t) {
  e[CKe] && e[CKe].delete(t);
}
function ymt(e) {
  const t = new Set();
  function n(i) {
    if (!t.has(i) && HRe(i)) {
      t.add(i);
      const r = i[CKe] ? Array.from(i[CKe]) : [];
      for (const s of r) n(s);
    }
  }
  return n(e), Array.from(t);
}
function _M(e) {
  return e[S_i] || e;
}
function bM() {
  const e = wCe(),
    t = bKe(e);
  return t.getActiveSpan ? t.getActiveSpan() : DOt(tv());
}
function zZr() {
  XZr || (ORe(() => {
    console.warn("[Sentry] Returning null from `beforeSendSpan` is disallowed. To drop certain spans, configure the respective integrations directly or use `ignoreSpans`.");
  }), XZr = !0);
}
function KZr(e, t) {
  e.updateName(t), e.setAttributes({
    [JL]: "custom",
    [Mfn]: t
  });
}
var YZr,
  y_i,
  XZr,
  CKe,
  S_i,
  xW = W({
    "spanUtils.js"() {
      "use strict";

      I(), Afn(), wfe(), UT(), g6(), NOt(), Ffn(), pV(), _Ke(), Vle(), __i(), tw(), fmt(), YZr = 0, y_i = 1, XZr = !1, CKe = "_sentryChildSpans", S_i = "_sentryRootSpan";
    }
  });
function $fn() {
  if (ZZr) return;
  function e() {
    const t = bM(),
      n = t && _M(t);
    if (n) {
      const i = "internal_error";
      np && Jr.log(`[Tracing] Root span: ${i} -> Global error occurred`), n.setStatus({
        code: A0,
        message: i
      });
    }
  }
  e.tag = "sentry_tracingErrorCallback", ZZr = !0, i_i(e), s_i(e);
}
var ZZr,
  sOg = W({
    "errors.js"() {
      "use strict";

      I(), EE(), R2c(), M2c(), tw(), xW(), NOt(), ZZr = !1;
    }
  });
function i$(e) {
  if (typeof __SENTRY_TRACING__ == "boolean" && !__SENTRY_TRACING__) return !1;
  const t = e || Gu()?.getOptions();
  return !!t && (t.tracesSampleRate != null || !!t.tracesSampler);
}
var FOt = W({
  "hasSpansEnabled.js"() {
    "use strict";

    I(), UT();
  }
});
function pOc(e) {
  Jr.log(`Ignoring span ${e.op} - ${e.description} because it matches \`ignoreSpans\`.`);
}
function k_i(e, t) {
  if (!t?.length || !e.description) return !1;
  for (const n of t) {
    if (aOg(n)) {
      if (Efn(e.description, n)) return np && pOc(e), !0;
      continue;
    }
    if (!n.name && !n.op) continue;
    const i = n.name ? Efn(e.description, n.name) : !0,
      r = n.op ? e.op && Efn(e.op, n.op) : !0;
    if (i && r) return np && pOc(e), !0;
  }
  return !1;
}
function oOg(e, t) {
  const n = t.parent_span_id,
    i = t.span_id;
  if (n) for (const r of e) r.parent_span_id === i && (r.parent_span_id = n);
}
function aOg(e) {
  return typeof e == "string" || e instanceof RegExp;
}
var QZr = W({
    "should-ignore-span.js"() {
      "use strict";

      I(), EE(), tw(), BRe();
    }
  }),
  Smt,
  w_i = W({
    "constants.js"() {
      "use strict";

      I(), Smt = "production";
    }
  });
function C_i(e, t) {
  EW(e, eQr, t);
}
function JZr(e, t) {
  const n = t.getOptions(),
    {
      publicKey: i
    } = t.getDsn() || {},
    r = {
      environment: n.environment || Smt,
      release: n.release,
      public_key: i,
      trace_id: e,
      org_id: oOc(t)
    };
  return t.emit("createDsc", r), r;
}
function T_i(e, t) {
  const n = t.getPropagationContext();
  return n.dsc || JZr(n.traceId, e);
}
function Yle(e) {
  const t = Gu();
  if (!t) return {};
  const n = _M(e),
    i = nv(n),
    r = i.data,
    s = n.spanContext().traceState,
    o = s?.get("sentry.sample_rate") ?? r[yKe] ?? r[Rfn];
  function a(f) {
    return (typeof o == "number" || typeof o == "string") && (f.sample_rate = `${o}`), f;
  }
  const c = n[eQr];
  if (c) return a(c);
  const l = s?.get("sentry.dsc"),
    u = l && g_i(l);
  if (u) return a(u);
  const h = JZr(e.spanContext().traceId, t),
    p = r[JL],
    g = i.description;
  return p !== "url" && g && (h.transaction = g), i$() && (h.sampled = String(HRe(n)), h.sample_rand = s?.get("sentry.sample_rand") ?? Ofn(n).scope?.getPropagationContext().sampleRand.toString()), a(h), t.emit("createDsc", h, n), h;
}
function mOc(e) {
  const t = Yle(e);
  return FZr(t);
}
var eQr,
  TKe = W({
    "dynamicSamplingContext.js"() {
      "use strict";

      I(), w_i(), UT(), g6(), OOt(), ECe(), FOt(), pV(), xW(), Ffn(), eQr = "_frozenDsc";
    }
  }),
  Tfe,
  E_i = W({
    "sentryNonRecordingSpan.js"() {
      "use strict";

      I(), _Ke(), xW(), Tfe = class {
        constructor(e = {}) {
          this._traceId = e.traceId || qle(), this._spanId = e.spanId || zle();
        }
        spanContext() {
          return {
            spanId: this._spanId,
            traceId: this._traceId,
            traceFlags: YZr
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
function gV(e, t = 100, n = 1 / 0) {
  try {
    return tQr("", e, t, n);
  } catch (i) {
    return {
      ERROR: `**non-serializable** (${i})`
    };
  }
}
function Hfn(e, t = 3, n = 100 * 1024) {
  const i = gV(e, t);
  return hOg(i) > n ? Hfn(e, t - 1, n) : i;
}
function tQr(e, t, n = 1 / 0, i = 1 / 0, r = mOg()) {
  const [s, o] = r;
  if (t == null || ["boolean", "string"].includes(typeof t) || typeof t == "number" && Number.isFinite(t)) return t;
  if (lOg(t)) return "[SolidStore]";
  const a = cOg(e, t);
  if (!a.startsWith("[object ")) return a;
  if (t.__sentry_skip_normalization__) return t;
  const c = typeof t.__sentry_override_normalization_depth__ == "number" ? t.__sentry_override_normalization_depth__ : n;
  if (c === 0) return a.replace("object ", "");
  if (s(t)) return "[Circular ~]";
  const l = t;
  if (l && typeof l.toJSON == "function") try {
    const g = l.toJSON();
    return tQr("", g, c - 1, i, r);
  } catch {}
  const u = Array.isArray(t) ? [] : {};
  let h = 0;
  const p = wZr(t);
  for (const g in p) {
    if (!Object.prototype.hasOwnProperty.call(p, g)) continue;
    if (h >= i) {
      u[g] = "[MaxProperties ~]";
      break;
    }
    const f = Object.getOwnPropertyDescriptor(p, g);
    if (g === "children" && f && !("value" in f)) {
      u[g] = "[Getter]", h++;
      continue;
    }
    const v = p[g];
    u[g] = tQr(g, v, c - 1, i, r), h++;
  }
  return o(t), u;
}
function cOg(e, t) {
  try {
    if (e === "domain" && t && typeof t == "object" && t._events) return "[Domain]";
    if (e === "domainEmitter") return "[DomainEmitter]";
    if (typeof global < "u" && t === global) return "[Global]";
    if (typeof window < "u" && t === window) return "[Window]";
    if (typeof document < "u" && t === document) return "[Document]";
    if (SZr(t)) return "[VueViewModel]";
    if (L2c(t)) return "[SyntheticEvent]";
    if (typeof t == "number" && !Number.isFinite(t)) return `[${t}]`;
    if (typeof t == "function") return `[Function: ${oY(t)}]`;
    if (typeof t == "symbol") return `[${String(t)}]`;
    if (typeof t == "bigint") return `[BigInt: ${String(t)}]`;
    const n = uOg(t);
    return /^HTML(\w*)Element$/.test(n) ? `[HTMLElement: ${n}]` : `[object ${n}]`;
  } catch (n) {
    return `**non-serializable** (${n})`;
  }
}
function lOg(e) {
  if (e === null || typeof e != "object") return !1;
  try {
    return Object.getOwnPropertySymbols(e).some(t => t.description === gOc);
  } catch {
    return !1;
  }
}
function uOg(e) {
  const t = Object.getPrototypeOf(e);
  return t?.constructor ? t.constructor.name : "null prototype";
}
function dOg(e) {
  return ~-encodeURI(e).split(/%..|./).length;
}
function hOg(e) {
  return dOg(JSON.stringify(e));
}
function pOg(e, t) {
  const n = t.replace(/\\/g, "/").replace(/[|\\{}()[\]^$+*?.]/g, "\\$&");
  let i = e;
  try {
    i = decodeURI(e);
  } catch {}
  return i.replace(/\\/g, "/").replace(/webpack:\/?/g, "").replace(new RegExp(`(file://)?/*${n}/*`, "ig"), "app:///");
}
function mOg() {
  const e = new WeakSet();
  function t(i) {
    return e.has(i) ? !0 : (e.add(i), !1);
  }
  function n(i) {
    e.delete(i);
  }
  return [t, n];
}
var gOc,
  kmt = W({
    "normalize.js"() {
      "use strict";

      I(), g5(), pV(), hmt(), gOc = "solid-proxy";
    }
  });
function ZJ(e, t = []) {
  return [e, t];
}
function fOc(e, t) {
  const [n, i] = e;
  return [n, [...i, t]];
}
function WRe(e, t) {
  const n = e[1];
  for (const i of n) {
    const r = i[0].type;
    if (t(i, r)) return !0;
  }
  return !1;
}
function nQr(e, t) {
  return WRe(e, (n, i) => t.includes(i));
}
function I_i(e) {
  const t = TOt(Og);
  return t.encodePolyfill ? t.encodePolyfill(e) : new TextEncoder().encode(e);
}
function gOg(e) {
  const t = TOt(Og);
  return t.decodePolyfill ? t.decodePolyfill(e) : new TextDecoder().decode(e);
}
function BOt(e) {
  const [t, n] = e;
  let i = JSON.stringify(t);
  function r(s) {
    typeof i == "string" ? i = typeof s == "string" ? i + s : [I_i(i), s] : i.push(typeof s == "string" ? I_i(s) : s);
  }
  for (const s of n) {
    const [o, a] = s;
    if (r(`
${JSON.stringify(o)}
`), typeof a == "string" || a instanceof Uint8Array) r(a);else {
      let c;
      try {
        c = JSON.stringify(a);
      } catch {
        c = JSON.stringify(gV(a));
      }
      r(c);
    }
  }
  return typeof i == "string" ? i : fOg(i);
}
function fOg(e) {
  const t = e.reduce((r, s) => r + s.length, 0),
    n = new Uint8Array(t);
  let i = 0;
  for (const r of e) n.set(r, i), i += r.length;
  return n;
}
function iQr(e) {
  let t = typeof e == "string" ? I_i(e) : e;
  function n(o) {
    const a = t.subarray(0, o);
    return t = t.subarray(o + 1), a;
  }
  function i() {
    let o = t.indexOf(10);
    return o < 0 && (o = t.length), JSON.parse(gOg(n(o)));
  }
  const r = i(),
    s = [];
  for (; t.length;) {
    const o = i(),
      a = typeof o.length == "number" ? o.length : void 0;
    s.push([o, a ? n(a) : i()]);
  }
  return [r, s];
}
function vOc(e) {
  return [{
    type: "span"
  }, e];
}
function _Oc(e) {
  const t = typeof e.data == "string" ? I_i(e.data) : e.data;
  return [{
    type: "attachment",
    length: t.length,
    filename: e.filename,
    content_type: e.contentType,
    attachment_type: e.attachmentType
  }, t];
}
function rQr(e) {
  return bOc[e];
}
function UOt(e) {
  if (!e?.sdk) return;
  const {
    name: t,
    version: n
  } = e.sdk;
  return {
    name: t,
    version: n
  };
}
function sQr(e, t, n, i) {
  const r = e.sdkProcessingMetadata?.dynamicSamplingContext;
  return {
    event_id: e.event_id,
    sent_at: new Date().toISOString(),
    ...(t && {
      sdk: t
    }),
    ...(!!n && i && {
      dsn: Kle(i)
    }),
    ...(r && {
      trace: r
    })
  };
}
var bOc,
  Xle = W({
    "envelope.js"() {
      "use strict";

      I(), wfe(), ECe(), kmt(), M3(), bOc = {
        session: "session",
        sessions: "session",
        attachment: "attachment",
        transaction: "transaction",
        event: "error",
        client_report: "internal",
        user_report: "default",
        profile: "profile",
        profile_chunk: "profile",
        replay_event: "replay",
        replay_recording: "replay",
        check_in: "monitor",
        feedback: "feedback",
        span: "span",
        raw_security: "security",
        log: "log_item",
        metric: "metric",
        trace_metric: "metric"
      };
    }
  });
function vOg(e, t) {
  if (!t) return e;
  const n = e.sdk || {};
  return e.sdk = {
    ...n,
    name: n.name || t.name,
    version: n.version || t.version,
    integrations: [...(e.sdk?.integrations || []), ...(t.integrations || [])],
    packages: [...(e.sdk?.packages || []), ...(t.packages || [])],
    settings: e.sdk?.settings || t.settings ? {
      ...e.sdk?.settings,
      ...t.settings
    } : void 0
  }, e;
}
function yOc(e, t, n, i) {
  const r = UOt(n),
    s = {
      sent_at: new Date().toISOString(),
      ...(r && {
        sdk: r
      }),
      ...(!!i && t && {
        dsn: Kle(t)
      })
    },
    o = "aggregates" in e ? [{
      type: "sessions"
    }, e] : [{
      type: "session"
    }, e.toJSON()];
  return ZJ(s, [o]);
}
function SOc(e, t, n, i) {
  const r = UOt(n),
    s = e.type && e.type !== "replay_event" ? e.type : "event";
  vOg(e, n?.sdk);
  const o = sQr(e, r, i, t);
  return delete e.sdkProcessingMetadata, ZJ(o, [[{
    type: s
  }, e]]);
}
function kOc(e, t) {
  function n(g) {
    return !!g.trace_id && !!g.public_key;
  }
  const i = Yle(e[0]),
    r = t?.getDsn(),
    s = t?.getOptions().tunnel,
    o = {
      sent_at: new Date().toISOString(),
      ...(n(i) && {
        trace: i
      }),
      ...(!!s && r && {
        dsn: Kle(r)
      })
    },
    {
      beforeSendSpan: a,
      ignoreSpans: c
    } = t?.getOptions() || {},
    l = c?.length ? e.filter(g => !k_i(nv(g), c)) : e,
    u = e.length - l.length;
  u && t?.recordDroppedEvent("before_send", "span", u);
  const h = a ? g => {
      const f = nv(g),
        v = a(f);
      return v || (zZr(), f);
    } : nv,
    p = [];
  for (const g of l) {
    const f = h(g);
    f && p.push(vOc(f));
  }
  return ZJ(o, p);
}
var oQr = W({
  "envelope.js"() {
    "use strict";

    I(), TKe(), ECe(), Xle(), Mre(), QZr(), xW();
  }
});
function wOc(e) {
  if (!np) return;
  const {
      description: t = "< unknown name >",
      op: n = "< unknown op >",
      parent_span_id: i
    } = nv(e),
    {
      spanId: r
    } = e.spanContext(),
    s = HRe(e),
    o = _M(e),
    a = o === e,
    c = `[Tracing] Starting ${s ? "sampled" : "unsampled"} ${a ? "root " : ""}span`,
    l = [`op: ${n}`, `name: ${t}`, `ID: ${r}`];
  if (i && l.push(`parent ID: ${i}`), !a) {
    const {
      op: u,
      description: h
    } = nv(o);
    l.push(`root ID: ${o.spanContext().spanId}`), u && l.push(`root op: ${u}`), h && l.push(`root description: ${h}`);
  }
  Jr.log(`${c}
  ${l.join(`
  `)}`);
}
function COc(e) {
  if (!np) return;
  const {
      description: t = "< unknown name >",
      op: n = "< unknown op >"
    } = nv(e),
    {
      spanId: i
    } = e.spanContext(),
    s = _M(e) === e,
    o = `[Tracing] Finishing "${n}" ${s ? "root " : ""}span "${t}" with ID ${i}`;
  Jr.log(o);
}
var aQr = W({
  "logSpans.js"() {
    "use strict";

    I(), EE(), tw(), xW();
  }
});
function cQr(e, t, n, i = bM()) {
  const r = i && _M(i);
  r && (np && Jr.log(`[Measurement] Setting measurement on root span: ${e} = ${t} ${n}`), r.addEvent(e, {
    [_mt]: t,
    [vmt]: n
  }));
}
function lQr(e) {
  if (!e || e.length === 0) return;
  const t = {};
  return e.forEach(n => {
    const i = n.attributes || {},
      r = i[vmt],
      s = i[_mt];
    typeof r == "string" && typeof s == "number" && (t[n.name] = {
      value: s,
      unit: r
    });
  }), t;
}
var TOc = W({
  "measurement.js"() {
    "use strict";

    I(), EE(), g6(), tw(), xW();
  }
});
function EOc(e) {
  return e && typeof e == "number" || e instanceof Date || Array.isArray(e);
}
function IOc(e) {
  return !!e.start_timestamp && !!e.timestamp && !!e.span_id && !!e.trace_id;
}
function _Og(e) {
  return e instanceof $Ot && e.isStandaloneSpan();
}
function bOg(e) {
  const t = Gu();
  if (!t) return;
  const n = e[1];
  if (!n || n.length === 0) {
    t.recordDroppedEvent("before_send", "span");
    return;
  }
  t.sendEnvelope(e);
}
var uQr,
  $Ot,
  dQr = W({
    "sentrySpan.js"() {
      "use strict";

      I(), UT(), EE(), oQr(), g6(), tw(), _Ke(), xW(), Vle(), TKe(), aQr(), TOc(), Ffn(), uQr = 1e3, $Ot = class {
        constructor(e = {}) {
          this._traceId = e.traceId || qle(), this._spanId = e.spanId || zle(), this._startTime = e.startTimestamp || rR(), this._links = e.links, this._attributes = {}, this.setAttributes({
            [VC]: "manual",
            [r1]: e.op,
            ...e.attributes
          }), this._name = e.name, e.parentSpanId && (this._parentSpanId = e.parentSpanId), "sampled" in e && (this._sampled = e.sampled), e.endTimestamp && (this._endTime = e.endTimestamp), this._events = [], this._isStandaloneSpan = e.isStandalone, this._endTime && this._onSpanEnded();
        }
        addLink(e) {
          return this._links ? this._links.push(e) : this._links = [e], this;
        }
        addLinks(e) {
          return this._links ? this._links.push(...e) : this._links = e, this;
        }
        recordException(e, t) {}
        spanContext() {
          const {
            _spanId: e,
            _traceId: t,
            _sampled: n
          } = this;
          return {
            spanId: e,
            traceId: t,
            traceFlags: n ? y_i : YZr
          };
        }
        setAttribute(e, t) {
          return t === void 0 ? delete this._attributes[e] : this._attributes[e] = t, this;
        }
        setAttributes(e) {
          return Object.keys(e).forEach(t => this.setAttribute(t, e[t])), this;
        }
        updateStartTime(e) {
          this._startTime = wKe(e);
        }
        setStatus(e) {
          return this._status = e, this;
        }
        updateName(e) {
          return this._name = e, this.setAttribute(JL, "custom"), this;
        }
        end(e) {
          this._endTime || (this._endTime = wKe(e), COc(this), this._onSpanEnded());
        }
        getSpanJSON() {
          return {
            data: this._attributes,
            description: this._name,
            op: this._attributes[r1],
            parent_span_id: this._parentSpanId,
            span_id: this._spanId,
            start_timestamp: this._startTime,
            status: VZr(this._status),
            timestamp: this._endTime,
            trace_id: this._traceId,
            origin: this._attributes[VC],
            profile_id: this._attributes[Dfn],
            exclusive_time: this._attributes[SKe],
            measurements: lQr(this._events),
            is_segment: this._isStandaloneSpan && _M(this) === this || void 0,
            segment_id: this._isStandaloneSpan ? _M(this).spanContext().spanId : void 0,
            links: jZr(this._links)
          };
        }
        isRecording() {
          return !this._endTime && !!this._sampled;
        }
        addEvent(e, t, n) {
          np && Jr.log("[Tracing] Adding an event to span:", e);
          const i = EOc(t) ? t : n || rR(),
            r = EOc(t) ? {} : t || {},
            s = {
              name: e,
              time: wKe(i),
              attributes: r
            };
          return this._events.push(s), this;
        }
        isStandaloneSpan() {
          return !!this._isStandaloneSpan;
        }
        _onSpanEnded() {
          const e = Gu();
          if (e && e.emit("spanEnd", this), !(this._isStandaloneSpan || this === _M(this))) return;
          if (this._isStandaloneSpan) {
            this._sampled ? bOg(kOc([this], e)) : (np && Jr.log("[Tracing] Discarding standalone span because its trace was not chosen to be sampled."), e && e.recordDroppedEvent("sample_rate", "span"));
            return;
          }
          const n = this._convertSpanToTransaction();
          n && (Ofn(this).scope || tv()).captureEvent(n);
        }
        _convertSpanToTransaction() {
          if (!IOc(nv(this))) return;
          this._name || (np && Jr.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>");
          const {
              scope: e,
              isolationScope: t
            } = Ofn(this),
            n = e?.getScopeData().sdkProcessingMetadata?.normalizedRequest;
          if (this._sampled !== !0) return;
          const r = ymt(this).filter(l => l !== this && !_Og(l)).map(l => nv(l)).filter(IOc),
            s = this._attributes[JL];
          delete this._attributes[Mfn], r.forEach(l => {
            delete l.data[Mfn];
          });
          const o = {
              contexts: {
                trace: eOg(this)
              },
              spans: r.length > uQr ? r.sort((l, u) => l.start_timestamp - u.start_timestamp).slice(0, uQr) : r,
              start_timestamp: this._startTime,
              timestamp: this._endTime,
              transaction: this._name,
              type: "transaction",
              sdkProcessingMetadata: {
                capturedSpanScope: e,
                capturedSpanIsolationScope: t,
                dynamicSamplingContext: Yle(this)
              },
              request: n,
              ...(s && {
                transaction_info: {
                  source: s
                }
              })
            },
            a = lQr(this._events);
          return a && Object.keys(a).length && (np && Jr.log("[Measurements] Adding measurements to transaction event", JSON.stringify(a, void 0, 2)), o.measurements = a), o;
        }
      };
    }
  });
function Wfn(e, t, n = () => {}, i = () => {}) {
  let r;
  try {
    r = e();
  } catch (s) {
    throw t(s), n(), s;
  }
  return yOg(r, t, n, i);
}
function yOg(e, t, n, i) {
  return gKe(e) ? e.then(r => (n(), i(r), r), r => {
    throw t(r), n(), r;
  }) : (n(), i(e), e);
}
var x_i = W({
  "handleCallbackErrors.js"() {
    "use strict";

    I(), g5();
  }
});
function xOc(e, t, n) {
  if (!i$(e)) return [!1];
  let i, r;
  typeof e.tracesSampler == "function" ? (r = e.tracesSampler({
    ...t,
    inheritOrSampleWith: a => typeof t.parentSampleRate == "number" ? t.parentSampleRate : typeof t.parentSampled == "boolean" ? Number(t.parentSampled) : a
  }), i = !0) : t.parentSampled !== void 0 ? r = t.parentSampled : typeof e.tracesSampleRate < "u" && (r = e.tracesSampleRate, i = !0);
  const s = kKe(r);
  if (s === void 0) return np && Jr.warn(`[Tracing] Discarding root span because of invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(r)} of type ${JSON.stringify(typeof r)}.`), [!1];
  if (!s) return np && Jr.log(`[Tracing] Discarding transaction because ${typeof e.tracesSampler == "function" ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`), [!1, s, i];
  const o = n < s;
  return o || np && Jr.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(r)})`), [o, s, i];
}
var AOc = W({
  "sampling.js"() {
    "use strict";

    I(), EE(), tw(), FOt(), Ufn();
  }
});
function B5e(e, t) {
  const n = Gfn();
  if (n.startSpan) return n.startSpan(e, t);
  const i = gQr(e),
    {
      forceTransaction: r,
      parentSpan: s,
      scope: o
    } = e,
    a = o?.clone();
  return f5(a, () => MOc(s)(() => {
    const l = tv(),
      u = fQr(l, s),
      p = e.onlyIfParent && !u ? new Tfe() : mQr({
        parentSpan: u,
        spanArguments: i,
        forceTransaction: r,
        scope: l
      });
    return Cfe(l, p), Wfn(() => t(p), () => {
      const {
        status: g
      } = nv(p);
      p.isRecording() && (!g || g === "ok") && p.setStatus({
        code: A0,
        message: "internal_error"
      });
    }, () => {
      p.end();
    });
  }));
}
function ICe(e, t) {
  const n = Gfn();
  if (n.startSpanManual) return n.startSpanManual(e, t);
  const i = gQr(e),
    {
      forceTransaction: r,
      parentSpan: s,
      scope: o
    } = e,
    a = o?.clone();
  return f5(a, () => MOc(s)(() => {
    const l = tv(),
      u = fQr(l, s),
      p = e.onlyIfParent && !u ? new Tfe() : mQr({
        parentSpan: u,
        spanArguments: i,
        forceTransaction: r,
        scope: l
      });
    return Cfe(l, p), Wfn(() => t(p, () => p.end()), () => {
      const {
        status: g
      } = nv(p);
      p.isRecording() && (!g || g === "ok") && p.setStatus({
        code: A0,
        message: "internal_error"
      });
    });
  }));
}
function xCe(e) {
  const t = Gfn();
  if (t.startInactiveSpan) return t.startInactiveSpan(e);
  const n = gQr(e),
    {
      forceTransaction: i,
      parentSpan: r
    } = e;
  return (e.scope ? o => f5(e.scope, o) : r !== void 0 ? o => wmt(r, o) : o => o())(() => {
    const o = tv(),
      a = fQr(o, r);
    return e.onlyIfParent && !a ? new Tfe() : mQr({
      parentSpan: a,
      spanArguments: n,
      forceTransaction: i,
      scope: o
    });
  });
}
function wmt(e, t) {
  const n = Gfn();
  return n.withActiveSpan ? n.withActiveSpan(e, t) : f5(i => (Cfe(i, e || void 0), t(i)));
}
function hQr(e) {
  const t = Gfn();
  return t.suppressTracing ? t.suppressTracing(e) : f5(n => {
    n.setSDKProcessingMetadata({
      [jfn]: !0
    });
    const i = e();
    return n.setSDKProcessingMetadata({
      [jfn]: void 0
    }), i;
  });
}
function pQr(e) {
  return f5(t => (t.setPropagationContext({
    traceId: qle(),
    sampleRand: Math.random()
  }), np && Jr.log(`Starting a new trace with id ${t.getPropagationContext().traceId}`), wmt(null, e)));
}
function mQr({
  parentSpan: e,
  spanArguments: t,
  forceTransaction: n,
  scope: i
}) {
  if (!i$()) {
    const o = new Tfe();
    if (n || !e) {
      const a = {
        sampled: "false",
        sample_rate: "0",
        transaction: t.name,
        ...Yle(o)
      };
      C_i(o, a);
    }
    return o;
  }
  const r = fx();
  let s;
  if (e && !n) s = SOg(e, i, t), qZr(e, s);else if (e) {
    const o = Yle(e),
      {
        traceId: a,
        spanId: c
      } = e.spanContext(),
      l = HRe(e);
    s = ROc({
      traceId: a,
      parentSpanId: c,
      ...t
    }, i, l), C_i(s, o);
  } else {
    const {
      traceId: o,
      dsc: a,
      parentSpanId: c,
      sampled: l
    } = {
      ...r.getPropagationContext(),
      ...i.getPropagationContext()
    };
    s = ROc({
      traceId: o,
      parentSpanId: c,
      ...t
    }, i, l), a && C_i(s, a);
  }
  return wOc(s), tOc(s, i, r), s;
}
function gQr(e) {
  const n = {
    isStandalone: (e.experimental || {}).standalone,
    ...e
  };
  if (e.startTime) {
    const i = {
      ...n
    };
    return i.startTimestamp = wKe(e.startTime), delete i.startTime, i;
  }
  return n;
}
function Gfn() {
  const e = wCe();
  return bKe(e);
}
function ROc(e, t, n) {
  const i = Gu(),
    r = i?.getOptions() || {},
    {
      name: s = ""
    } = e,
    o = {
      spanAttributes: {
        ...e.attributes
      },
      spanName: s,
      parentSampled: n
    };
  i?.emit("beforeSampling", o, {
    decision: !1
  });
  const a = o.parentSampled ?? n,
    c = o.spanAttributes,
    l = t.getPropagationContext(),
    [u, h, p] = t.getScopeData().sdkProcessingMetadata[jfn] ? [!1] : xOc(r, {
      name: s,
      parentSampled: a,
      attributes: c,
      parentSampleRate: kKe(l.dsc?.sample_rate)
    }, l.sampleRand),
    g = new $Ot({
      ...e,
      attributes: {
        [JL]: "custom",
        [yKe]: h !== void 0 && p ? h : void 0,
        ...c
      },
      sampled: u
    });
  return !u && i && (np && Jr.log("[Tracing] Discarding root span because its trace was not chosen to be sampled."), i.recordDroppedEvent("sample_rate", "transaction")), i && i.emit("spanStart", g), g;
}
function SOg(e, t, n) {
  const {
      spanId: i,
      traceId: r
    } = e.spanContext(),
    s = t.getScopeData().sdkProcessingMetadata[jfn] ? !1 : HRe(e),
    o = s ? new $Ot({
      ...n,
      parentSpanId: i,
      traceId: r,
      sampled: s
    }) : new Tfe({
      traceId: r
    });
  qZr(e, o);
  const a = Gu();
  return a && (a.emit("spanStart", o), n.endTimestamp && a.emit("spanEnd", o)), o;
}
function fQr(e, t) {
  if (t) return t;
  if (t === null) return;
  const n = DOt(e);
  if (!n) return;
  const i = Gu();
  return (i ? i.getOptions() : {}).parentSpanIsAlwaysRootSpan ? _M(n) : n;
}
function MOc(e) {
  return e !== void 0 ? t => wmt(e, t) : t => t();
}
var jfn,
  vQr,
  HOt = W({
    "trace.js"() {
      "use strict";

      I(), Afn(), wfe(), UT(), EE(), g6(), OOt(), tw(), x_i(), FOt(), Ufn(), _Ke(), fmt(), xW(), __i(), TKe(), aQr(), AOc(), E_i(), dQr(), NOt(), Ffn(), jfn = "__SENTRY_SUPPRESS_TRACING__", vQr = (e, t) => {
        const n = wCe(),
          i = bKe(n);
        if (i.continueTrace) return i.continueTrace(e, t);
        const {
            sentryTrace: r,
            baggage: s
          } = e,
          o = Gu(),
          a = g_i(s);
        return o && !dOc(o, a?.org_id) ? pQr(t) : f5(c => {
          const l = f_i(r, s);
          return c.setPropagationContext(l), t();
        });
      };
    }
  });