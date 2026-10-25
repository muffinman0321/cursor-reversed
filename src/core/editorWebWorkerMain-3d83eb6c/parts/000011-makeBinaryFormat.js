function makeBinaryFormat() {
  return {
    makeReadOptions: makeReadOptions2,
    makeWriteOptions: makeWriteOptions2,
    listUnknownFields(t) {
      return t[unknownFieldsSymbol] ?? [];
    },
    discardUnknownFields(t) {
      delete t[unknownFieldsSymbol];
    },
    writeUnknownFields(t, e) {
      const r = t[unknownFieldsSymbol];
      if (r) for (const i of r) e.tag(i.no, i.wireType).raw(i.data);
    },
    onUnknownField(t, e, n, r) {
      const i = t;
      Array.isArray(i[unknownFieldsSymbol]) || (i[unknownFieldsSymbol] = []), i[unknownFieldsSymbol].push({
        no: e,
        wireType: n,
        data: new Uint8Array(r)
      });
    },
    readMessage(t, e, n, r, i) {
      const s = t.getType(),
        o = i ? e.len : e.pos + n;
      let a, u;
      for (; e.pos < o && ([a, u] = e.tag(), !(i === !0 && u == WireType.EndGroup));) {
        const l = s.fields.find(a);
        if (!l) {
          const f = e.skip(u, a);
          r.readUnknownFields && this.onUnknownField(t, a, u, f);
          continue;
        }
        readField2(t, e, l, u, r);
      }
      if (i && (u != WireType.EndGroup || a !== n)) throw new Error("invalid end group tag");
    },
    readField: readField2,
    writeMessage(t, e, n) {
      const r = t.getType();
      for (const i of r.fields.byNumber()) {
        if (!isFieldSet(i, t)) {
          if (i.req) throw new Error(`cannot encode field ${r.typeName}.${i.name} to binary: required field not set`);
          continue;
        }
        const s = i.oneof ? t[i.oneof.localName].value : t[i.localName];
        writeField2(i, s, e, n);
      }
      return n.writeUnknownFields && this.writeUnknownFields(t, e), e;
    },
    writeField(t, e, n, r) {
      e !== void 0 && writeField2(t, e, n, r);
    }
  };
}
function readField2(t, e, n, r, i) {
  let {
    repeated: s,
    localName: o
  } = n;
  switch (n.oneof && (t = t[n.oneof.localName], t.case != o && delete t.value, t.case = o, o = "value"), n.kind) {
    case "scalar":
    case "enum":
      const a = n.kind == "enum" ? ScalarType.INT32 : n.T;
      let u = readScalar2;
      if (n.kind == "scalar" && n.L > 0 && (u = readScalarLTString), s) {
        let m = t[o];
        if (r == WireType.LengthDelimited && a != ScalarType.STRING && a != ScalarType.BYTES) {
          let g = e.uint32() + e.pos;
          for (; e.pos < g;) m.push(u(e, a));
        } else m.push(u(e, a));
      } else t[o] = u(e, a);
      break;
    case "message":
      const l = n.T;
      s ? t[o].push(readMessageField(e, new l(), i, n)) : isMessage(t[o]) ? readMessageField(e, t[o], i, n) : (t[o] = readMessageField(e, new l(), i, n), l.fieldWrapper && !n.oneof && !n.repeated && (t[o] = l.fieldWrapper.unwrapField(t[o])));
      break;
    case "map":
      let [f, c] = readMapEntry(n, e, i);
      t[o][f] = c;
      break;
  }
}
function readMessageField(t, e, n, r) {
  const i = e.getType().runtime.bin,
    s = r?.delimited;
  return i.readMessage(e, t, s ? r.no : t.uint32(), n, s), e;
}
function readMapEntry(t, e, n) {
  const r = e.uint32(),
    i = e.pos + r;
  let s, o;
  for (; e.pos < i;) {
    const [a] = e.tag();
    switch (a) {
      case 1:
        s = readScalar2(e, t.K);
        break;
      case 2:
        switch (t.V.kind) {
          case "scalar":
            o = readScalar2(e, t.V.T);
            break;
          case "enum":
            o = e.int32();
            break;
          case "message":
            o = readMessageField(e, new t.V.T(), n, void 0);
            break;
        }
        break;
    }
  }
  if (s === void 0 && (s = scalarZeroValue(t.K, LongType.BIGINT)), typeof s != "string" && typeof s != "number" && (s = s.toString()), o === void 0) switch (t.V.kind) {
    case "scalar":
      o = scalarZeroValue(t.V.T, LongType.BIGINT);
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
function readScalarLTString(t, e) {
  const n = readScalar2(t, e);
  return typeof n == "bigint" ? n.toString() : n;
}
function readScalar2(t, e) {
  switch (e) {
    case ScalarType.STRING:
      return t.string();
    case ScalarType.BOOL:
      return t.bool();
    case ScalarType.DOUBLE:
      return t.double();
    case ScalarType.FLOAT:
      return t.float();
    case ScalarType.INT32:
      return t.int32();
    case ScalarType.INT64:
      return t.int64();
    case ScalarType.UINT64:
      return t.uint64();
    case ScalarType.FIXED64:
      return t.fixed64();
    case ScalarType.BYTES:
      return t.bytes();
    case ScalarType.FIXED32:
      return t.fixed32();
    case ScalarType.SFIXED32:
      return t.sfixed32();
    case ScalarType.SFIXED64:
      return t.sfixed64();
    case ScalarType.SINT64:
      return t.sint64();
    case ScalarType.UINT32:
      return t.uint32();
    case ScalarType.SINT32:
      return t.sint32();
  }
}
function writeField2(t, e, n, r) {
  assert2(e !== void 0);
  const i = t.repeated;
  switch (t.kind) {
    case "scalar":
    case "enum":
      let s = t.kind == "enum" ? ScalarType.INT32 : t.T;
      if (i) {
        if (assert2(Array.isArray(e)), t.packed) writePacked(n, s, t.no, e);else for (const o of e) writeScalar2(n, s, t.no, o);
      } else writeScalar2(n, s, t.no, e);
      break;
    case "message":
      if (i) {
        assert2(Array.isArray(e));
        for (const o of e) writeMessageField(n, r, t, o);
      } else writeMessageField(n, r, t, e);
      break;
    case "map":
      assert2(typeof e == "object" && e != null);
      for (const [o, a] of Object.entries(e)) writeMapEntry(n, r, t, o, a);
      break;
  }
}
function writeMapEntry(t, e, n, r, i) {
  t.tag(n.no, WireType.LengthDelimited), t.fork();
  let s = r;
  switch (n.K) {
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
      s = Number.parseInt(r);
      break;
    case ScalarType.BOOL:
      assert2(r == "true" || r == "false"), s = r == "true";
      break;
  }
  switch (writeScalar2(t, n.K, 1, s), n.V.kind) {
    case "scalar":
      writeScalar2(t, n.V.T, 2, i);
      break;
    case "enum":
      writeScalar2(t, ScalarType.INT32, 2, i);
      break;
    case "message":
      assert2(i !== void 0), t.tag(2, WireType.LengthDelimited).bytes(i.toBinary(e));
      break;
  }
  t.join();
}
function writeMessageField(t, e, n, r) {
  const i = wrapField(n.T, r);
  n.delimited ? t.tag(n.no, WireType.StartGroup).raw(i.toBinary(e)).tag(n.no, WireType.EndGroup) : t.tag(n.no, WireType.LengthDelimited).bytes(i.toBinary(e));
}
function writeScalar2(t, e, n, r) {
  assert2(r !== void 0);
  let [i, s] = scalarTypeInfo(e);
  t.tag(n, i)[s](r);
}
function writePacked(t, e, n, r) {
  if (!r.length) return;
  t.tag(n, WireType.LengthDelimited).fork();
  let [, i] = scalarTypeInfo(e);
  for (let s = 0; s < r.length; s++) t[i](r[s]);
  t.join();
}
function scalarTypeInfo(t) {
  let e = WireType.Varint;
  switch (t) {
    case ScalarType.BYTES:
    case ScalarType.STRING:
      e = WireType.LengthDelimited;
      break;
    case ScalarType.DOUBLE:
    case ScalarType.FIXED64:
    case ScalarType.SFIXED64:
      e = WireType.Bit64;
      break;
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.FLOAT:
      e = WireType.Bit32;
      break;
  }
  const n = ScalarType[t].toLowerCase();
  return [e, n];
}
function makeUtilCommon() {
  return {
    setEnumType,
    initPartial(t, e) {
      if (t === void 0) return;
      const n = e.getType();
      for (const r of n.fields.byMember()) {
        const i = r.localName,
          s = e,
          o = t;
        if (o[i] != null) switch (r.kind) {
          case "oneof":
            const a = o[i].case;
            if (a === void 0) continue;
            const u = r.findField(a);
            let l = o[i].value;
            u && u.kind == "message" && !isMessage(l, u.T) ? l = new u.T(l) : u && u.kind === "scalar" && u.T === ScalarType.BYTES && (l = toU8Arr(l)), s[i] = {
              case: a,
              value: l
            };
            break;
          case "scalar":
          case "enum":
            let f = o[i];
            r.T === ScalarType.BYTES && (f = r.repeated ? f.map(toU8Arr) : toU8Arr(f)), s[i] = f;
            break;
          case "map":
            switch (r.V.kind) {
              case "scalar":
              case "enum":
                if (r.V.T === ScalarType.BYTES) for (const [h, g] of Object.entries(o[i])) s[i][h] = toU8Arr(g);else Object.assign(s[i], o[i]);
                break;
              case "message":
                const m = r.V.T;
                for (const h of Object.keys(o[i])) {
                  let g = o[i][h];
                  m.fieldWrapper || (g = new m(g)), s[i][h] = g;
                }
                break;
            }
            break;
          case "message":
            const c = r.T;
            if (r.repeated) s[i] = o[i].map(m => isMessage(m, c) ? m : new c(m));else {
              const m = o[i];
              c.fieldWrapper ? c.typeName === "google.protobuf.BytesValue" ? s[i] = toU8Arr(m) : s[i] = m : s[i] = isMessage(m, c) ? m : new c(m);
            }
            break;
        }
      }
    },
    equals(t, e, n) {
      return e === n ? !0 : !e || !n ? !1 : t.fields.byMember().every(r => {
        const i = e[r.localName],
          s = n[r.localName];
        if (r.repeated) {
          if (i.length !== s.length) return !1;
          switch (r.kind) {
            case "message":
              return i.every((o, a) => r.T.equals(o, s[a]));
            case "scalar":
              return i.every((o, a) => scalarEquals(r.T, o, s[a]));
            case "enum":
              return i.every((o, a) => scalarEquals(ScalarType.INT32, o, s[a]));
          }
          throw new Error(`repeated cannot contain ${r.kind}`);
        }
        switch (r.kind) {
          case "message":
            return r.T.equals(i, s);
          case "enum":
            return scalarEquals(ScalarType.INT32, i, s);
          case "scalar":
            return scalarEquals(r.T, i, s);
          case "oneof":
            if (i.case !== s.case) return !1;
            const o = r.findField(i.case);
            if (o === void 0) return !0;
            switch (o.kind) {
              case "message":
                return o.T.equals(i.value, s.value);
              case "enum":
                return scalarEquals(ScalarType.INT32, i.value, s.value);
              case "scalar":
                return scalarEquals(o.T, i.value, s.value);
            }
            throw new Error(`oneof cannot contain ${o.kind}`);
          case "map":
            const a = Object.keys(i).concat(Object.keys(s));
            switch (r.V.kind) {
              case "message":
                const u = r.V.T;
                return a.every(f => u.equals(i[f], s[f]));
              case "enum":
                return a.every(f => scalarEquals(ScalarType.INT32, i[f], s[f]));
              case "scalar":
                const l = r.V.T;
                return a.every(f => scalarEquals(l, i[f], s[f]));
            }
            break;
        }
      });
    },
    clone(t) {
      const e = t.getType(),
        n = new e(),
        r = n;
      for (const i of e.fields.byMember()) {
        const s = t[i.localName];
        let o;
        if (i.repeated) o = s.map(cloneSingularField);else if (i.kind == "map") {
          o = r[i.localName];
          for (const [a, u] of Object.entries(s)) o[a] = cloneSingularField(u);
        } else i.kind == "oneof" ? o = i.findField(s.case) ? {
          case: s.case,
          value: cloneSingularField(s.value)
        } : {
          case: void 0
        } : o = cloneSingularField(s);
        r[i.localName] = o;
      }
      for (const i of e.runtime.bin.listUnknownFields(t)) e.runtime.bin.onUnknownField(r, i.no, i.wireType, i.data);
      return n;
    }
  };
}
function cloneSingularField(t) {
  if (t === void 0) return t;
  if (isMessage(t)) return t.clone();
  if (t instanceof Uint8Array) {
    const e = new Uint8Array(t.byteLength);
    return e.set(t), e;
  }
  return t;
}
function toU8Arr(t) {
  return t instanceof Uint8Array ? t : new Uint8Array(t);
}
function makeProtoRuntime(t, e, n) {
  return {
    syntax: t,
    json: makeJsonFormat(),
    bin: makeBinaryFormat(),
    util: {
      ...makeUtilCommon(),
      newFieldList: e,
      initFields: n
    },
    makeMessageType(r, i, s) {
      return makeMessageType(this, r, i, s);
    },
    makeEnum,
    makeEnumType,
    getEnumType,
    makeExtension(r, i, s) {
      return makeExtension(this, r, i, s);
    }
  };
}
var InternalFieldList = class {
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
function localFieldName(t, e) {
  const n = protoCamelCase(t);
  return e ? n : safeObjectProperty(safeMessageProperty(n));
}
function localOneofName(t) {
  return localFieldName(t, !1);
}
var fieldJsonName = protoCamelCase;
function protoCamelCase(t) {
  let e = !1;
  const n = [];
  for (let r = 0; r < t.length; r++) {
    let i = t.charAt(r);
    switch (i) {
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
        n.push(i), e = !1;
        break;
      default:
        e && (e = !1, i = i.toUpperCase()), n.push(i);
        break;
    }
  }
  return n.join("");
}
var reservedObjectProperties = new Set(["constructor", "toString", "toJSON", "valueOf"]),
  reservedMessageProperties = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
  fallback = t => `${t}$`,
  safeMessageProperty = t => reservedMessageProperties.has(t) ? fallback(t) : t,
  safeObjectProperty = t => reservedObjectProperties.has(t) ? fallback(t) : t,
  InternalOneofInfo = class {
    constructor(t) {
      this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = t, this.localName = localOneofName(t);
    }
    addField(t) {
      assert2(t.oneof === this, `field ${t.name} not one of ${this.name}`), this.fields.push(t);
    }
    findField(t) {
      if (!this._lookup) {
        this._lookup = Object.create(null);
        for (let e = 0; e < this.fields.length; e++) this._lookup[this.fields[e].localName] = this.fields[e];
      }
      return this._lookup[t];
    }
  };
function normalizeFieldInfos(t, e) {
  const n = [];
  let r;
  for (const i of typeof t == "function" ? t() : t) {
    const s = i;
    if (s.localName = localFieldName(i.name, i.oneof !== void 0), s.jsonName = i.jsonName ?? fieldJsonName(i.name), s.repeated = i.repeated ?? !1, i.kind == "scalar" && (s.L = i.L ?? LongType.BIGINT), s.delimited = i.delimited ?? !1, s.req = i.req ?? !1, s.opt = i.opt ?? !1, i.packed === void 0 && (e ? s.packed = i.kind == "enum" || i.kind == "scalar" && i.T != ScalarType.BYTES && i.T != ScalarType.STRING : s.packed = !1), i.oneof !== void 0) {
      const o = typeof i.oneof == "string" ? i.oneof : i.oneof.name;
      (!r || r.name != o) && (r = new InternalOneofInfo(o)), s.oneof = r, r.addField(s);
    }
    n.push(s);
  }
  return n;
}
var proto3 = makeProtoRuntime("proto3", t => new InternalFieldList(t, e => normalizeFieldInfos(e, !0)), t => {
    for (const e of t.getType().fields.byMember()) {
      if (e.opt) continue;
      const n = e.localName,
        r = t;
      if (e.repeated) {
        r[n] = [];
        continue;
      }
      switch (e.kind) {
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
          r[n] = scalarZeroValue(e.T, e.L);
          break;
        case "message":
          break;
      }
    }
  }),
  proto2 = makeProtoRuntime("proto2", t => new InternalFieldList(t, e => normalizeFieldInfos(e, !1)), t => {
    for (const e of t.getType().fields.byMember()) {
      const n = e.localName,
        r = t;
      if (e.repeated) {
        r[n] = [];
        continue;
      }
      switch (e.kind) {
        case "oneof":
          r[n] = {
            case: void 0
          };
          break;
        case "map":
          r[n] = {};
          break;
        case "scalar":
        case "enum":
        case "message":
          break;
      }
    }
  }),
  protoDouble = {
    NaN: Number.NaN,
    POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
    NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
  },
  Edition = (t => (t[t.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", t[t.EDITION_LEGACY = 900] = "EDITION_LEGACY", t[t.EDITION_PROTO2 = 998] = "EDITION_PROTO2", t[t.EDITION_PROTO3 = 999] = "EDITION_PROTO3", t[t.EDITION_2023 = 1e3] = "EDITION_2023", t[t.EDITION_2024 = 1001] = "EDITION_2024", t[t.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", t[t.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", t[t.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", t[t.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", t[t.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", t[t.EDITION_MAX = 2147483647] = "EDITION_MAX", t))(Edition || {});
proto2.util.setEnumType(Edition, "google.protobuf.Edition", [{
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
var _FileDescriptorSet = class oe extends Message {
  constructor(e) {
    super(), this.file = [], proto2.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new oe().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new oe().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new oe().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto2.util.equals(oe, e, n);
  }
};
_FileDescriptorSet.runtime = proto2, _FileDescriptorSet.typeName = "google.protobuf.FileDescriptorSet", _FileDescriptorSet.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "file",
  kind: "message",
  T: FileDescriptorProto,
  repeated: !0
}]);
var _FileDescriptorProto = class ae extends Message {
  constructor(e) {
    super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], proto2.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new ae().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new ae().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new ae().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto2.util.equals(ae, e, n);
  }
};
_FileDescriptorProto.runtime = proto2, _FileDescriptorProto.typeName = "google.protobuf.FileDescriptorProto", _FileDescriptorProto.fields = proto2.util.newFieldList(() => [{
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
  T: DescriptorProto,
  repeated: !0
}, {
  no: 5,
  name: "enum_type",
  kind: "message",
  T: EnumDescriptorProto,
  repeated: !0
}, {
  no: 6,
  name: "service",
  kind: "message",
  T: ServiceDescriptorProto,
  repeated: !0
}, {
  no: 7,
  name: "extension",
  kind: "message",
  T: FieldDescriptorProto,
  repeated: !0
}, {
  no: 8,
  name: "options",
  kind: "message",
  T: FileOptions,
  opt: !0
}, {
  no: 9,
  name: "source_code_info",
  kind: "message",
  T: SourceCodeInfo,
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
  T: proto2.getEnumType(Edition),
  opt: !0
}]);
var FileDescriptorProto = _FileDescriptorProto,
  _DescriptorProto = class ue extends Message {
    constructor(e) {
      super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new ue().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ue().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ue().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(ue, e, n);
    }
  };
_DescriptorProto.runtime = proto2, _DescriptorProto.typeName = "google.protobuf.DescriptorProto", _DescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "field",
  kind: "message",
  T: FieldDescriptorProto,
  repeated: !0
}, {
  no: 6,
  name: "extension",
  kind: "message",
  T: FieldDescriptorProto,
  repeated: !0
}, {
  no: 3,
  name: "nested_type",
  kind: "message",
  T: _DescriptorProto,
  repeated: !0
}, {
  no: 4,
  name: "enum_type",
  kind: "message",
  T: EnumDescriptorProto,
  repeated: !0
}, {
  no: 5,
  name: "extension_range",
  kind: "message",
  T: DescriptorProto_ExtensionRange,
  repeated: !0
}, {
  no: 8,
  name: "oneof_decl",
  kind: "message",
  T: OneofDescriptorProto,
  repeated: !0
}, {
  no: 7,
  name: "options",
  kind: "message",
  T: MessageOptions,
  opt: !0
}, {
  no: 9,
  name: "reserved_range",
  kind: "message",
  T: DescriptorProto_ReservedRange,
  repeated: !0
}, {
  no: 10,
  name: "reserved_name",
  kind: "scalar",
  T: 9,
  repeated: !0
}]);
var DescriptorProto = _DescriptorProto,
  _DescriptorProto_ExtensionRange = class le extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new le().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new le().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new le().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(le, e, n);
    }
  };
