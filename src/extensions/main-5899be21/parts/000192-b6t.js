function b6t(t, r, e) {
      const n = Object.create(null),
        s = Object.create(null),
        i = [];
      for (const t of r) {
        const r = k6t(t);
        i.push(r), n[t.name] = r, s[t.no] = r;
      }
      return {
        typeName: t,
        values: i,
        findName: t => n[t],
        findNumber: t => s[t]
      };
    }
    function v6t(t, r, e) {
      const n = {};
      for (const t of r) {
        const r = k6t(t);
        n[r.localName] = r.no, n[r.no] = r.localName;
      }
      return q6t(n, t, r, e), n;
    }
    function k6t(t) {
      return "localName" in t ? t : {
        ...t,
        localName: t.name
      };
    }
    class P6t {
      equals(t) {
        return this.getType().runtime.util.equals(this.getType(), this, t);
      }
      clone() {
        return this.getType().runtime.util.clone(this);
      }
      fromBinary(t, r) {
        const e = this.getType().runtime.bin,
          n = e.makeReadOptions(r);
        return e.readMessage(this, n.readerFactory(t), t.byteLength, n), this;
      }
      fromJson(t, r) {
        const e = this.getType(),
          n = e.runtime.json,
          s = n.makeReadOptions(r);
        return n.readMessage(e, t, s, this), this;
      }
      fromJsonString(t, r) {
        let e;
        try {
          e = JSON.parse(t);
        } catch (t) {
          throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${t instanceof Error ? t.message : String(t)}`);
        }
        return this.fromJson(e, r);
      }
      toBinary(t) {
        const r = this.getType().runtime.bin,
          e = r.makeWriteOptions(t),
          n = e.writerFactory();
        return r.writeMessage(this, n, e), n.finish();
      }
      toJson(t) {
        const r = this.getType().runtime.json,
          e = r.makeWriteOptions(t);
        return r.writeMessage(this, e);
      }
      toJsonString(t) {
        const r = this.toJson(t);
        return JSON.stringify(r, null, t?.prettySpaces ?? 0);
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
    function I6t() {
      let t = 0,
        r = 0;
      for (let e = 0; e < 28; e += 7) {
        let n = this.buf[this.pos++];
        if (t |= (127 & n) << e, !(128 & n)) return this.assertBounds(), [t, r];
      }
      let e = this.buf[this.pos++];
      if (t |= (15 & e) << 28, r = (112 & e) >> 4, !(128 & e)) return this.assertBounds(), [t, r];
      for (let e = 3; e <= 31; e += 7) {
        let n = this.buf[this.pos++];
        if (r |= (127 & n) << e, !(128 & n)) return this.assertBounds(), [t, r];
      }
      throw new Error("invalid varint");
    }
    function T6t(t, r, e) {
      for (let n = 0; n < 28; n += 7) {
        const s = t >>> n,
          i = !(s >>> 7 == 0 && 0 == r),
          o = 255 & (i ? 128 | s : s);
        if (e.push(o), !i) return;
      }
      const n = t >>> 28 & 15 | (7 & r) << 4,
        s = !!(r >> 3);
      if (e.push(255 & (s ? 128 | n : n)), s) {
        for (let t = 3; t < 31; t += 7) {
          const n = r >>> t,
            s = !(n >>> 7 == 0),
            i = 255 & (s ? 128 | n : n);
          if (e.push(i), !s) return;
        }
        e.push(r >>> 31 & 1);
      }
    }
    const x6t = 4294967296;
    function E6t(t) {
      const r = "-" === t[0];
      r && (t = t.slice(1));
      const e = 1e6;
      let n = 0,
        s = 0;
      function i(r, i) {
        const o = Number(t.slice(r, i));
        s *= e, n = n * e + o, n >= x6t && (s += n / x6t | 0, n %= x6t);
      }
      return i(-24, -18), i(-18, -12), i(-12, -6), i(-6), r ? U6t(n, s) : C6t(n, s);
    }
    function R6t(t, r) {
      if ({
        lo: t,
        hi: r
      } = function (t, r) {
        return {
          lo: t >>> 0,
          hi: r >>> 0
        };
      }(t, r), r <= 2097151) return String(x6t * r + t);
      const e = 16777215 & (t >>> 24 | r << 8),
        n = r >> 16 & 65535;
      let s = (16777215 & t) + 6777216 * e + 6710656 * n,
        i = e + 8147497 * n,
        o = 2 * n;
      const a = 1e7;
      return s >= a && (i += Math.floor(s / a), s %= a), i >= a && (o += Math.floor(i / a), i %= a), o.toString() + A6t(i) + A6t(s);
    }
    function C6t(t, r) {
      return {
        lo: 0 | t,
        hi: 0 | r
      };
    }
    function U6t(t, r) {
      return r = ~r, t ? t = 1 + ~t : r += 1, C6t(t, r);
    }
    const A6t = t => {
      const r = String(t);
      return "0000000".slice(r.length) + r;
    };
    function O6t(t, r) {
      if (t >= 0) {
        for (; t > 127;) r.push(127 & t | 128), t >>>= 7;
        r.push(t);
      } else {
        for (let e = 0; e < 9; e++) r.push(127 & t | 128), t >>= 7;
        r.push(1);
      }
    }
    function N6t() {
      let t = this.buf[this.pos++],
        r = 127 & t;
      if (!(128 & t)) return this.assertBounds(), r;
      if (t = this.buf[this.pos++], r |= (127 & t) << 7, !(128 & t)) return this.assertBounds(), r;
      if (t = this.buf[this.pos++], r |= (127 & t) << 14, !(128 & t)) return this.assertBounds(), r;
      if (t = this.buf[this.pos++], r |= (127 & t) << 21, !(128 & t)) return this.assertBounds(), r;
      t = this.buf[this.pos++], r |= (15 & t) << 28;
      for (let r = 5; 128 & t && r < 10; r++) t = this.buf[this.pos++];
      if (128 & t) throw new Error("invalid varint");
      return this.assertBounds(), r >>> 0;
    }
    const M6t = function () {
      const t = new DataView(new ArrayBuffer(8));
      if ("function" == typeof BigInt && "function" == typeof t.getBigInt64 && "function" == typeof t.getBigUint64 && "function" == typeof t.setBigInt64 && "function" == typeof t.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
        const r = BigInt("-9223372036854775808"),
          e = BigInt("9223372036854775807"),
          n = BigInt("0"),
          s = BigInt("18446744073709551615");
        return {
          zero: BigInt(0),
          supported: !0,
          parse(t) {
            const n = "bigint" == typeof t ? t : BigInt(t);
            if (n > e || n < r) throw new Error(`int64 invalid: ${t}`);
            return n;
          },
          uParse(t) {
            const r = "bigint" == typeof t ? t : BigInt(t);
            if (r > s || r < n) throw new Error(`uint64 invalid: ${t}`);
            return r;
          },
          enc(r) {
            return t.setBigInt64(0, this.parse(r), !0), {
              lo: t.getInt32(0, !0),
              hi: t.getInt32(4, !0)
            };
          },
          uEnc(r) {
            return t.setBigInt64(0, this.uParse(r), !0), {
              lo: t.getInt32(0, !0),
              hi: t.getInt32(4, !0)
            };
          },
          dec: (r, e) => (t.setInt32(0, r, !0), t.setInt32(4, e, !0), t.getBigInt64(0, !0)),
          uDec: (r, e) => (t.setInt32(0, r, !0), t.setInt32(4, e, !0), t.getBigUint64(0, !0))
        };
      }
      const r = t => _6t(/^-?[0-9]+$/.test(t), `int64 invalid: ${t}`),
        e = t => _6t(/^[0-9]+$/.test(t), `uint64 invalid: ${t}`);
      return {
        zero: "0",
        supported: !1,
        parse: t => ("string" != typeof t && (t = t.toString()), r(t), t),
        uParse: t => ("string" != typeof t && (t = t.toString()), e(t), t),
        enc: t => ("string" != typeof t && (t = t.toString()), r(t), E6t(t)),
        uEnc: t => ("string" != typeof t && (t = t.toString()), e(t), E6t(t)),
        dec: (t, r) => function (t, r) {
          let e = C6t(t, r);
          const n = 2147483648 & e.hi;
          n && (e = U6t(e.lo, e.hi));
          const s = R6t(e.lo, e.hi);
          return n ? "-" + s : s;
        }(t, r),
        uDec: (t, r) => R6t(t, r)
      };
    }();
    var $6t = (t => (t[t.DOUBLE = 1] = "DOUBLE", t[t.FLOAT = 2] = "FLOAT", t[t.INT64 = 3] = "INT64", t[t.UINT64 = 4] = "UINT64", t[t.INT32 = 5] = "INT32", t[t.FIXED64 = 6] = "FIXED64", t[t.FIXED32 = 7] = "FIXED32", t[t.BOOL = 8] = "BOOL", t[t.STRING = 9] = "STRING", t[t.BYTES = 12] = "BYTES", t[t.UINT32 = 13] = "UINT32", t[t.SFIXED32 = 15] = "SFIXED32", t[t.SFIXED64 = 16] = "SFIXED64", t[t.SINT32 = 17] = "SINT32", t[t.SINT64 = 18] = "SINT64", t))($6t || {}),
      D6t = (t => (t[t.BIGINT = 0] = "BIGINT", t[t.STRING = 1] = "STRING", t))(D6t || {});
    function F6t(t, r, e) {
      if (r === e) return !0;
      if (t == $6t.BYTES) {
        if (!(r instanceof Uint8Array && e instanceof Uint8Array)) return !1;
        if (r.length !== e.length) return !1;
        for (let t = 0; t < r.length; t++) if (r[t] !== e[t]) return !1;
        return !0;
      }
      switch (t) {
        case $6t.UINT64:
        case $6t.FIXED64:
        case $6t.INT64:
        case $6t.SFIXED64:
        case $6t.SINT64:
          return r == e;
      }
      return !1;
    }
    function L6t(t, r) {
      switch (t) {
        case $6t.BOOL:
          return !1;
        case $6t.UINT64:
        case $6t.FIXED64:
        case $6t.INT64:
        case $6t.SFIXED64:
        case $6t.SINT64:
          return 0 == r ? M6t.zero : "0";
        case $6t.DOUBLE:
        case $6t.FLOAT:
          return 0;
        case $6t.BYTES:
          return new Uint8Array(0);
        case $6t.STRING:
          return "";
        default:
          return 0;
      }
    }
    function G6t(t, r) {
      switch (t) {
        case $6t.BOOL:
          return !1 === r;
        case $6t.STRING:
          return "" === r;
        case $6t.BYTES:
          return r instanceof Uint8Array && !r.byteLength;
        default:
          return 0 == r;
      }
    }
    function z6t(t) {
      const r = t.field.localName,
        e = Object.create(null);
      return e[r] = function (t) {
        const r = t.field;
        if (r.repeated) return [];
        if (void 0 !== r.default) return r.default;
        switch (r.kind) {
          case "enum":
            return r.T.values[0].no;
          case "scalar":
            return L6t(r.T, r.L);
          case "message":
            const t = r.T,
              e = new t();
            return t.fieldWrapper ? t.fieldWrapper.unwrapField(e) : e;
          case "map":
            throw "map fields are not allowed to be extensions";
        }
      }(t), [e, () => e[r]];
    }
    let K6t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
      j6t = [];
    for (let t = 0; t < K6t.length; t++) j6t[K6t[t].charCodeAt(0)] = t;
    j6t["-".charCodeAt(0)] = K6t.indexOf("+"), j6t["_".charCodeAt(0)] = K6t.indexOf("/");
    const V6t = {
      dec(t) {
        let r = 3 * t.length / 4;
        "=" == t[t.length - 2] ? r -= 2 : "=" == t[t.length - 1] && (r -= 1);
        let e,
          n = new Uint8Array(r),
          s = 0,
          i = 0,
          o = 0;
        for (let r = 0; r < t.length; r++) {
          if (e = j6t[t.charCodeAt(r)], void 0 === e) switch (t[r]) {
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
              o = e, i = 1;
              break;
            case 1:
              n[s++] = o << 2 | (48 & e) >> 4, o = e, i = 2;
              break;
            case 2:
              n[s++] = (15 & o) << 4 | (60 & e) >> 2, o = e, i = 3;
              break;
            case 3:
              n[s++] = (3 & o) << 6 | e, i = 0;
          }
        }
        if (1 == i) throw Error("invalid base64 string.");
        return n.subarray(0, s);
      },
      enc(t) {
        let r,
          e = "",
          n = 0,
          s = 0;
        for (let i = 0; i < t.length; i++) switch (r = t[i], n) {
          case 0:
            e += K6t[r >> 2], s = (3 & r) << 4, n = 1;
            break;
          case 1:
            e += K6t[s | r >> 4], s = (15 & r) << 2, n = 2;
            break;
          case 2:
            e += K6t[s | r >> 6], e += K6t[63 & r], n = 0;
        }
        return n && (e += K6t[s], e += "=", 1 == n && (e += "=")), e;
      }
    };
    function H6t(t, r, e) {
      Y6t(r, t);
      const n = r.runtime.bin.makeReadOptions(e),
        s = function (t, r) {
          if (!r.repeated && ("enum" == r.kind || "scalar" == r.kind)) {
            for (let e = t.length - 1; e >= 0; --e) if (t[e].no == r.no) return [t[e]];
            return [];
          }
          return t.filter(t => t.no === r.no);
        }(t.getType().runtime.bin.listUnknownFields(t), r.field),
        [i, o] = z6t(r);
      for (const t of s) r.runtime.bin.readField(i, n.readerFactory(t.data), r.field, t.wireType, n);
      return o();
    }
    function W6t(t, r, e, n) {
      Y6t(r, t);
      const s = r.runtime.bin.makeReadOptions(n),
        i = r.runtime.bin.makeWriteOptions(n);
      if (Q6t(t, r)) {
        const e = t.getType().runtime.bin.listUnknownFields(t).filter(t => t.no != r.field.no);
        t.getType().runtime.bin.discardUnknownFields(t);
        for (const r of e) t.getType().runtime.bin.onUnknownField(t, r.no, r.wireType, r.data);
      }
      const o = i.writerFactory();
      let a = r.field;
      a.opt || a.repeated || "enum" != a.kind && "scalar" != a.kind || (a = {
        ...r.field,
        opt: !0
      }), r.runtime.bin.writeField(a, e, o, i);
      const u = s.readerFactory(o.finish());
      for (; u.pos < u.len;) {
        const [r, e] = u.tag(),
          n = u.skip(e, r);
        t.getType().runtime.bin.onUnknownField(t, r, e, n);
      }
    }
    function Q6t(t, r) {
      const e = t.getType();
      return r.extendee.typeName === e.typeName && !!e.runtime.bin.listUnknownFields(t).find(t => t.no == r.field.no);
    }
    function Y6t(t, r) {
      _6t(t.extendee.typeName == r.getType().typeName, `extension ${t.typeName} can only be applied to message ${t.extendee.typeName}`);
    }
    function X6t(t, r) {
      const e = t.localName;
      if (t.repeated) return r[e].length > 0;
      if (t.oneof) return r[t.oneof.localName].case === e;
      switch (t.kind) {
        case "enum":
        case "scalar":
          return t.opt || t.req ? void 0 !== r[e] : "enum" == t.kind ? r[e] !== t.T.values[0].no : !G6t(t.T, r[e]);
        case "message":
          return void 0 !== r[e];
        case "map":
          return Object.keys(r[e]).length > 0;
      }
    }
    function Z6t(t, r) {
      const e = t.localName,
        n = !t.opt && !t.req;
      if (t.repeated) r[e] = [];else if (t.oneof) r[t.oneof.localName] = {
        case: void 0
      };else switch (t.kind) {
        case "map":
          r[e] = {};
          break;
        case "enum":
          r[e] = n ? t.T.values[0].no : void 0;
          break;
        case "scalar":
          r[e] = n ? L6t(t.T, t.L) : void 0;
          break;
        case "message":
          r[e] = void 0;
      }
    }
    function t7t(t, r) {
      if (null === t || "object" != typeof t) return !1;
      if (!Object.getOwnPropertyNames(P6t.prototype).every(r => r in t && "function" == typeof t[r])) return !1;
      const e = t.getType();
      return null !== e && "function" == typeof e && "typeName" in e && "string" == typeof e.typeName && (void 0 === r || e.typeName == r.typeName);
    }
    function r7t(t, r) {
      const e = t7t(r);
      return e || t.fieldWrapper ? e || !t.fieldWrapper ? r : t.fieldWrapper.wrapField(r) : new t(r);
    }
    $6t.DOUBLE, $6t.FLOAT, $6t.INT64, $6t.UINT64, $6t.INT32, $6t.UINT32, $6t.BOOL, $6t.STRING, $6t.BYTES;
    const e7t = {
        ignoreUnknownFields: !1
      },
      n7t = {
        emitDefaultValues: !1,
        enumAsInteger: !1,
        useProtoFieldName: !1,
        prettySpaces: 0
      };
    function s7t(t) {
      return t ? {
        ...e7t,
        ...t
      } : e7t;
    }
    function i7t(t) {
      return t ? {
        ...n7t,
        ...t
      } : n7t;
    }
    const o7t = Symbol(),
      a7t = Symbol();
    function u7t(t) {
      if (null === t) return "null";
      switch (typeof t) {
        case "object":
          return Array.isArray(t) ? "array" : "object";
        case "string":
          return t.length > 100 ? "string" : `"${t.split('"').join('\\"')}"`;
        default:
          return String(t);
      }
    }
    function c7t(t, r, e, n, s) {
      let i = e.localName;
      if (e.repeated) {
        if (_6t("map" != e.kind), null === r) return;
        if (!Array.isArray(r)) throw new Error(`cannot decode field ${s.typeName}.${e.name} from JSON: ${u7t(r)}`);
        const o = t[i];
        for (const t of r) {
          if (null === t) throw new Error(`cannot decode field ${s.typeName}.${e.name} from JSON: ${u7t(t)}`);
          switch (e.kind) {
            case "message":
              o.push(e.T.fromJson(t, n));
              break;
            case "enum":
              const r = d7t(e.T, t, n.ignoreUnknownFields, !0);
              r !== a7t && o.push(r);
              break;
            case "scalar":
              try {
                o.push(m7t(e.T, t, e.L, !0));
              } catch (r) {
                let n = `cannot decode field ${s.typeName}.${e.name} from JSON: ${u7t(t)}`;
                throw r instanceof Error && r.message.length > 0 && (n += `: ${r.message}`), new Error(n);
              }
          }
        }
      } else if ("map" == e.kind) {
        if (null === r) return;
        if ("object" != typeof r || Array.isArray(r)) throw new Error(`cannot decode field ${s.typeName}.${e.name} from JSON: ${u7t(r)}`);
        const o = t[i];
        for (const [t, i] of Object.entries(r)) {
          if (null === i) throw new Error(`cannot decode field ${s.typeName}.${e.name} from JSON: map value null`);
          let a;
          try {
            a = l7t(e.K, t);
          } catch (t) {
            let n = `cannot decode map key for field ${s.typeName}.${e.name} from JSON: ${u7t(r)}`;
            throw t instanceof Error && t.message.length > 0 && (n += `: ${t.message}`), new Error(n);
          }
          switch (e.V.kind) {
            case "message":
              o[a] = e.V.T.fromJson(i, n);
              break;
            case "enum":
              const t = d7t(e.V.T, i, n.ignoreUnknownFields, !0);
              t !== a7t && (o[a] = t);
              break;
            case "scalar":
              try {
                o[a] = m7t(e.V.T, i, D6t.BIGINT, !0);
              } catch (t) {
                let n = `cannot decode map value for field ${s.typeName}.${e.name} from JSON: ${u7t(r)}`;
                throw t instanceof Error && t.message.length > 0 && (n += `: ${t.message}`), new Error(n);
              }
          }
        }
      } else switch (e.oneof && (t = t[e.oneof.localName] = {
        case: i
      }, i = "value"), e.kind) {
        case "message":
          const o = e.T;
          if (null === r && "google.protobuf.Value" != o.typeName) return;
          let a = t[i];
          t7t(a) ? a.fromJson(r, n) : (t[i] = a = o.fromJson(r, n), o.fieldWrapper && !e.oneof && (t[i] = o.fieldWrapper.unwrapField(a)));
          break;
        case "enum":
          const u = d7t(e.T, r, n.ignoreUnknownFields, !1);
          switch (u) {
            case o7t:
              Z6t(e, t);
              break;
            case a7t:
              break;
            default:
              t[i] = u;
          }
          break;
        case "scalar":
          try {
            const n = m7t(e.T, r, e.L, !1);
            if (n === o7t) Z6t(e, t);else t[i] = n;
          } catch (t) {
            let n = `cannot decode field ${s.typeName}.${e.name} from JSON: ${u7t(r)}`;
            throw t instanceof Error && t.message.length > 0 && (n += `: ${t.message}`), new Error(n);
          }
      }
    }
    function l7t(t, r) {
      if (t === $6t.BOOL) switch (r) {
        case "true":
          r = !0;
          break;
        case "false":
          r = !1;
      }
      return m7t(t, r, D6t.BIGINT, !0).toString();
    }
    function m7t(t, r, e, n) {
      if (null === r) return n ? L6t(t, e) : o7t;
      switch (t) {
        case $6t.DOUBLE:
        case $6t.FLOAT:
          if ("NaN" === r) return Number.NaN;
          if ("Infinity" === r) return Number.POSITIVE_INFINITY;
          if ("-Infinity" === r) return Number.NEGATIVE_INFINITY;
          if ("" === r) break;
          if ("string" == typeof r && r.trim().length !== r.length) break;
          if ("string" != typeof r && "number" != typeof r) break;
          const n = Number(r);
          if (Number.isNaN(n)) break;
          if (!Number.isFinite(n)) break;
          return t == $6t.FLOAT && J6t(n), n;
        case $6t.INT32:
        case $6t.FIXED32:
        case $6t.SFIXED32:
        case $6t.SINT32:
        case $6t.UINT32:
          let s;
          if ("number" == typeof r ? s = r : "string" == typeof r && r.length > 0 && r.trim().length === r.length && (s = Number(r)), void 0 === s) break;
          return t == $6t.UINT32 || t == $6t.FIXED32 ? w6t(s) : y6t(s), s;
        case $6t.INT64:
        case $6t.SFIXED64:
        case $6t.SINT64:
          if ("number" != typeof r && "string" != typeof r) break;
          const i = M6t.parse(r);
          return e ? i.toString() : i;
        case $6t.FIXED64:
        case $6t.UINT64:
          if ("number" != typeof r && "string" != typeof r) break;
          const o = M6t.uParse(r);
          return e ? o.toString() : o;
        case $6t.BOOL:
          if ("boolean" != typeof r) break;
          return r;
        case $6t.STRING:
          if ("string" != typeof r) break;
          try {
            encodeURIComponent(r);
          } catch (t) {
            throw new Error("invalid UTF8");
          }
          return r;
        case $6t.BYTES:
          if ("" === r) return new Uint8Array(0);
          if ("string" != typeof r) break;
          return V6t.dec(r);
      }
      throw new Error();
    }
    function d7t(t, r, e, n) {
      if (null === r) return "google.protobuf.NullValue" == t.typeName ? 0 : n ? t.values[0].no : o7t;
      switch (typeof r) {
        case "number":
          if (Number.isInteger(r)) return r;
          break;
        case "string":
          const n = t.findName(r);
          if (void 0 !== n) return n.no;
          if (e) return a7t;
      }
      throw new Error(`cannot decode enum ${t.typeName} from JSON: ${u7t(r)}`);
    }
    function f7t(t) {
      return !(!t.repeated && "map" != t.kind) || !t.oneof && "message" != t.kind && !t.opt && !t.req;
    }
    function p7t(t, r, e) {
      if ("map" == t.kind) {
        _6t("object" == typeof r && null != r);
        const n = {},
          s = Object.entries(r);
        switch (t.V.kind) {
          case "scalar":
            for (const [r, e] of s) n[r.toString()] = g7t(t.V.T, e);
            break;
          case "message":
            for (const [t, r] of s) n[t.toString()] = r.toJson(e);
            break;
          case "enum":
            const r = t.V.T;
            for (const [t, i] of s) n[t.toString()] = h7t(r, i, e.enumAsInteger);
        }
        return e.emitDefaultValues || s.length > 0 ? n : void 0;
      }
      if (t.repeated) {
        _6t(Array.isArray(r));
        const n = [];
        switch (t.kind) {
          case "scalar":
            for (let e = 0; e < r.length; e++) n.push(g7t(t.T, r[e]));
            break;
          case "enum":
            for (let s = 0; s < r.length; s++) n.push(h7t(t.T, r[s], e.enumAsInteger));
            break;
          case "message":
            for (let t = 0; t < r.length; t++) n.push(r[t].toJson(e));
        }
        return e.emitDefaultValues || n.length > 0 ? n : void 0;
      }
      switch (t.kind) {
        case "scalar":
          return g7t(t.T, r);
        case "enum":
          return h7t(t.T, r, e.enumAsInteger);
        case "message":
          return r7t(t.T, r).toJson(e);
      }
    }
    function h7t(t, r, e) {
      if (_6t("number" == typeof r), "google.protobuf.NullValue" == t.typeName) return null;
      if (e) return r;
      const n = t.findNumber(r);
      return n?.name ?? r;
    }
    function g7t(t, r) {
      switch (t) {
        case $6t.INT32:
        case $6t.SFIXED32:
        case $6t.SINT32:
        case $6t.FIXED32:
        case $6t.UINT32:
          return _6t("number" == typeof r), r;
        case $6t.FLOAT:
        case $6t.DOUBLE:
          return _6t("number" == typeof r), Number.isNaN(r) ? "NaN" : r === Number.POSITIVE_INFINITY ? "Infinity" : r === Number.NEGATIVE_INFINITY ? "-Infinity" : r;
        case $6t.STRING:
          return _6t("string" == typeof r), r;
        case $6t.BOOL:
          return _6t("boolean" == typeof r), r;
        case $6t.UINT64:
        case $6t.FIXED64:
        case $6t.INT64:
        case $6t.SFIXED64:
        case $6t.SINT64:
          return _6t("bigint" == typeof r || "string" == typeof r || "number" == typeof r), r.toString();
        case $6t.BYTES:
          return _6t(r instanceof Uint8Array), V6t.enc(r);
      }
    }
    var _7t = (t => (t[t.Varint = 0] = "Varint", t[t.Bit64 = 1] = "Bit64", t[t.LengthDelimited = 2] = "LengthDelimited", t[t.StartGroup = 3] = "StartGroup", t[t.EndGroup = 4] = "EndGroup", t[t.Bit32 = 5] = "Bit32", t))(_7t || {});
    class y7t {
      constructor(t) {
        this.stack = [], this.textEncoder = t ?? new TextEncoder(), this.chunks = [], this.buf = [];
      }
      finish() {
        this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
        let t = 0;
        for (let r = 0; r < this.chunks.length; r++) t += this.chunks[r].length;
        let r = new Uint8Array(t),
          e = 0;
        for (let t = 0; t < this.chunks.length; t++) r.set(this.chunks[t], e), e += this.chunks[t].length;
        return this.chunks = [], r;
      }
      fork() {
        return this.stack.push({
          chunks: this.chunks,
          buf: this.buf
        }), this.chunks = [], this.buf = [], this;
      }
      join() {
        let t = this.finish(),
          r = this.stack.pop();
        if (!r) throw new Error("invalid state, fork stack empty");
        return this.chunks = r.chunks, this.buf = r.buf, this.uint32(t.byteLength), this.raw(t);
      }
      tag(t, r) {
        return this.uint32((t << 3 | r) >>> 0);
      }
      raw(t) {
        return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(t), this;
      }
      uint32(t) {
        for (w6t(t); t > 127;) this.buf.push(127 & t | 128), t >>>= 7;
        return this.buf.push(t), this;
      }
      int32(t) {
        return y6t(t), O6t(t, this.buf), this;
      }
      bool(t) {
        return this.buf.push(t ? 1 : 0), this;
      }
      bytes(t) {
        return this.uint32(t.byteLength), this.raw(t);
      }
      string(t) {
        let r = this.textEncoder.encode(t);
        return this.uint32(r.byteLength), this.raw(r);
      }
      float(t) {
        J6t(t);
        let r = new Uint8Array(4);
        return new DataView(r.buffer).setFloat32(0, t, !0), this.raw(r);
      }
      double(t) {
        let r = new Uint8Array(8);
        return new DataView(r.buffer).setFloat64(0, t, !0), this.raw(r);
      }
      fixed32(t) {
        w6t(t);
        let r = new Uint8Array(4);
        return new DataView(r.buffer).setUint32(0, t, !0), this.raw(r);
      }
      sfixed32(t) {
        y6t(t);
        let r = new Uint8Array(4);
        return new DataView(r.buffer).setInt32(0, t, !0), this.raw(r);
      }
      sint32(t) {
        return y6t(t), O6t(t = (t << 1 ^ t >> 31) >>> 0, this.buf), this;
      }
      sfixed64(t) {
        let r = new Uint8Array(8),
          e = new DataView(r.buffer),
          n = M6t.enc(t);
        return e.setInt32(0, n.lo, !0), e.setInt32(4, n.hi, !0), this.raw(r);
      }
      fixed64(t) {
        let r = new Uint8Array(8),
          e = new DataView(r.buffer),
          n = M6t.uEnc(t);
        return e.setInt32(0, n.lo, !0), e.setInt32(4, n.hi, !0), this.raw(r);
      }
      int64(t) {
        let r = M6t.enc(t);
        return T6t(r.lo, r.hi, this.buf), this;
      }
      sint64(t) {
        let r = M6t.enc(t),
          e = r.hi >> 31;
        return T6t(r.lo << 1 ^ e, (r.hi << 1 | r.lo >>> 31) ^ e, this.buf), this;
      }
      uint64(t) {
        let r = M6t.uEnc(t);
        return T6t(r.lo, r.hi, this.buf), this;
      }
    }
    class w7t {
      constructor(t, r) {
        this.varint64 = I6t, this.uint32 = N6t, this.buf = t, this.len = t.length, this.pos = 0, this.view = new DataView(t.buffer, t.byteOffset, t.byteLength), this.textDecoder = r ?? new TextDecoder();
      }
      tag() {
        let t = this.uint32(),
          r = t >>> 3,
          e = 7 & t;
        if (r <= 0 || e < 0 || e > 5) throw new Error("illegal tag: field no " + r + " wire type " + e);
        return [r, e];
      }
      skip(t, r) {
        let e = this.pos;
        switch (t) {
          case 0:
            for (; 128 & this.buf[this.pos++];);
            break;
          case 1:
            this.pos += 4;
          case 5:
            this.pos += 4;
            break;
          case 2:
            let e = this.uint32();
            this.pos += e;
            break;
          case 3:
            for (;;) {
              const [t, e] = this.tag();
              if (4 === e) {
                if (void 0 !== r && t !== r) throw new Error("invalid end group tag");
                break;
              }
              this.skip(e, t);
            }
            break;
          default:
            throw new Error("cant skip wire type " + t);
        }
        return this.assertBounds(), this.buf.subarray(e, this.pos);
      }
      assertBounds() {
        if (this.pos > this.len) throw new RangeError("premature EOF");
      }
      int32() {
        return 0 | this.uint32();
      }
      sint32() {
        let t = this.uint32();
        return t >>> 1 ^ -(1 & t);
      }
      int64() {
        return M6t.dec(...this.varint64());
      }
      uint64() {
        return M6t.uDec(...this.varint64());
      }
      sint64() {
        let [t, r] = this.varint64(),
          e = -(1 & t);
        return t = (t >>> 1 | (1 & r) << 31) ^ e, r = r >>> 1 ^ e, M6t.dec(t, r);
      }
      bool() {
        let [t, r] = this.varint64();
        return 0 !== t || 0 !== r;
      }
      fixed32() {
        return this.view.getUint32((this.pos += 4) - 4, !0);
      }
      sfixed32() {
        return this.view.getInt32((this.pos += 4) - 4, !0);
      }
      fixed64() {
        return M6t.uDec(this.sfixed32(), this.sfixed32());
      }
      sfixed64() {
        return M6t.dec(this.sfixed32(), this.sfixed32());
      }
      float() {
        return this.view.getFloat32((this.pos += 4) - 4, !0);
      }
      double() {
        return this.view.getFloat64((this.pos += 8) - 8, !0);
      }
      bytes() {
        let t = this.uint32(),
          r = this.pos;
        return this.pos += t, this.assertBounds(), this.buf.subarray(r, r + t);
      }
      string() {
        return this.textDecoder.decode(this.bytes());
      }
    }
    const J7t = Symbol("@bufbuild/protobuf/unknown-fields"),
      S7t = {
        readUnknownFields: !0,
        readerFactory: t => new w7t(t)
      },
      B7t = {
        writeUnknownFields: !0,
        writerFactory: () => new y7t()
      };
    function q7t(t) {
      return t ? {
        ...S7t,
        ...t
      } : S7t;
    }
    function b7t(t) {
      return t ? {
        ...B7t,
        ...t
      } : B7t;
    }
    function v7t(t, r, e, n, s) {
      let {
        repeated: i,
        localName: o
      } = e;
      switch (e.oneof && ((t = t[e.oneof.localName]).case != o && delete t.value, t.case = o, o = "value"), e.kind) {
        case "scalar":
        case "enum":
          const a = "enum" == e.kind ? $6t.INT32 : e.T;
          let u = I7t;
          if ("scalar" == e.kind && e.L > 0 && (u = P7t), i) {
            let e = t[o];
            if (n == _7t.LengthDelimited && a != $6t.STRING && a != $6t.BYTES) {
              let t = r.uint32() + r.pos;
              for (; r.pos < t;) e.push(u(r, a));
            } else e.push(u(r, a));
          } else t[o] = u(r, a);
          break;
        case "message":
          const c = e.T;
          i ? t[o].push(k7t(r, new c(), s, e)) : t7t(t[o]) ? k7t(r, t[o], s, e) : (t[o] = k7t(r, new c(), s, e), !c.fieldWrapper || e.oneof || e.repeated || (t[o] = c.fieldWrapper.unwrapField(t[o])));
          break;
        case "map":
          let [l, m] = function (t, r, e) {
            const n = r.uint32(),
              s = r.pos + n;
            let i, o;
            for (; r.pos < s;) {
              const [n] = r.tag();
              switch (n) {
                case 1:
                  i = I7t(r, t.K);
                  break;
                case 2:
                  switch (t.V.kind) {
                    case "scalar":
                      o = I7t(r, t.V.T);
                      break;
                    case "enum":
                      o = r.int32();
                      break;
                    case "message":
                      o = k7t(r, new t.V.T(), e, void 0);
                  }
              }
            }
            void 0 === i && (i = L6t(t.K, D6t.BIGINT));
            "string" != typeof i && "number" != typeof i && (i = i.toString());
            if (void 0 === o) switch (t.V.kind) {
              case "scalar":
                o = L6t(t.V.T, D6t.BIGINT);
                break;
              case "enum":
                o = t.V.T.values[0].no;
                break;
              case "message":
                o = new t.V.T();
            }
            return [i, o];
          }(e, r, s);
          t[o][l] = m;
      }
    }
    function k7t(t, r, e, n) {
      const s = r.getType().runtime.bin,
        i = n?.delimited;
      return s.readMessage(r, t, i ? n.no : t.uint32(), e, i), r;
    }
    function P7t(t, r) {
      const e = I7t(t, r);
      return "bigint" == typeof e ? e.toString() : e;
    }
    function I7t(t, r) {
      switch (r) {
        case $6t.STRING:
          return t.string();
        case $6t.BOOL:
          return t.bool();
        case $6t.DOUBLE:
          return t.double();
        case $6t.FLOAT:
          return t.float();
        case $6t.INT32:
          return t.int32();
        case $6t.INT64:
          return t.int64();
        case $6t.UINT64:
          return t.uint64();
        case $6t.FIXED64:
          return t.fixed64();
        case $6t.BYTES:
          return t.bytes();
        case $6t.FIXED32:
          return t.fixed32();
        case $6t.SFIXED32:
          return t.sfixed32();
        case $6t.SFIXED64:
          return t.sfixed64();
        case $6t.SINT64:
          return t.sint64();
        case $6t.UINT32:
          return t.uint32();
        case $6t.SINT32:
          return t.sint32();
      }
    }
    function T7t(t, r, e, n) {
      _6t(void 0 !== r);
      const s = t.repeated;
      switch (t.kind) {
        case "scalar":
        case "enum":
          let i = "enum" == t.kind ? $6t.INT32 : t.T;
          if (s) {
            if (_6t(Array.isArray(r)), t.packed) !function (t, r, e, n) {
              if (!n.length) return;
              t.tag(e, _7t.LengthDelimited).fork();
              let [, s] = C7t(r);
              for (let r = 0; r < n.length; r++) t[s](n[r]);
              t.join();
            }(e, i, t.no, r);else for (const n of r) R7t(e, i, t.no, n);
          } else R7t(e, i, t.no, r);
          break;
        case "message":
          if (s) {
            _6t(Array.isArray(r));
            for (const s of r) E7t(e, n, t, s);
          } else E7t(e, n, t, r);
          break;
        case "map":
          _6t("object" == typeof r && null != r);
          for (const [s, i] of Object.entries(r)) x7t(e, n, t, s, i);
      }
    }
    function x7t(t, r, e, n, s) {
      t.tag(e.no, _7t.LengthDelimited), t.fork();
      let i = n;
      switch (e.K) {
        case $6t.INT32:
        case $6t.FIXED32:
        case $6t.UINT32:
        case $6t.SFIXED32:
        case $6t.SINT32:
          i = Number.parseInt(n);
          break;
        case $6t.BOOL:
          _6t("true" == n || "false" == n), i = "true" == n;
      }
      switch (R7t(t, e.K, 1, i), e.V.kind) {
        case "scalar":
          R7t(t, e.V.T, 2, s);
          break;
        case "enum":
          R7t(t, $6t.INT32, 2, s);
          break;
        case "message":
          _6t(void 0 !== s), t.tag(2, _7t.LengthDelimited).bytes(s.toBinary(r));
      }
      t.join();
    }