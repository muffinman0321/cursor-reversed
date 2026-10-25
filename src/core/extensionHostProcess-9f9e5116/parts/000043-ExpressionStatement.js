T(), T();
var cT;
function OLe() {
  return cT !== void 0;
}
function PLe(e) {
  return cT !== void 0 && e === "agent.request";
}
function Lb(e) {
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
function bLe(e) {
  try {
    cT?.spanStarted(Lb(e));
  } catch {}
}
function DLe(e) {
  try {
    cT?.spanEnded(Lb(e));
  } catch {}
}
function FH(e) {
  try {
    cT?.spanUpdated(Lb(e));
  } catch {}
}
T();
var ULe = 1e3,
  wLe = 20,
  LLe = class {
    constructor() {
      this._buffer = [], this._droppedByName = new Map(), this._dropped = 0, this._totalSeen = 0, this._maxBuffer = ULe, this._random = Math.random;
    }
    configure(e) {
      e.maxBuffer !== void 0 && (this._maxBuffer = e.maxBuffer), e.random !== void 0 && (this._random = e.random);
    }
    collect(e) {
      if (!e || !ua().enabled) return;
      const n = "traceId" in e && typeof e.traceId == "string" && !("createChild" in e) ? e : this._convert(e);
      if (this._totalSeen++, this._buffer.length < this._maxBuffer) {
        this._buffer.push(n);
        return;
      }
      const a = Math.floor(this._random() * this._totalSeen),
        r = a < this._maxBuffer ? this._replaceAt(a, n) : n;
      this._incrementCount(this._droppedByName, r.name), this._dropped++;
    }
    takeAll() {
      const e = this._buffer,
        n = this._dropped,
        a = new Map();
      for (const o of e) this._incrementCount(a, o.name);
      const r = this._topCounts(a),
        s = this._topCounts(this._droppedByName);
      return this._buffer = [], this._droppedByName.clear(), this._dropped = 0, this._totalSeen = 0, {
        spans: e,
        dropped: n,
        topEmittedNames: r,
        topDroppedNames: s,
        totalEmittedAttributeCount: e.reduce((o, i) => o + Object.keys(i.attributes).length, 0)
      };
    }
    _replaceAt(e, n) {
      const a = this._buffer[e];
      return this._buffer[e] = n, a;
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
        links: e.links.map(n => ({
          traceId: n.traceId,
          spanId: n.spanId,
          attributes: n.attributes,
          traceState: n.traceState,
          flags: n.flags
        }))
      };
    }
    _incrementCount(e, n) {
      e.set(n, (e.get(n) ?? 0) + 1);
    }
    _topCounts(e, n = wLe) {
      return [...e.entries()].sort((a, r) => r[1] - a[1] || a[0].localeCompare(r[0])).slice(0, n).map(([a, r]) => ({
        name: a,
        count: r
      }));
    }
  },
  dT = new LLe();
T(), T();
var GLe;
function xLe() {
  return GLe;
}
var uT = (e => (e[e.UNSPECIFIED = 0] = "UNSPECIFIED", e[e.OK = 1] = "OK", e[e.ERROR = 2] = "ERROR", e))(uT || {}),
  Gb,
  xb = new Array(256);
for (let e = 0; e < 256; e++) xb[e] = (e < 16 ? "0" : "") + e.toString(16);
var Bb = 4096,
  Fb = Bb * 2,
  qH = "",
  pT = Fb;