_DescriptorProto_ExtensionRange.runtime = proto2, _DescriptorProto_ExtensionRange.typeName = "google.protobuf.DescriptorProto.ExtensionRange", _DescriptorProto_ExtensionRange.fields = proto2.util.newFieldList(() => [{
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
  T: ExtensionRangeOptions,
  opt: !0
}]);
var DescriptorProto_ExtensionRange = _DescriptorProto_ExtensionRange,
  _DescriptorProto_ReservedRange = class ce extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new ce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(ce, e, n);
    }
  };
_DescriptorProto_ReservedRange.runtime = proto2, _DescriptorProto_ReservedRange.typeName = "google.protobuf.DescriptorProto.ReservedRange", _DescriptorProto_ReservedRange.fields = proto2.util.newFieldList(() => [{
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
var DescriptorProto_ReservedRange = _DescriptorProto_ReservedRange,
  _ExtensionRangeOptions = class fe extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], this.declaration = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new fe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new fe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new fe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(fe, e, n);
    }
  };
_ExtensionRangeOptions.runtime = proto2, _ExtensionRangeOptions.typeName = "google.protobuf.ExtensionRangeOptions", _ExtensionRangeOptions.fields = proto2.util.newFieldList(() => [{
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}, {
  no: 2,
  name: "declaration",
  kind: "message",
  T: ExtensionRangeOptions_Declaration,
  repeated: !0
}, {
  no: 50,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 3,
  name: "verification",
  kind: "enum",
  T: proto2.getEnumType(ExtensionRangeOptions_VerificationState),
  opt: !0,
  default: 1
}]);
var ExtensionRangeOptions = _ExtensionRangeOptions,
  ExtensionRangeOptions_VerificationState = (t => (t[t.DECLARATION = 0] = "DECLARATION", t[t.UNVERIFIED = 1] = "UNVERIFIED", t))(ExtensionRangeOptions_VerificationState || {});
proto2.util.setEnumType(ExtensionRangeOptions_VerificationState, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
  no: 0,
  name: "DECLARATION"
}, {
  no: 1,
  name: "UNVERIFIED"
}]);
var _ExtensionRangeOptions_Declaration = class me extends Message {
  constructor(e) {
    super(), proto2.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new me().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new me().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new me().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto2.util.equals(me, e, n);
  }
};
_ExtensionRangeOptions_Declaration.runtime = proto2, _ExtensionRangeOptions_Declaration.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", _ExtensionRangeOptions_Declaration.fields = proto2.util.newFieldList(() => [{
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
var ExtensionRangeOptions_Declaration = _ExtensionRangeOptions_Declaration,
  _FieldDescriptorProto = class he extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new he().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new he().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new he().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(he, e, n);
    }
  };
_FieldDescriptorProto.runtime = proto2, _FieldDescriptorProto.typeName = "google.protobuf.FieldDescriptorProto", _FieldDescriptorProto.fields = proto2.util.newFieldList(() => [{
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
  T: proto2.getEnumType(FieldDescriptorProto_Label),
  opt: !0
}, {
  no: 5,
  name: "type",
  kind: "enum",
  T: proto2.getEnumType(FieldDescriptorProto_Type),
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
  T: FieldOptions,
  opt: !0
}, {
  no: 17,
  name: "proto3_optional",
  kind: "scalar",
  T: 8,
  opt: !0
}]);
var FieldDescriptorProto = _FieldDescriptorProto,
  FieldDescriptorProto_Type = (t => (t[t.DOUBLE = 1] = "DOUBLE", t[t.FLOAT = 2] = "FLOAT", t[t.INT64 = 3] = "INT64", t[t.UINT64 = 4] = "UINT64", t[t.INT32 = 5] = "INT32", t[t.FIXED64 = 6] = "FIXED64", t[t.FIXED32 = 7] = "FIXED32", t[t.BOOL = 8] = "BOOL", t[t.STRING = 9] = "STRING", t[t.GROUP = 10] = "GROUP", t[t.MESSAGE = 11] = "MESSAGE", t[t.BYTES = 12] = "BYTES", t[t.UINT32 = 13] = "UINT32", t[t.ENUM = 14] = "ENUM", t[t.SFIXED32 = 15] = "SFIXED32", t[t.SFIXED64 = 16] = "SFIXED64", t[t.SINT32 = 17] = "SINT32", t[t.SINT64 = 18] = "SINT64", t))(FieldDescriptorProto_Type || {});
