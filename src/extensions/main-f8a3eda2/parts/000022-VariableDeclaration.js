const t = {};
  function n(r) {
    const o = t[r];
    if (void 0 !== o) return o.exports;
    const a = t[r] = {
      exports: {}
    };
    return e[r].call(a.exports, a, a.exports, n), a.exports;
  }
  n.d = (e, t) => {
    if (Array.isArray(t)) for (var r = 0; r < t.length;) {
      var o = t[r++],
        a = t[r++];
      n.o(e, o) ? 0 === a && r++ : 0 === a ? Object.defineProperty(e, o, {
        enumerable: !0,
        value: t[r++]
      }) : Object.defineProperty(e, o, {
        enumerable: !0,
        get: a
      });
    } else for (var o in t) n.o(t, o) && !n.o(e, o) && Object.defineProperty(e, o, {
      enumerable: !0,
      get: t[o]
    });
  }, n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), n.r = e => {
    Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(e, "__esModule", {
      value: !0
    });
  };
  let r = {};
  n.r(r), n.d(r, {
    activate: () => zr,
    deactivate: () => Qr
  });
  const o = require("vscode");
  var a = n(507);
  function s(e, t) {
    if (!e) throw new Error(t);
  }
  function i(e) {
    if ("number" != typeof e) throw new Error("invalid int 32: " + typeof e);
    if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648) throw new Error("invalid int 32: " + e);
  }
  function l(e) {
    if ("number" != typeof e) throw new Error("invalid uint 32: " + typeof e);
    if (!Number.isInteger(e) || e > 4294967295 || e < 0) throw new Error("invalid uint 32: " + e);
  }
  function u(e) {
    if ("number" != typeof e) throw new Error("invalid float 32: " + typeof e);
    if (Number.isFinite(e) && (e > 34028234663852886e22 || e < -34028234663852886e22)) throw new Error("invalid float 32: " + e);
  }
  const c = Symbol("@bufbuild/protobuf/enum-type");
  function m(e) {
    const t = e[c];
    return s(t, "missing enum type on enum object"), t;
  }
  function p(e, t, n, r) {
    e[c] = d(t, n.map(t => ({
      no: t.no,
      name: t.name,
      localName: e[t.no]
    })), r);
  }
  function d(e, t, n) {
    const r = Object.create(null),
      o = Object.create(null),
      a = [];
    for (const e of t) {
      const t = T(e);
      a.push(t), r[e.name] = t, o[e.no] = t;
    }
    return {
      typeName: e,
      values: a,
      findName: e => r[e],
      findNumber: e => o[e]
    };
  }
  function f(e, t, n) {
    const r = {};
    for (const e of t) {
      const t = T(e);
      r[t.localName] = t.no, r[t.no] = t.localName;
    }
    return p(r, e, t, n), r;
  }
  function T(e) {
    return "localName" in e ? e : {
      ...e,
      localName: e.name
    };
  }
  class g {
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
  function E() {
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
  function y(e, t, n) {
    for (let r = 0; r < 28; r += 7) {
      const o = e >>> r,
        a = !(o >>> 7 == 0 && 0 == t),
        s = 255 & (a ? 128 | o : o);
      if (n.push(s), !a) return;
    }
    const r = e >>> 28 & 15 | (7 & t) << 4,
      o = !!(t >> 3);
    if (n.push(255 & (o ? 128 | r : r)), o) {
      for (let e = 3; e < 31; e += 7) {
        const r = t >>> e,
          o = !(r >>> 7 == 0),
          a = 255 & (o ? 128 | r : r);
        if (n.push(a), !o) return;
      }
      n.push(t >>> 31 & 1);
    }
  }
  const h = 4294967296;
  function N(e) {
    const t = "-" === e[0];
    t && (e = e.slice(1));
    const n = 1e6;
    let r = 0,
      o = 0;
    function a(t, a) {
      const s = Number(e.slice(t, a));
      o *= n, r = r * n + s, r >= h && (o += r / h | 0, r %= h);
    }
    return a(-24, -18), a(-18, -12), a(-12, -6), a(-6), t ? S(r, o) : I(r, o);
  }
  function _(e, t) {
    if ({
      lo: e,
      hi: t
    } = function (e, t) {
      return {
        lo: e >>> 0,
        hi: t >>> 0
      };
    }(e, t), t <= 2097151) return String(h * t + e);
    const n = 16777215 & (e >>> 24 | t << 8),
      r = t >> 16 & 65535;
    let o = (16777215 & e) + 6777216 * n + 6710656 * r,
      a = n + 8147497 * r,
      s = 2 * r;
    const i = 1e7;
    return o >= i && (a += Math.floor(o / i), o %= i), a >= i && (s += Math.floor(a / i), a %= i), s.toString() + w(a) + w(o);
  }
  function I(e, t) {
    return {
      lo: 0 | e,
      hi: 0 | t
    };
  }
  function S(e, t) {
    return t = ~t, e ? e = 1 + ~e : t += 1, I(e, t);
  }
  const w = e => {
    const t = String(e);
    return "0000000".slice(t.length) + t;
  };
  function O(e, t) {
    if (e >= 0) {
      for (; e > 127;) t.push(127 & e | 128), e >>>= 7;
      t.push(e);
    } else {
      for (let n = 0; n < 9; n++) t.push(127 & e | 128), e >>= 7;
      t.push(1);
    }
  }
  function b() {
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
  const k = function () {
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
    const t = e => s(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
      n = e => s(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
    return {
      zero: "0",
      supported: !1,
      parse: e => ("string" != typeof e && (e = e.toString()), t(e), e),
      uParse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
      enc: e => ("string" != typeof e && (e = e.toString()), t(e), N(e)),
      uEnc: e => ("string" != typeof e && (e = e.toString()), n(e), N(e)),
      dec: (e, t) => function (e, t) {
        let n = I(e, t);
        const r = 2147483648 & n.hi;
        r && (n = S(n.lo, n.hi));
        const o = _(n.lo, n.hi);
        return r ? "-" + o : o;
      }(e, t),
      uDec: (e, t) => _(e, t)
    };
  }();
  var v = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(v || {}),
    F = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(F || {});
  function P(e, t, n) {
    if (t === n) return !0;
    if (e == v.BYTES) {
      if (!(t instanceof Uint8Array && n instanceof Uint8Array)) return !1;
      if (t.length !== n.length) return !1;
      for (let e = 0; e < t.length; e++) if (t[e] !== n[e]) return !1;
      return !0;
    }
    switch (e) {
      case v.UINT64:
      case v.FIXED64:
      case v.INT64:
      case v.SFIXED64:
      case v.SINT64:
        return t == n;
    }
    return !1;
  }
  function D(e, t) {
    switch (e) {
      case v.BOOL:
        return !1;
      case v.UINT64:
      case v.FIXED64:
      case v.INT64:
      case v.SFIXED64:
      case v.SINT64:
        return 0 == t ? k.zero : "0";
      case v.DOUBLE:
      case v.FLOAT:
        return 0;
      case v.BYTES:
        return new Uint8Array(0);
      case v.STRING:
        return "";
      default:
        return 0;
    }
  }
  function R(e, t) {
    switch (e) {
      case v.BOOL:
        return !1 === t;
      case v.STRING:
        return "" === t;
      case v.BYTES:
        return t instanceof Uint8Array && !t.byteLength;
      default:
        return 0 == t;
    }
  }
  function J(e) {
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
          return D(t.T, t.L);
        case "message":
          const e = t.T,
            n = new e();
          return e.fieldWrapper ? e.fieldWrapper.unwrapField(n) : n;
        case "map":
          throw "map fields are not allowed to be extensions";
      }
    }(e), [n, () => n[t]];
  }
  let U = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
    A = [];
  for (let e = 0; e < U.length; e++) A[U[e].charCodeAt(0)] = e;
  A["-".charCodeAt(0)] = U.indexOf("+"), A["_".charCodeAt(0)] = U.indexOf("/");
  const L = {
    dec(e) {
      let t = 3 * e.length / 4;
      "=" == e[e.length - 2] ? t -= 2 : "=" == e[e.length - 1] && (t -= 1);
      let n,
        r = new Uint8Array(t),
        o = 0,
        a = 0,
        s = 0;
      for (let t = 0; t < e.length; t++) {
        if (n = A[e.charCodeAt(t)], void 0 === n) switch (e[t]) {
          case "=":
            a = 0;
          case "\n":
          case "\r":
          case "\t":
          case " ":
            continue;
          default:
            throw Error("invalid base64 string.");
        }
        switch (a) {
          case 0:
            s = n, a = 1;
            break;
          case 1:
            r[o++] = s << 2 | (48 & n) >> 4, s = n, a = 2;
            break;
          case 2:
            r[o++] = (15 & s) << 4 | (60 & n) >> 2, s = n, a = 3;
            break;
          case 3:
            r[o++] = (3 & s) << 6 | n, a = 0;
        }
      }
      if (1 == a) throw Error("invalid base64 string.");
      return r.subarray(0, o);
    },
    enc(e) {
      let t,
        n = "",
        r = 0,
        o = 0;
      for (let a = 0; a < e.length; a++) switch (t = e[a], r) {
        case 0:
          n += U[t >> 2], o = (3 & t) << 4, r = 1;
          break;
        case 1:
          n += U[o | t >> 4], o = (15 & t) << 2, r = 2;
          break;
        case 2:
          n += U[o | t >> 6], n += U[63 & t], r = 0;
      }
      return r && (n += U[o], n += "=", 1 == r && (n += "=")), n;
    }
  };
  function B(e, t, n) {
    Y(t, e);
    const r = t.runtime.bin.makeReadOptions(n),
      o = function (e, t) {
        if (!t.repeated && ("enum" == t.kind || "scalar" == t.kind)) {
          for (let n = e.length - 1; n >= 0; --n) if (e[n].no == t.no) return [e[n]];
          return [];
        }
        return e.filter(e => e.no === t.no);
      }(e.getType().runtime.bin.listUnknownFields(e), t.field),
      [a, s] = J(t);
    for (const e of o) t.runtime.bin.readField(a, r.readerFactory(e.data), t.field, e.wireType, r);
    return s();
  }
  function M(e, t, n, r) {
    Y(t, e);
    const o = t.runtime.bin.makeReadOptions(r),
      a = t.runtime.bin.makeWriteOptions(r);
    if (x(e, t)) {
      const n = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != t.field.no);
      e.getType().runtime.bin.discardUnknownFields(e);
      for (const t of n) e.getType().runtime.bin.onUnknownField(e, t.no, t.wireType, t.data);
    }
    const s = a.writerFactory();
    let i = t.field;
    i.opt || i.repeated || "enum" != i.kind && "scalar" != i.kind || (i = {
      ...t.field,
      opt: !0
    }), t.runtime.bin.writeField(i, n, s, a);
    const l = o.readerFactory(s.finish());
    for (; l.pos < l.len;) {
      const [t, n] = l.tag(),
        r = l.skip(n, t);
      e.getType().runtime.bin.onUnknownField(e, t, n, r);
    }
  }
  function x(e, t) {
    const n = e.getType();
    return t.extendee.typeName === n.typeName && !!n.runtime.bin.listUnknownFields(e).find(e => e.no == t.field.no);
  }
  function Y(e, t) {
    s(e.extendee.typeName == t.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
  }
  function C(e, t) {
    const n = e.localName;
    if (e.repeated) return t[n].length > 0;
    if (e.oneof) return t[e.oneof.localName].case === n;
    switch (e.kind) {
      case "enum":
      case "scalar":
        return e.opt || e.req ? void 0 !== t[n] : "enum" == e.kind ? t[n] !== e.T.values[0].no : !R(e.T, t[n]);
      case "message":
        return void 0 !== t[n];
      case "map":
        return Object.keys(t[n]).length > 0;
    }
  }
  function V(e, t) {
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
        t[n] = r ? D(e.T, e.L) : void 0;
        break;
      case "message":
        t[n] = void 0;
    }
  }
  function G(e, t) {
    if (null === e || "object" != typeof e) return !1;
    if (!Object.getOwnPropertyNames(g.prototype).every(t => t in e && "function" == typeof e[t])) return !1;
    const n = e.getType();
    return null !== n && "function" == typeof n && "typeName" in n && "string" == typeof n.typeName && (void 0 === t || n.typeName == t.typeName);
  }
  function j(e, t) {
    const n = G(t);
    return n || e.fieldWrapper ? n || !e.fieldWrapper ? t : e.fieldWrapper.wrapField(t) : new e(t);
  }
  v.DOUBLE, v.FLOAT, v.INT64, v.UINT64, v.INT32, v.UINT32, v.BOOL, v.STRING, v.BYTES;
  const q = {
      ignoreUnknownFields: !1
    },
    $ = {
      emitDefaultValues: !1,
      enumAsInteger: !1,
      useProtoFieldName: !1,
      prettySpaces: 0
    };
  function W(e) {
    return e ? {
      ...q,
      ...e
    } : q;
  }
  function X(e) {
    return e ? {
      ...$,
      ...e
    } : $;
  }
  const K = Symbol(),
    Z = Symbol();
  function H(e) {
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
  function z(e, t, n, r, o) {
    let a = n.localName;
    if (n.repeated) {
      if (s("map" != n.kind), null === t) return;
      if (!Array.isArray(t)) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: ${H(t)}`);
      const i = e[a];
      for (const e of t) {
        if (null === e) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: ${H(e)}`);
        switch (n.kind) {
          case "message":
            i.push(n.T.fromJson(e, r));
            break;
          case "enum":
            const t = te(n.T, e, r.ignoreUnknownFields, !0);
            t !== Z && i.push(t);
            break;
          case "scalar":
            try {
              i.push(ee(n.T, e, n.L, !0));
            } catch (t) {
              let r = `cannot decode field ${o.typeName}.${n.name} from JSON: ${H(e)}`;
              throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
            }
        }
      }
    } else if ("map" == n.kind) {
      if (null === t) return;
      if ("object" != typeof t || Array.isArray(t)) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: ${H(t)}`);
      const s = e[a];
      for (const [e, a] of Object.entries(t)) {
        if (null === a) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: map value null`);
        let i;
        try {
          i = Q(n.K, e);
        } catch (e) {
          let r = `cannot decode map key for field ${o.typeName}.${n.name} from JSON: ${H(t)}`;
          throw e instanceof Error && e.message.length > 0 && (r += `: ${e.message}`), new Error(r);
        }
        switch (n.V.kind) {
          case "message":
            s[i] = n.V.T.fromJson(a, r);
            break;
          case "enum":
            const e = te(n.V.T, a, r.ignoreUnknownFields, !0);
            e !== Z && (s[i] = e);
            break;
          case "scalar":
            try {
              s[i] = ee(n.V.T, a, F.BIGINT, !0);
            } catch (e) {
              let r = `cannot decode map value for field ${o.typeName}.${n.name} from JSON: ${H(t)}`;
              throw e instanceof Error && e.message.length > 0 && (r += `: ${e.message}`), new Error(r);
            }
        }
      }
    } else switch (n.oneof && (e = e[n.oneof.localName] = {
      case: a
    }, a = "value"), n.kind) {
      case "message":
        const s = n.T;
        if (null === t && "google.protobuf.Value" != s.typeName) return;
        let i = e[a];
        G(i) ? i.fromJson(t, r) : (e[a] = i = s.fromJson(t, r), s.fieldWrapper && !n.oneof && (e[a] = s.fieldWrapper.unwrapField(i)));
        break;
      case "enum":
        const l = te(n.T, t, r.ignoreUnknownFields, !1);
        switch (l) {
          case K:
            V(n, e);
            break;
          case Z:
            break;
          default:
            e[a] = l;
        }
        break;
      case "scalar":
        try {
          const r = ee(n.T, t, n.L, !1);
          if (r === K) V(n, e);else e[a] = r;
        } catch (e) {
          let r = `cannot decode field ${o.typeName}.${n.name} from JSON: ${H(t)}`;
          throw e instanceof Error && e.message.length > 0 && (r += `: ${e.message}`), new Error(r);
        }
    }
  }
  function Q(e, t) {
    if (e === v.BOOL) switch (t) {
      case "true":
        t = !0;
        break;
      case "false":
        t = !1;
    }
    return ee(e, t, F.BIGINT, !0).toString();
  }
  function ee(e, t, n, r) {
    if (null === t) return r ? D(e, n) : K;
    switch (e) {
      case v.DOUBLE:
      case v.FLOAT:
        if ("NaN" === t) return Number.NaN;
        if ("Infinity" === t) return Number.POSITIVE_INFINITY;
        if ("-Infinity" === t) return Number.NEGATIVE_INFINITY;
        if ("" === t) break;
        if ("string" == typeof t && t.trim().length !== t.length) break;
        if ("string" != typeof t && "number" != typeof t) break;
        const r = Number(t);
        if (Number.isNaN(r)) break;
        if (!Number.isFinite(r)) break;
        return e == v.FLOAT && u(r), r;
      case v.INT32:
      case v.FIXED32:
      case v.SFIXED32:
      case v.SINT32:
      case v.UINT32:
        let o;
        if ("number" == typeof t ? o = t : "string" == typeof t && t.length > 0 && t.trim().length === t.length && (o = Number(t)), void 0 === o) break;
        return e == v.UINT32 || e == v.FIXED32 ? l(o) : i(o), o;
      case v.INT64:
      case v.SFIXED64:
      case v.SINT64:
        if ("number" != typeof t && "string" != typeof t) break;
        const a = k.parse(t);
        return n ? a.toString() : a;
      case v.FIXED64:
      case v.UINT64:
        if ("number" != typeof t && "string" != typeof t) break;
        const s = k.uParse(t);
        return n ? s.toString() : s;
      case v.BOOL:
        if ("boolean" != typeof t) break;
        return t;
      case v.STRING:
        if ("string" != typeof t) break;
        try {
          encodeURIComponent(t);
        } catch (e) {
          throw new Error("invalid UTF8");
        }
        return t;
      case v.BYTES:
        if ("" === t) return new Uint8Array(0);
        if ("string" != typeof t) break;
        return L.dec(t);
    }
    throw new Error();
  }
  function te(e, t, n, r) {
    if (null === t) return "google.protobuf.NullValue" == e.typeName ? 0 : r ? e.values[0].no : K;
    switch (typeof t) {
      case "number":
        if (Number.isInteger(t)) return t;
        break;
      case "string":
        const r = e.findName(t);
        if (void 0 !== r) return r.no;
        if (n) return Z;
    }
    throw new Error(`cannot decode enum ${e.typeName} from JSON: ${H(t)}`);
  }
  function ne(e) {
    return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
  }
  function re(e, t, n) {
    if ("map" == e.kind) {
      s("object" == typeof t && null != t);
      const r = {},
        o = Object.entries(t);
      switch (e.V.kind) {
        case "scalar":
          for (const [t, n] of o) r[t.toString()] = ae(e.V.T, n);
          break;
        case "message":
          for (const [e, t] of o) r[e.toString()] = t.toJson(n);
          break;
        case "enum":
          const t = e.V.T;
          for (const [e, a] of o) r[e.toString()] = oe(t, a, n.enumAsInteger);
      }
      return n.emitDefaultValues || o.length > 0 ? r : void 0;
    }
    if (e.repeated) {
      s(Array.isArray(t));
      const r = [];
      switch (e.kind) {
        case "scalar":
          for (let n = 0; n < t.length; n++) r.push(ae(e.T, t[n]));
          break;
        case "enum":
          for (let o = 0; o < t.length; o++) r.push(oe(e.T, t[o], n.enumAsInteger));
          break;
        case "message":
          for (let e = 0; e < t.length; e++) r.push(t[e].toJson(n));
      }
      return n.emitDefaultValues || r.length > 0 ? r : void 0;
    }
    switch (e.kind) {
      case "scalar":
        return ae(e.T, t);
      case "enum":
        return oe(e.T, t, n.enumAsInteger);
      case "message":
        return j(e.T, t).toJson(n);
    }
  }
  function oe(e, t, n) {
    if (s("number" == typeof t), "google.protobuf.NullValue" == e.typeName) return null;
    if (n) return t;
    const r = e.findNumber(t);
    return r?.name ?? t;
  }
  function ae(e, t) {
    switch (e) {
      case v.INT32:
      case v.SFIXED32:
      case v.SINT32:
      case v.FIXED32:
      case v.UINT32:
        return s("number" == typeof t), t;
      case v.FLOAT:
      case v.DOUBLE:
        return s("number" == typeof t), Number.isNaN(t) ? "NaN" : t === Number.POSITIVE_INFINITY ? "Infinity" : t === Number.NEGATIVE_INFINITY ? "-Infinity" : t;
      case v.STRING:
        return s("string" == typeof t), t;
      case v.BOOL:
        return s("boolean" == typeof t), t;
      case v.UINT64:
      case v.FIXED64:
      case v.INT64:
      case v.SFIXED64:
      case v.SINT64:
        return s("bigint" == typeof t || "string" == typeof t || "number" == typeof t), t.toString();
      case v.BYTES:
        return s(t instanceof Uint8Array), L.enc(t);
    }
  }
  var se = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(se || {});
  class ie {
    constructor(e) {
      this.stack = [], this.textEncoder = e ?? new TextEncoder(), this.chunks = [], this.buf = [];
    }
    finish() {
      this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
      let e = 0;
      for (let t = 0; t < this.chunks.length; t++) e += this.chunks[t].length;
      let t = new Uint8Array(e),
        n = 0;
      for (let e = 0; e < this.chunks.length; e++) t.set(this.chunks[e], n), n += this.chunks[e].length;
      return this.chunks = [], t;
    }
    fork() {
      return this.stack.push({
        chunks: this.chunks,
        buf: this.buf
      }), this.chunks = [], this.buf = [], this;
    }
    join() {
      let e = this.finish(),
        t = this.stack.pop();
      if (!t) throw new Error("invalid state, fork stack empty");
      return this.chunks = t.chunks, this.buf = t.buf, this.uint32(e.byteLength), this.raw(e);
    }
    tag(e, t) {
      return this.uint32((e << 3 | t) >>> 0);
    }
    raw(e) {
      return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
    }
    uint32(e) {
      for (l(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
      return this.buf.push(e), this;
    }
    int32(e) {
      return i(e), O(e, this.buf), this;
    }
    bool(e) {
      return this.buf.push(e ? 1 : 0), this;
    }
    bytes(e) {
      return this.uint32(e.byteLength), this.raw(e);
    }
    string(e) {
      let t = this.textEncoder.encode(e);
      return this.uint32(t.byteLength), this.raw(t);
    }
    float(e) {
      u(e);
      let t = new Uint8Array(4);
      return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
    }
    double(e) {
      let t = new Uint8Array(8);
      return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
    }
    fixed32(e) {
      l(e);
      let t = new Uint8Array(4);
      return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
    }
    sfixed32(e) {
      i(e);
      let t = new Uint8Array(4);
      return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
    }
    sint32(e) {
      return i(e), O(e = (e << 1 ^ e >> 31) >>> 0, this.buf), this;
    }
    sfixed64(e) {
      let t = new Uint8Array(8),
        n = new DataView(t.buffer),
        r = k.enc(e);
      return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
    }
    fixed64(e) {
      let t = new Uint8Array(8),
        n = new DataView(t.buffer),
        r = k.uEnc(e);
      return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
    }
    int64(e) {
      let t = k.enc(e);
      return y(t.lo, t.hi, this.buf), this;
    }
    sint64(e) {
      let t = k.enc(e),
        n = t.hi >> 31;
      return y(t.lo << 1 ^ n, (t.hi << 1 | t.lo >>> 31) ^ n, this.buf), this;
    }
    uint64(e) {
      let t = k.uEnc(e);
      return y(t.lo, t.hi, this.buf), this;
    }
  }
  class le {
    constructor(e, t) {
      this.varint64 = E, this.uint32 = b, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = t ?? new TextDecoder();
    }
    tag() {
      let e = this.uint32(),
        t = e >>> 3,
        n = 7 & e;
      if (t <= 0 || n < 0 || n > 5) throw new Error("illegal tag: field no " + t + " wire type " + n);
      return [t, n];
    }
    skip(e, t) {
      let n = this.pos;
      switch (e) {
        case 0:
          for (; 128 & this.buf[this.pos++];);
          break;
        case 1:
          this.pos += 4;
        case 5:
          this.pos += 4;
          break;
        case 2:
          let n = this.uint32();
          this.pos += n;
          break;
        case 3:
          for (;;) {
            const [e, n] = this.tag();
            if (4 === n) {
              if (void 0 !== t && e !== t) throw new Error("invalid end group tag");
              break;
            }
            this.skip(n, e);
          }
          break;
        default:
          throw new Error("cant skip wire type " + e);
      }
      return this.assertBounds(), this.buf.subarray(n, this.pos);
    }
    assertBounds() {
      if (this.pos > this.len) throw new RangeError("premature EOF");
    }
    int32() {
      return 0 | this.uint32();
    }
    sint32() {
      let e = this.uint32();
      return e >>> 1 ^ -(1 & e);
    }
    int64() {
      return k.dec(...this.varint64());
    }
    uint64() {
      return k.uDec(...this.varint64());
    }
    sint64() {
      let [e, t] = this.varint64(),
        n = -(1 & e);
      return e = (e >>> 1 | (1 & t) << 31) ^ n, t = t >>> 1 ^ n, k.dec(e, t);
    }
    bool() {
      let [e, t] = this.varint64();
      return 0 !== e || 0 !== t;
    }
    fixed32() {
      return this.view.getUint32((this.pos += 4) - 4, !0);
    }
    sfixed32() {
      return this.view.getInt32((this.pos += 4) - 4, !0);
    }
    fixed64() {
      return k.uDec(this.sfixed32(), this.sfixed32());
    }
    sfixed64() {
      return k.dec(this.sfixed32(), this.sfixed32());
    }
    float() {
      return this.view.getFloat32((this.pos += 4) - 4, !0);
    }
    double() {
      return this.view.getFloat64((this.pos += 8) - 8, !0);
    }
    bytes() {
      let e = this.uint32(),
        t = this.pos;
      return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e);
    }
    string() {
      return this.textDecoder.decode(this.bytes());
    }
  }
  const ue = Symbol("@bufbuild/protobuf/unknown-fields"),
    ce = {
      readUnknownFields: !0,
      readerFactory: e => new le(e)
    },
    me = {
      writeUnknownFields: !0,
      writerFactory: () => new ie()
    };
  function pe(e) {
    return e ? {
      ...ce,
      ...e
    } : ce;
  }
  function de(e) {
    return e ? {
      ...me,
      ...e
    } : me;
  }
  function fe(e, t, n, r, o) {
    let {
      repeated: a,
      localName: s
    } = n;
    switch (n.oneof && ((e = e[n.oneof.localName]).case != s && delete e.value, e.case = s, s = "value"), n.kind) {
      case "scalar":
      case "enum":
        const i = "enum" == n.kind ? v.INT32 : n.T;
        let l = Ee;
        if ("scalar" == n.kind && n.L > 0 && (l = ge), a) {
          let n = e[s];
          if (r == se.LengthDelimited && i != v.STRING && i != v.BYTES) {
            let e = t.uint32() + t.pos;
            for (; t.pos < e;) n.push(l(t, i));
          } else n.push(l(t, i));
        } else e[s] = l(t, i);
        break;
      case "message":
        const u = n.T;
        a ? e[s].push(Te(t, new u(), o, n)) : G(e[s]) ? Te(t, e[s], o, n) : (e[s] = Te(t, new u(), o, n), !u.fieldWrapper || n.oneof || n.repeated || (e[s] = u.fieldWrapper.unwrapField(e[s])));
        break;
      case "map":
        let [c, m] = function (e, t, n) {
          const r = t.uint32(),
            o = t.pos + r;
          let a, s;
          for (; t.pos < o;) {
            const [r] = t.tag();
            switch (r) {
              case 1:
                a = Ee(t, e.K);
                break;
              case 2:
                switch (e.V.kind) {
                  case "scalar":
                    s = Ee(t, e.V.T);
                    break;
                  case "enum":
                    s = t.int32();
                    break;
                  case "message":
                    s = Te(t, new e.V.T(), n, void 0);
                }
            }
          }
          void 0 === a && (a = D(e.K, F.BIGINT));
          "string" != typeof a && "number" != typeof a && (a = a.toString());
          if (void 0 === s) switch (e.V.kind) {
            case "scalar":
              s = D(e.V.T, F.BIGINT);
              break;
            case "enum":
              s = e.V.T.values[0].no;
              break;
            case "message":
              s = new e.V.T();
          }
          return [a, s];
        }(n, t, o);
        e[s][c] = m;
    }
  }
  function Te(e, t, n, r) {
    const o = t.getType().runtime.bin,
      a = r?.delimited;
    return o.readMessage(t, e, a ? r.no : e.uint32(), n, a), t;
  }
  function ge(e, t) {
    const n = Ee(e, t);
    return "bigint" == typeof n ? n.toString() : n;
  }
  function Ee(e, t) {
    switch (t) {
      case v.STRING:
        return e.string();
      case v.BOOL:
        return e.bool();
      case v.DOUBLE:
        return e.double();
      case v.FLOAT:
        return e.float();
      case v.INT32:
        return e.int32();
      case v.INT64:
        return e.int64();
      case v.UINT64:
        return e.uint64();
      case v.FIXED64:
        return e.fixed64();
      case v.BYTES:
        return e.bytes();
      case v.FIXED32:
        return e.fixed32();
      case v.SFIXED32:
        return e.sfixed32();
      case v.SFIXED64:
        return e.sfixed64();
      case v.SINT64:
        return e.sint64();
      case v.UINT32:
        return e.uint32();
      case v.SINT32:
        return e.sint32();
    }
  }
  function ye(e, t, n, r) {
    s(void 0 !== t);
    const o = e.repeated;
    switch (e.kind) {
      case "scalar":
      case "enum":
        let a = "enum" == e.kind ? v.INT32 : e.T;
        if (o) {
          if (s(Array.isArray(t)), e.packed) !function (e, t, n, r) {
            if (!r.length) return;
            e.tag(n, se.LengthDelimited).fork();
            let [, o] = Ie(t);
            for (let t = 0; t < r.length; t++) e[o](r[t]);
            e.join();
          }(n, a, e.no, t);else for (const r of t) _e(n, a, e.no, r);
        } else _e(n, a, e.no, t);
        break;
      case "message":
        if (o) {
          s(Array.isArray(t));
          for (const o of t) Ne(n, r, e, o);
        } else Ne(n, r, e, t);
        break;
      case "map":
        s("object" == typeof t && null != t);
        for (const [o, a] of Object.entries(t)) he(n, r, e, o, a);
    }
  }
  function he(e, t, n, r, o) {
    e.tag(n.no, se.LengthDelimited), e.fork();
    let a = r;
    switch (n.K) {
      case v.INT32:
      case v.FIXED32:
      case v.UINT32:
      case v.SFIXED32:
      case v.SINT32:
        a = Number.parseInt(r);
        break;
      case v.BOOL:
        s("true" == r || "false" == r), a = "true" == r;
    }
    switch (_e(e, n.K, 1, a), n.V.kind) {
      case "scalar":
        _e(e, n.V.T, 2, o);
        break;
      case "enum":
        _e(e, v.INT32, 2, o);
        break;
      case "message":
        s(void 0 !== o), e.tag(2, se.LengthDelimited).bytes(o.toBinary(t));
    }
    e.join();
  }
  function Ne(e, t, n, r) {
    const o = j(n.T, r);
    n.delimited ? e.tag(n.no, se.StartGroup).raw(o.toBinary(t)).tag(n.no, se.EndGroup) : e.tag(n.no, se.LengthDelimited).bytes(o.toBinary(t));
  }
  function _e(e, t, n, r) {
    s(void 0 !== r);
    let [o, a] = Ie(t);
    e.tag(n, o)[a](r);
  }
  function Ie(e) {
    let t = se.Varint;
    switch (e) {
      case v.BYTES:
      case v.STRING:
        t = se.LengthDelimited;
        break;
      case v.DOUBLE:
      case v.FIXED64:
      case v.SFIXED64:
        t = se.Bit64;
        break;
      case v.FIXED32:
      case v.SFIXED32:
      case v.FLOAT:
        t = se.Bit32;
    }
    return [t, v[e].toLowerCase()];
  }
  function Se(e) {
    if (void 0 === e) return e;
    if (G(e)) return e.clone();
    if (e instanceof Uint8Array) {
      const t = new Uint8Array(e.byteLength);
      return t.set(e), t;
    }
    return e;
  }