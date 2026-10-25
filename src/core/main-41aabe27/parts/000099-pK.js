function pK(...e) {
  const t = new Headers();
  for (const n of e) n.forEach((r, s) => {
    t.append(s, r);
  });
  return t;
}
var iw = g({
  "http-headers.js"() {
    "use strict";

    p(), U(), Kt(), Ut();
  }
});
function SJe(e, t) {
  const n = {};
  for (const [r, s] of Object.entries(e.methods)) {
    const i = t({
      ...s,
      localName: r,
      service: e
    });
    i != null && (n[r] = i);
  }
  return n;
}
var PP = g({
    "any-client.js"() {
      "use strict";

      p();
    }
  }),
  Jc,
  aw = g({
    "compression.js"() {
      "use strict";

      p(), Kt(), Ut(), Jc = 1;
    }
  });
function yJe(e, t) {
  if (t > e) throw new Et(`message size ${t} is larger than configured writeMaxBytes ${e}`, Ve.ResourceExhausted);
}
function ow(e, t, n = !1) {
  if (t > e) {
    let r = `message size is larger than configured readMaxBytes ${e}`;
    throw n && (r = `message size ${t} is larger than configured readMaxBytes ${e}`), new Et(r, Ve.ResourceExhausted);
  }
}
var cw = g({
  "limit-io.js"() {
    "use strict";

    p(), Kt(), Ut();
  }
});
function wJe(e) {
  return new hK(e);
}
async function EJe(e, t, n) {
  let {
    flags: r,
    data: s
  } = e;
  if ((r & Jc) === Jc) throw new Et("invalid envelope, already compressed", Ve.Internal);
  return t && s.byteLength >= n && (s = await t.compress(s), r = r | Jc), {
    data: s,
    flags: r
  };
}
async function bJe(e, t, n) {
  let {
    flags: r,
    data: s
  } = e;
  if ((r & Jc) === Jc) {
    if (!t) throw new Et("received compressed envelope, but do not know how to decompress", Ve.Internal);
    s = await t.decompress(s, n), r = r ^ Jc;
  }
  return {
    data: s,
    flags: r
  };
}
function RJe(e, t) {
  const n = new Uint8Array(t.length + 5);
  n.set(t, 5);
  const r = new DataView(n.buffer, n.byteOffset, n.byteLength);
  return r.setUint8(0, e), r.setUint32(1, t.length), n;
}
var hK,
  CJe = g({
    "envelope.js"() {
      "use strict";

      p(), Kt(), Ut(), aw(), cw(), hK = class {
        constructor(e) {
          this.readMaxBytes = e, this.header = new Uint8Array(5), this.headerView = new DataView(this.header.buffer), this.buf = [];
        }
        get byteLength() {
          return this.buf.reduce((e, t) => e + t.byteLength, 0);
        }
        decode(e) {
          this.buf.push(e);
          const t = [];
          for (;;) {
            let n = this.pop();
            if (!n) break;
            t.push(n);
          }
          return t;
        }
        pop() {
          if (!(!this.env && (this.env = this.head(), !this.env)) && this.cons(this.env.data)) {
            const e = this.env;
            return this.env = void 0, e;
          }
        }
        head() {
          if (!this.cons(this.header)) return;
          const e = this.headerView.getUint8(0),
            t = this.headerView.getUint32(1);
          return ow(this.readMaxBytes, t, !0), {
            flags: e,
            data: new Uint8Array(t)
          };
        }
        cons(e) {
          const t = e.byteLength;
          if (this.byteLength < t) return !1;
          let n = 0;
          for (; n < t;) {
            const r = this.buf.shift();
            r.byteLength > t - n ? (e.set(r.subarray(0, t - n), n), this.buf.unshift(r.subarray(t - n)), n += t - n) : (e.set(r, n), n += r.byteLength);
          }
          return !0;
        }
      };
    }
  });