proto2.util.setEnumType(FieldDescriptorProto_Type, "google.protobuf.FieldDescriptorProto.Type", [{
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
var FieldDescriptorProto_Label = (t => (t[t.OPTIONAL = 1] = "OPTIONAL", t[t.REPEATED = 3] = "REPEATED", t[t.REQUIRED = 2] = "REQUIRED", t))(FieldDescriptorProto_Label || {});
proto2.util.setEnumType(FieldDescriptorProto_Label, "google.protobuf.FieldDescriptorProto.Label", [{
  no: 1,
  name: "LABEL_OPTIONAL"
}, {
  no: 3,
  name: "LABEL_REPEATED"
}, {
  no: 2,
  name: "LABEL_REQUIRED"
}]);
var _OneofDescriptorProto = class ge extends Message {
  constructor(e) {
    super(), proto2.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new ge().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new ge().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new ge().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto2.util.equals(ge, e, n);
  }
};
_OneofDescriptorProto.runtime = proto2, _OneofDescriptorProto.typeName = "google.protobuf.OneofDescriptorProto", _OneofDescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "options",
  kind: "message",
  T: OneofOptions,
  opt: !0
}]);
var OneofDescriptorProto = _OneofDescriptorProto,
  _EnumDescriptorProto = class de extends Message {
    constructor(e) {
      super(), this.value = [], this.reservedRange = [], this.reservedName = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new de().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new de().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new de().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(de, e, n);
    }
  };
