function et(e) {
      if ("number" != typeof e) throw new Error("invalid float 32: " + typeof e);
      if (Number.isFinite(e) && (e > 34028234663852886e22 || e < -34028234663852886e22)) throw new Error("invalid float 32: " + e);
    }
    const at = Symbol("@bufbuild/protobuf/enum-type");
    function nt(e) {
      const a = e[at];
      return Xn(a, "missing enum type on enum object"), a;
    }
    function tt(e, a, n, t) {
      e[at] = st(a, n.map(a => ({
        no: a.no,
        name: a.name,
        localName: e[a.no]
      })), t);
    }
    function st(e, a, n) {
      const t = Object.create(null),
        s = Object.create(null),
        o = [];
      for (const e of a) {
        const a = rt(e);
        o.push(a), t[e.name] = a, s[e.no] = a;
      }
      return {
        typeName: e,
        values: o,
        findName: e => t[e],
        findNumber: e => s[e]
      };
    }
    function ot(e, a, n) {
      const t = {};
      for (const e of a) {
        const a = rt(e);
        t[a.localName] = a.no, t[a.no] = a.localName;
      }
      return tt(t, e, a, n), t;
    }
    function rt(e) {
      return "localName" in e ? e : {
        ...e,
        localName: e.name
      };
    }
    class it {
      equals(e) {
        return this.getType().runtime.util.equals(this.getType(), this, e);
      }
      clone() {
        return this.getType().runtime.util.clone(this);
      }
      fromBinary(e, a) {
        const n = this.getType().runtime.bin,
          t = n.makeReadOptions(a);
        return n.readMessage(this, t.readerFactory(e), e.byteLength, t), this;
      }
      fromJson(e, a) {
        const n = this.getType(),
          t = n.runtime.json,
          s = t.makeReadOptions(a);
        return t.readMessage(n, e, s, this), this;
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
          t = n.writerFactory();
        return a.writeMessage(this, t, n), t.finish();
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
    function mt() {
      let e = 0,
        a = 0;
      for (let n = 0; n < 28; n += 7) {
        let t = this.buf[this.pos++];
        if (e |= (127 & t) << n, !(128 & t)) return this.assertBounds(), [e, a];
      }
      let n = this.buf[this.pos++];
      if (e |= (15 & n) << 28, a = (112 & n) >> 4, !(128 & n)) return this.assertBounds(), [e, a];
      for (let n = 3; n <= 31; n += 7) {
        let t = this.buf[this.pos++];
        if (a |= (127 & t) << n, !(128 & t)) return this.assertBounds(), [e, a];
      }
      throw new Error("invalid varint");
    }
    function dt(e, a, n) {
      for (let t = 0; t < 28; t += 7) {
        const s = e >>> t,
          o = !(s >>> 7 == 0 && 0 == a),
          r = 255 & (o ? 128 | s : s);
        if (n.push(r), !o) return;
      }
      const t = e >>> 28 & 15 | (7 & a) << 4,
        s = !!(a >> 3);
      if (n.push(255 & (s ? 128 | t : t)), s) {
        for (let e = 3; e < 31; e += 7) {
          const t = a >>> e,
            s = !(t >>> 7 == 0),
            o = 255 & (s ? 128 | t : t);
          if (n.push(o), !s) return;
        }
        n.push(a >>> 31 & 1);
      }
    }
    const lt = 4294967296;
    function pt(e) {
      const a = "-" === e[0];
      a && (e = e.slice(1));
      const n = 1e6;
      let t = 0,
        s = 0;
      function o(a, o) {
        const r = Number(e.slice(a, o));
        s *= n, t = t * n + r, t >= lt && (s += t / lt | 0, t %= lt);
      }
      return o(-24, -18), o(-18, -12), o(-12, -6), o(-6), a ? Tt(t, s) : ut(t, s);
    }
    function ct(e, a) {
      if ({
        lo: e,
        hi: a
      } = function (e, a) {
        return {
          lo: e >>> 0,
          hi: a >>> 0
        };
      }(e, a), a <= 2097151) return String(lt * a + e);
      const n = 16777215 & (e >>> 24 | a << 8),
        t = a >> 16 & 65535;
      let s = (16777215 & e) + 6777216 * n + 6710656 * t,
        o = n + 8147497 * t,
        r = 2 * t;
      const i = 1e7;
      return s >= i && (o += Math.floor(s / i), s %= i), o >= i && (r += Math.floor(o / i), o %= i), r.toString() + _t(o) + _t(s);
    }
    function ut(e, a) {
      return {
        lo: 0 | e,
        hi: 0 | a
      };
    }
    function Tt(e, a) {
      return a = ~a, e ? e = 1 + ~e : a += 1, ut(e, a);
    }
    const _t = e => {
      const a = String(e);
      return "0000000".slice(a.length) + a;
    };
    function gt(e, a) {
      if (e >= 0) {
        for (; e > 127;) a.push(127 & e | 128), e >>>= 7;
        a.push(e);
      } else {
        for (let n = 0; n < 9; n++) a.push(127 & e | 128), e >>= 7;
        a.push(1);
      }
    }
    function kt() {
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
    const ht = function () {
      const e = new DataView(new ArrayBuffer(8));
      if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
        const a = BigInt("-9223372036854775808"),
          n = BigInt("9223372036854775807"),
          t = BigInt("0"),
          s = BigInt("18446744073709551615");
        return {
          zero: BigInt(0),
          supported: !0,
          parse(e) {
            const t = "bigint" == typeof e ? e : BigInt(e);
            if (t > n || t < a) throw new Error(`int64 invalid: ${e}`);
            return t;
          },
          uParse(e) {
            const a = "bigint" == typeof e ? e : BigInt(e);
            if (a > s || a < t) throw new Error(`uint64 invalid: ${e}`);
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
      const a = e => Xn(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
        n = e => Xn(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
      return {
        zero: "0",
        supported: !1,
        parse: e => ("string" != typeof e && (e = e.toString()), a(e), e),
        uParse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
        enc: e => ("string" != typeof e && (e = e.toString()), a(e), pt(e)),
        uEnc: e => ("string" != typeof e && (e = e.toString()), n(e), pt(e)),
        dec: (e, a) => function (e, a) {
          let n = ut(e, a);
          const t = 2147483648 & n.hi;
          t && (n = Tt(n.lo, n.hi));
          const s = ct(n.lo, n.hi);
          return t ? "-" + s : s;
        }(e, a),
        uDec: (e, a) => ct(e, a)
      };
    }();
    var ft = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(ft || {}),
      vt = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(vt || {});
    function Et(e, a, n) {
      if (a === n) return !0;
      if (e == ft.BYTES) {
        if (!(a instanceof Uint8Array && n instanceof Uint8Array)) return !1;
        if (a.length !== n.length) return !1;
        for (let e = 0; e < a.length; e++) if (a[e] !== n[e]) return !1;
        return !0;
      }
      switch (e) {
        case ft.UINT64:
        case ft.FIXED64:
        case ft.INT64:
        case ft.SFIXED64:
        case ft.SINT64:
          return a == n;
      }
      return !1;
    }
    function yt(e, a) {
      switch (e) {
        case ft.BOOL:
          return !1;
        case ft.UINT64:
        case ft.FIXED64:
        case ft.INT64:
        case ft.SFIXED64:
        case ft.SINT64:
          return 0 == a ? ht.zero : "0";
        case ft.DOUBLE:
        case ft.FLOAT:
          return 0;
        case ft.BYTES:
          return new Uint8Array(0);
        case ft.STRING:
          return "";
        default:
          return 0;
      }
    }
    function St(e, a) {
      switch (e) {
        case ft.BOOL:
          return !1 === a;
        case ft.STRING:
          return "" === a;
        case ft.BYTES:
          return a instanceof Uint8Array && !a.byteLength;
        default:
          return 0 == a;
      }
    }
    function Rt(e) {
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
            return yt(a.T, a.L);
          case "message":
            const e = a.T,
              n = new e();
            return e.fieldWrapper ? e.fieldWrapper.unwrapField(n) : n;
          case "map":
            throw "map fields are not allowed to be extensions";
        }
      }(e), [n, () => n[a]];
    }
    let Nt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
      Ct = [];
    for (let e = 0; e < Nt.length; e++) Ct[Nt[e].charCodeAt(0)] = e;
    Ct["-".charCodeAt(0)] = Nt.indexOf("+"), Ct["_".charCodeAt(0)] = Nt.indexOf("/");
    const It = {
      dec(e) {
        let a = 3 * e.length / 4;
        "=" == e[e.length - 2] ? a -= 2 : "=" == e[e.length - 1] && (a -= 1);
        let n,
          t = new Uint8Array(a),
          s = 0,
          o = 0,
          r = 0;
        for (let a = 0; a < e.length; a++) {
          if (n = Ct[e.charCodeAt(a)], void 0 === n) switch (e[a]) {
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
              r = n, o = 1;
              break;
            case 1:
              t[s++] = r << 2 | (48 & n) >> 4, r = n, o = 2;
              break;
            case 2:
              t[s++] = (15 & r) << 4 | (60 & n) >> 2, r = n, o = 3;
              break;
            case 3:
              t[s++] = (3 & r) << 6 | n, o = 0;
          }
        }
        if (1 == o) throw Error("invalid base64 string.");
        return t.subarray(0, s);
      },
      enc(e) {
        let a,
          n = "",
          t = 0,
          s = 0;
        for (let o = 0; o < e.length; o++) switch (a = e[o], t) {
          case 0:
            n += Nt[a >> 2], s = (3 & a) << 4, t = 1;
            break;
          case 1:
            n += Nt[s | a >> 4], s = (15 & a) << 2, t = 2;
            break;
          case 2:
            n += Nt[s | a >> 6], n += Nt[63 & a], t = 0;
        }
        return t && (n += Nt[s], n += "=", 1 == t && (n += "=")), n;
      }
    };
    function bt(e, a, n) {
      Ot(a, e);
      const t = a.runtime.bin.makeReadOptions(n),
        s = function (e, a) {
          if (!a.repeated && ("enum" == a.kind || "scalar" == a.kind)) {
            for (let n = e.length - 1; n >= 0; --n) if (e[n].no == a.no) return [e[n]];
            return [];
          }
          return e.filter(e => e.no === a.no);
        }(e.getType().runtime.bin.listUnknownFields(e), a.field),
        [o, r] = Rt(a);
      for (const e of s) a.runtime.bin.readField(o, t.readerFactory(e.data), a.field, e.wireType, t);
      return r();
    }
    function wt(e, a, n, t) {
      Ot(a, e);
      const s = a.runtime.bin.makeReadOptions(t),
        o = a.runtime.bin.makeWriteOptions(t);
      if (At(e, a)) {
        const n = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != a.field.no);
        e.getType().runtime.bin.discardUnknownFields(e);
        for (const a of n) e.getType().runtime.bin.onUnknownField(e, a.no, a.wireType, a.data);
      }
      const r = o.writerFactory();
      let i = a.field;
      i.opt || i.repeated || "enum" != i.kind && "scalar" != i.kind || (i = {
        ...a.field,
        opt: !0
      }), a.runtime.bin.writeField(i, n, r, o);
      const m = s.readerFactory(r.finish());
      for (; m.pos < m.len;) {
        const [a, n] = m.tag(),
          t = m.skip(n, a);
        e.getType().runtime.bin.onUnknownField(e, a, n, t);
      }
    }
    function At(e, a) {
      const n = e.getType();
      return a.extendee.typeName === n.typeName && !!n.runtime.bin.listUnknownFields(e).find(e => e.no == a.field.no);
    }
    function Ot(e, a) {
      Xn(e.extendee.typeName == a.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
    }
    function Mt(e, a) {
      const n = e.localName;
      if (e.repeated) return a[n].length > 0;
      if (e.oneof) return a[e.oneof.localName].case === n;
      switch (e.kind) {
        case "enum":
        case "scalar":
          return e.opt || e.req ? void 0 !== a[n] : "enum" == e.kind ? a[n] !== e.T.values[0].no : !St(e.T, a[n]);
        case "message":
          return void 0 !== a[n];
        case "map":
          return Object.keys(a[n]).length > 0;
      }
    }
    function Pt(e, a) {
      const n = e.localName,
        t = !e.opt && !e.req;
      if (e.repeated) a[n] = [];else if (e.oneof) a[e.oneof.localName] = {
        case: void 0
      };else switch (e.kind) {
        case "map":
          a[n] = {};
          break;
        case "enum":
          a[n] = t ? e.T.values[0].no : void 0;
          break;
        case "scalar":
          a[n] = t ? yt(e.T, e.L) : void 0;
          break;
        case "message":
          a[n] = void 0;
      }
    }
    function Dt(e, a) {
      if (null === e || "object" != typeof e) return !1;
      if (!Object.getOwnPropertyNames(it.prototype).every(a => a in e && "function" == typeof e[a])) return !1;
      const n = e.getType();
      return null !== n && "function" == typeof n && "typeName" in n && "string" == typeof n.typeName && (void 0 === a || n.typeName == a.typeName);
    }
    function Ut(e, a) {
      const n = Dt(a);
      return n || e.fieldWrapper ? n || !e.fieldWrapper ? a : e.fieldWrapper.wrapField(a) : new e(a);
    }
    ft.DOUBLE, ft.FLOAT, ft.INT64, ft.UINT64, ft.INT32, ft.UINT32, ft.BOOL, ft.STRING, ft.BYTES;
    const Ft = {
        ignoreUnknownFields: !1
      },
      Lt = {
        emitDefaultValues: !1,
        enumAsInteger: !1,
        useProtoFieldName: !1,
        prettySpaces: 0
      };
    function xt(e) {
      return e ? {
        ...Ft,
        ...e
      } : Ft;
    }
    function Gt(e) {
      return e ? {
        ...Lt,
        ...e
      } : Lt;
    }
    const Bt = Symbol(),
      qt = Symbol();
    function Vt(e) {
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
    function Wt(e, a, n, t, s) {
      let o = n.localName;
      if (n.repeated) {
        if (Xn("map" != n.kind), null === a) return;
        if (!Array.isArray(a)) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${Vt(a)}`);
        const r = e[o];
        for (const e of a) {
          if (null === e) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${Vt(e)}`);
          switch (n.kind) {
            case "message":
              r.push(n.T.fromJson(e, t));
              break;
            case "enum":
              const a = Kt(n.T, e, t.ignoreUnknownFields, !0);
              a !== qt && r.push(a);
              break;
            case "scalar":
              try {
                r.push($t(n.T, e, n.L, !0));
              } catch (a) {
                let t = `cannot decode field ${s.typeName}.${n.name} from JSON: ${Vt(e)}`;
                throw a instanceof Error && a.message.length > 0 && (t += `: ${a.message}`), new Error(t);
              }
          }
        }
      } else if ("map" == n.kind) {
        if (null === a) return;
        if ("object" != typeof a || Array.isArray(a)) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${Vt(a)}`);
        const r = e[o];
        for (const [e, o] of Object.entries(a)) {
          if (null === o) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: map value null`);
          let i;
          try {
            i = Ht(n.K, e);
          } catch (e) {
            let t = `cannot decode map key for field ${s.typeName}.${n.name} from JSON: ${Vt(a)}`;
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          switch (n.V.kind) {
            case "message":
              r[i] = n.V.T.fromJson(o, t);
              break;
            case "enum":
              const e = Kt(n.V.T, o, t.ignoreUnknownFields, !0);
              e !== qt && (r[i] = e);
              break;
            case "scalar":
              try {
                r[i] = $t(n.V.T, o, vt.BIGINT, !0);
              } catch (e) {
                let t = `cannot decode map value for field ${s.typeName}.${n.name} from JSON: ${Vt(a)}`;
                throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
              }
          }
        }
      } else switch (n.oneof && (e = e[n.oneof.localName] = {
        case: o
      }, o = "value"), n.kind) {
        case "message":
          const r = n.T;
          if (null === a && "google.protobuf.Value" != r.typeName) return;
          let i = e[o];
          Dt(i) ? i.fromJson(a, t) : (e[o] = i = r.fromJson(a, t), r.fieldWrapper && !n.oneof && (e[o] = r.fieldWrapper.unwrapField(i)));
          break;
        case "enum":
          const m = Kt(n.T, a, t.ignoreUnknownFields, !1);
          switch (m) {
            case Bt:
              Pt(n, e);
              break;
            case qt:
              break;
            default:
              e[o] = m;
          }
          break;
        case "scalar":
          try {
            const t = $t(n.T, a, n.L, !1);
            if (t === Bt) Pt(n, e);else e[o] = t;
          } catch (e) {
            let t = `cannot decode field ${s.typeName}.${n.name} from JSON: ${Vt(a)}`;
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
      }
    }
    function Ht(e, a) {
      if (e === ft.BOOL) switch (a) {
        case "true":
          a = !0;
          break;
        case "false":
          a = !1;
      }
      return $t(e, a, vt.BIGINT, !0).toString();
    }
    function $t(e, a, n, t) {
      if (null === a) return t ? yt(e, n) : Bt;
      switch (e) {
        case ft.DOUBLE:
        case ft.FLOAT:
          if ("NaN" === a) return Number.NaN;
          if ("Infinity" === a) return Number.POSITIVE_INFINITY;
          if ("-Infinity" === a) return Number.NEGATIVE_INFINITY;
          if ("" === a) break;
          if ("string" == typeof a && a.trim().length !== a.length) break;
          if ("string" != typeof a && "number" != typeof a) break;
          const t = Number(a);
          if (Number.isNaN(t)) break;
          if (!Number.isFinite(t)) break;
          return e == ft.FLOAT && et(t), t;
        case ft.INT32:
        case ft.FIXED32:
        case ft.SFIXED32:
        case ft.SINT32:
        case ft.UINT32:
          let s;
          if ("number" == typeof a ? s = a : "string" == typeof a && a.length > 0 && a.trim().length === a.length && (s = Number(a)), void 0 === s) break;
          return e == ft.UINT32 || e == ft.FIXED32 ? Zn(s) : Qn(s), s;
        case ft.INT64:
        case ft.SFIXED64:
        case ft.SINT64:
          if ("number" != typeof a && "string" != typeof a) break;
          const o = ht.parse(a);
          return n ? o.toString() : o;
        case ft.FIXED64:
        case ft.UINT64:
          if ("number" != typeof a && "string" != typeof a) break;
          const r = ht.uParse(a);
          return n ? r.toString() : r;
        case ft.BOOL:
          if ("boolean" != typeof a) break;
          return a;
        case ft.STRING:
          if ("string" != typeof a) break;
          try {
            encodeURIComponent(a);
          } catch (e) {
            throw new Error("invalid UTF8");
          }
          return a;
        case ft.BYTES:
          if ("" === a) return new Uint8Array(0);
          if ("string" != typeof a) break;
          return It.dec(a);
      }
      throw new Error();
    }
    function Kt(e, a, n, t) {
      if (null === a) return "google.protobuf.NullValue" == e.typeName ? 0 : t ? e.values[0].no : Bt;
      switch (typeof a) {
        case "number":
          if (Number.isInteger(a)) return a;
          break;
        case "string":
          const t = e.findName(a);
          if (void 0 !== t) return t.no;
          if (n) return qt;
      }
      throw new Error(`cannot decode enum ${e.typeName} from JSON: ${Vt(a)}`);
    }
    function jt(e) {
      return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
    }
    function Yt(e, a, n) {
      if ("map" == e.kind) {
        Xn("object" == typeof a && null != a);
        const t = {},
          s = Object.entries(a);
        switch (e.V.kind) {
          case "scalar":
            for (const [a, n] of s) t[a.toString()] = zt(e.V.T, n);
            break;
          case "message":
            for (const [e, a] of s) t[e.toString()] = a.toJson(n);
            break;
          case "enum":
            const a = e.V.T;
            for (const [e, o] of s) t[e.toString()] = Jt(a, o, n.enumAsInteger);
        }
        return n.emitDefaultValues || s.length > 0 ? t : void 0;
      }
      if (e.repeated) {
        Xn(Array.isArray(a));
        const t = [];
        switch (e.kind) {
          case "scalar":
            for (let n = 0; n < a.length; n++) t.push(zt(e.T, a[n]));
            break;
          case "enum":
            for (let s = 0; s < a.length; s++) t.push(Jt(e.T, a[s], n.enumAsInteger));
            break;
          case "message":
            for (let e = 0; e < a.length; e++) t.push(a[e].toJson(n));
        }
        return n.emitDefaultValues || t.length > 0 ? t : void 0;
      }
      switch (e.kind) {
        case "scalar":
          return zt(e.T, a);
        case "enum":
          return Jt(e.T, a, n.enumAsInteger);
        case "message":
          return Ut(e.T, a).toJson(n);
      }
    }
    function Jt(e, a, n) {
      if (Xn("number" == typeof a), "google.protobuf.NullValue" == e.typeName) return null;
      if (n) return a;
      const t = e.findNumber(a);
      return t?.name ?? a;
    }
    function zt(e, a) {
      switch (e) {
        case ft.INT32:
        case ft.SFIXED32:
        case ft.SINT32:
        case ft.FIXED32:
        case ft.UINT32:
          return Xn("number" == typeof a), a;
        case ft.FLOAT:
        case ft.DOUBLE:
          return Xn("number" == typeof a), Number.isNaN(a) ? "NaN" : a === Number.POSITIVE_INFINITY ? "Infinity" : a === Number.NEGATIVE_INFINITY ? "-Infinity" : a;
        case ft.STRING:
          return Xn("string" == typeof a), a;
        case ft.BOOL:
          return Xn("boolean" == typeof a), a;
        case ft.UINT64:
        case ft.FIXED64:
        case ft.INT64:
        case ft.SFIXED64:
        case ft.SINT64:
          return Xn("bigint" == typeof a || "string" == typeof a || "number" == typeof a), a.toString();
        case ft.BYTES:
          return Xn(a instanceof Uint8Array), It.enc(a);
      }
    }
    var Xt = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(Xt || {});
    class Qt {
      constructor(e) {
        this.stack = [], this.textEncoder = e ?? new TextEncoder(), this.chunks = [], this.buf = [];
      }
      finish() {
        this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
        let e = 0;
        for (let a = 0; a < this.chunks.length; a++) e += this.chunks[a].length;
        let a = new Uint8Array(e),
          n = 0;
        for (let e = 0; e < this.chunks.length; e++) a.set(this.chunks[e], n), n += this.chunks[e].length;
        return this.chunks = [], a;
      }
      fork() {
        return this.stack.push({
          chunks: this.chunks,
          buf: this.buf
        }), this.chunks = [], this.buf = [], this;
      }
      join() {
        let e = this.finish(),
          a = this.stack.pop();
        if (!a) throw new Error("invalid state, fork stack empty");
        return this.chunks = a.chunks, this.buf = a.buf, this.uint32(e.byteLength), this.raw(e);
      }
      tag(e, a) {
        return this.uint32((e << 3 | a) >>> 0);
      }
      raw(e) {
        return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
      }
      uint32(e) {
        for (Zn(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
        return this.buf.push(e), this;
      }
      int32(e) {
        return Qn(e), gt(e, this.buf), this;
      }
      bool(e) {
        return this.buf.push(e ? 1 : 0), this;
      }
      bytes(e) {
        return this.uint32(e.byteLength), this.raw(e);
      }
      string(e) {
        let a = this.textEncoder.encode(e);
        return this.uint32(a.byteLength), this.raw(a);
      }
      float(e) {
        et(e);
        let a = new Uint8Array(4);
        return new DataView(a.buffer).setFloat32(0, e, !0), this.raw(a);
      }
      double(e) {
        let a = new Uint8Array(8);
        return new DataView(a.buffer).setFloat64(0, e, !0), this.raw(a);
      }
      fixed32(e) {
        Zn(e);
        let a = new Uint8Array(4);
        return new DataView(a.buffer).setUint32(0, e, !0), this.raw(a);
      }
      sfixed32(e) {
        Qn(e);
        let a = new Uint8Array(4);
        return new DataView(a.buffer).setInt32(0, e, !0), this.raw(a);
      }
      sint32(e) {
        return Qn(e), gt(e = (e << 1 ^ e >> 31) >>> 0, this.buf), this;
      }
      sfixed64(e) {
        let a = new Uint8Array(8),
          n = new DataView(a.buffer),
          t = ht.enc(e);
        return n.setInt32(0, t.lo, !0), n.setInt32(4, t.hi, !0), this.raw(a);
      }
      fixed64(e) {
        let a = new Uint8Array(8),
          n = new DataView(a.buffer),
          t = ht.uEnc(e);
        return n.setInt32(0, t.lo, !0), n.setInt32(4, t.hi, !0), this.raw(a);
      }
      int64(e) {
        let a = ht.enc(e);
        return dt(a.lo, a.hi, this.buf), this;
      }
      sint64(e) {
        let a = ht.enc(e),
          n = a.hi >> 31;
        return dt(a.lo << 1 ^ n, (a.hi << 1 | a.lo >>> 31) ^ n, this.buf), this;
      }
      uint64(e) {
        let a = ht.uEnc(e);
        return dt(a.lo, a.hi, this.buf), this;
      }
    }
    class Zt {
      constructor(e, a) {
        this.varint64 = mt, this.uint32 = kt, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = a ?? new TextDecoder();
      }
      tag() {
        let e = this.uint32(),
          a = e >>> 3,
          n = 7 & e;
        if (a <= 0 || n < 0 || n > 5) throw new Error("illegal tag: field no " + a + " wire type " + n);
        return [a, n];
      }
      skip(e, a) {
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
                if (void 0 !== a && e !== a) throw new Error("invalid end group tag");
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
        return ht.dec(...this.varint64());
      }
      uint64() {
        return ht.uDec(...this.varint64());
      }
      sint64() {
        let [e, a] = this.varint64(),
          n = -(1 & e);
        return e = (e >>> 1 | (1 & a) << 31) ^ n, a = a >>> 1 ^ n, ht.dec(e, a);
      }
      bool() {
        let [e, a] = this.varint64();
        return 0 !== e || 0 !== a;
      }
      fixed32() {
        return this.view.getUint32((this.pos += 4) - 4, !0);
      }
      sfixed32() {
        return this.view.getInt32((this.pos += 4) - 4, !0);
      }
      fixed64() {
        return ht.uDec(this.sfixed32(), this.sfixed32());
      }
      sfixed64() {
        return ht.dec(this.sfixed32(), this.sfixed32());
      }
      float() {
        return this.view.getFloat32((this.pos += 4) - 4, !0);
      }
      double() {
        return this.view.getFloat64((this.pos += 8) - 8, !0);
      }
      bytes() {
        let e = this.uint32(),
          a = this.pos;
        return this.pos += e, this.assertBounds(), this.buf.subarray(a, a + e);
      }
      string() {
        return this.textDecoder.decode(this.bytes());
      }
    }
    const es = Symbol("@bufbuild/protobuf/unknown-fields"),
      as = {
        readUnknownFields: !0,
        readerFactory: e => new Zt(e)
      },
      ns = {
        writeUnknownFields: !0,
        writerFactory: () => new Qt()
      };
    function ts(e) {
      return e ? {
        ...as,
        ...e
      } : as;
    }
    function ss(e) {
      return e ? {
        ...ns,
        ...e
      } : ns;
    }
    function os(e, a, n, t, s) {
      let {
        repeated: o,
        localName: r
      } = n;
      switch (n.oneof && ((e = e[n.oneof.localName]).case != r && delete e.value, e.case = r, r = "value"), n.kind) {
        case "scalar":
        case "enum":
          const i = "enum" == n.kind ? ft.INT32 : n.T;
          let m = ms;
          if ("scalar" == n.kind && n.L > 0 && (m = is), o) {
            let n = e[r];
            if (t == Xt.LengthDelimited && i != ft.STRING && i != ft.BYTES) {
              let e = a.uint32() + a.pos;
              for (; a.pos < e;) n.push(m(a, i));
            } else n.push(m(a, i));
          } else e[r] = m(a, i);
          break;
        case "message":
          const d = n.T;
          o ? e[r].push(rs(a, new d(), s, n)) : Dt(e[r]) ? rs(a, e[r], s, n) : (e[r] = rs(a, new d(), s, n), !d.fieldWrapper || n.oneof || n.repeated || (e[r] = d.fieldWrapper.unwrapField(e[r])));
          break;
        case "map":
          let [l, p] = function (e, a, n) {
            const t = a.uint32(),
              s = a.pos + t;
            let o, r;
            for (; a.pos < s;) {
              const [t] = a.tag();
              switch (t) {
                case 1:
                  o = ms(a, e.K);
                  break;
                case 2:
                  switch (e.V.kind) {
                    case "scalar":
                      r = ms(a, e.V.T);
                      break;
                    case "enum":
                      r = a.int32();
                      break;
                    case "message":
                      r = rs(a, new e.V.T(), n, void 0);
                  }
              }
            }
            void 0 === o && (o = yt(e.K, vt.BIGINT));
            "string" != typeof o && "number" != typeof o && (o = o.toString());
            if (void 0 === r) switch (e.V.kind) {
              case "scalar":
                r = yt(e.V.T, vt.BIGINT);
                break;
              case "enum":
                r = e.V.T.values[0].no;
                break;
              case "message":
                r = new e.V.T();
            }
            return [o, r];
          }(n, a, s);
          e[r][l] = p;
      }
    }
    function rs(e, a, n, t) {
      const s = a.getType().runtime.bin,
        o = t?.delimited;
      return s.readMessage(a, e, o ? t.no : e.uint32(), n, o), a;
    }
    function is(e, a) {
      const n = ms(e, a);
      return "bigint" == typeof n ? n.toString() : n;
    }
    function ms(e, a) {
      switch (a) {
        case ft.STRING:
          return e.string();
        case ft.BOOL:
          return e.bool();
        case ft.DOUBLE:
          return e.double();
        case ft.FLOAT:
          return e.float();
        case ft.INT32:
          return e.int32();
        case ft.INT64:
          return e.int64();
        case ft.UINT64:
          return e.uint64();
        case ft.FIXED64:
          return e.fixed64();
        case ft.BYTES:
          return e.bytes();
        case ft.FIXED32:
          return e.fixed32();
        case ft.SFIXED32:
          return e.sfixed32();
        case ft.SFIXED64:
          return e.sfixed64();
        case ft.SINT64:
          return e.sint64();
        case ft.UINT32:
          return e.uint32();
        case ft.SINT32:
          return e.sint32();
      }
    }
    function ds(e, a, n, t) {
      Xn(void 0 !== a);
      const s = e.repeated;
      switch (e.kind) {
        case "scalar":
        case "enum":
          let o = "enum" == e.kind ? ft.INT32 : e.T;
          if (s) {
            if (Xn(Array.isArray(a)), e.packed) !function (e, a, n, t) {
              if (!t.length) return;
              e.tag(n, Xt.LengthDelimited).fork();
              let [, s] = us(a);
              for (let a = 0; a < t.length; a++) e[s](t[a]);
              e.join();
            }(n, o, e.no, a);else for (const t of a) cs(n, o, e.no, t);
          } else cs(n, o, e.no, a);
          break;
        case "message":
          if (s) {
            Xn(Array.isArray(a));
            for (const s of a) ps(n, t, e, s);
          } else ps(n, t, e, a);
          break;
        case "map":
          Xn("object" == typeof a && null != a);
          for (const [s, o] of Object.entries(a)) ls(n, t, e, s, o);
      }
    }