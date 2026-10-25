function ls(e, a, n, t, s) {
      e.tag(n.no, Xt.LengthDelimited), e.fork();
      let o = t;
      switch (n.K) {
        case ft.INT32:
        case ft.FIXED32:
        case ft.UINT32:
        case ft.SFIXED32:
        case ft.SINT32:
          o = Number.parseInt(t);
          break;
        case ft.BOOL:
          Xn("true" == t || "false" == t), o = "true" == t;
      }
      switch (cs(e, n.K, 1, o), n.V.kind) {
        case "scalar":
          cs(e, n.V.T, 2, s);
          break;
        case "enum":
          cs(e, ft.INT32, 2, s);
          break;
        case "message":
          Xn(void 0 !== s), e.tag(2, Xt.LengthDelimited).bytes(s.toBinary(a));
      }
      e.join();
    }
    function ps(e, a, n, t) {
      const s = Ut(n.T, t);
      n.delimited ? e.tag(n.no, Xt.StartGroup).raw(s.toBinary(a)).tag(n.no, Xt.EndGroup) : e.tag(n.no, Xt.LengthDelimited).bytes(s.toBinary(a));
    }
    function cs(e, a, n, t) {
      Xn(void 0 !== t);
      let [s, o] = us(a);
      e.tag(n, s)[o](t);
    }
    function us(e) {
      let a = Xt.Varint;
      switch (e) {
        case ft.BYTES:
        case ft.STRING:
          a = Xt.LengthDelimited;
          break;
        case ft.DOUBLE:
        case ft.FIXED64:
        case ft.SFIXED64:
          a = Xt.Bit64;
          break;
        case ft.FIXED32:
        case ft.SFIXED32:
        case ft.FLOAT:
          a = Xt.Bit32;
      }
      return [a, ft[e].toLowerCase()];
    }
    function Ts(e) {
      if (void 0 === e) return e;
      if (Dt(e)) return e.clone();
      if (e instanceof Uint8Array) {
        const a = new Uint8Array(e.byteLength);
        return a.set(e), a;
      }
      return e;
    }
    function _s(e) {
      return e instanceof Uint8Array ? e : new Uint8Array(e);
    }
    function gs(e, a, n) {
      return {
        syntax: e,
        json: {
          makeReadOptions: xt,
          makeWriteOptions: Gt,
          readMessage(e, a, n, t) {
            if (null == a || Array.isArray(a) || "object" != typeof a) throw new Error(`cannot decode message ${e.typeName} from JSON: ${Vt(a)}`);
            t = t ?? new e();
            const s = new Map(),
              o = n.typeRegistry;
            for (const [r, i] of Object.entries(a)) {
              const a = e.fields.findJsonName(r);
              if (a) {
                if (a.oneof) {
                  if (null === i && "scalar" == a.kind) continue;
                  const n = s.get(a.oneof);
                  if (void 0 !== n) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${a.oneof.name}" present: "${n}", "${r}"`);
                  s.set(a.oneof, r);
                }
                Wt(t, i, a, n, e);
              } else {
                let a = !1;
                if (o?.findExtension && r.startsWith("[") && r.endsWith("]")) {
                  const s = o.findExtension(r.substring(1, r.length - 1));
                  if (s && s.extendee.typeName == e.typeName) {
                    a = !0;
                    const [e, o] = Rt(s);
                    Wt(e, i, s.field, n, s), wt(t, s, o(), n);
                  }
                }
                if (!a && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${r}" is unknown`);
              }
            }
            return t;
          },
          writeMessage(e, a) {
            const n = e.getType(),
              t = {};
            let s;
            try {
              for (s of n.fields.byNumber()) {
                if (!Mt(s, e)) {
                  if (s.req) throw "required field not set";
                  if (!a.emitDefaultValues) continue;
                  if (!jt(s)) continue;
                }
                const n = Yt(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], a);
                void 0 !== n && (t[a.useProtoFieldName ? s.name : s.jsonName] = n);
              }
              const o = a.typeRegistry;
              if (o?.findExtensionFor) for (const s of n.runtime.bin.listUnknownFields(e)) {
                const r = o.findExtensionFor(n.typeName, s.no);
                if (r && At(e, r)) {
                  const n = bt(e, r, a),
                    s = Yt(r.field, n, a);
                  void 0 !== s && (t[r.field.jsonName] = s);
                }
              }
            } catch (e) {
              const a = s ? `cannot encode field ${n.typeName}.${s.name} to JSON` : `cannot encode message ${n.typeName} to JSON`,
                t = e instanceof Error ? e.message : String(e);
              throw new Error(a + (t.length > 0 ? `: ${t}` : ""));
            }
            return t;
          },
          readScalar: (e, a, n) => $t(e, a, n ?? vt.BIGINT, !0),
          writeScalar(e, a, n) {
            if (void 0 !== a) return n || St(e, a) ? zt(e, a) : void 0;
          },
          debug: Vt
        },
        bin: {
          makeReadOptions: ts,
          makeWriteOptions: ss,
          listUnknownFields: e => e[es] ?? [],
          discardUnknownFields(e) {
            delete e[es];
          },
          writeUnknownFields(e, a) {
            const n = e[es];
            if (n) for (const e of n) a.tag(e.no, e.wireType).raw(e.data);
          },
          onUnknownField(e, a, n, t) {
            const s = e;
            Array.isArray(s[es]) || (s[es] = []), s[es].push({
              no: a,
              wireType: n,
              data: new Uint8Array(t)
            });
          },
          readMessage(e, a, n, t, s) {
            const o = e.getType(),
              r = s ? a.len : a.pos + n;
            let i, m;
            for (; a.pos < r && ([i, m] = a.tag(), !0 !== s || m != Xt.EndGroup);) {
              const n = o.fields.find(i);
              if (n) os(e, a, n, m, t);else {
                const n = a.skip(m, i);
                t.readUnknownFields && this.onUnknownField(e, i, m, n);
              }
            }
            if (s && (m != Xt.EndGroup || i !== n)) throw new Error("invalid end group tag");
          },
          readField: os,
          writeMessage(e, a, n) {
            const t = e.getType();
            for (const s of t.fields.byNumber()) if (Mt(s, e)) ds(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], a, n);else if (s.req) throw new Error(`cannot encode field ${t.typeName}.${s.name} to binary: required field not set`);
            return n.writeUnknownFields && this.writeUnknownFields(e, a), a;
          },
          writeField(e, a, n, t) {
            void 0 !== a && ds(e, a, n, t);
          }
        },
        util: {
          ...{
            setEnumType: tt,
            initPartial(e, a) {
              if (void 0 === e) return;
              const n = a.getType();
              for (const t of n.fields.byMember()) {
                const n = t.localName,
                  s = a,
                  o = e;
                if (null != o[n]) switch (t.kind) {
                  case "oneof":
                    const e = o[n].case;
                    if (void 0 === e) continue;
                    const a = t.findField(e);
                    let r = o[n].value;
                    a && "message" == a.kind && !Dt(r, a.T) ? r = new a.T(r) : a && "scalar" === a.kind && a.T === ft.BYTES && (r = _s(r)), s[n] = {
                      case: e,
                      value: r
                    };
                    break;
                  case "scalar":
                  case "enum":
                    let i = o[n];
                    t.T === ft.BYTES && (i = t.repeated ? i.map(_s) : _s(i)), s[n] = i;
                    break;
                  case "map":
                    switch (t.V.kind) {
                      case "scalar":
                      case "enum":
                        if (t.V.T === ft.BYTES) for (const [e, a] of Object.entries(o[n])) s[n][e] = _s(a);else Object.assign(s[n], o[n]);
                        break;
                      case "message":
                        const e = t.V.T;
                        for (const a of Object.keys(o[n])) {
                          let t = o[n][a];
                          e.fieldWrapper || (t = new e(t)), s[n][a] = t;
                        }
                    }
                    break;
                  case "message":
                    const m = t.T;
                    if (t.repeated) s[n] = o[n].map(e => Dt(e, m) ? e : new m(e));else {
                      const e = o[n];
                      m.fieldWrapper ? "google.protobuf.BytesValue" === m.typeName ? s[n] = _s(e) : s[n] = e : s[n] = Dt(e, m) ? e : new m(e);
                    }
                }
              }
            },
            equals: (e, a, n) => a === n || !(!a || !n) && e.fields.byMember().every(e => {
              const t = a[e.localName],
                s = n[e.localName];
              if (e.repeated) {
                if (t.length !== s.length) return !1;
                switch (e.kind) {
                  case "message":
                    return t.every((a, n) => e.T.equals(a, s[n]));
                  case "scalar":
                    return t.every((a, n) => Et(e.T, a, s[n]));
                  case "enum":
                    return t.every((e, a) => Et(ft.INT32, e, s[a]));
                }
                throw new Error(`repeated cannot contain ${e.kind}`);
              }
              switch (e.kind) {
                case "message":
                  return e.T.equals(t, s);
                case "enum":
                  return Et(ft.INT32, t, s);
                case "scalar":
                  return Et(e.T, t, s);
                case "oneof":
                  if (t.case !== s.case) return !1;
                  const a = e.findField(t.case);
                  if (void 0 === a) return !0;
                  switch (a.kind) {
                    case "message":
                      return a.T.equals(t.value, s.value);
                    case "enum":
                      return Et(ft.INT32, t.value, s.value);
                    case "scalar":
                      return Et(a.T, t.value, s.value);
                  }
                  throw new Error(`oneof cannot contain ${a.kind}`);
                case "map":
                  const n = Object.keys(t).concat(Object.keys(s));
                  switch (e.V.kind) {
                    case "message":
                      const a = e.V.T;
                      return n.every(e => a.equals(t[e], s[e]));
                    case "enum":
                      return n.every(e => Et(ft.INT32, t[e], s[e]));
                    case "scalar":
                      const o = e.V.T;
                      return n.every(e => Et(o, t[e], s[e]));
                  }
              }
            }),
            clone(e) {
              const a = e.getType(),
                n = new a(),
                t = n;
              for (const n of a.fields.byMember()) {
                const a = e[n.localName];
                let s;
                if (n.repeated) s = a.map(Ts);else if ("map" == n.kind) {
                  s = t[n.localName];
                  for (const [e, n] of Object.entries(a)) s[e] = Ts(n);
                } else s = "oneof" == n.kind ? n.findField(a.case) ? {
                  case: a.case,
                  value: Ts(a.value)
                } : {
                  case: void 0
                } : Ts(a);
                t[n.localName] = s;
              }
              for (const n of a.runtime.bin.listUnknownFields(e)) a.runtime.bin.onUnknownField(t, n.no, n.wireType, n.data);
              return n;
            }
          },
          newFieldList: a,
          initFields: n
        },
        makeMessageType(e, a, n) {
          return function (e, a, n, t) {
            const s = t?.localName ?? a.substring(a.lastIndexOf(".") + 1),
              o = {
                [s]: function (a) {
                  e.util.initFields(this), e.util.initPartial(a, this);
                }
              }[s];
            return Object.setPrototypeOf(o.prototype, new it()), Object.assign(o, {
              runtime: e,
              typeName: a,
              fields: e.util.newFieldList(n),
              fromBinary: (e, a) => new o().fromBinary(e, a),
              fromJson: (e, a) => new o().fromJson(e, a),
              fromJsonString: (e, a) => new o().fromJsonString(e, a),
              equals: (a, n) => e.util.equals(o, a, n)
            }), o;
          }(this, e, a, n);
        },
        makeEnum: ot,
        makeEnumType: st,
        getEnumType: nt,
        makeExtension(e, a, n) {
          return function (e, a, n, t) {
            let s;
            return {
              typeName: a,
              extendee: n,
              get field() {
                if (!s) {
                  const n = "function" == typeof t ? t() : t;
                  n.name = a.split(".").pop(), n.jsonName = `[${a}]`, s = e.util.newFieldList([n]).list()[0];
                }
                return s;
              },
              runtime: e
            };
          }(this, e, a, n);
        }
      };
    }
    class ks {
      constructor(e, a) {
        this._fields = e, this._normalizer = a;
      }
      findJsonName(e) {
        if (!this.jsonNames) {
          const e = {};
          for (const a of this.list()) e[a.jsonName] = e[a.name] = a;
          this.jsonNames = e;
        }
        return this.jsonNames[e];
      }
      find(e) {
        if (!this.numbers) {
          const e = {};
          for (const a of this.list()) e[a.no] = a;
          this.numbers = e;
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
    }
    function hs(e, a) {
      const n = Es(e);
      return a ? n : Cs(Ns(n));
    }
    function fs(e) {
      return hs(e, !1);
    }
    const vs = Es;
    function Es(e) {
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
        }
      }
      return n.join("");
    }
    const ys = new Set(["constructor", "toString", "toJSON", "valueOf"]),
      Ss = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
      Rs = e => `${e}$`,
      Ns = e => Ss.has(e) ? Rs(e) : e,
      Cs = e => ys.has(e) ? Rs(e) : e;
    class Is {
      constructor(e) {
        this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = fs(e);
      }
      addField(e) {
        Xn(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
      }
      findField(e) {
        if (!this._lookup) {
          this._lookup = Object.create(null);
          for (let e = 0; e < this.fields.length; e++) this._lookup[this.fields[e].localName] = this.fields[e];
        }
        return this._lookup[e];
      }
    }
    function bs(e, a) {
      const n = [];
      let t;
      for (const s of "function" == typeof e ? e() : e) {
        const e = s;
        if (e.localName = hs(s.name, void 0 !== s.oneof), e.jsonName = s.jsonName ?? vs(s.name), e.repeated = s.repeated ?? !1, "scalar" == s.kind && (e.L = s.L ?? vt.BIGINT), e.delimited = s.delimited ?? !1, e.req = s.req ?? !1, e.opt = s.opt ?? !1, void 0 === s.packed && (e.packed = !!a && ("enum" == s.kind || "scalar" == s.kind && s.T != ft.BYTES && s.T != ft.STRING)), void 0 !== s.oneof) {
          const a = "string" == typeof s.oneof ? s.oneof : s.oneof.name;
          t && t.name == a || (t = new Is(a)), e.oneof = t, t.addField(e);
        }
        n.push(e);
      }
      return n;
    }
    const ws = gs("proto3", e => new ks(e, e => bs(e, !0)), e => {
        for (const a of e.getType().fields.byMember()) {
          if (a.opt) continue;
          const n = a.localName,
            t = e;
          if (a.repeated) t[n] = [];else switch (a.kind) {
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
              t[n] = yt(a.T, a.L);
          }
        }
      }),
      As = gs("proto2", e => new ks(e, e => bs(e, !1)), e => {
        for (const a of e.getType().fields.byMember()) {
          const n = a.localName,
            t = e;
          if (a.repeated) t[n] = [];else switch (a.kind) {
            case "oneof":
              t[n] = {
                case: void 0
              };
              break;
            case "map":
              t[n] = {};
          }
        }
      });
    Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY;
    var Os = (e => (e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming", e))(Os || {}),
      Ms = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))(Ms || {});
    As.util.setEnumType(Ms, "google.protobuf.Edition", [{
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
    const Ps = class e extends it {
      constructor(e) {
        super(), this.file = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Ps.runtime = As, Ps.typeName = "google.protobuf.FileDescriptorSet", Ps.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "file",
      kind: "message",
      T: Us,
      repeated: !0
    }]);
    const Ds = class e extends it {
      constructor(e) {
        super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Ds.runtime = As, Ds.typeName = "google.protobuf.FileDescriptorProto", Ds.fields = As.util.newFieldList(() => [{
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
      T: Ls,
      repeated: !0
    }, {
      no: 5,
      name: "enum_type",
      kind: "message",
      T: eo,
      repeated: !0
    }, {
      no: 6,
      name: "service",
      kind: "message",
      T: ro,
      repeated: !0
    }, {
      no: 7,
      name: "extension",
      kind: "message",
      T: Ys,
      repeated: !0
    }, {
      no: 8,
      name: "options",
      kind: "message",
      T: po,
      opt: !0
    }, {
      no: 9,
      name: "source_code_info",
      kind: "message",
      T: Qo,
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
      T: As.getEnumType(Ms),
      opt: !0
    }]);
    let Us = Ds;
    const Fs = class e extends it {
      constructor(e) {
        super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Fs.runtime = As, Fs.typeName = "google.protobuf.DescriptorProto", Fs.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "field",
      kind: "message",
      T: Ys,
      repeated: !0
    }, {
      no: 6,
      name: "extension",
      kind: "message",
      T: Ys,
      repeated: !0
    }, {
      no: 3,
      name: "nested_type",
      kind: "message",
      T: Fs,
      repeated: !0
    }, {
      no: 4,
      name: "enum_type",
      kind: "message",
      T: eo,
      repeated: !0
    }, {
      no: 5,
      name: "extension_range",
      kind: "message",
      T: Gs,
      repeated: !0
    }, {
      no: 8,
      name: "oneof_decl",
      kind: "message",
      T: Qs,
      repeated: !0
    }, {
      no: 7,
      name: "options",
      kind: "message",
      T: To,
      opt: !0
    }, {
      no: 9,
      name: "reserved_range",
      kind: "message",
      T: qs,
      repeated: !0
    }, {
      no: 10,
      name: "reserved_name",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    let Ls = Fs;
    const xs = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    xs.runtime = As, xs.typeName = "google.protobuf.DescriptorProto.ExtensionRange", xs.fields = As.util.newFieldList(() => [{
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
      T: Ws,
      opt: !0
    }]);
    let Gs = xs;
    const Bs = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Bs.runtime = As, Bs.typeName = "google.protobuf.DescriptorProto.ReservedRange", Bs.fields = As.util.newFieldList(() => [{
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
    let qs = Bs;
    const Vs = class e extends it {
      constructor(e) {
        super(), this.uninterpretedOption = [], this.declaration = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Vs.runtime = As, Vs.typeName = "google.protobuf.ExtensionRangeOptions", Vs.fields = As.util.newFieldList(() => [{
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Lo,
      repeated: !0
    }, {
      no: 2,
      name: "declaration",
      kind: "message",
      T: Ks,
      repeated: !0
    }, {
      no: 50,
      name: "features",
      kind: "message",
      T: qo,
      opt: !0
    }, {
      no: 3,
      name: "verification",
      kind: "enum",
      T: As.getEnumType(Hs),
      opt: !0,
      default: 1
    }]);
    let Ws = Vs;
    var Hs = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(Hs || {});
    As.util.setEnumType(Hs, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
      no: 0,
      name: "DECLARATION"
    }, {
      no: 1,
      name: "UNVERIFIED"
    }]);
    const $s = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    $s.runtime = As, $s.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", $s.fields = As.util.newFieldList(() => [{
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
    let Ks = $s;
    const js = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    js.runtime = As, js.typeName = "google.protobuf.FieldDescriptorProto", js.fields = As.util.newFieldList(() => [{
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
      T: As.getEnumType(zs),
      opt: !0
    }, {
      no: 5,
      name: "type",
      kind: "enum",
      T: As.getEnumType(Js),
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
      T: go,
      opt: !0
    }, {
      no: 17,
      name: "proto3_optional",
      kind: "scalar",
      T: 8,
      opt: !0
    }]);
    let Ys = js;
    var Js = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(Js || {});
    As.util.setEnumType(Js, "google.protobuf.FieldDescriptorProto.Type", [{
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
    var zs = (e => (e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED", e))(zs || {});
    As.util.setEnumType(zs, "google.protobuf.FieldDescriptorProto.Label", [{
      no: 1,
      name: "LABEL_OPTIONAL"
    }, {
      no: 3,
      name: "LABEL_REPEATED"
    }, {
      no: 2,
      name: "LABEL_REQUIRED"
    }]);
    const Xs = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Xs.runtime = As, Xs.typeName = "google.protobuf.OneofDescriptorProto", Xs.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "options",
      kind: "message",
      T: Co,
      opt: !0
    }]);
    let Qs = Xs;
    const Zs = class e extends it {
      constructor(e) {
        super(), this.value = [], this.reservedRange = [], this.reservedName = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Zs.runtime = As, Zs.typeName = "google.protobuf.EnumDescriptorProto", Zs.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "value",
      kind: "message",
      T: so,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: bo,
      opt: !0
    }, {
      no: 4,
      name: "reserved_range",
      kind: "message",
      T: no,
      repeated: !0
    }, {
      no: 5,
      name: "reserved_name",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    let eo = Zs;
    const ao = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    ao.runtime = As, ao.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", ao.fields = As.util.newFieldList(() => [{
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
    let no = ao;
    const to = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    to.runtime = As, to.typeName = "google.protobuf.EnumValueDescriptorProto", to.fields = As.util.newFieldList(() => [{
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
      T: Ao,
      opt: !0
    }]);
    let so = to;
    const oo = class e extends it {
      constructor(e) {
        super(), this.method = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    oo.runtime = As, oo.typeName = "google.protobuf.ServiceDescriptorProto", oo.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "method",
      kind: "message",
      T: mo,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: Mo,
      opt: !0
    }]);
    let ro = oo;
    const io = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };