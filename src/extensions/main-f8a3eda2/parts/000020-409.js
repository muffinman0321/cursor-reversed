409(e, t, n) {
      t.filterUnknownFields = t.createExtensionContainer = t.makeExtension = void 0;
      const r = n(498);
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
    744(e, t, n) {
      t.createFeatureResolver = void 0;
      const r = n(939),
        o = n(625);
      t.createFeatureResolver = function (e, t, n) {
        var a;
        const s = null != t ? t : (i = n, r.FeatureSetDefaults.fromBinary(o.protoBase64.dec("ChMY5gciACoMCAEQAhgCIAMoATACChMY5wciACoMCAIQARgBIAIoATABChMY6AciDAgBEAEYASACKAEwASoAIOYHKOgH"), i));
        var i;
        const l = s.minimumEdition,
          u = s.maximumEdition;
        if (void 0 === l || void 0 === u || s.defaults.some(e => void 0 === e.edition)) throw new Error("Invalid FeatureSetDefaults");
        if (e < l) throw new Error(`Edition ${r.Edition[e]} is earlier than the minimum supported edition ${r.Edition[l]}`);
        if (u < e) throw new Error(`Edition ${r.Edition[e]} is later than the maximum supported edition ${r.Edition[u]}`);
        let c;
        for (const t of s.defaults) {
          const n = null !== (a = t.edition) && void 0 !== a ? a : 0;
          if (n > e) continue;
          if (void 0 !== c && c.e > n) continue;
          let o;
          t.fixedFeatures && t.overridableFeatures ? (o = t.fixedFeatures, o.fromBinary(t.overridableFeatures.toBinary())) : o = t.fixedFeatures ? t.fixedFeatures : t.overridableFeatures ? t.overridableFeatures : new r.FeatureSet(), c = {
            e: n,
            f: o
          };
        }
        if (void 0 === c) throw new Error(`No valid default found for edition ${r.Edition[e]}`);
        const m = c.f.toBinary(n);
        return (...t) => {
          const o = r.FeatureSet.fromBinary(m, n);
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
    708(e, t) {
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
    893(e, t, n) {
      t.normalizeFieldInfos = void 0;
      const r = n(255),
        o = n(883),
        a = n(411);
      t.normalizeFieldInfos = function (e, t) {
        var n, s, i, l, u, c;
        const m = [];
        let p;
        for (const d of "function" == typeof e ? e() : e) {
          const e = d;
          if (e.localName = (0, o.localFieldName)(d.name, void 0 !== d.oneof), e.jsonName = null !== (n = d.jsonName) && void 0 !== n ? n : (0, o.fieldJsonName)(d.name), e.repeated = null !== (s = d.repeated) && void 0 !== s && s, "scalar" == d.kind && (e.L = null !== (i = d.L) && void 0 !== i ? i : a.LongType.BIGINT), e.delimited = null !== (l = d.delimited) && void 0 !== l && l, e.req = null !== (u = d.req) && void 0 !== u && u, e.opt = null !== (c = d.opt) && void 0 !== c && c, void 0 === d.packed && (e.packed = !!t && ("enum" == d.kind || "scalar" == d.kind && d.T != a.ScalarType.BYTES && d.T != a.ScalarType.STRING)), void 0 !== d.oneof) {
            const t = "string" == typeof d.oneof ? d.oneof : d.oneof.name;
            p && p.name == t || (p = new r.InternalOneofInfo(t)), e.oneof = p, p.addField(e);
          }
          m.push(e);
        }
        return m;
      };
    },
    721(e, t, n) {
      t.getUnwrappedFieldType = t.wrapField = void 0;
      const r = n(411),
        o = n(457);
      t.wrapField = function (e, t) {
        return (0, o.isMessage)(t) || !e.fieldWrapper ? t : e.fieldWrapper.wrapField(t);
      }, t.getUnwrappedFieldType = function (e) {
        if ("message" === e.fieldKind && !e.repeated && null == e.oneof) return a[e.message.typeName];
      };
      const a = {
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
    255(e, t, n) {
      t.InternalOneofInfo = void 0;
      const r = n(883),
        o = n(401);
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
      t.makeJsonFormat = void 0;
      const r = n(401),
        o = n(727),
        a = n(625),
        s = n(409),
        i = n(212),
        l = n(554),
        u = n(721),
        c = n(498),
        m = n(498),
        p = n(411),
        d = n(457),
        f = {
          ignoreUnknownFields: !1
        },
        T = {
          emitDefaultValues: !1,
          enumAsInteger: !1,
          useProtoFieldName: !1,
          prettySpaces: 0
        };
      function g(e) {
        return e ? Object.assign(Object.assign({}, f), e) : f;
      }
      function E(e) {
        return e ? Object.assign(Object.assign({}, T), e) : T;
      }
      const y = Symbol(),
        h = Symbol();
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
      function _(e, t, n, o, a) {
        let s = n.localName;
        if (n.repeated) {
          if ((0, r.assert)("map" != n.kind), null === t) return;
          if (!Array.isArray(t)) throw new Error(`cannot decode field ${a.typeName}.${n.name} from JSON: ${N(t)}`);
          const i = e[s];
          for (const e of t) {
            if (null === e) throw new Error(`cannot decode field ${a.typeName}.${n.name} from JSON: ${N(e)}`);
            switch (n.kind) {
              case "message":
                i.push(n.T.fromJson(e, o));
                break;
              case "enum":
                const t = w(n.T, e, o.ignoreUnknownFields, !0);
                t !== h && i.push(t);
                break;
              case "scalar":
                try {
                  i.push(S(n.T, e, n.L, !0));
                } catch (t) {
                  let r = `cannot decode field ${a.typeName}.${n.name} from JSON: ${N(e)}`;
                  throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
                }
            }
          }
        } else if ("map" == n.kind) {
          if (null === t) return;
          if ("object" != typeof t || Array.isArray(t)) throw new Error(`cannot decode field ${a.typeName}.${n.name} from JSON: ${N(t)}`);
          const r = e[s];
          for (const [e, s] of Object.entries(t)) {
            if (null === s) throw new Error(`cannot decode field ${a.typeName}.${n.name} from JSON: map value null`);
            let i;
            try {
              i = I(n.K, e);
            } catch (e) {
              let r = `cannot decode map key for field ${a.typeName}.${n.name} from JSON: ${N(t)}`;
              throw e instanceof Error && e.message.length > 0 && (r += `: ${e.message}`), new Error(r);
            }
            switch (n.V.kind) {
              case "message":
                r[i] = n.V.T.fromJson(s, o);
                break;
              case "enum":
                const e = w(n.V.T, s, o.ignoreUnknownFields, !0);
                e !== h && (r[i] = e);
                break;
              case "scalar":
                try {
                  r[i] = S(n.V.T, s, p.LongType.BIGINT, !0);
                } catch (e) {
                  let r = `cannot decode map value for field ${a.typeName}.${n.name} from JSON: ${N(t)}`;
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
            let i = e[s];
            (0, d.isMessage)(i) ? i.fromJson(t, o) : (e[s] = i = r.fromJson(t, o), r.fieldWrapper && !n.oneof && (e[s] = r.fieldWrapper.unwrapField(i)));
            break;
          case "enum":
            const u = w(n.T, t, o.ignoreUnknownFields, !1);
            switch (u) {
              case y:
                (0, l.clearField)(n, e);
                break;
              case h:
                break;
              default:
                e[s] = u;
            }
            break;
          case "scalar":
            try {
              const r = S(n.T, t, n.L, !1);
              if (r === y) (0, l.clearField)(n, e);else e[s] = r;
            } catch (e) {
              let r = `cannot decode field ${a.typeName}.${n.name} from JSON: ${N(t)}`;
              throw e instanceof Error && e.message.length > 0 && (r += `: ${e.message}`), new Error(r);
            }
        }
      }
      function I(e, t) {
        if (e === p.ScalarType.BOOL) switch (t) {
          case "true":
            t = !0;
            break;
          case "false":
            t = !1;
        }
        return S(e, t, p.LongType.BIGINT, !0).toString();
      }
      function S(e, t, n, s) {
        if (null === t) return s ? (0, c.scalarZeroValue)(e, n) : y;
        switch (e) {
          case p.ScalarType.DOUBLE:
          case p.ScalarType.FLOAT:
            if ("NaN" === t) return Number.NaN;
            if ("Infinity" === t) return Number.POSITIVE_INFINITY;
            if ("-Infinity" === t) return Number.NEGATIVE_INFINITY;
            if ("" === t) break;
            if ("string" == typeof t && t.trim().length !== t.length) break;
            if ("string" != typeof t && "number" != typeof t) break;
            const s = Number(t);
            if (Number.isNaN(s)) break;
            if (!Number.isFinite(s)) break;
            return e == p.ScalarType.FLOAT && (0, r.assertFloat32)(s), s;
          case p.ScalarType.INT32:
          case p.ScalarType.FIXED32:
          case p.ScalarType.SFIXED32:
          case p.ScalarType.SINT32:
          case p.ScalarType.UINT32:
            let i;
            if ("number" == typeof t ? i = t : "string" == typeof t && t.length > 0 && t.trim().length === t.length && (i = Number(t)), void 0 === i) break;
            return e == p.ScalarType.UINT32 || e == p.ScalarType.FIXED32 ? (0, r.assertUInt32)(i) : (0, r.assertInt32)(i), i;
          case p.ScalarType.INT64:
          case p.ScalarType.SFIXED64:
          case p.ScalarType.SINT64:
            if ("number" != typeof t && "string" != typeof t) break;
            const l = o.protoInt64.parse(t);
            return n ? l.toString() : l;
          case p.ScalarType.FIXED64:
          case p.ScalarType.UINT64:
            if ("number" != typeof t && "string" != typeof t) break;
            const u = o.protoInt64.uParse(t);
            return n ? u.toString() : u;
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
            return a.protoBase64.dec(t);
        }
        throw new Error();
      }
      function w(e, t, n, r) {
        if (null === t) return "google.protobuf.NullValue" == e.typeName ? 0 : r ? e.values[0].no : y;
        switch (typeof t) {
          case "number":
            if (Number.isInteger(t)) return t;
            break;
          case "string":
            const r = e.findName(t);
            if (void 0 !== r) return r.no;
            if (n) return h;
        }
        throw new Error(`cannot decode enum ${e.typeName} from JSON: ${N(t)}`);
      }
      function O(e) {
        return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
      }
      function b(e, t, n) {
        if ("map" == e.kind) {
          (0, r.assert)("object" == typeof t && null != t);
          const o = {},
            a = Object.entries(t);
          switch (e.V.kind) {
            case "scalar":
              for (const [t, n] of a) o[t.toString()] = v(e.V.T, n);
              break;
            case "message":
              for (const [e, t] of a) o[e.toString()] = t.toJson(n);
              break;
            case "enum":
              const t = e.V.T;
              for (const [e, r] of a) o[e.toString()] = k(t, r, n.enumAsInteger);
          }
          return n.emitDefaultValues || a.length > 0 ? o : void 0;
        }
        if (e.repeated) {
          (0, r.assert)(Array.isArray(t));
          const o = [];
          switch (e.kind) {
            case "scalar":
              for (let n = 0; n < t.length; n++) o.push(v(e.T, t[n]));
              break;
            case "enum":
              for (let r = 0; r < t.length; r++) o.push(k(e.T, t[r], n.enumAsInteger));
              break;
            case "message":
              for (let e = 0; e < t.length; e++) o.push(t[e].toJson(n));
          }
          return n.emitDefaultValues || o.length > 0 ? o : void 0;
        }
        switch (e.kind) {
          case "scalar":
            return v(e.T, t);
          case "enum":
            return k(e.T, t, n.enumAsInteger);
          case "message":
            return (0, u.wrapField)(e.T, t).toJson(n);
        }
      }
      function k(e, t, n) {
        var o;
        if ((0, r.assert)("number" == typeof t), "google.protobuf.NullValue" == e.typeName) return null;
        if (n) return t;
        const a = e.findNumber(t);
        return null !== (o = null == a ? void 0 : a.name) && void 0 !== o ? o : t;
      }
      function v(e, t) {
        switch (e) {
          case p.ScalarType.INT32:
          case p.ScalarType.SFIXED32:
          case p.ScalarType.SINT32:
          case p.ScalarType.FIXED32:
          case p.ScalarType.UINT32:
            return (0, r.assert)("number" == typeof t), t;
          case p.ScalarType.FLOAT:
          case p.ScalarType.DOUBLE:
            return (0, r.assert)("number" == typeof t), Number.isNaN(t) ? "NaN" : t === Number.POSITIVE_INFINITY ? "Infinity" : t === Number.NEGATIVE_INFINITY ? "-Infinity" : t;
          case p.ScalarType.STRING:
            return (0, r.assert)("string" == typeof t), t;
          case p.ScalarType.BOOL:
            return (0, r.assert)("boolean" == typeof t), t;
          case p.ScalarType.UINT64:
          case p.ScalarType.FIXED64:
          case p.ScalarType.INT64:
          case p.ScalarType.SFIXED64:
          case p.ScalarType.SINT64:
            return (0, r.assert)("bigint" == typeof t || "string" == typeof t || "number" == typeof t), t.toString();
          case p.ScalarType.BYTES:
            return (0, r.assert)(t instanceof Uint8Array), a.protoBase64.enc(t);
        }
      }
      t.makeJsonFormat = function () {
        return {
          makeReadOptions: g,
          makeWriteOptions: E,
          readMessage(e, t, n, r) {
            if (null == t || Array.isArray(t) || "object" != typeof t) throw new Error(`cannot decode message ${e.typeName} from JSON: ${N(t)}`);
            r = null != r ? r : new e();
            const o = new Map(),
              a = n.typeRegistry;
            for (const [l, u] of Object.entries(t)) {
              const t = e.fields.findJsonName(l);
              if (t) {
                if (t.oneof) {
                  if (null === u && "scalar" == t.kind) continue;
                  const n = o.get(t.oneof);
                  if (void 0 !== n) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${t.oneof.name}" present: "${n}", "${l}"`);
                  o.set(t.oneof, l);
                }
                _(r, u, t, n, e);
              } else {
                let t = !1;
                if ((null == a ? void 0 : a.findExtension) && l.startsWith("[") && l.endsWith("]")) {
                  const o = a.findExtension(l.substring(1, l.length - 1));
                  if (o && o.extendee.typeName == e.typeName) {
                    t = !0;
                    const [e, a] = (0, s.createExtensionContainer)(o);
                    _(e, u, o.field, n, o), (0, i.setExtension)(r, o, a(), n);
                  }
                }
                if (!t && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${l}" is unknown`);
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
                if (!(0, l.isFieldSet)(o, e)) {
                  if (o.req) throw "required field not set";
                  if (!t.emitDefaultValues) continue;
                  if (!O(o)) continue;
                }
                const n = b(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], t);
                void 0 !== n && (r[t.useProtoFieldName ? o.name : o.jsonName] = n);
              }
              const a = t.typeRegistry;
              if (null == a ? void 0 : a.findExtensionFor) for (const o of n.runtime.bin.listUnknownFields(e)) {
                const s = a.findExtensionFor(n.typeName, o.no);
                if (s && (0, i.hasExtension)(e, s)) {
                  const n = (0, i.getExtension)(e, s, t),
                    o = b(s.field, n, t);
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
          readScalar: (e, t, n) => S(e, t, null != n ? n : p.LongType.BIGINT, !0),
          writeScalar(e, t, n) {
            if (void 0 !== t) return n || (0, m.isScalarZeroValue)(e, t) ? v(e, t) : void 0;
          },
          debug: N
        };
      };
    },
    925(e, t, n) {
      t.makeMessageType = void 0;
      const r = n(228);
      t.makeMessageType = function (e, t, n, o) {
        var a;
        const s = null !== (a = null == o ? void 0 : o.localName) && void 0 !== a ? a : t.substring(t.lastIndexOf(".") + 1),
          i = {
            [s]: function (t) {
              e.util.initFields(this), e.util.initPartial(t, this);
            }
          }[s];
        return Object.setPrototypeOf(i.prototype, new r.Message()), Object.assign(i, {
          runtime: e,
          typeName: t,
          fields: e.util.newFieldList(n),
          fromBinary: (e, t) => new i().fromBinary(e, t),
          fromJson: (e, t) => new i().fromJson(e, t),
          fromJsonString: (e, t) => new i().fromJsonString(e, t),
          equals: (t, n) => e.util.equals(i, t, n)
        }), i;
      };
    },
    883(e, t) {
      function n(e, n) {
        const r = o(e);
        return n ? r : (0, t.safeObjectProperty)(u(r));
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
      const a = new Set(["break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "false", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "null", "return", "super", "switch", "this", "throw", "true", "try", "typeof", "var", "void", "while", "with", "yield", "enum", "implements", "interface", "let", "package", "private", "protected", "public", "static", "Object", "bigint", "number", "boolean", "string", "object", "globalThis", "Uint8Array", "Partial"]),
        s = new Set(["constructor", "toString", "toJSON", "valueOf"]),
        i = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
        l = e => `${e}$`,
        u = e => i.has(e) ? l(e) : e;
      t.safeObjectProperty = e => s.has(e) ? l(e) : e;
      t.safeIdentifier = e => a.has(e) ? l(e) : e;
    },
    8(e, t, n) {
      t.makeProtoRuntime = void 0;
      const r = n(586),
        o = n(925),
        a = n(409),
        s = n(929),
        i = n(52),
        l = n(673);
      t.makeProtoRuntime = function (e, t, n) {
        return {
          syntax: e,
          json: (0, s.makeJsonFormat)(),
          bin: (0, i.makeBinaryFormat)(),
          util: Object.assign(Object.assign({}, (0, l.makeUtilCommon)()), {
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
            return (0, a.makeExtension)(this, e, t, n);
          }
        };
      };
    },
    554(e, t, n) {
      t.clearField = t.isFieldSet = void 0;
      const r = n(498);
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
    125(e, t, n) {
      t.reifyWkt = void 0;
      const r = n(411);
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
                a = e.fields.find(e => 3 == e.number && "scalar" == e.fieldKind && e.scalar === r.ScalarType.STRING && e.oneof === t),
                s = e.fields.find(e => 4 == e.number && "scalar" == e.fieldKind && e.scalar === r.ScalarType.BOOL && e.oneof === t),
                i = e.fields.find(e => 5 == e.number && e.oneof === t);
              if ("message" !== (null == i ? void 0 : i.fieldKind) || "google.protobuf.Struct" !== i.message.typeName) return;
              const l = e.fields.find(e => 6 == e.number && e.oneof === t);
              if ("message" !== (null == l ? void 0 : l.fieldKind) || "google.protobuf.ListValue" !== l.message.typeName) return;
              if (t && o && a && s) return {
                typeName: e.typeName,
                kind: t,
                nullValue: n,
                numberValue: o,
                stringValue: a,
                boolValue: s,
                structValue: i,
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
    498(e, t, n) {
      t.isScalarZeroValue = t.scalarZeroValue = t.scalarEquals = void 0;
      const r = n(727),
        o = n(411);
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