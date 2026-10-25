function Kod(t) {
  if (!(!t || !Cde(t) && !Array.isArray(t))) return Array.isArray(t) ? t.reduce((e, n) => {
    const i = Yod(n);
    return Object.entries(i).forEach(([r, s]) => {
      e[r] = s;
    }), e;
  }, {}) : Yod(t);
}
function Yod(t) {
  return t.split(",").map(e => {
    const n = e.indexOf("=");
    if (n === -1) return [];
    const i = e.slice(0, n),
      r = e.slice(n + 1);
    return [i, r].map(s => {
      try {
        return decodeURIComponent(s.trim());
      } catch {
        return;
      }
    });
  }).reduce((e, [n, i]) => (n && i && (e[n] = i), e), {});
}
function Xod(t) {
  if (Object.keys(t).length !== 0) return Object.entries(t).reduce((e, [n, i], r) => {
    const s = `${encodeURIComponent(n)}=${encodeURIComponent(i)}`,
      o = r === 0 ? s : `${e},${s}`;
    return o.length > AAo ? (of && so.warn(`Not adding key: ${n} with val: ${i} to baggage header due to exceeding baggage size limits.`), e) : o;
  }, "");
}
var mJn,
  xAo,
  AAo,
  Vhn = L({
    "baggage.js"() {
      "use strict";

      E(), QR(), JC(), Cj(), mJn = "sentry-", xAo = /^sentry-/, AAo = 8192;
    }
  });
function THy(t) {
  return t === "http" || t === "https";
}
function bke(t, e = !1) {
  const {
    host: n,
    path: i,
    pass: r,
    port: s,
    projectId: o,
    protocol: a,
    publicKey: l
  } = t;
  return `${a}://${l}${e && r ? `:${r}` : ""}@${n}${s ? `:${s}` : ""}/${i && `${i}/`}${o}`;
}
function RAo(t) {
  const e = ead.exec(t);
  if (!e) {
    Wje(() => {
      console.error(`Invalid Sentry Dsn: ${t}`);
    });
    return;
  }
  const [n, i, r = "", s = "", o = "", a = ""] = e.slice(1);
  let l = "",
    c = a;
  const u = c.split("/");
  if (u.length > 1 && (l = u.slice(0, -1).join("/"), c = u.pop()), c) {
    const d = c.match(/^\d+/);
    d && (c = d[0]);
  }
  return Qod({
    host: s,
    pass: r,
    path: l,
    projectId: c,
    port: o,
    protocol: n,
    publicKey: i
  });
}
function Qod(t) {
  return {
    protocol: t.protocol,
    publicKey: t.publicKey || "",
    pass: t.pass || "",
    host: t.host,
    port: t.port || "",
    path: t.path || "",
    projectId: t.projectId
  };
}
function EHy(t) {
  if (!of) return !0;
  const {
    port: e,
    projectId: n,
    protocol: i
  } = t;
  return ["protocol", "publicKey", "host", "projectId"].find(o => t[o] ? !1 : (so.error(`Invalid Sentry Dsn: ${o} missing`), !0)) ? !1 : n.match(/^\d+$/) ? THy(i) ? e && isNaN(parseInt(e, 10)) ? (so.error(`Invalid Sentry Dsn: Invalid port ${e}`), !1) : !0 : (so.error(`Invalid Sentry Dsn: Invalid protocol ${i}`), !1) : (so.error(`Invalid Sentry Dsn: Invalid projectId ${n}`), !1);
}
function IHy(t) {
  return t.match(Jod)?.[1];
}
function Zod(t) {
  const e = t.getOptions(),
    {
      host: n
    } = t.getDsn() || {};
  let i;
  return e.orgId ? i = String(e.orgId) : n && (i = IHy(n)), i;
}
function PAo(t) {
  const e = typeof t == "string" ? RAo(t) : Qod(t);
  if (!(!e || !EHy(e))) return e;
}
var Jod,
  ead,
  AOe = L({
    "dsn.js"() {
      "use strict";

      E(), QR(), JC(), Jod = /^o(\d+)\./, ead = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)([\w.-]+)(?::(\d+))?\/(.+)/;
    }
  });
