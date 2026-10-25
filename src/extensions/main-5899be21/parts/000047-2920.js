2920(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.createDescriptorSet = void 0;
      const n = e(8939),
        s = e(3401),
        i = e(1773),
        o = e(2883),
        a = e(482),
        u = e(7744),
        c = e(4411),
        l = e(3457);
      function m(t, r, e) {
        var n, i;
        (0, s.assert)(t.name, "invalid FileDescriptorProto: missing name");
        const o = Object.assign(Object.assign({
          kind: "file",
          proto: t,
          deprecated: null !== (i = null === (n = t.options) || void 0 === n ? void 0 : n.deprecated) && void 0 !== i && i
        }, J(t.syntax, t.edition)), {
          name: t.name.replace(/\.proto/, ""),
          dependencies: S(t, r),
          enums: [],
          messages: [],
          extensions: [],
          services: [],
          toString() {
            return `file ${this.proto.name}`;
          },
          getSyntaxComments() {
            return T(this.proto.sourceCodeInfo, [x.FileDescriptorProto_Syntax]);
          },
          getPackageComments() {
            return T(this.proto.sourceCodeInfo, [x.FileDescriptorProto_Package]);
          },
          getFeatures() {
            var r;
            return e(null === (r = t.options) || void 0 === r ? void 0 : r.features);
          }
        });
        r.mapEntries.clear();
        for (const n of t.enumType) p(n, o, void 0, r, e);
        for (const n of t.messageType) h(n, o, void 0, r, e);
        for (const n of t.service) g(n, o, r, e);
        d(o, r, e);
        for (const t of r.mapEntries.values()) f(t, r, e);
        for (const t of o.messages) f(t, r, e), d(t, r, e);
        r.mapEntries.clear(), r.files.push(o);
      }
      function d(t, r, e) {
        switch (t.kind) {
          case "file":
            for (const n of t.proto.extension) {
              const s = w(n, t, void 0, r, e);
              t.extensions.push(s), r.extensions.set(s.typeName, s);
            }
            break;
          case "message":
            for (const n of t.proto.extension) {
              const s = w(n, t.file, t, r, e);
              t.nestedExtensions.push(s), r.extensions.set(s.typeName, s);
            }
            for (const n of t.nestedMessages) d(n, r, e);
        }
      }
      function f(t, r, e) {
        const n = t.proto.oneofDecl.map(r => function (t, r, e) {
            return (0, s.assert)(t.name, "invalid OneofDescriptorProto: missing name"), {
              kind: "oneof",
              proto: t,
              deprecated: !1,
              parent: r,
              fields: [],
              name: t.name,
              toString() {
                return `oneof ${r.typeName}.${this.name}`;
              },
              getComments() {
                const t = [...this.parent.getComments().sourcePath, x.DescriptorProto_OneofDecl, this.parent.proto.oneofDecl.indexOf(this.proto)];
                return T(r.file.proto.sourceCodeInfo, t);
              },
              getFeatures() {
                var n;
                return e(r.getFeatures(), null === (n = t.options) || void 0 === n ? void 0 : n.features);
              }
            };
          }(r, t, e)),
          i = new Set();
        for (const s of t.proto.field) {
          const o = b(s, n),
            a = y(s, t.file, t, o, r, e);
          t.fields.push(a), void 0 === o ? t.members.push(a) : (o.fields.push(a), i.has(o) || (i.add(o), t.members.push(o)));
        }
        for (const r of n.filter(t => i.has(t))) t.oneofs.push(r);
        for (const n of t.nestedMessages) f(n, r, e);
      }
      function p(t, r, e, n, i) {
        var a, u, c;
        (0, s.assert)(t.name, "invalid EnumDescriptorProto: missing name");
        const l = {
          kind: "enum",
          proto: t,
          deprecated: null !== (u = null === (a = t.options) || void 0 === a ? void 0 : a.deprecated) && void 0 !== u && u,
          file: r,
          parent: e,
          name: t.name,
          typeName: B(t, e, r),
          values: [],
          sharedPrefix: (0, o.findEnumSharedPrefix)(t.name, t.value.map(t => {
            var r;
            return null !== (r = t.name) && void 0 !== r ? r : "";
          })),
          toString() {
            return `enum ${this.typeName}`;
          },
          getComments() {
            const t = this.parent ? [...this.parent.getComments().sourcePath, x.DescriptorProto_EnumType, this.parent.proto.enumType.indexOf(this.proto)] : [x.FileDescriptorProto_EnumType, this.file.proto.enumType.indexOf(this.proto)];
            return T(r.proto.sourceCodeInfo, t);
          },
          getFeatures() {
            var n, s;
            return i(null !== (n = null == e ? void 0 : e.getFeatures()) && void 0 !== n ? n : r.getFeatures(), null === (s = t.options) || void 0 === s ? void 0 : s.features);
          }
        };
        n.enums.set(l.typeName, l), t.value.forEach(t => {
          var e, n;
          (0, s.assert)(t.name, "invalid EnumValueDescriptorProto: missing name"), (0, s.assert)(void 0 !== t.number, "invalid EnumValueDescriptorProto: missing number"), l.values.push({
            kind: "enum_value",
            proto: t,
            deprecated: null !== (n = null === (e = t.options) || void 0 === e ? void 0 : e.deprecated) && void 0 !== n && n,
            parent: l,
            name: t.name,
            number: t.number,
            toString() {
              return `enum value ${l.typeName}.${this.name}`;
            },
            declarationString() {
              var t;
              let r = `${this.name} = ${this.number}`;
              return !0 === (null === (t = this.proto.options) || void 0 === t ? void 0 : t.deprecated) && (r += " [deprecated = true]"), r;
            },
            getComments() {
              const t = [...this.parent.getComments().sourcePath, x.EnumDescriptorProto_Value, this.parent.proto.value.indexOf(this.proto)];
              return T(r.proto.sourceCodeInfo, t);
            },
            getFeatures() {
              var r;
              return i(l.getFeatures(), null === (r = t.options) || void 0 === r ? void 0 : r.features);
            }
          });
        }), (null !== (c = null == e ? void 0 : e.nestedEnums) && void 0 !== c ? c : r.enums).push(l);
      }
      function h(t, r, e, n, i) {
        var o, a, u, c;
        (0, s.assert)(t.name, "invalid DescriptorProto: missing name");
        const l = {
          kind: "message",
          proto: t,
          deprecated: null !== (a = null === (o = t.options) || void 0 === o ? void 0 : o.deprecated) && void 0 !== a && a,
          file: r,
          parent: e,
          name: t.name,
          typeName: B(t, e, r),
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
            const t = this.parent ? [...this.parent.getComments().sourcePath, x.DescriptorProto_NestedType, this.parent.proto.nestedType.indexOf(this.proto)] : [x.FileDescriptorProto_MessageType, this.file.proto.messageType.indexOf(this.proto)];
            return T(r.proto.sourceCodeInfo, t);
          },
          getFeatures() {
            var n, s;
            return i(null !== (n = null == e ? void 0 : e.getFeatures()) && void 0 !== n ? n : r.getFeatures(), null === (s = t.options) || void 0 === s ? void 0 : s.features);
          }
        };
        !0 === (null === (u = t.options) || void 0 === u ? void 0 : u.mapEntry) ? n.mapEntries.set(l.typeName, l) : ((null !== (c = null == e ? void 0 : e.nestedMessages) && void 0 !== c ? c : r.messages).push(l), n.messages.set(l.typeName, l));
        for (const e of t.enumType) p(e, r, l, n, i);
        for (const e of t.nestedType) h(e, r, l, n, i);
      }
      function g(t, r, e, n) {
        var i, o;
        (0, s.assert)(t.name, "invalid ServiceDescriptorProto: missing name");
        const a = {
          kind: "service",
          proto: t,
          deprecated: null !== (o = null === (i = t.options) || void 0 === i ? void 0 : i.deprecated) && void 0 !== o && o,
          file: r,
          name: t.name,
          typeName: B(t, void 0, r),
          methods: [],
          toString() {
            return `service ${this.typeName}`;
          },
          getComments() {
            const t = [x.FileDescriptorProto_Service, this.file.proto.service.indexOf(this.proto)];
            return T(r.proto.sourceCodeInfo, t);
          },
          getFeatures() {
            var e;
            return n(r.getFeatures(), null === (e = t.options) || void 0 === e ? void 0 : e.features);
          }
        };
        r.services.push(a), e.services.set(a.typeName, a);
        for (const r of t.method) a.methods.push(_(r, a, e, n));
      }
      function _(t, r, e, o) {
        var a, u, c;
        let l, m;
        switch ((0, s.assert)(t.name, "invalid MethodDescriptorProto: missing name"), (0, s.assert)(t.inputType, "invalid MethodDescriptorProto: missing input_type"), (0, s.assert)(t.outputType, "invalid MethodDescriptorProto: missing output_type"), l = !0 === t.clientStreaming && !0 === t.serverStreaming ? i.MethodKind.BiDiStreaming : !0 === t.clientStreaming ? i.MethodKind.ClientStreaming : !0 === t.serverStreaming ? i.MethodKind.ServerStreaming : i.MethodKind.Unary, null === (a = t.options) || void 0 === a ? void 0 : a.idempotencyLevel) {
          case n.MethodOptions_IdempotencyLevel.IDEMPOTENT:
            m = i.MethodIdempotency.Idempotent;
            break;
          case n.MethodOptions_IdempotencyLevel.NO_SIDE_EFFECTS:
            m = i.MethodIdempotency.NoSideEffects;
            break;
          case n.MethodOptions_IdempotencyLevel.IDEMPOTENCY_UNKNOWN:
          case void 0:
            m = void 0;
        }
        const d = e.messages.get(q(t.inputType)),
          f = e.messages.get(q(t.outputType));
        (0, s.assert)(d, `invalid MethodDescriptorProto: input_type ${t.inputType} not found`), (0, s.assert)(f, `invalid MethodDescriptorProto: output_type ${t.inputType} not found`);
        const p = t.name;
        return {
          kind: "rpc",
          proto: t,
          deprecated: null !== (c = null === (u = t.options) || void 0 === u ? void 0 : u.deprecated) && void 0 !== c && c,
          parent: r,
          name: p,
          methodKind: l,
          input: d,
          output: f,
          idempotency: m,
          toString: () => `rpc ${r.typeName}.${p}`,
          getComments() {
            const t = [...this.parent.getComments().sourcePath, x.ServiceDescriptorProto_Method, this.parent.proto.method.indexOf(this.proto)];
            return T(r.file.proto.sourceCodeInfo, t);
          },
          getFeatures() {
            var e;
            return o(r.getFeatures(), null === (e = t.options) || void 0 === e ? void 0 : e.features);
          }
        };
      }
      function y(t, r, e, i, a, u) {
        var l, m, d;
        (0, s.assert)(t.name, "invalid FieldDescriptorProto: missing name"), (0, s.assert)(t.number, "invalid FieldDescriptorProto: missing number"), (0, s.assert)(t.type, "invalid FieldDescriptorProto: missing type");
        const f = {
            proto: t,
            deprecated: null !== (m = null === (l = t.options) || void 0 === l ? void 0 : l.deprecated) && void 0 !== m && m,
            name: t.name,
            number: t.number,
            parent: e,
            oneof: i,
            optional: v(t, r.syntax),
            packedByDefault: k(t, u),
            packed: P(r, e, t, u),
            jsonName: t.jsonName === (0, o.fieldJsonName)(t.name) ? void 0 : t.jsonName,
            scalar: void 0,
            longType: void 0,
            message: void 0,
            enum: void 0,
            mapKey: void 0,
            mapValue: void 0,
            declarationString: E,
            toString() {
              return `field ${this.parent.typeName}.${this.name}`;
            },
            getComments() {
              const t = [...this.parent.getComments().sourcePath, x.DescriptorProto_Field, this.parent.proto.field.indexOf(this.proto)];
              return T(r.proto.sourceCodeInfo, t);
            },
            getFeatures() {
              var r;
              return u(e.getFeatures(), null === (r = t.options) || void 0 === r ? void 0 : r.features);
            }
          },
          p = t.label === n.FieldDescriptorProto_Label.REPEATED;
        switch (t.type) {
          case n.FieldDescriptorProto_Type.MESSAGE:
          case n.FieldDescriptorProto_Type.GROUP:
            {
              (0, s.assert)(t.typeName, "invalid FieldDescriptorProto: missing type_name");
              const r = a.mapEntries.get(q(t.typeName));
              if (void 0 !== r) return (0, s.assert)(p, "invalid FieldDescriptorProto: expected map entry to be repeated"), Object.assign(Object.assign(Object.assign({}, f), {
                kind: "field",
                fieldKind: "map",
                repeated: !1
              }), function (t) {
                var r, e;
                (0, s.assert)(null === (r = t.proto.options) || void 0 === r ? void 0 : r.mapEntry, `invalid DescriptorProto: expected ${t.toString()} to be a map entry`), (0, s.assert)(2 === t.fields.length, `invalid DescriptorProto: map entry ${t.toString()} has ${t.fields.length} fields`);
                const n = t.fields.find(t => 1 === t.proto.number);
                (0, s.assert)(n, `invalid DescriptorProto: map entry ${t.toString()} is missing key field`);
                const i = n.scalar;
                (0, s.assert)(void 0 !== i && i !== c.ScalarType.BYTES && i !== c.ScalarType.FLOAT && i !== c.ScalarType.DOUBLE, `invalid DescriptorProto: map entry ${t.toString()} has unexpected key type ${null !== (e = n.proto.type) && void 0 !== e ? e : -1}`);
                const o = t.fields.find(t => 2 === t.proto.number);
                switch ((0, s.assert)(o, `invalid DescriptorProto: map entry ${t.toString()} is missing value field`), o.fieldKind) {
                  case "scalar":
                    return {
                      mapKey: i,
                      mapValue: Object.assign(Object.assign({}, o), {
                        kind: "scalar"
                      })
                    };
                  case "message":
                    return {
                      mapKey: i,
                      mapValue: Object.assign(Object.assign({}, o), {
                        kind: "message"
                      })
                    };
                  case "enum":
                    return {
                      mapKey: i,
                      mapValue: Object.assign(Object.assign({}, o), {
                        kind: "enum"
                      })
                    };
                  default:
                    throw new Error("invalid DescriptorProto: unsupported map entry value field");
                }
              }(r));
              const e = a.messages.get(q(t.typeName));
              return (0, s.assert)(void 0 !== e, `invalid FieldDescriptorProto: type_name ${t.typeName} not found`), Object.assign(Object.assign({}, f), {
                kind: "field",
                fieldKind: "message",
                repeated: p,
                message: e
              });
            }
          case n.FieldDescriptorProto_Type.ENUM:
            {
              (0, s.assert)(t.typeName, "invalid FieldDescriptorProto: missing type_name");
              const r = a.enums.get(q(t.typeName));
              return (0, s.assert)(void 0 !== r, `invalid FieldDescriptorProto: type_name ${t.typeName} not found`), Object.assign(Object.assign({}, f), {
                kind: "field",
                fieldKind: "enum",
                getDefaultValue: R,
                repeated: p,
                enum: r
              });
            }
          default:
            {
              const r = I[t.type];
              return (0, s.assert)(r, `invalid FieldDescriptorProto: unknown type ${t.type}`), Object.assign(Object.assign({}, f), {
                kind: "field",
                fieldKind: "scalar",
                getDefaultValue: R,
                repeated: p,
                scalar: r,
                longType: (null === (d = t.options) || void 0 === d ? void 0 : d.jstype) == n.FieldOptions_JSType.JS_STRING ? c.LongType.STRING : c.LongType.BIGINT
              });
            }
        }
      }
      function w(t, r, e, n, i) {
        (0, s.assert)(t.extendee, "invalid FieldDescriptorProto: missing extendee");
        const o = y(t, r, null, void 0, n, i),
          a = n.messages.get(q(t.extendee));
        return (0, s.assert)(a, `invalid FieldDescriptorProto: extendee ${t.extendee} not found`), Object.assign(Object.assign({}, o), {
          kind: "extension",
          typeName: B(t, e, r),
          parent: e,
          file: r,
          extendee: a,
          toString() {
            return `extension ${this.typeName}`;
          },
          getComments() {
            const e = this.parent ? [...this.parent.getComments().sourcePath, x.DescriptorProto_Extension, this.parent.proto.extension.indexOf(t)] : [x.FileDescriptorProto_Extension, this.file.proto.extension.indexOf(t)];
            return T(r.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var n;
            return i((null != e ? e : r).getFeatures(), null === (n = t.options) || void 0 === n ? void 0 : n.features);
          }
        });
      }
      function J(t, r) {
        let e, s;
        switch (t) {
          case void 0:
          case "proto2":
            s = "proto2", e = n.Edition.EDITION_PROTO2;
            break;
          case "proto3":
            s = "proto3", e = n.Edition.EDITION_PROTO3;
            break;
          case "editions":
            switch (s = "editions", r) {
              case void 0:
              case n.Edition.EDITION_1_TEST_ONLY:
              case n.Edition.EDITION_2_TEST_ONLY:
              case n.Edition.EDITION_99997_TEST_ONLY:
              case n.Edition.EDITION_99998_TEST_ONLY:
              case n.Edition.EDITION_99999_TEST_ONLY:
              case n.Edition.EDITION_UNKNOWN:
                e = n.Edition.EDITION_UNKNOWN;
                break;
              default:
                e = r;
            }
            break;
          default:
            throw new Error(`invalid FileDescriptorProto: unsupported syntax: ${t}`);
        }
        if ("editions" === t && r === n.Edition.EDITION_UNKNOWN) throw new Error(`invalid FileDescriptorProto: syntax ${t} cannot have edition ${String(r)}`);
        return {
          syntax: s,
          edition: e
        };
      }
      function S(t, r) {
        return t.dependency.map(t => {
          const e = r.files.find(r => r.proto.name === t);
          return (0, s.assert)(e), e;
        });
      }
      function B(t, r, e) {
        let n;
        return (0, s.assert)(t.name, `invalid ${t.getType().typeName}: missing name`), n = r ? `${r.typeName}.${t.name}` : void 0 !== e.proto.package ? `${e.proto.package}.${t.name}` : `${t.name}`, n;
      }
      function q(t) {
        return t.startsWith(".") ? t.substring(1) : t;
      }
      function b(t, r) {
        var e;
        const n = t.oneofIndex;
        if (void 0 === n) return;
        let i;
        return !0 !== t.proto3Optional && (i = r[n], (0, s.assert)(i, `invalid FieldDescriptorProto: oneof #${n} for field #${null !== (e = t.number) && void 0 !== e ? e : -1} not found`)), i;
      }
      function v(t, r) {
        switch (r) {
          case "proto2":
            return void 0 === t.oneofIndex && t.label === n.FieldDescriptorProto_Label.OPTIONAL;
          case "proto3":
            return !0 === t.proto3Optional;
          case "editions":
            return !1;
        }
      }
      function k(t, r) {
        const {
          repeatedFieldEncoding: e
        } = r();
        if (e != n.FeatureSet_RepeatedFieldEncoding.PACKED) return !1;
        switch (t.type) {
          case n.FieldDescriptorProto_Type.STRING:
          case n.FieldDescriptorProto_Type.BYTES:
          case n.FieldDescriptorProto_Type.GROUP:
          case n.FieldDescriptorProto_Type.MESSAGE:
            return !1;
          default:
            return !0;
        }
      }
      function P(t, r, e, s) {
        var i, o, a, u, c, l;
        switch (e.type) {
          case n.FieldDescriptorProto_Type.STRING:
          case n.FieldDescriptorProto_Type.BYTES:
          case n.FieldDescriptorProto_Type.GROUP:
          case n.FieldDescriptorProto_Type.MESSAGE:
            return !1;
          default:
            switch (t.edition) {
              case n.Edition.EDITION_PROTO2:
                return null !== (o = null === (i = e.options) || void 0 === i ? void 0 : i.packed) && void 0 !== o && o;
              case n.Edition.EDITION_PROTO3:
                return null === (u = null === (a = e.options) || void 0 === a ? void 0 : a.packed) || void 0 === u || u;
              default:
                {
                  const {
                    repeatedFieldEncoding: i
                  } = s(null !== (c = null == r ? void 0 : r.getFeatures()) && void 0 !== c ? c : t.getFeatures(), null === (l = e.options) || void 0 === l ? void 0 : l.features);
                  return i == n.FeatureSet_RepeatedFieldEncoding.PACKED;
                }
            }
        }
      }
      r.createDescriptorSet = function (t, r) {
        var e;
        const s = {
            files: [],
            enums: new Map(),
            messages: new Map(),
            services: new Map(),
            extensions: new Map(),
            mapEntries: new Map()
          },
          i = (0, l.isMessage)(t, n.FileDescriptorSet) ? t.file : t instanceof Uint8Array ? n.FileDescriptorSet.fromBinary(t).file : t,
          o = new Map();
        for (const t of i) {
          const n = null !== (e = t.edition) && void 0 !== e ? e : J(t.syntax, t.edition).edition;
          let i = o.get(n);
          void 0 === i && (i = (0, u.createFeatureResolver)(n, null == r ? void 0 : r.featureSetDefaults, null == r ? void 0 : r.serializationOptions), o.set(n, i)), m(t, s, i);
        }
        return s;
      };
      const I = {
        [n.FieldDescriptorProto_Type.DOUBLE]: c.ScalarType.DOUBLE,
        [n.FieldDescriptorProto_Type.FLOAT]: c.ScalarType.FLOAT,
        [n.FieldDescriptorProto_Type.INT64]: c.ScalarType.INT64,
        [n.FieldDescriptorProto_Type.UINT64]: c.ScalarType.UINT64,
        [n.FieldDescriptorProto_Type.INT32]: c.ScalarType.INT32,
        [n.FieldDescriptorProto_Type.FIXED64]: c.ScalarType.FIXED64,
        [n.FieldDescriptorProto_Type.FIXED32]: c.ScalarType.FIXED32,
        [n.FieldDescriptorProto_Type.BOOL]: c.ScalarType.BOOL,
        [n.FieldDescriptorProto_Type.STRING]: c.ScalarType.STRING,
        [n.FieldDescriptorProto_Type.GROUP]: void 0,
        [n.FieldDescriptorProto_Type.MESSAGE]: void 0,
        [n.FieldDescriptorProto_Type.BYTES]: c.ScalarType.BYTES,
        [n.FieldDescriptorProto_Type.UINT32]: c.ScalarType.UINT32,
        [n.FieldDescriptorProto_Type.ENUM]: void 0,
        [n.FieldDescriptorProto_Type.SFIXED32]: c.ScalarType.SFIXED32,
        [n.FieldDescriptorProto_Type.SFIXED64]: c.ScalarType.SFIXED64,
        [n.FieldDescriptorProto_Type.SINT32]: c.ScalarType.SINT32,
        [n.FieldDescriptorProto_Type.SINT64]: c.ScalarType.SINT64
      };
      function T(t, r) {
        if (!t) return {
          leadingDetached: [],
          sourcePath: r
        };
        for (const e of t.location) if (e.path.length === r.length && !e.path.some((t, e) => r[e] !== t)) return {
          leadingDetached: e.leadingDetachedComments,
          leading: e.leadingComments,
          trailing: e.trailingComments,
          sourcePath: r
        };
        return {
          leadingDetached: [],
          sourcePath: r
        };
      }
      var x;
      function E() {
        var t, r, e;
        const s = [];
        this.repeated && s.push("repeated"), this.optional && s.push("optional");
        let i;
        switch ("proto2" == ("extension" === this.kind ? this.file : this.parent.file).syntax && this.proto.label === n.FieldDescriptorProto_Label.REQUIRED && s.push("required"), this.fieldKind) {
          case "scalar":
            i = c.ScalarType[this.scalar].toLowerCase();
            break;
          case "enum":
            i = this.enum.typeName;
            break;
          case "message":
            i = this.message.typeName;
            break;
          case "map":
            {
              const t = c.ScalarType[this.mapKey].toLowerCase();
              let r;
              switch (this.mapValue.kind) {
                case "scalar":
                  r = c.ScalarType[this.mapValue.scalar].toLowerCase();
                  break;
                case "enum":
                  r = this.mapValue.enum.typeName;
                  break;
                case "message":
                  r = this.mapValue.message.typeName;
              }
              i = `map<${t}, ${r}>`;
              break;
            }
        }
        s.push(`${i} ${this.name} = ${this.number}`);
        const o = [];
        void 0 !== (null === (t = this.proto.options) || void 0 === t ? void 0 : t.packed) && o.push(`packed = ${this.proto.options.packed.toString()}`);
        let a = this.proto.defaultValue;
        return void 0 !== a && (this.proto.type != n.FieldDescriptorProto_Type.BYTES && this.proto.type != n.FieldDescriptorProto_Type.STRING || (a = '"' + a.replace('"', '\\"') + '"'), o.push(`default = ${a}`)), void 0 !== this.jsonName && o.push(`json_name = "${this.jsonName}"`), void 0 !== (null === (r = this.proto.options) || void 0 === r ? void 0 : r.jstype) && o.push(`jstype = ${n.FieldOptions_JSType[this.proto.options.jstype]}`), !0 === (null === (e = this.proto.options) || void 0 === e ? void 0 : e.deprecated) && o.push("deprecated = true"), o.length > 0 && s.push("[" + o.join(", ") + "]"), s.join(" ");
      }
      function R() {
        const t = this.proto.defaultValue;
        if (void 0 !== t) switch (this.fieldKind) {
          case "enum":
            return (0, a.parseTextFormatEnumValue)(this.enum, t);
          case "scalar":
            return (0, a.parseTextFormatScalarValue)(this.scalar, t);
          default:
            return;
        }
      }
      !function (t) {
        t[t.FileDescriptorProto_Package = 2] = "FileDescriptorProto_Package", t[t.FileDescriptorProto_MessageType = 4] = "FileDescriptorProto_MessageType", t[t.FileDescriptorProto_EnumType = 5] = "FileDescriptorProto_EnumType", t[t.FileDescriptorProto_Service = 6] = "FileDescriptorProto_Service", t[t.FileDescriptorProto_Extension = 7] = "FileDescriptorProto_Extension", t[t.FileDescriptorProto_Syntax = 12] = "FileDescriptorProto_Syntax", t[t.DescriptorProto_Field = 2] = "DescriptorProto_Field", t[t.DescriptorProto_NestedType = 3] = "DescriptorProto_NestedType", t[t.DescriptorProto_EnumType = 4] = "DescriptorProto_EnumType", t[t.DescriptorProto_Extension = 6] = "DescriptorProto_Extension", t[t.DescriptorProto_OneofDecl = 8] = "DescriptorProto_OneofDecl", t[t.EnumDescriptorProto_Value = 2] = "EnumDescriptorProto_Value", t[t.ServiceDescriptorProto_Method = 2] = "ServiceDescriptorProto_Method";
      }(x || (x = {}));
    },
    9452(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.createRegistryFromDescriptors = void 0;
      const n = e(3401),
        s = e(4100),
        i = e(1099),
        o = e(2883),
        a = e(6847),
        u = e(7492),
        c = e(7262),
        l = e(5723),
        m = e(7559),
        d = e(4779),
        f = e(3586),
        p = e(2996),
        h = e(8939),
        g = e(2920),
        _ = e(3457),
        y = [c.Any, u.Duration, l.Empty, m.FieldMask, d.Struct, d.Value, d.ListValue, a.Timestamp, u.Duration, p.DoubleValue, p.FloatValue, p.Int64Value, p.Int32Value, p.UInt32Value, p.UInt64Value, p.BoolValue, p.StringValue, p.BytesValue],
        w = [(0, f.getEnumType)(d.NullValue)];
      function J(t, r) {
        var e;
        const s = {
          kind: t.fieldKind,
          no: t.number,
          name: t.name,
          jsonName: t.jsonName,
          delimited: t.proto.type == h.FieldDescriptorProto_Type.GROUP,
          repeated: t.repeated,
          packed: t.packed,
          oneof: null === (e = t.oneof) || void 0 === e ? void 0 : e.name,
          opt: t.optional,
          req: t.proto.label === h.FieldDescriptorProto_Label.REQUIRED
        };
        switch (t.fieldKind) {
          case "map":
            {
              let e;
              switch ((0, n.assert)("field" == t.kind), t.mapValue.kind) {
                case "scalar":
                  e = t.mapValue.scalar;
                  break;
                case "enum":
                  e = S(t.mapValue.enum, r, t);
                  break;
                case "message":
                  e = S(t.mapValue.message, r, t);
              }
              s.K = t.mapKey, s.V = {
                kind: t.mapValue.kind,
                T: e
              };
              break;
            }
          case "message":
            s.T = S(t.message, r, t);
            break;
          case "enum":
            s.T = S(t.enum, r, t), s.default = t.getDefaultValue();
            break;
          case "scalar":
            s.L = t.longType, s.T = t.scalar, s.default = t.getDefaultValue();
        }
        return s;
      }
      function S(t, r, e) {
        const s = "message" == t.kind ? r.findMessage(t.typeName) : r.findEnum(t.typeName);
        return (0, n.assert)(s, `${t.toString()}" for ${e.toString()} not found`), s;
      }
      r.createRegistryFromDescriptors = function (t, r = !0) {
        const e = t instanceof Uint8Array || (0, _.isMessage)(t, h.FileDescriptorSet) ? (0, g.createDescriptorSet)(t) : t,
          n = new Map(),
          a = new Map(),
          u = new Map(),
          c = new Map(),
          l = {};
        if (r) {
          for (const t of y) a.set(t.typeName, t);
          for (const t of w) n.set(t.typeName, t);
        }
        return {
          findEnum(t) {
            const r = n.get(t);
            if (r) return r;
            const a = e.enums.get(t);
            if (!a) return;
            const u = ("proto3" == a.file.syntax ? s.proto3 : i.proto2).makeEnumType(t, a.values.map(t => ({
              no: t.number,
              name: t.name,
              localName: (0, o.localName)(t)
            })), {});
            return n.set(t, u), u;
          },
          findMessage(t) {
            const r = a.get(t);
            if (r) return r;
            const n = e.messages.get(t);
            if (!n) return;
            const u = "proto3" == n.file.syntax ? s.proto3 : i.proto2,
              c = [],
              l = u.makeMessageType(t, () => c, {
                localName: (0, o.localName)(n)
              });
            a.set(t, l);
            for (const t of n.fields) c.push(J(t, this));
            return l;
          },
          findService(t) {
            const r = l[t];
            if (r) return r;
            const n = e.services.get(t);
            if (!n) return;
            const s = {};
            for (const t of n.methods) {
              const r = S(t.input, this, t),
                e = S(t.output, this, t);
              s[(0, o.localName)(t)] = {
                name: t.name,
                I: r,
                O: e,
                kind: t.methodKind,
                idempotency: t.idempotency
              };
            }
            return l[t] = {
              typeName: n.typeName,
              methods: s
            };
          },
          findExtensionFor(t, r) {
            var n;
            if (!e.messages.has(t)) return;
            let s = c.get(t);
            if (!s) {
              s = new Map(), c.set(t, s);
              for (const r of e.extensions.values()) r.extendee.typeName == t && s.set(r.number, r);
            }
            const i = null === (n = c.get(t)) || void 0 === n ? void 0 : n.get(r);
            return i ? this.findExtension(i.typeName) : void 0;
          },
          findExtension(t) {
            const r = u.get(t);
            if (r) return r;
            const n = e.extensions.get(t);
            if (!n) return;
            const o = S(n.extendee, this, n),
              a = ("proto3" == n.file.syntax ? s.proto3 : i.proto2).makeExtension(t, o, J(n, this));
            return u.set(t, a), a;
          }
        };
      };
    },
    355(t, r) {
      "use strict";

      function e(...t) {
        const r = {},
          e = {},
          n = {},
          s = new Map(),
          i = new Map(),
          o = {
            findMessage: t => r[t],
            findEnum: t => e[t],
            findService: t => n[t],
            findExtensionFor(t, r) {
              var e, n;
              return null !== (n = null === (e = i.get(t)) || void 0 === e ? void 0 : e.get(r)) && void 0 !== n ? n : void 0;
            },
            findExtension(t) {
              var r;
              return null !== (r = s.get(t)) && void 0 !== r ? r : void 0;
            },
            add(t) {
              var o;
              if ("fields" in t) this.findMessage(t.typeName) || (r[t.typeName] = t, t.fields.list().forEach(a));else if ("methods" in t) {
                if (!this.findService(t.typeName)) {
                  n[t.typeName] = t;
                  for (const r of Object.values(t.methods)) this.add(r.I), this.add(r.O);
                }
              } else if ("extendee" in t) {
                if (!s.has(t.typeName)) {
                  s.set(t.typeName, t);
                  const r = t.extendee.typeName;
                  i.has(r) || i.set(r, new Map()), null === (o = i.get(r)) || void 0 === o || o.set(t.field.no, t), this.add(t.extendee), a(t.field);
                }
              } else e[t.typeName] = t;
            }
          };
        function a(t) {
          "message" == t.kind ? o.add(t.T) : "map" == t.kind && "message" == t.V.kind ? o.add(t.V.T) : "enum" == t.kind && o.add(t.T);
        }
        for (const r of t) o.add(r);
        return o;
      }
      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.createMutableRegistry = r.createRegistry = void 0, r.createRegistry = function (...t) {
        const r = e(...t);
        return delete r.add, r;
      }, r.createMutableRegistry = e;
    }