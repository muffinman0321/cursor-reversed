5409(e, n, a) {
      n.filterUnknownFields = n.createExtensionContainer = n.makeExtension = void 0;
      const s = a(4498);
      n.makeExtension = function (e, n, a, s) {
        let o;
        return {
          typeName: n,
          extendee: a,
          get field() {
            if (!o) {
              const a = "function" == typeof s ? s() : s;
              a.name = n.split(".").pop(), a.jsonName = `[${n}]`, o = e.util.newFieldList([a]).list()[0];
            }
            return o;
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
              return (0, s.scalarZeroValue)(n.T, n.L);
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
      n.createFeatureResolver = void 0;
      const s = a(8939),
        o = a(6625);
      n.createFeatureResolver = function (e, n, a) {
        var t;
        const r = null != n ? n : (i = a, s.FeatureSetDefaults.fromBinary(o.protoBase64.dec("ChMY5gciACoMCAEQAhgCIAMoATACChMY5wciACoMCAIQARgBIAIoATABChMY6AciDAgBEAEYASACKAEwASoAIOYHKOgH"), i));
        var i;
        const m = r.minimumEdition,
          l = r.maximumEdition;
        if (void 0 === m || void 0 === l || r.defaults.some(e => void 0 === e.edition)) throw new Error("Invalid FeatureSetDefaults");
        if (e < m) throw new Error(`Edition ${s.Edition[e]} is earlier than the minimum supported edition ${s.Edition[m]}`);
        if (l < e) throw new Error(`Edition ${s.Edition[e]} is later than the maximum supported edition ${s.Edition[l]}`);
        let d;
        for (const n of r.defaults) {
          const a = null !== (t = n.edition) && void 0 !== t ? t : 0;
          if (a > e) continue;
          if (void 0 !== d && d.e > a) continue;
          let o;
          n.fixedFeatures && n.overridableFeatures ? (o = n.fixedFeatures, o.fromBinary(n.overridableFeatures.toBinary())) : o = n.fixedFeatures ? n.fixedFeatures : n.overridableFeatures ? n.overridableFeatures : new s.FeatureSet(), d = {
            e: a,
            f: o
          };
        }
        if (void 0 === d) throw new Error(`No valid default found for edition ${s.Edition[e]}`);
        const c = d.f.toBinary(a);
        return (...n) => {
          const o = s.FeatureSet.fromBinary(c, a);
          for (const e of n) void 0 !== e && o.fromBinary(e.toBinary(a), a);
          if (!function (e) {
            for (const n of s.FeatureSet.fields.list()) {
              const a = e[n.localName];
              if (void 0 === a) return !1;
              if ("enum" == n.kind && 0 === a) return !1;
            }
            return !0;
          }(o)) throw new Error(`Invalid FeatureSet for edition ${s.Edition[e]}`);
          return o;
        };
      };
    },
    4708(e, n) {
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
      n.normalizeFieldInfos = void 0;
      const s = a(3255),
        o = a(2883),
        t = a(4411);
      n.normalizeFieldInfos = function (e, n) {
        var a, r, i, m, l, d;
        const c = [];
        let T;
        for (const p of "function" == typeof e ? e() : e) {
          const e = p;
          if (e.localName = (0, o.localFieldName)(p.name, void 0 !== p.oneof), e.jsonName = null !== (a = p.jsonName) && void 0 !== a ? a : (0, o.fieldJsonName)(p.name), e.repeated = null !== (r = p.repeated) && void 0 !== r && r, "scalar" == p.kind && (e.L = null !== (i = p.L) && void 0 !== i ? i : t.LongType.BIGINT), e.delimited = null !== (m = p.delimited) && void 0 !== m && m, e.req = null !== (l = p.req) && void 0 !== l && l, e.opt = null !== (d = p.opt) && void 0 !== d && d, void 0 === p.packed && (e.packed = !!n && ("enum" == p.kind || "scalar" == p.kind && p.T != t.ScalarType.BYTES && p.T != t.ScalarType.STRING)), void 0 !== p.oneof) {
            const n = "string" == typeof p.oneof ? p.oneof : p.oneof.name;
            T && T.name == n || (T = new s.InternalOneofInfo(n)), e.oneof = T, T.addField(e);
          }
          c.push(e);
        }
        return c;
      };
    },
    3721(e, n, a) {
      n.getUnwrappedFieldType = n.wrapField = void 0;
      const s = a(4411),
        o = a(3457);
      n.wrapField = function (e, n) {
        return (0, o.isMessage)(n) || !e.fieldWrapper ? n : e.fieldWrapper.wrapField(n);
      }, n.getUnwrappedFieldType = function (e) {
        if ("message" === e.fieldKind && !e.repeated && null == e.oneof) return t[e.message.typeName];
      };
      const t = {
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
    3255(e, n, a) {
      n.InternalOneofInfo = void 0;
      const s = a(2883),
        o = a(3401);
      n.InternalOneofInfo = class {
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
    929(e, n, a) {
      n.makeJsonFormat = void 0;
      const s = a(3401),
        o = a(7727),
        t = a(6625),
        r = a(5409),
        i = a(2212),
        m = a(554),
        l = a(3721),
        d = a(4498),
        c = a(4498),
        T = a(4411),
        p = a(3457),
        u = {
          ignoreUnknownFields: !1
        },
        _ = {
          emitDefaultValues: !1,
          enumAsInteger: !1,
          useProtoFieldName: !1,
          prettySpaces: 0
        };
      function k(e) {
        return e ? Object.assign(Object.assign({}, u), e) : u;
      }
      function g(e) {
        return e ? Object.assign(Object.assign({}, _), e) : _;
      }
      const f = Symbol(),
        E = Symbol();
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
      function h(e, n, a, o, t) {
        let r = a.localName;
        if (a.repeated) {
          if ((0, s.assert)("map" != a.kind), null === n) return;
          if (!Array.isArray(n)) throw new Error(`cannot decode field ${t.typeName}.${a.name} from JSON: ${v(n)}`);
          const i = e[r];
          for (const e of n) {
            if (null === e) throw new Error(`cannot decode field ${t.typeName}.${a.name} from JSON: ${v(e)}`);
            switch (a.kind) {
              case "message":
                i.push(a.T.fromJson(e, o));
                break;
              case "enum":
                const n = S(a.T, e, o.ignoreUnknownFields, !0);
                n !== E && i.push(n);
                break;
              case "scalar":
                try {
                  i.push(N(a.T, e, a.L, !0));
                } catch (n) {
                  let s = `cannot decode field ${t.typeName}.${a.name} from JSON: ${v(e)}`;
                  throw n instanceof Error && n.message.length > 0 && (s += `: ${n.message}`), new Error(s);
                }
            }
          }
        } else if ("map" == a.kind) {
          if (null === n) return;
          if ("object" != typeof n || Array.isArray(n)) throw new Error(`cannot decode field ${t.typeName}.${a.name} from JSON: ${v(n)}`);
          const s = e[r];
          for (const [e, r] of Object.entries(n)) {
            if (null === r) throw new Error(`cannot decode field ${t.typeName}.${a.name} from JSON: map value null`);
            let i;
            try {
              i = y(a.K, e);
            } catch (e) {
              let s = `cannot decode map key for field ${t.typeName}.${a.name} from JSON: ${v(n)}`;
              throw e instanceof Error && e.message.length > 0 && (s += `: ${e.message}`), new Error(s);
            }
            switch (a.V.kind) {
              case "message":
                s[i] = a.V.T.fromJson(r, o);
                break;
              case "enum":
                const e = S(a.V.T, r, o.ignoreUnknownFields, !0);
                e !== E && (s[i] = e);
                break;
              case "scalar":
                try {
                  s[i] = N(a.V.T, r, T.LongType.BIGINT, !0);
                } catch (e) {
                  let s = `cannot decode map value for field ${t.typeName}.${a.name} from JSON: ${v(n)}`;
                  throw e instanceof Error && e.message.length > 0 && (s += `: ${e.message}`), new Error(s);
                }
            }
          }
        } else switch (a.oneof && (e = e[a.oneof.localName] = {
          case: r
        }, r = "value"), a.kind) {
          case "message":
            const s = a.T;
            if (null === n && "google.protobuf.Value" != s.typeName) return;
            let i = e[r];
            (0, p.isMessage)(i) ? i.fromJson(n, o) : (e[r] = i = s.fromJson(n, o), s.fieldWrapper && !a.oneof && (e[r] = s.fieldWrapper.unwrapField(i)));
            break;
          case "enum":
            const l = S(a.T, n, o.ignoreUnknownFields, !1);
            switch (l) {
              case f:
                (0, m.clearField)(a, e);
                break;
              case E:
                break;
              default:
                e[r] = l;
            }
            break;
          case "scalar":
            try {
              const s = N(a.T, n, a.L, !1);
              if (s === f) (0, m.clearField)(a, e);else e[r] = s;
            } catch (e) {
              let s = `cannot decode field ${t.typeName}.${a.name} from JSON: ${v(n)}`;
              throw e instanceof Error && e.message.length > 0 && (s += `: ${e.message}`), new Error(s);
            }
        }
      }
      function y(e, n) {
        if (e === T.ScalarType.BOOL) switch (n) {
          case "true":
            n = !0;
            break;
          case "false":
            n = !1;
        }
        return N(e, n, T.LongType.BIGINT, !0).toString();
      }
      function N(e, n, a, r) {
        if (null === n) return r ? (0, d.scalarZeroValue)(e, a) : f;
        switch (e) {
          case T.ScalarType.DOUBLE:
          case T.ScalarType.FLOAT:
            if ("NaN" === n) return Number.NaN;
            if ("Infinity" === n) return Number.POSITIVE_INFINITY;
            if ("-Infinity" === n) return Number.NEGATIVE_INFINITY;
            if ("" === n) break;
            if ("string" == typeof n && n.trim().length !== n.length) break;
            if ("string" != typeof n && "number" != typeof n) break;
            const r = Number(n);
            if (Number.isNaN(r)) break;
            if (!Number.isFinite(r)) break;
            return e == T.ScalarType.FLOAT && (0, s.assertFloat32)(r), r;
          case T.ScalarType.INT32:
          case T.ScalarType.FIXED32:
          case T.ScalarType.SFIXED32:
          case T.ScalarType.SINT32:
          case T.ScalarType.UINT32:
            let i;
            if ("number" == typeof n ? i = n : "string" == typeof n && n.length > 0 && n.trim().length === n.length && (i = Number(n)), void 0 === i) break;
            return e == T.ScalarType.UINT32 || e == T.ScalarType.FIXED32 ? (0, s.assertUInt32)(i) : (0, s.assertInt32)(i), i;
          case T.ScalarType.INT64:
          case T.ScalarType.SFIXED64:
          case T.ScalarType.SINT64:
            if ("number" != typeof n && "string" != typeof n) break;
            const m = o.protoInt64.parse(n);
            return a ? m.toString() : m;
          case T.ScalarType.FIXED64:
          case T.ScalarType.UINT64:
            if ("number" != typeof n && "string" != typeof n) break;
            const l = o.protoInt64.uParse(n);
            return a ? l.toString() : l;
          case T.ScalarType.BOOL:
            if ("boolean" != typeof n) break;
            return n;
          case T.ScalarType.STRING:
            if ("string" != typeof n) break;
            try {
              encodeURIComponent(n);
            } catch (e) {
              throw new Error("invalid UTF8");
            }
            return n;
          case T.ScalarType.BYTES:
            if ("" === n) return new Uint8Array(0);
            if ("string" != typeof n) break;
            return t.protoBase64.dec(n);
        }
        throw new Error();
      }
      function S(e, n, a, s) {
        if (null === n) return "google.protobuf.NullValue" == e.typeName ? 0 : s ? e.values[0].no : f;
        switch (typeof n) {
          case "number":
            if (Number.isInteger(n)) return n;
            break;
          case "string":
            const s = e.findName(n);
            if (void 0 !== s) return s.no;
            if (a) return E;
        }
        throw new Error(`cannot decode enum ${e.typeName} from JSON: ${v(n)}`);
      }
      function I(e) {
        return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
      }
      function R(e, n, a) {
        if ("map" == e.kind) {
          (0, s.assert)("object" == typeof n && null != n);
          const o = {},
            t = Object.entries(n);
          switch (e.V.kind) {
            case "scalar":
              for (const [n, a] of t) o[n.toString()] = O(e.V.T, a);
              break;
            case "message":
              for (const [e, n] of t) o[e.toString()] = n.toJson(a);
              break;
            case "enum":
              const n = e.V.T;
              for (const [e, s] of t) o[e.toString()] = C(n, s, a.enumAsInteger);
          }
          return a.emitDefaultValues || t.length > 0 ? o : void 0;
        }
        if (e.repeated) {
          (0, s.assert)(Array.isArray(n));
          const o = [];
          switch (e.kind) {
            case "scalar":
              for (let a = 0; a < n.length; a++) o.push(O(e.T, n[a]));
              break;
            case "enum":
              for (let s = 0; s < n.length; s++) o.push(C(e.T, n[s], a.enumAsInteger));
              break;
            case "message":
              for (let e = 0; e < n.length; e++) o.push(n[e].toJson(a));
          }
          return a.emitDefaultValues || o.length > 0 ? o : void 0;
        }
        switch (e.kind) {
          case "scalar":
            return O(e.T, n);
          case "enum":
            return C(e.T, n, a.enumAsInteger);
          case "message":
            return (0, l.wrapField)(e.T, n).toJson(a);
        }
      }
      function C(e, n, a) {
        var o;
        if ((0, s.assert)("number" == typeof n), "google.protobuf.NullValue" == e.typeName) return null;
        if (a) return n;
        const t = e.findNumber(n);
        return null !== (o = null == t ? void 0 : t.name) && void 0 !== o ? o : n;
      }
      function O(e, n) {
        switch (e) {
          case T.ScalarType.INT32:
          case T.ScalarType.SFIXED32:
          case T.ScalarType.SINT32:
          case T.ScalarType.FIXED32:
          case T.ScalarType.UINT32:
            return (0, s.assert)("number" == typeof n), n;
          case T.ScalarType.FLOAT:
          case T.ScalarType.DOUBLE:
            return (0, s.assert)("number" == typeof n), Number.isNaN(n) ? "NaN" : n === Number.POSITIVE_INFINITY ? "Infinity" : n === Number.NEGATIVE_INFINITY ? "-Infinity" : n;
          case T.ScalarType.STRING:
            return (0, s.assert)("string" == typeof n), n;
          case T.ScalarType.BOOL:
            return (0, s.assert)("boolean" == typeof n), n;
          case T.ScalarType.UINT64:
          case T.ScalarType.FIXED64:
          case T.ScalarType.INT64:
          case T.ScalarType.SFIXED64:
          case T.ScalarType.SINT64:
            return (0, s.assert)("bigint" == typeof n || "string" == typeof n || "number" == typeof n), n.toString();
          case T.ScalarType.BYTES:
            return (0, s.assert)(n instanceof Uint8Array), t.protoBase64.enc(n);
        }
      }
      n.makeJsonFormat = function () {
        return {
          makeReadOptions: k,
          makeWriteOptions: g,
          readMessage(e, n, a, s) {
            if (null == n || Array.isArray(n) || "object" != typeof n) throw new Error(`cannot decode message ${e.typeName} from JSON: ${v(n)}`);
            s = null != s ? s : new e();
            const o = new Map(),
              t = a.typeRegistry;
            for (const [m, l] of Object.entries(n)) {
              const n = e.fields.findJsonName(m);
              if (n) {
                if (n.oneof) {
                  if (null === l && "scalar" == n.kind) continue;
                  const a = o.get(n.oneof);
                  if (void 0 !== a) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${n.oneof.name}" present: "${a}", "${m}"`);
                  o.set(n.oneof, m);
                }
                h(s, l, n, a, e);
              } else {
                let n = !1;
                if ((null == t ? void 0 : t.findExtension) && m.startsWith("[") && m.endsWith("]")) {
                  const o = t.findExtension(m.substring(1, m.length - 1));
                  if (o && o.extendee.typeName == e.typeName) {
                    n = !0;
                    const [e, t] = (0, r.createExtensionContainer)(o);
                    h(e, l, o.field, a, o), (0, i.setExtension)(s, o, t(), a);
                  }
                }
                if (!n && !a.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${m}" is unknown`);
              }
            }
            return s;
          },
          writeMessage(e, n) {
            const a = e.getType(),
              s = {};
            let o;
            try {
              for (o of a.fields.byNumber()) {
                if (!(0, m.isFieldSet)(o, e)) {
                  if (o.req) throw "required field not set";
                  if (!n.emitDefaultValues) continue;
                  if (!I(o)) continue;
                }
                const a = R(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], n);
                void 0 !== a && (s[n.useProtoFieldName ? o.name : o.jsonName] = a);
              }
              const t = n.typeRegistry;
              if (null == t ? void 0 : t.findExtensionFor) for (const o of a.runtime.bin.listUnknownFields(e)) {
                const r = t.findExtensionFor(a.typeName, o.no);
                if (r && (0, i.hasExtension)(e, r)) {
                  const a = (0, i.getExtension)(e, r, n),
                    o = R(r.field, a, n);
                  void 0 !== o && (s[r.field.jsonName] = o);
                }
              }
            } catch (e) {
              const n = o ? `cannot encode field ${a.typeName}.${o.name} to JSON` : `cannot encode message ${a.typeName} to JSON`,
                s = e instanceof Error ? e.message : String(e);
              throw new Error(n + (s.length > 0 ? `: ${s}` : ""));
            }
            return s;
          },
          readScalar: (e, n, a) => N(e, n, null != a ? a : T.LongType.BIGINT, !0),
          writeScalar(e, n, a) {
            if (void 0 !== n) return a || (0, c.isScalarZeroValue)(e, n) ? O(e, n) : void 0;
          },
          debug: v
        };
      };
    },
    4925(e, n, a) {
      n.makeMessageType = void 0;
      const s = a(9228);
      n.makeMessageType = function (e, n, a, o) {
        var t;
        const r = null !== (t = null == o ? void 0 : o.localName) && void 0 !== t ? t : n.substring(n.lastIndexOf(".") + 1),
          i = {
            [r]: function (n) {
              e.util.initFields(this), e.util.initPartial(n, this);
            }
          }[r];
        return Object.setPrototypeOf(i.prototype, new s.Message()), Object.assign(i, {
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
      function a(e, a) {
        const s = o(e);
        return a ? s : (0, n.safeObjectProperty)(l(s));
      }
      function s(e) {
        return a(e, !1);
      }
      function o(e) {
        let n = !1;
        const a = [];
        for (let s = 0; s < e.length; s++) {
          let o = e.charAt(s);
          switch (o) {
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
              a.push(o), n = !1;
              break;
            default:
              n && (n = !1, o = o.toUpperCase()), a.push(o);
          }
        }
        return a.join("");
      }
      n.safeIdentifier = n.safeObjectProperty = n.findEnumSharedPrefix = n.fieldJsonName = n.localOneofName = n.localFieldName = n.localName = void 0, n.localName = function (e) {
        switch (e.kind) {
          case "field":
            return a(e.name, void 0 !== e.oneof);
          case "oneof":
            return s(e.name);
          case "enum":
          case "message":
          case "service":
          case "extension":
            {
              const a = e.file.proto.package,
                s = void 0 === a ? 0 : a.length + 1,
                o = e.typeName.substring(s).replace(/\./g, "_");
              return (0, n.safeObjectProperty)((0, n.safeIdentifier)(o));
            }
          case "enum_value":
            {
              let a = e.name;
              const s = e.parent.sharedPrefix;
              return void 0 !== s && (a = a.substring(s.length)), (0, n.safeObjectProperty)(a);
            }
          case "rpc":
            {
              let a = e.name;
              return 0 == a.length ? a : (a = a[0].toLowerCase() + a.substring(1), (0, n.safeObjectProperty)(a));
            }
        }
      }, n.localFieldName = a, n.localOneofName = s, n.fieldJsonName = o, n.findEnumSharedPrefix = function (e, n) {
        const a = ((s = e).substring(0, 1) + s.substring(1).replace(/[A-Z]/g, e => "_" + e)).toLowerCase() + "_";
        var s;
        for (const e of n) {
          if (!e.toLowerCase().startsWith(a)) return;
          const n = e.substring(a.length);
          if (0 == n.length) return;
          if (/^\d/.test(n)) return;
        }
        return a;
      };
      const t = new Set(["break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "false", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "null", "return", "super", "switch", "this", "throw", "true", "try", "typeof", "var", "void", "while", "with", "yield", "enum", "implements", "interface", "let", "package", "private", "protected", "public", "static", "Object", "bigint", "number", "boolean", "string", "object", "globalThis", "Uint8Array", "Partial"]),
        r = new Set(["constructor", "toString", "toJSON", "valueOf"]),
        i = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
        m = e => `${e}$`,
        l = e => i.has(e) ? m(e) : e;
      n.safeObjectProperty = e => r.has(e) ? m(e) : e;
      n.safeIdentifier = e => t.has(e) ? m(e) : e;
    },
    8008(e, n, a) {
      n.makeProtoRuntime = void 0;
      const s = a(3586),
        o = a(4925),
        t = a(5409),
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
            return (0, o.makeMessageType)(this, e, n, a);
          },
          makeEnum: s.makeEnum,
          makeEnumType: s.makeEnumType,
          getEnumType: s.getEnumType,
          makeExtension(e, n, a) {
            return (0, t.makeExtension)(this, e, n, a);
          }
        };
      };
    },
    554(e, n, a) {
      n.clearField = n.isFieldSet = void 0;
      const s = a(4498);
      n.isFieldSet = function (e, n) {
        const a = e.localName;
        if (e.repeated) return n[a].length > 0;
        if (e.oneof) return n[e.oneof.localName].case === a;
        switch (e.kind) {
          case "enum":
          case "scalar":
            return e.opt || e.req ? void 0 !== n[a] : "enum" == e.kind ? n[a] !== e.T.values[0].no : !(0, s.isScalarZeroValue)(e.T, n[a]);
          case "message":
            return void 0 !== n[a];
          case "map":
            return Object.keys(n[a]).length > 0;
        }
      }, n.clearField = function (e, n) {
        const a = e.localName,
          o = !e.opt && !e.req;
        if (e.repeated) n[a] = [];else if (e.oneof) n[e.oneof.localName] = {
          case: void 0
        };else switch (e.kind) {
          case "map":
            n[a] = {};
            break;
          case "enum":
            n[a] = o ? e.T.values[0].no : void 0;
            break;
          case "scalar":
            n[a] = o ? (0, s.scalarZeroValue)(e.T, e.L) : void 0;
            break;
          case "message":
            n[a] = void 0;
        }
      };
    },
    9125(e, n, a) {
      n.reifyWkt = void 0;
      const s = a(4411);
      n.reifyWkt = function (e) {
        switch (e.typeName) {
          case "google.protobuf.Any":
            {
              const n = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.STRING),
                a = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.BYTES);
              if (n && a) return {
                typeName: e.typeName,
                typeUrl: n,
                value: a
              };
              break;
            }
          case "google.protobuf.Timestamp":
            {
              const n = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.INT64),
                a = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.INT32);
              if (n && a) return {
                typeName: e.typeName,
                seconds: n,
                nanos: a
              };
              break;
            }
          case "google.protobuf.Duration":
            {
              const n = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.INT64),
                a = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.INT32);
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
              const o = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.DOUBLE && e.oneof === n),
                t = e.fields.find(e => 3 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.STRING && e.oneof === n),
                r = e.fields.find(e => 4 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.BOOL && e.oneof === n),
                i = e.fields.find(e => 5 == e.number && e.oneof === n);
              if ("message" !== (null == i ? void 0 : i.fieldKind) || "google.protobuf.Struct" !== i.message.typeName) return;
              const m = e.fields.find(e => 6 == e.number && e.oneof === n);
              if ("message" !== (null == m ? void 0 : m.fieldKind) || "google.protobuf.ListValue" !== m.message.typeName) return;
              if (n && o && t && r) return {
                typeName: e.typeName,
                kind: n,
                nullValue: a,
                numberValue: o,
                stringValue: t,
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
              const n = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === s.ScalarType.STRING && e.repeated);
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
      n.isScalarZeroValue = n.scalarZeroValue = n.scalarEquals = void 0;
      const s = a(7727),
        o = a(4411);
      n.scalarEquals = function (e, n, a) {
        if (n === a) return !0;
        if (e == o.ScalarType.BYTES) {
          if (!(n instanceof Uint8Array && a instanceof Uint8Array)) return !1;
          if (n.length !== a.length) return !1;
          for (let e = 0; e < n.length; e++) if (n[e] !== a[e]) return !1;
          return !0;
        }
        switch (e) {
          case o.ScalarType.UINT64:
          case o.ScalarType.FIXED64:
          case o.ScalarType.INT64:
          case o.ScalarType.SFIXED64:
          case o.ScalarType.SINT64:
            return n == a;
        }
        return !1;
      }, n.scalarZeroValue = function (e, n) {
        switch (e) {
          case o.ScalarType.BOOL:
            return !1;
          case o.ScalarType.UINT64:
          case o.ScalarType.FIXED64:
          case o.ScalarType.INT64:
          case o.ScalarType.SFIXED64:
          case o.ScalarType.SINT64:
            return 0 == n ? s.protoInt64.zero : "0";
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
      }, n.isScalarZeroValue = function (e, n) {
        switch (e) {
          case o.ScalarType.BOOL:
            return !1 === n;
          case o.ScalarType.STRING:
            return "" === n;
          case o.ScalarType.BYTES:
            return n instanceof Uint8Array && !n.byteLength;
          default:
            return 0 == n;
        }
      };
    }