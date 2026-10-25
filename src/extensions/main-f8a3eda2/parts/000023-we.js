function we(e) {
    return e instanceof Uint8Array ? e : new Uint8Array(e);
  }
  function Oe(e, t, n) {
    return {
      syntax: e,
      json: {
        makeReadOptions: W,
        makeWriteOptions: X,
        readMessage(e, t, n, r) {
          if (null == t || Array.isArray(t) || "object" != typeof t) throw new Error(`cannot decode message ${e.typeName} from JSON: ${H(t)}`);
          r = r ?? new e();
          const o = new Map(),
            a = n.typeRegistry;
          for (const [s, i] of Object.entries(t)) {
            const t = e.fields.findJsonName(s);
            if (t) {
              if (t.oneof) {
                if (null === i && "scalar" == t.kind) continue;
                const n = o.get(t.oneof);
                if (void 0 !== n) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${t.oneof.name}" present: "${n}", "${s}"`);
                o.set(t.oneof, s);
              }
              z(r, i, t, n, e);
            } else {
              let t = !1;
              if (a?.findExtension && s.startsWith("[") && s.endsWith("]")) {
                const o = a.findExtension(s.substring(1, s.length - 1));
                if (o && o.extendee.typeName == e.typeName) {
                  t = !0;
                  const [e, a] = J(o);
                  z(e, i, o.field, n, o), M(r, o, a(), n);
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
              if (!C(o, e)) {
                if (o.req) throw "required field not set";
                if (!t.emitDefaultValues) continue;
                if (!ne(o)) continue;
              }
              const n = re(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], t);
              void 0 !== n && (r[t.useProtoFieldName ? o.name : o.jsonName] = n);
            }
            const a = t.typeRegistry;
            if (a?.findExtensionFor) for (const o of n.runtime.bin.listUnknownFields(e)) {
              const s = a.findExtensionFor(n.typeName, o.no);
              if (s && x(e, s)) {
                const n = B(e, s, t),
                  o = re(s.field, n, t);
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
        readScalar: (e, t, n) => ee(e, t, n ?? F.BIGINT, !0),
        writeScalar(e, t, n) {
          if (void 0 !== t) return n || R(e, t) ? ae(e, t) : void 0;
        },
        debug: H
      },
      bin: {
        makeReadOptions: pe,
        makeWriteOptions: de,
        listUnknownFields: e => e[ue] ?? [],
        discardUnknownFields(e) {
          delete e[ue];
        },
        writeUnknownFields(e, t) {
          const n = e[ue];
          if (n) for (const e of n) t.tag(e.no, e.wireType).raw(e.data);
        },
        onUnknownField(e, t, n, r) {
          const o = e;
          Array.isArray(o[ue]) || (o[ue] = []), o[ue].push({
            no: t,
            wireType: n,
            data: new Uint8Array(r)
          });
        },
        readMessage(e, t, n, r, o) {
          const a = e.getType(),
            s = o ? t.len : t.pos + n;
          let i, l;
          for (; t.pos < s && ([i, l] = t.tag(), !0 !== o || l != se.EndGroup);) {
            const n = a.fields.find(i);
            if (n) fe(e, t, n, l, r);else {
              const n = t.skip(l, i);
              r.readUnknownFields && this.onUnknownField(e, i, l, n);
            }
          }
          if (o && (l != se.EndGroup || i !== n)) throw new Error("invalid end group tag");
        },
        readField: fe,
        writeMessage(e, t, n) {
          const r = e.getType();
          for (const o of r.fields.byNumber()) if (C(o, e)) ye(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], t, n);else if (o.req) throw new Error(`cannot encode field ${r.typeName}.${o.name} to binary: required field not set`);
          return n.writeUnknownFields && this.writeUnknownFields(e, t), t;
        },
        writeField(e, t, n, r) {
          void 0 !== t && ye(e, t, n, r);
        }
      },
      util: {
        ...{
          setEnumType: p,
          initPartial(e, t) {
            if (void 0 === e) return;
            const n = t.getType();
            for (const r of n.fields.byMember()) {
              const n = r.localName,
                o = t,
                a = e;
              if (null != a[n]) switch (r.kind) {
                case "oneof":
                  const e = a[n].case;
                  if (void 0 === e) continue;
                  const t = r.findField(e);
                  let s = a[n].value;
                  t && "message" == t.kind && !G(s, t.T) ? s = new t.T(s) : t && "scalar" === t.kind && t.T === v.BYTES && (s = we(s)), o[n] = {
                    case: e,
                    value: s
                  };
                  break;
                case "scalar":
                case "enum":
                  let i = a[n];
                  r.T === v.BYTES && (i = r.repeated ? i.map(we) : we(i)), o[n] = i;
                  break;
                case "map":
                  switch (r.V.kind) {
                    case "scalar":
                    case "enum":
                      if (r.V.T === v.BYTES) for (const [e, t] of Object.entries(a[n])) o[n][e] = we(t);else Object.assign(o[n], a[n]);
                      break;
                    case "message":
                      const e = r.V.T;
                      for (const t of Object.keys(a[n])) {
                        let r = a[n][t];
                        e.fieldWrapper || (r = new e(r)), o[n][t] = r;
                      }
                  }
                  break;
                case "message":
                  const l = r.T;
                  if (r.repeated) o[n] = a[n].map(e => G(e, l) ? e : new l(e));else {
                    const e = a[n];
                    l.fieldWrapper ? "google.protobuf.BytesValue" === l.typeName ? o[n] = we(e) : o[n] = e : o[n] = G(e, l) ? e : new l(e);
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
                  return r.every((t, n) => P(e.T, t, o[n]));
                case "enum":
                  return r.every((e, t) => P(v.INT32, e, o[t]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                return e.T.equals(r, o);
              case "enum":
                return P(v.INT32, r, o);
              case "scalar":
                return P(e.T, r, o);
              case "oneof":
                if (r.case !== o.case) return !1;
                const t = e.findField(r.case);
                if (void 0 === t) return !0;
                switch (t.kind) {
                  case "message":
                    return t.T.equals(r.value, o.value);
                  case "enum":
                    return P(v.INT32, r.value, o.value);
                  case "scalar":
                    return P(t.T, r.value, o.value);
                }
                throw new Error(`oneof cannot contain ${t.kind}`);
              case "map":
                const n = Object.keys(r).concat(Object.keys(o));
                switch (e.V.kind) {
                  case "message":
                    const t = e.V.T;
                    return n.every(e => t.equals(r[e], o[e]));
                  case "enum":
                    return n.every(e => P(v.INT32, r[e], o[e]));
                  case "scalar":
                    const a = e.V.T;
                    return n.every(e => P(a, r[e], o[e]));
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
              if (n.repeated) o = t.map(Se);else if ("map" == n.kind) {
                o = r[n.localName];
                for (const [e, n] of Object.entries(t)) o[e] = Se(n);
              } else o = "oneof" == n.kind ? n.findField(t.case) ? {
                case: t.case,
                value: Se(t.value)
              } : {
                case: void 0
              } : Se(t);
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
            a = {
              [o]: function (t) {
                e.util.initFields(this), e.util.initPartial(t, this);
              }
            }[o];
          return Object.setPrototypeOf(a.prototype, new g()), Object.assign(a, {
            runtime: e,
            typeName: t,
            fields: e.util.newFieldList(n),
            fromBinary: (e, t) => new a().fromBinary(e, t),
            fromJson: (e, t) => new a().fromJson(e, t),
            fromJsonString: (e, t) => new a().fromJsonString(e, t),
            equals: (t, n) => e.util.equals(a, t, n)
          }), a;
        }(this, e, t, n);
      },
      makeEnum: f,
      makeEnumType: d,
      getEnumType: m,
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
  class be {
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
  function ke(e, t) {
    const n = Pe(e);
    return t ? n : Ae(Ue(n));
  }
  function ve(e) {
    return ke(e, !1);
  }
  const Fe = Pe;
  function Pe(e) {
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
  const De = new Set(["constructor", "toString", "toJSON", "valueOf"]),
    Re = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
    Je = e => `${e}$`,
    Ue = e => Re.has(e) ? Je(e) : e,
    Ae = e => De.has(e) ? Je(e) : e;
  class Le {
    constructor(e) {
      this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = ve(e);
    }
    addField(e) {
      s(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
    }
    findField(e) {
      if (!this._lookup) {
        this._lookup = Object.create(null);
        for (let e = 0; e < this.fields.length; e++) this._lookup[this.fields[e].localName] = this.fields[e];
      }
      return this._lookup[e];
    }
  }
  function Be(e, t) {
    const n = [];
    let r;
    for (const o of "function" == typeof e ? e() : e) {
      const e = o;
      if (e.localName = ke(o.name, void 0 !== o.oneof), e.jsonName = o.jsonName ?? Fe(o.name), e.repeated = o.repeated ?? !1, "scalar" == o.kind && (e.L = o.L ?? F.BIGINT), e.delimited = o.delimited ?? !1, e.req = o.req ?? !1, e.opt = o.opt ?? !1, void 0 === o.packed && (e.packed = !!t && ("enum" == o.kind || "scalar" == o.kind && o.T != v.BYTES && o.T != v.STRING)), void 0 !== o.oneof) {
        const t = "string" == typeof o.oneof ? o.oneof : o.oneof.name;
        r && r.name == t || (r = new Le(t)), e.oneof = r, r.addField(e);
      }
      n.push(e);
    }
    return n;
  }
  const Me = Oe("proto3", e => new be(e, e => Be(e, !0)), e => {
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
            r[n] = D(t.T, t.L);
        }
      }
    }),
    xe = Oe("proto2", e => new be(e, e => Be(e, !1)), e => {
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
  var Ye = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))(Ye || {});
  xe.util.setEnumType(Ye, "google.protobuf.Edition", [{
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
  const Ce = class e extends g {
    constructor(e) {
      super(), this.file = [], xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  Ce.runtime = xe, Ce.typeName = "google.protobuf.FileDescriptorSet", Ce.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "file",
    kind: "message",
    T: Ge,
    repeated: !0
  }]);
  const Ve = class e extends g {
    constructor(e) {
      super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  Ve.runtime = xe, Ve.typeName = "google.protobuf.FileDescriptorProto", Ve.fields = xe.util.newFieldList(() => [{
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
    T: qe,
    repeated: !0
  }, {
    no: 5,
    name: "enum_type",
    kind: "message",
    T: lt,
    repeated: !0
  }, {
    no: 6,
    name: "service",
    kind: "message",
    T: ft,
    repeated: !0
  }, {
    no: 7,
    name: "extension",
    kind: "message",
    T: nt,
    repeated: !0
  }, {
    no: 8,
    name: "options",
    kind: "message",
    T: yt,
    opt: !0
  }, {
    no: 9,
    name: "source_code_info",
    kind: "message",
    T: an,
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
    T: xe.getEnumType(Ye),
    opt: !0
  }]);
  let Ge = Ve;
  const je = class e extends g {
    constructor(e) {
      super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  je.runtime = xe, je.typeName = "google.protobuf.DescriptorProto", je.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "field",
    kind: "message",
    T: nt,
    repeated: !0
  }, {
    no: 6,
    name: "extension",
    kind: "message",
    T: nt,
    repeated: !0
  }, {
    no: 3,
    name: "nested_type",
    kind: "message",
    T: je,
    repeated: !0
  }, {
    no: 4,
    name: "enum_type",
    kind: "message",
    T: lt,
    repeated: !0
  }, {
    no: 5,
    name: "extension_range",
    kind: "message",
    T: We,
    repeated: !0
  }, {
    no: 8,
    name: "oneof_decl",
    kind: "message",
    T: st,
    repeated: !0
  }, {
    no: 7,
    name: "options",
    kind: "message",
    T: _t,
    opt: !0
  }, {
    no: 9,
    name: "reserved_range",
    kind: "message",
    T: Ke,
    repeated: !0
  }, {
    no: 10,
    name: "reserved_name",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  let qe = je;
  const $e = class e extends g {
    constructor(e) {
      super(), xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  $e.runtime = xe, $e.typeName = "google.protobuf.DescriptorProto.ExtensionRange", $e.fields = xe.util.newFieldList(() => [{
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
    T: He,
    opt: !0
  }]);
  let We = $e;
  const Xe = class e extends g {
    constructor(e) {
      super(), xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  Xe.runtime = xe, Xe.typeName = "google.protobuf.DescriptorProto.ReservedRange", Xe.fields = xe.util.newFieldList(() => [{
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
  let Ke = Xe;
  const Ze = class e extends g {
    constructor(e) {
      super(), this.uninterpretedOption = [], this.declaration = [], xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  Ze.runtime = xe, Ze.typeName = "google.protobuf.ExtensionRangeOptions", Ze.fields = xe.util.newFieldList(() => [{
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: jt,
    repeated: !0
  }, {
    no: 2,
    name: "declaration",
    kind: "message",
    T: et,
    repeated: !0
  }, {
    no: 50,
    name: "features",
    kind: "message",
    T: Xt,
    opt: !0
  }, {
    no: 3,
    name: "verification",
    kind: "enum",
    T: xe.getEnumType(ze),
    opt: !0,
    default: 1
  }]);
  let He = Ze;
  var ze = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(ze || {});
  xe.util.setEnumType(ze, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
    no: 0,
    name: "DECLARATION"
  }, {
    no: 1,
    name: "UNVERIFIED"
  }]);
  const Qe = class e extends g {
    constructor(e) {
      super(), xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  Qe.runtime = xe, Qe.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", Qe.fields = xe.util.newFieldList(() => [{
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
  let et = Qe;
  const tt = class e extends g {
    constructor(e) {
      super(), xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  tt.runtime = xe, tt.typeName = "google.protobuf.FieldDescriptorProto", tt.fields = xe.util.newFieldList(() => [{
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
    T: xe.getEnumType(ot),
    opt: !0
  }, {
    no: 5,
    name: "type",
    kind: "enum",
    T: xe.getEnumType(rt),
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
    T: St,
    opt: !0
  }, {
    no: 17,
    name: "proto3_optional",
    kind: "scalar",
    T: 8,
    opt: !0
  }]);
  let nt = tt;
  var rt = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(rt || {});
  xe.util.setEnumType(rt, "google.protobuf.FieldDescriptorProto.Type", [{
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
  var ot = (e => (e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED", e))(ot || {});
  xe.util.setEnumType(ot, "google.protobuf.FieldDescriptorProto.Label", [{
    no: 1,
    name: "LABEL_OPTIONAL"
  }, {
    no: 3,
    name: "LABEL_REPEATED"
  }, {
    no: 2,
    name: "LABEL_REQUIRED"
  }]);
  const at = class e extends g {
    constructor(e) {
      super(), xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  at.runtime = xe, at.typeName = "google.protobuf.OneofDescriptorProto", at.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "options",
    kind: "message",
    T: Jt,
    opt: !0
  }]);
  let st = at;
  const it = class e extends g {
    constructor(e) {
      super(), this.value = [], this.reservedRange = [], this.reservedName = [], xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  it.runtime = xe, it.typeName = "google.protobuf.EnumDescriptorProto", it.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "value",
    kind: "message",
    T: pt,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: At,
    opt: !0
  }, {
    no: 4,
    name: "reserved_range",
    kind: "message",
    T: ct,
    repeated: !0
  }, {
    no: 5,
    name: "reserved_name",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  let lt = it;
  const ut = class e extends g {
    constructor(e) {
      super(), xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  ut.runtime = xe, ut.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", ut.fields = xe.util.newFieldList(() => [{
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
  let ct = ut;
  const mt = class e extends g {
    constructor(e) {
      super(), xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  mt.runtime = xe, mt.typeName = "google.protobuf.EnumValueDescriptorProto", mt.fields = xe.util.newFieldList(() => [{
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
    T: Bt,
    opt: !0
  }]);
  let pt = mt;
  const dt = class e extends g {
    constructor(e) {
      super(), this.method = [], xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  dt.runtime = xe, dt.typeName = "google.protobuf.ServiceDescriptorProto", dt.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "method",
    kind: "message",
    T: gt,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: xt,
    opt: !0
  }]);
  let ft = dt;
  const Tt = class e extends g {
    constructor(e) {
      super(), xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  Tt.runtime = xe, Tt.typeName = "google.protobuf.MethodDescriptorProto", Tt.fields = xe.util.newFieldList(() => [{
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
    T: Ct,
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
  let gt = Tt;
  const Et = class e extends g {
    constructor(e) {
      super(), this.uninterpretedOption = [], xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  Et.runtime = xe, Et.typeName = "google.protobuf.FileOptions", Et.fields = xe.util.newFieldList(() => [{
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
    T: xe.getEnumType(ht),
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
    T: Xt,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: jt,
    repeated: !0
  }]);
  let yt = Et;
  var ht = (e => (e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME", e))(ht || {});
  xe.util.setEnumType(ht, "google.protobuf.FileOptions.OptimizeMode", [{
    no: 1,
    name: "SPEED"
  }, {
    no: 2,
    name: "CODE_SIZE"
  }, {
    no: 3,
    name: "LITE_RUNTIME"
  }]);
  const Nt = class e extends g {
    constructor(e) {
      super(), this.uninterpretedOption = [], xe.util.initPartial(e, this);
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
      return xe.util.equals(e, t, n);
    }
  };
  Nt.runtime = xe, Nt.typeName = "google.protobuf.MessageOptions", Nt.fields = xe.util.newFieldList(() => [{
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
    T: Xt,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: jt,
    repeated: !0
  }]);
  let _t = Nt;