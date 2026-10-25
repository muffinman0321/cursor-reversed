function yo1() {
  return {
    makeReadOptions: _o1,
    makeWriteOptions: bo1,
    readMessage(t, e, n, i) {
      if (e == null || Array.isArray(e) || typeof e != "object") throw new Error(`cannot decode message ${t.typeName} from JSON: ${P$e(e)}`);
      i = i ?? new t();
      const r = new Map(),
        s = n.typeRegistry;
      for (const [o, a] of Object.entries(e)) {
        const l = t.fields.findJsonName(o);
        if (l) {
          if (l.oneof) {
            if (a === null && l.kind == "scalar") continue;
            const c = r.get(l.oneof);
            if (c !== void 0) throw new Error(`cannot decode message ${t.typeName} from JSON: multiple keys for oneof "${l.oneof.name}" present: "${c}", "${o}"`);
            r.set(l.oneof, o);
          }
          aId(i, a, l, n, t);
        } else {
          let c = !1;
          if (s?.findExtension && o.startsWith("[") && o.endsWith("]")) {
            const u = s.findExtension(o.substring(1, o.length - 1));
            if (u && u.extendee.typeName == t.typeName) {
              c = !0;
              const [d, h] = JEd(u);
              aId(d, a, u.field, n, u), go1(i, u, h(), n);
            }
          }
          if (!c && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${t.typeName} from JSON: key "${o}" is unknown`);
        }
      }
      return i;
    },
    writeMessage(t, e) {
      const n = t.getType(),
        i = {};
      let r;
      try {
        for (r of n.fields.byNumber()) {
          if (!iId(r, t)) {
            if (r.req) throw "required field not set";
            if (!e.emitDefaultValues || !ko1(r)) continue;
          }
          const o = r.oneof ? t[r.oneof.localName].value : t[r.localName],
            a = lId(r, o, e);
          a !== void 0 && (i[e.useProtoFieldName ? r.name : r.jsonName] = a);
        }
        const s = e.typeRegistry;
        if (s?.findExtensionFor) for (const o of n.runtime.bin.listUnknownFields(t)) {
          const a = s.findExtensionFor(n.typeName, o.no);
          if (a && eId(t, a)) {
            const l = fo1(t, a, e),
              c = lId(a.field, l, e);
            c !== void 0 && (i[a.field.jsonName] = c);
          }
        }
      } catch (s) {
        const o = r ? `cannot encode field ${n.typeName}.${r.name} to JSON` : `cannot encode message ${n.typeName} to JSON`,
          a = s instanceof Error ? s.message : String(s);
        throw new Error(o + (a.length > 0 ? `: ${a}` : ""));
      }
      return i;
    },
    readScalar(t, e, n) {
      return Xni(t, e, n ?? Fbt.BIGINT, !0);
    },
    writeScalar(t, e, n) {
      if (e !== void 0 && (n || ZEd(t, e))) return z0r(t, e);
    },
    debug: P$e
  };
}
function P$e(t) {
  if (t === null) return "null";
  switch (typeof t) {
    case "object":
      return Array.isArray(t) ? "array" : "object";
    case "string":
      return t.length > 100 ? "string" : `"${t.split('"').join('\\"')}"`;
    default:
      return String(t);
  }
}
function aId(t, e, n, i, r) {
  let s = n.localName;
  if (n.repeated) {
    if (Dj(n.kind != "map"), e === null) return;
    if (!Array.isArray(e)) throw new Error(`cannot decode field ${r.typeName}.${n.name} from JSON: ${P$e(e)}`);
    const o = t[s];
    for (const a of e) {
      if (a === null) throw new Error(`cannot decode field ${r.typeName}.${n.name} from JSON: ${P$e(a)}`);
      switch (n.kind) {
        case "message":
          o.push(n.T.fromJson(a, i));
          break;
        case "enum":
          const l = Y4o(n.T, a, i.ignoreUnknownFields, !0);
          l !== Zni && o.push(l);
          break;
        case "scalar":
          try {
            o.push(Xni(n.T, a, n.L, !0));
          } catch (c) {
            let u = `cannot decode field ${r.typeName}.${n.name} from JSON: ${P$e(a)}`;
            throw c instanceof Error && c.message.length > 0 && (u += `: ${c.message}`), new Error(u);
          }
          break;
      }
    }
  } else if (n.kind == "map") {
    if (e === null) return;
    if (typeof e != "object" || Array.isArray(e)) throw new Error(`cannot decode field ${r.typeName}.${n.name} from JSON: ${P$e(e)}`);
    const o = t[s];
    for (const [a, l] of Object.entries(e)) {
      if (l === null) throw new Error(`cannot decode field ${r.typeName}.${n.name} from JSON: map value null`);
      let c;
      try {
        c = So1(n.K, a);
      } catch (u) {
        let d = `cannot decode map key for field ${r.typeName}.${n.name} from JSON: ${P$e(e)}`;
        throw u instanceof Error && u.message.length > 0 && (d += `: ${u.message}`), new Error(d);
      }
      switch (n.V.kind) {
        case "message":
          o[c] = n.V.T.fromJson(l, i);
          break;
        case "enum":
          const u = Y4o(n.V.T, l, i.ignoreUnknownFields, !0);
          u !== Zni && (o[c] = u);
          break;
        case "scalar":
          try {
            o[c] = Xni(n.V.T, l, Fbt.BIGINT, !0);
          } catch (d) {
            let h = `cannot decode map value for field ${r.typeName}.${n.name} from JSON: ${P$e(e)}`;
            throw d instanceof Error && d.message.length > 0 && (h += `: ${d.message}`), new Error(h);
          }
          break;
      }
    }
  } else switch (n.oneof && (t = t[n.oneof.localName] = {
    case: s
  }, s = "value"), n.kind) {
    case "message":
      const o = n.T;
      if (e === null && o.typeName != "google.protobuf.Value") return;
      let a = t[s];
      gz(a) ? a.fromJson(e, i) : (t[s] = a = o.fromJson(e, i), o.fieldWrapper && !n.oneof && (t[s] = o.fieldWrapper.unwrapField(a)));
      break;
    case "enum":
      const l = Y4o(n.T, e, i.ignoreUnknownFields, !1);
      switch (l) {
        case Qni:
          rId(n, t);
          break;
        case Zni:
          break;
        default:
          t[s] = l;
          break;
      }
      break;
    case "scalar":
      try {
        const c = Xni(n.T, e, n.L, !1);
        switch (c) {
          case Qni:
            rId(n, t);
            break;
          default:
            t[s] = c;
            break;
        }
      } catch (c) {
        let u = `cannot decode field ${r.typeName}.${n.name} from JSON: ${P$e(e)}`;
        throw c instanceof Error && c.message.length > 0 && (u += `: ${c.message}`), new Error(u);
      }
      break;
  }
}
function So1(t, e) {
  if (t === Gc.BOOL) switch (e) {
    case "true":
      e = !0;
      break;
    case "false":
      e = !1;
      break;
  }
  return Xni(t, e, Fbt.BIGINT, !0).toString();
}
function Xni(t, e, n, i) {
  if (e === null) return i ? Lfn(t, n) : Qni;
  switch (t) {
    case Gc.DOUBLE:
    case Gc.FLOAT:
      if (e === "NaN") return Number.NaN;
      if (e === "Infinity") return Number.POSITIVE_INFINITY;
      if (e === "-Infinity") return Number.NEGATIVE_INFINITY;
      if (e === "" || typeof e == "string" && e.trim().length !== e.length || typeof e != "string" && typeof e != "number") break;
      const r = Number(e);
      if (Number.isNaN(r) || !Number.isFinite(r)) break;
      return t == Gc.FLOAT && FEd(r), r;
    case Gc.INT32:
    case Gc.FIXED32:
    case Gc.SFIXED32:
    case Gc.SINT32:
    case Gc.UINT32:
      let s;
      if (typeof e == "number" ? s = e : typeof e == "string" && e.length > 0 && e.trim().length === e.length && (s = Number(e)), s === void 0) break;
      return t == Gc.UINT32 || t == Gc.FIXED32 ? $4o(s) : G0r(s), s;
    case Gc.INT64:
    case Gc.SFIXED64:
    case Gc.SINT64:
      if (typeof e != "number" && typeof e != "string") break;
      const o = X9.parse(e);
      return n ? o.toString() : o;
    case Gc.FIXED64:
    case Gc.UINT64:
      if (typeof e != "number" && typeof e != "string") break;
      const a = X9.uParse(e);
      return n ? a.toString() : a;
    case Gc.BOOL:
      if (typeof e != "boolean") break;
      return e;
    case Gc.STRING:
      if (typeof e != "string") break;
      try {
        encodeURIComponent(e);
      } catch {
        throw new Error("invalid UTF8");
      }
      return e;
    case Gc.BYTES:
      if (e === "") return new Uint8Array(0);
      if (typeof e != "string") break;
      return jbt.dec(e);
  }
  throw new Error();
}
function Y4o(t, e, n, i) {
  if (e === null) return t.typeName == "google.protobuf.NullValue" ? 0 : i ? t.values[0].no : Qni;
  switch (typeof e) {
    case "number":
      if (Number.isInteger(e)) return e;
      break;
    case "string":
      const r = t.findName(e);
      if (r !== void 0) return r.no;
      if (n) return Zni;
      break;
  }
  throw new Error(`cannot decode enum ${t.typeName} from JSON: ${P$e(e)}`);
}
function ko1(t) {
  return t.repeated || t.kind == "map" ? !0 : !(t.oneof || t.kind == "message" || t.opt || t.req);
}
function lId(t, e, n) {
  if (t.kind == "map") {
    Dj(typeof e == "object" && e != null);
    const i = {},
      r = Object.entries(e);
    switch (t.V.kind) {
      case "scalar":
        for (const [o, a] of r) i[o.toString()] = z0r(t.V.T, a);
        break;
      case "message":
        for (const [o, a] of r) i[o.toString()] = a.toJson(n);
        break;
      case "enum":
        const s = t.V.T;
        for (const [o, a] of r) i[o.toString()] = X4o(s, a, n.enumAsInteger);
        break;
    }
    return n.emitDefaultValues || r.length > 0 ? i : void 0;
  }
  if (t.repeated) {
    Dj(Array.isArray(e));
    const i = [];
    switch (t.kind) {
      case "scalar":
        for (let r = 0; r < e.length; r++) i.push(z0r(t.T, e[r]));
        break;
      case "enum":
        for (let r = 0; r < e.length; r++) i.push(X4o(t.T, e[r], n.enumAsInteger));
        break;
      case "message":
        for (let r = 0; r < e.length; r++) i.push(e[r].toJson(n));
        break;
    }
    return n.emitDefaultValues || i.length > 0 ? i : void 0;
  }
  switch (t.kind) {
    case "scalar":
      return z0r(t.T, e);
    case "enum":
      return X4o(t.T, e, n.enumAsInteger);
    case "message":
      return oId(t.T, e).toJson(n);
  }
}
function X4o(t, e, n) {
  return Dj(typeof e == "number"), t.typeName == "google.protobuf.NullValue" ? null : n ? e : t.findNumber(e)?.name ?? e;
}
function z0r(t, e) {
  switch (t) {
    case Gc.INT32:
    case Gc.SFIXED32:
    case Gc.SINT32:
    case Gc.FIXED32:
    case Gc.UINT32:
      return Dj(typeof e == "number"), e;
    case Gc.FLOAT:
    case Gc.DOUBLE:
      return Dj(typeof e == "number"), Number.isNaN(e) ? "NaN" : e === Number.POSITIVE_INFINITY ? "Infinity" : e === Number.NEGATIVE_INFINITY ? "-Infinity" : e;
    case Gc.STRING:
      return Dj(typeof e == "string"), e;
    case Gc.BOOL:
      return Dj(typeof e == "boolean"), e;
    case Gc.UINT64:
    case Gc.FIXED64:
    case Gc.INT64:
    case Gc.SFIXED64:
    case Gc.SINT64:
      return Dj(typeof e == "bigint" || typeof e == "string" || typeof e == "number"), e.toString();
    case Gc.BYTES:
      return Dj(e instanceof Uint8Array), jbt.enc(e);
  }
}
var Q4o,
  Z4o,
  Qni,
  Zni,
  wo1 = L({
    "json-format.js"() {
      "use strict";

      E(), A$e(), Obt(), q0r(), V4o(), nId(), sId(), K4o(), Ubt(), Ubt(), t6e(), $bt(), Q4o = {
        ignoreUnknownFields: !1
      }, Z4o = {
        emitDefaultValues: !1,
        enumAsInteger: !1,
        useProtoFieldName: !1,
        prettySpaces: 0
      }, Qni = Symbol(), Zni = Symbol();
    }
  }),
  zse,
  J4o,
  e9o,
  t9o = L({
    "binary-encoding.js"() {
      "use strict";

      E(), QEd(), A$e(), Obt(), zse = (t => (t[t.Varint = 0] = "Varint", t[t.Bit64 = 1] = "Bit64", t[t.LengthDelimited = 2] = "LengthDelimited", t[t.StartGroup = 3] = "StartGroup", t[t.EndGroup = 4] = "EndGroup", t[t.Bit32 = 5] = "Bit32", t))(zse || {}), J4o = class {
        constructor(t) {
          this.stack = [], this.textEncoder = t ?? new TextEncoder(), this.chunks = [], this.buf = [];
        }
        finish() {
          this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
          let t = 0;
          for (let i = 0; i < this.chunks.length; i++) t += this.chunks[i].length;
          let e = new Uint8Array(t),
            n = 0;
          for (let i = 0; i < this.chunks.length; i++) e.set(this.chunks[i], n), n += this.chunks[i].length;
          return this.chunks = [], e;
        }
        fork() {
          return this.stack.push({
            chunks: this.chunks,
            buf: this.buf
          }), this.chunks = [], this.buf = [], this;
        }
        join() {
          let t = this.finish(),
            e = this.stack.pop();
          if (!e) throw new Error("invalid state, fork stack empty");
          return this.chunks = e.chunks, this.buf = e.buf, this.uint32(t.byteLength), this.raw(t);
        }
        tag(t, e) {
          return this.uint32((t << 3 | e) >>> 0);
        }
        raw(t) {
          return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(t), this;
        }
        uint32(t) {
          for ($4o(t); t > 127;) this.buf.push(t & 127 | 128), t = t >>> 7;
          return this.buf.push(t), this;
        }
        int32(t) {
          return G0r(t), XEd(t, this.buf), this;
        }
        bool(t) {
          return this.buf.push(t ? 1 : 0), this;
        }
        bytes(t) {
          return this.uint32(t.byteLength), this.raw(t);
        }
        string(t) {
          let e = this.textEncoder.encode(t);
          return this.uint32(e.byteLength), this.raw(e);
        }
        float(t) {
          FEd(t);
          let e = new Uint8Array(4);
          return new DataView(e.buffer).setFloat32(0, t, !0), this.raw(e);
        }
        double(t) {
          let e = new Uint8Array(8);
          return new DataView(e.buffer).setFloat64(0, t, !0), this.raw(e);
        }
        fixed32(t) {
          $4o(t);
          let e = new Uint8Array(4);
          return new DataView(e.buffer).setUint32(0, t, !0), this.raw(e);
        }
        sfixed32(t) {
          G0r(t);
          let e = new Uint8Array(4);
          return new DataView(e.buffer).setInt32(0, t, !0), this.raw(e);
        }
        sint32(t) {
          return G0r(t), t = (t << 1 ^ t >> 31) >>> 0, XEd(t, this.buf), this;
        }
        sfixed64(t) {
          let e = new Uint8Array(8),
            n = new DataView(e.buffer),
            i = X9.enc(t);
          return n.setInt32(0, i.lo, !0), n.setInt32(4, i.hi, !0), this.raw(e);
        }
        fixed64(t) {
          let e = new Uint8Array(8),
            n = new DataView(e.buffer),
            i = X9.uEnc(t);
          return n.setInt32(0, i.lo, !0), n.setInt32(4, i.hi, !0), this.raw(e);
        }
        int64(t) {
          let e = X9.enc(t);
          return G4o(e.lo, e.hi, this.buf), this;
        }
        sint64(t) {
          let e = X9.enc(t),
            n = e.hi >> 31,
            i = e.lo << 1 ^ n,
            r = (e.hi << 1 | e.lo >>> 31) ^ n;
          return G4o(i, r, this.buf), this;
        }
        uint64(t) {
          let e = X9.uEnc(t);
          return G4o(e.lo, e.hi, this.buf), this;
        }
      }, e9o = class {
        constructor(t, e) {
          this.varint64 = ao1, this.uint32 = uo1, this.buf = t, this.len = t.length, this.pos = 0, this.view = new DataView(t.buffer, t.byteOffset, t.byteLength), this.textDecoder = e ?? new TextDecoder();
        }
        tag() {
          let t = this.uint32(),
            e = t >>> 3,
            n = t & 7;
          if (e <= 0 || n < 0 || n > 5) throw new Error("illegal tag: field no " + e + " wire type " + n);
          return [e, n];
        }
        skip(t, e) {
          let n = this.pos;
          switch (t) {
            case 0:
              for (; this.buf[this.pos++] & 128;);
              break;
            case 1:
              this.pos += 4;
            case 5:
              this.pos += 4;
              break;
            case 2:
              let i = this.uint32();
              this.pos += i;
              break;
            case 3:
              for (;;) {
                const [r, s] = this.tag();
                if (s === 4) {
                  if (e !== void 0 && r !== e) throw new Error("invalid end group tag");
                  break;
                }
                this.skip(s, r);
              }
              break;
            default:
              throw new Error("cant skip wire type " + t);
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
          let t = this.uint32();
          return t >>> 1 ^ -(t & 1);
        }
        int64() {
          return X9.dec(...this.varint64());
        }
        uint64() {
          return X9.uDec(...this.varint64());
        }
        sint64() {
          let [t, e] = this.varint64(),
            n = -(t & 1);
          return t = (t >>> 1 | (e & 1) << 31) ^ n, e = e >>> 1 ^ n, X9.dec(t, e);
        }
        bool() {
          let [t, e] = this.varint64();
          return t !== 0 || e !== 0;
        }
        fixed32() {
          return this.view.getUint32((this.pos += 4) - 4, !0);
        }
        sfixed32() {
          return this.view.getInt32((this.pos += 4) - 4, !0);
        }
        fixed64() {
          return X9.uDec(this.sfixed32(), this.sfixed32());
        }
        sfixed64() {
          return X9.dec(this.sfixed32(), this.sfixed32());
        }
        float() {
          return this.view.getFloat32((this.pos += 4) - 4, !0);
        }
        double() {
          return this.view.getFloat64((this.pos += 8) - 8, !0);
        }
        bytes() {
          let t = this.uint32(),
            e = this.pos;
          return this.pos += t, this.assertBounds(), this.buf.subarray(e, e + t);
        }
        string() {
          return this.textDecoder.decode(this.bytes());
        }
      };
    }
  });
function Co1(t) {
  return t ? {
    ...n9o,
    ...t
  } : n9o;
}
function To1(t) {
  return t ? {
    ...i9o,
    ...t
  } : i9o;
}
function Eo1() {
  return {
    makeReadOptions: Co1,
    makeWriteOptions: To1,
    listUnknownFields(t) {
      return t[iBt] ?? [];
    },
    discardUnknownFields(t) {
      delete t[iBt];
    },
    writeUnknownFields(t, e) {
      const i = t[iBt];
      if (i) for (const r of i) e.tag(r.no, r.wireType).raw(r.data);
    },
    onUnknownField(t, e, n, i) {
      const r = t;
      Array.isArray(r[iBt]) || (r[iBt] = []), r[iBt].push({
        no: e,
        wireType: n,
        data: new Uint8Array(i)
      });
    },
    readMessage(t, e, n, i, r) {
      const s = t.getType(),
        o = r ? e.len : e.pos + n;
      let a, l;
      for (; e.pos < o && ([a, l] = e.tag(), !(r === !0 && l == zse.EndGroup));) {
        const c = s.fields.find(a);
        if (!c) {
          const u = e.skip(l, a);
          i.readUnknownFields && this.onUnknownField(t, a, l, u);
          continue;
        }
        cId(t, e, c, l, i);
      }
      if (r && (l != zse.EndGroup || a !== n)) throw new Error("invalid end group tag");
    },
    readField: cId,
    writeMessage(t, e, n) {
      const i = t.getType();
      for (const r of i.fields.byNumber()) {
        if (!iId(r, t)) {
          if (r.req) throw new Error(`cannot encode field ${i.typeName}.${r.name} to binary: required field not set`);
          continue;
        }
        const s = r.oneof ? t[r.oneof.localName].value : t[r.localName];
        uId(r, s, e, n);
      }
      return n.writeUnknownFields && this.writeUnknownFields(t, e), e;
    },
    writeField(t, e, n, i) {
      e !== void 0 && uId(t, e, n, i);
    }
  };
}
function cId(t, e, n, i, r) {
  let {
    repeated: s,
    localName: o
  } = n;
  switch (n.oneof && (t = t[n.oneof.localName], t.case != o && delete t.value, t.case = o, o = "value"), n.kind) {
    case "scalar":
    case "enum":
      const a = n.kind == "enum" ? Gc.INT32 : n.T;
      let l = K0r;
      if (n.kind == "scalar" && n.L > 0 && (l = xo1), s) {
        let h = t[o];
        if (i == zse.LengthDelimited && a != Gc.STRING && a != Gc.BYTES) {
          let f = e.uint32() + e.pos;
          for (; e.pos < f;) h.push(l(e, a));
        } else h.push(l(e, a));
      } else t[o] = l(e, a);
      break;
    case "message":
      const c = n.T;
      s ? t[o].push(V0r(e, new c(), r, n)) : gz(t[o]) ? V0r(e, t[o], r, n) : (t[o] = V0r(e, new c(), r, n), c.fieldWrapper && !n.oneof && !n.repeated && (t[o] = c.fieldWrapper.unwrapField(t[o])));
      break;
    case "map":
      let [u, d] = Io1(n, e, r);
      t[o][u] = d;
      break;
  }
}
function V0r(t, e, n, i) {
  const r = e.getType().runtime.bin,
    s = i?.delimited;
  return r.readMessage(e, t, s ? i.no : t.uint32(), n, s), e;
}
function Io1(t, e, n) {
  const i = e.uint32(),
    r = e.pos + i;
  let s, o;
  for (; e.pos < r;) {
    const [a] = e.tag();
    switch (a) {
      case 1:
        s = K0r(e, t.K);
        break;
      case 2:
        switch (t.V.kind) {
          case "scalar":
            o = K0r(e, t.V.T);
            break;
          case "enum":
            o = e.int32();
            break;
          case "message":
            o = V0r(e, new t.V.T(), n, void 0);
            break;
        }
        break;
    }
  }
  if (s === void 0 && (s = Lfn(t.K, Fbt.BIGINT)), typeof s != "string" && typeof s != "number" && (s = s.toString()), o === void 0) switch (t.V.kind) {
    case "scalar":
      o = Lfn(t.V.T, Fbt.BIGINT);
      break;
    case "enum":
      o = t.V.T.values[0].no;
      break;
    case "message":
      o = new t.V.T();
      break;
  }
  return [s, o];
}
function xo1(t, e) {
  const n = K0r(t, e);
  return typeof n == "bigint" ? n.toString() : n;
}
function K0r(t, e) {
  switch (e) {
    case Gc.STRING:
      return t.string();
    case Gc.BOOL:
      return t.bool();
    case Gc.DOUBLE:
      return t.double();
    case Gc.FLOAT:
      return t.float();
    case Gc.INT32:
      return t.int32();
    case Gc.INT64:
      return t.int64();
    case Gc.UINT64:
      return t.uint64();
    case Gc.FIXED64:
      return t.fixed64();
    case Gc.BYTES:
      return t.bytes();
    case Gc.FIXED32:
      return t.fixed32();
    case Gc.SFIXED32:
      return t.sfixed32();
    case Gc.SFIXED64:
      return t.sfixed64();
    case Gc.SINT64:
      return t.sint64();
    case Gc.UINT32:
      return t.uint32();
    case Gc.SINT32:
      return t.sint32();
  }
}
function uId(t, e, n, i) {
  Dj(e !== void 0);
  const r = t.repeated;
  switch (t.kind) {
    case "scalar":
    case "enum":
      let s = t.kind == "enum" ? Gc.INT32 : t.T;
      if (r) {
        if (Dj(Array.isArray(e)), t.packed) Ro1(n, s, t.no, e);else for (const o of e) Jni(n, s, t.no, o);
      } else Jni(n, s, t.no, e);
      break;
    case "message":
      if (r) {
        Dj(Array.isArray(e));
        for (const o of e) dId(n, i, t, o);
      } else dId(n, i, t, e);
      break;
    case "map":
      Dj(typeof e == "object" && e != null);
      for (const [o, a] of Object.entries(e)) Ao1(n, i, t, o, a);
      break;
  }
}
function Ao1(t, e, n, i, r) {
  t.tag(n.no, zse.LengthDelimited), t.fork();
  let s = i;
  switch (n.K) {
    case Gc.INT32:
    case Gc.FIXED32:
    case Gc.UINT32:
    case Gc.SFIXED32:
    case Gc.SINT32:
      s = Number.parseInt(i);
      break;
    case Gc.BOOL:
      Dj(i == "true" || i == "false"), s = i == "true";
      break;
  }
  switch (Jni(t, n.K, 1, s), n.V.kind) {
    case "scalar":
      Jni(t, n.V.T, 2, r);
      break;
    case "enum":
      Jni(t, Gc.INT32, 2, r);
      break;
    case "message":
      Dj(r !== void 0), t.tag(2, zse.LengthDelimited).bytes(r.toBinary(e));
      break;
  }
  t.join();
}
function dId(t, e, n, i) {
  const r = oId(n.T, i);
  n.delimited ? t.tag(n.no, zse.StartGroup).raw(r.toBinary(e)).tag(n.no, zse.EndGroup) : t.tag(n.no, zse.LengthDelimited).bytes(r.toBinary(e));
}
function Jni(t, e, n, i) {
  Dj(i !== void 0);
  let [r, s] = hId(e);
  t.tag(n, r)[s](i);
}
function Ro1(t, e, n, i) {
  if (!i.length) return;
  t.tag(n, zse.LengthDelimited).fork();
  let [, r] = hId(e);
  for (let s = 0; s < i.length; s++) t[r](i[s]);
  t.join();
}
function hId(t) {
  let e = zse.Varint;
  switch (t) {
    case Gc.BYTES:
    case Gc.STRING:
      e = zse.LengthDelimited;
      break;
    case Gc.DOUBLE:
    case Gc.FIXED64:
    case Gc.SFIXED64:
      e = zse.Bit64;
      break;
    case Gc.FIXED32:
    case Gc.SFIXED32:
    case Gc.FLOAT:
      e = zse.Bit32;
      break;
  }
  const n = Gc[t].toLowerCase();
  return [e, n];
}
var iBt,
  n9o,
  i9o,
  Po1 = L({
    "binary-format.js"() {
      "use strict";

      E(), t9o(), K4o(), Ubt(), A$e(), sId(), t6e(), $bt(), iBt = Symbol("@bufbuild/protobuf/unknown-fields"), n9o = {
        readUnknownFields: !0,
        readerFactory: t => new e9o(t)
      }, i9o = {
        writeUnknownFields: !0,
        writerFactory: () => new J4o()
      };
    }
  });
function Mo1() {
  return {
    setEnumType: GEd,
    initPartial(t, e) {
      if (t === void 0) return;
      const n = e.getType();
      for (const i of n.fields.byMember()) {
        const r = i.localName,
          s = e,
          o = t;
        if (o[r] != null) switch (i.kind) {
          case "oneof":
            const a = o[r].case;
            if (a === void 0) continue;
            const l = i.findField(a);
            let c = o[r].value;
            l && l.kind == "message" && !gz(c, l.T) ? c = new l.T(c) : l && l.kind === "scalar" && l.T === Gc.BYTES && (c = eii(c)), s[r] = {
              case: a,
              value: c
            };
            break;
          case "scalar":
          case "enum":
            let u = o[r];
            i.T === Gc.BYTES && (u = i.repeated ? u.map(eii) : eii(u)), s[r] = u;
            break;
          case "map":
            switch (i.V.kind) {
              case "scalar":
              case "enum":
                if (i.V.T === Gc.BYTES) for (const [p, f] of Object.entries(o[r])) s[r][p] = eii(f);else Object.assign(s[r], o[r]);
                break;
              case "message":
                const h = i.V.T;
                for (const p of Object.keys(o[r])) {
                  let f = o[r][p];
                  h.fieldWrapper || (f = new h(f)), s[r][p] = f;
                }
                break;
            }
            break;
          case "message":
            const d = i.T;
            if (i.repeated) s[r] = o[r].map(h => gz(h, d) ? h : new d(h));else {
              const h = o[r];
              d.fieldWrapper ? d.typeName === "google.protobuf.BytesValue" ? s[r] = eii(h) : s[r] = h : s[r] = gz(h, d) ? h : new d(h);
            }
            break;
        }
      }
    },
    equals(t, e, n) {
      return e === n ? !0 : !e || !n ? !1 : t.fields.byMember().every(i => {
        const r = e[i.localName],
          s = n[i.localName];
        if (i.repeated) {
          if (r.length !== s.length) return !1;
          switch (i.kind) {
            case "message":
              return r.every((o, a) => i.T.equals(o, s[a]));
            case "scalar":
              return r.every((o, a) => Bbt(i.T, o, s[a]));
            case "enum":
              return r.every((o, a) => Bbt(Gc.INT32, o, s[a]));
          }
          throw new Error(`repeated cannot contain ${i.kind}`);
        }
        switch (i.kind) {
          case "message":
            return i.T.equals(r, s);
          case "enum":
            return Bbt(Gc.INT32, r, s);
          case "scalar":
            return Bbt(i.T, r, s);
          case "oneof":
            if (r.case !== s.case) return !1;
            const o = i.findField(r.case);
            if (o === void 0) return !0;
            switch (o.kind) {
              case "message":
                return o.T.equals(r.value, s.value);
              case "enum":
                return Bbt(Gc.INT32, r.value, s.value);
              case "scalar":
                return Bbt(o.T, r.value, s.value);
            }
            throw new Error(`oneof cannot contain ${o.kind}`);
          case "map":
            const a = Object.keys(r).concat(Object.keys(s));
            switch (i.V.kind) {
              case "message":
                const l = i.V.T;
                return a.every(u => l.equals(r[u], s[u]));
              case "enum":
                return a.every(u => Bbt(Gc.INT32, r[u], s[u]));
              case "scalar":
                const c = i.V.T;
                return a.every(u => Bbt(c, r[u], s[u]));
            }
            break;
        }
      });
    },
    clone(t) {
      const e = t.getType(),
        n = new e(),
        i = n;
      for (const r of e.fields.byMember()) {
        const s = t[r.localName];
        let o;
        if (r.repeated) o = s.map(Y0r);else if (r.kind == "map") {
          o = i[r.localName];
          for (const [a, l] of Object.entries(s)) o[a] = Y0r(l);
        } else r.kind == "oneof" ? o = r.findField(s.case) ? {
          case: s.case,
          value: Y0r(s.value)
        } : {
          case: void 0
        } : o = Y0r(s);
        i[r.localName] = o;
      }
      for (const r of e.runtime.bin.listUnknownFields(t)) e.runtime.bin.onUnknownField(i, r.no, r.wireType, r.data);
      return n;
    }
  };
}
function Y0r(t) {
  if (t === void 0) return t;
  if (gz(t)) return t.clone();
  if (t instanceof Uint8Array) {
    const e = new Uint8Array(t.byteLength);
    return e.set(t), e;
  }
  return t;
}
function eii(t) {
  return t instanceof Uint8Array ? t : new Uint8Array(t);
}
var Do1 = L({
  "util-common.js"() {
    "use strict";

    E(), W4o(), Ubt(), t6e(), $bt();
  }
});
function pId(t, e, n) {
  return {
    syntax: t,
    json: yo1(),
    bin: Eo1(),
    util: {
      ...Mo1(),
      newFieldList: e,
      initFields: n
    },
    makeMessageType(i, r, s) {
      return so1(this, i, r, s);
    },
    makeEnum: ro1,
    makeEnumType: qEd,
    getEnumType: WEd,
    makeExtension(i, r, s) {
      return ho1(this, i, r, s);
    }
  };
}
var mId = L({
    "proto-runtime.js"() {
      "use strict";

      E(), W4o(), oo1(), V4o(), wo1(), Po1(), Do1();
    }
  }),
  r9o,
  fId = L({
    "field-list.js"() {
      "use strict";

      E(), r9o = class {
        constructor(t, e) {
          this._fields = t, this._normalizer = e;
        }
        findJsonName(t) {
          if (!this.jsonNames) {
            const e = {};
            for (const n of this.list()) e[n.jsonName] = e[n.name] = n;
            this.jsonNames = e;
          }
          return this.jsonNames[t];
        }
        find(t) {
          if (!this.numbers) {
            const e = {};
            for (const n of this.list()) e[n.no] = n;
            this.numbers = e;
          }
          return this.numbers[t];
        }
        list() {
          return this.all || (this.all = this._normalizer(this._fields)), this.all;
        }
        byNumber() {
          return this.numbersAsc || (this.numbersAsc = this.list().concat().sort((t, e) => t.no - e.no)), this.numbersAsc;
        }
        byMember() {
          if (!this.members) {
            this.members = [];
            const t = this.members;
            let e;
            for (const n of this.list()) n.oneof ? n.oneof !== e && (e = n.oneof, t.push(e)) : t.push(n);
          }
          return this.members;
        }
      };
    }
  });
function gId(t, e) {
  const n = vId(t);
  return e ? n : kId(SId(n));
}
function No1(t) {
  return gId(t, !1);
}
function vId(t) {
  let e = !1;
  const n = [];
  for (let i = 0; i < t.length; i++) {
    let r = t.charAt(i);
    switch (r) {
      case "_":
        e = !0;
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
        n.push(r), e = !1;
        break;
      default:
        e && (e = !1, r = r.toUpperCase()), n.push(r);
        break;
    }
  }
  return n.join("");
}
var _Id,
  bId,
  yId,
  s9o,
  SId,
  kId,
  tii = L({
    "names.js"() {
      "use strict";

      E(), _Id = vId, bId = new Set(["constructor", "toString", "toJSON", "valueOf"]), yId = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]), s9o = t => `${t}$`, SId = t => yId.has(t) ? s9o(t) : t, kId = t => bId.has(t) ? s9o(t) : t;
    }
  }),
  wId,
  Lo1 = L({
    "field.js"() {
      "use strict";

      E(), tii(), A$e(), wId = class {
        constructor(t) {
          this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = t, this.localName = No1(t);
        }
        addField(t) {
          Dj(t.oneof === this, `field ${t.name} not one of ${this.name}`), this.fields.push(t);
        }
        findField(t) {
          if (!this._lookup) {
            this._lookup = Object.create(null);
            for (let e = 0; e < this.fields.length; e++) this._lookup[this.fields[e].localName] = this.fields[e];
          }
          return this._lookup[t];
        }
      };
    }
  });
function CId(t, e) {
  const n = [];
  let i;
  for (const r of typeof t == "function" ? t() : t) {
    const s = r;
    if (s.localName = gId(r.name, r.oneof !== void 0), s.jsonName = r.jsonName ?? _Id(r.name), s.repeated = r.repeated ?? !1, r.kind == "scalar" && (s.L = r.L ?? Fbt.BIGINT), s.delimited = r.delimited ?? !1, s.req = r.req ?? !1, s.opt = r.opt ?? !1, r.packed === void 0 && (e ? s.packed = r.kind == "enum" || r.kind == "scalar" && r.T != Gc.BYTES && r.T != Gc.STRING : s.packed = !1), r.oneof !== void 0) {
      const o = typeof r.oneof == "string" ? r.oneof : r.oneof.name;
      (!i || i.name != o) && (i = new wId(o)), s.oneof = i, i.addField(s);
    }
    n.push(s);
  }
  return n;
}