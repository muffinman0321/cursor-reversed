function NVm(t) {
  QIn + t > aTi.length && (crypto.getRandomValues(aTi), QIn = 0);
  let e = "";
  const n = QIn + t;
  for (let i = QIn; i < n; i++) e += BVm[aTi[i]];
  return QIn = n, e;
}
function LVm(t, e) {
  if (t === void 0) return e;
  if (typeof t == "number") return t;
  if (t instanceof Date) return t.getTime();
  const [n, i] = t;
  return n * 1e3 + i / 1e6;
}
function MCk(t, e, n, i) {
  if (oTi) {
    Jot = i;
    return;
  }
  Xts = t, Qts = e, FVm = n, Jot = i;
  try {
    oTi = new $Vm(), yCe.trace.setGlobalTracerProvider(oTi), console.debug("[browser-bridge] Initialized OTEL provider with collector callback");
  } catch (r) {
    console.error("[browser-bridge] Failed to initialize OTEL provider", r);
  }
}
function DCk(t) {
  Qts = t;
}
function OVm(t) {
  Jot = t;
}
async function NCk() {}
async function LCk() {
  oTi && (oTi = void 0, Xts = void 0, Jot = void 0);
}
var yCe,
  oTi,
  Xts,
  Jot,
  Qts,
  FVm,
  BVm,
  aTi,
  QIn,
  UVm,
  jVm,
  $Vm,
  HVm = L({
    "browser-bridge.ts"() {
      "use strict";

      E(), yCe = Jxo(nZa(), 1), Qts = .01, BVm = Array.from({
        length: 256
      }, (t, e) => e.toString(16).padStart(2, "0")), aTi = new Uint8Array(1024), QIn = aTi.length, UVm = class {
        constructor(t, e, n, i) {
          if (this._attributes = {}, this._status = {
            code: yCe.SpanStatusCode.UNSET
          }, this._ended = !1, this._name = t, this._traceId = n, this._spanId = NVm(8), this._parentSpanId = i, this._kind = e.kind || yCe.SpanKind.INTERNAL, this._startTime = LVm(e.startTime, Date.now()), e.attributes) for (const [r, s] of Object.entries(e.attributes)) this._attributes[r] = String(s);
          try {
            Jot?.spanStarted({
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
            Jot?.spanUpdated({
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
        setAttribute(t, e) {
          return this._ended || (this._attributes[t] = String(e), this.notifySpanUpdated()), this;
        }
        setAttributes(t) {
          if (!this._ended) {
            for (const [e, n] of Object.entries(t)) this._attributes[e] = String(n);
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
        setStatus(t) {
          return this._ended || (this._status = t), this;
        }
        updateName(t) {
          return this._ended || (this._name = t, this.notifySpanUpdated()), this;
        }
        end(t) {
          if (this._ended) return;
          this._ended = !0, this._endTime = LVm(t, Date.now());
          const e = this._endTime,
            n = {
              traceId: this._traceId,
              spanId: this._spanId,
              parentSpanId: this._parentSpanId,
              name: this._name,
              startTime: this._startTime,
              endTime: e,
              attributes: {
                ...this._attributes
              },
              error: this._status.code === yCe.SpanStatusCode.ERROR,
              flags: 1,
              kind: this._kind,
              statusCode: this._status.code,
              statusMessage: this._status.message,
              links: []
            };
          try {
            Jot?.spanEnded(n);
          } catch {}
          if (Xts) try {
            Xts(n);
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
      }, jVm = class {
        startSpan(t, e, n) {
          const i = n || yCe.context.active(),
            r = yCe.trace.getSpanContext(i);
          let s, o, a;
          return r?.traceId ? (s = r.traceId, o = r.spanId, a = (r.traceFlags & 1) === 1 || Jot !== void 0) : (a = Jot !== void 0 || FVm?.(t) || Math.random() < Qts, s = NVm(16)), a ? new UVm(t, e || {}, s, o) : yCe.trace.wrapSpanContext({
            traceId: s,
            spanId: "",
            traceFlags: 0
          });
        }
        startActiveSpan(t, ...e) {
          let n = {},
            i,
            r;
          e.length === 1 ? r = e[0] : e.length === 2 ? (n = e[0], r = e[1]) : (n = e[0], i = e[1], r = e[2]);
          const s = this.startSpan(t, n, i),
            o = yCe.trace.setSpan(i || yCe.context.active(), s);
          return yCe.context.with(o, () => {
            try {
              const a = r(s);
              return a && typeof a.then == "function" ? a.then(l => (s.end(), l), l => {
                throw s.setStatus({
                  code: yCe.SpanStatusCode.ERROR,
                  message: l?.message
                }), s.end(), l;
              }) : (s.end(), a);
            } catch (a) {
              throw s.setStatus({
                code: yCe.SpanStatusCode.ERROR,
                message: a?.message
              }), s.end(), a;
            }
          });
        }
      }, $Vm = class {
        constructor() {
          this.tracer = new jVm();
        }
        getTracer() {
          return this.tracer;
        }
      };
    }
  });
function oV(t, e) {
  return {
    symbol: t,
    defaultValue: e
  };
}
function iZa(t) {
  const e = new AbortController();
  if (t.aborted) return e.abort(t.reason), e;
  const n = () => e.abort(t.reason);
  return t.addEventListener("abort", n, {
    once: !0
  }), {
    signal: e.signal,
    abort(i) {
      t.removeEventListener("abort", n), e.abort(i);
    }
  };
}
function Yp() {
  return new WVm();
}
var WVm,
  rZa = L({
    "core.ts"() {
      "use strict";

      E(), WVm = class rln {
        constructor(e, n, i, r) {
          this.parent = e, this.values = i || new Map(), this.name = r, n ? this.signal = n : e ? this.signal = e.signal : this.signal = new AbortController().signal;
        }
        get canceled() {
          return this.signal.aborted;
        }
        get reason() {
          return this.signal.reason;
        }
        get(e) {
          return this.values.has(e.symbol) ? this.values.get(e.symbol) : this.parent ? this.parent.get(e) : e.defaultValue;
        }
        with(e, n) {
          const i = new Map(this.values);
          return i.set(e.symbol, n), new rln(this, void 0, i);
        }
        withCancel() {
          const e = iZa(this.signal);
          return [new rln(this, e.signal), i => e.abort(i)];
        }
        withTimeout(e) {
          const n = iZa(this.signal),
            i = new rln(this, n.signal),
            r = setTimeout(() => {
              n.abort(new Error("context deadline exceeded"));
            }, e);
          return n.signal.addEventListener("abort", () => {
            clearTimeout(r);
          }, {
            once: !0
          }), i;
        }
        withDeadline(e) {
          const n = e.getTime() - Date.now();
          if (n <= 0) {
            const i = iZa(this.signal);
            return i.abort(new Error("context deadline exceeded")), new rln(this, i.signal);
          }
          return this.withTimeout(n);
        }
        withTimeoutAndCancel(e) {
          const [n, i] = this.withCancel();
          return [n.withTimeout(e), i];
        }
        withName(e) {
          return new rln(this, void 0, void 0, e);
        }
        withDetached() {
          return new rln(this, new AbortController().signal);
        }
        getParent() {
          return this.parent;
        }
        getPath() {
          const e = [];
          let n = this;
          for (; n;) n.name && e.unshift(n.name), n = n.getParent();
          return e;
        }
      };
    }
  });
function OCk(t, e) {
  const n = e.get(Jts);
  for (const i in n) {
    const r = n[i];
    (typeof r == "string" || typeof r == "number" || typeof r == "boolean") && t.setAttribute(i, r);
  }
}
function FCk(t) {
  return $Ck?.(t) ?? !1;
}
function GVm(t) {
  return t.name || "anonymous-context";
}
function sZa(t, e) {
  return e ? t.get(Zts) || FCk(GVm(t)) : !1;
}
function qVm(t = "context-tracer") {
  return UFe.trace.getTracer(t);
}
function lTi(t, e) {
  const n = qVm(),
    i = t.get(vzt);
  if (sZa(t, i)) return t;
  const r = GVm(t);
  let s;
  if (i) {
    const l = UFe.trace.setSpan(UFe.context.active(), i);
    s = n.startSpan(r, e, l);
  } else s = n.startSpan(r, e);
  OCk(s, t);
  const o = Date.now();
  let a = t.with(vzt, s);
  return i || (a = a.with(KVm, s).with(YVm, o)), a;
}
function Wae(t) {
  return t.get(vzt);
}
function zVm(t) {
  return t.with(Zts, !0);
}
function oZa(t, e, n) {
  const i = t.get(Jts),
    r = Wae(t);
  return r && n !== null && r.setAttribute(e, n), t.with(Jts, {
    ...i,
    [e]: n
  });
}
function BFe(t) {
  try {
    const e = Wae(t);
    if (!e) return;
    const n = e.spanContext(),
      i = t.get(Zts);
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
function BCk() {
  return globalThis[XVm];
}
function UCk(t, e) {
  const n = () => UFe.context.with(UFe.trace.setSpan(UFe.context.active(), t), e),
    i = BCk();
  return i === void 0 ? n() : i.run(t, n);
}
function aZa(t) {
  if (t instanceof Error) return t.message;
  if (typeof t == "string") return t;
  if (t == null) return String(t);
  if (typeof t == "object") {
    const e = t.message;
    if (typeof e == "string" && e.length > 0) return e;
    try {
      const n = JSON.stringify(t);
      if (n !== void 0 && n !== "{}") return n;
    } catch {}
  }
  return String(t);
}
function lZa(t, e, n) {
  const i = qVm(),
    r = {
      traceId: t.traceId,
      spanId: t.spanId,
      traceFlags: t.traceFlags,
      isRemote: !0
    },
    s = UFe.trace.setSpanContext(UFe.context.active(), r),
    o = e || "child.span",
    a = i.startSpan(o, {
      kind: UFe.SpanKind.INTERNAL
    }, s),
    l = n ?? Yp();
  return (e ? l.withName(e) : l).with(vzt, a);
}
function jCk(t, e, n) {
  const i = UFe.trace.wrapSpanContext({
      traceId: t.traceId,
      spanId: t.spanId,
      traceFlags: t.traceFlags,
      isRemote: !0
    }),
    r = n ?? Yp();
  return (e ? r.withName(e) : r).with(vzt, i);
}
function Oy(t, e) {
  const n = Wae(t),
    i = sZa(t, n),
    r = lTi(t, e),
    s = Wae(r);
  return new cZa(r, s, !i);
}
function VVm(t, e, n) {
  const i = Wae(t);
  if (!i || sZa(t, i)) return;
  const r = lTi(t, e),
    s = Wae(r);
  return s.end(n), s;
}
var UFe,
  vzt,
  KVm,
  YVm,
  Zts,
  Jts,
  $Ck,
  XVm,
  cZa,
  QVm = L({
    "otel.ts"() {
      "use strict";

      E(), UFe = Jxo(nZa(), 1), rZa(), vzt = oV(Symbol("otel.span"), void 0), KVm = oV(Symbol("otel.root_span"), void 0), YVm = oV(Symbol("otel.root_start_ms"), void 0), Zts = oV(Symbol("otel.suppress_child_spans"), !1), Jts = oV(Symbol("otel.inheritable_span_attributes"), {}), XVm = Symbol.for("anysphere.context.activeOtelSpanAls"), cZa = class {
        constructor(t, e, n = !0) {
          this.ctx = t, this.span = e, this.shouldEnd = n;
        }
        [Symbol.dispose]() {
          this.shouldEnd && this.span.end();
        }
      };
    }
  }),
  HCk = L({
    "index.ts"() {
      "use strict";

      E(), CVm(), HVm(), rZa(), lKm(), QVm();
    }
  });
function WCk(t) {
  if (typeof t == "boolean") return t;
  if (typeof process > "u") return !1;
  const e = process.env ?? {};
  if ("NO_COLOR" in e || e.TERM === "dumb") return !1;
  const n = e.FORCE_COLOR;
  return n === "1" || n === "true" ? !0 : n === "0" ? !1 : !!process.stdout?.isTTY;
}
function GCk(t) {
  const e = "\x1B[0m",
    n = p => f => t ? `\x1B[${p.join(";")}m${f}${e}` : f,
    i = n([2]),
    r = n([90]),
    s = n([31]),
    o = n([32]),
    a = n([33]),
    l = n([34]),
    c = n([35]),
    u = n([36]),
    d = n([1]),
    h = n([1, 31]);
  return {
    dim: i,
    gray: r,
    red: s,
    green: o,
    yellow: a,
    blue: l,
    magenta: c,
    cyan: u,
    bold: d,
    level: (p, f) => {
      switch (p) {
        case "debug":
          return c(f);
        case "info":
          return l(f);
        case "warn":
          return a(f);
        case "error":
          return h(f);
        default:
          return p;
      }
    }
  };
}
function qCk(t) {
  return {
    indent: " ".repeat(t.indent ?? tKm),
    maxDepth: t.maxDepth ?? nKm,
    maxEntries: t.maxEntries ?? iKm,
    maxArrayLength: t.maxArrayLength ?? rKm,
    maxStringLength: t.maxStringLength ?? sKm,
    includeTimestamp: t.includeTimestamp ?? !0,
    includeContextPath: t.includeContextPath ?? !0,
    inlineSerializer: t.inlineSerializer
  };
}
function zCk(t) {
  return t.toISOString().slice(11, 23);
}
function ZVm(t) {
  return typeof t == "object" && t !== null && "getPath" in t && typeof t.getPath == "function";
}
function uZa(t) {
  return typeof t != "object" || t === null ? !1 : "message" in t || "stack" in t || "name" in t || "cause" in t;
}
function VCk(t) {
  return typeof t == "object" && t !== null && t.kind === "summary" && typeof t.summary == "string";
}
function KCk(t, e) {
  return t.length <= e ? t : `${t.slice(0, e)}...`;
}
function YCk(t, e, n, i) {
  if (!e.inlineSerializer) return t;
  try {
    const r = e.inlineSerializer(t, {
      path: n,
      depth: i
    });
    return r === void 0 ? t : r;
  } catch {
    return t;
  }
}
function uTt(t, e, n, i, r, s) {
  const o = YCk(t, e, s, i);
  if (VCk(o)) return n.dim(`<${o.summary}>`);
  if (t = o, t === null) return n.gray("null");
  if (t === void 0) return n.gray("undefined");
  if (typeof t == "string") {
    const a = KCk(t, e.maxStringLength);
    return n.green(JSON.stringify(a));
  }
  if (typeof t == "number") return n.yellow(String(t));
  if (typeof t == "boolean") return n.magenta(String(t));
  if (typeof t == "bigint") return n.yellow(`${t}n`);
  if (typeof t == "symbol") return n.cyan(t.toString());
  if (typeof t == "function") {
    const a = t.name ? ` ${t.name}` : "";
    return n.dim(`[Function${a}]`);
  }
  if (t instanceof Date) {
    const a = Number.isNaN(t.getTime()) ? "Invalid Date" : t.toISOString();
    return n.green(a);
  }
  if (t instanceof RegExp) return n.cyan(t.toString());
  if (uZa(t)) return JVm(t, e, n, i, r, s);
  if (Array.isArray(t)) return eKm(t, e, n, i, r, s);
  if (typeof ArrayBuffer < "u" && t instanceof ArrayBuffer) return n.dim(`ArrayBuffer(${t.byteLength})`);
  if (typeof ArrayBuffer < "u" && typeof ArrayBuffer.isView == "function" && ArrayBuffer.isView(t)) {
    const a = t,
      l = a.constructor?.name ?? "TypedArray";
    return n.dim(`${l}(${a.byteLength})`);
  }
  return t instanceof Map ? XCk(t, e, n, i, r, s) : t instanceof Set ? eKm(Array.from(t.values()), e, n, i, r, s) : QCk(t, e, n, i, r, s);
}
function JVm(t, e, n, i, r, s) {
  const o = t;
  if (r.has(o)) return n.dim("[Circular]");
  r.add(o);
  const a = typeof t.name == "string" ? t.name : "Error",
    l = typeof t.message == "string" ? t.message : "",
    c = l ? `${a}: ${l}` : a;
  let u = n.red(c);
  if ("cause" in t && t.cause !== void 0) {
    const d = uTt(t.cause, e, n, i + 1, r, s.concat("cause"));
    u = `${u} ${n.dim("cause=")}${d}`;
  }
  return r.delete(o), u;
}
function eKm(t, e, n, i, r, s) {
  if (i >= e.maxDepth) return n.dim(`[Array(${t.length})]`);
  if (r.has(t)) return n.dim("[Circular]");
  if (r.add(t), t.length === 0) {
    const u = n.dim("[]");
    return r.delete(t), u;
  }
  const o = Math.min(t.length, e.maxArrayLength),
    a = t.slice(0, o).map((u, d) => uTt(u, e, n, i + 1, r, s.concat(d)));
  t.length > o && a.push(n.dim(`... ${t.length - o} more`));
  const l = n.dim(", "),
    c = `${n.dim("[")}${a.join(l)}${n.dim("]")}`;
  return r.delete(t), c;
}
function XCk(t, e, n, i, r, s) {
  if (i >= e.maxDepth) return n.dim(`Map(${t.size})`);
  if (r.has(t)) return n.dim("[Circular]");
  r.add(t);
  const o = Array.from(t.entries()),
    a = Math.min(o.length, e.maxEntries),
    l = o.slice(0, a).map(([d, h]) => {
      const p = uTt(d, e, n, i + 1, r, s.concat("<key>")),
        f = uTt(h, e, n, i + 1, r, s.concat(String(d)));
      return `${p} ${n.dim("=>")} ${f}`;
    });
  o.length > a && l.push(n.dim(`... ${o.length - a} more`));
  const c = n.dim(", "),
    u = `${n.dim("Map{")}${l.join(c)}${n.dim("}")}`;
  return r.delete(t), u;
}
function QCk(t, e, n, i, r, s) {
  if (i >= e.maxDepth) {
    const d = t?.constructor?.name ?? "Object";
    return n.dim(`[${d}]`);
  }
  if (r.has(t)) return n.dim("[Circular]");
  r.add(t);
  const o = Object.entries(t);
  if (o.length === 0) {
    const d = n.dim("{}");
    return r.delete(t), d;
  }
  const a = Math.min(o.length, e.maxEntries),
    l = o.slice(0, a).map(([d, h]) => {
      const p = uTt(h, e, n, i + 1, r, s.concat(d));
      return `${n.cyan(d)}: ${p}`;
    });
  o.length > a && l.push(n.dim(`... ${o.length - a} more`));
  const c = n.dim(", "),
    u = `${n.dim("{")}${l.join(c)}${n.dim("}")}`;
  return r.delete(t), u;
}
function ZCk(t = {}) {
  const e = qCk(t),
    n = GCk(WCk(t.useColors)),
    i = t.console ?? console;
  return {
    log: (r, s) => {
      const o = [];
      e.includeTimestamp && o.push(n.dim(zCk(s.timestamp)));
      const a = s.level.toUpperCase().padEnd(5);
      o.push(n.level(s.level, a));
      const l = s.level === "error" ? n.bold(s.message) : s.message;
      if (o.push(l), e.includeContextPath && ZVm(s.context)) {
        const h = s.context.getPath();
        h.length > 0 && o.push(n.dim(`ctx=${h.join("/")}`));
      }
      const c = new WeakSet();
      if (!ZVm(s.context) && s.context && Object.keys(s.context).length > 0) {
        const h = uTt(s.context, e, n, 0, c, ["context"]);
        o.push(`${n.dim("context=")}${h}`);
      }
      if (s.metadata && Object.keys(s.metadata).length > 0) {
        const h = uTt(s.metadata, e, n, 0, c, ["metadata"]);
        o.push(`${n.dim("meta=")}${h}`);
      }
      const u = [o.join(" ")];
      if (s.error !== void 0) {
        const h = uZa(s.error) ? JVm(s.error, e, n, 0, c, ["error"]) : uTt(s.error, e, n, 0, c, ["error"]);
        if (u[0] = `${u[0]} ${n.dim("error=")}${h}`, uZa(s.error) && typeof s.error.stack == "string") {
          const p = s.error.stack.split(`
`).slice(1);
          for (const f of p) {
            const g = f.trim();
            g && u.push(`${e.indent}${n.dim(g)}`);
          }
        }
      }
      const d = u.join(`
`);
      switch (s.level) {
        case "debug":
        case "info":
          i.log(d);
          break;
        case "warn":
          i.warn(d);
          break;
        case "error":
          i.error(d);
          break;
        default:
          {
            const h = s.level;
            throw new Error(`Unhandled log level: ${h}`);
          }
      }
    }
  };
}
function JCk(t) {
  return t.get(dZa);
}
function sie(t) {
  function e(n, i) {
    const r = new Date();
    JCk(n).log(n, {
      ...i,
      timestamp: r,
      logger: t
    });
  }
  return {
    debug: (n, i, r) => {
      e(n, {
        level: "debug",
        message: i,
        context: n,
        metadata: r
      });
    },
    info: (n, i, r) => {
      e(n, {
        level: "info",
        message: i,
        context: n,
        metadata: r
      });
    },
    warn: (n, i, r) => {
      e(n, {
        level: "warn",
        message: i,
        context: n,
        metadata: r
      });
    },
    error: (n, i, r, s) => {
      e(n, {
        level: "error",
        message: i,
        context: n,
        error: r,
        metadata: s
      });
    }
  };
}
var tKm,
  nKm,
  iKm,
  rKm,
  sKm,
  oKm,
  aKm,
  dZa,
  lKm = L({
    "logger.ts"() {
      "use strict";

      E(), HCk(), tKm = 2, nKm = 6, iKm = 50, rKm = 40, sKm = 200, oKm = ZCk(), aKm = {
        log: (t, e) => oKm.log(t, e)
      }, dZa = oV(Symbol("loggerBackend"), aKm);
    }
  }),
  Ef = L({
    "index.ts"() {
      E(), CVm(), HVm(), rZa(), lKm(), QVm();
    }
  }),
  eTk = L({
    "label-middleware.ts"() {
      "use strict";

      E();
    }
  });
function ens(t) {
  return t.get(hZa);
}
function ype(t, e) {
  const n = {
    name: t,
    type: "counter",
    description: e?.description,
    labelNames: e?.labelNames
  };
  return {
    increment: (i, r, s) => {
      ens(i).increment(i, n, r ?? 1, s);
    },
    record: (i, r, s) => {
      ens(i).record(i, n, r, s);
    }
  };
}
function O4(t, e) {
  const n = {
    name: t,
    type: "histogram",
    description: e?.description,
    labelNames: e?.labelNames
  };
  return {
    histogram: (i, r, s) => {
      ens(i).histogram(i, n, r, s);
    },
    record: (i, r, s) => {
      ens(i).record(i, n, r, s);
    }
  };
}
var cKm,
  hZa,
  SCe = L({
    "index.ts"() {
      E(), Ef(), eTk(), cKm = {
        record: () => {},
        increment: () => {},
        gauge: () => {},
        histogram: () => {}
      }, hZa = oV(Symbol("metricsBackend"), cKm);
    }
  });
function av(t) {
  if (typeof Buffer < "u") return Buffer.from(t).toString("hex");
  let e = "";
  for (let n = 0; n < t.length; n++) e += pKm[t[n]];
  return e;
}
function oie(t) {
  const e = t.trim().toLowerCase();
  if (e.length % 2 !== 0) throw new Error("Invalid hex string length");
  const n = new Uint8Array(e.length / 2);
  for (let i = 0; i < e.length; i += 2) n[i / 2] = parseInt(e.slice(i, i + 2), 16);
  return n;
}
var uKm,
  dKm,
  hKm,
  eat,
  IO,
  pKm,
  cTi = L({
    "serde.ts"() {
      "use strict";

      E(), uKm = new TextDecoder(), dKm = new TextEncoder(), hKm = class {
        serialize(t) {
          return dKm.encode(t);
        }
        deserialize(t) {
          return uKm.decode(t);
        }
        getBlobType() {
          return {
            kind: "string"
          };
        }
      }, eat = new hKm(), IO = class {
        constructor(t) {
          this.proto = t;
        }
        serialize(t) {
          return t.toBinary();
        }
        deserialize(t) {
          return this.proto.fromBinary(t);
        }
        getBlobType() {
          return {
            kind: "proto",
            typeName: this.proto.typeName
          };
        }
      }, pKm = Array.from({
        length: 256
      }, (t, e) => e.toString(16).padStart(2, "0"));
    }
  });
function pZa(t) {
  const e = t.buffer;
  return typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer ? new Uint8Array(t) : new Uint8Array(e, t.byteOffset, t.byteLength);
}
async function Spe(t) {
  const e = await crypto.subtle.digest("SHA-256", pZa(t));
  return new Uint8Array(e);
}
var tns,
  tTk,
  nTk,
  uTi = L({
    "blob-store.ts"() {
      "use strict";

      E(), SCe(), cTi(), tns = {
        getBlob: async () => {}
      }, tTk = O4("agent_kv.in_memory.get_blob.duration_ms", {
        description: "Duration of InMemoryBlobStore getBlob operations in milliseconds"
      }), nTk = O4("agent_kv.in_memory.set_blob.duration_ms", {
        description: "Duration of InMemoryBlobStore setBlob operations in milliseconds"
      });
    }
  }),
  iTk,
  rTk,
  mKm = L({
    "subagent-states.ts"() {
      "use strict";

      E(), Ef(), SCe(), Su(), zo(), cTi(), iTk = sie("@anysphere/agent-kv:subagent-states"), rTk = ype("agent_kv.subagent_state_ref.missing_blob", {
        description: "Subagent state refs whose blob was missing, counted per read until a checkpoint rewrites the ref. fallback=inline kept the entry saved beside the ref (usually a transcript-free summary), dropped omitted the subagent, superseded kept a newer in-memory state.",
        labelNames: ["reader", "fallback"]
      });
    }
  }),
  fKm,
  gKm,
  sTk,
  oTk,
  aTk,
  lTk,
  cTk,
  uTk,
  dTk,
  hTk,
  pTk,
  mTk = L({
    "agent-store.ts"() {
      "use strict";

      E(), Su(), Ntt(), zo(), Ng(), uTi(), cTi(), mKm(), fKm = ["default", "plan", "debug", "search"], gKm = ["allowlist", "unrestricted", "auto-review"], sTk = new Set(fKm), oTk = new Set(gKm), aTk = new IO(jAe), lTk = new IO(Qk), cTk = new IO(gW), uTk = new IO(vW), dTk = new IO(Q6d), hTk = new IO(Y$o), pTk = new IO(K6d);
    }
  }),
  fTk,
  vKm = L({
    "blob-read-kind.ts"() {
      "use strict";

      E(), Ef(), fTk = oV(Symbol("blob-read-kind"), void 0);
    }
  });
function gTk(t) {
  if (t.length === 0) return "";
  const e = t.slice(0, bKm).map(i => i.slice(0, yKm));
  return ` (${t.length === 1 ? `missing blob ${e[0]}` : `${t.length} missing blobs: ${e.join(", ")}${t.length > e.length ? ", \u2026" : ""}`})`;
}
function vTk(t) {
  return t instanceof Error ? t instanceof SKm || t.isBlobNotFound === !0 || t.name === "BlobNotFoundError" : !1;
}
function _Tk(t) {
  let e = t;
  for (let n = 0; n < kKm; n++) {
    if (e == null) return;
    if (vTk(e)) return e;
    if (typeof e != "object" || !("cause" in e)) return;
    e = e.cause;
  }
}
var _Km,
  bKm,
  yKm,
  SKm,
  kKm,
  wKm = L({
    "blob-not-found-error.ts"() {
      "use strict";

      E(), _Km = "This conversation's data is missing and can't be restored. Start a new chat to continue.", bKm = 3, yKm = 12, SKm = class extends Error {
        constructor(t, e) {
          super(`${_Km}${gTk(t)}`, e?.cause !== void 0 ? {
            cause: e.cause
          } : void 0), this.isUsageError = !0, this.isBlobNotFound = !0, this.name = "BlobNotFoundError", this.blobIdHexes = [...t];
        }
      }, kKm = 10;
    }
  }),
  bTk,
  yTk,
  STk,
  kTk,
  wTk,
  CTk,
  TTk,
  CKm,
  TKm,
  mZa,
  fZa,
  ETk,
  ITk = L({
    "cached-blob-store.ts"() {
      "use strict";

      E(), Ef(), SCe(), zo(), uTi(), bTk = sie("@anysphere/agent-kv"), yTk = O4("agent_kv.cached.get_blob.duration_ms", {
        description: "Duration of CachedBlobStore getBlob operations in milliseconds"
      }), STk = O4("agent_kv.cached.set_blob.duration_ms", {
        description: "Duration of CachedBlobStore setBlob operations in milliseconds"
      }), kTk = O4("agent_kv.cached.flush.duration_ms", {
        description: "Duration of CachedBlobStore flush operations in milliseconds"
      }), wTk = O4("agent_kv.cached.cache_bytes", {
        description: "Resident bytes held in the CachedBlobStore in-memory cache, sampled on flush"
      }), CTk = ype("agent_kv.cached.get_blob.results", {
        description: "Number of CachedBlobStore getBlob operations by cache result type",
        labelNames: ["cache_type"]
      }), TTk = ype("agent_kv.nearby.decrypt_errors", {
        description: "Number of nearby blob reads that found ciphertext but failed to decrypt it (wrong encryption key)"
      }), CKm = ype("agent_kv.nearby.decrypt_fallback_success", {
        description: "Number of nearby blob reads where the primary encryption key failed but the fallback key decrypted the blob"
      }), TKm = O4("agent_kv.encrypted.get_blob.duration_ms", {
        description: "Duration of EncryptedBlobStore getBlob operations in milliseconds"
      }), mZa = O4("agent_kv.encrypted.set_blob.duration_ms", {
        description: "Duration of EncryptedBlobStore setBlob operations in milliseconds"
      }), fZa = class extends Error {
        constructor(t) {
          super("Failed to decrypt nearby blob (encryption key mismatch)", {
            cause: t
          }), this.name = "NearbyBlobDecryptError";
        }
      }, ETk = class SZe {
        constructor(e, n, i = null) {
          this.blobStore = e, this.encryptionKeyStr = n, this.fallbackDecryptKeyStr = i;
        }
        static {
          this.ALGORITHM = "AES-GCM";
        }
        static {
          this.IV_LENGTH = 12;
        }
        static async deriveKey(e) {
          const i = new TextEncoder().encode(e),
            r = await crypto.subtle.digest("SHA-256", i);
          return crypto.subtle.importKey("raw", r, {
            name: SZe.ALGORITHM,
            length: 256
          }, !0, ["encrypt", "decrypt"]);
        }
        async getEncryptionKey() {
          return this.encryptionKey === void 0 && (this.encryptionKey = await SZe.deriveKey(this.encryptionKeyStr)), this.encryptionKey;
        }
        async getFallbackDecryptKey() {
          return this.fallbackDecryptKeyStr === null ? null : (this.fallbackDecryptKey === void 0 && (this.fallbackDecryptKey = await SZe.deriveKey(this.fallbackDecryptKeyStr)), this.fallbackDecryptKey);
        }
        async getBlob(e, n) {
          const i = performance.now();
          try {
            const r = await this.blobStore.getBlob(e, n);
            if (r === void 0) return;
            const s = r.slice(0, SZe.IV_LENGTH),
              o = r.slice(SZe.IV_LENGTH);
            let a;
            try {
              a = await crypto.subtle.decrypt({
                name: SZe.ALGORITHM,
                iv: s
              }, await this.getEncryptionKey(), o);
            } catch (l) {
              const c = await this.getFallbackDecryptKey();
              if (c === null) throw new fZa(l);
              try {
                a = await crypto.subtle.decrypt({
                  name: SZe.ALGORITHM,
                  iv: s
                }, c, o), CKm.increment(e, 1);
              } catch {
                throw new fZa(l);
              }
            }
            return new Uint8Array(a);
          } finally {
            const r = performance.now() - i;
            TKm.histogram(e, r);
          }
        }
        async encryptBlob(e) {
          const n = crypto.getRandomValues(new Uint8Array(SZe.IV_LENGTH)),
            i = await crypto.subtle.encrypt({
              name: SZe.ALGORITHM,
              iv: n
            }, await this.getEncryptionKey(), pZa(e)),
            r = new Uint8Array(n.length + i.byteLength);
          return r.set(n, 0), r.set(new Uint8Array(i), n.length), r;
        }
        async setBlob(e, n, i) {
          const r = performance.now();
          try {
            const s = await this.encryptBlob(i);
            await this.blobStore.setBlob(e, n, s);
          } finally {
            const s = performance.now() - r;
            mZa.histogram(e, s);
          }
        }
        async setBlobLocallyOnly(e, n, i) {
          const r = performance.now();
          try {
            const s = await this.encryptBlob(i);
            await this.blobStore.setBlobLocallyOnly(e, n, s);
          } finally {
            const s = performance.now() - r;
            mZa.histogram(e, s);
          }
        }
        async flush(e) {
          return await this.blobStore.flush(e);
        }
      };
    }
  }),
  gZa,
  EKm,
  IKm,
  xKm,
  AKm,
  RKm,
  ZIn,
  PKm = L({
    "kv_pb.js"() {
      "use strict";

      E(), hr(), Zse(), gZa = x.makeMessageType("agent.v1.Error", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }]), EKm = x.makeMessageType("agent.v1.GetBlobArgs", () => [{
        no: 1,
        name: "blob_id",
        kind: "scalar",
        T: 12
      }]), IKm = x.makeMessageType("agent.v1.GetBlobResult", () => [{
        no: 1,
        name: "blob_data",
        kind: "scalar",
        T: 12,
        opt: !0
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: gZa,
        opt: !0
      }]), xKm = x.makeMessageType("agent.v1.SetBlobArgs", () => [{
        no: 1,
        name: "blob_id",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "blob_data",
        kind: "scalar",
        T: 12
      }]), AKm = x.makeMessageType("agent.v1.SetBlobResult", () => [{
        no: 1,
        name: "error",
        kind: "message",
        T: gZa,
        opt: !0
      }]), RKm = x.makeMessageType("agent.v1.KvServerMessage", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "get_blob_args",
        kind: "message",
        T: EKm,
        oneof: "message"
      }, {
        no: 3,
        name: "set_blob_args",
        kind: "message",
        T: xKm,
        oneof: "message"
      }, {
        no: 4,
        name: "span_context",
        kind: "message",
        T: goi,
        opt: !0
      }]), ZIn = x.makeMessageType("agent.v1.KvClientMessage", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "get_blob_result",
        kind: "message",
        T: IKm,
        oneof: "message"
      }, {
        no: 3,
        name: "set_blob_result",
        kind: "message",
        T: AKm,
        oneof: "message"
      }]);
    }
  });
function MKm(t, e, n) {
  return t ? jCk({
    traceId: t.traceId,
    spanId: t.spanId,
    traceFlags: t.traceFlags ?? 1
  }, e, n) : n;
}
function DKm(t, e, n, i, r) {
  r <= n || VVm(t.withName(`${e}.slow`), {
    startTime: i,
    attributes: {
      durationMs: r,
      slowThresholdMs: n
    }
  }, i + r);
}