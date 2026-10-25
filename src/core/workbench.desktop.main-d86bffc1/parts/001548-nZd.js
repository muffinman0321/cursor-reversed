function nZd(e) {
  Yjt + e > MFn.length && (crypto.getRandomValues(MFn), Yjt = 0);
  let t = "";
  const n = Yjt + e;
  for (let i = Yjt; i < n; i++) t += oZd[MFn[i]];
  return Yjt = n, t;
}
function iZd(e, t) {
  if (e === void 0) return t;
  if (typeof e == "number") return e;
  if (e instanceof Date) return e.getTime();
  const [n, i] = e;
  return n * 1e3 + i / 1e6;
}
function Mzv(e, t, n, i) {
  if (RFn) {
    e7e = i;
    return;
  }
  mKi = e, gKi = t, sZd = n, e7e = i;
  try {
    RFn = new lZd(), Rhe.trace.setGlobalTracerProvider(RFn), console.debug("[browser-bridge] Initialized OTEL provider with collector callback");
  } catch (r) {
    console.error("[browser-bridge] Failed to initialize OTEL provider", r);
  }
}
function Dzv(e) {
  gKi = e;
}
function rZd(e) {
  e7e = e;
}
async function Pzv() {}
async function Lzv() {
  RFn && (RFn = void 0, mKi = void 0, e7e = void 0);
}
var Rhe,
  RFn,
  mKi,
  e7e,
  gKi,
  sZd,
  oZd,
  MFn,
  Yjt,
  aZd,
  cZd,
  lZd,
  uZd = W({
    "browser-bridge.ts"() {
      "use strict";

      I(), Rhe = lZr(Kmo(), 1), gKi = .01, oZd = Array.from({
        length: 256
      }, (e, t) => t.toString(16).padStart(2, "0")), MFn = new Uint8Array(1024), Yjt = MFn.length, aZd = class {
        constructor(e, t, n, i) {
          if (this._attributes = {}, this._status = {
            code: Rhe.SpanStatusCode.UNSET
          }, this._ended = !1, this._name = e, this._traceId = n, this._spanId = nZd(8), this._parentSpanId = i, this._kind = t.kind || Rhe.SpanKind.INTERNAL, this._startTime = iZd(t.startTime, Date.now()), t.attributes) for (const [r, s] of Object.entries(t.attributes)) this._attributes[r] = String(s);
          try {
            e7e?.spanStarted({
              traceId: this._traceId,
              spanId: this._spanId,
              parentSpanId: this._parentSpanId,
              name: this._name,
              startTime: this._startTime,
              attributes: {
                ...this._attributes
              },
              flags: 1,
              kind: this._kind,
              links: []
            });
          } catch {}
        }
        notifySpanUpdated() {
          try {
            e7e?.spanUpdated({
              traceId: this._traceId,
              spanId: this._spanId,
              parentSpanId: this._parentSpanId,
              name: this._name,
              startTime: this._startTime,
              attributes: {
                ...this._attributes
              },
              flags: 1,
              kind: this._kind,
              links: []
            });
          } catch {}
        }
        spanContext() {
          return {
            traceId: this._traceId,
            spanId: this._spanId,
            traceFlags: 1,
            isRemote: !1
          };
        }
        setAttribute(e, t) {
          return this._ended || (this._attributes[e] = String(t), this.notifySpanUpdated()), this;
        }
        setAttributes(e) {
          if (!this._ended) {
            for (const [t, n] of Object.entries(e)) this._attributes[t] = String(n);
            this.notifySpanUpdated();
          }
          return this;
        }
        addEvent() {
          return this;
        }
        addLink() {
          return this;
        }
        addLinks() {
          return this;
        }
        setStatus(e) {
          return this._ended || (this._status = e), this;
        }
        updateName(e) {
          return this._ended || (this._name = e, this.notifySpanUpdated()), this;
        }
        end(e) {
          if (this._ended) return;
          this._ended = !0, this._endTime = iZd(e, Date.now());
          const t = this._endTime,
            n = {
              traceId: this._traceId,
              spanId: this._spanId,
              parentSpanId: this._parentSpanId,
              name: this._name,
              startTime: this._startTime,
              endTime: t,
              attributes: {
                ...this._attributes
              },
              error: this._status.code === Rhe.SpanStatusCode.ERROR,
              flags: 1,
              kind: this._kind,
              statusCode: this._status.code,
              statusMessage: this._status.message,
              links: []
            };
          try {
            e7e?.spanEnded(n);
          } catch {}
          if (mKi) try {
            mKi(n);
          } catch (i) {
            console.error("[browser-bridge] Error in collector callback", i);
          }
        }
        isRecording() {
          return !this._ended;
        }
        recordException() {
          return this;
        }
      }, cZd = class {
        startSpan(e, t, n) {
          const i = n || Rhe.context.active(),
            r = Rhe.trace.getSpanContext(i);
          let s, o, a;
          return r?.traceId ? (s = r.traceId, o = r.spanId, a = (r.traceFlags & 1) === 1 || e7e !== void 0) : (a = e7e !== void 0 || sZd?.(e) || Math.random() < gKi, s = nZd(16)), a ? new aZd(e, t || {}, s, o) : Rhe.trace.wrapSpanContext({
            traceId: s,
            spanId: "",
            traceFlags: 0
          });
        }
        startActiveSpan(e, ...t) {
          let n = {},
            i,
            r;
          t.length === 1 ? r = t[0] : t.length === 2 ? (n = t[0], r = t[1]) : (n = t[0], i = t[1], r = t[2]);
          const s = this.startSpan(e, n, i),
            o = Rhe.trace.setSpan(i || Rhe.context.active(), s);
          return Rhe.context.with(o, () => {
            try {
              const a = r(s);
              return a && typeof a.then == "function" ? a.then(c => (s.end(), c), c => {
                throw s.setStatus({
                  code: Rhe.SpanStatusCode.ERROR,
                  message: c?.message
                }), s.end(), c;
              }) : (s.end(), a);
            } catch (a) {
              throw s.setStatus({
                code: Rhe.SpanStatusCode.ERROR,
                message: a?.message
              }), s.end(), a;
            }
          });
        }
      }, lZd = class {
        constructor() {
          this.tracer = new cZd();
        }
        getTracer() {
          return this.tracer;
        }
      };
    }
  });
function b8(e, t) {
  return {
    symbol: e,
    defaultValue: t
  };
}
function Ymo(e) {
  const t = new AbortController();
  if (e.aborted) return t.abort(e.reason), t;
  const n = () => t.abort(e.reason);
  return e.addEventListener("abort", n, {
    once: !0
  }), {
    signal: t.signal,
    abort(i) {
      e.removeEventListener("abort", n), t.abort(i);
    }
  };
}
function Vh() {
  return new dZd();
}
var dZd,
  Xmo = W({
    "core.ts"() {
      "use strict";

      I(), dZd = class ZDt {
        constructor(t, n, i, r) {
          this.parent = t, this.values = i || new Map(), this.name = r, n ? this.signal = n : t ? this.signal = t.signal : this.signal = new AbortController().signal;
        }
        get canceled() {
          return this.signal.aborted;
        }
        get reason() {
          return this.signal.reason;
        }
        get(t) {
          return this.values.has(t.symbol) ? this.values.get(t.symbol) : this.parent ? this.parent.get(t) : t.defaultValue;
        }
        with(t, n) {
          const i = new Map(this.values);
          return i.set(t.symbol, n), new ZDt(this, void 0, i);
        }
        withCancel() {
          const t = Ymo(this.signal);
          return [new ZDt(this, t.signal), i => t.abort(i)];
        }
        withTimeout(t) {
          const n = Ymo(this.signal),
            i = new ZDt(this, n.signal),
            r = setTimeout(() => {
              n.abort(new Error("context deadline exceeded"));
            }, t);
          return n.signal.addEventListener("abort", () => {
            clearTimeout(r);
          }, {
            once: !0
          }), i;
        }
        withDeadline(t) {
          const n = t.getTime() - Date.now();
          if (n <= 0) {
            const i = Ymo(this.signal);
            return i.abort(new Error("context deadline exceeded")), new ZDt(this, i.signal);
          }
          return this.withTimeout(n);
        }
        withTimeoutAndCancel(t) {
          const [n, i] = this.withCancel();
          return [n.withTimeout(t), i];
        }
        withName(t) {
          return new ZDt(this, void 0, void 0, t);
        }
        withDetached() {
          return new ZDt(this, new AbortController().signal);
        }
        getParent() {
          return this.parent;
        }
        getPath() {
          const t = [];
          let n = this;
          for (; n;) n.name && t.unshift(n.name), n = n.getParent();
          return t;
        }
      };
    }
  });
function Nzv(e, t) {
  const n = t.get(vKi);
  for (const i in n) {
    const r = n[i];
    (typeof r == "string" || typeof r == "number" || typeof r == "boolean") && e.setAttribute(i, r);
  }
}
function Ozv(e) {
  return $zv?.(e) ?? !1;
}
function hZd(e) {
  return e.name || "anonymous-context";
}
function Zmo(e, t) {
  return t ? e.get(fKi) || Ozv(hZd(e)) : !1;
}
function pZd(e = "context-tracer") {
  return yTe.trace.getTracer(e);
}
function DFn(e, t) {
  const n = pZd(),
    i = e.get(NCt);
  if (Zmo(e, i)) return e;
  const r = hZd(e);
  let s;
  if (i) {
    const c = yTe.trace.setSpan(yTe.context.active(), i);
    s = n.startSpan(r, t, c);
  } else s = n.startSpan(r, t);
  Nzv(s, e);
  const o = Date.now();
  let a = e.with(NCt, s);
  return i || (a = a.with(fZd, s).with(vZd, o)), a;
}
function mZ(e) {
  return e.get(NCt);
}
function mZd(e) {
  return e.with(fKi, !0);
}
function Qmo(e, t, n) {
  const i = e.get(vKi),
    r = mZ(e);
  return r && n !== null && r.setAttribute(t, n), e.with(vKi, {
    ...i,
    [t]: n
  });
}
function bTe(e) {
  try {
    const t = mZ(e);
    if (!t) return;
    const n = t.spanContext(),
      i = e.get(fKi);
    return {
      traceId: n.traceId,
      spanId: n.spanId,
      traceFlags: i ? 0 : n.traceFlags,
      traceState: n.traceState?.toString()
    };
  } catch {
    return;
  }
}
function Fzv() {
  return globalThis[_Zd];
}
function Bzv(e, t) {
  const n = () => yTe.context.with(yTe.trace.setSpan(yTe.context.active(), e), t),
    i = Fzv();
  return i === void 0 ? n() : i.run(e, n);
}
function Jmo(e) {
  if (e instanceof Error) return e.message;
  if (typeof e == "string") return e;
  if (e == null) return String(e);
  if (typeof e == "object") {
    const t = e.message;
    if (typeof t == "string" && t.length > 0) return t;
    try {
      const n = JSON.stringify(e);
      if (n !== void 0 && n !== "{}") return n;
    } catch {}
  }
  return String(e);
}
function ego(e, t, n) {
  const i = pZd(),
    r = {
      traceId: e.traceId,
      spanId: e.spanId,
      traceFlags: e.traceFlags,
      isRemote: !0
    },
    s = yTe.trace.setSpanContext(yTe.context.active(), r),
    o = t || "child.span",
    a = i.startSpan(o, {
      kind: yTe.SpanKind.INTERNAL
    }, s),
    c = n ?? Vh();
  return (t ? c.withName(t) : c).with(NCt, a);
}
function Uzv(e, t, n) {
  const i = yTe.trace.wrapSpanContext({
      traceId: e.traceId,
      spanId: e.spanId,
      traceFlags: e.traceFlags,
      isRemote: !0
    }),
    r = n ?? Vh();
  return (t ? r.withName(t) : r).with(NCt, i);
}
function qv(e, t) {
  const n = mZ(e),
    i = Zmo(e, n),
    r = DFn(e, t),
    s = mZ(r);
  return new tgo(r, s, !i);
}
function gZd(e, t, n) {
  const i = mZ(e);
  if (!i || Zmo(e, i)) return;
  const r = DFn(e, t),
    s = mZ(r);
  return s.end(n), s;
}
var yTe,
  NCt,
  fZd,
  vZd,
  fKi,
  vKi,
  $zv,
  _Zd,
  tgo,
  bZd = W({
    "otel.ts"() {
      "use strict";

      I(), yTe = lZr(Kmo(), 1), Xmo(), NCt = b8(Symbol("otel.span"), void 0), fZd = b8(Symbol("otel.root_span"), void 0), vZd = b8(Symbol("otel.root_start_ms"), void 0), fKi = b8(Symbol("otel.suppress_child_spans"), !1), vKi = b8(Symbol("otel.inheritable_span_attributes"), {}), _Zd = Symbol.for("anysphere.context.activeOtelSpanAls"), tgo = class {
        constructor(e, t, n = !0) {
          this.ctx = e, this.span = t, this.shouldEnd = n;
        }
        [Symbol.dispose]() {
          this.shouldEnd && this.span.end();
        }
      };
    }
  }),
  Hzv = W({
    "index.ts"() {
      "use strict";

      I(), qXd(), uZd(), Xmo(), RZd(), bZd();
    }
  });
function Wzv(e) {
  if (typeof e == "boolean") return e;
  if (typeof process > "u") return !1;
  const t = process.env ?? {};
  if ("NO_COLOR" in t || t.TERM === "dumb") return !1;
  const n = t.FORCE_COLOR;
  return n === "1" || n === "true" ? !0 : n === "0" ? !1 : !!process.stdout?.isTTY;
}
function Gzv(e) {
  const t = "\x1B[0m",
    n = g => f => e ? `\x1B[${g.join(";")}m${f}${t}` : f,
    i = n([2]),
    r = n([90]),
    s = n([31]),
    o = n([32]),
    a = n([33]),
    c = n([34]),
    l = n([35]),
    u = n([36]),
    h = n([1]),
    p = n([1, 31]);
  return {
    dim: i,
    gray: r,
    red: s,
    green: o,
    yellow: a,
    blue: c,
    magenta: l,
    cyan: u,
    bold: h,
    level: (g, f) => {
      switch (g) {
        case "debug":
          return l(f);
        case "info":
          return c(f);
        case "warn":
          return a(f);
        case "error":
          return p(f);
        default:
          return g;
      }
    }
  };
}
function jzv(e) {
  return {
    indent: " ".repeat(e.indent ?? wZd),
    maxDepth: e.maxDepth ?? CZd,
    maxEntries: e.maxEntries ?? TZd,
    maxArrayLength: e.maxArrayLength ?? EZd,
    maxStringLength: e.maxStringLength ?? IZd,
    includeTimestamp: e.includeTimestamp ?? !0,
    includeContextPath: e.includeContextPath ?? !0,
    inlineSerializer: e.inlineSerializer
  };
}
function Vzv(e) {
  return e.toISOString().slice(11, 23);
}
function yZd(e) {
  return typeof e == "object" && e !== null && "getPath" in e && typeof e.getPath == "function";
}
function ngo(e) {
  return typeof e != "object" || e === null ? !1 : "message" in e || "stack" in e || "name" in e || "cause" in e;
}
function qzv(e) {
  return typeof e == "object" && e !== null && e.kind === "summary" && typeof e.summary == "string";
}
function zzv(e, t) {
  return e.length <= t ? e : `${e.slice(0, t)}...`;
}
function Kzv(e, t, n, i) {
  if (!t.inlineSerializer) return e;
  try {
    const r = t.inlineSerializer(e, {
      path: n,
      depth: i
    });
    return r === void 0 ? e : r;
  } catch {
    return e;
  }
}
function Xtt(e, t, n, i, r, s) {
  const o = Kzv(e, t, s, i);
  if (qzv(o)) return n.dim(`<${o.summary}>`);
  if (e = o, e === null) return n.gray("null");
  if (e === void 0) return n.gray("undefined");
  if (typeof e == "string") {
    const a = zzv(e, t.maxStringLength);
    return n.green(JSON.stringify(a));
  }
  if (typeof e == "number") return n.yellow(String(e));
  if (typeof e == "boolean") return n.magenta(String(e));
  if (typeof e == "bigint") return n.yellow(`${e}n`);
  if (typeof e == "symbol") return n.cyan(e.toString());
  if (typeof e == "function") {
    const a = e.name ? ` ${e.name}` : "";
    return n.dim(`[Function${a}]`);
  }
  if (e instanceof Date) {
    const a = Number.isNaN(e.getTime()) ? "Invalid Date" : e.toISOString();
    return n.green(a);
  }
  if (e instanceof RegExp) return n.cyan(e.toString());
  if (ngo(e)) return SZd(e, t, n, i, r, s);
  if (Array.isArray(e)) return kZd(e, t, n, i, r, s);
  if (typeof ArrayBuffer < "u" && e instanceof ArrayBuffer) return n.dim(`ArrayBuffer(${e.byteLength})`);
  if (typeof ArrayBuffer < "u" && typeof ArrayBuffer.isView == "function" && ArrayBuffer.isView(e)) {
    const a = e,
      c = a.constructor?.name ?? "TypedArray";
    return n.dim(`${c}(${a.byteLength})`);
  }
  return e instanceof Map ? Yzv(e, t, n, i, r, s) : e instanceof Set ? kZd(Array.from(e.values()), t, n, i, r, s) : Xzv(e, t, n, i, r, s);
}
function SZd(e, t, n, i, r, s) {
  const o = e;
  if (r.has(o)) return n.dim("[Circular]");
  r.add(o);
  const a = typeof e.name == "string" ? e.name : "Error",
    c = typeof e.message == "string" ? e.message : "",
    l = c ? `${a}: ${c}` : a;
  let u = n.red(l);
  if ("cause" in e && e.cause !== void 0) {
    const h = Xtt(e.cause, t, n, i + 1, r, s.concat("cause"));
    u = `${u} ${n.dim("cause=")}${h}`;
  }
  return r.delete(o), u;
}
function kZd(e, t, n, i, r, s) {
  if (i >= t.maxDepth) return n.dim(`[Array(${e.length})]`);
  if (r.has(e)) return n.dim("[Circular]");
  if (r.add(e), e.length === 0) {
    const u = n.dim("[]");
    return r.delete(e), u;
  }
  const o = Math.min(e.length, t.maxArrayLength),
    a = e.slice(0, o).map((u, h) => Xtt(u, t, n, i + 1, r, s.concat(h)));
  e.length > o && a.push(n.dim(`... ${e.length - o} more`));
  const c = n.dim(", "),
    l = `${n.dim("[")}${a.join(c)}${n.dim("]")}`;
  return r.delete(e), l;
}
function Yzv(e, t, n, i, r, s) {
  if (i >= t.maxDepth) return n.dim(`Map(${e.size})`);
  if (r.has(e)) return n.dim("[Circular]");
  r.add(e);
  const o = Array.from(e.entries()),
    a = Math.min(o.length, t.maxEntries),
    c = o.slice(0, a).map(([h, p]) => {
      const g = Xtt(h, t, n, i + 1, r, s.concat("<key>")),
        f = Xtt(p, t, n, i + 1, r, s.concat(String(h)));
      return `${g} ${n.dim("=>")} ${f}`;
    });
  o.length > a && c.push(n.dim(`... ${o.length - a} more`));
  const l = n.dim(", "),
    u = `${n.dim("Map{")}${c.join(l)}${n.dim("}")}`;
  return r.delete(e), u;
}
function Xzv(e, t, n, i, r, s) {
  if (i >= t.maxDepth) {
    const h = e?.constructor?.name ?? "Object";
    return n.dim(`[${h}]`);
  }
  if (r.has(e)) return n.dim("[Circular]");
  r.add(e);
  const o = Object.entries(e);
  if (o.length === 0) {
    const h = n.dim("{}");
    return r.delete(e), h;
  }
  const a = Math.min(o.length, t.maxEntries),
    c = o.slice(0, a).map(([h, p]) => {
      const g = Xtt(p, t, n, i + 1, r, s.concat(h));
      return `${n.cyan(h)}: ${g}`;
    });
  o.length > a && c.push(n.dim(`... ${o.length - a} more`));
  const l = n.dim(", "),
    u = `${n.dim("{")}${c.join(l)}${n.dim("}")}`;
  return r.delete(e), u;
}
function Zzv(e = {}) {
  const t = jzv(e),
    n = Gzv(Wzv(e.useColors)),
    i = e.console ?? console;
  return {
    log: (r, s) => {
      const o = [];
      t.includeTimestamp && o.push(n.dim(Vzv(s.timestamp)));
      const a = s.level.toUpperCase().padEnd(5);
      o.push(n.level(s.level, a));
      const c = s.level === "error" ? n.bold(s.message) : s.message;
      if (o.push(c), t.includeContextPath && yZd(s.context)) {
        const p = s.context.getPath();
        p.length > 0 && o.push(n.dim(`ctx=${p.join("/")}`));
      }
      const l = new WeakSet();
      if (!yZd(s.context) && s.context && Object.keys(s.context).length > 0) {
        const p = Xtt(s.context, t, n, 0, l, ["context"]);
        o.push(`${n.dim("context=")}${p}`);
      }
      if (s.metadata && Object.keys(s.metadata).length > 0) {
        const p = Xtt(s.metadata, t, n, 0, l, ["metadata"]);
        o.push(`${n.dim("meta=")}${p}`);
      }
      const u = [o.join(" ")];
      if (s.error !== void 0) {
        const p = ngo(s.error) ? SZd(s.error, t, n, 0, l, ["error"]) : Xtt(s.error, t, n, 0, l, ["error"]);
        if (u[0] = `${u[0]} ${n.dim("error=")}${p}`, ngo(s.error) && typeof s.error.stack == "string") {
          const g = s.error.stack.split(`
`).slice(1);
          for (const f of g) {
            const v = f.trim();
            v && u.push(`${t.indent}${n.dim(v)}`);
          }
        }
      }
      const h = u.join(`
`);
      switch (s.level) {
        case "debug":
        case "info":
          i.log(h);
          break;
        case "warn":
          i.warn(h);
          break;
        case "error":
          i.error(h);
          break;
        default:
          {
            const p = s.level;
            throw new Error(`Unhandled log level: ${p}`);
          }
      }
    }
  };
}
function Qzv(e) {
  return e.get(igo);
}
function $q(e) {
  function t(n, i) {
    const r = new Date();
    Qzv(n).log(n, {
      ...i,
      timestamp: r,
      logger: e
    });
  }
  return {
    debug: (n, i, r) => {
      t(n, {
        level: "debug",
        message: i,
        context: n,
        metadata: r
      });
    },
    info: (n, i, r) => {
      t(n, {
        level: "info",
        message: i,
        context: n,
        metadata: r
      });
    },
    warn: (n, i, r) => {
      t(n, {
        level: "warn",
        message: i,
        context: n,
        metadata: r
      });
    },
    error: (n, i, r, s) => {
      t(n, {
        level: "error",
        message: i,
        context: n,
        error: r,
        metadata: s
      });
    }
  };
}
var wZd,
  CZd,
  TZd,
  EZd,
  IZd,
  xZd,
  AZd,
  igo,
  RZd = W({
    "logger.ts"() {
      "use strict";

      I(), Hzv(), wZd = 2, CZd = 6, TZd = 50, EZd = 40, IZd = 200, xZd = Zzv(), AZd = {
        log: (e, t) => xZd.log(e, t)
      }, igo = b8(Symbol("loggerBackend"), AZd);
    }
  }),
  Np = W({
    "index.ts"() {
      I(), qXd(), uZd(), Xmo(), RZd(), bZd();
    }
  }),
  Jzv = W({
    "label-middleware.ts"() {
      "use strict";

      I();
    }
  });
