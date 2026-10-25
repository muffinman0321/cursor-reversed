5409(e, t, n) {
      "use strict";

      t.filterUnknownFields = t.createExtensionContainer = t.makeExtension = void 0;
      const r = n(4498);
      t.makeExtension = function (e, t, n, r) {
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
      }, t.createExtensionContainer = function (e) {
        const t = e.field.localName,
          n = Object.create(null);
        return n[t] = function (e) {
          const t = e.field;
          if (t.repeated) return [];
          if (void 0 !== t.default) return t.default;
          switch (t.kind) {
            case "enum":
              return t.T.values[0].no;
            case "scalar":
              return (0, r.scalarZeroValue)(t.T, t.L);
            case "message":
              const e = t.T,
                n = new e();
              return e.fieldWrapper ? e.fieldWrapper.unwrapField(n) : n;
            case "map":
              throw "map fields are not allowed to be extensions";
          }
        }(e), [n, () => n[t]];
      }, t.filterUnknownFields = function (e, t) {
        if (!t.repeated && ("enum" == t.kind || "scalar" == t.kind)) {
          for (let n = e.length - 1; n >= 0; --n) if (e[n].no == t.no) return [e[n]];
          return [];
        }
        return e.filter(e => e.no === t.no);
      };
    },
    7744(e, t, n) {
      "use strict";

      t.createFeatureResolver = void 0;
      const r = n(8939),
        o = n(6625);
      t.createFeatureResolver = function (e, t, n) {
        var i;
        const s = null != t ? t : (a = n, r.FeatureSetDefaults.fromBinary(o.protoBase64.dec("ChMY5gciACoMCAEQAhgCIAMoATACChMY5wciACoMCAIQARgBIAIoATABChMY6AciDAgBEAEYASACKAEwASoAIOYHKOgH"), a));
        var a;
        const u = s.minimumEdition,
          l = s.maximumEdition;
        if (void 0 === u || void 0 === l || s.defaults.some(e => void 0 === e.edition)) throw new Error("Invalid FeatureSetDefaults");
        if (e < u) throw new Error(`Edition ${r.Edition[e]} is earlier than the minimum supported edition ${r.Edition[u]}`);
        if (l < e) throw new Error(`Edition ${r.Edition[e]} is later than the maximum supported edition ${r.Edition[l]}`);
        let c;
        for (const t of s.defaults) {
          const n = null !== (i = t.edition) && void 0 !== i ? i : 0;
          if (n > e) continue;
          if (void 0 !== c && c.e > n) continue;
          let o;
          t.fixedFeatures && t.overridableFeatures ? (o = t.fixedFeatures, o.fromBinary(t.overridableFeatures.toBinary())) : o = t.fixedFeatures ? t.fixedFeatures : t.overridableFeatures ? t.overridableFeatures : new r.FeatureSet(), c = {
            e: n,
            f: o
          };
        }
        if (void 0 === c) throw new Error(`No valid default found for edition ${r.Edition[e]}`);
        const p = c.f.toBinary(n);
        return (...t) => {
          const o = r.FeatureSet.fromBinary(p, n);
          for (const e of t) void 0 !== e && o.fromBinary(e.toBinary(n), n);
          if (!function (e) {
            for (const t of r.FeatureSet.fields.list()) {
              const n = e[t.localName];
              if (void 0 === n) return !1;
              if ("enum" == t.kind && 0 === n) return !1;
            }
            return !0;
          }(o)) throw new Error(`Invalid FeatureSet for edition ${r.Edition[e]}`);
          return o;
        };
      };
    },
    4708(e, t) {
      "use strict";

      t.InternalFieldList = void 0;
      t.InternalFieldList = class {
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
      };
    },
    4893(e, t, n) {
      "use strict";

      t.normalizeFieldInfos = void 0;
      const r = n(3255),
        o = n(2883),
        i = n(4411);
      t.normalizeFieldInfos = function (e, t) {
        var n, s, a, u, l, c;
        const p = [];
        let d;
        for (const f of "function" == typeof e ? e() : e) {
          const e = f;
          if (e.localName = (0, o.localFieldName)(f.name, void 0 !== f.oneof), e.jsonName = null !== (n = f.jsonName) && void 0 !== n ? n : (0, o.fieldJsonName)(f.name), e.repeated = null !== (s = f.repeated) && void 0 !== s && s, "scalar" == f.kind && (e.L = null !== (a = f.L) && void 0 !== a ? a : i.LongType.BIGINT), e.delimited = null !== (u = f.delimited) && void 0 !== u && u, e.req = null !== (l = f.req) && void 0 !== l && l, e.opt = null !== (c = f.opt) && void 0 !== c && c, void 0 === f.packed && (e.packed = !!t && ("enum" == f.kind || "scalar" == f.kind && f.T != i.ScalarType.BYTES && f.T != i.ScalarType.STRING)), void 0 !== f.oneof) {
            const t = "string" == typeof f.oneof ? f.oneof : f.oneof.name;
            d && d.name == t || (d = new r.InternalOneofInfo(t)), e.oneof = d, d.addField(e);
          }
          p.push(e);
        }
        return p;
      };
    },
    3721(e, t, n) {
      "use strict";

      t.getUnwrappedFieldType = t.wrapField = void 0;
      const r = n(4411),
        o = n(3457);
      t.wrapField = function (e, t) {
        return (0, o.isMessage)(t) || !e.fieldWrapper ? t : e.fieldWrapper.wrapField(t);
      }, t.getUnwrappedFieldType = function (e) {
        if ("message" === e.fieldKind && !e.repeated && null == e.oneof) return i[e.message.typeName];
      };
      const i = {
        "google.protobuf.DoubleValue": r.ScalarType.DOUBLE,
        "google.protobuf.FloatValue": r.ScalarType.FLOAT,
        "google.protobuf.Int64Value": r.ScalarType.INT64,
        "google.protobuf.UInt64Value": r.ScalarType.UINT64,
        "google.protobuf.Int32Value": r.ScalarType.INT32,
        "google.protobuf.UInt32Value": r.ScalarType.UINT32,
        "google.protobuf.BoolValue": r.ScalarType.BOOL,
        "google.protobuf.StringValue": r.ScalarType.STRING,
        "google.protobuf.BytesValue": r.ScalarType.BYTES
      };
    },
    3255(e, t, n) {
      "use strict";

      t.InternalOneofInfo = void 0;
      const r = n(2883),
        o = n(3401);
      t.InternalOneofInfo = class {
        constructor(e) {
          this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = (0, r.localOneofName)(e);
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
    929(e, t, n) {
      "use strict";

      t.makeJsonFormat = void 0;
      const r = n(3401),
        o = n(7727),
        i = n(6625),
        s = n(5409),
        a = n(2212),
        u = n(554),
        l = n(3721),
        c = n(4498),
        p = n(4498),
        d = n(4411),
        f = n(3457),
        m = {
          ignoreUnknownFields: !1
        },
        h = {
          emitDefaultValues: !1,
          enumAsInteger: !1,
          useProtoFieldName: !1,
          prettySpaces: 0
        };
      function g(e) {
        return e ? Object.assign(Object.assign({}, m), e) : m;
      }
      function y(e) {
        return e ? Object.assign(Object.assign({}, h), e) : h;
      }
      const T = Symbol(),
        w = Symbol();
      function E(e) {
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
      function v(e, t, n, o, i) {
        let s = n.localName;
        if (n.repeated) {
          if ((0, r.assert)("map" != n.kind), null === t) return;
          if (!Array.isArray(t)) throw new Error(`cannot decode field ${i.typeName}.${n.name} from JSON: ${E(t)}`);
          const a = e[s];
          for (const e of t) {
            if (null === e) throw new Error(`cannot decode field ${i.typeName}.${n.name} from JSON: ${E(e)}`);
            switch (n.kind) {
              case "message":
                a.push(n.T.fromJson(e, o));
                break;
              case "enum":
                const t = S(n.T, e, o.ignoreUnknownFields, !0);
                t !== w && a.push(t);
                break;
              case "scalar":
                try {
                  a.push(_(n.T, e, n.L, !0));
                } catch (t) {
                  let r = `cannot decode field ${i.typeName}.${n.name} from JSON: ${E(e)}`;
                  throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
                }
            }
          }
        } else if ("map" == n.kind) {
          if (null === t) return;
          if ("object" != typeof t || Array.isArray(t)) throw new Error(`cannot decode field ${i.typeName}.${n.name} from JSON: ${E(t)}`);
          const r = e[s];
          for (const [e, s] of Object.entries(t)) {
            if (null === s) throw new Error(`cannot decode field ${i.typeName}.${n.name} from JSON: map value null`);
            let a;
            try {
              a = b(n.K, e);
            } catch (e) {
              let r = `cannot decode map key for field ${i.typeName}.${n.name} from JSON: ${E(t)}`;
              throw e instanceof Error && e.message.length > 0 && (r += `: ${e.message}`), new Error(r);
            }
            switch (n.V.kind) {
              case "message":
                r[a] = n.V.T.fromJson(s, o);
                break;
              case "enum":
                const e = S(n.V.T, s, o.ignoreUnknownFields, !0);
                e !== w && (r[a] = e);
                break;
              case "scalar":
                try {
                  r[a] = _(n.V.T, s, d.LongType.BIGINT, !0);
                } catch (e) {
                  let r = `cannot decode map value for field ${i.typeName}.${n.name} from JSON: ${E(t)}`;
                  throw e instanceof Error && e.message.length > 0 && (r += `: ${e.message}`), new Error(r);
                }
            }
          }
        } else switch (n.oneof && (e = e[n.oneof.localName] = {
          case: s
        }, s = "value"), n.kind) {
          case "message":
            const r = n.T;
            if (null === t && "google.protobuf.Value" != r.typeName) return;
            let a = e[s];
            (0, f.isMessage)(a) ? a.fromJson(t, o) : (e[s] = a = r.fromJson(t, o), r.fieldWrapper && !n.oneof && (e[s] = r.fieldWrapper.unwrapField(a)));
            break;
          case "enum":
            const l = S(n.T, t, o.ignoreUnknownFields, !1);
            switch (l) {
              case T:
                (0, u.clearField)(n, e);
                break;
              case w:
                break;
              default:
                e[s] = l;
            }
            break;
          case "scalar":
            try {
              const r = _(n.T, t, n.L, !1);
              if (r === T) (0, u.clearField)(n, e);else e[s] = r;
            } catch (e) {
              let r = `cannot decode field ${i.typeName}.${n.name} from JSON: ${E(t)}`;
              throw e instanceof Error && e.message.length > 0 && (r += `: ${e.message}`), new Error(r);
            }
        }
      }
      function b(e, t) {
        if (e === d.ScalarType.BOOL) switch (t) {
          case "true":
            t = !0;
            break;
          case "false":
            t = !1;
        }
        return _(e, t, d.LongType.BIGINT, !0).toString();
      }
      function _(e, t, n, s) {
        if (null === t) return s ? (0, c.scalarZeroValue)(e, n) : T;
        switch (e) {
          case d.ScalarType.DOUBLE:
          case d.ScalarType.FLOAT:
            if ("NaN" === t) return Number.NaN;
            if ("Infinity" === t) return Number.POSITIVE_INFINITY;
            if ("-Infinity" === t) return Number.NEGATIVE_INFINITY;
            if ("" === t) break;
            if ("string" == typeof t && t.trim().length !== t.length) break;
            if ("string" != typeof t && "number" != typeof t) break;
            const s = Number(t);
            if (Number.isNaN(s)) break;
            if (!Number.isFinite(s)) break;
            return e == d.ScalarType.FLOAT && (0, r.assertFloat32)(s), s;
          case d.ScalarType.INT32:
          case d.ScalarType.FIXED32:
          case d.ScalarType.SFIXED32:
          case d.ScalarType.SINT32:
          case d.ScalarType.UINT32:
            let a;
            if ("number" == typeof t ? a = t : "string" == typeof t && t.length > 0 && t.trim().length === t.length && (a = Number(t)), void 0 === a) break;
            return e == d.ScalarType.UINT32 || e == d.ScalarType.FIXED32 ? (0, r.assertUInt32)(a) : (0, r.assertInt32)(a), a;
          case d.ScalarType.INT64:
          case d.ScalarType.SFIXED64:
          case d.ScalarType.SINT64:
            if ("number" != typeof t && "string" != typeof t) break;
            const u = o.protoInt64.parse(t);
            return n ? u.toString() : u;
          case d.ScalarType.FIXED64:
          case d.ScalarType.UINT64:
            if ("number" != typeof t && "string" != typeof t) break;
            const l = o.protoInt64.uParse(t);
            return n ? l.toString() : l;
          case d.ScalarType.BOOL:
            if ("boolean" != typeof t) break;
            return t;
          case d.ScalarType.STRING:
            if ("string" != typeof t) break;
            try {
              encodeURIComponent(t);
            } catch (e) {
              throw new Error("invalid UTF8");
            }
            return t;
          case d.ScalarType.BYTES:
            if ("" === t) return new Uint8Array(0);
            if ("string" != typeof t) break;
            return i.protoBase64.dec(t);
        }
        throw new Error();
      }
      function S(e, t, n, r) {
        if (null === t) return "google.protobuf.NullValue" == e.typeName ? 0 : r ? e.values[0].no : T;
        switch (typeof t) {
          case "number":
            if (Number.isInteger(t)) return t;
            break;
          case "string":
            const r = e.findName(t);
            if (void 0 !== r) return r.no;
            if (n) return w;
        }
        throw new Error(`cannot decode enum ${e.typeName} from JSON: ${E(t)}`);
      }
      function N(e) {
        return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
      }
      function k(e, t, n) {
        if ("map" == e.kind) {
          (0, r.assert)("object" == typeof t && null != t);
          const o = {},
            i = Object.entries(t);
          switch (e.V.kind) {
            case "scalar":
              for (const [t, n] of i) o[t.toString()] = O(e.V.T, n);
              break;
            case "message":
              for (const [e, t] of i) o[e.toString()] = t.toJson(n);
              break;
            case "enum":
              const t = e.V.T;
              for (const [e, r] of i) o[e.toString()] = I(t, r, n.enumAsInteger);
          }
          return n.emitDefaultValues || i.length > 0 ? o : void 0;
        }
        if (e.repeated) {
          (0, r.assert)(Array.isArray(t));
          const o = [];
          switch (e.kind) {
            case "scalar":
              for (let n = 0; n < t.length; n++) o.push(O(e.T, t[n]));
              break;
            case "enum":
              for (let r = 0; r < t.length; r++) o.push(I(e.T, t[r], n.enumAsInteger));
              break;
            case "message":
              for (let e = 0; e < t.length; e++) o.push(t[e].toJson(n));
          }
          return n.emitDefaultValues || o.length > 0 ? o : void 0;
        }
        switch (e.kind) {
          case "scalar":
            return O(e.T, t);
          case "enum":
            return I(e.T, t, n.enumAsInteger);
          case "message":
            return (0, l.wrapField)(e.T, t).toJson(n);
        }
      }
      function I(e, t, n) {
        var o;
        if ((0, r.assert)("number" == typeof t), "google.protobuf.NullValue" == e.typeName) return null;
        if (n) return t;
        const i = e.findNumber(t);
        return null !== (o = null == i ? void 0 : i.name) && void 0 !== o ? o : t;
      }
      function O(e, t) {
        switch (e) {
          case d.ScalarType.INT32:
          case d.ScalarType.SFIXED32:
          case d.ScalarType.SINT32:
          case d.ScalarType.FIXED32:
          case d.ScalarType.UINT32:
            return (0, r.assert)("number" == typeof t), t;
          case d.ScalarType.FLOAT:
          case d.ScalarType.DOUBLE:
            return (0, r.assert)("number" == typeof t), Number.isNaN(t) ? "NaN" : t === Number.POSITIVE_INFINITY ? "Infinity" : t === Number.NEGATIVE_INFINITY ? "-Infinity" : t;
          case d.ScalarType.STRING:
            return (0, r.assert)("string" == typeof t), t;
          case d.ScalarType.BOOL:
            return (0, r.assert)("boolean" == typeof t), t;
          case d.ScalarType.UINT64:
          case d.ScalarType.FIXED64:
          case d.ScalarType.INT64:
          case d.ScalarType.SFIXED64:
          case d.ScalarType.SINT64:
            return (0, r.assert)("bigint" == typeof t || "string" == typeof t || "number" == typeof t), t.toString();
          case d.ScalarType.BYTES:
            return (0, r.assert)(t instanceof Uint8Array), i.protoBase64.enc(t);
        }
      }
      t.makeJsonFormat = function () {
        return {
          makeReadOptions: g,
          makeWriteOptions: y,
          readMessage(e, t, n, r) {
            if (null == t || Array.isArray(t) || "object" != typeof t) throw new Error(`cannot decode message ${e.typeName} from JSON: ${E(t)}`);
            r = null != r ? r : new e();
            const o = new Map(),
              i = n.typeRegistry;
            for (const [u, l] of Object.entries(t)) {
              const t = e.fields.findJsonName(u);
              if (t) {
                if (t.oneof) {
                  if (null === l && "scalar" == t.kind) continue;
                  const n = o.get(t.oneof);
                  if (void 0 !== n) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${t.oneof.name}" present: "${n}", "${u}"`);
                  o.set(t.oneof, u);
                }
                v(r, l, t, n, e);
              } else {
                let t = !1;
                if ((null == i ? void 0 : i.findExtension) && u.startsWith("[") && u.endsWith("]")) {
                  const o = i.findExtension(u.substring(1, u.length - 1));
                  if (o && o.extendee.typeName == e.typeName) {
                    t = !0;
                    const [e, i] = (0, s.createExtensionContainer)(o);
                    v(e, l, o.field, n, o), (0, a.setExtension)(r, o, i(), n);
                  }
                }
                if (!t && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${u}" is unknown`);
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
                if (!(0, u.isFieldSet)(o, e)) {
                  if (o.req) throw "required field not set";
                  if (!t.emitDefaultValues) continue;
                  if (!N(o)) continue;
                }
                const n = k(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], t);
                void 0 !== n && (r[t.useProtoFieldName ? o.name : o.jsonName] = n);
              }
              const i = t.typeRegistry;
              if (null == i ? void 0 : i.findExtensionFor) for (const o of n.runtime.bin.listUnknownFields(e)) {
                const s = i.findExtensionFor(n.typeName, o.no);
                if (s && (0, a.hasExtension)(e, s)) {
                  const n = (0, a.getExtension)(e, s, t),
                    o = k(s.field, n, t);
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
          readScalar: (e, t, n) => _(e, t, null != n ? n : d.LongType.BIGINT, !0),
          writeScalar(e, t, n) {
            if (void 0 !== t) return n || (0, p.isScalarZeroValue)(e, t) ? O(e, t) : void 0;
          },
          debug: E
        };
      };
    },
    4925(e, t, n) {
      "use strict";

      t.makeMessageType = void 0;
      const r = n(9228);
      t.makeMessageType = function (e, t, n, o) {
        var i;
        const s = null !== (i = null == o ? void 0 : o.localName) && void 0 !== i ? i : t.substring(t.lastIndexOf(".") + 1),
          a = {
            [s]: function (t) {
              e.util.initFields(this), e.util.initPartial(t, this);
            }
          }[s];
        return Object.setPrototypeOf(a.prototype, new r.Message()), Object.assign(a, {
          runtime: e,
          typeName: t,
          fields: e.util.newFieldList(n),
          fromBinary: (e, t) => new a().fromBinary(e, t),
          fromJson: (e, t) => new a().fromJson(e, t),
          fromJsonString: (e, t) => new a().fromJsonString(e, t),
          equals: (t, n) => e.util.equals(a, t, n)
        }), a;
      };
    },
    2883(e, t) {
      "use strict";

      function n(e, n) {
        const r = o(e);
        return n ? r : (0, t.safeObjectProperty)(l(r));
      }
      function r(e) {
        return n(e, !1);
      }
      function o(e) {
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
      t.safeIdentifier = t.safeObjectProperty = t.findEnumSharedPrefix = t.fieldJsonName = t.localOneofName = t.localFieldName = t.localName = void 0, t.localName = function (e) {
        switch (e.kind) {
          case "field":
            return n(e.name, void 0 !== e.oneof);
          case "oneof":
            return r(e.name);
          case "enum":
          case "message":
          case "service":
          case "extension":
            {
              const n = e.file.proto.package,
                r = void 0 === n ? 0 : n.length + 1,
                o = e.typeName.substring(r).replace(/\./g, "_");
              return (0, t.safeObjectProperty)((0, t.safeIdentifier)(o));
            }
          case "enum_value":
            {
              let n = e.name;
              const r = e.parent.sharedPrefix;
              return void 0 !== r && (n = n.substring(r.length)), (0, t.safeObjectProperty)(n);
            }
          case "rpc":
            {
              let n = e.name;
              return 0 == n.length ? n : (n = n[0].toLowerCase() + n.substring(1), (0, t.safeObjectProperty)(n));
            }
        }
      }, t.localFieldName = n, t.localOneofName = r, t.fieldJsonName = o, t.findEnumSharedPrefix = function (e, t) {
        const n = ((r = e).substring(0, 1) + r.substring(1).replace(/[A-Z]/g, e => "_" + e)).toLowerCase() + "_";
        var r;
        for (const e of t) {
          if (!e.toLowerCase().startsWith(n)) return;
          const t = e.substring(n.length);
          if (0 == t.length) return;
          if (/^\d/.test(t)) return;
        }
        return n;
      };
      const i = new Set(["break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "false", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "null", "return", "super", "switch", "this", "throw", "true", "try", "typeof", "var", "void", "while", "with", "yield", "enum", "implements", "interface", "let", "package", "private", "protected", "public", "static", "Object", "bigint", "number", "boolean", "string", "object", "globalThis", "Uint8Array", "Partial"]),
        s = new Set(["constructor", "toString", "toJSON", "valueOf"]),
        a = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
        u = e => `${e}$`,
        l = e => a.has(e) ? u(e) : e;
      t.safeObjectProperty = e => s.has(e) ? u(e) : e;
      t.safeIdentifier = e => i.has(e) ? u(e) : e;
    },
    8008(e, t, n) {
      "use strict";

      t.makeProtoRuntime = void 0;
      const r = n(3586),
        o = n(4925),
        i = n(5409),
        s = n(929),
        a = n(4052),
        u = n(9673);
      t.makeProtoRuntime = function (e, t, n) {
        return {
          syntax: e,
          json: (0, s.makeJsonFormat)(),
          bin: (0, a.makeBinaryFormat)(),
          util: Object.assign(Object.assign({}, (0, u.makeUtilCommon)()), {
            newFieldList: t,
            initFields: n
          }),
          makeMessageType(e, t, n) {
            return (0, o.makeMessageType)(this, e, t, n);
          },
          makeEnum: r.makeEnum,
          makeEnumType: r.makeEnumType,
          getEnumType: r.getEnumType,
          makeExtension(e, t, n) {
            return (0, i.makeExtension)(this, e, t, n);
          }
        };
      };
    },
    554(e, t, n) {
      "use strict";

      t.clearField = t.isFieldSet = void 0;
      const r = n(4498);
      t.isFieldSet = function (e, t) {
        const n = e.localName;
        if (e.repeated) return t[n].length > 0;
        if (e.oneof) return t[e.oneof.localName].case === n;
        switch (e.kind) {
          case "enum":
          case "scalar":
            return e.opt || e.req ? void 0 !== t[n] : "enum" == e.kind ? t[n] !== e.T.values[0].no : !(0, r.isScalarZeroValue)(e.T, t[n]);
          case "message":
            return void 0 !== t[n];
          case "map":
            return Object.keys(t[n]).length > 0;
        }
      }, t.clearField = function (e, t) {
        const n = e.localName,
          o = !e.opt && !e.req;
        if (e.repeated) t[n] = [];else if (e.oneof) t[e.oneof.localName] = {
          case: void 0
        };else switch (e.kind) {
          case "map":
            t[n] = {};
            break;
          case "enum":
            t[n] = o ? e.T.values[0].no : void 0;
            break;
          case "scalar":
            t[n] = o ? (0, r.scalarZeroValue)(e.T, e.L) : void 0;
            break;
          case "message":
            t[n] = void 0;
        }
      };
    },
    9125(e, t, n) {
      "use strict";

      t.reifyWkt = void 0;
      const r = n(4411);
      t.reifyWkt = function (e) {
        switch (e.typeName) {
          case "google.protobuf.Any":
            {
              const t = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === r.ScalarType.STRING),
                n = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === r.ScalarType.BYTES);
              if (t && n) return {
                typeName: e.typeName,
                typeUrl: t,
                value: n
              };
              break;
            }
          case "google.protobuf.Timestamp":
            {
              const t = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === r.ScalarType.INT64),
                n = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === r.ScalarType.INT32);
              if (t && n) return {
                typeName: e.typeName,
                seconds: t,
                nanos: n
              };
              break;
            }
          case "google.protobuf.Duration":
            {
              const t = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === r.ScalarType.INT64),
                n = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === r.ScalarType.INT32);
              if (t && n) return {
                typeName: e.typeName,
                seconds: t,
                nanos: n
              };
              break;
            }
          case "google.protobuf.Struct":
            {
              const t = e.fields.find(e => 1 == e.number && !e.repeated);
              if ("map" !== (null == t ? void 0 : t.fieldKind) || "message" !== t.mapValue.kind || "google.protobuf.Value" !== t.mapValue.message.typeName) break;
              return {
                typeName: e.typeName,
                fields: t
              };
            }
          case "google.protobuf.Value":
            {
              const t = e.oneofs.find(e => "kind" === e.name),
                n = e.fields.find(e => 1 == e.number && e.oneof === t);
              if ("enum" !== (null == n ? void 0 : n.fieldKind) || "google.protobuf.NullValue" !== n.enum.typeName) return;
              const o = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === r.ScalarType.DOUBLE && e.oneof === t),
                i = e.fields.find(e => 3 == e.number && "scalar" == e.fieldKind && e.scalar === r.ScalarType.STRING && e.oneof === t),
                s = e.fields.find(e => 4 == e.number && "scalar" == e.fieldKind && e.scalar === r.ScalarType.BOOL && e.oneof === t),
                a = e.fields.find(e => 5 == e.number && e.oneof === t);
              if ("message" !== (null == a ? void 0 : a.fieldKind) || "google.protobuf.Struct" !== a.message.typeName) return;
              const u = e.fields.find(e => 6 == e.number && e.oneof === t);
              if ("message" !== (null == u ? void 0 : u.fieldKind) || "google.protobuf.ListValue" !== u.message.typeName) return;
              if (t && o && i && s) return {
                typeName: e.typeName,
                kind: t,
                nullValue: n,
                numberValue: o,
                stringValue: i,
                boolValue: s,
                structValue: a,
                listValue: u
              };
              break;
            }
          case "google.protobuf.ListValue":
            {
              const t = e.fields.find(e => 1 == e.number && e.repeated);
              if ("message" != (null == t ? void 0 : t.fieldKind) || "google.protobuf.Value" !== t.message.typeName) break;
              return {
                typeName: e.typeName,
                values: t
              };
            }
          case "google.protobuf.FieldMask":
            {
              const t = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === r.ScalarType.STRING && e.repeated);
              if (t) return {
                typeName: e.typeName,
                paths: t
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
              const t = e.fields.find(e => 1 == e.number && "value" == e.name);
              if (!t) break;
              if ("scalar" !== t.fieldKind) break;
              return {
                typeName: e.typeName,
                value: t
              };
            }
        }
      };
    },
    4498(e, t, n) {
      "use strict";

      t.isScalarZeroValue = t.scalarZeroValue = t.scalarEquals = void 0;
      const r = n(7727),
        o = n(4411);
      t.scalarEquals = function (e, t, n) {
        if (t === n) return !0;
        if (e == o.ScalarType.BYTES) {
          if (!(t instanceof Uint8Array && n instanceof Uint8Array)) return !1;
          if (t.length !== n.length) return !1;
          for (let e = 0; e < t.length; e++) if (t[e] !== n[e]) return !1;
          return !0;
        }
        switch (e) {
          case o.ScalarType.UINT64:
          case o.ScalarType.FIXED64:
          case o.ScalarType.INT64:
          case o.ScalarType.SFIXED64:
          case o.ScalarType.SINT64:
            return t == n;
        }
        return !1;
      }, t.scalarZeroValue = function (e, t) {
        switch (e) {
          case o.ScalarType.BOOL:
            return !1;
          case o.ScalarType.UINT64:
          case o.ScalarType.FIXED64:
          case o.ScalarType.INT64:
          case o.ScalarType.SFIXED64:
          case o.ScalarType.SINT64:
            return 0 == t ? r.protoInt64.zero : "0";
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
      }, t.isScalarZeroValue = function (e, t) {
        switch (e) {
          case o.ScalarType.BOOL:
            return !1 === t;
          case o.ScalarType.STRING:
            return "" === t;
          case o.ScalarType.BYTES:
            return t instanceof Uint8Array && !t.byteLength;
          default:
            return 0 == t;
        }
      };
    }