function IJe(e, ...t) {
  const [n, r, s] = AJe(t);
  let i = e,
    a;
  return s?.propagateDownStreamError === !0 && (i = a = gK(i)), i = NP(i, ...n, {
    propagateDownStreamError: !1
  }), r(i).catch(o => a ? a.abort(o).then(() => Promise.reject(o)) : Promise.reject(o));
}
function AJe(e) {
  let t;
  typeof e[e.length - 1] != "function" && (t = e.pop());
  const n = e.pop();
  return [e, n, t];
}
function MJe(e, t) {
  return async function (n) {
    return await FJe(n, e, t);
  };
}
async function* NP(e, ...t) {
  const [n, r] = PJe(t);
  let s;
  const i = e[Symbol.asyncIterator]();
  let o = {
    [Symbol.asyncIterator]() {
      return i;
    }
  };
  r?.propagateDownStreamError === !0 && (o = s = gK(o));
  for (const d of n) o = d(o);
  const l = o[Symbol.asyncIterator]();
  try {
    for (;;) {
      const d = await l.next();
      if (d.done === !0) break;
      if (!s) {
        yield d.value;
        continue;
      }
      try {
        yield d.value;
      } catch (u) {
        throw await s.abort(u), u;
      }
    }
  } finally {
    r?.propagateDownStreamError === !0 && i.return?.().catch(() => {});
  }
}
function PJe(e) {
  let t;
  return typeof e[e.length - 1] != "function" && (t = e.pop()), [e, t];
}
function NJe(e, t, n) {
  return t === void 0 || n === void 0 ? async function* (r) {
    for await (const s of r) yield {
      flags: 0,
      data: e.serialize(s)
    };
  } : async function* (r) {
    for await (const s of r) {
      let i,
        a = 0;
      s.end ? (a = a | t, i = n.serialize(s.value)) : i = e.serialize(s.value), yield {
        flags: a,
        data: i
      };
    }
  };
}
function DJe(e, t, n) {
  return n && t !== void 0 ? async function* (r) {
    for await (const {
      flags: s,
      data: i
    } of r) (s & t) === t ? yield {
      value: n.parse(i),
      end: !0
    } : yield {
      value: e.parse(i),
      end: !1
    };
  } : async function* (r) {
    for await (const {
      flags: s,
      data: i
    } of r) {
      if (t !== void 0 && (s & t) === t) {
        if (n === null) throw new Et("unexpected end flag", Ve.InvalidArgument);
        continue;
      }
      yield e.parse(i);
    }
  };
}
function OJe(e, t) {
  return async function* (n) {
    for await (const r of n) yield await EJe(r, e, t);
  };
}
function LJe(e, t) {
  return async function* (n) {
    for await (const r of n) yield await bJe(r, e, t);
  };
}
function UJe() {
  return async function* (e) {
    for await (const {
      flags: t,
      data: n
    } of e) yield RJe(t, n);
  };
}
function xJe(e) {
  return async function* (t) {
    const n = wJe(e);
    for await (const r of t) for (const s of n.decode(r)) yield s;
    if (n.byteLength > 0) throw new Et("protocol error: incomplete envelope", Ve.InvalidArgument);
  };
}
async function FJe(e, t, n) {
  const [r, s] = WJe(n);
  if (r) {
    s > t && ow(t, s, !0);
    const d = new Uint8Array(s);
    let u = 0;
    for await (const m of e) {
      if (u + m.byteLength > s) throw new Et(`protocol error: promised ${s} bytes, received ${u + m.byteLength}`, Ve.InvalidArgument);
      d.set(m, u), u += m.byteLength;
    }
    if (u < s) throw new Et(`protocol error: promised ${s} bytes, received ${u}`, Ve.InvalidArgument);
    return d;
  }
  const i = [];
  let a = 0;
  for await (const d of e) a += d.byteLength, ow(t, a), i.push(d);
  const o = new Uint8Array(a);
  let l = 0;
  for (let d = i.shift(); d; d = i.shift()) o.set(d, l), l += d.byteLength;
  return o;
}
function WJe(e) {
  if (e == null) return [!1, 0];
  const t = typeof e == "string" ? parseInt(e, 10) : e;
  return !Number.isSafeInteger(t) || t < 0 ? [!1, t] : [!0, t];
}
function gK(e) {
  const t = e[Symbol.asyncIterator]();
  if (t.throw === void 0) throw new Error("AsyncIterable does not implement throw");
  const n = t;
  let r,
    s,
    i = {
      next() {
        return s = n.next().finally(() => {
          s = void 0;
        }), s;
      },
      throw(o) {
        return n.throw(o);
      }
    };
  t.return !== void 0 && (i = {
    ...i,
    return(o) {
      return n.return(o);
    }
  });
  let a = !1;
  return {
    abort(o) {
      if (r) return r.state;
      const l = () => n.throw(o).then(d => d.done === !0 ? "completed" : "caught", () => "rethrown");
      return s ? (r = {
        reason: o,
        state: s.then(l, l)
      }, r.state) : (r = {
        reason: o,
        state: l()
      }, r.state);
    },
    [Symbol.asyncIterator]() {
      if (a) throw new Error("AsyncIterable cannot be re-used");
      return a = !0, i;
    }
  };
}
async function* fK(e) {
  yield* e;
}
var Xc = g({
    "async-iterable.js"() {
      "use strict";

      p(), Ut(), Kt(), CJe(), cw();
    }
  }),
  BJe = g({
    "callback-client.js"() {
      "use strict";

      p(), U(), Kt(), Ut(), PP(), Xc();
    }
  });
