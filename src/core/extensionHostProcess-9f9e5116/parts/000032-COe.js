function COe() {
  return {
    setEnumType: T7,
    initPartial(e, n) {
      if (e === void 0) return;
      const a = n.getType();
      for (const r of a.fields.byMember()) {
        const s = r.localName,
          o = n,
          i = e;
        if (i[s] != null) switch (r.kind) {
          case "oneof":
            const l = i[s].case;
            if (l === void 0) continue;
            const m = r.findField(l);
            let d = i[s].value;
            m && m.kind == "message" && !fm(d, m.T) ? d = new m.T(d) : m && m.kind === "scalar" && m.T === ae.BYTES && (d = Y_(d)), o[s] = {
              case: l,
              value: d
            };
            break;
          case "scalar":
          case "enum":
            let u = i[s];
            r.T === ae.BYTES && (u = r.repeated ? u.map(Y_) : Y_(u)), o[s] = u;
            break;
          case "map":
            switch (r.V.kind) {
              case "scalar":
              case "enum":
                if (r.V.T === ae.BYTES) for (const [g, v] of Object.entries(i[s])) o[s][g] = Y_(v);else Object.assign(o[s], i[s]);
                break;
              case "message":
                const _ = r.V.T;
                for (const g of Object.keys(i[s])) {
                  let v = i[s][g];
                  _.fieldWrapper || (v = new _(v)), o[s][g] = v;
                }
                break;
            }
            break;
          case "message":
            const p = r.T;
            if (r.repeated) o[s] = i[s].map(_ => fm(_, p) ? _ : new p(_));else {
              const _ = i[s];
              p.fieldWrapper ? p.typeName === "google.protobuf.BytesValue" ? o[s] = Y_(_) : o[s] = _ : o[s] = fm(_, p) ? _ : new p(_);
            }
            break;
        }
      }
    },
    equals(e, n, a) {
      return n === a ? !0 : !n || !a ? !1 : e.fields.byMember().every(r => {
        const s = n[r.localName],
          o = a[r.localName];
        if (r.repeated) {
          if (s.length !== o.length) return !1;
          switch (r.kind) {
            case "message":
              return s.every((i, l) => r.T.equals(i, o[l]));
            case "scalar":
              return s.every((i, l) => Hi(r.T, i, o[l]));
            case "enum":
              return s.every((i, l) => Hi(ae.INT32, i, o[l]));
          }
          throw new Error(`repeated cannot contain ${r.kind}`);
        }
        switch (r.kind) {
          case "message":
            return r.T.equals(s, o);
          case "enum":
            return Hi(ae.INT32, s, o);
          case "scalar":
            return Hi(r.T, s, o);
          case "oneof":
            if (s.case !== o.case) return !1;
            const i = r.findField(s.case);
            if (i === void 0) return !0;
            switch (i.kind) {
              case "message":
                return i.T.equals(s.value, o.value);
              case "enum":
                return Hi(ae.INT32, s.value, o.value);
              case "scalar":
                return Hi(i.T, s.value, o.value);
            }
            throw new Error(`oneof cannot contain ${i.kind}`);
          case "map":
            const l = Object.keys(s).concat(Object.keys(o));
            switch (r.V.kind) {
              case "message":
                const m = r.V.T;
                return l.every(u => m.equals(s[u], o[u]));
              case "enum":
                return l.every(u => Hi(ae.INT32, s[u], o[u]));
              case "scalar":
                const d = r.V.T;
                return l.every(u => Hi(d, s[u], o[u]));
            }
            break;
        }
      });
    },
    clone(e) {
      const n = e.getType(),
        a = new n(),
        r = a;
      for (const s of n.fields.byMember()) {
        const o = e[s.localName];
        let i;
        if (s.repeated) i = o.map(AR);else if (s.kind == "map") {
          i = r[s.localName];
          for (const [l, m] of Object.entries(o)) i[l] = AR(m);
        } else s.kind == "oneof" ? i = s.findField(o.case) ? {
          case: o.case,
          value: AR(o.value)
        } : {
          case: void 0
        } : i = AR(o);
        r[s.localName] = i;
      }
      for (const s of n.runtime.bin.listUnknownFields(e)) n.runtime.bin.onUnknownField(r, s.no, s.wireType, s.data);
      return a;
    }
  };
}
function AR(e) {
  if (e === void 0) return e;
  if (fm(e)) return e.clone();
  if (e instanceof Uint8Array) {
    const n = new Uint8Array(e.byteLength);
    return n.set(e), n;
  }
  return e;
}
function Y_(e) {
  return e instanceof Uint8Array ? e : new Uint8Array(e);
}
function q7(e, n, a) {
  return {
    syntax: e,
    json: pOe(),
    bin: fOe(),
    util: {
      ...COe(),
      newFieldList: n,
      initFields: a
    },
    makeMessageType(r, s, o) {
      return eOe(this, r, s, o);
    },
    makeEnum: ZMe,
    makeEnumType: g7,
    getEnumType: _7,
    makeExtension(r, s, o) {
      return oOe(this, r, s, o);
    }
  };
}
T();
var H7 = class {
  constructor(e, n) {
    this._fields = e, this._normalizer = n;
  }
  findJsonName(e) {
    if (!this.jsonNames) {
      const n = {};
      for (const a of this.list()) n[a.jsonName] = n[a.name] = a;
      this.jsonNames = n;
    }
    return this.jsonNames[e];
  }
  find(e) {
    if (!this.numbers) {
      const n = {};
      for (const a of this.list()) n[a.no] = a;
      this.numbers = n;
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
};
T(), T(), T();
function V7(e, n) {
  const a = W7(e);
  return n ? a : POe(OOe(a));
}
function IOe(e) {
  return V7(e, !1);
}
var AOe = W7;
function W7(e) {
  let n = !1;
  const a = [];
  for (let r = 0; r < e.length; r++) {
    let s = e.charAt(r);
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
        break;
    }
  }
  return a.join("");
}
var NOe = new Set(["constructor", "toString", "toJSON", "valueOf"]),
  MOe = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
  K7 = e => `${e}$`,
  OOe = e => MOe.has(e) ? K7(e) : e,
  POe = e => NOe.has(e) ? K7(e) : e,
  bOe = class {
    constructor(e) {
      this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = IOe(e);
    }
    addField(e) {
      Ra(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
    }
    findField(e) {
      if (!this._lookup) {
        this._lookup = Object.create(null);
        for (let n = 0; n < this.fields.length; n++) this._lookup[this.fields[n].localName] = this.fields[n];
      }
      return this._lookup[e];
    }
  };
function $7(e, n) {
  const a = [];
  let r;
  for (const s of typeof e == "function" ? e() : e) {
    const o = s;
    if (o.localName = V7(s.name, s.oneof !== void 0), o.jsonName = s.jsonName ?? AOe(s.name), o.repeated = s.repeated ?? !1, s.kind == "scalar" && (o.L = s.L ?? hm.BIGINT), o.delimited = s.delimited ?? !1, o.req = s.req ?? !1, o.opt = s.opt ?? !1, s.packed === void 0 && (n ? o.packed = s.kind == "enum" || s.kind == "scalar" && s.T != ae.BYTES && s.T != ae.STRING : o.packed = !1), s.oneof !== void 0) {
      const i = typeof s.oneof == "string" ? s.oneof : s.oneof.name;
      (!r || r.name != i) && (r = new bOe(i)), o.oneof = r, r.addField(o);
    }
    a.push(o);
  }
  return a;
}
var t = q7("proto3", e => new H7(e, n => $7(n, !0)), e => {
  for (const n of e.getType().fields.byMember()) {
    if (n.opt) continue;
    const a = n.localName,
      r = e;
    if (n.repeated) {
      r[a] = [];
      continue;
    }
    switch (n.kind) {
      case "oneof":
        r[a] = {
          case: void 0
        };
        break;
      case "enum":
        r[a] = 0;
        break;
      case "map":
        r[a] = {};
        break;
      case "scalar":
        r[a] = Wd(n.T, n.L);
        break;
      case "message":
        break;
    }
  }
});
T();
var F = q7("proto2", e => new H7(e, n => $7(n, !1)), e => {
  for (const n of e.getType().fields.byMember()) {
    const a = n.localName,
      r = e;
    if (n.repeated) {
      r[a] = [];
      continue;
    }
    switch (n.kind) {
      case "oneof":
        r[a] = {
          case: void 0
        };
        break;
      case "map":
        r[a] = {};
        break;
      case "scalar":
      case "enum":
      case "message":
        break;
    }
  }
});
T();
var Akt = {
  NaN: Number.NaN,
  POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
  NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
};
T(), T(), T(), T();
var c = (e => (e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming", e))(c || {});
T(), T();
var $s = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))($s || {});
F.util.setEnumType($s, "google.protobuf.Edition", [{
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
var FP = class Ak extends be {
  constructor(n) {
    super(), this.file = [], F.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Ak().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Ak().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Ak().fromJsonString(n, a);
  }
  static equals(n, a) {
    return F.util.equals(Ak, n, a);
  }
};
FP.runtime = F, FP.typeName = "google.protobuf.FileDescriptorSet", FP.fields = F.util.newFieldList(() => [{
  no: 1,
  name: "file",
  kind: "message",
  T: qP,
  repeated: !0
}]);
var NR = class Nk extends be {
  constructor(n) {
    super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], F.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Nk().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Nk().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Nk().fromJsonString(n, a);
  }
  static equals(n, a) {
    return F.util.equals(Nk, n, a);
  }
};
NR.runtime = F, NR.typeName = "google.protobuf.FileDescriptorProto", NR.fields = F.util.newFieldList(() => [{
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
  T: DOe,
  repeated: !0
}, {
  no: 5,
  name: "enum_type",
  kind: "message",
  T: z7,
  repeated: !0
}, {
  no: 6,
  name: "service",
  kind: "message",
  T: qOe,
  repeated: !0
}, {
  no: 7,
  name: "extension",
  kind: "message",
  T: VP,
  repeated: !0
}, {
  no: 8,
  name: "options",
  kind: "message",
  T: VOe,
  opt: !0
}, {
  no: 9,
  name: "source_code_info",
  kind: "message",
  T: ePe,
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
  T: F.getEnumType($s),
  opt: !0
}]);
var qP = NR,
  j_ = class Mk extends be {
    constructor(n) {
      super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Mk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Mk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Mk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Mk, n, a);
    }
  };
j_.runtime = F, j_.typeName = "google.protobuf.DescriptorProto", j_.fields = F.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "field",
  kind: "message",
  T: VP,
  repeated: !0
}, {
  no: 6,
  name: "extension",
  kind: "message",
  T: VP,
  repeated: !0
}, {
  no: 3,
  name: "nested_type",
  kind: "message",
  T: j_,
  repeated: !0
}, {
  no: 4,
  name: "enum_type",
  kind: "message",
  T: z7,
  repeated: !0
}, {
  no: 5,
  name: "extension_range",
  kind: "message",
  T: UOe,
  repeated: !0
}, {
  no: 8,
  name: "oneof_decl",
  kind: "message",
  T: xOe,
  repeated: !0
}, {
  no: 7,
  name: "options",
  kind: "message",
  T: WOe,
  opt: !0
}, {
  no: 9,
  name: "reserved_range",
  kind: "message",
  T: wOe,
  repeated: !0
}, {
  no: 10,
  name: "reserved_name",
  kind: "scalar",
  T: 9,
  repeated: !0
}]);
var DOe = j_,
  MR = class Ok extends be {
    constructor(n) {
      super(), F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Ok().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Ok().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Ok().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Ok, n, a);
    }
  };