function _Ki(e) {
  return e.get(rgo);
}
function Ete(e, t) {
  const n = {
    name: e,
    type: "counter",
    description: t?.description,
    labelNames: t?.labelNames
  };
  return {
    increment: (i, r, s) => {
      _Ki(i).increment(i, n, r ?? 1, s);
    },
    record: (i, r, s) => {
      _Ki(i).record(i, n, r, s);
    }
  };
}
function O2(e, t) {
  const n = {
    name: e,
    type: "histogram",
    description: t?.description,
    labelNames: t?.labelNames
  };
  return {
    histogram: (i, r, s) => {
      _Ki(i).histogram(i, n, r, s);
    },
    record: (i, r, s) => {
      _Ki(i).record(i, n, r, s);
    }
  };
}
var MZd,
  rgo,
  Mhe = W({
    "index.ts"() {
      I(), Np(), Jzv(), MZd = {
        record: () => {},
        increment: () => {},
        gauge: () => {},
        histogram: () => {}
      }, rgo = b8(Symbol("metricsBackend"), MZd);
    }
  });
function av(e) {
  if (typeof Buffer < "u") return Buffer.from(e).toString("hex");
  let t = "";
  for (let n = 0; n < e.length; n++) t += NZd[e[n]];
  return t;
}
function Hq(e) {
  const t = e.trim().toLowerCase();
  if (t.length % 2 !== 0) throw new Error("Invalid hex string length");
  const n = new Uint8Array(t.length / 2);
  for (let i = 0; i < t.length; i += 2) n[i / 2] = parseInt(t.slice(i, i + 2), 16);
  return n;
}
var DZd,
  PZd,
  LZd,
  t7e,
  J5,
  NZd,
  PFn = W({
    "serde.ts"() {
      "use strict";

      I(), DZd = new TextDecoder(), PZd = new TextEncoder(), LZd = class {
        serialize(e) {
          return PZd.encode(e);
        }
        deserialize(e) {
          return DZd.decode(e);
        }
        getBlobType() {
          return {
            kind: "string"
          };
        }
      }, t7e = new LZd(), J5 = class {
        constructor(e) {
          this.proto = e;
        }
        serialize(e) {
          return e.toBinary();
        }
        deserialize(e) {
          return this.proto.fromBinary(e);
        }
        getBlobType() {
          return {
            kind: "proto",
            typeName: this.proto.typeName
          };
        }
      }, NZd = Array.from({
        length: 256
      }, (e, t) => t.toString(16).padStart(2, "0"));
    }
  });
