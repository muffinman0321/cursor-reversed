5409(t, r, e) {
      "use strict";

      r.filterUnknownFields = r.createExtensionContainer = r.makeExtension = void 0;
      const n = e(4498);
      r.makeExtension = function (t, r, e, n) {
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
      }, r.createExtensionContainer = function (t) {
        const r = t.field.localName,
          e = Object.create(null);
        return e[r] = function (t) {
          const r = t.field;
          if (r.repeated) return [];
          if (void 0 !== r.default) return r.default;
          switch (r.kind) {
            case "enum":
              return r.T.values[0].no;
            case "scalar":
              return (0, n.scalarZeroValue)(r.T, r.L);
            case "message":
              const t = r.T,
                e = new t();
              return t.fieldWrapper ? t.fieldWrapper.unwrapField(e) : e;
            case "map":
              throw "map fields are not allowed to be extensions";
          }
        }(t), [e, () => e[r]];
      }, r.filterUnknownFields = function (t, r) {
        if (!r.repeated && ("enum" == r.kind || "scalar" == r.kind)) {
          for (let e = t.length - 1; e >= 0; --e) if (t[e].no == r.no) return [t[e]];
          return [];
        }
        return t.filter(t => t.no === r.no);
      };
    },
    7744(t, r, e) {
      "use strict";

      r.createFeatureResolver = void 0;
      const n = e(8939),
        s = e(6625);
      r.createFeatureResolver = function (t, r, e) {
        var i;
        const o = null != r ? r : (a = e, n.FeatureSetDefaults.fromBinary(s.protoBase64.dec("ChMY5gciACoMCAEQAhgCIAMoATACChMY5wciACoMCAIQARgBIAIoATABChMY6AciDAgBEAEYASACKAEwASoAIOYHKOgH"), a));
        var a;
        const u = o.minimumEdition,
          c = o.maximumEdition;
        if (void 0 === u || void 0 === c || o.defaults.some(t => void 0 === t.edition)) throw new Error("Invalid FeatureSetDefaults");
        if (t < u) throw new Error(`Edition ${n.Edition[t]} is earlier than the minimum supported edition ${n.Edition[u]}`);
        if (c < t) throw new Error(`Edition ${n.Edition[t]} is later than the maximum supported edition ${n.Edition[c]}`);
        let l;
        for (const r of o.defaults) {
          const e = null !== (i = r.edition) && void 0 !== i ? i : 0;
          if (e > t) continue;
          if (void 0 !== l && l.e > e) continue;
          let s;
          r.fixedFeatures && r.overridableFeatures ? (s = r.fixedFeatures, s.fromBinary(r.overridableFeatures.toBinary())) : s = r.fixedFeatures ? r.fixedFeatures : r.overridableFeatures ? r.overridableFeatures : new n.FeatureSet(), l = {
            e,
            f: s
          };
        }
        if (void 0 === l) throw new Error(`No valid default found for edition ${n.Edition[t]}`);
        const m = l.f.toBinary(e);
        return (...r) => {
          const s = n.FeatureSet.fromBinary(m, e);
          for (const t of r) void 0 !== t && s.fromBinary(t.toBinary(e), e);
          if (!function (t) {
            for (const r of n.FeatureSet.fields.list()) {
              const e = t[r.localName];
              if (void 0 === e) return !1;
              if ("enum" == r.kind && 0 === e) return !1;
            }
            return !0;
          }(s)) throw new Error(`Invalid FeatureSet for edition ${n.Edition[t]}`);
          return s;
        };
      };
    },
    4708(t, r) {
      "use strict";

      r.InternalFieldList = void 0;
      r.InternalFieldList = class {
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
      };
    },
    4893(t, r, e) {
      "use strict";

      r.normalizeFieldInfos = void 0;
      const n = e(3255),
        s = e(2883),
        i = e(4411);
      r.normalizeFieldInfos = function (t, r) {
        var e, o, a, u, c, l;
        const m = [];
        let d;
        for (const f of "function" == typeof t ? t() : t) {
          const t = f;
          if (t.localName = (0, s.localFieldName)(f.name, void 0 !== f.oneof), t.jsonName = null !== (e = f.jsonName) && void 0 !== e ? e : (0, s.fieldJsonName)(f.name), t.repeated = null !== (o = f.repeated) && void 0 !== o && o, "scalar" == f.kind && (t.L = null !== (a = f.L) && void 0 !== a ? a : i.LongType.BIGINT), t.delimited = null !== (u = f.delimited) && void 0 !== u && u, t.req = null !== (c = f.req) && void 0 !== c && c, t.opt = null !== (l = f.opt) && void 0 !== l && l, void 0 === f.packed && (t.packed = !!r && ("enum" == f.kind || "scalar" == f.kind && f.T != i.ScalarType.BYTES && f.T != i.ScalarType.STRING)), void 0 !== f.oneof) {
            const r = "string" == typeof f.oneof ? f.oneof : f.oneof.name;
            d && d.name == r || (d = new n.InternalOneofInfo(r)), t.oneof = d, d.addField(t);
          }
          m.push(t);
        }
        return m;
      };
    },
    3721(t, r, e) {
      "use strict";

      r.getUnwrappedFieldType = r.wrapField = void 0;
      const n = e(4411),
        s = e(3457);
      r.wrapField = function (t, r) {
        return (0, s.isMessage)(r) || !t.fieldWrapper ? r : t.fieldWrapper.wrapField(r);
      }, r.getUnwrappedFieldType = function (t) {
        if ("message" === t.fieldKind && !t.repeated && null == t.oneof) return i[t.message.typeName];
      };
      const i = {
        "google.protobuf.DoubleValue": n.ScalarType.DOUBLE,
        "google.protobuf.FloatValue": n.ScalarType.FLOAT,
        "google.protobuf.Int64Value": n.ScalarType.INT64,
        "google.protobuf.UInt64Value": n.ScalarType.UINT64,
        "google.protobuf.Int32Value": n.ScalarType.INT32,
        "google.protobuf.UInt32Value": n.ScalarType.UINT32,
        "google.protobuf.BoolValue": n.ScalarType.BOOL,
        "google.protobuf.StringValue": n.ScalarType.STRING,
        "google.protobuf.BytesValue": n.ScalarType.BYTES
      };
    },
    3255(t, r, e) {
      "use strict";

      r.InternalOneofInfo = void 0;
      const n = e(2883),
        s = e(3401);
      r.InternalOneofInfo = class {
        constructor(t) {
          this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = t, this.localName = (0, n.localOneofName)(t);
        }
        addField(t) {
          (0, s.assert)(t.oneof === this, `field ${t.name} not one of ${this.name}`), this.fields.push(t);
        }
        findField(t) {
          if (!this._lookup) {
            this._lookup = Object.create(null);
            for (let t = 0; t < this.fields.length; t++) this._lookup[this.fields[t].localName] = this.fields[t];
          }
          return this._lookup[t];
        }
      };
    },
    929(t, r, e) {
      "use strict";

      r.makeJsonFormat = void 0;
      const n = e(3401),
        s = e(7727),
        i = e(6625),
        o = e(5409),
        a = e(2212),
        u = e(554),
        c = e(3721),
        l = e(4498),
        m = e(4498),
        d = e(4411),
        f = e(3457),
        p = {
          ignoreUnknownFields: !1
        },
        h = {
          emitDefaultValues: !1,
          enumAsInteger: !1,
          useProtoFieldName: !1,
          prettySpaces: 0
        };
      function g(t) {
        return t ? Object.assign(Object.assign({}, p), t) : p;
      }
      function _(t) {
        return t ? Object.assign(Object.assign({}, h), t) : h;
      }
      const y = Symbol(),
        w = Symbol();
      function J(t) {
        if (null === t) return "null";
        switch (typeof t) {
          case "object":
            return Array.isArray(t) ? "array" : "object";
          case "string":
            return t.length > 100 ? "string" : `"${t.split('"').join('\\"')}"`;
          default:
            return String(t);
        }
      }
      function S(t, r, e, s, i) {
        let o = e.localName;
        if (e.repeated) {
          if ((0, n.assert)("map" != e.kind), null === r) return;
          if (!Array.isArray(r)) throw new Error(`cannot decode field ${i.typeName}.${e.name} from JSON: ${J(r)}`);
          const a = t[o];
          for (const t of r) {
            if (null === t) throw new Error(`cannot decode field ${i.typeName}.${e.name} from JSON: ${J(t)}`);
            switch (e.kind) {
              case "message":
                a.push(e.T.fromJson(t, s));
                break;
              case "enum":
                const r = b(e.T, t, s.ignoreUnknownFields, !0);
                r !== w && a.push(r);
                break;
              case "scalar":
                try {
                  a.push(q(e.T, t, e.L, !0));
                } catch (r) {
                  let n = `cannot decode field ${i.typeName}.${e.name} from JSON: ${J(t)}`;
                  throw r instanceof Error && r.message.length > 0 && (n += `: ${r.message}`), new Error(n);
                }
            }
          }
        } else if ("map" == e.kind) {
          if (null === r) return;
          if ("object" != typeof r || Array.isArray(r)) throw new Error(`cannot decode field ${i.typeName}.${e.name} from JSON: ${J(r)}`);
          const n = t[o];
          for (const [t, o] of Object.entries(r)) {
            if (null === o) throw new Error(`cannot decode field ${i.typeName}.${e.name} from JSON: map value null`);
            let a;
            try {
              a = B(e.K, t);
            } catch (t) {
              let n = `cannot decode map key for field ${i.typeName}.${e.name} from JSON: ${J(r)}`;
              throw t instanceof Error && t.message.length > 0 && (n += `: ${t.message}`), new Error(n);
            }
            switch (e.V.kind) {
              case "message":
                n[a] = e.V.T.fromJson(o, s);
                break;
              case "enum":
                const t = b(e.V.T, o, s.ignoreUnknownFields, !0);
                t !== w && (n[a] = t);
                break;
              case "scalar":
                try {
                  n[a] = q(e.V.T, o, d.LongType.BIGINT, !0);
                } catch (t) {
                  let n = `cannot decode map value for field ${i.typeName}.${e.name} from JSON: ${J(r)}`;
                  throw t instanceof Error && t.message.length > 0 && (n += `: ${t.message}`), new Error(n);
                }
            }
          }
        } else switch (e.oneof && (t = t[e.oneof.localName] = {
          case: o
        }, o = "value"), e.kind) {
          case "message":
            const n = e.T;
            if (null === r && "google.protobuf.Value" != n.typeName) return;
            let a = t[o];
            (0, f.isMessage)(a) ? a.fromJson(r, s) : (t[o] = a = n.fromJson(r, s), n.fieldWrapper && !e.oneof && (t[o] = n.fieldWrapper.unwrapField(a)));
            break;
          case "enum":
            const c = b(e.T, r, s.ignoreUnknownFields, !1);
            switch (c) {
              case y:
                (0, u.clearField)(e, t);
                break;
              case w:
                break;
              default:
                t[o] = c;
            }
            break;
          case "scalar":
            try {
              const n = q(e.T, r, e.L, !1);
              if (n === y) (0, u.clearField)(e, t);else t[o] = n;
            } catch (t) {
              let n = `cannot decode field ${i.typeName}.${e.name} from JSON: ${J(r)}`;
              throw t instanceof Error && t.message.length > 0 && (n += `: ${t.message}`), new Error(n);
            }
        }
      }
      function B(t, r) {
        if (t === d.ScalarType.BOOL) switch (r) {
          case "true":
            r = !0;
            break;
          case "false":
            r = !1;
        }
        return q(t, r, d.LongType.BIGINT, !0).toString();
      }
      function q(t, r, e, o) {
        if (null === r) return o ? (0, l.scalarZeroValue)(t, e) : y;
        switch (t) {
          case d.ScalarType.DOUBLE:
          case d.ScalarType.FLOAT:
            if ("NaN" === r) return Number.NaN;
            if ("Infinity" === r) return Number.POSITIVE_INFINITY;
            if ("-Infinity" === r) return Number.NEGATIVE_INFINITY;
            if ("" === r) break;
            if ("string" == typeof r && r.trim().length !== r.length) break;
            if ("string" != typeof r && "number" != typeof r) break;
            const o = Number(r);
            if (Number.isNaN(o)) break;
            if (!Number.isFinite(o)) break;
            return t == d.ScalarType.FLOAT && (0, n.assertFloat32)(o), o;
          case d.ScalarType.INT32:
          case d.ScalarType.FIXED32:
          case d.ScalarType.SFIXED32:
          case d.ScalarType.SINT32:
          case d.ScalarType.UINT32:
            let a;
            if ("number" == typeof r ? a = r : "string" == typeof r && r.length > 0 && r.trim().length === r.length && (a = Number(r)), void 0 === a) break;
            return t == d.ScalarType.UINT32 || t == d.ScalarType.FIXED32 ? (0, n.assertUInt32)(a) : (0, n.assertInt32)(a), a;
          case d.ScalarType.INT64:
          case d.ScalarType.SFIXED64:
          case d.ScalarType.SINT64:
            if ("number" != typeof r && "string" != typeof r) break;
            const u = s.protoInt64.parse(r);
            return e ? u.toString() : u;
          case d.ScalarType.FIXED64:
          case d.ScalarType.UINT64:
            if ("number" != typeof r && "string" != typeof r) break;
            const c = s.protoInt64.uParse(r);
            return e ? c.toString() : c;
          case d.ScalarType.BOOL:
            if ("boolean" != typeof r) break;
            return r;
          case d.ScalarType.STRING:
            if ("string" != typeof r) break;
            try {
              encodeURIComponent(r);
            } catch (t) {
              throw new Error("invalid UTF8");
            }
            return r;
          case d.ScalarType.BYTES:
            if ("" === r) return new Uint8Array(0);
            if ("string" != typeof r) break;
            return i.protoBase64.dec(r);
        }
        throw new Error();
      }
      function b(t, r, e, n) {
        if (null === r) return "google.protobuf.NullValue" == t.typeName ? 0 : n ? t.values[0].no : y;
        switch (typeof r) {
          case "number":
            if (Number.isInteger(r)) return r;
            break;
          case "string":
            const n = t.findName(r);
            if (void 0 !== n) return n.no;
            if (e) return w;
        }
        throw new Error(`cannot decode enum ${t.typeName} from JSON: ${J(r)}`);
      }
      function v(t) {
        return !(!t.repeated && "map" != t.kind) || !t.oneof && "message" != t.kind && !t.opt && !t.req;
      }
      function k(t, r, e) {
        if ("map" == t.kind) {
          (0, n.assert)("object" == typeof r && null != r);
          const s = {},
            i = Object.entries(r);
          switch (t.V.kind) {
            case "scalar":
              for (const [r, e] of i) s[r.toString()] = I(t.V.T, e);
              break;
            case "message":
              for (const [t, r] of i) s[t.toString()] = r.toJson(e);
              break;
            case "enum":
              const r = t.V.T;
              for (const [t, n] of i) s[t.toString()] = P(r, n, e.enumAsInteger);
          }
          return e.emitDefaultValues || i.length > 0 ? s : void 0;
        }
        if (t.repeated) {
          (0, n.assert)(Array.isArray(r));
          const s = [];
          switch (t.kind) {
            case "scalar":
              for (let e = 0; e < r.length; e++) s.push(I(t.T, r[e]));
              break;
            case "enum":
              for (let n = 0; n < r.length; n++) s.push(P(t.T, r[n], e.enumAsInteger));
              break;
            case "message":
              for (let t = 0; t < r.length; t++) s.push(r[t].toJson(e));
          }
          return e.emitDefaultValues || s.length > 0 ? s : void 0;
        }
        switch (t.kind) {
          case "scalar":
            return I(t.T, r);
          case "enum":
            return P(t.T, r, e.enumAsInteger);
          case "message":
            return (0, c.wrapField)(t.T, r).toJson(e);
        }
      }
      function P(t, r, e) {
        var s;
        if ((0, n.assert)("number" == typeof r), "google.protobuf.NullValue" == t.typeName) return null;
        if (e) return r;
        const i = t.findNumber(r);
        return null !== (s = null == i ? void 0 : i.name) && void 0 !== s ? s : r;
      }
      function I(t, r) {
        switch (t) {
          case d.ScalarType.INT32:
          case d.ScalarType.SFIXED32:
          case d.ScalarType.SINT32:
          case d.ScalarType.FIXED32:
          case d.ScalarType.UINT32:
            return (0, n.assert)("number" == typeof r), r;
          case d.ScalarType.FLOAT:
          case d.ScalarType.DOUBLE:
            return (0, n.assert)("number" == typeof r), Number.isNaN(r) ? "NaN" : r === Number.POSITIVE_INFINITY ? "Infinity" : r === Number.NEGATIVE_INFINITY ? "-Infinity" : r;
          case d.ScalarType.STRING:
            return (0, n.assert)("string" == typeof r), r;
          case d.ScalarType.BOOL:
            return (0, n.assert)("boolean" == typeof r), r;
          case d.ScalarType.UINT64:
          case d.ScalarType.FIXED64:
          case d.ScalarType.INT64:
          case d.ScalarType.SFIXED64:
          case d.ScalarType.SINT64:
            return (0, n.assert)("bigint" == typeof r || "string" == typeof r || "number" == typeof r), r.toString();
          case d.ScalarType.BYTES:
            return (0, n.assert)(r instanceof Uint8Array), i.protoBase64.enc(r);
        }
      }
      r.makeJsonFormat = function () {
        return {
          makeReadOptions: g,
          makeWriteOptions: _,
          readMessage(t, r, e, n) {
            if (null == r || Array.isArray(r) || "object" != typeof r) throw new Error(`cannot decode message ${t.typeName} from JSON: ${J(r)}`);
            n = null != n ? n : new t();
            const s = new Map(),
              i = e.typeRegistry;
            for (const [u, c] of Object.entries(r)) {
              const r = t.fields.findJsonName(u);
              if (r) {
                if (r.oneof) {
                  if (null === c && "scalar" == r.kind) continue;
                  const e = s.get(r.oneof);
                  if (void 0 !== e) throw new Error(`cannot decode message ${t.typeName} from JSON: multiple keys for oneof "${r.oneof.name}" present: "${e}", "${u}"`);
                  s.set(r.oneof, u);
                }
                S(n, c, r, e, t);
              } else {
                let r = !1;
                if ((null == i ? void 0 : i.findExtension) && u.startsWith("[") && u.endsWith("]")) {
                  const s = i.findExtension(u.substring(1, u.length - 1));
                  if (s && s.extendee.typeName == t.typeName) {
                    r = !0;
                    const [t, i] = (0, o.createExtensionContainer)(s);
                    S(t, c, s.field, e, s), (0, a.setExtension)(n, s, i(), e);
                  }
                }
                if (!r && !e.ignoreUnknownFields) throw new Error(`cannot decode message ${t.typeName} from JSON: key "${u}" is unknown`);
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
                if (!(0, u.isFieldSet)(s, t)) {
                  if (s.req) throw "required field not set";
                  if (!r.emitDefaultValues) continue;
                  if (!v(s)) continue;
                }
                const e = k(s, s.oneof ? t[s.oneof.localName].value : t[s.localName], r);
                void 0 !== e && (n[r.useProtoFieldName ? s.name : s.jsonName] = e);
              }
              const i = r.typeRegistry;
              if (null == i ? void 0 : i.findExtensionFor) for (const s of e.runtime.bin.listUnknownFields(t)) {
                const o = i.findExtensionFor(e.typeName, s.no);
                if (o && (0, a.hasExtension)(t, o)) {
                  const e = (0, a.getExtension)(t, o, r),
                    s = k(o.field, e, r);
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
          readScalar: (t, r, e) => q(t, r, null != e ? e : d.LongType.BIGINT, !0),
          writeScalar(t, r, e) {
            if (void 0 !== r) return e || (0, m.isScalarZeroValue)(t, r) ? I(t, r) : void 0;
          },
          debug: J
        };
      };
    },
    4925(t, r, e) {
      "use strict";

      r.makeMessageType = void 0;
      const n = e(9228);
      r.makeMessageType = function (t, r, e, s) {
        var i;
        const o = null !== (i = null == s ? void 0 : s.localName) && void 0 !== i ? i : r.substring(r.lastIndexOf(".") + 1),
          a = {
            [o]: function (r) {
              t.util.initFields(this), t.util.initPartial(r, this);
            }
          }[o];
        return Object.setPrototypeOf(a.prototype, new n.Message()), Object.assign(a, {
          runtime: t,
          typeName: r,
          fields: t.util.newFieldList(e),
          fromBinary: (t, r) => new a().fromBinary(t, r),
          fromJson: (t, r) => new a().fromJson(t, r),
          fromJsonString: (t, r) => new a().fromJsonString(t, r),
          equals: (r, e) => t.util.equals(a, r, e)
        }), a;
      };
    },
    2883(t, r) {
      "use strict";

      function e(t, e) {
        const n = s(t);
        return e ? n : (0, r.safeObjectProperty)(c(n));
      }
      function n(t) {
        return e(t, !1);
      }
      function s(t) {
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
      r.safeIdentifier = r.safeObjectProperty = r.findEnumSharedPrefix = r.fieldJsonName = r.localOneofName = r.localFieldName = r.localName = void 0, r.localName = function (t) {
        switch (t.kind) {
          case "field":
            return e(t.name, void 0 !== t.oneof);
          case "oneof":
            return n(t.name);
          case "enum":
          case "message":
          case "service":
          case "extension":
            {
              const e = t.file.proto.package,
                n = void 0 === e ? 0 : e.length + 1,
                s = t.typeName.substring(n).replace(/\./g, "_");
              return (0, r.safeObjectProperty)((0, r.safeIdentifier)(s));
            }
          case "enum_value":
            {
              let e = t.name;
              const n = t.parent.sharedPrefix;
              return void 0 !== n && (e = e.substring(n.length)), (0, r.safeObjectProperty)(e);
            }
          case "rpc":
            {
              let e = t.name;
              return 0 == e.length ? e : (e = e[0].toLowerCase() + e.substring(1), (0, r.safeObjectProperty)(e));
            }
        }
      }, r.localFieldName = e, r.localOneofName = n, r.fieldJsonName = s, r.findEnumSharedPrefix = function (t, r) {
        const e = ((n = t).substring(0, 1) + n.substring(1).replace(/[A-Z]/g, t => "_" + t)).toLowerCase() + "_";
        var n;
        for (const t of r) {
          if (!t.toLowerCase().startsWith(e)) return;
          const r = t.substring(e.length);
          if (0 == r.length) return;
          if (/^\d/.test(r)) return;
        }
        return e;
      };
      const i = new Set(["break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "false", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "null", "return", "super", "switch", "this", "throw", "true", "try", "typeof", "var", "void", "while", "with", "yield", "enum", "implements", "interface", "let", "package", "private", "protected", "public", "static", "Object", "bigint", "number", "boolean", "string", "object", "globalThis", "Uint8Array", "Partial"]),
        o = new Set(["constructor", "toString", "toJSON", "valueOf"]),
        a = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
        u = t => `${t}$`,
        c = t => a.has(t) ? u(t) : t;
      r.safeObjectProperty = t => o.has(t) ? u(t) : t;
      r.safeIdentifier = t => i.has(t) ? u(t) : t;
    },
    8008(t, r, e) {
      "use strict";

      r.makeProtoRuntime = void 0;
      const n = e(3586),
        s = e(4925),
        i = e(5409),
        o = e(929),
        a = e(4052),
        u = e(9673);
      r.makeProtoRuntime = function (t, r, e) {
        return {
          syntax: t,
          json: (0, o.makeJsonFormat)(),
          bin: (0, a.makeBinaryFormat)(),
          util: Object.assign(Object.assign({}, (0, u.makeUtilCommon)()), {
            newFieldList: r,
            initFields: e
          }),
          makeMessageType(t, r, e) {
            return (0, s.makeMessageType)(this, t, r, e);
          },
          makeEnum: n.makeEnum,
          makeEnumType: n.makeEnumType,
          getEnumType: n.getEnumType,
          makeExtension(t, r, e) {
            return (0, i.makeExtension)(this, t, r, e);
          }
        };
      };
    },
    554(t, r, e) {
      "use strict";

      r.clearField = r.isFieldSet = void 0;
      const n = e(4498);
      r.isFieldSet = function (t, r) {
        const e = t.localName;
        if (t.repeated) return r[e].length > 0;
        if (t.oneof) return r[t.oneof.localName].case === e;
        switch (t.kind) {
          case "enum":
          case "scalar":
            return t.opt || t.req ? void 0 !== r[e] : "enum" == t.kind ? r[e] !== t.T.values[0].no : !(0, n.isScalarZeroValue)(t.T, r[e]);
          case "message":
            return void 0 !== r[e];
          case "map":
            return Object.keys(r[e]).length > 0;
        }
      }, r.clearField = function (t, r) {
        const e = t.localName,
          s = !t.opt && !t.req;
        if (t.repeated) r[e] = [];else if (t.oneof) r[t.oneof.localName] = {
          case: void 0
        };else switch (t.kind) {
          case "map":
            r[e] = {};
            break;
          case "enum":
            r[e] = s ? t.T.values[0].no : void 0;
            break;
          case "scalar":
            r[e] = s ? (0, n.scalarZeroValue)(t.T, t.L) : void 0;
            break;
          case "message":
            r[e] = void 0;
        }
      };
    },
    9125(t, r, e) {
      "use strict";

      r.reifyWkt = void 0;
      const n = e(4411);
      r.reifyWkt = function (t) {
        switch (t.typeName) {
          case "google.protobuf.Any":
            {
              const r = t.fields.find(t => 1 == t.number && "scalar" == t.fieldKind && t.scalar === n.ScalarType.STRING),
                e = t.fields.find(t => 2 == t.number && "scalar" == t.fieldKind && t.scalar === n.ScalarType.BYTES);
              if (r && e) return {
                typeName: t.typeName,
                typeUrl: r,
                value: e
              };
              break;
            }
          case "google.protobuf.Timestamp":
            {
              const r = t.fields.find(t => 1 == t.number && "scalar" == t.fieldKind && t.scalar === n.ScalarType.INT64),
                e = t.fields.find(t => 2 == t.number && "scalar" == t.fieldKind && t.scalar === n.ScalarType.INT32);
              if (r && e) return {
                typeName: t.typeName,
                seconds: r,
                nanos: e
              };
              break;
            }
          case "google.protobuf.Duration":
            {
              const r = t.fields.find(t => 1 == t.number && "scalar" == t.fieldKind && t.scalar === n.ScalarType.INT64),
                e = t.fields.find(t => 2 == t.number && "scalar" == t.fieldKind && t.scalar === n.ScalarType.INT32);
              if (r && e) return {
                typeName: t.typeName,
                seconds: r,
                nanos: e
              };
              break;
            }
          case "google.protobuf.Struct":
            {
              const r = t.fields.find(t => 1 == t.number && !t.repeated);
              if ("map" !== (null == r ? void 0 : r.fieldKind) || "message" !== r.mapValue.kind || "google.protobuf.Value" !== r.mapValue.message.typeName) break;
              return {
                typeName: t.typeName,
                fields: r
              };
            }
          case "google.protobuf.Value":
            {
              const r = t.oneofs.find(t => "kind" === t.name),
                e = t.fields.find(t => 1 == t.number && t.oneof === r);
              if ("enum" !== (null == e ? void 0 : e.fieldKind) || "google.protobuf.NullValue" !== e.enum.typeName) return;
              const s = t.fields.find(t => 2 == t.number && "scalar" == t.fieldKind && t.scalar === n.ScalarType.DOUBLE && t.oneof === r),
                i = t.fields.find(t => 3 == t.number && "scalar" == t.fieldKind && t.scalar === n.ScalarType.STRING && t.oneof === r),
                o = t.fields.find(t => 4 == t.number && "scalar" == t.fieldKind && t.scalar === n.ScalarType.BOOL && t.oneof === r),
                a = t.fields.find(t => 5 == t.number && t.oneof === r);
              if ("message" !== (null == a ? void 0 : a.fieldKind) || "google.protobuf.Struct" !== a.message.typeName) return;
              const u = t.fields.find(t => 6 == t.number && t.oneof === r);
              if ("message" !== (null == u ? void 0 : u.fieldKind) || "google.protobuf.ListValue" !== u.message.typeName) return;
              if (r && s && i && o) return {
                typeName: t.typeName,
                kind: r,
                nullValue: e,
                numberValue: s,
                stringValue: i,
                boolValue: o,
                structValue: a,
                listValue: u
              };
              break;
            }
          case "google.protobuf.ListValue":
            {
              const r = t.fields.find(t => 1 == t.number && t.repeated);
              if ("message" != (null == r ? void 0 : r.fieldKind) || "google.protobuf.Value" !== r.message.typeName) break;
              return {
                typeName: t.typeName,
                values: r
              };
            }
          case "google.protobuf.FieldMask":
            {
              const r = t.fields.find(t => 1 == t.number && "scalar" == t.fieldKind && t.scalar === n.ScalarType.STRING && t.repeated);
              if (r) return {
                typeName: t.typeName,
                paths: r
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
              const r = t.fields.find(t => 1 == t.number && "value" == t.name);
              if (!r) break;
              if ("scalar" !== r.fieldKind) break;
              return {
                typeName: t.typeName,
                value: r
              };
            }
        }
      };
    },
    4498(t, r, e) {
      "use strict";

      r.isScalarZeroValue = r.scalarZeroValue = r.scalarEquals = void 0;
      const n = e(7727),
        s = e(4411);
      r.scalarEquals = function (t, r, e) {
        if (r === e) return !0;
        if (t == s.ScalarType.BYTES) {
          if (!(r instanceof Uint8Array && e instanceof Uint8Array)) return !1;
          if (r.length !== e.length) return !1;
          for (let t = 0; t < r.length; t++) if (r[t] !== e[t]) return !1;
          return !0;
        }
        switch (t) {
          case s.ScalarType.UINT64:
          case s.ScalarType.FIXED64:
          case s.ScalarType.INT64:
          case s.ScalarType.SFIXED64:
          case s.ScalarType.SINT64:
            return r == e;
        }
        return !1;
      }, r.scalarZeroValue = function (t, r) {
        switch (t) {
          case s.ScalarType.BOOL:
            return !1;
          case s.ScalarType.UINT64:
          case s.ScalarType.FIXED64:
          case s.ScalarType.INT64:
          case s.ScalarType.SFIXED64:
          case s.ScalarType.SINT64:
            return 0 == r ? n.protoInt64.zero : "0";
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
      }, r.isScalarZeroValue = function (t, r) {
        switch (t) {
          case s.ScalarType.BOOL:
            return !1 === r;
          case s.ScalarType.STRING:
            return "" === r;
          case s.ScalarType.BYTES:
            return r instanceof Uint8Array && !r.byteLength;
          default:
            return 0 == r;
        }
      };
    }