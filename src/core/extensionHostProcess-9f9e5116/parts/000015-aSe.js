function aSe(e, n) {
  const a = zc();
  return a.withScope(() => (a.getStackTop().scope = e, n(e)));
}
function O5(e) {
  return zc().withScope(() => e(zc().getIsolationScope()));
}
function tSe() {
  return {
    withIsolationScope: O5,
    withScope: nSe,
    withSetScope: aSe,
    withSetIsolationScope: (e, n) => O5(n),
    getCurrentScope: () => zc().getScope(),
    getIsolationScope: () => zc().getIsolationScope()
  };
}
function Bp(e) {
  const n = $h(e);
  return n.acs ? n.acs : tSe();
}
T();
function Mo() {
  const e = Hc();
  return Bp(e).getCurrentScope();
}
function Ai() {
  const e = Hc();
  return Bp(e).getIsolationScope();
}
function P5() {
  return Lp("globalScope", () => new $c());
}
function sf(...e) {
  const n = Hc(),
    a = Bp(n);
  if (e.length === 2) {
    const [r, s] = e;
    return r ? a.withSetScope(r, s) : a.withScope(s);
  }
  return a.withScope(e[0]);
}
function yt() {
  return Mo().getClient();
}
function rSe(e) {
  const n = e.getPropagationContext(),
    {
      traceId: a,
      parentSpanId: r,
      propagationSpanId: s
    } = n,
    o = {
      trace_id: a,
      span_id: s || tf()
    };
  return r && (o.parent_span_id = r), o;
}
T();
var of = "sentry.source",
  b5 = "sentry.sample_rate",
  sSe = "sentry.previous_trace_sample_rate",
  Fp = "sentry.op",
  Yc = "sentry.origin",
  oSe = "sentry.measurement_unit",
  iSe = "sentry.measurement_value",
  D5 = "sentry.custom_span_name",
  lSe = "sentry.profile_id",
  mSe = "sentry.exclusive_time";
T();
var cSe = 0,
  HN = 1,
  ct = 2;
function dSe(e) {
  if (e < 400 && e >= 100) return {
    code: HN
  };
  if (e >= 400 && e < 500) switch (e) {
    case 401:
      return {
        code: ct,
        message: "unauthenticated"
      };
    case 403:
      return {
        code: ct,
        message: "permission_denied"
      };
    case 404:
      return {
        code: ct,
        message: "not_found"
      };
    case 409:
      return {
        code: ct,
        message: "already_exists"
      };
    case 413:
      return {
        code: ct,
        message: "failed_precondition"
      };
    case 429:
      return {
        code: ct,
        message: "resource_exhausted"
      };
    case 499:
      return {
        code: ct,
        message: "cancelled"
      };
    default:
      return {
        code: ct,
        message: "invalid_argument"
      };
  }
  if (e >= 500 && e < 600) switch (e) {
    case 501:
      return {
        code: ct,
        message: "unimplemented"
      };
    case 503:
      return {
        code: ct,
        message: "unavailable"
      };
    case 504:
      return {
        code: ct,
        message: "deadline_exceeded"
      };
    default:
      return {
        code: ct,
        message: "internal_error"
      };
  }
  return {
    code: ct,
    message: "internal_error"
  };
}
function U5(e, n) {
  e.setAttribute("http.response.status_code", n);
  const a = dSe(n);
  a.message !== "unknown_error" && e.setStatus(a);
}
T();
var w5 = "_sentryScope",
  L5 = "_sentryIsolationScope";
function uSe(e) {
  try {
    const n = Wn.WeakRef;
    if (typeof n == "function") return new n(e);
  } catch {}
  return e;
}
function pSe(e) {
  if (e) {
    if (typeof e == "object" && "deref" in e && typeof e.deref == "function") try {
      return e.deref();
    } catch {
      return;
    }
    return e;
  }
}
function _Se(e, n, a) {
  e && (Ii(e, L5, uSe(a)), Ii(e, w5, n));
}
function lf(e) {
  const n = e;
  return {
    scope: n[w5],
    isolationScope: pSe(n[L5])
  };
}
T(), T();
var TSe = "sentry-",
  gSe = /^sentry-/;
function kSe(e) {
  const n = vSe(e);
  if (!n) return;
  const a = Object.entries(n).reduce((r, [s, o]) => {
    if (s.match(gSe)) {
      const i = s.slice(TSe.length);
      r[i] = o;
    }
    return r;
  }, {});
  if (Object.keys(a).length > 0) return a;
}
function vSe(e) {
  if (!(!e || !Jh(e) && !Array.isArray(e))) return Array.isArray(e) ? e.reduce((n, a) => {
    const r = G5(a);
    return Object.entries(r).forEach(([s, o]) => {
      n[s] = o;
    }), n;
  }, {}) : G5(e);
}
function G5(e) {
  return e.split(",").map(n => {
    const a = n.indexOf("=");
    if (a === -1) return [];
    const r = n.slice(0, a),
      s = n.slice(a + 1);
    return [r, s].map(o => {
      try {
        return decodeURIComponent(o.trim());
      } catch {
        return;
      }
    });
  }).reduce((n, [a, r]) => (a && r && (n[a] = r), n), {});
}
T();
var hSe = /^o(\d+)\./;
function x5(e, n = !1) {
  const {
    host: a,
    path: r,
    pass: s,
    port: o,
    projectId: i,
    protocol: l,
    publicKey: m
  } = e;
  return `${l}://${m}${n && s ? `:${s}` : ""}@${a}${o ? `:${o}` : ""}/${r && `${r}/`}${i}`;
}
function fSe(e) {
  return e.match(hSe)?.[1];
}
function ESe(e) {
  const n = e.getOptions(),
    {
      host: a
    } = e.getDsn() || {};
  let r;
  return n.orgId ? r = String(n.orgId) : a && (r = fSe(a)), r;
}
T();
function B5(e) {
  if (typeof e == "boolean") return Number(e);
  const n = typeof e == "string" ? parseFloat(e) : e;
  if (!(typeof n != "number" || isNaN(n) || n < 0 || n > 1)) return n;
}
var ZTt = new RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$"),
  F5 = 0,
  VN = 1,
  q5 = !1;