function GJe(e, t) {
  return SJe(e, n => {
    switch (n.kind) {
      case C.Unary:
        return VJe(t, e, n);
      case C.ServerStreaming:
        return $Je(t, e, n);
      case C.ClientStreaming:
        return jJe(t, e, n);
      case C.BiDiStreaming:
        return HJe(t, e, n);
      default:
        return null;
    }
  });
}
function DP(e, t) {
  return GJe(e, t);
}
function VJe(e, t, n) {
  return async function (r, s) {
    const i = await e.unary(t, n, s?.signal, s?.timeoutMs, s?.headers, r, s?.contextValues);
    return s?.onHeader?.(i.header), s?.onTrailer?.(i.trailer), i.message;
  };
}
function $Je(e, t, n) {
  return function (r, s) {
    return _K(e.stream(t, n, s?.signal, s?.timeoutMs, s?.headers, fK([r]), s?.contextValues), s);
  };
}
function jJe(e, t, n) {
  return async function (r, s) {
    const i = await e.stream(t, n, s?.signal, s?.timeoutMs, s?.headers, r, s?.contextValues);
    s?.onHeader?.(i.header);
    let a,
      o = 0;
    for await (const l of i.message) a = l, o++;
    if (!a) throw new Et("protocol error: missing response message", Ve.Unimplemented);
    if (o > 1) throw new Et("protocol error: received extra messages for client streaming method", Ve.Unimplemented);
    return s?.onTrailer?.(i.trailer), a;
  };
}
function HJe(e, t, n) {
  return function (r, s) {
    return _K(e.stream(t, n, s?.signal, s?.timeoutMs, s?.headers, r, s?.contextValues), s);
  };
}
function _K(e, t) {
  const n = (async function* () {
    const r = await e;
    t?.onHeader?.(r.header), yield* r.message, t?.onTrailer?.(r.trailer);
  })()[Symbol.asyncIterator]();
  return {
    [Symbol.asyncIterator]: () => ({
      next: () => n.next()
    })
  };
}
var qJe = g({
  "promise-client.js"() {
    "use strict";

    p(), U(), PP(), Kt(), Ut(), Xc();
  }
});
function KJe(...e) {
  const t = new AbortController(),
    n = e.filter(s => s !== void 0).concat(t.signal);
  for (const s of n) {
    if (s.aborted) {
      r.apply(s);
      break;
    }
    s.addEventListener("abort", r);
  }
  function r() {
    t.signal.aborted || t.abort(vK(this));
    for (const s of n) s.removeEventListener("abort", r);
  }
  return t;
}
function zJe(e) {
  const t = new AbortController(),
    n = () => {
      t.abort(new Et("the operation timed out", Ve.DeadlineExceeded));
    };
  let r;
  return e !== void 0 && (e <= 0 ? n() : r = setTimeout(n, e)), {
    signal: t.signal,
    cleanup: () => clearTimeout(r)
  };
}
function vK(e) {
  if (!e.aborted) return;
  if (e.reason !== void 0) return e.reason;
  const t = new Error("This operation was aborted");
  return t.name = "AbortError", t;
}
var OP = g({
  "signals.js"() {
    "use strict";

    p(), Kt(), Ut();
  }
});
function TK() {
  return {
    get(e) {
      return e.id in this ? this[e.id] : e.defaultValue;
    },
    set(e, t) {
      return this[e.id] = t, this;
    },
    delete(e) {
      return delete this[e.id], this;
    }
  };
}
var LP = g({
    "context-values.js"() {
      "use strict";

      p();
    }
  }),
  ku = g({
    "implementation.js"() {
      "use strict";

      p(), Kt(), Ut(), OP(), LP();
    }
  }),
  YJe = g({
    "trailer.js"() {
      "use strict";

      p();
    }
  }),
  lw = g({
    "headers.js"() {
      "use strict";

      p();
    }
  }),
  kK = g({
    "headers.js"() {
      "use strict";

      p(), lw();
    }
  }),
  JJe = g({
    "content-type.js"() {
      "use strict";

      p();
    }
  }),
  SK = g({
    "parse-timeout.js"() {
      "use strict";

      p(), Ut(), Kt();
    }
  }),
  dw,
  XJe = g({
    "status_pb.js"() {
      "use strict";

      p(), U(), dw = class Vv extends fe {
        constructor(t) {
          super(), this.code = 0, this.message = "", this.details = [], c.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Vv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Vv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Vv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(Vv, t, n);
        }
      }, dw.runtime = c, dw.typeName = "google.rpc.Status", dw.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "code",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "details",
        kind: "message",
        T: RP,
        repeated: !0
      }]);
    }
  }),
  yK = g({
    "trailer-status.js"() {
      "use strict";

      p(), U(), XJe(), Kt(), iw(), Ut(), lw();
    }
  }),
  uw = g({
    "content-type-matcher.js"() {
      "use strict";

      p();
    }
  });
