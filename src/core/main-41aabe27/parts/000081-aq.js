function aq(e, t, n, r, s) {
  let i = n.localName;
  if (n.repeated) {
    if (Tn(n.kind != "map"), t === null) return;
    if (!Array.isArray(t)) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${Xi(t)}`);
    const a = e[i];
    for (const o of t) {
      if (o === null) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${Xi(o)}`);
      switch (n.kind) {
        case "message":
          a.push(n.T.fromJson(o, r));
          break;
        case "enum":
          const l = hP(n.T, o, r.ignoreUnknownFields, !0);
          l !== Hh && a.push(l);
          break;
        case "scalar":
          try {
            a.push($h(n.T, o, n.L, !0));
          } catch (d) {
            let u = `cannot decode field ${s.typeName}.${n.name} from JSON: ${Xi(o)}`;
            throw d instanceof Error && d.message.length > 0 && (u += `: ${d.message}`), new Error(u);
          }
          break;
      }
    }
  } else if (n.kind == "map") {
    if (t === null) return;
    if (typeof t != "object" || Array.isArray(t)) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${Xi(t)}`);
    const a = e[i];
    for (const [o, l] of Object.entries(t)) {
      if (l === null) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: map value null`);
      let d;
      try {
        d = HYe(n.K, o);
      } catch (u) {
        let m = `cannot decode map key for field ${s.typeName}.${n.name} from JSON: ${Xi(t)}`;
        throw u instanceof Error && u.message.length > 0 && (m += `: ${u.message}`), new Error(m);
      }
      switch (n.V.kind) {
        case "message":
          a[d] = n.V.T.fromJson(l, r);
          break;
        case "enum":
          const u = hP(n.V.T, l, r.ignoreUnknownFields, !0);
          u !== Hh && (a[d] = u);
          break;
        case "scalar":
          try {
            a[d] = $h(n.V.T, l, yo.BIGINT, !0);
          } catch (m) {
            let f = `cannot decode map value for field ${s.typeName}.${n.name} from JSON: ${Xi(t)}`;
            throw m instanceof Error && m.message.length > 0 && (f += `: ${m.message}`), new Error(f);
          }
          break;
      }
    }
  } else switch (n.oneof && (e = e[n.oneof.localName] = {
    case: i
  }, i = "value"), n.kind) {
    case "message":
      const a = n.T;
      if (t === null && a.typeName != "google.protobuf.Value") return;
      let o = e[i];
      qc(o) ? o.fromJson(t, r) : (e[i] = o = a.fromJson(t, r), a.fieldWrapper && !n.oneof && (e[i] = a.fieldWrapper.unwrapField(o)));
      break;
    case "enum":
      const l = hP(n.T, t, r.ignoreUnknownFields, !1);
      switch (l) {
        case jh:
          rq(n, e);
          break;
        case Hh:
          break;
        default:
          e[i] = l;
          break;
      }
      break;
    case "scalar":
      try {
        const d = $h(n.T, t, n.L, !1);
        switch (d) {
          case jh:
            rq(n, e);
            break;
          default:
            e[i] = d;
            break;
        }
      } catch (d) {
        let u = `cannot decode field ${s.typeName}.${n.name} from JSON: ${Xi(t)}`;
        throw d instanceof Error && d.message.length > 0 && (u += `: ${d.message}`), new Error(u);
      }
      break;
  }
}
function HYe(e, t) {
  if (e === V.BOOL) switch (t) {
    case "true":
      t = !0;
      break;
    case "false":
      t = !1;
      break;
  }
  return $h(e, t, yo.BIGINT, !0).toString();
}
function $h(e, t, n, r) {
  if (t === null) return r ? cu(e, n) : jh;
  switch (e) {
    case V.DOUBLE:
    case V.FLOAT:
      if (t === "NaN") return Number.NaN;
      if (t === "Infinity") return Number.POSITIVE_INFINITY;
      if (t === "-Infinity") return Number.NEGATIVE_INFINITY;
      if (t === "" || typeof t == "string" && t.trim().length !== t.length || typeof t != "string" && typeof t != "number") break;
      const s = Number(t);
      if (Number.isNaN(s) || !Number.isFinite(s)) break;
      return e == V.FLOAT && UH(s), s;
    case V.INT32:
    case V.FIXED32:
    case V.SFIXED32:
    case V.SINT32:
    case V.UINT32:
      let i;
      if (typeof t == "number" ? i = t : typeof t == "string" && t.length > 0 && t.trim().length === t.length && (i = Number(t)), i === void 0) break;
      return e == V.UINT32 || e == V.FIXED32 ? iP(i) : Ey(i), i;
    case V.INT64:
    case V.SFIXED64:
    case V.SINT64:
      if (typeof t != "number" && typeof t != "string") break;
      const a = An.parse(t);
      return n ? a.toString() : a;
    case V.FIXED64:
    case V.UINT64:
      if (typeof t != "number" && typeof t != "string") break;
      const o = An.uParse(t);
      return n ? o.toString() : o;
    case V.BOOL:
      if (typeof t != "boolean") break;
      return t;
    case V.STRING:
      if (typeof t != "string") break;
      try {
        encodeURIComponent(t);
      } catch {
        throw new Error("invalid UTF8");
      }
      return t;
    case V.BYTES:
      if (t === "") return new Uint8Array(0);
      if (typeof t != "string") break;
      return lu.dec(t);
  }
  throw new Error();
}
function hP(e, t, n, r) {
  if (t === null) return e.typeName == "google.protobuf.NullValue" ? 0 : r ? e.values[0].no : jh;
  switch (typeof t) {
    case "number":
      if (Number.isInteger(t)) return t;
      break;
    case "string":
      const s = e.findName(t);
      if (s !== void 0) return s.no;
      if (n) return Hh;
      break;
  }
  throw new Error(`cannot decode enum ${e.typeName} from JSON: ${Xi(t)}`);
}
function qYe(e) {
  return e.repeated || e.kind == "map" ? !0 : !(e.oneof || e.kind == "message" || e.opt || e.req);
}
function oq(e, t, n) {
  if (e.kind == "map") {
    Tn(typeof t == "object" && t != null);
    const r = {},
      s = Object.entries(t);
    switch (e.V.kind) {
      case "scalar":
        for (const [a, o] of s) r[a.toString()] = by(e.V.T, o);
        break;
      case "message":
        for (const [a, o] of s) r[a.toString()] = o.toJson(n);
        break;
      case "enum":
        const i = e.V.T;
        for (const [a, o] of s) r[a.toString()] = gP(i, o, n.enumAsInteger);
        break;
    }
    return n.emitDefaultValues || s.length > 0 ? r : void 0;
  }
  if (e.repeated) {
    Tn(Array.isArray(t));
    const r = [];
    switch (e.kind) {
      case "scalar":
        for (let s = 0; s < t.length; s++) r.push(by(e.T, t[s]));
        break;
      case "enum":
        for (let s = 0; s < t.length; s++) r.push(gP(e.T, t[s], n.enumAsInteger));
        break;
      case "message":
        for (let s = 0; s < t.length; s++) r.push(t[s].toJson(n));
        break;
    }
    return n.emitDefaultValues || r.length > 0 ? r : void 0;
  }
  switch (e.kind) {
    case "scalar":
      return by(e.T, t);
    case "enum":
      return gP(e.T, t, n.enumAsInteger);
    case "message":
      return iq(e.T, t).toJson(n);
  }
}
function gP(e, t, n) {
  return Tn(typeof t == "number"), e.typeName == "google.protobuf.NullValue" ? null : n ? t : e.findNumber(t)?.name ?? t;
}
function by(e, t) {
  switch (e) {
    case V.INT32:
    case V.SFIXED32:
    case V.SINT32:
    case V.FIXED32:
    case V.UINT32:
      return Tn(typeof t == "number"), t;
    case V.FLOAT:
    case V.DOUBLE:
      return Tn(typeof t == "number"), Number.isNaN(t) ? "NaN" : t === Number.POSITIVE_INFINITY ? "Infinity" : t === Number.NEGATIVE_INFINITY ? "-Infinity" : t;
    case V.STRING:
      return Tn(typeof t == "string"), t;
    case V.BOOL:
      return Tn(typeof t == "boolean"), t;
    case V.UINT64:
    case V.FIXED64:
    case V.INT64:
    case V.SFIXED64:
    case V.SINT64:
      return Tn(typeof t == "bigint" || typeof t == "string" || typeof t == "number"), t.toString();
    case V.BYTES:
      return Tn(t instanceof Uint8Array), lu.enc(t);
  }
}
var fP,
  _P,
  jh,
  Hh,
  KYe = g({
    "json-format.js"() {
      "use strict";

      p(), Yi(), So(), mP(), uP(), tq(), sq(), pP(), Eo(), Eo(), fi(), bo(), fP = {
        ignoreUnknownFields: !1
      }, _P = {
        emitDefaultValues: !1,
        enumAsInteger: !1,
        useProtoFieldName: !1,
        prettySpaces: 0
      }, jh = Symbol(), Hh = Symbol();
    }
  }),
  Kr,
  cq,
  lq,
  vP = g({
    "binary-encoding.js"() {
      "use strict";

      p(), JH(), Yi(), So(), Kr = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(Kr || {}), cq = class {
        constructor(e) {
          this.stack = [], this.textEncoder = e ?? new TextEncoder(), this.chunks = [], this.buf = [];
        }
        finish() {
          this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
          let e = 0;
          for (let r = 0; r < this.chunks.length; r++) e += this.chunks[r].length;
          let t = new Uint8Array(e),
            n = 0;
          for (let r = 0; r < this.chunks.length; r++) t.set(this.chunks[r], n), n += this.chunks[r].length;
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
          for (iP(e); e > 127;) this.buf.push(e & 127 | 128), e = e >>> 7;
          return this.buf.push(e), this;
        }
        int32(e) {
          return Ey(e), YH(e, this.buf), this;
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
          UH(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
        }
        double(e) {
          let t = new Uint8Array(8);
          return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
        }
        fixed32(e) {
          iP(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
        }
        sfixed32(e) {
          Ey(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
        }
        sint32(e) {
          return Ey(e), e = (e << 1 ^ e >> 31) >>> 0, YH(e, this.buf), this;
        }
        sfixed64(e) {
          let t = new Uint8Array(8),
            n = new DataView(t.buffer),
            r = An.enc(e);
          return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
        }
        fixed64(e) {
          let t = new Uint8Array(8),
            n = new DataView(t.buffer),
            r = An.uEnc(e);
          return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
        }
        int64(e) {
          let t = An.enc(e);
          return cP(t.lo, t.hi, this.buf), this;
        }
        sint64(e) {
          let t = An.enc(e),
            n = t.hi >> 31,
            r = t.lo << 1 ^ n,
            s = (t.hi << 1 | t.lo >>> 31) ^ n;
          return cP(r, s, this.buf), this;
        }
        uint64(e) {
          let t = An.uEnc(e);
          return cP(t.lo, t.hi, this.buf), this;
        }
      }, lq = class {
        constructor(e, t) {
          this.varint64 = PYe, this.uint32 = OYe, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = t ?? new TextDecoder();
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
              let r = this.uint32();
              this.pos += r;
              break;
            case 3:
              for (;;) {
                const [s, i] = this.tag();
                if (i === 4) {
                  if (t !== void 0 && s !== t) throw new Error("invalid end group tag");
                  break;
                }
                this.skip(i, s);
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
          return An.dec(...this.varint64());
        }
        uint64() {
          return An.uDec(...this.varint64());
        }
        sint64() {
          let [e, t] = this.varint64(),
            n = -(e & 1);
          return e = (e >>> 1 | (t & 1) << 31) ^ n, t = t >>> 1 ^ n, An.dec(e, t);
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
          return An.uDec(this.sfixed32(), this.sfixed32());
        }
        sfixed64() {
          return An.dec(this.sfixed32(), this.sfixed32());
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
      };
    }
  });
function zYe(e) {
  return e ? {
    ...TP,
    ...e
  } : TP;
}
function YYe(e) {
  return e ? {
    ...kP,
    ...e
  } : kP;
}
function JYe() {
  return {
    makeReadOptions: zYe,
    makeWriteOptions: YYe,
    listUnknownFields(e) {
      return e[Kc] ?? [];
    },
    discardUnknownFields(e) {
      delete e[Kc];
    },
    writeUnknownFields(e, t) {
      const r = e[Kc];
      if (r) for (const s of r) t.tag(s.no, s.wireType).raw(s.data);
    },
    onUnknownField(e, t, n, r) {
      const s = e;
      Array.isArray(s[Kc]) || (s[Kc] = []), s[Kc].push({
        no: t,
        wireType: n,
        data: new Uint8Array(r)
      });
    },
    readMessage(e, t, n, r, s) {
      const i = e.getType(),
        a = s ? t.len : t.pos + n;
      let o, l;
      for (; t.pos < a && ([o, l] = t.tag(), !(s === !0 && l == Kr.EndGroup));) {
        const d = i.fields.find(o);
        if (!d) {
          const u = t.skip(l, o);
          r.readUnknownFields && this.onUnknownField(e, o, l, u);
          continue;
        }
        dq(e, t, d, l, r);
      }
      if (s && (l != Kr.EndGroup || o !== n)) throw new Error("invalid end group tag");
    },
    readField: dq,
    writeMessage(e, t, n) {
      const r = e.getType();
      for (const s of r.fields.byNumber()) {
        if (!nq(s, e)) {
          if (s.req) throw new Error(`cannot encode field ${r.typeName}.${s.name} to binary: required field not set`);
          continue;
        }
        const i = s.oneof ? e[s.oneof.localName].value : e[s.localName];
        uq(s, i, t, n);
      }
      return n.writeUnknownFields && this.writeUnknownFields(e, t), t;
    },
    writeField(e, t, n, r) {
      t !== void 0 && uq(e, t, n, r);
    }
  };
}
function dq(e, t, n, r, s) {
  let {
    repeated: i,
    localName: a
  } = n;
  switch (n.oneof && (e = e[n.oneof.localName], e.case != a && delete e.value, e.case = a, a = "value"), n.kind) {
    case "scalar":
    case "enum":
      const o = n.kind == "enum" ? V.INT32 : n.T;
      let l = Cy;
      if (n.kind == "scalar" && n.L > 0 && (l = QYe), i) {
        let f = e[a];
        if (r == Kr.LengthDelimited && o != V.STRING && o != V.BYTES) {
          let T = t.uint32() + t.pos;
          for (; t.pos < T;) f.push(l(t, o));
        } else f.push(l(t, o));
      } else e[a] = l(t, o);
      break;
    case "message":
      const d = n.T;
      i ? e[a].push(Ry(t, new d(), s, n)) : qc(e[a]) ? Ry(t, e[a], s, n) : (e[a] = Ry(t, new d(), s, n), d.fieldWrapper && !n.oneof && !n.repeated && (e[a] = d.fieldWrapper.unwrapField(e[a])));
      break;
    case "map":
      let [u, m] = XYe(n, t, s);
      e[a][u] = m;
      break;
  }
}
function Ry(e, t, n, r) {
  const s = t.getType().runtime.bin,
    i = r?.delimited;
  return s.readMessage(t, e, i ? r.no : e.uint32(), n, i), t;
}
function XYe(e, t, n) {
  const r = t.uint32(),
    s = t.pos + r;
  let i, a;
  for (; t.pos < s;) {
    const [o] = t.tag();
    switch (o) {
      case 1:
        i = Cy(t, e.K);
        break;
      case 2:
        switch (e.V.kind) {
          case "scalar":
            a = Cy(t, e.V.T);
            break;
          case "enum":
            a = t.int32();
            break;
          case "message":
            a = Ry(t, new e.V.T(), n, void 0);
            break;
        }
        break;
    }
  }
  if (i === void 0 && (i = cu(e.K, yo.BIGINT)), typeof i != "string" && typeof i != "number" && (i = i.toString()), a === void 0) switch (e.V.kind) {
    case "scalar":
      a = cu(e.V.T, yo.BIGINT);
      break;
    case "enum":
      a = e.V.T.values[0].no;
      break;
    case "message":
      a = new e.V.T();
      break;
  }
  return [i, a];
}
function QYe(e, t) {
  const n = Cy(e, t);
  return typeof n == "bigint" ? n.toString() : n;
}
function Cy(e, t) {
  switch (t) {
    case V.STRING:
      return e.string();
    case V.BOOL:
      return e.bool();
    case V.DOUBLE:
      return e.double();
    case V.FLOAT:
      return e.float();
    case V.INT32:
      return e.int32();
    case V.INT64:
      return e.int64();
    case V.UINT64:
      return e.uint64();
    case V.FIXED64:
      return e.fixed64();
    case V.BYTES:
      return e.bytes();
    case V.FIXED32:
      return e.fixed32();
    case V.SFIXED32:
      return e.sfixed32();
    case V.SFIXED64:
      return e.sfixed64();
    case V.SINT64:
      return e.sint64();
    case V.UINT32:
      return e.uint32();
    case V.SINT32:
      return e.sint32();
  }
}
function uq(e, t, n, r) {
  Tn(t !== void 0);
  const s = e.repeated;
  switch (e.kind) {
    case "scalar":
    case "enum":
      let i = e.kind == "enum" ? V.INT32 : e.T;
      if (s) {
        if (Tn(Array.isArray(t)), e.packed) eJe(n, i, e.no, t);else for (const a of t) qh(n, i, e.no, a);
      } else qh(n, i, e.no, t);
      break;
    case "message":
      if (s) {
        Tn(Array.isArray(t));
        for (const a of t) mq(n, r, e, a);
      } else mq(n, r, e, t);
      break;
    case "map":
      Tn(typeof t == "object" && t != null);
      for (const [a, o] of Object.entries(t)) ZYe(n, r, e, a, o);
      break;
  }
}
function ZYe(e, t, n, r, s) {
  e.tag(n.no, Kr.LengthDelimited), e.fork();
  let i = r;
  switch (n.K) {
    case V.INT32:
    case V.FIXED32:
    case V.UINT32:
    case V.SFIXED32:
    case V.SINT32:
      i = Number.parseInt(r);
      break;
    case V.BOOL:
      Tn(r == "true" || r == "false"), i = r == "true";
      break;
  }
  switch (qh(e, n.K, 1, i), n.V.kind) {
    case "scalar":
      qh(e, n.V.T, 2, s);
      break;
    case "enum":
      qh(e, V.INT32, 2, s);
      break;
    case "message":
      Tn(s !== void 0), e.tag(2, Kr.LengthDelimited).bytes(s.toBinary(t));
      break;
  }
  e.join();
}
function mq(e, t, n, r) {
  const s = iq(n.T, r);
  n.delimited ? e.tag(n.no, Kr.StartGroup).raw(s.toBinary(t)).tag(n.no, Kr.EndGroup) : e.tag(n.no, Kr.LengthDelimited).bytes(s.toBinary(t));
}
function qh(e, t, n, r) {
  Tn(r !== void 0);
  let [s, i] = pq(t);
  e.tag(n, s)[i](r);
}
function eJe(e, t, n, r) {
  if (!r.length) return;
  e.tag(n, Kr.LengthDelimited).fork();
  let [, s] = pq(t);
  for (let i = 0; i < r.length; i++) e[s](r[i]);
  e.join();
}
function pq(e) {
  let t = Kr.Varint;
  switch (e) {
    case V.BYTES:
    case V.STRING:
      t = Kr.LengthDelimited;
      break;
    case V.DOUBLE:
    case V.FIXED64:
    case V.SFIXED64:
      t = Kr.Bit64;
      break;
    case V.FIXED32:
    case V.SFIXED32:
    case V.FLOAT:
      t = Kr.Bit32;
      break;
  }
  const n = V[e].toLowerCase();
  return [t, n];
}
var Kc,
  TP,
  kP,
  tJe = g({
    "binary-format.js"() {
      "use strict";

      p(), vP(), pP(), Eo(), Yi(), sq(), fi(), bo(), Kc = Symbol("@bufbuild/protobuf/unknown-fields"), TP = {
        readUnknownFields: !0,
        readerFactory: e => new lq(e)
      }, kP = {
        writeUnknownFields: !0,
        writerFactory: () => new cq()
      };
    }
  });
function nJe() {
  return {
    setEnumType: $H,
    initPartial(e, t) {
      if (e === void 0) return;
      const n = t.getType();
      for (const r of n.fields.byMember()) {
        const s = r.localName,
          i = t,
          a = e;
        if (a[s] != null) switch (r.kind) {
          case "oneof":
            const o = a[s].case;
            if (o === void 0) continue;
            const l = r.findField(o);
            let d = a[s].value;
            l && l.kind == "message" && !qc(d, l.T) ? d = new l.T(d) : l && l.kind === "scalar" && l.T === V.BYTES && (d = Kh(d)), i[s] = {
              case: o,
              value: d
            };
            break;
          case "scalar":
          case "enum":
            let u = a[s];
            r.T === V.BYTES && (u = r.repeated ? u.map(Kh) : Kh(u)), i[s] = u;
            break;
          case "map":
            switch (r.V.kind) {
              case "scalar":
              case "enum":
                if (r.V.T === V.BYTES) for (const [v, T] of Object.entries(a[s])) i[s][v] = Kh(T);else Object.assign(i[s], a[s]);
                break;
              case "message":
                const f = r.V.T;
                for (const v of Object.keys(a[s])) {
                  let T = a[s][v];
                  f.fieldWrapper || (T = new f(T)), i[s][v] = T;
                }
                break;
            }
            break;
          case "message":
            const m = r.T;
            if (r.repeated) i[s] = a[s].map(f => qc(f, m) ? f : new m(f));else {
              const f = a[s];
              m.fieldWrapper ? m.typeName === "google.protobuf.BytesValue" ? i[s] = Kh(f) : i[s] = f : i[s] = qc(f, m) ? f : new m(f);
            }
            break;
        }
      }
    },
    equals(e, t, n) {
      return t === n ? !0 : !t || !n ? !1 : e.fields.byMember().every(r => {
        const s = t[r.localName],
          i = n[r.localName];
        if (r.repeated) {
          if (s.length !== i.length) return !1;
          switch (r.kind) {
            case "message":
              return s.every((a, o) => r.T.equals(a, i[o]));
            case "scalar":
              return s.every((a, o) => wo(r.T, a, i[o]));
            case "enum":
              return s.every((a, o) => wo(V.INT32, a, i[o]));
          }
          throw new Error(`repeated cannot contain ${r.kind}`);
        }
        switch (r.kind) {
          case "message":
            return r.T.equals(s, i);
          case "enum":
            return wo(V.INT32, s, i);
          case "scalar":
            return wo(r.T, s, i);
          case "oneof":
            if (s.case !== i.case) return !1;
            const a = r.findField(s.case);
            if (a === void 0) return !0;
            switch (a.kind) {
              case "message":
                return a.T.equals(s.value, i.value);
              case "enum":
                return wo(V.INT32, s.value, i.value);
              case "scalar":
                return wo(a.T, s.value, i.value);
            }
            throw new Error(`oneof cannot contain ${a.kind}`);
          case "map":
            const o = Object.keys(s).concat(Object.keys(i));
            switch (r.V.kind) {
              case "message":
                const l = r.V.T;
                return o.every(u => l.equals(s[u], i[u]));
              case "enum":
                return o.every(u => wo(V.INT32, s[u], i[u]));
              case "scalar":
                const d = r.V.T;
                return o.every(u => wo(d, s[u], i[u]));
            }
            break;
        }
      });
    },
    clone(e) {
      const t = e.getType(),
        n = new t(),
        r = n;
      for (const s of t.fields.byMember()) {
        const i = e[s.localName];
        let a;
        if (s.repeated) a = i.map(Iy);else if (s.kind == "map") {
          a = r[s.localName];
          for (const [o, l] of Object.entries(i)) a[o] = Iy(l);
        } else s.kind == "oneof" ? a = s.findField(i.case) ? {
          case: i.case,
          value: Iy(i.value)
        } : {
          case: void 0
        } : a = Iy(i);
        r[s.localName] = a;
      }
      for (const s of t.runtime.bin.listUnknownFields(e)) t.runtime.bin.onUnknownField(r, s.no, s.wireType, s.data);
      return n;
    }
  };
}
function Iy(e) {
  if (e === void 0) return e;
  if (qc(e)) return e.clone();
  if (e instanceof Uint8Array) {
    const t = new Uint8Array(e.byteLength);
    return t.set(e), t;
  }
  return e;
}
function Kh(e) {
  return e instanceof Uint8Array ? e : new Uint8Array(e);
}
var rJe = g({
  "util-common.js"() {
    "use strict";

    p(), oP(), Eo(), fi(), bo();
  }
});
function hq(e, t, n) {
  return {
    syntax: e,
    json: jYe(),
    bin: JYe(),
    util: {
      ...nJe(),
      newFieldList: t,
      initFields: n
    },
    makeMessageType(r, s, i) {
      return AYe(this, r, s, i);
    },
    makeEnum: IYe,
    makeEnumType: jH,
    getEnumType: VH,
    makeExtension(r, s, i) {
      return UYe(this, r, s, i);
    }
  };
}
var gq = g({
    "proto-runtime.js"() {
      "use strict";

      p(), oP(), MYe(), uP(), KYe(), tJe(), rJe();
    }
  }),
  SP,
  fq = g({
    "field-list.js"() {
      "use strict";

      p(), SP = class {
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
    }
  });
function _q(e, t) {
  const n = vq(e);
  return t ? n : wq(yq(n));
}
function sJe(e) {
  return _q(e, !1);
}
function vq(e) {
  let t = !1;
  const n = [];
  for (let r = 0; r < e.length; r++) {
    let s = e.charAt(r);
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
var Tq,
  kq,
  Sq,
  yP,
  yq,
  wq,
  zh = g({
    "names.js"() {
      "use strict";

      p(), Tq = vq, kq = new Set(["constructor", "toString", "toJSON", "valueOf"]), Sq = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]), yP = e => `${e}$`, yq = e => Sq.has(e) ? yP(e) : e, wq = e => kq.has(e) ? yP(e) : e;
    }
  }),
  Eq,
  iJe = g({
    "field.js"() {
      "use strict";

      p(), zh(), Yi(), Eq = class {
        constructor(e) {
          this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = sJe(e);
        }
        addField(e) {
          Tn(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
        }
        findField(e) {
          if (!this._lookup) {
            this._lookup = Object.create(null);
            for (let t = 0; t < this.fields.length; t++) this._lookup[this.fields[t].localName] = this.fields[t];
          }
          return this._lookup[e];
        }
      };
    }
  });
function bq(e, t) {
  const n = [];
  let r;
  for (const s of typeof e == "function" ? e() : e) {
    const i = s;
    if (i.localName = _q(s.name, s.oneof !== void 0), i.jsonName = s.jsonName ?? Tq(s.name), i.repeated = s.repeated ?? !1, s.kind == "scalar" && (i.L = s.L ?? yo.BIGINT), i.delimited = s.delimited ?? !1, i.req = s.req ?? !1, i.opt = s.opt ?? !1, s.packed === void 0 && (t ? i.packed = s.kind == "enum" || s.kind == "scalar" && s.T != V.BYTES && s.T != V.STRING : i.packed = !1), s.oneof !== void 0) {
      const a = typeof s.oneof == "string" ? s.oneof : s.oneof.name;
      (!r || r.name != a) && (r = new Eq(a)), i.oneof = r, r.addField(i);
    }
    n.push(i);
  }
  return n;
}