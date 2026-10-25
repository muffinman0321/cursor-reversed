2920(e, n, a) {
      "use strict";

      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.createDescriptorSet = void 0;
      const t = a(8939),
        s = a(3401),
        o = a(1773),
        r = a(2883),
        i = a(482),
        m = a(7744),
        l = a(4411),
        c = a(3457);
      function d(e, n, a) {
        var t, o;
        (0, s.assert)(e.name, "invalid FileDescriptorProto: missing name");
        const r = Object.assign(Object.assign({
          kind: "file",
          proto: e,
          deprecated: null !== (o = null === (t = e.options) || void 0 === t ? void 0 : t.deprecated) && void 0 !== o && o
        }, v(e.syntax, e.edition)), {
          name: e.name.replace(/\.proto/, ""),
          dependencies: y(e, n),
          enums: [],
          messages: [],
          extensions: [],
          services: [],
          toString() {
            return `file ${this.proto.name}`;
          },
          getSyntaxComments() {
            return C(this.proto.sourceCodeInfo, [O.FileDescriptorProto_Syntax]);
          },
          getPackageComments() {
            return C(this.proto.sourceCodeInfo, [O.FileDescriptorProto_Package]);
          },
          getFeatures() {
            var n;
            return a(null === (n = e.options) || void 0 === n ? void 0 : n.features);
          }
        });
        n.mapEntries.clear();
        for (const t of e.enumType) T(t, r, void 0, n, a);
        for (const t of e.messageType) _(t, r, void 0, n, a);
        for (const t of e.service) g(t, r, n, a);
        u(r, n, a);
        for (const e of n.mapEntries.values()) p(e, n, a);
        for (const e of r.messages) p(e, n, a), u(e, n, a);
        n.mapEntries.clear(), n.files.push(r);
      }
      function u(e, n, a) {
        switch (e.kind) {
          case "file":
            for (const t of e.proto.extension) {
              const s = h(t, e, void 0, n, a);
              e.extensions.push(s), n.extensions.set(s.typeName, s);
            }
            break;
          case "message":
            for (const t of e.proto.extension) {
              const s = h(t, e.file, e, n, a);
              e.nestedExtensions.push(s), n.extensions.set(s.typeName, s);
            }
            for (const t of e.nestedMessages) u(t, n, a);
        }
      }
      function p(e, n, a) {
        const t = e.proto.oneofDecl.map(n => function (e, n, a) {
            return (0, s.assert)(e.name, "invalid OneofDescriptorProto: missing name"), {
              kind: "oneof",
              proto: e,
              deprecated: !1,
              parent: n,
              fields: [],
              name: e.name,
              toString() {
                return `oneof ${n.typeName}.${this.name}`;
              },
              getComments() {
                const e = [...this.parent.getComments().sourcePath, O.DescriptorProto_OneofDecl, this.parent.proto.oneofDecl.indexOf(this.proto)];
                return C(n.file.proto.sourceCodeInfo, e);
              },
              getFeatures() {
                var t;
                return a(n.getFeatures(), null === (t = e.options) || void 0 === t ? void 0 : t.features);
              }
            };
          }(n, e, a)),
          o = new Set();
        for (const s of e.proto.field) {
          const r = N(s, t),
            i = f(s, e.file, e, r, n, a);
          e.fields.push(i), void 0 === r ? e.members.push(i) : (r.fields.push(i), o.has(r) || (o.add(r), e.members.push(r)));
        }
        for (const n of t.filter(e => o.has(e))) e.oneofs.push(n);
        for (const t of e.nestedMessages) p(t, n, a);
      }
      function T(e, n, a, t, o) {
        var i, m, l;
        (0, s.assert)(e.name, "invalid EnumDescriptorProto: missing name");
        const c = {
          kind: "enum",
          proto: e,
          deprecated: null !== (m = null === (i = e.options) || void 0 === i ? void 0 : i.deprecated) && void 0 !== m && m,
          file: n,
          parent: a,
          name: e.name,
          typeName: E(e, a, n),
          values: [],
          sharedPrefix: (0, r.findEnumSharedPrefix)(e.name, e.value.map(e => {
            var n;
            return null !== (n = e.name) && void 0 !== n ? n : "";
          })),
          toString() {
            return `enum ${this.typeName}`;
          },
          getComments() {
            const e = this.parent ? [...this.parent.getComments().sourcePath, O.DescriptorProto_EnumType, this.parent.proto.enumType.indexOf(this.proto)] : [O.FileDescriptorProto_EnumType, this.file.proto.enumType.indexOf(this.proto)];
            return C(n.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var t, s;
            return o(null !== (t = null == a ? void 0 : a.getFeatures()) && void 0 !== t ? t : n.getFeatures(), null === (s = e.options) || void 0 === s ? void 0 : s.features);
          }
        };
        t.enums.set(c.typeName, c), e.value.forEach(e => {
          var a, t;
          (0, s.assert)(e.name, "invalid EnumValueDescriptorProto: missing name"), (0, s.assert)(void 0 !== e.number, "invalid EnumValueDescriptorProto: missing number"), c.values.push({
            kind: "enum_value",
            proto: e,
            deprecated: null !== (t = null === (a = e.options) || void 0 === a ? void 0 : a.deprecated) && void 0 !== t && t,
            parent: c,
            name: e.name,
            number: e.number,
            toString() {
              return `enum value ${c.typeName}.${this.name}`;
            },
            declarationString() {
              var e;
              let n = `${this.name} = ${this.number}`;
              return !0 === (null === (e = this.proto.options) || void 0 === e ? void 0 : e.deprecated) && (n += " [deprecated = true]"), n;
            },
            getComments() {
              const e = [...this.parent.getComments().sourcePath, O.EnumDescriptorProto_Value, this.parent.proto.value.indexOf(this.proto)];
              return C(n.proto.sourceCodeInfo, e);
            },
            getFeatures() {
              var n;
              return o(c.getFeatures(), null === (n = e.options) || void 0 === n ? void 0 : n.features);
            }
          });
        }), (null !== (l = null == a ? void 0 : a.nestedEnums) && void 0 !== l ? l : n.enums).push(c);
      }
      function _(e, n, a, t, o) {
        var r, i, m, l;
        (0, s.assert)(e.name, "invalid DescriptorProto: missing name");
        const c = {
          kind: "message",
          proto: e,
          deprecated: null !== (i = null === (r = e.options) || void 0 === r ? void 0 : r.deprecated) && void 0 !== i && i,
          file: n,
          parent: a,
          name: e.name,
          typeName: E(e, a, n),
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
            const e = this.parent ? [...this.parent.getComments().sourcePath, O.DescriptorProto_NestedType, this.parent.proto.nestedType.indexOf(this.proto)] : [O.FileDescriptorProto_MessageType, this.file.proto.messageType.indexOf(this.proto)];
            return C(n.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var t, s;
            return o(null !== (t = null == a ? void 0 : a.getFeatures()) && void 0 !== t ? t : n.getFeatures(), null === (s = e.options) || void 0 === s ? void 0 : s.features);
          }
        };
        !0 === (null === (m = e.options) || void 0 === m ? void 0 : m.mapEntry) ? t.mapEntries.set(c.typeName, c) : ((null !== (l = null == a ? void 0 : a.nestedMessages) && void 0 !== l ? l : n.messages).push(c), t.messages.set(c.typeName, c));
        for (const a of e.enumType) T(a, n, c, t, o);
        for (const a of e.nestedType) _(a, n, c, t, o);
      }
      function g(e, n, a, t) {
        var o, r;
        (0, s.assert)(e.name, "invalid ServiceDescriptorProto: missing name");
        const i = {
          kind: "service",
          proto: e,
          deprecated: null !== (r = null === (o = e.options) || void 0 === o ? void 0 : o.deprecated) && void 0 !== r && r,
          file: n,
          name: e.name,
          typeName: E(e, void 0, n),
          methods: [],
          toString() {
            return `service ${this.typeName}`;
          },
          getComments() {
            const e = [O.FileDescriptorProto_Service, this.file.proto.service.indexOf(this.proto)];
            return C(n.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var a;
            return t(n.getFeatures(), null === (a = e.options) || void 0 === a ? void 0 : a.features);
          }
        };
        n.services.push(i), a.services.set(i.typeName, i);
        for (const n of e.method) i.methods.push(k(n, i, a, t));
      }
      function k(e, n, a, r) {
        var i, m, l;
        let c, d;
        switch ((0, s.assert)(e.name, "invalid MethodDescriptorProto: missing name"), (0, s.assert)(e.inputType, "invalid MethodDescriptorProto: missing input_type"), (0, s.assert)(e.outputType, "invalid MethodDescriptorProto: missing output_type"), c = !0 === e.clientStreaming && !0 === e.serverStreaming ? o.MethodKind.BiDiStreaming : !0 === e.clientStreaming ? o.MethodKind.ClientStreaming : !0 === e.serverStreaming ? o.MethodKind.ServerStreaming : o.MethodKind.Unary, null === (i = e.options) || void 0 === i ? void 0 : i.idempotencyLevel) {
          case t.MethodOptions_IdempotencyLevel.IDEMPOTENT:
            d = o.MethodIdempotency.Idempotent;
            break;
          case t.MethodOptions_IdempotencyLevel.NO_SIDE_EFFECTS:
            d = o.MethodIdempotency.NoSideEffects;
            break;
          case t.MethodOptions_IdempotencyLevel.IDEMPOTENCY_UNKNOWN:
          case void 0:
            d = void 0;
        }
        const u = a.messages.get(S(e.inputType)),
          p = a.messages.get(S(e.outputType));
        (0, s.assert)(u, `invalid MethodDescriptorProto: input_type ${e.inputType} not found`), (0, s.assert)(p, `invalid MethodDescriptorProto: output_type ${e.inputType} not found`);
        const T = e.name;
        return {
          kind: "rpc",
          proto: e,
          deprecated: null !== (l = null === (m = e.options) || void 0 === m ? void 0 : m.deprecated) && void 0 !== l && l,
          parent: n,
          name: T,
          methodKind: c,
          input: u,
          output: p,
          idempotency: d,
          toString: () => `rpc ${n.typeName}.${T}`,
          getComments() {
            const e = [...this.parent.getComments().sourcePath, O.ServiceDescriptorProto_Method, this.parent.proto.method.indexOf(this.proto)];
            return C(n.file.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var a;
            return r(n.getFeatures(), null === (a = e.options) || void 0 === a ? void 0 : a.features);
          }
        };
      }
      function f(e, n, a, o, i, m) {
        var c, d, u;
        (0, s.assert)(e.name, "invalid FieldDescriptorProto: missing name"), (0, s.assert)(e.number, "invalid FieldDescriptorProto: missing number"), (0, s.assert)(e.type, "invalid FieldDescriptorProto: missing type");
        const p = {
            proto: e,
            deprecated: null !== (d = null === (c = e.options) || void 0 === c ? void 0 : c.deprecated) && void 0 !== d && d,
            name: e.name,
            number: e.number,
            parent: a,
            oneof: o,
            optional: I(e, n.syntax),
            packedByDefault: R(e, m),
            packed: w(n, a, e, m),
            jsonName: e.jsonName === (0, r.fieldJsonName)(e.name) ? void 0 : e.jsonName,
            scalar: void 0,
            longType: void 0,
            message: void 0,
            enum: void 0,
            mapKey: void 0,
            mapValue: void 0,
            declarationString: M,
            toString() {
              return `field ${this.parent.typeName}.${this.name}`;
            },
            getComments() {
              const e = [...this.parent.getComments().sourcePath, O.DescriptorProto_Field, this.parent.proto.field.indexOf(this.proto)];
              return C(n.proto.sourceCodeInfo, e);
            },
            getFeatures() {
              var n;
              return m(a.getFeatures(), null === (n = e.options) || void 0 === n ? void 0 : n.features);
            }
          },
          T = e.label === t.FieldDescriptorProto_Label.REPEATED;
        switch (e.type) {
          case t.FieldDescriptorProto_Type.MESSAGE:
          case t.FieldDescriptorProto_Type.GROUP:
            {
              (0, s.assert)(e.typeName, "invalid FieldDescriptorProto: missing type_name");
              const n = i.mapEntries.get(S(e.typeName));
              if (void 0 !== n) return (0, s.assert)(T, "invalid FieldDescriptorProto: expected map entry to be repeated"), Object.assign(Object.assign(Object.assign({}, p), {
                kind: "field",
                fieldKind: "map",
                repeated: !1
              }), function (e) {
                var n, a;
                (0, s.assert)(null === (n = e.proto.options) || void 0 === n ? void 0 : n.mapEntry, `invalid DescriptorProto: expected ${e.toString()} to be a map entry`), (0, s.assert)(2 === e.fields.length, `invalid DescriptorProto: map entry ${e.toString()} has ${e.fields.length} fields`);
                const t = e.fields.find(e => 1 === e.proto.number);
                (0, s.assert)(t, `invalid DescriptorProto: map entry ${e.toString()} is missing key field`);
                const o = t.scalar;
                (0, s.assert)(void 0 !== o && o !== l.ScalarType.BYTES && o !== l.ScalarType.FLOAT && o !== l.ScalarType.DOUBLE, `invalid DescriptorProto: map entry ${e.toString()} has unexpected key type ${null !== (a = t.proto.type) && void 0 !== a ? a : -1}`);
                const r = e.fields.find(e => 2 === e.proto.number);
                switch ((0, s.assert)(r, `invalid DescriptorProto: map entry ${e.toString()} is missing value field`), r.fieldKind) {
                  case "scalar":
                    return {
                      mapKey: o,
                      mapValue: Object.assign(Object.assign({}, r), {
                        kind: "scalar"
                      })
                    };
                  case "message":
                    return {
                      mapKey: o,
                      mapValue: Object.assign(Object.assign({}, r), {
                        kind: "message"
                      })
                    };
                  case "enum":
                    return {
                      mapKey: o,
                      mapValue: Object.assign(Object.assign({}, r), {
                        kind: "enum"
                      })
                    };
                  default:
                    throw new Error("invalid DescriptorProto: unsupported map entry value field");
                }
              }(n));
              const a = i.messages.get(S(e.typeName));
              return (0, s.assert)(void 0 !== a, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), Object.assign(Object.assign({}, p), {
                kind: "field",
                fieldKind: "message",
                repeated: T,
                message: a
              });
            }
          case t.FieldDescriptorProto_Type.ENUM:
            {
              (0, s.assert)(e.typeName, "invalid FieldDescriptorProto: missing type_name");
              const n = i.enums.get(S(e.typeName));
              return (0, s.assert)(void 0 !== n, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), Object.assign(Object.assign({}, p), {
                kind: "field",
                fieldKind: "enum",
                getDefaultValue: P,
                repeated: T,
                enum: n
              });
            }
          default:
            {
              const n = b[e.type];
              return (0, s.assert)(n, `invalid FieldDescriptorProto: unknown type ${e.type}`), Object.assign(Object.assign({}, p), {
                kind: "field",
                fieldKind: "scalar",
                getDefaultValue: P,
                repeated: T,
                scalar: n,
                longType: (null === (u = e.options) || void 0 === u ? void 0 : u.jstype) == t.FieldOptions_JSType.JS_STRING ? l.LongType.STRING : l.LongType.BIGINT
              });
            }
        }
      }
      function h(e, n, a, t, o) {
        (0, s.assert)(e.extendee, "invalid FieldDescriptorProto: missing extendee");
        const r = f(e, n, null, void 0, t, o),
          i = t.messages.get(S(e.extendee));
        return (0, s.assert)(i, `invalid FieldDescriptorProto: extendee ${e.extendee} not found`), Object.assign(Object.assign({}, r), {
          kind: "extension",
          typeName: E(e, a, n),
          parent: a,
          file: n,
          extendee: i,
          toString() {
            return `extension ${this.typeName}`;
          },
          getComments() {
            const a = this.parent ? [...this.parent.getComments().sourcePath, O.DescriptorProto_Extension, this.parent.proto.extension.indexOf(e)] : [O.FileDescriptorProto_Extension, this.file.proto.extension.indexOf(e)];
            return C(n.proto.sourceCodeInfo, a);
          },
          getFeatures() {
            var t;
            return o((null != a ? a : n).getFeatures(), null === (t = e.options) || void 0 === t ? void 0 : t.features);
          }
        });
      }
      function v(e, n) {
        let a, s;
        switch (e) {
          case void 0:
          case "proto2":
            s = "proto2", a = t.Edition.EDITION_PROTO2;
            break;
          case "proto3":
            s = "proto3", a = t.Edition.EDITION_PROTO3;
            break;
          case "editions":
            switch (s = "editions", n) {
              case void 0:
              case t.Edition.EDITION_1_TEST_ONLY:
              case t.Edition.EDITION_2_TEST_ONLY:
              case t.Edition.EDITION_99997_TEST_ONLY:
              case t.Edition.EDITION_99998_TEST_ONLY:
              case t.Edition.EDITION_99999_TEST_ONLY:
              case t.Edition.EDITION_UNKNOWN:
                a = t.Edition.EDITION_UNKNOWN;
                break;
              default:
                a = n;
            }
            break;
          default:
            throw new Error(`invalid FileDescriptorProto: unsupported syntax: ${e}`);
        }
        if ("editions" === e && n === t.Edition.EDITION_UNKNOWN) throw new Error(`invalid FileDescriptorProto: syntax ${e} cannot have edition ${String(n)}`);
        return {
          syntax: s,
          edition: a
        };
      }
      function y(e, n) {
        return e.dependency.map(e => {
          const a = n.files.find(n => n.proto.name === e);
          return (0, s.assert)(a), a;
        });
      }
      function E(e, n, a) {
        let t;
        return (0, s.assert)(e.name, `invalid ${e.getType().typeName}: missing name`), t = n ? `${n.typeName}.${e.name}` : void 0 !== a.proto.package ? `${a.proto.package}.${e.name}` : `${e.name}`, t;
      }
      function S(e) {
        return e.startsWith(".") ? e.substring(1) : e;
      }
      function N(e, n) {
        var a;
        const t = e.oneofIndex;
        if (void 0 === t) return;
        let o;
        return !0 !== e.proto3Optional && (o = n[t], (0, s.assert)(o, `invalid FieldDescriptorProto: oneof #${t} for field #${null !== (a = e.number) && void 0 !== a ? a : -1} not found`)), o;
      }
      function I(e, n) {
        switch (n) {
          case "proto2":
            return void 0 === e.oneofIndex && e.label === t.FieldDescriptorProto_Label.OPTIONAL;
          case "proto3":
            return !0 === e.proto3Optional;
          case "editions":
            return !1;
        }
      }
      function R(e, n) {
        const {
          repeatedFieldEncoding: a
        } = n();
        if (a != t.FeatureSet_RepeatedFieldEncoding.PACKED) return !1;
        switch (e.type) {
          case t.FieldDescriptorProto_Type.STRING:
          case t.FieldDescriptorProto_Type.BYTES:
          case t.FieldDescriptorProto_Type.GROUP:
          case t.FieldDescriptorProto_Type.MESSAGE:
            return !1;
          default:
            return !0;
        }
      }
      function w(e, n, a, s) {
        var o, r, i, m, l, c;
        switch (a.type) {
          case t.FieldDescriptorProto_Type.STRING:
          case t.FieldDescriptorProto_Type.BYTES:
          case t.FieldDescriptorProto_Type.GROUP:
          case t.FieldDescriptorProto_Type.MESSAGE:
            return !1;
          default:
            switch (e.edition) {
              case t.Edition.EDITION_PROTO2:
                return null !== (r = null === (o = a.options) || void 0 === o ? void 0 : o.packed) && void 0 !== r && r;
              case t.Edition.EDITION_PROTO3:
                return null === (m = null === (i = a.options) || void 0 === i ? void 0 : i.packed) || void 0 === m || m;
              default:
                {
                  const {
                    repeatedFieldEncoding: o
                  } = s(null !== (l = null == n ? void 0 : n.getFeatures()) && void 0 !== l ? l : e.getFeatures(), null === (c = a.options) || void 0 === c ? void 0 : c.features);
                  return o == t.FeatureSet_RepeatedFieldEncoding.PACKED;
                }
            }
        }
      }
      n.createDescriptorSet = function (e, n) {
        var a;
        const s = {
            files: [],
            enums: new Map(),
            messages: new Map(),
            services: new Map(),
            extensions: new Map(),
            mapEntries: new Map()
          },
          o = (0, c.isMessage)(e, t.FileDescriptorSet) ? e.file : e instanceof Uint8Array ? t.FileDescriptorSet.fromBinary(e).file : e,
          r = new Map();
        for (const e of o) {
          const t = null !== (a = e.edition) && void 0 !== a ? a : v(e.syntax, e.edition).edition;
          let o = r.get(t);
          void 0 === o && (o = (0, m.createFeatureResolver)(t, null == n ? void 0 : n.featureSetDefaults, null == n ? void 0 : n.serializationOptions), r.set(t, o)), d(e, s, o);
        }
        return s;
      };
      const b = {
        [t.FieldDescriptorProto_Type.DOUBLE]: l.ScalarType.DOUBLE,
        [t.FieldDescriptorProto_Type.FLOAT]: l.ScalarType.FLOAT,
        [t.FieldDescriptorProto_Type.INT64]: l.ScalarType.INT64,
        [t.FieldDescriptorProto_Type.UINT64]: l.ScalarType.UINT64,
        [t.FieldDescriptorProto_Type.INT32]: l.ScalarType.INT32,
        [t.FieldDescriptorProto_Type.FIXED64]: l.ScalarType.FIXED64,
        [t.FieldDescriptorProto_Type.FIXED32]: l.ScalarType.FIXED32,
        [t.FieldDescriptorProto_Type.BOOL]: l.ScalarType.BOOL,
        [t.FieldDescriptorProto_Type.STRING]: l.ScalarType.STRING,
        [t.FieldDescriptorProto_Type.GROUP]: void 0,
        [t.FieldDescriptorProto_Type.MESSAGE]: void 0,
        [t.FieldDescriptorProto_Type.BYTES]: l.ScalarType.BYTES,
        [t.FieldDescriptorProto_Type.UINT32]: l.ScalarType.UINT32,
        [t.FieldDescriptorProto_Type.ENUM]: void 0,
        [t.FieldDescriptorProto_Type.SFIXED32]: l.ScalarType.SFIXED32,
        [t.FieldDescriptorProto_Type.SFIXED64]: l.ScalarType.SFIXED64,
        [t.FieldDescriptorProto_Type.SINT32]: l.ScalarType.SINT32,
        [t.FieldDescriptorProto_Type.SINT64]: l.ScalarType.SINT64
      };
      function C(e, n) {
        if (!e) return {
          leadingDetached: [],
          sourcePath: n
        };
        for (const a of e.location) if (a.path.length === n.length && !a.path.some((e, a) => n[a] !== e)) return {
          leadingDetached: a.leadingDetachedComments,
          leading: a.leadingComments,
          trailing: a.trailingComments,
          sourcePath: n
        };
        return {
          leadingDetached: [],
          sourcePath: n
        };
      }
      var O;
      function M() {
        var e, n, a;
        const s = [];
        this.repeated && s.push("repeated"), this.optional && s.push("optional");
        let o;
        switch ("proto2" == ("extension" === this.kind ? this.file : this.parent.file).syntax && this.proto.label === t.FieldDescriptorProto_Label.REQUIRED && s.push("required"), this.fieldKind) {
          case "scalar":
            o = l.ScalarType[this.scalar].toLowerCase();
            break;
          case "enum":
            o = this.enum.typeName;
            break;
          case "message":
            o = this.message.typeName;
            break;
          case "map":
            {
              const e = l.ScalarType[this.mapKey].toLowerCase();
              let n;
              switch (this.mapValue.kind) {
                case "scalar":
                  n = l.ScalarType[this.mapValue.scalar].toLowerCase();
                  break;
                case "enum":
                  n = this.mapValue.enum.typeName;
                  break;
                case "message":
                  n = this.mapValue.message.typeName;
              }
              o = `map<${e}, ${n}>`;
              break;
            }
        }
        s.push(`${o} ${this.name} = ${this.number}`);
        const r = [];
        void 0 !== (null === (e = this.proto.options) || void 0 === e ? void 0 : e.packed) && r.push(`packed = ${this.proto.options.packed.toString()}`);
        let i = this.proto.defaultValue;
        return void 0 !== i && (this.proto.type != t.FieldDescriptorProto_Type.BYTES && this.proto.type != t.FieldDescriptorProto_Type.STRING || (i = '"' + i.replace('"', '\\"') + '"'), r.push(`default = ${i}`)), void 0 !== this.jsonName && r.push(`json_name = "${this.jsonName}"`), void 0 !== (null === (n = this.proto.options) || void 0 === n ? void 0 : n.jstype) && r.push(`jstype = ${t.FieldOptions_JSType[this.proto.options.jstype]}`), !0 === (null === (a = this.proto.options) || void 0 === a ? void 0 : a.deprecated) && r.push("deprecated = true"), r.length > 0 && s.push("[" + r.join(", ") + "]"), s.join(" ");
      }
      function P() {
        const e = this.proto.defaultValue;
        if (void 0 !== e) switch (this.fieldKind) {
          case "enum":
            return (0, i.parseTextFormatEnumValue)(this.enum, e);
          case "scalar":
            return (0, i.parseTextFormatScalarValue)(this.scalar, e);
          default:
            return;
        }
      }
      !function (e) {
        e[e.FileDescriptorProto_Package = 2] = "FileDescriptorProto_Package", e[e.FileDescriptorProto_MessageType = 4] = "FileDescriptorProto_MessageType", e[e.FileDescriptorProto_EnumType = 5] = "FileDescriptorProto_EnumType", e[e.FileDescriptorProto_Service = 6] = "FileDescriptorProto_Service", e[e.FileDescriptorProto_Extension = 7] = "FileDescriptorProto_Extension", e[e.FileDescriptorProto_Syntax = 12] = "FileDescriptorProto_Syntax", e[e.DescriptorProto_Field = 2] = "DescriptorProto_Field", e[e.DescriptorProto_NestedType = 3] = "DescriptorProto_NestedType", e[e.DescriptorProto_EnumType = 4] = "DescriptorProto_EnumType", e[e.DescriptorProto_Extension = 6] = "DescriptorProto_Extension", e[e.DescriptorProto_OneofDecl = 8] = "DescriptorProto_OneofDecl", e[e.EnumDescriptorProto_Value = 2] = "EnumDescriptorProto_Value", e[e.ServiceDescriptorProto_Method = 2] = "ServiceDescriptorProto_Method";
      }(O || (O = {}));
    },
    9452(e, n, a) {
      "use strict";

      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.createRegistryFromDescriptors = void 0;
      const t = a(3401),
        s = a(4100),
        o = a(1099),
        r = a(2883),
        i = a(6847),
        m = a(7492),
        l = a(7262),
        c = a(5723),
        d = a(7559),
        u = a(4779),
        p = a(3586),
        T = a(2996),
        _ = a(8939),
        g = a(2920),
        k = a(3457),
        f = [l.Any, m.Duration, c.Empty, d.FieldMask, u.Struct, u.Value, u.ListValue, i.Timestamp, m.Duration, T.DoubleValue, T.FloatValue, T.Int64Value, T.Int32Value, T.UInt32Value, T.UInt64Value, T.BoolValue, T.StringValue, T.BytesValue],
        h = [(0, p.getEnumType)(u.NullValue)];
      function v(e, n) {
        var a;
        const s = {
          kind: e.fieldKind,
          no: e.number,
          name: e.name,
          jsonName: e.jsonName,
          delimited: e.proto.type == _.FieldDescriptorProto_Type.GROUP,
          repeated: e.repeated,
          packed: e.packed,
          oneof: null === (a = e.oneof) || void 0 === a ? void 0 : a.name,
          opt: e.optional,
          req: e.proto.label === _.FieldDescriptorProto_Label.REQUIRED
        };
        switch (e.fieldKind) {
          case "map":
            {
              let a;
              switch ((0, t.assert)("field" == e.kind), e.mapValue.kind) {
                case "scalar":
                  a = e.mapValue.scalar;
                  break;
                case "enum":
                  a = y(e.mapValue.enum, n, e);
                  break;
                case "message":
                  a = y(e.mapValue.message, n, e);
              }
              s.K = e.mapKey, s.V = {
                kind: e.mapValue.kind,
                T: a
              };
              break;
            }
          case "message":
            s.T = y(e.message, n, e);
            break;
          case "enum":
            s.T = y(e.enum, n, e), s.default = e.getDefaultValue();
            break;
          case "scalar":
            s.L = e.longType, s.T = e.scalar, s.default = e.getDefaultValue();
        }
        return s;
      }
      function y(e, n, a) {
        const s = "message" == e.kind ? n.findMessage(e.typeName) : n.findEnum(e.typeName);
        return (0, t.assert)(s, `${e.toString()}" for ${a.toString()} not found`), s;
      }
      n.createRegistryFromDescriptors = function (e, n = !0) {
        const a = e instanceof Uint8Array || (0, k.isMessage)(e, _.FileDescriptorSet) ? (0, g.createDescriptorSet)(e) : e,
          t = new Map(),
          i = new Map(),
          m = new Map(),
          l = new Map(),
          c = {};
        if (n) {
          for (const e of f) i.set(e.typeName, e);
          for (const e of h) t.set(e.typeName, e);
        }
        return {
          findEnum(e) {
            const n = t.get(e);
            if (n) return n;
            const i = a.enums.get(e);
            if (!i) return;
            const m = ("proto3" == i.file.syntax ? s.proto3 : o.proto2).makeEnumType(e, i.values.map(e => ({
              no: e.number,
              name: e.name,
              localName: (0, r.localName)(e)
            })), {});
            return t.set(e, m), m;
          },
          findMessage(e) {
            const n = i.get(e);
            if (n) return n;
            const t = a.messages.get(e);
            if (!t) return;
            const m = "proto3" == t.file.syntax ? s.proto3 : o.proto2,
              l = [],
              c = m.makeMessageType(e, () => l, {
                localName: (0, r.localName)(t)
              });
            i.set(e, c);
            for (const e of t.fields) l.push(v(e, this));
            return c;
          },
          findService(e) {
            const n = c[e];
            if (n) return n;
            const t = a.services.get(e);
            if (!t) return;
            const s = {};
            for (const e of t.methods) {
              const n = y(e.input, this, e),
                a = y(e.output, this, e);
              s[(0, r.localName)(e)] = {
                name: e.name,
                I: n,
                O: a,
                kind: e.methodKind,
                idempotency: e.idempotency
              };
            }
            return c[e] = {
              typeName: t.typeName,
              methods: s
            };
          },
          findExtensionFor(e, n) {
            var t;
            if (!a.messages.has(e)) return;
            let s = l.get(e);
            if (!s) {
              s = new Map(), l.set(e, s);
              for (const n of a.extensions.values()) n.extendee.typeName == e && s.set(n.number, n);
            }
            const o = null === (t = l.get(e)) || void 0 === t ? void 0 : t.get(n);
            return o ? this.findExtension(o.typeName) : void 0;
          },
          findExtension(e) {
            const n = m.get(e);
            if (n) return n;
            const t = a.extensions.get(e);
            if (!t) return;
            const r = y(t.extendee, this, t),
              i = ("proto3" == t.file.syntax ? s.proto3 : o.proto2).makeExtension(e, r, v(t, this));
            return m.set(e, i), i;
          }
        };
      };
    },
    355(e, n) {
      "use strict";

      function a(...e) {
        const n = {},
          a = {},
          t = {},
          s = new Map(),
          o = new Map(),
          r = {
            findMessage: e => n[e],
            findEnum: e => a[e],
            findService: e => t[e],
            findExtensionFor(e, n) {
              var a, t;
              return null !== (t = null === (a = o.get(e)) || void 0 === a ? void 0 : a.get(n)) && void 0 !== t ? t : void 0;
            },
            findExtension(e) {
              var n;
              return null !== (n = s.get(e)) && void 0 !== n ? n : void 0;
            },
            add(e) {
              var r;
              if ("fields" in e) this.findMessage(e.typeName) || (n[e.typeName] = e, e.fields.list().forEach(i));else if ("methods" in e) {
                if (!this.findService(e.typeName)) {
                  t[e.typeName] = e;
                  for (const n of Object.values(e.methods)) this.add(n.I), this.add(n.O);
                }
              } else if ("extendee" in e) {
                if (!s.has(e.typeName)) {
                  s.set(e.typeName, e);
                  const n = e.extendee.typeName;
                  o.has(n) || o.set(n, new Map()), null === (r = o.get(n)) || void 0 === r || r.set(e.field.no, e), this.add(e.extendee), i(e.field);
                }
              } else a[e.typeName] = e;
            }
          };
        function i(e) {
          "message" == e.kind ? r.add(e.T) : "map" == e.kind && "message" == e.V.kind ? r.add(e.V.T) : "enum" == e.kind && r.add(e.T);
        }
        for (const n of e) r.add(n);
        return r;
      }
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.createMutableRegistry = n.createRegistry = void 0, n.createRegistry = function (...e) {
        const n = a(...e);
        return delete n.add, n;
      }, n.createMutableRegistry = a;
    }