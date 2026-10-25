var On = function (e) {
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
    bn = function (e) {
      return this instanceof bn ? (this.v = e, this) : new bn(e);
    },
    Rn = function (e, n, t) {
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
          (t = r[e](n)).value instanceof bn ? Promise.resolve(t.value.v).then(l, c) : m(o[0][2], t);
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
    };
  function Pn(e, ...n) {
    var t, a;
    const r = 3 === n.length ? n[0] : void 0,
      o = 3 === n.length ? n[1] : n[0],
      s = 3 === n.length ? n[2] : n[1],
      i = "encrypted" in e.socket && e.socket.encrypted ? "https" : "http",
      c = "authority" in e ? e.authority : e.headers.host,
      m = null !== (t = e.url) && void 0 !== t ? t : "";
    if (void 0 === c) throw new u("unable to determine request authority from Node.js server request", l.Internal);
    const p = void 0 !== o ? o : function (e) {
        return Rn(this, arguments, (function* () {
          var n, t, a, r;
          const o = e.iterator({
            destroyOnReturn: !1
          });
          try {
            for (var s, i = !0, l = On(o); !(n = (s = yield bn(l.next())).done); i = !0) {
              r = s.value, i = !1;
              const e = r;
              yield yield bn(e);
            }
          } catch (e) {
            t = {
              error: e
            };
          } finally {
            try {
              i || n || !(a = l.return) || (yield bn(a.call(l)));
            } finally {
              if (t) throw t.error;
            }
          }
        }));
      }(e),
      T = new AbortController();
    if ("stream" in e) e.once("close", () => {
      const n = function (e) {
        switch (e) {
          case f.PROTOCOL_ERROR:
          case f.INTERNAL_ERROR:
          case f.FLOW_CONTROL_ERROR:
          case f.SETTINGS_TIMEOUT:
          case f.FRAME_SIZE_ERROR:
          case f.COMPRESSION_ERROR:
          case f.CONNECT_ERROR:
            return new u(`http/2 stream closed with error code ${f[e]} (0x${e.toString(16)})`, l.Internal);
          case f.REFUSED_STREAM:
            return new u(`http/2 stream closed with error code ${f[e]} (0x${e.toString(16)})`, l.Unavailable);
          case f.CANCEL:
            return new u(`http/2 stream closed with error code ${f[e]} (0x${e.toString(16)})`, l.Canceled);
          case f.ENHANCE_YOUR_CALM:
            return new u(`http/2 stream closed with error code ${f[e]} (0x${e.toString(16)})`, l.ResourceExhausted);
          case f.INADEQUATE_SECURITY:
          case f.HTTP_1_1_REQUIRED:
            return new u(`http/2 stream closed with error code ${f[e]} (0x${e.toString(16)})`, l.PermissionDenied);
          case f.STREAM_CLOSED:
        }
      }(e.stream.rstCode);
      void 0 !== n ? T.abort(n) : T.abort();
    });else {
      const n = null != r ? r : e,
        t = r => {
          e.off("error", t), n.off("close", a), T.abort(d(r));
        },
        a = () => {
          e.off("error", t), n.off("close", a), T.abort(e.errored ? d(e.errored) : void 0);
        };
      e.once("error", t), n.once("close", a);
    }
    return {
      httpVersion: e.httpVersion,
      method: null !== (a = e.method) && void 0 !== a ? a : "",
      url: new URL(m, `${i}://${c}`).toString(),
      header: vn(e.headers),
      body: p,
      signal: T.signal,
      contextValues: s
    };
  }
  function Dn(e, n) {
    return new Promise((t, a) => {
      if (e.errored) return o(e.errored);
      e.once("error", o), e.once("drain", s);
      const r = e.write(n, "binary", (function (n) {
        n && !r && (o(n), e.once("error", () => {}));
      }));
      function o(n) {
        e.off("error", o), e.off("drain", s), a(n);
      }
      function s() {
        e.off("error", o), e.off("drain", s), t();
      }
      r && s();
    });
  }
  function Fn(e) {
    var n;
    void 0 === e.acceptCompression && (e.acceptCompression = [h, E]);
    const t = Nn(e);
    e.routes(t);
    const a = null !== (n = e.requestPathPrefix) && void 0 !== n ? n : "",
      r = new Map();
    for (const e of t.handlers) r.set(a + e.requestPath, e);
    return function (n, t) {
      var a, o, s, i;
      const c = r.get(null !== (o = null === (a = n.url) || void 0 === a ? void 0 : a.split("?", 2)[0]) && void 0 !== o ? o : "");
      if (!c) return void (null !== (s = e.fallback) && void 0 !== s ? s : Mn)(n, t);
      const m = Pn(n, t, void 0, null === (i = e.contextValues) || void 0 === i ? void 0 : i.call(e, n));
      c(m).then(e => async function (e, n) {
        var t, a, r;
        const o = null === (t = e.body) || void 0 === t ? void 0 : t[Symbol.asyncIterator]();
        let s = !1;
        try {
          if (void 0 !== o) {
            let t = await o.next();
            for (s = !0, n.writeHead(e.status, In(e.header)), s = !1; !0 !== t.done; t = await o.next()) s = !0, await Dn(n, t.value), "flush" in n && "function" == typeof n.flush && n.flush(), s = !1;
          }
          n.headersSent || n.writeHead(e.status, In(e.header)), e.trailer && n.addTrailers(In(e.trailer)), await new Promise(e => {
            n.once("end", e), n.end();
          });
        } catch (e) {
          throw s && (null === (a = null == o ? void 0 : o.throw) || void 0 === a || a.call(o, e).catch(() => {})), d(e);
        } finally {
          null === (r = null == o ? void 0 : o.return) || void 0 === r || r.call(o).catch(() => {});
        }
      }(e, t)).catch(e => {
        u.from(e).code != l.Aborted && console.error(`handler for rpc ${c.method.name} of ${c.service.typeName} failed`, e);
      });
    };
  }
  const Mn = (e, n) => {
      n.writeHead(be), n.end();
    },
    An = require("node:http");
  function Ln(e, n) {
    if (!e) throw new Error(n);
  }
  function Cn(e) {
    if ("number" != typeof e) throw new Error("invalid int 32: " + typeof e);
    if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648) throw new Error("invalid int 32: " + e);
  }
  function Un(e) {
    if ("number" != typeof e) throw new Error("invalid uint 32: " + typeof e);
    if (!Number.isInteger(e) || e > 4294967295 || e < 0) throw new Error("invalid uint 32: " + e);
  }
  function Jn(e) {
    if ("number" != typeof e) throw new Error("invalid float 32: " + typeof e);
    if (Number.isFinite(e) && (e > 34028234663852886e22 || e < -34028234663852886e22)) throw new Error("invalid float 32: " + e);
  }
  const xn = Symbol("@bufbuild/protobuf/enum-type");
  function Bn(e) {
    const n = e[xn];
    return Ln(n, "missing enum type on enum object"), n;
  }
  function Vn(e, n, t, a) {
    e[xn] = jn(n, t.map(n => ({
      no: n.no,
      name: n.name,
      localName: e[n.no]
    })), a);
  }
  function jn(e, n, t) {
    const a = Object.create(null),
      r = Object.create(null),
      o = [];
    for (const e of n) {
      const n = Yn(e);
      o.push(n), a[e.name] = n, r[e.no] = n;
    }
    return {
      typeName: e,
      values: o,
      findName: e => a[e],
      findNumber: e => r[e]
    };
  }
  function Gn(e, n, t) {
    const a = {};
    for (const e of n) {
      const n = Yn(e);
      a[n.localName] = n.no, a[n.no] = n.localName;
    }
    return Vn(a, e, n, t), a;
  }
  function Yn(e) {
    return "localName" in e ? e : {
      ...e,
      localName: e.name
    };
  }
  class qn {
    equals(e) {
      return this.getType().runtime.util.equals(this.getType(), this, e);
    }
    clone() {
      return this.getType().runtime.util.clone(this);
    }
    fromBinary(e, n) {
      const t = this.getType().runtime.bin,
        a = t.makeReadOptions(n);
      return t.readMessage(this, a.readerFactory(e), e.byteLength, a), this;
    }
    fromJson(e, n) {
      const t = this.getType(),
        a = t.runtime.json,
        r = a.makeReadOptions(n);
      return a.readMessage(t, e, r, this), this;
    }
    fromJsonString(e, n) {
      let t;
      try {
        t = JSON.parse(e);
      } catch (e) {
        throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
      }
      return this.fromJson(t, n);
    }
    toBinary(e) {
      const n = this.getType().runtime.bin,
        t = n.makeWriteOptions(e),
        a = t.writerFactory();
      return n.writeMessage(this, a, t), a.finish();
    }
    toJson(e) {
      const n = this.getType().runtime.json,
        t = n.makeWriteOptions(e);
      return n.writeMessage(this, t);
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
  function $n() {
    let e = 0,
      n = 0;
    for (let t = 0; t < 28; t += 7) {
      let a = this.buf[this.pos++];
      if (e |= (127 & a) << t, !(128 & a)) return this.assertBounds(), [e, n];
    }
    let t = this.buf[this.pos++];
    if (e |= (15 & t) << 28, n = (112 & t) >> 4, !(128 & t)) return this.assertBounds(), [e, n];
    for (let t = 3; t <= 31; t += 7) {
      let a = this.buf[this.pos++];
      if (n |= (127 & a) << t, !(128 & a)) return this.assertBounds(), [e, n];
    }
    throw new Error("invalid varint");
  }
  function Wn(e, n, t) {
    for (let a = 0; a < 28; a += 7) {
      const r = e >>> a,
        o = !(r >>> 7 == 0 && 0 == n),
        s = 255 & (o ? 128 | r : r);
      if (t.push(s), !o) return;
    }
    const a = e >>> 28 & 15 | (7 & n) << 4,
      r = !!(n >> 3);
    if (t.push(255 & (r ? 128 | a : a)), r) {
      for (let e = 3; e < 31; e += 7) {
        const a = n >>> e,
          r = !(a >>> 7 == 0),
          o = 255 & (r ? 128 | a : a);
        if (t.push(o), !r) return;
      }
      t.push(n >>> 31 & 1);
    }
  }
  const Xn = 4294967296;
  function Kn(e) {
    const n = "-" === e[0];
    n && (e = e.slice(1));
    const t = 1e6;
    let a = 0,
      r = 0;
    function o(n, o) {
      const s = Number(e.slice(n, o));
      r *= t, a = a * t + s, a >= Xn && (r += a / Xn | 0, a %= Xn);
    }
    return o(-24, -18), o(-18, -12), o(-12, -6), o(-6), n ? Qn(a, r) : zn(a, r);
  }
  function Hn(e, n) {
    if ({
      lo: e,
      hi: n
    } = function (e, n) {
      return {
        lo: e >>> 0,
        hi: n >>> 0
      };
    }(e, n), n <= 2097151) return String(Xn * n + e);
    const t = 16777215 & (e >>> 24 | n << 8),
      a = n >> 16 & 65535;
    let r = (16777215 & e) + 6777216 * t + 6710656 * a,
      o = t + 8147497 * a,
      s = 2 * a;
    const i = 1e7;
    return r >= i && (o += Math.floor(r / i), r %= i), o >= i && (s += Math.floor(o / i), o %= i), s.toString() + Zn(o) + Zn(r);
  }
  function zn(e, n) {
    return {
      lo: 0 | e,
      hi: 0 | n
    };
  }
  function Qn(e, n) {
    return n = ~n, e ? e = 1 + ~e : n += 1, zn(e, n);
  }
  const Zn = e => {
    const n = String(e);
    return "0000000".slice(n.length) + n;
  };
  function et(e, n) {
    if (e >= 0) {
      for (; e > 127;) n.push(127 & e | 128), e >>>= 7;
      n.push(e);
    } else {
      for (let t = 0; t < 9; t++) n.push(127 & e | 128), e >>= 7;
      n.push(1);
    }
  }
  function nt() {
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
  const tt = function () {
    const e = new DataView(new ArrayBuffer(8));
    if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
      const n = BigInt("-9223372036854775808"),
        t = BigInt("9223372036854775807"),
        a = BigInt("0"),
        r = BigInt("18446744073709551615");
      return {
        zero: BigInt(0),
        supported: !0,
        parse(e) {
          const a = "bigint" == typeof e ? e : BigInt(e);
          if (a > t || a < n) throw new Error(`int64 invalid: ${e}`);
          return a;
        },
        uParse(e) {
          const n = "bigint" == typeof e ? e : BigInt(e);
          if (n > r || n < a) throw new Error(`uint64 invalid: ${e}`);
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
        dec: (n, t) => (e.setInt32(0, n, !0), e.setInt32(4, t, !0), e.getBigInt64(0, !0)),
        uDec: (n, t) => (e.setInt32(0, n, !0), e.setInt32(4, t, !0), e.getBigUint64(0, !0))
      };
    }
    const n = e => Ln(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
      t = e => Ln(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
    return {
      zero: "0",
      supported: !1,
      parse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
      uParse: e => ("string" != typeof e && (e = e.toString()), t(e), e),
      enc: e => ("string" != typeof e && (e = e.toString()), n(e), Kn(e)),
      uEnc: e => ("string" != typeof e && (e = e.toString()), t(e), Kn(e)),
      dec: (e, n) => function (e, n) {
        let t = zn(e, n);
        const a = 2147483648 & t.hi;
        a && (t = Qn(t.lo, t.hi));
        const r = Hn(t.lo, t.hi);
        return a ? "-" + r : r;
      }(e, n),
      uDec: (e, n) => Hn(e, n)
    };
  }();
  var at = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(at || {}),
    rt = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(rt || {});
  function ot(e, n, t) {
    if (n === t) return !0;
    if (e == at.BYTES) {
      if (!(n instanceof Uint8Array && t instanceof Uint8Array)) return !1;
      if (n.length !== t.length) return !1;
      for (let e = 0; e < n.length; e++) if (n[e] !== t[e]) return !1;
      return !0;
    }
    switch (e) {
      case at.UINT64:
      case at.FIXED64:
      case at.INT64:
      case at.SFIXED64:
      case at.SINT64:
        return n == t;
    }
    return !1;
  }
  function st(e, n) {
    switch (e) {
      case at.BOOL:
        return !1;
      case at.UINT64:
      case at.FIXED64:
      case at.INT64:
      case at.SFIXED64:
      case at.SINT64:
        return 0 == n ? tt.zero : "0";
      case at.DOUBLE:
      case at.FLOAT:
        return 0;
      case at.BYTES:
        return new Uint8Array(0);
      case at.STRING:
        return "";
      default:
        return 0;
    }
  }
  function it(e, n) {
    switch (e) {
      case at.BOOL:
        return !1 === n;
      case at.STRING:
        return "" === n;
      case at.BYTES:
        return n instanceof Uint8Array && !n.byteLength;
      default:
        return 0 == n;
    }
  }
  function lt(e) {
    const n = e.field.localName,
      t = Object.create(null);
    return t[n] = function (e) {
      const n = e.field;
      if (n.repeated) return [];
      if (void 0 !== n.default) return n.default;
      switch (n.kind) {
        case "enum":
          return n.T.values[0].no;
        case "scalar":
          return st(n.T, n.L);
        case "message":
          const e = n.T,
            t = new e();
          return e.fieldWrapper ? e.fieldWrapper.unwrapField(t) : t;
        case "map":
          throw "map fields are not allowed to be extensions";
      }
    }(e), [t, () => t[n]];
  }
  let ct = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
    mt = [];
  for (let e = 0; e < ct.length; e++) mt[ct[e].charCodeAt(0)] = e;
  mt["-".charCodeAt(0)] = ct.indexOf("+"), mt["_".charCodeAt(0)] = ct.indexOf("/");
  const ut = {
    dec(e) {
      let n = 3 * e.length / 4;
      "=" == e[e.length - 2] ? n -= 2 : "=" == e[e.length - 1] && (n -= 1);
      let t,
        a = new Uint8Array(n),
        r = 0,
        o = 0,
        s = 0;
      for (let n = 0; n < e.length; n++) {
        if (t = mt[e.charCodeAt(n)], void 0 === t) switch (e[n]) {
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
            s = t, o = 1;
            break;
          case 1:
            a[r++] = s << 2 | (48 & t) >> 4, s = t, o = 2;
            break;
          case 2:
            a[r++] = (15 & s) << 4 | (60 & t) >> 2, s = t, o = 3;
            break;
          case 3:
            a[r++] = (3 & s) << 6 | t, o = 0;
        }
      }
      if (1 == o) throw Error("invalid base64 string.");
      return a.subarray(0, r);
    },
    enc(e) {
      let n,
        t = "",
        a = 0,
        r = 0;
      for (let o = 0; o < e.length; o++) switch (n = e[o], a) {
        case 0:
          t += ct[n >> 2], r = (3 & n) << 4, a = 1;
          break;
        case 1:
          t += ct[r | n >> 4], r = (15 & n) << 2, a = 2;
          break;
        case 2:
          t += ct[r | n >> 6], t += ct[63 & n], a = 0;
      }
      return a && (t += ct[r], t += "=", 1 == a && (t += "=")), t;
    }
  };
  function dt(e, n, t) {
    Tt(n, e);
    const a = n.runtime.bin.makeReadOptions(t),
      r = function (e, n) {
        if (!n.repeated && ("enum" == n.kind || "scalar" == n.kind)) {
          for (let t = e.length - 1; t >= 0; --t) if (e[t].no == n.no) return [e[t]];
          return [];
        }
        return e.filter(e => e.no === n.no);
      }(e.getType().runtime.bin.listUnknownFields(e), n.field),
      [o, s] = lt(n);
    for (const e of r) n.runtime.bin.readField(o, a.readerFactory(e.data), n.field, e.wireType, a);
    return s();
  }
  function pt(e, n, t, a) {
    Tt(n, e);
    const r = n.runtime.bin.makeReadOptions(a),
      o = n.runtime.bin.makeWriteOptions(a);
    if (ft(e, n)) {
      const t = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != n.field.no);
      e.getType().runtime.bin.discardUnknownFields(e);
      for (const n of t) e.getType().runtime.bin.onUnknownField(e, n.no, n.wireType, n.data);
    }
    const s = o.writerFactory();
    let i = n.field;
    i.opt || i.repeated || "enum" != i.kind && "scalar" != i.kind || (i = {
      ...n.field,
      opt: !0
    }), n.runtime.bin.writeField(i, t, s, o);
    const l = r.readerFactory(s.finish());
    for (; l.pos < l.len;) {
      const [n, t] = l.tag(),
        a = l.skip(t, n);
      e.getType().runtime.bin.onUnknownField(e, n, t, a);
    }
  }
  function ft(e, n) {
    const t = e.getType();
    return n.extendee.typeName === t.typeName && !!t.runtime.bin.listUnknownFields(e).find(e => e.no == n.field.no);
  }
  function Tt(e, n) {
    Ln(e.extendee.typeName == n.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
  }
  function gt(e, n) {
    const t = e.localName;
    if (e.repeated) return n[t].length > 0;
    if (e.oneof) return n[e.oneof.localName].case === t;
    switch (e.kind) {
      case "enum":
      case "scalar":
        return e.opt || e.req ? void 0 !== n[t] : "enum" == e.kind ? n[t] !== e.T.values[0].no : !it(e.T, n[t]);
      case "message":
        return void 0 !== n[t];
      case "map":
        return Object.keys(n[t]).length > 0;
    }
  }
  function _t(e, n) {
    const t = e.localName,
      a = !e.opt && !e.req;
    if (e.repeated) n[t] = [];else if (e.oneof) n[e.oneof.localName] = {
      case: void 0
    };else switch (e.kind) {
      case "map":
        n[t] = {};
        break;
      case "enum":
        n[t] = a ? e.T.values[0].no : void 0;
        break;
      case "scalar":
        n[t] = a ? st(e.T, e.L) : void 0;
        break;
      case "message":
        n[t] = void 0;
    }
  }
  function yt(e, n) {
    if (null === e || "object" != typeof e) return !1;
    if (!Object.getOwnPropertyNames(qn.prototype).every(n => n in e && "function" == typeof e[n])) return !1;
    const t = e.getType();
    return null !== t && "function" == typeof t && "typeName" in t && "string" == typeof t.typeName && (void 0 === n || t.typeName == n.typeName);
  }
  function ht(e, n) {
    const t = yt(n);
    return t || e.fieldWrapper ? t || !e.fieldWrapper ? n : e.fieldWrapper.wrapField(n) : new e(n);
  }
  at.DOUBLE, at.FLOAT, at.INT64, at.UINT64, at.INT32, at.UINT32, at.BOOL, at.STRING, at.BYTES;
  const Et = {
      ignoreUnknownFields: !1
    },
    kt = {
      emitDefaultValues: !1,
      enumAsInteger: !1,
      useProtoFieldName: !1,
      prettySpaces: 0
    };
  function Nt(e) {
    return e ? {
      ...Et,
      ...e
    } : Et;
  }
  function St(e) {
    return e ? {
      ...kt,
      ...e
    } : kt;
  }
  const vt = Symbol(),
    It = Symbol();
  function wt(e) {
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
  function Ot(e, n, t, a, r) {
    let o = t.localName;
    if (t.repeated) {
      if (Ln("map" != t.kind), null === n) return;
      if (!Array.isArray(n)) throw new Error(`cannot decode field ${r.typeName}.${t.name} from JSON: ${wt(n)}`);
      const s = e[o];
      for (const e of n) {
        if (null === e) throw new Error(`cannot decode field ${r.typeName}.${t.name} from JSON: ${wt(e)}`);
        switch (t.kind) {
          case "message":
            s.push(t.T.fromJson(e, a));
            break;
          case "enum":
            const n = Pt(t.T, e, a.ignoreUnknownFields, !0);
            n !== It && s.push(n);
            break;
          case "scalar":
            try {
              s.push(Rt(t.T, e, t.L, !0));
            } catch (n) {
              let a = `cannot decode field ${r.typeName}.${t.name} from JSON: ${wt(e)}`;
              throw n instanceof Error && n.message.length > 0 && (a += `: ${n.message}`), new Error(a);
            }
        }
      }
    } else if ("map" == t.kind) {
      if (null === n) return;
      if ("object" != typeof n || Array.isArray(n)) throw new Error(`cannot decode field ${r.typeName}.${t.name} from JSON: ${wt(n)}`);
      const s = e[o];
      for (const [e, o] of Object.entries(n)) {
        if (null === o) throw new Error(`cannot decode field ${r.typeName}.${t.name} from JSON: map value null`);
        let i;
        try {
          i = bt(t.K, e);
        } catch (e) {
          let a = `cannot decode map key for field ${r.typeName}.${t.name} from JSON: ${wt(n)}`;
          throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
        }
        switch (t.V.kind) {
          case "message":
            s[i] = t.V.T.fromJson(o, a);
            break;
          case "enum":
            const e = Pt(t.V.T, o, a.ignoreUnknownFields, !0);
            e !== It && (s[i] = e);
            break;
          case "scalar":
            try {
              s[i] = Rt(t.V.T, o, rt.BIGINT, !0);
            } catch (e) {
              let a = `cannot decode map value for field ${r.typeName}.${t.name} from JSON: ${wt(n)}`;
              throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
            }
        }
      }
    } else switch (t.oneof && (e = e[t.oneof.localName] = {
      case: o
    }, o = "value"), t.kind) {
      case "message":
        const s = t.T;
        if (null === n && "google.protobuf.Value" != s.typeName) return;
        let i = e[o];
        yt(i) ? i.fromJson(n, a) : (e[o] = i = s.fromJson(n, a), s.fieldWrapper && !t.oneof && (e[o] = s.fieldWrapper.unwrapField(i)));
        break;
      case "enum":
        const l = Pt(t.T, n, a.ignoreUnknownFields, !1);
        switch (l) {
          case vt:
            _t(t, e);
            break;
          case It:
            break;
          default:
            e[o] = l;
        }
        break;
      case "scalar":
        try {
          const a = Rt(t.T, n, t.L, !1);
          if (a === vt) _t(t, e);else e[o] = a;
        } catch (e) {
          let a = `cannot decode field ${r.typeName}.${t.name} from JSON: ${wt(n)}`;
          throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
        }
    }
  }
  function bt(e, n) {
    if (e === at.BOOL) switch (n) {
      case "true":
        n = !0;
        break;
      case "false":
        n = !1;
    }
    return Rt(e, n, rt.BIGINT, !0).toString();
  }
  function Rt(e, n, t, a) {
    if (null === n) return a ? st(e, t) : vt;
    switch (e) {
      case at.DOUBLE:
      case at.FLOAT:
        if ("NaN" === n) return Number.NaN;
        if ("Infinity" === n) return Number.POSITIVE_INFINITY;
        if ("-Infinity" === n) return Number.NEGATIVE_INFINITY;
        if ("" === n) break;
        if ("string" == typeof n && n.trim().length !== n.length) break;
        if ("string" != typeof n && "number" != typeof n) break;
        const a = Number(n);
        if (Number.isNaN(a)) break;
        if (!Number.isFinite(a)) break;
        return e == at.FLOAT && Jn(a), a;
      case at.INT32:
      case at.FIXED32:
      case at.SFIXED32:
      case at.SINT32:
      case at.UINT32:
        let r;
        if ("number" == typeof n ? r = n : "string" == typeof n && n.length > 0 && n.trim().length === n.length && (r = Number(n)), void 0 === r) break;
        return e == at.UINT32 || e == at.FIXED32 ? Un(r) : Cn(r), r;
      case at.INT64:
      case at.SFIXED64:
      case at.SINT64:
        if ("number" != typeof n && "string" != typeof n) break;
        const o = tt.parse(n);
        return t ? o.toString() : o;
      case at.FIXED64:
      case at.UINT64:
        if ("number" != typeof n && "string" != typeof n) break;
        const s = tt.uParse(n);
        return t ? s.toString() : s;
      case at.BOOL:
        if ("boolean" != typeof n) break;
        return n;
      case at.STRING:
        if ("string" != typeof n) break;
        try {
          encodeURIComponent(n);
        } catch (e) {
          throw new Error("invalid UTF8");
        }
        return n;
      case at.BYTES:
        if ("" === n) return new Uint8Array(0);
        if ("string" != typeof n) break;
        return ut.dec(n);
    }
    throw new Error();
  }
  function Pt(e, n, t, a) {
    if (null === n) return "google.protobuf.NullValue" == e.typeName ? 0 : a ? e.values[0].no : vt;
    switch (typeof n) {
      case "number":
        if (Number.isInteger(n)) return n;
        break;
      case "string":
        const a = e.findName(n);
        if (void 0 !== a) return a.no;
        if (t) return It;
    }
    throw new Error(`cannot decode enum ${e.typeName} from JSON: ${wt(n)}`);
  }
  function Dt(e) {
    return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
  }
  function Ft(e, n, t) {
    if ("map" == e.kind) {
      Ln("object" == typeof n && null != n);
      const a = {},
        r = Object.entries(n);
      switch (e.V.kind) {
        case "scalar":
          for (const [n, t] of r) a[n.toString()] = At(e.V.T, t);
          break;
        case "message":
          for (const [e, n] of r) a[e.toString()] = n.toJson(t);
          break;
        case "enum":
          const n = e.V.T;
          for (const [e, o] of r) a[e.toString()] = Mt(n, o, t.enumAsInteger);
      }
      return t.emitDefaultValues || r.length > 0 ? a : void 0;
    }
    if (e.repeated) {
      Ln(Array.isArray(n));
      const a = [];
      switch (e.kind) {
        case "scalar":
          for (let t = 0; t < n.length; t++) a.push(At(e.T, n[t]));
          break;
        case "enum":
          for (let r = 0; r < n.length; r++) a.push(Mt(e.T, n[r], t.enumAsInteger));
          break;
        case "message":
          for (let e = 0; e < n.length; e++) a.push(n[e].toJson(t));
      }
      return t.emitDefaultValues || a.length > 0 ? a : void 0;
    }
    switch (e.kind) {
      case "scalar":
        return At(e.T, n);
      case "enum":
        return Mt(e.T, n, t.enumAsInteger);
      case "message":
        return ht(e.T, n).toJson(t);
    }
  }
  function Mt(e, n, t) {
    if (Ln("number" == typeof n), "google.protobuf.NullValue" == e.typeName) return null;
    if (t) return n;
    const a = e.findNumber(n);
    return a?.name ?? n;
  }
  function At(e, n) {
    switch (e) {
      case at.INT32:
      case at.SFIXED32:
      case at.SINT32:
      case at.FIXED32:
      case at.UINT32:
        return Ln("number" == typeof n), n;
      case at.FLOAT:
      case at.DOUBLE:
        return Ln("number" == typeof n), Number.isNaN(n) ? "NaN" : n === Number.POSITIVE_INFINITY ? "Infinity" : n === Number.NEGATIVE_INFINITY ? "-Infinity" : n;
      case at.STRING:
        return Ln("string" == typeof n), n;
      case at.BOOL:
        return Ln("boolean" == typeof n), n;
      case at.UINT64:
      case at.FIXED64:
      case at.INT64:
      case at.SFIXED64:
      case at.SINT64:
        return Ln("bigint" == typeof n || "string" == typeof n || "number" == typeof n), n.toString();
      case at.BYTES:
        return Ln(n instanceof Uint8Array), ut.enc(n);
    }
  }
  var Lt = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(Lt || {});
  class Ct {
    constructor(e) {
      this.stack = [], this.textEncoder = e ?? new TextEncoder(), this.chunks = [], this.buf = [];
    }
    finish() {
      this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
      let e = 0;
      for (let n = 0; n < this.chunks.length; n++) e += this.chunks[n].length;
      let n = new Uint8Array(e),
        t = 0;
      for (let e = 0; e < this.chunks.length; e++) n.set(this.chunks[e], t), t += this.chunks[e].length;
      return this.chunks = [], n;
    }
    fork() {
      return this.stack.push({
        chunks: this.chunks,
        buf: this.buf
      }), this.chunks = [], this.buf = [], this;
    }
    join() {
      let e = this.finish(),
        n = this.stack.pop();
      if (!n) throw new Error("invalid state, fork stack empty");
      return this.chunks = n.chunks, this.buf = n.buf, this.uint32(e.byteLength), this.raw(e);
    }
    tag(e, n) {
      return this.uint32((e << 3 | n) >>> 0);
    }
    raw(e) {
      return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
    }
    uint32(e) {
      for (Un(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
      return this.buf.push(e), this;
    }
    int32(e) {
      return Cn(e), et(e, this.buf), this;
    }
    bool(e) {
      return this.buf.push(e ? 1 : 0), this;
    }
    bytes(e) {
      return this.uint32(e.byteLength), this.raw(e);
    }
    string(e) {
      let n = this.textEncoder.encode(e);
      return this.uint32(n.byteLength), this.raw(n);
    }
    float(e) {
      Jn(e);
      let n = new Uint8Array(4);
      return new DataView(n.buffer).setFloat32(0, e, !0), this.raw(n);
    }
    double(e) {
      let n = new Uint8Array(8);
      return new DataView(n.buffer).setFloat64(0, e, !0), this.raw(n);
    }
    fixed32(e) {
      Un(e);
      let n = new Uint8Array(4);
      return new DataView(n.buffer).setUint32(0, e, !0), this.raw(n);
    }
    sfixed32(e) {
      Cn(e);
      let n = new Uint8Array(4);
      return new DataView(n.buffer).setInt32(0, e, !0), this.raw(n);
    }
    sint32(e) {
      return Cn(e), et(e = (e << 1 ^ e >> 31) >>> 0, this.buf), this;
    }
    sfixed64(e) {
      let n = new Uint8Array(8),
        t = new DataView(n.buffer),
        a = tt.enc(e);
      return t.setInt32(0, a.lo, !0), t.setInt32(4, a.hi, !0), this.raw(n);
    }
    fixed64(e) {
      let n = new Uint8Array(8),
        t = new DataView(n.buffer),
        a = tt.uEnc(e);
      return t.setInt32(0, a.lo, !0), t.setInt32(4, a.hi, !0), this.raw(n);
    }
    int64(e) {
      let n = tt.enc(e);
      return Wn(n.lo, n.hi, this.buf), this;
    }
    sint64(e) {
      let n = tt.enc(e),
        t = n.hi >> 31;
      return Wn(n.lo << 1 ^ t, (n.hi << 1 | n.lo >>> 31) ^ t, this.buf), this;
    }
    uint64(e) {
      let n = tt.uEnc(e);
      return Wn(n.lo, n.hi, this.buf), this;
    }
  }