function RSe(e) {
  const {
      spanId: n,
      traceId: a
    } = e.spanContext(),
    {
      data: r,
      op: s,
      parent_span_id: o,
      status: i,
      origin: l,
      links: m
    } = ir(e);
  return {
    parent_span_id: o,
    span_id: n,
    trace_id: a,
    data: r,
    op: s,
    status: i,
    origin: l,
    links: m
  };
}
function SSe(e) {
  const {
      spanId: n,
      traceId: a,
      isRemote: r
    } = e.spanContext(),
    s = r ? n : ir(e).parent_span_id,
    o = lf(e).scope,
    i = r ? o?.getPropagationContext().propagationSpanId || tf() : n;
  return {
    parent_span_id: s,
    span_id: i,
    trace_id: a
  };
}
function H5(e) {
  if (e && e.length > 0) return e.map(({
    context: {
      spanId: n,
      traceId: a,
      traceFlags: r,
      ...s
    },
    attributes: o
  }) => ({
    span_id: n,
    trace_id: a,
    sampled: r === VN,
    attributes: o,
    ...s
  }));
}
function jc(e) {
  return typeof e == "number" ? V5(e) : Array.isArray(e) ? e[0] + e[1] / 1e9 : e instanceof Date ? V5(e.getTime()) : Gp();
}
function V5(e) {
  return e > 9999999999 ? e / 1e3 : e;
}
function ir(e) {
  if (CSe(e)) return e.getSpanJSON();
  const {
    spanId: n,
    traceId: a
  } = e.spanContext();
  if (ySe(e)) {
    const {
        attributes: r,
        startTime: s,
        name: o,
        endTime: i,
        status: l,
        links: m
      } = e,
      d = "parentSpanId" in e ? e.parentSpanId : "parentSpanContext" in e ? e.parentSpanContext?.spanId : void 0;
    return {
      span_id: n,
      trace_id: a,
      data: r,
      description: o,
      parent_span_id: d,
      start_timestamp: jc(s),
      timestamp: jc(i) || void 0,
      status: W5(l),
      op: r[Fp],
      origin: r[Yc],
      links: H5(m)
    };
  }
  return {
    span_id: n,
    trace_id: a,
    start_timestamp: 0,
    data: {}
  };
}
function ySe(e) {
  const n = e;
  return !!n.attributes && !!n.startTime && !!n.name && !!n.endTime && !!n.status;
}
function CSe(e) {
  return typeof e.getSpanJSON == "function";
}
function qp(e) {
  const {
    traceFlags: n
  } = e.spanContext();
  return n === VN;
}
function W5(e) {
  if (!(!e || e.code === cSe)) return e.code === HN ? "ok" : e.message || "internal_error";
}
var Hp = "_sentryChildSpans",
  WN = "_sentryRootSpan";
function K5(e, n) {
  const a = e[WN] || e;
  Ii(n, WN, a), e[Hp] ? e[Hp].add(n) : Ii(e, Hp, new Set([n]));
}
function ISe(e) {
  const n = new Set();
  function a(r) {
    if (!n.has(r) && qp(r)) {
      n.add(r);
      const s = r[Hp] ? Array.from(r[Hp]) : [];
      for (const o of s) a(o);
    }
  }
  return a(e), Array.from(n);
}
function Wl(e) {
  return e[WN] || e;
}
function $5() {
  const e = Hc(),
    n = Bp(e);
  return n.getActiveSpan ? n.getActiveSpan() : xp(Mo());
}
function ASe() {
  q5 || (jh(() => {
    console.warn("[Sentry] Returning null from `beforeSendSpan` is disallowed. To drop certain spans, configure the respective integrations directly or use `ignoreSpans`.");
  }), q5 = !0);
}
T(), T();
function KN(e) {
  if (typeof __SENTRY_TRACING__ == "boolean" && !__SENTRY_TRACING__) return !1;
  const n = e || yt()?.getOptions();
  return !!n && (n.tracesSampleRate != null || !!n.tracesSampler);
}
T();
function z5(e) {
  Sn.log(`Ignoring span ${e.op} - ${e.description} because it matches \`ignoreSpans\`.`);
}
function NSe(e, n) {
  if (!n?.length || !e.description) return !1;
  for (const a of n) {
    if (MSe(a)) {
      if (Zh(e.description, a)) return gn && z5(e), !0;
      continue;
    }
    if (!a.name && !a.op) continue;
    const r = a.name ? Zh(e.description, a.name) : !0,
      s = a.op ? e.op && Zh(e.op, a.op) : !0;
    if (r && s) return gn && z5(e), !0;
  }
  return !1;
}
function MSe(e) {
  return typeof e == "string" || e instanceof RegExp;
}
T(), T();
var OSe = "production",
  Y5 = "_frozenDsc";
