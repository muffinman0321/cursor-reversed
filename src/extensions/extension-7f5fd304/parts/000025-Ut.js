class Ut {
    constructor(e, n) {
      this.varint64 = $n, this.uint32 = nt, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = n ?? new TextDecoder();
    }
    tag() {
      let e = this.uint32(),
        n = e >>> 3,
        t = 7 & e;
      if (n <= 0 || t < 0 || t > 5) throw new Error("illegal tag: field no " + n + " wire type " + t);
      return [n, t];
    }
    skip(e, n) {
      let t = this.pos;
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
          let t = this.uint32();
          this.pos += t;
          break;
        case 3:
          for (;;) {
            const [e, t] = this.tag();
            if (4 === t) {
              if (void 0 !== n && e !== n) throw new Error("invalid end group tag");
              break;
            }
            this.skip(t, e);
          }
          break;
        default:
          throw new Error("cant skip wire type " + e);
      }
      return this.assertBounds(), this.buf.subarray(t, this.pos);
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
      return tt.dec(...this.varint64());
    }
    uint64() {
      return tt.uDec(...this.varint64());
    }
    sint64() {
      let [e, n] = this.varint64(),
        t = -(1 & e);
      return e = (e >>> 1 | (1 & n) << 31) ^ t, n = n >>> 1 ^ t, tt.dec(e, n);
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
      return tt.uDec(this.sfixed32(), this.sfixed32());
    }
    sfixed64() {
      return tt.dec(this.sfixed32(), this.sfixed32());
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
  const Jt = Symbol("@bufbuild/protobuf/unknown-fields"),
    xt = {
      readUnknownFields: !0,
      readerFactory: e => new Ut(e)
    },
    Bt = {
      writeUnknownFields: !0,
      writerFactory: () => new Ct()
    };
  function Vt(e) {
    return e ? {
      ...xt,
      ...e
    } : xt;
  }
  function jt(e) {
    return e ? {
      ...Bt,
      ...e
    } : Bt;
  }
  function Gt(e, n, t, a, r) {
    let {
      repeated: o,
      localName: s
    } = t;
    switch (t.oneof && ((e = e[t.oneof.localName]).case != s && delete e.value, e.case = s, s = "value"), t.kind) {
      case "scalar":
      case "enum":
        const i = "enum" == t.kind ? at.INT32 : t.T;
        let l = $t;
        if ("scalar" == t.kind && t.L > 0 && (l = qt), o) {
          let t = e[s];
          if (a == Lt.LengthDelimited && i != at.STRING && i != at.BYTES) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e;) t.push(l(n, i));
          } else t.push(l(n, i));
        } else e[s] = l(n, i);
        break;
      case "message":
        const c = t.T;
        o ? e[s].push(Yt(n, new c(), r, t)) : yt(e[s]) ? Yt(n, e[s], r, t) : (e[s] = Yt(n, new c(), r, t), !c.fieldWrapper || t.oneof || t.repeated || (e[s] = c.fieldWrapper.unwrapField(e[s])));
        break;
      case "map":
        let [m, u] = function (e, n, t) {
          const a = n.uint32(),
            r = n.pos + a;
          let o, s;
          for (; n.pos < r;) {
            const [a] = n.tag();
            switch (a) {
              case 1:
                o = $t(n, e.K);
                break;
              case 2:
                switch (e.V.kind) {
                  case "scalar":
                    s = $t(n, e.V.T);
                    break;
                  case "enum":
                    s = n.int32();
                    break;
                  case "message":
                    s = Yt(n, new e.V.T(), t, void 0);
                }
            }
          }
          void 0 === o && (o = st(e.K, rt.BIGINT));
          "string" != typeof o && "number" != typeof o && (o = o.toString());
          if (void 0 === s) switch (e.V.kind) {
            case "scalar":
              s = st(e.V.T, rt.BIGINT);
              break;
            case "enum":
              s = e.V.T.values[0].no;
              break;
            case "message":
              s = new e.V.T();
          }
          return [o, s];
        }(t, n, r);
        e[s][m] = u;
    }
  }
  function Yt(e, n, t, a) {
    const r = n.getType().runtime.bin,
      o = a?.delimited;
    return r.readMessage(n, e, o ? a.no : e.uint32(), t, o), n;
  }
  function qt(e, n) {
    const t = $t(e, n);
    return "bigint" == typeof t ? t.toString() : t;
  }
  function $t(e, n) {
    switch (n) {
      case at.STRING:
        return e.string();
      case at.BOOL:
        return e.bool();
      case at.DOUBLE:
        return e.double();
      case at.FLOAT:
        return e.float();
      case at.INT32:
        return e.int32();
      case at.INT64:
        return e.int64();
      case at.UINT64:
        return e.uint64();
      case at.FIXED64:
        return e.fixed64();
      case at.BYTES:
        return e.bytes();
      case at.FIXED32:
        return e.fixed32();
      case at.SFIXED32:
        return e.sfixed32();
      case at.SFIXED64:
        return e.sfixed64();
      case at.SINT64:
        return e.sint64();
      case at.UINT32:
        return e.uint32();
      case at.SINT32:
        return e.sint32();
    }
  }
  function Wt(e, n, t, a) {
    Ln(void 0 !== n);
    const r = e.repeated;
    switch (e.kind) {
      case "scalar":
      case "enum":
        let o = "enum" == e.kind ? at.INT32 : e.T;
        if (r) {
          if (Ln(Array.isArray(n)), e.packed) !function (e, n, t, a) {
            if (!a.length) return;
            e.tag(t, Lt.LengthDelimited).fork();
            let [, r] = zt(n);
            for (let n = 0; n < a.length; n++) e[r](a[n]);
            e.join();
          }(t, o, e.no, n);else for (const a of n) Ht(t, o, e.no, a);
        } else Ht(t, o, e.no, n);
        break;
      case "message":
        if (r) {
          Ln(Array.isArray(n));
          for (const r of n) Kt(t, a, e, r);
        } else Kt(t, a, e, n);
        break;
      case "map":
        Ln("object" == typeof n && null != n);
        for (const [r, o] of Object.entries(n)) Xt(t, a, e, r, o);
    }
  }
  function Xt(e, n, t, a, r) {
    e.tag(t.no, Lt.LengthDelimited), e.fork();
    let o = a;
    switch (t.K) {
      case at.INT32:
      case at.FIXED32:
      case at.UINT32:
      case at.SFIXED32:
      case at.SINT32:
        o = Number.parseInt(a);
        break;
      case at.BOOL:
        Ln("true" == a || "false" == a), o = "true" == a;
    }
    switch (Ht(e, t.K, 1, o), t.V.kind) {
      case "scalar":
        Ht(e, t.V.T, 2, r);
        break;
      case "enum":
        Ht(e, at.INT32, 2, r);
        break;
      case "message":
        Ln(void 0 !== r), e.tag(2, Lt.LengthDelimited).bytes(r.toBinary(n));
    }
    e.join();
  }
  function Kt(e, n, t, a) {
    const r = ht(t.T, a);
    t.delimited ? e.tag(t.no, Lt.StartGroup).raw(r.toBinary(n)).tag(t.no, Lt.EndGroup) : e.tag(t.no, Lt.LengthDelimited).bytes(r.toBinary(n));
  }
  function Ht(e, n, t, a) {
    Ln(void 0 !== a);
    let [r, o] = zt(n);
    e.tag(t, r)[o](a);
  }
  function zt(e) {
    let n = Lt.Varint;
    switch (e) {
      case at.BYTES:
      case at.STRING:
        n = Lt.LengthDelimited;
        break;
      case at.DOUBLE:
      case at.FIXED64:
      case at.SFIXED64:
        n = Lt.Bit64;
        break;
      case at.FIXED32:
      case at.SFIXED32:
      case at.FLOAT:
        n = Lt.Bit32;
    }
    return [n, at[e].toLowerCase()];
  }
  function Qt(e) {
    if (void 0 === e) return e;
    if (yt(e)) return e.clone();
    if (e instanceof Uint8Array) {
      const n = new Uint8Array(e.byteLength);
      return n.set(e), n;
    }
    return e;
  }
  function Zt(e) {
    return e instanceof Uint8Array ? e : new Uint8Array(e);
  }
  function ea(e, n, t) {
    return {
      syntax: e,
      json: {
        makeReadOptions: Nt,
        makeWriteOptions: St,
        readMessage(e, n, t, a) {
          if (null == n || Array.isArray(n) || "object" != typeof n) throw new Error(`cannot decode message ${e.typeName} from JSON: ${wt(n)}`);
          a = a ?? new e();
          const r = new Map(),
            o = t.typeRegistry;
          for (const [s, i] of Object.entries(n)) {
            const n = e.fields.findJsonName(s);
            if (n) {
              if (n.oneof) {
                if (null === i && "scalar" == n.kind) continue;
                const t = r.get(n.oneof);
                if (void 0 !== t) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${n.oneof.name}" present: "${t}", "${s}"`);
                r.set(n.oneof, s);
              }
              Ot(a, i, n, t, e);
            } else {
              let n = !1;
              if (o?.findExtension && s.startsWith("[") && s.endsWith("]")) {
                const r = o.findExtension(s.substring(1, s.length - 1));
                if (r && r.extendee.typeName == e.typeName) {
                  n = !0;
                  const [e, o] = lt(r);
                  Ot(e, i, r.field, t, r), pt(a, r, o(), t);
                }
              }
              if (!n && !t.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${s}" is unknown`);
            }
          }
          return a;
        },
        writeMessage(e, n) {
          const t = e.getType(),
            a = {};
          let r;
          try {
            for (r of t.fields.byNumber()) {
              if (!gt(r, e)) {
                if (r.req) throw "required field not set";
                if (!n.emitDefaultValues) continue;
                if (!Dt(r)) continue;
              }
              const t = Ft(r, r.oneof ? e[r.oneof.localName].value : e[r.localName], n);
              void 0 !== t && (a[n.useProtoFieldName ? r.name : r.jsonName] = t);
            }
            const o = n.typeRegistry;
            if (o?.findExtensionFor) for (const r of t.runtime.bin.listUnknownFields(e)) {
              const s = o.findExtensionFor(t.typeName, r.no);
              if (s && ft(e, s)) {
                const t = dt(e, s, n),
                  r = Ft(s.field, t, n);
                void 0 !== r && (a[s.field.jsonName] = r);
              }
            }
          } catch (e) {
            const n = r ? `cannot encode field ${t.typeName}.${r.name} to JSON` : `cannot encode message ${t.typeName} to JSON`,
              a = e instanceof Error ? e.message : String(e);
            throw new Error(n + (a.length > 0 ? `: ${a}` : ""));
          }
          return a;
        },
        readScalar: (e, n, t) => Rt(e, n, t ?? rt.BIGINT, !0),
        writeScalar(e, n, t) {
          if (void 0 !== n) return t || it(e, n) ? At(e, n) : void 0;
        },
        debug: wt
      },
      bin: {
        makeReadOptions: Vt,
        makeWriteOptions: jt,
        listUnknownFields: e => e[Jt] ?? [],
        discardUnknownFields(e) {
          delete e[Jt];
        },
        writeUnknownFields(e, n) {
          const t = e[Jt];
          if (t) for (const e of t) n.tag(e.no, e.wireType).raw(e.data);
        },
        onUnknownField(e, n, t, a) {
          const r = e;
          Array.isArray(r[Jt]) || (r[Jt] = []), r[Jt].push({
            no: n,
            wireType: t,
            data: new Uint8Array(a)
          });
        },
        readMessage(e, n, t, a, r) {
          const o = e.getType(),
            s = r ? n.len : n.pos + t;
          let i, l;
          for (; n.pos < s && ([i, l] = n.tag(), !0 !== r || l != Lt.EndGroup);) {
            const t = o.fields.find(i);
            if (t) Gt(e, n, t, l, a);else {
              const t = n.skip(l, i);
              a.readUnknownFields && this.onUnknownField(e, i, l, t);
            }
          }
          if (r && (l != Lt.EndGroup || i !== t)) throw new Error("invalid end group tag");
        },
        readField: Gt,
        writeMessage(e, n, t) {
          const a = e.getType();
          for (const r of a.fields.byNumber()) if (gt(r, e)) Wt(r, r.oneof ? e[r.oneof.localName].value : e[r.localName], n, t);else if (r.req) throw new Error(`cannot encode field ${a.typeName}.${r.name} to binary: required field not set`);
          return t.writeUnknownFields && this.writeUnknownFields(e, n), n;
        },
        writeField(e, n, t, a) {
          void 0 !== n && Wt(e, n, t, a);
        }
      },
      util: {
        ...{
          setEnumType: Vn,
          initPartial(e, n) {
            if (void 0 === e) return;
            const t = n.getType();
            for (const a of t.fields.byMember()) {
              const t = a.localName,
                r = n,
                o = e;
              if (null != o[t]) switch (a.kind) {
                case "oneof":
                  const e = o[t].case;
                  if (void 0 === e) continue;
                  const n = a.findField(e);
                  let s = o[t].value;
                  n && "message" == n.kind && !yt(s, n.T) ? s = new n.T(s) : n && "scalar" === n.kind && n.T === at.BYTES && (s = Zt(s)), r[t] = {
                    case: e,
                    value: s
                  };
                  break;
                case "scalar":
                case "enum":
                  let i = o[t];
                  a.T === at.BYTES && (i = a.repeated ? i.map(Zt) : Zt(i)), r[t] = i;
                  break;
                case "map":
                  switch (a.V.kind) {
                    case "scalar":
                    case "enum":
                      if (a.V.T === at.BYTES) for (const [e, n] of Object.entries(o[t])) r[t][e] = Zt(n);else Object.assign(r[t], o[t]);
                      break;
                    case "message":
                      const e = a.V.T;
                      for (const n of Object.keys(o[t])) {
                        let a = o[t][n];
                        e.fieldWrapper || (a = new e(a)), r[t][n] = a;
                      }
                  }
                  break;
                case "message":
                  const l = a.T;
                  if (a.repeated) r[t] = o[t].map(e => yt(e, l) ? e : new l(e));else {
                    const e = o[t];
                    l.fieldWrapper ? "google.protobuf.BytesValue" === l.typeName ? r[t] = Zt(e) : r[t] = e : r[t] = yt(e, l) ? e : new l(e);
                  }
              }
            }
          },
          equals: (e, n, t) => n === t || !(!n || !t) && e.fields.byMember().every(e => {
            const a = n[e.localName],
              r = t[e.localName];
            if (e.repeated) {
              if (a.length !== r.length) return !1;
              switch (e.kind) {
                case "message":
                  return a.every((n, t) => e.T.equals(n, r[t]));
                case "scalar":
                  return a.every((n, t) => ot(e.T, n, r[t]));
                case "enum":
                  return a.every((e, n) => ot(at.INT32, e, r[n]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                return e.T.equals(a, r);
              case "enum":
                return ot(at.INT32, a, r);
              case "scalar":
                return ot(e.T, a, r);
              case "oneof":
                if (a.case !== r.case) return !1;
                const n = e.findField(a.case);
                if (void 0 === n) return !0;
                switch (n.kind) {
                  case "message":
                    return n.T.equals(a.value, r.value);
                  case "enum":
                    return ot(at.INT32, a.value, r.value);
                  case "scalar":
                    return ot(n.T, a.value, r.value);
                }
                throw new Error(`oneof cannot contain ${n.kind}`);
              case "map":
                const t = Object.keys(a).concat(Object.keys(r));
                switch (e.V.kind) {
                  case "message":
                    const n = e.V.T;
                    return t.every(e => n.equals(a[e], r[e]));
                  case "enum":
                    return t.every(e => ot(at.INT32, a[e], r[e]));
                  case "scalar":
                    const o = e.V.T;
                    return t.every(e => ot(o, a[e], r[e]));
                }
            }
          }),
          clone(e) {
            const n = e.getType(),
              t = new n(),
              a = t;
            for (const t of n.fields.byMember()) {
              const n = e[t.localName];
              let r;
              if (t.repeated) r = n.map(Qt);else if ("map" == t.kind) {
                r = a[t.localName];
                for (const [e, t] of Object.entries(n)) r[e] = Qt(t);
              } else r = "oneof" == t.kind ? t.findField(n.case) ? {
                case: n.case,
                value: Qt(n.value)
              } : {
                case: void 0
              } : Qt(n);
              a[t.localName] = r;
            }
            for (const t of n.runtime.bin.listUnknownFields(e)) n.runtime.bin.onUnknownField(a, t.no, t.wireType, t.data);
            return t;
          }
        },
        newFieldList: n,
        initFields: t
      },
      makeMessageType(e, n, t) {
        return function (e, n, t, a) {
          const r = a?.localName ?? n.substring(n.lastIndexOf(".") + 1),
            o = {
              [r]: function (n) {
                e.util.initFields(this), e.util.initPartial(n, this);
              }
            }[r];
          return Object.setPrototypeOf(o.prototype, new qn()), Object.assign(o, {
            runtime: e,
            typeName: n,
            fields: e.util.newFieldList(t),
            fromBinary: (e, n) => new o().fromBinary(e, n),
            fromJson: (e, n) => new o().fromJson(e, n),
            fromJsonString: (e, n) => new o().fromJsonString(e, n),
            equals: (n, t) => e.util.equals(o, n, t)
          }), o;
        }(this, e, n, t);
      },
      makeEnum: Gn,
      makeEnumType: jn,
      getEnumType: Bn,
      makeExtension(e, n, t) {
        return function (e, n, t, a) {
          let r;
          return {
            typeName: n,
            extendee: t,
            get field() {
              if (!r) {
                const t = "function" == typeof a ? a() : a;
                t.name = n.split(".").pop(), t.jsonName = `[${n}]`, r = e.util.newFieldList([t]).list()[0];
              }
              return r;
            },
            runtime: e
          };
        }(this, e, n, t);
      }
    };
  }
  class na {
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
        for (const t of this.list()) t.oneof ? t.oneof !== n && (n = t.oneof, e.push(n)) : e.push(t);
      }
      return this.members;
    }
  }
  function ta(e, n) {
    const t = oa(e);
    return n ? t : ma(ca(t));
  }
  function aa(e) {
    return ta(e, !1);
  }
  const ra = oa;
  function oa(e) {
    let n = !1;
    const t = [];
    for (let a = 0; a < e.length; a++) {
      let r = e.charAt(a);
      switch (r) {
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
          t.push(r), n = !1;
          break;
        default:
          n && (n = !1, r = r.toUpperCase()), t.push(r);
      }
    }
    return t.join("");
  }
  const sa = new Set(["constructor", "toString", "toJSON", "valueOf"]),
    ia = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
    la = e => `${e}$`,
    ca = e => ia.has(e) ? la(e) : e,
    ma = e => sa.has(e) ? la(e) : e;
  class ua {
    constructor(e) {
      this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = aa(e);
    }
    addField(e) {
      Ln(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
    }
    findField(e) {
      if (!this._lookup) {
        this._lookup = Object.create(null);
        for (let e = 0; e < this.fields.length; e++) this._lookup[this.fields[e].localName] = this.fields[e];
      }
      return this._lookup[e];
    }
  }
  function da(e, n) {
    const t = [];
    let a;
    for (const r of "function" == typeof e ? e() : e) {
      const e = r;
      if (e.localName = ta(r.name, void 0 !== r.oneof), e.jsonName = r.jsonName ?? ra(r.name), e.repeated = r.repeated ?? !1, "scalar" == r.kind && (e.L = r.L ?? rt.BIGINT), e.delimited = r.delimited ?? !1, e.req = r.req ?? !1, e.opt = r.opt ?? !1, void 0 === r.packed && (e.packed = !!n && ("enum" == r.kind || "scalar" == r.kind && r.T != at.BYTES && r.T != at.STRING)), void 0 !== r.oneof) {
        const n = "string" == typeof r.oneof ? r.oneof : r.oneof.name;
        a && a.name == n || (a = new ua(n)), e.oneof = a, a.addField(e);
      }
      t.push(e);
    }
    return t;
  }
  const pa = ea("proto3", e => new na(e, e => da(e, !0)), e => {
      for (const n of e.getType().fields.byMember()) {
        if (n.opt) continue;
        const t = n.localName,
          a = e;
        if (n.repeated) a[t] = [];else switch (n.kind) {
          case "oneof":
            a[t] = {
              case: void 0
            };
            break;
          case "enum":
            a[t] = 0;
            break;
          case "map":
            a[t] = {};
            break;
          case "scalar":
            a[t] = st(n.T, n.L);
        }
      }
    }),
    fa = ea("proto2", e => new na(e, e => da(e, !1)), e => {
      for (const n of e.getType().fields.byMember()) {
        const t = n.localName,
          a = e;
        if (n.repeated) a[t] = [];else switch (n.kind) {
          case "oneof":
            a[t] = {
              case: void 0
            };
            break;
          case "map":
            a[t] = {};
        }
      }
    });
  Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY;
  var Ta = (e => (e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming", e))(Ta || {}),
    ga = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))(ga || {});
  fa.util.setEnumType(ga, "google.protobuf.Edition", [{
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
  const _a = class e extends qn {
    constructor(e) {
      super(), this.file = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  _a.runtime = fa, _a.typeName = "google.protobuf.FileDescriptorSet", _a.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "file",
    kind: "message",
    T: ha,
    repeated: !0
  }]);
  const ya = class e extends qn {
    constructor(e) {
      super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  ya.runtime = fa, ya.typeName = "google.protobuf.FileDescriptorProto", ya.fields = fa.util.newFieldList(() => [{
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
    T: ka,
    repeated: !0
  }, {
    no: 5,
    name: "enum_type",
    kind: "message",
    T: Ja,
    repeated: !0
  }, {
    no: 6,
    name: "service",
    kind: "message",
    T: Ya,
    repeated: !0
  }, {
    no: 7,
    name: "extension",
    kind: "message",
    T: Fa,
    repeated: !0
  }, {
    no: 8,
    name: "options",
    kind: "message",
    T: Xa,
    opt: !0
  }, {
    no: 9,
    name: "source_code_info",
    kind: "message",
    T: Lr,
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
    T: fa.getEnumType(ga),
    opt: !0
  }]);
  let ha = ya;
  const Ea = class e extends qn {
    constructor(e) {
      super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Ea.runtime = fa, Ea.typeName = "google.protobuf.DescriptorProto", Ea.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "field",
    kind: "message",
    T: Fa,
    repeated: !0
  }, {
    no: 6,
    name: "extension",
    kind: "message",
    T: Fa,
    repeated: !0
  }, {
    no: 3,
    name: "nested_type",
    kind: "message",
    T: Ea,
    repeated: !0
  }, {
    no: 4,
    name: "enum_type",
    kind: "message",
    T: Ja,
    repeated: !0
  }, {
    no: 5,
    name: "extension_range",
    kind: "message",
    T: Sa,
    repeated: !0
  }, {
    no: 8,
    name: "oneof_decl",
    kind: "message",
    T: Ca,
    repeated: !0
  }, {
    no: 7,
    name: "options",
    kind: "message",
    T: za,
    opt: !0
  }, {
    no: 9,
    name: "reserved_range",
    kind: "message",
    T: Ia,
    repeated: !0
  }, {
    no: 10,
    name: "reserved_name",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  let ka = Ea;
  const Na = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Na.runtime = fa, Na.typeName = "google.protobuf.DescriptorProto.ExtensionRange", Na.fields = fa.util.newFieldList(() => [{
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
    T: Oa,
    opt: !0
  }]);
  let Sa = Na;
  const va = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  va.runtime = fa, va.typeName = "google.protobuf.DescriptorProto.ReservedRange", va.fields = fa.util.newFieldList(() => [{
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
  let Ia = va;
  const wa = class e extends qn {
    constructor(e) {
      super(), this.uninterpretedOption = [], this.declaration = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  wa.runtime = fa, wa.typeName = "google.protobuf.ExtensionRangeOptions", wa.fields = fa.util.newFieldList(() => [{
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: Er,
    repeated: !0
  }, {
    no: 2,
    name: "declaration",
    kind: "message",
    T: Pa,
    repeated: !0
  }, {
    no: 50,
    name: "features",
    kind: "message",
    T: vr,
    opt: !0
  }, {
    no: 3,
    name: "verification",
    kind: "enum",
    T: fa.getEnumType(ba),
    opt: !0,
    default: 1
  }]);
  let Oa = wa;
  var ba = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(ba || {});
  fa.util.setEnumType(ba, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
    no: 0,
    name: "DECLARATION"
  }, {
    no: 1,
    name: "UNVERIFIED"
  }]);
  const Ra = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Ra.runtime = fa, Ra.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", Ra.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "full_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "reserved",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "repeated",
    kind: "scalar",
    T: 8,
    opt: !0
  }]);
  let Pa = Ra;
  const Da = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Da.runtime = fa, Da.typeName = "google.protobuf.FieldDescriptorProto", Da.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "label",
    kind: "enum",
    T: fa.getEnumType(Aa),
    opt: !0
  }, {
    no: 5,
    name: "type",
    kind: "enum",
    T: fa.getEnumType(Ma),
    opt: !0
  }, {
    no: 6,
    name: "type_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "extendee",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "default_value",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "oneof_index",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "json_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "options",
    kind: "message",
    T: Za,
    opt: !0
  }, {
    no: 17,
    name: "proto3_optional",
    kind: "scalar",
    T: 8,
    opt: !0
  }]);
  let Fa = Da;
  var Ma = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(Ma || {});
  fa.util.setEnumType(Ma, "google.protobuf.FieldDescriptorProto.Type", [{
    no: 1,
    name: "TYPE_DOUBLE"
  }, {
    no: 2,
    name: "TYPE_FLOAT"
  }, {
    no: 3,
    name: "TYPE_INT64"
  }, {
    no: 4,
    name: "TYPE_UINT64"
  }, {
    no: 5,
    name: "TYPE_INT32"
  }, {
    no: 6,
    name: "TYPE_FIXED64"
  }, {
    no: 7,
    name: "TYPE_FIXED32"
  }, {
    no: 8,
    name: "TYPE_BOOL"
  }, {
    no: 9,
    name: "TYPE_STRING"
  }, {
    no: 10,
    name: "TYPE_GROUP"
  }, {
    no: 11,
    name: "TYPE_MESSAGE"
  }, {
    no: 12,
    name: "TYPE_BYTES"
  }, {
    no: 13,
    name: "TYPE_UINT32"
  }, {
    no: 14,
    name: "TYPE_ENUM"
  }, {
    no: 15,
    name: "TYPE_SFIXED32"
  }, {
    no: 16,
    name: "TYPE_SFIXED64"
  }, {
    no: 17,
    name: "TYPE_SINT32"
  }, {
    no: 18,
    name: "TYPE_SINT64"
  }]);
  var Aa = (e => (e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED", e))(Aa || {});
  fa.util.setEnumType(Aa, "google.protobuf.FieldDescriptorProto.Label", [{
    no: 1,
    name: "LABEL_OPTIONAL"
  }, {
    no: 3,
    name: "LABEL_REPEATED"
  }, {
    no: 2,
    name: "LABEL_REQUIRED"
  }]);
  const La = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  La.runtime = fa, La.typeName = "google.protobuf.OneofDescriptorProto", La.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "options",
    kind: "message",
    T: cr,
    opt: !0
  }]);