function BLe() {
  const e = new Uint8Array(Bb);
  crypto.getRandomValues(e);
  let n = "";
  for (let a = 0; a < Bb; a++) n += xb[e[a]];
  qH = n, pT = 0;
}
function HH(e) {
  if (e > Fb) {
    const a = new Uint8Array(e / 2);
    crypto.getRandomValues(a);
    let r = "";
    for (let s = 0; s < a.length; s++) r += xb[a[s]];
    return r;
  }
  pT + e > Fb && BLe();
  const n = qH.slice(pT, pT + e);
  return pT += e, n;
}
var VH = class A_e {
  constructor(n) {
    if (this._attributes = {}, this._inheritableAttributes = {}, this._kind = 1, this._links = [], this._traceFlags = 1, this._ended = !1, this._name = n.name, this._traceId = n.traceId || this._generateTraceId(), this._spanId = n.spanId || this._generateSpanId(), this._parentSpanId = n.parentSpanId, this._kind = n.kind || 1, this._startTime = n.startTime || Date.now(), this._traceFlags = n.traceFlags || 1, this._performanceTraceName = `span/${this._name}/${this._traceId}/${this._spanId}`, n.inheritableAttributes) {
      this._inheritableAttributes = {
        ...n.inheritableAttributes
      };
      for (const [a, r] of Object.entries(this._inheritableAttributes)) this._attributes[a] = r;
    }
    try {
      Gb?.mark(this._performanceTraceName, "start");
    } catch {}
    bLe(this);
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
  end(n) {
    if (!this._ended) {
      this._endTime = n || Date.now(), this._ended = !0;
      try {
        this._attachOverlappingSleepSummary();
      } catch {}
      try {
        Gb?.mark(this._performanceTraceName, "end"), Gb?.measure(this._performanceTraceName);
      } catch {}
      DLe(this);
    }
  }
  _attachOverlappingSleepSummary() {
    const n = this._endTime;
    if (n === void 0) return;
    const a = xLe();
    if (a === void 0) return;
    const r = a.getEventsInRange(this._startTime, n);
    if (r.length === 0) return;
    let s = 0;
    const o = new Set();
    for (const m of r) {
      const d = Math.max(this._startTime, m.suspendTime),
        u = Math.min(n, m.resumeTime);
      s += Math.max(0, u - d), o.add(m.source);
    }
    const i = Math.max(0, n - this._startTime),
      l = Math.max(0, i - s);
    this._attributes["cursor.os.suspended"] = "true", this._attributes["cursor.os.suspend_count"] = String(r.length), this._attributes["cursor.os.suspended_duration_ms"] = String(s), this._attributes["cursor.os.active_duration_ms"] = String(l), this._attributes["cursor.os.sleep_sources"] = [...o].sort().join(",");
  }
  setAttribute(n, a) {
    return a === void 0 ? delete this._attributes[n] : this._attributes[n] = String(a), FH(this), this;
  }
  setAttributes(n) {
    for (const [a, r] of Object.entries(n)) this.setAttribute(a, r);
    return this;
  }
  setInheritableAttribute(n, a) {
    const r = String(a);
    return this._attributes[n] = r, this._inheritableAttributes[n] = r, FH(this), this;
  }
  setStatus(n) {
    return this._status = n, this;
  }
  updateName(n) {
    return this._name = n, this;
  }
  isRecording() {
    return !this._ended;
  }
  addLink(n) {
    return this._links.push(n), this;
  }
  createChild(n, a) {
    return new A_e({
      name: n,
      traceId: this._traceId,
      parentSpanId: this._spanId,
      kind: a || 1,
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
    return HH(32);
  }
  _generateSpanId() {
    return HH(16);
  }
  addEvent(n) {
    return this;
  }
  addLinks(n) {
    return this;
  }
  recordException(n, a) {}
};
function _T(e, n) {
  return new VH({
    name: e,
    kind: n
  });
}
function qb(e, n, a) {
  return e.createChild(n, a);
}
T(), T();
function FLe() {
  const e = new Uint8Array(16);
  return crypto.getRandomValues(e), Array.from(e, n => n.toString(16).padStart(2, "0")).join("");
}
function qLe() {
  const e = new Uint8Array(8);
  return crypto.getRandomValues(e), Array.from(e, n => n.toString(16).padStart(2, "0")).join("");
}
var WH = "traceparent",
  HLe = 1;
function KH(e) {
  const n = e?.traceId ?? FLe(),
    a = e?.spanId ?? qLe(),
    r = e?.traceFlags === HLe ? "01" : "00";
  return `00-${n}-${a}-${r}`;
}
T();
function $H(e, n) {
  try {
    const a = n(e);
    return Eo(a) ? Promise.resolve(a).catch(r => {
      throw e.setError(r instanceof Error ? r : String(r)), r;
    }).finally(() => {
      e.end();
    }) : (e.end(), a);
  } catch (a) {
    throw e.setError(a instanceof Error ? a : String(a)), e.end(), a;
  }
}
var zH, YH;
typeof Symbol.dispose != "symbol" && Object.defineProperty(Symbol, "dispose", {
  value: Symbol("Symbol.dispose")
}), typeof Symbol.asyncDispose != "symbol" && Object.defineProperty(Symbol, "asyncDispose", {
  value: Symbol("Symbol.asyncDispose")
});
function Qd() {
  return !ua().enabled;
}
function VLe() {
  return Qd() && !OLe();
}
function WLe(e) {
  if (!ua().allowCrashReportsWhenDisabled) return !1;
  switch (e.category) {
    case "memoryUsage":
    case "memory_monitor":
      return !0;
    case "composers":
      return e.message === "composerState";
    default:
      return !1;
  }
}
function AS(e, n, a) {
  if (e.setAttribute("cursor.eventType", n), !!a) for (const [r, s] of Object.entries(a)) e.setAttribute(r, s === void 0 ? "undefined" : s);
}
function NS(e, n) {
  if (Qd()) return;
  const a = _T(e);
  AS(a, "event", n), a.end(), dT.collect(a);
}
function Bo(e, n) {
  if (Qd()) return;
  const a = _T("exception");
  let r = "internal_error",
    s = "",
    o = "Error";
  e instanceof Error ? (r = e.message || r, s = e.stack ?? "", o = e.name ?? e.constructor?.name ?? o) : (r = String(e), o = "StringError"), AS(a, "error", n), a.setAttribute("error.message", r), a.setAttribute("error.stack", s), a.setAttribute("error.type", o), a.setStatus({
    code: uT.ERROR,
    message: r
  }), a.end(), dT.collect(a);
}
function KLe(e, n) {
  let a;
  return n ? a = qb(n, e) : a = _T(e), new XH(a);
}
function TT(e) {
  return function (n, a, r) {
    const s = r.value,
      o = e ?? a;
    return r.value = function (...i) {
      return $H(XLe(o), () => s.apply(this, i));
    }, r;
  };
}
var jH = "__tracingCtx",
  $Le = class {
    constructor() {
      this[zH] = !0;
    }
    spanContext() {}
    setAttribute(e, n) {}
    setInheritableAttribute(e, n) {}
    setError(e) {}
    end() {}
    startSpan(e) {
      return Hb;
    }
    reportEvent(e, n) {}
    reportException(e, n) {}
    [(zH = jH, Symbol.dispose)]() {}
  },
  Hb = new $Le(),
  XH = class {
    constructor(e, n = !1) {
      this[YH] = !0, this._ended = !1, this._doNotReport = !1, this._span = e, this._doNotReport = n;
    }
    end() {
      this._ended || (this._span?.end(), this._doNotReport || dT.collect(this._span), this._ended = !0);
    }
    spanContext() {
      const e = this._span?.spanContext();
      if (e) return {
        traceId: e.traceId,
        spanId: e.spanId,
        traceFlags: e.traceFlags
      };
    }
    setAttribute(e, n) {
      this._span?.setAttribute(e, n);
    }
    setInheritableAttribute(e, n) {
      this._span?.setInheritableAttribute(e, n);
    }
    setError(e) {
      if (!this._span) return;
      let n = "internal_error";
      e instanceof Error ? (n = e.message || n, this._span.setAttribute("error.stack", e.stack ?? ""), this._span.setAttribute("error.type", e.name ?? e.constructor?.name ?? "Error")) : typeof e == "string" ? n = e : e != null && (n = String(e)), this._span.setAttribute("error.message", n), this._span.setStatus({
        code: uT.ERROR,
        message: n
      });
    }
    startSpan(e) {
      return KLe(e, this._span);
    }
    reportEvent(e, n) {
      if (Qd()) return;
      const a = this._span ? qb(this._span, e) : _T(e);
      AS(a, "event", n), a.end(), dT.collect(a);
    }
    reportException(e, n) {
      if (Qd()) return;
      const a = this._span ? qb(this._span, "exception") : _T("exception");
      let r = "internal_error",
        s = "",
        o = "Error";
      e instanceof Error ? (r = e.message || r, s = e.stack ?? "", o = e.name ?? e.constructor?.name ?? o) : (r = String(e), o = "StringError"), AS(a, "error", n), a.setAttribute("error.message", r), a.setAttribute("error.stack", s), a.setAttribute("error.type", o), a.setStatus({
        code: uT.ERROR,
        message: r
      }), a.end(), dT.collect(a);
    }
    [(YH = jH, Symbol.dispose)]() {
      this.end();
    }
  };
function zLe(e) {
  Qd() && !WLe(e) || ZN(e);
}
function YLe(e, n) {
  qt(e) || zr.isErrorNoTelemetry(e) || Oo(e, n);
}
function jLe(e) {
  return KH(e?.spanContext());
}
function XLe(e, n) {
  if (VLe()) return Hb;
  const a = n ?? (MA(e) || PLe(e) ? 1 : z3());
  return Math.random() >= a ? Hb : new XH(new VH({
    name: e
  }));
}
T(), T();
var JLe = !1,
  QLe = class {
    constructor(e, n, a) {
      this.id = e, this.dependencies = n, this.callback = a;
    }
  },
  Vb = class {
    constructor() {
      this._isWebWorker = typeof self == "object" && self.constructor && self.constructor.name === "DedicatedWorkerGlobalScope", this._isRenderer = typeof document == "object", this._defineCalls = [], this._state = 1;
    }
    _initialize() {
      if (this._state === 1) {
        if (globalThis.define) {
          this._state = 3;
          return;
        }
      } else return;
      this._state = 2, globalThis.define = (n, a, r) => {
        typeof n != "string" && (r = a, a = n, n = null), (typeof a != "object" || !Array.isArray(a)) && (r = a, a = null), this._defineCalls.push(new QLe(n, a, r));
      }, globalThis.define.amd = !0, this._isRenderer ? this._amdPolicy = globalThis._VSCODE_WEB_PACKAGE_TTP ?? window.trustedTypes?.createPolicy("amdLoader", {
        createScriptURL(n) {
          if (n.startsWith(window.location.origin) || n.startsWith(`${ue.vscodeFileResource}://${uF}`)) return n;
          throw new Error(`[trusted_script_src] Invalid script url: ${n}`);
        }
      }) : this._isWebWorker && (this._amdPolicy = globalThis._VSCODE_WEB_PACKAGE_TTP ?? globalThis.trustedTypes?.createPolicy("amdLoader", {
        createScriptURL(n) {
          return n;
        }
      }));
    }
    async load(n) {
      if (this._initialize(), this._state === 3) return new Promise(i => {
        const l = qn();
        globalThis.define(l, [n], function (m) {
          i(m);
        });
      });
      const a = await (this._isWebWorker ? this._workerLoadScript(n) : this._isRenderer ? this._rendererLoadScript(n) : this._nodeJSLoadScript(n));
      if (!a) {
        console.warn(`Did not receive a define call from script ${n}`);
        return;
      }
      const r = {},
        s = [],
        o = [];
      if (Array.isArray(a.dependencies)) for (const i of a.dependencies) i === "exports" ? s.push(r) : o.push(i);
      if (o.length > 0) throw new Error(`Cannot resolve dependencies for script ${n}. The dependencies are: ${o.join(", ")}`);
      return typeof a.callback == "function" ? a.callback(...s) ?? r : a.callback;
    }
    _rendererLoadScript(n) {
      return new Promise((a, r) => {
        const s = document.createElement("script");
        s.setAttribute("async", "async"), s.setAttribute("type", "text/javascript");
        const o = () => {
            s.removeEventListener("load", i), s.removeEventListener("error", l);
          },
          i = m => {
            o(), a(this._defineCalls.pop());
          },
          l = m => {
            o(), r(m);
          };
        s.addEventListener("load", i), s.addEventListener("error", l), this._amdPolicy && (n = this._amdPolicy.createScriptURL(n)), s.setAttribute("src", n), window.document.getElementsByTagName("head")[0].appendChild(s);
      });
    }
    async _workerLoadScript(n) {
      return this._amdPolicy && (n = this._amdPolicy.createScriptURL(n)), await import(n), this._defineCalls.pop();
    }
    async _nodeJSLoadScript(n) {
      try {
        const a = (await import("fs")).default,
          r = (await import("vm")).default,
          s = (await import("module")).default,
          o = A.parse(n).fsPath,
          i = a.readFileSync(o).toString(),
          l = s.wrap(i.replace(/^#!.*/, ""));
        return new r.Script(l).runInThisContext().apply(), this._defineCalls.pop();
      } catch (a) {
        throw a;
      }
    }
  };
Vb.INSTANCE = new Vb();
var ZLe = Vb,
  Wb = new Map();
async function MS(e, n, a) {
  a === void 0 && (a = !!(globalThis._VSCODE_PRODUCT_JSON ?? globalThis.vscode?.context?.configuration()?.product)?.commit);
  const r = n ? `${e}/${n}` : e;
  if (Wb.has(r)) return Wb.get(r);
  let s;
  if (/^\w[\w\d+.-]*:\/\//.test(r)) s = r;else {
    const m = `${JLe && a && !ch ? ofe : sfe}/${r}`;
    s = Ph.asBrowserUri(m).toString(!0);
  }
  const o = ZLe.INSTANCE.load(s);
  return Wb.set(r, o), o;
}
var OS = "utf8",
  Kb = "utf8bom",
  PS = "utf16be",
  bS = "utf16le",
  DS = [254, 255],
  $b = [255, 254],
  gT = [239, 187, 191],
  e0e = 512,
  n0e = 512,
  a0e = 512 * 8,
  t0e = 512 * 128,
  r0e = class extends Error {
    constructor(e, n) {
      super(e), this.decodeStreamErrorKind = n;
    }
  },
  s0e = class N_e {
    constructor(n) {
      this.iconvLiteDecoder = n;
    }
    static async create(n) {
      let a;
      if (n !== OS) a = (await MS("@vscode/iconv-lite-umd", "lib/iconv-lite-umd.js")).getDecoder(JH(n));else {
        const r = new TextDecoder();
        a = {
          write(s) {
            return r.decode(s, {
              stream: !0
            });
          },
          end() {
            return r.decode();
          }
        };
      }
      return new N_e(a);
    }
    write(n) {
      return this.iconvLiteDecoder.write(n);
    }
    end() {
      return this.iconvLiteDecoder.end();
    }
  };
function o0e(e, n) {
  const a = n.minBytesRequiredForDetection ?? n.guessEncoding ? a0e : n0e;
  return new Promise((r, s) => {
    const o = yh(_ => _.join("")),
      i = [];
    let l = 0,
      m,
      d;
    const u = new on(),
      p = async () => {
        try {
          const _ = i.length,
            g = $.concat(i),
            v = await g0e({
              buffer: g,
              bytesRead: l
            }, n.guessEncoding, n.candidateGuessEncodings);
          if (v.seemsBinary && n.acceptTextOnly) throw new r0e("Stream is binary but only text is accepted for decoding", 1);
          v.encoding = await n.overwriteEncoding(v.encoding), m = await s0e.create(v.encoding);
          const R = m.write(g.buffer);
          o.write(R);
          for (let E = _; E < i.length; E++) o.write(m.write(i[E].buffer));
          i.length = 0, l = 0, r({
            stream: o,
            detected: v
          });
        } catch (_) {
          u.cancel(), o.destroy(), s(_);
        }
      };
    nN(e, {
      onData: async _ => {
        m ? o.write(m.write(_.buffer)) : (i.push(_), l += _.byteLength, l >= a && (e.pause(), await (d ??= p()), setTimeout(() => e.resume())));
      },
      onError: _ => o.error(_),
      onEnd: async () => {
        m || (await (d ??= p())), o.end(m?.end());
      }
    }, u.token);
  });
}
async function i0e(e, n, a) {
  const s = (await MS("@vscode/iconv-lite-umd", "lib/iconv-lite-umd.js")).getEncoder(JH(n), a);
  let o = !1,
    i = !1;
  return {
    read() {
      if (i) return null;
      const l = e.read();
      if (typeof l != "string") {
        if (i = !0, !o && a?.addBOM) switch (n) {
          case OS:
          case Kb:
            return $.wrap(Uint8Array.from(gT));
          case PS:
            return $.wrap(Uint8Array.from(DS));
          case bS:
            return $.wrap(Uint8Array.from($b));
        }
        const m = s.end();
        return m && m.length > 0 ? (o = !0, $.wrap(m)) : null;
      }
      return o = !0, $.wrap(s.write(l));
    }
  };
}
function JH(e) {
  return e === Kb || e === null ? OS : e;
}
function l0e(e, n) {
  if (!e || n < DS.length) return null;
  const a = e.readUInt8(0),
    r = e.readUInt8(1);
  if (a === DS[0] && r === DS[1]) return PS;
  if (a === $b[0] && r === $b[1]) return bS;
  if (n < gT.length) return null;
  const s = e.readUInt8(2);
  return a === gT[0] && r === gT[1] && s === gT[2] ? Kb : null;
}
var m0e = ["ascii", "utf-16", "utf-32"];
async function c0e(e, n) {
  const a = await MS("jschardet", "dist/jschardet.min.js"),
    r = e.slice(0, t0e),
    s = _0e(r.buffer);
  n && (n = ka(n.map(l => p0e(l))), n.length === 0 && (n = void 0));
  let o;
  try {
    o = a.detect(s, n ? {
      detectEncodings: n
    } : void 0);
  } catch {
    return null;
  }
  if (!o || !o.encoding) return null;
  const i = o.encoding.toLowerCase();
  return 0 <= m0e.indexOf(i) ? null : u0e(o.encoding);
}
var d0e = {
  ibm866: "cp866",
  big5: "cp950"
};
function QH(e) {
  return e.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
}
function u0e(e) {
  const n = QH(e);
  return d0e[n] || n;
}
function p0e(e) {
  const n = QH(e),
    a = k0e[n];
  return a ? a.guessableName : void 0;
}
function _0e(e) {
  let n = "";
  for (let a = 0; a < e.length; a++) n += String.fromCharCode(e[a]);
  return n;
}
function T0e(e) {
  switch (e) {
    case "shiftjis":
      return "shift-jis";
    case "utf16le":
      return "utf-16le";
    case "utf16be":
      return "utf-16be";
    case "big5hkscs":
      return "big5-hkscs";
    case "eucjp":
      return "euc-jp";
    case "euckr":
      return "euc-kr";
    case "koi8r":
      return "koi8-r";
    case "koi8u":
      return "koi8-u";
    case "macroman":
      return "x-mac-roman";
    case "utf8bom":
      return "utf8";
    default:
      {
        const n = e.match(/windows(\d+)/);
        return n ? "windows-" + n[1] : e;
      }
  }
}
function g0e({
  buffer: e,
  bytesRead: n
}, a, r) {
  let s = l0e(e, n),
    o = !1;
  if (s !== PS && s !== bS && e) {
    let i = !0,
      l = !0,
      m = !1;
    for (let d = 0; d < n && d < e0e; d++) {
      const u = d % 2 === 1,
        p = e.readUInt8(d) === 0;
      if (p && (m = !0), i && (u && !p || !u && p) && (i = !1), l && (u && p || !u && !p) && (l = !1), p && !i && !l) break;
    }
    m && (i ? s = bS : l ? s = PS : o = !0);
  }
  return a && !o && !s && e ? c0e(e.slice(0, n), r).then(i => ({
    seemsBinary: !1,
    encoding: i
  })) : {
    seemsBinary: o,
    encoding: s
  };
}
var zb = {
    utf8: {
      labelLong: "UTF-8",
      labelShort: "UTF-8",
      order: 1,
      alias: "utf8bom",
      guessableName: "UTF-8"
    },
    utf8bom: {
      labelLong: "UTF-8 with BOM",
      labelShort: "UTF-8 with BOM",
      encodeOnly: !0,
      order: 2,
      alias: "utf8"
    },
    utf16le: {
      labelLong: "UTF-16 LE",
      labelShort: "UTF-16 LE",
      order: 3,
      guessableName: "UTF-16LE"
    },
    utf16be: {
      labelLong: "UTF-16 BE",
      labelShort: "UTF-16 BE",
      order: 4,
      guessableName: "UTF-16BE"
    },
    windows1252: {
      labelLong: "Western (Windows 1252)",
      labelShort: "Windows 1252",
      order: 5,
      guessableName: "windows-1252"
    },
    iso88591: {
      labelLong: "Western (ISO 8859-1)",
      labelShort: "ISO 8859-1",
      order: 6
    },
    iso88593: {
      labelLong: "Western (ISO 8859-3)",
      labelShort: "ISO 8859-3",
      order: 7
    },
    iso885915: {
      labelLong: "Western (ISO 8859-15)",
      labelShort: "ISO 8859-15",
      order: 8
    },
    macroman: {
      labelLong: "Western (Mac Roman)",
      labelShort: "Mac Roman",
      order: 9
    },
    cp437: {
      labelLong: "DOS (CP 437)",
      labelShort: "CP437",
      order: 10
    },
    windows1256: {
      labelLong: "Arabic (Windows 1256)",
      labelShort: "Windows 1256",
      order: 11
    },
    iso88596: {
      labelLong: "Arabic (ISO 8859-6)",
      labelShort: "ISO 8859-6",
      order: 12
    },
    windows1257: {
      labelLong: "Baltic (Windows 1257)",
      labelShort: "Windows 1257",
      order: 13
    },
    iso88594: {
      labelLong: "Baltic (ISO 8859-4)",
      labelShort: "ISO 8859-4",
      order: 14
    },
    iso885914: {
      labelLong: "Celtic (ISO 8859-14)",
      labelShort: "ISO 8859-14",
      order: 15
    },
    windows1250: {
      labelLong: "Central European (Windows 1250)",
      labelShort: "Windows 1250",
      order: 16,
      guessableName: "windows-1250"
    },
    iso88592: {
      labelLong: "Central European (ISO 8859-2)",
      labelShort: "ISO 8859-2",
      order: 17,
      guessableName: "ISO-8859-2"
    },
    cp852: {
      labelLong: "Central European (CP 852)",
      labelShort: "CP 852",
      order: 18
    },
    windows1251: {
      labelLong: "Cyrillic (Windows 1251)",
      labelShort: "Windows 1251",
      order: 19,
      guessableName: "windows-1251"
    },
    cp866: {
      labelLong: "Cyrillic (CP 866)",
      labelShort: "CP 866",
      order: 20,
      guessableName: "IBM866"
    },
    cp1125: {
      labelLong: "Cyrillic (CP 1125)",
      labelShort: "CP 1125",
      order: 21,
      guessableName: "IBM1125"
    },
    iso88595: {
      labelLong: "Cyrillic (ISO 8859-5)",
      labelShort: "ISO 8859-5",
      order: 22,
      guessableName: "ISO-8859-5"
    },
    koi8r: {
      labelLong: "Cyrillic (KOI8-R)",
      labelShort: "KOI8-R",
      order: 23,
      guessableName: "KOI8-R"
    },
    koi8u: {
      labelLong: "Cyrillic (KOI8-U)",
      labelShort: "KOI8-U",
      order: 24
    },
    iso885913: {
      labelLong: "Estonian (ISO 8859-13)",
      labelShort: "ISO 8859-13",
      order: 25
    },
    windows1253: {
      labelLong: "Greek (Windows 1253)",
      labelShort: "Windows 1253",
      order: 26,
      guessableName: "windows-1253"
    },
    iso88597: {
      labelLong: "Greek (ISO 8859-7)",
      labelShort: "ISO 8859-7",
      order: 27,
      guessableName: "ISO-8859-7"
    },
    windows1255: {
      labelLong: "Hebrew (Windows 1255)",
      labelShort: "Windows 1255",
      order: 28,
      guessableName: "windows-1255"
    },
    iso88598: {
      labelLong: "Hebrew (ISO 8859-8)",
      labelShort: "ISO 8859-8",
      order: 29,
      guessableName: "ISO-8859-8"
    },
    iso885910: {
      labelLong: "Nordic (ISO 8859-10)",
      labelShort: "ISO 8859-10",
      order: 30
    },
    iso885916: {
      labelLong: "Romanian (ISO 8859-16)",
      labelShort: "ISO 8859-16",
      order: 31
    },
    windows1254: {
      labelLong: "Turkish (Windows 1254)",
      labelShort: "Windows 1254",
      order: 32
    },
    iso88599: {
      labelLong: "Turkish (ISO 8859-9)",
      labelShort: "ISO 8859-9",
      order: 33
    },
    windows1258: {
      labelLong: "Vietnamese (Windows 1258)",
      labelShort: "Windows 1258",
      order: 34
    },
    gbk: {
      labelLong: "Simplified Chinese (GBK)",
      labelShort: "GBK",
      order: 35
    },
    gb18030: {
      labelLong: "Simplified Chinese (GB18030)",
      labelShort: "GB18030",
      order: 36
    },
    cp950: {
      labelLong: "Traditional Chinese (Big5)",
      labelShort: "Big5",
      order: 37,
      guessableName: "Big5"
    },
    big5hkscs: {
      labelLong: "Traditional Chinese (Big5-HKSCS)",
      labelShort: "Big5-HKSCS",
      order: 38
    },
    shiftjis: {
      labelLong: "Japanese (Shift JIS)",
      labelShort: "Shift JIS",
      order: 39,
      guessableName: "SHIFT_JIS"
    },
    eucjp: {
      labelLong: "Japanese (EUC-JP)",
      labelShort: "EUC-JP",
      order: 40,
      guessableName: "EUC-JP"
    },
    euckr: {
      labelLong: "Korean (EUC-KR)",
      labelShort: "EUC-KR",
      order: 41,
      guessableName: "EUC-KR"
    },
    windows874: {
      labelLong: "Thai (Windows 874)",
      labelShort: "Windows 874",
      order: 42
    },
    iso885911: {
      labelLong: "Latin/Thai (ISO 8859-11)",
      labelShort: "ISO 8859-11",
      order: 43
    },
    koi8ru: {
      labelLong: "Cyrillic (KOI8-RU)",
      labelShort: "KOI8-RU",
      order: 44
    },
    koi8t: {
      labelLong: "Tajik (KOI8-T)",
      labelShort: "KOI8-T",
      order: 45
    },
    gb2312: {
      labelLong: "Simplified Chinese (GB 2312)",
      labelShort: "GB 2312",
      order: 46,
      guessableName: "GB2312"
    },
    cp865: {
      labelLong: "Nordic DOS (CP 865)",
      labelShort: "CP 865",
      order: 47
    },
    cp850: {
      labelLong: "Western European DOS (CP 850)",
      labelShort: "CP 850",
      order: 48
    }
  },
  k0e = (() => {
    const e = {};
    for (const n in zb) zb[n].guessableName && (e[n] = zb[n]);
    return e;
  })();
T();
var Pkt = _e("textFileService");
function v0e(e) {
  let n = !1;
  return {
    read() {
      return n ? null : (n = !0, e);
    }
  };
}
function kT(e, n, a) {
  return new Gc(r => US(r, a)).isEqual(e, n);
}
function h0e(e, n, a) {
  return kT(e.uri, n.uri, a) ? 0 : wl(e.uri.toString(), n.uri.toString());
}
function f0e(e, n, a) {
  return e.index !== n.index ? e.index < n.index ? -1 : 1 : kT(e.uri, n.uri, a) ? wl(e.name, n.name) : wl(e.uri.toString(), n.uri.toString());
}
function ZH(e, n, a, r) {
  const s = e.slice(0).sort((i, l) => a(i, l, r)),
    o = n.slice(0).sort((i, l) => a(i, l, r));
  return ave(s, o, (i, l) => a(i, l, r));
}
function US(e, n) {
  const a = n.getCapabilities(e.scheme);
  return !(a && a & 1024);
}