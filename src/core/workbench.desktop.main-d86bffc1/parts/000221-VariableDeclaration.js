var Kps = W({
    "extensions.js"() {
      "use strict";

      I(), VXe();
    }
  }),
  eDe,
  Dkn,
  qXe,
  _Ti = W({
    "proto-base64.js"() {
      "use strict";

      I(), eDe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), Dkn = [];
      for (let e = 0; e < eDe.length; e++) Dkn[eDe[e].charCodeAt(0)] = e;
      Dkn[45] = eDe.indexOf("+"), Dkn[95] = eDe.indexOf("/"), qXe = {
        dec(e) {
          let t = e.length * 3 / 4;
          e[e.length - 2] == "=" ? t -= 2 : e[e.length - 1] == "=" && (t -= 1);
          let n = new Uint8Array(t),
            i = 0,
            r = 0,
            s,
            o = 0;
          for (let a = 0; a < e.length; a++) {
            if (s = Dkn[e.charCodeAt(a)], s === void 0) switch (e[a]) {
              case "=":
                r = 0;
              case `
`:
              case "\r":
              case "	":
              case " ":
                continue;
              default:
                throw Error("invalid base64 string.");
            }
            switch (r) {
              case 0:
                o = s, r = 1;
                break;
              case 1:
                n[i++] = o << 2 | (s & 48) >> 4, o = s, r = 2;
                break;
              case 2:
                n[i++] = (o & 15) << 4 | (s & 60) >> 2, o = s, r = 3;
                break;
              case 3:
                n[i++] = (o & 3) << 6 | s, r = 0;
                break;
            }
          }
          if (r == 1) throw Error("invalid base64 string.");
          return n.subarray(0, i);
        },
        enc(e) {
          let t = "",
            n = 0,
            i,
            r = 0;
          for (let s = 0; s < e.length; s++) switch (i = e[s], n) {
            case 0:
              t += eDe[i >> 2], r = (i & 3) << 4, n = 1;
              break;
            case 1:
              t += eDe[r | i >> 4], r = (i & 15) << 2, n = 2;
              break;
            case 2:
              t += eDe[r | i >> 6], t += eDe[i & 63], n = 0;
              break;
          }
          return n && (t += eDe[r], t += "=", n == 1 && (t += "=")), t;
        }
      };
    }
  });
