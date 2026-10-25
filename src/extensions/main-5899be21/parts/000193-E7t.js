function E7t(t, r, e, n) {
      const s = r7t(e.T, n);
      e.delimited ? t.tag(e.no, _7t.StartGroup).raw(s.toBinary(r)).tag(e.no, _7t.EndGroup) : t.tag(e.no, _7t.LengthDelimited).bytes(s.toBinary(r));
    }
    function R7t(t, r, e, n) {
      _6t(void 0 !== n);
      let [s, i] = C7t(r);
      t.tag(e, s)[i](n);
    }
    function C7t(t) {
      let r = _7t.Varint;
      switch (t) {
        case $6t.BYTES:
        case $6t.STRING:
          r = _7t.LengthDelimited;
          break;
        case $6t.DOUBLE:
        case $6t.FIXED64:
        case $6t.SFIXED64:
          r = _7t.Bit64;
          break;
        case $6t.FIXED32:
        case $6t.SFIXED32:
        case $6t.FLOAT:
          r = _7t.Bit32;
      }
      return [r, $6t[t].toLowerCase()];
    }
    function U7t(t) {
      if (void 0 === t) return t;
      if (t7t(t)) return t.clone();
      if (t instanceof Uint8Array) {
        const r = new Uint8Array(t.byteLength);
        return r.set(t), r;
      }
      return t;
    }
    function A7t(t) {
      return t instanceof Uint8Array ? t : new Uint8Array(t);
    }
    function O7t(t, r, e) {
      return {
        syntax: t,
        json: {
          makeReadOptions: s7t,
          makeWriteOptions: i7t,
          readMessage(t, r, e, n) {
            if (null == r || Array.isArray(r) || "object" != typeof r) throw new Error(`cannot decode message ${t.typeName} from JSON: ${u7t(r)}`);
            n = n ?? new t();
            const s = new Map(),
              i = e.typeRegistry;
            for (const [o, a] of Object.entries(r)) {
              const r = t.fields.findJsonName(o);
              if (r) {
                if (r.oneof) {
                  if (null === a && "scalar" == r.kind) continue;
                  const e = s.get(r.oneof);
                  if (void 0 !== e) throw new Error(`cannot decode message ${t.typeName} from JSON: multiple keys for oneof "${r.oneof.name}" present: "${e}", "${o}"`);
                  s.set(r.oneof, o);
                }
                c7t(n, a, r, e, t);
              } else {
                let r = !1;
                if (i?.findExtension && o.startsWith("[") && o.endsWith("]")) {
                  const s = i.findExtension(o.substring(1, o.length - 1));
                  if (s && s.extendee.typeName == t.typeName) {
                    r = !0;
                    const [t, i] = z6t(s);
                    c7t(t, a, s.field, e, s), W6t(n, s, i(), e);
                  }
                }
                if (!r && !e.ignoreUnknownFields) throw new Error(`cannot decode message ${t.typeName} from JSON: key "${o}" is unknown`);
              }
            }
            return n;
          },
          writeMessage(t, r) {
            const e = t.getType(),
              n = {};
            let s;
            try {
              for (s of e.fields.byNumber()) {
                if (!X6t(s, t)) {
                  if (s.req) throw "required field not set";
                  if (!r.emitDefaultValues) continue;
                  if (!f7t(s)) continue;
                }
                const e = p7t(s, s.oneof ? t[s.oneof.localName].value : t[s.localName], r);
                void 0 !== e && (n[r.useProtoFieldName ? s.name : s.jsonName] = e);
              }
              const i = r.typeRegistry;
              if (i?.findExtensionFor) for (const s of e.runtime.bin.listUnknownFields(t)) {
                const o = i.findExtensionFor(e.typeName, s.no);
                if (o && Q6t(t, o)) {
                  const e = H6t(t, o, r),
                    s = p7t(o.field, e, r);
                  void 0 !== s && (n[o.field.jsonName] = s);
                }
              }
            } catch (t) {
              const r = s ? `cannot encode field ${e.typeName}.${s.name} to JSON` : `cannot encode message ${e.typeName} to JSON`,
                n = t instanceof Error ? t.message : String(t);
              throw new Error(r + (n.length > 0 ? `: ${n}` : ""));
            }
            return n;
          },
          readScalar: (t, r, e) => m7t(t, r, e ?? D6t.BIGINT, !0),
          writeScalar(t, r, e) {
            if (void 0 !== r) return e || G6t(t, r) ? g7t(t, r) : void 0;
          },
          debug: u7t
        },
        bin: {
          makeReadOptions: q7t,
          makeWriteOptions: b7t,
          listUnknownFields: t => t[J7t] ?? [],
          discardUnknownFields(t) {
            delete t[J7t];
          },
          writeUnknownFields(t, r) {
            const e = t[J7t];
            if (e) for (const t of e) r.tag(t.no, t.wireType).raw(t.data);
          },
          onUnknownField(t, r, e, n) {
            const s = t;
            Array.isArray(s[J7t]) || (s[J7t] = []), s[J7t].push({
              no: r,
              wireType: e,
              data: new Uint8Array(n)
            });
          },
          readMessage(t, r, e, n, s) {
            const i = t.getType(),
              o = s ? r.len : r.pos + e;
            let a, u;
            for (; r.pos < o && ([a, u] = r.tag(), !0 !== s || u != _7t.EndGroup);) {
              const e = i.fields.find(a);
              if (e) v7t(t, r, e, u, n);else {
                const e = r.skip(u, a);
                n.readUnknownFields && this.onUnknownField(t, a, u, e);
              }
            }
            if (s && (u != _7t.EndGroup || a !== e)) throw new Error("invalid end group tag");
          },
          readField: v7t,
          writeMessage(t, r, e) {
            const n = t.getType();
            for (const s of n.fields.byNumber()) if (X6t(s, t)) T7t(s, s.oneof ? t[s.oneof.localName].value : t[s.localName], r, e);else if (s.req) throw new Error(`cannot encode field ${n.typeName}.${s.name} to binary: required field not set`);
            return e.writeUnknownFields && this.writeUnknownFields(t, r), r;
          },
          writeField(t, r, e, n) {
            void 0 !== r && T7t(t, r, e, n);
          }
        },
        util: {
          ...{
            setEnumType: q6t,
            initPartial(t, r) {
              if (void 0 === t) return;
              const e = r.getType();
              for (const n of e.fields.byMember()) {
                const e = n.localName,
                  s = r,
                  i = t;
                if (null != i[e]) switch (n.kind) {
                  case "oneof":
                    const t = i[e].case;
                    if (void 0 === t) continue;
                    const r = n.findField(t);
                    let o = i[e].value;
                    r && "message" == r.kind && !t7t(o, r.T) ? o = new r.T(o) : r && "scalar" === r.kind && r.T === $6t.BYTES && (o = A7t(o)), s[e] = {
                      case: t,
                      value: o
                    };
                    break;
                  case "scalar":
                  case "enum":
                    let a = i[e];
                    n.T === $6t.BYTES && (a = n.repeated ? a.map(A7t) : A7t(a)), s[e] = a;
                    break;
                  case "map":
                    switch (n.V.kind) {
                      case "scalar":
                      case "enum":
                        if (n.V.T === $6t.BYTES) for (const [t, r] of Object.entries(i[e])) s[e][t] = A7t(r);else Object.assign(s[e], i[e]);
                        break;
                      case "message":
                        const t = n.V.T;
                        for (const r of Object.keys(i[e])) {
                          let n = i[e][r];
                          t.fieldWrapper || (n = new t(n)), s[e][r] = n;
                        }
                    }
                    break;
                  case "message":
                    const u = n.T;
                    if (n.repeated) s[e] = i[e].map(t => t7t(t, u) ? t : new u(t));else {
                      const t = i[e];
                      u.fieldWrapper ? "google.protobuf.BytesValue" === u.typeName ? s[e] = A7t(t) : s[e] = t : s[e] = t7t(t, u) ? t : new u(t);
                    }
                }
              }
            },
            equals: (t, r, e) => r === e || !(!r || !e) && t.fields.byMember().every(t => {
              const n = r[t.localName],
                s = e[t.localName];
              if (t.repeated) {
                if (n.length !== s.length) return !1;
                switch (t.kind) {
                  case "message":
                    return n.every((r, e) => t.T.equals(r, s[e]));
                  case "scalar":
                    return n.every((r, e) => F6t(t.T, r, s[e]));
                  case "enum":
                    return n.every((t, r) => F6t($6t.INT32, t, s[r]));
                }
                throw new Error(`repeated cannot contain ${t.kind}`);
              }
              switch (t.kind) {
                case "message":
                  return t.T.equals(n, s);
                case "enum":
                  return F6t($6t.INT32, n, s);
                case "scalar":
                  return F6t(t.T, n, s);
                case "oneof":
                  if (n.case !== s.case) return !1;
                  const r = t.findField(n.case);
                  if (void 0 === r) return !0;
                  switch (r.kind) {
                    case "message":
                      return r.T.equals(n.value, s.value);
                    case "enum":
                      return F6t($6t.INT32, n.value, s.value);
                    case "scalar":
                      return F6t(r.T, n.value, s.value);
                  }
                  throw new Error(`oneof cannot contain ${r.kind}`);
                case "map":
                  const e = Object.keys(n).concat(Object.keys(s));
                  switch (t.V.kind) {
                    case "message":
                      const r = t.V.T;
                      return e.every(t => r.equals(n[t], s[t]));
                    case "enum":
                      return e.every(t => F6t($6t.INT32, n[t], s[t]));
                    case "scalar":
                      const i = t.V.T;
                      return e.every(t => F6t(i, n[t], s[t]));
                  }
              }
            }),
            clone(t) {
              const r = t.getType(),
                e = new r(),
                n = e;
              for (const e of r.fields.byMember()) {
                const r = t[e.localName];
                let s;
                if (e.repeated) s = r.map(U7t);else if ("map" == e.kind) {
                  s = n[e.localName];
                  for (const [t, e] of Object.entries(r)) s[t] = U7t(e);
                } else s = "oneof" == e.kind ? e.findField(r.case) ? {
                  case: r.case,
                  value: U7t(r.value)
                } : {
                  case: void 0
                } : U7t(r);
                n[e.localName] = s;
              }
              for (const e of r.runtime.bin.listUnknownFields(t)) r.runtime.bin.onUnknownField(n, e.no, e.wireType, e.data);
              return e;
            }
          },
          newFieldList: r,
          initFields: e
        },
        makeMessageType(t, r, e) {
          return function (t, r, e, n) {
            const s = n?.localName ?? r.substring(r.lastIndexOf(".") + 1),
              i = {
                [s]: function (r) {
                  t.util.initFields(this), t.util.initPartial(r, this);
                }
              }[s];
            return Object.setPrototypeOf(i.prototype, new P6t()), Object.assign(i, {
              runtime: t,
              typeName: r,
              fields: t.util.newFieldList(e),
              fromBinary: (t, r) => new i().fromBinary(t, r),
              fromJson: (t, r) => new i().fromJson(t, r),
              fromJsonString: (t, r) => new i().fromJsonString(t, r),
              equals: (r, e) => t.util.equals(i, r, e)
            }), i;
          }(this, t, r, e);
        },
        makeEnum: v6t,
        makeEnumType: b6t,
        getEnumType: B6t,
        makeExtension(t, r, e) {
          return function (t, r, e, n) {
            let s;
            return {
              typeName: r,
              extendee: e,
              get field() {
                if (!s) {
                  const e = "function" == typeof n ? n() : n;
                  e.name = r.split(".").pop(), e.jsonName = `[${r}]`, s = t.util.newFieldList([e]).list()[0];
                }
                return s;
              },
              runtime: t
            };
          }(this, t, r, e);
        }
      };
    }
    class N7t {
      constructor(t, r) {
        this._fields = t, this._normalizer = r;
      }
      findJsonName(t) {
        if (!this.jsonNames) {
          const t = {};
          for (const r of this.list()) t[r.jsonName] = t[r.name] = r;
          this.jsonNames = t;
        }
        return this.jsonNames[t];
      }
      find(t) {
        if (!this.numbers) {
          const t = {};
          for (const r of this.list()) t[r.no] = r;
          this.numbers = t;
        }
        return this.numbers[t];
      }
      list() {
        return this.all || (this.all = this._normalizer(this._fields)), this.all;
      }
      byNumber() {
        return this.numbersAsc || (this.numbersAsc = this.list().concat().sort((t, r) => t.no - r.no)), this.numbersAsc;
      }
      byMember() {
        if (!this.members) {
          this.members = [];
          const t = this.members;
          let r;
          for (const e of this.list()) e.oneof ? e.oneof !== r && (r = e.oneof, t.push(r)) : t.push(e);
        }
        return this.members;
      }
    }
    function M7t(t, r) {
      const e = F7t(t);
      return r ? e : j7t(K7t(e));
    }
    function $7t(t) {
      return M7t(t, !1);
    }
    const D7t = F7t;
    function F7t(t) {
      let r = !1;
      const e = [];
      for (let n = 0; n < t.length; n++) {
        let s = t.charAt(n);
        switch (s) {
          case "_":
            r = !0;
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
            e.push(s), r = !1;
            break;
          default:
            r && (r = !1, s = s.toUpperCase()), e.push(s);
        }
      }
      return e.join("");
    }
    const L7t = new Set(["constructor", "toString", "toJSON", "valueOf"]),
      G7t = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
      z7t = t => `${t}$`,
      K7t = t => G7t.has(t) ? z7t(t) : t,
      j7t = t => L7t.has(t) ? z7t(t) : t;
    class V7t {
      constructor(t) {
        this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = t, this.localName = $7t(t);
      }
      addField(t) {
        _6t(t.oneof === this, `field ${t.name} not one of ${this.name}`), this.fields.push(t);
      }
      findField(t) {
        if (!this._lookup) {
          this._lookup = Object.create(null);
          for (let t = 0; t < this.fields.length; t++) this._lookup[this.fields[t].localName] = this.fields[t];
        }
        return this._lookup[t];
      }
    }
    function H7t(t, r) {
      const e = [];
      let n;
      for (const s of "function" == typeof t ? t() : t) {
        const t = s;
        if (t.localName = M7t(s.name, void 0 !== s.oneof), t.jsonName = s.jsonName ?? D7t(s.name), t.repeated = s.repeated ?? !1, "scalar" == s.kind && (t.L = s.L ?? D6t.BIGINT), t.delimited = s.delimited ?? !1, t.req = s.req ?? !1, t.opt = s.opt ?? !1, void 0 === s.packed && (t.packed = !!r && ("enum" == s.kind || "scalar" == s.kind && s.T != $6t.BYTES && s.T != $6t.STRING)), void 0 !== s.oneof) {
          const r = "string" == typeof s.oneof ? s.oneof : s.oneof.name;
          n && n.name == r || (n = new V7t(r)), t.oneof = n, n.addField(t);
        }
        e.push(t);
      }
      return e;
    }
    const W7t = O7t("proto3", t => new N7t(t, t => H7t(t, !0)), t => {
        for (const r of t.getType().fields.byMember()) {
          if (r.opt) continue;
          const e = r.localName,
            n = t;
          if (r.repeated) n[e] = [];else switch (r.kind) {
            case "oneof":
              n[e] = {
                case: void 0
              };
              break;
            case "enum":
              n[e] = 0;
              break;
            case "map":
              n[e] = {};
              break;
            case "scalar":
              n[e] = L6t(r.T, r.L);
          }
        }
      }),
      Q7t = O7t("proto2", t => new N7t(t, t => H7t(t, !1)), t => {
        for (const r of t.getType().fields.byMember()) {
          const e = r.localName,
            n = t;
          if (r.repeated) n[e] = [];else switch (r.kind) {
            case "oneof":
              n[e] = {
                case: void 0
              };
              break;
            case "map":
              n[e] = {};
          }
        }
      });
    Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY;
    var Y7t = (t => (t[t.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", t[t.EDITION_LEGACY = 900] = "EDITION_LEGACY", t[t.EDITION_PROTO2 = 998] = "EDITION_PROTO2", t[t.EDITION_PROTO3 = 999] = "EDITION_PROTO3", t[t.EDITION_2023 = 1e3] = "EDITION_2023", t[t.EDITION_2024 = 1001] = "EDITION_2024", t[t.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", t[t.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", t[t.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", t[t.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", t[t.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", t[t.EDITION_MAX = 2147483647] = "EDITION_MAX", t))(Y7t || {});
    Q7t.util.setEnumType(Y7t, "google.protobuf.Edition", [{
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
    const X7t = class t extends P6t {
      constructor(t) {
        super(), this.file = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    X7t.runtime = Q7t, X7t.typeName = "google.protobuf.FileDescriptorSet", X7t.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "file",
      kind: "message",
      T: ttr,
      repeated: !0
    }]);
    const Z7t = class t extends P6t {
      constructor(t) {
        super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Z7t.runtime = Q7t, Z7t.typeName = "google.protobuf.FileDescriptorProto", Z7t.fields = Q7t.util.newFieldList(() => [{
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
      T: etr,
      repeated: !0
    }, {
      no: 5,
      name: "enum_type",
      kind: "message",
      T: wtr,
      repeated: !0
    }, {
      no: 6,
      name: "service",
      kind: "message",
      T: vtr,
      repeated: !0
    }, {
      no: 7,
      name: "extension",
      kind: "message",
      T: ftr,
      repeated: !0
    }, {
      no: 8,
      name: "options",
      kind: "message",
      T: Ttr,
      opt: !0
    }, {
      no: 9,
      name: "source_code_info",
      kind: "message",
      T: grr,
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
      T: Q7t.getEnumType(Y7t),
      opt: !0
    }]);
    let ttr = Z7t;
    const rtr = class t extends P6t {
      constructor(t) {
        super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    rtr.runtime = Q7t, rtr.typeName = "google.protobuf.DescriptorProto", rtr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "field",
      kind: "message",
      T: ftr,
      repeated: !0
    }, {
      no: 6,
      name: "extension",
      kind: "message",
      T: ftr,
      repeated: !0
    }, {
      no: 3,
      name: "nested_type",
      kind: "message",
      T: rtr,
      repeated: !0
    }, {
      no: 4,
      name: "enum_type",
      kind: "message",
      T: wtr,
      repeated: !0
    }, {
      no: 5,
      name: "extension_range",
      kind: "message",
      T: str,
      repeated: !0
    }, {
      no: 8,
      name: "oneof_decl",
      kind: "message",
      T: _tr,
      repeated: !0
    }, {
      no: 7,
      name: "options",
      kind: "message",
      T: Rtr,
      opt: !0
    }, {
      no: 9,
      name: "reserved_range",
      kind: "message",
      T: otr,
      repeated: !0
    }, {
      no: 10,
      name: "reserved_name",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    let etr = rtr;
    const ntr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    ntr.runtime = Q7t, ntr.typeName = "google.protobuf.DescriptorProto.ExtensionRange", ntr.fields = Q7t.util.newFieldList(() => [{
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
      T: utr,
      opt: !0
    }]);
    let str = ntr;
    const itr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    itr.runtime = Q7t, itr.typeName = "google.protobuf.DescriptorProto.ReservedRange", itr.fields = Q7t.util.newFieldList(() => [{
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
    let otr = itr;
    const atr = class t extends P6t {
      constructor(t) {
        super(), this.uninterpretedOption = [], this.declaration = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    atr.runtime = Q7t, atr.typeName = "google.protobuf.ExtensionRangeOptions", atr.fields = Q7t.util.newFieldList(() => [{
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: rrr,
      repeated: !0
    }, {
      no: 2,
      name: "declaration",
      kind: "message",
      T: mtr,
      repeated: !0
    }, {
      no: 50,
      name: "features",
      kind: "message",
      T: irr,
      opt: !0
    }, {
      no: 3,
      name: "verification",
      kind: "enum",
      T: Q7t.getEnumType(ctr),
      opt: !0,
      default: 1
    }]);
    let utr = atr;
    var ctr = (t => (t[t.DECLARATION = 0] = "DECLARATION", t[t.UNVERIFIED = 1] = "UNVERIFIED", t))(ctr || {});
    Q7t.util.setEnumType(ctr, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
      no: 0,
      name: "DECLARATION"
    }, {
      no: 1,
      name: "UNVERIFIED"
    }]);
    const ltr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    ltr.runtime = Q7t, ltr.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", ltr.fields = Q7t.util.newFieldList(() => [{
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
    let mtr = ltr;
    const dtr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    dtr.runtime = Q7t, dtr.typeName = "google.protobuf.FieldDescriptorProto", dtr.fields = Q7t.util.newFieldList(() => [{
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
      T: Q7t.getEnumType(htr),
      opt: !0
    }, {
      no: 5,
      name: "type",
      kind: "enum",
      T: Q7t.getEnumType(ptr),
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
      T: Utr,
      opt: !0
    }, {
      no: 17,
      name: "proto3_optional",
      kind: "scalar",
      T: 8,
      opt: !0
    }]);
    let ftr = dtr;
    var ptr = (t => (t[t.DOUBLE = 1] = "DOUBLE", t[t.FLOAT = 2] = "FLOAT", t[t.INT64 = 3] = "INT64", t[t.UINT64 = 4] = "UINT64", t[t.INT32 = 5] = "INT32", t[t.FIXED64 = 6] = "FIXED64", t[t.FIXED32 = 7] = "FIXED32", t[t.BOOL = 8] = "BOOL", t[t.STRING = 9] = "STRING", t[t.GROUP = 10] = "GROUP", t[t.MESSAGE = 11] = "MESSAGE", t[t.BYTES = 12] = "BYTES", t[t.UINT32 = 13] = "UINT32", t[t.ENUM = 14] = "ENUM", t[t.SFIXED32 = 15] = "SFIXED32", t[t.SFIXED64 = 16] = "SFIXED64", t[t.SINT32 = 17] = "SINT32", t[t.SINT64 = 18] = "SINT64", t))(ptr || {});
    Q7t.util.setEnumType(ptr, "google.protobuf.FieldDescriptorProto.Type", [{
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
    var htr = (t => (t[t.OPTIONAL = 1] = "OPTIONAL", t[t.REPEATED = 3] = "REPEATED", t[t.REQUIRED = 2] = "REQUIRED", t))(htr || {});
    Q7t.util.setEnumType(htr, "google.protobuf.FieldDescriptorProto.Label", [{
      no: 1,
      name: "LABEL_OPTIONAL"
    }, {
      no: 3,
      name: "LABEL_REPEATED"
    }, {
      no: 2,
      name: "LABEL_REQUIRED"
    }]);
    const gtr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    gtr.runtime = Q7t, gtr.typeName = "google.protobuf.OneofDescriptorProto", gtr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "options",
      kind: "message",
      T: ztr,
      opt: !0
    }]);
    let _tr = gtr;
    const ytr = class t extends P6t {
      constructor(t) {
        super(), this.value = [], this.reservedRange = [], this.reservedName = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    ytr.runtime = Q7t, ytr.typeName = "google.protobuf.EnumDescriptorProto", ytr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "value",
      kind: "message",
      T: qtr,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: jtr,
      opt: !0
    }, {
      no: 4,
      name: "reserved_range",
      kind: "message",
      T: Str,
      repeated: !0
    }, {
      no: 5,
      name: "reserved_name",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    let wtr = ytr;
    const Jtr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Jtr.runtime = Q7t, Jtr.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", Jtr.fields = Q7t.util.newFieldList(() => [{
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
    let Str = Jtr;
    const Btr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Btr.runtime = Q7t, Btr.typeName = "google.protobuf.EnumValueDescriptorProto", Btr.fields = Q7t.util.newFieldList(() => [{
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
      T: Htr,
      opt: !0
    }]);
    let qtr = Btr;
    const btr = class t extends P6t {
      constructor(t) {
        super(), this.method = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    btr.runtime = Q7t, btr.typeName = "google.protobuf.ServiceDescriptorProto", btr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "method",
      kind: "message",
      T: Ptr,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: Qtr,
      opt: !0
    }]);
    let vtr = btr;
    const ktr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    ktr.runtime = Q7t, ktr.typeName = "google.protobuf.MethodDescriptorProto", ktr.fields = Q7t.util.newFieldList(() => [{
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
      T: Xtr,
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
    let Ptr = ktr;
    const Itr = class t extends P6t {
      constructor(t) {
        super(), this.uninterpretedOption = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };