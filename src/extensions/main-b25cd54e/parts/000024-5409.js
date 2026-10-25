5409(e, a, n) {
      a.filterUnknownFields = a.createExtensionContainer = a.makeExtension = void 0;
      const s = n(4498);
      a.makeExtension = function (e, a, n, s) {
        let o;
        return {
          typeName: a,
          extendee: n,
          get field() {
            if (!o) {
              const n = "function" == typeof s ? s() : s;
              n.name = a.split(".").pop(), n.jsonName = `[${a}]`, o = e.util.newFieldList([n]).list()[0];
            }
            return o;
          },
          runtime: e
        };
      }, a.createExtensionContainer = function (e) {
        const a = e.field.localName,
          n = Object.create(null);
        return n[a] = function (e) {
          const a = e.field;
          if (a.repeated) return [];
          if (void 0 !== a.default) return a.default;
          switch (a.kind) {
            case "enum":
              return a.T.values[0].no;
            case "scalar":
              return (0, s.scalarZeroValue)(a.T, a.L);
            case "message":
              const e = a.T,
                n = new e();
              return e.fieldWrapper ? e.fieldWrapper.unwrapField(n) : n;
            case "map":
              throw "map fields are not allowed to be extensions";
          }
        }(e), [n, () => n[a]];
      }, a.filterUnknownFields = function (e, a) {
        if (!a.repeated && ("enum" == a.kind || "scalar" == a.kind)) {
          for (let n = e.length - 1; n >= 0; --n) if (e[n].no == a.no) return [e[n]];
          return [];
        }
        return e.filter(e => e.no === a.no);
      };
    },
    7744(e, a, n) {
      a.createFeatureResolver = void 0;
      const s = n(8939),
        o = n(6625);
      a.createFeatureResolver = function (e, a, n) {
        var r;
        const t = null != a ? a : (i = n, s.FeatureSetDefaults.fromBinary(o.protoBase64.dec("ChMY5gciACoMCAEQAhgCIAMoATACChMY5wciACoMCAIQARgBIAIoATABChMY6AciDAgBEAEYASACKAEwASoAIOYHKOgH"), i));
        var i;
        const m = t.minimumEdition,
          l = t.maximumEdition;
        if (void 0 === m || void 0 === l || t.defaults.some(e => void 0 === e.edition)) throw new Error("Invalid FeatureSetDefaults");
        if (e < m) throw new Error(`Edition ${s.Edition[e]} is earlier than the minimum supported edition ${s.Edition[m]}`);
        if (l < e) throw new Error(`Edition ${s.Edition[e]} is later than the maximum supported edition ${s.Edition[l]}`);
        let d;
        for (const a of t.defaults) {
          const n = null !== (r = a.edition) && void 0 !== r ? r : 0;
          if (n > e) continue;
          if (void 0 !== d && d.e > n) continue;
          let o;
          a.fixedFeatures && a.overridableFeatures ? (o = a.fixedFeatures, o.fromBinary(a.overridableFeatures.toBinary())) : o = a.fixedFeatures ? a.fixedFeatures : a.overridableFeatures ? a.overridableFeatures : new s.FeatureSet(), d = {
            e: n,
            f: o
          };
        }
        if (void 0 === d) throw new Error(`No valid default found for edition ${s.Edition[e]}`);
        const c = d.f.toBinary(n);
        return (...a) => {
          const o = s.FeatureSet.fromBinary(c, n);
          for (const e of a) void 0 !== e && o.fromBinary(e.toBinary(n), n);
          if (!function (e) {
            for (const a of s.FeatureSet.fields.list()) {
              const n = e[a.localName];
              if (void 0 === n) return !1;
              if ("enum" == a.kind && 0 === n) return !1;
            }
            return !0;
          }(o)) throw new Error(`Invalid FeatureSet for edition ${s.Edition[e]}`);
          return o;
        };
      };
    },
    4708(e, a) {
      a.InternalFieldList = void 0;
      a.InternalFieldList = class {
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
      };
    },
    4893(e, a, n) {
      a.normalizeFieldInfos = void 0;
      const s = n(3255),
        o = n(2883),
        r = n(4411);
      a.normalizeFieldInfos = function (e, a) {
        var n, t, i, m, l, d;
        const c = [];
        let T;
        for (const p of "function" == typeof e ? e() : e) {
          const e = p;
          if (e.localName = (0, o.localFieldName)(p.name, void 0 !== p.oneof), e.jsonName = null !== (n = p.jsonName) && void 0 !== n ? n : (0, o.fieldJsonName)(p.name), e.repeated = null !== (t = p.repeated) && void 0 !== t && t, "scalar" == p.kind && (e.L = null !== (i = p.L) && void 0 !== i ? i : r.LongType.BIGINT), e.delimited = null !== (m = p.delimited) && void 0 !== m && m, e.req = null !== (l = p.req) && void 0 !== l && l, e.opt = null !== (d = p.opt) && void 0 !== d && d, void 0 === p.packed && (e.packed = !!a && ("enum" == p.kind || "scalar" == p.kind && p.T != r.ScalarType.BYTES && p.T != r.ScalarType.STRING)), void 0 !== p.oneof) {
            const a = "string" == typeof p.oneof ? p.oneof : p.oneof.name;
            T && T.name == a || (T = new s.InternalOneofInfo(a)), e.oneof = T, T.addField(e);
          }
          c.push(e);
        }
        return c;
      };
    },
    3721(e, a, n) {
      a.getUnwrappedFieldType = a.wrapField = void 0;
      const s = n(4411),
        o = n(3457);
      a.wrapField = function (e, a) {
        return (0, o.isMessage)(a) || !e.fieldWrapper ? a : e.fieldWrapper.wrapField(a);
      }, a.getUnwrappedFieldType = function (e) {
        if ("message" === e.fieldKind && !e.repeated && null == e.oneof) return r[e.message.typeName];
      };
      const r = {
        "google.protobuf.DoubleValue": s.ScalarType.DOUBLE,
        "google.protobuf.FloatValue": s.ScalarType.FLOAT,
        "google.protobuf.Int64Value": s.ScalarType.INT64,
        "google.protobuf.UInt64Value": s.ScalarType.UINT64,
        "google.protobuf.Int32Value": s.ScalarType.INT32,
        "google.protobuf.UInt32Value": s.ScalarType.UINT32,
        "google.protobuf.BoolValue": s.ScalarType.BOOL,
        "google.protobuf.StringValue": s.ScalarType.STRING,
        "google.protobuf.BytesValue": s.ScalarType.BYTES
      };
    },
    3255(e, a, n) {
      a.InternalOneofInfo = void 0;
      const s = n(2883),
        o = n(3401);
      a.InternalOneofInfo = class {
        constructor(e) {
          this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = (0, s.localOneofName)(e);
        }
        addField(e) {
          (0, o.assert)(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
        }
        findField(e) {
          if (!this._lookup) {
            this._lookup = Object.create(null);
            for (let e = 0; e < this.fields.length; e++) this._lookup[this.fields[e].localName] = this.fields[e];
          }
          return this._lookup[e];
        }
      };
    },
    929(e, a, n) {
      a.makeJsonFormat = void 0;
      const s = n(3401),
        o = n(7727),
        r = n(6625),
        t = n(5409),
        i = n(2212),
        m = n(554),
        l = n(3721),
        d = n(4498),
        c = n(4498),
        T = n(4411),
        p = n(3457),
        _ = {
          ignoreUnknownFields: !1
        },
        k = {
          emitDefaultValues: !1,
          enumAsInteger: !1,
          useProtoFieldName: !1,
          prettySpaces: 0
        };
      function u(e) {
        return e ? Object.assign(Object.assign({}, _), e) : _;
      }
      function g(e) {
        return e ? Object.assign(Object.assign({}, k), e) : k;
      }
      const E = Symbol(),
        v = Symbol();
      function y(e) {
        if (null === e) return "null";
        switch (typeof e) {
          case "object":
            return Array.isArray(e) ? "array" : "object";
          case "string":
            return e.length > 100 ? "string" : `"${e.split('"').join('\\"')}"`;
          default:
            return String(e);
        }
      }
      function S(e, a, n, o, r) {
        let t = n.localName;
        if (n.repeated) {
          if ((0, s.assert)("map" != n.kind), null === a) return;
          if (!Array.isArray(a)) throw new Error(`cannot decode field ${r.typeName}.${n.name} from JSON: ${y(a)}`);
          const i = e[t];
          for (const e of a) {
            if (null === e) throw new Error(`cannot decode field ${r.typeName}.${n.name} from JSON: ${y(e)}`);
            switch (n.kind) {
              case "message":
                i.push(n.T.fromJson(e, o));
                break;
              case "enum":
                const a = N(n.T, e, o.ignoreUnknownFields, !0);
                a !== v && i.push(a);
                break;
              case "scalar":
                try {
                  i.push(I(n.T, e, n.L, !0));
                } catch (a) {
                  let s = `cannot decode field ${r.typeName}.${n.name} from JSON: ${y(e)}`;
                  throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
                }
            }
          }
        } else if ("map" == n.kind) {
          if (null === a) return;
          if ("object" != typeof a || Array.isArray(a)) throw new Error(`cannot decode field ${r.typeName}.${n.name} from JSON: ${y(a)}`);
          const s = e[t];
          for (const [e, t] of Object.entries(a)) {
            if (null === t) throw new Error(`cannot decode field ${r.typeName}.${n.name} from JSON: map value null`);
            let i;
            try {
              i = R(n.K, e);
            } catch (e) {
              let s = `cannot decode map key for field ${r.typeName}.${n.name} from JSON: ${y(a)}`;
              throw e instanceof Error && e.message.length > 0 && (s += `: ${e.message}`), new Error(s);
            }
            switch (n.V.kind) {
              case "message":
                s[i] = n.V.T.fromJson(t, o);
                break;
              case "enum":
                const e = N(n.V.T, t, o.ignoreUnknownFields, !0);
                e !== v && (s[i] = e);
                break;
              case "scalar":
                try {
                  s[i] = I(n.V.T, t, T.LongType.BIGINT, !0);
                } catch (e) {
                  let s = `cannot decode map value for field ${r.typeName}.${n.name} from JSON: ${y(a)}`;
                  throw e instanceof Error && e.message.length > 0 && (s += `: ${e.message}`), new Error(s);
                }
            }
          }
        } else switch (n.oneof && (e = e[n.oneof.localName] = {
          case: t
        }, t = "value"), n.kind) {
          case "message":
            const s = n.T;
            if (null === a && "google.protobuf.Value" != s.typeName) return;
            let i = e[t];
            (0, p.isMessage)(i) ? i.fromJson(a, o) : (e[t] = i = s.fromJson(a, o), s.fieldWrapper && !n.oneof && (e[t] = s.fieldWrapper.unwrapField(i)));
            break;
          case "enum":
            const l = N(n.T, a, o.ignoreUnknownFields, !1);
            switch (l) {
              case E:
                (0, m.clearField)(n, e);
                break;
              case v:
                break;
              default:
                e[t] = l;
            }
            break;
          case "scalar":
            try {
              const s = I(n.T, a, n.L, !1);
              if (s === E) (0, m.clearField)(n, e);else e[t] = s;
            } catch (e) {
              let s = `cannot decode field ${r.typeName}.${n.name} from JSON: ${y(a)}`;
              throw e instanceof Error && e.message.length > 0 && (s += `: ${e.message}`), new Error(s);
            }
        }
      }
      function R(e, a) {
        if (e === T.ScalarType.BOOL) switch (a) {
          case "true":
            a = !0;
            break;
          case "false":
            a = !1;
        }
        return I(e, a, T.LongType.BIGINT, !0).toString();
      }
      function I(e, a, n, t) {
        if (null === a) return t ? (0, d.scalarZeroValue)(e, n) : E;
        switch (e) {
          case T.ScalarType.DOUBLE:
          case T.ScalarType.FLOAT:
            if ("NaN" === a) return Number.NaN;
            if ("Infinity" === a) return Number.POSITIVE_INFINITY;
            if ("-Infinity" === a) return Number.NEGATIVE_INFINITY;
            if ("" === a) break;
            if ("string" == typeof a && a.trim().length !== a.length) break;
            if ("string" != typeof a && "number" != typeof a) break;
            const t = Number(a);
            if (Number.isNaN(t)) break;
            if (!Number.isFinite(t)) break;
            return e == T.ScalarType.FLOAT && (0, s.assertFloat32)(t), t;
          case T.ScalarType.INT32:
          case T.ScalarType.FIXED32:
          case T.ScalarType.SFIXED32:
          case T.ScalarType.SINT32:
          case T.ScalarType.UINT32:
            let i;
            if ("number" == typeof a ? i = a : "string" == typeof a && a.length > 0 && a.trim().length === a.length && (i = Number(a)), void 0 === i) break;
            return e == T.ScalarType.UINT32 || e == T.ScalarType.FIXED32 ? (0, s.assertUInt32)(i) : (0, s.assertInt32)(i), i;
          case T.ScalarType.INT64:
          case T.ScalarType.SFIXED64:
          case T.ScalarType.SINT64:
            if ("number" != typeof a && "string" != typeof a) break;
            const m = o.protoInt64.parse(a);
            return n ? m.toString() : m;
          case T.ScalarType.FIXED64:
          case T.ScalarType.UINT64:
            if ("number" != typeof a && "string" != typeof a) break;
            const l = o.protoInt64.uParse(a);
            return n ? l.toString() : l;
          case T.ScalarType.BOOL:
            if ("boolean" != typeof a) break;
            return a;
          case T.ScalarType.STRING:
            if ("string" != typeof a) break;
            try {
              encodeURIComponent(a);
            } catch (e) {
              throw new Error("invalid UTF8");
            }
            return a;
          case T.ScalarType.BYTES:
            if ("" === a) return new Uint8Array(0);
            if ("string" != typeof a) break;
            return r.protoBase64.dec(a);
        }
        throw new Error();
      }
      function N(e, a, n, s) {
        if (null === a) return "google.protobuf.NullValue" == e.typeName ? 0 : s ? e.values[0].no : E;
        switch (typeof a) {
          case "number":
            if (Number.isInteger(a)) return a;
            break;
          case "string":
            const s = e.findName(a);
            if (void 0 !== s) return s.no;
            if (n) return v;
        }
        throw new Error(`cannot decode enum ${e.typeName} from JSON: ${y(a)}`);
      }
      function f(e) {
        return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
      }
      function O(e, a, n) {
        if ("map" == e.kind) {
          (0, s.assert)("object" == typeof a && null != a);
          const o = {},
            r = Object.entries(a);
          switch (e.V.kind) {
            case "scalar":
              for (const [a, n] of r) o[a.toString()] = A(e.V.T, n);
              break;
            case "message":
              for (const [e, a] of r) o[e.toString()] = a.toJson(n);
              break;
            case "enum":
              const a = e.V.T;
              for (const [e, s] of r) o[e.toString()] = h(a, s, n.enumAsInteger);
          }
          return n.emitDefaultValues || r.length > 0 ? o : void 0;
        }
        if (e.repeated) {
          (0, s.assert)(Array.isArray(a));
          const o = [];
          switch (e.kind) {
            case "scalar":
              for (let n = 0; n < a.length; n++) o.push(A(e.T, a[n]));
              break;
            case "enum":
              for (let s = 0; s < a.length; s++) o.push(h(e.T, a[s], n.enumAsInteger));
              break;
            case "message":
              for (let e = 0; e < a.length; e++) o.push(a[e].toJson(n));
          }
          return n.emitDefaultValues || o.length > 0 ? o : void 0;
        }
        switch (e.kind) {
          case "scalar":
            return A(e.T, a);
          case "enum":
            return h(e.T, a, n.enumAsInteger);
          case "message":
            return (0, l.wrapField)(e.T, a).toJson(n);
        }
      }
      function h(e, a, n) {
        var o;
        if ((0, s.assert)("number" == typeof a), "google.protobuf.NullValue" == e.typeName) return null;
        if (n) return a;
        const r = e.findNumber(a);
        return null !== (o = null == r ? void 0 : r.name) && void 0 !== o ? o : a;
      }
      function A(e, a) {
        switch (e) {
          case T.ScalarType.INT32:
          case T.ScalarType.SFIXED32:
          case T.ScalarType.SINT32:
          case T.ScalarType.FIXED32:
          case T.ScalarType.UINT32:
            return (0, s.assert)("number" == typeof a), a;
          case T.ScalarType.FLOAT:
          case T.ScalarType.DOUBLE:
            return (0, s.assert)("number" == typeof a), Number.isNaN(a) ? "NaN" : a === Number.POSITIVE_INFINITY ? "Infinity" : a === Number.NEGATIVE_INFINITY ? "-Infinity" : a;
          case T.ScalarType.STRING:
            return (0, s.assert)("string" == typeof a), a;
          case T.ScalarType.BOOL:
            return (0, s.assert)("boolean" == typeof a), a;
          case T.ScalarType.UINT64:
          case T.ScalarType.FIXED64:
          case T.ScalarType.INT64:
          case T.ScalarType.SFIXED64:
          case T.ScalarType.SINT64:
            return (0, s.assert)("bigint" == typeof a || "string" == typeof a || "number" == typeof a), a.toString();
          case T.ScalarType.BYTES:
            return (0, s.assert)(a instanceof Uint8Array), r.protoBase64.enc(a);
        }
      }
      a.makeJsonFormat = function () {
        return {
          makeReadOptions: u,
          makeWriteOptions: g,
          readMessage(e, a, n, s) {
            if (null == a || Array.isArray(a) || "object" != typeof a) throw new Error(`cannot decode message ${e.typeName} from JSON: ${y(a)}`);
            s = null != s ? s : new e();
            const o = new Map(),
              r = n.typeRegistry;
            for (const [m, l] of Object.entries(a)) {
              const a = e.fields.findJsonName(m);
              if (a) {
                if (a.oneof) {
                  if (null === l && "scalar" == a.kind) continue;
                  const n = o.get(a.oneof);
                  if (void 0 !== n) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${a.oneof.name}" present: "${n}", "${m}"`);
                  o.set(a.oneof, m);
                }
                S(s, l, a, n, e);
              } else {
                let a = !1;
                if ((null == r ? void 0 : r.findExtension) && m.startsWith("[") && m.endsWith("]")) {
                  const o = r.findExtension(m.substring(1, m.length - 1));
                  if (o && o.extendee.typeName == e.typeName) {
                    a = !0;
                    const [e, r] = (0, t.createExtensionContainer)(o);
                    S(e, l, o.field, n, o), (0, i.setExtension)(s, o, r(), n);
                  }
                }
                if (!a && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${m}" is unknown`);
              }
            }
            return s;
          },
          writeMessage(e, a) {
            const n = e.getType(),
              s = {};
            let o;
            try {
              for (o of n.fields.byNumber()) {
                if (!(0, m.isFieldSet)(o, e)) {
                  if (o.req) throw "required field not set";
                  if (!a.emitDefaultValues) continue;
                  if (!f(o)) continue;
                }
                const n = O(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], a);
                void 0 !== n && (s[a.useProtoFieldName ? o.name : o.jsonName] = n);
              }
              const r = a.typeRegistry;
              if (null == r ? void 0 : r.findExtensionFor) for (const o of n.runtime.bin.listUnknownFields(e)) {
                const t = r.findExtensionFor(n.typeName, o.no);
                if (t && (0, i.hasExtension)(e, t)) {
                  const n = (0, i.getExtension)(e, t, a),
                    o = O(t.field, n, a);
                  void 0 !== o && (s[t.field.jsonName] = o);
                }
              }
            } catch (e) {
              const a = o ? `cannot encode field ${n.typeName}.${o.name} to JSON` : `cannot encode message ${n.typeName} to JSON`,
                s = e instanceof Error ? e.message : String(e);
              throw new Error(a + (s.length > 0 ? `: ${s}` : ""));
            }
            return s;
          },
          readScalar: (e, a, n) => I(e, a, null != n ? n : T.LongType.BIGINT, !0),
          writeScalar(e, a, n) {
            if (void 0 !== a) return n || (0, c.isScalarZeroValue)(e, a) ? A(e, a) : void 0;
          },
          debug: y
        };
      };
    },
    7306(e, a, n) {
      a.makeMessageType = void 0;
      const s = n(9228);
      a.makeMessageType = function (e, a, n, o) {
        var r;
        const t = null !== (r = null == o ? void 0 : o.localName) && void 0 !== r ? r : a.substring(a.lastIndexOf(".") + 1),
          i = {
            [t]: function (a) {
              e.util.initFields(this), e.util.initPartial(a, this);
            }
          }[t];
        return Object.setPrototypeOf(i.prototype, new s.Message()), Object.assign(i, {
          runtime: e,
          typeName: a,
          fields: e.util.newFieldList(n),
          fromBinary: (e, a) => new i().fromBinary(e, a),
          fromJson: (e, a) => new i().fromJson(e, a),
          fromJsonString: (e, a) => new i().fromJsonString(e, a),
          equals: (a, n) => e.util.equals(i, a, n)
        }), i;
      };
    },
    2883(e, a) {
      function n(e, n) {
        const s = o(e);
        return n ? s : (0, a.safeObjectProperty)(l(s));
      }
      function s(e) {
        return n(e, !1);
      }
      function o(e) {
        let a = !1;
        const n = [];
        for (let s = 0; s < e.length; s++) {
          let o = e.charAt(s);
          switch (o) {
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
              n.push(o), a = !1;
              break;
            default:
              a && (a = !1, o = o.toUpperCase()), n.push(o);
          }
        }
        return n.join("");
      }
      a.safeIdentifier = a.safeObjectProperty = a.findEnumSharedPrefix = a.fieldJsonName = a.localOneofName = a.localFieldName = a.localName = void 0, a.localName = function (e) {
        switch (e.kind) {
          case "field":
            return n(e.name, void 0 !== e.oneof);
          case "oneof":
            return s(e.name);
          case "enum":
          case "message":
          case "service":
          case "extension":
            {
              const n = e.file.proto.package,
                s = void 0 === n ? 0 : n.length + 1,
                o = e.typeName.substring(s).replace(/\./g, "_");
              return (0, a.safeObjectProperty)((0, a.safeIdentifier)(o));
            }
          case "enum_value":
            {
              let n = e.name;
              const s = e.parent.sharedPrefix;
              return void 0 !== s && (n = n.substring(s.length)), (0, a.safeObjectProperty)(n);
            }
          case "rpc":
            {
              let n = e.name;
              return 0 == n.length ? n : (n = n[0].toLowerCase() + n.substring(1), (0, a.safeObjectProperty)(n));
            }
        }
      }, a.localFieldName = n, a.localOneofName = s, a.fieldJsonName = o, a.findEnumSharedPrefix = function (e, a) {
        const n = ((s = e).substring(0, 1) + s.substring(1).replace(/[A-Z]/g, e => "_" + e)).toLowerCase() + "_";
        var s;
        for (const e of a) {
          if (!e.toLowerCase().startsWith(n)) return;
          const a = e.substring(n.length);
          if (0 == a.length) return;
          if (/^\d/.test(a)) return;
        }
        return n;
      };
      const r = new Set(["break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "false", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "null", "return", "super", "switch", "this", "throw", "true", "try", "typeof", "var", "void", "while", "with", "yield", "enum", "implements", "interface", "let", "package", "private", "protected", "public", "static", "Object", "bigint", "number", "boolean", "string", "object", "globalThis", "Uint8Array", "Partial"]),
        t = new Set(["constructor", "toString", "toJSON", "valueOf"]),
        i = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
        m = e => `${e}$`,
        l = e => i.has(e) ? m(e) : e;
      a.safeObjectProperty = e => t.has(e) ? m(e) : e;
      a.safeIdentifier = e => r.has(e) ? m(e) : e;
    },
    8008(e, a, n) {
      a.makeProtoRuntime = void 0;
      const s = n(3586),
        o = n(7306),
        r = n(5409),
        t = n(929),
        i = n(4052),
        m = n(9673);
      a.makeProtoRuntime = function (e, a, n) {
        return {
          syntax: e,
          json: (0, t.makeJsonFormat)(),
          bin: (0, i.makeBinaryFormat)(),
          util: Object.assign(Object.assign({}, (0, m.makeUtilCommon)()), {
            newFieldList: a,
            initFields: n
          }),
          makeMessageType(e, a, n) {
            return (0, o.makeMessageType)(this, e, a, n);
          },
          makeEnum: s.makeEnum,
          makeEnumType: s.makeEnumType,
          getEnumType: s.getEnumType,
          makeExtension(e, a, n) {
            return (0, r.makeExtension)(this, e, a, n);
          }
        };
      };
    },
    554(e, a, n) {
      a.clearField = a.isFieldSet = void 0;
      const s = n(4498);
      a.isFieldSet = function (e, a) {
        const n = e.localName;
        if (e.repeated) return a[n].length > 0;
        if (e.oneof) return a[e.oneof.localName].case === n;
        switch (e.kind) {
          case "enum":
          case "scalar":
            return e.opt || e.req ? void 0 !== a[n] : "enum" == e.kind ? a[n] !== e.T.values[0].no : !(0, s.isScalarZeroValue)(e.T, a[n]);
          case "message":
            return void 0 !== a[n];
          case "map":
            return Object.keys(a[n]).length > 0;
        }
      }, a.clearField = function (e, a) {
        const n = e.localName,
          o = !e.opt && !e.req;
        if (e.repeated) a[n] = [];else if (e.oneof) a[e.oneof.localName] = {
          case: void 0
        };else switch (e.kind) {
          case "map":
            a[n] = {};
            break;
          case "enum":
            a[n] = o ? e.T.values[0].no : void 0;
            break;
          case "scalar":
            a[n] = o ? (0, s.scalarZeroValue)(e.T, e.L) : void 0;
            break;
          case "message":
            a[n] = void 0;
        }
      };
    },
    9125(e, a, n) {
      a.reifyWkt = void 0;
      const s = n(4411);
      a.reifyWkt = function (e) {
        switch (e.typeName) {
          case "google.protobuf.Any":
            {
              const a = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.STRING),
                n = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.BYTES);
              if (a && n) return {
                typeName: e.typeName,
                typeUrl: a,
                value: n
              };
              break;
            }
          case "google.protobuf.Timestamp":
            {
              const a = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.INT64),
                n = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.INT32);
              if (a && n) return {
                typeName: e.typeName,
                seconds: a,
                nanos: n
              };
              break;
            }
          case "google.protobuf.Duration":
            {
              const a = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.INT64),
                n = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.INT32);
              if (a && n) return {
                typeName: e.typeName,
                seconds: a,
                nanos: n
              };
              break;
            }
          case "google.protobuf.Struct":
            {
              const a = e.fields.find(e => 1 == e.number && !e.repeated);
              if ("map" !== (null == a ? void 0 : a.fieldKind) || "message" !== a.mapValue.kind || "google.protobuf.Value" !== a.mapValue.message.typeName) break;
              return {
                typeName: e.typeName,
                fields: a
              };
            }
          case "google.protobuf.Value":
            {
              const a = e.oneofs.find(e => "kind" === e.name),
                n = e.fields.find(e => 1 == e.number && e.oneof === a);
              if ("enum" !== (null == n ? void 0 : n.fieldKind) || "google.protobuf.NullValue" !== n.enum.typeName) return;
              const o = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.DOUBLE && e.oneof === a),
                r = e.fields.find(e => 3 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.STRING && e.oneof === a),
                t = e.fields.find(e => 4 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.BOOL && e.oneof === a),
                i = e.fields.find(e => 5 == e.number && e.oneof === a);
              if ("message" !== (null == i ? void 0 : i.fieldKind) || "google.protobuf.Struct" !== i.message.typeName) return;
              const m = e.fields.find(e => 6 == e.number && e.oneof === a);
              if ("message" !== (null == m ? void 0 : m.fieldKind) || "google.protobuf.ListValue" !== m.message.typeName) return;
              if (a && o && r && t) return {
                typeName: e.typeName,
                kind: a,
                nullValue: n,
                numberValue: o,
                stringValue: r,
                boolValue: t,
                structValue: i,
                listValue: m
              };
              break;
            }
          case "google.protobuf.ListValue":
            {
              const a = e.fields.find(e => 1 == e.number && e.repeated);
              if ("message" != (null == a ? void 0 : a.fieldKind) || "google.protobuf.Value" !== a.message.typeName) break;
              return {
                typeName: e.typeName,
                values: a
              };
            }
          case "google.protobuf.FieldMask":
            {
              const a = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.STRING && e.repeated);
              if (a) return {
                typeName: e.typeName,
                paths: a
              };
              break;
            }
          case "google.protobuf.DoubleValue":
          case "google.protobuf.FloatValue":
          case "google.protobuf.Int64Value":
          case "google.protobuf.UInt64Value":
          case "google.protobuf.Int32Value":
          case "google.protobuf.UInt32Value":
          case "google.protobuf.BoolValue":
          case "google.protobuf.StringValue":
          case "google.protobuf.BytesValue":
            {
              const a = e.fields.find(e => 1 == e.number && "value" == e.name);
              if (!a) break;
              if ("scalar" !== a.fieldKind) break;
              return {
                typeName: e.typeName,
                value: a
              };
            }
        }
      };
    },
    4498(e, a, n) {
      a.isScalarZeroValue = a.scalarZeroValue = a.scalarEquals = void 0;
      const s = n(7727),
        o = n(4411);
      a.scalarEquals = function (e, a, n) {
        if (a === n) return !0;
        if (e == o.ScalarType.BYTES) {
          if (!(a instanceof Uint8Array && n instanceof Uint8Array)) return !1;
          if (a.length !== n.length) return !1;
          for (let e = 0; e < a.length; e++) if (a[e] !== n[e]) return !1;
          return !0;
        }
        switch (e) {
          case o.ScalarType.UINT64:
          case o.ScalarType.FIXED64:
          case o.ScalarType.INT64:
          case o.ScalarType.SFIXED64:
          case o.ScalarType.SINT64:
            return a == n;
        }
        return !1;
      }, a.scalarZeroValue = function (e, a) {
        switch (e) {
          case o.ScalarType.BOOL:
            return !1;
          case o.ScalarType.UINT64:
          case o.ScalarType.FIXED64:
          case o.ScalarType.INT64:
          case o.ScalarType.SFIXED64:
          case o.ScalarType.SINT64:
            return 0 == a ? s.protoInt64.zero : "0";
          case o.ScalarType.DOUBLE:
          case o.ScalarType.FLOAT:
            return 0;
          case o.ScalarType.BYTES:
            return new Uint8Array(0);
          case o.ScalarType.STRING:
            return "";
          default:
            return 0;
        }
      }, a.isScalarZeroValue = function (e, a) {
        switch (e) {
          case o.ScalarType.BOOL:
            return !1 === a;
          case o.ScalarType.STRING:
            return "" === a;
          case o.ScalarType.BYTES:
            return a instanceof Uint8Array && !a.byteLength;
          default:
            return 0 == a;
        }
      };
    }