_EnumDescriptorProto.runtime = proto2, _EnumDescriptorProto.typeName = "google.protobuf.EnumDescriptorProto", _EnumDescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "value",
  kind: "message",
  T: EnumValueDescriptorProto,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: EnumOptions,
  opt: !0
}, {
  no: 4,
  name: "reserved_range",
  kind: "message",
  T: EnumDescriptorProto_EnumReservedRange,
  repeated: !0
}, {
  no: 5,
  name: "reserved_name",
  kind: "scalar",
  T: 9,
  repeated: !0
}]);
var EnumDescriptorProto = _EnumDescriptorProto,
  _EnumDescriptorProto_EnumReservedRange = class _e extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new _e().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _e().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _e().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(_e, e, n);
    }
  };
_EnumDescriptorProto_EnumReservedRange.runtime = proto2, _EnumDescriptorProto_EnumReservedRange.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", _EnumDescriptorProto_EnumReservedRange.fields = proto2.util.newFieldList(() => [{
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
var EnumDescriptorProto_EnumReservedRange = _EnumDescriptorProto_EnumReservedRange,
  _EnumValueDescriptorProto = class pe extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new pe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new pe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new pe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(pe, e, n);
    }
  };
_EnumValueDescriptorProto.runtime = proto2, _EnumValueDescriptorProto.typeName = "google.protobuf.EnumValueDescriptorProto", _EnumValueDescriptorProto.fields = proto2.util.newFieldList(() => [{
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
  T: EnumValueOptions,
  opt: !0
}]);
var EnumValueDescriptorProto = _EnumValueDescriptorProto,
  _ServiceDescriptorProto = class Ee extends Message {
    constructor(e) {
      super(), this.method = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Ee().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ee().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ee().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(Ee, e, n);
    }
  };
_ServiceDescriptorProto.runtime = proto2, _ServiceDescriptorProto.typeName = "google.protobuf.ServiceDescriptorProto", _ServiceDescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "method",
  kind: "message",
  T: MethodDescriptorProto,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: ServiceOptions,
  opt: !0
}]);
var ServiceDescriptorProto = _ServiceDescriptorProto,
  _MethodDescriptorProto = class be extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new be().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new be().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new be().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(be, e, n);
    }
  };
_MethodDescriptorProto.runtime = proto2, _MethodDescriptorProto.typeName = "google.protobuf.MethodDescriptorProto", _MethodDescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "input_type",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 3,
  name: "output_type",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 4,
  name: "options",
  kind: "message",
  T: MethodOptions,
  opt: !0
}, {
  no: 5,
  name: "client_streaming",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 6,
  name: "server_streaming",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}]);