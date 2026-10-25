function Hj(e) {
  switch (e) {
    case D.STRING:
      return "string";
    case D.BOOL:
      return "boolean";
    case D.INT64:
    case D.SINT64:
    case D.SFIXED64:
      return "bigint (int64)";
    case D.UINT64:
    case D.FIXED64:
      return "bigint (uint64)";
    case D.BYTES:
      return "Uint8Array";
    case D.DOUBLE:
      return "number (float64)";
    case D.FLOAT:
      return "number (float32)";
    case D.FIXED32:
    case D.UINT32:
      return "number (uint32)";
    case D.INT32:
    case D.SFIXED32:
    case D.SINT32:
      return "number (int32)";
  }
}
a(Hj, "scalarTypeDescription");
var ane = 0;
function In(e) {
  if (zj(e)) return {
    toMessage: a(r => Nh(r), "toMessage"),
    toLocal: a(r => Mh(r), "toLocal")
  };
  if (e.fieldKind == "message" && !e.oneof && fi(e.message)) {
    const r = e.message,
      o = r.fields[0].localName;
    return {
      toMessage: a(n => {
        const i = Ir(r);
        return n !== void 0 && (i[o] = n), i;
      }, "toMessage"),
      toLocal: a(n => n[o], "toLocal")
    };
  }
  const t = e.message;
  return {
    toMessage: a(r => r === void 0 ? Ir(t) : r, "toMessage"),
    toLocal: a(r => r, "toLocal")
  };
}
a(In, "localMessageMapper");
function zj(e) {
  return e.message.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value";
}
a(zj, "usesJsonRepresentation");
function Nh(e) {
  const t = {
    $typeName: "google.protobuf.Struct",
    fields: {}
  };
  if (_a(e)) for (const r of Object.keys(e)) t.fields[r] = $C(e[r]);
  return t;
}
a(Nh, "wktStructToReflect");
function Mh(e) {
  const t = {};
  for (const r of Object.keys(e.fields)) t[r] = WC(e.fields[r]);
  return t;
}
a(Mh, "wktStructToLocal");
function WC(e) {
  switch (e.kind.case) {
    case "structValue":
      return Mh(e.kind.value);
    case "listValue":
      return e.kind.value.values.map(WC);
    case "nullValue":
    case void 0:
      return null;
    default:
      return e.kind.value;
  }
}
a(WC, "wktValueToLocal");
function $C(e) {
  const t = {
    $typeName: "google.protobuf.Value",
    kind: {
      case: void 0
    }
  };
  switch (typeof e) {
    case "number":
      t.kind = {
        case: "numberValue",
        value: e
      };
      break;
    case "string":
      t.kind = {
        case: "stringValue",
        value: e
      };
      break;
    case "boolean":
      t.kind = {
        case: "boolValue",
        value: e
      };
      break;
    case "object":
      if (e === null) t.kind = {
        case: "nullValue",
        value: ane
      };else if (Array.isArray(e)) {
        const r = {
          $typeName: "google.protobuf.ListValue",
          values: []
        };
        if (Array.isArray(e)) for (const o of e) r.values.push($C(o));
        t.kind = {
          case: "listValue",
          value: r
        };
      } else t.kind = {
        case: "structValue",
        value: Nh(e)
      };
      break;
  }
  return t;
}
a($C, "wktValueToReflect");
function Gj(e, t, r = !0) {
  return new Wj(e, t, r);
}
a(Gj, "reflect");
var Kj = new WeakMap(),
  Wj = class {
    static {
      a(this, "ReflectMessageImpl");
    }
    get sortedFields() {
      const e = Kj.get(this.desc);
      if (e) return e;
      const t = this.desc.fields.concat().sort((r, o) => r.number - o.number);
      return Kj.set(this.desc, t), t;
    }
    constructor(e, t, r = !0) {
      this.lists = new Map(), this.maps = new Map(), this.check = r, this.desc = e, this.message = this[_o] = t ?? Ir(e), this.fields = e.fields, this.oneofs = e.oneofs, this.members = e.members;
    }
    findNumber(e) {
      return this._fieldsByNumber || (this._fieldsByNumber = new Map(this.desc.fields.map(t => [t.number, t]))), this._fieldsByNumber.get(e);
    }
    oneofCase(e) {
      return Ys(this.message, e), fj(this.message, e);
    }
    isSet(e) {
      return Ys(this.message, e), hj(this.message, e);
    }
    clear(e) {
      Ys(this.message, e), vj(this.message, e);
    }
    get(e) {
      Ys(this.message, e);
      const t = xj(this.message, e);
      switch (e.fieldKind) {
        case "list":
          let r = this.lists.get(e);
          return (!r || r[_o] !== t) && this.lists.set(e, r = new ine(e, t, this.check)), r;
        case "map":
          let o = this.maps.get(e);
          return (!o || o[_o] !== t) && this.maps.set(e, o = new cne(e, t, this.check)), o;
        case "message":
          return Oh(e, t, this.check);
        case "scalar":
          return t === void 0 ? ia(e.scalar, !1) : Fh(e, t);
        case "enum":
          return t ?? e.enum.values[0].number;
      }
    }
    set(e, t) {
      if (Ys(this.message, e), this.check) {
        const o = jC(e, t);
        if (o) throw o;
      }
      let r;
      e.fieldKind == "message" ? r = _h(e, t) : kh(t) || Eh(t) ? r = t[_o] : r = Vh(e, t), gj(this.message, e, r);
    }
    getUnknown() {
      return this.message.$unknown;
    }
    setUnknown(e) {
      this.message.$unknown = e;
    }
  };
