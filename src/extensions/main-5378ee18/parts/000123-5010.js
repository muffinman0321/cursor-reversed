5010(e, t, r) {
      "use strict";

      t.filterUnknownFields = t.createExtensionContainer = t.makeExtension = void 0;
      const n = r(98583);
      t.makeExtension = function (e, t, r, n) {
        let o;
        return {
          typeName: t,
          extendee: r,
          get field() {
            if (!o) {
              const r = "function" == typeof n ? n() : n;
              r.name = t.split(".").pop(), r.jsonName = `[${t}]`, o = e.util.newFieldList([r]).list()[0];
            }
            return o;
          },
          runtime: e
        };
      }, t.createExtensionContainer = function (e) {
        const t = e.field.localName,
          r = Object.create(null);
        return r[t] = function (e) {
          const t = e.field;
          if (t.repeated) return [];
          if (void 0 !== t.default) return t.default;
          switch (t.kind) {
            case "enum":
              return t.T.values[0].no;
            case "scalar":
              return (0, n.scalarZeroValue)(t.T, t.L);
            case "message":
              const e = t.T,
                r = new e();
              return e.fieldWrapper ? e.fieldWrapper.unwrapField(r) : r;
            case "map":
              throw "map fields are not allowed to be extensions";
          }
        }(e), [r, () => r[t]];
      }, t.filterUnknownFields = function (e, t) {
        if (!t.repeated && ("enum" == t.kind || "scalar" == t.kind)) {
          for (let r = e.length - 1; r >= 0; --r) if (e[r].no == t.no) return [e[r]];
          return [];
        }
        return e.filter(e => e.no === t.no);
      };
    },
    83181(e, t, r) {
      "use strict";

      t.createFeatureResolver = void 0;
      const n = r(42262),
        o = r(59118);
      t.createFeatureResolver = function (e, t, r) {
        var s;
        const i = null != t ? t : (a = r, n.FeatureSetDefaults.fromBinary(o.protoBase64.dec("ChMY5gciACoMCAEQAhgCIAMoATACChMY5wciACoMCAIQARgBIAIoATABChMY6AciDAgBEAEYASACKAEwASoAIOYHKOgH"), a));
        var a;
        const l = i.minimumEdition,
          c = i.maximumEdition;
        if (void 0 === l || void 0 === c || i.defaults.some(e => void 0 === e.edition)) throw new Error("Invalid FeatureSetDefaults");
        if (e < l) throw new Error(`Edition ${n.Edition[e]} is earlier than the minimum supported edition ${n.Edition[l]}`);
        if (c < e) throw new Error(`Edition ${n.Edition[e]} is later than the maximum supported edition ${n.Edition[c]}`);
        let u;
        for (const t of i.defaults) {
          const r = null !== (s = t.edition) && void 0 !== s ? s : 0;
          if (r > e) continue;
          if (void 0 !== u && u.e > r) continue;
          let o;
          t.fixedFeatures && t.overridableFeatures ? (o = t.fixedFeatures, o.fromBinary(t.overridableFeatures.toBinary())) : o = t.fixedFeatures ? t.fixedFeatures : t.overridableFeatures ? t.overridableFeatures : new n.FeatureSet(), u = {
            e: r,
            f: o
          };
        }
        if (void 0 === u) throw new Error(`No valid default found for edition ${n.Edition[e]}`);
        const d = u.f.toBinary(r);
        return (...t) => {
          const o = n.FeatureSet.fromBinary(d, r);
          for (const e of t) void 0 !== e && o.fromBinary(e.toBinary(r), r);
          if (!function (e) {
            for (const t of n.FeatureSet.fields.list()) {
              const r = e[t.localName];
              if (void 0 === r) return !1;
              if ("enum" == t.kind && 0 === r) return !1;
            }
            return !0;
          }(o)) throw new Error(`Invalid FeatureSet for edition ${n.Edition[e]}`);
          return o;
        };
      };
    },
    75011(e, t) {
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
            for (const r of this.list()) r.oneof ? r.oneof !== t && (t = r.oneof, e.push(t)) : e.push(r);
          }
          return this.members;
        }
      };
    },
    17324(e, t, r) {
      "use strict";

      t.normalizeFieldInfos = void 0;
      const n = r(1850),
        o = r(34358),
        s = r(85624);
      t.normalizeFieldInfos = function (e, t) {
        var r, i, a, l, c, u;
        const d = [];
        let p;
        for (const h of "function" == typeof e ? e() : e) {
          const e = h;
          if (e.localName = (0, o.localFieldName)(h.name, void 0 !== h.oneof), e.jsonName = null !== (r = h.jsonName) && void 0 !== r ? r : (0, o.fieldJsonName)(h.name), e.repeated = null !== (i = h.repeated) && void 0 !== i && i, "scalar" == h.kind && (e.L = null !== (a = h.L) && void 0 !== a ? a : s.LongType.BIGINT), e.delimited = null !== (l = h.delimited) && void 0 !== l && l, e.req = null !== (c = h.req) && void 0 !== c && c, e.opt = null !== (u = h.opt) && void 0 !== u && u, void 0 === h.packed && (e.packed = !!t && ("enum" == h.kind || "scalar" == h.kind && h.T != s.ScalarType.BYTES && h.T != s.ScalarType.STRING)), void 0 !== h.oneof) {
            const t = "string" == typeof h.oneof ? h.oneof : h.oneof.name;
            p && p.name == t || (p = new n.InternalOneofInfo(t)), e.oneof = p, p.addField(e);
          }
          d.push(e);
        }
        return d;
      };
    },
    69148(e, t, r) {
      "use strict";

      t.getUnwrappedFieldType = t.wrapField = void 0;
      const n = r(85624),
        o = r(69114);
      t.wrapField = function (e, t) {
        return (0, o.isMessage)(t) || !e.fieldWrapper ? t : e.fieldWrapper.wrapField(t);
      }, t.getUnwrappedFieldType = function (e) {
        if ("message" === e.fieldKind && !e.repeated && null == e.oneof) return s[e.message.typeName];
      };
      const s = {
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
    1850(e, t, r) {
      "use strict";

      t.InternalOneofInfo = void 0;
      const n = r(34358),
        o = r(16946);
      t.InternalOneofInfo = class {
        constructor(e) {
          this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = (0, n.localOneofName)(e);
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
    9984(e, t, r) {
      "use strict";

      t.makeJsonFormat = void 0;
      const n = r(16946),
        o = r(69474),
        s = r(59118),
        i = r(5010),
        a = r(88739),
        l = r(23419),
        c = r(69148),
        u = r(98583),
        d = r(98583),
        p = r(85624),
        h = r(69114),
        m = {
          ignoreUnknownFields: !1
        },
        f = {
          emitDefaultValues: !1,
          enumAsInteger: !1,
          useProtoFieldName: !1,
          prettySpaces: 0
        };
      function g(e) {
        return e ? Object.assign(Object.assign({}, m), e) : m;
      }
      function y(e) {
        return e ? Object.assign(Object.assign({}, f), e) : f;
      }
      const v = Symbol(),
        w = Symbol();
      function b(e) {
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
      function _(e, t, r, o, s) {
        let i = r.localName;
        if (r.repeated) {
          if ((0, n.assert)("map" != r.kind), null === t) return;
          if (!Array.isArray(t)) throw new Error(`cannot decode field ${s.typeName}.${r.name} from JSON: ${b(t)}`);
          const a = e[i];
          for (const e of t) {
            if (null === e) throw new Error(`cannot decode field ${s.typeName}.${r.name} from JSON: ${b(e)}`);
            switch (r.kind) {
              case "message":
                a.push(r.T.fromJson(e, o));
                break;
              case "enum":
                const t = k(r.T, e, o.ignoreUnknownFields, !0);
                t !== w && a.push(t);
                break;
              case "scalar":
                try {
                  a.push(x(r.T, e, r.L, !0));
                } catch (t) {
                  let n = `cannot decode field ${s.typeName}.${r.name} from JSON: ${b(e)}`;
                  throw t instanceof Error && t.message.length > 0 && (n += `: ${t.message}`), new Error(n);
                }
            }
          }
        } else if ("map" == r.kind) {
          if (null === t) return;
          if ("object" != typeof t || Array.isArray(t)) throw new Error(`cannot decode field ${s.typeName}.${r.name} from JSON: ${b(t)}`);
          const n = e[i];
          for (const [e, i] of Object.entries(t)) {
            if (null === i) throw new Error(`cannot decode field ${s.typeName}.${r.name} from JSON: map value null`);
            let a;
            try {
              a = S(r.K, e);
            } catch (e) {
              let n = `cannot decode map key for field ${s.typeName}.${r.name} from JSON: ${b(t)}`;
              throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
            }
            switch (r.V.kind) {
              case "message":
                n[a] = r.V.T.fromJson(i, o);
                break;
              case "enum":
                const e = k(r.V.T, i, o.ignoreUnknownFields, !0);
                e !== w && (n[a] = e);
                break;
              case "scalar":
                try {
                  n[a] = x(r.V.T, i, p.LongType.BIGINT, !0);
                } catch (e) {
                  let n = `cannot decode map value for field ${s.typeName}.${r.name} from JSON: ${b(t)}`;
                  throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
                }
            }
          }
        } else switch (r.oneof && (e = e[r.oneof.localName] = {
          case: i
        }, i = "value"), r.kind) {
          case "message":
            const n = r.T;
            if (null === t && "google.protobuf.Value" != n.typeName) return;
            let a = e[i];
            (0, h.isMessage)(a) ? a.fromJson(t, o) : (e[i] = a = n.fromJson(t, o), n.fieldWrapper && !r.oneof && (e[i] = n.fieldWrapper.unwrapField(a)));
            break;
          case "enum":
            const c = k(r.T, t, o.ignoreUnknownFields, !1);
            switch (c) {
              case v:
                (0, l.clearField)(r, e);
                break;
              case w:
                break;
              default:
                e[i] = c;
            }
            break;
          case "scalar":
            try {
              const n = x(r.T, t, r.L, !1);
              if (n === v) (0, l.clearField)(r, e);else e[i] = n;
            } catch (e) {
              let n = `cannot decode field ${s.typeName}.${r.name} from JSON: ${b(t)}`;
              throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
            }
        }
      }
      function S(e, t) {
        if (e === p.ScalarType.BOOL) switch (t) {
          case "true":
            t = !0;
            break;
          case "false":
            t = !1;
        }
        return x(e, t, p.LongType.BIGINT, !0).toString();
      }
      function x(e, t, r, i) {
        if (null === t) return i ? (0, u.scalarZeroValue)(e, r) : v;
        switch (e) {
          case p.ScalarType.DOUBLE:
          case p.ScalarType.FLOAT:
            if ("NaN" === t) return Number.NaN;
            if ("Infinity" === t) return Number.POSITIVE_INFINITY;
            if ("-Infinity" === t) return Number.NEGATIVE_INFINITY;
            if ("" === t) break;
            if ("string" == typeof t && t.trim().length !== t.length) break;
            if ("string" != typeof t && "number" != typeof t) break;
            const i = Number(t);
            if (Number.isNaN(i)) break;
            if (!Number.isFinite(i)) break;
            return e == p.ScalarType.FLOAT && (0, n.assertFloat32)(i), i;
          case p.ScalarType.INT32:
          case p.ScalarType.FIXED32:
          case p.ScalarType.SFIXED32:
          case p.ScalarType.SINT32:
          case p.ScalarType.UINT32:
            let a;
            if ("number" == typeof t ? a = t : "string" == typeof t && t.length > 0 && t.trim().length === t.length && (a = Number(t)), void 0 === a) break;
            return e == p.ScalarType.UINT32 || e == p.ScalarType.FIXED32 ? (0, n.assertUInt32)(a) : (0, n.assertInt32)(a), a;
          case p.ScalarType.INT64:
          case p.ScalarType.SFIXED64:
          case p.ScalarType.SINT64:
            if ("number" != typeof t && "string" != typeof t) break;
            const l = o.protoInt64.parse(t);
            return r ? l.toString() : l;
          case p.ScalarType.FIXED64:
          case p.ScalarType.UINT64:
            if ("number" != typeof t && "string" != typeof t) break;
            const c = o.protoInt64.uParse(t);
            return r ? c.toString() : c;
          case p.ScalarType.BOOL:
            if ("boolean" != typeof t) break;
            return t;
          case p.ScalarType.STRING:
            if ("string" != typeof t) break;
            try {
              encodeURIComponent(t);
            } catch (e) {
              throw new Error("invalid UTF8");
            }
            return t;
          case p.ScalarType.BYTES:
            if ("" === t) return new Uint8Array(0);
            if ("string" != typeof t) break;
            return s.protoBase64.dec(t);
        }
        throw new Error();
      }
      function k(e, t, r, n) {
        if (null === t) return "google.protobuf.NullValue" == e.typeName ? 0 : n ? e.values[0].no : v;
        switch (typeof t) {
          case "number":
            if (Number.isInteger(t)) return t;
            break;
          case "string":
            const n = e.findName(t);
            if (void 0 !== n) return n.no;
            if (r) return w;
        }
        throw new Error(`cannot decode enum ${e.typeName} from JSON: ${b(t)}`);
      }
      function T(e) {
        return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
      }
      function E(e, t, r) {
        if ("map" == e.kind) {
          (0, n.assert)("object" == typeof t && null != t);
          const o = {},
            s = Object.entries(t);
          switch (e.V.kind) {
            case "scalar":
              for (const [t, r] of s) o[t.toString()] = I(e.V.T, r);
              break;
            case "message":
              for (const [e, t] of s) o[e.toString()] = t.toJson(r);
              break;
            case "enum":
              const t = e.V.T;
              for (const [e, n] of s) o[e.toString()] = C(t, n, r.enumAsInteger);
          }
          return r.emitDefaultValues || s.length > 0 ? o : void 0;
        }
        if (e.repeated) {
          (0, n.assert)(Array.isArray(t));
          const o = [];
          switch (e.kind) {
            case "scalar":
              for (let r = 0; r < t.length; r++) o.push(I(e.T, t[r]));
              break;
            case "enum":
              for (let n = 0; n < t.length; n++) o.push(C(e.T, t[n], r.enumAsInteger));
              break;
            case "message":
              for (let e = 0; e < t.length; e++) o.push(t[e].toJson(r));
          }
          return r.emitDefaultValues || o.length > 0 ? o : void 0;
        }
        switch (e.kind) {
          case "scalar":
            return I(e.T, t);
          case "enum":
            return C(e.T, t, r.enumAsInteger);
          case "message":
            return (0, c.wrapField)(e.T, t).toJson(r);
        }
      }
      function C(e, t, r) {
        var o;
        if ((0, n.assert)("number" == typeof t), "google.protobuf.NullValue" == e.typeName) return null;
        if (r) return t;
        const s = e.findNumber(t);
        return null !== (o = null == s ? void 0 : s.name) && void 0 !== o ? o : t;
      }
      function I(e, t) {
        switch (e) {
          case p.ScalarType.INT32:
          case p.ScalarType.SFIXED32:
          case p.ScalarType.SINT32:
          case p.ScalarType.FIXED32:
          case p.ScalarType.UINT32:
            return (0, n.assert)("number" == typeof t), t;
          case p.ScalarType.FLOAT:
          case p.ScalarType.DOUBLE:
            return (0, n.assert)("number" == typeof t), Number.isNaN(t) ? "NaN" : t === Number.POSITIVE_INFINITY ? "Infinity" : t === Number.NEGATIVE_INFINITY ? "-Infinity" : t;
          case p.ScalarType.STRING:
            return (0, n.assert)("string" == typeof t), t;
          case p.ScalarType.BOOL:
            return (0, n.assert)("boolean" == typeof t), t;
          case p.ScalarType.UINT64:
          case p.ScalarType.FIXED64:
          case p.ScalarType.INT64:
          case p.ScalarType.SFIXED64:
          case p.ScalarType.SINT64:
            return (0, n.assert)("bigint" == typeof t || "string" == typeof t || "number" == typeof t), t.toString();
          case p.ScalarType.BYTES:
            return (0, n.assert)(t instanceof Uint8Array), s.protoBase64.enc(t);
        }
      }
      t.makeJsonFormat = function () {
        return {
          makeReadOptions: g,
          makeWriteOptions: y,
          readMessage(e, t, r, n) {
            if (null == t || Array.isArray(t) || "object" != typeof t) throw new Error(`cannot decode message ${e.typeName} from JSON: ${b(t)}`);
            n = null != n ? n : new e();
            const o = new Map(),
              s = r.typeRegistry;
            for (const [l, c] of Object.entries(t)) {
              const t = e.fields.findJsonName(l);
              if (t) {
                if (t.oneof) {
                  if (null === c && "scalar" == t.kind) continue;
                  const r = o.get(t.oneof);
                  if (void 0 !== r) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${t.oneof.name}" present: "${r}", "${l}"`);
                  o.set(t.oneof, l);
                }
                _(n, c, t, r, e);
              } else {
                let t = !1;
                if ((null == s ? void 0 : s.findExtension) && l.startsWith("[") && l.endsWith("]")) {
                  const o = s.findExtension(l.substring(1, l.length - 1));
                  if (o && o.extendee.typeName == e.typeName) {
                    t = !0;
                    const [e, s] = (0, i.createExtensionContainer)(o);
                    _(e, c, o.field, r, o), (0, a.setExtension)(n, o, s(), r);
                  }
                }
                if (!t && !r.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${l}" is unknown`);
              }
            }
            return n;
          },
          writeMessage(e, t) {
            const r = e.getType(),
              n = {};
            let o;
            try {
              for (o of r.fields.byNumber()) {
                if (!(0, l.isFieldSet)(o, e)) {
                  if (o.req) throw "required field not set";
                  if (!t.emitDefaultValues) continue;
                  if (!T(o)) continue;
                }
                const r = E(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], t);
                void 0 !== r && (n[t.useProtoFieldName ? o.name : o.jsonName] = r);
              }
              const s = t.typeRegistry;
              if (null == s ? void 0 : s.findExtensionFor) for (const o of r.runtime.bin.listUnknownFields(e)) {
                const i = s.findExtensionFor(r.typeName, o.no);
                if (i && (0, a.hasExtension)(e, i)) {
                  const r = (0, a.getExtension)(e, i, t),
                    o = E(i.field, r, t);
                  void 0 !== o && (n[i.field.jsonName] = o);
                }
              }
            } catch (e) {
              const t = o ? `cannot encode field ${r.typeName}.${o.name} to JSON` : `cannot encode message ${r.typeName} to JSON`,
                n = e instanceof Error ? e.message : String(e);
              throw new Error(t + (n.length > 0 ? `: ${n}` : ""));
            }
            return n;
          },
          readScalar: (e, t, r) => x(e, t, null != r ? r : p.LongType.BIGINT, !0),
          writeScalar(e, t, r) {
            if (void 0 !== t) return r || (0, d.isScalarZeroValue)(e, t) ? I(e, t) : void 0;
          },
          debug: b
        };
      };
    },
    1002(e, t, r) {
      "use strict";

      t.makeMessageType = void 0;
      const n = r(37689);
      t.makeMessageType = function (e, t, r, o) {
        var s;
        const i = null !== (s = null == o ? void 0 : o.localName) && void 0 !== s ? s : t.substring(t.lastIndexOf(".") + 1),
          a = {
            [i]: function (t) {
              e.util.initFields(this), e.util.initPartial(t, this);
            }
          }[i];
        return Object.setPrototypeOf(a.prototype, new n.Message()), Object.assign(a, {
          runtime: e,
          typeName: t,
          fields: e.util.newFieldList(r),
          fromBinary: (e, t) => new a().fromBinary(e, t),
          fromJson: (e, t) => new a().fromJson(e, t),
          fromJsonString: (e, t) => new a().fromJsonString(e, t),
          equals: (t, r) => e.util.equals(a, t, r)
        }), a;
      };
    },
    34358(e, t) {
      "use strict";

      function r(e, r) {
        const n = o(e);
        return r ? n : (0, t.safeObjectProperty)(c(n));
      }
      function n(e) {
        return r(e, !1);
      }
      function o(e) {
        let t = !1;
        const r = [];
        for (let n = 0; n < e.length; n++) {
          let o = e.charAt(n);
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
              r.push(o), t = !1;
              break;
            default:
              t && (t = !1, o = o.toUpperCase()), r.push(o);
          }
        }
        return r.join("");
      }
      t.safeIdentifier = t.safeObjectProperty = t.findEnumSharedPrefix = t.fieldJsonName = t.localOneofName = t.localFieldName = t.localName = void 0, t.localName = function (e) {
        switch (e.kind) {
          case "field":
            return r(e.name, void 0 !== e.oneof);
          case "oneof":
            return n(e.name);
          case "enum":
          case "message":
          case "service":
          case "extension":
            {
              const r = e.file.proto.package,
                n = void 0 === r ? 0 : r.length + 1,
                o = e.typeName.substring(n).replace(/\./g, "_");
              return (0, t.safeObjectProperty)((0, t.safeIdentifier)(o));
            }
          case "enum_value":
            {
              let r = e.name;
              const n = e.parent.sharedPrefix;
              return void 0 !== n && (r = r.substring(n.length)), (0, t.safeObjectProperty)(r);
            }
          case "rpc":
            {
              let r = e.name;
              return 0 == r.length ? r : (r = r[0].toLowerCase() + r.substring(1), (0, t.safeObjectProperty)(r));
            }
        }
      }, t.localFieldName = r, t.localOneofName = n, t.fieldJsonName = o, t.findEnumSharedPrefix = function (e, t) {
        const r = ((n = e).substring(0, 1) + n.substring(1).replace(/[A-Z]/g, e => "_" + e)).toLowerCase() + "_";
        var n;
        for (const e of t) {
          if (!e.toLowerCase().startsWith(r)) return;
          const t = e.substring(r.length);
          if (0 == t.length) return;
          if (/^\d/.test(t)) return;
        }
        return r;
      };
      const s = new Set(["break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "false", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "null", "return", "super", "switch", "this", "throw", "true", "try", "typeof", "var", "void", "while", "with", "yield", "enum", "implements", "interface", "let", "package", "private", "protected", "public", "static", "Object", "bigint", "number", "boolean", "string", "object", "globalThis", "Uint8Array", "Partial"]),
        i = new Set(["constructor", "toString", "toJSON", "valueOf"]),
        a = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
        l = e => `${e}$`,
        c = e => a.has(e) ? l(e) : e;
      t.safeObjectProperty = e => i.has(e) ? l(e) : e;
      t.safeIdentifier = e => s.has(e) ? l(e) : e;
    },
    80341(e, t, r) {
      "use strict";

      t.makeProtoRuntime = void 0;
      const n = r(91353),
        o = r(1002),
        s = r(5010),
        i = r(9984),
        a = r(17229),
        l = r(82360);
      t.makeProtoRuntime = function (e, t, r) {
        return {
          syntax: e,
          json: (0, i.makeJsonFormat)(),
          bin: (0, a.makeBinaryFormat)(),
          util: Object.assign(Object.assign({}, (0, l.makeUtilCommon)()), {
            newFieldList: t,
            initFields: r
          }),
          makeMessageType(e, t, r) {
            return (0, o.makeMessageType)(this, e, t, r);
          },
          makeEnum: n.makeEnum,
          makeEnumType: n.makeEnumType,
          getEnumType: n.getEnumType,
          makeExtension(e, t, r) {
            return (0, s.makeExtension)(this, e, t, r);
          }
        };
      };
    },
    23419(e, t, r) {
      "use strict";

      t.clearField = t.isFieldSet = void 0;
      const n = r(98583);
      t.isFieldSet = function (e, t) {
        const r = e.localName;
        if (e.repeated) return t[r].length > 0;
        if (e.oneof) return t[e.oneof.localName].case === r;
        switch (e.kind) {
          case "enum":
          case "scalar":
            return e.opt || e.req ? void 0 !== t[r] : "enum" == e.kind ? t[r] !== e.T.values[0].no : !(0, n.isScalarZeroValue)(e.T, t[r]);
          case "message":
            return void 0 !== t[r];
          case "map":
            return Object.keys(t[r]).length > 0;
        }
      }, t.clearField = function (e, t) {
        const r = e.localName,
          o = !e.opt && !e.req;
        if (e.repeated) t[r] = [];else if (e.oneof) t[e.oneof.localName] = {
          case: void 0
        };else switch (e.kind) {
          case "map":
            t[r] = {};
            break;
          case "enum":
            t[r] = o ? e.T.values[0].no : void 0;
            break;
          case "scalar":
            t[r] = o ? (0, n.scalarZeroValue)(e.T, e.L) : void 0;
            break;
          case "message":
            t[r] = void 0;
        }
      };
    },
    13308(e, t, r) {
      "use strict";

      t.reifyWkt = void 0;
      const n = r(85624);
      t.reifyWkt = function (e) {
        switch (e.typeName) {
          case "google.protobuf.Any":
            {
              const t = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === n.ScalarType.STRING),
                r = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === n.ScalarType.BYTES);
              if (t && r) return {
                typeName: e.typeName,
                typeUrl: t,
                value: r
              };
              break;
            }
          case "google.protobuf.Timestamp":
            {
              const t = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === n.ScalarType.INT64),
                r = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === n.ScalarType.INT32);
              if (t && r) return {
                typeName: e.typeName,
                seconds: t,
                nanos: r
              };
              break;
            }
          case "google.protobuf.Duration":
            {
              const t = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === n.ScalarType.INT64),
                r = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === n.ScalarType.INT32);
              if (t && r) return {
                typeName: e.typeName,
                seconds: t,
                nanos: r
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
                r = e.fields.find(e => 1 == e.number && e.oneof === t);
              if ("enum" !== (null == r ? void 0 : r.fieldKind) || "google.protobuf.NullValue" !== r.enum.typeName) return;
              const o = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === n.ScalarType.DOUBLE && e.oneof === t),
                s = e.fields.find(e => 3 == e.number && "scalar" == e.fieldKind && e.scalar === n.ScalarType.STRING && e.oneof === t),
                i = e.fields.find(e => 4 == e.number && "scalar" == e.fieldKind && e.scalar === n.ScalarType.BOOL && e.oneof === t),
                a = e.fields.find(e => 5 == e.number && e.oneof === t);
              if ("message" !== (null == a ? void 0 : a.fieldKind) || "google.protobuf.Struct" !== a.message.typeName) return;
              const l = e.fields.find(e => 6 == e.number && e.oneof === t);
              if ("message" !== (null == l ? void 0 : l.fieldKind) || "google.protobuf.ListValue" !== l.message.typeName) return;
              if (t && o && s && i) return {
                typeName: e.typeName,
                kind: t,
                nullValue: r,
                numberValue: o,
                stringValue: s,
                boolValue: i,
                structValue: a,
                listValue: l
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
              const t = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === n.ScalarType.STRING && e.repeated);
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
    98583(e, t, r) {
      "use strict";

      t.isScalarZeroValue = t.scalarZeroValue = t.scalarEquals = void 0;
      const n = r(69474),
        o = r(85624);
      t.scalarEquals = function (e, t, r) {
        if (t === r) return !0;
        if (e == o.ScalarType.BYTES) {
          if (!(t instanceof Uint8Array && r instanceof Uint8Array)) return !1;
          if (t.length !== r.length) return !1;
          for (let e = 0; e < t.length; e++) if (t[e] !== r[e]) return !1;
          return !0;
        }
        switch (e) {
          case o.ScalarType.UINT64:
          case o.ScalarType.FIXED64:
          case o.ScalarType.INT64:
          case o.ScalarType.SFIXED64:
          case o.ScalarType.SINT64:
            return t == r;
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
            return 0 == t ? n.protoInt64.zero : "0";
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