function sgo(e) {
  const t = e.buffer;
  return typeof SharedArrayBuffer < "u" && t instanceof SharedArrayBuffer ? new Uint8Array(e) : new Uint8Array(t, e.byteOffset, e.byteLength);
}
async function Poe(e) {
  const t = await crypto.subtle.digest("SHA-256", sgo(e));
  return new Uint8Array(t);
}
var OZd,
  eKv,
  tKv,
  LFn = W({
    "blob-store.ts"() {
      "use strict";

      I(), Mhe(), PFn(), OZd = {
        getBlob: async () => {}
      }, eKv = O2("agent_kv.in_memory.get_blob.duration_ms", {
        description: "Duration of InMemoryBlobStore getBlob operations in milliseconds"
      }), tKv = O2("agent_kv.in_memory.set_blob.duration_ms", {
        description: "Duration of InMemoryBlobStore setBlob operations in milliseconds"
      });
    }
  }),
  nKv,
  iKv,
  FZd = W({
    "subagent-states.ts"() {
      "use strict";

      I(), Np(), Mhe(), Md(), Il(), PFn(), nKv = $q("@anysphere/agent-kv:subagent-states"), iKv = Ete("agent_kv.subagent_state_ref.missing_blob", {
        description: "Subagent state refs whose blob was missing, counted per read until a checkpoint rewrites the ref. fallback=inline kept the entry saved beside the ref (usually a transcript-free summary), dropped omitted the subagent, superseded kept a newer in-memory state.",
        labelNames: ["reader", "fallback"]
      });
    }
  }),
  BZd,
  UZd,
  rKv,
  sKv,
  oKv,
  aKv,
  cKv,
  lKv,
  uKv,
  dKv,
  hKv,
  pKv = W({
    "agent-store.ts"() {
      "use strict";

      I(), Md(), T8e(), Il(), PM(), LFn(), PFn(), FZd(), BZd = ["default", "plan", "debug", "search"], UZd = ["allowlist", "unrestricted", "auto-review"], rKv = new Set(BZd), sKv = new Set(UZd), oKv = new J5(mbe), aKv = new J5(o0), cKv = new J5(Pq), lKv = new J5(LG), uKv = new J5(Lju), dKv = new J5(Eeo), hKv = new J5(Mju);
    }
  }),
  mKv,
  $Zd = W({
    "blob-read-kind.ts"() {
      "use strict";

      I(), Np(), mKv = b8(Symbol("blob-read-kind"), void 0);
    }
  });