function Ys(e, t) {
  if (t.parent.typeName !== e.$typeName) throw new Ut(t, `cannot use ${t.toString()} with message ${e.$typeName}`, "ForeignFieldError");
}
a(Ys, "assertOwn");
var ine = class {
    static {
      a(this, "ReflectListImpl");
    }
    field() {
      return this._field;
    }
    get size() {
      return this._arr.length;
    }
    constructor(e, t, r) {
      this._field = e, this._arr = this[_o] = t, this.check = r;
    }
    get(e) {
      const t = this._arr[e];
      return t === void 0 ? void 0 : Dh(this._field, t, this.check);
    }
    set(e, t) {
      if (e < 0 || e >= this._arr.length) throw new Ut(this._field, `list item #${e + 1}: out of range`);
      if (this.check) {
        const r = HC(this._field, e, t);
        if (r) throw r;
      }
      this._arr[e] = YC(this._field, t);
    }
    add(e) {
      if (this.check) {
        const t = HC(this._field, this._arr.length, e);
        if (t) throw t;
      }
      this._arr.push(YC(this._field, e));
    }
    clear() {
      this._arr.splice(0, this._arr.length);
    }
    [Symbol.iterator]() {
      return this.values();
    }
    keys() {
      return this._arr.keys();
    }
    *values() {
      for (const e of this._arr) yield Dh(this._field, e, this.check);
    }
    *entries() {
      for (let e = 0; e < this._arr.length; e++) yield [e, Dh(this._field, this._arr[e], this.check)];
    }
  },
  cne = class {
    static {
      a(this, "ReflectMapImpl");
    }
    constructor(e, t, r = !0) {
      this.obj = this[_o] = t ?? {}, this.check = r, this._field = e;
    }
    field() {
      return this._field;
    }
    set(e, t) {
      if (this.check) {
        const r = jj(this._field, e, t);
        if (r) throw r;
      }
      return this.obj[uu(e)] = $j(this._field, t), this;
    }
    delete(e) {
      const t = uu(e),
        r = Object.prototype.hasOwnProperty.call(this.obj, t);
      return r && delete this.obj[t], r;
    }
    clear() {
      for (const e of Object.keys(this.obj)) delete this.obj[e];
    }
    get(e) {
      let t = this.obj[uu(e)];
      return t !== void 0 && (t = Lh(this._field, t, this.check)), t;
    }
    has(e) {
      return Object.prototype.hasOwnProperty.call(this.obj, uu(e));
    }
    *keys() {
      for (const e of Object.keys(this.obj)) yield XC(e, this._field.mapKey);
    }
    *entries() {
      for (const e of Object.entries(this.obj)) yield [XC(e[0], this._field.mapKey), Lh(this._field, e[1], this.check)];
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    get size() {
      return Object.keys(this.obj).length;
    }
    *values() {
      for (const e of Object.values(this.obj)) yield Lh(this._field, e, this.check);
    }
    forEach(e, t) {
      for (const r of this.entries()) e.call(t, r[1], r[0], this);
    }
  };
function _h(e, t) {
  return Ih(t) ? bj(t.message) && !e.oneof && e.fieldKind == "message" ? t.message.value : t.desc.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" ? Mh(t.message) : t.message : t;
}
a(_h, "messageToLocal");
function Oh(e, t, r) {
  return t !== void 0 && (fi(e.message) && !e.oneof && e.fieldKind == "message" ? t = {
    $typeName: e.message.typeName,
    value: Fh(e.message.fields[0], t)
  } : e.message.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" && _a(t) && (t = Nh(t))), new Wj(e.message, t, r);
}
a(Oh, "messageToReflect");
function YC(e, t) {
  return e.listKind == "message" ? _h(e, t) : Vh(e, t);
}
a(YC, "listItemToLocal");
function Dh(e, t, r) {
  return e.listKind == "message" ? Oh(e, t, r) : Fh(e, t);
}
a(Dh, "listItemToReflect");
function $j(e, t) {
  return e.mapKind == "message" ? _h(e, t) : Vh(e, t);
}
a($j, "mapValueToLocal");
function Lh(e, t, r) {
  return e.mapKind == "message" ? Oh(e, t, r) : t;
}
a(Lh, "mapValueToReflect");
function uu(e) {
  return typeof e == "string" || typeof e == "number" ? e : String(e);
}
a(uu, "mapKeyToLocal");
function XC(e, t) {
  switch (t) {
    case D.STRING:
      return e;
    case D.INT32:
    case D.FIXED32:
    case D.UINT32:
    case D.SFIXED32:
    case D.SINT32:
      {
        const r = Number.parseInt(e);
        if (Number.isFinite(r)) return r;
        break;
      }
    case D.BOOL:
      switch (e) {
        case "true":
          return !0;
        case "false":
          return !1;
      }
      break;
    case D.UINT64:
    case D.FIXED64:
      try {
        return Bt.uParse(e);
      } catch {}
      break;
    default:
      try {
        return Bt.parse(e);
      } catch {}
      break;
  }
  return e;
}
a(XC, "mapKeyToReflect");
function Fh(e, t) {
  switch (e.scalar) {
    case D.INT64:
    case D.SFIXED64:
    case D.SINT64:
      "longAsString" in e && e.longAsString && typeof t == "string" && (t = Bt.parse(t));
      break;
    case D.FIXED64:
    case D.UINT64:
      "longAsString" in e && e.longAsString && typeof t == "string" && (t = Bt.uParse(t));
      break;
  }
  return t;
}
a(Fh, "longToReflect");
function Vh(e, t) {
  switch (e.scalar) {
    case D.INT64:
    case D.SFIXED64:
    case D.SINT64:
      "longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = Bt.parse(t));
      break;
    case D.FIXED64:
    case D.UINT64:
      "longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = Bt.uParse(t));
      break;
  }
  return t;
}
a(Vh, "longToLocal");
var Yj = Uint8Array.prototype.setFromBase64;
function Bh(e) {
  const t = e.length;
  let r = t - (t + 3 >> 2);
  (t & 3) == 0 && e[t - 1] == "=" && (r -= e[t - 2] == "=" ? 2 : 1);
  const o = new Uint8Array(r);
  let n = -1;
  if (Yj) try {
    const i = Yj.call(o, e);
    i.read == t && (n = i.written);
  } catch {}
  return n < 0 && (n = Xj(o, e)), n == r ? o : o.subarray(0, n);
}
a(Bh, "base64Decode");
function Xj(e, t) {
  const r = Jj();
  let o = 0,
    n = 0,
    i,
    c = 0;
  for (let s = 0; s < t.length; s++) {
    if (i = r[t.charCodeAt(s)], i === void 0) switch (t[s]) {
      case "=":
        n = 0;
      case `
`:
      case "\r":
      case "	":
      case " ":
        continue;
      default:
        throw Error("invalid base64 string");
    }
    switch (n) {
      case 0:
        c = i, n = 1;
        break;
      case 1:
        e[o++] = c << 2 | (i & 48) >> 4, c = i, n = 2;
        break;
      case 2:
        e[o++] = (c & 15) << 4 | (i & 60) >> 2, c = i, n = 3;
        break;
      case 3:
        e[o++] = (c & 3) << 6 | i, n = 0;
        break;
    }
  }
  if (n == 1) throw Error("invalid base64 string");
  return o;
}
a(Xj, "setFromBase64");
var qj = Uint8Array.prototype.toBase64,
  sne = {
    std: {
      alphabet: "base64",
      omitPadding: !1
    },
    std_raw: {
      alphabet: "base64",
      omitPadding: !0
    },
    url: {
      alphabet: "base64url",
      omitPadding: !0
    }
  };
function Zj(e, t = "std") {
  if (qj) return qj.call(e, sne[t]);
  const r = qC(t),
    o = t == "std";
  let n = "",
    i = 0,
    c,
    s = 0;
  for (let m = 0; m < e.length; m++) switch (c = e[m], i) {
    case 0:
      n += r[c >> 2], s = (c & 3) << 4, i = 1;
      break;
    case 1:
      n += r[s | c >> 4], s = (c & 15) << 2, i = 2;
      break;
    case 2:
      n += r[s | c >> 6], n += r[c & 63], i = 0;
      break;
  }
  return i && (n += r[s], o && (n += "=", i == 1 && (n += "="))), n;
}
a(Zj, "base64Encode");
var Uh, Qj, Xs;
function qC(e) {
  return Uh || (Uh = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), Qj = Uh.slice(0, -2).concat("-", "_")), e == "url" ? Qj : Uh;
}
a(qC, "getEncodeTable");
function Jj() {
  if (!Xs) {
    Xs = [];
    const e = qC("std");
    for (let t = 0; t < e.length; t++) Xs[e[t].charCodeAt(0)] = t;
    Xs[45] = e.indexOf("+"), Xs[95] = e.indexOf("/");
  }
  return Xs;
}
a(Jj, "getDecodeTable");
function mc(e) {
  let t = !1;
  const r = [];
  for (let o = 0; o < e.length; o++) {
    let n = e.charAt(o);
    switch (n) {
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
        r.push(n), t = !1;
        break;
      default:
        t && (t = !1, n = n.toUpperCase()), r.push(n);
        break;
    }
  }
  return r.join("");
}
a(mc, "protoCamelCase");
function ZC(e) {
  return e.replace(/[A-Z]/g, t => "_" + t.toLowerCase());
}
a(ZC, "protoSnakeCase");
var mne = new Set(["constructor", "toString", "toJSON", "valueOf"]);
function qs(e) {
  return mne.has(e) ? e + "$" : e;
}
a(qs, "safeObjectProperty");
function jh(e) {
  for (const t of e.field) Ws(t, "jsonName") || (t.jsonName = mc(t.name));
  e.nestedType.forEach(jh);
}
a(jh, "restoreJsonNames");
function eH(e, t) {
  const r = e.values.find(o => o.name === t);
  if (!r) throw new Error(`cannot parse ${e} default value: ${t}`);
  return r.number;
}
a(eH, "parseTextFormatEnumValue");
function tH(e, t) {
  switch (e) {
    case D.STRING:
      return t;
    case D.BYTES:
      {
        const r = rH(t);
        if (r === !1) throw new Error(`cannot parse ${D[e]} default value: ${t}`);
        return r;
      }
    case D.INT64:
    case D.SFIXED64:
    case D.SINT64:
      return Bt.parse(t);
    case D.UINT64:
    case D.FIXED64:
      return Bt.uParse(t);
    case D.DOUBLE:
    case D.FLOAT:
      switch (t) {
        case "inf":
          return Number.POSITIVE_INFINITY;
        case "-inf":
          return Number.NEGATIVE_INFINITY;
        case "nan":
          return Number.NaN;
        default:
          return parseFloat(t);
      }
    case D.BOOL:
      return t === "true";
    case D.INT32:
    case D.UINT32:
    case D.SINT32:
    case D.FIXED32:
    case D.SFIXED32:
      return parseInt(t, 10);
  }
}
a(tH, "parseTextFormatScalarValue");
function rH(e) {
  const t = [],
    r = {
      tail: e,
      c: "",
      next() {
        return this.tail.length == 0 ? !1 : (this.c = this.tail[0], this.tail = this.tail.substring(1), !0);
      },
      take(o) {
        if (this.tail.length >= o) {
          const n = this.tail.substring(0, o);
          return this.tail = this.tail.substring(o), n;
        }
        return !1;
      }
    };
  for (; r.next();) switch (r.c) {
    case "\\":
      if (r.next()) switch (r.c) {
        case "\\":
          t.push(r.c.charCodeAt(0));
          break;
        case "b":
          t.push(8);
          break;
        case "f":
          t.push(12);
          break;
        case "n":
          t.push(10);
          break;
        case "r":
          t.push(13);
          break;
        case "t":
          t.push(9);
          break;
        case "v":
          t.push(11);
          break;
        case "0":
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
          {
            const o = r.c,
              n = r.take(2);
            if (n === !1) return !1;
            const i = parseInt(o + n, 8);
            if (Number.isNaN(i)) return !1;
            t.push(i);
            break;
          }
        case "x":
          {
            const o = r.c,
              n = r.take(2);
            if (n === !1) return !1;
            const i = parseInt(o + n, 16);
            if (Number.isNaN(i)) return !1;
            t.push(i);
            break;
          }
        case "u":
          {
            const o = r.c,
              n = r.take(4);
            if (n === !1) return !1;
            const i = parseInt(o + n, 16);
            if (Number.isNaN(i)) return !1;
            const c = new Uint8Array(4);
            new DataView(c.buffer).setInt32(0, i, !0), t.push(c[0], c[1], c[2], c[3]);
            break;
          }
        case "U":
          {
            const o = r.c,
              n = r.take(8);
            if (n === !1) return !1;
            const i = Bt.uEnc(o + n),
              c = new Uint8Array(8),
              s = new DataView(c.buffer);
            s.setInt32(0, i.lo, !0), s.setInt32(4, i.hi, !0), t.push(c[0], c[1], c[2], c[3], c[4], c[5], c[6], c[7]);
            break;
          }
      }
      break;
    default:
      t.push(r.c.charCodeAt(0));
  }
  return new Uint8Array(t);
}
a(rH, "unescapeBytesDefaultValue");
function* Hh(e) {
  switch (e.kind) {
    case "file":
      for (const t of e.messages) yield t, yield* Hh(t);
      yield* e.enums, yield* e.services, yield* e.extensions;
      break;
    case "message":
      for (const t of e.nestedMessages) yield t, yield* Hh(t);
      yield* e.nestedEnums, yield* e.nestedExtensions;
      break;
  }
}
a(Hh, "nestedTypes");
function QC(...e) {
  const t = oH();
  if (!e.length) return t;
  if ("$typeName" in e[0] && e[0].$typeName == "google.protobuf.FileDescriptorSet") {
    for (const r of e[0].file) tE(r, t);
    return t;
  }
  if ("$typeName" in e[0]) {
    let r = function (c) {
      const s = [];
      for (const m of c.dependency) {
        if (t.getFile(m) != null || i.has(m)) continue;
        const l = n(m);
        if (!l) throw new Error(`Unable to resolve ${m}, imported by ${c.name}`);
        "kind" in l ? t.addFile(l, !1, !0) : (i.add(l.name), s.push(l));
      }
      return s.concat(...s.map(r));
    };
    a(r, "recurseDeps");
    const o = e[0],
      n = e[1],
      i = new Set();
    for (const c of [o, ...r(o)].reverse()) tE(c, t);
  } else for (const r of e) for (const o of r.files) t.addFile(o);
  return t;
}
a(QC, "createFileRegistry");
function oH() {
  const e = new Map(),
    t = new Map(),
    r = new Map();
  return {
    kind: "registry",
    types: e,
    extendees: t,
    [Symbol.iterator]() {
      return e.values();
    },
    get files() {
      return r.values();
    },
    addFile(o, n, i) {
      if (r.set(o.proto.name, o), !n) for (const c of Hh(o)) this.add(c);
      if (i) for (const c of o.dependencies) this.addFile(c, n, i);
    },
    add(o) {
      if (o.kind == "extension") {
        let n = t.get(o.extendee.typeName);
        n || t.set(o.extendee.typeName, n = new Map()), n.set(o.number, o);
      }
      e.set(o.typeName, o);
    },
    get(o) {
      return e.get(o);
    },
    getFile(o) {
      return r.get(o);
    },
    getMessage(o) {
      const n = e.get(o);
      return n?.kind == "message" ? n : void 0;
    },
    getEnum(o) {
      const n = e.get(o);
      return n?.kind == "enum" ? n : void 0;
    },
    getExtension(o) {
      const n = e.get(o);
      return n?.kind == "extension" ? n : void 0;
    },
    getExtensionFor(o, n) {
      var i;
      return (i = t.get(o.typeName)) === null || i === void 0 ? void 0 : i.get(n);
    },
    getService(o) {
      const n = e.get(o);
      return n?.kind == "service" ? n : void 0;
    }
  };
}
a(oH, "createBaseRegistry");
var lne = 998,
  une = 999,
  dne = 9999,
  pne = 9,
  du = 10,
  pu = 11,
  fne = 12,
  nH = 14,
  JC = 3,
  hne = 2,
  aH = 1,
  xne = 0,
  eE = 1,
  iH = 2,
  gne = 3,
  vne = 1,
  bne = 2,
  wne = 1,
  yne = 2,
  Sne = 1001,
  cH = {
    998: {
      fieldPresence: 1,
      enumType: 2,
      repeatedFieldEncoding: 2,
      utf8Validation: 3,
      messageEncoding: 1,
      jsonFormat: 2,
      enforceNamingStyle: 2,
      defaultSymbolVisibility: 1
    },
    999: {
      fieldPresence: 2,
      enumType: 1,
      repeatedFieldEncoding: 1,
      utf8Validation: 2,
      messageEncoding: 1,
      jsonFormat: 1,
      enforceNamingStyle: 2,
      defaultSymbolVisibility: 1
    },
    1e3: {
      fieldPresence: 1,
      enumType: 1,
      repeatedFieldEncoding: 1,
      utf8Validation: 2,
      messageEncoding: 1,
      jsonFormat: 1,
      enforceNamingStyle: 2,
      defaultSymbolVisibility: 1
    },
    1001: {
      fieldPresence: 1,
      enumType: 1,
      repeatedFieldEncoding: 1,
      utf8Validation: 2,
      messageEncoding: 1,
      jsonFormat: 1,
      enforceNamingStyle: 1,
      defaultSymbolVisibility: 2
    }
  };
function tE(e, t) {
  var r, o;
  const n = {
      kind: "file",
      proto: e,
      deprecated: (o = (r = e.options) === null || r === void 0 ? void 0 : r.deprecated) !== null && o !== void 0 ? o : !1,
      edition: uH(e),
      name: e.name.replace(/\.proto$/, ""),
      dependencies: dH(e, t),
      enums: [],
      messages: [],
      extensions: [],
      services: [],
      toString() {
        return `file ${e.name}`;
      }
    },
    i = new Map(),
    c = {
      get(s) {
        return i.get(s);
      },
      add(s) {
        var m;
        Qo(((m = s.proto.options) === null || m === void 0 ? void 0 : m.mapEntry) === !0), i.set(s.typeName, s);
      }
    };
  for (const s of e.enumType) rE(s, n, void 0, t);
  for (const s of e.messageType) oE(s, n, void 0, t, c);
  for (const s of e.service) sH(s, n, t);
  zh(n, t);
  for (const s of i.values()) Gh(s, t, c);
  for (const s of n.messages) Gh(s, t, c), zh(s, t);
  t.addFile(n, !0);
}
a(tE, "addFile");
function zh(e, t) {
  switch (e.kind) {
    case "file":
      for (const r of e.proto.extension) {
        const o = Kh(r, e, t);
        e.extensions.push(o), t.add(o);
      }
      break;
    case "message":
      for (const r of e.proto.extension) {
        const o = Kh(r, e, t);
        e.nestedExtensions.push(o), t.add(o);
      }
      for (const r of e.nestedMessages) zh(r, t);
      break;
  }
}
a(zh, "addExtensions");
function Gh(e, t, r) {
  const o = e.proto.oneofDecl.map(i => lH(i, e)),
    n = new Set();
  for (const i of e.proto.field) {
    const c = hH(i, o),
      s = Kh(i, e, t, c, r);
    e.fields.push(s), e.field[s.localName] = s, c === void 0 ? e.members.push(s) : (c.fields.push(s), n.has(c) || (n.add(c), e.members.push(c)));
  }
  for (const i of o.filter(c => n.has(c))) e.oneofs.push(i);
  for (const i of e.nestedMessages) Gh(i, t, r);
}
a(Gh, "addFields");
function rE(e, t, r, o) {
  var n, i, c, s, m;
  const l = pH(e.name, e.value),
    u = {
      kind: "enum",
      proto: e,
      deprecated: (i = (n = e.options) === null || n === void 0 ? void 0 : n.deprecated) !== null && i !== void 0 ? i : !1,
      file: t,
      parent: r,
      open: !0,
      name: e.name,
      typeName: fu(e, r, t),
      value: {},
      values: [],
      sharedPrefix: l,
      toString() {
        return `enum ${this.typeName}`;
      }
    };
  u.open = bH(u), o.add(u);
  for (const d of e.value) {
    const p = d.name;
    u.values.push(u.value[d.number] = {
      kind: "enum_value",
      proto: d,
      deprecated: (s = (c = d.options) === null || c === void 0 ? void 0 : c.deprecated) !== null && s !== void 0 ? s : !1,
      parent: u,
      name: p,
      localName: qs(l == null ? p : p.substring(l.length)),
      number: d.number,
      toString() {
        return `enum value ${u.typeName}.${p}`;
      }
    });
  }
  ((m = r?.nestedEnums) !== null && m !== void 0 ? m : t.enums).push(u);
}
a(rE, "addEnum");
function oE(e, t, r, o, n) {
  var i, c, s, m;
  const l = {
    kind: "message",
    proto: e,
    deprecated: (c = (i = e.options) === null || i === void 0 ? void 0 : i.deprecated) !== null && c !== void 0 ? c : !1,
    file: t,
    parent: r,
    name: e.name,
    typeName: fu(e, r, t),
    fields: [],
    field: {},
    oneofs: [],
    members: [],
    nestedEnums: [],
    nestedMessages: [],
    nestedExtensions: [],
    toString() {
      return `message ${this.typeName}`;
    }
  };
  ((s = e.options) === null || s === void 0 ? void 0 : s.mapEntry) === !0 ? n.add(l) : (((m = r?.nestedMessages) !== null && m !== void 0 ? m : t.messages).push(l), o.add(l));
  for (const u of e.enumType) rE(u, t, l, o);
  for (const u of e.nestedType) oE(u, t, l, o, n);
}
a(oE, "addMessage");
function sH(e, t, r) {
  var o, n;
  const i = {
    kind: "service",
    proto: e,
    deprecated: (n = (o = e.options) === null || o === void 0 ? void 0 : o.deprecated) !== null && n !== void 0 ? n : !1,
    file: t,
    name: e.name,
    typeName: fu(e, void 0, t),
    methods: [],
    method: {},
    toString() {
      return `service ${this.typeName}`;
    }
  };
  t.services.push(i), r.add(i);
  for (const c of e.method) {
    const s = mH(c, i, r);
    i.methods.push(s), i.method[s.localName] = s;
  }
}
a(sH, "addService");
function mH(e, t, r) {
  var o, n, i, c;
  let s;
  e.clientStreaming && e.serverStreaming ? s = "bidi_streaming" : e.clientStreaming ? s = "client_streaming" : e.serverStreaming ? s = "server_streaming" : s = "unary";
  const m = r.getMessage(ca(e.inputType)),
    l = r.getMessage(ca(e.outputType));
  Qo(m, `invalid MethodDescriptorProto: input_type ${e.inputType} not found`), Qo(l, `invalid MethodDescriptorProto: output_type ${e.inputType} not found`);
  const u = e.name;
  return {
    kind: "rpc",
    proto: e,
    deprecated: (n = (o = e.options) === null || o === void 0 ? void 0 : o.deprecated) !== null && n !== void 0 ? n : !1,
    parent: t,
    name: u,
    localName: qs(u.length ? qs(u[0].toLowerCase() + u.substring(1)) : u),
    methodKind: s,
    input: m,
    output: l,
    idempotency: (c = (i = e.options) === null || i === void 0 ? void 0 : i.idempotencyLevel) !== null && c !== void 0 ? c : xne,
    toString() {
      return `rpc ${t.typeName}.${u}`;
    }
  };
}
a(mH, "newMethod");
function lH(e, t) {
  return {
    kind: "oneof",
    proto: e,
    deprecated: !1,
    parent: t,
    fields: [],
    name: e.name,
    localName: qs(mc(e.name)),
    toString() {
      return `oneof ${t.typeName}.${this.name}`;
    }
  };
}
a(lH, "newOneof");
function Kh(e, t, r, o, n) {
  var i, c, s;
  const m = n === void 0,
    l = {
      kind: "field",
      proto: e,
      deprecated: (c = (i = e.options) === null || i === void 0 ? void 0 : i.deprecated) !== null && c !== void 0 ? c : !1,
      name: e.name,
      number: e.number,
      scalar: void 0,
      message: void 0,
      enum: void 0,
      presence: xH(e, o, m, t),
      utf8Validation: wH(e, t),
      listKind: void 0,
      mapKind: void 0,
      mapKey: void 0,
      delimitedEncoding: void 0,
      packed: void 0,
      longAsString: !1,
      getDefaultValue: void 0
    };
  let u;
  if (m) {
    const f = t.kind == "file" ? t : t.file,
      g = t.kind == "file" ? void 0 : t,
      x = fu(e, g, f);
    l.kind = "extension", l.file = f, l.parent = g, l.oneof = void 0, l.typeName = x, l.jsonName = `[${x}]`, u = a(() => `extension ${x}`, "toStr");
    const v = r.getMessage(ca(e.extendee));
    Qo(v, `invalid FieldDescriptorProto: extendee ${e.extendee} not found`), l.extendee = v;
  } else {
    const f = t;
    Qo(f.kind == "message"), l.parent = f, l.oneof = o, l.localName = o ? mc(e.name) : qs(mc(e.name)), l.jsonName = e.jsonName, u = a(() => `field ${f.typeName}.${e.name}`, "toStr");
  }
  Object.defineProperty(l, "toString", {
    value: u,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
  const d = e.label,
    p = e.type,
    h = (s = e.options) === null || s === void 0 ? void 0 : s.jstype;
  if (d === JC) {
    const f = p == pu ? n?.get(ca(e.typeName)) : void 0;
    if (f) {
      l.fieldKind = "map";
      const {
        key: g,
        value: x
      } = vH(f);
      return l.mapKey = g.scalar, l.mapKind = x.fieldKind, l.message = x.message, l.delimitedEncoding = !1, l.enum = x.enum, l.scalar = x.scalar, l;
    }
    switch (l.fieldKind = "list", p) {
      case pu:
      case du:
        l.listKind = "message", l.message = r.getMessage(ca(e.typeName)), Qo(l.message), l.delimitedEncoding = nE(e, t);
        break;
      case nH:
        l.listKind = "enum", l.enum = r.getEnum(ca(e.typeName)), Qo(l.enum);
        break;
      default:
        l.listKind = "scalar", l.scalar = p, l.longAsString = h == aH;
        break;
    }
    return l.packed = gH(e, t), l;
  }
  switch (p) {
    case pu:
    case du:
      l.fieldKind = "message", l.message = r.getMessage(ca(e.typeName)), Qo(l.message, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), l.delimitedEncoding = nE(e, t), l.getDefaultValue = () => {};
      break;
    case nH:
      {
        const f = r.getEnum(ca(e.typeName));
        Qo(f !== void 0, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), l.fieldKind = "enum", l.enum = r.getEnum(ca(e.typeName)), l.getDefaultValue = () => Ws(e, "defaultValue") ? eH(f, e.defaultValue) : void 0;
        break;
      }
    default:
      {
        l.fieldKind = "scalar", l.scalar = p, l.longAsString = h == aH, l.getDefaultValue = () => Ws(e, "defaultValue") ? tH(p, e.defaultValue) : void 0;
        break;
      }
  }
  return l;
}
a(Kh, "newField");
function uH(e) {
  switch (e.syntax) {
    case "":
    case "proto2":
      return lne;
    case "proto3":
      return une;
    case "editions":
      if (e.edition === dne) return Sne;
      if (e.edition in cH) return e.edition;
      throw new Error(`${e.name}: unsupported edition`);
    default:
      throw new Error(`${e.name}: unsupported syntax "${e.syntax}"`);
  }
}
a(uH, "getFileEdition");
function dH(e, t) {
  return e.dependency.map(r => {
    const o = t.getFile(r);
    if (!o) throw new Error(`Cannot find ${r}, imported by ${e.name}`);
    return o;
  });
}
a(dH, "findFileDependencies");
function pH(e, t) {
  const r = fH(e) + "_";
  for (const o of t) {
    if (!o.name.toLowerCase().startsWith(r)) return;
    const n = o.name.substring(r.length);
    if (n.length == 0 || /^\d/.test(n)) return;
  }
  return r;
}
a(pH, "findEnumSharedPrefix");
function fH(e) {
  return (e.substring(0, 1) + e.substring(1).replace(/[A-Z]/g, t => "_" + t)).toLowerCase();
}
a(fH, "camelToSnakeCase");
function fu(e, t, r) {
  let o;
  return t ? o = `${t.typeName}.${e.name}` : r.proto.package.length > 0 ? o = `${r.proto.package}.${e.name}` : o = `${e.name}`, o;
}
a(fu, "makeTypeName");
function ca(e) {
  return e.startsWith(".") ? e.substring(1) : e;
}
a(ca, "trimLeadingDot");
function hH(e, t) {
  if (!Ws(e, "oneofIndex") || e.proto3Optional) return;
  const r = t[e.oneofIndex];
  return Qo(r, `invalid FieldDescriptorProto: oneof #${e.oneofIndex} for field #${e.number} not found`), r;
}
a(hH, "findOneof");
function xH(e, t, r, o) {
  if (e.label == hne) return gne;
  if (e.label == JC) return iH;
  if (t || e.proto3Optional || r) return eE;
  const n = hi("fieldPresence", {
    proto: e,
    parent: o
  });
  return n == iH && (e.type == pu || e.type == du) ? eE : n;
}
a(xH, "getFieldPresence");
function gH(e, t) {
  if (e.label != JC) return !1;
  switch (e.type) {
    case pne:
    case fne:
    case du:
    case pu:
      return !1;
  }
  const r = e.options;
  return r && Ws(r, "packed") ? r.packed : vne == hi("repeatedFieldEncoding", {
    proto: e,
    parent: t
  });
}
a(gH, "isPackedField");
function vH(e) {
  const t = e.fields.find(o => o.number === 1),
    r = e.fields.find(o => o.number === 2);
  return Qo(t && t.fieldKind == "scalar" && t.scalar != D.BYTES && t.scalar != D.FLOAT && t.scalar != D.DOUBLE && r && r.fieldKind != "list" && r.fieldKind != "map"), {
    key: t,
    value: r
  };
}
a(vH, "findMapEntryFields");
function bH(e) {
  var t;
  return wne == hi("enumType", {
    proto: e.proto,
    parent: (t = e.parent) !== null && t !== void 0 ? t : e.file
  });
}
a(bH, "isEnumOpen");
function nE(e, t) {
  return e.type == du ? !0 : bne == hi("messageEncoding", {
    proto: e,
    parent: t
  });
}
a(nE, "isDelimitedEncoding");
function wH(e, t) {
  return yne == hi("utf8Validation", {
    proto: e,
    parent: t
  });
}
a(wH, "isUtf8Validated");
function hi(e, t) {
  var r, o;
  const n = (r = t.proto.options) === null || r === void 0 ? void 0 : r.features;
  if (n) {
    const i = n[e];
    if (i != 0) return i;
  }
  if ("kind" in t) {
    if (t.kind == "message") return hi(e, (o = t.parent) !== null && o !== void 0 ? o : t.file);
    const i = cH[t.edition];
    if (!i) throw new Error(`feature default for edition ${t.edition} not found`);
    return i[e];
  }
  return hi(e, t.parent);
}
a(hi, "resolveFeature");
function Qo(e, t) {
  if (!e) throw new Error(t);
}
a(Qo, "assert");
function yH(e) {
  const t = SH(e);
  return t.messageType.forEach(jh), QC(t, () => {}).getFile(t.name);
}
a(yH, "boot");
function SH(e) {
  return Object.assign(Object.create({
    syntax: "",
    edition: 0
  }), Object.assign(Object.assign({
    $typeName: "google.protobuf.FileDescriptorProto",
    dependency: [],
    publicDependency: [],
    weakDependency: [],
    optionDependency: [],
    service: [],
    extension: []
  }, e), {
    messageType: e.messageType.map(aE),
    enumType: e.enumType.map(iE)
  }));
}
a(SH, "bootFileDescriptorProto");
function aE(e) {
  var t, r, o, n, i, c, s, m;
  return Object.assign(Object.create({
    visibility: 0
  }), {
    $typeName: "google.protobuf.DescriptorProto",
    name: e.name,
    field: (r = (t = e.field) === null || t === void 0 ? void 0 : t.map(CH)) !== null && r !== void 0 ? r : [],
    extension: [],
    nestedType: (n = (o = e.nestedType) === null || o === void 0 ? void 0 : o.map(aE)) !== null && n !== void 0 ? n : [],
    enumType: (c = (i = e.enumType) === null || i === void 0 ? void 0 : i.map(iE)) !== null && c !== void 0 ? c : [],
    extensionRange: (m = (s = e.extensionRange) === null || s === void 0 ? void 0 : s.map(u => Object.assign({
      $typeName: "google.protobuf.DescriptorProto.ExtensionRange"
    }, u))) !== null && m !== void 0 ? m : [],
    oneofDecl: [],
    reservedRange: [],
    reservedName: []
  });
}
a(aE, "bootDescriptorProto");
function CH(e) {
  return Object.assign(Object.create({
    label: 1,
    typeName: "",
    extendee: "",
    defaultValue: "",
    oneofIndex: 0,
    jsonName: "",
    proto3Optional: !1
  }), Object.assign(Object.assign({
    $typeName: "google.protobuf.FieldDescriptorProto"
  }, e), {
    options: e.options ? EH(e.options) : void 0
  }));
}
a(CH, "bootFieldDescriptorProto");
function EH(e) {
  var t, r, o;
  return Object.assign(Object.create({
    ctype: 0,
    packed: !1,
    jstype: 0,
    lazy: !1,
    unverifiedLazy: !1,
    deprecated: !1,
    weak: !1,
    debugRedact: !1,
    retention: 0
  }), Object.assign(Object.assign({
    $typeName: "google.protobuf.FieldOptions"
  }, e), {
    targets: (t = e.targets) !== null && t !== void 0 ? t : [],
    editionDefaults: (o = (r = e.editionDefaults) === null || r === void 0 ? void 0 : r.map(i => Object.assign({
      $typeName: "google.protobuf.FieldOptions.EditionDefault"
    }, i))) !== null && o !== void 0 ? o : [],
    uninterpretedOption: []
  }));
}
a(EH, "bootFieldOptions");
function iE(e) {
  return Object.assign(Object.create({
    visibility: 0
  }), {
    $typeName: "google.protobuf.EnumDescriptorProto",
    name: e.name,
    reservedName: [],
    reservedRange: [],
    value: e.value.map(r => Object.assign({
      $typeName: "google.protobuf.EnumValueDescriptorProto"
    }, r))
  });
}
a(iE, "bootEnumDescriptorProto");
function sa(e, t, ...r) {
  return r.reduce((o, n) => o.nestedMessages[n], e.messages[t]);
}
a(sa, "messageDesc");
function Wh(e, t, ...r) {
  if (r.length == 0) return e.enums[t];
  const o = r.pop();
  return r.reduce((n, i) => n.nestedMessages[i], e.messages[t]).nestedEnums[o];
}
a(Wh, "enumDesc");
function $h(e) {
  const t = {};
  for (const r of e.values) t[r.localName] = r.number, t[r.number] = r.localName;
  return t;
}
a($h, "tsEnum");