MR.runtime = F, MR.typeName = "google.protobuf.DescriptorProto.ExtensionRange", MR.fields = F.util.newFieldList(() => [{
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
  T: LOe,
  opt: !0
}]);
var UOe = MR,
  OR = class Pk extends be {
    constructor(n) {
      super(), F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Pk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Pk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Pk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Pk, n, a);
    }
  };
OR.runtime = F, OR.typeName = "google.protobuf.DescriptorProto.ReservedRange", OR.fields = F.util.newFieldList(() => [{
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
var wOe = OR,
  PR = class bk extends be {
    constructor(n) {
      super(), this.uninterpretedOption = [], this.declaration = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new bk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new bk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new bk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(bk, n, a);
    }
  };
PR.runtime = F, PR.typeName = "google.protobuf.ExtensionRangeOptions", PR.fields = F.util.newFieldList(() => [{
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: xo,
  repeated: !0
}, {
  no: 2,
  name: "declaration",
  kind: "message",
  T: GOe,
  repeated: !0
}, {
  no: 50,
  name: "features",
  kind: "message",
  T: ss,
  opt: !0
}, {
  no: 3,
  name: "verification",
  kind: "enum",
  T: F.getEnumType(HP),
  opt: !0,
  default: 1
}]);
var LOe = PR,
  HP = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(HP || {});
F.util.setEnumType(HP, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
  no: 0,
  name: "DECLARATION"
}, {
  no: 1,
  name: "UNVERIFIED"
}]);
var bR = class Dk extends be {
  constructor(n) {
    super(), F.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Dk().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Dk().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Dk().fromJsonString(n, a);
  }
  static equals(n, a) {
    return F.util.equals(Dk, n, a);
  }
};
bR.runtime = F, bR.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", bR.fields = F.util.newFieldList(() => [{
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
var GOe = bR,
  DR = class Uk extends be {
    constructor(n) {
      super(), F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Uk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Uk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Uk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Uk, n, a);
    }
  };
DR.runtime = F, DR.typeName = "google.protobuf.FieldDescriptorProto", DR.fields = F.util.newFieldList(() => [{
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
  T: F.getEnumType(WP),
  opt: !0
}, {
  no: 5,
  name: "type",
  kind: "enum",
  T: F.getEnumType(Oa),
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
  T: KOe,
  opt: !0
}, {
  no: 17,
  name: "proto3_optional",
  kind: "scalar",
  T: 8,
  opt: !0
}]);
var VP = DR,
  Oa = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(Oa || {});
F.util.setEnumType(Oa, "google.protobuf.FieldDescriptorProto.Type", [{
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
var WP = (e => (e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED", e))(WP || {});
F.util.setEnumType(WP, "google.protobuf.FieldDescriptorProto.Label", [{
  no: 1,
  name: "LABEL_OPTIONAL"
}, {
  no: 3,
  name: "LABEL_REPEATED"
}, {
  no: 2,
  name: "LABEL_REQUIRED"
}]);
var UR = class wk extends be {
  constructor(n) {
    super(), F.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new wk().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new wk().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new wk().fromJsonString(n, a);
  }
  static equals(n, a) {
    return F.util.equals(wk, n, a);
  }
};
UR.runtime = F, UR.typeName = "google.protobuf.OneofDescriptorProto", UR.fields = F.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "options",
  kind: "message",
  T: zOe,
  opt: !0
}]);
var xOe = UR,
  wR = class Lk extends be {
    constructor(n) {
      super(), this.value = [], this.reservedRange = [], this.reservedName = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Lk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Lk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Lk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Lk, n, a);
    }
  };
wR.runtime = F, wR.typeName = "google.protobuf.EnumDescriptorProto", wR.fields = F.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "value",
  kind: "message",
  T: FOe,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: YOe,
  opt: !0
}, {
  no: 4,
  name: "reserved_range",
  kind: "message",
  T: BOe,
  repeated: !0
}, {
  no: 5,
  name: "reserved_name",
  kind: "scalar",
  T: 9,
  repeated: !0
}]);
var z7 = wR,
  LR = class Gk extends be {
    constructor(n) {
      super(), F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Gk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Gk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Gk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Gk, n, a);
    }
  };
