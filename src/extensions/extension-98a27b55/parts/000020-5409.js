5409(e, n, a) {
      "use strict";

      n.filterUnknownFields = n.createExtensionContainer = n.makeExtension = void 0;
      const t = a(4498);
      n.makeExtension = function (e, n, a, t) {
        let s;
        return {
          typeName: n,
          extendee: a,
          get field() {
            if (!s) {
              const a = "function" == typeof t ? t() : t;
              a.name = n.split(".").pop(), a.jsonName = `[${n}]`, s = e.util.newFieldList([a]).list()[0];
            }
            return s;
          },
          runtime: e
        };
      }, n.createExtensionContainer = function (e) {
        const n = e.field.localName,
          a = Object.create(null);
        return a[n] = function (e) {
          const n = e.field;
          if (n.repeated) return [];
          if (void 0 !== n.default) return n.default;
          switch (n.kind) {
            case "enum":
              return n.T.values[0].no;
            case "scalar":
              return (0, t.scalarZeroValue)(n.T, n.L);
            case "message":
              const e = n.T,
                a = new e();
              return e.fieldWrapper ? e.fieldWrapper.unwrapField(a) : a;
            case "map":
              throw "map fields are not allowed to be extensions";
          }
        }(e), [a, () => a[n]];
      }, n.filterUnknownFields = function (e, n) {
        if (!n.repeated && ("enum" == n.kind || "scalar" == n.kind)) {
          for (let a = e.length - 1; a >= 0; --a) if (e[a].no == n.no) return [e[a]];
          return [];
        }
        return e.filter(e => e.no === n.no);
      };
    },
    7744(e, n, a) {
      "use strict";

      n.createFeatureResolver = void 0;
      const t = a(8939),
        s = a(6625);
      n.createFeatureResolver = function (e, n, a) {
        var o;
        const r = null != n ? n : function (e) {
            return t.FeatureSetDefaults.fromBinary(s.protoBase64.dec("ChMY5gciACoMCAEQAhgCIAMoATACChMY5wciACoMCAIQARgBIAIoATABChMY6AciDAgBEAEYASACKAEwASoAIOYHKOgH"), e);
          }(a),
          i = r.minimumEdition,
          m = r.maximumEdition;
        if (void 0 === i || void 0 === m || r.defaults.some(e => void 0 === e.edition)) throw new Error("Invalid FeatureSetDefaults");
        if (e < i) throw new Error(`Edition ${t.Edition[e]} is earlier than the minimum supported edition ${t.Edition[i]}`);
        if (m < e) throw new Error(`Edition ${t.Edition[e]} is later than the maximum supported edition ${t.Edition[m]}`);
        let l;
        for (const n of r.defaults) {
          const a = null !== (o = n.edition) && void 0 !== o ? o : 0;
          if (a > e) continue;
          if (void 0 !== l && l.e > a) continue;
          let s;
          n.fixedFeatures && n.overridableFeatures ? (s = n.fixedFeatures, s.fromBinary(n.overridableFeatures.toBinary())) : s = n.fixedFeatures ? n.fixedFeatures : n.overridableFeatures ? n.overridableFeatures : new t.FeatureSet(), l = {
            e: a,
            f: s
          };
        }
        if (void 0 === l) throw new Error(`No valid default found for edition ${t.Edition[e]}`);
        const c = l.f.toBinary(a);
        return (...n) => {
          const s = t.FeatureSet.fromBinary(c, a);
          for (const e of n) void 0 !== e && s.fromBinary(e.toBinary(a), a);
          if (!function (e) {
            for (const n of t.FeatureSet.fields.list()) {
              const a = e[n.localName];
              if (void 0 === a) return !1;
              if ("enum" == n.kind && 0 === a) return !1;
            }
            return !0;
          }(s)) throw new Error(`Invalid FeatureSet for edition ${t.Edition[e]}`);
          return s;
        };
      };
    },
    4708(e, n) {
      "use strict";

      n.InternalFieldList = void 0;
      n.InternalFieldList = class {
        constructor(e, n) {
          this._fields = e, this._normalizer = n;
        }
        findJsonName(e) {
          if (!this.jsonNames) {
            const e = {};
            for (const n of this.list()) e[n.jsonName] = e[n.name] = n;
            this.jsonNames = e;
          }
          return this.jsonNames[e];
        }
        find(e) {
          if (!this.numbers) {
            const e = {};
            for (const n of this.list()) e[n.no] = n;
            this.numbers = e;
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
    },
    4893(e, n, a) {
      "use strict";

      n.normalizeFieldInfos = void 0;
      const t = a(3255),
        s = a(2883),
        o = a(4411);
      n.normalizeFieldInfos = function (e, n) {
        var a, r, i, m, l, c;
        const d = [];
        let u;
        for (const p of "function" == typeof e ? e() : e) {
          const e = p;
          if (e.localName = (0, s.localFieldName)(p.name, void 0 !== p.oneof), e.jsonName = null !== (a = p.jsonName) && void 0 !== a ? a : (0, s.fieldJsonName)(p.name), e.repeated = null !== (r = p.repeated) && void 0 !== r && r, "scalar" == p.kind && (e.L = null !== (i = p.L) && void 0 !== i ? i : o.LongType.BIGINT), e.delimited = null !== (m = p.delimited) && void 0 !== m && m, e.req = null !== (l = p.req) && void 0 !== l && l, e.opt = null !== (c = p.opt) && void 0 !== c && c, void 0 === p.packed && (e.packed = !!n && ("enum" == p.kind || "scalar" == p.kind && p.T != o.ScalarType.BYTES && p.T != o.ScalarType.STRING)), void 0 !== p.oneof) {
            const n = "string" == typeof p.oneof ? p.oneof : p.oneof.name;
            u && u.name == n || (u = new t.InternalOneofInfo(n)), e.oneof = u, u.addField(e);
          }
          d.push(e);
        }
        return d;
      };
    },
    3721(e, n, a) {
      "use strict";

      n.getUnwrappedFieldType = n.wrapField = void 0;
      const t = a(4411),
        s = a(3457);
      n.wrapField = function (e, n) {
        return (0, s.isMessage)(n) || !e.fieldWrapper ? n : e.fieldWrapper.wrapField(n);
      }, n.getUnwrappedFieldType = function (e) {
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
    3255(e, n, a) {
      "use strict";

      n.InternalOneofInfo = void 0;
      const t = a(2883),
        s = a(3401);
      n.InternalOneofInfo = class {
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
    929(e, n, a) {
      "use strict";

      n.makeJsonFormat = void 0;
      const t = a(3401),
        s = a(7727),
        o = a(6625),
        r = a(5409),
        i = a(2212),
        m = a(554),
        l = a(3721),
        c = a(4498),
        d = a(4498),
        u = a(4411),
        p = a(3457),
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
      const f = Symbol(),
        h = Symbol();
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
      function y(e, n, a, s, o) {
        let r = a.localName;
        if (a.repeated) {
          if ((0, t.assert)("map" != a.kind), null === n) return;
          if (!Array.isArray(n)) throw new Error(`cannot decode field ${o.typeName}.${a.name} from JSON: ${v(n)}`);
          const i = e[r];
          for (const e of n) {
            if (null === e) throw new Error(`cannot decode field ${o.typeName}.${a.name} from JSON: ${v(e)}`);
            switch (a.kind) {
              case "message":
                i.push(a.T.fromJson(e, s));
                break;
              case "enum":
                const n = N(a.T, e, s.ignoreUnknownFields, !0);
                n !== h && i.push(n);
                break;
              case "scalar":
                try {
                  i.push(S(a.T, e, a.L, !0));
                } catch (n) {
                  let t = `cannot decode field ${o.typeName}.${a.name} from JSON: ${v(e)}`;
                  throw n instanceof Error && n.message.length > 0 && (t += `: ${n.message}`), new Error(t);
                }
            }
          }
        } else if ("map" == a.kind) {
          if (null === n) return;
          if ("object" != typeof n || Array.isArray(n)) throw new Error(`cannot decode field ${o.typeName}.${a.name} from JSON: ${v(n)}`);
          const t = e[r];
          for (const [e, r] of Object.entries(n)) {
            if (null === r) throw new Error(`cannot decode field ${o.typeName}.${a.name} from JSON: map value null`);
            let i;
            try {
              i = E(a.K, e);
            } catch (e) {
              let t = `cannot decode map key for field ${o.typeName}.${a.name} from JSON: ${v(n)}`;
              throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
            }
            switch (a.V.kind) {
              case "message":
                t[i] = a.V.T.fromJson(r, s);
                break;
              case "enum":
                const e = N(a.V.T, r, s.ignoreUnknownFields, !0);
                e !== h && (t[i] = e);
                break;
              case "scalar":
                try {
                  t[i] = S(a.V.T, r, u.LongType.BIGINT, !0);
                } catch (e) {
                  let t = `cannot decode map value for field ${o.typeName}.${a.name} from JSON: ${v(n)}`;
                  throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
                }
            }
          }
        } else switch (a.oneof && (e = e[a.oneof.localName] = {
          case: r
        }, r = "value"), a.kind) {
          case "message":
            const t = a.T;
            if (null === n && "google.protobuf.Value" != t.typeName) return;
            let i = e[r];
            (0, p.isMessage)(i) ? i.fromJson(n, s) : (e[r] = i = t.fromJson(n, s), t.fieldWrapper && !a.oneof && (e[r] = t.fieldWrapper.unwrapField(i)));
            break;
          case "enum":
            const l = N(a.T, n, s.ignoreUnknownFields, !1);
            switch (l) {
              case f:
                (0, m.clearField)(a, e);
                break;
              case h:
                break;
              default:
                e[r] = l;
            }
            break;
          case "scalar":
            try {
              const t = S(a.T, n, a.L, !1);
              if (t === f) (0, m.clearField)(a, e);else e[r] = t;
            } catch (e) {
              let t = `cannot decode field ${o.typeName}.${a.name} from JSON: ${v(n)}`;
              throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
            }
        }
      }
      function E(e, n) {
        if (e === u.ScalarType.BOOL) switch (n) {
          case "true":
            n = !0;
            break;
          case "false":
            n = !1;
        }
        return S(e, n, u.LongType.BIGINT, !0).toString();
      }
      function S(e, n, a, r) {
        if (null === n) return r ? (0, c.scalarZeroValue)(e, a) : f;
        switch (e) {
          case u.ScalarType.DOUBLE:
          case u.ScalarType.FLOAT:
            if ("NaN" === n) return Number.NaN;
            if ("Infinity" === n) return Number.POSITIVE_INFINITY;
            if ("-Infinity" === n) return Number.NEGATIVE_INFINITY;
            if ("" === n) break;
            if ("string" == typeof n && n.trim().length !== n.length) break;
            if ("string" != typeof n && "number" != typeof n) break;
            const r = Number(n);
            if (Number.isNaN(r)) break;
            if (!Number.isFinite(r)) break;
            return e == u.ScalarType.FLOAT && (0, t.assertFloat32)(r), r;
          case u.ScalarType.INT32:
          case u.ScalarType.FIXED32:
          case u.ScalarType.SFIXED32:
          case u.ScalarType.SINT32:
          case u.ScalarType.UINT32:
            let i;
            if ("number" == typeof n ? i = n : "string" == typeof n && n.length > 0 && n.trim().length === n.length && (i = Number(n)), void 0 === i) break;
            return e == u.ScalarType.UINT32 || e == u.ScalarType.FIXED32 ? (0, t.assertUInt32)(i) : (0, t.assertInt32)(i), i;
          case u.ScalarType.INT64:
          case u.ScalarType.SFIXED64:
          case u.ScalarType.SINT64:
            if ("number" != typeof n && "string" != typeof n) break;
            const m = s.protoInt64.parse(n);
            return a ? m.toString() : m;
          case u.ScalarType.FIXED64:
          case u.ScalarType.UINT64:
            if ("number" != typeof n && "string" != typeof n) break;
            const l = s.protoInt64.uParse(n);
            return a ? l.toString() : l;
          case u.ScalarType.BOOL:
            if ("boolean" != typeof n) break;
            return n;
          case u.ScalarType.STRING:
            if ("string" != typeof n) break;
            try {
              encodeURIComponent(n);
            } catch (e) {
              throw new Error("invalid UTF8");
            }
            return n;
          case u.ScalarType.BYTES:
            if ("" === n) return new Uint8Array(0);
            if ("string" != typeof n) break;
            return o.protoBase64.dec(n);
        }
        throw new Error();
      }
      function N(e, n, a, t) {
        if (null === n) return "google.protobuf.NullValue" == e.typeName ? 0 : t ? e.values[0].no : f;
        switch (typeof n) {
          case "number":
            if (Number.isInteger(n)) return n;
            break;
          case "string":
            const t = e.findName(n);
            if (void 0 !== t) return t.no;
            if (a) return h;
        }
        throw new Error(`cannot decode enum ${e.typeName} from JSON: ${v(n)}`);
      }
      function I(e) {
        return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
      }
      function R(e, n, a) {
        if ("map" == e.kind) {
          (0, t.assert)("object" == typeof n && null != n);
          const s = {},
            o = Object.entries(n);
          switch (e.V.kind) {
            case "scalar":
              for (const [n, a] of o) s[n.toString()] = b(e.V.T, a);
              break;
            case "message":
              for (const [e, n] of o) s[e.toString()] = n.toJson(a);
              break;
            case "enum":
              const n = e.V.T;
              for (const [e, t] of o) s[e.toString()] = w(n, t, a.enumAsInteger);
          }
          return a.emitDefaultValues || o.length > 0 ? s : void 0;
        }
        if (e.repeated) {
          (0, t.assert)(Array.isArray(n));
          const s = [];
          switch (e.kind) {
            case "scalar":
              for (let a = 0; a < n.length; a++) s.push(b(e.T, n[a]));
              break;
            case "enum":
              for (let t = 0; t < n.length; t++) s.push(w(e.T, n[t], a.enumAsInteger));
              break;
            case "message":
              for (let e = 0; e < n.length; e++) s.push(n[e].toJson(a));
          }
          return a.emitDefaultValues || s.length > 0 ? s : void 0;
        }
        switch (e.kind) {
          case "scalar":
            return b(e.T, n);
          case "enum":
            return w(e.T, n, a.enumAsInteger);
          case "message":
            return (0, l.wrapField)(e.T, n).toJson(a);
        }
      }
      function w(e, n, a) {
        var s;
        if ((0, t.assert)("number" == typeof n), "google.protobuf.NullValue" == e.typeName) return null;
        if (a) return n;
        const o = e.findNumber(n);
        return null !== (s = null == o ? void 0 : o.name) && void 0 !== s ? s : n;
      }
      function b(e, n) {
        switch (e) {
          case u.ScalarType.INT32:
          case u.ScalarType.SFIXED32:
          case u.ScalarType.SINT32:
          case u.ScalarType.FIXED32:
          case u.ScalarType.UINT32:
            return (0, t.assert)("number" == typeof n), n;
          case u.ScalarType.FLOAT:
          case u.ScalarType.DOUBLE:
            return (0, t.assert)("number" == typeof n), Number.isNaN(n) ? "NaN" : n === Number.POSITIVE_INFINITY ? "Infinity" : n === Number.NEGATIVE_INFINITY ? "-Infinity" : n;
          case u.ScalarType.STRING:
            return (0, t.assert)("string" == typeof n), n;
          case u.ScalarType.BOOL:
            return (0, t.assert)("boolean" == typeof n), n;
          case u.ScalarType.UINT64:
          case u.ScalarType.FIXED64:
          case u.ScalarType.INT64:
          case u.ScalarType.SFIXED64:
          case u.ScalarType.SINT64:
            return (0, t.assert)("bigint" == typeof n || "string" == typeof n || "number" == typeof n), n.toString();
          case u.ScalarType.BYTES:
            return (0, t.assert)(n instanceof Uint8Array), o.protoBase64.enc(n);
        }
      }
      n.makeJsonFormat = function () {
        return {
          makeReadOptions: g,
          makeWriteOptions: k,
          readMessage(e, n, a, t) {
            if (null == n || Array.isArray(n) || "object" != typeof n) throw new Error(`cannot decode message ${e.typeName} from JSON: ${v(n)}`);
            t = null != t ? t : new e();
            const s = new Map(),
              o = a.typeRegistry;
            for (const [m, l] of Object.entries(n)) {
              const n = e.fields.findJsonName(m);
              if (n) {
                if (n.oneof) {
                  if (null === l && "scalar" == n.kind) continue;
                  const a = s.get(n.oneof);
                  if (void 0 !== a) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${n.oneof.name}" present: "${a}", "${m}"`);
                  s.set(n.oneof, m);
                }
                y(t, l, n, a, e);
              } else {
                let n = !1;
                if ((null == o ? void 0 : o.findExtension) && m.startsWith("[") && m.endsWith("]")) {
                  const s = o.findExtension(m.substring(1, m.length - 1));
                  if (s && s.extendee.typeName == e.typeName) {
                    n = !0;
                    const [e, o] = (0, r.createExtensionContainer)(s);
                    y(e, l, s.field, a, s), (0, i.setExtension)(t, s, o(), a);
                  }
                }
                if (!n && !a.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${m}" is unknown`);
              }
            }
            return t;
          },
          writeMessage(e, n) {
            const a = e.getType(),
              t = {};
            let s;
            try {
              for (s of a.fields.byNumber()) {
                if (!(0, m.isFieldSet)(s, e)) {
                  if (s.req) throw "required field not set";
                  if (!n.emitDefaultValues) continue;
                  if (!I(s)) continue;
                }
                const a = R(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], n);
                void 0 !== a && (t[n.useProtoFieldName ? s.name : s.jsonName] = a);
              }
              const o = n.typeRegistry;
              if (null == o ? void 0 : o.findExtensionFor) for (const s of a.runtime.bin.listUnknownFields(e)) {
                const r = o.findExtensionFor(a.typeName, s.no);
                if (r && (0, i.hasExtension)(e, r)) {
                  const a = (0, i.getExtension)(e, r, n),
                    s = R(r.field, a, n);
                  void 0 !== s && (t[r.field.jsonName] = s);
                }
              }
            } catch (e) {
              const n = s ? `cannot encode field ${a.typeName}.${s.name} to JSON` : `cannot encode message ${a.typeName} to JSON`,
                t = e instanceof Error ? e.message : String(e);
              throw new Error(n + (t.length > 0 ? `: ${t}` : ""));
            }
            return t;
          },
          readScalar: (e, n, a) => S(e, n, null != a ? a : u.LongType.BIGINT, !0),
          writeScalar(e, n, a) {
            if (void 0 !== n) return a || (0, d.isScalarZeroValue)(e, n) ? b(e, n) : void 0;
          },
          debug: v
        };
      };
    },
    4925(e, n, a) {
      "use strict";

      n.makeMessageType = void 0;
      const t = a(9228);
      n.makeMessageType = function (e, n, a, s) {
        var o;
        const r = null !== (o = null == s ? void 0 : s.localName) && void 0 !== o ? o : n.substring(n.lastIndexOf(".") + 1),
          i = {
            [r]: function (n) {
              e.util.initFields(this), e.util.initPartial(n, this);
            }
          }[r];
        return Object.setPrototypeOf(i.prototype, new t.Message()), Object.assign(i, {
          runtime: e,
          typeName: n,
          fields: e.util.newFieldList(a),
          fromBinary: (e, n) => new i().fromBinary(e, n),
          fromJson: (e, n) => new i().fromJson(e, n),
          fromJsonString: (e, n) => new i().fromJsonString(e, n),
          equals: (n, a) => e.util.equals(i, n, a)
        }), i;
      };
    },
    2883(e, n) {
      "use strict";

      function a(e, a) {
        const t = s(e);
        return a ? t : (0, n.safeObjectProperty)(l(t));
      }
      function t(e) {
        return a(e, !1);
      }
      function s(e) {
        let n = !1;
        const a = [];
        for (let t = 0; t < e.length; t++) {
          let s = e.charAt(t);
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
          }
        }
        return a.join("");
      }
      n.safeIdentifier = n.safeObjectProperty = n.findEnumSharedPrefix = n.fieldJsonName = n.localOneofName = n.localFieldName = n.localName = void 0, n.localName = function (e) {
        switch (e.kind) {
          case "field":
            return a(e.name, void 0 !== e.oneof);
          case "oneof":
            return t(e.name);
          case "enum":
          case "message":
          case "service":
          case "extension":
            {
              const a = e.file.proto.package,
                t = void 0 === a ? 0 : a.length + 1,
                s = e.typeName.substring(t).replace(/\./g, "_");
              return (0, n.safeObjectProperty)((0, n.safeIdentifier)(s));
            }
          case "enum_value":
            {
              let a = e.name;
              const t = e.parent.sharedPrefix;
              return void 0 !== t && (a = a.substring(t.length)), (0, n.safeObjectProperty)(a);
            }
          case "rpc":
            {
              let a = e.name;
              return 0 == a.length ? a : (a = a[0].toLowerCase() + a.substring(1), (0, n.safeObjectProperty)(a));
            }
        }
      }, n.localFieldName = a, n.localOneofName = t, n.fieldJsonName = s, n.findEnumSharedPrefix = function (e, n) {
        const a = ((t = e).substring(0, 1) + t.substring(1).replace(/[A-Z]/g, e => "_" + e)).toLowerCase() + "_";
        var t;
        for (const e of n) {
          if (!e.toLowerCase().startsWith(a)) return;
          const n = e.substring(a.length);
          if (0 == n.length) return;
          if (/^\d/.test(n)) return;
        }
        return a;
      };
      const o = new Set(["break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "false", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "null", "return", "super", "switch", "this", "throw", "true", "try", "typeof", "var", "void", "while", "with", "yield", "enum", "implements", "interface", "let", "package", "private", "protected", "public", "static", "Object", "bigint", "number", "boolean", "string", "object", "globalThis", "Uint8Array", "Partial"]),
        r = new Set(["constructor", "toString", "toJSON", "valueOf"]),
        i = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
        m = e => `${e}$`,
        l = e => i.has(e) ? m(e) : e;
      n.safeObjectProperty = e => r.has(e) ? m(e) : e;
      n.safeIdentifier = e => o.has(e) ? m(e) : e;
    },
    8008(e, n, a) {
      "use strict";

      n.makeProtoRuntime = void 0;
      const t = a(3586),
        s = a(4925),
        o = a(5409),
        r = a(929),
        i = a(4052),
        m = a(9673);
      n.makeProtoRuntime = function (e, n, a) {
        return {
          syntax: e,
          json: (0, r.makeJsonFormat)(),
          bin: (0, i.makeBinaryFormat)(),
          util: Object.assign(Object.assign({}, (0, m.makeUtilCommon)()), {
            newFieldList: n,
            initFields: a
          }),
          makeMessageType(e, n, a) {
            return (0, s.makeMessageType)(this, e, n, a);
          },
          makeEnum: t.makeEnum,
          makeEnumType: t.makeEnumType,
          getEnumType: t.getEnumType,
          makeExtension(e, n, a) {
            return (0, o.makeExtension)(this, e, n, a);
          }
        };
      };
    },
    554(e, n, a) {
      "use strict";

      n.clearField = n.isFieldSet = void 0;
      const t = a(4498);
      n.isFieldSet = function (e, n) {
        const a = e.localName;
        if (e.repeated) return n[a].length > 0;
        if (e.oneof) return n[e.oneof.localName].case === a;
        switch (e.kind) {
          case "enum":
          case "scalar":
            return e.opt || e.req ? void 0 !== n[a] : "enum" == e.kind ? n[a] !== e.T.values[0].no : !(0, t.isScalarZeroValue)(e.T, n[a]);
          case "message":
            return void 0 !== n[a];
          case "map":
            return Object.keys(n[a]).length > 0;
        }
      }, n.clearField = function (e, n) {
        const a = e.localName,
          s = !e.opt && !e.req;
        if (e.repeated) n[a] = [];else if (e.oneof) n[e.oneof.localName] = {
          case: void 0
        };else switch (e.kind) {
          case "map":
            n[a] = {};
            break;
          case "enum":
            n[a] = s ? e.T.values[0].no : void 0;
            break;
          case "scalar":
            n[a] = s ? (0, t.scalarZeroValue)(e.T, e.L) : void 0;
            break;
          case "message":
            n[a] = void 0;
        }
      };
    },
    9125(e, n, a) {
      "use strict";

      n.reifyWkt = void 0;
      const t = a(4411);
      n.reifyWkt = function (e) {
        switch (e.typeName) {
          case "google.protobuf.Any":
            {
              const n = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.STRING),
                a = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.BYTES);
              if (n && a) return {
                typeName: e.typeName,
                typeUrl: n,
                value: a
              };
              break;
            }
          case "google.protobuf.Timestamp":
            {
              const n = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.INT64),
                a = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.INT32);
              if (n && a) return {
                typeName: e.typeName,
                seconds: n,
                nanos: a
              };
              break;
            }
          case "google.protobuf.Duration":
            {
              const n = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.INT64),
                a = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.INT32);
              if (n && a) return {
                typeName: e.typeName,
                seconds: n,
                nanos: a
              };
              break;
            }
          case "google.protobuf.Struct":
            {
              const n = e.fields.find(e => 1 == e.number && !e.repeated);
              if ("map" !== (null == n ? void 0 : n.fieldKind) || "message" !== n.mapValue.kind || "google.protobuf.Value" !== n.mapValue.message.typeName) break;
              return {
                typeName: e.typeName,
                fields: n
              };
            }
          case "google.protobuf.Value":
            {
              const n = e.oneofs.find(e => "kind" === e.name),
                a = e.fields.find(e => 1 == e.number && e.oneof === n);
              if ("enum" !== (null == a ? void 0 : a.fieldKind) || "google.protobuf.NullValue" !== a.enum.typeName) return;
              const s = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.DOUBLE && e.oneof === n),
                o = e.fields.find(e => 3 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.STRING && e.oneof === n),
                r = e.fields.find(e => 4 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.BOOL && e.oneof === n),
                i = e.fields.find(e => 5 == e.number && e.oneof === n);
              if ("message" !== (null == i ? void 0 : i.fieldKind) || "google.protobuf.Struct" !== i.message.typeName) return;
              const m = e.fields.find(e => 6 == e.number && e.oneof === n);
              if ("message" !== (null == m ? void 0 : m.fieldKind) || "google.protobuf.ListValue" !== m.message.typeName) return;
              if (n && s && o && r) return {
                typeName: e.typeName,
                kind: n,
                nullValue: a,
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
              const n = e.fields.find(e => 1 == e.number && e.repeated);
              if ("message" != (null == n ? void 0 : n.fieldKind) || "google.protobuf.Value" !== n.message.typeName) break;
              return {
                typeName: e.typeName,
                values: n
              };
            }
          case "google.protobuf.FieldMask":
            {
              const n = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === t.ScalarType.STRING && e.repeated);
              if (n) return {
                typeName: e.typeName,
                paths: n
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
              const n = e.fields.find(e => 1 == e.number && "value" == e.name);
              if (!n) break;
              if ("scalar" !== n.fieldKind) break;
              return {
                typeName: e.typeName,
                value: n
              };
            }
        }
      };
    },
    4498(e, n, a) {
      "use strict";

      n.isScalarZeroValue = n.scalarZeroValue = n.scalarEquals = void 0;
      const t = a(7727),
        s = a(4411);
      n.scalarEquals = function (e, n, a) {
        if (n === a) return !0;
        if (e == s.ScalarType.BYTES) {
          if (!(n instanceof Uint8Array && a instanceof Uint8Array)) return !1;
          if (n.length !== a.length) return !1;
          for (let e = 0; e < n.length; e++) if (n[e] !== a[e]) return !1;
          return !0;
        }
        switch (e) {
          case s.ScalarType.UINT64:
          case s.ScalarType.FIXED64:
          case s.ScalarType.INT64:
          case s.ScalarType.SFIXED64:
          case s.ScalarType.SINT64:
            return n == a;
        }
        return !1;
      }, n.scalarZeroValue = function (e, n) {
        switch (e) {
          case s.ScalarType.BOOL:
            return !1;
          case s.ScalarType.UINT64:
          case s.ScalarType.FIXED64:
          case s.ScalarType.INT64:
          case s.ScalarType.SFIXED64:
          case s.ScalarType.SINT64:
            return 0 == n ? t.protoInt64.zero : "0";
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
      }, n.isScalarZeroValue = function (e, n) {
        switch (e) {
          case s.ScalarType.BOOL:
            return !1 === n;
          case s.ScalarType.STRING:
            return "" === n;
          case s.ScalarType.BYTES:
            return n instanceof Uint8Array && !n.byteLength;
          default:
            return 0 == n;
        }
      };
    }