function wK(e, t, n) {
  const r = typeof t == "string" ? t : t.typeName,
    s = typeof n == "string" ? n : n.name;
  return e.toString().replace(/\/?$/, `/${r}/${s}`);
}
var mw = g({
  "create-method-url.js"() {
    "use strict";

    p();
  }
});
function EK(e, t) {
  return t instanceof e ? t : new e(t);
}
function QJe(e, t) {
  function n(r) {
    return r.done === !0 ? r : {
      done: r.done,
      value: EK(e, r.value)
    };
  }
  return {
    [Symbol.asyncIterator]() {
      const r = t[Symbol.asyncIterator](),
        s = {
          next: () => r.next().then(n)
        };
      return r.throw !== void 0 && (s.throw = i => r.throw(i).then(n)), r.return !== void 0 && (s.return = i => r.return(i).then(n)), s;
    }
  };
}
var bK = g({
  "normalize.js"() {
    "use strict";

    p();
  }
});
function RK(e, t) {
  return t?.concat().reverse().reduce((n, r) => r(n), e) ?? e;
}
var CK = g({
    "interceptor.js"() {
      "use strict";

      p();
    }
  }),
  UP = g({
    "invoke-implementation.js"() {
      "use strict";

      p(), U(), Kt(), Ut(), bK(), CK();
    }
  });
function ZJe(e) {
  const t = {
    ...e
  };
  return t.ignoreUnknownFields ??= !0, t;
}
function IK(e, t, n, r) {
  const s = pw(AK(e.I, t), r),
    i = pw(MK(e.I, n), r),
    a = pw(AK(e.O, t), r),
    o = pw(MK(e.O, n), r);
  return {
    getI(l) {
      return l ? s : i;
    },
    getO(l) {
      return l ? a : o;
    }
  };
}
function pw(e, t) {
  return {
    serialize(n) {
      const r = e.serialize(n);
      return yJe(t.writeMaxBytes, r.byteLength), r;
    },
    parse(n) {
      return ow(t.readMaxBytes, n.byteLength, !0), e.parse(n);
    }
  };
}
function AK(e, t) {
  return {
    parse(n) {
      try {
        return e.fromBinary(n, t);
      } catch (r) {
        const s = r instanceof Error ? r.message : String(r);
        throw new Et(`parse binary: ${s}`, Ve.Internal);
      }
    },
    serialize(n) {
      try {
        return n.toBinary(t);
      } catch (r) {
        const s = r instanceof Error ? r.message : String(r);
        throw new Et(`serialize binary: ${s}`, Ve.Internal);
      }
    }
  };
}
function MK(e, t) {
  const n = t?.textEncoder ?? new TextEncoder(),
    r = t?.textDecoder ?? new TextDecoder(),
    s = ZJe(t);
  return {
    parse(i) {
      try {
        const a = r.decode(i);
        return e.fromJsonString(a, s);
      } catch (a) {
        throw Et.from(a, Ve.InvalidArgument);
      }
    },
    serialize(i) {
      try {
        const a = i.toJsonString(s);
        return n.encode(a);
      } catch (a) {
        throw Et.from(a, Ve.Internal);
      }
    }
  };
}
var hw = g({
    "serialization.js"() {
      "use strict";

      p(), Kt(), Ut(), cw();
    }
  }),
  gw = g({
    "universal.js"() {
      "use strict";

      p();
    }
  }),
  fw = g({
    "universal-handler.js"() {
      "use strict";

      p(), U(), gw(), uw(), cw(), Kt(), Ut();
    }
  }),
  eXe = g({
    "handler-factory.js"() {
      "use strict";

      p(), Kt(), Ut(), ku(), YJe(), kK(), JJe(), SK(), yK(), Xc(), aw(), uw(), mw(), UP(), hw(), fw(), gw();
    }
  }),
  tXe = g({
    "content-type.js"() {
      "use strict";

      p();
    }
  }),
  nXe = g({
    "handler-factory.js"() {
      "use strict";

      p(), ku(), Kt(), Ut(), tXe(), lw(), yK(), SK(), Xc(), aw(), uw(), mw(), UP(), hw(), fw(), gw();
    }
  });
function rXe(e) {
  if (e === "text/event-stream") return {
    stream: !0,
    binary: !0
  };
  const t = e?.match(PK);
  if (!t) return;
  const n = !!t[1],
    r = !!t[3];
  return {
    stream: n,
    binary: r
  };
}
var PK,
  NK,
  DK,
  OK,
  LK,
  xP = g({
    "content-type.js"() {
      "use strict";

      p(), PK = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$|^text\/event-stream$/i, NK = "application/proto", DK = "application/json", OK = "application/connect+proto", LK = "application/connect+json";
    }
  });
function UK(e, t, n) {
  if (t && new Headers(t).forEach((a, o) => n.metadata.append(o, a)), typeof e != "object" || e == null || Array.isArray(e)) throw n;
  let r = n.code;
  "code" in e && typeof e.code == "string" && (r = RYe(e.code) ?? r);
  const s = e.message;
  if (s != null && typeof s != "string") throw n;
  const i = new Et(s ?? "", r, t);
  if ("details" in e && Array.isArray(e.details)) for (const a of e.details) {
    if (a === null || typeof a != "object" || Array.isArray(a) || typeof a.type != "string" || typeof a.value != "string") throw n;
    try {
      i.details.push({
        type: a.type,
        value: lu.dec(a.value),
        debug: a.debug
      });
    } catch {
      throw n;
    }
  }
  return i;
}
function sXe(e, t, n) {
  let r;
  try {
    r = JSON.parse(new TextDecoder().decode(e));
  } catch {
    throw n;
  }
  return UK(r, t, n);
}
function iXe(e, t) {
  const n = {
    code: yy(e.code)
  };
  return e.rawMessage.length > 0 && (n.message = e.rawMessage), e.details.length > 0 && (n.details = e.details.map(r => {
    if ("getType" in r) {
      const s = {
        type: r.getType().typeName,
        value: r.toBinary()
      };
      try {
        s.debug = r.toJson(t);
      } catch {}
      return s;
    }
    return r;
  }).map(({
    value: r,
    ...s
  }) => ({
    ...s,
    value: lu.enc(r).replace(/=+$/, "")
  }))), n;
}
var FP = g({
  "error-json.js"() {
    "use strict";

    p(), U(), Ut(), Kt(), LH();
  }
});
function aXe(e) {
  const t = new Et("invalid end stream", Ve.Unknown);
  let n;
  try {
    n = JSON.parse(typeof e == "string" ? e : new TextDecoder().decode(e));
  } catch {
    throw t;
  }
  if (typeof n != "object" || n == null || Array.isArray(n)) throw t;
  const r = new Headers();
  if ("metadata" in n) {
    if (typeof n.metadata != "object" || n.metadata == null || Array.isArray(n.metadata)) throw t;
    for (const [i, a] of Object.entries(n.metadata)) {
      if (!Array.isArray(a) || a.some(o => typeof o != "string")) throw t;
      for (const o of a) r.append(i, o);
    }
  }
  const s = "error" in n && n.error != null ? UK(n.error, r, t) : void 0;
  return {
    metadata: r,
    error: s
  };
}
function oXe(e, t, n) {
  const r = {};
  t !== void 0 && (r.error = iXe(t, n), e = pK(e, t.metadata));
  let s = !1;
  const i = {};
  return e.forEach((a, o) => {
    s = !0, i[o] = [a];
  }), s && (r.metadata = i), r;
}
function cXe(e) {
  const t = new TextEncoder();
  return {
    serialize(n) {
      try {
        const r = oXe(n.metadata, n.error, e),
          s = JSON.stringify(r);
        return t.encode(s);
      } catch (r) {
        const s = r instanceof Error ? r.message : String(r);
        throw new Et(`failed to serialize EndStreamResponse: ${s}`, Ve.Internal);
      }
    },
    parse(n) {
      try {
        return aXe(n);
      } catch (r) {
        const s = r instanceof Error ? r.message : String(r);
        throw new Et(`failed to parse EndStreamResponse: ${s}`, Ve.InvalidArgument);
      }
    }
  };
}
var xK,
  FK = g({
    "end-stream.js"() {
      "use strict";

      p(), FP(), iw(), Kt(), Ut(), xK = 2;
    }
  }),
  Gg,
  WP,
  Qc,
  BP,
  GP,
  WK,
  BK,
  VP,
  GK,
  Zc = g({
    "headers.js"() {
      "use strict";

      p(), Gg = "Content-Type", WP = "Content-Length", Qc = "Content-Encoding", BP = "Connect-Content-Encoding", GP = "Accept-Encoding", WK = "Connect-Accept-Encoding", BK = "Connect-Timeout-Ms", VP = "Connect-Protocol-Version", GK = "User-Agent";
    }
  });
function lXe(e) {
  switch (e) {
    case 400:
      return Ve.Internal;
    case 401:
      return Ve.Unauthenticated;
    case 403:
      return Ve.PermissionDenied;
    case 404:
      return Ve.Unimplemented;
    case 429:
      return Ve.Unavailable;
    case 502:
      return Ve.Unavailable;
    case 503:
      return Ve.Unavailable;
    case 504:
      return Ve.Unavailable;
    default:
      return Ve.Unknown;
  }
}
var VK = g({
    "http-status.js"() {
      "use strict";

      p(), Ut();
    }
  }),
  dXe = g({
    "parse-timeout.js"() {
      "use strict";

      p(), Ut(), Kt();
    }
  }),
  $K = g({
    "query-params.js"() {
      "use strict";

      p();
    }
  });
function uXe(e) {
  const t = new Headers(),
    n = new Headers();
  return e.forEach((r, s) => {
    s.toLowerCase().startsWith("trailer-") ? n.append(s.substring(8), r) : t.append(s, r);
  }), [t, n];
}
var jK = g({
    "trailer-mux.js"() {
      "use strict";

      p();
    }
  }),
  $P,
  jP = g({
    "version.js"() {
      "use strict";

      p(), Zc(), $K(), Kt(), Ut(), $P = "1";
    }
  }),
  mXe = g({
    "handler-factory.js"() {
      "use strict";

      p(), U(), Ut(), Kt(), ku(), xP(), FK(), FP(), Zc(), VK(), dXe(), $K(), jK(), jP(), aw(), hw(), fw(), gw(), Xc(), uw(), mw(), UP();
    }
  }),
  HK = g({
    "router.js"() {
      "use strict";

      p(), Kt(), Ut(), ku(), eXe(), nXe(), mXe(), fw();
    }
  }),
  pXe = g({
    "cors.js"() {
      "use strict";

      p(), Zc(), lw(), kK();
    }
  });
