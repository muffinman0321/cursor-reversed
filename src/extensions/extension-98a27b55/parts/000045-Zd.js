function Zd(e, n) {
      if (e === Rd.BOOL) switch (n) {
        case "true":
          n = !0;
          break;
        case "false":
          n = !1;
      }
      return Xd(e, n, wd.BIGINT, !0).toString();
    }
    function Xd(e, n, a, t) {
      if (null === n) return t ? Cd(e, a) : Kd;
      switch (e) {
        case Rd.DOUBLE:
        case Rd.FLOAT:
          if ("NaN" === n) return Number.NaN;
          if ("Infinity" === n) return Number.POSITIVE_INFINITY;
          if ("-Infinity" === n) return Number.NEGATIVE_INFINITY;
          if ("" === n) break;
          if ("string" == typeof n && n.trim().length !== n.length) break;
          if ("string" != typeof n && "number" != typeof n) break;
          const t = Number(n);
          if (Number.isNaN(t)) break;
          if (!Number.isFinite(t)) break;
          return e == Rd.FLOAT && id(t), t;
        case Rd.INT32:
        case Rd.FIXED32:
        case Rd.SFIXED32:
        case Rd.SINT32:
        case Rd.UINT32:
          let s;
          if ("number" == typeof n ? s = n : "string" == typeof n && n.length > 0 && n.trim().length === n.length && (s = Number(n)), void 0 === s) break;
          return e == Rd.UINT32 || e == Rd.FIXED32 ? rd(s) : od(s), s;
        case Rd.INT64:
        case Rd.SFIXED64:
        case Rd.SINT64:
          if ("number" != typeof n && "string" != typeof n) break;
          const o = Id.parse(n);
          return a ? o.toString() : o;
        case Rd.FIXED64:
        case Rd.UINT64:
          if ("number" != typeof n && "string" != typeof n) break;
          const r = Id.uParse(n);
          return a ? r.toString() : r;
        case Rd.BOOL:
          if ("boolean" != typeof n) break;
          return n;
        case Rd.STRING:
          if ("string" != typeof n) break;
          try {
            encodeURIComponent(n);
          } catch (e) {
            throw new Error("invalid UTF8");
          }
          return n;
        case Rd.BYTES:
          if ("" === n) return new Uint8Array(0);
          if ("string" != typeof n) break;
          return Dd.dec(n);
      }
      throw new Error();
    }
    function Qd(e, n, a, t) {
      if (null === n) return "google.protobuf.NullValue" == e.typeName ? 0 : t ? e.values[0].no : Kd;
      switch (typeof n) {
        case "number":
          if (Number.isInteger(n)) return n;
          break;
        case "string":
          const t = e.findName(n);
          if (void 0 !== t) return t.no;
          if (a) return Wd;
      }
      throw new Error(`cannot decode enum ${e.typeName} from JSON: ${Hd(n)}`);
    }
    function eu(e) {
      return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
    }
    function nu(e, n, a) {
      if ("map" == e.kind) {
        sd("object" == typeof n && null != n);
        const t = {},
          s = Object.entries(n);
        switch (e.V.kind) {
          case "scalar":
            for (const [n, a] of s) t[n.toString()] = tu(e.V.T, a);
            break;
          case "message":
            for (const [e, n] of s) t[e.toString()] = n.toJson(a);
            break;
          case "enum":
            const n = e.V.T;
            for (const [e, o] of s) t[e.toString()] = au(n, o, a.enumAsInteger);
        }
        return a.emitDefaultValues || s.length > 0 ? t : void 0;
      }
      if (e.repeated) {
        sd(Array.isArray(n));
        const t = [];
        switch (e.kind) {
          case "scalar":
            for (let a = 0; a < n.length; a++) t.push(tu(e.T, n[a]));
            break;
          case "enum":
            for (let s = 0; s < n.length; s++) t.push(au(e.T, n[s], a.enumAsInteger));
            break;
          case "message":
            for (let e = 0; e < n.length; e++) t.push(n[e].toJson(a));
        }
        return a.emitDefaultValues || t.length > 0 ? t : void 0;
      }
      switch (e.kind) {
        case "scalar":
          return tu(e.T, n);
        case "enum":
          return au(e.T, n, a.enumAsInteger);
        case "message":
          return jd(e.T, n).toJson(a);
      }
    }
    function au(e, n, a) {
      if (sd("number" == typeof n), "google.protobuf.NullValue" == e.typeName) return null;
      if (a) return n;
      const t = e.findNumber(n);
      return t?.name ?? n;
    }
    function tu(e, n) {
      switch (e) {
        case Rd.INT32:
        case Rd.SFIXED32:
        case Rd.SINT32:
        case Rd.FIXED32:
        case Rd.UINT32:
          return sd("number" == typeof n), n;
        case Rd.FLOAT:
        case Rd.DOUBLE:
          return sd("number" == typeof n), Number.isNaN(n) ? "NaN" : n === Number.POSITIVE_INFINITY ? "Infinity" : n === Number.NEGATIVE_INFINITY ? "-Infinity" : n;
        case Rd.STRING:
          return sd("string" == typeof n), n;
        case Rd.BOOL:
          return sd("boolean" == typeof n), n;
        case Rd.UINT64:
        case Rd.FIXED64:
        case Rd.INT64:
        case Rd.SFIXED64:
        case Rd.SINT64:
          return sd("bigint" == typeof n || "string" == typeof n || "number" == typeof n), n.toString();
        case Rd.BYTES:
          return sd(n instanceof Uint8Array), Dd.enc(n);
      }
    }
    var su = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(su || {});
    class ou {
      constructor(e) {
        this.stack = [], this.textEncoder = e ?? new TextEncoder(), this.chunks = [], this.buf = [];
      }
      finish() {
        this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
        let e = 0;
        for (let n = 0; n < this.chunks.length; n++) e += this.chunks[n].length;
        let n = new Uint8Array(e),
          a = 0;
        for (let e = 0; e < this.chunks.length; e++) n.set(this.chunks[e], a), a += this.chunks[e].length;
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
        for (rd(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
        return this.buf.push(e), this;
      }
      int32(e) {
        return od(e), Sd(e, this.buf), this;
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
        id(e);
        let n = new Uint8Array(4);
        return new DataView(n.buffer).setFloat32(0, e, !0), this.raw(n);
      }
      double(e) {
        let n = new Uint8Array(8);
        return new DataView(n.buffer).setFloat64(0, e, !0), this.raw(n);
      }
      fixed32(e) {
        rd(e);
        let n = new Uint8Array(4);
        return new DataView(n.buffer).setUint32(0, e, !0), this.raw(n);
      }
      sfixed32(e) {
        od(e);
        let n = new Uint8Array(4);
        return new DataView(n.buffer).setInt32(0, e, !0), this.raw(n);
      }
      sint32(e) {
        return od(e), Sd(e = (e << 1 ^ e >> 31) >>> 0, this.buf), this;
      }
      sfixed64(e) {
        let n = new Uint8Array(8),
          a = new DataView(n.buffer),
          t = Id.enc(e);
        return a.setInt32(0, t.lo, !0), a.setInt32(4, t.hi, !0), this.raw(n);
      }
      fixed64(e) {
        let n = new Uint8Array(8),
          a = new DataView(n.buffer),
          t = Id.uEnc(e);
        return a.setInt32(0, t.lo, !0), a.setInt32(4, t.hi, !0), this.raw(n);
      }
      int64(e) {
        let n = Id.enc(e);
        return gd(n.lo, n.hi, this.buf), this;
      }
      sint64(e) {
        let n = Id.enc(e),
          a = n.hi >> 31;
        return gd(n.lo << 1 ^ a, (n.hi << 1 | n.lo >>> 31) ^ a, this.buf), this;
      }
      uint64(e) {
        let n = Id.uEnc(e);
        return gd(n.lo, n.hi, this.buf), this;
      }
    }
    class ru {
      constructor(e, n) {
        this.varint64 = _d, this.uint32 = Nd, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = n ?? new TextDecoder();
      }
      tag() {
        let e = this.uint32(),
          n = e >>> 3,
          a = 7 & e;
        if (n <= 0 || a < 0 || a > 5) throw new Error("illegal tag: field no " + n + " wire type " + a);
        return [n, a];
      }
      skip(e, n) {
        let a = this.pos;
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
            let a = this.uint32();
            this.pos += a;
            break;
          case 3:
            for (;;) {
              const [e, a] = this.tag();
              if (4 === a) {
                if (void 0 !== n && e !== n) throw new Error("invalid end group tag");
                break;
              }
              this.skip(a, e);
            }
            break;
          default:
            throw new Error("cant skip wire type " + e);
        }
        return this.assertBounds(), this.buf.subarray(a, this.pos);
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
        return Id.dec(...this.varint64());
      }
      uint64() {
        return Id.uDec(...this.varint64());
      }
      sint64() {
        let [e, n] = this.varint64(),
          a = -(1 & e);
        return e = (e >>> 1 | (1 & n) << 31) ^ a, n = n >>> 1 ^ a, Id.dec(e, n);
      }
      bool() {
        let [e, n] = this.varint64();
        return 0 !== e || 0 !== n;
      }
      fixed32() {
        return this.view.getUint32((this.pos += 4) - 4, !0);
      }
      sfixed32() {
        return this.view.getInt32((this.pos += 4) - 4, !0);
      }
      fixed64() {
        return Id.uDec(this.sfixed32(), this.sfixed32());
      }
      sfixed64() {
        return Id.dec(this.sfixed32(), this.sfixed32());
      }
      float() {
        return this.view.getFloat32((this.pos += 4) - 4, !0);
      }
      double() {
        return this.view.getFloat64((this.pos += 8) - 8, !0);
      }
      bytes() {
        let e = this.uint32(),
          n = this.pos;
        return this.pos += e, this.assertBounds(), this.buf.subarray(n, n + e);
      }
      string() {
        return this.textDecoder.decode(this.bytes());
      }
    }
    const iu = Symbol("@bufbuild/protobuf/unknown-fields"),
      mu = {
        readUnknownFields: !0,
        readerFactory: e => new ru(e)
      },
      lu = {
        writeUnknownFields: !0,
        writerFactory: () => new ou()
      };
    function cu(e) {
      return e ? {
        ...mu,
        ...e
      } : mu;
    }
    function du(e) {
      return e ? {
        ...lu,
        ...e
      } : lu;
    }
    function uu(e, n, a, t, s) {
      let {
        repeated: o,
        localName: r
      } = a;
      switch (a.oneof && ((e = e[a.oneof.localName]).case != r && delete e.value, e.case = r, r = "value"), a.kind) {
        case "scalar":
        case "enum":
          const i = "enum" == a.kind ? Rd.INT32 : a.T;
          let m = _u;
          if ("scalar" == a.kind && a.L > 0 && (m = Tu), o) {
            let a = e[r];
            if (t == su.LengthDelimited && i != Rd.STRING && i != Rd.BYTES) {
              let e = n.uint32() + n.pos;
              for (; n.pos < e;) a.push(m(n, i));
            } else a.push(m(n, i));
          } else e[r] = m(n, i);
          break;
        case "message":
          const l = a.T;
          o ? e[r].push(pu(n, new l(), s, a)) : qd(e[r]) ? pu(n, e[r], s, a) : (e[r] = pu(n, new l(), s, a), !l.fieldWrapper || a.oneof || a.repeated || (e[r] = l.fieldWrapper.unwrapField(e[r])));
          break;
        case "map":
          let [c, d] = function (e, n, a) {
            const t = n.uint32(),
              s = n.pos + t;
            let o, r;
            for (; n.pos < s;) {
              const [t] = n.tag();
              switch (t) {
                case 1:
                  o = _u(n, e.K);
                  break;
                case 2:
                  switch (e.V.kind) {
                    case "scalar":
                      r = _u(n, e.V.T);
                      break;
                    case "enum":
                      r = n.int32();
                      break;
                    case "message":
                      r = pu(n, new e.V.T(), a, void 0);
                  }
              }
            }
            void 0 === o && (o = Cd(e.K, wd.BIGINT));
            "string" != typeof o && "number" != typeof o && (o = o.toString());
            if (void 0 === r) switch (e.V.kind) {
              case "scalar":
                r = Cd(e.V.T, wd.BIGINT);
                break;
              case "enum":
                r = e.V.T.values[0].no;
                break;
              case "message":
                r = new e.V.T();
            }
            return [o, r];
          }(a, n, s);
          e[r][c] = d;
      }
    }
    function pu(e, n, a, t) {
      const s = n.getType().runtime.bin,
        o = t?.delimited;
      return s.readMessage(n, e, o ? t.no : e.uint32(), a, o), n;
    }
    function Tu(e, n) {
      const a = _u(e, n);
      return "bigint" == typeof a ? a.toString() : a;
    }
    function _u(e, n) {
      switch (n) {
        case Rd.STRING:
          return e.string();
        case Rd.BOOL:
          return e.bool();
        case Rd.DOUBLE:
          return e.double();
        case Rd.FLOAT:
          return e.float();
        case Rd.INT32:
          return e.int32();
        case Rd.INT64:
          return e.int64();
        case Rd.UINT64:
          return e.uint64();
        case Rd.FIXED64:
          return e.fixed64();
        case Rd.BYTES:
          return e.bytes();
        case Rd.FIXED32:
          return e.fixed32();
        case Rd.SFIXED32:
          return e.sfixed32();
        case Rd.SFIXED64:
          return e.sfixed64();
        case Rd.SINT64:
          return e.sint64();
        case Rd.UINT32:
          return e.uint32();
        case Rd.SINT32:
          return e.sint32();
      }
    }
    function gu(e, n, a, t) {
      sd(void 0 !== n);
      const s = e.repeated;
      switch (e.kind) {
        case "scalar":
        case "enum":
          let o = "enum" == e.kind ? Rd.INT32 : e.T;
          if (s) {
            if (sd(Array.isArray(n)), e.packed) !function (e, n, a, t) {
              if (!t.length) return;
              e.tag(a, su.LengthDelimited).fork();
              let [, s] = vu(n);
              for (let n = 0; n < t.length; n++) e[s](t[n]);
              e.join();
            }(a, o, e.no, n);else for (const t of n) hu(a, o, e.no, t);
          } else hu(a, o, e.no, n);
          break;
        case "message":
          if (s) {
            sd(Array.isArray(n));
            for (const s of n) fu(a, t, e, s);
          } else fu(a, t, e, n);
          break;
        case "map":
          sd("object" == typeof n && null != n);
          for (const [s, o] of Object.entries(n)) ku(a, t, e, s, o);
      }
    }
    function ku(e, n, a, t, s) {
      e.tag(a.no, su.LengthDelimited), e.fork();
      let o = t;
      switch (a.K) {
        case Rd.INT32:
        case Rd.FIXED32:
        case Rd.UINT32:
        case Rd.SFIXED32:
        case Rd.SINT32:
          o = Number.parseInt(t);
          break;
        case Rd.BOOL:
          sd("true" == t || "false" == t), o = "true" == t;
      }
      switch (hu(e, a.K, 1, o), a.V.kind) {
        case "scalar":
          hu(e, a.V.T, 2, s);
          break;
        case "enum":
          hu(e, Rd.INT32, 2, s);
          break;
        case "message":
          sd(void 0 !== s), e.tag(2, su.LengthDelimited).bytes(s.toBinary(n));
      }
      e.join();
    }
    function fu(e, n, a, t) {
      const s = jd(a.T, t);
      a.delimited ? e.tag(a.no, su.StartGroup).raw(s.toBinary(n)).tag(a.no, su.EndGroup) : e.tag(a.no, su.LengthDelimited).bytes(s.toBinary(n));
    }
    function hu(e, n, a, t) {
      sd(void 0 !== t);
      let [s, o] = vu(n);
      e.tag(a, s)[o](t);
    }
    function vu(e) {
      let n = su.Varint;
      switch (e) {
        case Rd.BYTES:
        case Rd.STRING:
          n = su.LengthDelimited;
          break;
        case Rd.DOUBLE:
        case Rd.FIXED64:
        case Rd.SFIXED64:
          n = su.Bit64;
          break;
        case Rd.FIXED32:
        case Rd.SFIXED32:
        case Rd.FLOAT:
          n = su.Bit32;
      }
      return [n, Rd[e].toLowerCase()];
    }
    function yu(e) {
      if (void 0 === e) return e;
      if (qd(e)) return e.clone();
      if (e instanceof Uint8Array) {
        const n = new Uint8Array(e.byteLength);
        return n.set(e), n;
      }
      return e;
    }
    function Eu(e) {
      return e instanceof Uint8Array ? e : new Uint8Array(e);
    }
    function Su(e, n, a) {
      return {
        syntax: e,
        json: {
          makeReadOptions: Vd,
          makeWriteOptions: Jd,
          readMessage(e, n, a, t) {
            if (null == n || Array.isArray(n) || "object" != typeof n) throw new Error(`cannot decode message ${e.typeName} from JSON: ${Hd(n)}`);
            t = t ?? new e();
            const s = new Map(),
              o = a.typeRegistry;
            for (const [r, i] of Object.entries(n)) {
              const n = e.fields.findJsonName(r);
              if (n) {
                if (n.oneof) {
                  if (null === i && "scalar" == n.kind) continue;
                  const a = s.get(n.oneof);
                  if (void 0 !== a) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${n.oneof.name}" present: "${a}", "${r}"`);
                  s.set(n.oneof, r);
                }
                zd(t, i, n, a, e);
              } else {
                let n = !1;
                if (o?.findExtension && r.startsWith("[") && r.endsWith("]")) {
                  const s = o.findExtension(r.substring(1, r.length - 1));
                  if (s && s.extendee.typeName == e.typeName) {
                    n = !0;
                    const [e, o] = Md(s);
                    zd(e, i, s.field, a, s), Ud(t, s, o(), a);
                  }
                }
                if (!n && !a.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${r}" is unknown`);
              }
            }
            return t;
          },
          writeMessage(e, n) {
            const a = e.getType(),
              t = {};
            let s;
            try {
              for (s of a.fields.byNumber()) {
                if (!Bd(s, e)) {
                  if (s.req) throw "required field not set";
                  if (!n.emitDefaultValues) continue;
                  if (!eu(s)) continue;
                }
                const a = nu(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], n);
                void 0 !== a && (t[n.useProtoFieldName ? s.name : s.jsonName] = a);
              }
              const o = n.typeRegistry;
              if (o?.findExtensionFor) for (const s of a.runtime.bin.listUnknownFields(e)) {
                const r = o.findExtensionFor(a.typeName, s.no);
                if (r && Fd(e, r)) {
                  const a = xd(e, r, n),
                    s = nu(r.field, a, n);
                  void 0 !== s && (t[r.field.jsonName] = s);
                }
              }
            } catch (e) {
              const n = s ? `cannot encode field ${a.typeName}.${s.name} to JSON` : `cannot encode message ${a.typeName} to JSON`,
                t = e instanceof Error ? e.message : String(e);
              throw new Error(n + (t.length > 0 ? `: ${t}` : ""));
            }
            return t;
          },
          readScalar: (e, n, a) => Xd(e, n, a ?? wd.BIGINT, !0),
          writeScalar(e, n, a) {
            if (void 0 !== n) return a || Od(e, n) ? tu(e, n) : void 0;
          },
          debug: Hd
        },
        bin: {
          makeReadOptions: cu,
          makeWriteOptions: du,
          listUnknownFields: e => e[iu] ?? [],
          discardUnknownFields(e) {
            delete e[iu];
          },
          writeUnknownFields(e, n) {
            const a = e[iu];
            if (a) for (const e of a) n.tag(e.no, e.wireType).raw(e.data);
          },
          onUnknownField(e, n, a, t) {
            const s = e;
            Array.isArray(s[iu]) || (s[iu] = []), s[iu].push({
              no: n,
              wireType: a,
              data: new Uint8Array(t)
            });
          },
          readMessage(e, n, a, t, s) {
            const o = e.getType(),
              r = s ? n.len : n.pos + a;
            let i, m;
            for (; n.pos < r && ([i, m] = n.tag(), !0 !== s || m != su.EndGroup);) {
              const a = o.fields.find(i);
              if (a) uu(e, n, a, m, t);else {
                const a = n.skip(m, i);
                t.readUnknownFields && this.onUnknownField(e, i, m, a);
              }
            }
            if (s && (m != su.EndGroup || i !== a)) throw new Error("invalid end group tag");
          },
          readField: uu,
          writeMessage(e, n, a) {
            const t = e.getType();
            for (const s of t.fields.byNumber()) if (Bd(s, e)) gu(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], n, a);else if (s.req) throw new Error(`cannot encode field ${t.typeName}.${s.name} to binary: required field not set`);
            return a.writeUnknownFields && this.writeUnknownFields(e, n), n;
          },
          writeField(e, n, a, t) {
            void 0 !== n && gu(e, n, a, t);
          }
        },
        util: {
          ...{
            setEnumType: cd,
            initPartial(e, n) {
              if (void 0 === e) return;
              const a = n.getType();
              for (const t of a.fields.byMember()) {
                const a = t.localName,
                  s = n,
                  o = e;
                if (null != o[a]) switch (t.kind) {
                  case "oneof":
                    const e = o[a].case;
                    if (void 0 === e) continue;
                    const n = t.findField(e);
                    let r = o[a].value;
                    n && "message" == n.kind && !qd(r, n.T) ? r = new n.T(r) : n && "scalar" === n.kind && n.T === Rd.BYTES && (r = Eu(r)), s[a] = {
                      case: e,
                      value: r
                    };
                    break;
                  case "scalar":
                  case "enum":
                    let i = o[a];
                    t.T === Rd.BYTES && (i = t.repeated ? i.map(Eu) : Eu(i)), s[a] = i;
                    break;
                  case "map":
                    switch (t.V.kind) {
                      case "scalar":
                      case "enum":
                        if (t.V.T === Rd.BYTES) for (const [e, n] of Object.entries(o[a])) s[a][e] = Eu(n);else Object.assign(s[a], o[a]);
                        break;
                      case "message":
                        const e = t.V.T;
                        for (const n of Object.keys(o[a])) {
                          let t = o[a][n];
                          e.fieldWrapper || (t = new e(t)), s[a][n] = t;
                        }
                    }
                    break;
                  case "message":
                    const m = t.T;
                    if (t.repeated) s[a] = o[a].map(e => qd(e, m) ? e : new m(e));else {
                      const e = o[a];
                      m.fieldWrapper ? "google.protobuf.BytesValue" === m.typeName ? s[a] = Eu(e) : s[a] = e : s[a] = qd(e, m) ? e : new m(e);
                    }
                }
              }
            },
            equals: (e, n, a) => n === a || !(!n || !a) && e.fields.byMember().every(e => {
              const t = n[e.localName],
                s = a[e.localName];
              if (e.repeated) {
                if (t.length !== s.length) return !1;
                switch (e.kind) {
                  case "message":
                    return t.every((n, a) => e.T.equals(n, s[a]));
                  case "scalar":
                    return t.every((n, a) => bd(e.T, n, s[a]));
                  case "enum":
                    return t.every((e, n) => bd(Rd.INT32, e, s[n]));
                }
                throw new Error(`repeated cannot contain ${e.kind}`);
              }
              switch (e.kind) {
                case "message":
                  return e.T.equals(t, s);
                case "enum":
                  return bd(Rd.INT32, t, s);
                case "scalar":
                  return bd(e.T, t, s);
                case "oneof":
                  if (t.case !== s.case) return !1;
                  const n = e.findField(t.case);
                  if (void 0 === n) return !0;
                  switch (n.kind) {
                    case "message":
                      return n.T.equals(t.value, s.value);
                    case "enum":
                      return bd(Rd.INT32, t.value, s.value);
                    case "scalar":
                      return bd(n.T, t.value, s.value);
                  }
                  throw new Error(`oneof cannot contain ${n.kind}`);
                case "map":
                  const a = Object.keys(t).concat(Object.keys(s));
                  switch (e.V.kind) {
                    case "message":
                      const n = e.V.T;
                      return a.every(e => n.equals(t[e], s[e]));
                    case "enum":
                      return a.every(e => bd(Rd.INT32, t[e], s[e]));
                    case "scalar":
                      const o = e.V.T;
                      return a.every(e => bd(o, t[e], s[e]));
                  }
              }
            }),
            clone(e) {
              const n = e.getType(),
                a = new n(),
                t = a;
              for (const a of n.fields.byMember()) {
                const n = e[a.localName];
                let s;
                if (a.repeated) s = n.map(yu);else if ("map" == a.kind) {
                  s = t[a.localName];
                  for (const [e, a] of Object.entries(n)) s[e] = yu(a);
                } else s = "oneof" == a.kind ? a.findField(n.case) ? {
                  case: n.case,
                  value: yu(n.value)
                } : {
                  case: void 0
                } : yu(n);
                t[a.localName] = s;
              }
              for (const a of n.runtime.bin.listUnknownFields(e)) n.runtime.bin.onUnknownField(t, a.no, a.wireType, a.data);
              return a;
            }
          },
          newFieldList: n,
          initFields: a
        },
        makeMessageType(e, n, a) {
          return function (e, n, a, t) {
            const s = t?.localName ?? n.substring(n.lastIndexOf(".") + 1),
              o = {
                [s]: function (n) {
                  e.util.initFields(this), e.util.initPartial(n, this);
                }
              }[s];
            return Object.setPrototypeOf(o.prototype, new Td()), Object.assign(o, {
              runtime: e,
              typeName: n,
              fields: e.util.newFieldList(a),
              fromBinary: (e, n) => new o().fromBinary(e, n),
              fromJson: (e, n) => new o().fromJson(e, n),
              fromJsonString: (e, n) => new o().fromJsonString(e, n),
              equals: (n, a) => e.util.equals(o, n, a)
            }), o;
          }(this, e, n, a);
        },
        makeEnum: ud,
        makeEnumType: dd,
        getEnumType: ld,
        makeExtension(e, n, a) {
          return function (e, n, a, t) {
            let s;
            return {
              typeName: n,
              extendee: a,
              get field() {
                if (!s) {
                  const a = "function" == typeof t ? t() : t;
                  a.name = n.split(".").pop(), a.jsonName = `[${n}]`, s = e.util.newFieldList([a]).list()[0];
                }
                return s;
              },
              runtime: e
            };
          }(this, e, n, a);
        }
      };
    }
    class Nu {
      constructor(e, n) {
        this._fields = e, this._normalizer = n;
      }
      findJsonName(e) {
        if (!this.jsonNames) {
          const e = {};
          for (const n of this.list()) e[n.jsonName] = e[n.name] = n;
          this.jsonNames = e;
        }
        return this.jsonNames[e];
      }
      find(e) {
        if (!this.numbers) {
          const e = {};
          for (const n of this.list()) e[n.no] = n;
          this.numbers = e;
        }
        return this.numbers[e];
      }
      list() {
        return this.all || (this.all = this._normalizer(this._fields)), this.all;
      }
      byNumber() {
        return this.numbersAsc || (this.numbersAsc = this.list().concat().sort((e, n) => e.no - n.no)), this.numbersAsc;
      }
      byMember() {
        if (!this.members) {
          this.members = [];
          const e = this.members;
          let n;
          for (const a of this.list()) a.oneof ? a.oneof !== n && (n = a.oneof, e.push(n)) : e.push(a);
        }
        return this.members;
      }
    }
    function Iu(e, n) {
      const a = bu(e);
      return n ? a : Au(Pu(a));
    }
    function Ru(e) {
      return Iu(e, !1);
    }
    const wu = bu;
    function bu(e) {
      let n = !1;
      const a = [];
      for (let t = 0; t < e.length; t++) {
        let s = e.charAt(t);
        switch (s) {
          case "_":
            n = !0;
            break;
          case "0":
          case "1":
          case "2":
          case "3":
          case "4":
          case "5":
          case "6":
          case "7":
          case "8":
          case "9":
            a.push(s), n = !1;
            break;
          default:
            n && (n = !1, s = s.toUpperCase()), a.push(s);
        }
      }
      return a.join("");
    }
    const Cu = new Set(["constructor", "toString", "toJSON", "valueOf"]),
      Ou = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
      Mu = e => `${e}$`,
      Pu = e => Ou.has(e) ? Mu(e) : e,
      Au = e => Cu.has(e) ? Mu(e) : e;
    class Du {
      constructor(e) {
        this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = Ru(e);
      }
      addField(e) {
        sd(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
      }
      findField(e) {
        if (!this._lookup) {
          this._lookup = Object.create(null);
          for (let e = 0; e < this.fields.length; e++) this._lookup[this.fields[e].localName] = this.fields[e];
        }
        return this._lookup[e];
      }
    }
    function xu(e, n) {
      const a = [];
      let t;
      for (const s of "function" == typeof e ? e() : e) {
        const e = s;
        if (e.localName = Iu(s.name, void 0 !== s.oneof), e.jsonName = s.jsonName ?? wu(s.name), e.repeated = s.repeated ?? !1, "scalar" == s.kind && (e.L = s.L ?? wd.BIGINT), e.delimited = s.delimited ?? !1, e.req = s.req ?? !1, e.opt = s.opt ?? !1, void 0 === s.packed && (e.packed = !!n && ("enum" == s.kind || "scalar" == s.kind && s.T != Rd.BYTES && s.T != Rd.STRING)), void 0 !== s.oneof) {
          const n = "string" == typeof s.oneof ? s.oneof : s.oneof.name;
          t && t.name == n || (t = new Du(n)), e.oneof = t, t.addField(e);
        }
        a.push(e);
      }
      return a;
    }
    const Uu = Su("proto3", e => new Nu(e, e => xu(e, !0)), e => {
        for (const n of e.getType().fields.byMember()) {
          if (n.opt) continue;
          const a = n.localName,
            t = e;
          if (n.repeated) t[a] = [];else switch (n.kind) {
            case "oneof":
              t[a] = {
                case: void 0
              };
              break;
            case "enum":
              t[a] = 0;
              break;
            case "map":
              t[a] = {};
              break;
            case "scalar":
              t[a] = Cd(n.T, n.L);
          }
        }
      }),
      Fu = Su("proto2", e => new Nu(e, e => xu(e, !1)), e => {
        for (const n of e.getType().fields.byMember()) {
          const a = n.localName,
            t = e;
          if (n.repeated) t[a] = [];else switch (n.kind) {
            case "oneof":
              t[a] = {
                case: void 0
              };
              break;
            case "map":
              t[a] = {};
          }
        }
      });
    Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY;
    var Lu = (e => (e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming", e))(Lu || {}),
      Bu = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))(Bu || {});
    Fu.util.setEnumType(Bu, "google.protobuf.Edition", [{
      no: 0,
      name: "EDITION_UNKNOWN"
    }, {
      no: 900,
      name: "EDITION_LEGACY"
    }, {
      no: 998,
      name: "EDITION_PROTO2"
    }, {
      no: 999,
      name: "EDITION_PROTO3"
    }, {
      no: 1e3,
      name: "EDITION_2023"
    }, {
      no: 1001,
      name: "EDITION_2024"
    }, {
      no: 1,
      name: "EDITION_1_TEST_ONLY"
    }, {
      no: 2,
      name: "EDITION_2_TEST_ONLY"
    }, {
      no: 99997,
      name: "EDITION_99997_TEST_ONLY"
    }, {
      no: 99998,
      name: "EDITION_99998_TEST_ONLY"
    }, {
      no: 99999,
      name: "EDITION_99999_TEST_ONLY"
    }, {
      no: 2147483647,
      name: "EDITION_MAX"
    }]);
    const Gu = class e extends Td {
      constructor(e) {
        super(), this.file = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Gu.runtime = Fu, Gu.typeName = "google.protobuf.FileDescriptorSet", Gu.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "file",
      kind: "message",
      T: ju,
      repeated: !0
    }]);
    const qu = class e extends Td {
      constructor(e) {
        super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };