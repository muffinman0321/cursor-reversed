409(e, a, n) {
      a.filterUnknownFields = a.createExtensionContainer = a.makeExtension = void 0;
      const o = n(498);
      a.makeExtension = function (e, a, n, o) {
        let s;
        return {
          typeName: a,
          extendee: n,
          get field() {
            if (!s) {
              const n = "function" == typeof o ? o() : o;
              n.name = a.split(".").pop(), n.jsonName = `[${a}]`, s = e.util.newFieldList([n]).list()[0];
            }
            return s;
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
              return (0, o.scalarZeroValue)(a.T, a.L);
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
    744(e, a, n) {
      a.createFeatureResolver = void 0;
      const o = n(939),
        s = n(625);
      a.createFeatureResolver = function (e, a, n) {
        var t;
        const r = null != a ? a : (i = n, o.FeatureSetDefaults.fromBinary(s.protoBase64.dec("ChMY5gciACoMCAEQAhgCIAMoATACChMY5wciACoMCAIQARgBIAIoATABChMY6AciDAgBEAEYASACKAEwASoAIOYHKOgH"), i));
        var i;
        const m = r.minimumEdition,
          l = r.maximumEdition;
        if (void 0 === m || void 0 === l || r.defaults.some(e => void 0 === e.edition)) throw new Error("Invalid FeatureSetDefaults");
        if (e < m) throw new Error(`Edition ${o.Edition[e]} is earlier than the minimum supported edition ${o.Edition[m]}`);
        if (l < e) throw new Error(`Edition ${o.Edition[e]} is later than the maximum supported edition ${o.Edition[l]}`);
        let d;
        for (const a of r.defaults) {
          const n = null !== (t = a.edition) && void 0 !== t ? t : 0;
          if (n > e) continue;
          if (void 0 !== d && d.e > n) continue;
          let s;
          a.fixedFeatures && a.overridableFeatures ? (s = a.fixedFeatures, s.fromBinary(a.overridableFeatures.toBinary())) : s = a.fixedFeatures ? a.fixedFeatures : a.overridableFeatures ? a.overridableFeatures : new o.FeatureSet(), d = {
            e: n,
            f: s
          };
        }
        if (void 0 === d) throw new Error(`No valid default found for edition ${o.Edition[e]}`);
        const c = d.f.toBinary(n);
        return (...a) => {
          const s = o.FeatureSet.fromBinary(c, n);
          for (const e of a) void 0 !== e && s.fromBinary(e.toBinary(n), n);
          if (!function (e) {
            for (const a of o.FeatureSet.fields.list()) {
              const n = e[a.localName];
              if (void 0 === n) return !1;
              if ("enum" == a.kind && 0 === n) return !1;
            }
            return !0;
          }(s)) throw new Error(`Invalid FeatureSet for edition ${o.Edition[e]}`);
          return s;
        };
      };
    },
    708(e, a) {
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
    893(e, a, n) {
      a.normalizeFieldInfos = void 0;
      const o = n(255),
        s = n(883),
        t = n(411);
      a.normalizeFieldInfos = function (e, a) {
        var n, r, i, m, l, d;
        const c = [];
        let T;
        for (const _ of "function" == typeof e ? e() : e) {
          const e = _;
          if (e.localName = (0, s.localFieldName)(_.name, void 0 !== _.oneof), e.jsonName = null !== (n = _.jsonName) && void 0 !== n ? n : (0, s.fieldJsonName)(_.name), e.repeated = null !== (r = _.repeated) && void 0 !== r && r, "scalar" == _.kind && (e.L = null !== (i = _.L) && void 0 !== i ? i : t.LongType.BIGINT), e.delimited = null !== (m = _.delimited) && void 0 !== m && m, e.req = null !== (l = _.req) && void 0 !== l && l, e.opt = null !== (d = _.opt) && void 0 !== d && d, void 0 === _.packed && (e.packed = !!a && ("enum" == _.kind || "scalar" == _.kind && _.T != t.ScalarType.BYTES && _.T != t.ScalarType.STRING)), void 0 !== _.oneof) {
            const a = "string" == typeof _.oneof ? _.oneof : _.oneof.name;
            T && T.name == a || (T = new o.InternalOneofInfo(a)), e.oneof = T, T.addField(e);
          }
          c.push(e);
        }
        return c;
      };
    },
    721(e, a, n) {
      a.getUnwrappedFieldType = a.wrapField = void 0;
      const o = n(411),
        s = n(457);
      a.wrapField = function (e, a) {
        return (0, s.isMessage)(a) || !e.fieldWrapper ? a : e.fieldWrapper.wrapField(a);
      }, a.getUnwrappedFieldType = function (e) {
        if ("message" === e.fieldKind && !e.repeated && null == e.oneof) return t[e.message.typeName];
      };
      const t = {
        "google.protobuf.DoubleValue": o.ScalarType.DOUBLE,
        "google.protobuf.FloatValue": o.ScalarType.FLOAT,
        "google.protobuf.Int64Value": o.ScalarType.INT64,
        "google.protobuf.UInt64Value": o.ScalarType.UINT64,
        "google.protobuf.Int32Value": o.ScalarType.INT32,
        "google.protobuf.UInt32Value": o.ScalarType.UINT32,
        "google.protobuf.BoolValue": o.ScalarType.BOOL,
        "google.protobuf.StringValue": o.ScalarType.STRING,
        "google.protobuf.BytesValue": o.ScalarType.BYTES
      };
    },
    255(e, a, n) {
      a.InternalOneofInfo = void 0;
      const o = n(883),
        s = n(401);
      a.InternalOneofInfo = class {
        constructor(e) {
          this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = (0, o.localOneofName)(e);
        }
        addField(e) {
          (0, s.assert)(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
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
      const o = n(401),
        s = n(727),
        t = n(625),
        r = n(409),
        i = n(212),
        m = n(554),
        l = n(721),
        d = n(498),
        c = n(498),
        T = n(411),
        _ = n(457),
        p = {
          ignoreUnknownFields: !1
        },
        k = {
          emitDefaultValues: !1,
          enumAsInteger: !1,
          useProtoFieldName: !1,
          prettySpaces: 0
        };
      function u(e) {
        return e ? Object.assign(Object.assign({}, p), e) : p;
      }
      function g(e) {
        return e ? Object.assign(Object.assign({}, k), e) : k;
      }
      const E = Symbol(),
        v = Symbol();
      function N(e) {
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
      function f(e, a, n, s, t) {
        let r = n.localName;
        if (n.repeated) {
          if ((0, o.assert)("map" != n.kind), null === a) return;
          if (!Array.isArray(a)) throw new Error(`cannot decode field ${t.typeName}.${n.name} from JSON: ${N(a)}`);
          const i = e[r];
          for (const e of a) {
            if (null === e) throw new Error(`cannot decode field ${t.typeName}.${n.name} from JSON: ${N(e)}`);
            switch (n.kind) {
              case "message":
                i.push(n.T.fromJson(e, s));
                break;
              case "enum":
                const a = R(n.T, e, s.ignoreUnknownFields, !0);
                a !== v && i.push(a);
                break;
              case "scalar":
                try {
                  i.push(S(n.T, e, n.L, !0));
                } catch (a) {
                  let o = `cannot decode field ${t.typeName}.${n.name} from JSON: ${N(e)}`;
                  throw a instanceof Error && a.message.length > 0 && (o += `: ${a.message}`), new Error(o);
                }
            }
          }
        } else if ("map" == n.kind) {
          if (null === a) return;
          if ("object" != typeof a || Array.isArray(a)) throw new Error(`cannot decode field ${t.typeName}.${n.name} from JSON: ${N(a)}`);
          const o = e[r];
          for (const [e, r] of Object.entries(a)) {
            if (null === r) throw new Error(`cannot decode field ${t.typeName}.${n.name} from JSON: map value null`);
            let i;
            try {
              i = y(n.K, e);
            } catch (e) {
              let o = `cannot decode map key for field ${t.typeName}.${n.name} from JSON: ${N(a)}`;
              throw e instanceof Error && e.message.length > 0 && (o += `: ${e.message}`), new Error(o);
            }
            switch (n.V.kind) {
              case "message":
                o[i] = n.V.T.fromJson(r, s);
                break;
              case "enum":
                const e = R(n.V.T, r, s.ignoreUnknownFields, !0);
                e !== v && (o[i] = e);
                break;
              case "scalar":
                try {
                  o[i] = S(n.V.T, r, T.LongType.BIGINT, !0);
                } catch (e) {
                  let o = `cannot decode map value for field ${t.typeName}.${n.name} from JSON: ${N(a)}`;
                  throw e instanceof Error && e.message.length > 0 && (o += `: ${e.message}`), new Error(o);
                }
            }
          }
        } else switch (n.oneof && (e = e[n.oneof.localName] = {
          case: r
        }, r = "value"), n.kind) {
          case "message":
            const o = n.T;
            if (null === a && "google.protobuf.Value" != o.typeName) return;
            let i = e[r];
            (0, _.isMessage)(i) ? i.fromJson(a, s) : (e[r] = i = o.fromJson(a, s), o.fieldWrapper && !n.oneof && (e[r] = o.fieldWrapper.unwrapField(i)));
            break;
          case "enum":
            const l = R(n.T, a, s.ignoreUnknownFields, !1);
            switch (l) {
              case E:
                (0, m.clearField)(n, e);
                break;
              case v:
                break;
              default:
                e[r] = l;
            }
            break;
          case "scalar":
            try {
              const o = S(n.T, a, n.L, !1);
              if (o === E) (0, m.clearField)(n, e);else e[r] = o;
            } catch (e) {
              let o = `cannot decode field ${t.typeName}.${n.name} from JSON: ${N(a)}`;
              throw e instanceof Error && e.message.length > 0 && (o += `: ${e.message}`), new Error(o);
            }
        }
      }
      function y(e, a) {
        if (e === T.ScalarType.BOOL) switch (a) {
          case "true":
            a = !0;
            break;
          case "false":
            a = !1;
        }
        return S(e, a, T.LongType.BIGINT, !0).toString();
      }
      function S(e, a, n, r) {
        if (null === a) return r ? (0, d.scalarZeroValue)(e, n) : E;
        switch (e) {
          case T.ScalarType.DOUBLE:
          case T.ScalarType.FLOAT:
            if ("NaN" === a) return Number.NaN;
            if ("Infinity" === a) return Number.POSITIVE_INFINITY;
            if ("-Infinity" === a) return Number.NEGATIVE_INFINITY;
            if ("" === a) break;
            if ("string" == typeof a && a.trim().length !== a.length) break;
            if ("string" != typeof a && "number" != typeof a) break;
            const r = Number(a);
            if (Number.isNaN(r)) break;
            if (!Number.isFinite(r)) break;
            return e == T.ScalarType.FLOAT && (0, o.assertFloat32)(r), r;
          case T.ScalarType.INT32:
          case T.ScalarType.FIXED32:
          case T.ScalarType.SFIXED32:
          case T.ScalarType.SINT32:
          case T.ScalarType.UINT32:
            let i;
            if ("number" == typeof a ? i = a : "string" == typeof a && a.length > 0 && a.trim().length === a.length && (i = Number(a)), void 0 === i) break;
            return e == T.ScalarType.UINT32 || e == T.ScalarType.FIXED32 ? (0, o.assertUInt32)(i) : (0, o.assertInt32)(i), i;
          case T.ScalarType.INT64:
          case T.ScalarType.SFIXED64:
          case T.ScalarType.SINT64:
            if ("number" != typeof a && "string" != typeof a) break;
            const m = s.protoInt64.parse(a);
            return n ? m.toString() : m;
          case T.ScalarType.FIXED64:
          case T.ScalarType.UINT64:
            if ("number" != typeof a && "string" != typeof a) break;
            const l = s.protoInt64.uParse(a);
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
            return t.protoBase64.dec(a);
        }
        throw new Error();
      }
      function R(e, a, n, o) {
        if (null === a) return "google.protobuf.NullValue" == e.typeName ? 0 : o ? e.values[0].no : E;
        switch (typeof a) {
          case "number":
            if (Number.isInteger(a)) return a;
            break;
          case "string":
            const o = e.findName(a);
            if (void 0 !== o) return o.no;
            if (n) return v;
        }
        throw new Error(`cannot decode enum ${e.typeName} from JSON: ${N(a)}`);
      }
      function I(e) {
        return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
      }
      function O(e, a, n) {
        if ("map" == e.kind) {
          (0, o.assert)("object" == typeof a && null != a);
          const s = {},
            t = Object.entries(a);
          switch (e.V.kind) {
            case "scalar":
              for (const [a, n] of t) s[a.toString()] = C(e.V.T, n);
              break;
            case "message":
              for (const [e, a] of t) s[e.toString()] = a.toJson(n);
              break;
            case "enum":
              const a = e.V.T;
              for (const [e, o] of t) s[e.toString()] = A(a, o, n.enumAsInteger);
          }
          return n.emitDefaultValues || t.length > 0 ? s : void 0;
        }
        if (e.repeated) {
          (0, o.assert)(Array.isArray(a));
          const s = [];
          switch (e.kind) {
            case "scalar":
              for (let n = 0; n < a.length; n++) s.push(C(e.T, a[n]));
              break;
            case "enum":
              for (let o = 0; o < a.length; o++) s.push(A(e.T, a[o], n.enumAsInteger));
              break;
            case "message":
              for (let e = 0; e < a.length; e++) s.push(a[e].toJson(n));
          }
          return n.emitDefaultValues || s.length > 0 ? s : void 0;
        }
        switch (e.kind) {
          case "scalar":
            return C(e.T, a);
          case "enum":
            return A(e.T, a, n.enumAsInteger);
          case "message":
            return (0, l.wrapField)(e.T, a).toJson(n);
        }
      }
      function A(e, a, n) {
        var s;
        if ((0, o.assert)("number" == typeof a), "google.protobuf.NullValue" == e.typeName) return null;
        if (n) return a;
        const t = e.findNumber(a);
        return null !== (s = null == t ? void 0 : t.name) && void 0 !== s ? s : a;
      }
      function C(e, a) {
        switch (e) {
          case T.ScalarType.INT32:
          case T.ScalarType.SFIXED32:
          case T.ScalarType.SINT32:
          case T.ScalarType.FIXED32:
          case T.ScalarType.UINT32:
            return (0, o.assert)("number" == typeof a), a;
          case T.ScalarType.FLOAT:
          case T.ScalarType.DOUBLE:
            return (0, o.assert)("number" == typeof a), Number.isNaN(a) ? "NaN" : a === Number.POSITIVE_INFINITY ? "Infinity" : a === Number.NEGATIVE_INFINITY ? "-Infinity" : a;
          case T.ScalarType.STRING:
            return (0, o.assert)("string" == typeof a), a;
          case T.ScalarType.BOOL:
            return (0, o.assert)("boolean" == typeof a), a;
          case T.ScalarType.UINT64:
          case T.ScalarType.FIXED64:
          case T.ScalarType.INT64:
          case T.ScalarType.SFIXED64:
          case T.ScalarType.SINT64:
            return (0, o.assert)("bigint" == typeof a || "string" == typeof a || "number" == typeof a), a.toString();
          case T.ScalarType.BYTES:
            return (0, o.assert)(a instanceof Uint8Array), t.protoBase64.enc(a);
        }
      }
      a.makeJsonFormat = function () {
        return {
          makeReadOptions: u,
          makeWriteOptions: g,
          readMessage(e, a, n, o) {
            if (null == a || Array.isArray(a) || "object" != typeof a) throw new Error(`cannot decode message ${e.typeName} from JSON: ${N(a)}`);
            o = null != o ? o : new e();
            const s = new Map(),
              t = n.typeRegistry;
            for (const [m, l] of Object.entries(a)) {
              const a = e.fields.findJsonName(m);
              if (a) {
                if (a.oneof) {
                  if (null === l && "scalar" == a.kind) continue;
                  const n = s.get(a.oneof);
                  if (void 0 !== n) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${a.oneof.name}" present: "${n}", "${m}"`);
                  s.set(a.oneof, m);
                }
                f(o, l, a, n, e);
              } else {
                let a = !1;
                if ((null == t ? void 0 : t.findExtension) && m.startsWith("[") && m.endsWith("]")) {
                  const s = t.findExtension(m.substring(1, m.length - 1));
                  if (s && s.extendee.typeName == e.typeName) {
                    a = !0;
                    const [e, t] = (0, r.createExtensionContainer)(s);
                    f(e, l, s.field, n, s), (0, i.setExtension)(o, s, t(), n);
                  }
                }
                if (!a && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${m}" is unknown`);
              }
            }
            return o;
          },
          writeMessage(e, a) {
            const n = e.getType(),
              o = {};
            let s;
            try {
              for (s of n.fields.byNumber()) {
                if (!(0, m.isFieldSet)(s, e)) {
                  if (s.req) throw "required field not set";
                  if (!a.emitDefaultValues) continue;
                  if (!I(s)) continue;
                }
                const n = O(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], a);
                void 0 !== n && (o[a.useProtoFieldName ? s.name : s.jsonName] = n);
              }
              const t = a.typeRegistry;
              if (null == t ? void 0 : t.findExtensionFor) for (const s of n.runtime.bin.listUnknownFields(e)) {
                const r = t.findExtensionFor(n.typeName, s.no);
                if (r && (0, i.hasExtension)(e, r)) {
                  const n = (0, i.getExtension)(e, r, a),
                    s = O(r.field, n, a);
                  void 0 !== s && (o[r.field.jsonName] = s);
                }
              }
            } catch (e) {
              const a = s ? `cannot encode field ${n.typeName}.${s.name} to JSON` : `cannot encode message ${n.typeName} to JSON`,
                o = e instanceof Error ? e.message : String(e);
              throw new Error(a + (o.length > 0 ? `: ${o}` : ""));
            }
            return o;
          },
          readScalar: (e, a, n) => S(e, a, null != n ? n : T.LongType.BIGINT, !0),
          writeScalar(e, a, n) {
            if (void 0 !== a) return n || (0, c.isScalarZeroValue)(e, a) ? C(e, a) : void 0;
          },
          debug: N
        };
      };
    },
    925(e, a, n) {
      a.makeMessageType = void 0;
      const o = n(228);
      a.makeMessageType = function (e, a, n, s) {
        var t;
        const r = null !== (t = null == s ? void 0 : s.localName) && void 0 !== t ? t : a.substring(a.lastIndexOf(".") + 1),
          i = {
            [r]: function (a) {
              e.util.initFields(this), e.util.initPartial(a, this);
            }
          }[r];
        return Object.setPrototypeOf(i.prototype, new o.Message()), Object.assign(i, {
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
    883(e, a) {
      function n(e, n) {
        const o = s(e);
        return n ? o : (0, a.safeObjectProperty)(l(o));
      }
      function o(e) {
        return n(e, !1);
      }
      function s(e) {
        let a = !1;
        const n = [];
        for (let o = 0; o < e.length; o++) {
          let s = e.charAt(o);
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
      a.safeIdentifier = a.safeObjectProperty = a.findEnumSharedPrefix = a.fieldJsonName = a.localOneofName = a.localFieldName = a.localName = void 0, a.localName = function (e) {
        switch (e.kind) {
          case "field":
            return n(e.name, void 0 !== e.oneof);
          case "oneof":
            return o(e.name);
          case "enum":
          case "message":
          case "service":
          case "extension":
            {
              const n = e.file.proto.package,
                o = void 0 === n ? 0 : n.length + 1,
                s = e.typeName.substring(o).replace(/\./g, "_");
              return (0, a.safeObjectProperty)((0, a.safeIdentifier)(s));
            }
          case "enum_value":
            {
              let n = e.name;
              const o = e.parent.sharedPrefix;
              return void 0 !== o && (n = n.substring(o.length)), (0, a.safeObjectProperty)(n);
            }
          case "rpc":
            {
              let n = e.name;
              return 0 == n.length ? n : (n = n[0].toLowerCase() + n.substring(1), (0, a.safeObjectProperty)(n));
            }
        }
      }, a.localFieldName = n, a.localOneofName = o, a.fieldJsonName = s, a.findEnumSharedPrefix = function (e, a) {
        const n = ((o = e).substring(0, 1) + o.substring(1).replace(/[A-Z]/g, e => "_" + e)).toLowerCase() + "_";
        var o;
        for (const e of a) {
          if (!e.toLowerCase().startsWith(n)) return;
          const a = e.substring(n.length);
          if (0 == a.length) return;
          if (/^\d/.test(a)) return;
        }
        return n;
      };
      const t = new Set(["break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "false", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "null", "return", "super", "switch", "this", "throw", "true", "try", "typeof", "var", "void", "while", "with", "yield", "enum", "implements", "interface", "let", "package", "private", "protected", "public", "static", "Object", "bigint", "number", "boolean", "string", "object", "globalThis", "Uint8Array", "Partial"]),
        r = new Set(["constructor", "toString", "toJSON", "valueOf"]),
        i = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
        m = e => `${e}$`,
        l = e => i.has(e) ? m(e) : e;
      a.safeObjectProperty = e => r.has(e) ? m(e) : e;
      a.safeIdentifier = e => t.has(e) ? m(e) : e;
    },
    8(e, a, n) {
      a.makeProtoRuntime = void 0;
      const o = n(586),
        s = n(925),
        t = n(409),
        r = n(929),
        i = n(52),
        m = n(673);
      a.makeProtoRuntime = function (e, a, n) {
        return {
          syntax: e,
          json: (0, r.makeJsonFormat)(),
          bin: (0, i.makeBinaryFormat)(),
          util: Object.assign(Object.assign({}, (0, m.makeUtilCommon)()), {
            newFieldList: a,
            initFields: n
          }),
          makeMessageType(e, a, n) {
            return (0, s.makeMessageType)(this, e, a, n);
          },
          makeEnum: o.makeEnum,
          makeEnumType: o.makeEnumType,
          getEnumType: o.getEnumType,
          makeExtension(e, a, n) {
            return (0, t.makeExtension)(this, e, a, n);
          }
        };
      };
    },
    554(e, a, n) {
      a.clearField = a.isFieldSet = void 0;
      const o = n(498);
      a.isFieldSet = function (e, a) {
        const n = e.localName;
        if (e.repeated) return a[n].length > 0;
        if (e.oneof) return a[e.oneof.localName].case === n;
        switch (e.kind) {
          case "enum":
          case "scalar":
            return e.opt || e.req ? void 0 !== a[n] : "enum" == e.kind ? a[n] !== e.T.values[0].no : !(0, o.isScalarZeroValue)(e.T, a[n]);
          case "message":
            return void 0 !== a[n];
          case "map":
            return Object.keys(a[n]).length > 0;
        }
      }, a.clearField = function (e, a) {
        const n = e.localName,
          s = !e.opt && !e.req;
        if (e.repeated) a[n] = [];else if (e.oneof) a[e.oneof.localName] = {
          case: void 0
        };else switch (e.kind) {
          case "map":
            a[n] = {};
            break;
          case "enum":
            a[n] = s ? e.T.values[0].no : void 0;
            break;
          case "scalar":
            a[n] = s ? (0, o.scalarZeroValue)(e.T, e.L) : void 0;
            break;
          case "message":
            a[n] = void 0;
        }
      };
    },
    125(e, a, n) {
      a.reifyWkt = void 0;
      const o = n(411);
      a.reifyWkt = function (e) {
        switch (e.typeName) {
          case "google.protobuf.Any":
            {
              const a = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === o.ScalarType.STRING),
                n = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === o.ScalarType.BYTES);
              if (a && n) return {
                typeName: e.typeName,
                typeUrl: a,
                value: n
              };
              break;
            }
          case "google.protobuf.Timestamp":
            {
              const a = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === o.ScalarType.INT64),
                n = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === o.ScalarType.INT32);
              if (a && n) return {
                typeName: e.typeName,
                seconds: a,
                nanos: n
              };
              break;
            }
          case "google.protobuf.Duration":
            {
              const a = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === o.ScalarType.INT64),
                n = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === o.ScalarType.INT32);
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
              const s = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === o.ScalarType.DOUBLE && e.oneof === a),
                t = e.fields.find(e => 3 == e.number && "scalar" == e.fieldKind && e.scalar === o.ScalarType.STRING && e.oneof === a),
                r = e.fields.find(e => 4 == e.number && "scalar" == e.fieldKind && e.scalar === o.ScalarType.BOOL && e.oneof === a),
                i = e.fields.find(e => 5 == e.number && e.oneof === a);
              if ("message" !== (null == i ? void 0 : i.fieldKind) || "google.protobuf.Struct" !== i.message.typeName) return;
              const m = e.fields.find(e => 6 == e.number && e.oneof === a);
              if ("message" !== (null == m ? void 0 : m.fieldKind) || "google.protobuf.ListValue" !== m.message.typeName) return;
              if (a && s && t && r) return {
                typeName: e.typeName,
                kind: a,
                nullValue: n,
                numberValue: s,
                stringValue: t,
                boolValue: r,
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
              const a = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === o.ScalarType.STRING && e.repeated);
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
    498(e, a, n) {
      a.isScalarZeroValue = a.scalarZeroValue = a.scalarEquals = void 0;
      const o = n(727),
        s = n(411);
      a.scalarEquals = function (e, a, n) {
        if (a === n) return !0;
        if (e == s.ScalarType.BYTES) {
          if (!(a instanceof Uint8Array && n instanceof Uint8Array)) return !1;
          if (a.length !== n.length) return !1;
          for (let e = 0; e < a.length; e++) if (a[e] !== n[e]) return !1;
          return !0;
        }
        switch (e) {
          case s.ScalarType.UINT64:
          case s.ScalarType.FIXED64:
          case s.ScalarType.INT64:
          case s.ScalarType.SFIXED64:
          case s.ScalarType.SINT64:
            return a == n;
        }
        return !1;
      }, a.scalarZeroValue = function (e, a) {
        switch (e) {
          case s.ScalarType.BOOL:
            return !1;
          case s.ScalarType.UINT64:
          case s.ScalarType.FIXED64:
          case s.ScalarType.INT64:
          case s.ScalarType.SFIXED64:
          case s.ScalarType.SINT64:
            return 0 == a ? o.protoInt64.zero : "0";
          case s.ScalarType.DOUBLE:
          case s.ScalarType.FLOAT:
            return 0;
          case s.ScalarType.BYTES:
            return new Uint8Array(0);
          case s.ScalarType.STRING:
            return "";
          default:
            return 0;
        }
      }, a.isScalarZeroValue = function (e, a) {
        switch (e) {
          case s.ScalarType.BOOL:
            return !1 === a;
          case s.ScalarType.STRING:
            return "" === a;
          case s.ScalarType.BYTES:
            return a instanceof Uint8Array && !a.byteLength;
          default:
            return 0 == a;
        }
      };
    }