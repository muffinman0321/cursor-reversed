2682(e, t, r) {
    const {
        nv: n,
        NumericValue: s,
        calculateBodyLength: i,
        generateIdempotencyToken: o,
        fromBase64: a,
        _parseEpochTimestamp: c
      } = r(96851),
      {
        hasOwn: l,
        getSmithyContext: u
      } = r(11255),
      {
        HttpRequest: d,
        collectBody: h,
        SerdeContext: f,
        RpcProtocol: p
      } = r(73931),
      {
        NormalizedSchema: g,
        deref: m,
        TypeRegistry: y
      } = r(93353),
      w = 20,
      S = 21,
      b = 22,
      v = 25,
      E = 26,
      x = 27,
      N = 31;
    function T(e) {
      return "undefined" != typeof Buffer ? Buffer.alloc(e) : new Uint8Array(e);
    }
    const _ = Symbol("@smithy/core/cbor::tagSymbol");
    function A(e) {
      return e[_] = !0, e;
    }
    const C = "undefined" != typeof Buffer,
      I = new TextDecoder();
    let R = T(0),
      k = !1,
      O = new DataView(R.buffer, R.byteOffset, R.byteLength),
      D = 0;
    function M(e, t) {
      if (e >= t) throw new Error("unexpected end of (decode) payload.");
      const r = (224 & R[e]) >> 5,
        s = 31 & R[e];
      if (31 === s && 2 <= r && r <= 5) return function (e, t) {
        const r = (224 & R[e]) >> 5,
          n = 31 & R[e];
        if (n === N) switch (r) {
          case 3:
            return function (e, t) {
              const r = [];
              for (const n = e += 1; e < t;) {
                if (255 === R[e]) {
                  const t = T(r.length);
                  return t.set(r, 0), D = e - n + 2, C ? t.toString("utf-8", 0, t.length) : I.decode(t);
                }
                const s = (224 & R[e]) >> 5,
                  i = 31 & R[e];
                if (3 !== s && q(s), i === N) throw new Error("nested indefinite string.");
                const o = U(e, t);
                e += D;
                for (let e = 0; e < o.length; ++e) r.push(o[e]);
              }
              throw new Error("expected break marker.");
            }(e, t);
          case 5:
            return function (e, t) {
              e += 1;
              const r = e,
                n = {};
              for (; e < t;) {
                if (255 === R[e]) return D = e - r + 2, n;
                const s = $(e, t);
                e += D, n[s] = M(e, t), e += D;
              }
              throw new Error("expected break marker.");
            }(e, t);
          case 4:
            return function (e, t) {
              const r = [];
              for (const n = e += 1; e < t;) {
                if (255 === R[e]) return D = e - n + 2, r;
                r.push(M(e, t)), e += D;
              }
              throw new Error("expected break marker.");
            }(e, t);
          case 2:
            return function (e, t) {
              const r = [];
              for (const n = e += 1; e < t;) {
                if (255 === R[e]) {
                  const t = T(r.length);
                  return t.set(r, 0), D = e - n + 2, t;
                }
                const s = (224 & R[e]) >> 5,
                  i = 31 & R[e];
                if (2 !== s && q(s), i === N) throw new Error("nested indefinite string.");
                const o = U(e, t);
                e += D;
                for (let e = 0; e < o.length; ++e) r.push(o[e]);
              }
              throw new Error("expected break marker.");
            }(e, t);
        }
      }(e, t);
      switch (r) {
        case 0:
        case 1:
        case 6:
          {
            let i, o;
            if (s < 24) i = s, o = 1;else switch (s) {
              case 24:
                t - e < 2 && V(1), i = R[e + 1], o = 2;
                break;
              case v:
                t - e < 3 && V(2), i = O.getUint16(e + 1), o = 3;
                break;
              case E:
                t - e < 5 && V(4), i = O.getUint32(e + 1), o = 5;
                break;
              case x:
                t - e < 9 && V(8);
                {
                  const t = O.getUint32(e + 1);
                  i = t < 2097152 ? 4294967296 * t + O.getUint32(e + 5) : O.getBigUint64(e + 1);
                }
                o = 9;
                break;
              default:
                z(s);
            }
            if (0 === r) return D = o, F(i);
            if (1 === r) {
              let e;
              return e = "bigint" == typeof i ? BigInt(-1) - i : -1 - i, D = o, F(e);
            }
            return function (e, t, r, s, i) {
              if (2 === r || 3 === r) {
                const n = B(e + i, t);
                let s = BigInt(0);
                const o = e + i + D;
                for (let e = o; e < o + n; ++e) s = s << BigInt(8) | BigInt(R[e]);
                return D = i + D + n, 3 === r ? -s - BigInt(1) : s;
              }
              if (4 === r) {
                const r = M(e + i, t),
                  [s, o] = r,
                  a = BigInt(o < 0 ? -1 : 1) * BigInt(o),
                  c = String(a),
                  l = o < 0 ? "-" : "";
                let u;
                if ("number" == typeof s && Math.abs(s) <= 2 ** 28) {
                  const e = s,
                    t = "0".repeat(Math.abs(e) + 1) + c;
                  u = 0 === e ? t : t.slice(0, t.length + e) + "." + t.slice(e), u = u.replace(/^0+/g, ""), "" === u && (u = "0"), "." === u[0] && (u = "0" + u), u = l + u;
                } else {
                  const e = BigInt(s);
                  if (1 === c.length) u = l + c + "e" + String(e);else {
                    const t = e + BigInt(c.length - 1);
                    u = l + c[0] + "." + c.slice(1) + "e" + String(t);
                  }
                }
                return D = i + D, n(u);
              }
              {
                const r = M(e + i, t);
                return D = i + D, A({
                  tag: F(s),
                  value: r
                });
              }
            }(e, t, s, i, o);
          }
        case 3:
          return $(e, t);
        case 5:
          return function (e, t) {
            const r = B(e, t);
            if (r < 25) return function (e, t, r) {
              const n = D;
              e += n;
              const s = e,
                i = {};
              for (let n = 0; n < r; ++n) {
                const r = $(e, t);
                e += D, i[r] = M(e, t), e += D;
              }
              return D = n + (e - s), i;
            }(e, t, r);
            return function (e, t, r) {
              const n = D;
              e += n;
              const s = e,
                i = Object.create(null);
              for (let n = 0; n < r; ++n) {
                const r = $(e, t),
                  n = (224 & R[e += D]) >> 5;
                i[r] = 3 === n ? $(e, t) : M(e, t), e += D;
              }
              return D = n + (e - s), Object.setPrototypeOf(i, Object.prototype), i;
            }(e, t, r);
          }(e, t);
        case 4:
          return function (e, t) {
            const r = B(e, t),
              n = D;
            e += n;
            const s = e,
              i = Array(r);
            for (let n = 0; n < r; ++n) i[n] = M(e, t), e += D;
            return D = n + (e - s), i;
          }(e, t);
        case 2:
          return U(e, t);
        default:
          return function (e, t) {
            const r = 31 & R[e];
            switch (r) {
              case S:
              case w:
                return D = 1, r === S;
              case b:
              case 23:
                return D = 1, null;
              case v:
                if (t - e < 3) throw new Error("incomplete float16 at end of buf.");
                return D = 3, function (e, t) {
                  const r = (124 & e) >> 2,
                    n = (3 & e) << 8 | t,
                    s = e >> 7 ? -1 : 1;
                  if (0 === r) return 0 === n ? 0 : s * (Math.pow(2, -14) * (n / 1024));
                  if (31 === r) return 0 === n ? s * (1 / 0) : NaN;
                  return s * (Math.pow(2, r - 15) * (1 + n / 1024));
                }(R[e + 1], R[e + 2]);
              case E:
                if (t - e < 5) throw new Error("incomplete float32 at end of buf.");
                return D = 5, O.getFloat32(e + 1);
              case x:
                if (t - e < 9) throw new Error("incomplete float64 at end of buf.");
                return D = 9, O.getFloat64(e + 1);
              default:
                z(r);
            }
          }(e, t);
      }
    }
    function $(e, t) {
      const r = B(e, t),
        n = D;
      return t - (e += n) < r && V(r), D = n + r, r < 24 ? function (e, t) {
        let r = t;
        for (let n = 0; n < t; ++n) r = 31 * r + R[e + n] | 0;
        const n = r >>> 0 & 2047,
          s = P[n];
        if (void 0 !== s && s.length === t) {
          let r = !0;
          for (let n = 0; n < t; ++n) if (s.charCodeAt(n) !== R[e + n]) {
            r = !1;
            break;
          }
          if (r) return j[n] = L, s;
        }
        const i = k ? R.toString("utf-8", e, e + t) : I.decode(R.subarray(e, e + t));
        j[n] !== L && (P[n] = i, j[n] = L);
        return i;
      }(e, r) : k ? R.toString("utf-8", e, e + r) : I.decode(R.subarray(e, e + r));
    }
    const P = new Array(2048),
      j = new Uint16Array(2048);
    let L = 0;
    function U(e, t) {
      const r = B(e, t),
        n = D;
      t - (e += n) < r && V(r);
      const s = R.subarray(e, e + r);
      return D = n + r, s;
    }
    function B(e, t) {
      const r = 31 & R[e];
      if (r < 24) return D = 1, r;
      switch (r) {
        case 24:
          return t - e < 2 && V(1), D = 2, R[e + 1];
        case v:
          return t - e < 3 && V(2), D = 3, O.getUint16(e + 1);
        case E:
          return t - e < 5 && V(4), D = 5, O.getUint32(e + 1);
        case x:
          return t - e < 9 && V(8), D = 9, function (e) {
            const t = Number(e);
            (t < Number.MIN_SAFE_INTEGER || Number.MAX_SAFE_INTEGER < t) && console.warn(new Error(`@smithy/core/cbor - truncating BigInt(${e}) to ${t} with loss of precision.`));
            return t;
          }(O.getBigUint64(e + 1));
        default:
          z(r);
      }
    }
    function F(e) {
      if ("number" == typeof e) return e;
      const t = Number(e);
      return Number.MIN_SAFE_INTEGER <= t && t <= Number.MAX_SAFE_INTEGER ? t : e;
    }
    function V(e) {
      throw new Error(`length ${e} greater than remaining buf len.`);
    }
    function z(e) {
      throw new Error(`unexpected minor value ${e}.`);
    }
    function q(e) {
      throw new Error(`unexpected major type ${e} in indefinite string.`);
    }
    const H = "undefined" != typeof Buffer,
      W = new Map();
    let G = 0,
      X = !1;
    let K = T(2048),
      Q = new DataView(K.buffer, K.byteOffset, K.byteLength),
      J = 0;
    function Z() {
      const e = T(J);
      return e.set(K.subarray(0, J), 0), J = 0, e;
    }
    function Y(e) {
      const t = K;
      K = T(e), t && (t.copy ? t.copy(K, 0, 0, t.byteLength) : K.set(t, 0)), Q = new DataView(K.buffer, K.byteOffset, K.byteLength);
    }
    function ee(e) {
      const t = W.get(e);
      if (void 0 !== t) return K.set(t.bytes, J), J += t.bytes.length, void (t.epoch = G);
      const r = J;
      ne(3, Buffer.byteLength(e)), J += K.write(e, J);
      const n = Uint8Array.prototype.slice.call(K, r, J);
      if (W.size >= 2048) {
        if (X) return;
        let e = 0;
        for (const [t, r] of W) {
          if (e >= 1024) break;
          r.epoch !== G && (W.delete(t), e++);
        }
        if (0 === e) return void (X = !0);
      }
      W.size < 2048 && W.set(e, {
        epoch: G,
        bytes: n
      });
    }
    function te(e) {
      K.byteLength - J < e && Y(J < 16e6 ? Math.max(4 * K.byteLength, K.byteLength + e) : K.byteLength + e + 16e6);
    }
    function re(e, t) {
      t < 24 ? K[J++] = e << 5 | t : t < 256 ? (K[J++] = e << 5 | 24, K[J++] = t) : t < 65536 ? (K[J++] = e << 5 | v, Q.setUint16(J, t), J += 2) : t < 4294967296 ? (K[J++] = e << 5 | E, Q.setUint32(J, t), J += 4) : (K[J++] = e << 5 | x, Q.setBigUint64(J, "bigint" == typeof t ? t : BigInt(t)), J += 8);
    }
    function ne(e, t) {
      if (t < 24) K[J++] = e << 5 | t;else if (t < 256) K[J++] = e << 5 | 24, K[J++] = t;else if (t < 65536) K[J++] = e << 5 | v, K[J++] = t >> 8, K[J++] = 255 & t;else if (t < 4294967296) K[J++] = e << 5 | E, Q.setUint32(J, t), J += 4;else {
        K[J++] = e << 5 | x;
        const r = t / 4294967296 | 0,
          n = t - 4294967296 * r | 0;
        Q.setUint32(J, r), Q.setUint32(J + 4, n), J += 8;
      }
    }
    const se = {
        deserialize: e => (L = L + 1 & 65535, R = e, k = C && R instanceof Buffer, O = new DataView(R.buffer, R.byteOffset, R.byteLength), M(0, e.length)),
        serialize(e) {
          G = G + 1 & 65535, X = !1;
          try {
            return function (e) {
              const t = [e];
              for (; t.length;) {
                const e = t.pop();
                if ("string" != typeof e) {
                  if (K.byteLength - J < 9 && te(64), "number" != typeof e) {
                    if ("bigint" != typeof e) {
                      if (null !== e) {
                        if ("boolean" != typeof e) {
                          if (void 0 === e) throw new Error("@smithy/core/cbor: client may not serialize undefined value.");
                          if (Array.isArray(e)) {
                            ne(4, e.length), te(9 * e.length + 64);
                            for (let r = e.length - 1; r >= 0; --r) t.push(e[r]);
                          } else if ("number" != typeof e.byteLength) {
                            if ("object" != typeof e) throw new Error(`data type ${e?.constructor?.name ?? typeof e} not compatible for encoding.`);
                            {
                              if (e instanceof s) {
                                let r = e.string,
                                  n = BigInt(0);
                                const s = r.search(/[eE]/);
                                -1 !== s && (n = BigInt(r.slice(s + 1)), r = r.slice(0, s));
                                const i = r.indexOf("."),
                                  o = -1 === i ? 0 : r.length - i - 1,
                                  a = n - BigInt(o),
                                  c = BigInt(r.replace(".", ""));
                                K[J++] = 196, ne(4, 2), t.push(c), t.push(a >= -0x20000000000000n && a <= 0x1fffffffffffffn ? Number(a) : a);
                                continue;
                              }
                              if (e[_]) {
                                if ("tag" in e && "value" in e) {
                                  t.push(e.value), re(6, e.tag);
                                  continue;
                                }
                                throw new Error("tag encountered with missing fields, need 'tag' and 'value', found: " + JSON.stringify(e));
                              }
                              const r = Object.keys(e),
                                n = r.length;
                              ne(5, n);
                              for (let s = n - 1; s >= 0; --s) t.push(e[r[s]]), t.push(r[s]);
                            }
                          } else te(2 * e.length + 9), ne(2, e.length), K.set(e, J), J += e.byteLength;
                        } else K[J++] = 224 | (e ? S : w);
                      } else K[J++] = 246;
                    } else {
                      const t = e >= 0,
                        r = t ? 0 : 1,
                        n = t ? e : -e - BigInt(1);
                      if (n < BigInt("18446744073709551616")) {
                        const e = Number(n);
                        e < 4294967296 ? ne(r, e) : (K[J++] = r << 5 | x, Q.setBigUint64(J, n), J += 8);
                      } else {
                        const e = n.toString(2),
                          r = new Uint8Array(Math.ceil(e.length / 8));
                        let s = n,
                          i = 0;
                        for (; r.byteLength - ++i >= 0;) r[r.byteLength - i] = Number(s & BigInt(255)), s >>= BigInt(8);
                        te(2 * r.byteLength + 16), K[J++] = t ? 194 : 195, re(2, r.byteLength), K.set(r, J), J += r.byteLength;
                      }
                    }
                  } else {
                    if (Number.isInteger(e) && e >= -9007199254740992 && e <= 9007199254740991) {
                      const t = e >= 0,
                        r = t ? 0 : 1,
                        n = t ? e : -e - 1;
                      if (n < 24) K[J++] = r << 5 | n;else if (n < 256) K[J++] = r << 5 | 24, K[J++] = n;else if (n < 65536) K[J++] = r << 5 | v, K[J++] = n >> 8, K[J++] = 255 & n;else if (n < 4294967296) K[J++] = r << 5 | E, Q.setUint32(J, n), J += 4;else {
                        K[J++] = r << 5 | x;
                        const e = n / 4294967296 | 0,
                          t = n - 4294967296 * e | 0;
                        Q.setUint32(J, e), Q.setUint32(J + 4, t), J += 8;
                      }
                      continue;
                    }
                    K[J++] = 251, Q.setFloat64(J, e), J += 8;
                  }
                } else {
                  const t = e.length;
                  if (H) te(3 * t + 9), t > 23 ? (re(3, Buffer.byteLength(e)), J += K.write(e, J)) : ee(e);else {
                    te(3 * t + 9);
                    const r = J,
                      n = new TextEncoder().encodeInto(e, K.subarray(J + 9)).written;
                    let s;
                    s = n < 24 ? 1 : n < 256 ? 2 : n < 65536 ? 3 : n < 4294967296 ? 5 : 9, s < 9 && K.copyWithin(r + s, r + 9, r + 9 + n), J = r, ne(3, n), J += n;
                  }
                }
              }
            }(e), Z();
          } catch (e) {
            throw Z(), e;
          }
        },
        resizeEncodingBuffer(e) {
          Y(e);
        }
      },
      ie = (e, t) => h(e, t).then(async e => {
        if (e.length) try {
          return se.deserialize(e);
        } catch (r) {
          throw Object.defineProperty(r, "$responseBodyText", {
            value: t.utf8Encoder(e)
          }), r;
        }
        return {};
      }),
      oe = e => A({
        tag: 1,
        value: e.getTime() / 1e3
      }),
      ae = (e, t) => {
        const r = e => {
          let t = e;
          return "number" == typeof t && (t = t.toString()), t.indexOf(",") >= 0 && (t = t.split(",")[0]), t.indexOf(":") >= 0 && (t = t.split(":")[0]), t.indexOf("#") >= 0 && (t = t.split("#")[1]), t;
        };
        if (void 0 !== t.__type) return r(t.__type);
        let n;
        for (const e in t) if (l(t, e) && "code" === e.toLowerCase()) {
          n = e;
          break;
        }
        return n && void 0 !== t[n] ? r(t[n]) : void 0;
      };
    class ce extends f {
      write(e, t) {
        ye = 0;
        ve(g.of(e), t, void 0, this.serdeContext);
      }
      flush() {
        const e = ge.subarray(0, ye);
        return ye = 0, ge = be(pe), me = new DataView(ge.buffer, ge.byteOffset, ge.byteLength), e;
      }
    }
    const le = Symbol.for("@smithy/cbor-struct-cache");
    function ue(e) {
      const t = e.getSchema(),
        r = t[le];
      if (r) return r;
      const n = [],
        s = [];
      for (const [t, r] of e.structIterator()) n.push(t), s.push(r);
      const i = new Array(n.length);
      for (let e = 0; e < n.length; ++e) i[e] = de(n[e]);
      const o = {
        memberNames: n,
        memberSchemas: s,
        encodedKeys: i
      };
      return t[le] = o, o;
    }
    function de(e) {
      let t;
      t = he ? Buffer.from(e, "utf-8") : new TextEncoder().encode(e);
      const r = t.length;
      let n;
      n = r < 24 ? 1 : r < 256 ? 2 : 3;
      const s = new Uint8Array(n + r);
      return 1 === n ? s[0] = 96 | r : 2 === n ? (s[0] = 120, s[1] = r) : (s[0] = 121, s[1] = r >> 8, s[2] = 255 & r), s.set(t, n), s;
    }
    const he = "undefined" != typeof Buffer,
      fe = new TextEncoder(),
      pe = 2048;
    let ge = he ? Buffer.allocUnsafe(pe) : new Uint8Array(pe),
      me = new DataView(ge.buffer, ge.byteOffset, ge.byteLength),
      ye = 0;
    const we = new Map();
    let Se = !1;
    function be(e) {
      return he ? Buffer.allocUnsafe(e) : new Uint8Array(e);
    }
    function ve(e, t, r, n) {
      if (null == t) return void 0 === t && e.isIdempotencyToken() ? void Ce(o()) : (Te(1), void (ge[ye++] = 246));
      if (e.isUnitSchema()) return Te(1), void _e(5, 0);
      if ("object" == typeof t) {
        if (e.isBlobSchema() && t instanceof Uint8Array) return void De(t);
        if (e.isTimestampSchema() && t instanceof Date) return void Pe(t);
        if (e.isStructSchema()) return void function (e, t, r) {
          if (e.isUnionSchema()) {
            let n = !1;
            for (const [s, i] of e.structIterator()) {
              const o = t[s];
              if (null != o) {
                Te(9), _e(5, 1), Ce(s), ve(i, o, e, r), n = !0;
                break;
              }
            }
            if (!n) {
              const {
                $unknown: e
              } = t;
              Array.isArray(e) ? (Te(9), _e(5, 1), Ce(e[0]), Ne(e[1])) : (Te(9), _e(5, 0));
            }
            return;
          }
          const n = ue(e),
            {
              memberNames: s,
              memberSchemas: i,
              encodedKeys: o
            } = n,
            a = s.length;
          let c;
          c = a < 24 ? 1 : a < 256 ? 2 : 3;
          Te(c);
          const u = ye;
          ye += c;
          let d = 0;
          for (let n = 0; n < a; ++n) {
            const a = t[s[n]];
            if (null == a && !i[n].isIdempotencyToken()) continue;
            const c = o[n];
            Te(c.length), ge.set(c, ye), ye += c.length, ve(i[n], a, e, r), ++d;
          }
          if ("string" == typeof t.__type) for (const e in t) l(t, e) && (s.includes(e) || (Ce(e), Ne(t[e]), ++d));
          1 === c ? ge[u] = 160 | d : 2 === c ? (ge[u] = 184, ge[u + 1] = d) : (ge[u] = 185, ge[u + 1] = d >> 8, ge[u + 2] = 255 & d);
        }(e, t, n);
        if (Array.isArray(t) && (e.isListSchema() || e.isDocumentSchema())) return void Ee(e, t, e.isDocumentSchema(), n);
        if (e.isMapSchema()) return void xe(e, t, !1, n);
        if (t instanceof Date) return void Pe(t);
        if (t instanceof Uint8Array) return void De(t);
        if (t instanceof s) return void $e(t);
        if (t[_]) {
          const e = t;
          return void Me(e.tag, e.value);
        }
        return e.isDocumentSchema() ? void (Array.isArray(t) ? Ee(e, t, !0, n) : xe(e, t, !0, n)) : e.isBigDecimalSchema() ? void Ne(t) : void xe(e, t, !0, n);
      }
      if ("string" != typeof t) return "number" == typeof t ? (Te(9), void (Number.isInteger(t) && t >= -9007199254740992 && t <= 9007199254740991 ? ke(t) : Re(t))) : "boolean" == typeof t ? (Te(1), void (ge[ye++] = 224 | (t ? S : w))) : void ("bigint" != typeof t ? Ce(String(t)) : Oe(t));
      if (e.isBlobSchema()) {
        De((n?.base64Decoder ?? a)(t));
      } else Ce(t);
    }
    function Ee(e, t, r, n) {
      const s = !!e.getMergedTraits().sparse,
        i = e.getValueSchema();
      if (r || s) {
        const e = [];
        for (let n = 0; n < t.length; ++n) {
          const i = t[n];
          r ? void 0 !== i && e.push(i) : (null != i || s) && e.push(i);
        }
        Te(9), _e(4, e.length);
        for (let t = 0; t < e.length; ++t) ve(i, e[t], 0, n);
      } else {
        let e = 0;
        for (let r = 0; r < t.length; ++r) null != t[r] && ++e;
        Te(9), _e(4, e);
        for (let e = 0; e < t.length; ++e) null != t[e] && ve(i, t[e], 0, n);
      }
    }
    function xe(e, t, r, n) {
      const s = !!e.getMergedTraits().sparse,
        i = e.getValueSchema(),
        o = [];
      for (const e in t) {
        if (!l(t, e)) continue;
        const n = t[e];
        (r ? void 0 !== n : null != n || s) && o.push(e);
      }
      Te(9), _e(5, o.length);
      for (let e = 0; e < o.length; ++e) {
        const r = o[e];
        Ce(r), ve(i, t[r], 0, n);
      }
    }
    function Ne(e) {
      if (null == e) return Te(1), void (ge[ye++] = 246);
      if ("string" != typeof e) {
        if ("number" == typeof e) return Te(9), void (Number.isInteger(e) && e >= -9007199254740992 && e <= 9007199254740991 ? ke(e) : Re(e));
        if ("boolean" == typeof e) return Te(1), void (ge[ye++] = 224 | (e ? S : w));
        if ("bigint" != typeof e) {
          if (e instanceof Uint8Array) De(e);else if (e instanceof Date) Pe(e);else if (e instanceof s) $e(e);else if (e[_]) {
            const t = e;
            Me(t.tag, t.value);
          } else if (Array.isArray(e)) {
            Te(9), _e(4, e.length);
            for (let t = 0; t < e.length; ++t) Ne(e[t]);
          } else if ("object" != typeof e) Ce(String(e));else {
            const t = Object.keys(e);
            Te(9), _e(5, t.length);
            for (let r = 0; r < t.length; ++r) Ce(t[r]), Ne(e[t[r]]);
          }
        } else Oe(e);
      } else Ce(e);
    }
    function Te(e) {
      if (ye + e > ge.length) {
        let t = 2 * ge.length;
        for (; t < ye + e;) t *= 2;
        const r = be(t);
        r.set(ge.subarray(0, ye)), ge = r, me = new DataView(r.buffer, r.byteOffset, r.byteLength);
      }
    }
    function _e(e, t) {
      if (t < 24) ge[ye++] = e << 5 | t;else if (t < 256) ge[ye++] = e << 5 | 24, ge[ye++] = t;else if (t < 65536) ge[ye++] = e << 5 | v, ge[ye++] = t >> 8, ge[ye++] = 255 & t;else if (t < 4294967296) ge[ye++] = e << 5 | E, me.setUint32(ye, t), ye += 4;else {
        ge[ye++] = e << 5 | x;
        const r = t / 4294967296 | 0,
          n = t - 4294967296 * r | 0;
        me.setUint32(ye, r), me.setUint32(ye + 4, n), ye += 8;
      }
    }
    function Ae(e, t) {
      const r = Number(t);
      r < 4294967296 ? _e(e, r) : (ge[ye++] = e << 5 | x, me.setBigUint64(ye, t), ye += 8);
    }
    function Ce(e) {
      const t = e.length;
      if (t <= 23) {
        const r = we.get(e);
        if (r) return Te(r.bytes.length), ge.set(r.bytes, ye), ye += r.bytes.length, void (r.epoch = 0);
        const n = ye;
        Ie(e, t);
        const s = ye,
          i = Uint8Array.prototype.slice.call(ge, n, s);
        if (we.size >= 2048) {
          if (Se) return;
          let e = 0;
          for (const [t, r] of we) {
            if (e >= 1024) break;
            0 !== r.epoch && (we.delete(t), ++e);
          }
          if (0 === e) return void (Se = !0);
        }
        we.size < 2048 && we.set(e, {
          epoch: 0,
          bytes: i
        });
      } else Ie(e, t);
    }
    function Ie(e, t) {
      if (he) {
        Te(3 * t + 9);
        _e(3, Buffer.byteLength(e)), ye += ge.write(e, ye);
      } else {
        Te(3 * t + 9);
        const r = ye,
          n = fe.encodeInto(e, ge.subarray(r + 9)).written;
        let s;
        s = n < 24 ? 1 : n < 256 ? 2 : n < 65536 ? 3 : n < 4294967296 ? 5 : 9, s < 9 && ge.copyWithin(r + s, r + 9, r + 9 + n), ye = r, _e(3, n), ye += n;
      }
    }
    function Re(e) {
      Te(9), ge[ye++] = 251, me.setFloat64(ye, e), ye += 8;
    }
    function ke(e) {
      Te(9);
      const t = e >= 0;
      _e(t ? 0 : 1, t ? e : -e - 1);
    }
    function Oe(e) {
      const t = e >= 0,
        r = t ? 0 : 1,
        n = t ? e : -e - BigInt(1);
      if (n < BigInt("18446744073709551616")) Te(9), Ae(r, n);else {
        const e = n.toString(2),
          r = Math.ceil(e.length / 8),
          s = new Uint8Array(r);
        let i = n;
        for (let e = r - 1; e >= 0; --e) s[e] = Number(i & BigInt(255)), i >>= BigInt(8);
        Te(r + 16), ge[ye++] = t ? 194 : 195, _e(2, r), ge.set(s, ye), ye += r;
      }
    }
    function De(e) {
      Te(e.length + 9), _e(2, e.length), ge.set(e, ye), ye += e.length;
    }
    function Me(e, t) {
      Te(9), "bigint" == typeof e ? Ae(6, e) : _e(6, e), Ne(t);
    }
    function $e(e) {
      let t = e.string,
        r = BigInt(0);
      const n = t.search(/[eE]/);
      -1 !== n && (r = BigInt(t.slice(n + 1)), t = t.slice(0, n));
      const s = t.indexOf("."),
        i = -1 === s ? 0 : t.length - s - 1,
        o = r - BigInt(i),
        a = BigInt(t.replace(".", ""));
      Te(9), ge[ye++] = 196, _e(4, 2), Te(9), o >= -0x20000000000000n && o <= 0x1fffffffffffffn ? ke(Number(o)) : Oe(o), Oe(a);
    }
    function Pe(e) {
      Te(18), _e(6, 1);
      const t = e.getTime() / 1e3;
      Number.isInteger(t) ? ke(t) : Re(t);
    }
    class je extends f {
      read(e, t) {
        return Be = t, Fe = Le && t instanceof Buffer, Ve = new DataView(t.buffer, t.byteOffset, t.byteLength), ze = 0, qe = t.length, Xe = Xe + 1 & 65535, Ke(g.of(e));
      }
      readValue(e, t) {
        return st(g.of(e), t);
      }
    }
    const Le = "undefined" != typeof Buffer,
      Ue = new TextDecoder();
    let Be = new Uint8Array(0),
      Fe = !1,
      Ve = new DataView(new ArrayBuffer(0)),
      ze = 0,
      qe = 0;
    const He = 2048,
      We = new Array(He),
      Ge = new Uint16Array(He);
    let Xe = 0;
    function Ke(e) {
      if (ze >= qe) throw new Error("unexpected end of CBOR payload.");
      const t = (224 & Be[ze]) >> 5;
      if ((31 & Be[ze]) === N && t >= 2 && t <= 5) return function (e, t) {
        switch (t) {
          case 3:
            return function () {
              ze += 1;
              const e = [];
              let t = 0;
              for (; ze < qe;) {
                if (255 === Be[ze]) {
                  ze += 1;
                  const r = new Uint8Array(t);
                  let n = 0;
                  for (let t = 0; t < e.length; ++t) r.set(e[t], n), n += e[t].length;
                  return Le ? Buffer.from(r.buffer, r.byteOffset, r.byteLength).toString("utf-8") : Ue.decode(r);
                }
                const r = et();
                e.push(r), t += r.length;
              }
              throw new Error("expected break marker.");
            }();
          case 2:
            return function () {
              ze += 1;
              const e = [];
              let t = 0;
              for (; ze < qe;) {
                if (255 === Be[ze]) {
                  ze += 1;
                  const r = new Uint8Array(t);
                  let n = 0;
                  for (let t = 0; t < e.length; ++t) r.set(e[t], n), n += e[t].length;
                  return r;
                }
                const r = et();
                e.push(r), t += r.length;
              }
              throw new Error("expected break marker.");
            }();
          case 4:
            return function (e) {
              ze += 1;
              const t = e.isListSchema() ? e.getValueSchema() : e,
                r = [];
              for (; ze < qe;) {
                if (255 === Be[ze]) return ze += 1, r;
                r.push(Ke(t));
              }
              throw new Error("expected break marker.");
            }(e);
          case 5:
            return function (e) {
              if (ze += 1, e.isStructSchema()) {
                const t = ue(e),
                  {
                    memberSchemas: r,
                    encodedKeys: n,
                    memberNames: s
                  } = t,
                  i = n.length,
                  o = e.isUnionSchema(),
                  a = {};
                let c,
                  u,
                  d = 0,
                  h = 0;
                for (; ze < qe;) {
                  if (255 === Be[ze]) {
                    if (ze += 1, o) {
                      let e = !0;
                      for (const t in a) if (l(a, t)) {
                        e = !1;
                        break;
                      }
                      e && 1 === d && (a.$unknown = [c, u]);
                    }
                    return a;
                  }
                  const e = Qe(n, i, h);
                  if (e >= 0) {
                    h = e + 1, h >= i && (h = 0);
                    const t = Ke(r[e]);
                    null != t && (a[s[e]] = t);
                  } else {
                    const e = tt(),
                      t = Ke(g.of(15));
                    "__type" !== e && (c = e, u = t, ++d);
                  }
                }
                throw new Error("expected break marker.");
              }
              const t = e.isMapSchema() ? e.getValueSchema() : e,
                r = {};
              for (; ze < qe;) {
                if (255 === Be[ze]) return ze += 1, r;
                r[tt()] = Ke(t);
              }
              throw new Error("expected break marker.");
            }(e);
          default:
            throw new Error(`unexpected indefinite length for major ${t}.`);
        }
      }(e, t);
      switch (t) {
        case 0:
          return rt(Ze());
        case 1:
          return function () {
            const e = Ze();
            if ("bigint" == typeof e) return BigInt(-1) - e;
            return -1 - e;
          }();
        case 2:
          return et();
        case 3:
          return tt();
        case 4:
          return function (e) {
            const t = Ye(),
              r = e.isListSchema() ? e.getValueSchema() : e,
              n = Array(t);
            for (let e = 0; e < t; ++e) n[e] = Ke(r);
            return n;
          }(e);
        case 5:
          return function (e) {
            const t = Ye();
            if (e.isStructSchema()) {
              return function (e, t, r) {
                const n = e.isUnionSchema(),
                  s = ue(e),
                  {
                    memberSchemas: i,
                    encodedKeys: o,
                    memberNames: a
                  } = s,
                  c = o.length,
                  u = {};
                let d,
                  h,
                  f = 0,
                  p = !1,
                  m = 0;
                for (let e = 0; e < t; ++e) {
                  const e = Qe(o, c, m);
                  if (e >= 0) {
                    m = e + 1, m >= c && (m = 0);
                    const t = Ke(i[e]);
                    null != t && (u[a[e]] = t);
                  } else {
                    const e = tt(),
                      t = Ke(g.of(15));
                    "__type" === e && "string" == typeof t ? p = !0 : (d = e, h = t, ++f);
                  }
                }
                if (n) {
                  let e = !0;
                  for (const t in u) if (l(u, t)) {
                    e = !1;
                    break;
                  }
                  e && 1 === f && (u.$unknown = [d, h]);
                } else if (p) {
                  ze = r;
                  const e = g.of(15);
                  for (let r = 0; r < t; ++r) {
                    const t = tt(),
                      r = Ke(e);
                    t in u || (u[t] = r);
                  }
                }
                return u;
              }(e, t, ze);
            }
            const r = e.isMapSchema() ? e.getValueSchema() : e,
              n = {};
            for (let e = 0; e < t; ++e) {
              n[tt()] = Ke(r);
            }
            return n;
          }(e);
        case 6:
          return function () {
            const e = Ze(),
              t = "bigint" == typeof e ? Number(e) : e;
            if (1 === t) {
              const e = Ke(g.of(15));
              return c(e);
            }
            if (2 === t || 3 === t) {
              const e = et();
              let r = BigInt(0);
              for (let t = 0; t < e.length; ++t) r = r << BigInt(8) | BigInt(e[t]);
              return 3 === t ? -r - BigInt(1) : r;
            }
            if (4 === t) {
              const e = Ke(g.of(15)),
                [t, r] = e,
                s = BigInt(r < 0 ? -1 : 1) * BigInt(r),
                i = String(s),
                o = r < 0 ? "-" : "";
              let a;
              if ("number" == typeof t && Math.abs(t) <= 2 ** 28) {
                const e = t,
                  r = "0".repeat(Math.abs(e) + 1) + i;
                a = 0 === e ? r : r.slice(0, r.length + e) + "." + r.slice(e), a = a.replace(/^0+/g, ""), "" === a && (a = "0"), "." === a[0] && (a = "0" + a), a = o + a;
              } else {
                const e = BigInt(t);
                if (1 === i.length) a = o + i + "e" + String(e);else {
                  const t = e + BigInt(i.length - 1);
                  a = o + i[0] + "." + i.slice(1) + "e" + String(t);
                }
              }
              return n(a);
            }
            const r = Ke(g.of(15));
            return {
              tag: rt(e),
              value: r
            };
          }();
        case 7:
          return function () {
            const e = ze,
              t = 31 & Be[e];
            switch (t) {
              case S:
                return ze = e + 1, !0;
              case w:
                return ze = e + 1, !1;
              case b:
              case 23:
                return ze = e + 1, null;
              case v:
                return qe - e < 3 && nt(2), ze = e + 3, function (e, t) {
                  const r = (124 & e) >> 2,
                    n = (3 & e) << 8 | t,
                    s = e >> 7 ? -1 : 1;
                  if (0 === r) return 0 === n ? 0 : s * (Math.pow(2, -14) * (n / 1024));
                  if (31 === r) return 0 === n ? s * (1 / 0) : NaN;
                  return s * (Math.pow(2, r - 15) * (1 + n / 1024));
                }(Be[e + 1], Be[e + 2]);
              case E:
                return qe - e < 5 && nt(4), ze = e + 5, Ve.getFloat32(e + 1);
              case x:
                return qe - e < 9 && nt(8), ze = e + 9, Ve.getFloat64(e + 1);
              default:
                throw new Error(`unexpected minor value ${t} for major 7.`);
            }
          }();
        default:
          throw new Error(`unexpected CBOR major type ${t}.`);
      }
    }
    function Qe(e, t, r) {
      const n = e[r];
      if (ze + n.length <= qe && Je(ze, n)) return ze += n.length, r;
      for (let n = 0; n < t; ++n) {
        if (n === r) continue;
        const t = e[n];
        if (ze + t.length <= qe && Je(ze, t)) return ze += t.length, n;
      }
      return -1;
    }
    function Je(e, t) {
      const r = t.length;
      if (Be[e] !== t[0]) return !1;
      for (let n = 1; n < r; ++n) if (Be[e + n] !== t[n]) return !1;
      return !0;
    }
    function Ze() {
      const e = 31 & Be[ze];
      if (e < 24) return ze += 1, e;
      switch (e) {
        case 24:
          return qe - ze < 2 && nt(1), ze += 2, Be[ze - 1];
        case v:
          return qe - ze < 3 && nt(2), ze += 3, Ve.getUint16(ze - 2);
        case E:
          return qe - ze < 5 && nt(4), ze += 5, Ve.getUint32(ze - 4);
        case x:
          {
            qe - ze < 9 && nt(8), ze += 9;
            const e = Ve.getUint32(ze - 8);
            return e < 2097152 ? 4294967296 * e + Ve.getUint32(ze - 4) : Ve.getBigUint64(ze - 8);
          }
        default:
          throw new Error(`unexpected minor value ${e}.`);
      }
    }
    function Ye() {
      const e = Ze();
      return "bigint" == typeof e ? Number(e) : e;
    }
    function et() {
      const e = Ye();
      qe - ze < e && nt(e);
      const t = ze;
      return ze += e, Be.subarray(t, t + e);
    }
    function tt() {
      const e = Ye();
      qe - ze < e && nt(e);
      const t = ze;
      return ze += e, e < 24 ? function (e, t) {
        let r = t;
        for (let n = 0; n < t; ++n) r = 31 * r + Be[e + n] | 0;
        const n = r >>> 0 & 2047,
          s = We[n];
        if (void 0 !== s && s.length === t) {
          let r = !0;
          for (let n = 0; n < t; ++n) if (s.charCodeAt(n) !== Be[e + n]) {
            r = !1;
            break;
          }
          if (r) return Ge[n] = Xe, s;
        }
        const i = Fe ? Be.toString("utf-8", e, e + t) : Ue.decode(Be.subarray(e, e + t));
        Ge[n] !== Xe && (We[n] = i, Ge[n] = Xe);
        return i;
      }(t, e) : Fe ? Be.toString("utf-8", t, t + e) : Ue.decode(Be.subarray(t, t + e));
    }
    function rt(e) {
      if ("number" == typeof e) return e;
      const t = Number(e);
      return Number.MIN_SAFE_INTEGER <= t && t <= Number.MAX_SAFE_INTEGER ? t : e;
    }
    function nt(e) {
      throw new Error(`CBOR: length ${e} greater than remaining buffer length.`);
    }
    function st(e, t) {
      if (e.isTimestampSchema()) {
        if ("number" == typeof t) return c(t);
        if ("object" == typeof t && null !== t && 1 === t.tag && "value" in t) return c(t.value);
      }
      if (e.isBlobSchema()) return t;
      if (void 0 === t || "boolean" == typeof t || "number" == typeof t || "string" == typeof t || "bigint" == typeof t || "symbol" == typeof t) return t;
      if ("object" != typeof t || null === t) return t;
      if ("byteLength" in t) return t;
      if (t instanceof Date) return t;
      if (t instanceof s) return t;
      if (e.isDocumentSchema()) return t;
      if (e.isListSchema()) {
        const r = e.getValueSchema(),
          n = [];
        for (const e of t) n.push(st(r, e));
        return n;
      }
      const r = {};
      if (e.isMapSchema()) {
        const n = e.getValueSchema();
        for (const e in t) l(t, e) && (r[e] = st(n, t[e]));
      } else if (e.isStructSchema()) {
        const n = e.isUnionSchema();
        let s;
        if (n) {
          s = new Set();
          for (const e in t) l(t, e) && "__type" !== e && s.add(e);
        }
        for (const [i, o] of e.structIterator()) n && s.delete(i), null != t[i] && (r[i] = st(o, t[i]));
        if (n && 1 === s?.size) {
          let e = !0;
          for (const t in r) if (l(r, t)) {
            e = !1;
            break;
          }
          if (e) {
            const e = s.values().next().value;
            r.$unknown = [e, t[e]];
          }
        } else if ("string" == typeof t.__type) for (const e in t) l(t, e) && (e in r || (r[e] = t[e]));
      }
      return r;
    }
    class it extends f {
      createSerializer() {
        const e = new ce();
        return e.setSerdeContext(this.serdeContext), e;
      }
      createDeserializer() {
        const e = new je();
        return e.setSerdeContext(this.serdeContext), e;
      }
    }
    t.SmithyRpcV2CborProtocol = class extends p {
      codec = new it();
      serializer = this.codec.createSerializer();
      deserializer = this.codec.createDeserializer();
      constructor({
        defaultNamespace: e,
        errorTypeRegistries: t
      }) {
        super({
          defaultNamespace: e,
          errorTypeRegistries: t
        });
      }
      getShapeId() {
        return "smithy.protocols#rpcv2Cbor";
      }
      getPayloadCodec() {
        return this.codec;
      }
      async serializeRequest(e, t, r) {
        const n = await super.serializeRequest(e, t, r);
        Object.assign(n.headers, {
          "content-type": this.getDefaultContentType(),
          "smithy-protocol": "rpc-v2-cbor",
          accept: this.getDefaultContentType()
        }), "unit" === m(e.input) ? (delete n.body, delete n.headers["content-type"]) : (n.body || (this.serializer.write(15, {}), n.body = this.serializer.flush()), n.body instanceof Uint8Array && (n.headers["content-length"] = String(n.body.byteLength)));
        const {
            service: s,
            operation: i
          } = u(r),
          o = `/service/${s}/operation/${i}`;
        return n.path.endsWith("/") ? n.path += o.slice(1) : n.path += o, n;
      }
      async deserializeResponse(e, t, r) {
        return super.deserializeResponse(e, t, r);
      }
      async handleError(e, t, r, n, s) {
        const i = ae(0, n) ?? "Unknown",
          o = {
            $metadata: s,
            $fault: r.statusCode <= 500 ? "client" : "server"
          };
        let a = this.options.defaultNamespace;
        i.includes("#") && ([a] = i.split("#"));
        const c = this.compositeErrorRegistry,
          l = y.for(a);
        let u;
        c.copyFrom(l);
        try {
          u = c.getSchema(i);
        } catch (e) {
          n.Message && (n.message = n.Message);
          const t = y.for("smithy.ts.sdk.synthetic." + a);
          c.copyFrom(t);
          const r = c.getBaseException();
          if (r) {
            const e = c.getErrorCtor(r);
            throw Object.assign(new e({
              name: i
            }), o, n);
          }
          throw Object.assign(new Error(i), o, n);
        }
        const d = g.of(u),
          h = c.getErrorCtor(u),
          f = n.message ?? n.Message ?? "Unknown",
          p = new h({}),
          m = {};
        for (const [e, t] of d.structIterator()) m[e] = this.deserializer.readValue(t, n[e]);
        throw Object.assign(p, o, {
          $fault: d.getMergedTraits().error,
          message: f
        }, m);
      }
      getDefaultContentType() {
        return "application/cbor";
      }
    }, t.loadSmithyRpcV2CborErrorCode = ae;
  }