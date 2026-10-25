class sn {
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
        for (st(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
        return this.buf.push(e), this;
      }
      int32(e) {
        return it(e), _t(e, this.buf), this;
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
        at(e);
        let t = new Uint8Array(4);
        return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
      }
      double(e) {
        let t = new Uint8Array(8);
        return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
      }
      fixed32(e) {
        st(e);
        let t = new Uint8Array(4);
        return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
      }
      sfixed32(e) {
        it(e);
        let t = new Uint8Array(4);
        return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
      }
      sint32(e) {
        return it(e), _t(e = (e << 1 ^ e >> 31) >>> 0, this.buf), this;
      }
      sfixed64(e) {
        let t = new Uint8Array(8),
          n = new DataView(t.buffer),
          r = Nt.enc(e);
        return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
      }
      fixed64(e) {
        let t = new Uint8Array(8),
          n = new DataView(t.buffer),
          r = Nt.uEnc(e);
        return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
      }
      int64(e) {
        let t = Nt.enc(e);
        return gt(t.lo, t.hi, this.buf), this;
      }
      sint64(e) {
        let t = Nt.enc(e),
          n = t.hi >> 31;
        return gt(t.lo << 1 ^ n, (t.hi << 1 | t.lo >>> 31) ^ n, this.buf), this;
      }
      uint64(e) {
        let t = Nt.uEnc(e);
        return gt(t.lo, t.hi, this.buf), this;
      }
    }
    class an {
      constructor(e, t) {
        this.varint64 = ht, this.uint32 = St, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = t ?? new TextDecoder();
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
        return Nt.dec(...this.varint64());
      }
      uint64() {
        return Nt.uDec(...this.varint64());
      }
      sint64() {
        let [e, t] = this.varint64(),
          n = -(1 & e);
        return e = (e >>> 1 | (1 & t) << 31) ^ n, t = t >>> 1 ^ n, Nt.dec(e, t);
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
        return Nt.uDec(this.sfixed32(), this.sfixed32());
      }
      sfixed64() {
        return Nt.dec(this.sfixed32(), this.sfixed32());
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
    const un = Symbol("@bufbuild/protobuf/unknown-fields"),
      ln = {
        readUnknownFields: !0,
        readerFactory: e => new an(e)
      },
      cn = {
        writeUnknownFields: !0,
        writerFactory: () => new sn()
      };
    function pn(e) {
      return e ? {
        ...ln,
        ...e
      } : ln;
    }
    function dn(e) {
      return e ? {
        ...cn,
        ...e
      } : cn;
    }
    function fn(e, t, n, r, o) {
      let {
        repeated: i,
        localName: s
      } = n;
      switch (n.oneof && ((e = e[n.oneof.localName]).case != s && delete e.value, e.case = s, s = "value"), n.kind) {
        case "scalar":
        case "enum":
          const a = "enum" == n.kind ? kt.INT32 : n.T;
          let u = gn;
          if ("scalar" == n.kind && n.L > 0 && (u = hn), i) {
            let n = e[s];
            if (r == on.LengthDelimited && a != kt.STRING && a != kt.BYTES) {
              let e = t.uint32() + t.pos;
              for (; t.pos < e;) n.push(u(t, a));
            } else n.push(u(t, a));
          } else e[s] = u(t, a);
          break;
        case "message":
          const l = n.T;
          i ? e[s].push(mn(t, new l(), o, n)) : jt(e[s]) ? mn(t, e[s], o, n) : (e[s] = mn(t, new l(), o, n), !l.fieldWrapper || n.oneof || n.repeated || (e[s] = l.fieldWrapper.unwrapField(e[s])));
          break;
        case "map":
          let [c, p] = function (e, t, n) {
            const r = t.uint32(),
              o = t.pos + r;
            let i, s;
            for (; t.pos < o;) {
              const [r] = t.tag();
              switch (r) {
                case 1:
                  i = gn(t, e.K);
                  break;
                case 2:
                  switch (e.V.kind) {
                    case "scalar":
                      s = gn(t, e.V.T);
                      break;
                    case "enum":
                      s = t.int32();
                      break;
                    case "message":
                      s = mn(t, new e.V.T(), n, void 0);
                  }
              }
            }
            void 0 === i && (i = Pt(e.K, It.BIGINT));
            "string" != typeof i && "number" != typeof i && (i = i.toString());
            if (void 0 === s) switch (e.V.kind) {
              case "scalar":
                s = Pt(e.V.T, It.BIGINT);
                break;
              case "enum":
                s = e.V.T.values[0].no;
                break;
              case "message":
                s = new e.V.T();
            }
            return [i, s];
          }(n, t, o);
          e[s][c] = p;
      }
    }
    function mn(e, t, n, r) {
      const o = t.getType().runtime.bin,
        i = r?.delimited;
      return o.readMessage(t, e, i ? r.no : e.uint32(), n, i), t;
    }
    function hn(e, t) {
      const n = gn(e, t);
      return "bigint" == typeof n ? n.toString() : n;
    }
    function gn(e, t) {
      switch (t) {
        case kt.STRING:
          return e.string();
        case kt.BOOL:
          return e.bool();
        case kt.DOUBLE:
          return e.double();
        case kt.FLOAT:
          return e.float();
        case kt.INT32:
          return e.int32();
        case kt.INT64:
          return e.int64();
        case kt.UINT64:
          return e.uint64();
        case kt.FIXED64:
          return e.fixed64();
        case kt.BYTES:
          return e.bytes();
        case kt.FIXED32:
          return e.fixed32();
        case kt.SFIXED32:
          return e.sfixed32();
        case kt.SFIXED64:
          return e.sfixed64();
        case kt.SINT64:
          return e.sint64();
        case kt.UINT32:
          return e.uint32();
        case kt.SINT32:
          return e.sint32();
      }
    }
    function yn(e, t, n, r) {
      ot(void 0 !== t);
      const o = e.repeated;
      switch (e.kind) {
        case "scalar":
        case "enum":
          let i = "enum" == e.kind ? kt.INT32 : e.T;
          if (o) {
            if (ot(Array.isArray(t)), e.packed) !function (e, t, n, r) {
              if (!r.length) return;
              e.tag(n, on.LengthDelimited).fork();
              let [, o] = vn(t);
              for (let t = 0; t < r.length; t++) e[o](r[t]);
              e.join();
            }(n, i, e.no, t);else for (const r of t) En(n, i, e.no, r);
          } else En(n, i, e.no, t);
          break;
        case "message":
          if (o) {
            ot(Array.isArray(t));
            for (const o of t) wn(n, r, e, o);
          } else wn(n, r, e, t);
          break;
        case "map":
          ot("object" == typeof t && null != t);
          for (const [o, i] of Object.entries(t)) Tn(n, r, e, o, i);
      }
    }
    function Tn(e, t, n, r, o) {
      e.tag(n.no, on.LengthDelimited), e.fork();
      let i = r;
      switch (n.K) {
        case kt.INT32:
        case kt.FIXED32:
        case kt.UINT32:
        case kt.SFIXED32:
        case kt.SINT32:
          i = Number.parseInt(r);
          break;
        case kt.BOOL:
          ot("true" == r || "false" == r), i = "true" == r;
      }
      switch (En(e, n.K, 1, i), n.V.kind) {
        case "scalar":
          En(e, n.V.T, 2, o);
          break;
        case "enum":
          En(e, kt.INT32, 2, o);
          break;
        case "message":
          ot(void 0 !== o), e.tag(2, on.LengthDelimited).bytes(o.toBinary(t));
      }
      e.join();
    }
    function wn(e, t, n, r) {
      const o = qt(n.T, r);
      n.delimited ? e.tag(n.no, on.StartGroup).raw(o.toBinary(t)).tag(n.no, on.EndGroup) : e.tag(n.no, on.LengthDelimited).bytes(o.toBinary(t));
    }
    function En(e, t, n, r) {
      ot(void 0 !== r);
      let [o, i] = vn(t);
      e.tag(n, o)[i](r);
    }
    function vn(e) {
      let t = on.Varint;
      switch (e) {
        case kt.BYTES:
        case kt.STRING:
          t = on.LengthDelimited;
          break;
        case kt.DOUBLE:
        case kt.FIXED64:
        case kt.SFIXED64:
          t = on.Bit64;
          break;
        case kt.FIXED32:
        case kt.SFIXED32:
        case kt.FLOAT:
          t = on.Bit32;
      }
      return [t, kt[e].toLowerCase()];
    }
    function bn(e) {
      if (void 0 === e) return e;
      if (jt(e)) return e.clone();
      if (e instanceof Uint8Array) {
        const t = new Uint8Array(e.byteLength);
        return t.set(e), t;
      }
      return e;
    }
    function _n(e) {
      return e instanceof Uint8Array ? e : new Uint8Array(e);
    }
    function Sn(e, t, n) {
      return {
        syntax: e,
        json: {
          makeReadOptions: Gt,
          makeWriteOptions: $t,
          readMessage(e, t, n, r) {
            if (null == t || Array.isArray(t) || "object" != typeof t) throw new Error(`cannot decode message ${e.typeName} from JSON: ${Xt(t)}`);
            r = r ?? new e();
            const o = new Map(),
              i = n.typeRegistry;
            for (const [s, a] of Object.entries(t)) {
              const t = e.fields.findJsonName(s);
              if (t) {
                if (t.oneof) {
                  if (null === a && "scalar" == t.kind) continue;
                  const n = o.get(t.oneof);
                  if (void 0 !== n) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${t.oneof.name}" present: "${n}", "${s}"`);
                  o.set(t.oneof, s);
                }
                Ht(r, a, t, n, e);
              } else {
                let t = !1;
                if (i?.findExtension && s.startsWith("[") && s.endsWith("]")) {
                  const o = i.findExtension(s.substring(1, s.length - 1));
                  if (o && o.extendee.typeName == e.typeName) {
                    t = !0;
                    const [e, i] = Ft(o);
                    Ht(e, a, o.field, n, o), Ut(r, o, i(), n);
                  }
                }
                if (!t && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${s}" is unknown`);
              }
            }
            return r;
          },
          writeMessage(e, t) {
            const n = e.getType(),
              r = {};
            let o;
            try {
              for (o of n.fields.byNumber()) {
                if (!Lt(o, e)) {
                  if (o.req) throw "required field not set";
                  if (!t.emitDefaultValues) continue;
                  if (!en(o)) continue;
                }
                const n = tn(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], t);
                void 0 !== n && (r[t.useProtoFieldName ? o.name : o.jsonName] = n);
              }
              const i = t.typeRegistry;
              if (i?.findExtensionFor) for (const o of n.runtime.bin.listUnknownFields(e)) {
                const s = i.findExtensionFor(n.typeName, o.no);
                if (s && Jt(e, s)) {
                  const n = Bt(e, s, t),
                    o = tn(s.field, n, t);
                  void 0 !== o && (r[s.field.jsonName] = o);
                }
              }
            } catch (e) {
              const t = o ? `cannot encode field ${n.typeName}.${o.name} to JSON` : `cannot encode message ${n.typeName} to JSON`,
                r = e instanceof Error ? e.message : String(e);
              throw new Error(t + (r.length > 0 ? `: ${r}` : ""));
            }
            return r;
          },
          readScalar: (e, t, n) => Zt(e, t, n ?? It.BIGINT, !0),
          writeScalar(e, t, n) {
            if (void 0 !== t) return n || Mt(e, t) ? rn(e, t) : void 0;
          },
          debug: Xt
        },
        bin: {
          makeReadOptions: pn,
          makeWriteOptions: dn,
          listUnknownFields: e => e[un] ?? [],
          discardUnknownFields(e) {
            delete e[un];
          },
          writeUnknownFields(e, t) {
            const n = e[un];
            if (n) for (const e of n) t.tag(e.no, e.wireType).raw(e.data);
          },
          onUnknownField(e, t, n, r) {
            const o = e;
            Array.isArray(o[un]) || (o[un] = []), o[un].push({
              no: t,
              wireType: n,
              data: new Uint8Array(r)
            });
          },
          readMessage(e, t, n, r, o) {
            const i = e.getType(),
              s = o ? t.len : t.pos + n;
            let a, u;
            for (; t.pos < s && ([a, u] = t.tag(), !0 !== o || u != on.EndGroup);) {
              const n = i.fields.find(a);
              if (n) fn(e, t, n, u, r);else {
                const n = t.skip(u, a);
                r.readUnknownFields && this.onUnknownField(e, a, u, n);
              }
            }
            if (o && (u != on.EndGroup || a !== n)) throw new Error("invalid end group tag");
          },
          readField: fn,
          writeMessage(e, t, n) {
            const r = e.getType();
            for (const o of r.fields.byNumber()) if (Lt(o, e)) yn(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], t, n);else if (o.req) throw new Error(`cannot encode field ${r.typeName}.${o.name} to binary: required field not set`);
            return n.writeUnknownFields && this.writeUnknownFields(e, t), t;
          },
          writeField(e, t, n, r) {
            void 0 !== t && yn(e, t, n, r);
          }
        },
        util: {
          ...{
            setEnumType: ct,
            initPartial(e, t) {
              if (void 0 === e) return;
              const n = t.getType();
              for (const r of n.fields.byMember()) {
                const n = r.localName,
                  o = t,
                  i = e;
                if (null != i[n]) switch (r.kind) {
                  case "oneof":
                    const e = i[n].case;
                    if (void 0 === e) continue;
                    const t = r.findField(e);
                    let s = i[n].value;
                    t && "message" == t.kind && !jt(s, t.T) ? s = new t.T(s) : t && "scalar" === t.kind && t.T === kt.BYTES && (s = _n(s)), o[n] = {
                      case: e,
                      value: s
                    };
                    break;
                  case "scalar":
                  case "enum":
                    let a = i[n];
                    r.T === kt.BYTES && (a = r.repeated ? a.map(_n) : _n(a)), o[n] = a;
                    break;
                  case "map":
                    switch (r.V.kind) {
                      case "scalar":
                      case "enum":
                        if (r.V.T === kt.BYTES) for (const [e, t] of Object.entries(i[n])) o[n][e] = _n(t);else Object.assign(o[n], i[n]);
                        break;
                      case "message":
                        const e = r.V.T;
                        for (const t of Object.keys(i[n])) {
                          let r = i[n][t];
                          e.fieldWrapper || (r = new e(r)), o[n][t] = r;
                        }
                    }
                    break;
                  case "message":
                    const u = r.T;
                    if (r.repeated) o[n] = i[n].map(e => jt(e, u) ? e : new u(e));else {
                      const e = i[n];
                      u.fieldWrapper ? "google.protobuf.BytesValue" === u.typeName ? o[n] = _n(e) : o[n] = e : o[n] = jt(e, u) ? e : new u(e);
                    }
                }
              }
            },
            equals: (e, t, n) => t === n || !(!t || !n) && e.fields.byMember().every(e => {
              const r = t[e.localName],
                o = n[e.localName];
              if (e.repeated) {
                if (r.length !== o.length) return !1;
                switch (e.kind) {
                  case "message":
                    return r.every((t, n) => e.T.equals(t, o[n]));
                  case "scalar":
                    return r.every((t, n) => Ot(e.T, t, o[n]));
                  case "enum":
                    return r.every((e, t) => Ot(kt.INT32, e, o[t]));
                }
                throw new Error(`repeated cannot contain ${e.kind}`);
              }
              switch (e.kind) {
                case "message":
                  return e.T.equals(r, o);
                case "enum":
                  return Ot(kt.INT32, r, o);
                case "scalar":
                  return Ot(e.T, r, o);
                case "oneof":
                  if (r.case !== o.case) return !1;
                  const t = e.findField(r.case);
                  if (void 0 === t) return !0;
                  switch (t.kind) {
                    case "message":
                      return t.T.equals(r.value, o.value);
                    case "enum":
                      return Ot(kt.INT32, r.value, o.value);
                    case "scalar":
                      return Ot(t.T, r.value, o.value);
                  }
                  throw new Error(`oneof cannot contain ${t.kind}`);
                case "map":
                  const n = Object.keys(r).concat(Object.keys(o));
                  switch (e.V.kind) {
                    case "message":
                      const t = e.V.T;
                      return n.every(e => t.equals(r[e], o[e]));
                    case "enum":
                      return n.every(e => Ot(kt.INT32, r[e], o[e]));
                    case "scalar":
                      const i = e.V.T;
                      return n.every(e => Ot(i, r[e], o[e]));
                  }
              }
            }),
            clone(e) {
              const t = e.getType(),
                n = new t(),
                r = n;
              for (const n of t.fields.byMember()) {
                const t = e[n.localName];
                let o;
                if (n.repeated) o = t.map(bn);else if ("map" == n.kind) {
                  o = r[n.localName];
                  for (const [e, n] of Object.entries(t)) o[e] = bn(n);
                } else o = "oneof" == n.kind ? n.findField(t.case) ? {
                  case: t.case,
                  value: bn(t.value)
                } : {
                  case: void 0
                } : bn(t);
                r[n.localName] = o;
              }
              for (const n of t.runtime.bin.listUnknownFields(e)) t.runtime.bin.onUnknownField(r, n.no, n.wireType, n.data);
              return n;
            }
          },
          newFieldList: t,
          initFields: n
        },
        makeMessageType(e, t, n) {
          return function (e, t, n, r) {
            const o = r?.localName ?? t.substring(t.lastIndexOf(".") + 1),
              i = {
                [o]: function (t) {
                  e.util.initFields(this), e.util.initPartial(t, this);
                }
              }[o];
            return Object.setPrototypeOf(i.prototype, new mt()), Object.assign(i, {
              runtime: e,
              typeName: t,
              fields: e.util.newFieldList(n),
              fromBinary: (e, t) => new i().fromBinary(e, t),
              fromJson: (e, t) => new i().fromJson(e, t),
              fromJsonString: (e, t) => new i().fromJsonString(e, t),
              equals: (t, n) => e.util.equals(i, t, n)
            }), i;
          }(this, e, t, n);
        },
        makeEnum: dt,
        makeEnumType: pt,
        getEnumType: lt,
        makeExtension(e, t, n) {
          return function (e, t, n, r) {
            let o;
            return {
              typeName: t,
              extendee: n,
              get field() {
                if (!o) {
                  const n = "function" == typeof r ? r() : r;
                  n.name = t.split(".").pop(), n.jsonName = `[${t}]`, o = e.util.newFieldList([n]).list()[0];
                }
                return o;
              },
              runtime: e
            };
          }(this, e, t, n);
        }
      };
    }
    class Nn {
      constructor(e, t) {
        this._fields = e, this._normalizer = t;
      }
      findJsonName(e) {
        if (!this.jsonNames) {
          const e = {};
          for (const t of this.list()) e[t.jsonName] = e[t.name] = t;
          this.jsonNames = e;
        }
        return this.jsonNames[e];
      }
      find(e) {
        if (!this.numbers) {
          const e = {};
          for (const t of this.list()) e[t.no] = t;
          this.numbers = e;
        }
        return this.numbers[e];
      }
      list() {
        return this.all || (this.all = this._normalizer(this._fields)), this.all;
      }
      byNumber() {
        return this.numbersAsc || (this.numbersAsc = this.list().concat().sort((e, t) => e.no - t.no)), this.numbersAsc;
      }
      byMember() {
        if (!this.members) {
          this.members = [];
          const e = this.members;
          let t;
          for (const n of this.list()) n.oneof ? n.oneof !== t && (t = n.oneof, e.push(t)) : e.push(n);
        }
        return this.members;
      }
    }
    function kn(e, t) {
      const n = Pn(e);
      return t ? n : An(Dn(n));
    }
    function In(e) {
      return kn(e, !1);
    }
    const On = Pn;
    function Pn(e) {
      let t = !1;
      const n = [];
      for (let r = 0; r < e.length; r++) {
        let o = e.charAt(r);
        switch (o) {
          case "_":
            t = !0;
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
            n.push(o), t = !1;
            break;
          default:
            t && (t = !1, o = o.toUpperCase()), n.push(o);
        }
      }
      return n.join("");
    }
    const Mn = new Set(["constructor", "toString", "toJSON", "valueOf"]),
      Fn = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
      Rn = e => `${e}$`,
      Dn = e => Fn.has(e) ? Rn(e) : e,
      An = e => Mn.has(e) ? Rn(e) : e;
    class Bn {
      constructor(e) {
        this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = In(e);
      }
      addField(e) {
        ot(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
      }
      findField(e) {
        if (!this._lookup) {
          this._lookup = Object.create(null);
          for (let e = 0; e < this.fields.length; e++) this._lookup[this.fields[e].localName] = this.fields[e];
        }
        return this._lookup[e];
      }
    }
    function Un(e, t) {
      const n = [];
      let r;
      for (const o of "function" == typeof e ? e() : e) {
        const e = o;
        if (e.localName = kn(o.name, void 0 !== o.oneof), e.jsonName = o.jsonName ?? On(o.name), e.repeated = o.repeated ?? !1, "scalar" == o.kind && (e.L = o.L ?? It.BIGINT), e.delimited = o.delimited ?? !1, e.req = o.req ?? !1, e.opt = o.opt ?? !1, void 0 === o.packed && (e.packed = !!t && ("enum" == o.kind || "scalar" == o.kind && o.T != kt.BYTES && o.T != kt.STRING)), void 0 !== o.oneof) {
          const t = "string" == typeof o.oneof ? o.oneof : o.oneof.name;
          r && r.name == t || (r = new Bn(t)), e.oneof = r, r.addField(e);
        }
        n.push(e);
      }
      return n;
    }
    const Jn = Sn("proto3", e => new Nn(e, e => Un(e, !0)), e => {
        for (const t of e.getType().fields.byMember()) {
          if (t.opt) continue;
          const n = t.localName,
            r = e;
          if (t.repeated) r[n] = [];else switch (t.kind) {
            case "oneof":
              r[n] = {
                case: void 0
              };
              break;
            case "enum":
              r[n] = 0;
              break;
            case "map":
              r[n] = {};
              break;
            case "scalar":
              r[n] = Pt(t.T, t.L);
          }
        }
      }),
      xn = Sn("proto2", e => new Nn(e, e => Un(e, !1)), e => {
        for (const t of e.getType().fields.byMember()) {
          const n = t.localName,
            r = e;
          if (t.repeated) r[n] = [];else switch (t.kind) {
            case "oneof":
              r[n] = {
                case: void 0
              };
              break;
            case "map":
              r[n] = {};
          }
        }
      });
    Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY;
    var Ln = (e => (e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming", e))(Ln || {}),
      Cn = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))(Cn || {});
    xn.util.setEnumType(Cn, "google.protobuf.Edition", [{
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
    const jn = class e extends mt {
      constructor(e) {
        super(), this.file = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    jn.runtime = xn, jn.typeName = "google.protobuf.FileDescriptorSet", jn.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "file",
      kind: "message",
      T: Vn,
      repeated: !0
    }]);
    const qn = class e extends mt {
      constructor(e) {
        super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    qn.runtime = xn, qn.typeName = "google.protobuf.FileDescriptorProto", qn.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "package",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "dependency",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 10,
      name: "public_dependency",
      kind: "scalar",
      T: 5,
      repeated: !0
    }, {
      no: 11,
      name: "weak_dependency",
      kind: "scalar",
      T: 5,
      repeated: !0
    }, {
      no: 4,
      name: "message_type",
      kind: "message",
      T: Gn,
      repeated: !0
    }, {
      no: 5,
      name: "enum_type",
      kind: "message",
      T: ur,
      repeated: !0
    }, {
      no: 6,
      name: "service",
      kind: "message",
      T: mr,
      repeated: !0
    }, {
      no: 7,
      name: "extension",
      kind: "message",
      T: nr,
      repeated: !0
    }, {
      no: 8,
      name: "options",
      kind: "message",
      T: Tr,
      opt: !0
    }, {
      no: 9,
      name: "source_code_info",
      kind: "message",
      T: io,
      opt: !0
    }, {
      no: 12,
      name: "syntax",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 14,
      name: "edition",
      kind: "enum",
      T: xn.getEnumType(Cn),
      opt: !0
    }]);
    let Vn = qn;
    const Yn = class e extends mt {
      constructor(e) {
        super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Yn.runtime = xn, Yn.typeName = "google.protobuf.DescriptorProto", Yn.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "field",
      kind: "message",
      T: nr,
      repeated: !0
    }, {
      no: 6,
      name: "extension",
      kind: "message",
      T: nr,
      repeated: !0
    }, {
      no: 3,
      name: "nested_type",
      kind: "message",
      T: Yn,
      repeated: !0
    }, {
      no: 4,
      name: "enum_type",
      kind: "message",
      T: ur,
      repeated: !0
    }, {
      no: 5,
      name: "extension_range",
      kind: "message",
      T: Kn,
      repeated: !0
    }, {
      no: 8,
      name: "oneof_decl",
      kind: "message",
      T: sr,
      repeated: !0
    }, {
      no: 7,
      name: "options",
      kind: "message",
      T: vr,
      opt: !0
    }, {
      no: 9,
      name: "reserved_range",
      kind: "message",
      T: Xn,
      repeated: !0
    }, {
      no: 10,
      name: "reserved_name",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    let Gn = Yn;
    const $n = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    $n.runtime = xn, $n.typeName = "google.protobuf.DescriptorProto.ExtensionRange", $n.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "start",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "end",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: zn,
      opt: !0
    }]);
    let Kn = $n;
    const Wn = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Wn.runtime = xn, Wn.typeName = "google.protobuf.DescriptorProto.ReservedRange", Wn.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "start",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "end",
      kind: "scalar",
      T: 5,
      opt: !0
    }]);
    let Xn = Wn;
    const Hn = class e extends mt {
      constructor(e) {
        super(), this.uninterpretedOption = [], this.declaration = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };