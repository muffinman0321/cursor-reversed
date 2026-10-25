const n = {};
  function t(a) {
    const r = n[a];
    if (void 0 !== r) return r.exports;
    const o = n[a] = {
      exports: {}
    };
    return e[a].call(o.exports, o, o.exports, t), o.exports;
  }
  t.d = (e, n) => {
    if (Array.isArray(n)) for (var a = 0; a < n.length;) {
      var r = n[a++],
        o = n[a++];
      t.o(e, r) ? 0 === o && a++ : 0 === o ? Object.defineProperty(e, r, {
        enumerable: !0,
        value: n[a++]
      }) : Object.defineProperty(e, r, {
        enumerable: !0,
        get: o
      });
    } else for (var r in n) t.o(n, r) && !t.o(e, r) && Object.defineProperty(e, r, {
      enumerable: !0,
      get: n[r]
    });
  }, t.o = (e, n) => Object.prototype.hasOwnProperty.call(e, n), t.r = e => {
    Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(e, "__esModule", {
      value: !0
    });
  };
  let a = {};
  t.r(a), t.d(a, {
    activate: () => Cu
  });
  const r = require("vscode");
  class o {
    static init() {
      o.output = r.window.createOutputChannel("Shadow Workspace", {
        log: !0
      });
    }
    static error(e, ...n) {
      void 0 === o.output && o.init(), o.output?.error(e, ...n);
    }
    static warn(e, ...n) {
      void 0 === o.output && o.init(), o.output?.warn(e, ...n);
    }
    static info(e, ...n) {
      void 0 === o.output && o.init(), o.output?.info(e, ...n);
    }
    static debug(e, ...n) {
      void 0 === o.output && o.init(), o.output?.debug(e, ...n);
    }
    static trace(e, ...n) {
      void 0 === o.output && o.init(), o.output?.trace(e, ...n);
    }
  }
  const s = require("zlib"),
    i = require("util");
  var l;
  function c(e) {
    const n = l[e];
    return "string" != typeof n ? e.toString() : n[0].toLowerCase() + n.substring(1).replace(/[A-Z]/g, e => "_" + e.toLowerCase());
  }
  let m;
  !function (e) {
    e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated";
  }(l || (l = {}));
  class u extends Error {
    constructor(e, n = l.Unknown, t, a, r) {
      super(function (e, n) {
        return e.length ? `[${c(n)}] ${e}` : `[${c(n)}]`;
      }(e, n)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = e, this.code = n, this.metadata = new Headers(null != t ? t : {}), this.details = null != a ? a : [], this.cause = r;
    }
    static from(e, n = l.Unknown) {
      return e instanceof u ? e : e instanceof Error ? "AbortError" == e.name ? new u(e.message, l.Canceled) : new u(e.message, n, void 0, void 0, e) : new u(String(e), n, void 0, void 0, e);
    }
    findDetails(e) {
      const n = "typeName" in e ? {
          findMessage: n => n === e.typeName ? e : void 0
        } : e,
        t = [];
      for (const e of this.details) {
        if ("getType" in e) {
          n.findMessage(e.getType().typeName) && t.push(e);
          continue;
        }
        const a = n.findMessage(e.type);
        if (a) try {
          t.push(a.fromBinary(e.value));
        } catch (e) {}
      }
      return t;
    }
  }
  function d(e) {
    let n = l.Internal;
    const t = function (e) {
      const n = [];
      for (; e instanceof Error && !n.includes(e) && (n.push(e), "cause" in e);) e = e.cause;
      return n;
    }(e).map(p);
    t.some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || t.some(e => "ERR_STREAM_DESTROYED" == e.code || "ERR_HTTP2_INVALID_STREAM" == e.code || "ECONNRESET" == e.code) ? n = l.Aborted : t.some(e => "ETIMEDOUT" == e.code || "ENOTFOUND" == e.code || "EAI_AGAIN" == e.code || "ECONNREFUSED" == e.code) && (n = l.Unavailable);
    const a = u.from(e, n);
    return a !== e && (a.cause = e), a;
  }
  function p(e) {
    const n = {};
    return e instanceof Error && ("code" in e && "string" == typeof e.code && (n.code = e.code), "syscall" in e && "string" == typeof e.syscall && (n.syscall = e.syscall)), n;
  }
  var f;
  !function (e) {
    e[e.PROTOCOL_ERROR = 1] = "PROTOCOL_ERROR", e[e.INTERNAL_ERROR = 2] = "INTERNAL_ERROR", e[e.FLOW_CONTROL_ERROR = 3] = "FLOW_CONTROL_ERROR", e[e.SETTINGS_TIMEOUT = 4] = "SETTINGS_TIMEOUT", e[e.STREAM_CLOSED = 5] = "STREAM_CLOSED", e[e.FRAME_SIZE_ERROR = 6] = "FRAME_SIZE_ERROR", e[e.REFUSED_STREAM = 7] = "REFUSED_STREAM", e[e.CANCEL = 8] = "CANCEL", e[e.COMPRESSION_ERROR = 9] = "COMPRESSION_ERROR", e[e.CONNECT_ERROR = 10] = "CONNECT_ERROR", e[e.ENHANCE_YOUR_CALM = 11] = "ENHANCE_YOUR_CALM", e[e.INADEQUATE_SECURITY = 12] = "INADEQUATE_SECURITY", e[e.HTTP_1_1_REQUIRED = 13] = "HTTP_1_1_REQUIRED";
  }(f || (f = {}));
  const T = (0, i.promisify)(s.gzip),
    g = (0, i.promisify)(s.gunzip),
    _ = (0, i.promisify)(s.brotliCompress),
    y = (0, i.promisify)(s.brotliDecompress),
    h = {
      name: "gzip",
      compress: e => T(e, {}),
      decompress: (e, n) => 0 == e.length ? Promise.resolve(new Uint8Array(0)) : k(g(e, {
        maxOutputLength: n
      }), n)
    },
    E = {
      name: "br",
      compress: e => _(e, {}),
      decompress: (e, n) => 0 == e.length ? Promise.resolve(new Uint8Array(0)) : k(y(e, {
        maxOutputLength: n
      }), n)
    };
  function k(e, n) {
    return e.catch(e => {
      const t = p(e);
      let a = l.Internal,
        r = "decompression failed";
      switch (t.code) {
        case "ERR_BUFFER_TOO_LARGE":
          a = l.ResourceExhausted, r = `message is larger than configured readMaxBytes ${n} after decompression`;
          break;
        case "Z_DATA_ERROR":
        case "ERR_PADDING_2":
          a = l.InvalidArgument;
          break;
        default:
          void 0 !== t.code && t.code.startsWith("ERR__ERROR_FORMAT_") && (a = l.InvalidArgument);
      }
      return Promise.reject(new u(r, a, void 0, void 0, e));
    });
  }
  require("http2"), require("http"), require("https");
  var N = t(507);
  function S(...e) {
    const n = new AbortController(),
      t = e.filter(e => void 0 !== e).concat(n.signal);
    for (const e of t) {
      if (e.aborted) {
        a.apply(e);
        break;
      }
      e.addEventListener("abort", a);
    }
    function a() {
      n.signal.aborted || n.abort(function (e) {
        if (!e.aborted) return;
        if (void 0 !== e.reason) return e.reason;
        const n = new Error("This operation was aborted");
        return n.name = "AbortError", n;
      }(this));
      for (const e of t) e.removeEventListener("abort", a);
    }
    return n;
  }
  function v(e) {
    var n;
    let t;
    if (void 0 !== e.timeoutMs) {
      const n = new Date(Date.now() + e.timeoutMs);
      t = () => n.getTime() - Date.now();
    } else t = () => {};
    const a = function (e) {
        const n = new AbortController(),
          t = () => {
            n.abort(new u("the operation timed out", l.DeadlineExceeded));
          };
        let a;
        return void 0 !== e && (e <= 0 ? t() : a = setTimeout(t, e)), {
          signal: n.signal,
          cleanup: () => clearTimeout(a)
        };
      }(e.timeoutMs),
      r = S(a.signal, e.requestSignal, e.shutdownSignal);
    return Object.assign(Object.assign({}, e), {
      signal: r.signal,
      timeoutMs: t,
      requestHeader: new Headers(e.requestHeader),
      responseHeader: new Headers(e.responseHeader),
      responseTrailer: new Headers(e.responseTrailer),
      abort(e) {
        a.cleanup(), r.abort(e);
      },
      values: null !== (n = e.contextValues) && void 0 !== n ? n : {
        get(e) {
          return e.id in this ? this[e.id] : e.defaultValue;
        },
        set(e, n) {
          return this[e.id] = n, this;
        },
        delete(e) {
          return delete this[e.id], this;
        }
      }
    });
  }
  function I(e, n, t) {
    return {
      kind: n.kind,
      service: e,
      method: n,
      impl: t
    };
  }
  function w(e) {
    const n = new Headers(),
      t = new TextDecoder().decode(e).split("\r\n");
    for (const e of t) {
      if ("" === e) continue;
      const t = e.indexOf(":");
      if (t > 0) {
        const a = e.substring(0, t).trim(),
          r = e.substring(t + 1).trim();
        n.append(a, r);
      }
    }
    return n;
  }
  function O(e) {
    const n = [];
    return e.forEach((e, t) => {
      n.push(`${t}: ${e}\r\n`);
    }), new TextEncoder().encode(n.join(""));
  }
  const b = "Content-Type",
    R = "Grpc-Encoding",
    P = "Grpc-Accept-Encoding",
    D = "Grpc-Timeout",
    F = "Grpc-Status",
    M = /^application\/grpc-web(-text)?(?:\+(?:(json)(?:; ?charset=utf-?8)?|proto))?$/i,
    A = "application/grpc-web+proto",
    L = "application/grpc-web+json";
  function C(e, n) {
    if (null === e) return {};
    const t = /^(\d{1,8})([HMSmun])$/.exec(e);
    if (null === t) return {
      error: new u(`protocol error: invalid grpc timeout value: ${e}`, l.InvalidArgument)
    };
    const a = {
      H: 36e5,
      M: 6e4,
      S: 1e3,
      m: 1,
      u: .001,
      n: 1e-6
    }[t[2]] * parseInt(t[1]);
    return a > n ? {
      timeoutMs: a,
      error: new u(`timeout ${a}ms must be <= ${n}`, l.InvalidArgument)
    } : {
      timeoutMs: a
    };
  }
  class U extends N.Message {
    constructor(e) {
      super(), this.code = 0, this.message = "", this.details = [], N.proto3.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new U().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new U().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new U().fromJsonString(e, n);
    }
    static equals(e, n) {
      return N.proto3.util.equals(U, e, n);
    }
  }
  U.runtime = N.proto3, U.typeName = "google.rpc.Status", U.fields = N.proto3.util.newFieldList(() => [{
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
    T: N.Any,
    repeated: !0
  }]);
  function J(e, n) {
    if (n) {
      if (e.set(F, n.code.toString(10)), e.set("Grpc-Message", encodeURIComponent(n.rawMessage)), n.details.length > 0) {
        const t = new U({
          code: n.code,
          message: n.rawMessage,
          details: n.details.map(e => "getType" in e ? N.Any.pack(e) : new N.Any({
            typeUrl: `type.googleapis.com/${e.type}`,
            value: e.value
          }))
        });
        e.set("Grpc-Status-Details-Bin", function (e) {
          let n;
          return n = "object" == typeof e && "getType" in e ? e.toBinary() : "string" == typeof e ? new TextEncoder().encode(e) : e instanceof Uint8Array ? e : new Uint8Array(e), N.protoBase64.enc(n).replace(/=+$/, "");
        }(t));
      }
    } else e.set(F, "0".toString());
    return e;
  }
  const x = 4294967295,
    B = x;
  function V(e, n, t = !1) {
    if (n > e) {
      let a = `message size is larger than configured readMaxBytes ${e}`;
      throw t && (a = `message size ${n} is larger than configured readMaxBytes ${e}`), new u(a, l.ResourceExhausted);
    }
  }
  function j(e) {
    return new G(e);
  }
  class G {
    constructor(e) {
      this.readMaxBytes = e, this.header = new Uint8Array(5), this.headerView = new DataView(this.header.buffer), this.buf = [];
    }
    get byteLength() {
      return this.buf.reduce((e, n) => e + n.byteLength, 0);
    }
    decode(e) {
      this.buf.push(e);
      const n = [];
      for (;;) {
        let e = this.pop();
        if (!e) break;
        n.push(e);
      }
      return n;
    }
    pop() {
      if ((this.env || (this.env = this.head(), this.env)) && this.cons(this.env.data)) {
        const e = this.env;
        return this.env = void 0, e;
      }
    }
    head() {
      if (!this.cons(this.header)) return;
      const e = this.headerView.getUint8(0),
        n = this.headerView.getUint32(1);
      return V(this.readMaxBytes, n, !0), {
        flags: e,
        data: new Uint8Array(n)
      };
    }
    cons(e) {
      const n = e.byteLength;
      if (this.byteLength < n) return !1;
      let t = 0;
      for (; t < n;) {
        const a = this.buf.shift();
        a.byteLength > n - t ? (e.set(a.subarray(0, n - t), t), this.buf.unshift(a.subarray(n - t)), t += n - t) : (e.set(a, t), t += a.byteLength);
      }
      return !0;
    }
  }
  async function Y(e, n, t) {
    let {
      flags: a,
      data: r
    } = e;
    if (!(1 & ~a)) throw new u("invalid envelope, already compressed", l.Internal);
    return n && r.byteLength >= t && (r = await n.compress(r), a |= 1), {
      data: r,
      flags: a
    };
  }
  async function q(e, n, t) {
    let {
      flags: a,
      data: r
    } = e;
    if (!(1 & ~a)) {
      if (!n) throw new u("received compressed envelope, but do not know how to decompress", l.Internal);
      r = await n.decompress(r, t), a ^= 1;
    }
    return {
      data: r,
      flags: a
    };
  }
  function $(e, n) {
    const t = new Uint8Array(n.length + 5);
    t.set(n, 5);
    const a = new DataView(t.buffer, t.byteOffset, t.byteLength);
    return a.setUint8(0, e), a.setUint32(1, n.length), t;
  }
  var W = function (e) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var n,
        t = e[Symbol.asyncIterator];
      return t ? t.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), n = {}, a("next"), a("throw"), a("return"), n[Symbol.asyncIterator] = function () {
        return this;
      }, n);
      function a(t) {
        n[t] = e[t] && function (n) {
          return new Promise((function (a, r) {
            (function (e, n, t, a) {
              Promise.resolve(a).then((function (n) {
                e({
                  value: n,
                  done: t
                });
              }), n);
            })(a, r, (n = e[t](n)).done, n.value);
          }));
        };
      }
    },
    X = function (e) {
      return this instanceof X ? (this.v = e, this) : new X(e);
    },
    K = function (e, n, t) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var a,
        r = t.apply(e, n || []),
        o = [];
      return a = {}, s("next"), s("throw"), s("return", (function (e) {
        return function (n) {
          return Promise.resolve(n).then(e, c);
        };
      })), a[Symbol.asyncIterator] = function () {
        return this;
      }, a;
      function s(e, n) {
        r[e] && (a[e] = function (n) {
          return new Promise((function (t, a) {
            o.push([e, n, t, a]) > 1 || i(e, n);
          }));
        }, n && (a[e] = n(a[e])));
      }
      function i(e, n) {
        try {
          (t = r[e](n)).value instanceof X ? Promise.resolve(t.value.v).then(l, c) : m(o[0][2], t);
        } catch (e) {
          m(o[0][3], e);
        }
        var t;
      }
      function l(e) {
        i("next", e);
      }
      function c(e) {
        i("throw", e);
      }
      function m(e, n) {
        e(n), o.shift(), o.length && i(o[0][0], o[0][1]);
      }
    },
    H = function (e) {
      var n, t;
      return n = {}, a("next"), a("throw", (function (e) {
        throw e;
      })), a("return"), n[Symbol.iterator] = function () {
        return this;
      }, n;
      function a(a, r) {
        n[a] = e[a] ? function (n) {
          return (t = !t) ? {
            value: X(e[a](n)),
            done: !1
          } : r ? r(n) : n;
        } : r;
      }
    };
  function z(e, ...n) {
    return K(this, arguments, (function* () {
      var t;
      const [a, r] = function (e) {
        let n;
        "function" != typeof e[e.length - 1] && (n = e.pop());
        return [e, n];
      }(n);
      let o;
      const s = e[Symbol.asyncIterator]();
      let i = {
        [Symbol.asyncIterator]: () => s
      };
      !0 === (null == r ? void 0 : r.propagateDownStreamError) && (i = o = le(i));
      for (const e of a) i = e(i);
      const l = i[Symbol.asyncIterator]();
      try {
        for (;;) {
          const e = yield X(l.next());
          if (!0 === e.done) break;
          if (o) try {
            yield yield X(e.value);
          } catch (e) {
            throw yield X(o.abort(e)), e;
          } else yield yield X(e.value);
        }
      } finally {
        !0 === (null == r ? void 0 : r.propagateDownStreamError) && (null === (t = s.return) || void 0 === t || t.call(s).catch(() => {}));
      }
    }));
  }
  function Q(e) {
    return function (n) {
      return K(this, arguments, (function* () {
        let t;
        const a = n[Symbol.asyncIterator]();
        for (;;) {
          let e;
          try {
            e = yield X(a.next());
          } catch (e) {
            t = e;
            break;
          }
          if (!0 === e.done) break;
          yield yield X(e.value);
        }
        const r = yield X(e(t));
        void 0 !== r && (yield yield X(r));
      }));
    };
  }
  function Z(e) {
    return function (n) {
      return K(this, arguments, (function* () {
        var t, a, r, o;
        const s = yield X(e());
        void 0 !== s && (yield yield X(s));
        try {
          for (var i, l = !0, c = W(n); !(t = (i = yield X(c.next())).done); l = !0) {
            o = i.value, l = !1;
            const e = o;
            yield yield X(e);
          }
        } catch (e) {
          a = {
            error: e
          };
        } finally {
          try {
            l || t || !(r = c.return) || (yield X(r.call(c)));
          } finally {
            if (a) throw a.error;
          }
        }
      }));
    };
  }
  function ee(e, n, t) {
    return void 0 === n || void 0 === t ? function (n) {
      return K(this, arguments, (function* () {
        var t, a, r, o;
        try {
          for (var s, i = !0, l = W(n); !(t = (s = yield X(l.next())).done); i = !0) {
            o = s.value, i = !1;
            const n = o,
              t = e.serialize(n);
            yield yield X({
              flags: 0,
              data: t
            });
          }
        } catch (e) {
          a = {
            error: e
          };
        } finally {
          try {
            i || t || !(r = l.return) || (yield X(r.call(l)));
          } finally {
            if (a) throw a.error;
          }
        }
      }));
    } : function (a) {
      return K(this, arguments, (function* () {
        var r, o, s, i;
        try {
          for (var l, c = !0, m = W(a); !(r = (l = yield X(m.next())).done); c = !0) {
            i = l.value, c = !1;
            const a = i;
            let r,
              o = 0;
            a.end ? (o |= n, r = t.serialize(a.value)) : r = e.serialize(a.value), yield yield X({
              flags: o,
              data: r
            });
          }
        } catch (e) {
          o = {
            error: e
          };
        } finally {
          try {
            c || r || !(s = m.return) || (yield X(s.call(m)));
          } finally {
            if (o) throw o.error;
          }
        }
      }));
    };
  }
  function ne(e, n, t) {
    return t && void 0 !== n ? function (a) {
      return K(this, arguments, (function* () {
        var r, o, s, i;
        try {
          for (var l, c = !0, m = W(a); !(r = (l = yield X(m.next())).done); c = !0) {
            i = l.value, c = !1;
            const {
              flags: a,
              data: r
            } = i;
            (a & n) === n ? yield yield X({
              value: t.parse(r),
              end: !0
            }) : yield yield X({
              value: e.parse(r),
              end: !1
            });
          }
        } catch (e) {
          o = {
            error: e
          };
        } finally {
          try {
            c || r || !(s = m.return) || (yield X(s.call(m)));
          } finally {
            if (o) throw o.error;
          }
        }
      }));
    } : function (a) {
      return K(this, arguments, (function* () {
        var r, o, s, i;
        try {
          for (var c, m = !0, d = W(a); !(r = (c = yield X(d.next())).done); m = !0) {
            i = c.value, m = !1;
            const {
              flags: a,
              data: r
            } = i;
            if (void 0 === n || (a & n) !== n) yield yield X(e.parse(r));else if (null === t) throw new u("unexpected end flag", l.InvalidArgument);
          }
        } catch (e) {
          o = {
            error: e
          };
        } finally {
          try {
            m || r || !(s = d.return) || (yield X(s.call(d)));
          } finally {
            if (o) throw o.error;
          }
        }
      }));
    };
  }
  function te(e, n) {
    return function (t) {
      return K(this, arguments, (function* () {
        var a, r, o, s;
        try {
          for (var i, l = !0, c = W(t); !(a = (i = yield X(c.next())).done); l = !0) {
            s = i.value, l = !1;
            const t = s;
            yield yield X(yield X(Y(t, e, n)));
          }
        } catch (e) {
          r = {
            error: e
          };
        } finally {
          try {
            l || a || !(o = c.return) || (yield X(o.call(c)));
          } finally {
            if (r) throw r.error;
          }
        }
      }));
    };
  }
  function ae(e, n) {
    return function (t) {
      return K(this, arguments, (function* () {
        var a, r, o, s;
        try {
          for (var i, l = !0, c = W(t); !(a = (i = yield X(c.next())).done); l = !0) {
            s = i.value, l = !1;
            const t = s;
            yield yield X(yield X(q(t, e, n)));
          }
        } catch (e) {
          r = {
            error: e
          };
        } finally {
          try {
            l || a || !(o = c.return) || (yield X(o.call(c)));
          } finally {
            if (r) throw r.error;
          }
        }
      }));
    };
  }
  function re() {
    return function (e) {
      return K(this, arguments, (function* () {
        var n, t, a, r;
        try {
          for (var o, s = !0, i = W(e); !(n = (o = yield X(i.next())).done); s = !0) {
            r = o.value, s = !1;
            const {
              flags: e,
              data: n
            } = r;
            yield yield X($(e, n));
          }
        } catch (e) {
          t = {
            error: e
          };
        } finally {
          try {
            s || n || !(a = i.return) || (yield X(a.call(i)));
          } finally {
            if (t) throw t.error;
          }
        }
      }));
    };
  }
  function oe(e) {
    return function (n) {
      return K(this, arguments, (function* () {
        var t, a, r, o;
        const s = j(e);
        try {
          for (var i, c = !0, m = W(n); !(t = (i = yield X(m.next())).done); c = !0) {
            o = i.value, c = !1;
            const e = o;
            for (const n of s.decode(e)) yield yield X(n);
          }
        } catch (e) {
          a = {
            error: e
          };
        } finally {
          try {
            c || t || !(r = m.return) || (yield X(r.call(m)));
          } finally {
            if (a) throw a.error;
          }
        }
        if (s.byteLength > 0) throw new u("protocol error: incomplete envelope", l.InvalidArgument);
      }));
    };
  }
  async function se(e, n, t) {
    var a, r, o, s, i, c, m, d;
    const [p, f] = function (e) {
      if (null == e) return [!1, 0];
      const n = "string" == typeof e ? parseInt(e, 10) : e;
      if (!Number.isSafeInteger(n) || n < 0) return [!1, n];
      return [!0, n];
    }(t);
    if (p) {
      f > n && V(n, f, !0);
      const t = new Uint8Array(f);
      let i = 0;
      try {
        for (var T, g = !0, _ = W(e); !(a = (T = await _.next()).done); g = !0) {
          s = T.value, g = !1;
          const e = s;
          if (i + e.byteLength > f) throw new u(`protocol error: promised ${f} bytes, received ${i + e.byteLength}`, l.InvalidArgument);
          t.set(e, i), i += e.byteLength;
        }
      } catch (e) {
        r = {
          error: e
        };
      } finally {
        try {
          g || a || !(o = _.return) || (await o.call(_));
        } finally {
          if (r) throw r.error;
        }
      }
      if (i < f) throw new u(`protocol error: promised ${f} bytes, received ${i}`, l.InvalidArgument);
      return t;
    }
    const y = [];
    let h = 0;
    try {
      for (var E, k = !0, N = W(e); !(i = (E = await N.next()).done); k = !0) {
        d = E.value, k = !1;
        const e = d;
        h += e.byteLength, V(n, h), y.push(e);
      }
    } catch (e) {
      c = {
        error: e
      };
    } finally {
      try {
        k || i || !(m = N.return) || (await m.call(N));
      } finally {
        if (c) throw c.error;
      }
    }
    const S = new Uint8Array(h);
    let v = 0;
    for (let e = y.shift(); e; e = y.shift()) S.set(e, v), v += e.byteLength;
    return S;
  }
  async function ie(e) {
    const n = e[Symbol.asyncIterator]();
    let t = await n.next();
    return {
      [Symbol.asyncIterator]() {
        const e = {
          async next() {
            if (null !== t) {
              const e = t;
              return t = null, e;
            }
            return await n.next();
          }
        };
        return void 0 !== n.throw && (e.throw = e => n.throw(e)), void 0 !== n.return && (e.return = e => n.return(e)), e;
      }
    };
  }
  function le(e) {
    const n = e[Symbol.asyncIterator]();
    if (void 0 === n.throw) throw new Error("AsyncIterable does not implement throw");
    const t = n;
    let a,
      r,
      o = {
        next: () => (r = t.next().finally(() => {
          r = void 0;
        }), r),
        throw: e => t.throw(e)
      };
    void 0 !== n.return && (o = Object.assign(Object.assign({}, o), {
      return: e => t.return(e)
    }));
    let s = !1;
    return {
      abort(e) {
        if (a) return a.state;
        const n = () => t.throw(e).then(e => !0 === e.done ? "completed" : "caught", () => "rethrown");
        return r ? (a = {
          reason: e,
          state: r.then(n, n)
        }, a.state) : (a = {
          reason: e,
          state: n()
        }, a.state);
      },
      [Symbol.asyncIterator]() {
        if (s) throw new Error("AsyncIterable cannot be re-used");
        return s = !0, o;
      }
    };
  }
  function ce(e) {
    return K(this, arguments, (function* () {
      yield X(yield* H(W(e)));
    }));
  }
  function me(e, n, t, a) {
    let r,
      o = null,
      s = null;
    if (null !== n && "identity" !== n) {
      const t = e.find(e => e.name === n);
      if (t) o = t;else {
        const t = e.map(e => e.name).join(",");
        r = new u(`unknown compression "${n}": supported encodings are ${t}`, l.Unimplemented, {
          [a]: t
        });
      }
    }
    if (null === t || "" === t) s = o;else {
      const n = t.split(",").map(e => e.trim());
      for (const t of n) {
        const n = e.find(e => e.name === t);
        if (n) {
          s = n;
          break;
        }
      }
    }
    return {
      request: o,
      response: s,
      error: r
    };
  }
  function ue(...e) {
    const n = new Map(),
      t = e.reduce((e, n) => e.concat("supported" in n ? n.supported : n), []);
    function a(e) {
      if (null === e || 0 == e.length) return !1;
      const a = n.get(e);
      if (void 0 !== a) return a;
      const r = t.some(n => n.test(e));
      return n.size < 1024 && n.set(e, r), r;
    }
    return a.supported = t, a;
  }
  function de(e, n, t) {
    const a = "string" == typeof n ? n : n.typeName,
      r = "string" == typeof t ? t : t.name;
    return e.toString().replace(/\/?$/, `/${a}/${r}`);
  }
  function pe(e, n) {
    return n instanceof e ? n : new e(n);
  }
  function fe(e, n) {
    function t(n) {
      return !0 === n.done ? n : {
        done: n.done,
        value: pe(e, n.value)
      };
    }
    return {
      [Symbol.asyncIterator]() {
        const e = n[Symbol.asyncIterator](),
          a = {
            next: () => e.next().then(t)
          };
        return void 0 !== e.throw && (a.throw = n => e.throw(n).then(t)), void 0 !== e.return && (a.return = n => e.return(n).then(t)), a;
      }
    };
  }
  function Te(e, n) {
    var t;
    return null !== (t = null == n ? void 0 : n.concat().reverse().reduce((e, n) => n(e), e)) && void 0 !== t ? t : e;
  }
  var ge = function (e) {
      return this instanceof ge ? (this.v = e, this) : new ge(e);
    },
    _e = function (e, n, t) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var a,
        r = t.apply(e, n || []),
        o = [];
      return a = {}, s("next"), s("throw"), s("return", (function (e) {
        return function (n) {
          return Promise.resolve(n).then(e, c);
        };
      })), a[Symbol.asyncIterator] = function () {
        return this;
      }, a;
      function s(e, n) {
        r[e] && (a[e] = function (n) {
          return new Promise((function (t, a) {
            o.push([e, n, t, a]) > 1 || i(e, n);
          }));
        }, n && (a[e] = n(a[e])));
      }
      function i(e, n) {
        try {
          (t = r[e](n)).value instanceof ge ? Promise.resolve(t.value.v).then(l, c) : m(o[0][2], t);
        } catch (e) {
          m(o[0][3], e);
        }
        var t;
      }
      function l(e) {
        i("next", e);
      }
      function c(e) {
        i("throw", e);
      }
      function m(e, n) {
        e(n), o.shift(), o.length && i(o[0][0], o[0][1]);
      }
    },
    ye = function (e) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var n,
        t = e[Symbol.asyncIterator];
      return t ? t.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), n = {}, a("next"), a("throw"), a("return"), n[Symbol.asyncIterator] = function () {
        return this;
      }, n);
      function a(t) {
        n[t] = e[t] && function (n) {
          return new Promise((function (a, r) {
            (function (e, n, t, a) {
              Promise.resolve(a).then((function (n) {
                e({
                  value: n,
                  done: t
                });
              }), n);
            })(a, r, (n = e[t](n)).done, n.value);
          }));
        };
      }
    },
    he = function (e) {
      var n, t;
      return n = {}, a("next"), a("throw", (function (e) {
        throw e;
      })), a("return"), n[Symbol.iterator] = function () {
        return this;
      }, n;
      function a(a, r) {
        n[a] = e[a] ? function (n) {
          return (t = !t) ? {
            value: ge(e[a](n)),
            done: !1
          } : r ? r(n) : n;
        } : r;
      }
    };