function $N(e, n) {
  Ii(e, Y5, n);
}
function j5(e, n) {
  const a = n.getOptions(),
    {
      publicKey: r
    } = n.getDsn() || {},
    s = {
      environment: a.environment || OSe,
      release: a.release,
      public_key: r,
      trace_id: e,
      org_id: ESe(n)
    };
  return n.emit("createDsc", s), s;
}
function PSe(e, n) {
  const a = n.getPropagationContext();
  return a.dsc || j5(a.traceId, e);
}
function Vp(e) {
  const n = yt();
  if (!n) return {};
  const a = Wl(e),
    r = ir(a),
    s = r.data,
    o = a.spanContext().traceState,
    i = o?.get("sentry.sample_rate") ?? s[b5] ?? s[sSe];
  function l(v) {
    return (typeof i == "number" || typeof i == "string") && (v.sample_rate = `${i}`), v;
  }
  const m = a[Y5];
  if (m) return l(m);
  const d = o?.get("sentry.dsc"),
    u = d && kSe(d);
  if (u) return l(u);
  const p = j5(e.spanContext().traceId, n),
    _ = s[of],
    g = r.description;
  return _ !== "url" && g && (p.transaction = g), KN() && (p.sampled = String(qp(a)), p.sample_rand = o?.get("sentry.sample_rand") ?? lf(a).scope?.getPropagationContext().sampleRand.toString()), l(p), n.emit("createDsc", p, a), p;
}
T();
var zN = class {
  constructor(e = {}) {
    this._traceId = e.traceId || af(), this._spanId = e.spanId || tf();
  }
  spanContext() {
    return {
      spanId: this._spanId,
      traceId: this._traceId,
      traceFlags: F5
    };
  }
  end(e) {}
  setAttribute(e, n) {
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
  addEvent(e, n, a) {
    return this;
  }
  addLink(e) {
    return this;
  }
  addLinks(e) {
    return this;
  }
  recordException(e, n) {}
};
T(), T(), T(), T();
var bSe = "solid-proxy";
function YN(e, n = 100, a = 1 / 0) {
  try {
    return jN("", e, n, a);
  } catch (r) {
    return {
      ERROR: `**non-serializable** (${r})`
    };
  }
}
function jN(e, n, a = 1 / 0, r = 1 / 0, s = LSe()) {
  const [o, i] = s;
  if (n == null || ["boolean", "string"].includes(typeof n) || typeof n == "number" && Number.isFinite(n)) return n;
  if (USe(n)) return "[SolidStore]";
  const l = DSe(e, n);
  if (!l.startsWith("[object ")) return l;
  if (n.__sentry_skip_normalization__) return n;
  const m = typeof n.__sentry_override_normalization_depth__ == "number" ? n.__sentry_override_normalization_depth__ : a;
  if (m === 0) return l.replace("object ", "");
  if (o(n)) return "[Circular ~]";
  const d = n;
  if (d && typeof d.toJSON == "function") try {
    const g = d.toJSON();
    return jN("", g, m - 1, r, s);
  } catch {}
  const u = Array.isArray(n) ? [] : {};
  let p = 0;
  const _ = $Re(n);
  for (const g in _) {
    if (!Object.prototype.hasOwnProperty.call(_, g)) continue;
    if (p >= r) {
      u[g] = "[MaxProperties ~]";
      break;
    }
    const v = Object.getOwnPropertyDescriptor(_, g);
    if (g === "children" && v && !("value" in v)) {
      u[g] = "[Getter]", p++;
      continue;
    }
    const R = _[g];
    u[g] = jN(g, R, m - 1, r, s), p++;
  }
  return i(n), u;
}
function DSe(e, n) {
  try {
    if (e === "domain" && n && typeof n == "object" && n._events) return "[Domain]";
    if (e === "domainEmitter") return "[DomainEmitter]";
    if (typeof global < "u" && n === global) return "[Global]";
    if (typeof window < "u" && n === window) return "[Window]";
    if (typeof document < "u" && n === document) return "[Document]";
    if (S5(n)) return "[VueViewModel]";
    if (BRe(n)) return "[SyntheticEvent]";
    if (typeof n == "number" && !Number.isFinite(n)) return `[${n}]`;
    if (typeof n == "function") return `[Function: ${h5(n)}]`;
    if (typeof n == "symbol") return `[${String(n)}]`;
    if (typeof n == "bigint") return `[BigInt: ${String(n)}]`;
    const a = wSe(n);
    return /^HTML(\w*)Element$/.test(a) ? `[HTMLElement: ${a}]` : `[object ${a}]`;
  } catch (a) {
    return `**non-serializable** (${a})`;
  }
}
function USe(e) {
  if (e === null || typeof e != "object") return !1;
  try {
    return Object.getOwnPropertySymbols(e).some(n => n.description === bSe);
  } catch {
    return !1;
  }
}
function wSe(e) {
  const n = Object.getPrototypeOf(e);
  return n?.constructor ? n.constructor.name : "null prototype";
}
function LSe() {
  const e = new WeakSet();
  function n(r) {
    return e.has(r) ? !0 : (e.add(r), !1);
  }
  function a(r) {
    e.delete(r);
  }
  return [n, a];
}
function X5(e, n = []) {
  return [e, n];
}
function J5(e, n) {
  const a = e[1];
  for (const r of a) {
    const s = r[0].type;
    if (n(r, s)) return !0;
  }
  return !1;
}
function Q5(e) {
  const n = $h(Wn);
  return n.encodePolyfill ? n.encodePolyfill(e) : new TextEncoder().encode(e);
}
function GSe(e) {
  const [n, a] = e;
  let r = JSON.stringify(n);
  function s(o) {
    typeof r == "string" ? r = typeof o == "string" ? r + o : [Q5(r), o] : r.push(typeof o == "string" ? Q5(o) : o);
  }
  for (const o of a) {
    const [i, l] = o;
    if (s(`
${JSON.stringify(i)}
`), typeof l == "string" || l instanceof Uint8Array) s(l);else {
      let m;
      try {
        m = JSON.stringify(l);
      } catch {
        m = JSON.stringify(YN(l));
      }
      s(m);
    }
  }
  return typeof r == "string" ? r : xSe(r);
}
function xSe(e) {
  const n = e.reduce((s, o) => s + o.length, 0),
    a = new Uint8Array(n);
  let r = 0;
  for (const s of e) a.set(s, r), r += s.length;
  return a;
}
function BSe(e) {
  return [{
    type: "span"
  }, e];
}
function FSe(e, n) {
  function a(g) {
    return !!g.trace_id && !!g.public_key;
  }
  const r = Vp(e[0]),
    s = n?.getDsn(),
    o = n?.getOptions().tunnel,
    i = {
      sent_at: new Date().toISOString(),
      ...(a(r) && {
        trace: r
      }),
      ...(!!o && s && {
        dsn: x5(s)
      })
    },
    {
      beforeSendSpan: l,
      ignoreSpans: m
    } = n?.getOptions() || {},
    d = m?.length ? e.filter(g => !NSe(ir(g), m)) : e,
    u = e.length - d.length;
  u && n?.recordDroppedEvent("before_send", "span", u);
  const p = l ? g => {
      const v = ir(g),
        R = l(v);
      return R || (ASe(), v);
    } : ir,
    _ = [];
  for (const g of d) {
    const v = p(g);
    v && _.push(BSe(v));
  }
  return X5(i, _);
}
T();
function qSe(e) {
  if (!gn) return;
  const {
      description: n = "< unknown name >",
      op: a = "< unknown op >",
      parent_span_id: r
    } = ir(e),
    {
      spanId: s
    } = e.spanContext(),
    o = qp(e),
    i = Wl(e),
    l = i === e,
    m = `[Tracing] Starting ${o ? "sampled" : "unsampled"} ${l ? "root " : ""}span`,
    d = [`op: ${a}`, `name: ${n}`, `ID: ${s}`];
  if (r && d.push(`parent ID: ${r}`), !l) {
    const {
      op: u,
      description: p
    } = ir(i);
    d.push(`root ID: ${i.spanContext().spanId}`), u && d.push(`root op: ${u}`), p && d.push(`root description: ${p}`);
  }
  Sn.log(`${m}
  ${d.join(`
  `)}`);
}
function HSe(e) {
  if (!gn) return;
  const {
      description: n = "< unknown name >",
      op: a = "< unknown op >"
    } = ir(e),
    {
      spanId: r
    } = e.spanContext(),
    o = Wl(e) === e,
    i = `[Tracing] Finishing "${a}" ${o ? "root " : ""}span "${n}" with ID ${r}`;
  Sn.log(i);
}
T();
function Z5(e) {
  if (!e || e.length === 0) return;
  const n = {};
  return e.forEach(a => {
    const r = a.attributes || {},
      s = r[oSe],
      o = r[iSe];
    typeof s == "string" && typeof o == "number" && (n[a.name] = {
      value: o,
      unit: s
    });
  }), n;
}
var e4 = 1e3,
  XN = class {
    constructor(e = {}) {
      this._traceId = e.traceId || af(), this._spanId = e.spanId || tf(), this._startTime = e.startTimestamp || Gp(), this._links = e.links, this._attributes = {}, this.setAttributes({
        [Yc]: "manual",
        [Fp]: e.op,
        ...e.attributes
      }), this._name = e.name, e.parentSpanId && (this._parentSpanId = e.parentSpanId), "sampled" in e && (this._sampled = e.sampled), e.endTimestamp && (this._endTime = e.endTimestamp), this._events = [], this._isStandaloneSpan = e.isStandalone, this._endTime && this._onSpanEnded();
    }
    addLink(e) {
      return this._links ? this._links.push(e) : this._links = [e], this;
    }
    addLinks(e) {
      return this._links ? this._links.push(...e) : this._links = e, this;
    }
    recordException(e, n) {}
    spanContext() {
      const {
        _spanId: e,
        _traceId: n,
        _sampled: a
      } = this;
      return {
        spanId: e,
        traceId: n,
        traceFlags: a ? VN : F5
      };
    }
    setAttribute(e, n) {
      return n === void 0 ? delete this._attributes[e] : this._attributes[e] = n, this;
    }
    setAttributes(e) {
      return Object.keys(e).forEach(n => this.setAttribute(n, e[n])), this;
    }
    updateStartTime(e) {
      this._startTime = jc(e);
    }
    setStatus(e) {
      return this._status = e, this;
    }
    updateName(e) {
      return this._name = e, this.setAttribute(of, "custom"), this;
    }
    end(e) {
      this._endTime || (this._endTime = jc(e), HSe(this), this._onSpanEnded());
    }
    getSpanJSON() {
      return {
        data: this._attributes,
        description: this._name,
        op: this._attributes[Fp],
        parent_span_id: this._parentSpanId,
        span_id: this._spanId,
        start_timestamp: this._startTime,
        status: W5(this._status),
        timestamp: this._endTime,
        trace_id: this._traceId,
        origin: this._attributes[Yc],
        profile_id: this._attributes[lSe],
        exclusive_time: this._attributes[mSe],
        measurements: Z5(this._events),
        is_segment: this._isStandaloneSpan && Wl(this) === this || void 0,
        segment_id: this._isStandaloneSpan ? Wl(this).spanContext().spanId : void 0,
        links: H5(this._links)
      };
    }
    isRecording() {
      return !this._endTime && !!this._sampled;
    }
    addEvent(e, n, a) {
      gn && Sn.log("[Tracing] Adding an event to span:", e);
      const r = n4(n) ? n : a || Gp(),
        s = n4(n) ? {} : n || {},
        o = {
          name: e,
          time: jc(r),
          attributes: s
        };
      return this._events.push(o), this;
    }
    isStandaloneSpan() {
      return !!this._isStandaloneSpan;
    }
    _onSpanEnded() {
      const e = yt();
      if (e && e.emit("spanEnd", this), !(this._isStandaloneSpan || this === Wl(this))) return;
      if (this._isStandaloneSpan) {
        this._sampled ? WSe(FSe([this], e)) : (gn && Sn.log("[Tracing] Discarding standalone span because its trace was not chosen to be sampled."), e && e.recordDroppedEvent("sample_rate", "span"));
        return;
      }
      const a = this._convertSpanToTransaction();
      a && (lf(this).scope || Mo()).captureEvent(a);
    }
    _convertSpanToTransaction() {
      if (!a4(ir(this))) return;
      this._name || (gn && Sn.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>");
      const {
          scope: e,
          isolationScope: n
        } = lf(this),
        a = e?.getScopeData().sdkProcessingMetadata?.normalizedRequest;
      if (this._sampled !== !0) return;
      const s = ISe(this).filter(d => d !== this && !VSe(d)).map(d => ir(d)).filter(a4),
        o = this._attributes[of];
      delete this._attributes[D5], s.forEach(d => {
        delete d.data[D5];
      });
      const i = {
          contexts: {
            trace: RSe(this)
          },
          spans: s.length > e4 ? s.sort((d, u) => d.start_timestamp - u.start_timestamp).slice(0, e4) : s,
          start_timestamp: this._startTime,
          timestamp: this._endTime,
          transaction: this._name,
          type: "transaction",
          sdkProcessingMetadata: {
            capturedSpanScope: e,
            capturedSpanIsolationScope: n,
            dynamicSamplingContext: Vp(this)
          },
          request: a,
          ...(o && {
            transaction_info: {
              source: o
            }
          })
        },
        l = Z5(this._events);
      return l && Object.keys(l).length && (gn && Sn.log("[Measurements] Adding measurements to transaction event", JSON.stringify(l, void 0, 2)), i.measurements = l), i;
    }
  };
function n4(e) {
  return e && typeof e == "number" || e instanceof Date || Array.isArray(e);
}
function a4(e) {
  return !!e.start_timestamp && !!e.timestamp && !!e.span_id && !!e.trace_id;
}
function VSe(e) {
  return e instanceof XN && e.isStandaloneSpan();
}
function WSe(e) {
  const n = yt();
  if (!n) return;
  const a = e[1];
  if (!a || a.length === 0) {
    n.recordDroppedEvent("before_send", "span");
    return;
  }
  n.sendEnvelope(e);
}
T(), T();
function KSe(e, n, a = () => {}, r = () => {}) {
  let s;
  try {
    s = e();
  } catch (o) {
    throw n(o), a(), o;
  }
  return $Se(s, n, a, r);
}
function $Se(e, n, a, r) {
  return wN(e) ? e.then(s => (a(), r(s), s), s => {
    throw n(s), a(), s;
  }) : (a(), r(e), e);
}
T();
function zSe(e, n, a) {
  if (!KN(e)) return [!1];
  let r, s;
  typeof e.tracesSampler == "function" ? (s = e.tracesSampler({
    ...n,
    inheritOrSampleWith: l => typeof n.parentSampleRate == "number" ? n.parentSampleRate : typeof n.parentSampled == "boolean" ? Number(n.parentSampled) : l
  }), r = !0) : n.parentSampled !== void 0 ? s = n.parentSampled : typeof e.tracesSampleRate < "u" && (s = e.tracesSampleRate, r = !0);
  const o = B5(s);
  if (o === void 0) return gn && Sn.warn(`[Tracing] Discarding root span because of invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(s)} of type ${JSON.stringify(typeof s)}.`), [!1];
  if (!o) return gn && Sn.log(`[Tracing] Discarding transaction because ${typeof e.tracesSampler == "function" ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`), [!1, o, r];
  const i = a < o;
  return i || gn && Sn.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(s)})`), [i, o, r];
}
var t4 = "__SENTRY_SUPPRESS_TRACING__";
function r4(e, n) {
  const a = s4();
  if (a.startSpan) return a.startSpan(e, n);
  const r = XSe(e),
    {
      forceTransaction: s,
      parentSpan: o,
      scope: i
    } = e,
    l = i?.clone();
  return sf(l, () => ZSe(o)(() => {
    const d = Mo(),
      u = QSe(d, o),
      _ = e.onlyIfParent && !u ? new zN() : jSe({
        parentSpan: u,
        spanArguments: r,
        forceTransaction: s,
        scope: d
      });
    return rf(d, _), KSe(() => n(_), () => {
      const {
        status: g
      } = ir(_);
      _.isRecording() && (!g || g === "ok") && _.setStatus({
        code: ct,
        message: "internal_error"
      });
    }, () => {
      _.end();
    });
  }));
}
function YSe(e, n) {
  const a = s4();
  return a.withActiveSpan ? a.withActiveSpan(e, n) : sf(r => (rf(r, e || void 0), n(r)));
}
function jSe({
  parentSpan: e,
  spanArguments: n,
  forceTransaction: a,
  scope: r
}) {
  if (!KN()) {
    const i = new zN();
    if (a || !e) {
      const l = {
        sampled: "false",
        sample_rate: "0",
        transaction: n.name,
        ...Vp(i)
      };
      $N(i, l);
    }
    return i;
  }
  const s = Ai();
  let o;
  if (e && !a) o = JSe(e, r, n), K5(e, o);else if (e) {
    const i = Vp(e),
      {
        traceId: l,
        spanId: m
      } = e.spanContext(),
      d = qp(e);
    o = o4({
      traceId: l,
      parentSpanId: m,
      ...n
    }, r, d), $N(o, i);
  } else {
    const {
      traceId: i,
      dsc: l,
      parentSpanId: m,
      sampled: d
    } = {
      ...s.getPropagationContext(),
      ...r.getPropagationContext()
    };
    o = o4({
      traceId: i,
      parentSpanId: m,
      ...n
    }, r, d), l && $N(o, l);
  }
  return qSe(o), _Se(o, r, s), o;
}
function XSe(e) {
  const a = {
    isStandalone: (e.experimental || {}).standalone,
    ...e
  };
  if (e.startTime) {
    const r = {
      ...a
    };
    return r.startTimestamp = jc(e.startTime), delete r.startTime, r;
  }
  return a;
}
function s4() {
  const e = Hc();
  return Bp(e);
}
function o4(e, n, a) {
  const r = yt(),
    s = r?.getOptions() || {},
    {
      name: o = ""
    } = e,
    i = {
      spanAttributes: {
        ...e.attributes
      },
      spanName: o,
      parentSampled: a
    };
  r?.emit("beforeSampling", i, {
    decision: !1
  });
  const l = i.parentSampled ?? a,
    m = i.spanAttributes,
    d = n.getPropagationContext(),
    [u, p, _] = n.getScopeData().sdkProcessingMetadata[t4] ? [!1] : zSe(s, {
      name: o,
      parentSampled: l,
      attributes: m,
      parentSampleRate: B5(d.dsc?.sample_rate)
    }, d.sampleRand),
    g = new XN({
      ...e,
      attributes: {
        [of]: "custom",
        [b5]: p !== void 0 && _ ? p : void 0,
        ...m
      },
      sampled: u
    });
  return !u && r && (gn && Sn.log("[Tracing] Discarding root span because its trace was not chosen to be sampled."), r.recordDroppedEvent("sample_rate", "transaction")), r && r.emit("spanStart", g), g;
}
function JSe(e, n, a) {
  const {
      spanId: r,
      traceId: s
    } = e.spanContext(),
    o = n.getScopeData().sdkProcessingMetadata[t4] ? !1 : qp(e),
    i = o ? new XN({
      ...a,
      parentSpanId: r,
      traceId: s,
      sampled: o
    }) : new zN({
      traceId: s
    });
  K5(e, i);
  const l = yt();
  return l && (l.emit("spanStart", i), a.endTimestamp && l.emit("spanEnd", i)), i;
}
function QSe(e, n) {
  if (n) return n;
  if (n === null) return;
  const a = xp(e);
  if (!a) return;
  const r = yt();
  return (r ? r.getOptions() : {}).parentSpanIsAlwaysRootSpan ? Wl(a) : a;
}
function ZSe(e) {
  return e !== void 0 ? n => YSe(e, n) : n => n();
}
T(), T(), T(), T();
var JN = 0,
  i4 = 1,
  l4 = 2;
function e1e(e) {
  return new m4(n => {
    n(e);
  });
}
function n1e(e) {
  return new m4((n, a) => {
    a(e);
  });
}
var m4 = class v2 {
  constructor(n) {
    this._state = JN, this._handlers = [], this._runExecutor(n);
  }
  then(n, a) {
    return new v2((r, s) => {
      this._handlers.push([!1, o => {
        if (!n) r(o);else try {
          r(n(o));
        } catch (i) {
          s(i);
        }
      }, o => {
        if (!a) s(o);else try {
          r(a(o));
        } catch (i) {
          s(i);
        }
      }]), this._executeHandlers();
    });
  }
  catch(n) {
    return this.then(a => a, n);
  }
  finally(n) {
    return new v2((a, r) => {
      let s, o;
      return this.then(i => {
        o = !1, s = i, n && n();
      }, i => {
        o = !0, s = i, n && n();
      }).then(() => {
        if (o) {
          r(s);
          return;
        }
        a(s);
      });
    });
  }
  _executeHandlers() {
    if (this._state === JN) return;
    const n = this._handlers.slice();
    this._handlers = [], n.forEach(a => {
      a[0] || (this._state === i4 && a[1](this._value), this._state === l4 && a[2](this._value), a[0] = !0);
    });
  }
  _runExecutor(n) {
    const a = (o, i) => {
        if (this._state === JN) {
          if (wN(i)) {
            i.then(r, s);
            return;
          }
          this._state = o, this._value = i, this._executeHandlers();
        }
      },
      r = o => {
        a(i4, o);
      },
      s = o => {
        a(l4, o);
      };
    try {
      n(r, s);
    } catch (o) {
      s(o);
    }
  }
};
T();
function c4(e, n) {
  const {
    extra: a,
    tags: r,
    user: s,
    contexts: o,
    level: i,
    sdkProcessingMetadata: l,
    breadcrumbs: m,
    fingerprint: d,
    eventProcessors: u,
    attachments: p,
    propagationContext: _,
    transactionName: g,
    span: v
  } = n;
  mf(e, "extra", a), mf(e, "tags", r), mf(e, "user", s), mf(e, "contexts", o), e.sdkProcessingMetadata = nf(e.sdkProcessingMetadata, l, 2), i && (e.level = i), g && (e.transactionName = g), v && (e.span = v), m.length && (e.breadcrumbs = [...e.breadcrumbs, ...m]), d.length && (e.fingerprint = [...e.fingerprint, ...d]), u.length && (e.eventProcessors = [...e.eventProcessors, ...u]), p.length && (e.attachments = [...e.attachments, ...p]), e.propagationContext = {
    ...e.propagationContext,
    ..._
  };
}
function mf(e, n, a) {
  e[n] = nf(e[n], a, 1);
}
T();
function a1e(e) {
  if (e) return t1e(e) ? {
    captureContext: e
  } : s1e(e) ? {
    captureContext: e
  } : e;
}
function t1e(e) {
  return e instanceof $c || typeof e == "function";
}
var r1e = ["user", "level", "extra", "contexts", "tags", "fingerprint", "propagationContext"];
function s1e(e) {
  return Object.keys(e).some(n => r1e.includes(n));
}
function Oo(e, n) {
  return Mo().captureException(e, a1e(n));
}
function d4(e, n) {
  const a = typeof n == "string" ? n : void 0,
    r = typeof n != "string" ? {
      captureContext: n
    } : void 0;
  return Mo().captureMessage(e, a, r);
}
function o1e(e, n) {
  Ai().setTag(e, n);
}
T(), T(), T();
function u4(e) {
  const n = yt();
  if (!n) {
    gn && Sn.warn(`Cannot add integration "${e.name}" because no SDK Client is available.`);
    return;
  }
  n.addIntegration(e);
}
function egt(e) {
  return e;
}
T(), T();
function i1e(e, n) {
  return n ? sf(n, () => {
    const a = $5(),
      r = a ? SSe(a) : rSe(n);
    return [a ? Vp(a) : PSe(e, n), r];
  }) : [void 0, void 0];
}
T();
var l1e = {
  trace: 1,
  debug: 5,
  info: 9,
  warn: 13,
  error: 17,
  fatal: 21
};
T();
function m1e(e) {
  return [{
    type: "log",
    item_count: e.length,
    content_type: "application/vnd.sentry.items.log+json"
  }, {
    items: e
  }];
}
function c1e(e, n, a, r) {
  const s = {};
  return n?.sdk && (s.sdk = {
    name: n.sdk.name,
    version: n.sdk.version
  }), a && r && (s.dsn = x5(r)), X5(s, [m1e(e)]);
}
var d1e = 100;
function u1e(e) {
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
        let n = "";
        try {
          n = JSON.stringify(e) ?? "";
        } catch {}
        return {
          value: n,
          type: "string"
        };
      }
  }
}
function Os(e, n, a, r = !0) {
  a && (!e[n] || r) && (e[n] = a);
}
function p1e(e, n) {
  const a = QN(),
    r = _4(e);
  r === void 0 ? a.set(e, [n]) : (a.set(e, [...r, n]), r.length >= d1e && _1e(e, r));
}
function p4(e, n = Mo(), a = p1e) {
  const r = n?.getClient() ?? yt();
  if (!r) {
    gn && Sn.warn("No client available to capture log.");
    return;
  }
  const {
    release: s,
    environment: o,
    enableLogs: i = !1,
    beforeSendLog: l
  } = r.getOptions();
  if (!i) {
    gn && Sn.warn("logging option not enabled, log will not be captured.");
    return;
  }
  const [, m] = i1e(r, n),
    d = {
      ...e.attributes
    },
    {
      user: {
        id: u,
        email: p,
        username: _
      }
    } = T1e(n);
  Os(d, "user.id", u, !1), Os(d, "user.email", p, !1), Os(d, "user.name", _, !1), Os(d, "sentry.release", s), Os(d, "sentry.environment", o);
  const {
    name: g,
    version: v
  } = r.getSdkMetadata()?.sdk ?? {};
  Os(d, "sentry.sdk.name", g), Os(d, "sentry.sdk.version", v);
  const R = r.getIntegrationByName("Replay"),
    E = R?.getReplayId(!0);
  Os(d, "sentry.replay_id", E), E && R?.getRecordingMode() === "buffer" && Os(d, "sentry._internal.replay_is_buffering", !0);
  const S = e.message;
  if (R5(S)) {
    const {
      __sentry_template_string__: W,
      __sentry_template_values__: ee = []
    } = S;
    ee?.length && (d["sentry.message.template"] = W), ee.forEach((re, Se) => {
      d[`sentry.message.parameter.${Se}`] = re;
    });
  }
  const C = xp(n);
  Os(d, "sentry.trace.parent_span_id", C?.spanContext().spanId);
  const I = {
    ...e,
    attributes: d
  };
  r.emit("beforeCaptureLog", I);
  const M = l ? jh(() => l(I)) : I;
  if (!M) {
    r.recordDroppedEvent("before_send", "log_item", 1), gn && Sn.warn("beforeSendLog returned null, log will not be captured.");
    return;
  }
  const {
      level: N,
      message: U,
      attributes: B = {},
      severityNumber: q
    } = M,
    H = {
      timestamp: Gp(),
      level: N,
      body: U,
      trace_id: m?.trace_id,
      severity_number: q ?? l1e[N],
      attributes: Object.keys(B).reduce((W, ee) => (W[ee] = u1e(B[ee]), W), {})
    };
  a(r, H), r.emit("afterCaptureLog", M);
}
function _1e(e, n) {
  const a = n ?? _4(e) ?? [];
  if (a.length === 0) return;
  const r = e.getOptions(),
    s = c1e(a, r._metadata, r.tunnel, e.getDsn());
  QN().set(e, []), e.emit("flushLogs"), e.sendEnvelope(s);
}
function _4(e) {
  return QN().get(e);
}
function T1e(e) {
  const n = P5().getScopeData();
  return c4(n, Ai().getScopeData()), c4(n, e.getScopeData()), n;
}
function QN() {
  return Lp("clientToLogBufferMap", () => new WeakMap());
}
T(), T(), T(), T();
function g1e(e) {
  const n = [];
  e.message && n.push(e.message);
  try {
    const a = e.exception.values[e.exception.values.length - 1];
    a?.value && (n.push(a.value), a.type && n.push(`${a.type}: ${a.value}`));
  } catch {}
  return n;
}
T();
var ngt = Symbol.for("SentryInternalError"),
  agt = Symbol.for("SentryDoNotSendEventError");
T(), T(), T(), T();
function k1e(e, n) {
  return e(n.stack || "", 1);
}
function v1e(e, n) {
  const a = {
      type: n.name || n.constructor.name,
      value: n.message
    },
    r = k1e(e, n);
  return r.length && (a.stacktrace = {
    frames: r
  }), a;
}
T(), T(), T();
var h1e = Symbol.for("SentryBufferFullError");
function f1e(e = 100) {
  const n = new Set();
  function a() {
    return n.size < e;
  }
  function r(i) {
    n.delete(i);
  }
  function s(i) {
    if (!a()) return n1e(h1e);
    const l = i();
    return n.add(l), l.then(() => r(l), () => r(l)), l;
  }
  function o(i) {
    if (!n.size) return e1e(!0);
    const l = Promise.allSettled(Array.from(n)).then(() => !0);
    if (!i) return l;
    const m = [l, new Promise(d => setTimeout(() => d(!1), i))];
    return Promise.race(m);
  }
  return {
    get $() {
      return Array.from(n);
    },
    add: s,
    drain: o
  };
}
T();
var tgt = 60 * 1e3;
T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T(), T();
var E1e = 100;
function ZN(e, n) {
  const a = yt(),
    r = Ai();
  if (!a) return;
  const {
    beforeBreadcrumb: s = null,
    maxBreadcrumbs: o = E1e
  } = a.getOptions();
  if (o <= 0) return;
  const l = {
      timestamp: FN(),
      ...e
    },
    m = s ? jh(() => s(l, n)) : l;
  m !== null && (a.emit && a.emit("beforeAddBreadcrumb", m, n), r.addBreadcrumb(m, o));
}
T();
var T4,
  R1e = "FunctionToString",
  g4 = new WeakMap(),
  S1e = () => ({
    name: R1e,
    setupOnce() {
      T4 = Function.prototype.toString;
      try {
        Function.prototype.toString = function (...e) {
          const n = KRe(this),
            a = g4.has(yt()) && n !== void 0 ? n : this;
          return T4.apply(a, e);
        };
      } catch {}
    },
    setup(e) {
      g4.set(e, !0);
    }
  }),
  rgt = S1e;
T();