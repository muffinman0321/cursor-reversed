var ue = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(ue || {}),
  xg = class {
    constructor(e) {
      this.stack = [], this.textEncoder = e ?? new TextEncoder(), this.chunks = [], this.buf = [];
    }
    finish() {
      this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
      let e = 0;
      for (let a = 0; a < this.chunks.length; a++) e += this.chunks[a].length;
      let t = new Uint8Array(e),
        n = 0;
      for (let a = 0; a < this.chunks.length; a++) t.set(this.chunks[a], n), n += this.chunks[a].length;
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
      for ($r(e); e > 127;) this.buf.push(e & 127 | 128), e = e >>> 7;
      return this.buf.push(e), this;
    }
    int32(e) {
      return Ha(e), Hl(e, this.buf), this;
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
      Pl(e);
      let t = new Uint8Array(4);
      return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
    }
    double(e) {
      let t = new Uint8Array(8);
      return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
    }
    fixed32(e) {
      $r(e);
      let t = new Uint8Array(4);
      return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
    }
    sfixed32(e) {
      Ha(e);
      let t = new Uint8Array(4);
      return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
    }
    sint32(e) {
      return Ha(e), e = (e << 1 ^ e >> 31) >>> 0, Hl(e, this.buf), this;
    }
    sfixed64(e) {
      let t = new Uint8Array(8),
        n = new DataView(t.buffer),
        a = z.enc(e);
      return n.setInt32(0, a.lo, !0), n.setInt32(4, a.hi, !0), this.raw(t);
    }
    fixed64(e) {
      let t = new Uint8Array(8),
        n = new DataView(t.buffer),
        a = z.uEnc(e);
      return n.setInt32(0, a.lo, !0), n.setInt32(4, a.hi, !0), this.raw(t);
    }
    int64(e) {
      let t = z.enc(e);
      return Jr(t.lo, t.hi, this.buf), this;
    }
    sint64(e) {
      let t = z.enc(e),
        n = t.hi >> 31,
        a = t.lo << 1 ^ n,
        s = (t.hi << 1 | t.lo >>> 31) ^ n;
      return Jr(a, s, this.buf), this;
    }
    uint64(e) {
      let t = z.uEnc(e);
      return Jr(t.lo, t.hi, this.buf), this;
    }
  },
  Pg = class {
    constructor(e, t) {
      this.varint64 = vg, this.uint32 = Sg, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = t ?? new TextDecoder();
    }
    tag() {
      let e = this.uint32(),
        t = e >>> 3,
        n = e & 7;
      if (t <= 0 || n < 0 || n > 5) throw new Error("illegal tag: field no " + t + " wire type " + n);
      return [t, n];
    }
    skip(e, t) {
      let n = this.pos;
      switch (e) {
        case 0:
          for (; this.buf[this.pos++] & 128;);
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
            const [s, r] = this.tag();
            if (r === 4) {
              if (t !== void 0 && s !== t) throw new Error("invalid end group tag");
              break;
            }
            this.skip(r, s);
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
      return this.uint32() | 0;
    }
    sint32() {
      let e = this.uint32();
      return e >>> 1 ^ -(e & 1);
    }
    int64() {
      return z.dec(...this.varint64());
    }
    uint64() {
      return z.uDec(...this.varint64());
    }
    sint64() {
      let [e, t] = this.varint64(),
        n = -(e & 1);
      return e = (e >>> 1 | (t & 1) << 31) ^ n, t = t >>> 1 ^ n, z.dec(e, t);
    }
    bool() {
      let [e, t] = this.varint64();
      return e !== 0 || t !== 0;
    }
    fixed32() {
      return this.view.getUint32((this.pos += 4) - 4, !0);
    }
    sfixed32() {
      return this.view.getInt32((this.pos += 4) - 4, !0);
    }
    fixed64() {
      return z.uDec(this.sfixed32(), this.sfixed32());
    }
    sfixed64() {
      return z.dec(this.sfixed32(), this.sfixed32());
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
  },
  gt = Symbol("@bufbuild/protobuf/unknown-fields"),
  rc = {
    readUnknownFields: !0,
    readerFactory: e => new Pg(e)
  },
  ic = {
    writeUnknownFields: !0,
    writerFactory: () => new xg()
  };
function Cg(e) {
  return e ? {
    ...rc,
    ...e
  } : rc;
}
function Fg(e) {
  return e ? {
    ...ic,
    ...e
  } : ic;
}
function Bg() {
  return {
    makeReadOptions: Cg,
    makeWriteOptions: Fg,
    listUnknownFields(e) {
      return e[gt] ?? [];
    },
    discardUnknownFields(e) {
      delete e[gt];
    },
    writeUnknownFields(e, t) {
      const a = e[gt];
      if (a) for (const s of a) t.tag(s.no, s.wireType).raw(s.data);
    },
    onUnknownField(e, t, n, a) {
      const s = e;
      Array.isArray(s[gt]) || (s[gt] = []), s[gt].push({
        no: t,
        wireType: n,
        data: new Uint8Array(a)
      });
    },
    readMessage(e, t, n, a, s) {
      const r = e.getType(),
        o = s ? t.len : t.pos + n;
      let l, c;
      for (; t.pos < o && ([l, c] = t.tag(), !(s === !0 && c == ue.EndGroup));) {
        const u = r.fields.find(l);
        if (!u) {
          const d = t.skip(c, l);
          a.readUnknownFields && this.onUnknownField(e, l, c, d);
          continue;
        }
        oc(e, t, u, c, a);
      }
      if (s && (c != ue.EndGroup || l !== n)) throw new Error("invalid end group tag");
    },
    readField: oc,
    writeMessage(e, t, n) {
      const a = e.getType();
      for (const s of a.fields.byNumber()) {
        if (!Ql(s, e)) {
          if (s.req) throw new Error(`cannot encode field ${a.typeName}.${s.name} to binary: required field not set`);
          continue;
        }
        const r = s.oneof ? e[s.oneof.localName].value : e[s.localName];
        lc(s, r, t, n);
      }
      return n.writeUnknownFields && this.writeUnknownFields(e, t), t;
    },
    writeField(e, t, n, a) {
      t !== void 0 && lc(e, t, n, a);
    }
  };
}
function oc(e, t, n, a, s) {
  let {
    repeated: r,
    localName: o
  } = n;
  switch (n.oneof && (e = e[n.oneof.localName], e.case != o && delete e.value, e.case = o, o = "value"), n.kind) {
    case "scalar":
    case "enum":
      const l = n.kind == "enum" ? p.INT32 : n.T;
      let c = Za;
      if (n.kind == "scalar" && n.L > 0 && (c = qg), r) {
        let h = e[o];
        if (a == ue.LengthDelimited && l != p.STRING && l != p.BYTES) {
          let _ = t.uint32() + t.pos;
          for (; t.pos < _;) h.push(c(t, l));
        } else h.push(c(t, l));
      } else e[o] = c(t, l);
      break;
    case "message":
      const u = n.T;
      r ? e[o].push(Qa(t, new u(), s, n)) : Ke(e[o]) ? Qa(t, e[o], s, n) : (e[o] = Qa(t, new u(), s, n), u.fieldWrapper && !n.oneof && !n.repeated && (e[o] = u.fieldWrapper.unwrapField(e[o])));
      break;
    case "map":
      let [d, m] = Gg(n, t, s);
      e[o][d] = m;
      break;
  }
}
function Qa(e, t, n, a) {
  const s = t.getType().runtime.bin,
    r = a?.delimited;
  return s.readMessage(t, e, r ? a.no : e.uint32(), n, r), t;
}
function Gg(e, t, n) {
  const a = t.uint32(),
    s = t.pos + a;
  let r, o;
  for (; t.pos < s;) {
    const [l] = t.tag();
    switch (l) {
      case 1:
        r = Za(t, e.K);
        break;
      case 2:
        switch (e.V.kind) {
          case "scalar":
            o = Za(t, e.V.T);
            break;
          case "enum":
            o = t.int32();
            break;
          case "message":
            o = Qa(t, new e.V.T(), n, void 0);
            break;
        }
        break;
    }
  }
  if (r === void 0 && (r = mt(e.K, Ye.BIGINT)), typeof r != "string" && typeof r != "number" && (r = r.toString()), o === void 0) switch (e.V.kind) {
    case "scalar":
      o = mt(e.V.T, Ye.BIGINT);
      break;
    case "enum":
      o = e.V.T.values[0].no;
      break;
    case "message":
      o = new e.V.T();
      break;
  }
  return [r, o];
}
function qg(e, t) {
  const n = Za(e, t);
  return typeof n == "bigint" ? n.toString() : n;
}
function Za(e, t) {
  switch (t) {
    case p.STRING:
      return e.string();
    case p.BOOL:
      return e.bool();
    case p.DOUBLE:
      return e.double();
    case p.FLOAT:
      return e.float();
    case p.INT32:
      return e.int32();
    case p.INT64:
      return e.int64();
    case p.UINT64:
      return e.uint64();
    case p.FIXED64:
      return e.fixed64();
    case p.BYTES:
      return e.bytes();
    case p.FIXED32:
      return e.fixed32();
    case p.SFIXED32:
      return e.sfixed32();
    case p.SFIXED64:
      return e.sfixed64();
    case p.SINT64:
      return e.sint64();
    case p.UINT32:
      return e.uint32();
    case p.SINT32:
      return e.sint32();
  }
}
function lc(e, t, n, a) {
  W(t !== void 0);
  const s = e.repeated;
  switch (e.kind) {
    case "scalar":
    case "enum":
      let r = e.kind == "enum" ? p.INT32 : e.T;
      if (s) {
        if (W(Array.isArray(t)), e.packed) $g(n, r, e.no, t);else for (const o of t) Wt(n, r, e.no, o);
      } else Wt(n, r, e.no, t);
      break;
    case "message":
      if (s) {
        W(Array.isArray(t));
        for (const o of t) cc(n, a, e, o);
      } else cc(n, a, e, t);
      break;
    case "map":
      W(typeof t == "object" && t != null);
      for (const [o, l] of Object.entries(t)) Wg(n, a, e, o, l);
      break;
  }
}
function Wg(e, t, n, a, s) {
  e.tag(n.no, ue.LengthDelimited), e.fork();
  let r = a;
  switch (n.K) {
    case p.INT32:
    case p.FIXED32:
    case p.UINT32:
    case p.SFIXED32:
    case p.SINT32:
      r = Number.parseInt(a);
      break;
    case p.BOOL:
      W(a == "true" || a == "false"), r = a == "true";
      break;
  }
  switch (Wt(e, n.K, 1, r), n.V.kind) {
    case "scalar":
      Wt(e, n.V.T, 2, s);
      break;
    case "enum":
      Wt(e, p.INT32, 2, s);
      break;
    case "message":
      W(s !== void 0), e.tag(2, ue.LengthDelimited).bytes(s.toBinary(t));
      break;
  }
  e.join();
}
function cc(e, t, n, a) {
  const s = ec(n.T, a);
  n.delimited ? e.tag(n.no, ue.StartGroup).raw(s.toBinary(t)).tag(n.no, ue.EndGroup) : e.tag(n.no, ue.LengthDelimited).bytes(s.toBinary(t));
}
function Wt(e, t, n, a) {
  W(a !== void 0);
  let [s, r] = uc(t);
  e.tag(n, s)[r](a);
}
function $g(e, t, n, a) {
  if (!a.length) return;
  e.tag(n, ue.LengthDelimited).fork();
  let [, s] = uc(t);
  for (let r = 0; r < a.length; r++) e[s](a[r]);
  e.join();
}
function uc(e) {
  let t = ue.Varint;
  switch (e) {
    case p.BYTES:
    case p.STRING:
      t = ue.LengthDelimited;
      break;
    case p.DOUBLE:
    case p.FIXED64:
    case p.SFIXED64:
      t = ue.Bit64;
      break;
    case p.FIXED32:
    case p.SFIXED32:
    case p.FLOAT:
      t = ue.Bit32;
      break;
  }
  const n = p[e].toLowerCase();
  return [t, n];
}
function Jg() {
  return {
    setEnumType: Bl,
    initPartial(e, t) {
      if (e === void 0) return;
      const n = t.getType();
      for (const a of n.fields.byMember()) {
        const s = a.localName,
          r = t,
          o = e;
        if (o[s] != null) switch (a.kind) {
          case "oneof":
            const l = o[s].case;
            if (l === void 0) continue;
            const c = a.findField(l);
            let u = o[s].value;
            c && c.kind == "message" && !Ke(u, c.T) ? u = new c.T(u) : c && c.kind === "scalar" && c.T === p.BYTES && (u = $t(u)), r[s] = {
              case: l,
              value: u
            };
            break;
          case "scalar":
          case "enum":
            let d = o[s];
            a.T === p.BYTES && (d = a.repeated ? d.map($t) : $t(d)), r[s] = d;
            break;
          case "map":
            switch (a.V.kind) {
              case "scalar":
              case "enum":
                if (a.V.T === p.BYTES) for (const [f, _] of Object.entries(o[s])) r[s][f] = $t(_);else Object.assign(r[s], o[s]);
                break;
              case "message":
                const h = a.V.T;
                for (const f of Object.keys(o[s])) {
                  let _ = o[s][f];
                  h.fieldWrapper || (_ = new h(_)), r[s][f] = _;
                }
                break;
            }
            break;
          case "message":
            const m = a.T;
            if (a.repeated) r[s] = o[s].map(h => Ke(h, m) ? h : new m(h));else {
              const h = o[s];
              m.fieldWrapper ? m.typeName === "google.protobuf.BytesValue" ? r[s] = $t(h) : r[s] = h : r[s] = Ke(h, m) ? h : new m(h);
            }
            break;
        }
      }
    },
    equals(e, t, n) {
      return t === n ? !0 : !t || !n ? !1 : e.fields.byMember().every(a => {
        const s = t[a.localName],
          r = n[a.localName];
        if (a.repeated) {
          if (s.length !== r.length) return !1;
          switch (a.kind) {
            case "message":
              return s.every((o, l) => a.T.equals(o, r[l]));
            case "scalar":
              return s.every((o, l) => Ue(a.T, o, r[l]));
            case "enum":
              return s.every((o, l) => Ue(p.INT32, o, r[l]));
          }
          throw new Error(`repeated cannot contain ${a.kind}`);
        }
        switch (a.kind) {
          case "message":
            return a.T.equals(s, r);
          case "enum":
            return Ue(p.INT32, s, r);
          case "scalar":
            return Ue(a.T, s, r);
          case "oneof":
            if (s.case !== r.case) return !1;
            const o = a.findField(s.case);
            if (o === void 0) return !0;
            switch (o.kind) {
              case "message":
                return o.T.equals(s.value, r.value);
              case "enum":
                return Ue(p.INT32, s.value, r.value);
              case "scalar":
                return Ue(o.T, s.value, r.value);
            }
            throw new Error(`oneof cannot contain ${o.kind}`);
          case "map":
            const l = Object.keys(s).concat(Object.keys(r));
            switch (a.V.kind) {
              case "message":
                const c = a.V.T;
                return l.every(d => c.equals(s[d], r[d]));
              case "enum":
                return l.every(d => Ue(p.INT32, s[d], r[d]));
              case "scalar":
                const u = a.V.T;
                return l.every(d => Ue(u, s[d], r[d]));
            }
            break;
        }
      });
    },
    clone(e) {
      const t = e.getType(),
        n = new t(),
        a = n;
      for (const s of t.fields.byMember()) {
        const r = e[s.localName];
        let o;
        if (s.repeated) o = r.map(es);else if (s.kind == "map") {
          o = a[s.localName];
          for (const [l, c] of Object.entries(r)) o[l] = es(c);
        } else s.kind == "oneof" ? o = s.findField(r.case) ? {
          case: r.case,
          value: es(r.value)
        } : {
          case: void 0
        } : o = es(r);
        a[s.localName] = o;
      }
      for (const s of t.runtime.bin.listUnknownFields(e)) t.runtime.bin.onUnknownField(a, s.no, s.wireType, s.data);
      return n;
    }
  };
}
function es(e) {
  if (e === void 0) return e;
  if (Ke(e)) return e.clone();
  if (e instanceof Uint8Array) {
    const t = new Uint8Array(e.byteLength);
    return t.set(e), t;
  }
  return e;
}
function $t(e) {
  return e instanceof Uint8Array ? e : new Uint8Array(e);
}
function dc(e, t, n) {
  return {
    syntax: e,
    json: Mg(),
    bin: Bg(),
    util: {
      ...Jg(),
      newFieldList: t,
      initFields: n
    },
    makeMessageType(a, s, r) {
      return kg(this, a, s, r);
    },
    makeEnum: _g,
    makeEnumType: Gl,
    getEnumType: Fl,
    makeExtension(a, s, r) {
      return Ag(this, a, s, r);
    }
  };
}
var mc = class {
  constructor(e, t) {
    this._fields = e, this._normalizer = t;
  }
  findJsonName(e) {
    if (!this.jsonNames) {
      const t = {};
      for (const n of this.list()) t[n.jsonName] = t[n.name] = n;
      this.jsonNames = t;
    }
    return this.jsonNames[e];
  }
  find(e) {
    if (!this.numbers) {
      const t = {};
      for (const n of this.list()) t[n.no] = n;
      this.numbers = t;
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
};
function gc(e, t) {
  const n = hc(e);
  return t ? n : Xg(zg(n));
}
function Vg(e) {
  return gc(e, !1);
}
var Hg = hc;
function hc(e) {
  let t = !1;
  const n = [];
  for (let a = 0; a < e.length; a++) {
    let s = e.charAt(a);
    switch (s) {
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
        n.push(s), t = !1;
        break;
      default:
        t && (t = !1, s = s.toUpperCase()), n.push(s);
        break;
    }
  }
  return n.join("");
}
var Yg = new Set(["constructor", "toString", "toJSON", "valueOf"]),
  Kg = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
  pc = e => `${e}$`,
  zg = e => Kg.has(e) ? pc(e) : e,
  Xg = e => Yg.has(e) ? pc(e) : e,
  jg = class {
    constructor(e) {
      this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = Vg(e);
    }
    addField(e) {
      W(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
    }
    findField(e) {
      if (!this._lookup) {
        this._lookup = Object.create(null);
        for (let t = 0; t < this.fields.length; t++) this._lookup[this.fields[t].localName] = this.fields[t];
      }
      return this._lookup[e];
    }
  };
function fc(e, t) {
  const n = [];
  let a;
  for (const s of typeof e == "function" ? e() : e) {
    const r = s;
    if (r.localName = gc(s.name, s.oneof !== void 0), r.jsonName = s.jsonName ?? Hg(s.name), r.repeated = s.repeated ?? !1, s.kind == "scalar" && (r.L = s.L ?? Ye.BIGINT), r.delimited = s.delimited ?? !1, r.req = s.req ?? !1, r.opt = s.opt ?? !1, s.packed === void 0 && (t ? r.packed = s.kind == "enum" || s.kind == "scalar" && s.T != p.BYTES && s.T != p.STRING : r.packed = !1), s.oneof !== void 0) {
      const o = typeof s.oneof == "string" ? s.oneof : s.oneof.name;
      (!a || a.name != o) && (a = new jg(o)), r.oneof = a, a.addField(r);
    }
    n.push(r);
  }
  return n;
}
var i = dc("proto3", e => new mc(e, t => fc(t, !0)), e => {
    for (const t of e.getType().fields.byMember()) {
      if (t.opt) continue;
      const n = t.localName,
        a = e;
      if (t.repeated) {
        a[n] = [];
        continue;
      }
      switch (t.kind) {
        case "oneof":
          a[n] = {
            case: void 0
          };
          break;
        case "enum":
          a[n] = 0;
          break;
        case "map":
          a[n] = {};
          break;
        case "scalar":
          a[n] = mt(t.T, t.L);
          break;
        case "message":
          break;
      }
    }
  }),
  g = dc("proto2", e => new mc(e, t => fc(t, !1)), e => {
    for (const t of e.getType().fields.byMember()) {
      const n = t.localName,
        a = e;
      if (t.repeated) {
        a[n] = [];
        continue;
      }
      switch (t.kind) {
        case "oneof":
          a[n] = {
            case: void 0
          };
          break;
        case "map":
          a[n] = {};
          break;
        case "scalar":
        case "enum":
        case "message":
          break;
      }
    }
  }),
  E8 = {
    NaN: Number.NaN,
    POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
    NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
  },
  ke = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))(ke || {});
g.util.setEnumType(ke, "google.protobuf.Edition", [{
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
var Kr = class kn extends y {
  constructor(t) {
    super(), this.file = [], g.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new kn().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new kn().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new kn().fromJsonString(t, n);
  }
  static equals(t, n) {
    return g.util.equals(kn, t, n);
  }
};
Kr.runtime = g, Kr.typeName = "google.protobuf.FileDescriptorSet", Kr.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "file",
  kind: "message",
  T: zr,
  repeated: !0
}]);
var ts = class vn extends y {
  constructor(t) {
    super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], g.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new vn().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new vn().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new vn().fromJsonString(t, n);
  }
  static equals(t, n) {
    return g.util.equals(vn, t, n);
  }
};
ts.runtime = g, ts.typeName = "google.protobuf.FileDescriptorProto", ts.fields = g.util.newFieldList(() => [{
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
  T: Qg,
  repeated: !0
}, {
  no: 5,
  name: "enum_type",
  kind: "message",
  T: Tc,
  repeated: !0
}, {
  no: 6,
  name: "service",
  kind: "message",
  T: ih,
  repeated: !0
}, {
  no: 7,
  name: "extension",
  kind: "message",
  T: jr,
  repeated: !0
}, {
  no: 8,
  name: "options",
  kind: "message",
  T: lh,
  opt: !0
}, {
  no: 9,
  name: "source_code_info",
  kind: "message",
  T: kh,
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
  T: g.getEnumType(ke),
  opt: !0
}]);
var zr = ts,
  Jt = class En extends y {
    constructor(t) {
      super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new En().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new En().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new En().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(En, t, n);
    }
  };
Jt.runtime = g, Jt.typeName = "google.protobuf.DescriptorProto", Jt.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "field",
  kind: "message",
  T: jr,
  repeated: !0
}, {
  no: 6,
  name: "extension",
  kind: "message",
  T: jr,
  repeated: !0
}, {
  no: 3,
  name: "nested_type",
  kind: "message",
  T: Jt,
  repeated: !0
}, {
  no: 4,
  name: "enum_type",
  kind: "message",
  T: Tc,
  repeated: !0
}, {
  no: 5,
  name: "extension_range",
  kind: "message",
  T: Zg,
  repeated: !0
}, {
  no: 8,
  name: "oneof_decl",
  kind: "message",
  T: ah,
  repeated: !0
}, {
  no: 7,
  name: "options",
  kind: "message",
  T: ch,
  opt: !0
}, {
  no: 9,
  name: "reserved_range",
  kind: "message",
  T: eh,
  repeated: !0
}, {
  no: 10,
  name: "reserved_name",
  kind: "scalar",
  T: 9,
  repeated: !0
}]);
var Qg = Jt,
  ns = class yn extends y {
    constructor(t) {
      super(), g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new yn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new yn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new yn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(yn, t, n);
    }
  };
ns.runtime = g, ns.typeName = "google.protobuf.DescriptorProto.ExtensionRange", ns.fields = g.util.newFieldList(() => [{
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
  T: th,
  opt: !0
}]);
var Zg = ns,
  as = class Sn extends y {
    constructor(t) {
      super(), g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Sn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Sn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Sn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Sn, t, n);
    }
  };
as.runtime = g, as.typeName = "google.protobuf.DescriptorProto.ReservedRange", as.fields = g.util.newFieldList(() => [{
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
var eh = as,
  ss = class Rn extends y {
    constructor(t) {
      super(), this.uninterpretedOption = [], this.declaration = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Rn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Rn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Rn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Rn, t, n);
    }
  };
ss.runtime = g, ss.typeName = "google.protobuf.ExtensionRangeOptions", ss.fields = g.util.newFieldList(() => [{
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: Ne,
  repeated: !0
}, {
  no: 2,
  name: "declaration",
  kind: "message",
  T: nh,
  repeated: !0
}, {
  no: 50,
  name: "features",
  kind: "message",
  T: pe,
  opt: !0
}, {
  no: 3,
  name: "verification",
  kind: "enum",
  T: g.getEnumType(Xr),
  opt: !0,
  default: 1
}]);
var th = ss,
  Xr = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(Xr || {});
g.util.setEnumType(Xr, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
  no: 0,
  name: "DECLARATION"
}, {
  no: 1,
  name: "UNVERIFIED"
}]);
var rs = class An extends y {
  constructor(t) {
    super(), g.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new An().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new An().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new An().fromJsonString(t, n);
  }
  static equals(t, n) {
    return g.util.equals(An, t, n);
  }
};
rs.runtime = g, rs.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", rs.fields = g.util.newFieldList(() => [{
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
var nh = rs,
  is = class wn extends y {
    constructor(t) {
      super(), g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new wn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new wn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new wn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(wn, t, n);
    }
  };
is.runtime = g, is.typeName = "google.protobuf.FieldDescriptorProto", is.fields = g.util.newFieldList(() => [{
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
  T: g.getEnumType(Qr),
  opt: !0
}, {
  no: 5,
  name: "type",
  kind: "enum",
  T: g.getEnumType(Y),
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
  T: uh,
  opt: !0
}, {
  no: 17,
  name: "proto3_optional",
  kind: "scalar",
  T: 8,
  opt: !0
}]);
var jr = is,
  Y = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(Y || {});
g.util.setEnumType(Y, "google.protobuf.FieldDescriptorProto.Type", [{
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
var Qr = (e => (e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED", e))(Qr || {});
g.util.setEnumType(Qr, "google.protobuf.FieldDescriptorProto.Label", [{
  no: 1,
  name: "LABEL_OPTIONAL"
}, {
  no: 3,
  name: "LABEL_REPEATED"
}, {
  no: 2,
  name: "LABEL_REQUIRED"
}]);
var os = class bn extends y {
  constructor(t) {
    super(), g.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new bn().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new bn().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new bn().fromJsonString(t, n);
  }
  static equals(t, n) {
    return g.util.equals(bn, t, n);
  }
};
os.runtime = g, os.typeName = "google.protobuf.OneofDescriptorProto", os.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "options",
  kind: "message",
  T: mh,
  opt: !0
}]);
var ah = os,
  ls = class In extends y {
    constructor(t) {
      super(), this.value = [], this.reservedRange = [], this.reservedName = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new In().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new In().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new In().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(In, t, n);
    }
  };
ls.runtime = g, ls.typeName = "google.protobuf.EnumDescriptorProto", ls.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "value",
  kind: "message",
  T: rh,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: gh,
  opt: !0
}, {
  no: 4,
  name: "reserved_range",
  kind: "message",
  T: sh,
  repeated: !0
}, {
  no: 5,
  name: "reserved_name",
  kind: "scalar",
  T: 9,
  repeated: !0
}]);
var Tc = ls,
  cs = class Nn extends y {
    constructor(t) {
      super(), g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Nn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Nn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Nn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Nn, t, n);
    }
  };
cs.runtime = g, cs.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", cs.fields = g.util.newFieldList(() => [{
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
var sh = cs,
  us = class Dn extends y {
    constructor(t) {
      super(), g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Dn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Dn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Dn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Dn, t, n);
    }
  };
us.runtime = g, us.typeName = "google.protobuf.EnumValueDescriptorProto", us.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "number",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: hh,
  opt: !0
}]);
var rh = us,
  ds = class On extends y {
    constructor(t) {
      super(), this.method = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new On().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new On().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new On().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(On, t, n);
    }
  };
ds.runtime = g, ds.typeName = "google.protobuf.ServiceDescriptorProto", ds.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "method",
  kind: "message",
  T: oh,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: ph,
  opt: !0
}]);