function DYg(e, t, n) {
  Isl(t, e);
  const i = t.runtime.bin.makeReadOptions(n),
    r = MYg(e.getType().runtime.bin.listUnknownFields(e), t.field),
    [s, o] = Tsl(t);
  for (const a of r) t.runtime.bin.readField(s, i.readerFactory(a.data), t.field, a.wireType, i);
  return o();
}
function PYg(e, t, n, i) {
  Isl(t, e);
  const r = t.runtime.bin.makeReadOptions(i),
    s = t.runtime.bin.makeWriteOptions(i);
  if (Esl(e, t)) {
    const l = e.getType().runtime.bin.listUnknownFields(e).filter(u => u.no != t.field.no);
    e.getType().runtime.bin.discardUnknownFields(e);
    for (const u of l) e.getType().runtime.bin.onUnknownField(e, u.no, u.wireType, u.data);
  }
  const o = s.writerFactory();
  let a = t.field;
  !a.opt && !a.repeated && (a.kind == "enum" || a.kind == "scalar") && (a = {
    ...t.field,
    opt: !0
  }), t.runtime.bin.writeField(a, n, o, s);
  const c = r.readerFactory(o.finish());
  for (; c.pos < c.len;) {
    const [l, u] = c.tag(),
      h = c.skip(u, l);
    e.getType().runtime.bin.onUnknownField(e, l, u, h);
  }
}
function Esl(e, t) {
  const n = e.getType();
  return t.extendee.typeName === n.typeName && !!n.runtime.bin.listUnknownFields(e).find(i => i.no == t.field.no);
}
function Isl(e, t) {
  N5(e.extendee.typeName == t.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
}
var xsl = W({
  "extension-accessor.js"() {
    "use strict";

    I(), JMe(), Kps();
  }
});
function Asl(e, t) {
  const n = e.localName;
  if (e.repeated) return t[n].length > 0;
  if (e.oneof) return t[e.oneof.localName].case === n;
  switch (e.kind) {
    case "enum":
    case "scalar":
      return e.opt || e.req ? t[n] !== void 0 : e.kind == "enum" ? t[n] !== e.T.values[0].no : !Csl(e.T, t[n]);
    case "message":
      return t[n] !== void 0;
    case "map":
      return Object.keys(t[n]).length > 0;
  }
}
function Rsl(e, t) {
  const n = e.localName,
    i = !e.opt && !e.req;
  if (e.repeated) t[n] = [];else if (e.oneof) t[e.oneof.localName] = {
    case: void 0
  };else switch (e.kind) {
    case "map":
      t[n] = {};
      break;
    case "enum":
      t[n] = i ? e.T.values[0].no : void 0;
      break;
    case "scalar":
      t[n] = i ? C9t(e.T, e.L) : void 0;
      break;
    case "message":
      t[n] = void 0;
      break;
  }
}
var Msl = W({
  "reflect.js"() {
    "use strict";

    I(), VXe();
  }
});
function zU(e, t) {
  if (e === null || typeof e != "object" || !Object.getOwnPropertyNames(Cg.prototype).every(i => i in e && typeof e[i] == "function")) return !1;
  const n = e.getType();
  return n === null || typeof n != "function" || !("typeName" in n) || typeof n.typeName != "string" ? !1 : t === void 0 ? !0 : n.typeName == t.typeName;
}
var zXe = W({
  "is-message.js"() {
    "use strict";

    I(), Iee();
  }
});
function Dsl(e, t) {
  const n = zU(t);
  return !n && !e.fieldWrapper ? new e(t) : n || !e.fieldWrapper ? t : e.fieldWrapper.wrapField(t);
}
var LYg,
  Yps = W({
    "field-wrapper.js"() {
      "use strict";

      I(), y0e(), zXe(), LYg = {
        "google.protobuf.DoubleValue": Wc.DOUBLE,
        "google.protobuf.FloatValue": Wc.FLOAT,
        "google.protobuf.Int64Value": Wc.INT64,
        "google.protobuf.UInt64Value": Wc.UINT64,
        "google.protobuf.Int32Value": Wc.INT32,
        "google.protobuf.UInt32Value": Wc.UINT32,
        "google.protobuf.BoolValue": Wc.BOOL,
        "google.protobuf.StringValue": Wc.STRING,
        "google.protobuf.BytesValue": Wc.BYTES
      };
    }
  });
function NYg(e) {
  return e ? {
    ...Qps,
    ...e
  } : Qps;
}
function OYg(e) {
  return e ? {
    ...Jps,
    ...e
  } : Jps;
}
function FYg() {
  return {
    makeReadOptions: NYg,
    makeWriteOptions: OYg,
    readMessage(e, t, n, i) {
      if (t == null || Array.isArray(t) || typeof t != "object") throw new Error(`cannot decode message ${e.typeName} from JSON: ${tDe(t)}`);
      i = i ?? new e();
      const r = new Map(),
        s = n.typeRegistry;
      for (const [o, a] of Object.entries(t)) {
        const c = e.fields.findJsonName(o);
        if (c) {
          if (c.oneof) {
            if (a === null && c.kind == "scalar") continue;
            const l = r.get(c.oneof);
            if (l !== void 0) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${c.oneof.name}" present: "${l}", "${o}"`);
            r.set(c.oneof, o);
          }
          Psl(i, a, c, n, e);
        } else {
          let l = !1;
          if (s?.findExtension && o.startsWith("[") && o.endsWith("]")) {
            const u = s.findExtension(o.substring(1, o.length - 1));
            if (u && u.extendee.typeName == e.typeName) {
              l = !0;
              const [h, p] = Tsl(u);
              Psl(h, a, u.field, n, u), PYg(i, u, p(), n);
            }
          }
          if (!l && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${o}" is unknown`);
        }
      }
      return i;
    },
    writeMessage(e, t) {
      const n = e.getType(),
        i = {};
      let r;
      try {
        for (r of n.fields.byNumber()) {
          if (!Asl(r, e)) {
            if (r.req) throw "required field not set";
            if (!t.emitDefaultValues || !UYg(r)) continue;
          }
          const o = r.oneof ? e[r.oneof.localName].value : e[r.localName],
            a = Lsl(r, o, t);
          a !== void 0 && (i[t.useProtoFieldName ? r.name : r.jsonName] = a);
        }
        const s = t.typeRegistry;
        if (s?.findExtensionFor) for (const o of n.runtime.bin.listUnknownFields(e)) {
          const a = s.findExtensionFor(n.typeName, o.no);
          if (a && Esl(e, a)) {
            const c = DYg(e, a, t),
              l = Lsl(a.field, c, t);
            l !== void 0 && (i[a.field.jsonName] = l);
          }
        }
      } catch (s) {
        const o = r ? `cannot encode field ${n.typeName}.${r.name} to JSON` : `cannot encode message ${n.typeName} to JSON`,
          a = s instanceof Error ? s.message : String(s);
        throw new Error(o + (a.length > 0 ? `: ${a}` : ""));
      }
      return i;
    },
    readScalar(e, t, n) {
      return Pkn(e, t, n ?? GXe.BIGINT, !0);
    },
    writeScalar(e, t, n) {
      if (t !== void 0 && (n || Csl(e, t))) return bTi(e, t);
    },
    debug: tDe
  };
}
function tDe(e) {
  if (e === null) return "null";
  switch (typeof e) {
    case "object":
      return Array.isArray(e) ? "array" : "object";
    case "string":
      return e.length > 100 ? "string" : `"${e.split('"').join('\\"')}"`;
    default:
      return String(e);
  }
}
function Psl(e, t, n, i, r) {
  let s = n.localName;
  if (n.repeated) {
    if (N5(n.kind != "map"), t === null) return;
    if (!Array.isArray(t)) throw new Error(`cannot decode field ${r.typeName}.${n.name} from JSON: ${tDe(t)}`);
    const o = e[s];
    for (const a of t) {
      if (a === null) throw new Error(`cannot decode field ${r.typeName}.${n.name} from JSON: ${tDe(a)}`);
      switch (n.kind) {
        case "message":
          o.push(n.T.fromJson(a, i));
          break;
        case "enum":
          const c = Xps(n.T, a, i.ignoreUnknownFields, !0);
          c !== Nkn && o.push(c);
          break;
        case "scalar":
          try {
            o.push(Pkn(n.T, a, n.L, !0));
          } catch (l) {
            let u = `cannot decode field ${r.typeName}.${n.name} from JSON: ${tDe(a)}`;
            throw l instanceof Error && l.message.length > 0 && (u += `: ${l.message}`), new Error(u);
          }
          break;
      }
    }
  } else if (n.kind == "map") {
    if (t === null) return;
    if (typeof t != "object" || Array.isArray(t)) throw new Error(`cannot decode field ${r.typeName}.${n.name} from JSON: ${tDe(t)}`);
    const o = e[s];
    for (const [a, c] of Object.entries(t)) {
      if (c === null) throw new Error(`cannot decode field ${r.typeName}.${n.name} from JSON: map value null`);
      let l;
      try {
        l = BYg(n.K, a);
      } catch (u) {
        let h = `cannot decode map key for field ${r.typeName}.${n.name} from JSON: ${tDe(t)}`;
        throw u instanceof Error && u.message.length > 0 && (h += `: ${u.message}`), new Error(h);
      }
      switch (n.V.kind) {
        case "message":
          o[l] = n.V.T.fromJson(c, i);
          break;
        case "enum":
          const u = Xps(n.V.T, c, i.ignoreUnknownFields, !0);
          u !== Nkn && (o[l] = u);
          break;
        case "scalar":
          try {
            o[l] = Pkn(n.V.T, c, GXe.BIGINT, !0);
          } catch (h) {
            let p = `cannot decode map value for field ${r.typeName}.${n.name} from JSON: ${tDe(t)}`;
            throw h instanceof Error && h.message.length > 0 && (p += `: ${h.message}`), new Error(p);
          }
          break;
      }
    }
  } else switch (n.oneof && (e = e[n.oneof.localName] = {
    case: s
  }, s = "value"), n.kind) {
    case "message":
      const o = n.T;
      if (t === null && o.typeName != "google.protobuf.Value") return;
      let a = e[s];
      zU(a) ? a.fromJson(t, i) : (e[s] = a = o.fromJson(t, i), o.fieldWrapper && !n.oneof && (e[s] = o.fieldWrapper.unwrapField(a)));
      break;
    case "enum":
      const c = Xps(n.T, t, i.ignoreUnknownFields, !1);
      switch (c) {
        case Lkn:
          Rsl(n, e);
          break;
        case Nkn:
          break;
        default:
          e[s] = c;
          break;
      }
      break;
    case "scalar":
      try {
        const l = Pkn(n.T, t, n.L, !1);
        switch (l) {
          case Lkn:
            Rsl(n, e);
            break;
          default:
            e[s] = l;
            break;
        }
      } catch (l) {
        let u = `cannot decode field ${r.typeName}.${n.name} from JSON: ${tDe(t)}`;
        throw l instanceof Error && l.message.length > 0 && (u += `: ${l.message}`), new Error(u);
      }
      break;
  }
}
function BYg(e, t) {
  if (e === Wc.BOOL) switch (t) {
    case "true":
      t = !0;
      break;
    case "false":
      t = !1;
      break;
  }
  return Pkn(e, t, GXe.BIGINT, !0).toString();
}
function Pkn(e, t, n, i) {
  if (t === null) return i ? C9t(e, n) : Lkn;
  switch (e) {
    case Wc.DOUBLE:
    case Wc.FLOAT:
      if (t === "NaN") return Number.NaN;
      if (t === "Infinity") return Number.POSITIVE_INFINITY;
      if (t === "-Infinity") return Number.NEGATIVE_INFINITY;
      if (t === "" || typeof t == "string" && t.trim().length !== t.length || typeof t != "string" && typeof t != "number") break;
      const r = Number(t);
      if (Number.isNaN(r) || !Number.isFinite(r)) break;
      return e == Wc.FLOAT && lsl(r), r;
    case Wc.INT32:
    case Wc.FIXED32:
    case Wc.SFIXED32:
    case Wc.SINT32:
    case Wc.UINT32:
      let s;
      if (typeof t == "number" ? s = t : typeof t == "string" && t.length > 0 && t.trim().length === t.length && (s = Number(t)), s === void 0) break;
      return e == Wc.UINT32 || e == Wc.FIXED32 ? Wps(s) : vTi(s), s;
    case Wc.INT64:
    case Wc.SFIXED64:
    case Wc.SINT64:
      if (typeof t != "number" && typeof t != "string") break;
      const o = O5.parse(t);
      return n ? o.toString() : o;
    case Wc.FIXED64:
    case Wc.UINT64:
      if (typeof t != "number" && typeof t != "string") break;
      const a = O5.uParse(t);
      return n ? a.toString() : a;
    case Wc.BOOL:
      if (typeof t != "boolean") break;
      return t;
    case Wc.STRING:
      if (typeof t != "string") break;
      try {
        encodeURIComponent(t);
      } catch {
        throw new Error("invalid UTF8");
      }
      return t;
    case Wc.BYTES:
      if (t === "") return new Uint8Array(0);
      if (typeof t != "string") break;
      return qXe.dec(t);
  }
  throw new Error();
}
function Xps(e, t, n, i) {
  if (t === null) return e.typeName == "google.protobuf.NullValue" ? 0 : i ? e.values[0].no : Lkn;
  switch (typeof t) {
    case "number":
      if (Number.isInteger(t)) return t;
      break;
    case "string":
      const r = e.findName(t);
      if (r !== void 0) return r.no;
      if (n) return Nkn;
      break;
  }
  throw new Error(`cannot decode enum ${e.typeName} from JSON: ${tDe(t)}`);
}
function UYg(e) {
  return e.repeated || e.kind == "map" ? !0 : !(e.oneof || e.kind == "message" || e.opt || e.req);
}
function Lsl(e, t, n) {
  if (e.kind == "map") {
    N5(typeof t == "object" && t != null);
    const i = {},
      r = Object.entries(t);
    switch (e.V.kind) {
      case "scalar":
        for (const [o, a] of r) i[o.toString()] = bTi(e.V.T, a);
        break;
      case "message":
        for (const [o, a] of r) i[o.toString()] = a.toJson(n);
        break;
      case "enum":
        const s = e.V.T;
        for (const [o, a] of r) i[o.toString()] = Zps(s, a, n.enumAsInteger);
        break;
    }
    return n.emitDefaultValues || r.length > 0 ? i : void 0;
  }
  if (e.repeated) {
    N5(Array.isArray(t));
    const i = [];
    switch (e.kind) {
      case "scalar":
        for (let r = 0; r < t.length; r++) i.push(bTi(e.T, t[r]));
        break;
      case "enum":
        for (let r = 0; r < t.length; r++) i.push(Zps(e.T, t[r], n.enumAsInteger));
        break;
      case "message":
        for (let r = 0; r < t.length; r++) i.push(t[r].toJson(n));
        break;
    }
    return n.emitDefaultValues || i.length > 0 ? i : void 0;
  }
  switch (e.kind) {
    case "scalar":
      return bTi(e.T, t);
    case "enum":
      return Zps(e.T, t, n.enumAsInteger);
    case "message":
      return Dsl(e.T, t).toJson(n);
  }
}
function Zps(e, t, n) {
  return N5(typeof t == "number"), e.typeName == "google.protobuf.NullValue" ? null : n ? t : e.findNumber(t)?.name ?? t;
}
function bTi(e, t) {
  switch (e) {
    case Wc.INT32:
    case Wc.SFIXED32:
    case Wc.SINT32:
    case Wc.FIXED32:
    case Wc.UINT32:
      return N5(typeof t == "number"), t;
    case Wc.FLOAT:
    case Wc.DOUBLE:
      return N5(typeof t == "number"), Number.isNaN(t) ? "NaN" : t === Number.POSITIVE_INFINITY ? "Infinity" : t === Number.NEGATIVE_INFINITY ? "-Infinity" : t;
    case Wc.STRING:
      return N5(typeof t == "string"), t;
    case Wc.BOOL:
      return N5(typeof t == "boolean"), t;
    case Wc.UINT64:
    case Wc.FIXED64:
    case Wc.INT64:
    case Wc.SFIXED64:
    case Wc.SINT64:
      return N5(typeof t == "bigint" || typeof t == "string" || typeof t == "number"), t.toString();
    case Wc.BYTES:
      return N5(t instanceof Uint8Array), qXe.enc(t);
  }
}
var Qps,
  Jps,
  Lkn,
  Nkn,
  $Yg = W({
    "json-format.js"() {
      "use strict";

      I(), JMe(), WXe(), _Ti(), Kps(), xsl(), Msl(), Yps(), VXe(), VXe(), y0e(), zXe(), Qps = {
        ignoreUnknownFields: !1
      }, Jps = {
        emitDefaultValues: !1,
        enumAsInteger: !1,
        useProtoFieldName: !1,
        prettySpaces: 0
      }, Lkn = Symbol(), Nkn = Symbol();
    }
  }),
  jY,
  ems,
  tms,
  nms = W({
    "binary-encoding.js"() {
      "use strict";

      I(), wsl(), JMe(), WXe(), jY = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(jY || {}), ems = class {
        constructor(e) {
          this.stack = [], this.textEncoder = e ?? new TextEncoder(), this.chunks = [], this.buf = [];
        }
        finish() {
          this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
          let e = 0;
          for (let i = 0; i < this.chunks.length; i++) e += this.chunks[i].length;
          let t = new Uint8Array(e),
            n = 0;
          for (let i = 0; i < this.chunks.length; i++) t.set(this.chunks[i], n), n += this.chunks[i].length;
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
          for (Wps(e); e > 127;) this.buf.push(e & 127 | 128), e = e >>> 7;
          return this.buf.push(e), this;
        }
        int32(e) {
          return vTi(e), ksl(e, this.buf), this;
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
          lsl(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
        }
        double(e) {
          let t = new Uint8Array(8);
          return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
        }
        fixed32(e) {
          Wps(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
        }
        sfixed32(e) {
          vTi(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
        }
        sint32(e) {
          return vTi(e), e = (e << 1 ^ e >> 31) >>> 0, ksl(e, this.buf), this;
        }
        sfixed64(e) {
          let t = new Uint8Array(8),
            n = new DataView(t.buffer),
            i = O5.enc(e);
          return n.setInt32(0, i.lo, !0), n.setInt32(4, i.hi, !0), this.raw(t);
        }
        fixed64(e) {
          let t = new Uint8Array(8),
            n = new DataView(t.buffer),
            i = O5.uEnc(e);
          return n.setInt32(0, i.lo, !0), n.setInt32(4, i.hi, !0), this.raw(t);
        }
        int64(e) {
          let t = O5.enc(e);
          return Vps(t.lo, t.hi, this.buf), this;
        }
        sint64(e) {
          let t = O5.enc(e),
            n = t.hi >> 31,
            i = t.lo << 1 ^ n,
            r = (t.hi << 1 | t.lo >>> 31) ^ n;
          return Vps(i, r, this.buf), this;
        }
        uint64(e) {
          let t = O5.uEnc(e);
          return Vps(t.lo, t.hi, this.buf), this;
        }
      }, tms = class {
        constructor(e, t) {
          this.varint64 = CYg, this.uint32 = IYg, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = t ?? new TextDecoder();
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
              let i = this.uint32();
              this.pos += i;
              break;
            case 3:
              for (;;) {
                const [r, s] = this.tag();
                if (s === 4) {
                  if (t !== void 0 && r !== t) throw new Error("invalid end group tag");
                  break;
                }
                this.skip(s, r);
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
          return O5.dec(...this.varint64());
        }
        uint64() {
          return O5.uDec(...this.varint64());
        }
        sint64() {
          let [e, t] = this.varint64(),
            n = -(e & 1);
          return e = (e >>> 1 | (t & 1) << 31) ^ n, t = t >>> 1 ^ n, O5.dec(e, t);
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
          return O5.uDec(this.sfixed32(), this.sfixed32());
        }
        sfixed64() {
          return O5.dec(this.sfixed32(), this.sfixed32());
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
function HYg(e) {
  return e ? {
    ...ims,
    ...e
  } : ims;
}
function WYg(e) {
  return e ? {
    ...rms,
    ...e
  } : rms;
}
function GYg() {
  return {
    makeReadOptions: HYg,
    makeWriteOptions: WYg,
    listUnknownFields(e) {
      return e[Svt] ?? [];
    },
    discardUnknownFields(e) {
      delete e[Svt];
    },
    writeUnknownFields(e, t) {
      const i = e[Svt];
      if (i) for (const r of i) t.tag(r.no, r.wireType).raw(r.data);
    },
    onUnknownField(e, t, n, i) {
      const r = e;
      Array.isArray(r[Svt]) || (r[Svt] = []), r[Svt].push({
        no: t,
        wireType: n,
        data: new Uint8Array(i)
      });
    },
    readMessage(e, t, n, i, r) {
      const s = e.getType(),
        o = r ? t.len : t.pos + n;
      let a, c;
      for (; t.pos < o && ([a, c] = t.tag(), !(r === !0 && c == jY.EndGroup));) {
        const l = s.fields.find(a);
        if (!l) {
          const u = t.skip(c, a);
          i.readUnknownFields && this.onUnknownField(e, a, c, u);
          continue;
        }
        Nsl(e, t, l, c, i);
      }
      if (r && (c != jY.EndGroup || a !== n)) throw new Error("invalid end group tag");
    },
    readField: Nsl,
    writeMessage(e, t, n) {
      const i = e.getType();
      for (const r of i.fields.byNumber()) {
        if (!Asl(r, e)) {
          if (r.req) throw new Error(`cannot encode field ${i.typeName}.${r.name} to binary: required field not set`);
          continue;
        }
        const s = r.oneof ? e[r.oneof.localName].value : e[r.localName];
        Osl(r, s, t, n);
      }
      return n.writeUnknownFields && this.writeUnknownFields(e, t), t;
    },
    writeField(e, t, n, i) {
      t !== void 0 && Osl(e, t, n, i);
    }
  };
}
function Nsl(e, t, n, i, r) {
  let {
    repeated: s,
    localName: o
  } = n;
  switch (n.oneof && (e = e[n.oneof.localName], e.case != o && delete e.value, e.case = o, o = "value"), n.kind) {
    case "scalar":
    case "enum":
      const a = n.kind == "enum" ? Wc.INT32 : n.T;
      let c = STi;
      if (n.kind == "scalar" && n.L > 0 && (c = VYg), s) {
        let p = e[o];
        if (i == jY.LengthDelimited && a != Wc.STRING && a != Wc.BYTES) {
          let f = t.uint32() + t.pos;
          for (; t.pos < f;) p.push(c(t, a));
        } else p.push(c(t, a));
      } else e[o] = c(t, a);
      break;
    case "message":
      const l = n.T;
      s ? e[o].push(yTi(t, new l(), r, n)) : zU(e[o]) ? yTi(t, e[o], r, n) : (e[o] = yTi(t, new l(), r, n), l.fieldWrapper && !n.oneof && !n.repeated && (e[o] = l.fieldWrapper.unwrapField(e[o])));
      break;
    case "map":
      let [u, h] = jYg(n, t, r);
      e[o][u] = h;
      break;
  }
}
function yTi(e, t, n, i) {
  const r = t.getType().runtime.bin,
    s = i?.delimited;
  return r.readMessage(t, e, s ? i.no : e.uint32(), n, s), t;
}
function jYg(e, t, n) {
  const i = t.uint32(),
    r = t.pos + i;
  let s, o;
  for (; t.pos < r;) {
    const [a] = t.tag();
    switch (a) {
      case 1:
        s = STi(t, e.K);
        break;
      case 2:
        switch (e.V.kind) {
          case "scalar":
            o = STi(t, e.V.T);
            break;
          case "enum":
            o = t.int32();
            break;
          case "message":
            o = yTi(t, new e.V.T(), n, void 0);
            break;
        }
        break;
    }
  }
  if (s === void 0 && (s = C9t(e.K, GXe.BIGINT)), typeof s != "string" && typeof s != "number" && (s = s.toString()), o === void 0) switch (e.V.kind) {
    case "scalar":
      o = C9t(e.V.T, GXe.BIGINT);
      break;
    case "enum":
      o = e.V.T.values[0].no;
      break;
    case "message":
      o = new e.V.T();
      break;
  }
  return [s, o];
}
function VYg(e, t) {
  const n = STi(e, t);
  return typeof n == "bigint" ? n.toString() : n;
}
function STi(e, t) {
  switch (t) {
    case Wc.STRING:
      return e.string();
    case Wc.BOOL:
      return e.bool();
    case Wc.DOUBLE:
      return e.double();
    case Wc.FLOAT:
      return e.float();
    case Wc.INT32:
      return e.int32();
    case Wc.INT64:
      return e.int64();
    case Wc.UINT64:
      return e.uint64();
    case Wc.FIXED64:
      return e.fixed64();
    case Wc.BYTES:
      return e.bytes();
    case Wc.FIXED32:
      return e.fixed32();
    case Wc.SFIXED32:
      return e.sfixed32();
    case Wc.SFIXED64:
      return e.sfixed64();
    case Wc.SINT64:
      return e.sint64();
    case Wc.UINT32:
      return e.uint32();
    case Wc.SINT32:
      return e.sint32();
  }
}
function Osl(e, t, n, i) {
  N5(t !== void 0);
  const r = e.repeated;
  switch (e.kind) {
    case "scalar":
    case "enum":
      let s = e.kind == "enum" ? Wc.INT32 : e.T;
      if (r) {
        if (N5(Array.isArray(t)), e.packed) zYg(n, s, e.no, t);else for (const o of t) Okn(n, s, e.no, o);
      } else Okn(n, s, e.no, t);
      break;
    case "message":
      if (r) {
        N5(Array.isArray(t));
        for (const o of t) Fsl(n, i, e, o);
      } else Fsl(n, i, e, t);
      break;
    case "map":
      N5(typeof t == "object" && t != null);
      for (const [o, a] of Object.entries(t)) qYg(n, i, e, o, a);
      break;
  }
}
function qYg(e, t, n, i, r) {
  e.tag(n.no, jY.LengthDelimited), e.fork();
  let s = i;
  switch (n.K) {
    case Wc.INT32:
    case Wc.FIXED32:
    case Wc.UINT32:
    case Wc.SFIXED32:
    case Wc.SINT32:
      s = Number.parseInt(i);
      break;
    case Wc.BOOL:
      N5(i == "true" || i == "false"), s = i == "true";
      break;
  }
  switch (Okn(e, n.K, 1, s), n.V.kind) {
    case "scalar":
      Okn(e, n.V.T, 2, r);
      break;
    case "enum":
      Okn(e, Wc.INT32, 2, r);
      break;
    case "message":
      N5(r !== void 0), e.tag(2, jY.LengthDelimited).bytes(r.toBinary(t));
      break;
  }
  e.join();
}
function Fsl(e, t, n, i) {
  const r = Dsl(n.T, i);
  n.delimited ? e.tag(n.no, jY.StartGroup).raw(r.toBinary(t)).tag(n.no, jY.EndGroup) : e.tag(n.no, jY.LengthDelimited).bytes(r.toBinary(t));
}
function Okn(e, t, n, i) {
  N5(i !== void 0);
  let [r, s] = Bsl(t);
  e.tag(n, r)[s](i);
}
function zYg(e, t, n, i) {
  if (!i.length) return;
  e.tag(n, jY.LengthDelimited).fork();
  let [, r] = Bsl(t);
  for (let s = 0; s < i.length; s++) e[r](i[s]);
  e.join();
}
function Bsl(e) {
  let t = jY.Varint;
  switch (e) {
    case Wc.BYTES:
    case Wc.STRING:
      t = jY.LengthDelimited;
      break;
    case Wc.DOUBLE:
    case Wc.FIXED64:
    case Wc.SFIXED64:
      t = jY.Bit64;
      break;
    case Wc.FIXED32:
    case Wc.SFIXED32:
    case Wc.FLOAT:
      t = jY.Bit32;
      break;
  }
  const n = Wc[e].toLowerCase();
  return [t, n];
}
var Svt,
  ims,
  rms,
  KYg = W({
    "binary-format.js"() {
      "use strict";

      I(), nms(), Yps(), VXe(), JMe(), Msl(), y0e(), zXe(), Svt = Symbol("@bufbuild/protobuf/unknown-fields"), ims = {
        readUnknownFields: !0,
        readerFactory: e => new tms(e)
      }, rms = {
        writeUnknownFields: !0,
        writerFactory: () => new ems()
      };
    }
  });
function YYg() {
  return {
    setEnumType: fsl,
    initPartial(e, t) {
      if (e === void 0) return;
      const n = t.getType();
      for (const i of n.fields.byMember()) {
        const r = i.localName,
          s = t,
          o = e;
        if (o[r] != null) switch (i.kind) {
          case "oneof":
            const a = o[r].case;
            if (a === void 0) continue;
            const c = i.findField(a);
            let l = o[r].value;
            c && c.kind == "message" && !zU(l, c.T) ? l = new c.T(l) : c && c.kind === "scalar" && c.T === Wc.BYTES && (l = Fkn(l)), s[r] = {
              case: a,
              value: l
            };
            break;
          case "scalar":
          case "enum":
            let u = o[r];
            i.T === Wc.BYTES && (u = i.repeated ? u.map(Fkn) : Fkn(u)), s[r] = u;
            break;
          case "map":
            switch (i.V.kind) {
              case "scalar":
              case "enum":
                if (i.V.T === Wc.BYTES) for (const [g, f] of Object.entries(o[r])) s[r][g] = Fkn(f);else Object.assign(s[r], o[r]);
                break;
              case "message":
                const p = i.V.T;
                for (const g of Object.keys(o[r])) {
                  let f = o[r][g];
                  p.fieldWrapper || (f = new p(f)), s[r][g] = f;
                }
                break;
            }
            break;
          case "message":
            const h = i.T;
            if (i.repeated) s[r] = o[r].map(p => zU(p, h) ? p : new h(p));else {
              const p = o[r];
              h.fieldWrapper ? h.typeName === "google.protobuf.BytesValue" ? s[r] = Fkn(p) : s[r] = p : s[r] = zU(p, h) ? p : new h(p);
            }
            break;
        }
      }
    },
    equals(e, t, n) {
      return t === n ? !0 : !t || !n ? !1 : e.fields.byMember().every(i => {
        const r = t[i.localName],
          s = n[i.localName];
        if (i.repeated) {
          if (r.length !== s.length) return !1;
          switch (i.kind) {
            case "message":
              return r.every((o, a) => i.T.equals(o, s[a]));
            case "scalar":
              return r.every((o, a) => jXe(i.T, o, s[a]));
            case "enum":
              return r.every((o, a) => jXe(Wc.INT32, o, s[a]));
          }
          throw new Error(`repeated cannot contain ${i.kind}`);
        }
        switch (i.kind) {
          case "message":
            return i.T.equals(r, s);
          case "enum":
            return jXe(Wc.INT32, r, s);
          case "scalar":
            return jXe(i.T, r, s);
          case "oneof":
            if (r.case !== s.case) return !1;
            const o = i.findField(r.case);
            if (o === void 0) return !0;
            switch (o.kind) {
              case "message":
                return o.T.equals(r.value, s.value);
              case "enum":
                return jXe(Wc.INT32, r.value, s.value);
              case "scalar":
                return jXe(o.T, r.value, s.value);
            }
            throw new Error(`oneof cannot contain ${o.kind}`);
          case "map":
            const a = Object.keys(r).concat(Object.keys(s));
            switch (i.V.kind) {
              case "message":
                const c = i.V.T;
                return a.every(u => c.equals(r[u], s[u]));
              case "enum":
                return a.every(u => jXe(Wc.INT32, r[u], s[u]));
              case "scalar":
                const l = i.V.T;
                return a.every(u => jXe(l, r[u], s[u]));
            }
            break;
        }
      });
    },
    clone(e) {
      const t = e.getType(),
        n = new t(),
        i = n;
      for (const r of t.fields.byMember()) {
        const s = e[r.localName];
        let o;
        if (r.repeated) o = s.map(kTi);else if (r.kind == "map") {
          o = i[r.localName];
          for (const [a, c] of Object.entries(s)) o[a] = kTi(c);
        } else r.kind == "oneof" ? o = r.findField(s.case) ? {
          case: s.case,
          value: kTi(s.value)
        } : {
          case: void 0
        } : o = kTi(s);
        i[r.localName] = o;
      }
      for (const r of t.runtime.bin.listUnknownFields(e)) t.runtime.bin.onUnknownField(i, r.no, r.wireType, r.data);
      return n;
    }
  };
}
function kTi(e) {
  if (e === void 0) return e;
  if (zU(e)) return e.clone();
  if (e instanceof Uint8Array) {
    const t = new Uint8Array(e.byteLength);
    return t.set(e), t;
  }
  return e;
}
function Fkn(e) {
  return e instanceof Uint8Array ? e : new Uint8Array(e);
}
var XYg = W({
  "util-common.js"() {
    "use strict";

    I(), jps(), VXe(), y0e(), zXe();
  }
});
function Usl(e, t, n) {
  return {
    syntax: e,
    json: FYg(),
    bin: GYg(),
    util: {
      ...YYg(),
      newFieldList: t,
      initFields: n
    },
    makeMessageType(i, r, s) {
      return kYg(this, i, r, s);
    },
    makeEnum: SYg,
    makeEnumType: vsl,
    getEnumType: gsl,
    makeExtension(i, r, s) {
      return AYg(this, i, r, s);
    }
  };
}