LR.runtime = F, LR.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", LR.fields = F.util.newFieldList(() => [{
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
var BOe = LR,
  GR = class xk extends be {
    constructor(n) {
      super(), F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new xk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new xk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new xk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(xk, n, a);
    }
  };
GR.runtime = F, GR.typeName = "google.protobuf.EnumValueDescriptorProto", GR.fields = F.util.newFieldList(() => [{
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
  T: jOe,
  opt: !0
}]);
var FOe = GR,
  xR = class Bk extends be {
    constructor(n) {
      super(), this.method = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Bk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Bk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Bk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Bk, n, a);
    }
  };
xR.runtime = F, xR.typeName = "google.protobuf.ServiceDescriptorProto", xR.fields = F.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "method",
  kind: "message",
  T: HOe,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: XOe,
  opt: !0
}]);
var qOe = xR,
  BR = class Fk extends be {
    constructor(n) {
      super(), F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Fk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Fk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Fk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Fk, n, a);
    }
  };
BR.runtime = F, BR.typeName = "google.protobuf.MethodDescriptorProto", BR.fields = F.util.newFieldList(() => [{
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
  T: JOe,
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
var HOe = BR,
  FR = class qk extends be {
    constructor(n) {
      super(), this.uninterpretedOption = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new qk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new qk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new qk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(qk, n, a);
    }
  };
FR.runtime = F, FR.typeName = "google.protobuf.FileOptions", FR.fields = F.util.newFieldList(() => [{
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
  T: F.getEnumType(KP),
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
  T: ss,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: xo,
  repeated: !0
}]);
var VOe = FR,
  KP = (e => (e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME", e))(KP || {});
F.util.setEnumType(KP, "google.protobuf.FileOptions.OptimizeMode", [{
  no: 1,
  name: "SPEED"
}, {
  no: 2,
  name: "CODE_SIZE"
}, {
  no: 3,
  name: "LITE_RUNTIME"
}]);
var qR = class Hk extends be {
  constructor(n) {
    super(), this.uninterpretedOption = [], F.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Hk().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Hk().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Hk().fromJsonString(n, a);
  }
  static equals(n, a) {
    return F.util.equals(Hk, n, a);
  }
};
qR.runtime = F, qR.typeName = "google.protobuf.MessageOptions", qR.fields = F.util.newFieldList(() => [{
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
  T: ss,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: xo,
  repeated: !0
}]);
var WOe = qR,
  HR = class Vk extends be {
    constructor(n) {
      super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Vk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Vk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Vk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Vk, n, a);
    }
  };
HR.runtime = F, HR.typeName = "google.protobuf.FieldOptions", HR.fields = F.util.newFieldList(() => [{
  no: 1,
  name: "ctype",
  kind: "enum",
  T: F.getEnumType($P),
  opt: !0,
  default: 0
}, {
  no: 2,
  name: "packed",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 6,
  name: "jstype",
  kind: "enum",
  T: F.getEnumType(zP),
  opt: !0,
  default: 0
}, {
  no: 5,
  name: "lazy",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 15,
  name: "unverified_lazy",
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
  no: 10,
  name: "weak",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 16,
  name: "debug_redact",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 17,
  name: "retention",
  kind: "enum",
  T: F.getEnumType(YP),
  opt: !0
}, {
  no: 19,
  name: "targets",
  kind: "enum",
  T: F.getEnumType(jP),
  repeated: !0
}, {
  no: 20,
  name: "edition_defaults",
  kind: "message",
  T: $Oe,
  repeated: !0
}, {
  no: 21,
  name: "features",
  kind: "message",
  T: ss,
  opt: !0
}, {
  no: 22,
  name: "feature_support",
  kind: "message",
  T: Y7,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: xo,
  repeated: !0
}]);
var KOe = HR,
  $P = (e => (e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE", e))($P || {});
F.util.setEnumType($P, "google.protobuf.FieldOptions.CType", [{
  no: 0,
  name: "STRING"
}, {
  no: 1,
  name: "CORD"
}, {
  no: 2,
  name: "STRING_PIECE"
}]);
var zP = (e => (e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER", e))(zP || {});
F.util.setEnumType(zP, "google.protobuf.FieldOptions.JSType", [{
  no: 0,
  name: "JS_NORMAL"
}, {
  no: 1,
  name: "JS_STRING"
}, {
  no: 2,
  name: "JS_NUMBER"
}]);
var YP = (e => (e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", e))(YP || {});
F.util.setEnumType(YP, "google.protobuf.FieldOptions.OptionRetention", [{
  no: 0,
  name: "RETENTION_UNKNOWN"
}, {
  no: 1,
  name: "RETENTION_RUNTIME"
}, {
  no: 2,
  name: "RETENTION_SOURCE"
}]);
var jP = (e => (e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", e))(jP || {});
F.util.setEnumType(jP, "google.protobuf.FieldOptions.OptionTargetType", [{
  no: 0,
  name: "TARGET_TYPE_UNKNOWN"
}, {
  no: 1,
  name: "TARGET_TYPE_FILE"
}, {
  no: 2,
  name: "TARGET_TYPE_EXTENSION_RANGE"
}, {
  no: 3,
  name: "TARGET_TYPE_MESSAGE"
}, {
  no: 4,
  name: "TARGET_TYPE_FIELD"
}, {
  no: 5,
  name: "TARGET_TYPE_ONEOF"
}, {
  no: 6,
  name: "TARGET_TYPE_ENUM"
}, {
  no: 7,
  name: "TARGET_TYPE_ENUM_ENTRY"
}, {
  no: 8,
  name: "TARGET_TYPE_SERVICE"
}, {
  no: 9,
  name: "TARGET_TYPE_METHOD"
}]);
var VR = class Wk extends be {
  constructor(n) {
    super(), F.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Wk().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Wk().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Wk().fromJsonString(n, a);
  }
  static equals(n, a) {
    return F.util.equals(Wk, n, a);
  }
};
VR.runtime = F, VR.typeName = "google.protobuf.FieldOptions.EditionDefault", VR.fields = F.util.newFieldList(() => [{
  no: 3,
  name: "edition",
  kind: "enum",
  T: F.getEnumType($s),
  opt: !0
}, {
  no: 2,
  name: "value",
  kind: "scalar",
  T: 9,
  opt: !0
}]);
var $Oe = VR,
  WR = class Kk extends be {
    constructor(n) {
      super(), F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Kk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Kk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Kk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Kk, n, a);
    }
  };
WR.runtime = F, WR.typeName = "google.protobuf.FieldOptions.FeatureSupport", WR.fields = F.util.newFieldList(() => [{
  no: 1,
  name: "edition_introduced",
  kind: "enum",
  T: F.getEnumType($s),
  opt: !0
}, {
  no: 2,
  name: "edition_deprecated",
  kind: "enum",
  T: F.getEnumType($s),
  opt: !0
}, {
  no: 3,
  name: "deprecation_warning",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 4,
  name: "edition_removed",
  kind: "enum",
  T: F.getEnumType($s),
  opt: !0
}]);
var Y7 = WR,
  KR = class $k extends be {
    constructor(n) {
      super(), this.uninterpretedOption = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new $k().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new $k().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new $k().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals($k, n, a);
    }
  };
KR.runtime = F, KR.typeName = "google.protobuf.OneofOptions", KR.fields = F.util.newFieldList(() => [{
  no: 1,
  name: "features",
  kind: "message",
  T: ss,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: xo,
  repeated: !0
}]);
var zOe = KR,
  $R = class zk extends be {
    constructor(n) {
      super(), this.uninterpretedOption = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new zk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new zk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new zk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(zk, n, a);
    }
  };
$R.runtime = F, $R.typeName = "google.protobuf.EnumOptions", $R.fields = F.util.newFieldList(() => [{
  no: 2,
  name: "allow_alias",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 3,
  name: "deprecated",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 6,
  name: "deprecated_legacy_json_field_conflicts",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 7,
  name: "features",
  kind: "message",
  T: ss,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: xo,
  repeated: !0
}]);