function gKv(e) {
  if (e.length === 0) return "";
  const t = e.slice(0, WZd).map(i => i.slice(0, GZd));
  return ` (${e.length === 1 ? `missing blob ${t[0]}` : `${e.length} missing blobs: ${t.join(", ")}${e.length > t.length ? ", \u2026" : ""}`})`;
}
function fKv(e) {
  return e instanceof Error ? e instanceof jZd || e.isBlobNotFound === !0 || e.name === "BlobNotFoundError" : !1;
}
function vKv(e) {
  let t = e;
  for (let n = 0; n < VZd; n++) {
    if (t == null) return;
    if (fKv(t)) return t;
    if (typeof t != "object" || !("cause" in t)) return;
    t = t.cause;
  }
}
var HZd,
  WZd,
  GZd,
  jZd,
  VZd,
  qZd = W({
    "blob-not-found-error.ts"() {
      "use strict";

      I(), HZd = "This conversation's data is missing and can't be restored. Start a new chat to continue.", WZd = 3, GZd = 12, jZd = class extends Error {
        constructor(e, t) {
          super(`${HZd}${gKv(e)}`, t?.cause !== void 0 ? {
            cause: t.cause
          } : void 0), this.isUsageError = !0, this.isBlobNotFound = !0, this.name = "BlobNotFoundError", this.blobIdHexes = [...e];
        }
      }, VZd = 10;
    }
  }),
  _Kv,
  bKv,
  yKv,
  SKv,
  kKv,
  wKv,
  CKv,
  zZd,
  KZd,
  ogo,
  ago,
  TKv,
  EKv = W({
    "cached-blob-store.ts"() {
      "use strict";

      I(), Np(), Mhe(), Il(), LFn(), _Kv = $q("@anysphere/agent-kv"), bKv = O2("agent_kv.cached.get_blob.duration_ms", {
        description: "Duration of CachedBlobStore getBlob operations in milliseconds"
      }), yKv = O2("agent_kv.cached.set_blob.duration_ms", {
        description: "Duration of CachedBlobStore setBlob operations in milliseconds"
      }), SKv = O2("agent_kv.cached.flush.duration_ms", {
        description: "Duration of CachedBlobStore flush operations in milliseconds"
      }), kKv = O2("agent_kv.cached.cache_bytes", {
        description: "Resident bytes held in the CachedBlobStore in-memory cache, sampled on flush"
      }), wKv = Ete("agent_kv.cached.get_blob.results", {
        description: "Number of CachedBlobStore getBlob operations by cache result type",
        labelNames: ["cache_type"]
      }), CKv = Ete("agent_kv.nearby.decrypt_errors", {
        description: "Number of nearby blob reads that found ciphertext but failed to decrypt it (wrong encryption key)"
      }), zZd = Ete("agent_kv.nearby.decrypt_fallback_success", {
        description: "Number of nearby blob reads where the primary encryption key failed but the fallback key decrypted the blob"
      }), KZd = O2("agent_kv.encrypted.get_blob.duration_ms", {
        description: "Duration of EncryptedBlobStore getBlob operations in milliseconds"
      }), ogo = O2("agent_kv.encrypted.set_blob.duration_ms", {
        description: "Duration of EncryptedBlobStore setBlob operations in milliseconds"
      }), ago = class extends Error {
        constructor(e) {
          super("Failed to decrypt nearby blob (encryption key mismatch)", {
            cause: e
          }), this.name = "NearbyBlobDecryptError";
        }
      }, TKv = class v3e {
        constructor(t, n, i = null) {
          this.blobStore = t, this.encryptionKeyStr = n, this.fallbackDecryptKeyStr = i;
        }
        static {
          this.ALGORITHM = "AES-GCM";
        }
        static {
          this.IV_LENGTH = 12;
        }
        static async deriveKey(t) {
          const i = new TextEncoder().encode(t),
            r = await crypto.subtle.digest("SHA-256", i);
          return crypto.subtle.importKey("raw", r, {
            name: v3e.ALGORITHM,
            length: 256
          }, !0, ["encrypt", "decrypt"]);
        }
        async getEncryptionKey() {
          return this.encryptionKey === void 0 && (this.encryptionKey = await v3e.deriveKey(this.encryptionKeyStr)), this.encryptionKey;
        }
        async getFallbackDecryptKey() {
          return this.fallbackDecryptKeyStr === null ? null : (this.fallbackDecryptKey === void 0 && (this.fallbackDecryptKey = await v3e.deriveKey(this.fallbackDecryptKeyStr)), this.fallbackDecryptKey);
        }
        async getBlob(t, n) {
          const i = performance.now();
          try {
            const r = await this.blobStore.getBlob(t, n);
            if (r === void 0) return;
            const s = r.slice(0, v3e.IV_LENGTH),
              o = r.slice(v3e.IV_LENGTH);
            let a;
            try {
              a = await crypto.subtle.decrypt({
                name: v3e.ALGORITHM,
                iv: s
              }, await this.getEncryptionKey(), o);
            } catch (c) {
              const l = await this.getFallbackDecryptKey();
              if (l === null) throw new ago(c);
              try {
                a = await crypto.subtle.decrypt({
                  name: v3e.ALGORITHM,
                  iv: s
                }, l, o), zZd.increment(t, 1);
              } catch {
                throw new ago(c);
              }
            }
            return new Uint8Array(a);
          } finally {
            const r = performance.now() - i;
            KZd.histogram(t, r);
          }
        }
        async encryptBlob(t) {
          const n = crypto.getRandomValues(new Uint8Array(v3e.IV_LENGTH)),
            i = await crypto.subtle.encrypt({
              name: v3e.ALGORITHM,
              iv: n
            }, await this.getEncryptionKey(), sgo(t)),
            r = new Uint8Array(n.length + i.byteLength);
          return r.set(n, 0), r.set(new Uint8Array(i), n.length), r;
        }
        async setBlob(t, n, i) {
          const r = performance.now();
          try {
            const s = await this.encryptBlob(i);
            await this.blobStore.setBlob(t, n, s);
          } finally {
            const s = performance.now() - r;
            ogo.histogram(t, s);
          }
        }
        async setBlobLocallyOnly(t, n, i) {
          const r = performance.now();
          try {
            const s = await this.encryptBlob(i);
            await this.blobStore.setBlobLocallyOnly(t, n, s);
          } finally {
            const s = performance.now() - r;
            ogo.histogram(t, s);
          }
        }
        async flush(t) {
          return await this.blobStore.flush(t);
        }
      };
    }
  }),
  cgo,
  YZd,
  XZd,
  ZZd,
  QZd,
  JZd,
  Xjt,
  eQd = W({
    "kv_pb.js"() {
      "use strict";

      I(), yi(), uZ(), cgo = S.makeMessageType("agent.v1.Error", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }]), YZd = S.makeMessageType("agent.v1.GetBlobArgs", () => [{
        no: 1,
        name: "blob_id",
        kind: "scalar",
        T: 12
      }]), XZd = S.makeMessageType("agent.v1.GetBlobResult", () => [{
        no: 1,
        name: "blob_data",
        kind: "scalar",
        T: 12,
        opt: !0
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: cgo,
        opt: !0
      }]), ZZd = S.makeMessageType("agent.v1.SetBlobArgs", () => [{
        no: 1,
        name: "blob_id",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "blob_data",
        kind: "scalar",
        T: 12
      }]), QZd = S.makeMessageType("agent.v1.SetBlobResult", () => [{
        no: 1,
        name: "error",
        kind: "message",
        T: cgo,
        opt: !0
      }]), JZd = S.makeMessageType("agent.v1.KvServerMessage", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "get_blob_args",
        kind: "message",
        T: YZd,
        oneof: "message"
      }, {
        no: 3,
        name: "set_blob_args",
        kind: "message",
        T: ZZd,
        oneof: "message"
      }, {
        no: 4,
        name: "span_context",
        kind: "message",
        T: w2n,
        opt: !0
      }]), Xjt = S.makeMessageType("agent.v1.KvClientMessage", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "get_blob_result",
        kind: "message",
        T: XZd,
        oneof: "message"
      }, {
        no: 3,
        name: "set_blob_result",
        kind: "message",
        T: QZd,
        oneof: "message"
      }]);
    }
  });
function tQd(e, t, n) {
  return e ? Uzv({
    traceId: e.traceId,
    spanId: e.spanId,
    traceFlags: e.traceFlags ?? 1
  }, t, n) : n;
}
function nQd(e, t, n, i, r) {
  r <= n || gZd(e.withName(`${t}.slow`), {
    startTime: i,
    attributes: {
      durationMs: r,
      slowThresholdMs: n
    }
  }, i + r);
}