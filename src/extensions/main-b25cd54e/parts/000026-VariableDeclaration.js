const a = {};
  function n(s) {
    const o = a[s];
    if (void 0 !== o) return o.exports;
    const r = a[s] = {
      exports: {}
    };
    return e[s].call(r.exports, r, r.exports, n), r.exports;
  }
  (() => {
    const e = Object.getPrototypeOf ? e => Object.getPrototypeOf(e) : e => e.__proto__;
    let a;
    n.t = function (s, o) {
      if (1 & o && (s = this(s)), 8 & o) return s;
      if ("object" == typeof s && s) {
        if (4 & o && s.__esModule) return s;
        if (16 & o && "function" == typeof s.then) return s;
      }
      const r = Object.create(null);
      n.r(r);
      const t = {};
      a = a || [null, e({}), e([]), e(e)];
      for (var i = 2 & o && s; ("object" == typeof i || "function" == typeof i) && !~a.indexOf(i); i = e(i)) Object.getOwnPropertyNames(i).forEach(e => t[e] = () => s[e]);
      return t.default = () => s, n.d(r, t), r;
    };
  })(), n.d = (e, a) => {
    if (Array.isArray(a)) for (var s = 0; s < a.length;) {
      var o = a[s++],
        r = a[s++];
      n.o(e, o) ? 0 === r && s++ : 0 === r ? Object.defineProperty(e, o, {
        enumerable: !0,
        value: a[s++]
      }) : Object.defineProperty(e, o, {
        enumerable: !0,
        get: r
      });
    } else for (var o in a) n.o(a, o) && !n.o(e, o) && Object.defineProperty(e, o, {
      enumerable: !0,
      get: a[o]
    });
  }, n.o = (e, a) => Object.prototype.hasOwnProperty.call(e, a), n.r = e => {
    Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(e, "__esModule", {
      value: !0
    });
  };
  let s = {};
  n.r(s), n.d(s, {
    activate: () => iPe,
    deactivate: () => mPe
  });
  var o = n(7357);
  Error;
  var r,
    t = n(9507);
  function i(e) {
    const a = r[e];
    return "string" != typeof a ? e.toString() : a[0].toLowerCase() + a.substring(1).replace(/[A-Z]/g, e => "_" + e.toLowerCase());
  }
  !function (e) {
    e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated";
  }(r || (r = {}));
  class m extends Error {
    constructor(e, a = r.Unknown, n, s, o) {
      super(function (e, a) {
        return e.length ? `[${i(a)}] ${e}` : `[${i(a)}]`;
      }(e, a)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = e, this.code = a, this.metadata = new Headers(null != n ? n : {}), this.details = null != s ? s : [], this.cause = o;
    }
    static from(e, a = r.Unknown) {
      return e instanceof m ? e : e instanceof Error ? "AbortError" == e.name ? new m(e.message, r.Canceled) : new m(e.message, a, void 0, void 0, e) : new m(String(e), a, void 0, void 0, e);
    }
    findDetails(e) {
      const a = "typeName" in e ? {
          findMessage: a => a === e.typeName ? e : void 0
        } : e,
        n = [];
      for (const e of this.details) {
        if ("getType" in e) {
          a.findMessage(e.getType().typeName) && n.push(e);
          continue;
        }
        const s = a.findMessage(e.type);
        if (s) try {
          n.push(s.fromBinary(e.value));
        } catch (e) {}
      }
      return n;
    }
  }
  var l = function (e) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var a,
        n = e[Symbol.asyncIterator];
      return n ? n.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), a = {}, s("next"), s("throw"), s("return"), a[Symbol.asyncIterator] = function () {
        return this;
      }, a);
      function s(n) {
        a[n] = e[n] && function (a) {
          return new Promise((function (s, o) {
            (function (e, a, n, s) {
              Promise.resolve(s).then((function (a) {
                e({
                  value: a,
                  done: n
                });
              }), a);
            })(s, o, (a = e[n](a)).done, a.value);
          }));
        };
      }
    },
    d = function (e) {
      return this instanceof d ? (this.v = e, this) : new d(e);
    },
    c = function (e, a, n) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var s,
        o = n.apply(e, a || []),
        r = [];
      return s = {}, t("next"), t("throw"), t("return", (function (e) {
        return function (a) {
          return Promise.resolve(a).then(e, l);
        };
      })), s[Symbol.asyncIterator] = function () {
        return this;
      }, s;
      function t(e, a) {
        o[e] && (s[e] = function (a) {
          return new Promise((function (n, s) {
            r.push([e, a, n, s]) > 1 || i(e, a);
          }));
        }, a && (s[e] = a(s[e])));
      }
      function i(e, a) {
        try {
          (n = o[e](a)).value instanceof d ? Promise.resolve(n.value.v).then(m, l) : c(r[0][2], n);
        } catch (e) {
          c(r[0][3], e);
        }
        var n;
      }
      function m(e) {
        i("next", e);
      }
      function l(e) {
        i("throw", e);
      }
      function c(e, a) {
        e(a), r.shift(), r.length && i(r[0][0], r[0][1]);
      }
    },
    T = function (e) {
      var a, n;
      return a = {}, s("next"), s("throw", (function (e) {
        throw e;
      })), s("return"), a[Symbol.iterator] = function () {
        return this;
      }, a;
      function s(s, o) {
        a[s] = e[s] ? function (a) {
          return (n = !n) ? {
            value: d(e[s](a)),
            done: !1
          } : o ? o(a) : a;
        } : o;
      }
    };
  var p = function (e) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var a,
        n = e[Symbol.asyncIterator];
      return n ? n.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), a = {}, s("next"), s("throw"), s("return"), a[Symbol.asyncIterator] = function () {
        return this;
      }, a);
      function s(n) {
        a[n] = e[n] && function (a) {
          return new Promise((function (s, o) {
            (function (e, a, n, s) {
              Promise.resolve(s).then((function (a) {
                e({
                  value: a,
                  done: n
                });
              }), a);
            })(s, o, (a = e[n](a)).done, a.value);
          }));
        };
      }
    },
    _ = function (e) {
      return this instanceof _ ? (this.v = e, this) : new _(e);
    },
    k = function (e) {
      var a, n;
      return a = {}, s("next"), s("throw", (function (e) {
        throw e;
      })), s("return"), a[Symbol.iterator] = function () {
        return this;
      }, a;
      function s(s, o) {
        a[s] = e[s] ? function (a) {
          return (n = !n) ? {
            value: _(e[s](a)),
            done: !1
          } : o ? o(a) : a;
        } : o;
      }
    },
    u = function (e, a, n) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var s,
        o = n.apply(e, a || []),
        r = [];
      return s = {}, t("next"), t("throw"), t("return", (function (e) {
        return function (a) {
          return Promise.resolve(a).then(e, l);
        };
      })), s[Symbol.asyncIterator] = function () {
        return this;
      }, s;
      function t(e, a) {
        o[e] && (s[e] = function (a) {
          return new Promise((function (n, s) {
            r.push([e, a, n, s]) > 1 || i(e, a);
          }));
        }, a && (s[e] = a(s[e])));
      }
      function i(e, a) {
        try {
          (n = o[e](a)).value instanceof _ ? Promise.resolve(n.value.v).then(m, l) : d(r[0][2], n);
        } catch (e) {
          d(r[0][3], e);
        }
        var n;
      }
      function m(e) {
        i("next", e);
      }
      function l(e) {
        i("throw", e);
      }
      function d(e, a) {
        e(a), r.shift(), r.length && i(r[0][0], r[0][1]);
      }
    };
  function g(e, a) {
    return function (e, a) {
      const n = {};
      for (const [s, o] of Object.entries(e.methods)) {
        const r = a(Object.assign(Object.assign({}, o), {
          localName: s,
          service: e
        }));
        null != r && (n[s] = r);
      }
      return n;
    }(e, n => {
      switch (n.kind) {
        case t.MethodKind.Unary:
          return function (e, a, n) {
            return async function (s, o) {
              var r, t;
              const i = await e.unary(a, n, null == o ? void 0 : o.signal, null == o ? void 0 : o.timeoutMs, null == o ? void 0 : o.headers, s, null == o ? void 0 : o.contextValues);
              return null === (r = null == o ? void 0 : o.onHeader) || void 0 === r || r.call(o, i.header), null === (t = null == o ? void 0 : o.onTrailer) || void 0 === t || t.call(o, i.trailer), i.message;
            };
          }(a, e, n);
        case t.MethodKind.ServerStreaming:
          return function (e, a, n) {
            return function (s, o) {
              return E(e.stream(a, n, null == o ? void 0 : o.signal, null == o ? void 0 : o.timeoutMs, null == o ? void 0 : o.headers, function (e) {
                return c(this, arguments, (function* () {
                  yield d(yield* T(l(e)));
                }));
              }([s]), null == o ? void 0 : o.contextValues), o);
            };
          }(a, e, n);
        case t.MethodKind.ClientStreaming:
          return function (e, a, n) {
            return async function (s, o) {
              var t, i, l, d, c, T;
              const _ = await e.stream(a, n, null == o ? void 0 : o.signal, null == o ? void 0 : o.timeoutMs, null == o ? void 0 : o.headers, s, null == o ? void 0 : o.contextValues);
              let k;
              null === (c = null == o ? void 0 : o.onHeader) || void 0 === c || c.call(o, _.header);
              let u = 0;
              try {
                for (var g, E = !0, v = p(_.message); !(t = (g = await v.next()).done); E = !0) {
                  d = g.value, E = !1;
                  k = d, u++;
                }
              } catch (e) {
                i = {
                  error: e
                };
              } finally {
                try {
                  E || t || !(l = v.return) || (await l.call(v));
                } finally {
                  if (i) throw i.error;
                }
              }
              if (!k) throw new m("protocol error: missing response message", r.Unimplemented);
              if (u > 1) throw new m("protocol error: received extra messages for client streaming method", r.Unimplemented);
              return null === (T = null == o ? void 0 : o.onTrailer) || void 0 === T || T.call(o, _.trailer), k;
            };
          }(a, e, n);
        case t.MethodKind.BiDiStreaming:
          return function (e, a, n) {
            return function (s, o) {
              return E(e.stream(a, n, null == o ? void 0 : o.signal, null == o ? void 0 : o.timeoutMs, null == o ? void 0 : o.headers, s, null == o ? void 0 : o.contextValues), o);
            };
          }(a, e, n);
        default:
          return null;
      }
    });
  }
  function E(e, a) {
    const n = function () {
      return u(this, arguments, (function* () {
        var n, s;
        const o = yield _(e);
        null === (n = null == a ? void 0 : a.onHeader) || void 0 === n || n.call(a, o.header), yield _(yield* k(p(o.message))), null === (s = null == a ? void 0 : a.onTrailer) || void 0 === s || s.call(a, o.trailer);
      }));
    }()[Symbol.asyncIterator]();
    return {
      [Symbol.asyncIterator]: () => ({
        next: () => n.next()
      })
    };
  }
  function v(e, a) {
    if (!e) throw new Error(a);
  }
  function y(e) {
    if ("number" != typeof e) throw new Error("invalid int 32: " + typeof e);
    if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648) throw new Error("invalid int 32: " + e);
  }
  function S(e) {
    if ("number" != typeof e) throw new Error("invalid uint 32: " + typeof e);
    if (!Number.isInteger(e) || e > 4294967295 || e < 0) throw new Error("invalid uint 32: " + e);
  }
  function R(e) {
    if ("number" != typeof e) throw new Error("invalid float 32: " + typeof e);
    if (Number.isFinite(e) && (e > 34028234663852886e22 || e < -34028234663852886e22)) throw new Error("invalid float 32: " + e);
  }
  const I = Symbol("@bufbuild/protobuf/enum-type");
  function N(e) {
    const a = e[I];
    return v(a, "missing enum type on enum object"), a;
  }
  function f(e, a, n, s) {
    e[I] = O(a, n.map(a => ({
      no: a.no,
      name: a.name,
      localName: e[a.no]
    })), s);
  }
  function O(e, a, n) {
    const s = Object.create(null),
      o = Object.create(null),
      r = [];
    for (const e of a) {
      const a = A(e);
      r.push(a), s[e.name] = a, o[e.no] = a;
    }
    return {
      typeName: e,
      values: r,
      findName: e => s[e],
      findNumber: e => o[e]
    };
  }
  function h(e, a, n) {
    const s = {};
    for (const e of a) {
      const a = A(e);
      s[a.localName] = a.no, s[a.no] = a.localName;
    }
    return f(s, e, a, n), s;
  }
  function A(e) {
    return "localName" in e ? e : {
      ...e,
      localName: e.name
    };
  }
  class M {
    equals(e) {
      return this.getType().runtime.util.equals(this.getType(), this, e);
    }
    clone() {
      return this.getType().runtime.util.clone(this);
    }
    fromBinary(e, a) {
      const n = this.getType().runtime.bin,
        s = n.makeReadOptions(a);
      return n.readMessage(this, s.readerFactory(e), e.byteLength, s), this;
    }
    fromJson(e, a) {
      const n = this.getType(),
        s = n.runtime.json,
        o = s.makeReadOptions(a);
      return s.readMessage(n, e, o, this), this;
    }
    fromJsonString(e, a) {
      let n;
      try {
        n = JSON.parse(e);
      } catch (e) {
        throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
      }
      return this.fromJson(n, a);
    }
    toBinary(e) {
      const a = this.getType().runtime.bin,
        n = a.makeWriteOptions(e),
        s = n.writerFactory();
      return a.writeMessage(this, s, n), s.finish();
    }
    toJson(e) {
      const a = this.getType().runtime.json,
        n = a.makeWriteOptions(e);
      return a.writeMessage(this, n);
    }
    toJsonString(e) {
      const a = this.toJson(e);
      return JSON.stringify(a, null, e?.prettySpaces ?? 0);
    }
    toJSON() {
      return this.toJson({
        emitDefaultValues: !0
      });
    }
    getType() {
      return Object.getPrototypeOf(this).constructor;
    }
  }
  function C() {
    let e = 0,
      a = 0;
    for (let n = 0; n < 28; n += 7) {
      let s = this.buf[this.pos++];
      if (e |= (127 & s) << n, !(128 & s)) return this.assertBounds(), [e, a];
    }
    let n = this.buf[this.pos++];
    if (e |= (15 & n) << 28, a = (112 & n) >> 4, !(128 & n)) return this.assertBounds(), [e, a];
    for (let n = 3; n <= 31; n += 7) {
      let s = this.buf[this.pos++];
      if (a |= (127 & s) << n, !(128 & s)) return this.assertBounds(), [e, a];
    }
    throw new Error("invalid varint");
  }
  function b(e, a, n) {
    for (let s = 0; s < 28; s += 7) {
      const o = e >>> s,
        r = !(o >>> 7 == 0 && 0 == a),
        t = 255 & (r ? 128 | o : o);
      if (n.push(t), !r) return;
    }
    const s = e >>> 28 & 15 | (7 & a) << 4,
      o = !!(a >> 3);
    if (n.push(255 & (o ? 128 | s : s)), o) {
      for (let e = 3; e < 31; e += 7) {
        const s = a >>> e,
          o = !(s >>> 7 == 0),
          r = 255 & (o ? 128 | s : s);
        if (n.push(r), !o) return;
      }
      n.push(a >>> 31 & 1);
    }
  }
  const U = 4294967296;
  function P(e) {
    const a = "-" === e[0];
    a && (e = e.slice(1));
    const n = 1e6;
    let s = 0,
      o = 0;
    function r(a, r) {
      const t = Number(e.slice(a, r));
      o *= n, s = s * n + t, s >= U && (o += s / U | 0, s %= U);
    }
    return r(-24, -18), r(-18, -12), r(-12, -6), r(-6), a ? G(s, o) : L(s, o);
  }
  function D(e, a) {
    if ({
      lo: e,
      hi: a
    } = function (e, a) {
      return {
        lo: e >>> 0,
        hi: a >>> 0
      };
    }(e, a), a <= 2097151) return String(U * a + e);
    const n = 16777215 & (e >>> 24 | a << 8),
      s = a >> 16 & 65535;
    let o = (16777215 & e) + 6777216 * n + 6710656 * s,
      r = n + 8147497 * s,
      t = 2 * s;
    const i = 1e7;
    return o >= i && (r += Math.floor(o / i), o %= i), r >= i && (t += Math.floor(r / i), r %= i), t.toString() + w(r) + w(o);
  }
  function L(e, a) {
    return {
      lo: 0 | e,
      hi: 0 | a
    };
  }
  function G(e, a) {
    return a = ~a, e ? e = 1 + ~e : a += 1, L(e, a);
  }
  const w = e => {
    const a = String(e);
    return "0000000".slice(a.length) + a;
  };
  function F(e, a) {
    if (e >= 0) {
      for (; e > 127;) a.push(127 & e | 128), e >>>= 7;
      a.push(e);
    } else {
      for (let n = 0; n < 9; n++) a.push(127 & e | 128), e >>= 7;
      a.push(1);
    }
  }
  function B() {
    let e = this.buf[this.pos++],
      a = 127 & e;
    if (!(128 & e)) return this.assertBounds(), a;
    if (e = this.buf[this.pos++], a |= (127 & e) << 7, !(128 & e)) return this.assertBounds(), a;
    if (e = this.buf[this.pos++], a |= (127 & e) << 14, !(128 & e)) return this.assertBounds(), a;
    if (e = this.buf[this.pos++], a |= (127 & e) << 21, !(128 & e)) return this.assertBounds(), a;
    e = this.buf[this.pos++], a |= (15 & e) << 28;
    for (let a = 5; 128 & e && a < 10; a++) e = this.buf[this.pos++];
    if (128 & e) throw new Error("invalid varint");
    return this.assertBounds(), a >>> 0;
  }
  const q = function () {
    const e = new DataView(new ArrayBuffer(8));
    if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
      const a = BigInt("-9223372036854775808"),
        n = BigInt("9223372036854775807"),
        s = BigInt("0"),
        o = BigInt("18446744073709551615");
      return {
        zero: BigInt(0),
        supported: !0,
        parse(e) {
          const s = "bigint" == typeof e ? e : BigInt(e);
          if (s > n || s < a) throw new Error(`int64 invalid: ${e}`);
          return s;
        },
        uParse(e) {
          const a = "bigint" == typeof e ? e : BigInt(e);
          if (a > o || a < s) throw new Error(`uint64 invalid: ${e}`);
          return a;
        },
        enc(a) {
          return e.setBigInt64(0, this.parse(a), !0), {
            lo: e.getInt32(0, !0),
            hi: e.getInt32(4, !0)
          };
        },
        uEnc(a) {
          return e.setBigInt64(0, this.uParse(a), !0), {
            lo: e.getInt32(0, !0),
            hi: e.getInt32(4, !0)
          };
        },
        dec: (a, n) => (e.setInt32(0, a, !0), e.setInt32(4, n, !0), e.getBigInt64(0, !0)),
        uDec: (a, n) => (e.setInt32(0, a, !0), e.setInt32(4, n, !0), e.getBigUint64(0, !0))
      };
    }
    const a = e => v(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
      n = e => v(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
    return {
      zero: "0",
      supported: !1,
      parse: e => ("string" != typeof e && (e = e.toString()), a(e), e),
      uParse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
      enc: e => ("string" != typeof e && (e = e.toString()), a(e), P(e)),
      uEnc: e => ("string" != typeof e && (e = e.toString()), n(e), P(e)),
      dec: (e, a) => function (e, a) {
        let n = L(e, a);
        const s = 2147483648 & n.hi;
        s && (n = G(n.lo, n.hi));
        const o = D(n.lo, n.hi);
        return s ? "-" + o : o;
      }(e, a),
      uDec: (e, a) => D(e, a)
    };
  }();
  var x = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(x || {}),
    V = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(V || {});
  function K(e, a, n) {
    if (a === n) return !0;
    if (e == x.BYTES) {
      if (!(a instanceof Uint8Array && n instanceof Uint8Array)) return !1;
      if (a.length !== n.length) return !1;
      for (let e = 0; e < a.length; e++) if (a[e] !== n[e]) return !1;
      return !0;
    }
    switch (e) {
      case x.UINT64:
      case x.FIXED64:
      case x.INT64:
      case x.SFIXED64:
      case x.SINT64:
        return a == n;
    }
    return !1;
  }
  function Y(e, a) {
    switch (e) {
      case x.BOOL:
        return !1;
      case x.UINT64:
      case x.FIXED64:
      case x.INT64:
      case x.SFIXED64:
      case x.SINT64:
        return 0 == a ? q.zero : "0";
      case x.DOUBLE:
      case x.FLOAT:
        return 0;
      case x.BYTES:
        return new Uint8Array(0);
      case x.STRING:
        return "";
      default:
        return 0;
    }
  }
  function j(e, a) {
    switch (e) {
      case x.BOOL:
        return !1 === a;
      case x.STRING:
        return "" === a;
      case x.BYTES:
        return a instanceof Uint8Array && !a.byteLength;
      default:
        return 0 == a;
    }
  }
  function W(e) {
    const a = e.field.localName,
      n = Object.create(null);
    return n[a] = function (e) {
      const a = e.field;
      if (a.repeated) return [];
      if (void 0 !== a.default) return a.default;
      switch (a.kind) {
        case "enum":
          return a.T.values[0].no;
        case "scalar":
          return Y(a.T, a.L);
        case "message":
          const e = a.T,
            n = new e();
          return e.fieldWrapper ? e.fieldWrapper.unwrapField(n) : n;
        case "map":
          throw "map fields are not allowed to be extensions";
      }
    }(e), [n, () => n[a]];
  }
  let H = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
    J = [];
  for (let e = 0; e < H.length; e++) J[H[e].charCodeAt(0)] = e;
  J["-".charCodeAt(0)] = H.indexOf("+"), J["_".charCodeAt(0)] = H.indexOf("/");
  const z = {
    dec(e) {
      let a = 3 * e.length / 4;
      "=" == e[e.length - 2] ? a -= 2 : "=" == e[e.length - 1] && (a -= 1);
      let n,
        s = new Uint8Array(a),
        o = 0,
        r = 0,
        t = 0;
      for (let a = 0; a < e.length; a++) {
        if (n = J[e.charCodeAt(a)], void 0 === n) switch (e[a]) {
          case "=":
            r = 0;
          case "\n":
          case "\r":
          case "\t":
          case " ":
            continue;
          default:
            throw Error("invalid base64 string.");
        }
        switch (r) {
          case 0:
            t = n, r = 1;
            break;
          case 1:
            s[o++] = t << 2 | (48 & n) >> 4, t = n, r = 2;
            break;
          case 2:
            s[o++] = (15 & t) << 4 | (60 & n) >> 2, t = n, r = 3;
            break;
          case 3:
            s[o++] = (3 & t) << 6 | n, r = 0;
        }
      }
      if (1 == r) throw Error("invalid base64 string.");
      return s.subarray(0, o);
    },
    enc(e) {
      let a,
        n = "",
        s = 0,
        o = 0;
      for (let r = 0; r < e.length; r++) switch (a = e[r], s) {
        case 0:
          n += H[a >> 2], o = (3 & a) << 4, s = 1;
          break;
        case 1:
          n += H[o | a >> 4], o = (15 & a) << 2, s = 2;
          break;
        case 2:
          n += H[o | a >> 6], n += H[63 & a], s = 0;
      }
      return s && (n += H[o], n += "=", 1 == s && (n += "=")), n;
    }
  };
  function X(e, a, n) {
    Z(a, e);
    const s = a.runtime.bin.makeReadOptions(n),
      o = function (e, a) {
        if (!a.repeated && ("enum" == a.kind || "scalar" == a.kind)) {
          for (let n = e.length - 1; n >= 0; --n) if (e[n].no == a.no) return [e[n]];
          return [];
        }
        return e.filter(e => e.no === a.no);
      }(e.getType().runtime.bin.listUnknownFields(e), a.field),
      [r, t] = W(a);
    for (const e of o) a.runtime.bin.readField(r, s.readerFactory(e.data), a.field, e.wireType, s);
    return t();
  }
  function $(e, a, n, s) {
    Z(a, e);
    const o = a.runtime.bin.makeReadOptions(s),
      r = a.runtime.bin.makeWriteOptions(s);
    if (Q(e, a)) {
      const n = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != a.field.no);
      e.getType().runtime.bin.discardUnknownFields(e);
      for (const a of n) e.getType().runtime.bin.onUnknownField(e, a.no, a.wireType, a.data);
    }
    const t = r.writerFactory();
    let i = a.field;
    i.opt || i.repeated || "enum" != i.kind && "scalar" != i.kind || (i = {
      ...a.field,
      opt: !0
    }), a.runtime.bin.writeField(i, n, t, r);
    const m = o.readerFactory(t.finish());
    for (; m.pos < m.len;) {
      const [a, n] = m.tag(),
        s = m.skip(n, a);
      e.getType().runtime.bin.onUnknownField(e, a, n, s);
    }
  }
  function Q(e, a) {
    const n = e.getType();
    return a.extendee.typeName === n.typeName && !!n.runtime.bin.listUnknownFields(e).find(e => e.no == a.field.no);
  }
  function Z(e, a) {
    v(e.extendee.typeName == a.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
  }
  function ee(e, a) {
    const n = e.localName;
    if (e.repeated) return a[n].length > 0;
    if (e.oneof) return a[e.oneof.localName].case === n;
    switch (e.kind) {
      case "enum":
      case "scalar":
        return e.opt || e.req ? void 0 !== a[n] : "enum" == e.kind ? a[n] !== e.T.values[0].no : !j(e.T, a[n]);
      case "message":
        return void 0 !== a[n];
      case "map":
        return Object.keys(a[n]).length > 0;
    }
  }
  function ae(e, a) {
    const n = e.localName,
      s = !e.opt && !e.req;
    if (e.repeated) a[n] = [];else if (e.oneof) a[e.oneof.localName] = {
      case: void 0
    };else switch (e.kind) {
      case "map":
        a[n] = {};
        break;
      case "enum":
        a[n] = s ? e.T.values[0].no : void 0;
        break;
      case "scalar":
        a[n] = s ? Y(e.T, e.L) : void 0;
        break;
      case "message":
        a[n] = void 0;
    }
  }
  function ne(e, a) {
    if (null === e || "object" != typeof e) return !1;
    if (!Object.getOwnPropertyNames(M.prototype).every(a => a in e && "function" == typeof e[a])) return !1;
    const n = e.getType();
    return null !== n && "function" == typeof n && "typeName" in n && "string" == typeof n.typeName && (void 0 === a || n.typeName == a.typeName);
  }
  function se(e, a) {
    const n = ne(a);
    return n || e.fieldWrapper ? n || !e.fieldWrapper ? a : e.fieldWrapper.wrapField(a) : new e(a);
  }
  x.DOUBLE, x.FLOAT, x.INT64, x.UINT64, x.INT32, x.UINT32, x.BOOL, x.STRING, x.BYTES;
  const oe = {
      ignoreUnknownFields: !1
    },
    re = {
      emitDefaultValues: !1,
      enumAsInteger: !1,
      useProtoFieldName: !1,
      prettySpaces: 0
    };
  function te(e) {
    return e ? {
      ...oe,
      ...e
    } : oe;
  }
  function ie(e) {
    return e ? {
      ...re,
      ...e
    } : re;
  }
  const me = Symbol(),
    le = Symbol();
  function de(e) {
    if (null === e) return "null";
    switch (typeof e) {
      case "object":
        return Array.isArray(e) ? "array" : "object";
      case "string":
        return e.length > 100 ? "string" : `"${e.split('"').join('\\"')}"`;
      default:
        return String(e);
    }
  }
  function ce(e, a, n, s, o) {
    let r = n.localName;
    if (n.repeated) {
      if (v("map" != n.kind), null === a) return;
      if (!Array.isArray(a)) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: ${de(a)}`);
      const t = e[r];
      for (const e of a) {
        if (null === e) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: ${de(e)}`);
        switch (n.kind) {
          case "message":
            t.push(n.T.fromJson(e, s));
            break;
          case "enum":
            const a = _e(n.T, e, s.ignoreUnknownFields, !0);
            a !== le && t.push(a);
            break;
          case "scalar":
            try {
              t.push(pe(n.T, e, n.L, !0));
            } catch (a) {
              let s = `cannot decode field ${o.typeName}.${n.name} from JSON: ${de(e)}`;
              throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
            }
        }
      }
    } else if ("map" == n.kind) {
      if (null === a) return;
      if ("object" != typeof a || Array.isArray(a)) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: ${de(a)}`);
      const t = e[r];
      for (const [e, r] of Object.entries(a)) {
        if (null === r) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: map value null`);
        let i;
        try {
          i = Te(n.K, e);
        } catch (e) {
          let s = `cannot decode map key for field ${o.typeName}.${n.name} from JSON: ${de(a)}`;
          throw e instanceof Error && e.message.length > 0 && (s += `: ${e.message}`), new Error(s);
        }
        switch (n.V.kind) {
          case "message":
            t[i] = n.V.T.fromJson(r, s);
            break;
          case "enum":
            const e = _e(n.V.T, r, s.ignoreUnknownFields, !0);
            e !== le && (t[i] = e);
            break;
          case "scalar":
            try {
              t[i] = pe(n.V.T, r, V.BIGINT, !0);
            } catch (e) {
              let s = `cannot decode map value for field ${o.typeName}.${n.name} from JSON: ${de(a)}`;
              throw e instanceof Error && e.message.length > 0 && (s += `: ${e.message}`), new Error(s);
            }
        }
      }
    } else switch (n.oneof && (e = e[n.oneof.localName] = {
      case: r
    }, r = "value"), n.kind) {
      case "message":
        const t = n.T;
        if (null === a && "google.protobuf.Value" != t.typeName) return;
        let i = e[r];
        ne(i) ? i.fromJson(a, s) : (e[r] = i = t.fromJson(a, s), t.fieldWrapper && !n.oneof && (e[r] = t.fieldWrapper.unwrapField(i)));
        break;
      case "enum":
        const m = _e(n.T, a, s.ignoreUnknownFields, !1);
        switch (m) {
          case me:
            ae(n, e);
            break;
          case le:
            break;
          default:
            e[r] = m;
        }
        break;
      case "scalar":
        try {
          const s = pe(n.T, a, n.L, !1);
          if (s === me) ae(n, e);else e[r] = s;
        } catch (e) {
          let s = `cannot decode field ${o.typeName}.${n.name} from JSON: ${de(a)}`;
          throw e instanceof Error && e.message.length > 0 && (s += `: ${e.message}`), new Error(s);
        }
    }
  }
  function Te(e, a) {
    if (e === x.BOOL) switch (a) {
      case "true":
        a = !0;
        break;
      case "false":
        a = !1;
    }
    return pe(e, a, V.BIGINT, !0).toString();
  }
  function pe(e, a, n, s) {
    if (null === a) return s ? Y(e, n) : me;
    switch (e) {
      case x.DOUBLE:
      case x.FLOAT:
        if ("NaN" === a) return Number.NaN;
        if ("Infinity" === a) return Number.POSITIVE_INFINITY;
        if ("-Infinity" === a) return Number.NEGATIVE_INFINITY;
        if ("" === a) break;
        if ("string" == typeof a && a.trim().length !== a.length) break;
        if ("string" != typeof a && "number" != typeof a) break;
        const s = Number(a);
        if (Number.isNaN(s)) break;
        if (!Number.isFinite(s)) break;
        return e == x.FLOAT && R(s), s;
      case x.INT32:
      case x.FIXED32:
      case x.SFIXED32:
      case x.SINT32:
      case x.UINT32:
        let o;
        if ("number" == typeof a ? o = a : "string" == typeof a && a.length > 0 && a.trim().length === a.length && (o = Number(a)), void 0 === o) break;
        return e == x.UINT32 || e == x.FIXED32 ? S(o) : y(o), o;
      case x.INT64:
      case x.SFIXED64:
      case x.SINT64:
        if ("number" != typeof a && "string" != typeof a) break;
        const r = q.parse(a);
        return n ? r.toString() : r;
      case x.FIXED64:
      case x.UINT64:
        if ("number" != typeof a && "string" != typeof a) break;
        const t = q.uParse(a);
        return n ? t.toString() : t;
      case x.BOOL:
        if ("boolean" != typeof a) break;
        return a;
      case x.STRING:
        if ("string" != typeof a) break;
        try {
          encodeURIComponent(a);
        } catch (e) {
          throw new Error("invalid UTF8");
        }
        return a;
      case x.BYTES:
        if ("" === a) return new Uint8Array(0);
        if ("string" != typeof a) break;
        return z.dec(a);
    }
    throw new Error();
  }
  function _e(e, a, n, s) {
    if (null === a) return "google.protobuf.NullValue" == e.typeName ? 0 : s ? e.values[0].no : me;
    switch (typeof a) {
      case "number":
        if (Number.isInteger(a)) return a;
        break;
      case "string":
        const s = e.findName(a);
        if (void 0 !== s) return s.no;
        if (n) return le;
    }
    throw new Error(`cannot decode enum ${e.typeName} from JSON: ${de(a)}`);
  }
  function ke(e) {
    return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
  }
  function ue(e, a, n) {
    if ("map" == e.kind) {
      v("object" == typeof a && null != a);
      const s = {},
        o = Object.entries(a);
      switch (e.V.kind) {
        case "scalar":
          for (const [a, n] of o) s[a.toString()] = Ee(e.V.T, n);
          break;
        case "message":
          for (const [e, a] of o) s[e.toString()] = a.toJson(n);
          break;
        case "enum":
          const a = e.V.T;
          for (const [e, r] of o) s[e.toString()] = ge(a, r, n.enumAsInteger);
      }
      return n.emitDefaultValues || o.length > 0 ? s : void 0;
    }
    if (e.repeated) {
      v(Array.isArray(a));
      const s = [];
      switch (e.kind) {
        case "scalar":
          for (let n = 0; n < a.length; n++) s.push(Ee(e.T, a[n]));
          break;
        case "enum":
          for (let o = 0; o < a.length; o++) s.push(ge(e.T, a[o], n.enumAsInteger));
          break;
        case "message":
          for (let e = 0; e < a.length; e++) s.push(a[e].toJson(n));
      }
      return n.emitDefaultValues || s.length > 0 ? s : void 0;
    }
    switch (e.kind) {
      case "scalar":
        return Ee(e.T, a);
      case "enum":
        return ge(e.T, a, n.enumAsInteger);
      case "message":
        return se(e.T, a).toJson(n);
    }
  }
  function ge(e, a, n) {
    if (v("number" == typeof a), "google.protobuf.NullValue" == e.typeName) return null;
    if (n) return a;
    const s = e.findNumber(a);
    return s?.name ?? a;
  }
  function Ee(e, a) {
    switch (e) {
      case x.INT32:
      case x.SFIXED32:
      case x.SINT32:
      case x.FIXED32:
      case x.UINT32:
        return v("number" == typeof a), a;
      case x.FLOAT:
      case x.DOUBLE:
        return v("number" == typeof a), Number.isNaN(a) ? "NaN" : a === Number.POSITIVE_INFINITY ? "Infinity" : a === Number.NEGATIVE_INFINITY ? "-Infinity" : a;
      case x.STRING:
        return v("string" == typeof a), a;
      case x.BOOL:
        return v("boolean" == typeof a), a;
      case x.UINT64:
      case x.FIXED64:
      case x.INT64:
      case x.SFIXED64:
      case x.SINT64:
        return v("bigint" == typeof a || "string" == typeof a || "number" == typeof a), a.toString();
      case x.BYTES:
        return v(a instanceof Uint8Array), z.enc(a);
    }
  }
  var ve = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(ve || {});