function nt(e) {
      return {
        async unary(t, n, r, o, i, s, a) {
          const u = We(n, e.binaryOptions, e.jsonOptions, e);
          return o = void 0 === o ? e.defaultTimeoutMs : o <= 0 ? void 0 : o, await function (e) {
            const t = Ye(e.next, e.interceptors),
              [n, r, o] = Ke(e);
            return t(Object.assign(Object.assign({}, e.req), {
              message: Ge(e.req.method.I, e.req.message),
              signal: n
            })).then(e => (o(), e), r);
          }({
            interceptors: e.interceptors,
            signal: r,
            timeoutMs: o,
            req: {
              stream: !1,
              service: t,
              method: n,
              url: Ve(e.baseUrl, t, n),
              init: {},
              header: De(n.kind, e.useBinaryFormat, o, i, e.acceptCompression, e.sendCompression, !0),
              contextValues: null != a ? a : Ze(),
              message: s
            },
            next: async r => {
              var o;
              let i = u.getI(e.useBinaryFormat).serialize(r.message);
              e.sendCompression && i.byteLength > e.compressMinBytes ? (i = await e.sendCompression.compress(i), r.header.set(ve, e.sendCompression.name)) : r.header.delete(ve);
              let s;
              !0 === e.useHttpGet && n.idempotency === c.MethodIdempotency.NoSideEffects ? r = qe(r, i, e.useBinaryFormat) : (s = A([i]), 0 === i.length && r.header.set("Content-Length", "0"));
              const a = await e.httpClient({
                  url: r.url,
                  method: null !== (o = r.init.method) && void 0 !== o ? o : "POST",
                  header: r.header,
                  signal: r.signal,
                  body: s
                }),
                {
                  compression: l,
                  isUnaryError: p,
                  unaryError: d
                } = Be(n.kind, e.acceptCompression, e.useBinaryFormat, a.status, a.header),
                [f, m] = function (e) {
                  const t = new Headers(),
                    n = new Headers();
                  return e.forEach((e, r) => {
                    r.toLowerCase().startsWith("trailer-") ? n.append(r.substring(8), e) : t.append(r, e);
                  }), [t, n];
                }(a.header);
              let h = await function (e, ...t) {
                const [n, r, o] = function (e) {
                  let t;
                  "function" != typeof e[e.length - 1] && (t = e.pop());
                  const n = e.pop();
                  return [e, n, t];
                }(t);
                let i,
                  s = e;
                return !0 === (null == o ? void 0 : o.propagateDownStreamError) && (s = i = D(s)), s = I(s, ...n, {
                  propagateDownStreamError: !1
                }), r(s).catch(e => i ? i.abort(e).then(() => Promise.reject(e)) : Promise.reject(e));
              }(a.body, (g = e.readMaxBytes, y = a.header.get(Ee), async function (e) {
                return await R(e, g, y);
              }), {
                propagateDownStreamError: !1
              });
              var g, y;
              if (l && (h = await l.decompress(h, e.readMaxBytes)), p) throw function (e, t, n) {
                let r;
                try {
                  r = JSON.parse(new TextDecoder().decode(e));
                } catch (e) {
                  throw n;
                }
                return Je(r, t, n);
              }(h, Le(f, m), d);
              return {
                stream: !1,
                service: t,
                method: n,
                header: f,
                message: u.getO(e.useBinaryFormat).parse(h),
                trailer: m
              };
            }
          });
        },
        async stream(t, n, r, o, i, s, a) {
          const l = We(n, e.binaryOptions, e.jsonOptions, e),
            c = Ce(e.jsonOptions);
          return o = void 0 === o ? e.defaultTimeoutMs : o <= 0 ? void 0 : o, function (e) {
            const t = Ye(e.next, e.interceptors),
              [n, r, o] = Ke(e),
              i = Object.assign(Object.assign({}, e.req), {
                message: $e(e.req.method.I, e.req.message),
                signal: n
              });
            let s = !1;
            return n.addEventListener("abort", (function () {
              var t, n;
              const r = e.req.message[Symbol.asyncIterator]();
              s || null === (t = r.throw) || void 0 === t || t.call(r, this.reason).catch(() => {}), null === (n = r.return) || void 0 === n || n.call(r).catch(() => {});
            })), t(i).then(e => Object.assign(Object.assign({}, e), {
              message: {
                [Symbol.asyncIterator]() {
                  const t = e.message[Symbol.asyncIterator]();
                  return {
                    next: () => t.next().then(e => (1 == e.done && (s = !0, o()), e), r)
                  };
                }
              }
            }), r);
          }({
            interceptors: e.interceptors,
            signal: r,
            timeoutMs: o,
            req: {
              stream: !0,
              service: t,
              method: n,
              url: Ve(e.baseUrl, t, n),
              init: {
                method: "POST",
                redirect: "error",
                mode: "cors"
              },
              header: De(n.kind, e.useBinaryFormat, o, i, e.acceptCompression, e.sendCompression, !0),
              contextValues: null != a ? a : Ze(),
              message: s
            },
            next: async t => {
              const r = await e.httpClient({
                  url: t.url,
                  method: "POST",
                  header: t.header,
                  signal: t.signal,
                  body: I(t.message, O(l.getI(e.useBinaryFormat)), M(e.sendCompression, e.compressMinBytes), (function (e) {
                    return N(this, arguments, (function* () {
                      var t, n, r, o;
                      try {
                        for (var i, s = !0, a = _(e); !(t = (i = yield S(a.next())).done); s = !0) {
                          o = i.value, s = !1;
                          const {
                            flags: e,
                            data: t
                          } = o;
                          yield yield S(b(e, t));
                        }
                      } catch (e) {
                        n = {
                          error: e
                        };
                      } finally {
                        try {
                          s || t || !(r = a.return) || (yield S(r.call(a)));
                        } finally {
                          if (n) throw n.error;
                        }
                      }
                    }));
                  }), {
                    propagateDownStreamError: !0
                  })
                }),
                {
                  compression: o
                } = Be(n.kind, e.acceptCompression, e.useBinaryFormat, r.status, r.header),
                i = Object.assign(Object.assign({}, t), {
                  header: r.header,
                  trailer: new Headers(),
                  message: I(r.body, (s = e.readMaxBytes, function (e) {
                    return N(this, arguments, (function* () {
                      var t, n, r, o;
                      const i = T(s);
                      try {
                        for (var a, l = !0, c = _(e); !(t = (a = yield S(c.next())).done); l = !0) {
                          o = a.value, l = !1;
                          const e = o;
                          for (const t of i.decode(e)) yield yield S(t);
                        }
                      } catch (e) {
                        n = {
                          error: e
                        };
                      } finally {
                        try {
                          l || t || !(r = c.return) || (yield S(r.call(c)));
                        } finally {
                          if (n) throw n.error;
                        }
                      }
                      if (i.byteLength > 0) throw new f("protocol error: incomplete envelope", u.InvalidArgument);
                    }));
                  }), F(null != o ? o : null, e.readMaxBytes), P(l.getO(e.useBinaryFormat), 2, c), (function (e) {
                    return tt(this, arguments, (function* () {
                      var t, n, o, s;
                      let a = !1;
                      try {
                        for (var l, c = !0, p = Qe(e); !(t = (l = yield et(p.next())).done); c = !0) {
                          s = l.value, c = !1;
                          const e = s;
                          if (e.end) {
                            if (a) throw new f("protocol error: received extra EndStreamResponse", u.InvalidArgument);
                            if (a = !0, e.value.error) {
                              const t = e.value.error;
                              throw r.header.forEach((e, n) => {
                                t.metadata.append(n, e);
                              }), t;
                            }
                            e.value.metadata.forEach((e, t) => i.trailer.set(t, e));
                          } else {
                            if (a) throw new f("protocol error: received extra message after EndStreamResponse", u.InvalidArgument);
                            yield yield et(e.value);
                          }
                        }
                      } catch (e) {
                        n = {
                          error: e
                        };
                      } finally {
                        try {
                          c || t || !(o = p.return) || (yield et(o.call(p)));
                        } finally {
                          if (n) throw n.error;
                        }
                      }
                      if (!a) throw new f("protocol error: missing EndStreamResponse", u.InvalidArgument);
                    }));
                  }), {
                    propagateDownStreamError: !0
                  })
                });
              var s;
              return i;
            }
          });
        }
      };
    }
    function rt(e) {
      return nt(Te(e));
    }
    function ot(e, t) {
      if (!e) throw new Error(t);
    }
    function it(e) {
      if ("number" != typeof e) throw new Error("invalid int 32: " + typeof e);
      if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648) throw new Error("invalid int 32: " + e);
    }
    function st(e) {
      if ("number" != typeof e) throw new Error("invalid uint 32: " + typeof e);
      if (!Number.isInteger(e) || e > 4294967295 || e < 0) throw new Error("invalid uint 32: " + e);
    }
    function at(e) {
      if ("number" != typeof e) throw new Error("invalid float 32: " + typeof e);
      if (Number.isFinite(e) && (e > 34028234663852886e22 || e < -34028234663852886e22)) throw new Error("invalid float 32: " + e);
    }
    const ut = Symbol("@bufbuild/protobuf/enum-type");
    function lt(e) {
      const t = e[ut];
      return ot(t, "missing enum type on enum object"), t;
    }
    function ct(e, t, n, r) {
      e[ut] = pt(t, n.map(t => ({
        no: t.no,
        name: t.name,
        localName: e[t.no]
      })), r);
    }
    function pt(e, t, n) {
      const r = Object.create(null),
        o = Object.create(null),
        i = [];
      for (const e of t) {
        const t = ft(e);
        i.push(t), r[e.name] = t, o[e.no] = t;
      }
      return {
        typeName: e,
        values: i,
        findName: e => r[e],
        findNumber: e => o[e]
      };
    }
    function dt(e, t, n) {
      const r = {};
      for (const e of t) {
        const t = ft(e);
        r[t.localName] = t.no, r[t.no] = t.localName;
      }
      return ct(r, e, t, n), r;
    }
    function ft(e) {
      return "localName" in e ? e : {
        ...e,
        localName: e.name
      };
    }
    class mt {
      equals(e) {
        return this.getType().runtime.util.equals(this.getType(), this, e);
      }
      clone() {
        return this.getType().runtime.util.clone(this);
      }
      fromBinary(e, t) {
        const n = this.getType().runtime.bin,
          r = n.makeReadOptions(t);
        return n.readMessage(this, r.readerFactory(e), e.byteLength, r), this;
      }
      fromJson(e, t) {
        const n = this.getType(),
          r = n.runtime.json,
          o = r.makeReadOptions(t);
        return r.readMessage(n, e, o, this), this;
      }
      fromJsonString(e, t) {
        let n;
        try {
          n = JSON.parse(e);
        } catch (e) {
          throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
        }
        return this.fromJson(n, t);
      }
      toBinary(e) {
        const t = this.getType().runtime.bin,
          n = t.makeWriteOptions(e),
          r = n.writerFactory();
        return t.writeMessage(this, r, n), r.finish();
      }
      toJson(e) {
        const t = this.getType().runtime.json,
          n = t.makeWriteOptions(e);
        return t.writeMessage(this, n);
      }
      toJsonString(e) {
        const t = this.toJson(e);
        return JSON.stringify(t, null, e?.prettySpaces ?? 0);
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
    function ht() {
      let e = 0,
        t = 0;
      for (let n = 0; n < 28; n += 7) {
        let r = this.buf[this.pos++];
        if (e |= (127 & r) << n, !(128 & r)) return this.assertBounds(), [e, t];
      }
      let n = this.buf[this.pos++];
      if (e |= (15 & n) << 28, t = (112 & n) >> 4, !(128 & n)) return this.assertBounds(), [e, t];
      for (let n = 3; n <= 31; n += 7) {
        let r = this.buf[this.pos++];
        if (t |= (127 & r) << n, !(128 & r)) return this.assertBounds(), [e, t];
      }
      throw new Error("invalid varint");
    }
    function gt(e, t, n) {
      for (let r = 0; r < 28; r += 7) {
        const o = e >>> r,
          i = !(o >>> 7 == 0 && 0 == t),
          s = 255 & (i ? 128 | o : o);
        if (n.push(s), !i) return;
      }
      const r = e >>> 28 & 15 | (7 & t) << 4,
        o = !!(t >> 3);
      if (n.push(255 & (o ? 128 | r : r)), o) {
        for (let e = 3; e < 31; e += 7) {
          const r = t >>> e,
            o = !(r >>> 7 == 0),
            i = 255 & (o ? 128 | r : r);
          if (n.push(i), !o) return;
        }
        n.push(t >>> 31 & 1);
      }
    }
    const yt = 4294967296;
    function Tt(e) {
      const t = "-" === e[0];
      t && (e = e.slice(1));
      const n = 1e6;
      let r = 0,
        o = 0;
      function i(t, i) {
        const s = Number(e.slice(t, i));
        o *= n, r = r * n + s, r >= yt && (o += r / yt | 0, r %= yt);
      }
      return i(-24, -18), i(-18, -12), i(-12, -6), i(-6), t ? vt(r, o) : Et(r, o);
    }
    function wt(e, t) {
      if ({
        lo: e,
        hi: t
      } = function (e, t) {
        return {
          lo: e >>> 0,
          hi: t >>> 0
        };
      }(e, t), t <= 2097151) return String(yt * t + e);
      const n = 16777215 & (e >>> 24 | t << 8),
        r = t >> 16 & 65535;
      let o = (16777215 & e) + 6777216 * n + 6710656 * r,
        i = n + 8147497 * r,
        s = 2 * r;
      const a = 1e7;
      return o >= a && (i += Math.floor(o / a), o %= a), i >= a && (s += Math.floor(i / a), i %= a), s.toString() + bt(i) + bt(o);
    }
    function Et(e, t) {
      return {
        lo: 0 | e,
        hi: 0 | t
      };
    }
    function vt(e, t) {
      return t = ~t, e ? e = 1 + ~e : t += 1, Et(e, t);
    }
    const bt = e => {
      const t = String(e);
      return "0000000".slice(t.length) + t;
    };
    function _t(e, t) {
      if (e >= 0) {
        for (; e > 127;) t.push(127 & e | 128), e >>>= 7;
        t.push(e);
      } else {
        for (let n = 0; n < 9; n++) t.push(127 & e | 128), e >>= 7;
        t.push(1);
      }
    }
    function St() {
      let e = this.buf[this.pos++],
        t = 127 & e;
      if (!(128 & e)) return this.assertBounds(), t;
      if (e = this.buf[this.pos++], t |= (127 & e) << 7, !(128 & e)) return this.assertBounds(), t;
      if (e = this.buf[this.pos++], t |= (127 & e) << 14, !(128 & e)) return this.assertBounds(), t;
      if (e = this.buf[this.pos++], t |= (127 & e) << 21, !(128 & e)) return this.assertBounds(), t;
      e = this.buf[this.pos++], t |= (15 & e) << 28;
      for (let t = 5; 128 & e && t < 10; t++) e = this.buf[this.pos++];
      if (128 & e) throw new Error("invalid varint");
      return this.assertBounds(), t >>> 0;
    }
    const Nt = function () {
      const e = new DataView(new ArrayBuffer(8));
      if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
        const t = BigInt("-9223372036854775808"),
          n = BigInt("9223372036854775807"),
          r = BigInt("0"),
          o = BigInt("18446744073709551615");
        return {
          zero: BigInt(0),
          supported: !0,
          parse(e) {
            const r = "bigint" == typeof e ? e : BigInt(e);
            if (r > n || r < t) throw new Error(`int64 invalid: ${e}`);
            return r;
          },
          uParse(e) {
            const t = "bigint" == typeof e ? e : BigInt(e);
            if (t > o || t < r) throw new Error(`uint64 invalid: ${e}`);
            return t;
          },
          enc(t) {
            return e.setBigInt64(0, this.parse(t), !0), {
              lo: e.getInt32(0, !0),
              hi: e.getInt32(4, !0)
            };
          },
          uEnc(t) {
            return e.setBigInt64(0, this.uParse(t), !0), {
              lo: e.getInt32(0, !0),
              hi: e.getInt32(4, !0)
            };
          },
          dec: (t, n) => (e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigInt64(0, !0)),
          uDec: (t, n) => (e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigUint64(0, !0))
        };
      }
      const t = e => ot(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
        n = e => ot(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
      return {
        zero: "0",
        supported: !1,
        parse: e => ("string" != typeof e && (e = e.toString()), t(e), e),
        uParse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
        enc: e => ("string" != typeof e && (e = e.toString()), t(e), Tt(e)),
        uEnc: e => ("string" != typeof e && (e = e.toString()), n(e), Tt(e)),
        dec: (e, t) => function (e, t) {
          let n = Et(e, t);
          const r = 2147483648 & n.hi;
          r && (n = vt(n.lo, n.hi));
          const o = wt(n.lo, n.hi);
          return r ? "-" + o : o;
        }(e, t),
        uDec: (e, t) => wt(e, t)
      };
    }();
    var kt = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(kt || {}),
      It = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(It || {});
    function Ot(e, t, n) {
      if (t === n) return !0;
      if (e == kt.BYTES) {
        if (!(t instanceof Uint8Array && n instanceof Uint8Array)) return !1;
        if (t.length !== n.length) return !1;
        for (let e = 0; e < t.length; e++) if (t[e] !== n[e]) return !1;
        return !0;
      }
      switch (e) {
        case kt.UINT64:
        case kt.FIXED64:
        case kt.INT64:
        case kt.SFIXED64:
        case kt.SINT64:
          return t == n;
      }
      return !1;
    }
    function Pt(e, t) {
      switch (e) {
        case kt.BOOL:
          return !1;
        case kt.UINT64:
        case kt.FIXED64:
        case kt.INT64:
        case kt.SFIXED64:
        case kt.SINT64:
          return 0 == t ? Nt.zero : "0";
        case kt.DOUBLE:
        case kt.FLOAT:
          return 0;
        case kt.BYTES:
          return new Uint8Array(0);
        case kt.STRING:
          return "";
        default:
          return 0;
      }
    }
    function Mt(e, t) {
      switch (e) {
        case kt.BOOL:
          return !1 === t;
        case kt.STRING:
          return "" === t;
        case kt.BYTES:
          return t instanceof Uint8Array && !t.byteLength;
        default:
          return 0 == t;
      }
    }
    function Ft(e) {
      const t = e.field.localName,
        n = Object.create(null);
      return n[t] = function (e) {
        const t = e.field;
        if (t.repeated) return [];
        if (void 0 !== t.default) return t.default;
        switch (t.kind) {
          case "enum":
            return t.T.values[0].no;
          case "scalar":
            return Pt(t.T, t.L);
          case "message":
            const e = t.T,
              n = new e();
            return e.fieldWrapper ? e.fieldWrapper.unwrapField(n) : n;
          case "map":
            throw "map fields are not allowed to be extensions";
        }
      }(e), [n, () => n[t]];
    }
    let Rt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
      Dt = [];
    for (let e = 0; e < Rt.length; e++) Dt[Rt[e].charCodeAt(0)] = e;
    Dt["-".charCodeAt(0)] = Rt.indexOf("+"), Dt["_".charCodeAt(0)] = Rt.indexOf("/");
    const At = {
      dec(e) {
        let t = 3 * e.length / 4;
        "=" == e[e.length - 2] ? t -= 2 : "=" == e[e.length - 1] && (t -= 1);
        let n,
          r = new Uint8Array(t),
          o = 0,
          i = 0,
          s = 0;
        for (let t = 0; t < e.length; t++) {
          if (n = Dt[e.charCodeAt(t)], void 0 === n) switch (e[t]) {
            case "=":
              i = 0;
            case "\n":
            case "\r":
            case "\t":
            case " ":
              continue;
            default:
              throw Error("invalid base64 string.");
          }
          switch (i) {
            case 0:
              s = n, i = 1;
              break;
            case 1:
              r[o++] = s << 2 | (48 & n) >> 4, s = n, i = 2;
              break;
            case 2:
              r[o++] = (15 & s) << 4 | (60 & n) >> 2, s = n, i = 3;
              break;
            case 3:
              r[o++] = (3 & s) << 6 | n, i = 0;
          }
        }
        if (1 == i) throw Error("invalid base64 string.");
        return r.subarray(0, o);
      },
      enc(e) {
        let t,
          n = "",
          r = 0,
          o = 0;
        for (let i = 0; i < e.length; i++) switch (t = e[i], r) {
          case 0:
            n += Rt[t >> 2], o = (3 & t) << 4, r = 1;
            break;
          case 1:
            n += Rt[o | t >> 4], o = (15 & t) << 2, r = 2;
            break;
          case 2:
            n += Rt[o | t >> 6], n += Rt[63 & t], r = 0;
        }
        return r && (n += Rt[o], n += "=", 1 == r && (n += "=")), n;
      }
    };
    function Bt(e, t, n) {
      xt(t, e);
      const r = t.runtime.bin.makeReadOptions(n),
        o = function (e, t) {
          if (!t.repeated && ("enum" == t.kind || "scalar" == t.kind)) {
            for (let n = e.length - 1; n >= 0; --n) if (e[n].no == t.no) return [e[n]];
            return [];
          }
          return e.filter(e => e.no === t.no);
        }(e.getType().runtime.bin.listUnknownFields(e), t.field),
        [i, s] = Ft(t);
      for (const e of o) t.runtime.bin.readField(i, r.readerFactory(e.data), t.field, e.wireType, r);
      return s();
    }
    function Ut(e, t, n, r) {
      xt(t, e);
      const o = t.runtime.bin.makeReadOptions(r),
        i = t.runtime.bin.makeWriteOptions(r);
      if (Jt(e, t)) {
        const n = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != t.field.no);
        e.getType().runtime.bin.discardUnknownFields(e);
        for (const t of n) e.getType().runtime.bin.onUnknownField(e, t.no, t.wireType, t.data);
      }
      const s = i.writerFactory();
      let a = t.field;
      a.opt || a.repeated || "enum" != a.kind && "scalar" != a.kind || (a = {
        ...t.field,
        opt: !0
      }), t.runtime.bin.writeField(a, n, s, i);
      const u = o.readerFactory(s.finish());
      for (; u.pos < u.len;) {
        const [t, n] = u.tag(),
          r = u.skip(n, t);
        e.getType().runtime.bin.onUnknownField(e, t, n, r);
      }
    }
    function Jt(e, t) {
      const n = e.getType();
      return t.extendee.typeName === n.typeName && !!n.runtime.bin.listUnknownFields(e).find(e => e.no == t.field.no);
    }
    function xt(e, t) {
      ot(e.extendee.typeName == t.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
    }
    function Lt(e, t) {
      const n = e.localName;
      if (e.repeated) return t[n].length > 0;
      if (e.oneof) return t[e.oneof.localName].case === n;
      switch (e.kind) {
        case "enum":
        case "scalar":
          return e.opt || e.req ? void 0 !== t[n] : "enum" == e.kind ? t[n] !== e.T.values[0].no : !Mt(e.T, t[n]);
        case "message":
          return void 0 !== t[n];
        case "map":
          return Object.keys(t[n]).length > 0;
      }
    }
    function Ct(e, t) {
      const n = e.localName,
        r = !e.opt && !e.req;
      if (e.repeated) t[n] = [];else if (e.oneof) t[e.oneof.localName] = {
        case: void 0
      };else switch (e.kind) {
        case "map":
          t[n] = {};
          break;
        case "enum":
          t[n] = r ? e.T.values[0].no : void 0;
          break;
        case "scalar":
          t[n] = r ? Pt(e.T, e.L) : void 0;
          break;
        case "message":
          t[n] = void 0;
      }
    }
    function jt(e, t) {
      if (null === e || "object" != typeof e) return !1;
      if (!Object.getOwnPropertyNames(mt.prototype).every(t => t in e && "function" == typeof e[t])) return !1;
      const n = e.getType();
      return null !== n && "function" == typeof n && "typeName" in n && "string" == typeof n.typeName && (void 0 === t || n.typeName == t.typeName);
    }
    function qt(e, t) {
      const n = jt(t);
      return n || e.fieldWrapper ? n || !e.fieldWrapper ? t : e.fieldWrapper.wrapField(t) : new e(t);
    }
    kt.DOUBLE, kt.FLOAT, kt.INT64, kt.UINT64, kt.INT32, kt.UINT32, kt.BOOL, kt.STRING, kt.BYTES;
    const Vt = {
        ignoreUnknownFields: !1
      },
      Yt = {
        emitDefaultValues: !1,
        enumAsInteger: !1,
        useProtoFieldName: !1,
        prettySpaces: 0
      };
    function Gt(e) {
      return e ? {
        ...Vt,
        ...e
      } : Vt;
    }
    function $t(e) {
      return e ? {
        ...Yt,
        ...e
      } : Yt;
    }
    const Kt = Symbol(),
      Wt = Symbol();
    function Xt(e) {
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
    function Ht(e, t, n, r, o) {
      let i = n.localName;
      if (n.repeated) {
        if (ot("map" != n.kind), null === t) return;
        if (!Array.isArray(t)) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: ${Xt(t)}`);
        const s = e[i];
        for (const e of t) {
          if (null === e) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: ${Xt(e)}`);
          switch (n.kind) {
            case "message":
              s.push(n.T.fromJson(e, r));
              break;
            case "enum":
              const t = Qt(n.T, e, r.ignoreUnknownFields, !0);
              t !== Wt && s.push(t);
              break;
            case "scalar":
              try {
                s.push(Zt(n.T, e, n.L, !0));
              } catch (t) {
                let r = `cannot decode field ${o.typeName}.${n.name} from JSON: ${Xt(e)}`;
                throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
              }
          }
        }
      } else if ("map" == n.kind) {
        if (null === t) return;
        if ("object" != typeof t || Array.isArray(t)) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: ${Xt(t)}`);
        const s = e[i];
        for (const [e, i] of Object.entries(t)) {
          if (null === i) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: map value null`);
          let a;
          try {
            a = zt(n.K, e);
          } catch (e) {
            let r = `cannot decode map key for field ${o.typeName}.${n.name} from JSON: ${Xt(t)}`;
            throw e instanceof Error && e.message.length > 0 && (r += `: ${e.message}`), new Error(r);
          }
          switch (n.V.kind) {
            case "message":
              s[a] = n.V.T.fromJson(i, r);
              break;
            case "enum":
              const e = Qt(n.V.T, i, r.ignoreUnknownFields, !0);
              e !== Wt && (s[a] = e);
              break;
            case "scalar":
              try {
                s[a] = Zt(n.V.T, i, It.BIGINT, !0);
              } catch (e) {
                let r = `cannot decode map value for field ${o.typeName}.${n.name} from JSON: ${Xt(t)}`;
                throw e instanceof Error && e.message.length > 0 && (r += `: ${e.message}`), new Error(r);
              }
          }
        }
      } else switch (n.oneof && (e = e[n.oneof.localName] = {
        case: i
      }, i = "value"), n.kind) {
        case "message":
          const s = n.T;
          if (null === t && "google.protobuf.Value" != s.typeName) return;
          let a = e[i];
          jt(a) ? a.fromJson(t, r) : (e[i] = a = s.fromJson(t, r), s.fieldWrapper && !n.oneof && (e[i] = s.fieldWrapper.unwrapField(a)));
          break;
        case "enum":
          const u = Qt(n.T, t, r.ignoreUnknownFields, !1);
          switch (u) {
            case Kt:
              Ct(n, e);
              break;
            case Wt:
              break;
            default:
              e[i] = u;
          }
          break;
        case "scalar":
          try {
            const r = Zt(n.T, t, n.L, !1);
            if (r === Kt) Ct(n, e);else e[i] = r;
          } catch (e) {
            let r = `cannot decode field ${o.typeName}.${n.name} from JSON: ${Xt(t)}`;
            throw e instanceof Error && e.message.length > 0 && (r += `: ${e.message}`), new Error(r);
          }
      }
    }
    function zt(e, t) {
      if (e === kt.BOOL) switch (t) {
        case "true":
          t = !0;
          break;
        case "false":
          t = !1;
      }
      return Zt(e, t, It.BIGINT, !0).toString();
    }
    function Zt(e, t, n, r) {
      if (null === t) return r ? Pt(e, n) : Kt;
      switch (e) {
        case kt.DOUBLE:
        case kt.FLOAT:
          if ("NaN" === t) return Number.NaN;
          if ("Infinity" === t) return Number.POSITIVE_INFINITY;
          if ("-Infinity" === t) return Number.NEGATIVE_INFINITY;
          if ("" === t) break;
          if ("string" == typeof t && t.trim().length !== t.length) break;
          if ("string" != typeof t && "number" != typeof t) break;
          const r = Number(t);
          if (Number.isNaN(r)) break;
          if (!Number.isFinite(r)) break;
          return e == kt.FLOAT && at(r), r;
        case kt.INT32:
        case kt.FIXED32:
        case kt.SFIXED32:
        case kt.SINT32:
        case kt.UINT32:
          let o;
          if ("number" == typeof t ? o = t : "string" == typeof t && t.length > 0 && t.trim().length === t.length && (o = Number(t)), void 0 === o) break;
          return e == kt.UINT32 || e == kt.FIXED32 ? st(o) : it(o), o;
        case kt.INT64:
        case kt.SFIXED64:
        case kt.SINT64:
          if ("number" != typeof t && "string" != typeof t) break;
          const i = Nt.parse(t);
          return n ? i.toString() : i;
        case kt.FIXED64:
        case kt.UINT64:
          if ("number" != typeof t && "string" != typeof t) break;
          const s = Nt.uParse(t);
          return n ? s.toString() : s;
        case kt.BOOL:
          if ("boolean" != typeof t) break;
          return t;
        case kt.STRING:
          if ("string" != typeof t) break;
          try {
            encodeURIComponent(t);
          } catch (e) {
            throw new Error("invalid UTF8");
          }
          return t;
        case kt.BYTES:
          if ("" === t) return new Uint8Array(0);
          if ("string" != typeof t) break;
          return At.dec(t);
      }
      throw new Error();
    }
    function Qt(e, t, n, r) {
      if (null === t) return "google.protobuf.NullValue" == e.typeName ? 0 : r ? e.values[0].no : Kt;
      switch (typeof t) {
        case "number":
          if (Number.isInteger(t)) return t;
          break;
        case "string":
          const r = e.findName(t);
          if (void 0 !== r) return r.no;
          if (n) return Wt;
      }
      throw new Error(`cannot decode enum ${e.typeName} from JSON: ${Xt(t)}`);
    }
    function en(e) {
      return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
    }
    function tn(e, t, n) {
      if ("map" == e.kind) {
        ot("object" == typeof t && null != t);
        const r = {},
          o = Object.entries(t);
        switch (e.V.kind) {
          case "scalar":
            for (const [t, n] of o) r[t.toString()] = rn(e.V.T, n);
            break;
          case "message":
            for (const [e, t] of o) r[e.toString()] = t.toJson(n);
            break;
          case "enum":
            const t = e.V.T;
            for (const [e, i] of o) r[e.toString()] = nn(t, i, n.enumAsInteger);
        }
        return n.emitDefaultValues || o.length > 0 ? r : void 0;
      }
      if (e.repeated) {
        ot(Array.isArray(t));
        const r = [];
        switch (e.kind) {
          case "scalar":
            for (let n = 0; n < t.length; n++) r.push(rn(e.T, t[n]));
            break;
          case "enum":
            for (let o = 0; o < t.length; o++) r.push(nn(e.T, t[o], n.enumAsInteger));
            break;
          case "message":
            for (let e = 0; e < t.length; e++) r.push(t[e].toJson(n));
        }
        return n.emitDefaultValues || r.length > 0 ? r : void 0;
      }
      switch (e.kind) {
        case "scalar":
          return rn(e.T, t);
        case "enum":
          return nn(e.T, t, n.enumAsInteger);
        case "message":
          return qt(e.T, t).toJson(n);
      }
    }
    function nn(e, t, n) {
      if (ot("number" == typeof t), "google.protobuf.NullValue" == e.typeName) return null;
      if (n) return t;
      const r = e.findNumber(t);
      return r?.name ?? t;
    }
    function rn(e, t) {
      switch (e) {
        case kt.INT32:
        case kt.SFIXED32:
        case kt.SINT32:
        case kt.FIXED32:
        case kt.UINT32:
          return ot("number" == typeof t), t;
        case kt.FLOAT:
        case kt.DOUBLE:
          return ot("number" == typeof t), Number.isNaN(t) ? "NaN" : t === Number.POSITIVE_INFINITY ? "Infinity" : t === Number.NEGATIVE_INFINITY ? "-Infinity" : t;
        case kt.STRING:
          return ot("string" == typeof t), t;
        case kt.BOOL:
          return ot("boolean" == typeof t), t;
        case kt.UINT64:
        case kt.FIXED64:
        case kt.INT64:
        case kt.SFIXED64:
        case kt.SINT64:
          return ot("bigint" == typeof t || "string" == typeof t || "number" == typeof t), t.toString();
        case kt.BYTES:
          return ot(t instanceof Uint8Array), At.enc(t);
      }
    }
    var on = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(on || {});