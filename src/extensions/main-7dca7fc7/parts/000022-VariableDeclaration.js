const a = {};
  function n(o) {
    const s = a[o];
    if (void 0 !== s) return s.exports;
    const t = a[o] = {
      exports: {}
    };
    return e[o].call(t.exports, t, t.exports, n), t.exports;
  }
  n.d = (e, a) => {
    if (Array.isArray(a)) for (var o = 0; o < a.length;) {
      var s = a[o++],
        t = a[o++];
      n.o(e, s) ? 0 === t && o++ : 0 === t ? Object.defineProperty(e, s, {
        enumerable: !0,
        value: a[o++]
      }) : Object.defineProperty(e, s, {
        enumerable: !0,
        get: t
      });
    } else for (var s in a) n.o(a, s) && !n.o(e, s) && Object.defineProperty(e, s, {
      enumerable: !0,
      get: a[s]
    });
  }, n.o = (e, a) => Object.prototype.hasOwnProperty.call(e, a), n.r = e => {
    Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(e, "__esModule", {
      value: !0
    });
  };
  let o = {};
  n.r(o), n.d(o, {
    activate: () => IJ,
    deactivate: () => OJ
  });
  var s,
    t = n(507);
  function r(e) {
    const a = s[e];
    return "string" != typeof a ? e.toString() : a[0].toLowerCase() + a.substring(1).replace(/[A-Z]/g, e => "_" + e.toLowerCase());
  }
  !function (e) {
    e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated";
  }(s || (s = {}));
  class i extends Error {
    constructor(e, a = s.Unknown, n, o, t) {
      super(function (e, a) {
        return e.length ? `[${r(a)}] ${e}` : `[${r(a)}]`;
      }(e, a)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = e, this.code = a, this.metadata = new Headers(null != n ? n : {}), this.details = null != o ? o : [], this.cause = t;
    }
    static from(e, a = s.Unknown) {
      return e instanceof i ? e : e instanceof Error ? "AbortError" == e.name ? new i(e.message, s.Canceled) : new i(e.message, a, void 0, void 0, e) : new i(String(e), a, void 0, void 0, e);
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
        const o = a.findMessage(e.type);
        if (o) try {
          n.push(o.fromBinary(e.value));
        } catch (e) {}
      }
      return n;
    }
  }
  var m = function (e) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var a,
        n = e[Symbol.asyncIterator];
      return n ? n.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), a = {}, o("next"), o("throw"), o("return"), a[Symbol.asyncIterator] = function () {
        return this;
      }, a);
      function o(n) {
        a[n] = e[n] && function (a) {
          return new Promise((function (o, s) {
            (function (e, a, n, o) {
              Promise.resolve(o).then((function (a) {
                e({
                  value: a,
                  done: n
                });
              }), a);
            })(o, s, (a = e[n](a)).done, a.value);
          }));
        };
      }
    },
    l = function (e) {
      return this instanceof l ? (this.v = e, this) : new l(e);
    },
    d = function (e, a, n) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var o,
        s = n.apply(e, a || []),
        t = [];
      return o = {}, r("next"), r("throw"), r("return", (function (e) {
        return function (a) {
          return Promise.resolve(a).then(e, d);
        };
      })), o[Symbol.asyncIterator] = function () {
        return this;
      }, o;
      function r(e, a) {
        s[e] && (o[e] = function (a) {
          return new Promise((function (n, o) {
            t.push([e, a, n, o]) > 1 || i(e, a);
          }));
        }, a && (o[e] = a(o[e])));
      }
      function i(e, a) {
        try {
          (n = s[e](a)).value instanceof l ? Promise.resolve(n.value.v).then(m, d) : c(t[0][2], n);
        } catch (e) {
          c(t[0][3], e);
        }
        var n;
      }
      function m(e) {
        i("next", e);
      }
      function d(e) {
        i("throw", e);
      }
      function c(e, a) {
        e(a), t.shift(), t.length && i(t[0][0], t[0][1]);
      }
    },
    c = function (e) {
      var a, n;
      return a = {}, o("next"), o("throw", (function (e) {
        throw e;
      })), o("return"), a[Symbol.iterator] = function () {
        return this;
      }, a;
      function o(o, s) {
        a[o] = e[o] ? function (a) {
          return (n = !n) ? {
            value: l(e[o](a)),
            done: !1
          } : s ? s(a) : a;
        } : s;
      }
    };
  var T = function (e) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var a,
        n = e[Symbol.asyncIterator];
      return n ? n.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), a = {}, o("next"), o("throw"), o("return"), a[Symbol.asyncIterator] = function () {
        return this;
      }, a);
      function o(n) {
        a[n] = e[n] && function (a) {
          return new Promise((function (o, s) {
            (function (e, a, n, o) {
              Promise.resolve(o).then((function (a) {
                e({
                  value: a,
                  done: n
                });
              }), a);
            })(o, s, (a = e[n](a)).done, a.value);
          }));
        };
      }
    },
    _ = function (e) {
      return this instanceof _ ? (this.v = e, this) : new _(e);
    },
    p = function (e) {
      var a, n;
      return a = {}, o("next"), o("throw", (function (e) {
        throw e;
      })), o("return"), a[Symbol.iterator] = function () {
        return this;
      }, a;
      function o(o, s) {
        a[o] = e[o] ? function (a) {
          return (n = !n) ? {
            value: _(e[o](a)),
            done: !1
          } : s ? s(a) : a;
        } : s;
      }
    },
    k = function (e, a, n) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var o,
        s = n.apply(e, a || []),
        t = [];
      return o = {}, r("next"), r("throw"), r("return", (function (e) {
        return function (a) {
          return Promise.resolve(a).then(e, l);
        };
      })), o[Symbol.asyncIterator] = function () {
        return this;
      }, o;
      function r(e, a) {
        s[e] && (o[e] = function (a) {
          return new Promise((function (n, o) {
            t.push([e, a, n, o]) > 1 || i(e, a);
          }));
        }, a && (o[e] = a(o[e])));
      }
      function i(e, a) {
        try {
          (n = s[e](a)).value instanceof _ ? Promise.resolve(n.value.v).then(m, l) : d(t[0][2], n);
        } catch (e) {
          d(t[0][3], e);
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
        e(a), t.shift(), t.length && i(t[0][0], t[0][1]);
      }
    };
  function u(e, a) {
    return function (e, a) {
      const n = {};
      for (const [o, s] of Object.entries(e.methods)) {
        const t = a(Object.assign(Object.assign({}, s), {
          localName: o,
          service: e
        }));
        null != t && (n[o] = t);
      }
      return n;
    }(e, n => {
      switch (n.kind) {
        case t.MethodKind.Unary:
          return function (e, a, n) {
            return async function (o, s) {
              var t, r;
              const i = await e.unary(a, n, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, o, null == s ? void 0 : s.contextValues);
              return null === (t = null == s ? void 0 : s.onHeader) || void 0 === t || t.call(s, i.header), null === (r = null == s ? void 0 : s.onTrailer) || void 0 === r || r.call(s, i.trailer), i.message;
            };
          }(a, e, n);
        case t.MethodKind.ServerStreaming:
          return function (e, a, n) {
            return function (o, s) {
              return g(e.stream(a, n, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, function (e) {
                return d(this, arguments, (function* () {
                  yield l(yield* c(m(e)));
                }));
              }([o]), null == s ? void 0 : s.contextValues), s);
            };
          }(a, e, n);
        case t.MethodKind.ClientStreaming:
          return function (e, a, n) {
            return async function (o, t) {
              var r, m, l, d, c, _;
              const p = await e.stream(a, n, null == t ? void 0 : t.signal, null == t ? void 0 : t.timeoutMs, null == t ? void 0 : t.headers, o, null == t ? void 0 : t.contextValues);
              let k;
              null === (c = null == t ? void 0 : t.onHeader) || void 0 === c || c.call(t, p.header);
              let u = 0;
              try {
                for (var g, E = !0, v = T(p.message); !(r = (g = await v.next()).done); E = !0) {
                  d = g.value, E = !1;
                  k = d, u++;
                }
              } catch (e) {
                m = {
                  error: e
                };
              } finally {
                try {
                  E || r || !(l = v.return) || (await l.call(v));
                } finally {
                  if (m) throw m.error;
                }
              }
              if (!k) throw new i("protocol error: missing response message", s.Unimplemented);
              if (u > 1) throw new i("protocol error: received extra messages for client streaming method", s.Unimplemented);
              return null === (_ = null == t ? void 0 : t.onTrailer) || void 0 === _ || _.call(t, p.trailer), k;
            };
          }(a, e, n);
        case t.MethodKind.BiDiStreaming:
          return function (e, a, n) {
            return function (o, s) {
              return g(e.stream(a, n, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, o, null == s ? void 0 : s.contextValues), s);
            };
          }(a, e, n);
        default:
          return null;
      }
    });
  }
  function g(e, a) {
    const n = function () {
      return k(this, arguments, (function* () {
        var n, o;
        const s = yield _(e);
        null === (n = null == a ? void 0 : a.onHeader) || void 0 === n || n.call(a, s.header), yield _(yield* p(T(s.message))), null === (o = null == a ? void 0 : a.onTrailer) || void 0 === o || o.call(a, s.trailer);
      }));
    }()[Symbol.asyncIterator]();
    return {
      [Symbol.asyncIterator]: () => ({
        next: () => n.next()
      })
    };
  }
  function E(e, a) {
    if (!e) throw new Error(a);
  }
  function v(e) {
    if ("number" != typeof e) throw new Error("invalid int 32: " + typeof e);
    if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648) throw new Error("invalid int 32: " + e);
  }
  function N(e) {
    if ("number" != typeof e) throw new Error("invalid uint 32: " + typeof e);
    if (!Number.isInteger(e) || e > 4294967295 || e < 0) throw new Error("invalid uint 32: " + e);
  }
  function f(e) {
    if ("number" != typeof e) throw new Error("invalid float 32: " + typeof e);
    if (Number.isFinite(e) && (e > 34028234663852886e22 || e < -34028234663852886e22)) throw new Error("invalid float 32: " + e);
  }
  const y = Symbol("@bufbuild/protobuf/enum-type");
  function S(e) {
    const a = e[y];
    return E(a, "missing enum type on enum object"), a;
  }
  function R(e, a, n, o) {
    e[y] = I(a, n.map(a => ({
      no: a.no,
      name: a.name,
      localName: e[a.no]
    })), o);
  }
  function I(e, a, n) {
    const o = Object.create(null),
      s = Object.create(null),
      t = [];
    for (const e of a) {
      const a = A(e);
      t.push(a), o[e.name] = a, s[e.no] = a;
    }
    return {
      typeName: e,
      values: t,
      findName: e => o[e],
      findNumber: e => s[e]
    };
  }
  function O(e, a, n) {
    const o = {};
    for (const e of a) {
      const a = A(e);
      o[a.localName] = a.no, o[a.no] = a.localName;
    }
    return R(o, e, a, n), o;
  }
  function A(e) {
    return "localName" in e ? e : {
      ...e,
      localName: e.name
    };
  }
  class C {
    equals(e) {
      return this.getType().runtime.util.equals(this.getType(), this, e);
    }
    clone() {
      return this.getType().runtime.util.clone(this);
    }
    fromBinary(e, a) {
      const n = this.getType().runtime.bin,
        o = n.makeReadOptions(a);
      return n.readMessage(this, o.readerFactory(e), e.byteLength, o), this;
    }
    fromJson(e, a) {
      const n = this.getType(),
        o = n.runtime.json,
        s = o.makeReadOptions(a);
      return o.readMessage(n, e, s, this), this;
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
        o = n.writerFactory();
      return a.writeMessage(this, o, n), o.finish();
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
  function h() {
    let e = 0,
      a = 0;
    for (let n = 0; n < 28; n += 7) {
      let o = this.buf[this.pos++];
      if (e |= (127 & o) << n, !(128 & o)) return this.assertBounds(), [e, a];
    }
    let n = this.buf[this.pos++];
    if (e |= (15 & n) << 28, a = (112 & n) >> 4, !(128 & n)) return this.assertBounds(), [e, a];
    for (let n = 3; n <= 31; n += 7) {
      let o = this.buf[this.pos++];
      if (a |= (127 & o) << n, !(128 & o)) return this.assertBounds(), [e, a];
    }
    throw new Error("invalid varint");
  }
  function M(e, a, n) {
    for (let o = 0; o < 28; o += 7) {
      const s = e >>> o,
        t = !(s >>> 7 == 0 && 0 == a),
        r = 255 & (t ? 128 | s : s);
      if (n.push(r), !t) return;
    }
    const o = e >>> 28 & 15 | (7 & a) << 4,
      s = !!(a >> 3);
    if (n.push(255 & (s ? 128 | o : o)), s) {
      for (let e = 3; e < 31; e += 7) {
        const o = a >>> e,
          s = !(o >>> 7 == 0),
          t = 255 & (s ? 128 | o : o);
        if (n.push(t), !s) return;
      }
      n.push(a >>> 31 & 1);
    }
  }
  const P = 4294967296;
  function D(e) {
    const a = "-" === e[0];
    a && (e = e.slice(1));
    const n = 1e6;
    let o = 0,
      s = 0;
    function t(a, t) {
      const r = Number(e.slice(a, t));
      s *= n, o = o * n + r, o >= P && (s += o / P | 0, o %= P);
    }
    return t(-24, -18), t(-18, -12), t(-12, -6), t(-6), a ? L(o, s) : U(o, s);
  }
  function b(e, a) {
    if ({
      lo: e,
      hi: a
    } = function (e, a) {
      return {
        lo: e >>> 0,
        hi: a >>> 0
      };
    }(e, a), a <= 2097151) return String(P * a + e);
    const n = 16777215 & (e >>> 24 | a << 8),
      o = a >> 16 & 65535;
    let s = (16777215 & e) + 6777216 * n + 6710656 * o,
      t = n + 8147497 * o,
      r = 2 * o;
    const i = 1e7;
    return s >= i && (t += Math.floor(s / i), s %= i), t >= i && (r += Math.floor(t / i), t %= i), r.toString() + F(t) + F(s);
  }
  function U(e, a) {
    return {
      lo: 0 | e,
      hi: 0 | a
    };
  }
  function L(e, a) {
    return a = ~a, e ? e = 1 + ~e : a += 1, U(e, a);
  }
  const F = e => {
    const a = String(e);
    return "0000000".slice(a.length) + a;
  };
  function w(e, a) {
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
  const G = function () {
    const e = new DataView(new ArrayBuffer(8));
    if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
      const a = BigInt("-9223372036854775808"),
        n = BigInt("9223372036854775807"),
        o = BigInt("0"),
        s = BigInt("18446744073709551615");
      return {
        zero: BigInt(0),
        supported: !0,
        parse(e) {
          const o = "bigint" == typeof e ? e : BigInt(e);
          if (o > n || o < a) throw new Error(`int64 invalid: ${e}`);
          return o;
        },
        uParse(e) {
          const a = "bigint" == typeof e ? e : BigInt(e);
          if (a > s || a < o) throw new Error(`uint64 invalid: ${e}`);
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
    const a = e => E(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
      n = e => E(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
    return {
      zero: "0",
      supported: !1,
      parse: e => ("string" != typeof e && (e = e.toString()), a(e), e),
      uParse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
      enc: e => ("string" != typeof e && (e = e.toString()), a(e), D(e)),
      uEnc: e => ("string" != typeof e && (e = e.toString()), n(e), D(e)),
      dec: (e, a) => function (e, a) {
        let n = U(e, a);
        const o = 2147483648 & n.hi;
        o && (n = L(n.lo, n.hi));
        const s = b(n.lo, n.hi);
        return o ? "-" + s : s;
      }(e, a),
      uDec: (e, a) => b(e, a)
    };
  }();
  var x = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(x || {}),
    V = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(V || {});
  function q(e, a, n) {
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
        return 0 == a ? G.zero : "0";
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
  function J(e, a) {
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
  function K(e) {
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
  let W = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
    j = [];
  for (let e = 0; e < W.length; e++) j[W[e].charCodeAt(0)] = e;
  j["-".charCodeAt(0)] = W.indexOf("+"), j["_".charCodeAt(0)] = W.indexOf("/");
  const H = {
    dec(e) {
      let a = 3 * e.length / 4;
      "=" == e[e.length - 2] ? a -= 2 : "=" == e[e.length - 1] && (a -= 1);
      let n,
        o = new Uint8Array(a),
        s = 0,
        t = 0,
        r = 0;
      for (let a = 0; a < e.length; a++) {
        if (n = j[e.charCodeAt(a)], void 0 === n) switch (e[a]) {
          case "=":
            t = 0;
          case "\n":
          case "\r":
          case "\t":
          case " ":
            continue;
          default:
            throw Error("invalid base64 string.");
        }
        switch (t) {
          case 0:
            r = n, t = 1;
            break;
          case 1:
            o[s++] = r << 2 | (48 & n) >> 4, r = n, t = 2;
            break;
          case 2:
            o[s++] = (15 & r) << 4 | (60 & n) >> 2, r = n, t = 3;
            break;
          case 3:
            o[s++] = (3 & r) << 6 | n, t = 0;
        }
      }
      if (1 == t) throw Error("invalid base64 string.");
      return o.subarray(0, s);
    },
    enc(e) {
      let a,
        n = "",
        o = 0,
        s = 0;
      for (let t = 0; t < e.length; t++) switch (a = e[t], o) {
        case 0:
          n += W[a >> 2], s = (3 & a) << 4, o = 1;
          break;
        case 1:
          n += W[s | a >> 4], s = (15 & a) << 2, o = 2;
          break;
        case 2:
          n += W[s | a >> 6], n += W[63 & a], o = 0;
      }
      return o && (n += W[s], n += "=", 1 == o && (n += "=")), n;
    }
  };
  function X(e, a, n) {
    z(a, e);
    const o = a.runtime.bin.makeReadOptions(n),
      s = function (e, a) {
        if (!a.repeated && ("enum" == a.kind || "scalar" == a.kind)) {
          for (let n = e.length - 1; n >= 0; --n) if (e[n].no == a.no) return [e[n]];
          return [];
        }
        return e.filter(e => e.no === a.no);
      }(e.getType().runtime.bin.listUnknownFields(e), a.field),
      [t, r] = K(a);
    for (const e of s) a.runtime.bin.readField(t, o.readerFactory(e.data), a.field, e.wireType, o);
    return r();
  }
  function $(e, a, n, o) {
    z(a, e);
    const s = a.runtime.bin.makeReadOptions(o),
      t = a.runtime.bin.makeWriteOptions(o);
    if (Q(e, a)) {
      const n = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != a.field.no);
      e.getType().runtime.bin.discardUnknownFields(e);
      for (const a of n) e.getType().runtime.bin.onUnknownField(e, a.no, a.wireType, a.data);
    }
    const r = t.writerFactory();
    let i = a.field;
    i.opt || i.repeated || "enum" != i.kind && "scalar" != i.kind || (i = {
      ...a.field,
      opt: !0
    }), a.runtime.bin.writeField(i, n, r, t);
    const m = s.readerFactory(r.finish());
    for (; m.pos < m.len;) {
      const [a, n] = m.tag(),
        o = m.skip(n, a);
      e.getType().runtime.bin.onUnknownField(e, a, n, o);
    }
  }
  function Q(e, a) {
    const n = e.getType();
    return a.extendee.typeName === n.typeName && !!n.runtime.bin.listUnknownFields(e).find(e => e.no == a.field.no);
  }
  function z(e, a) {
    E(e.extendee.typeName == a.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
  }
  function Z(e, a) {
    const n = e.localName;
    if (e.repeated) return a[n].length > 0;
    if (e.oneof) return a[e.oneof.localName].case === n;
    switch (e.kind) {
      case "enum":
      case "scalar":
        return e.opt || e.req ? void 0 !== a[n] : "enum" == e.kind ? a[n] !== e.T.values[0].no : !J(e.T, a[n]);
      case "message":
        return void 0 !== a[n];
      case "map":
        return Object.keys(a[n]).length > 0;
    }
  }
  function ee(e, a) {
    const n = e.localName,
      o = !e.opt && !e.req;
    if (e.repeated) a[n] = [];else if (e.oneof) a[e.oneof.localName] = {
      case: void 0
    };else switch (e.kind) {
      case "map":
        a[n] = {};
        break;
      case "enum":
        a[n] = o ? e.T.values[0].no : void 0;
        break;
      case "scalar":
        a[n] = o ? Y(e.T, e.L) : void 0;
        break;
      case "message":
        a[n] = void 0;
    }
  }
  function ae(e, a) {
    if (null === e || "object" != typeof e) return !1;
    if (!Object.getOwnPropertyNames(C.prototype).every(a => a in e && "function" == typeof e[a])) return !1;
    const n = e.getType();
    return null !== n && "function" == typeof n && "typeName" in n && "string" == typeof n.typeName && (void 0 === a || n.typeName == a.typeName);
  }
  function ne(e, a) {
    const n = ae(a);
    return n || e.fieldWrapper ? n || !e.fieldWrapper ? a : e.fieldWrapper.wrapField(a) : new e(a);
  }
  x.DOUBLE, x.FLOAT, x.INT64, x.UINT64, x.INT32, x.UINT32, x.BOOL, x.STRING, x.BYTES;
  const oe = {
      ignoreUnknownFields: !1
    },
    se = {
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
  function re(e) {
    return e ? {
      ...se,
      ...e
    } : se;
  }
  const ie = Symbol(),
    me = Symbol();
  function le(e) {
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
  function de(e, a, n, o, s) {
    let t = n.localName;
    if (n.repeated) {
      if (E("map" != n.kind), null === a) return;
      if (!Array.isArray(a)) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${le(a)}`);
      const r = e[t];
      for (const e of a) {
        if (null === e) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${le(e)}`);
        switch (n.kind) {
          case "message":
            r.push(n.T.fromJson(e, o));
            break;
          case "enum":
            const a = _e(n.T, e, o.ignoreUnknownFields, !0);
            a !== me && r.push(a);
            break;
          case "scalar":
            try {
              r.push(Te(n.T, e, n.L, !0));
            } catch (a) {
              let o = `cannot decode field ${s.typeName}.${n.name} from JSON: ${le(e)}`;
              throw a instanceof Error && a.message.length > 0 && (o += `: ${a.message}`), new Error(o);
            }
        }
      }
    } else if ("map" == n.kind) {
      if (null === a) return;
      if ("object" != typeof a || Array.isArray(a)) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${le(a)}`);
      const r = e[t];
      for (const [e, t] of Object.entries(a)) {
        if (null === t) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: map value null`);
        let i;
        try {
          i = ce(n.K, e);
        } catch (e) {
          let o = `cannot decode map key for field ${s.typeName}.${n.name} from JSON: ${le(a)}`;
          throw e instanceof Error && e.message.length > 0 && (o += `: ${e.message}`), new Error(o);
        }
        switch (n.V.kind) {
          case "message":
            r[i] = n.V.T.fromJson(t, o);
            break;
          case "enum":
            const e = _e(n.V.T, t, o.ignoreUnknownFields, !0);
            e !== me && (r[i] = e);
            break;
          case "scalar":
            try {
              r[i] = Te(n.V.T, t, V.BIGINT, !0);
            } catch (e) {
              let o = `cannot decode map value for field ${s.typeName}.${n.name} from JSON: ${le(a)}`;
              throw e instanceof Error && e.message.length > 0 && (o += `: ${e.message}`), new Error(o);
            }
        }
      }
    } else switch (n.oneof && (e = e[n.oneof.localName] = {
      case: t
    }, t = "value"), n.kind) {
      case "message":
        const r = n.T;
        if (null === a && "google.protobuf.Value" != r.typeName) return;
        let i = e[t];
        ae(i) ? i.fromJson(a, o) : (e[t] = i = r.fromJson(a, o), r.fieldWrapper && !n.oneof && (e[t] = r.fieldWrapper.unwrapField(i)));
        break;
      case "enum":
        const m = _e(n.T, a, o.ignoreUnknownFields, !1);
        switch (m) {
          case ie:
            ee(n, e);
            break;
          case me:
            break;
          default:
            e[t] = m;
        }
        break;
      case "scalar":
        try {
          const o = Te(n.T, a, n.L, !1);
          if (o === ie) ee(n, e);else e[t] = o;
        } catch (e) {
          let o = `cannot decode field ${s.typeName}.${n.name} from JSON: ${le(a)}`;
          throw e instanceof Error && e.message.length > 0 && (o += `: ${e.message}`), new Error(o);
        }
    }
  }
  function ce(e, a) {
    if (e === x.BOOL) switch (a) {
      case "true":
        a = !0;
        break;
      case "false":
        a = !1;
    }
    return Te(e, a, V.BIGINT, !0).toString();
  }
  function Te(e, a, n, o) {
    if (null === a) return o ? Y(e, n) : ie;
    switch (e) {
      case x.DOUBLE:
      case x.FLOAT:
        if ("NaN" === a) return Number.NaN;
        if ("Infinity" === a) return Number.POSITIVE_INFINITY;
        if ("-Infinity" === a) return Number.NEGATIVE_INFINITY;
        if ("" === a) break;
        if ("string" == typeof a && a.trim().length !== a.length) break;
        if ("string" != typeof a && "number" != typeof a) break;
        const o = Number(a);
        if (Number.isNaN(o)) break;
        if (!Number.isFinite(o)) break;
        return e == x.FLOAT && f(o), o;
      case x.INT32:
      case x.FIXED32:
      case x.SFIXED32:
      case x.SINT32:
      case x.UINT32:
        let s;
        if ("number" == typeof a ? s = a : "string" == typeof a && a.length > 0 && a.trim().length === a.length && (s = Number(a)), void 0 === s) break;
        return e == x.UINT32 || e == x.FIXED32 ? N(s) : v(s), s;
      case x.INT64:
      case x.SFIXED64:
      case x.SINT64:
        if ("number" != typeof a && "string" != typeof a) break;
        const t = G.parse(a);
        return n ? t.toString() : t;
      case x.FIXED64:
      case x.UINT64:
        if ("number" != typeof a && "string" != typeof a) break;
        const r = G.uParse(a);
        return n ? r.toString() : r;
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
        return H.dec(a);
    }
    throw new Error();
  }
  function _e(e, a, n, o) {
    if (null === a) return "google.protobuf.NullValue" == e.typeName ? 0 : o ? e.values[0].no : ie;
    switch (typeof a) {
      case "number":
        if (Number.isInteger(a)) return a;
        break;
      case "string":
        const o = e.findName(a);
        if (void 0 !== o) return o.no;
        if (n) return me;
    }
    throw new Error(`cannot decode enum ${e.typeName} from JSON: ${le(a)}`);
  }
  function pe(e) {
    return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
  }
  function ke(e, a, n) {
    if ("map" == e.kind) {
      E("object" == typeof a && null != a);
      const o = {},
        s = Object.entries(a);
      switch (e.V.kind) {
        case "scalar":
          for (const [a, n] of s) o[a.toString()] = ge(e.V.T, n);
          break;
        case "message":
          for (const [e, a] of s) o[e.toString()] = a.toJson(n);
          break;
        case "enum":
          const a = e.V.T;
          for (const [e, t] of s) o[e.toString()] = ue(a, t, n.enumAsInteger);
      }
      return n.emitDefaultValues || s.length > 0 ? o : void 0;
    }
    if (e.repeated) {
      E(Array.isArray(a));
      const o = [];
      switch (e.kind) {
        case "scalar":
          for (let n = 0; n < a.length; n++) o.push(ge(e.T, a[n]));
          break;
        case "enum":
          for (let s = 0; s < a.length; s++) o.push(ue(e.T, a[s], n.enumAsInteger));
          break;
        case "message":
          for (let e = 0; e < a.length; e++) o.push(a[e].toJson(n));
      }
      return n.emitDefaultValues || o.length > 0 ? o : void 0;
    }
    switch (e.kind) {
      case "scalar":
        return ge(e.T, a);
      case "enum":
        return ue(e.T, a, n.enumAsInteger);
      case "message":
        return ne(e.T, a).toJson(n);
    }
  }
  function ue(e, a, n) {
    if (E("number" == typeof a), "google.protobuf.NullValue" == e.typeName) return null;
    if (n) return a;
    const o = e.findNumber(a);
    return o?.name ?? a;
  }
  function ge(e, a) {
    switch (e) {
      case x.INT32:
      case x.SFIXED32:
      case x.SINT32:
      case x.FIXED32:
      case x.UINT32:
        return E("number" == typeof a), a;
      case x.FLOAT:
      case x.DOUBLE:
        return E("number" == typeof a), Number.isNaN(a) ? "NaN" : a === Number.POSITIVE_INFINITY ? "Infinity" : a === Number.NEGATIVE_INFINITY ? "-Infinity" : a;
      case x.STRING:
        return E("string" == typeof a), a;
      case x.BOOL:
        return E("boolean" == typeof a), a;
      case x.UINT64:
      case x.FIXED64:
      case x.INT64:
      case x.SFIXED64:
      case x.SINT64:
        return E("bigint" == typeof a || "string" == typeof a || "number" == typeof a), a.toString();
      case x.BYTES:
        return E(a instanceof Uint8Array), H.enc(a);
    }
  }
  var Ee = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(Ee || {});