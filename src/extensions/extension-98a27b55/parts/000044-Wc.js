function Wc(e) {
      const {
          signal: n,
          cleanup: a
        } = function (e) {
          const n = new AbortController(),
            a = () => {
              n.abort(new El("the operation timed out", fl.DeadlineExceeded));
            };
          let t;
          return void 0 !== e && (e <= 0 ? a() : t = setTimeout(a, e)), {
            signal: n.signal,
            cleanup: () => clearTimeout(t)
          };
        }(e.timeoutMs),
        t = function (...e) {
          const n = new AbortController(),
            a = e.filter(e => void 0 !== e).concat(n.signal);
          for (const e of a) {
            if (e.aborted) {
              t.apply(e);
              break;
            }
            e.addEventListener("abort", t);
          }
          function t() {
            n.signal.aborted || n.abort(_c(this));
            for (const e of a) e.removeEventListener("abort", t);
          }
          return n;
        }(e.signal, n);
      return [t.signal, function (e) {
        const s = El.from(n.aborted ? _c(n) : e);
        return t.abort(s), a(), Promise.reject(s);
      }, function () {
        a(), t.abort();
      }];
    }
    function Hc(e, n, a, t) {
      const s = zc(Zc(e.I, n), t),
        o = zc(Xc(e.I, a), t),
        r = zc(Zc(e.O, n), t),
        i = zc(Xc(e.O, a), t);
      return {
        getI: e => e ? s : o,
        getO: e => e ? r : i
      };
    }
    function zc(e, n) {
      return {
        serialize(a) {
          const t = e.serialize(a);
          return function (e, n) {
            if (n > e) throw new El(`message size ${n} is larger than configured writeMaxBytes ${e}`, fl.ResourceExhausted);
          }(n.writeMaxBytes, t.byteLength), t;
        },
        parse: a => (Il(n.readMaxBytes, a.byteLength, !0), e.parse(a))
      };
    }
    function Zc(e, n) {
      return {
        parse(a) {
          try {
            return e.fromBinary(a, n);
          } catch (e) {
            const n = e instanceof Error ? e.message : String(e);
            throw new El(`parse binary: ${n}`, fl.Internal);
          }
        },
        serialize(e) {
          try {
            return e.toBinary(n);
          } catch (e) {
            const n = e instanceof Error ? e.message : String(e);
            throw new El(`serialize binary: ${n}`, fl.Internal);
          }
        }
      };
    }
    function Xc(e, n) {
      var a, t;
      const s = null !== (a = null == n ? void 0 : n.textEncoder) && void 0 !== a ? a : new TextEncoder(),
        o = null !== (t = null == n ? void 0 : n.textDecoder) && void 0 !== t ? t : new TextDecoder(),
        r = function (e) {
          var n;
          const a = Object.assign({}, e);
          return null !== (n = a.ignoreUnknownFields) && void 0 !== n || (a.ignoreUnknownFields = !0), a;
        }(n);
      return {
        parse(n) {
          try {
            const a = o.decode(n);
            return e.fromJsonString(a, r);
          } catch (e) {
            throw El.from(e, fl.InvalidArgument);
          }
        },
        serialize(e) {
          try {
            const n = e.toJsonString(r);
            return s.encode(n);
          } catch (e) {
            throw El.from(e, fl.Internal);
          }
        }
      };
    }
    function Qc() {
      return {
        get(e) {
          return e.id in this ? this[e.id] : e.defaultValue;
        },
        set(e, n) {
          return this[e.id] = n, this;
        },
        delete(e) {
          return delete this[e.id], this;
        }
      };
    }
    var ed = function (e) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var n,
          a = e[Symbol.asyncIterator];
        return a ? a.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), n = {}, t("next"), t("throw"), t("return"), n[Symbol.asyncIterator] = function () {
          return this;
        }, n);
        function t(a) {
          n[a] = e[a] && function (n) {
            return new Promise((function (t, s) {
              (function (e, n, a, t) {
                Promise.resolve(t).then((function (n) {
                  e({
                    value: n,
                    done: a
                  });
                }), n);
              })(t, s, (n = e[a](n)).done, n.value);
            }));
          };
        }
      },
      nd = function (e) {
        return this instanceof nd ? (this.v = e, this) : new nd(e);
      },
      ad = function (e, n, a) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var t,
          s = a.apply(e, n || []),
          o = [];
        return t = {}, r("next"), r("throw"), r("return", (function (e) {
          return function (n) {
            return Promise.resolve(n).then(e, l);
          };
        })), t[Symbol.asyncIterator] = function () {
          return this;
        }, t;
        function r(e, n) {
          s[e] && (t[e] = function (n) {
            return new Promise((function (a, t) {
              o.push([e, n, a, t]) > 1 || i(e, n);
            }));
          }, n && (t[e] = n(t[e])));
        }
        function i(e, n) {
          try {
            (a = s[e](n)).value instanceof nd ? Promise.resolve(a.value.v).then(m, l) : c(o[0][2], a);
          } catch (e) {
            c(o[0][3], e);
          }
          var a;
        }
        function m(e) {
          i("next", e);
        }
        function l(e) {
          i("throw", e);
        }
        function c(e, n) {
          e(n), o.shift(), o.length && i(o[0][0], o[0][1]);
        }
      };
    function td(e) {
      return {
        async unary(n, a, t, s, o, r, i) {
          const m = Hc(a, e.binaryOptions, e.jsonOptions, e);
          return s = void 0 === s ? e.defaultTimeoutMs : s <= 0 ? void 0 : s, await function (e) {
            const n = Vc(e.next, e.interceptors),
              [a, t, s] = Wc(e);
            return n(Object.assign(Object.assign({}, e.req), {
              message: Jc(e.req.method.I, e.req.message),
              signal: a
            })).then(e => (s(), e), t);
          }({
            interceptors: e.interceptors,
            signal: t,
            timeoutMs: s,
            req: {
              stream: !1,
              service: n,
              method: a,
              url: Yc(e.baseUrl, n, a),
              init: {},
              header: Dc(a.kind, e.useBinaryFormat, s, o, e.acceptCompression, e.sendCompression, !0),
              contextValues: null != i ? i : Qc(),
              message: r
            },
            next: async t => {
              var s;
              let o = m.getI(e.useBinaryFormat).serialize(t.message);
              e.sendCompression && o.byteLength > e.compressMinBytes ? (o = await e.sendCompression.compress(o), t.header.set(Cc, e.sendCompression.name)) : t.header.delete(Cc);
              let r;
              !0 === e.useHttpGet && a.idempotency === hl.MethodIdempotency.NoSideEffects ? t = $c(t, o, e.useBinaryFormat) : (r = jl([o]), 0 === o.length && t.header.set("Content-Length", "0"));
              const i = await e.httpClient({
                  url: t.url,
                  method: null !== (s = t.init.method) && void 0 !== s ? s : "POST",
                  header: t.header,
                  signal: t.signal,
                  body: r
                }),
                {
                  compression: l,
                  isUnaryError: c,
                  unaryError: d
                } = Uc(a.kind, e.acceptCompression, e.useBinaryFormat, i.status, i.header),
                [u, p] = function (e) {
                  const n = new Headers(),
                    a = new Headers();
                  return e.forEach((e, t) => {
                    t.toLowerCase().startsWith("trailer-") ? a.append(t.substring(8), e) : n.append(t, e);
                  }), [n, a];
                }(i.header);
              let T = await function (e, ...n) {
                const [a, t, s] = function (e) {
                  let n;
                  "function" != typeof e[e.length - 1] && (n = e.pop());
                  const a = e.pop();
                  return [e, a, n];
                }(n);
                let o,
                  r = e;
                return !0 === (null == s ? void 0 : s.propagateDownStreamError) && (r = o = ql(r)), r = xl(r, ...a, {
                  propagateDownStreamError: !1
                }), t(r).catch(e => o ? o.abort(e).then(() => Promise.reject(e)) : Promise.reject(e));
              }(i.body, (_ = e.readMaxBytes, g = i.header.get(bc), async function (e) {
                return await Gl(e, _, g);
              }), {
                propagateDownStreamError: !1
              });
              var _, g;
              if (l && (T = await l.decompress(T, e.readMaxBytes)), c) throw function (e, n, a) {
                let t;
                try {
                  t = JSON.parse(new TextDecoder().decode(e));
                } catch (e) {
                  throw a;
                }
                return Lc(t, n, a);
              }(T, Gc(u, p), d);
              return {
                stream: !1,
                service: n,
                method: a,
                header: u,
                message: m.getO(e.useBinaryFormat).parse(T),
                trailer: p
              };
            }
          });
        },
        async stream(n, a, t, s, o, r, i) {
          const m = Hc(a, e.binaryOptions, e.jsonOptions, e),
            l = qc(e.jsonOptions);
          return s = void 0 === s ? e.defaultTimeoutMs : s <= 0 ? void 0 : s, function (e) {
            const n = Vc(e.next, e.interceptors),
              [a, t, s] = Wc(e),
              o = Object.assign(Object.assign({}, e.req), {
                message: Kc(e.req.method.I, e.req.message),
                signal: a
              });
            let r = !1;
            return a.addEventListener("abort", (function () {
              var n, a;
              const t = e.req.message[Symbol.asyncIterator]();
              r || null === (n = t.throw) || void 0 === n || n.call(t, this.reason).catch(() => {}), null === (a = t.return) || void 0 === a || a.call(t).catch(() => {});
            })), n(o).then(e => Object.assign(Object.assign({}, e), {
              message: {
                [Symbol.asyncIterator]() {
                  const n = e.message[Symbol.asyncIterator]();
                  return {
                    next: () => n.next().then(e => (1 == e.done && (r = !0, s()), e), t)
                  };
                }
              }
            }), t);
          }({
            interceptors: e.interceptors,
            signal: t,
            timeoutMs: s,
            req: {
              stream: !0,
              service: n,
              method: a,
              url: Yc(e.baseUrl, n, a),
              init: {
                method: "POST",
                redirect: "error",
                mode: "cors"
              },
              header: Dc(a.kind, e.useBinaryFormat, s, o, e.acceptCompression, e.sendCompression, !0),
              contextValues: null != i ? i : Qc(),
              message: r
            },
            next: async n => {
              const t = await e.httpClient({
                  url: n.url,
                  method: "POST",
                  header: n.header,
                  signal: n.signal,
                  body: xl(n.message, Ul(m.getI(e.useBinaryFormat)), Ll(e.sendCompression, e.compressMinBytes), (function (e) {
                    return Al(this, arguments, (function* () {
                      var n, a, t, s;
                      try {
                        for (var o, r = !0, i = Ml(e); !(n = (o = yield Pl(i.next())).done); r = !0) {
                          s = o.value, r = !1;
                          const {
                            flags: e,
                            data: n
                          } = s;
                          yield yield Pl(Ol(e, n));
                        }
                      } catch (e) {
                        a = {
                          error: e
                        };
                      } finally {
                        try {
                          r || n || !(t = i.return) || (yield Pl(t.call(i)));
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
                  compression: s
                } = Uc(a.kind, e.acceptCompression, e.useBinaryFormat, t.status, t.header),
                o = Object.assign(Object.assign({}, n), {
                  header: t.header,
                  trailer: new Headers(),
                  message: xl(t.body, (r = e.readMaxBytes, function (e) {
                    return Al(this, arguments, (function* () {
                      var n, a, t, s;
                      const o = Rl(r);
                      try {
                        for (var i, m = !0, l = Ml(e); !(n = (i = yield Pl(l.next())).done); m = !0) {
                          s = i.value, m = !1;
                          const e = s;
                          for (const n of o.decode(e)) yield yield Pl(n);
                        }
                      } catch (e) {
                        a = {
                          error: e
                        };
                      } finally {
                        try {
                          m || n || !(t = l.return) || (yield Pl(t.call(l)));
                        } finally {
                          if (a) throw a.error;
                        }
                      }
                      if (o.byteLength > 0) throw new El("protocol error: incomplete envelope", fl.InvalidArgument);
                    }));
                  }), Bl(null != s ? s : null, e.readMaxBytes), Fl(m.getO(e.useBinaryFormat), 2, l), (function (e) {
                    return ad(this, arguments, (function* () {
                      var n, a, s, r;
                      let i = !1;
                      try {
                        for (var m, l = !0, c = ed(e); !(n = (m = yield nd(c.next())).done); l = !0) {
                          r = m.value, l = !1;
                          const e = r;
                          if (e.end) {
                            if (i) throw new El("protocol error: received extra EndStreamResponse", fl.InvalidArgument);
                            if (i = !0, e.value.error) {
                              const n = e.value.error;
                              throw t.header.forEach((e, a) => {
                                n.metadata.append(a, e);
                              }), n;
                            }
                            e.value.metadata.forEach((e, n) => o.trailer.set(n, e));
                          } else {
                            if (i) throw new El("protocol error: received extra message after EndStreamResponse", fl.InvalidArgument);
                            yield yield nd(e.value);
                          }
                        }
                      } catch (e) {
                        a = {
                          error: e
                        };
                      } finally {
                        try {
                          l || n || !(s = c.return) || (yield nd(s.call(c)));
                        } finally {
                          if (a) throw a.error;
                        }
                      }
                      if (!i) throw new El("protocol error: missing EndStreamResponse", fl.InvalidArgument);
                    }));
                  }), {
                    propagateDownStreamError: !0
                  })
                });
              var r;
              return o;
            }
          });
        }
      };
    }
    function sd(e, n) {
      if (!e) throw new Error(n);
    }
    function od(e) {
      if ("number" != typeof e) throw new Error("invalid int 32: " + typeof e);
      if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648) throw new Error("invalid int 32: " + e);
    }
    function rd(e) {
      if ("number" != typeof e) throw new Error("invalid uint 32: " + typeof e);
      if (!Number.isInteger(e) || e > 4294967295 || e < 0) throw new Error("invalid uint 32: " + e);
    }
    function id(e) {
      if ("number" != typeof e) throw new Error("invalid float 32: " + typeof e);
      if (Number.isFinite(e) && (e > 34028234663852886e22 || e < -34028234663852886e22)) throw new Error("invalid float 32: " + e);
    }
    const md = Symbol("@bufbuild/protobuf/enum-type");
    function ld(e) {
      const n = e[md];
      return sd(n, "missing enum type on enum object"), n;
    }
    function cd(e, n, a, t) {
      e[md] = dd(n, a.map(n => ({
        no: n.no,
        name: n.name,
        localName: e[n.no]
      })), t);
    }
    function dd(e, n, a) {
      const t = Object.create(null),
        s = Object.create(null),
        o = [];
      for (const e of n) {
        const n = pd(e);
        o.push(n), t[e.name] = n, s[e.no] = n;
      }
      return {
        typeName: e,
        values: o,
        findName: e => t[e],
        findNumber: e => s[e]
      };
    }
    function ud(e, n, a) {
      const t = {};
      for (const e of n) {
        const n = pd(e);
        t[n.localName] = n.no, t[n.no] = n.localName;
      }
      return cd(t, e, n, a), t;
    }
    function pd(e) {
      return "localName" in e ? e : {
        ...e,
        localName: e.name
      };
    }
    class Td {
      equals(e) {
        return this.getType().runtime.util.equals(this.getType(), this, e);
      }
      clone() {
        return this.getType().runtime.util.clone(this);
      }
      fromBinary(e, n) {
        const a = this.getType().runtime.bin,
          t = a.makeReadOptions(n);
        return a.readMessage(this, t.readerFactory(e), e.byteLength, t), this;
      }
      fromJson(e, n) {
        const a = this.getType(),
          t = a.runtime.json,
          s = t.makeReadOptions(n);
        return t.readMessage(a, e, s, this), this;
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
          t = a.writerFactory();
        return n.writeMessage(this, t, a), t.finish();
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
    function _d() {
      let e = 0,
        n = 0;
      for (let a = 0; a < 28; a += 7) {
        let t = this.buf[this.pos++];
        if (e |= (127 & t) << a, !(128 & t)) return this.assertBounds(), [e, n];
      }
      let a = this.buf[this.pos++];
      if (e |= (15 & a) << 28, n = (112 & a) >> 4, !(128 & a)) return this.assertBounds(), [e, n];
      for (let a = 3; a <= 31; a += 7) {
        let t = this.buf[this.pos++];
        if (n |= (127 & t) << a, !(128 & t)) return this.assertBounds(), [e, n];
      }
      throw new Error("invalid varint");
    }
    function gd(e, n, a) {
      for (let t = 0; t < 28; t += 7) {
        const s = e >>> t,
          o = !(s >>> 7 == 0 && 0 == n),
          r = 255 & (o ? 128 | s : s);
        if (a.push(r), !o) return;
      }
      const t = e >>> 28 & 15 | (7 & n) << 4,
        s = !!(n >> 3);
      if (a.push(255 & (s ? 128 | t : t)), s) {
        for (let e = 3; e < 31; e += 7) {
          const t = n >>> e,
            s = !(t >>> 7 == 0),
            o = 255 & (s ? 128 | t : t);
          if (a.push(o), !s) return;
        }
        a.push(n >>> 31 & 1);
      }
    }
    const kd = 4294967296;
    function fd(e) {
      const n = "-" === e[0];
      n && (e = e.slice(1));
      const a = 1e6;
      let t = 0,
        s = 0;
      function o(n, o) {
        const r = Number(e.slice(n, o));
        s *= a, t = t * a + r, t >= kd && (s += t / kd | 0, t %= kd);
      }
      return o(-24, -18), o(-18, -12), o(-12, -6), o(-6), n ? yd(t, s) : vd(t, s);
    }
    function hd(e, n) {
      if ({
        lo: e,
        hi: n
      } = function (e, n) {
        return {
          lo: e >>> 0,
          hi: n >>> 0
        };
      }(e, n), n <= 2097151) return String(kd * n + e);
      const a = 16777215 & (e >>> 24 | n << 8),
        t = n >> 16 & 65535;
      let s = (16777215 & e) + 6777216 * a + 6710656 * t,
        o = a + 8147497 * t,
        r = 2 * t;
      const i = 1e7;
      return s >= i && (o += Math.floor(s / i), s %= i), o >= i && (r += Math.floor(o / i), o %= i), r.toString() + Ed(o) + Ed(s);
    }
    function vd(e, n) {
      return {
        lo: 0 | e,
        hi: 0 | n
      };
    }
    function yd(e, n) {
      return n = ~n, e ? e = 1 + ~e : n += 1, vd(e, n);
    }
    const Ed = e => {
      const n = String(e);
      return "0000000".slice(n.length) + n;
    };
    function Sd(e, n) {
      if (e >= 0) {
        for (; e > 127;) n.push(127 & e | 128), e >>>= 7;
        n.push(e);
      } else {
        for (let a = 0; a < 9; a++) n.push(127 & e | 128), e >>= 7;
        n.push(1);
      }
    }
    function Nd() {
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
    const Id = function () {
      const e = new DataView(new ArrayBuffer(8));
      if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
        const n = BigInt("-9223372036854775808"),
          a = BigInt("9223372036854775807"),
          t = BigInt("0"),
          s = BigInt("18446744073709551615");
        return {
          zero: BigInt(0),
          supported: !0,
          parse(e) {
            const t = "bigint" == typeof e ? e : BigInt(e);
            if (t > a || t < n) throw new Error(`int64 invalid: ${e}`);
            return t;
          },
          uParse(e) {
            const n = "bigint" == typeof e ? e : BigInt(e);
            if (n > s || n < t) throw new Error(`uint64 invalid: ${e}`);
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
      const n = e => sd(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
        a = e => sd(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
      return {
        zero: "0",
        supported: !1,
        parse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
        uParse: e => ("string" != typeof e && (e = e.toString()), a(e), e),
        enc: e => ("string" != typeof e && (e = e.toString()), n(e), fd(e)),
        uEnc: e => ("string" != typeof e && (e = e.toString()), a(e), fd(e)),
        dec: (e, n) => function (e, n) {
          let a = vd(e, n);
          const t = 2147483648 & a.hi;
          t && (a = yd(a.lo, a.hi));
          const s = hd(a.lo, a.hi);
          return t ? "-" + s : s;
        }(e, n),
        uDec: (e, n) => hd(e, n)
      };
    }();
    var Rd = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(Rd || {}),
      wd = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(wd || {});
    function bd(e, n, a) {
      if (n === a) return !0;
      if (e == Rd.BYTES) {
        if (!(n instanceof Uint8Array && a instanceof Uint8Array)) return !1;
        if (n.length !== a.length) return !1;
        for (let e = 0; e < n.length; e++) if (n[e] !== a[e]) return !1;
        return !0;
      }
      switch (e) {
        case Rd.UINT64:
        case Rd.FIXED64:
        case Rd.INT64:
        case Rd.SFIXED64:
        case Rd.SINT64:
          return n == a;
      }
      return !1;
    }
    function Cd(e, n) {
      switch (e) {
        case Rd.BOOL:
          return !1;
        case Rd.UINT64:
        case Rd.FIXED64:
        case Rd.INT64:
        case Rd.SFIXED64:
        case Rd.SINT64:
          return 0 == n ? Id.zero : "0";
        case Rd.DOUBLE:
        case Rd.FLOAT:
          return 0;
        case Rd.BYTES:
          return new Uint8Array(0);
        case Rd.STRING:
          return "";
        default:
          return 0;
      }
    }
    function Od(e, n) {
      switch (e) {
        case Rd.BOOL:
          return !1 === n;
        case Rd.STRING:
          return "" === n;
        case Rd.BYTES:
          return n instanceof Uint8Array && !n.byteLength;
        default:
          return 0 == n;
      }
    }
    function Md(e) {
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
            return Cd(n.T, n.L);
          case "message":
            const e = n.T,
              a = new e();
            return e.fieldWrapper ? e.fieldWrapper.unwrapField(a) : a;
          case "map":
            throw "map fields are not allowed to be extensions";
        }
      }(e), [a, () => a[n]];
    }
    let Pd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
      Ad = [];
    for (let e = 0; e < Pd.length; e++) Ad[Pd[e].charCodeAt(0)] = e;
    Ad["-".charCodeAt(0)] = Pd.indexOf("+"), Ad["_".charCodeAt(0)] = Pd.indexOf("/");
    const Dd = {
      dec(e) {
        let n = 3 * e.length / 4;
        "=" == e[e.length - 2] ? n -= 2 : "=" == e[e.length - 1] && (n -= 1);
        let a,
          t = new Uint8Array(n),
          s = 0,
          o = 0,
          r = 0;
        for (let n = 0; n < e.length; n++) {
          if (a = Ad[e.charCodeAt(n)], void 0 === a) switch (e[n]) {
            case "=":
              o = 0;
            case "\n":
            case "\r":
            case "\t":
            case " ":
              continue;
            default:
              throw Error("invalid base64 string.");
          }
          switch (o) {
            case 0:
              r = a, o = 1;
              break;
            case 1:
              t[s++] = r << 2 | (48 & a) >> 4, r = a, o = 2;
              break;
            case 2:
              t[s++] = (15 & r) << 4 | (60 & a) >> 2, r = a, o = 3;
              break;
            case 3:
              t[s++] = (3 & r) << 6 | a, o = 0;
          }
        }
        if (1 == o) throw Error("invalid base64 string.");
        return t.subarray(0, s);
      },
      enc(e) {
        let n,
          a = "",
          t = 0,
          s = 0;
        for (let o = 0; o < e.length; o++) switch (n = e[o], t) {
          case 0:
            a += Pd[n >> 2], s = (3 & n) << 4, t = 1;
            break;
          case 1:
            a += Pd[s | n >> 4], s = (15 & n) << 2, t = 2;
            break;
          case 2:
            a += Pd[s | n >> 6], a += Pd[63 & n], t = 0;
        }
        return t && (a += Pd[s], a += "=", 1 == t && (a += "=")), a;
      }
    };
    function xd(e, n, a) {
      Ld(n, e);
      const t = n.runtime.bin.makeReadOptions(a),
        s = function (e, n) {
          if (!n.repeated && ("enum" == n.kind || "scalar" == n.kind)) {
            for (let a = e.length - 1; a >= 0; --a) if (e[a].no == n.no) return [e[a]];
            return [];
          }
          return e.filter(e => e.no === n.no);
        }(e.getType().runtime.bin.listUnknownFields(e), n.field),
        [o, r] = Md(n);
      for (const e of s) n.runtime.bin.readField(o, t.readerFactory(e.data), n.field, e.wireType, t);
      return r();
    }
    function Ud(e, n, a, t) {
      Ld(n, e);
      const s = n.runtime.bin.makeReadOptions(t),
        o = n.runtime.bin.makeWriteOptions(t);
      if (Fd(e, n)) {
        const a = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != n.field.no);
        e.getType().runtime.bin.discardUnknownFields(e);
        for (const n of a) e.getType().runtime.bin.onUnknownField(e, n.no, n.wireType, n.data);
      }
      const r = o.writerFactory();
      let i = n.field;
      i.opt || i.repeated || "enum" != i.kind && "scalar" != i.kind || (i = {
        ...n.field,
        opt: !0
      }), n.runtime.bin.writeField(i, a, r, o);
      const m = s.readerFactory(r.finish());
      for (; m.pos < m.len;) {
        const [n, a] = m.tag(),
          t = m.skip(a, n);
        e.getType().runtime.bin.onUnknownField(e, n, a, t);
      }
    }
    function Fd(e, n) {
      const a = e.getType();
      return n.extendee.typeName === a.typeName && !!a.runtime.bin.listUnknownFields(e).find(e => e.no == n.field.no);
    }
    function Ld(e, n) {
      sd(e.extendee.typeName == n.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
    }
    function Bd(e, n) {
      const a = e.localName;
      if (e.repeated) return n[a].length > 0;
      if (e.oneof) return n[e.oneof.localName].case === a;
      switch (e.kind) {
        case "enum":
        case "scalar":
          return e.opt || e.req ? void 0 !== n[a] : "enum" == e.kind ? n[a] !== e.T.values[0].no : !Od(e.T, n[a]);
        case "message":
          return void 0 !== n[a];
        case "map":
          return Object.keys(n[a]).length > 0;
      }
    }
    function Gd(e, n) {
      const a = e.localName,
        t = !e.opt && !e.req;
      if (e.repeated) n[a] = [];else if (e.oneof) n[e.oneof.localName] = {
        case: void 0
      };else switch (e.kind) {
        case "map":
          n[a] = {};
          break;
        case "enum":
          n[a] = t ? e.T.values[0].no : void 0;
          break;
        case "scalar":
          n[a] = t ? Cd(e.T, e.L) : void 0;
          break;
        case "message":
          n[a] = void 0;
      }
    }
    function qd(e, n) {
      if (null === e || "object" != typeof e) return !1;
      if (!Object.getOwnPropertyNames(Td.prototype).every(n => n in e && "function" == typeof e[n])) return !1;
      const a = e.getType();
      return null !== a && "function" == typeof a && "typeName" in a && "string" == typeof a.typeName && (void 0 === n || a.typeName == n.typeName);
    }
    function jd(e, n) {
      const a = qd(n);
      return a || e.fieldWrapper ? a || !e.fieldWrapper ? n : e.fieldWrapper.wrapField(n) : new e(n);
    }
    Rd.DOUBLE, Rd.FLOAT, Rd.INT64, Rd.UINT64, Rd.INT32, Rd.UINT32, Rd.BOOL, Rd.STRING, Rd.BYTES;
    const $d = {
        ignoreUnknownFields: !1
      },
      Yd = {
        emitDefaultValues: !1,
        enumAsInteger: !1,
        useProtoFieldName: !1,
        prettySpaces: 0
      };
    function Vd(e) {
      return e ? {
        ...$d,
        ...e
      } : $d;
    }
    function Jd(e) {
      return e ? {
        ...Yd,
        ...e
      } : Yd;
    }
    const Kd = Symbol(),
      Wd = Symbol();
    function Hd(e) {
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
    function zd(e, n, a, t, s) {
      let o = a.localName;
      if (a.repeated) {
        if (sd("map" != a.kind), null === n) return;
        if (!Array.isArray(n)) throw new Error(`cannot decode field ${s.typeName}.${a.name} from JSON: ${Hd(n)}`);
        const r = e[o];
        for (const e of n) {
          if (null === e) throw new Error(`cannot decode field ${s.typeName}.${a.name} from JSON: ${Hd(e)}`);
          switch (a.kind) {
            case "message":
              r.push(a.T.fromJson(e, t));
              break;
            case "enum":
              const n = Qd(a.T, e, t.ignoreUnknownFields, !0);
              n !== Wd && r.push(n);
              break;
            case "scalar":
              try {
                r.push(Xd(a.T, e, a.L, !0));
              } catch (n) {
                let t = `cannot decode field ${s.typeName}.${a.name} from JSON: ${Hd(e)}`;
                throw n instanceof Error && n.message.length > 0 && (t += `: ${n.message}`), new Error(t);
              }
          }
        }
      } else if ("map" == a.kind) {
        if (null === n) return;
        if ("object" != typeof n || Array.isArray(n)) throw new Error(`cannot decode field ${s.typeName}.${a.name} from JSON: ${Hd(n)}`);
        const r = e[o];
        for (const [e, o] of Object.entries(n)) {
          if (null === o) throw new Error(`cannot decode field ${s.typeName}.${a.name} from JSON: map value null`);
          let i;
          try {
            i = Zd(a.K, e);
          } catch (e) {
            let t = `cannot decode map key for field ${s.typeName}.${a.name} from JSON: ${Hd(n)}`;
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          switch (a.V.kind) {
            case "message":
              r[i] = a.V.T.fromJson(o, t);
              break;
            case "enum":
              const e = Qd(a.V.T, o, t.ignoreUnknownFields, !0);
              e !== Wd && (r[i] = e);
              break;
            case "scalar":
              try {
                r[i] = Xd(a.V.T, o, wd.BIGINT, !0);
              } catch (e) {
                let t = `cannot decode map value for field ${s.typeName}.${a.name} from JSON: ${Hd(n)}`;
                throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
              }
          }
        }
      } else switch (a.oneof && (e = e[a.oneof.localName] = {
        case: o
      }, o = "value"), a.kind) {
        case "message":
          const r = a.T;
          if (null === n && "google.protobuf.Value" != r.typeName) return;
          let i = e[o];
          qd(i) ? i.fromJson(n, t) : (e[o] = i = r.fromJson(n, t), r.fieldWrapper && !a.oneof && (e[o] = r.fieldWrapper.unwrapField(i)));
          break;
        case "enum":
          const m = Qd(a.T, n, t.ignoreUnknownFields, !1);
          switch (m) {
            case Kd:
              Gd(a, e);
              break;
            case Wd:
              break;
            default:
              e[o] = m;
          }
          break;
        case "scalar":
          try {
            const t = Xd(a.T, n, a.L, !1);
            if (t === Kd) Gd(a, e);else e[o] = t;
          } catch (e) {
            let t = `cannot decode field ${s.typeName}.${a.name} from JSON: ${Hd(n)}`;
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
      }
    }