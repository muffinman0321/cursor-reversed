function Je(e) {
    return {
      async unary(n, a, s, o, t, r, i) {
        const m = Le(a, e.binaryOptions, e.jsonOptions, e);
        return o = void 0 === o ? e.defaultTimeoutMs : o <= 0 ? void 0 : o, await function (e) {
          const n = Pe(e.next, e.interceptors),
            [a, s, o] = Fe(e);
          return n(Object.assign(Object.assign({}, e.req), {
            message: Ae(e.req.method.I, e.req.message),
            signal: a
          })).then(e => (o(), e), s);
        }({
          interceptors: e.interceptors,
          signal: s,
          timeoutMs: o,
          req: {
            stream: !1,
            service: n,
            method: a,
            url: De(e.baseUrl, n, a),
            init: {},
            header: oe(a.kind, e.useBinaryFormat, o, t, e.acceptCompression, e.sendCompression, !0),
            contextValues: null != i ? i : Ge(),
            message: r
          },
          next: async s => {
            var o;
            let t = m.getI(e.useBinaryFormat).serialize(s.message);
            e.sendCompression && t.byteLength > e.compressMinBytes ? (t = await e.sendCompression.compress(t), s.header.set(Z, e.sendCompression.name)) : s.header.delete(Z);
            let r;
            !0 === e.useHttpGet && a.idempotency === $.MethodIdempotency.NoSideEffects ? s = pe(s, t, e.useBinaryFormat) : (r = be([t]), 0 === t.length && s.header.set("Content-Length", "0"));
            const i = await e.httpClient({
                url: s.url,
                method: null !== (o = s.init.method) && void 0 !== o ? o : "POST",
                header: s.header,
                signal: s.signal,
                body: r
              }),
              {
                compression: l,
                isUnaryError: d,
                unaryError: c
              } = re(a.kind, e.acceptCompression, e.useBinaryFormat, i.status, i.header),
              [T, p] = function (e) {
                const n = new Headers(),
                  a = new Headers();
                return e.forEach((e, s) => {
                  s.toLowerCase().startsWith("trailer-") ? a.append(s.substring(8), e) : n.append(s, e);
                }), [n, a];
              }(i.header);
            let u = await function (e, ...n) {
              const [a, s, o] = function (e) {
                let n;
                "function" != typeof e[e.length - 1] && (n = e.pop());
                const a = e.pop();
                return [e, a, n];
              }(n);
              let t,
                r = e;
              return !0 === (null == o ? void 0 : o.propagateDownStreamError) && (r = t = Me(r)), r = Ne(r, ...a, {
                propagateDownStreamError: !1
              }), s(r).catch(e => t ? t.abort(e).then(() => Promise.reject(e)) : Promise.reject(e));
            }(i.body, (_ = e.readMaxBytes, k = i.header.get(Q), async function (e) {
              return await Oe(e, _, k);
            }), {
              propagateDownStreamError: !1
            });
            var _, k;
            if (l && (u = await l.decompress(u, e.readMaxBytes)), d) throw function (e, n, a) {
              let s;
              try {
                s = JSON.parse(new TextDecoder().decode(e));
              } catch (e) {
                throw a;
              }
              return me(s, n, a);
            }(u, de(T, p), c);
            return {
              stream: !1,
              service: n,
              method: a,
              header: T,
              message: m.getO(e.useBinaryFormat).parse(u),
              trailer: p
            };
          }
        });
      },
      async stream(n, a, s, o, t, r, i) {
        const m = Le(a, e.binaryOptions, e.jsonOptions, e),
          l = ce(e.jsonOptions);
        return o = void 0 === o ? e.defaultTimeoutMs : o <= 0 ? void 0 : o, function (e) {
          const n = Pe(e.next, e.interceptors),
            [a, s, o] = Fe(e),
            t = Object.assign(Object.assign({}, e.req), {
              message: we(e.req.method.I, e.req.message),
              signal: a
            });
          let r = !1;
          return a.addEventListener("abort", (function () {
            var n, a;
            const s = e.req.message[Symbol.asyncIterator]();
            r || null === (n = s.throw) || void 0 === n || n.call(s, this.reason).catch(() => {}), null === (a = s.return) || void 0 === a || a.call(s).catch(() => {});
          })), n(t).then(e => Object.assign(Object.assign({}, e), {
            message: {
              [Symbol.asyncIterator]() {
                const n = e.message[Symbol.asyncIterator]();
                return {
                  next: () => n.next().then(e => (1 == e.done && (r = !0, o()), e), s)
                };
              }
            }
          }), s);
        }({
          interceptors: e.interceptors,
          signal: s,
          timeoutMs: o,
          req: {
            stream: !0,
            service: n,
            method: a,
            url: De(e.baseUrl, n, a),
            init: {
              method: "POST",
              redirect: "error",
              mode: "cors"
            },
            header: oe(a.kind, e.useBinaryFormat, o, t, e.acceptCompression, e.sendCompression, !0),
            contextValues: null != i ? i : Ge(),
            message: r
          },
          next: async n => {
            const s = await e.httpClient({
                url: n.url,
                method: "POST",
                header: n.header,
                signal: n.signal,
                body: Ne(n.message, Se(m.getI(e.useBinaryFormat)), Re(e.sendCompression, e.compressMinBytes), (function (e) {
                  return he(this, arguments, (function* () {
                    var n, a, s, o;
                    try {
                      for (var t, r = !0, i = Ee(e); !(n = (t = yield ve(i.next())).done); r = !0) {
                        o = t.value, r = !1;
                        const {
                          flags: e,
                          data: n
                        } = o;
                        yield yield ve(fe(e, n));
                      }
                    } catch (e) {
                      a = {
                        error: e
                      };
                    } finally {
                      try {
                        r || n || !(s = i.return) || (yield ve(s.call(i)));
                      } finally {
                        if (a) throw a.error;
                      }
                    }
                  }));
                }), {
                  propagateDownStreamError: !0
                })
              }),
              {
                compression: o
              } = re(a.kind, e.acceptCompression, e.useBinaryFormat, s.status, s.header),
              t = Object.assign(Object.assign({}, n), {
                header: s.header,
                trailer: new Headers(),
                message: Ne(s.body, (r = e.readMaxBytes, function (e) {
                  return he(this, arguments, (function* () {
                    var n, a, s, o;
                    const t = ue(r);
                    try {
                      for (var i, m = !0, l = Ee(e); !(n = (i = yield ve(l.next())).done); m = !0) {
                        o = i.value, m = !1;
                        const e = o;
                        for (const n of t.decode(e)) yield yield ve(n);
                      }
                    } catch (e) {
                      a = {
                        error: e
                      };
                    } finally {
                      try {
                        m || n || !(s = l.return) || (yield ve(s.call(l)));
                      } finally {
                        if (a) throw a.error;
                      }
                    }
                    if (t.byteLength > 0) throw new _("protocol error: incomplete envelope", T.InvalidArgument);
                  }));
                }), Ce(null != o ? o : null, e.readMaxBytes), Ie(m.getO(e.useBinaryFormat), 2, l), (function (e) {
                  return Ve(this, arguments, (function* () {
                    var n, a, o, r;
                    let i = !1;
                    try {
                      for (var m, l = !0, d = qe(e); !(n = (m = yield Ye(d.next())).done); l = !0) {
                        r = m.value, l = !1;
                        const e = r;
                        if (e.end) {
                          if (i) throw new _("protocol error: received extra EndStreamResponse", T.InvalidArgument);
                          if (i = !0, e.value.error) {
                            const n = e.value.error;
                            throw s.header.forEach((e, a) => {
                              n.metadata.append(a, e);
                            }), n;
                          }
                          e.value.metadata.forEach((e, n) => t.trailer.set(n, e));
                        } else {
                          if (i) throw new _("protocol error: received extra message after EndStreamResponse", T.InvalidArgument);
                          yield yield Ye(e.value);
                        }
                      }
                    } catch (e) {
                      a = {
                        error: e
                      };
                    } finally {
                      try {
                        l || n || !(o = d.return) || (yield Ye(o.call(d)));
                      } finally {
                        if (a) throw a.error;
                      }
                    }
                    if (!i) throw new _("protocol error: missing EndStreamResponse", T.InvalidArgument);
                  }));
                }), {
                  propagateDownStreamError: !0
                })
              });
            var r;
            return t;
          }
        });
      }
    };
  }
  var Ke = function (e) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var n,
        a = e[Symbol.asyncIterator];
      return a ? a.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), n = {}, s("next"), s("throw"), s("return"), n[Symbol.asyncIterator] = function () {
        return this;
      }, n);
      function s(a) {
        n[a] = e[a] && function (n) {
          return new Promise((function (s, o) {
            (function (e, n, a, s) {
              Promise.resolve(s).then((function (n) {
                e({
                  value: n,
                  done: a
                });
              }), n);
            })(s, o, (n = e[a](n)).done, n.value);
          }));
        };
      }
    },
    je = function (e) {
      return this instanceof je ? (this.v = e, this) : new je(e);
    },
    He = function (e) {
      var n, a;
      return n = {}, s("next"), s("throw", (function (e) {
        throw e;
      })), s("return"), n[Symbol.iterator] = function () {
        return this;
      }, n;
      function s(s, o) {
        n[s] = e[s] ? function (n) {
          return (a = !a) ? {
            value: je(e[s](n)),
            done: !1
          } : o ? o(n) : n;
        } : o;
      }
    },
    We = function (e, n, a) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var s,
        o = a.apply(e, n || []),
        t = [];
      return s = {}, r("next"), r("throw"), r("return", (function (e) {
        return function (n) {
          return Promise.resolve(n).then(e, l);
        };
      })), s[Symbol.asyncIterator] = function () {
        return this;
      }, s;
      function r(e, n) {
        o[e] && (s[e] = function (n) {
          return new Promise((function (a, s) {
            t.push([e, n, a, s]) > 1 || i(e, n);
          }));
        }, n && (s[e] = n(s[e])));
      }
      function i(e, n) {
        try {
          (a = o[e](n)).value instanceof je ? Promise.resolve(a.value.v).then(m, l) : d(t[0][2], a);
        } catch (e) {
          d(t[0][3], e);
        }
        var a;
      }
      function m(e) {
        i("next", e);
      }
      function l(e) {
        i("throw", e);
      }
      function d(e, n) {
        e(n), t.shift(), t.length && i(t[0][0], t[0][1]);
      }
    };
  function Xe(e, n) {
    return function (e, n) {
      const a = {};
      for (const [s, o] of Object.entries(e.methods)) {
        const t = n(Object.assign(Object.assign({}, o), {
          localName: s,
          service: e
        }));
        null != t && (a[s] = t);
      }
      return a;
    }(e, a => {
      switch (a.kind) {
        case $.MethodKind.Unary:
          return function (e, n, a) {
            return async function (s, o) {
              var t, r;
              const i = await e.unary(n, a, null == o ? void 0 : o.signal, null == o ? void 0 : o.timeoutMs, null == o ? void 0 : o.headers, s, null == o ? void 0 : o.contextValues);
              return null === (t = null == o ? void 0 : o.onHeader) || void 0 === t || t.call(o, i.header), null === (r = null == o ? void 0 : o.onTrailer) || void 0 === r || r.call(o, i.trailer), i.message;
            };
          }(n, e, a);
        case $.MethodKind.ServerStreaming:
          return function (e, n, a) {
            return function (s, o) {
              return ze(e.stream(n, a, null == o ? void 0 : o.signal, null == o ? void 0 : o.timeoutMs, null == o ? void 0 : o.headers, be([s]), null == o ? void 0 : o.contextValues), o);
            };
          }(n, e, a);
        case $.MethodKind.ClientStreaming:
          return function (e, n, a) {
            return async function (s, o) {
              var t, r, i, m, l, d;
              const c = await e.stream(n, a, null == o ? void 0 : o.signal, null == o ? void 0 : o.timeoutMs, null == o ? void 0 : o.headers, s, null == o ? void 0 : o.contextValues);
              let p;
              null === (l = null == o ? void 0 : o.onHeader) || void 0 === l || l.call(o, c.header);
              let u = 0;
              try {
                for (var k, g = !0, f = Ke(c.message); !(t = (k = await f.next()).done); g = !0) {
                  m = k.value, g = !1;
                  p = m, u++;
                }
              } catch (e) {
                r = {
                  error: e
                };
              } finally {
                try {
                  g || t || !(i = f.return) || (await i.call(f));
                } finally {
                  if (r) throw r.error;
                }
              }
              if (!p) throw new _("protocol error: missing response message", T.Unimplemented);
              if (u > 1) throw new _("protocol error: received extra messages for client streaming method", T.Unimplemented);
              return null === (d = null == o ? void 0 : o.onTrailer) || void 0 === d || d.call(o, c.trailer), p;
            };
          }(n, e, a);
        case $.MethodKind.BiDiStreaming:
          return function (e, n, a) {
            return function (s, o) {
              return ze(e.stream(n, a, null == o ? void 0 : o.signal, null == o ? void 0 : o.timeoutMs, null == o ? void 0 : o.headers, s, null == o ? void 0 : o.contextValues), o);
            };
          }(n, e, a);
        default:
          return null;
      }
    });
  }
  function $e(e, n) {
    return Xe(e, n);
  }
  function ze(e, n) {
    const a = function () {
      return We(this, arguments, (function* () {
        var a, s;
        const o = yield je(e);
        null === (a = null == n ? void 0 : n.onHeader) || void 0 === a || a.call(n, o.header), yield je(yield* He(Ke(o.message))), null === (s = null == n ? void 0 : n.onTrailer) || void 0 === s || s.call(n, o.trailer);
      }));
    }()[Symbol.asyncIterator]();
    return {
      [Symbol.asyncIterator]: () => ({
        next: () => a.next()
      })
    };
  }
  function Qe(e, n) {
    if (!e) throw new Error(n);
  }
  function Ze(e) {
    if ("number" != typeof e) throw new Error("invalid int 32: " + typeof e);
    if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648) throw new Error("invalid int 32: " + e);
  }
  function en(e) {
    if ("number" != typeof e) throw new Error("invalid uint 32: " + typeof e);
    if (!Number.isInteger(e) || e > 4294967295 || e < 0) throw new Error("invalid uint 32: " + e);
  }
  function nn(e) {
    if ("number" != typeof e) throw new Error("invalid float 32: " + typeof e);
    if (Number.isFinite(e) && (e > 34028234663852886e22 || e < -34028234663852886e22)) throw new Error("invalid float 32: " + e);
  }
  const an = Symbol("@bufbuild/protobuf/enum-type");
  function sn(e) {
    const n = e[an];
    return Qe(n, "missing enum type on enum object"), n;
  }
  function on(e, n, a, s) {
    e[an] = tn(n, a.map(n => ({
      no: n.no,
      name: n.name,
      localName: e[n.no]
    })), s);
  }
  function tn(e, n, a) {
    const s = Object.create(null),
      o = Object.create(null),
      t = [];
    for (const e of n) {
      const n = mn(e);
      t.push(n), s[e.name] = n, o[e.no] = n;
    }
    return {
      typeName: e,
      values: t,
      findName: e => s[e],
      findNumber: e => o[e]
    };
  }
  function rn(e, n, a) {
    const s = {};
    for (const e of n) {
      const n = mn(e);
      s[n.localName] = n.no, s[n.no] = n.localName;
    }
    return on(s, e, n, a), s;
  }
  function mn(e) {
    return "localName" in e ? e : {
      ...e,
      localName: e.name
    };
  }
  class ln {
    equals(e) {
      return this.getType().runtime.util.equals(this.getType(), this, e);
    }
    clone() {
      return this.getType().runtime.util.clone(this);
    }
    fromBinary(e, n) {
      const a = this.getType().runtime.bin,
        s = a.makeReadOptions(n);
      return a.readMessage(this, s.readerFactory(e), e.byteLength, s), this;
    }
    fromJson(e, n) {
      const a = this.getType(),
        s = a.runtime.json,
        o = s.makeReadOptions(n);
      return s.readMessage(a, e, o, this), this;
    }
    fromJsonString(e, n) {
      let a;
      try {
        a = JSON.parse(e);
      } catch (e) {
        throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
      }
      return this.fromJson(a, n);
    }
    toBinary(e) {
      const n = this.getType().runtime.bin,
        a = n.makeWriteOptions(e),
        s = a.writerFactory();
      return n.writeMessage(this, s, a), s.finish();
    }
    toJson(e) {
      const n = this.getType().runtime.json,
        a = n.makeWriteOptions(e);
      return n.writeMessage(this, a);
    }
    toJsonString(e) {
      const n = this.toJson(e);
      return JSON.stringify(n, null, e?.prettySpaces ?? 0);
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
  function dn() {
    let e = 0,
      n = 0;
    for (let a = 0; a < 28; a += 7) {
      let s = this.buf[this.pos++];
      if (e |= (127 & s) << a, !(128 & s)) return this.assertBounds(), [e, n];
    }
    let a = this.buf[this.pos++];
    if (e |= (15 & a) << 28, n = (112 & a) >> 4, !(128 & a)) return this.assertBounds(), [e, n];
    for (let a = 3; a <= 31; a += 7) {
      let s = this.buf[this.pos++];
      if (n |= (127 & s) << a, !(128 & s)) return this.assertBounds(), [e, n];
    }
    throw new Error("invalid varint");
  }
  function cn(e, n, a) {
    for (let s = 0; s < 28; s += 7) {
      const o = e >>> s,
        t = !(o >>> 7 == 0 && 0 == n),
        r = 255 & (t ? 128 | o : o);
      if (a.push(r), !t) return;
    }
    const s = e >>> 28 & 15 | (7 & n) << 4,
      o = !!(n >> 3);
    if (a.push(255 & (o ? 128 | s : s)), o) {
      for (let e = 3; e < 31; e += 7) {
        const s = n >>> e,
          o = !(s >>> 7 == 0),
          t = 255 & (o ? 128 | s : s);
        if (a.push(t), !o) return;
      }
      a.push(n >>> 31 & 1);
    }
  }
  const Tn = 4294967296;
  function pn(e) {
    const n = "-" === e[0];
    n && (e = e.slice(1));
    const a = 1e6;
    let s = 0,
      o = 0;
    function t(n, t) {
      const r = Number(e.slice(n, t));
      o *= a, s = s * a + r, s >= Tn && (o += s / Tn | 0, s %= Tn);
    }
    return t(-24, -18), t(-18, -12), t(-12, -6), t(-6), n ? kn(s, o) : _n(s, o);
  }
  function un(e, n) {
    if ({
      lo: e,
      hi: n
    } = function (e, n) {
      return {
        lo: e >>> 0,
        hi: n >>> 0
      };
    }(e, n), n <= 2097151) return String(Tn * n + e);
    const a = 16777215 & (e >>> 24 | n << 8),
      s = n >> 16 & 65535;
    let o = (16777215 & e) + 6777216 * a + 6710656 * s,
      t = a + 8147497 * s,
      r = 2 * s;
    const i = 1e7;
    return o >= i && (t += Math.floor(o / i), o %= i), t >= i && (r += Math.floor(t / i), t %= i), r.toString() + gn(t) + gn(o);
  }
  function _n(e, n) {
    return {
      lo: 0 | e,
      hi: 0 | n
    };
  }
  function kn(e, n) {
    return n = ~n, e ? e = 1 + ~e : n += 1, _n(e, n);
  }
  const gn = e => {
    const n = String(e);
    return "0000000".slice(n.length) + n;
  };
  function fn(e, n) {
    if (e >= 0) {
      for (; e > 127;) n.push(127 & e | 128), e >>>= 7;
      n.push(e);
    } else {
      for (let a = 0; a < 9; a++) n.push(127 & e | 128), e >>= 7;
      n.push(1);
    }
  }
  function En() {
    let e = this.buf[this.pos++],
      n = 127 & e;
    if (!(128 & e)) return this.assertBounds(), n;
    if (e = this.buf[this.pos++], n |= (127 & e) << 7, !(128 & e)) return this.assertBounds(), n;
    if (e = this.buf[this.pos++], n |= (127 & e) << 14, !(128 & e)) return this.assertBounds(), n;
    if (e = this.buf[this.pos++], n |= (127 & e) << 21, !(128 & e)) return this.assertBounds(), n;
    e = this.buf[this.pos++], n |= (15 & e) << 28;
    for (let n = 5; 128 & e && n < 10; n++) e = this.buf[this.pos++];
    if (128 & e) throw new Error("invalid varint");
    return this.assertBounds(), n >>> 0;
  }
  const vn = function () {
    const e = new DataView(new ArrayBuffer(8));
    if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
      const n = BigInt("-9223372036854775808"),
        a = BigInt("9223372036854775807"),
        s = BigInt("0"),
        o = BigInt("18446744073709551615");
      return {
        zero: BigInt(0),
        supported: !0,
        parse(e) {
          const s = "bigint" == typeof e ? e : BigInt(e);
          if (s > a || s < n) throw new Error(`int64 invalid: ${e}`);
          return s;
        },
        uParse(e) {
          const n = "bigint" == typeof e ? e : BigInt(e);
          if (n > o || n < s) throw new Error(`uint64 invalid: ${e}`);
          return n;
        },
        enc(n) {
          return e.setBigInt64(0, this.parse(n), !0), {
            lo: e.getInt32(0, !0),
            hi: e.getInt32(4, !0)
          };
        },
        uEnc(n) {
          return e.setBigInt64(0, this.uParse(n), !0), {
            lo: e.getInt32(0, !0),
            hi: e.getInt32(4, !0)
          };
        },
        dec: (n, a) => (e.setInt32(0, n, !0), e.setInt32(4, a, !0), e.getBigInt64(0, !0)),
        uDec: (n, a) => (e.setInt32(0, n, !0), e.setInt32(4, a, !0), e.getBigUint64(0, !0))
      };
    }
    const n = e => Qe(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
      a = e => Qe(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
    return {
      zero: "0",
      supported: !1,
      parse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
      uParse: e => ("string" != typeof e && (e = e.toString()), a(e), e),
      enc: e => ("string" != typeof e && (e = e.toString()), n(e), pn(e)),
      uEnc: e => ("string" != typeof e && (e = e.toString()), a(e), pn(e)),
      dec: (e, n) => function (e, n) {
        let a = _n(e, n);
        const s = 2147483648 & a.hi;
        s && (a = kn(a.lo, a.hi));
        const o = un(a.lo, a.hi);
        return s ? "-" + o : o;
      }(e, n),
      uDec: (e, n) => un(e, n)
    };
  }();
  var hn = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(hn || {}),
    yn = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(yn || {});
  function Nn(e, n, a) {
    if (n === a) return !0;
    if (e == hn.BYTES) {
      if (!(n instanceof Uint8Array && a instanceof Uint8Array)) return !1;
      if (n.length !== a.length) return !1;
      for (let e = 0; e < n.length; e++) if (n[e] !== a[e]) return !1;
      return !0;
    }
    switch (e) {
      case hn.UINT64:
      case hn.FIXED64:
      case hn.INT64:
      case hn.SFIXED64:
      case hn.SINT64:
        return n == a;
    }
    return !1;
  }
  function Sn(e, n) {
    switch (e) {
      case hn.BOOL:
        return !1;
      case hn.UINT64:
      case hn.FIXED64:
      case hn.INT64:
      case hn.SFIXED64:
      case hn.SINT64:
        return 0 == n ? vn.zero : "0";
      case hn.DOUBLE:
      case hn.FLOAT:
        return 0;
      case hn.BYTES:
        return new Uint8Array(0);
      case hn.STRING:
        return "";
      default:
        return 0;
    }
  }
  function In(e, n) {
    switch (e) {
      case hn.BOOL:
        return !1 === n;
      case hn.STRING:
        return "" === n;
      case hn.BYTES:
        return n instanceof Uint8Array && !n.byteLength;
      default:
        return 0 == n;
    }
  }
  function Rn(e) {
    const n = e.field.localName,
      a = Object.create(null);
    return a[n] = function (e) {
      const n = e.field;
      if (n.repeated) return [];
      if (void 0 !== n.default) return n.default;
      switch (n.kind) {
        case "enum":
          return n.T.values[0].no;
        case "scalar":
          return Sn(n.T, n.L);
        case "message":
          const e = n.T,
            a = new e();
          return e.fieldWrapper ? e.fieldWrapper.unwrapField(a) : a;
        case "map":
          throw "map fields are not allowed to be extensions";
      }
    }(e), [a, () => a[n]];
  }
  let Cn = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
    On = [];
  for (let e = 0; e < Cn.length; e++) On[Cn[e].charCodeAt(0)] = e;
  On["-".charCodeAt(0)] = Cn.indexOf("+"), On["_".charCodeAt(0)] = Cn.indexOf("/");
  const Mn = {
    dec(e) {
      let n = 3 * e.length / 4;
      "=" == e[e.length - 2] ? n -= 2 : "=" == e[e.length - 1] && (n -= 1);
      let a,
        s = new Uint8Array(n),
        o = 0,
        t = 0,
        r = 0;
      for (let n = 0; n < e.length; n++) {
        if (a = On[e.charCodeAt(n)], void 0 === a) switch (e[n]) {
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
            r = a, t = 1;
            break;
          case 1:
            s[o++] = r << 2 | (48 & a) >> 4, r = a, t = 2;
            break;
          case 2:
            s[o++] = (15 & r) << 4 | (60 & a) >> 2, r = a, t = 3;
            break;
          case 3:
            s[o++] = (3 & r) << 6 | a, t = 0;
        }
      }
      if (1 == t) throw Error("invalid base64 string.");
      return s.subarray(0, o);
    },
    enc(e) {
      let n,
        a = "",
        s = 0,
        o = 0;
      for (let t = 0; t < e.length; t++) switch (n = e[t], s) {
        case 0:
          a += Cn[n >> 2], o = (3 & n) << 4, s = 1;
          break;
        case 1:
          a += Cn[o | n >> 4], o = (15 & n) << 2, s = 2;
          break;
        case 2:
          a += Cn[o | n >> 6], a += Cn[63 & n], s = 0;
      }
      return s && (a += Cn[o], a += "=", 1 == s && (a += "=")), a;
    }
  };
  function bn(e, n, a) {
    An(n, e);
    const s = n.runtime.bin.makeReadOptions(a),
      o = function (e, n) {
        if (!n.repeated && ("enum" == n.kind || "scalar" == n.kind)) {
          for (let a = e.length - 1; a >= 0; --a) if (e[a].no == n.no) return [e[a]];
          return [];
        }
        return e.filter(e => e.no === n.no);
      }(e.getType().runtime.bin.listUnknownFields(e), n.field),
      [t, r] = Rn(n);
    for (const e of o) n.runtime.bin.readField(t, s.readerFactory(e.data), n.field, e.wireType, s);
    return r();
  }
  function Dn(e, n, a, s) {
    An(n, e);
    const o = n.runtime.bin.makeReadOptions(s),
      t = n.runtime.bin.makeWriteOptions(s);
    if (Pn(e, n)) {
      const a = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != n.field.no);
      e.getType().runtime.bin.discardUnknownFields(e);
      for (const n of a) e.getType().runtime.bin.onUnknownField(e, n.no, n.wireType, n.data);
    }
    const r = t.writerFactory();
    let i = n.field;
    i.opt || i.repeated || "enum" != i.kind && "scalar" != i.kind || (i = {
      ...n.field,
      opt: !0
    }), n.runtime.bin.writeField(i, a, r, t);
    const m = o.readerFactory(r.finish());
    for (; m.pos < m.len;) {
      const [n, a] = m.tag(),
        s = m.skip(a, n);
      e.getType().runtime.bin.onUnknownField(e, n, a, s);
    }
  }
  function Pn(e, n) {
    const a = e.getType();
    return n.extendee.typeName === a.typeName && !!a.runtime.bin.listUnknownFields(e).find(e => e.no == n.field.no);
  }
  function An(e, n) {
    Qe(e.extendee.typeName == n.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
  }
  function wn(e, n) {
    const a = e.localName;
    if (e.repeated) return n[a].length > 0;
    if (e.oneof) return n[e.oneof.localName].case === a;
    switch (e.kind) {
      case "enum":
      case "scalar":
        return e.opt || e.req ? void 0 !== n[a] : "enum" == e.kind ? n[a] !== e.T.values[0].no : !In(e.T, n[a]);
      case "message":
        return void 0 !== n[a];
      case "map":
        return Object.keys(n[a]).length > 0;
    }
  }
  function Fn(e, n) {
    const a = e.localName,
      s = !e.opt && !e.req;
    if (e.repeated) n[a] = [];else if (e.oneof) n[e.oneof.localName] = {
      case: void 0
    };else switch (e.kind) {
      case "map":
        n[a] = {};
        break;
      case "enum":
        n[a] = s ? e.T.values[0].no : void 0;
        break;
      case "scalar":
        n[a] = s ? Sn(e.T, e.L) : void 0;
        break;
      case "message":
        n[a] = void 0;
    }
  }
  function Ln(e, n) {
    if (null === e || "object" != typeof e) return !1;
    if (!Object.getOwnPropertyNames(ln.prototype).every(n => n in e && "function" == typeof e[n])) return !1;
    const a = e.getType();
    return null !== a && "function" == typeof a && "typeName" in a && "string" == typeof a.typeName && (void 0 === n || a.typeName == n.typeName);
  }
  function Un(e, n) {
    const a = Ln(n);
    return a || e.fieldWrapper ? a || !e.fieldWrapper ? n : e.fieldWrapper.wrapField(n) : new e(n);
  }
  hn.DOUBLE, hn.FLOAT, hn.INT64, hn.UINT64, hn.INT32, hn.UINT32, hn.BOOL, hn.STRING, hn.BYTES;
  const xn = {
      ignoreUnknownFields: !1
    },
    Bn = {
      emitDefaultValues: !1,
      enumAsInteger: !1,
      useProtoFieldName: !1,
      prettySpaces: 0
    };
  function Gn(e) {
    return e ? {
      ...xn,
      ...e
    } : xn;
  }
  function qn(e) {
    return e ? {
      ...Bn,
      ...e
    } : Bn;
  }
  const Yn = Symbol(),
    Vn = Symbol();
  function Jn(e) {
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
  function Kn(e, n, a, s, o) {
    let t = a.localName;
    if (a.repeated) {
      if (Qe("map" != a.kind), null === n) return;
      if (!Array.isArray(n)) throw new Error(`cannot decode field ${o.typeName}.${a.name} from JSON: ${Jn(n)}`);
      const r = e[t];
      for (const e of n) {
        if (null === e) throw new Error(`cannot decode field ${o.typeName}.${a.name} from JSON: ${Jn(e)}`);
        switch (a.kind) {
          case "message":
            r.push(a.T.fromJson(e, s));
            break;
          case "enum":
            const n = Wn(a.T, e, s.ignoreUnknownFields, !0);
            n !== Vn && r.push(n);
            break;
          case "scalar":
            try {
              r.push(Hn(a.T, e, a.L, !0));
            } catch (n) {
              let s = `cannot decode field ${o.typeName}.${a.name} from JSON: ${Jn(e)}`;
              throw n instanceof Error && n.message.length > 0 && (s += `: ${n.message}`), new Error(s);
            }
        }
      }
    } else if ("map" == a.kind) {
      if (null === n) return;
      if ("object" != typeof n || Array.isArray(n)) throw new Error(`cannot decode field ${o.typeName}.${a.name} from JSON: ${Jn(n)}`);
      const r = e[t];
      for (const [e, t] of Object.entries(n)) {
        if (null === t) throw new Error(`cannot decode field ${o.typeName}.${a.name} from JSON: map value null`);
        let i;
        try {
          i = jn(a.K, e);
        } catch (e) {
          let s = `cannot decode map key for field ${o.typeName}.${a.name} from JSON: ${Jn(n)}`;
          throw e instanceof Error && e.message.length > 0 && (s += `: ${e.message}`), new Error(s);
        }
        switch (a.V.kind) {
          case "message":
            r[i] = a.V.T.fromJson(t, s);
            break;
          case "enum":
            const e = Wn(a.V.T, t, s.ignoreUnknownFields, !0);
            e !== Vn && (r[i] = e);
            break;
          case "scalar":
            try {
              r[i] = Hn(a.V.T, t, yn.BIGINT, !0);
            } catch (e) {
              let s = `cannot decode map value for field ${o.typeName}.${a.name} from JSON: ${Jn(n)}`;
              throw e instanceof Error && e.message.length > 0 && (s += `: ${e.message}`), new Error(s);
            }
        }
      }
    } else switch (a.oneof && (e = e[a.oneof.localName] = {
      case: t
    }, t = "value"), a.kind) {
      case "message":
        const r = a.T;
        if (null === n && "google.protobuf.Value" != r.typeName) return;
        let i = e[t];
        Ln(i) ? i.fromJson(n, s) : (e[t] = i = r.fromJson(n, s), r.fieldWrapper && !a.oneof && (e[t] = r.fieldWrapper.unwrapField(i)));
        break;
      case "enum":
        const m = Wn(a.T, n, s.ignoreUnknownFields, !1);
        switch (m) {
          case Yn:
            Fn(a, e);
            break;
          case Vn:
            break;
          default:
            e[t] = m;
        }
        break;
      case "scalar":
        try {
          const s = Hn(a.T, n, a.L, !1);
          if (s === Yn) Fn(a, e);else e[t] = s;
        } catch (e) {
          let s = `cannot decode field ${o.typeName}.${a.name} from JSON: ${Jn(n)}`;
          throw e instanceof Error && e.message.length > 0 && (s += `: ${e.message}`), new Error(s);
        }
    }
  }
  function jn(e, n) {
    if (e === hn.BOOL) switch (n) {
      case "true":
        n = !0;
        break;
      case "false":
        n = !1;
    }
    return Hn(e, n, yn.BIGINT, !0).toString();
  }