function hXe(e, t, n, r, s) {
  const i = new Headers(r ?? {});
  return n !== void 0 && i.set(BK, `${n}`), i.set(Gg, e == C.Unary ? t ? NK : DK : t ? OK : LK), i.set(VP, $P), s && i.set(GK, "CONNECT_ES_USER_AGENT"), i;
}
function qK(e, t, n, r, s, i, a) {
  const o = hXe(e, t, n, r, a);
  if (i != null) {
    const l = e == C.Unary ? Qc : BP;
    o.set(l, i.name);
  }
  if (s.length > 0) {
    const l = e == C.Unary ? GP : WK;
    o.set(l, s.map(d => d.name).join(","));
  }
  return o;
}
var gXe = g({
  "request-header.js"() {
    "use strict";

    p(), U(), Zc(), jP(), xP();
  }
});
function fXe(e, t, n, r) {
  const s = r.get(Gg),
    i = rXe(s);
  if (n !== 200) {
    const o = new Et(`HTTP ${n}`, lXe(n), r);
    if (e == C.Unary && i && !i.binary) return {
      isUnaryError: !0,
      unaryError: o
    };
    throw o;
  }
  const a = {
    binary: t,
    stream: e !== C.Unary
  };
  if (i?.binary !== a.binary || i.stream !== a.stream) throw new Et(`unsupported content type ${s}`, i === void 0 ? Ve.Unknown : Ve.Internal, r);
  return {
    isUnaryError: !1
  };
}
function KK(e, t, n, r, s) {
  let i;
  const a = s.get(e == C.Unary ? Qc : BP);
  if (a != null && a.toLowerCase() !== "identity" && (i = t.find(o => o.name === a), !i)) throw new Et(`unsupported response encoding "${a}"`, Ve.Internal, s);
  return {
    compression: i,
    ...fXe(e, n, r, s)
  };
}
var _Xe = g({
  "validate-response.js"() {
    "use strict";

    p(), U(), Ut(), VK(), Kt(), xP(), Zc();
  }
});
function vXe(e, t) {
  return t ? lu.enc(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : encodeURIComponent(new TextDecoder().decode(e));
}
function TXe(e, t, n) {
  let r = `?connect=v${$P}`;
  const s = e.header.get(Gg);
  s?.indexOf(HP) === 0 && (r += "&encoding=" + encodeURIComponent(s.slice(HP.length)));
  const i = e.header.get(Qc);
  i !== null && i !== "identity" && (r += "&compression=" + encodeURIComponent(i), n = !0), n && (r += "&base64=1"), r += "&message=" + vXe(t, n);
  const a = e.url + r,
    o = new Headers(e.header);
  return [VP, Gg, WP, Qc, GP].forEach(l => o.delete(l)), {
    ...e,
    init: {
      ...e.init,
      method: "GET"
    },
    url: a,
    header: o
  };
}
var HP,
  kXe = g({
    "get-request.js"() {
      "use strict";

      p(), U(), Zc(), jP(), HP = "application/";
    }
  });
function SXe(e) {
  const t = RK(e.next, e.interceptors),
    [n, r, s] = zK(e),
    i = {
      ...e.req,
      message: EK(e.req.method.I, e.req.message),
      signal: n
    };
  return t(i).then(a => (s(), a), r);
}
function yXe(e) {
  const t = RK(e.next, e.interceptors),
    [n, r, s] = zK(e),
    i = {
      ...e.req,
      message: QJe(e.req.method.I, e.req.message),
      signal: n
    };
  let a = !1;
  return n.addEventListener("abort", function () {
    const o = e.req.message[Symbol.asyncIterator]();
    a || o.throw?.(this.reason).catch(() => {}), o.return?.().catch(() => {});
  }), t(i).then(o => ({
    ...o,
    message: {
      [Symbol.asyncIterator]() {
        const l = o.message[Symbol.asyncIterator]();
        return {
          next() {
            return l.next().then(d => (d.done == !0 && (a = !0, s()), d), r);
          }
        };
      }
    }
  }), r);
}
function zK(e) {
  const {
      signal: t,
      cleanup: n
    } = zJe(e.timeoutMs),
    r = KJe(e.signal, t);
  return [r.signal, function (i) {
    const a = Et.from(t.aborted ? vK(t) : i);
    return r.abort(a), n(), Promise.reject(a);
  }, function () {
    n(), r.abort();
  }];
}
var wXe = g({
  "run-call.js"() {
    "use strict";

    p(), CK(), Kt(), OP(), bK();
  }
});
function qP(e) {
  return {
    async unary(t, n, r, s, i, a, o) {
      const l = IK(n, e.binaryOptions, e.jsonOptions, e);
      return s = s === void 0 ? e.defaultTimeoutMs : s <= 0 ? void 0 : s, await SXe({
        interceptors: e.interceptors,
        signal: r,
        timeoutMs: s,
        req: {
          stream: !1,
          service: t,
          method: n,
          url: wK(e.baseUrl, t, n),
          init: {},
          header: qK(n.kind, e.useBinaryFormat, s, i, e.acceptCompression, e.sendCompression, !0),
          contextValues: o ?? TK(),
          message: a
        },
        next: async d => {
          let u = l.getI(e.useBinaryFormat).serialize(d.message);
          e.sendCompression && u.byteLength > e.compressMinBytes ? (u = await e.sendCompression.compress(u), d.header.set(Qc, e.sendCompression.name)) : d.header.delete(Qc);
          const m = e.useHttpGet === !0 && n.idempotency === wP.NoSideEffects;
          let f;
          m ? d = TXe(d, u, e.useBinaryFormat) : f = fK([u]);
          const v = await e.httpClient({
              url: d.url,
              method: d.init.method ?? "POST",
              header: d.header,
              signal: d.signal,
              body: f
            }),
            {
              compression: T,
              isUnaryError: S,
              unaryError: k
            } = KK(n.kind, e.acceptCompression, e.useBinaryFormat, v.status, v.header),
            [y, b] = uXe(v.header);
          let I = await IJe(v.body, MJe(e.readMaxBytes, v.header.get(WP)), {
            propagateDownStreamError: !1
          });
          if (T && (I = await T.decompress(I, e.readMaxBytes)), S) throw sXe(I, pK(y, b), k);
          return {
            stream: !1,
            service: t,
            method: n,
            header: y,
            message: l.getO(e.useBinaryFormat).parse(I),
            trailer: b
          };
        }
      });
    },
    async stream(t, n, r, s, i, a, o) {
      const l = IK(n, e.binaryOptions, e.jsonOptions, e),
        d = cXe(e.jsonOptions);
      return s = s === void 0 ? e.defaultTimeoutMs : s <= 0 ? void 0 : s, yXe({
        interceptors: e.interceptors,
        signal: r,
        timeoutMs: s,
        req: {
          stream: !0,
          service: t,
          method: n,
          url: wK(e.baseUrl, t, n),
          init: {
            method: "POST",
            redirect: "error",
            mode: "cors"
          },
          header: qK(n.kind, e.useBinaryFormat, s, i, e.acceptCompression, e.sendCompression, !0),
          contextValues: o ?? TK(),
          message: a
        },
        next: async u => {
          const m = await e.httpClient({
              url: u.url,
              method: "POST",
              header: u.header,
              signal: u.signal,
              body: NP(u.message, NJe(l.getI(e.useBinaryFormat)), OJe(e.sendCompression, e.compressMinBytes), UJe(), {
                propagateDownStreamError: !0
              })
            }),
            {
              compression: f
            } = KK(n.kind, e.acceptCompression, e.useBinaryFormat, m.status, m.header),
            v = {
              ...u,
              header: m.header,
              trailer: new Headers(),
              message: NP(m.body, xJe(e.readMaxBytes), LJe(f ?? null, e.readMaxBytes), DJe(l.getO(e.useBinaryFormat), xK, d), async function* (T) {
                let S = !1;
                for await (const k of T) {
                  if (k.end) {
                    if (S) throw new Et("protocol error: received extra EndStreamResponse", Ve.InvalidArgument);
                    if (S = !0, k.value.error) {
                      const y = k.value.error;
                      throw m.header.forEach((b, I) => {
                        y.metadata.append(I, b);
                      }), y;
                    }
                    k.value.metadata.forEach((y, b) => v.trailer.set(b, y));
                    continue;
                  }
                  if (S) throw new Et("protocol error: received extra message after EndStreamResponse", Ve.InvalidArgument);
                  yield k.value;
                }
                if (!S) throw new Et("protocol error: missing EndStreamResponse", Ve.InvalidArgument);
              }, {
                propagateDownStreamError: !0
              })
            };
          return v;
        }
      });
    }
  };
}