2920(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.createDescriptorSet = void 0;
      const s = a(8939),
        o = a(3401),
        t = a(1773),
        r = a(2883),
        i = a(482),
        m = a(7744),
        l = a(4411),
        d = a(3457);
      function c(e, n, a) {
        var s, t;
        (0, o.assert)(e.name, "invalid FileDescriptorProto: missing name");
        const r = Object.assign(Object.assign({
          kind: "file",
          proto: e,
          deprecated: null !== (t = null === (s = e.options) || void 0 === s ? void 0 : s.deprecated) && void 0 !== t && t
        }, v(e.syntax, e.edition)), {
          name: e.name.replace(/\.proto/, ""),
          dependencies: h(e, n),
          enums: [],
          messages: [],
          extensions: [],
          services: [],
          toString() {
            return `file ${this.proto.name}`;
          },
          getSyntaxComments() {
            return M(this.proto.sourceCodeInfo, [b.FileDescriptorProto_Syntax]);
          },
          getPackageComments() {
            return M(this.proto.sourceCodeInfo, [b.FileDescriptorProto_Package]);
          },
          getFeatures() {
            var n;
            return a(null === (n = e.options) || void 0 === n ? void 0 : n.features);
          }
        });
        n.mapEntries.clear();
        for (const s of e.enumType) u(s, r, void 0, n, a);
        for (const s of e.messageType) _(s, r, void 0, n, a);
        for (const s of e.service) k(s, r, n, a);
        T(r, n, a);
        for (const e of n.mapEntries.values()) p(e, n, a);
        for (const e of r.messages) p(e, n, a), T(e, n, a);
        n.mapEntries.clear(), n.files.push(r);
      }
      function T(e, n, a) {
        switch (e.kind) {
          case "file":
            for (const s of e.proto.extension) {
              const o = E(s, e, void 0, n, a);
              e.extensions.push(o), n.extensions.set(o.typeName, o);
            }
            break;
          case "message":
            for (const s of e.proto.extension) {
              const o = E(s, e.file, e, n, a);
              e.nestedExtensions.push(o), n.extensions.set(o.typeName, o);
            }
            for (const s of e.nestedMessages) T(s, n, a);
        }
      }
      function p(e, n, a) {
        const s = e.proto.oneofDecl.map(n => function (e, n, a) {
            return (0, o.assert)(e.name, "invalid OneofDescriptorProto: missing name"), {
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
                const e = [...this.parent.getComments().sourcePath, b.DescriptorProto_OneofDecl, this.parent.proto.oneofDecl.indexOf(this.proto)];
                return M(n.file.proto.sourceCodeInfo, e);
              },
              getFeatures() {
                var s;
                return a(n.getFeatures(), null === (s = e.options) || void 0 === s ? void 0 : s.features);
              }
            };
          }(n, e, a)),
          t = new Set();
        for (const o of e.proto.field) {
          const r = S(o, s),
            i = f(o, e.file, e, r, n, a);
          e.fields.push(i), void 0 === r ? e.members.push(i) : (r.fields.push(i), t.has(r) || (t.add(r), e.members.push(r)));
        }
        for (const n of s.filter(e => t.has(e))) e.oneofs.push(n);
        for (const s of e.nestedMessages) p(s, n, a);
      }
      function u(e, n, a, s, t) {
        var i, m, l;
        (0, o.assert)(e.name, "invalid EnumDescriptorProto: missing name");
        const d = {
          kind: "enum",
          proto: e,
          deprecated: null !== (m = null === (i = e.options) || void 0 === i ? void 0 : i.deprecated) && void 0 !== m && m,
          file: n,
          parent: a,
          name: e.name,
          typeName: y(e, a, n),
          values: [],
          sharedPrefix: (0, r.findEnumSharedPrefix)(e.name, e.value.map(e => {
            var n;
            return null !== (n = e.name) && void 0 !== n ? n : "";
          })),
          toString() {
            return `enum ${this.typeName}`;
          },
          getComments() {
            const e = this.parent ? [...this.parent.getComments().sourcePath, b.DescriptorProto_EnumType, this.parent.proto.enumType.indexOf(this.proto)] : [b.FileDescriptorProto_EnumType, this.file.proto.enumType.indexOf(this.proto)];
            return M(n.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var s, o;
            return t(null !== (s = null == a ? void 0 : a.getFeatures()) && void 0 !== s ? s : n.getFeatures(), null === (o = e.options) || void 0 === o ? void 0 : o.features);
          }
        };
        s.enums.set(d.typeName, d), e.value.forEach(e => {
          var a, s;
          (0, o.assert)(e.name, "invalid EnumValueDescriptorProto: missing name"), (0, o.assert)(void 0 !== e.number, "invalid EnumValueDescriptorProto: missing number"), d.values.push({
            kind: "enum_value",
            proto: e,
            deprecated: null !== (s = null === (a = e.options) || void 0 === a ? void 0 : a.deprecated) && void 0 !== s && s,
            parent: d,
            name: e.name,
            number: e.number,
            toString() {
              return `enum value ${d.typeName}.${this.name}`;
            },
            declarationString() {
              var e;
              let n = `${this.name} = ${this.number}`;
              return !0 === (null === (e = this.proto.options) || void 0 === e ? void 0 : e.deprecated) && (n += " [deprecated = true]"), n;
            },
            getComments() {
              const e = [...this.parent.getComments().sourcePath, b.EnumDescriptorProto_Value, this.parent.proto.value.indexOf(this.proto)];
              return M(n.proto.sourceCodeInfo, e);
            },
            getFeatures() {
              var n;
              return t(d.getFeatures(), null === (n = e.options) || void 0 === n ? void 0 : n.features);
            }
          });
        }), (null !== (l = null == a ? void 0 : a.nestedEnums) && void 0 !== l ? l : n.enums).push(d);
      }
      function _(e, n, a, s, t) {
        var r, i, m, l;
        (0, o.assert)(e.name, "invalid DescriptorProto: missing name");
        const d = {
          kind: "message",
          proto: e,
          deprecated: null !== (i = null === (r = e.options) || void 0 === r ? void 0 : r.deprecated) && void 0 !== i && i,
          file: n,
          parent: a,
          name: e.name,
          typeName: y(e, a, n),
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
            const e = this.parent ? [...this.parent.getComments().sourcePath, b.DescriptorProto_NestedType, this.parent.proto.nestedType.indexOf(this.proto)] : [b.FileDescriptorProto_MessageType, this.file.proto.messageType.indexOf(this.proto)];
            return M(n.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var s, o;
            return t(null !== (s = null == a ? void 0 : a.getFeatures()) && void 0 !== s ? s : n.getFeatures(), null === (o = e.options) || void 0 === o ? void 0 : o.features);
          }
        };
        !0 === (null === (m = e.options) || void 0 === m ? void 0 : m.mapEntry) ? s.mapEntries.set(d.typeName, d) : ((null !== (l = null == a ? void 0 : a.nestedMessages) && void 0 !== l ? l : n.messages).push(d), s.messages.set(d.typeName, d));
        for (const a of e.enumType) u(a, n, d, s, t);
        for (const a of e.nestedType) _(a, n, d, s, t);
      }
      function k(e, n, a, s) {
        var t, r;
        (0, o.assert)(e.name, "invalid ServiceDescriptorProto: missing name");
        const i = {
          kind: "service",
          proto: e,
          deprecated: null !== (r = null === (t = e.options) || void 0 === t ? void 0 : t.deprecated) && void 0 !== r && r,
          file: n,
          name: e.name,
          typeName: y(e, void 0, n),
          methods: [],
          toString() {
            return `service ${this.typeName}`;
          },
          getComments() {
            const e = [b.FileDescriptorProto_Service, this.file.proto.service.indexOf(this.proto)];
            return M(n.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var a;
            return s(n.getFeatures(), null === (a = e.options) || void 0 === a ? void 0 : a.features);
          }
        };
        n.services.push(i), a.services.set(i.typeName, i);
        for (const n of e.method) i.methods.push(g(n, i, a, s));
      }
      function g(e, n, a, r) {
        var i, m, l;
        let d, c;
        switch ((0, o.assert)(e.name, "invalid MethodDescriptorProto: missing name"), (0, o.assert)(e.inputType, "invalid MethodDescriptorProto: missing input_type"), (0, o.assert)(e.outputType, "invalid MethodDescriptorProto: missing output_type"), d = !0 === e.clientStreaming && !0 === e.serverStreaming ? t.MethodKind.BiDiStreaming : !0 === e.clientStreaming ? t.MethodKind.ClientStreaming : !0 === e.serverStreaming ? t.MethodKind.ServerStreaming : t.MethodKind.Unary, null === (i = e.options) || void 0 === i ? void 0 : i.idempotencyLevel) {
          case s.MethodOptions_IdempotencyLevel.IDEMPOTENT:
            c = t.MethodIdempotency.Idempotent;
            break;
          case s.MethodOptions_IdempotencyLevel.NO_SIDE_EFFECTS:
            c = t.MethodIdempotency.NoSideEffects;
            break;
          case s.MethodOptions_IdempotencyLevel.IDEMPOTENCY_UNKNOWN:
          case void 0:
            c = void 0;
        }
        const T = a.messages.get(N(e.inputType)),
          p = a.messages.get(N(e.outputType));
        (0, o.assert)(T, `invalid MethodDescriptorProto: input_type ${e.inputType} not found`), (0, o.assert)(p, `invalid MethodDescriptorProto: output_type ${e.inputType} not found`);
        const u = e.name;
        return {
          kind: "rpc",
          proto: e,
          deprecated: null !== (l = null === (m = e.options) || void 0 === m ? void 0 : m.deprecated) && void 0 !== l && l,
          parent: n,
          name: u,
          methodKind: d,
          input: T,
          output: p,
          idempotency: c,
          toString: () => `rpc ${n.typeName}.${u}`,
          getComments() {
            const e = [...this.parent.getComments().sourcePath, b.ServiceDescriptorProto_Method, this.parent.proto.method.indexOf(this.proto)];
            return M(n.file.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var a;
            return r(n.getFeatures(), null === (a = e.options) || void 0 === a ? void 0 : a.features);
          }
        };
      }
      function f(e, n, a, t, i, m) {
        var d, c, T;
        (0, o.assert)(e.name, "invalid FieldDescriptorProto: missing name"), (0, o.assert)(e.number, "invalid FieldDescriptorProto: missing number"), (0, o.assert)(e.type, "invalid FieldDescriptorProto: missing type");
        const p = {
            proto: e,
            deprecated: null !== (c = null === (d = e.options) || void 0 === d ? void 0 : d.deprecated) && void 0 !== c && c,
            name: e.name,
            number: e.number,
            parent: a,
            oneof: t,
            optional: I(e, n.syntax),
            packedByDefault: R(e, m),
            packed: C(n, a, e, m),
            jsonName: e.jsonName === (0, r.fieldJsonName)(e.name) ? void 0 : e.jsonName,
            scalar: void 0,
            longType: void 0,
            message: void 0,
            enum: void 0,
            mapKey: void 0,
            mapValue: void 0,
            declarationString: D,
            toString() {
              return `field ${this.parent.typeName}.${this.name}`;
            },
            getComments() {
              const e = [...this.parent.getComments().sourcePath, b.DescriptorProto_Field, this.parent.proto.field.indexOf(this.proto)];
              return M(n.proto.sourceCodeInfo, e);
            },
            getFeatures() {
              var n;
              return m(a.getFeatures(), null === (n = e.options) || void 0 === n ? void 0 : n.features);
            }
          },
          u = e.label === s.FieldDescriptorProto_Label.REPEATED;
        switch (e.type) {
          case s.FieldDescriptorProto_Type.MESSAGE:
          case s.FieldDescriptorProto_Type.GROUP:
            {
              (0, o.assert)(e.typeName, "invalid FieldDescriptorProto: missing type_name");
              const n = i.mapEntries.get(N(e.typeName));
              if (void 0 !== n) return (0, o.assert)(u, "invalid FieldDescriptorProto: expected map entry to be repeated"), Object.assign(Object.assign(Object.assign({}, p), {
                kind: "field",
                fieldKind: "map",
                repeated: !1
              }), function (e) {
                var n, a;
                (0, o.assert)(null === (n = e.proto.options) || void 0 === n ? void 0 : n.mapEntry, `invalid DescriptorProto: expected ${e.toString()} to be a map entry`), (0, o.assert)(2 === e.fields.length, `invalid DescriptorProto: map entry ${e.toString()} has ${e.fields.length} fields`);
                const s = e.fields.find(e => 1 === e.proto.number);
                (0, o.assert)(s, `invalid DescriptorProto: map entry ${e.toString()} is missing key field`);
                const t = s.scalar;
                (0, o.assert)(void 0 !== t && t !== l.ScalarType.BYTES && t !== l.ScalarType.FLOAT && t !== l.ScalarType.DOUBLE, `invalid DescriptorProto: map entry ${e.toString()} has unexpected key type ${null !== (a = s.proto.type) && void 0 !== a ? a : -1}`);
                const r = e.fields.find(e => 2 === e.proto.number);
                switch ((0, o.assert)(r, `invalid DescriptorProto: map entry ${e.toString()} is missing value field`), r.fieldKind) {
                  case "scalar":
                    return {
                      mapKey: t,
                      mapValue: Object.assign(Object.assign({}, r), {
                        kind: "scalar"
                      })
                    };
                  case "message":
                    return {
                      mapKey: t,
                      mapValue: Object.assign(Object.assign({}, r), {
                        kind: "message"
                      })
                    };
                  case "enum":
                    return {
                      mapKey: t,
                      mapValue: Object.assign(Object.assign({}, r), {
                        kind: "enum"
                      })
                    };
                  default:
                    throw new Error("invalid DescriptorProto: unsupported map entry value field");
                }
              }(n));
              const a = i.messages.get(N(e.typeName));
              return (0, o.assert)(void 0 !== a, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), Object.assign(Object.assign({}, p), {
                kind: "field",
                fieldKind: "message",
                repeated: u,
                message: a
              });
            }
          case s.FieldDescriptorProto_Type.ENUM:
            {
              (0, o.assert)(e.typeName, "invalid FieldDescriptorProto: missing type_name");
              const n = i.enums.get(N(e.typeName));
              return (0, o.assert)(void 0 !== n, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), Object.assign(Object.assign({}, p), {
                kind: "field",
                fieldKind: "enum",
                getDefaultValue: P,
                repeated: u,
                enum: n
              });
            }
          default:
            {
              const n = O[e.type];
              return (0, o.assert)(n, `invalid FieldDescriptorProto: unknown type ${e.type}`), Object.assign(Object.assign({}, p), {
                kind: "field",
                fieldKind: "scalar",
                getDefaultValue: P,
                repeated: u,
                scalar: n,
                longType: (null === (T = e.options) || void 0 === T ? void 0 : T.jstype) == s.FieldOptions_JSType.JS_STRING ? l.LongType.STRING : l.LongType.BIGINT
              });
            }
        }
      }
      function E(e, n, a, s, t) {
        (0, o.assert)(e.extendee, "invalid FieldDescriptorProto: missing extendee");
        const r = f(e, n, null, void 0, s, t),
          i = s.messages.get(N(e.extendee));
        return (0, o.assert)(i, `invalid FieldDescriptorProto: extendee ${e.extendee} not found`), Object.assign(Object.assign({}, r), {
          kind: "extension",
          typeName: y(e, a, n),
          parent: a,
          file: n,
          extendee: i,
          toString() {
            return `extension ${this.typeName}`;
          },
          getComments() {
            const a = this.parent ? [...this.parent.getComments().sourcePath, b.DescriptorProto_Extension, this.parent.proto.extension.indexOf(e)] : [b.FileDescriptorProto_Extension, this.file.proto.extension.indexOf(e)];
            return M(n.proto.sourceCodeInfo, a);
          },
          getFeatures() {
            var s;
            return t((null != a ? a : n).getFeatures(), null === (s = e.options) || void 0 === s ? void 0 : s.features);
          }
        });
      }
      function v(e, n) {
        let a, o;
        switch (e) {
          case void 0:
          case "proto2":
            o = "proto2", a = s.Edition.EDITION_PROTO2;
            break;
          case "proto3":
            o = "proto3", a = s.Edition.EDITION_PROTO3;
            break;
          case "editions":
            switch (o = "editions", n) {
              case void 0:
              case s.Edition.EDITION_1_TEST_ONLY:
              case s.Edition.EDITION_2_TEST_ONLY:
              case s.Edition.EDITION_99997_TEST_ONLY:
              case s.Edition.EDITION_99998_TEST_ONLY:
              case s.Edition.EDITION_99999_TEST_ONLY:
              case s.Edition.EDITION_UNKNOWN:
                a = s.Edition.EDITION_UNKNOWN;
                break;
              default:
                a = n;
            }
            break;
          default:
            throw new Error(`invalid FileDescriptorProto: unsupported syntax: ${e}`);
        }
        if ("editions" === e && n === s.Edition.EDITION_UNKNOWN) throw new Error(`invalid FileDescriptorProto: syntax ${e} cannot have edition ${String(n)}`);
        return {
          syntax: o,
          edition: a
        };
      }
      function h(e, n) {
        return e.dependency.map(e => {
          const a = n.files.find(n => n.proto.name === e);
          return (0, o.assert)(a), a;
        });
      }
      function y(e, n, a) {
        let s;
        return (0, o.assert)(e.name, `invalid ${e.getType().typeName}: missing name`), s = n ? `${n.typeName}.${e.name}` : void 0 !== a.proto.package ? `${a.proto.package}.${e.name}` : `${e.name}`, s;
      }
      function N(e) {
        return e.startsWith(".") ? e.substring(1) : e;
      }
      function S(e, n) {
        var a;
        const s = e.oneofIndex;
        if (void 0 === s) return;
        let t;
        return !0 !== e.proto3Optional && (t = n[s], (0, o.assert)(t, `invalid FieldDescriptorProto: oneof #${s} for field #${null !== (a = e.number) && void 0 !== a ? a : -1} not found`)), t;
      }
      function I(e, n) {
        switch (n) {
          case "proto2":
            return void 0 === e.oneofIndex && e.label === s.FieldDescriptorProto_Label.OPTIONAL;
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
        if (a != s.FeatureSet_RepeatedFieldEncoding.PACKED) return !1;
        switch (e.type) {
          case s.FieldDescriptorProto_Type.STRING:
          case s.FieldDescriptorProto_Type.BYTES:
          case s.FieldDescriptorProto_Type.GROUP:
          case s.FieldDescriptorProto_Type.MESSAGE:
            return !1;
          default:
            return !0;
        }
      }
      function C(e, n, a, o) {
        var t, r, i, m, l, d;
        switch (a.type) {
          case s.FieldDescriptorProto_Type.STRING:
          case s.FieldDescriptorProto_Type.BYTES:
          case s.FieldDescriptorProto_Type.GROUP:
          case s.FieldDescriptorProto_Type.MESSAGE:
            return !1;
          default:
            switch (e.edition) {
              case s.Edition.EDITION_PROTO2:
                return null !== (r = null === (t = a.options) || void 0 === t ? void 0 : t.packed) && void 0 !== r && r;
              case s.Edition.EDITION_PROTO3:
                return null === (m = null === (i = a.options) || void 0 === i ? void 0 : i.packed) || void 0 === m || m;
              default:
                {
                  const {
                    repeatedFieldEncoding: t
                  } = o(null !== (l = null == n ? void 0 : n.getFeatures()) && void 0 !== l ? l : e.getFeatures(), null === (d = a.options) || void 0 === d ? void 0 : d.features);
                  return t == s.FeatureSet_RepeatedFieldEncoding.PACKED;
                }
            }
        }
      }
      n.createDescriptorSet = function (e, n) {
        var a;
        const o = {
            files: [],
            enums: new Map(),
            messages: new Map(),
            services: new Map(),
            extensions: new Map(),
            mapEntries: new Map()
          },
          t = (0, d.isMessage)(e, s.FileDescriptorSet) ? e.file : e instanceof Uint8Array ? s.FileDescriptorSet.fromBinary(e).file : e,
          r = new Map();
        for (const e of t) {
          const s = null !== (a = e.edition) && void 0 !== a ? a : v(e.syntax, e.edition).edition;
          let t = r.get(s);
          void 0 === t && (t = (0, m.createFeatureResolver)(s, null == n ? void 0 : n.featureSetDefaults, null == n ? void 0 : n.serializationOptions), r.set(s, t)), c(e, o, t);
        }
        return o;
      };
      const O = {
        [s.FieldDescriptorProto_Type.DOUBLE]: l.ScalarType.DOUBLE,
        [s.FieldDescriptorProto_Type.FLOAT]: l.ScalarType.FLOAT,
        [s.FieldDescriptorProto_Type.INT64]: l.ScalarType.INT64,
        [s.FieldDescriptorProto_Type.UINT64]: l.ScalarType.UINT64,
        [s.FieldDescriptorProto_Type.INT32]: l.ScalarType.INT32,
        [s.FieldDescriptorProto_Type.FIXED64]: l.ScalarType.FIXED64,
        [s.FieldDescriptorProto_Type.FIXED32]: l.ScalarType.FIXED32,
        [s.FieldDescriptorProto_Type.BOOL]: l.ScalarType.BOOL,
        [s.FieldDescriptorProto_Type.STRING]: l.ScalarType.STRING,
        [s.FieldDescriptorProto_Type.GROUP]: void 0,
        [s.FieldDescriptorProto_Type.MESSAGE]: void 0,
        [s.FieldDescriptorProto_Type.BYTES]: l.ScalarType.BYTES,
        [s.FieldDescriptorProto_Type.UINT32]: l.ScalarType.UINT32,
        [s.FieldDescriptorProto_Type.ENUM]: void 0,
        [s.FieldDescriptorProto_Type.SFIXED32]: l.ScalarType.SFIXED32,
        [s.FieldDescriptorProto_Type.SFIXED64]: l.ScalarType.SFIXED64,
        [s.FieldDescriptorProto_Type.SINT32]: l.ScalarType.SINT32,
        [s.FieldDescriptorProto_Type.SINT64]: l.ScalarType.SINT64
      };
      function M(e, n) {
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
      var b;
      function D() {
        var e, n, a;
        const o = [];
        this.repeated && o.push("repeated"), this.optional && o.push("optional");
        let t;
        switch ("proto2" == ("extension" === this.kind ? this.file : this.parent.file).syntax && this.proto.label === s.FieldDescriptorProto_Label.REQUIRED && o.push("required"), this.fieldKind) {
          case "scalar":
            t = l.ScalarType[this.scalar].toLowerCase();
            break;
          case "enum":
            t = this.enum.typeName;
            break;
          case "message":
            t = this.message.typeName;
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
              t = `map<${e}, ${n}>`;
              break;
            }
        }
        o.push(`${t} ${this.name} = ${this.number}`);
        const r = [];
        void 0 !== (null === (e = this.proto.options) || void 0 === e ? void 0 : e.packed) && r.push(`packed = ${this.proto.options.packed.toString()}`);
        let i = this.proto.defaultValue;
        return void 0 !== i && (this.proto.type != s.FieldDescriptorProto_Type.BYTES && this.proto.type != s.FieldDescriptorProto_Type.STRING || (i = '"' + i.replace('"', '\\"') + '"'), r.push(`default = ${i}`)), void 0 !== this.jsonName && r.push(`json_name = "${this.jsonName}"`), void 0 !== (null === (n = this.proto.options) || void 0 === n ? void 0 : n.jstype) && r.push(`jstype = ${s.FieldOptions_JSType[this.proto.options.jstype]}`), !0 === (null === (a = this.proto.options) || void 0 === a ? void 0 : a.deprecated) && r.push("deprecated = true"), r.length > 0 && o.push("[" + r.join(", ") + "]"), o.join(" ");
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
      }(b || (b = {}));
    },
    9452(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.createRegistryFromDescriptors = void 0;
      const s = a(3401),
        o = a(4100),
        t = a(1099),
        r = a(2883),
        i = a(6847),
        m = a(7492),
        l = a(7262),
        d = a(5723),
        c = a(7559),
        T = a(4779),
        p = a(3586),
        u = a(2996),
        _ = a(8939),
        k = a(2920),
        g = a(3457),
        f = [l.Any, m.Duration, d.Empty, c.FieldMask, T.Struct, T.Value, T.ListValue, i.Timestamp, m.Duration, u.DoubleValue, u.FloatValue, u.Int64Value, u.Int32Value, u.UInt32Value, u.UInt64Value, u.BoolValue, u.StringValue, u.BytesValue],
        E = [(0, p.getEnumType)(T.NullValue)];
      function v(e, n) {
        var a;
        const o = {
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
              switch ((0, s.assert)("field" == e.kind), e.mapValue.kind) {
                case "scalar":
                  a = e.mapValue.scalar;
                  break;
                case "enum":
                  a = h(e.mapValue.enum, n, e);
                  break;
                case "message":
                  a = h(e.mapValue.message, n, e);
              }
              o.K = e.mapKey, o.V = {
                kind: e.mapValue.kind,
                T: a
              };
              break;
            }
          case "message":
            o.T = h(e.message, n, e);
            break;
          case "enum":
            o.T = h(e.enum, n, e), o.default = e.getDefaultValue();
            break;
          case "scalar":
            o.L = e.longType, o.T = e.scalar, o.default = e.getDefaultValue();
        }
        return o;
      }
      function h(e, n, a) {
        const o = "message" == e.kind ? n.findMessage(e.typeName) : n.findEnum(e.typeName);
        return (0, s.assert)(o, `${e.toString()}" for ${a.toString()} not found`), o;
      }
      n.createRegistryFromDescriptors = function (e, n = !0) {
        const a = e instanceof Uint8Array || (0, g.isMessage)(e, _.FileDescriptorSet) ? (0, k.createDescriptorSet)(e) : e,
          s = new Map(),
          i = new Map(),
          m = new Map(),
          l = new Map(),
          d = {};
        if (n) {
          for (const e of f) i.set(e.typeName, e);
          for (const e of E) s.set(e.typeName, e);
        }
        return {
          findEnum(e) {
            const n = s.get(e);
            if (n) return n;
            const i = a.enums.get(e);
            if (!i) return;
            const m = ("proto3" == i.file.syntax ? o.proto3 : t.proto2).makeEnumType(e, i.values.map(e => ({
              no: e.number,
              name: e.name,
              localName: (0, r.localName)(e)
            })), {});
            return s.set(e, m), m;
          },
          findMessage(e) {
            const n = i.get(e);
            if (n) return n;
            const s = a.messages.get(e);
            if (!s) return;
            const m = "proto3" == s.file.syntax ? o.proto3 : t.proto2,
              l = [],
              d = m.makeMessageType(e, () => l, {
                localName: (0, r.localName)(s)
              });
            i.set(e, d);
            for (const e of s.fields) l.push(v(e, this));
            return d;
          },
          findService(e) {
            const n = d[e];
            if (n) return n;
            const s = a.services.get(e);
            if (!s) return;
            const o = {};
            for (const e of s.methods) {
              const n = h(e.input, this, e),
                a = h(e.output, this, e);
              o[(0, r.localName)(e)] = {
                name: e.name,
                I: n,
                O: a,
                kind: e.methodKind,
                idempotency: e.idempotency
              };
            }
            return d[e] = {
              typeName: s.typeName,
              methods: o
            };
          },
          findExtensionFor(e, n) {
            var s;
            if (!a.messages.has(e)) return;
            let o = l.get(e);
            if (!o) {
              o = new Map(), l.set(e, o);
              for (const n of a.extensions.values()) n.extendee.typeName == e && o.set(n.number, n);
            }
            const t = null === (s = l.get(e)) || void 0 === s ? void 0 : s.get(n);
            return t ? this.findExtension(t.typeName) : void 0;
          },
          findExtension(e) {
            const n = m.get(e);
            if (n) return n;
            const s = a.extensions.get(e);
            if (!s) return;
            const r = h(s.extendee, this, s),
              i = ("proto3" == s.file.syntax ? o.proto3 : t.proto2).makeExtension(e, r, v(s, this));
            return m.set(e, i), i;
          }
        };
      };
    },
    355(e, n) {
      function a(...e) {
        const n = {},
          a = {},
          s = {},
          o = new Map(),
          t = new Map(),
          r = {
            findMessage: e => n[e],
            findEnum: e => a[e],
            findService: e => s[e],
            findExtensionFor(e, n) {
              var a, s;
              return null !== (s = null === (a = t.get(e)) || void 0 === a ? void 0 : a.get(n)) && void 0 !== s ? s : void 0;
            },
            findExtension(e) {
              var n;
              return null !== (n = o.get(e)) && void 0 !== n ? n : void 0;
            },
            add(e) {
              var r;
              if ("fields" in e) this.findMessage(e.typeName) || (n[e.typeName] = e, e.fields.list().forEach(i));else if ("methods" in e) {
                if (!this.findService(e.typeName)) {
                  s[e.typeName] = e;
                  for (const n of Object.values(e.methods)) this.add(n.I), this.add(n.O);
                }
              } else if ("extendee" in e) {
                if (!o.has(e.typeName)) {
                  o.set(e.typeName, e);
                  const n = e.extendee.typeName;
                  t.has(n) || t.set(n, new Map()), null === (r = t.get(n)) || void 0 === r || r.set(e.field.no, e), this.add(e.extendee), i(e.field);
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
    },
    2212(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.hasExtension = n.clearExtension = n.setExtension = n.getExtension = void 0;
      const s = a(3401),
        o = a(5409);
      function t(e, n) {
        const a = e.getType();
        return n.extendee.typeName === a.typeName && !!a.runtime.bin.listUnknownFields(e).find(e => e.no == n.field.no);
      }
      function r(e, n) {
        (0, s.assert)(e.extendee.typeName == n.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
      }
      n.getExtension = function (e, n, a) {
        r(n, e);
        const s = n.runtime.bin.makeReadOptions(a),
          t = (0, o.filterUnknownFields)(e.getType().runtime.bin.listUnknownFields(e), n.field),
          [i, m] = (0, o.createExtensionContainer)(n);
        for (const e of t) n.runtime.bin.readField(i, s.readerFactory(e.data), n.field, e.wireType, s);
        return m();
      }, n.setExtension = function (e, n, a, s) {
        r(n, e);
        const o = n.runtime.bin.makeReadOptions(s),
          i = n.runtime.bin.makeWriteOptions(s);
        if (t(e, n)) {
          const a = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != n.field.no);
          e.getType().runtime.bin.discardUnknownFields(e);
          for (const n of a) e.getType().runtime.bin.onUnknownField(e, n.no, n.wireType, n.data);
        }
        const m = i.writerFactory();
        let l = n.field;
        l.opt || l.repeated || "enum" != l.kind && "scalar" != l.kind || (l = Object.assign(Object.assign({}, n.field), {
          opt: !0
        })), n.runtime.bin.writeField(l, a, m, i);
        const d = o.readerFactory(m.finish());
        for (; d.pos < d.len;) {
          const [n, a] = d.tag(),
            s = d.skip(a, n);
          e.getType().runtime.bin.onUnknownField(e, n, a, s);
        }
      }, n.clearExtension = function (e, n) {
        if (r(n, e), t(e, n)) {
          const a = e.getType().runtime.bin,
            s = a.listUnknownFields(e).filter(e => e.no != n.field.no);
          a.discardUnknownFields(e);
          for (const n of s) a.onUnknownField(e, n.no, n.wireType, n.data);
        }
      }, n.hasExtension = t;
    }