920(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.createDescriptorSet = void 0;
      const a = t(939),
        r = t(401),
        o = t(773),
        s = t(883),
        i = t(482),
        l = t(744),
        c = t(411),
        m = t(457);
      function u(e, n, t) {
        var a, o;
        (0, r.assert)(e.name, "invalid FileDescriptorProto: missing name");
        const s = Object.assign(Object.assign({
          kind: "file",
          proto: e,
          deprecated: null !== (o = null === (a = e.options) || void 0 === a ? void 0 : a.deprecated) && void 0 !== o && o
        }, E(e.syntax, e.edition)), {
          name: e.name.replace(/\.proto/, ""),
          dependencies: k(e, n),
          enums: [],
          messages: [],
          extensions: [],
          services: [],
          toString() {
            return `file ${this.proto.name}`;
          },
          getSyntaxComments() {
            return R(this.proto.sourceCodeInfo, [P.FileDescriptorProto_Syntax]);
          },
          getPackageComments() {
            return R(this.proto.sourceCodeInfo, [P.FileDescriptorProto_Package]);
          },
          getFeatures() {
            var n;
            return t(null === (n = e.options) || void 0 === n ? void 0 : n.features);
          }
        });
        n.mapEntries.clear();
        for (const a of e.enumType) f(a, s, void 0, n, t);
        for (const a of e.messageType) T(a, s, void 0, n, t);
        for (const a of e.service) g(a, s, n, t);
        d(s, n, t);
        for (const e of n.mapEntries.values()) p(e, n, t);
        for (const e of s.messages) p(e, n, t), d(e, n, t);
        n.mapEntries.clear(), n.files.push(s);
      }
      function d(e, n, t) {
        switch (e.kind) {
          case "file":
            for (const a of e.proto.extension) {
              const r = h(a, e, void 0, n, t);
              e.extensions.push(r), n.extensions.set(r.typeName, r);
            }
            break;
          case "message":
            for (const a of e.proto.extension) {
              const r = h(a, e.file, e, n, t);
              e.nestedExtensions.push(r), n.extensions.set(r.typeName, r);
            }
            for (const a of e.nestedMessages) d(a, n, t);
        }
      }
      function p(e, n, t) {
        const a = e.proto.oneofDecl.map(n => function (e, n, t) {
            return (0, r.assert)(e.name, "invalid OneofDescriptorProto: missing name"), {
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
                const e = [...this.parent.getComments().sourcePath, P.DescriptorProto_OneofDecl, this.parent.proto.oneofDecl.indexOf(this.proto)];
                return R(n.file.proto.sourceCodeInfo, e);
              },
              getFeatures() {
                var a;
                return t(n.getFeatures(), null === (a = e.options) || void 0 === a ? void 0 : a.features);
              }
            };
          }(n, e, t)),
          o = new Set();
        for (const r of e.proto.field) {
          const s = v(r, a),
            i = y(r, e.file, e, s, n, t);
          e.fields.push(i), void 0 === s ? e.members.push(i) : (s.fields.push(i), o.has(s) || (o.add(s), e.members.push(s)));
        }
        for (const n of a.filter(e => o.has(e))) e.oneofs.push(n);
        for (const a of e.nestedMessages) p(a, n, t);
      }
      function f(e, n, t, a, o) {
        var i, l, c;
        (0, r.assert)(e.name, "invalid EnumDescriptorProto: missing name");
        const m = {
          kind: "enum",
          proto: e,
          deprecated: null !== (l = null === (i = e.options) || void 0 === i ? void 0 : i.deprecated) && void 0 !== l && l,
          file: n,
          parent: t,
          name: e.name,
          typeName: N(e, t, n),
          values: [],
          sharedPrefix: (0, s.findEnumSharedPrefix)(e.name, e.value.map(e => {
            var n;
            return null !== (n = e.name) && void 0 !== n ? n : "";
          })),
          toString() {
            return `enum ${this.typeName}`;
          },
          getComments() {
            const e = this.parent ? [...this.parent.getComments().sourcePath, P.DescriptorProto_EnumType, this.parent.proto.enumType.indexOf(this.proto)] : [P.FileDescriptorProto_EnumType, this.file.proto.enumType.indexOf(this.proto)];
            return R(n.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var a, r;
            return o(null !== (a = null == t ? void 0 : t.getFeatures()) && void 0 !== a ? a : n.getFeatures(), null === (r = e.options) || void 0 === r ? void 0 : r.features);
          }
        };
        a.enums.set(m.typeName, m), e.value.forEach(e => {
          var t, a;
          (0, r.assert)(e.name, "invalid EnumValueDescriptorProto: missing name"), (0, r.assert)(void 0 !== e.number, "invalid EnumValueDescriptorProto: missing number"), m.values.push({
            kind: "enum_value",
            proto: e,
            deprecated: null !== (a = null === (t = e.options) || void 0 === t ? void 0 : t.deprecated) && void 0 !== a && a,
            parent: m,
            name: e.name,
            number: e.number,
            toString() {
              return `enum value ${m.typeName}.${this.name}`;
            },
            declarationString() {
              var e;
              let n = `${this.name} = ${this.number}`;
              return !0 === (null === (e = this.proto.options) || void 0 === e ? void 0 : e.deprecated) && (n += " [deprecated = true]"), n;
            },
            getComments() {
              const e = [...this.parent.getComments().sourcePath, P.EnumDescriptorProto_Value, this.parent.proto.value.indexOf(this.proto)];
              return R(n.proto.sourceCodeInfo, e);
            },
            getFeatures() {
              var n;
              return o(m.getFeatures(), null === (n = e.options) || void 0 === n ? void 0 : n.features);
            }
          });
        }), (null !== (c = null == t ? void 0 : t.nestedEnums) && void 0 !== c ? c : n.enums).push(m);
      }
      function T(e, n, t, a, o) {
        var s, i, l, c;
        (0, r.assert)(e.name, "invalid DescriptorProto: missing name");
        const m = {
          kind: "message",
          proto: e,
          deprecated: null !== (i = null === (s = e.options) || void 0 === s ? void 0 : s.deprecated) && void 0 !== i && i,
          file: n,
          parent: t,
          name: e.name,
          typeName: N(e, t, n),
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
            const e = this.parent ? [...this.parent.getComments().sourcePath, P.DescriptorProto_NestedType, this.parent.proto.nestedType.indexOf(this.proto)] : [P.FileDescriptorProto_MessageType, this.file.proto.messageType.indexOf(this.proto)];
            return R(n.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var a, r;
            return o(null !== (a = null == t ? void 0 : t.getFeatures()) && void 0 !== a ? a : n.getFeatures(), null === (r = e.options) || void 0 === r ? void 0 : r.features);
          }
        };
        !0 === (null === (l = e.options) || void 0 === l ? void 0 : l.mapEntry) ? a.mapEntries.set(m.typeName, m) : ((null !== (c = null == t ? void 0 : t.nestedMessages) && void 0 !== c ? c : n.messages).push(m), a.messages.set(m.typeName, m));
        for (const t of e.enumType) f(t, n, m, a, o);
        for (const t of e.nestedType) T(t, n, m, a, o);
      }
      function g(e, n, t, a) {
        var o, s;
        (0, r.assert)(e.name, "invalid ServiceDescriptorProto: missing name");
        const i = {
          kind: "service",
          proto: e,
          deprecated: null !== (s = null === (o = e.options) || void 0 === o ? void 0 : o.deprecated) && void 0 !== s && s,
          file: n,
          name: e.name,
          typeName: N(e, void 0, n),
          methods: [],
          toString() {
            return `service ${this.typeName}`;
          },
          getComments() {
            const e = [P.FileDescriptorProto_Service, this.file.proto.service.indexOf(this.proto)];
            return R(n.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var t;
            return a(n.getFeatures(), null === (t = e.options) || void 0 === t ? void 0 : t.features);
          }
        };
        n.services.push(i), t.services.set(i.typeName, i);
        for (const n of e.method) i.methods.push(_(n, i, t, a));
      }
      function _(e, n, t, s) {
        var i, l, c;
        let m, u;
        switch ((0, r.assert)(e.name, "invalid MethodDescriptorProto: missing name"), (0, r.assert)(e.inputType, "invalid MethodDescriptorProto: missing input_type"), (0, r.assert)(e.outputType, "invalid MethodDescriptorProto: missing output_type"), m = !0 === e.clientStreaming && !0 === e.serverStreaming ? o.MethodKind.BiDiStreaming : !0 === e.clientStreaming ? o.MethodKind.ClientStreaming : !0 === e.serverStreaming ? o.MethodKind.ServerStreaming : o.MethodKind.Unary, null === (i = e.options) || void 0 === i ? void 0 : i.idempotencyLevel) {
          case a.MethodOptions_IdempotencyLevel.IDEMPOTENT:
            u = o.MethodIdempotency.Idempotent;
            break;
          case a.MethodOptions_IdempotencyLevel.NO_SIDE_EFFECTS:
            u = o.MethodIdempotency.NoSideEffects;
            break;
          case a.MethodOptions_IdempotencyLevel.IDEMPOTENCY_UNKNOWN:
          case void 0:
            u = void 0;
        }
        const d = t.messages.get(S(e.inputType)),
          p = t.messages.get(S(e.outputType));
        (0, r.assert)(d, `invalid MethodDescriptorProto: input_type ${e.inputType} not found`), (0, r.assert)(p, `invalid MethodDescriptorProto: output_type ${e.inputType} not found`);
        const f = e.name;
        return {
          kind: "rpc",
          proto: e,
          deprecated: null !== (c = null === (l = e.options) || void 0 === l ? void 0 : l.deprecated) && void 0 !== c && c,
          parent: n,
          name: f,
          methodKind: m,
          input: d,
          output: p,
          idempotency: u,
          toString: () => `rpc ${n.typeName}.${f}`,
          getComments() {
            const e = [...this.parent.getComments().sourcePath, P.ServiceDescriptorProto_Method, this.parent.proto.method.indexOf(this.proto)];
            return R(n.file.proto.sourceCodeInfo, e);
          },
          getFeatures() {
            var t;
            return s(n.getFeatures(), null === (t = e.options) || void 0 === t ? void 0 : t.features);
          }
        };
      }
      function y(e, n, t, o, i, l) {
        var m, u, d;
        (0, r.assert)(e.name, "invalid FieldDescriptorProto: missing name"), (0, r.assert)(e.number, "invalid FieldDescriptorProto: missing number"), (0, r.assert)(e.type, "invalid FieldDescriptorProto: missing type");
        const p = {
            proto: e,
            deprecated: null !== (u = null === (m = e.options) || void 0 === m ? void 0 : m.deprecated) && void 0 !== u && u,
            name: e.name,
            number: e.number,
            parent: t,
            oneof: o,
            optional: I(e, n.syntax),
            packedByDefault: w(e, l),
            packed: O(n, t, e, l),
            jsonName: e.jsonName === (0, s.fieldJsonName)(e.name) ? void 0 : e.jsonName,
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
              const e = [...this.parent.getComments().sourcePath, P.DescriptorProto_Field, this.parent.proto.field.indexOf(this.proto)];
              return R(n.proto.sourceCodeInfo, e);
            },
            getFeatures() {
              var n;
              return l(t.getFeatures(), null === (n = e.options) || void 0 === n ? void 0 : n.features);
            }
          },
          f = e.label === a.FieldDescriptorProto_Label.REPEATED;
        switch (e.type) {
          case a.FieldDescriptorProto_Type.MESSAGE:
          case a.FieldDescriptorProto_Type.GROUP:
            {
              (0, r.assert)(e.typeName, "invalid FieldDescriptorProto: missing type_name");
              const n = i.mapEntries.get(S(e.typeName));
              if (void 0 !== n) return (0, r.assert)(f, "invalid FieldDescriptorProto: expected map entry to be repeated"), Object.assign(Object.assign(Object.assign({}, p), {
                kind: "field",
                fieldKind: "map",
                repeated: !1
              }), function (e) {
                var n, t;
                (0, r.assert)(null === (n = e.proto.options) || void 0 === n ? void 0 : n.mapEntry, `invalid DescriptorProto: expected ${e.toString()} to be a map entry`), (0, r.assert)(2 === e.fields.length, `invalid DescriptorProto: map entry ${e.toString()} has ${e.fields.length} fields`);
                const a = e.fields.find(e => 1 === e.proto.number);
                (0, r.assert)(a, `invalid DescriptorProto: map entry ${e.toString()} is missing key field`);
                const o = a.scalar;
                (0, r.assert)(void 0 !== o && o !== c.ScalarType.BYTES && o !== c.ScalarType.FLOAT && o !== c.ScalarType.DOUBLE, `invalid DescriptorProto: map entry ${e.toString()} has unexpected key type ${null !== (t = a.proto.type) && void 0 !== t ? t : -1}`);
                const s = e.fields.find(e => 2 === e.proto.number);
                switch ((0, r.assert)(s, `invalid DescriptorProto: map entry ${e.toString()} is missing value field`), s.fieldKind) {
                  case "scalar":
                    return {
                      mapKey: o,
                      mapValue: Object.assign(Object.assign({}, s), {
                        kind: "scalar"
                      })
                    };
                  case "message":
                    return {
                      mapKey: o,
                      mapValue: Object.assign(Object.assign({}, s), {
                        kind: "message"
                      })
                    };
                  case "enum":
                    return {
                      mapKey: o,
                      mapValue: Object.assign(Object.assign({}, s), {
                        kind: "enum"
                      })
                    };
                  default:
                    throw new Error("invalid DescriptorProto: unsupported map entry value field");
                }
              }(n));
              const t = i.messages.get(S(e.typeName));
              return (0, r.assert)(void 0 !== t, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), Object.assign(Object.assign({}, p), {
                kind: "field",
                fieldKind: "message",
                repeated: f,
                message: t
              });
            }
          case a.FieldDescriptorProto_Type.ENUM:
            {
              (0, r.assert)(e.typeName, "invalid FieldDescriptorProto: missing type_name");
              const n = i.enums.get(S(e.typeName));
              return (0, r.assert)(void 0 !== n, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), Object.assign(Object.assign({}, p), {
                kind: "field",
                fieldKind: "enum",
                getDefaultValue: F,
                repeated: f,
                enum: n
              });
            }
          default:
            {
              const n = b[e.type];
              return (0, r.assert)(n, `invalid FieldDescriptorProto: unknown type ${e.type}`), Object.assign(Object.assign({}, p), {
                kind: "field",
                fieldKind: "scalar",
                getDefaultValue: F,
                repeated: f,
                scalar: n,
                longType: (null === (d = e.options) || void 0 === d ? void 0 : d.jstype) == a.FieldOptions_JSType.JS_STRING ? c.LongType.STRING : c.LongType.BIGINT
              });
            }
        }
      }
      function h(e, n, t, a, o) {
        (0, r.assert)(e.extendee, "invalid FieldDescriptorProto: missing extendee");
        const s = y(e, n, null, void 0, a, o),
          i = a.messages.get(S(e.extendee));
        return (0, r.assert)(i, `invalid FieldDescriptorProto: extendee ${e.extendee} not found`), Object.assign(Object.assign({}, s), {
          kind: "extension",
          typeName: N(e, t, n),
          parent: t,
          file: n,
          extendee: i,
          toString() {
            return `extension ${this.typeName}`;
          },
          getComments() {
            const t = this.parent ? [...this.parent.getComments().sourcePath, P.DescriptorProto_Extension, this.parent.proto.extension.indexOf(e)] : [P.FileDescriptorProto_Extension, this.file.proto.extension.indexOf(e)];
            return R(n.proto.sourceCodeInfo, t);
          },
          getFeatures() {
            var a;
            return o((null != t ? t : n).getFeatures(), null === (a = e.options) || void 0 === a ? void 0 : a.features);
          }
        });
      }
      function E(e, n) {
        let t, r;
        switch (e) {
          case void 0:
          case "proto2":
            r = "proto2", t = a.Edition.EDITION_PROTO2;
            break;
          case "proto3":
            r = "proto3", t = a.Edition.EDITION_PROTO3;
            break;
          case "editions":
            switch (r = "editions", n) {
              case void 0:
              case a.Edition.EDITION_1_TEST_ONLY:
              case a.Edition.EDITION_2_TEST_ONLY:
              case a.Edition.EDITION_99997_TEST_ONLY:
              case a.Edition.EDITION_99998_TEST_ONLY:
              case a.Edition.EDITION_99999_TEST_ONLY:
              case a.Edition.EDITION_UNKNOWN:
                t = a.Edition.EDITION_UNKNOWN;
                break;
              default:
                t = n;
            }
            break;
          default:
            throw new Error(`invalid FileDescriptorProto: unsupported syntax: ${e}`);
        }
        if ("editions" === e && n === a.Edition.EDITION_UNKNOWN) throw new Error(`invalid FileDescriptorProto: syntax ${e} cannot have edition ${String(n)}`);
        return {
          syntax: r,
          edition: t
        };
      }
      function k(e, n) {
        return e.dependency.map(e => {
          const t = n.files.find(n => n.proto.name === e);
          return (0, r.assert)(t), t;
        });
      }
      function N(e, n, t) {
        let a;
        return (0, r.assert)(e.name, `invalid ${e.getType().typeName}: missing name`), a = n ? `${n.typeName}.${e.name}` : void 0 !== t.proto.package ? `${t.proto.package}.${e.name}` : `${e.name}`, a;
      }
      function S(e) {
        return e.startsWith(".") ? e.substring(1) : e;
      }
      function v(e, n) {
        var t;
        const a = e.oneofIndex;
        if (void 0 === a) return;
        let o;
        return !0 !== e.proto3Optional && (o = n[a], (0, r.assert)(o, `invalid FieldDescriptorProto: oneof #${a} for field #${null !== (t = e.number) && void 0 !== t ? t : -1} not found`)), o;
      }
      function I(e, n) {
        switch (n) {
          case "proto2":
            return void 0 === e.oneofIndex && e.label === a.FieldDescriptorProto_Label.OPTIONAL;
          case "proto3":
            return !0 === e.proto3Optional;
          case "editions":
            return !1;
        }
      }
      function w(e, n) {
        const {
          repeatedFieldEncoding: t
        } = n();
        if (t != a.FeatureSet_RepeatedFieldEncoding.PACKED) return !1;
        switch (e.type) {
          case a.FieldDescriptorProto_Type.STRING:
          case a.FieldDescriptorProto_Type.BYTES:
          case a.FieldDescriptorProto_Type.GROUP:
          case a.FieldDescriptorProto_Type.MESSAGE:
            return !1;
          default:
            return !0;
        }
      }
      function O(e, n, t, r) {
        var o, s, i, l, c, m;
        switch (t.type) {
          case a.FieldDescriptorProto_Type.STRING:
          case a.FieldDescriptorProto_Type.BYTES:
          case a.FieldDescriptorProto_Type.GROUP:
          case a.FieldDescriptorProto_Type.MESSAGE:
            return !1;
          default:
            switch (e.edition) {
              case a.Edition.EDITION_PROTO2:
                return null !== (s = null === (o = t.options) || void 0 === o ? void 0 : o.packed) && void 0 !== s && s;
              case a.Edition.EDITION_PROTO3:
                return null === (l = null === (i = t.options) || void 0 === i ? void 0 : i.packed) || void 0 === l || l;
              default:
                {
                  const {
                    repeatedFieldEncoding: o
                  } = r(null !== (c = null == n ? void 0 : n.getFeatures()) && void 0 !== c ? c : e.getFeatures(), null === (m = t.options) || void 0 === m ? void 0 : m.features);
                  return o == a.FeatureSet_RepeatedFieldEncoding.PACKED;
                }
            }
        }
      }
      n.createDescriptorSet = function (e, n) {
        var t;
        const r = {
            files: [],
            enums: new Map(),
            messages: new Map(),
            services: new Map(),
            extensions: new Map(),
            mapEntries: new Map()
          },
          o = (0, m.isMessage)(e, a.FileDescriptorSet) ? e.file : e instanceof Uint8Array ? a.FileDescriptorSet.fromBinary(e).file : e,
          s = new Map();
        for (const e of o) {
          const a = null !== (t = e.edition) && void 0 !== t ? t : E(e.syntax, e.edition).edition;
          let o = s.get(a);
          void 0 === o && (o = (0, l.createFeatureResolver)(a, null == n ? void 0 : n.featureSetDefaults, null == n ? void 0 : n.serializationOptions), s.set(a, o)), u(e, r, o);
        }
        return r;
      };
      const b = {
        [a.FieldDescriptorProto_Type.DOUBLE]: c.ScalarType.DOUBLE,
        [a.FieldDescriptorProto_Type.FLOAT]: c.ScalarType.FLOAT,
        [a.FieldDescriptorProto_Type.INT64]: c.ScalarType.INT64,
        [a.FieldDescriptorProto_Type.UINT64]: c.ScalarType.UINT64,
        [a.FieldDescriptorProto_Type.INT32]: c.ScalarType.INT32,
        [a.FieldDescriptorProto_Type.FIXED64]: c.ScalarType.FIXED64,
        [a.FieldDescriptorProto_Type.FIXED32]: c.ScalarType.FIXED32,
        [a.FieldDescriptorProto_Type.BOOL]: c.ScalarType.BOOL,
        [a.FieldDescriptorProto_Type.STRING]: c.ScalarType.STRING,
        [a.FieldDescriptorProto_Type.GROUP]: void 0,
        [a.FieldDescriptorProto_Type.MESSAGE]: void 0,
        [a.FieldDescriptorProto_Type.BYTES]: c.ScalarType.BYTES,
        [a.FieldDescriptorProto_Type.UINT32]: c.ScalarType.UINT32,
        [a.FieldDescriptorProto_Type.ENUM]: void 0,
        [a.FieldDescriptorProto_Type.SFIXED32]: c.ScalarType.SFIXED32,
        [a.FieldDescriptorProto_Type.SFIXED64]: c.ScalarType.SFIXED64,
        [a.FieldDescriptorProto_Type.SINT32]: c.ScalarType.SINT32,
        [a.FieldDescriptorProto_Type.SINT64]: c.ScalarType.SINT64
      };
      function R(e, n) {
        if (!e) return {
          leadingDetached: [],
          sourcePath: n
        };
        for (const t of e.location) if (t.path.length === n.length && !t.path.some((e, t) => n[t] !== e)) return {
          leadingDetached: t.leadingDetachedComments,
          leading: t.leadingComments,
          trailing: t.trailingComments,
          sourcePath: n
        };
        return {
          leadingDetached: [],
          sourcePath: n
        };
      }
      var P;
      function D() {
        var e, n, t;
        const r = [];
        this.repeated && r.push("repeated"), this.optional && r.push("optional");
        let o;
        switch ("proto2" == ("extension" === this.kind ? this.file : this.parent.file).syntax && this.proto.label === a.FieldDescriptorProto_Label.REQUIRED && r.push("required"), this.fieldKind) {
          case "scalar":
            o = c.ScalarType[this.scalar].toLowerCase();
            break;
          case "enum":
            o = this.enum.typeName;
            break;
          case "message":
            o = this.message.typeName;
            break;
          case "map":
            {
              const e = c.ScalarType[this.mapKey].toLowerCase();
              let n;
              switch (this.mapValue.kind) {
                case "scalar":
                  n = c.ScalarType[this.mapValue.scalar].toLowerCase();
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
        r.push(`${o} ${this.name} = ${this.number}`);
        const s = [];
        void 0 !== (null === (e = this.proto.options) || void 0 === e ? void 0 : e.packed) && s.push(`packed = ${this.proto.options.packed.toString()}`);
        let i = this.proto.defaultValue;
        return void 0 !== i && (this.proto.type != a.FieldDescriptorProto_Type.BYTES && this.proto.type != a.FieldDescriptorProto_Type.STRING || (i = '"' + i.replace('"', '\\"') + '"'), s.push(`default = ${i}`)), void 0 !== this.jsonName && s.push(`json_name = "${this.jsonName}"`), void 0 !== (null === (n = this.proto.options) || void 0 === n ? void 0 : n.jstype) && s.push(`jstype = ${a.FieldOptions_JSType[this.proto.options.jstype]}`), !0 === (null === (t = this.proto.options) || void 0 === t ? void 0 : t.deprecated) && s.push("deprecated = true"), s.length > 0 && r.push("[" + s.join(", ") + "]"), r.join(" ");
      }
      function F() {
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
      }(P || (P = {}));
    },
    452(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.createRegistryFromDescriptors = void 0;
      const a = t(401),
        r = t(100),
        o = t(99),
        s = t(883),
        i = t(847),
        l = t(492),
        c = t(262),
        m = t(723),
        u = t(559),
        d = t(779),
        p = t(586),
        f = t(996),
        T = t(939),
        g = t(920),
        _ = t(457),
        y = [c.Any, l.Duration, m.Empty, u.FieldMask, d.Struct, d.Value, d.ListValue, i.Timestamp, l.Duration, f.DoubleValue, f.FloatValue, f.Int64Value, f.Int32Value, f.UInt32Value, f.UInt64Value, f.BoolValue, f.StringValue, f.BytesValue],
        h = [(0, p.getEnumType)(d.NullValue)];
      function E(e, n) {
        var t;
        const r = {
          kind: e.fieldKind,
          no: e.number,
          name: e.name,
          jsonName: e.jsonName,
          delimited: e.proto.type == T.FieldDescriptorProto_Type.GROUP,
          repeated: e.repeated,
          packed: e.packed,
          oneof: null === (t = e.oneof) || void 0 === t ? void 0 : t.name,
          opt: e.optional,
          req: e.proto.label === T.FieldDescriptorProto_Label.REQUIRED
        };
        switch (e.fieldKind) {
          case "map":
            {
              let t;
              switch ((0, a.assert)("field" == e.kind), e.mapValue.kind) {
                case "scalar":
                  t = e.mapValue.scalar;
                  break;
                case "enum":
                  t = k(e.mapValue.enum, n, e);
                  break;
                case "message":
                  t = k(e.mapValue.message, n, e);
              }
              r.K = e.mapKey, r.V = {
                kind: e.mapValue.kind,
                T: t
              };
              break;
            }
          case "message":
            r.T = k(e.message, n, e);
            break;
          case "enum":
            r.T = k(e.enum, n, e), r.default = e.getDefaultValue();
            break;
          case "scalar":
            r.L = e.longType, r.T = e.scalar, r.default = e.getDefaultValue();
        }
        return r;
      }
      function k(e, n, t) {
        const r = "message" == e.kind ? n.findMessage(e.typeName) : n.findEnum(e.typeName);
        return (0, a.assert)(r, `${e.toString()}" for ${t.toString()} not found`), r;
      }
      n.createRegistryFromDescriptors = function (e, n = !0) {
        const t = e instanceof Uint8Array || (0, _.isMessage)(e, T.FileDescriptorSet) ? (0, g.createDescriptorSet)(e) : e,
          a = new Map(),
          i = new Map(),
          l = new Map(),
          c = new Map(),
          m = {};
        if (n) {
          for (const e of y) i.set(e.typeName, e);
          for (const e of h) a.set(e.typeName, e);
        }
        return {
          findEnum(e) {
            const n = a.get(e);
            if (n) return n;
            const i = t.enums.get(e);
            if (!i) return;
            const l = ("proto3" == i.file.syntax ? r.proto3 : o.proto2).makeEnumType(e, i.values.map(e => ({
              no: e.number,
              name: e.name,
              localName: (0, s.localName)(e)
            })), {});
            return a.set(e, l), l;
          },
          findMessage(e) {
            const n = i.get(e);
            if (n) return n;
            const a = t.messages.get(e);
            if (!a) return;
            const l = "proto3" == a.file.syntax ? r.proto3 : o.proto2,
              c = [],
              m = l.makeMessageType(e, () => c, {
                localName: (0, s.localName)(a)
              });
            i.set(e, m);
            for (const e of a.fields) c.push(E(e, this));
            return m;
          },
          findService(e) {
            const n = m[e];
            if (n) return n;
            const a = t.services.get(e);
            if (!a) return;
            const r = {};
            for (const e of a.methods) {
              const n = k(e.input, this, e),
                t = k(e.output, this, e);
              r[(0, s.localName)(e)] = {
                name: e.name,
                I: n,
                O: t,
                kind: e.methodKind,
                idempotency: e.idempotency
              };
            }
            return m[e] = {
              typeName: a.typeName,
              methods: r
            };
          },
          findExtensionFor(e, n) {
            var a;
            if (!t.messages.has(e)) return;
            let r = c.get(e);
            if (!r) {
              r = new Map(), c.set(e, r);
              for (const n of t.extensions.values()) n.extendee.typeName == e && r.set(n.number, n);
            }
            const o = null === (a = c.get(e)) || void 0 === a ? void 0 : a.get(n);
            return o ? this.findExtension(o.typeName) : void 0;
          },
          findExtension(e) {
            const n = l.get(e);
            if (n) return n;
            const a = t.extensions.get(e);
            if (!a) return;
            const s = k(a.extendee, this, a),
              i = ("proto3" == a.file.syntax ? r.proto3 : o.proto2).makeExtension(e, s, E(a, this));
            return l.set(e, i), i;
          }
        };
      };
    },
    355(e, n) {
      function t(...e) {
        const n = {},
          t = {},
          a = {},
          r = new Map(),
          o = new Map(),
          s = {
            findMessage: e => n[e],
            findEnum: e => t[e],
            findService: e => a[e],
            findExtensionFor(e, n) {
              var t, a;
              return null !== (a = null === (t = o.get(e)) || void 0 === t ? void 0 : t.get(n)) && void 0 !== a ? a : void 0;
            },
            findExtension(e) {
              var n;
              return null !== (n = r.get(e)) && void 0 !== n ? n : void 0;
            },
            add(e) {
              var s;
              if ("fields" in e) this.findMessage(e.typeName) || (n[e.typeName] = e, e.fields.list().forEach(i));else if ("methods" in e) {
                if (!this.findService(e.typeName)) {
                  a[e.typeName] = e;
                  for (const n of Object.values(e.methods)) this.add(n.I), this.add(n.O);
                }
              } else if ("extendee" in e) {
                if (!r.has(e.typeName)) {
                  r.set(e.typeName, e);
                  const n = e.extendee.typeName;
                  o.has(n) || o.set(n, new Map()), null === (s = o.get(n)) || void 0 === s || s.set(e.field.no, e), this.add(e.extendee), i(e.field);
                }
              } else t[e.typeName] = e;
            }
          };
        function i(e) {
          "message" == e.kind ? s.add(e.T) : "map" == e.kind && "message" == e.V.kind ? s.add(e.V.T) : "enum" == e.kind && s.add(e.T);
        }
        for (const n of e) s.add(n);
        return s;
      }
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.createMutableRegistry = n.createRegistry = void 0, n.createRegistry = function (...e) {
        const n = t(...e);
        return delete n.add, n;
      }, n.createMutableRegistry = t;
    },
    212(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.hasExtension = n.clearExtension = n.setExtension = n.getExtension = void 0;
      const a = t(401),
        r = t(409);
      function o(e, n) {
        const t = e.getType();
        return n.extendee.typeName === t.typeName && !!t.runtime.bin.listUnknownFields(e).find(e => e.no == n.field.no);
      }
      function s(e, n) {
        (0, a.assert)(e.extendee.typeName == n.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
      }
      n.getExtension = function (e, n, t) {
        s(n, e);
        const a = n.runtime.bin.makeReadOptions(t),
          o = (0, r.filterUnknownFields)(e.getType().runtime.bin.listUnknownFields(e), n.field),
          [i, l] = (0, r.createExtensionContainer)(n);
        for (const e of o) n.runtime.bin.readField(i, a.readerFactory(e.data), n.field, e.wireType, a);
        return l();
      }, n.setExtension = function (e, n, t, a) {
        s(n, e);
        const r = n.runtime.bin.makeReadOptions(a),
          i = n.runtime.bin.makeWriteOptions(a);
        if (o(e, n)) {
          const t = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != n.field.no);
          e.getType().runtime.bin.discardUnknownFields(e);
          for (const n of t) e.getType().runtime.bin.onUnknownField(e, n.no, n.wireType, n.data);
        }
        const l = i.writerFactory();
        let c = n.field;
        c.opt || c.repeated || "enum" != c.kind && "scalar" != c.kind || (c = Object.assign(Object.assign({}, n.field), {
          opt: !0
        })), n.runtime.bin.writeField(c, t, l, i);
        const m = r.readerFactory(l.finish());
        for (; m.pos < m.len;) {
          const [n, t] = m.tag(),
            a = m.skip(t, n);
          e.getType().runtime.bin.onUnknownField(e, n, t, a);
        }
      }, n.clearExtension = function (e, n) {
        if (s(n, e), o(e, n)) {
          const t = e.getType().runtime.bin,
            a = t.listUnknownFields(e).filter(e => e.no != n.field.no);
          t.discardUnknownFields(e);
          for (const n of a) t.onUnknownField(e, n.no, n.wireType, n.data);
        }
      }, n.hasExtension = o;
    }