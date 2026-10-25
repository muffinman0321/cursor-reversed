5409(e, a, n) {
      "use strict";

      a.filterUnknownFields = a.createExtensionContainer = a.makeExtension = void 0;
      const t = n(4498);
      a.makeExtension = function (e, a, n, t) {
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
              return (0, t.scalarZeroValue)(a.T, a.L);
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
      "use strict";

      a.createFeatureResolver = void 0;
      const t = n(8939),
        s = n(6625);
      a.createFeatureResolver = function (e, a, n) {
        var o;
        const r = null != a ? a : (i = n, t.FeatureSetDefaults.fromBinary(s.protoBase64.dec("ChMY5gciACoMCAEQAhgCIAMoATACChMY5wciACoMCAIQARgBIAIoATABChMY6AciDAgBEAEYASACKAEwASoAIOYHKOgH"), i));
        var i;
        const m = r.minimumEdition,
          d = r.maximumEdition;
        if (void 0 === m || void 0 === d || r.defaults.some(e => void 0 === e.edition)) throw new Error("Invalid FeatureSetDefaults");
        if (e < m) throw new Error(`Edition ${t.Edition[e]} is earlier than the minimum supported edition ${t.Edition[m]}`);
        if (d < e) throw new Error(`Edition ${t.Edition[e]} is later than the maximum supported edition ${t.Edition[d]}`);
        let l;
        for (const a of r.defaults) {
          const n = null !== (o = a.edition) && void 0 !== o ? o : 0;
          if (n > e) continue;
          if (void 0 !== l && l.e > n) continue;
          let s;
          a.fixedFeatures && a.overridableFeatures ? (s = a.fixedFeatures, s.fromBinary(a.overridableFeatures.toBinary())) : s = a.fixedFeatures ? a.fixedFeatures : a.overridableFeatures ? a.overridableFeatures : new t.FeatureSet(), l = {
            e: n,
            f: s
          };
        }
        if (void 0 === l) throw new Error(`No valid default found for edition ${t.Edition[e]}`);
        const p = l.f.toBinary(n);
        return (...a) => {
          const s = t.FeatureSet.fromBinary(p, n);
          for (const e of a) void 0 !== e && s.fromBinary(e.toBinary(n), n);
          if (!function (e) {
            for (const a of t.FeatureSet.fields.list()) {
              const n = e[a.localName];
              if (void 0 === n) return !1;
              if ("enum" == a.kind && 0 === n) return !1;
            }
            return !0;
          }(s)) throw new Error(`Invalid FeatureSet for edition ${t.Edition[e]}`);
          return s;
        };
      };
    },
    4708(e, a) {
      "use strict";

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
      "use strict";

      a.normalizeFieldInfos = void 0;
      const t = n(3255),
        s = n(2883),
        o = n(4411);
      a.normalizeFieldInfos = function (e, a) {
        var n, r, i, m, d, l;
        const p = [];
        let c;
        for (const u of "function" == typeof e ? e() : e) {
          const e = u;
          if (e.localName = (0, s.localFieldName)(u.name, void 0 !== u.oneof), e.jsonName = null !== (n = u.jsonName) && void 0 !== n ? n : (0, s.fieldJsonName)(u.name), e.repeated = null !== (r = u.repeated) && void 0 !== r && r, "scalar" == u.kind && (e.L = null !== (i = u.L) && void 0 !== i ? i : o.LongType.BIGINT), e.delimited = null !== (m = u.delimited) && void 0 !== m && m, e.req = null !== (d = u.req) && void 0 !== d && d, e.opt = null !== (l = u.opt) && void 0 !== l && l, void 0 === u.packed && (e.packed = !!a && ("enum" == u.kind || "scalar" == u.kind && u.T != o.ScalarType.BYTES && u.T != o.ScalarType.STRING)), void 0 !== u.oneof) {
            const a = "string" == typeof u.oneof ? u.oneof : u.oneof.name;
            c && c.name == a || (c = new t.InternalOneofInfo(a)), e.oneof = c, c.addField(e);
          }
          p.push(e);
        }
        return p;
      };
    },
    3721(e, a, n) {
      "use strict";

      a.getUnwrappedFieldType = a.wrapField = void 0;
      const t = n(4411),
        s = n(3457);
      a.wrapField = function (e, a) {
        return (0, s.isMessage)(a) || !e.fieldWrapper ? a : e.fieldWrapper.wrapField(a);
      }, a.getUnwrappedFieldType = function (e) {
        if ("message" === e.fieldKind && !e.repeated && null == e.oneof) return o[e.message.typeName];
      };
      const o = {
        "google.protobuf.DoubleValue": t.ScalarType.DOUBLE,
        "google.protobuf.FloatValue": t.ScalarType.FLOAT,
        "google.protobuf.Int64Value": t.ScalarType.INT64,
        "google.protobuf.UInt64Value": t.ScalarType.UINT64,
        "google.protobuf.Int32Value": t.ScalarType.INT32,
        "google.protobuf.UInt32Value": t.ScalarType.UINT32,
        "google.protobuf.BoolValue": t.ScalarType.BOOL,
        "google.protobuf.StringValue": t.ScalarType.STRING,
        "google.protobuf.BytesValue": t.ScalarType.BYTES
      };
    },
    3255(e, a, n) {
      "use strict";

      a.InternalOneofInfo = void 0;
      const t = n(2883),
        s = n(3401);
      a.InternalOneofInfo = class {
        constructor(e) {
          this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = (0, t.localOneofName)(e);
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
      "use strict";

      a.makeJsonFormat = void 0;
      const t = n(3401),
        s = n(7727),
        o = n(6625),
        r = n(5409),
        i = n(2212),
        m = n(554),
        d = n(3721),
        l = n(4498),
        p = n(4498),
        c = n(4411),
        u = n(3457),
        T = {
          ignoreUnknownFields: !1
        },
        _ = {
          emitDefaultValues: !1,
          enumAsInteger: !1,
          useProtoFieldName: !1,
          prettySpaces: 0
        };
      function g(e) {
        return e ? Object.assign(Object.assign({}, T), e) : T;
      }
      function k(e) {
        return e ? Object.assign(Object.assign({}, _), e) : _;
      }
      const h = Symbol(),
        f = Symbol();
      function v(e) {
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
      function E(e, a, n, s, o) {
        let r = n.localName;
        if (n.repeated) {
          if ((0, t.assert)("map" != n.kind), null === a) return;
          if (!Array.isArray(a)) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: ${v(a)}`);
          const i = e[r];
          for (const e of a) {
            if (null === e) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: ${v(e)}`);
            switch (n.kind) {
              case "message":
                i.push(n.T.fromJson(e, s));
                break;
              case "enum":
                const a = R(n.T, e, s.ignoreUnknownFields, !0);
                a !== f && i.push(a);
                break;
              case "scalar":
                try {
                  i.push(S(n.T, e, n.L, !0));
                } catch (a) {
                  let t = `cannot decode field ${o.typeName}.${n.name} from JSON: ${v(e)}`;
                  throw a instanceof Error && a.message.length > 0 && (t += `: ${a.message}`), new Error(t);
                }
            }
          }
        } else if ("map" == n.kind) {
          if (null === a) return;
          if ("object" != typeof a || Array.isArray(a)) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: ${v(a)}`);
          const t = e[r];
          for (const [e, r] of Object.entries(a)) {
            if (null === r) throw new Error(`cannot decode field ${o.typeName}.${n.name} from JSON: map value null`);
            let i;
            try {
              i = y(n.K, e);
            } catch (e) {
              let t = `cannot decode map key for field ${o.typeName}.${n.name} from JSON: ${v(a)}`;
              throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
            }
            switch (n.V.kind) {
              case "message":
                t[i] = n.V.T.fromJson(r, s);
                break;
              case "enum":
                const e = R(n.V.T, r, s.ignoreUnknownFields, !0);
                e !== f && (t[i] = e);
                break;
              case "scalar":
                try {
                  t[i] = S(n.V.T, r, c.LongType.BIGINT, !0);
                } catch (e) {
                  let t = `cannot decode map value for field ${o.typeName}.${n.name} from JSON: ${v(a)}`;
                  throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
                }
            }
          }
        } else switch (n.oneof && (e = e[n.oneof.localName] = {
          case: r
        }, r = "value"), n.kind) {
          case "message":
            const t = n.T;
            if (null === a && "google.protobuf.Value" != t.typeName) return;
            let i = e[r];
            (0, u.isMessage)(i) ? i.fromJson(a, s) : (e[r] = i = t.fromJson(a, s), t.fieldWrapper && !n.oneof && (e[r] = t.fieldWrapper.unwrapField(i)));
            break;
          case "enum":
            const d = R(n.T, a, s.ignoreUnknownFields, !1);
            switch (d) {
              case h:
                (0, m.clearField)(n, e);
                break;
              case f:
                break;
              default:
                e[r] = d;
            }
            break;
          case "scalar":
            try {
              const t = S(n.T, a, n.L, !1);
              if (t === h) (0, m.clearField)(n, e);else e[r] = t;
            } catch (e) {
              let t = `cannot decode field ${o.typeName}.${n.name} from JSON: ${v(a)}`;
              throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
            }
        }
      }
      function y(e, a) {
        if (e === c.ScalarType.BOOL) switch (a) {
          case "true":
            a = !0;
            break;
          case "false":
            a = !1;
        }
        return S(e, a, c.LongType.BIGINT, !0).toString();
      }
      function S(e, a, n, r) {
        if (null === a) return r ? (0, l.scalarZeroValue)(e, n) : h;
        switch (e) {
          case c.ScalarType.DOUBLE:
          case c.ScalarType.FLOAT:
            if ("NaN" === a) return Number.NaN;
            if ("Infinity" === a) return Number.POSITIVE_INFINITY;
            if ("-Infinity" === a) return Number.NEGATIVE_INFINITY;
            if ("" === a) break;
            if ("string" == typeof a && a.trim().length !== a.length) break;
            if ("string" != typeof a && "number" != typeof a) break;
            const r = Number(a);
            if (Number.isNaN(r)) break;
            if (!Number.isFinite(r)) break;
            return e == c.ScalarType.FLOAT && (0, t.assertFloat32)(r), r;
          case c.ScalarType.INT32:
          case c.ScalarType.FIXED32:
          case c.ScalarType.SFIXED32:
          case c.ScalarType.SINT32:
          case c.ScalarType.UINT32:
            let i;
            if ("number" == typeof a ? i = a : "string" == typeof a && a.length > 0 && a.trim().length === a.length && (i = Number(a)), void 0 === i) break;
            return e == c.ScalarType.UINT32 || e == c.ScalarType.FIXED32 ? (0, t.assertUInt32)(i) : (0, t.assertInt32)(i), i;
          case c.ScalarType.INT64:
          case c.ScalarType.SFIXED64:
          case c.ScalarType.SINT64:
            if ("number" != typeof a && "string" != typeof a) break;
            const m = s.protoInt64.parse(a);
            return n ? m.toString() : m;
          case c.ScalarType.FIXED64:
          case c.ScalarType.UINT64:
            if ("number" != typeof a && "string" != typeof a) break;
            const d = s.protoInt64.uParse(a);
            return n ? d.toString() : d;
          case c.ScalarType.BOOL:
            if ("boolean" != typeof a) break;
            return a;
          case c.ScalarType.STRING:
            if ("string" != typeof a) break;
            try {
              encodeURIComponent(a);
            } catch (e) {
              throw new Error("invalid UTF8");
            }
            return a;
          case c.ScalarType.BYTES:
            if ("" === a) return new Uint8Array(0);
            if ("string" != typeof a) break;
            return o.protoBase64.dec(a);
        }
        throw new Error();
      }
      function R(e, a, n, t) {
        if (null === a) return "google.protobuf.NullValue" == e.typeName ? 0 : t ? e.values[0].no : h;
        switch (typeof a) {
          case "number":
            if (Number.isInteger(a)) return a;
            break;
          case "string":
            const t = e.findName(a);
            if (void 0 !== t) return t.no;
            if (n) return f;
        }
        throw new Error(`cannot decode enum ${e.typeName} from JSON: ${v(a)}`);
      }
      function N(e) {
        return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
      }
      function C(e, a, n) {
        if ("map" == e.kind) {
          (0, t.assert)("object" == typeof a && null != a);
          const s = {},
            o = Object.entries(a);
          switch (e.V.kind) {
            case "scalar":
              for (const [a, n] of o) s[a.toString()] = b(e.V.T, n);
              break;
            case "message":
              for (const [e, a] of o) s[e.toString()] = a.toJson(n);
              break;
            case "enum":
              const a = e.V.T;
              for (const [e, t] of o) s[e.toString()] = I(a, t, n.enumAsInteger);
          }
          return n.emitDefaultValues || o.length > 0 ? s : void 0;
        }
        if (e.repeated) {
          (0, t.assert)(Array.isArray(a));
          const s = [];
          switch (e.kind) {
            case "scalar":
              for (let n = 0; n < a.length; n++) s.push(b(e.T, a[n]));
              break;
            case "enum":
              for (let t = 0; t < a.length; t++) s.push(I(e.T, a[t], n.enumAsInteger));
              break;
            case "message":
              for (let e = 0; e < a.length; e++) s.push(a[e].toJson(n));
          }
          return n.emitDefaultValues || s.length > 0 ? s : void 0;
        }
        switch (e.kind) {
          case "scalar":
            return b(e.T, a);
          case "enum":
            return I(e.T, a, n.enumAsInteger);
          case "message":
            return (0, d.wrapField)(e.T, a).toJson(n);
        }
      }
      function I(e, a, n) {
        var s;
        if ((0, t.assert)("number" == typeof a), "google.protobuf.NullValue" == e.typeName) return null;
        if (n) return a;
        const o = e.findNumber(a);
        return null !== (s = null == o ? void 0 : o.name) && void 0 !== s ? s : a;
      }
      function b(e, a) {
        switch (e) {
          case c.ScalarType.INT32:
          case c.ScalarType.SFIXED32:
          case c.ScalarType.SINT32:
          case c.ScalarType.FIXED32:
          case c.ScalarType.UINT32:
            return (0, t.assert)("number" == typeof a), a;
          case c.ScalarType.FLOAT:
          case c.ScalarType.DOUBLE:
            return (0, t.assert)("number" == typeof a), Number.isNaN(a) ? "NaN" : a === Number.POSITIVE_INFINITY ? "Infinity" : a === Number.NEGATIVE_INFINITY ? "-Infinity" : a;
          case c.ScalarType.STRING:
            return (0, t.assert)("string" == typeof a), a;
          case c.ScalarType.BOOL:
            return (0, t.assert)("boolean" == typeof a), a;
          case c.ScalarType.UINT64:
          case c.ScalarType.FIXED64:
          case c.ScalarType.INT64:
          case c.ScalarType.SFIXED64:
          case c.ScalarType.SINT64:
            return (0, t.assert)("bigint" == typeof a || "string" == typeof a || "number" == typeof a), a.toString();
          case c.ScalarType.BYTES:
            return (0, t.assert)(a instanceof Uint8Array), o.protoBase64.enc(a);
        }
      }
      a.makeJsonFormat = function () {
        return {
          makeReadOptions: g,
          makeWriteOptions: k,
          readMessage(e, a, n, t) {
            if (null == a || Array.isArray(a) || "object" != typeof a) throw new Error(`cannot decode message ${e.typeName} from JSON: ${v(a)}`);
            t = null != t ? t : new e();
            const s = new Map(),
              o = n.typeRegistry;
            for (const [m, d] of Object.entries(a)) {
              const a = e.fields.findJsonName(m);
              if (a) {
                if (a.oneof) {
                  if (null === d && "scalar" == a.kind) continue;
                  const n = s.get(a.oneof);
                  if (void 0 !== n) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${a.oneof.name}" present: "${n}", "${m}"`);
                  s.set(a.oneof, m);
                }
                E(t, d, a, n, e);
              } else {
                let a = !1;
                if ((null == o ? void 0 : o.findExtension) && m.startsWith("[") && m.endsWith("]")) {
                  const s = o.findExtension(m.substring(1, m.length - 1));
                  if (s && s.extendee.typeName == e.typeName) {
                    a = !0;
                    const [e, o] = (0, r.createExtensionContainer)(s);
                    E(e, d, s.field, n, s), (0, i.setExtension)(t, s, o(), n);
                  }
                }
                if (!a && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${m}" is unknown`);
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
                if (!(0, m.isFieldSet)(s, e)) {
                  if (s.req) throw "required field not set";
                  if (!a.emitDefaultValues) continue;
                  if (!N(s)) continue;
                }
                const n = C(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], a);
                void 0 !== n && (t[a.useProtoFieldName ? s.name : s.jsonName] = n);
              }
              const o = a.typeRegistry;
              if (null == o ? void 0 : o.findExtensionFor) for (const s of n.runtime.bin.listUnknownFields(e)) {
                const r = o.findExtensionFor(n.typeName, s.no);
                if (r && (0, i.hasExtension)(e, r)) {
                  const n = (0, i.getExtension)(e, r, a),
                    s = C(r.field, n, a);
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
          readScalar: (e, a, n) => S(e, a, null != n ? n : c.LongType.BIGINT, !0),
          writeScalar(e, a, n) {
            if (void 0 !== a) return n || (0, p.isScalarZeroValue)(e, a) ? b(e, a) : void 0;
          },
          debug: v
        };
      };
    },
    4925(e, a, n) {
      "use strict";

      a.makeMessageType = void 0;
      const t = n(9228);
      a.makeMessageType = function (e, a, n, s) {
        var o;
        const r = null !== (o = null == s ? void 0 : s.localName) && void 0 !== o ? o : a.substring(a.lastIndexOf(".") + 1),
          i = {
            [r]: function (a) {
              e.util.initFields(this), e.util.initPartial(a, this);
            }
          }[r];
        return Object.setPrototypeOf(i.prototype, new t.Message()), Object.assign(i, {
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
      "use strict";

      function n(e, n) {
        const t = s(e);
        return n ? t : (0, a.safeObjectProperty)(d(t));
      }
      function t(e) {
        return n(e, !1);
      }
      function s(e) {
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
      a.safeIdentifier = a.safeObjectProperty = a.findEnumSharedPrefix = a.fieldJsonName = a.localOneofName = a.localFieldName = a.localName = void 0, a.localName = function (e) {
        switch (e.kind) {
          case "field":
            return n(e.name, void 0 !== e.oneof);
          case "oneof":
            return t(e.name);
          case "enum":
          case "message":
          case "service":
          case "extension":
            {
              const n = e.file.proto.package,
                t = void 0 === n ? 0 : n.length + 1,
                s = e.typeName.substring(t).replace(/\./g, "_");
              return (0, a.safeObjectProperty)((0, a.safeIdentifier)(s));
            }
          case "enum_value":
            {
              let n = e.name;
              const t = e.parent.sharedPrefix;
              return void 0 !== t && (n = n.substring(t.length)), (0, a.safeObjectProperty)(n);
            }
          case "rpc":
            {
              let n = e.name;
              return 0 == n.length ? n : (n = n[0].toLowerCase() + n.substring(1), (0, a.safeObjectProperty)(n));
            }
        }
      }, a.localFieldName = n, a.localOneofName = t, a.fieldJsonName = s, a.findEnumSharedPrefix = function (e, a) {
        const n = ((t = e).substring(0, 1) + t.substring(1).replace(/[A-Z]/g, e => "_" + e)).toLowerCase() + "_";
        var t;
        for (const e of a) {
          if (!e.toLowerCase().startsWith(n)) return;
          const a = e.substring(n.length);
          if (0 == a.length) return;
          if (/^\d/.test(a)) return;
        }
        return n;
      };
      const o = new Set(["break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "false", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "null", "return", "super", "switch", "this", "throw", "true", "try", "typeof", "var", "void", "while", "with", "yield", "enum", "implements", "interface", "let", "package", "private", "protected", "public", "static", "Object", "bigint", "number", "boolean", "string", "object", "globalThis", "Uint8Array", "Partial"]),
        r = new Set(["constructor", "toString", "toJSON", "valueOf"]),
        i = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
        m = e => `${e}$`,
        d = e => i.has(e) ? m(e) : e;
      a.safeObjectProperty = e => r.has(e) ? m(e) : e;
      a.safeIdentifier = e => o.has(e) ? m(e) : e;
    },
    8008(e, a, n) {
      "use strict";

      a.makeProtoRuntime = void 0;
      const t = n(3586),
        s = n(4925),
        o = n(5409),
        r = n(929),
        i = n(4052),
        m = n(9673);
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
          makeEnum: t.makeEnum,
          makeEnumType: t.makeEnumType,
          getEnumType: t.getEnumType,
          makeExtension(e, a, n) {
            return (0, o.makeExtension)(this, e, a, n);
          }
        };
      };
    },
    554(e, a, n) {
      "use strict";

      a.clearField = a.isFieldSet = void 0;
      const t = n(4498);
      a.isFieldSet = function (e, a) {
        const n = e.localName;
        if (e.repeated) return a[n].length > 0;
        if (e.oneof) return a[e.oneof.localName].case === n;
        switch (e.kind) {
          case "enum":
          case "scalar":
            return e.opt || e.req ? void 0 !== a[n] : "enum" == e.kind ? a[n] !== e.T.values[0].no : !(0, t.isScalarZeroValue)(e.T, a[n]);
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
            a[n] = s ? (0, t.scalarZeroValue)(e.T, e.L) : void 0;
            break;
          case "message":
            a[n] = void 0;
        }
      };
    },
    9125(e, a, n) {
      "use strict";

      a.reifyWkt = void 0;
      const t = n(4411);
      a.reifyWkt = function (e) {
        switch (e.typeName) {
          case "google.protobuf.Any":
            {
              const a = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.STRING),
                n = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.BYTES);
              if (a && n) return {
                typeName: e.typeName,
                typeUrl: a,
                value: n
              };
              break;
            }
          case "google.protobuf.Timestamp":
            {
              const a = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.INT64),
                n = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.INT32);
              if (a && n) return {
                typeName: e.typeName,
                seconds: a,
                nanos: n
              };
              break;
            }
          case "google.protobuf.Duration":
            {
              const a = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.INT64),
                n = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.INT32);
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
              const s = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.DOUBLE && e.oneof === a),
                o = e.fields.find(e => 3 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.STRING && e.oneof === a),
                r = e.fields.find(e => 4 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.BOOL && e.oneof === a),
                i = e.fields.find(e => 5 == e.number && e.oneof === a);
              if ("message" !== (null == i ? void 0 : i.fieldKind) || "google.protobuf.Struct" !== i.message.typeName) return;
              const m = e.fields.find(e => 6 == e.number && e.oneof === a);
              if ("message" !== (null == m ? void 0 : m.fieldKind) || "google.protobuf.ListValue" !== m.message.typeName) return;
              if (a && s && o && r) return {
                typeName: e.typeName,
                kind: a,
                nullValue: n,
                numberValue: s,
                stringValue: o,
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
              const a = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.STRING && e.repeated);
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
      "use strict";

      a.isScalarZeroValue = a.scalarZeroValue = a.scalarEquals = void 0;
      const t = n(7727),
        s = n(4411);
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
            return 0 == a ? t.protoInt64.zero : "0";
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