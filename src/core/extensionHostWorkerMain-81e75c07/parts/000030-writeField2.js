function writeField2(e, a, n, t) {
  assert2(a !== void 0);
  const s = e.repeated;
  switch (e.kind) {
    case "scalar":
    case "enum":
      let r = e.kind == "enum" ? ScalarType.INT32 : e.T;
      if (s) {
        if (assert2(Array.isArray(a)), e.packed) writePacked(n, r, e.no, a);else for (const o of a) writeScalar2(n, r, e.no, o);
      } else writeScalar2(n, r, e.no, a);
      break;
    case "message":
      if (s) {
        assert2(Array.isArray(a));
        for (const o of a) writeMessageField(n, t, e, o);
      } else writeMessageField(n, t, e, a);
      break;
    case "map":
      assert2(typeof a == "object" && a != null);
      for (const [o, i] of Object.entries(a)) writeMapEntry(n, t, e, o, i);
      break;
  }
}
function writeMapEntry(e, a, n, t, s) {
  e.tag(n.no, WireType.LengthDelimited), e.fork();
  let r = t;
  switch (n.K) {
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
      r = Number.parseInt(t);
      break;
    case ScalarType.BOOL:
      assert2(t == "true" || t == "false"), r = t == "true";
      break;
  }
  switch (writeScalar2(e, n.K, 1, r), n.V.kind) {
    case "scalar":
      writeScalar2(e, n.V.T, 2, s);
      break;
    case "enum":
      writeScalar2(e, ScalarType.INT32, 2, s);
      break;
    case "message":
      assert2(s !== void 0), e.tag(2, WireType.LengthDelimited).bytes(s.toBinary(a));
      break;
  }
  e.join();
}
function writeMessageField(e, a, n, t) {
  const s = wrapField(n.T, t);
  n.delimited ? e.tag(n.no, WireType.StartGroup).raw(s.toBinary(a)).tag(n.no, WireType.EndGroup) : e.tag(n.no, WireType.LengthDelimited).bytes(s.toBinary(a));
}
function writeScalar2(e, a, n, t) {
  assert2(t !== void 0);
  let [s, r] = scalarTypeInfo(a);
  e.tag(n, s)[r](t);
}
function writePacked(e, a, n, t) {
  if (!t.length) return;
  e.tag(n, WireType.LengthDelimited).fork();
  let [, s] = scalarTypeInfo(a);
  for (let r = 0; r < t.length; r++) e[s](t[r]);
  e.join();
}
function scalarTypeInfo(e) {
  let a = WireType.Varint;
  switch (e) {
    case ScalarType.BYTES:
    case ScalarType.STRING:
      a = WireType.LengthDelimited;
      break;
    case ScalarType.DOUBLE:
    case ScalarType.FIXED64:
    case ScalarType.SFIXED64:
      a = WireType.Bit64;
      break;
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.FLOAT:
      a = WireType.Bit32;
      break;
  }
  const n = ScalarType[e].toLowerCase();
  return [a, n];
}
function makeUtilCommon() {
  return {
    setEnumType,
    initPartial(e, a) {
      if (e === void 0) return;
      const n = a.getType();
      for (const t of n.fields.byMember()) {
        const s = t.localName,
          r = a,
          o = e;
        if (o[s] != null) switch (t.kind) {
          case "oneof":
            const i = o[s].case;
            if (i === void 0) continue;
            const l = t.findField(i);
            let m = o[s].value;
            l && l.kind == "message" && !isMessage(m, l.T) ? m = new l.T(m) : l && l.kind === "scalar" && l.T === ScalarType.BYTES && (m = toU8Arr(m)), r[s] = {
              case: i,
              value: m
            };
            break;
          case "scalar":
          case "enum":
            let d = o[s];
            t.T === ScalarType.BYTES && (d = t.repeated ? d.map(toU8Arr) : toU8Arr(d)), r[s] = d;
            break;
          case "map":
            switch (t.V.kind) {
              case "scalar":
              case "enum":
                if (t.V.T === ScalarType.BYTES) for (const [_, T] of Object.entries(o[s])) r[s][_] = toU8Arr(T);else Object.assign(r[s], o[s]);
                break;
              case "message":
                const u = t.V.T;
                for (const _ of Object.keys(o[s])) {
                  let T = o[s][_];
                  u.fieldWrapper || (T = new u(T)), r[s][_] = T;
                }
                break;
            }
            break;
          case "message":
            const c = t.T;
            if (t.repeated) r[s] = o[s].map(u => isMessage(u, c) ? u : new c(u));else {
              const u = o[s];
              c.fieldWrapper ? c.typeName === "google.protobuf.BytesValue" ? r[s] = toU8Arr(u) : r[s] = u : r[s] = isMessage(u, c) ? u : new c(u);
            }
            break;
        }
      }
    },
    equals(e, a, n) {
      return a === n ? !0 : !a || !n ? !1 : e.fields.byMember().every(t => {
        const s = a[t.localName],
          r = n[t.localName];
        if (t.repeated) {
          if (s.length !== r.length) return !1;
          switch (t.kind) {
            case "message":
              return s.every((o, i) => t.T.equals(o, r[i]));
            case "scalar":
              return s.every((o, i) => scalarEquals(t.T, o, r[i]));
            case "enum":
              return s.every((o, i) => scalarEquals(ScalarType.INT32, o, r[i]));
          }
          throw new Error(`repeated cannot contain ${t.kind}`);
        }
        switch (t.kind) {
          case "message":
            return t.T.equals(s, r);
          case "enum":
            return scalarEquals(ScalarType.INT32, s, r);
          case "scalar":
            return scalarEquals(t.T, s, r);
          case "oneof":
            if (s.case !== r.case) return !1;
            const o = t.findField(s.case);
            if (o === void 0) return !0;
            switch (o.kind) {
              case "message":
                return o.T.equals(s.value, r.value);
              case "enum":
                return scalarEquals(ScalarType.INT32, s.value, r.value);
              case "scalar":
                return scalarEquals(o.T, s.value, r.value);
            }
            throw new Error(`oneof cannot contain ${o.kind}`);
          case "map":
            const i = Object.keys(s).concat(Object.keys(r));
            switch (t.V.kind) {
              case "message":
                const l = t.V.T;
                return i.every(d => l.equals(s[d], r[d]));
              case "enum":
                return i.every(d => scalarEquals(ScalarType.INT32, s[d], r[d]));
              case "scalar":
                const m = t.V.T;
                return i.every(d => scalarEquals(m, s[d], r[d]));
            }
            break;
        }
      });
    },
    clone(e) {
      const a = e.getType(),
        n = new a(),
        t = n;
      for (const s of a.fields.byMember()) {
        const r = e[s.localName];
        let o;
        if (s.repeated) o = r.map(cloneSingularField);else if (s.kind == "map") {
          o = t[s.localName];
          for (const [i, l] of Object.entries(r)) o[i] = cloneSingularField(l);
        } else s.kind == "oneof" ? o = s.findField(r.case) ? {
          case: r.case,
          value: cloneSingularField(r.value)
        } : {
          case: void 0
        } : o = cloneSingularField(r);
        t[s.localName] = o;
      }
      for (const s of a.runtime.bin.listUnknownFields(e)) a.runtime.bin.onUnknownField(t, s.no, s.wireType, s.data);
      return n;
    }
  };
}
function cloneSingularField(e) {
  if (e === void 0) return e;
  if (isMessage(e)) return e.clone();
  if (e instanceof Uint8Array) {
    const a = new Uint8Array(e.byteLength);
    return a.set(e), a;
  }
  return e;
}
function toU8Arr(e) {
  return e instanceof Uint8Array ? e : new Uint8Array(e);
}
function makeProtoRuntime(e, a, n) {
  return {
    syntax: e,
    json: makeJsonFormat(),
    bin: makeBinaryFormat(),
    util: {
      ...makeUtilCommon(),
      newFieldList: a,
      initFields: n
    },
    makeMessageType(t, s, r) {
      return makeMessageType(this, t, s, r);
    },
    makeEnum,
    makeEnumType,
    getEnumType,
    makeExtension(t, s, r) {
      return makeExtension(this, t, s, r);
    }
  };
}
var InternalFieldList = class {
  constructor(e, a) {
    this._fields = e, this._normalizer = a;
  }
  findJsonName(e) {
    if (!this.jsonNames) {
      const a = {};
      for (const n of this.list()) a[n.jsonName] = a[n.name] = n;
      this.jsonNames = a;
    }
    return this.jsonNames[e];
  }
  find(e) {
    if (!this.numbers) {
      const a = {};
      for (const n of this.list()) a[n.no] = n;
      this.numbers = a;
    }
    return this.numbers[e];
  }
  list() {
    return this.all || (this.all = this._normalizer(this._fields)), this.all;
  }
  byNumber() {
    return this.numbersAsc || (this.numbersAsc = this.list().concat().sort((e, a) => e.no - a.no)), this.numbersAsc;
  }
  byMember() {
    if (!this.members) {
      this.members = [];
      const e = this.members;
      let a;
      for (const n of this.list()) n.oneof ? n.oneof !== a && (a = n.oneof, e.push(a)) : e.push(n);
    }
    return this.members;
  }
};
function localFieldName(e, a) {
  const n = protoCamelCase(e);
  return a ? n : safeObjectProperty(safeMessageProperty(n));
}
function localOneofName(e) {
  return localFieldName(e, !1);
}
var fieldJsonName = protoCamelCase;
function protoCamelCase(e) {
  let a = !1;
  const n = [];
  for (let t = 0; t < e.length; t++) {
    let s = e.charAt(t);
    switch (s) {
      case "_":
        a = !0;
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
        n.push(s), a = !1;
        break;
      default:
        a && (a = !1, s = s.toUpperCase()), n.push(s);
        break;
    }
  }
  return n.join("");
}
var reservedObjectProperties = new Set(["constructor", "toString", "toJSON", "valueOf"]),
  reservedMessageProperties = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
  fallback = e => `${e}$`,
  safeMessageProperty = e => reservedMessageProperties.has(e) ? fallback(e) : e,
  safeObjectProperty = e => reservedObjectProperties.has(e) ? fallback(e) : e,
  InternalOneofInfo = class {
    constructor(e) {
      this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = localOneofName(e);
    }
    addField(e) {
      assert2(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
    }
    findField(e) {
      if (!this._lookup) {
        this._lookup = Object.create(null);
        for (let a = 0; a < this.fields.length; a++) this._lookup[this.fields[a].localName] = this.fields[a];
      }
      return this._lookup[e];
    }
  };
function normalizeFieldInfos(e, a) {
  const n = [];
  let t;
  for (const s of typeof e == "function" ? e() : e) {
    const r = s;
    if (r.localName = localFieldName(s.name, s.oneof !== void 0), r.jsonName = s.jsonName ?? fieldJsonName(s.name), r.repeated = s.repeated ?? !1, s.kind == "scalar" && (r.L = s.L ?? LongType.BIGINT), r.delimited = s.delimited ?? !1, r.req = s.req ?? !1, r.opt = s.opt ?? !1, s.packed === void 0 && (a ? r.packed = s.kind == "enum" || s.kind == "scalar" && s.T != ScalarType.BYTES && s.T != ScalarType.STRING : r.packed = !1), s.oneof !== void 0) {
      const o = typeof s.oneof == "string" ? s.oneof : s.oneof.name;
      (!t || t.name != o) && (t = new InternalOneofInfo(o)), r.oneof = t, t.addField(r);
    }
    n.push(r);
  }
  return n;
}
var proto3 = makeProtoRuntime("proto3", e => new InternalFieldList(e, a => normalizeFieldInfos(a, !0)), e => {
    for (const a of e.getType().fields.byMember()) {
      if (a.opt) continue;
      const n = a.localName,
        t = e;
      if (a.repeated) {
        t[n] = [];
        continue;
      }
      switch (a.kind) {
        case "oneof":
          t[n] = {
            case: void 0
          };
          break;
        case "enum":
          t[n] = 0;
          break;
        case "map":
          t[n] = {};
          break;
        case "scalar":
          t[n] = scalarZeroValue(a.T, a.L);
          break;
        case "message":
          break;
      }
    }
  }),
  proto2 = makeProtoRuntime("proto2", e => new InternalFieldList(e, a => normalizeFieldInfos(a, !1)), e => {
    for (const a of e.getType().fields.byMember()) {
      const n = a.localName,
        t = e;
      if (a.repeated) {
        t[n] = [];
        continue;
      }
      switch (a.kind) {
        case "oneof":
          t[n] = {
            case: void 0
          };
          break;
        case "map":
          t[n] = {};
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
  MethodKind = (e => (e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming", e))(MethodKind || {}),
  Edition = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))(Edition || {});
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
var _FileDescriptorSet = class oa extends Message {
  constructor(a) {
    super(), this.file = [], proto2.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new oa().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new oa().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new oa().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto2.util.equals(oa, a, n);
  }
};
_FileDescriptorSet.runtime = proto2, _FileDescriptorSet.typeName = "google.protobuf.FileDescriptorSet", _FileDescriptorSet.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "file",
  kind: "message",
  T: FileDescriptorProto,
  repeated: !0
}]);
var _FileDescriptorProto = class ia extends Message {
  constructor(a) {
    super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], proto2.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new ia().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new ia().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new ia().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto2.util.equals(ia, a, n);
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
  _DescriptorProto = class la extends Message {
    constructor(a) {
      super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new la().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new la().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new la().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(la, a, n);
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
  _DescriptorProto_ExtensionRange = class ma extends Message {
    constructor(a) {
      super(), proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new ma().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new ma().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new ma().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(ma, a, n);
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
  _DescriptorProto_ReservedRange = class da extends Message {
    constructor(a) {
      super(), proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new da().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new da().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new da().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(da, a, n);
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
  _ExtensionRangeOptions = class ca extends Message {
    constructor(a) {
      super(), this.uninterpretedOption = [], this.declaration = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new ca().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new ca().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new ca().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(ca, a, n);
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
  ExtensionRangeOptions_VerificationState = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(ExtensionRangeOptions_VerificationState || {});
proto2.util.setEnumType(ExtensionRangeOptions_VerificationState, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
  no: 0,
  name: "DECLARATION"
}, {
  no: 1,
  name: "UNVERIFIED"
}]);
var _ExtensionRangeOptions_Declaration = class ua extends Message {
  constructor(a) {
    super(), proto2.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new ua().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new ua().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new ua().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto2.util.equals(ua, a, n);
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
  _FieldDescriptorProto = class pa extends Message {
    constructor(a) {
      super(), proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new pa().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new pa().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new pa().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(pa, a, n);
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
  FieldDescriptorProto_Type = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(FieldDescriptorProto_Type || {});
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
var FieldDescriptorProto_Label = (e => (e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED", e))(FieldDescriptorProto_Label || {});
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
var _OneofDescriptorProto = class Ta extends Message {
  constructor(a) {
    super(), proto2.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new Ta().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new Ta().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new Ta().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto2.util.equals(Ta, a, n);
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
  _EnumDescriptorProto = class ga extends Message {
    constructor(a) {
      super(), this.value = [], this.reservedRange = [], this.reservedName = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new ga().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new ga().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new ga().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(ga, a, n);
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
  _EnumDescriptorProto_EnumReservedRange = class ka extends Message {
    constructor(a) {
      super(), proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new ka().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new ka().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new ka().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(ka, a, n);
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
  _EnumValueDescriptorProto = class va extends Message {
    constructor(a) {
      super(), proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new va().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new va().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new va().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(va, a, n);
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
  _ServiceDescriptorProto = class ha extends Message {
    constructor(a) {
      super(), this.method = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new ha().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new ha().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new ha().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(ha, a, n);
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
  _MethodDescriptorProto = class Ea extends Message {
    constructor(a) {
      super(), proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new Ea().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Ea().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Ea().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(Ea, a, n);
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
var MethodDescriptorProto = _MethodDescriptorProto,
  _FileOptions = class fa extends Message {
    constructor(a) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new fa().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new fa().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new fa().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(fa, a, n);
    }
  };
_FileOptions.runtime = proto2, _FileOptions.typeName = "google.protobuf.FileOptions", _FileOptions.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "java_package",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 8,
  name: "java_outer_classname",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 10,
  name: "java_multiple_files",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 20,
  name: "java_generate_equals_and_hash",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 27,
  name: "java_string_check_utf8",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 9,
  name: "optimize_for",
  kind: "enum",
  T: proto2.getEnumType(FileOptions_OptimizeMode),
  opt: !0,
  default: 1
}, {
  no: 11,
  name: "go_package",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 16,
  name: "cc_generic_services",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 17,
  name: "java_generic_services",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 18,
  name: "py_generic_services",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 23,
  name: "deprecated",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 31,
  name: "cc_enable_arenas",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !0
}, {
  no: 36,
  name: "objc_class_prefix",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 37,
  name: "csharp_namespace",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 39,
  name: "swift_prefix",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 40,
  name: "php_class_prefix",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 41,
  name: "php_namespace",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 44,
  name: "php_metadata_namespace",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 45,
  name: "ruby_package",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 50,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var FileOptions = _FileOptions,
  FileOptions_OptimizeMode = (e => (e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME", e))(FileOptions_OptimizeMode || {});
proto2.util.setEnumType(FileOptions_OptimizeMode, "google.protobuf.FileOptions.OptimizeMode", [{
  no: 1,
  name: "SPEED"
}, {
  no: 2,
  name: "CODE_SIZE"
}, {
  no: 3,
  name: "LITE_RUNTIME"
}]);
var _MessageOptions = class Ra extends Message {
  constructor(a) {
    super(), this.uninterpretedOption = [], proto2.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new Ra().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new Ra().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new Ra().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto2.util.equals(Ra, a, n);
  }
};
_MessageOptions.runtime = proto2, _MessageOptions.typeName = "google.protobuf.MessageOptions", _MessageOptions.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "message_set_wire_format",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 2,
  name: "no_standard_descriptor_accessor",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 3,
  name: "deprecated",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 7,
  name: "map_entry",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 11,
  name: "deprecated_legacy_json_field_conflicts",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 12,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var MessageOptions = _MessageOptions,
  _FieldOptions = class Sa extends Message {
    constructor(a) {
      super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new Sa().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Sa().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Sa().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(Sa, a, n);
    }
  };