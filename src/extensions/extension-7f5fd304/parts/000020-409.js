409(e, n, t) {
      n.filterUnknownFields = n.createExtensionContainer = n.makeExtension = void 0;
      const a = t(498);
      n.makeExtension = function (e, n, t, a) {
        let r;
        return {
          typeName: n,
          extendee: t,
          get field() {
            if (!r) {
              const t = "function" == typeof a ? a() : a;
              t.name = n.split(".").pop(), t.jsonName = `[${n}]`, r = e.util.newFieldList([t]).list()[0];
            }
            return r;
          },
          runtime: e
        };
      }, n.createExtensionContainer = function (e) {
        const n = e.field.localName,
          t = Object.create(null);
        return t[n] = function (e) {
          const n = e.field;
          if (n.repeated) return [];
          if (void 0 !== n.default) return n.default;
          switch (n.kind) {
            case "enum":
              return n.T.values[0].no;
            case "scalar":
              return (0, a.scalarZeroValue)(n.T, n.L);
            case "message":
              const e = n.T,
                t = new e();
              return e.fieldWrapper ? e.fieldWrapper.unwrapField(t) : t;
            case "map":
              throw "map fields are not allowed to be extensions";
          }
        }(e), [t, () => t[n]];
      }, n.filterUnknownFields = function (e, n) {
        if (!n.repeated && ("enum" == n.kind || "scalar" == n.kind)) {
          for (let t = e.length - 1; t >= 0; --t) if (e[t].no == n.no) return [e[t]];
          return [];
        }
        return e.filter(e => e.no === n.no);
      };
    },
    744(e, n, t) {
      n.createFeatureResolver = void 0;
      const a = t(939),
        r = t(625);
      n.createFeatureResolver = function (e, n, t) {
        var o;
        const s = null != n ? n : (i = t, a.FeatureSetDefaults.fromBinary(r.protoBase64.dec("ChMY5gciACoMCAEQAhgCIAMoATACChMY5wciACoMCAIQARgBIAIoATABChMY6AciDAgBEAEYASACKAEwASoAIOYHKOgH"), i));
        var i;
        const l = s.minimumEdition,
          c = s.maximumEdition;
        if (void 0 === l || void 0 === c || s.defaults.some(e => void 0 === e.edition)) throw new Error("Invalid FeatureSetDefaults");
        if (e < l) throw new Error(`Edition ${a.Edition[e]} is earlier than the minimum supported edition ${a.Edition[l]}`);
        if (c < e) throw new Error(`Edition ${a.Edition[e]} is later than the maximum supported edition ${a.Edition[c]}`);
        let m;
        for (const n of s.defaults) {
          const t = null !== (o = n.edition) && void 0 !== o ? o : 0;
          if (t > e) continue;
          if (void 0 !== m && m.e > t) continue;
          let r;
          n.fixedFeatures && n.overridableFeatures ? (r = n.fixedFeatures, r.fromBinary(n.overridableFeatures.toBinary())) : r = n.fixedFeatures ? n.fixedFeatures : n.overridableFeatures ? n.overridableFeatures : new a.FeatureSet(), m = {
            e: t,
            f: r
          };
        }
        if (void 0 === m) throw new Error(`No valid default found for edition ${a.Edition[e]}`);
        const u = m.f.toBinary(t);
        return (...n) => {
          const r = a.FeatureSet.fromBinary(u, t);
          for (const e of n) void 0 !== e && r.fromBinary(e.toBinary(t), t);
          if (!function (e) {
            for (const n of a.FeatureSet.fields.list()) {
              const t = e[n.localName];
              if (void 0 === t) return !1;
              if ("enum" == n.kind && 0 === t) return !1;
            }
            return !0;
          }(r)) throw new Error(`Invalid FeatureSet for edition ${a.Edition[e]}`);
          return r;
        };
      };
    },
    708(e, n) {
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
            for (const t of this.list()) t.oneof ? t.oneof !== n && (n = t.oneof, e.push(n)) : e.push(t);
          }
          return this.members;
        }
      };
    },
    893(e, n, t) {
      n.normalizeFieldInfos = void 0;
      const a = t(255),
        r = t(883),
        o = t(411);
      n.normalizeFieldInfos = function (e, n) {
        var t, s, i, l, c, m;
        const u = [];
        let d;
        for (const p of "function" == typeof e ? e() : e) {
          const e = p;
          if (e.localName = (0, r.localFieldName)(p.name, void 0 !== p.oneof), e.jsonName = null !== (t = p.jsonName) && void 0 !== t ? t : (0, r.fieldJsonName)(p.name), e.repeated = null !== (s = p.repeated) && void 0 !== s && s, "scalar" == p.kind && (e.L = null !== (i = p.L) && void 0 !== i ? i : o.LongType.BIGINT), e.delimited = null !== (l = p.delimited) && void 0 !== l && l, e.req = null !== (c = p.req) && void 0 !== c && c, e.opt = null !== (m = p.opt) && void 0 !== m && m, void 0 === p.packed && (e.packed = !!n && ("enum" == p.kind || "scalar" == p.kind && p.T != o.ScalarType.BYTES && p.T != o.ScalarType.STRING)), void 0 !== p.oneof) {
            const n = "string" == typeof p.oneof ? p.oneof : p.oneof.name;
            d && d.name == n || (d = new a.InternalOneofInfo(n)), e.oneof = d, d.addField(e);
          }
          u.push(e);
        }
        return u;
      };
    },
    721(e, n, t) {
      n.getUnwrappedFieldType = n.wrapField = void 0;
      const a = t(411),
        r = t(457);
      n.wrapField = function (e, n) {
        return (0, r.isMessage)(n) || !e.fieldWrapper ? n : e.fieldWrapper.wrapField(n);
      }, n.getUnwrappedFieldType = function (e) {
        if ("message" === e.fieldKind && !e.repeated && null == e.oneof) return o[e.message.typeName];
      };
      const o = {
        "google.protobuf.DoubleValue": a.ScalarType.DOUBLE,
        "google.protobuf.FloatValue": a.ScalarType.FLOAT,
        "google.protobuf.Int64Value": a.ScalarType.INT64,
        "google.protobuf.UInt64Value": a.ScalarType.UINT64,
        "google.protobuf.Int32Value": a.ScalarType.INT32,
        "google.protobuf.UInt32Value": a.ScalarType.UINT32,
        "google.protobuf.BoolValue": a.ScalarType.BOOL,
        "google.protobuf.StringValue": a.ScalarType.STRING,
        "google.protobuf.BytesValue": a.ScalarType.BYTES
      };
    },
    255(e, n, t) {
      n.InternalOneofInfo = void 0;
      const a = t(883),
        r = t(401);
      n.InternalOneofInfo = class {
        constructor(e) {
          this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = (0, a.localOneofName)(e);
        }
        addField(e) {
          (0, r.assert)(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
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
    929(e, n, t) {
      n.makeJsonFormat = void 0;
      const a = t(401),
        r = t(727),
        o = t(625),
        s = t(409),
        i = t(212),
        l = t(554),
        c = t(721),
        m = t(498),
        u = t(498),
        d = t(411),
        p = t(457),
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
      function _(e) {
        return e ? Object.assign(Object.assign({}, T), e) : T;
      }
      const y = Symbol(),
        h = Symbol();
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
      function k(e, n, t, r, o) {
        let s = t.localName;
        if (t.repeated) {
          if ((0, a.assert)("map" != t.kind), null === n) return;
          if (!Array.isArray(n)) throw new Error(`cannot decode field ${o.typeName}.${t.name} from JSON: ${E(n)}`);
          const i = e[s];
          for (const e of n) {
            if (null === e) throw new Error(`cannot decode field ${o.typeName}.${t.name} from JSON: ${E(e)}`);
            switch (t.kind) {
              case "message":
                i.push(t.T.fromJson(e, r));
                break;
              case "enum":
                const n = v(t.T, e, r.ignoreUnknownFields, !0);
                n !== h && i.push(n);
                break;
              case "scalar":
                try {
                  i.push(S(t.T, e, t.L, !0));
                } catch (n) {
                  let a = `cannot decode field ${o.typeName}.${t.name} from JSON: ${E(e)}`;
                  throw n instanceof Error && n.message.length > 0 && (a += `: ${n.message}`), new Error(a);
                }
            }
          }
        } else if ("map" == t.kind) {
          if (null === n) return;
          if ("object" != typeof n || Array.isArray(n)) throw new Error(`cannot decode field ${o.typeName}.${t.name} from JSON: ${E(n)}`);
          const a = e[s];
          for (const [e, s] of Object.entries(n)) {
            if (null === s) throw new Error(`cannot decode field ${o.typeName}.${t.name} from JSON: map value null`);
            let i;
            try {
              i = N(t.K, e);
            } catch (e) {
              let a = `cannot decode map key for field ${o.typeName}.${t.name} from JSON: ${E(n)}`;
              throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
            }
            switch (t.V.kind) {
              case "message":
                a[i] = t.V.T.fromJson(s, r);
                break;
              case "enum":
                const e = v(t.V.T, s, r.ignoreUnknownFields, !0);
                e !== h && (a[i] = e);
                break;
              case "scalar":
                try {
                  a[i] = S(t.V.T, s, d.LongType.BIGINT, !0);
                } catch (e) {
                  let a = `cannot decode map value for field ${o.typeName}.${t.name} from JSON: ${E(n)}`;
                  throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
                }
            }
          }
        } else switch (t.oneof && (e = e[t.oneof.localName] = {
          case: s
        }, s = "value"), t.kind) {
          case "message":
            const a = t.T;
            if (null === n && "google.protobuf.Value" != a.typeName) return;
            let i = e[s];
            (0, p.isMessage)(i) ? i.fromJson(n, r) : (e[s] = i = a.fromJson(n, r), a.fieldWrapper && !t.oneof && (e[s] = a.fieldWrapper.unwrapField(i)));
            break;
          case "enum":
            const c = v(t.T, n, r.ignoreUnknownFields, !1);
            switch (c) {
              case y:
                (0, l.clearField)(t, e);
                break;
              case h:
                break;
              default:
                e[s] = c;
            }
            break;
          case "scalar":
            try {
              const a = S(t.T, n, t.L, !1);
              if (a === y) (0, l.clearField)(t, e);else e[s] = a;
            } catch (e) {
              let a = `cannot decode field ${o.typeName}.${t.name} from JSON: ${E(n)}`;
              throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
            }
        }
      }
      function N(e, n) {
        if (e === d.ScalarType.BOOL) switch (n) {
          case "true":
            n = !0;
            break;
          case "false":
            n = !1;
        }
        return S(e, n, d.LongType.BIGINT, !0).toString();
      }
      function S(e, n, t, s) {
        if (null === n) return s ? (0, m.scalarZeroValue)(e, t) : y;
        switch (e) {
          case d.ScalarType.DOUBLE:
          case d.ScalarType.FLOAT:
            if ("NaN" === n) return Number.NaN;
            if ("Infinity" === n) return Number.POSITIVE_INFINITY;
            if ("-Infinity" === n) return Number.NEGATIVE_INFINITY;
            if ("" === n) break;
            if ("string" == typeof n && n.trim().length !== n.length) break;
            if ("string" != typeof n && "number" != typeof n) break;
            const s = Number(n);
            if (Number.isNaN(s)) break;
            if (!Number.isFinite(s)) break;
            return e == d.ScalarType.FLOAT && (0, a.assertFloat32)(s), s;
          case d.ScalarType.INT32:
          case d.ScalarType.FIXED32:
          case d.ScalarType.SFIXED32:
          case d.ScalarType.SINT32:
          case d.ScalarType.UINT32:
            let i;
            if ("number" == typeof n ? i = n : "string" == typeof n && n.length > 0 && n.trim().length === n.length && (i = Number(n)), void 0 === i) break;
            return e == d.ScalarType.UINT32 || e == d.ScalarType.FIXED32 ? (0, a.assertUInt32)(i) : (0, a.assertInt32)(i), i;
          case d.ScalarType.INT64:
          case d.ScalarType.SFIXED64:
          case d.ScalarType.SINT64:
            if ("number" != typeof n && "string" != typeof n) break;
            const l = r.protoInt64.parse(n);
            return t ? l.toString() : l;
          case d.ScalarType.FIXED64:
          case d.ScalarType.UINT64:
            if ("number" != typeof n && "string" != typeof n) break;
            const c = r.protoInt64.uParse(n);
            return t ? c.toString() : c;
          case d.ScalarType.BOOL:
            if ("boolean" != typeof n) break;
            return n;
          case d.ScalarType.STRING:
            if ("string" != typeof n) break;
            try {
              encodeURIComponent(n);
            } catch (e) {
              throw new Error("invalid UTF8");
            }
            return n;
          case d.ScalarType.BYTES:
            if ("" === n) return new Uint8Array(0);
            if ("string" != typeof n) break;
            return o.protoBase64.dec(n);
        }
        throw new Error();
      }
      function v(e, n, t, a) {
        if (null === n) return "google.protobuf.NullValue" == e.typeName ? 0 : a ? e.values[0].no : y;
        switch (typeof n) {
          case "number":
            if (Number.isInteger(n)) return n;
            break;
          case "string":
            const a = e.findName(n);
            if (void 0 !== a) return a.no;
            if (t) return h;
        }
        throw new Error(`cannot decode enum ${e.typeName} from JSON: ${E(n)}`);
      }
      function I(e) {
        return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
      }
      function w(e, n, t) {
        if ("map" == e.kind) {
          (0, a.assert)("object" == typeof n && null != n);
          const r = {},
            o = Object.entries(n);
          switch (e.V.kind) {
            case "scalar":
              for (const [n, t] of o) r[n.toString()] = b(e.V.T, t);
              break;
            case "message":
              for (const [e, n] of o) r[e.toString()] = n.toJson(t);
              break;
            case "enum":
              const n = e.V.T;
              for (const [e, a] of o) r[e.toString()] = O(n, a, t.enumAsInteger);
          }
          return t.emitDefaultValues || o.length > 0 ? r : void 0;
        }
        if (e.repeated) {
          (0, a.assert)(Array.isArray(n));
          const r = [];
          switch (e.kind) {
            case "scalar":
              for (let t = 0; t < n.length; t++) r.push(b(e.T, n[t]));
              break;
            case "enum":
              for (let a = 0; a < n.length; a++) r.push(O(e.T, n[a], t.enumAsInteger));
              break;
            case "message":
              for (let e = 0; e < n.length; e++) r.push(n[e].toJson(t));
          }
          return t.emitDefaultValues || r.length > 0 ? r : void 0;
        }
        switch (e.kind) {
          case "scalar":
            return b(e.T, n);
          case "enum":
            return O(e.T, n, t.enumAsInteger);
          case "message":
            return (0, c.wrapField)(e.T, n).toJson(t);
        }
      }
      function O(e, n, t) {
        var r;
        if ((0, a.assert)("number" == typeof n), "google.protobuf.NullValue" == e.typeName) return null;
        if (t) return n;
        const o = e.findNumber(n);
        return null !== (r = null == o ? void 0 : o.name) && void 0 !== r ? r : n;
      }
      function b(e, n) {
        switch (e) {
          case d.ScalarType.INT32:
          case d.ScalarType.SFIXED32:
          case d.ScalarType.SINT32:
          case d.ScalarType.FIXED32:
          case d.ScalarType.UINT32:
            return (0, a.assert)("number" == typeof n), n;
          case d.ScalarType.FLOAT:
          case d.ScalarType.DOUBLE:
            return (0, a.assert)("number" == typeof n), Number.isNaN(n) ? "NaN" : n === Number.POSITIVE_INFINITY ? "Infinity" : n === Number.NEGATIVE_INFINITY ? "-Infinity" : n;
          case d.ScalarType.STRING:
            return (0, a.assert)("string" == typeof n), n;
          case d.ScalarType.BOOL:
            return (0, a.assert)("boolean" == typeof n), n;
          case d.ScalarType.UINT64:
          case d.ScalarType.FIXED64:
          case d.ScalarType.INT64:
          case d.ScalarType.SFIXED64:
          case d.ScalarType.SINT64:
            return (0, a.assert)("bigint" == typeof n || "string" == typeof n || "number" == typeof n), n.toString();
          case d.ScalarType.BYTES:
            return (0, a.assert)(n instanceof Uint8Array), o.protoBase64.enc(n);
        }
      }
      n.makeJsonFormat = function () {
        return {
          makeReadOptions: g,
          makeWriteOptions: _,
          readMessage(e, n, t, a) {
            if (null == n || Array.isArray(n) || "object" != typeof n) throw new Error(`cannot decode message ${e.typeName} from JSON: ${E(n)}`);
            a = null != a ? a : new e();
            const r = new Map(),
              o = t.typeRegistry;
            for (const [l, c] of Object.entries(n)) {
              const n = e.fields.findJsonName(l);
              if (n) {
                if (n.oneof) {
                  if (null === c && "scalar" == n.kind) continue;
                  const t = r.get(n.oneof);
                  if (void 0 !== t) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${n.oneof.name}" present: "${t}", "${l}"`);
                  r.set(n.oneof, l);
                }
                k(a, c, n, t, e);
              } else {
                let n = !1;
                if ((null == o ? void 0 : o.findExtension) && l.startsWith("[") && l.endsWith("]")) {
                  const r = o.findExtension(l.substring(1, l.length - 1));
                  if (r && r.extendee.typeName == e.typeName) {
                    n = !0;
                    const [e, o] = (0, s.createExtensionContainer)(r);
                    k(e, c, r.field, t, r), (0, i.setExtension)(a, r, o(), t);
                  }
                }
                if (!n && !t.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${l}" is unknown`);
              }
            }
            return a;
          },
          writeMessage(e, n) {
            const t = e.getType(),
              a = {};
            let r;
            try {
              for (r of t.fields.byNumber()) {
                if (!(0, l.isFieldSet)(r, e)) {
                  if (r.req) throw "required field not set";
                  if (!n.emitDefaultValues) continue;
                  if (!I(r)) continue;
                }
                const t = w(r, r.oneof ? e[r.oneof.localName].value : e[r.localName], n);
                void 0 !== t && (a[n.useProtoFieldName ? r.name : r.jsonName] = t);
              }
              const o = n.typeRegistry;
              if (null == o ? void 0 : o.findExtensionFor) for (const r of t.runtime.bin.listUnknownFields(e)) {
                const s = o.findExtensionFor(t.typeName, r.no);
                if (s && (0, i.hasExtension)(e, s)) {
                  const t = (0, i.getExtension)(e, s, n),
                    r = w(s.field, t, n);
                  void 0 !== r && (a[s.field.jsonName] = r);
                }
              }
            } catch (e) {
              const n = r ? `cannot encode field ${t.typeName}.${r.name} to JSON` : `cannot encode message ${t.typeName} to JSON`,
                a = e instanceof Error ? e.message : String(e);
              throw new Error(n + (a.length > 0 ? `: ${a}` : ""));
            }
            return a;
          },
          readScalar: (e, n, t) => S(e, n, null != t ? t : d.LongType.BIGINT, !0),
          writeScalar(e, n, t) {
            if (void 0 !== n) return t || (0, u.isScalarZeroValue)(e, n) ? b(e, n) : void 0;
          },
          debug: E
        };
      };
    },
    925(e, n, t) {
      n.makeMessageType = void 0;
      const a = t(228);
      n.makeMessageType = function (e, n, t, r) {
        var o;
        const s = null !== (o = null == r ? void 0 : r.localName) && void 0 !== o ? o : n.substring(n.lastIndexOf(".") + 1),
          i = {
            [s]: function (n) {
              e.util.initFields(this), e.util.initPartial(n, this);
            }
          }[s];
        return Object.setPrototypeOf(i.prototype, new a.Message()), Object.assign(i, {
          runtime: e,
          typeName: n,
          fields: e.util.newFieldList(t),
          fromBinary: (e, n) => new i().fromBinary(e, n),
          fromJson: (e, n) => new i().fromJson(e, n),
          fromJsonString: (e, n) => new i().fromJsonString(e, n),
          equals: (n, t) => e.util.equals(i, n, t)
        }), i;
      };
    },
    883(e, n) {
      function t(e, t) {
        const a = r(e);
        return t ? a : (0, n.safeObjectProperty)(c(a));
      }
      function a(e) {
        return t(e, !1);
      }
      function r(e) {
        let n = !1;
        const t = [];
        for (let a = 0; a < e.length; a++) {
          let r = e.charAt(a);
          switch (r) {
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
              t.push(r), n = !1;
              break;
            default:
              n && (n = !1, r = r.toUpperCase()), t.push(r);
          }
        }
        return t.join("");
      }
      n.safeIdentifier = n.safeObjectProperty = n.findEnumSharedPrefix = n.fieldJsonName = n.localOneofName = n.localFieldName = n.localName = void 0, n.localName = function (e) {
        switch (e.kind) {
          case "field":
            return t(e.name, void 0 !== e.oneof);
          case "oneof":
            return a(e.name);
          case "enum":
          case "message":
          case "service":
          case "extension":
            {
              const t = e.file.proto.package,
                a = void 0 === t ? 0 : t.length + 1,
                r = e.typeName.substring(a).replace(/\./g, "_");
              return (0, n.safeObjectProperty)((0, n.safeIdentifier)(r));
            }
          case "enum_value":
            {
              let t = e.name;
              const a = e.parent.sharedPrefix;
              return void 0 !== a && (t = t.substring(a.length)), (0, n.safeObjectProperty)(t);
            }
          case "rpc":
            {
              let t = e.name;
              return 0 == t.length ? t : (t = t[0].toLowerCase() + t.substring(1), (0, n.safeObjectProperty)(t));
            }
        }
      }, n.localFieldName = t, n.localOneofName = a, n.fieldJsonName = r, n.findEnumSharedPrefix = function (e, n) {
        const t = ((a = e).substring(0, 1) + a.substring(1).replace(/[A-Z]/g, e => "_" + e)).toLowerCase() + "_";
        var a;
        for (const e of n) {
          if (!e.toLowerCase().startsWith(t)) return;
          const n = e.substring(t.length);
          if (0 == n.length) return;
          if (/^\d/.test(n)) return;
        }
        return t;
      };
      const o = new Set(["break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "false", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "null", "return", "super", "switch", "this", "throw", "true", "try", "typeof", "var", "void", "while", "with", "yield", "enum", "implements", "interface", "let", "package", "private", "protected", "public", "static", "Object", "bigint", "number", "boolean", "string", "object", "globalThis", "Uint8Array", "Partial"]),
        s = new Set(["constructor", "toString", "toJSON", "valueOf"]),
        i = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
        l = e => `${e}$`,
        c = e => i.has(e) ? l(e) : e;
      n.safeObjectProperty = e => s.has(e) ? l(e) : e;
      n.safeIdentifier = e => o.has(e) ? l(e) : e;
    },
    8(e, n, t) {
      n.makeProtoRuntime = void 0;
      const a = t(586),
        r = t(925),
        o = t(409),
        s = t(929),
        i = t(52),
        l = t(673);
      n.makeProtoRuntime = function (e, n, t) {
        return {
          syntax: e,
          json: (0, s.makeJsonFormat)(),
          bin: (0, i.makeBinaryFormat)(),
          util: Object.assign(Object.assign({}, (0, l.makeUtilCommon)()), {
            newFieldList: n,
            initFields: t
          }),
          makeMessageType(e, n, t) {
            return (0, r.makeMessageType)(this, e, n, t);
          },
          makeEnum: a.makeEnum,
          makeEnumType: a.makeEnumType,
          getEnumType: a.getEnumType,
          makeExtension(e, n, t) {
            return (0, o.makeExtension)(this, e, n, t);
          }
        };
      };
    },
    554(e, n, t) {
      n.clearField = n.isFieldSet = void 0;
      const a = t(498);
      n.isFieldSet = function (e, n) {
        const t = e.localName;
        if (e.repeated) return n[t].length > 0;
        if (e.oneof) return n[e.oneof.localName].case === t;
        switch (e.kind) {
          case "enum":
          case "scalar":
            return e.opt || e.req ? void 0 !== n[t] : "enum" == e.kind ? n[t] !== e.T.values[0].no : !(0, a.isScalarZeroValue)(e.T, n[t]);
          case "message":
            return void 0 !== n[t];
          case "map":
            return Object.keys(n[t]).length > 0;
        }
      }, n.clearField = function (e, n) {
        const t = e.localName,
          r = !e.opt && !e.req;
        if (e.repeated) n[t] = [];else if (e.oneof) n[e.oneof.localName] = {
          case: void 0
        };else switch (e.kind) {
          case "map":
            n[t] = {};
            break;
          case "enum":
            n[t] = r ? e.T.values[0].no : void 0;
            break;
          case "scalar":
            n[t] = r ? (0, a.scalarZeroValue)(e.T, e.L) : void 0;
            break;
          case "message":
            n[t] = void 0;
        }
      };
    },
    125(e, n, t) {
      n.reifyWkt = void 0;
      const a = t(411);
      n.reifyWkt = function (e) {
        switch (e.typeName) {
          case "google.protobuf.Any":
            {
              const n = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === a.ScalarType.STRING),
                t = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === a.ScalarType.BYTES);
              if (n && t) return {
                typeName: e.typeName,
                typeUrl: n,
                value: t
              };
              break;
            }
          case "google.protobuf.Timestamp":
            {
              const n = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === a.ScalarType.INT64),
                t = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === a.ScalarType.INT32);
              if (n && t) return {
                typeName: e.typeName,
                seconds: n,
                nanos: t
              };
              break;
            }
          case "google.protobuf.Duration":
            {
              const n = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === a.ScalarType.INT64),
                t = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === a.ScalarType.INT32);
              if (n && t) return {
                typeName: e.typeName,
                seconds: n,
                nanos: t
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
                t = e.fields.find(e => 1 == e.number && e.oneof === n);
              if ("enum" !== (null == t ? void 0 : t.fieldKind) || "google.protobuf.NullValue" !== t.enum.typeName) return;
              const r = e.fields.find(e => 2 == e.number && "scalar" == e.fieldKind && e.scalar === a.ScalarType.DOUBLE && e.oneof === n),
                o = e.fields.find(e => 3 == e.number && "scalar" == e.fieldKind && e.scalar === a.ScalarType.STRING && e.oneof === n),
                s = e.fields.find(e => 4 == e.number && "scalar" == e.fieldKind && e.scalar === a.ScalarType.BOOL && e.oneof === n),
                i = e.fields.find(e => 5 == e.number && e.oneof === n);
              if ("message" !== (null == i ? void 0 : i.fieldKind) || "google.protobuf.Struct" !== i.message.typeName) return;
              const l = e.fields.find(e => 6 == e.number && e.oneof === n);
              if ("message" !== (null == l ? void 0 : l.fieldKind) || "google.protobuf.ListValue" !== l.message.typeName) return;
              if (n && r && o && s) return {
                typeName: e.typeName,
                kind: n,
                nullValue: t,
                numberValue: r,
                stringValue: o,
                boolValue: s,
                structValue: i,
                listValue: l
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
              const n = e.fields.find(e => 1 == e.number && "scalar" == e.fieldKind && e.scalar === a.ScalarType.STRING && e.repeated);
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
    498(e, n, t) {
      n.isScalarZeroValue = n.scalarZeroValue = n.scalarEquals = void 0;
      const a = t(727),
        r = t(411);
      n.scalarEquals = function (e, n, t) {
        if (n === t) return !0;
        if (e == r.ScalarType.BYTES) {
          if (!(n instanceof Uint8Array && t instanceof Uint8Array)) return !1;
          if (n.length !== t.length) return !1;
          for (let e = 0; e < n.length; e++) if (n[e] !== t[e]) return !1;
          return !0;
        }
        switch (e) {
          case r.ScalarType.UINT64:
          case r.ScalarType.FIXED64:
          case r.ScalarType.INT64:
          case r.ScalarType.SFIXED64:
          case r.ScalarType.SINT64:
            return n == t;
        }
        return !1;
      }, n.scalarZeroValue = function (e, n) {
        switch (e) {
          case r.ScalarType.BOOL:
            return !1;
          case r.ScalarType.UINT64:
          case r.ScalarType.FIXED64:
          case r.ScalarType.INT64:
          case r.ScalarType.SFIXED64:
          case r.ScalarType.SINT64:
            return 0 == n ? a.protoInt64.zero : "0";
          case r.ScalarType.DOUBLE:
          case r.ScalarType.FLOAT:
            return 0;
          case r.ScalarType.BYTES:
            return new Uint8Array(0);
          case r.ScalarType.STRING:
            return "";
          default:
            return 0;
        }
      }, n.isScalarZeroValue = function (e, n) {
        switch (e) {
          case r.ScalarType.BOOL:
            return !1 === n;
          case r.ScalarType.STRING:
            return "" === n;
          case r.ScalarType.BYTES:
            return n instanceof Uint8Array && !n.byteLength;
          default:
            return 0 == n;
        }
      };
    }