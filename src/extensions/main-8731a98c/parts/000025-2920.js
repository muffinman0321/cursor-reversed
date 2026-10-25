2920(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.createDescriptorSet = void 0;
      const r = n(8939),
        o = n(3401),
        i = n(1773),
        s = n(2883),
        a = n(482),
        u = n(7744),
        l = n(4411),
        c = n(3457);
      function p(e, t, n) {
        var r, i;
        (0, o.assert)(e.name, "invalid FileDescriptorProto: missing name");
        const s = Object.assign(Object.assign({
          kind: "file",
          proto: e,
          deprecated: null !== (i = null === (r = e.options) || void 0 === r ? void 0 : r.deprecated) && void 0 !== i && i
        }, E(e.syntax, e.edition)), {
          name: e.name.replace(/\.proto/, ""),
          dependencies: v(e, t),
          enums: [],
          messages: [],
          extensions: [],
          services: [],
          toString() {
            return `file ${this.proto.name}`;
          },
          getSyntaxComments() {
            return P(this.proto.sourceCodeInfo, [M.FileDescriptorProto_Syntax]);
          },
          getPackageComments() {
            return P(this.proto.sourceCodeInfo, [M.FileDescriptorProto_Package]);
          },
          getFeatures() {
            var t;
            return n(null === (t = e.options) || void 0 === t ? void 0 : t.features);
          }
        });
        t.mapEntries.clear();
        for (const r of e.enumType) m(r, s, void 0, t, n);
        for (const r of e.messageType) h(r, s, void 0, t, n);
        for (const r of e.service) g(r, s, t, n);
        d(s, t, n);
        for (const e of t.mapEntries.values()) f(e, t, n);
        for (const e of s.messages) f(e, t, n), d(e, t, n);
        t.mapEntries.clear(), t.files.push(s);
      }
      function d(e, t, n) {
        switch (e.kind) {
          case "file":
            for (const r of e.proto.extension) {
              const o = w(r, e, void 0, t, n);
              e.extensions.push(o), t.extensions.set(o.typeName, o);
            }
            break;
          case "message":
            for (const r of e.proto.extension) {
              const o = w(r, e.file, e, t, n);
              e.nestedExtensions.push(o), t.extensions.set(o.typeName, o);
            }
            for (const r of e.nestedMessages) d(r, t, n);
        }
      }
      function f(e, t, n) {
        const r = e.proto.oneofDecl.map(t => function (e, t, n) {
            return (0, o.assert)(e.name, "invalid OneofDescriptorProto: missing name"), {
              kind: "oneof",
              proto: e,
              deprecated: !1,
              parent: t,
              fields: [],
              name: e.name,
              toString() {
                return `oneof ${t.typeName}.${this.name}`;
              },
              getComments() {
                const e = [...this.parent.getComments().sourcePath, M.DescriptorProto_OneofDecl, this.parent.proto.oneofDecl.indexOf(this.proto)];
                return P(t.file.proto.sourceCodeInfo, e);
              },
              getFeatures() {
                var r;
                return n(t.getFeatures(), null === (r = e.options) || void 0 === r ? void 0 : r.features);
              }
            };
          }(t, e, n)),
          i = new Set();
        for (const o of e.proto.field) {
          const s = S(o, r),
            a = T(o, e.file, e, s, t, n);
          e.fields.push(a), void 0 === s ? e.members.push(a) : (s.fields.push(a), i.has(s) || (i.add(s), e.members.push(s)));
        }
        for (const t of r.filter(e => i.has(e))) e.oneofs.push(t);
        for (const r of e.nestedMessages) f(r, t, n);
      }
      function m(e, t, n, r, i) {
        var a, u, l;
        (0, o.assert)(e.name, "invalid EnumDescriptorProto: missing name");
        const c = {
          kind: "enum",
          proto: e,
          deprecated: null !== (u = null === (a = e.options) || void 0 === a ? void 0 : a.deprecated) && void 0 !== u && u,
          file: t,
          parent: n,
          name: e.name,
          typeName: b(e, n, t),
          values: [],
          sharedPrefix: (0, s.findEnumSharedPrefix)(e.name, e.value.map(e => {
            var t;
            return null !== (t = e.name) && void 0 !== t ? t : "";
          })),
          toString() {
            return `enum ${this.typeName}`;
          },
          getComments() {
            const e = this.parent ? [...this.parent.getComments().sourcePath, M.DescriptorProto_EnumType, this.parent.proto.enumType.indexOf(this.proto)] : [M.FileDescriptorProto_EnumType, this.file.proto.enumType.indexOf(this.proto)];
            return P(t.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var r, o;
            return i(null !== (r = null == n ? void 0 : n.getFeatures()) && void 0 !== r ? r : t.getFeatures(), null === (o = e.options) || void 0 === o ? void 0 : o.features);
          }
        };
        r.enums.set(c.typeName, c), e.value.forEach(e => {
          var n, r;
          (0, o.assert)(e.name, "invalid EnumValueDescriptorProto: missing name"), (0, o.assert)(void 0 !== e.number, "invalid EnumValueDescriptorProto: missing number"), c.values.push({
            kind: "enum_value",
            proto: e,
            deprecated: null !== (r = null === (n = e.options) || void 0 === n ? void 0 : n.deprecated) && void 0 !== r && r,
            parent: c,
            name: e.name,
            number: e.number,
            toString() {
              return `enum value ${c.typeName}.${this.name}`;
            },
            declarationString() {
              var e;
              let t = `${this.name} = ${this.number}`;
              return !0 === (null === (e = this.proto.options) || void 0 === e ? void 0 : e.deprecated) && (t += " [deprecated = true]"), t;
            },
            getComments() {
              const e = [...this.parent.getComments().sourcePath, M.EnumDescriptorProto_Value, this.parent.proto.value.indexOf(this.proto)];
              return P(t.proto.sourceCodeInfo, e);
            },
            getFeatures() {
              var t;
              return i(c.getFeatures(), null === (t = e.options) || void 0 === t ? void 0 : t.features);
            }
          });
        }), (null !== (l = null == n ? void 0 : n.nestedEnums) && void 0 !== l ? l : t.enums).push(c);
      }
      function h(e, t, n, r, i) {
        var s, a, u, l;
        (0, o.assert)(e.name, "invalid DescriptorProto: missing name");
        const c = {
          kind: "message",
          proto: e,
          deprecated: null !== (a = null === (s = e.options) || void 0 === s ? void 0 : s.deprecated) && void 0 !== a && a,
          file: t,
          parent: n,
          name: e.name,
          typeName: b(e, n, t),
          fields: [],
          oneofs: [],
          members: [],
          nestedEnums: [],
          nestedMessages: [],
          nestedExtensions: [],
          toString() {
            return `message ${this.typeName}`;
          },
          getComments() {
            const e = this.parent ? [...this.parent.getComments().sourcePath, M.DescriptorProto_NestedType, this.parent.proto.nestedType.indexOf(this.proto)] : [M.FileDescriptorProto_MessageType, this.file.proto.messageType.indexOf(this.proto)];
            return P(t.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var r, o;
            return i(null !== (r = null == n ? void 0 : n.getFeatures()) && void 0 !== r ? r : t.getFeatures(), null === (o = e.options) || void 0 === o ? void 0 : o.features);
          }
        };
        !0 === (null === (u = e.options) || void 0 === u ? void 0 : u.mapEntry) ? r.mapEntries.set(c.typeName, c) : ((null !== (l = null == n ? void 0 : n.nestedMessages) && void 0 !== l ? l : t.messages).push(c), r.messages.set(c.typeName, c));
        for (const n of e.enumType) m(n, t, c, r, i);
        for (const n of e.nestedType) h(n, t, c, r, i);
      }
      function g(e, t, n, r) {
        var i, s;
        (0, o.assert)(e.name, "invalid ServiceDescriptorProto: missing name");
        const a = {
          kind: "service",
          proto: e,
          deprecated: null !== (s = null === (i = e.options) || void 0 === i ? void 0 : i.deprecated) && void 0 !== s && s,
          file: t,
          name: e.name,
          typeName: b(e, void 0, t),
          methods: [],
          toString() {
            return `service ${this.typeName}`;
          },
          getComments() {
            const e = [M.FileDescriptorProto_Service, this.file.proto.service.indexOf(this.proto)];
            return P(t.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var n;
            return r(t.getFeatures(), null === (n = e.options) || void 0 === n ? void 0 : n.features);
          }
        };
        t.services.push(a), n.services.set(a.typeName, a);
        for (const t of e.method) a.methods.push(y(t, a, n, r));
      }
      function y(e, t, n, s) {
        var a, u, l;
        let c, p;
        switch ((0, o.assert)(e.name, "invalid MethodDescriptorProto: missing name"), (0, o.assert)(e.inputType, "invalid MethodDescriptorProto: missing input_type"), (0, o.assert)(e.outputType, "invalid MethodDescriptorProto: missing output_type"), c = !0 === e.clientStreaming && !0 === e.serverStreaming ? i.MethodKind.BiDiStreaming : !0 === e.clientStreaming ? i.MethodKind.ClientStreaming : !0 === e.serverStreaming ? i.MethodKind.ServerStreaming : i.MethodKind.Unary, null === (a = e.options) || void 0 === a ? void 0 : a.idempotencyLevel) {
          case r.MethodOptions_IdempotencyLevel.IDEMPOTENT:
            p = i.MethodIdempotency.Idempotent;
            break;
          case r.MethodOptions_IdempotencyLevel.NO_SIDE_EFFECTS:
            p = i.MethodIdempotency.NoSideEffects;
            break;
          case r.MethodOptions_IdempotencyLevel.IDEMPOTENCY_UNKNOWN:
          case void 0:
            p = void 0;
        }
        const d = n.messages.get(_(e.inputType)),
          f = n.messages.get(_(e.outputType));
        (0, o.assert)(d, `invalid MethodDescriptorProto: input_type ${e.inputType} not found`), (0, o.assert)(f, `invalid MethodDescriptorProto: output_type ${e.inputType} not found`);
        const m = e.name;
        return {
          kind: "rpc",
          proto: e,
          deprecated: null !== (l = null === (u = e.options) || void 0 === u ? void 0 : u.deprecated) && void 0 !== l && l,
          parent: t,
          name: m,
          methodKind: c,
          input: d,
          output: f,
          idempotency: p,
          toString: () => `rpc ${t.typeName}.${m}`,
          getComments() {
            const e = [...this.parent.getComments().sourcePath, M.ServiceDescriptorProto_Method, this.parent.proto.method.indexOf(this.proto)];
            return P(t.file.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var n;
            return s(t.getFeatures(), null === (n = e.options) || void 0 === n ? void 0 : n.features);
          }
        };
      }
      function T(e, t, n, i, a, u) {
        var c, p, d;
        (0, o.assert)(e.name, "invalid FieldDescriptorProto: missing name"), (0, o.assert)(e.number, "invalid FieldDescriptorProto: missing number"), (0, o.assert)(e.type, "invalid FieldDescriptorProto: missing type");
        const f = {
            proto: e,
            deprecated: null !== (p = null === (c = e.options) || void 0 === c ? void 0 : c.deprecated) && void 0 !== p && p,
            name: e.name,
            number: e.number,
            parent: n,
            oneof: i,
            optional: N(e, t.syntax),
            packedByDefault: k(e, u),
            packed: I(t, n, e, u),
            jsonName: e.jsonName === (0, s.fieldJsonName)(e.name) ? void 0 : e.jsonName,
            scalar: void 0,
            longType: void 0,
            message: void 0,
            enum: void 0,
            mapKey: void 0,
            mapValue: void 0,
            declarationString: F,
            toString() {
              return `field ${this.parent.typeName}.${this.name}`;
            },
            getComments() {
              const e = [...this.parent.getComments().sourcePath, M.DescriptorProto_Field, this.parent.proto.field.indexOf(this.proto)];
              return P(t.proto.sourceCodeInfo, e);
            },
            getFeatures() {
              var t;
              return u(n.getFeatures(), null === (t = e.options) || void 0 === t ? void 0 : t.features);
            }
          },
          m = e.label === r.FieldDescriptorProto_Label.REPEATED;
        switch (e.type) {
          case r.FieldDescriptorProto_Type.MESSAGE:
          case r.FieldDescriptorProto_Type.GROUP:
            {
              (0, o.assert)(e.typeName, "invalid FieldDescriptorProto: missing type_name");
              const t = a.mapEntries.get(_(e.typeName));
              if (void 0 !== t) return (0, o.assert)(m, "invalid FieldDescriptorProto: expected map entry to be repeated"), Object.assign(Object.assign(Object.assign({}, f), {
                kind: "field",
                fieldKind: "map",
                repeated: !1
              }), function (e) {
                var t, n;
                (0, o.assert)(null === (t = e.proto.options) || void 0 === t ? void 0 : t.mapEntry, `invalid DescriptorProto: expected ${e.toString()} to be a map entry`), (0, o.assert)(2 === e.fields.length, `invalid DescriptorProto: map entry ${e.toString()} has ${e.fields.length} fields`);
                const r = e.fields.find(e => 1 === e.proto.number);
                (0, o.assert)(r, `invalid DescriptorProto: map entry ${e.toString()} is missing key field`);
                const i = r.scalar;
                (0, o.assert)(void 0 !== i && i !== l.ScalarType.BYTES && i !== l.ScalarType.FLOAT && i !== l.ScalarType.DOUBLE, `invalid DescriptorProto: map entry ${e.toString()} has unexpected key type ${null !== (n = r.proto.type) && void 0 !== n ? n : -1}`);
                const s = e.fields.find(e => 2 === e.proto.number);
                switch ((0, o.assert)(s, `invalid DescriptorProto: map entry ${e.toString()} is missing value field`), s.fieldKind) {
                  case "scalar":
                    return {
                      mapKey: i,
                      mapValue: Object.assign(Object.assign({}, s), {
                        kind: "scalar"
                      })
                    };
                  case "message":
                    return {
                      mapKey: i,
                      mapValue: Object.assign(Object.assign({}, s), {
                        kind: "message"
                      })
                    };
                  case "enum":
                    return {
                      mapKey: i,
                      mapValue: Object.assign(Object.assign({}, s), {
                        kind: "enum"
                      })
                    };
                  default:
                    throw new Error("invalid DescriptorProto: unsupported map entry value field");
                }
              }(t));
              const n = a.messages.get(_(e.typeName));
              return (0, o.assert)(void 0 !== n, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), Object.assign(Object.assign({}, f), {
                kind: "field",
                fieldKind: "message",
                repeated: m,
                message: n
              });
            }
          case r.FieldDescriptorProto_Type.ENUM:
            {
              (0, o.assert)(e.typeName, "invalid FieldDescriptorProto: missing type_name");
              const t = a.enums.get(_(e.typeName));
              return (0, o.assert)(void 0 !== t, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), Object.assign(Object.assign({}, f), {
                kind: "field",
                fieldKind: "enum",
                getDefaultValue: R,
                repeated: m,
                enum: t
              });
            }
          default:
            {
              const t = O[e.type];
              return (0, o.assert)(t, `invalid FieldDescriptorProto: unknown type ${e.type}`), Object.assign(Object.assign({}, f), {
                kind: "field",
                fieldKind: "scalar",
                getDefaultValue: R,
                repeated: m,
                scalar: t,
                longType: (null === (d = e.options) || void 0 === d ? void 0 : d.jstype) == r.FieldOptions_JSType.JS_STRING ? l.LongType.STRING : l.LongType.BIGINT
              });
            }
        }
      }
      function w(e, t, n, r, i) {
        (0, o.assert)(e.extendee, "invalid FieldDescriptorProto: missing extendee");
        const s = T(e, t, null, void 0, r, i),
          a = r.messages.get(_(e.extendee));
        return (0, o.assert)(a, `invalid FieldDescriptorProto: extendee ${e.extendee} not found`), Object.assign(Object.assign({}, s), {
          kind: "extension",
          typeName: b(e, n, t),
          parent: n,
          file: t,
          extendee: a,
          toString() {
            return `extension ${this.typeName}`;
          },
          getComments() {
            const n = this.parent ? [...this.parent.getComments().sourcePath, M.DescriptorProto_Extension, this.parent.proto.extension.indexOf(e)] : [M.FileDescriptorProto_Extension, this.file.proto.extension.indexOf(e)];
            return P(t.proto.sourceCodeInfo, n);
          },
          getFeatures() {
            var r;
            return i((null != n ? n : t).getFeatures(), null === (r = e.options) || void 0 === r ? void 0 : r.features);
          }
        });
      }
      function E(e, t) {
        let n, o;
        switch (e) {
          case void 0:
          case "proto2":
            o = "proto2", n = r.Edition.EDITION_PROTO2;
            break;
          case "proto3":
            o = "proto3", n = r.Edition.EDITION_PROTO3;
            break;
          case "editions":
            switch (o = "editions", t) {
              case void 0:
              case r.Edition.EDITION_1_TEST_ONLY:
              case r.Edition.EDITION_2_TEST_ONLY:
              case r.Edition.EDITION_99997_TEST_ONLY:
              case r.Edition.EDITION_99998_TEST_ONLY:
              case r.Edition.EDITION_99999_TEST_ONLY:
              case r.Edition.EDITION_UNKNOWN:
                n = r.Edition.EDITION_UNKNOWN;
                break;
              default:
                n = t;
            }
            break;
          default:
            throw new Error(`invalid FileDescriptorProto: unsupported syntax: ${e}`);
        }
        if ("editions" === e && t === r.Edition.EDITION_UNKNOWN) throw new Error(`invalid FileDescriptorProto: syntax ${e} cannot have edition ${String(t)}`);
        return {
          syntax: o,
          edition: n
        };
      }
      function v(e, t) {
        return e.dependency.map(e => {
          const n = t.files.find(t => t.proto.name === e);
          return (0, o.assert)(n), n;
        });
      }
      function b(e, t, n) {
        let r;
        return (0, o.assert)(e.name, `invalid ${e.getType().typeName}: missing name`), r = t ? `${t.typeName}.${e.name}` : void 0 !== n.proto.package ? `${n.proto.package}.${e.name}` : `${e.name}`, r;
      }
      function _(e) {
        return e.startsWith(".") ? e.substring(1) : e;
      }
      function S(e, t) {
        var n;
        const r = e.oneofIndex;
        if (void 0 === r) return;
        let i;
        return !0 !== e.proto3Optional && (i = t[r], (0, o.assert)(i, `invalid FieldDescriptorProto: oneof #${r} for field #${null !== (n = e.number) && void 0 !== n ? n : -1} not found`)), i;
      }
      function N(e, t) {
        switch (t) {
          case "proto2":
            return void 0 === e.oneofIndex && e.label === r.FieldDescriptorProto_Label.OPTIONAL;
          case "proto3":
            return !0 === e.proto3Optional;
          case "editions":
            return !1;
        }
      }
      function k(e, t) {
        const {
          repeatedFieldEncoding: n
        } = t();
        if (n != r.FeatureSet_RepeatedFieldEncoding.PACKED) return !1;
        switch (e.type) {
          case r.FieldDescriptorProto_Type.STRING:
          case r.FieldDescriptorProto_Type.BYTES:
          case r.FieldDescriptorProto_Type.GROUP:
          case r.FieldDescriptorProto_Type.MESSAGE:
            return !1;
          default:
            return !0;
        }
      }
      function I(e, t, n, o) {
        var i, s, a, u, l, c;
        switch (n.type) {
          case r.FieldDescriptorProto_Type.STRING:
          case r.FieldDescriptorProto_Type.BYTES:
          case r.FieldDescriptorProto_Type.GROUP:
          case r.FieldDescriptorProto_Type.MESSAGE:
            return !1;
          default:
            switch (e.edition) {
              case r.Edition.EDITION_PROTO2:
                return null !== (s = null === (i = n.options) || void 0 === i ? void 0 : i.packed) && void 0 !== s && s;
              case r.Edition.EDITION_PROTO3:
                return null === (u = null === (a = n.options) || void 0 === a ? void 0 : a.packed) || void 0 === u || u;
              default:
                {
                  const {
                    repeatedFieldEncoding: i
                  } = o(null !== (l = null == t ? void 0 : t.getFeatures()) && void 0 !== l ? l : e.getFeatures(), null === (c = n.options) || void 0 === c ? void 0 : c.features);
                  return i == r.FeatureSet_RepeatedFieldEncoding.PACKED;
                }
            }
        }
      }
      t.createDescriptorSet = function (e, t) {
        var n;
        const o = {
            files: [],
            enums: new Map(),
            messages: new Map(),
            services: new Map(),
            extensions: new Map(),
            mapEntries: new Map()
          },
          i = (0, c.isMessage)(e, r.FileDescriptorSet) ? e.file : e instanceof Uint8Array ? r.FileDescriptorSet.fromBinary(e).file : e,
          s = new Map();
        for (const e of i) {
          const r = null !== (n = e.edition) && void 0 !== n ? n : E(e.syntax, e.edition).edition;
          let i = s.get(r);
          void 0 === i && (i = (0, u.createFeatureResolver)(r, null == t ? void 0 : t.featureSetDefaults, null == t ? void 0 : t.serializationOptions), s.set(r, i)), p(e, o, i);
        }
        return o;
      };
      const O = {
        [r.FieldDescriptorProto_Type.DOUBLE]: l.ScalarType.DOUBLE,
        [r.FieldDescriptorProto_Type.FLOAT]: l.ScalarType.FLOAT,
        [r.FieldDescriptorProto_Type.INT64]: l.ScalarType.INT64,
        [r.FieldDescriptorProto_Type.UINT64]: l.ScalarType.UINT64,
        [r.FieldDescriptorProto_Type.INT32]: l.ScalarType.INT32,
        [r.FieldDescriptorProto_Type.FIXED64]: l.ScalarType.FIXED64,
        [r.FieldDescriptorProto_Type.FIXED32]: l.ScalarType.FIXED32,
        [r.FieldDescriptorProto_Type.BOOL]: l.ScalarType.BOOL,
        [r.FieldDescriptorProto_Type.STRING]: l.ScalarType.STRING,
        [r.FieldDescriptorProto_Type.GROUP]: void 0,
        [r.FieldDescriptorProto_Type.MESSAGE]: void 0,
        [r.FieldDescriptorProto_Type.BYTES]: l.ScalarType.BYTES,
        [r.FieldDescriptorProto_Type.UINT32]: l.ScalarType.UINT32,
        [r.FieldDescriptorProto_Type.ENUM]: void 0,
        [r.FieldDescriptorProto_Type.SFIXED32]: l.ScalarType.SFIXED32,
        [r.FieldDescriptorProto_Type.SFIXED64]: l.ScalarType.SFIXED64,
        [r.FieldDescriptorProto_Type.SINT32]: l.ScalarType.SINT32,
        [r.FieldDescriptorProto_Type.SINT64]: l.ScalarType.SINT64
      };
      function P(e, t) {
        if (!e) return {
          leadingDetached: [],
          sourcePath: t
        };
        for (const n of e.location) if (n.path.length === t.length && !n.path.some((e, n) => t[n] !== e)) return {
          leadingDetached: n.leadingDetachedComments,
          leading: n.leadingComments,
          trailing: n.trailingComments,
          sourcePath: t
        };
        return {
          leadingDetached: [],
          sourcePath: t
        };
      }
      var M;
      function F() {
        var e, t, n;
        const o = [];
        this.repeated && o.push("repeated"), this.optional && o.push("optional");
        let i;
        switch ("proto2" == ("extension" === this.kind ? this.file : this.parent.file).syntax && this.proto.label === r.FieldDescriptorProto_Label.REQUIRED && o.push("required"), this.fieldKind) {
          case "scalar":
            i = l.ScalarType[this.scalar].toLowerCase();
            break;
          case "enum":
            i = this.enum.typeName;
            break;
          case "message":
            i = this.message.typeName;
            break;
          case "map":
            {
              const e = l.ScalarType[this.mapKey].toLowerCase();
              let t;
              switch (this.mapValue.kind) {
                case "scalar":
                  t = l.ScalarType[this.mapValue.scalar].toLowerCase();
                  break;
                case "enum":
                  t = this.mapValue.enum.typeName;
                  break;
                case "message":
                  t = this.mapValue.message.typeName;
              }
              i = `map<${e}, ${t}>`;
              break;
            }
        }
        o.push(`${i} ${this.name} = ${this.number}`);
        const s = [];
        void 0 !== (null === (e = this.proto.options) || void 0 === e ? void 0 : e.packed) && s.push(`packed = ${this.proto.options.packed.toString()}`);
        let a = this.proto.defaultValue;
        return void 0 !== a && (this.proto.type != r.FieldDescriptorProto_Type.BYTES && this.proto.type != r.FieldDescriptorProto_Type.STRING || (a = '"' + a.replace('"', '\\"') + '"'), s.push(`default = ${a}`)), void 0 !== this.jsonName && s.push(`json_name = "${this.jsonName}"`), void 0 !== (null === (t = this.proto.options) || void 0 === t ? void 0 : t.jstype) && s.push(`jstype = ${r.FieldOptions_JSType[this.proto.options.jstype]}`), !0 === (null === (n = this.proto.options) || void 0 === n ? void 0 : n.deprecated) && s.push("deprecated = true"), s.length > 0 && o.push("[" + s.join(", ") + "]"), o.join(" ");
      }
      function R() {
        const e = this.proto.defaultValue;
        if (void 0 !== e) switch (this.fieldKind) {
          case "enum":
            return (0, a.parseTextFormatEnumValue)(this.enum, e);
          case "scalar":
            return (0, a.parseTextFormatScalarValue)(this.scalar, e);
          default:
            return;
        }
      }
      !function (e) {
        e[e.FileDescriptorProto_Package = 2] = "FileDescriptorProto_Package", e[e.FileDescriptorProto_MessageType = 4] = "FileDescriptorProto_MessageType", e[e.FileDescriptorProto_EnumType = 5] = "FileDescriptorProto_EnumType", e[e.FileDescriptorProto_Service = 6] = "FileDescriptorProto_Service", e[e.FileDescriptorProto_Extension = 7] = "FileDescriptorProto_Extension", e[e.FileDescriptorProto_Syntax = 12] = "FileDescriptorProto_Syntax", e[e.DescriptorProto_Field = 2] = "DescriptorProto_Field", e[e.DescriptorProto_NestedType = 3] = "DescriptorProto_NestedType", e[e.DescriptorProto_EnumType = 4] = "DescriptorProto_EnumType", e[e.DescriptorProto_Extension = 6] = "DescriptorProto_Extension", e[e.DescriptorProto_OneofDecl = 8] = "DescriptorProto_OneofDecl", e[e.EnumDescriptorProto_Value = 2] = "EnumDescriptorProto_Value", e[e.ServiceDescriptorProto_Method = 2] = "ServiceDescriptorProto_Method";
      }(M || (M = {}));
    },
    9452(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.createRegistryFromDescriptors = void 0;
      const r = n(3401),
        o = n(4100),
        i = n(1099),
        s = n(2883),
        a = n(6847),
        u = n(7492),
        l = n(7262),
        c = n(5723),
        p = n(7559),
        d = n(4779),
        f = n(3586),
        m = n(2996),
        h = n(8939),
        g = n(2920),
        y = n(3457),
        T = [l.Any, u.Duration, c.Empty, p.FieldMask, d.Struct, d.Value, d.ListValue, a.Timestamp, u.Duration, m.DoubleValue, m.FloatValue, m.Int64Value, m.Int32Value, m.UInt32Value, m.UInt64Value, m.BoolValue, m.StringValue, m.BytesValue],
        w = [(0, f.getEnumType)(d.NullValue)];
      function E(e, t) {
        var n;
        const o = {
          kind: e.fieldKind,
          no: e.number,
          name: e.name,
          jsonName: e.jsonName,
          delimited: e.proto.type == h.FieldDescriptorProto_Type.GROUP,
          repeated: e.repeated,
          packed: e.packed,
          oneof: null === (n = e.oneof) || void 0 === n ? void 0 : n.name,
          opt: e.optional,
          req: e.proto.label === h.FieldDescriptorProto_Label.REQUIRED
        };
        switch (e.fieldKind) {
          case "map":
            {
              let n;
              switch ((0, r.assert)("field" == e.kind), e.mapValue.kind) {
                case "scalar":
                  n = e.mapValue.scalar;
                  break;
                case "enum":
                  n = v(e.mapValue.enum, t, e);
                  break;
                case "message":
                  n = v(e.mapValue.message, t, e);
              }
              o.K = e.mapKey, o.V = {
                kind: e.mapValue.kind,
                T: n
              };
              break;
            }
          case "message":
            o.T = v(e.message, t, e);
            break;
          case "enum":
            o.T = v(e.enum, t, e), o.default = e.getDefaultValue();
            break;
          case "scalar":
            o.L = e.longType, o.T = e.scalar, o.default = e.getDefaultValue();
        }
        return o;
      }
      function v(e, t, n) {
        const o = "message" == e.kind ? t.findMessage(e.typeName) : t.findEnum(e.typeName);
        return (0, r.assert)(o, `${e.toString()}" for ${n.toString()} not found`), o;
      }
      t.createRegistryFromDescriptors = function (e, t = !0) {
        const n = e instanceof Uint8Array || (0, y.isMessage)(e, h.FileDescriptorSet) ? (0, g.createDescriptorSet)(e) : e,
          r = new Map(),
          a = new Map(),
          u = new Map(),
          l = new Map(),
          c = {};
        if (t) {
          for (const e of T) a.set(e.typeName, e);
          for (const e of w) r.set(e.typeName, e);
        }
        return {
          findEnum(e) {
            const t = r.get(e);
            if (t) return t;
            const a = n.enums.get(e);
            if (!a) return;
            const u = ("proto3" == a.file.syntax ? o.proto3 : i.proto2).makeEnumType(e, a.values.map(e => ({
              no: e.number,
              name: e.name,
              localName: (0, s.localName)(e)
            })), {});
            return r.set(e, u), u;
          },
          findMessage(e) {
            const t = a.get(e);
            if (t) return t;
            const r = n.messages.get(e);
            if (!r) return;
            const u = "proto3" == r.file.syntax ? o.proto3 : i.proto2,
              l = [],
              c = u.makeMessageType(e, () => l, {
                localName: (0, s.localName)(r)
              });
            a.set(e, c);
            for (const e of r.fields) l.push(E(e, this));
            return c;
          },
          findService(e) {
            const t = c[e];
            if (t) return t;
            const r = n.services.get(e);
            if (!r) return;
            const o = {};
            for (const e of r.methods) {
              const t = v(e.input, this, e),
                n = v(e.output, this, e);
              o[(0, s.localName)(e)] = {
                name: e.name,
                I: t,
                O: n,
                kind: e.methodKind,
                idempotency: e.idempotency
              };
            }
            return c[e] = {
              typeName: r.typeName,
              methods: o
            };
          },
          findExtensionFor(e, t) {
            var r;
            if (!n.messages.has(e)) return;
            let o = l.get(e);
            if (!o) {
              o = new Map(), l.set(e, o);
              for (const t of n.extensions.values()) t.extendee.typeName == e && o.set(t.number, t);
            }
            const i = null === (r = l.get(e)) || void 0 === r ? void 0 : r.get(t);
            return i ? this.findExtension(i.typeName) : void 0;
          },
          findExtension(e) {
            const t = u.get(e);
            if (t) return t;
            const r = n.extensions.get(e);
            if (!r) return;
            const s = v(r.extendee, this, r),
              a = ("proto3" == r.file.syntax ? o.proto3 : i.proto2).makeExtension(e, s, E(r, this));
            return u.set(e, a), a;
          }
        };
      };
    },
    355(e, t) {
      "use strict";

      function n(...e) {
        const t = {},
          n = {},
          r = {},
          o = new Map(),
          i = new Map(),
          s = {
            findMessage: e => t[e],
            findEnum: e => n[e],
            findService: e => r[e],
            findExtensionFor(e, t) {
              var n, r;
              return null !== (r = null === (n = i.get(e)) || void 0 === n ? void 0 : n.get(t)) && void 0 !== r ? r : void 0;
            },
            findExtension(e) {
              var t;
              return null !== (t = o.get(e)) && void 0 !== t ? t : void 0;
            },
            add(e) {
              var s;
              if ("fields" in e) this.findMessage(e.typeName) || (t[e.typeName] = e, e.fields.list().forEach(a));else if ("methods" in e) {
                if (!this.findService(e.typeName)) {
                  r[e.typeName] = e;
                  for (const t of Object.values(e.methods)) this.add(t.I), this.add(t.O);
                }
              } else if ("extendee" in e) {
                if (!o.has(e.typeName)) {
                  o.set(e.typeName, e);
                  const t = e.extendee.typeName;
                  i.has(t) || i.set(t, new Map()), null === (s = i.get(t)) || void 0 === s || s.set(e.field.no, e), this.add(e.extendee), a(e.field);
                }
              } else n[e.typeName] = e;
            }
          };
        function a(e) {
          "message" == e.kind ? s.add(e.T) : "map" == e.kind && "message" == e.V.kind ? s.add(e.V.T) : "enum" == e.kind && s.add(e.T);
        }
        for (const t of e) s.add(t);
        return s;
      }
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.createMutableRegistry = t.createRegistry = void 0, t.createRegistry = function (...e) {
        const t = n(...e);
        return delete t.add, t;
      }, t.createMutableRegistry = n;
    }