function M_t(t) {
  if (typeof t == "boolean") return Number(t);
  const e = typeof t == "string" ? parseFloat(t) : t;
  if (!(typeof e != "number" || isNaN(e) || e < 0 || e > 1)) return e;
}
var fJn = L({
  "parseSampleRate.js"() {
    "use strict";

    E();
  }
});
function tad(t) {
  if (!t) return;
  const e = t.match(n_r);
  if (!e) return;
  let n;
  return e[3] === "1" ? n = !0 : e[3] === "0" && (n = !1), {
    traceId: e[1],
    parentSampled: n,
    parentSpanId: e[2]
  };
}
function t_r(t, e) {
  const n = tad(t),
    i = e_r(e);
  if (!n?.traceId) return {
    traceId: vke(),
    sampleRand: Math.random()
  };
  const r = xHy(n, i);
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
function MAo(t = vke(), e = _ke(), n) {
  let i = "";
  return n !== void 0 && (i = n ? "-1" : "-0"), `${t}-${e}${i}`;
}
function nad(t = vke(), e = _ke(), n) {
  return `00-${t}-${e}-${n ? "01" : "00"}`;
}
function xHy(t, e) {
  const n = M_t(e?.sample_rand);
  if (n !== void 0) return n;
  const i = M_t(e?.sample_rate);
  return i && t?.parentSampled !== void 0 ? t.parentSampled ? Math.random() * i : i + Math.random() * (1 - i) : Math.random();
}
function iad(t, e) {
  const n = Zod(t);
  return e && n && e !== n ? (so.log(`Won't continue trace because org IDs don't match (incoming baggage: ${e}, SDK options: ${n})`), !1) : (t.getOptions().strictTraceContinuation || !1) && (e && !n || !e && n) ? (so.log(`Starting a new trace because strict trace continuation is enabled but one org ID is missing (incoming baggage: ${e}, Sentry client: ${n})`), !1) : !0;
}
var n_r,
  i_r = L({
    "tracing.js"() {
      "use strict";

      E(), JC(), Vhn(), AOe(), fJn(), x_t(), n_r = new RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$");
    }
  });
function AHy(t) {
  const {
      spanId: e,
      traceId: n
    } = t.spanContext(),
    {
      data: i,
      op: r,
      parent_span_id: s,
      status: o,
      origin: a,
      links: l
    } = zb(t);
  return {
    parent_span_id: s,
    span_id: e,
    trace_id: n,
    data: i,
    op: r,
    status: o,
    origin: a,
    links: l
  };
}
function DAo(t) {
  const {
      spanId: e,
      traceId: n,
      isRemote: i
    } = t.spanContext(),
    r = i ? e : zb(t).parent_span_id,
    s = hJn(t).scope,
    o = i ? s?.getPropagationContext().propagationSpanId || _ke() : e;
  return {
    parent_span_id: r,
    span_id: o,
    trace_id: n
  };
}
function r_r(t) {
  const {
      traceId: e,
      spanId: n
    } = t.spanContext(),
    i = Kje(t);
  return MAo(e, n, i);
}
function RHy(t) {
  const {
      traceId: e,
      spanId: n
    } = t.spanContext(),
    i = Kje(t);
  return nad(e, n, i);
}
function NAo(t) {
  if (t && t.length > 0) return t.map(({
    context: {
      spanId: e,
      traceId: n,
      traceFlags: i,
      ...r
    },
    attributes: s
  }) => ({
    span_id: e,
    trace_id: n,
    sampled: i === s_r,
    attributes: s,
    ...r
  }));
}
function D_t(t) {
  return typeof t == "number" ? rad(t) : Array.isArray(t) ? t[0] + t[1] / 1e9 : t instanceof Date ? rad(t.getTime()) : R3();
}
function rad(t) {
  return t > 9999999999 ? t / 1e3 : t;
}
function zb(t) {
  if (MHy(t)) return t.getSpanJSON();
  const {
    spanId: e,
    traceId: n
  } = t.spanContext();
  if (PHy(t)) {
    const {
        attributes: i,
        startTime: r,
        name: s,
        endTime: o,
        status: a,
        links: l
      } = t,
      c = "parentSpanId" in t ? t.parentSpanId : "parentSpanContext" in t ? t.parentSpanContext?.spanId : void 0;
    return {
      span_id: e,
      trace_id: n,
      data: i,
      description: s,
      parent_span_id: c,
      start_timestamp: D_t(r),
      timestamp: D_t(o) || void 0,
      status: LAo(a),
      op: i[Ax],
      origin: i[YE],
      links: NAo(l)
    };
  }
  return {
    span_id: e,
    trace_id: n,
    start_timestamp: 0,
    data: {}
  };
}
function PHy(t) {
  const e = t;
  return !!e.attributes && !!e.startTime && !!e.name && !!e.endTime && !!e.status;
}
function MHy(t) {
  return typeof t.getSpanJSON == "function";
}
function Kje(t) {
  const {
    traceFlags: e
  } = t.spanContext();
  return e === s_r;
}
function LAo(t) {
  if (!(!t || t.code === CAo)) return t.code === dJn ? "ok" : t.message || "internal_error";
}
function OAo(t, e) {
  const n = t[o_r] || t;
  tZ(e, o_r, n), t[N_t] ? t[N_t].add(e) : tZ(t, N_t, new Set([e]));
}
function DHy(t, e) {
  t[N_t] && t[N_t].delete(e);
}
function g4t(t) {
  const e = new Set();
  function n(i) {
    if (!e.has(i) && Kje(i)) {
      e.add(i);
      const r = i[N_t] ? Array.from(i[N_t]) : [];
      for (const s of r) n(s);
    }
  }
  return n(t), Array.from(e);
}
function $N(t) {
  return t[o_r] || t;
}
function HN() {
  const t = EOe(),
    e = A_t(t);
  return e.getActiveSpan ? e.getActiveSpan() : Whn(qb());
}
function FAo() {
  jAo || (Wje(() => {
    console.warn("[Sentry] Returning null from `beforeSendSpan` is disallowed. To drop certain spans, configure the respective integrations directly or use `ignoreSpans`.");
  }), jAo = !0);
}
function BAo(t, e) {
  t.updateName(e), t.setAttributes({
    [tF]: "custom",
    [aJn]: e
  });
}
var UAo,
  s_r,
  jAo,
  N_t,
  o_r,
  iZ = L({
    "spanUtils.js"() {
      "use strict";

      E(), sJn(), Xxe(), nR(), rW(), zhn(), pJn(), Ste(), x_t(), gke(), i_r(), JC(), h4t(), UAo = 0, s_r = 1, jAo = !1, N_t = "_sentryChildSpans", o_r = "_sentryRootSpan";
    }
  });
function gJn() {
  if ($Ao) return;
  function t() {
    const e = HN(),
      n = e && $N(e);
    if (n) {
      const i = "internal_error";
      of && so.log(`[Tracing] Root span: ${i} -> Global error occurred`), n.setStatus({
        code: DI,
        message: i
      });
    }
  }
  t.tag = "sentry_tracingErrorCallback", $Ao = !0, Hvr(t), Gvr(t);
}
var $Ao,
  NHy = L({
    "errors.js"() {
      "use strict";

      E(), QR(), kod(), wod(), JC(), iZ(), zhn(), $Ao = !1;
    }
  });
function dY(t) {
  if (typeof __SENTRY_TRACING__ == "boolean" && !__SENTRY_TRACING__) return !1;
  const e = t || lh()?.getOptions();
  return !!e && (e.tracesSampleRate != null || !!e.tracesSampler);
}
var Khn = L({
  "hasSpansEnabled.js"() {
    "use strict";

    E(), nR();
  }
});
function sad(t) {
  so.log(`Ignoring span ${t.op} - ${t.description} because it matches \`ignoreSpans\`.`);
}
function a_r(t, e) {
  if (!e?.length || !t.description) return !1;
  for (const n of e) {
    if (OHy(n)) {
      if (nJn(t.description, n)) return of && sad(t), !0;
      continue;
    }
    if (!n.name && !n.op) continue;
    const i = n.name ? nJn(t.description, n.name) : !0,
      r = n.op ? t.op && nJn(t.op, n.op) : !0;
    if (i && r) return of && sad(t), !0;
  }
  return !1;
}
function LHy(t, e) {
  const n = e.parent_span_id,
    i = e.span_id;
  if (n) for (const r of t) r.parent_span_id === i && (r.parent_span_id = n);
}
function OHy(t) {
  return typeof t == "string" || t instanceof RegExp;
}
var HAo = L({
    "should-ignore-span.js"() {
      "use strict";

      E(), QR(), JC(), qje();
    }
  }),
  v4t,
  l_r = L({
    "constants.js"() {
      "use strict";

      E(), v4t = "production";
    }
  });
function c_r(t, e) {
  tZ(t, GAo, e);
}
function WAo(t, e) {
  const n = e.getOptions(),
    {
      publicKey: i
    } = e.getDsn() || {},
    r = {
      environment: n.environment || v4t,
      release: n.release,
      public_key: i,
      trace_id: t,
      org_id: Zod(e)
    };
  return e.emit("createDsc", r), r;
}
function u_r(t, e) {
  const n = e.getPropagationContext();
  return n.dsc || WAo(n.traceId, t);
}
function yke(t) {
  const e = lh();
  if (!e) return {};
  const n = $N(t),
    i = zb(n),
    r = i.data,
    s = n.spanContext().traceState,
    o = s?.get("sentry.sample_rate") ?? r[R_t] ?? r[oJn];
  function a(f) {
    return (typeof o == "number" || typeof o == "string") && (f.sample_rate = `${o}`), f;
  }
  const l = n[GAo];
  if (l) return a(l);
  const c = s?.get("sentry.dsc"),
    u = c && e_r(c);
  if (u) return a(u);
  const d = WAo(t.spanContext().traceId, e),
    h = r[tF],
    p = i.description;
  return h !== "url" && p && (d.transaction = p), dY() && (d.sampled = String(Kje(n)), d.sample_rand = s?.get("sentry.sample_rand") ?? hJn(n).scope?.getPropagationContext().sampleRand.toString()), a(d), e.emit("createDsc", d, n), d;
}
function oad(t) {
  const e = yke(t);
  return IAo(e);
}
var GAo,
  L_t = L({
    "dynamicSamplingContext.js"() {
      "use strict";

      E(), l_r(), nR(), rW(), Vhn(), AOe(), Khn(), Ste(), iZ(), pJn(), GAo = "_frozenDsc";
    }
  }),
  Zxe,
  d_r = L({
    "sentryNonRecordingSpan.js"() {
      "use strict";

      E(), x_t(), iZ(), Zxe = class {
        constructor(t = {}) {
          this._traceId = t.traceId || vke(), this._spanId = t.spanId || _ke();
        }
        spanContext() {
          return {
            spanId: this._spanId,
            traceId: this._traceId,
            traceFlags: UAo
          };
        }
        end(t) {}
        setAttribute(t, e) {
          return this;
        }
        setAttributes(t) {
          return this;
        }
        setStatus(t) {
          return this;
        }
        updateName(t) {
          return this;
        }
        isRecording() {
          return !1;
        }
        addEvent(t, e, n) {
          return this;
        }
        addLink(t) {
          return this;
        }
        addLinks(t) {
          return this;
        }
        recordException(t, e) {}
      };
    }
  });
function wte(t, e = 100, n = 1 / 0) {
  try {
    return qAo("", t, e, n);
  } catch (i) {
    return {
      ERROR: `**non-serializable** (${i})`
    };
  }
}
function vJn(t, e = 3, n = 100 * 1024) {
  const i = wte(t, e);
  return $Hy(i) > n ? vJn(t, e - 1, n) : i;
}
function qAo(t, e, n = 1 / 0, i = 1 / 0, r = WHy()) {
  const [s, o] = r;
  if (e == null || ["boolean", "string"].includes(typeof e) || typeof e == "number" && Number.isFinite(e)) return e;
  if (BHy(e)) return "[SolidStore]";
  const a = FHy(t, e);
  if (!a.startsWith("[object ")) return a;
  if (e.__sentry_skip_normalization__) return e;
  const l = typeof e.__sentry_override_normalization_depth__ == "number" ? e.__sentry_override_normalization_depth__ : n;
  if (l === 0) return a.replace("object ", "");
  if (s(e)) return "[Circular ~]";
  const c = e;
  if (c && typeof c.toJSON == "function") try {
    const p = c.toJSON();
    return qAo("", p, l - 1, i, r);
  } catch {}
  const u = Array.isArray(e) ? [] : {};
  let d = 0;
  const h = pAo(e);
  for (const p in h) {
    if (!Object.prototype.hasOwnProperty.call(h, p)) continue;
    if (d >= i) {
      u[p] = "[MaxProperties ~]";
      break;
    }
    const f = Object.getOwnPropertyDescriptor(h, p);
    if (p === "children" && f && !("value" in f)) {
      u[p] = "[Getter]", d++;
      continue;
    }
    const g = h[p];
    u[p] = qAo(p, g, l - 1, i, r), d++;
  }
  return o(e), u;
}
function FHy(t, e) {
  try {
    if (t === "domain" && e && typeof e == "object" && e._events) return "[Domain]";
    if (t === "domainEmitter") return "[DomainEmitter]";
    if (typeof global < "u" && e === global) return "[Global]";
    if (typeof window < "u" && e === window) return "[Window]";
    if (typeof document < "u" && e === document) return "[Document]";
    if (dAo(e)) return "[VueViewModel]";
    if (Eod(e)) return "[SyntheticEvent]";
    if (typeof e == "number" && !Number.isFinite(e)) return `[${e}]`;
    if (typeof e == "function") return `[Function: ${xse(e)}]`;
    if (typeof e == "symbol") return `[${String(e)}]`;
    if (typeof e == "bigint") return `[BigInt: ${String(e)}]`;
    const n = UHy(e);
    return /^HTML(\w*)Element$/.test(n) ? `[HTMLElement: ${n}]` : `[object ${n}]`;
  } catch (n) {
    return `**non-serializable** (${n})`;
  }
}
function BHy(t) {
  if (t === null || typeof t != "object") return !1;
  try {
    return Object.getOwnPropertySymbols(t).some(e => e.description === aad);
  } catch {
    return !1;
  }
}
function UHy(t) {
  const e = Object.getPrototypeOf(t);
  return e?.constructor ? e.constructor.name : "null prototype";
}
function jHy(t) {
  return ~-encodeURI(t).split(/%..|./).length;
}
function $Hy(t) {
  return jHy(JSON.stringify(t));
}
function HHy(t, e) {
  const n = e.replace(/\\/g, "/").replace(/[|\\{}()[\]^$+*?.]/g, "\\$&");
  let i = t;
  try {
    i = decodeURI(t);
  } catch {}
  return i.replace(/\\/g, "/").replace(/webpack:\/?/g, "").replace(new RegExp(`(file://)?/*${n}/*`, "ig"), "app:///");
}
function WHy() {
  const t = new WeakSet();
  function e(i) {
    return t.has(i) ? !0 : (t.add(i), !1);
  }
  function n(i) {
    t.delete(i);
  }
  return [e, n];
}
var aad,
  _4t = L({
    "normalize.js"() {
      "use strict";

      E(), Cj(), Ste(), l4t(), aad = "solid-proxy";
    }
  });
function Tde(t, e = []) {
  return [t, e];
}
function lad(t, e) {
  const [n, i] = t;
  return [n, [...i, e]];
}
function Yje(t, e) {
  const n = t[1];
  for (const i of n) {
    const r = i[0].type;
    if (e(i, r)) return !0;
  }
  return !1;
}
function zAo(t, e) {
  return Yje(t, (n, i) => e.includes(i));
}
function h_r(t) {
  const e = Ohn(t_);
  return e.encodePolyfill ? e.encodePolyfill(t) : new TextEncoder().encode(t);
}
function GHy(t) {
  const e = Ohn(t_);
  return e.decodePolyfill ? e.decodePolyfill(t) : new TextDecoder().decode(t);
}
function Yhn(t) {
  const [e, n] = t;
  let i = JSON.stringify(e);
  function r(s) {
    typeof i == "string" ? i = typeof s == "string" ? i + s : [h_r(i), s] : i.push(typeof s == "string" ? h_r(s) : s);
  }
  for (const s of n) {
    const [o, a] = s;
    if (r(`
${JSON.stringify(o)}
`), typeof a == "string" || a instanceof Uint8Array) r(a);else {
      let l;
      try {
        l = JSON.stringify(a);
      } catch {
        l = JSON.stringify(wte(a));
      }
      r(l);
    }
  }
  return typeof i == "string" ? i : qHy(i);
}
function qHy(t) {
  const e = t.reduce((r, s) => r + s.length, 0),
    n = new Uint8Array(e);
  let i = 0;
  for (const r of t) n.set(r, i), i += r.length;
  return n;
}
function VAo(t) {
  let e = typeof t == "string" ? h_r(t) : t;
  function n(o) {
    const a = e.subarray(0, o);
    return e = e.subarray(o + 1), a;
  }
  function i() {
    let o = e.indexOf(10);
    return o < 0 && (o = e.length), JSON.parse(GHy(n(o)));
  }
  const r = i(),
    s = [];
  for (; e.length;) {
    const o = i(),
      a = typeof o.length == "number" ? o.length : void 0;
    s.push([o, a ? n(a) : i()]);
  }
  return [r, s];
}
function cad(t) {
  return [{
    type: "span"
  }, t];
}
function uad(t) {
  const e = typeof t.data == "string" ? h_r(t.data) : t.data;
  return [{
    type: "attachment",
    length: e.length,
    filename: t.filename,
    content_type: t.contentType,
    attachment_type: t.attachmentType
  }, e];
}
function KAo(t) {
  return dad[t];
}
function Xhn(t) {
  if (!t?.sdk) return;
  const {
    name: e,
    version: n
  } = t.sdk;
  return {
    name: e,
    version: n
  };
}
function YAo(t, e, n, i) {
  const r = t.sdkProcessingMetadata?.dynamicSamplingContext;
  return {
    event_id: t.event_id,
    sent_at: new Date().toISOString(),
    ...(e && {
      sdk: e
    }),
    ...(!!n && i && {
      dsn: bke(i)
    }),
    ...(r && {
      trace: r
    })
  };
}
var dad,
  Ske = L({
    "envelope.js"() {
      "use strict";

      E(), Xxe(), AOe(), _4t(), m8(), dad = {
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
function zHy(t, e) {
  if (!e) return t;
  const n = t.sdk || {};
  return t.sdk = {
    ...n,
    name: n.name || e.name,
    version: n.version || e.version,
    integrations: [...(t.sdk?.integrations || []), ...(e.integrations || [])],
    packages: [...(t.sdk?.packages || []), ...(e.packages || [])],
    settings: t.sdk?.settings || e.settings ? {
      ...t.sdk?.settings,
      ...e.settings
    } : void 0
  }, t;
}
function had(t, e, n, i) {
  const r = Xhn(n),
    s = {
      sent_at: new Date().toISOString(),
      ...(r && {
        sdk: r
      }),
      ...(!!i && e && {
        dsn: bke(e)
      })
    },
    o = "aggregates" in t ? [{
      type: "sessions"
    }, t] : [{
      type: "session"
    }, t.toJSON()];
  return Tde(s, [o]);
}
function pad(t, e, n, i) {
  const r = Xhn(n),
    s = t.type && t.type !== "replay_event" ? t.type : "event";
  zHy(t, n?.sdk);
  const o = YAo(t, r, i, e);
  return delete t.sdkProcessingMetadata, Tde(o, [[{
    type: s
  }, t]]);
}
function mad(t, e) {
  function n(p) {
    return !!p.trace_id && !!p.public_key;
  }
  const i = yke(t[0]),
    r = e?.getDsn(),
    s = e?.getOptions().tunnel,
    o = {
      sent_at: new Date().toISOString(),
      ...(n(i) && {
        trace: i
      }),
      ...(!!s && r && {
        dsn: bke(r)
      })
    },
    {
      beforeSendSpan: a,
      ignoreSpans: l
    } = e?.getOptions() || {},
    c = l?.length ? t.filter(p => !a_r(zb(p), l)) : t,
    u = t.length - c.length;
  u && e?.recordDroppedEvent("before_send", "span", u);
  const d = a ? p => {
      const f = zb(p),
        g = a(f);
      return g || (FAo(), f);
    } : zb,
    h = [];
  for (const p of c) {
    const f = d(p);
    f && h.push(cad(f));
  }
  return Tde(o, h);
}
var XAo = L({
  "envelope.js"() {
    "use strict";

    E(), L_t(), AOe(), Ske(), Qge(), HAo(), iZ();
  }
});
function fad(t) {
  if (!of) return;
  const {
      description: e = "< unknown name >",
      op: n = "< unknown op >",
      parent_span_id: i
    } = zb(t),
    {
      spanId: r
    } = t.spanContext(),
    s = Kje(t),
    o = $N(t),
    a = o === t,
    l = `[Tracing] Starting ${s ? "sampled" : "unsampled"} ${a ? "root " : ""}span`,
    c = [`op: ${n}`, `name: ${e}`, `ID: ${r}`];
  if (i && c.push(`parent ID: ${i}`), !a) {
    const {
      op: u,
      description: d
    } = zb(o);
    c.push(`root ID: ${o.spanContext().spanId}`), u && c.push(`root op: ${u}`), d && c.push(`root description: ${d}`);
  }
  so.log(`${l}
  ${c.join(`
  `)}`);
}
function gad(t) {
  if (!of) return;
  const {
      description: e = "< unknown name >",
      op: n = "< unknown op >"
    } = zb(t),
    {
      spanId: i
    } = t.spanContext(),
    s = $N(t) === t,
    o = `[Tracing] Finishing "${n}" ${s ? "root " : ""}span "${e}" with ID ${i}`;
  so.log(o);
}
var QAo = L({
  "logSpans.js"() {
    "use strict";

    E(), QR(), JC(), iZ();
  }
});
function ZAo(t, e, n, i = HN()) {
  const r = i && $N(i);
  r && (of && so.log(`[Measurement] Setting measurement on root span: ${t} = ${e} ${n}`), r.addEvent(t, {
    [m4t]: e,
    [p4t]: n
  }));
}
function JAo(t) {
  if (!t || t.length === 0) return;
  const e = {};
  return t.forEach(n => {
    const i = n.attributes || {},
      r = i[p4t],
      s = i[m4t];
    typeof r == "string" && typeof s == "number" && (e[n.name] = {
      value: s,
      unit: r
    });
  }), e;
}
var vad = L({
  "measurement.js"() {
    "use strict";

    E(), QR(), rW(), JC(), iZ();
  }
});
function _ad(t) {
  return t && typeof t == "number" || t instanceof Date || Array.isArray(t);
}
function bad(t) {
  return !!t.start_timestamp && !!t.timestamp && !!t.span_id && !!t.trace_id;
}
function VHy(t) {
  return t instanceof Qhn && t.isStandaloneSpan();
}
function KHy(t) {
  const e = lh();
  if (!e) return;
  const n = t[1];
  if (!n || n.length === 0) {
    e.recordDroppedEvent("before_send", "span");
    return;
  }
  e.sendEnvelope(t);
}
var eRo,
  Qhn,
  tRo = L({
    "sentrySpan.js"() {
      "use strict";

      E(), nR(), QR(), XAo(), rW(), JC(), x_t(), iZ(), gke(), L_t(), QAo(), vad(), pJn(), eRo = 1e3, Qhn = class {
        constructor(t = {}) {
          this._traceId = t.traceId || vke(), this._spanId = t.spanId || _ke(), this._startTime = t.startTimestamp || R3(), this._links = t.links, this._attributes = {}, this.setAttributes({
            [YE]: "manual",
            [Ax]: t.op,
            ...t.attributes
          }), this._name = t.name, t.parentSpanId && (this._parentSpanId = t.parentSpanId), "sampled" in t && (this._sampled = t.sampled), t.endTimestamp && (this._endTime = t.endTimestamp), this._events = [], this._isStandaloneSpan = t.isStandalone, this._endTime && this._onSpanEnded();
        }
        addLink(t) {
          return this._links ? this._links.push(t) : this._links = [t], this;
        }
        addLinks(t) {
          return this._links ? this._links.push(...t) : this._links = t, this;
        }
        recordException(t, e) {}
        spanContext() {
          const {
            _spanId: t,
            _traceId: e,
            _sampled: n
          } = this;
          return {
            spanId: t,
            traceId: e,
            traceFlags: n ? s_r : UAo
          };
        }
        setAttribute(t, e) {
          return e === void 0 ? delete this._attributes[t] : this._attributes[t] = e, this;
        }
        setAttributes(t) {
          return Object.keys(t).forEach(e => this.setAttribute(e, t[e])), this;
        }
        updateStartTime(t) {
          this._startTime = D_t(t);
        }
        setStatus(t) {
          return this._status = t, this;
        }
        updateName(t) {
          return this._name = t, this.setAttribute(tF, "custom"), this;
        }
        end(t) {
          this._endTime || (this._endTime = D_t(t), gad(this), this._onSpanEnded());
        }
        getSpanJSON() {
          return {
            data: this._attributes,
            description: this._name,
            op: this._attributes[Ax],
            parent_span_id: this._parentSpanId,
            span_id: this._spanId,
            start_timestamp: this._startTime,
            status: LAo(this._status),
            timestamp: this._endTime,
            trace_id: this._traceId,
            origin: this._attributes[YE],
            profile_id: this._attributes[lJn],
            exclusive_time: this._attributes[P_t],
            measurements: JAo(this._events),
            is_segment: this._isStandaloneSpan && $N(this) === this || void 0,
            segment_id: this._isStandaloneSpan ? $N(this).spanContext().spanId : void 0,
            links: NAo(this._links)
          };
        }
        isRecording() {
          return !this._endTime && !!this._sampled;
        }
        addEvent(t, e, n) {
          of && so.log("[Tracing] Adding an event to span:", t);
          const i = _ad(e) ? e : n || R3(),
            r = _ad(e) ? {} : e || {},
            s = {
              name: t,
              time: D_t(i),
              attributes: r
            };
          return this._events.push(s), this;
        }
        isStandaloneSpan() {
          return !!this._isStandaloneSpan;
        }
        _onSpanEnded() {
          const t = lh();
          if (t && t.emit("spanEnd", this), !(this._isStandaloneSpan || this === $N(this))) return;
          if (this._isStandaloneSpan) {
            this._sampled ? KHy(mad([this], t)) : (of && so.log("[Tracing] Discarding standalone span because its trace was not chosen to be sampled."), t && t.recordDroppedEvent("sample_rate", "span"));
            return;
          }
          const n = this._convertSpanToTransaction();
          n && (hJn(this).scope || qb()).captureEvent(n);
        }
        _convertSpanToTransaction() {
          if (!bad(zb(this))) return;
          this._name || (of && so.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>");
          const {
              scope: t,
              isolationScope: e
            } = hJn(this),
            n = t?.getScopeData().sdkProcessingMetadata?.normalizedRequest;
          if (this._sampled !== !0) return;
          const r = g4t(this).filter(c => c !== this && !VHy(c)).map(c => zb(c)).filter(bad),
            s = this._attributes[tF];
          delete this._attributes[aJn], r.forEach(c => {
            delete c.data[aJn];
          });
          const o = {
              contexts: {
                trace: AHy(this)
              },
              spans: r.length > eRo ? r.sort((c, u) => c.start_timestamp - u.start_timestamp).slice(0, eRo) : r,
              start_timestamp: this._startTime,
              timestamp: this._endTime,
              transaction: this._name,
              type: "transaction",
              sdkProcessingMetadata: {
                capturedSpanScope: t,
                capturedSpanIsolationScope: e,
                dynamicSamplingContext: yke(this)
              },
              request: n,
              ...(s && {
                transaction_info: {
                  source: s
                }
              })
            },
            a = JAo(this._events);
          return a && Object.keys(a).length && (of && so.log("[Measurements] Adding measurements to transaction event", JSON.stringify(a, void 0, 2)), o.measurements = a), o;
        }
      };
    }
  });
function _Jn(t, e, n = () => {}, i = () => {}) {
  let r;
  try {
    r = t();
  } catch (s) {
    throw e(s), n(), s;
  }
  return YHy(r, e, n, i);
}
function YHy(t, e, n, i) {
  return T_t(t) ? t.then(r => (n(), i(r), r), r => {
    throw e(r), n(), r;
  }) : (n(), i(t), t);
}
var p_r = L({
  "handleCallbackErrors.js"() {
    "use strict";

    E(), Cj();
  }
});
function yad(t, e, n) {
  if (!dY(t)) return [!1];
  let i, r;
  typeof t.tracesSampler == "function" ? (r = t.tracesSampler({
    ...e,
    inheritOrSampleWith: a => typeof e.parentSampleRate == "number" ? e.parentSampleRate : typeof e.parentSampled == "boolean" ? Number(e.parentSampled) : a
  }), i = !0) : e.parentSampled !== void 0 ? r = e.parentSampled : typeof t.tracesSampleRate < "u" && (r = t.tracesSampleRate, i = !0);
  const s = M_t(r);
  if (s === void 0) return of && so.warn(`[Tracing] Discarding root span because of invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(r)} of type ${JSON.stringify(typeof r)}.`), [!1];
  if (!s) return of && so.log(`[Tracing] Discarding transaction because ${typeof t.tracesSampler == "function" ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`), [!1, s, i];
  const o = n < s;
  return o || of && so.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(r)})`), [o, s, i];
}
var Sad = L({
  "sampling.js"() {
    "use strict";

    E(), QR(), JC(), Khn(), fJn();
  }
});
function Uet(t, e) {
  const n = bJn();
  if (n.startSpan) return n.startSpan(t, e);
  const i = sRo(t),
    {
      forceTransaction: r,
      parentSpan: s,
      scope: o
    } = t,
    a = o?.clone();
  return f8(a, () => wad(s)(() => {
    const c = qb(),
      u = oRo(c, s),
      h = t.onlyIfParent && !u ? new Zxe() : rRo({
        parentSpan: u,
        spanArguments: i,
        forceTransaction: r,
        scope: c
      });
    return Qxe(c, h), _Jn(() => e(h), () => {
      const {
        status: p
      } = zb(h);
      h.isRecording() && (!p || p === "ok") && h.setStatus({
        code: DI,
        message: "internal_error"
      });
    }, () => {
      h.end();
    });
  }));
}
function ROe(t, e) {
  const n = bJn();
  if (n.startSpanManual) return n.startSpanManual(t, e);
  const i = sRo(t),
    {
      forceTransaction: r,
      parentSpan: s,
      scope: o
    } = t,
    a = o?.clone();
  return f8(a, () => wad(s)(() => {
    const c = qb(),
      u = oRo(c, s),
      h = t.onlyIfParent && !u ? new Zxe() : rRo({
        parentSpan: u,
        spanArguments: i,
        forceTransaction: r,
        scope: c
      });
    return Qxe(c, h), _Jn(() => e(h, () => h.end()), () => {
      const {
        status: p
      } = zb(h);
      h.isRecording() && (!p || p === "ok") && h.setStatus({
        code: DI,
        message: "internal_error"
      });
    });
  }));
}
function POe(t) {
  const e = bJn();
  if (e.startInactiveSpan) return e.startInactiveSpan(t);
  const n = sRo(t),
    {
      forceTransaction: i,
      parentSpan: r
    } = t;
  return (t.scope ? o => f8(t.scope, o) : r !== void 0 ? o => b4t(r, o) : o => o())(() => {
    const o = qb(),
      a = oRo(o, r);
    return t.onlyIfParent && !a ? new Zxe() : rRo({
      parentSpan: a,
      spanArguments: n,
      forceTransaction: i,
      scope: o
    });
  });
}
function b4t(t, e) {
  const n = bJn();
  return n.withActiveSpan ? n.withActiveSpan(t, e) : f8(i => (Qxe(i, t || void 0), e(i)));
}
function nRo(t) {
  const e = bJn();
  return e.suppressTracing ? e.suppressTracing(t) : f8(n => {
    n.setSDKProcessingMetadata({
      [yJn]: !0
    });
    const i = t();
    return n.setSDKProcessingMetadata({
      [yJn]: void 0
    }), i;
  });
}
function iRo(t) {
  return f8(e => (e.setPropagationContext({
    traceId: vke(),
    sampleRand: Math.random()
  }), of && so.log(`Starting a new trace with id ${e.getPropagationContext().traceId}`), b4t(null, t)));
}
function rRo({
  parentSpan: t,
  spanArguments: e,
  forceTransaction: n,
  scope: i
}) {
  if (!dY()) {
    const o = new Zxe();
    if (n || !t) {
      const a = {
        sampled: "false",
        sample_rate: "0",
        transaction: e.name,
        ...yke(o)
      };
      c_r(o, a);
    }
    return o;
  }
  const r = sM();
  let s;
  if (t && !n) s = XHy(t, i, e), OAo(t, s);else if (t) {
    const o = yke(t),
      {
        traceId: a,
        spanId: l
      } = t.spanContext(),
      c = Kje(t);
    s = kad({
      traceId: a,
      parentSpanId: l,
      ...e
    }, i, c), c_r(s, o);
  } else {
    const {
      traceId: o,
      dsc: a,
      parentSpanId: l,
      sampled: c
    } = {
      ...r.getPropagationContext(),
      ...i.getPropagationContext()
    };
    s = kad({
      traceId: o,
      parentSpanId: l,
      ...e
    }, i, c), a && c_r(s, a);
  }
  return fad(s), Vod(s, i, r), s;
}
function sRo(t) {
  const n = {
    isStandalone: (t.experimental || {}).standalone,
    ...t
  };
  if (t.startTime) {
    const i = {
      ...n
    };
    return i.startTimestamp = D_t(t.startTime), delete i.startTime, i;
  }
  return n;
}
function bJn() {
  const t = EOe();
  return A_t(t);
}
function kad(t, e, n) {
  const i = lh(),
    r = i?.getOptions() || {},
    {
      name: s = ""
    } = t,
    o = {
      spanAttributes: {
        ...t.attributes
      },
      spanName: s,
      parentSampled: n
    };
  i?.emit("beforeSampling", o, {
    decision: !1
  });
  const a = o.parentSampled ?? n,
    l = o.spanAttributes,
    c = e.getPropagationContext(),
    [u, d, h] = e.getScopeData().sdkProcessingMetadata[yJn] ? [!1] : yad(r, {
      name: s,
      parentSampled: a,
      attributes: l,
      parentSampleRate: M_t(c.dsc?.sample_rate)
    }, c.sampleRand),
    p = new Qhn({
      ...t,
      attributes: {
        [tF]: "custom",
        [R_t]: d !== void 0 && h ? d : void 0,
        ...l
      },
      sampled: u
    });
  return !u && i && (of && so.log("[Tracing] Discarding root span because its trace was not chosen to be sampled."), i.recordDroppedEvent("sample_rate", "transaction")), i && i.emit("spanStart", p), p;
}
function XHy(t, e, n) {
  const {
      spanId: i,
      traceId: r
    } = t.spanContext(),
    s = e.getScopeData().sdkProcessingMetadata[yJn] ? !1 : Kje(t),
    o = s ? new Qhn({
      ...n,
      parentSpanId: i,
      traceId: r,
      sampled: s
    }) : new Zxe({
      traceId: r
    });
  OAo(t, o);
  const a = lh();
  return a && (a.emit("spanStart", o), n.endTimestamp && a.emit("spanEnd", o)), o;
}
function oRo(t, e) {
  if (e) return e;
  if (e === null) return;
  const n = Whn(t);
  if (!n) return;
  const i = lh();
  return (i ? i.getOptions() : {}).parentSpanIsAlwaysRootSpan ? $N(n) : n;
}
function wad(t) {
  return t !== void 0 ? e => b4t(t, e) : e => e();
}
var yJn,
  aRo,
  Zhn = L({
    "trace.js"() {
      "use strict";

      E(), sJn(), Xxe(), nR(), QR(), rW(), Vhn(), JC(), p_r(), Khn(), fJn(), x_t(), h4t(), iZ(), i_r(), L_t(), QAo(), Sad(), d_r(), tRo(), zhn(), pJn(), yJn = "__SENTRY_SUPPRESS_TRACING__", aRo = (t, e) => {
        const n = EOe(),
          i = A_t(n);
        if (i.continueTrace) return i.continueTrace(t, e);
        const {
            sentryTrace: r,
            baggage: s
          } = t,
          o = lh(),
          a = e_r(s);
        return o && !iad(o, a?.org_id) ? iRo(e) : f8(l => {
          const c = t_r(r, s);
          return l.setPropagationContext(c), e();
        });
      };
    }
  });