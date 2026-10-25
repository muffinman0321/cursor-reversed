const Irr = class t extends P6t {
      constructor(t) {
        super(), W7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Irr.runtime = W7t, Irr.typeName = "google.protobuf.Empty", Irr.fields = W7t.util.newFieldList(() => []);
    const Trr = class t extends P6t {
      constructor(t) {
        super(), this.paths = [], W7t.util.initPartial(t, this);
      }
      toJson(t) {
        return this.paths.map(t => {
          if (t.match(/_[0-9]?_/g) || t.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + t + '" is irreversible');
          return function (t) {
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
          }(t);
        }).join(",");
      }
      fromJson(t, r) {
        if ("string" != typeof t) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + W7t.json.debug(t));
        if ("" === t) return this;
        return this.paths = t.split(",").map((function (t) {
          if (t.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
          const r = t.replace(/[A-Z]/g, t => "_" + t.toLowerCase());
          return "_" === r[0] ? r.substring(1) : r;
        })), this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Trr.runtime = W7t, Trr.typeName = "google.protobuf.FieldMask", Trr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    var xrr = (t => (t[t.NULL_VALUE = 0] = "NULL_VALUE", t))(xrr || {});
    W7t.util.setEnumType(xrr, "google.protobuf.NullValue", [{
      no: 0,
      name: "NULL_VALUE"
    }]);
    const Err = class t extends P6t {
      constructor(t) {
        super(), this.fields = {}, W7t.util.initPartial(t, this);
      }
      toJson(t) {
        const r = {};
        for (const [e, n] of Object.entries(this.fields)) r[e] = n.toJson(t);
        return r;
      }
      fromJson(t, r) {
        if ("object" != typeof t || null == t || Array.isArray(t)) throw new Error("cannot decode google.protobuf.Struct from JSON " + W7t.json.debug(t));
        for (const [r, e] of Object.entries(t)) this.fields[r] = Urr.fromJson(e);
        return this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Err.runtime = W7t, Err.typeName = "google.protobuf.Struct", Err.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "fields",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: Urr
      }
    }]);
    let Rrr = Err;
    const Crr = class t extends P6t {
      constructor(t) {
        super(), this.kind = {
          case: void 0
        }, W7t.util.initPartial(t, this);
      }
      toJson(t) {
        switch (this.kind.case) {
          case "nullValue":
            return null;
          case "numberValue":
            if (!Number.isFinite(this.kind.value)) throw new Error("google.protobuf.Value cannot be NaN or Infinity");
            return this.kind.value;
          case "boolValue":
          case "stringValue":
            return this.kind.value;
          case "structValue":
          case "listValue":
            return this.kind.value.toJson({
              ...t,
              emitDefaultValues: !0
            });
        }
        throw new Error("google.protobuf.Value must have a value");
      }
      fromJson(t, r) {
        switch (typeof t) {
          case "number":
            this.kind = {
              case: "numberValue",
              value: t
            };
            break;
          case "string":
            this.kind = {
              case: "stringValue",
              value: t
            };
            break;
          case "boolean":
            this.kind = {
              case: "boolValue",
              value: t
            };
            break;
          case "object":
            null === t ? this.kind = {
              case: "nullValue",
              value: 0
            } : Array.isArray(t) ? this.kind = {
              case: "listValue",
              value: Orr.fromJson(t)
            } : this.kind = {
              case: "structValue",
              value: Rrr.fromJson(t)
            };
            break;
          default:
            throw new Error("cannot decode google.protobuf.Value from JSON " + W7t.json.debug(t));
        }
        return this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Crr.runtime = W7t, Crr.typeName = "google.protobuf.Value", Crr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "null_value",
      kind: "enum",
      T: W7t.getEnumType(xrr),
      oneof: "kind"
    }, {
      no: 2,
      name: "number_value",
      kind: "scalar",
      T: 1,
      oneof: "kind"
    }, {
      no: 3,
      name: "string_value",
      kind: "scalar",
      T: 9,
      oneof: "kind"
    }, {
      no: 4,
      name: "bool_value",
      kind: "scalar",
      T: 8,
      oneof: "kind"
    }, {
      no: 5,
      name: "struct_value",
      kind: "message",
      T: Rrr,
      oneof: "kind"
    }, {
      no: 6,
      name: "list_value",
      kind: "message",
      T: Orr,
      oneof: "kind"
    }]);
    let Urr = Crr;
    const Arr = class t extends P6t {
      constructor(t) {
        super(), this.values = [], W7t.util.initPartial(t, this);
      }
      toJson(t) {
        return this.values.map(t => t.toJson());
      }
      fromJson(t, r) {
        if (!Array.isArray(t)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + W7t.json.debug(t));
        for (let r of t) this.values.push(Urr.fromJson(r));
        return this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Arr.runtime = W7t, Arr.typeName = "google.protobuf.ListValue", Arr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "values",
      kind: "message",
      T: Urr,
      repeated: !0
    }]);
    let Orr = Arr;
    const Nrr = class t extends P6t {
      constructor(t) {
        super(), this.value = 0, W7t.util.initPartial(t, this);
      }
      toJson(t) {
        return W7t.json.writeScalar($6t.DOUBLE, this.value, !0);
      }
      fromJson(t, r) {
        try {
          this.value = W7t.json.readScalar($6t.DOUBLE, t);
        } catch (t) {
          let r = 'cannot decode message google.protobuf.DoubleValue from JSON"';
          throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
        }
        return this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Nrr.runtime = W7t, Nrr.typeName = "google.protobuf.DoubleValue", Nrr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 1
    }]), Nrr.fieldWrapper = {
      wrapField: t => new Nrr({
        value: t
      }),
      unwrapField: t => t.value
    };
    const Mrr = class t extends P6t {
      constructor(t) {
        super(), this.value = 0, W7t.util.initPartial(t, this);
      }
      toJson(t) {
        return W7t.json.writeScalar($6t.FLOAT, this.value, !0);
      }
      fromJson(t, r) {
        try {
          this.value = W7t.json.readScalar($6t.FLOAT, t);
        } catch (t) {
          let r = 'cannot decode message google.protobuf.FloatValue from JSON"';
          throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
        }
        return this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Mrr.runtime = W7t, Mrr.typeName = "google.protobuf.FloatValue", Mrr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 2
    }]), Mrr.fieldWrapper = {
      wrapField: t => new Mrr({
        value: t
      }),
      unwrapField: t => t.value
    };
    const $rr = class t extends P6t {
      constructor(t) {
        super(), this.value = M6t.zero, W7t.util.initPartial(t, this);
      }
      toJson(t) {
        return W7t.json.writeScalar($6t.INT64, this.value, !0);
      }
      fromJson(t, r) {
        try {
          this.value = W7t.json.readScalar($6t.INT64, t);
        } catch (t) {
          let r = 'cannot decode message google.protobuf.Int64Value from JSON"';
          throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
        }
        return this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    $rr.runtime = W7t, $rr.typeName = "google.protobuf.Int64Value", $rr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 3
    }]), $rr.fieldWrapper = {
      wrapField: t => new $rr({
        value: t
      }),
      unwrapField: t => t.value
    };
    const Drr = class t extends P6t {
      constructor(t) {
        super(), this.value = M6t.zero, W7t.util.initPartial(t, this);
      }
      toJson(t) {
        return W7t.json.writeScalar($6t.UINT64, this.value, !0);
      }
      fromJson(t, r) {
        try {
          this.value = W7t.json.readScalar($6t.UINT64, t);
        } catch (t) {
          let r = 'cannot decode message google.protobuf.UInt64Value from JSON"';
          throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
        }
        return this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Drr.runtime = W7t, Drr.typeName = "google.protobuf.UInt64Value", Drr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 4
    }]), Drr.fieldWrapper = {
      wrapField: t => new Drr({
        value: t
      }),
      unwrapField: t => t.value
    };
    const Frr = class t extends P6t {
      constructor(t) {
        super(), this.value = 0, W7t.util.initPartial(t, this);
      }
      toJson(t) {
        return W7t.json.writeScalar($6t.INT32, this.value, !0);
      }
      fromJson(t, r) {
        try {
          this.value = W7t.json.readScalar($6t.INT32, t);
        } catch (t) {
          let r = 'cannot decode message google.protobuf.Int32Value from JSON"';
          throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
        }
        return this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Frr.runtime = W7t, Frr.typeName = "google.protobuf.Int32Value", Frr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 5
    }]), Frr.fieldWrapper = {
      wrapField: t => new Frr({
        value: t
      }),
      unwrapField: t => t.value
    };
    const Lrr = class t extends P6t {
      constructor(t) {
        super(), this.value = 0, W7t.util.initPartial(t, this);
      }
      toJson(t) {
        return W7t.json.writeScalar($6t.UINT32, this.value, !0);
      }
      fromJson(t, r) {
        try {
          this.value = W7t.json.readScalar($6t.UINT32, t);
        } catch (t) {
          let r = 'cannot decode message google.protobuf.UInt32Value from JSON"';
          throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
        }
        return this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Lrr.runtime = W7t, Lrr.typeName = "google.protobuf.UInt32Value", Lrr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 13
    }]), Lrr.fieldWrapper = {
      wrapField: t => new Lrr({
        value: t
      }),
      unwrapField: t => t.value
    };
    const Grr = class t extends P6t {
      constructor(t) {
        super(), this.value = !1, W7t.util.initPartial(t, this);
      }
      toJson(t) {
        return W7t.json.writeScalar($6t.BOOL, this.value, !0);
      }
      fromJson(t, r) {
        try {
          this.value = W7t.json.readScalar($6t.BOOL, t);
        } catch (t) {
          let r = 'cannot decode message google.protobuf.BoolValue from JSON"';
          throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
        }
        return this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Grr.runtime = W7t, Grr.typeName = "google.protobuf.BoolValue", Grr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 8
    }]), Grr.fieldWrapper = {
      wrapField: t => new Grr({
        value: t
      }),
      unwrapField: t => t.value
    };
    const zrr = class t extends P6t {
      constructor(t) {
        super(), this.value = "", W7t.util.initPartial(t, this);
      }
      toJson(t) {
        return W7t.json.writeScalar($6t.STRING, this.value, !0);
      }
      fromJson(t, r) {
        try {
          this.value = W7t.json.readScalar($6t.STRING, t);
        } catch (t) {
          let r = 'cannot decode message google.protobuf.StringValue from JSON"';
          throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
        }
        return this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    zrr.runtime = W7t, zrr.typeName = "google.protobuf.StringValue", zrr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9
    }]), zrr.fieldWrapper = {
      wrapField: t => new zrr({
        value: t
      }),
      unwrapField: t => t.value
    };
    const Krr = class t extends P6t {
      constructor(t) {
        super(), this.value = new Uint8Array(0), W7t.util.initPartial(t, this);
      }
      toJson(t) {
        return W7t.json.writeScalar($6t.BYTES, this.value, !0);
      }
      fromJson(t, r) {
        try {
          this.value = W7t.json.readScalar($6t.BYTES, t);
        } catch (t) {
          let r = 'cannot decode message google.protobuf.BytesValue from JSON"';
          throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
        }
        return this;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Krr.runtime = W7t, Krr.typeName = "google.protobuf.BytesValue", Krr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 12
    }]), Krr.fieldWrapper = {
      wrapField: t => new Krr({
        value: t
      }),
      unwrapField: t => t.value
    };
    B6t(xrr);
    const jrr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    jrr.runtime = Q7t, jrr.typeName = "google.protobuf.compiler.Version", jrr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "major",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "minor",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "patch",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "suffix",
      kind: "scalar",
      T: 9,
      opt: !0
    }]);
    let Vrr = jrr;
    const Hrr = class t extends P6t {
      constructor(t) {
        super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Hrr.runtime = Q7t, Hrr.typeName = "google.protobuf.compiler.CodeGeneratorRequest", Hrr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "file_to_generate",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "parameter",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 15,
      name: "proto_file",
      kind: "message",
      T: ttr,
      repeated: !0
    }, {
      no: 17,
      name: "source_file_descriptors",
      kind: "message",
      T: ttr,
      repeated: !0
    }, {
      no: 3,
      name: "compiler_version",
      kind: "message",
      T: Vrr,
      opt: !0
    }]);
    const Wrr = class t extends P6t {
      constructor(t) {
        super(), this.file = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Wrr.runtime = Q7t, Wrr.typeName = "google.protobuf.compiler.CodeGeneratorResponse", Wrr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "supported_features",
      kind: "scalar",
      T: 4,
      opt: !0
    }, {
      no: 3,
      name: "minimum_edition",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "maximum_edition",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 15,
      name: "file",
      kind: "message",
      T: Xrr,
      repeated: !0
    }]);
    var Qrr = (t => (t[t.NONE = 0] = "NONE", t[t.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", t[t.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", t))(Qrr || {});
    Q7t.util.setEnumType(Qrr, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
      no: 0,
      name: "FEATURE_NONE"
    }, {
      no: 1,
      name: "FEATURE_PROTO3_OPTIONAL"
    }, {
      no: 2,
      name: "FEATURE_SUPPORTS_EDITIONS"
    }]);
    const Yrr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Yrr.runtime = Q7t, Yrr.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", Yrr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "insertion_point",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 15,
      name: "content",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 16,
      name: "generated_code_info",
      kind: "message",
      T: Jrr,
      opt: !0
    }]);
    let Xrr = Yrr;
    const Zrr = class t extends P6t {
      constructor(t) {
        super(), this.fileName = "", W7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    Zrr.runtime = W7t, Zrr.typeName = "google.protobuf.SourceContext", Zrr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9
    }]);
    let ter = Zrr;
    var rer = (t => (t[t.PROTO2 = 0] = "PROTO2", t[t.PROTO3 = 1] = "PROTO3", t[t.EDITIONS = 2] = "EDITIONS", t))(rer || {});
    W7t.util.setEnumType(rer, "google.protobuf.Syntax", [{
      no: 0,
      name: "SYNTAX_PROTO2"
    }, {
      no: 1,
      name: "SYNTAX_PROTO3"
    }, {
      no: 2,
      name: "SYNTAX_EDITIONS"
    }]);
    const eer = class t extends P6t {
      constructor(t) {
        super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", W7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    eer.runtime = W7t, eer.typeName = "google.protobuf.Type", eer.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "fields",
      kind: "message",
      T: ser,
      repeated: !0
    }, {
      no: 3,
      name: "oneofs",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "options",
      kind: "message",
      T: mer,
      repeated: !0
    }, {
      no: 5,
      name: "source_context",
      kind: "message",
      T: ter
    }, {
      no: 6,
      name: "syntax",
      kind: "enum",
      T: W7t.getEnumType(rer)
    }, {
      no: 7,
      name: "edition",
      kind: "scalar",
      T: 9
    }]);
    const ner = class t extends P6t {
      constructor(t) {
        super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", W7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    ner.runtime = W7t, ner.typeName = "google.protobuf.Field", ner.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "kind",
      kind: "enum",
      T: W7t.getEnumType(ier)
    }, {
      no: 2,
      name: "cardinality",
      kind: "enum",
      T: W7t.getEnumType(oer)
    }, {
      no: 3,
      name: "number",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "type_url",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "oneof_index",
      kind: "scalar",
      T: 5
    }, {
      no: 8,
      name: "packed",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "options",
      kind: "message",
      T: mer,
      repeated: !0
    }, {
      no: 10,
      name: "json_name",
      kind: "scalar",
      T: 9
    }, {
      no: 11,
      name: "default_value",
      kind: "scalar",
      T: 9
    }]);
    let ser = ner;
    var ier = (t => (t[t.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", t[t.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", t[t.TYPE_FLOAT = 2] = "TYPE_FLOAT", t[t.TYPE_INT64 = 3] = "TYPE_INT64", t[t.TYPE_UINT64 = 4] = "TYPE_UINT64", t[t.TYPE_INT32 = 5] = "TYPE_INT32", t[t.TYPE_FIXED64 = 6] = "TYPE_FIXED64", t[t.TYPE_FIXED32 = 7] = "TYPE_FIXED32", t[t.TYPE_BOOL = 8] = "TYPE_BOOL", t[t.TYPE_STRING = 9] = "TYPE_STRING", t[t.TYPE_GROUP = 10] = "TYPE_GROUP", t[t.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", t[t.TYPE_BYTES = 12] = "TYPE_BYTES", t[t.TYPE_UINT32 = 13] = "TYPE_UINT32", t[t.TYPE_ENUM = 14] = "TYPE_ENUM", t[t.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", t[t.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", t[t.TYPE_SINT32 = 17] = "TYPE_SINT32", t[t.TYPE_SINT64 = 18] = "TYPE_SINT64", t))(ier || {});
    W7t.util.setEnumType(ier, "google.protobuf.Field.Kind", [{
      no: 0,
      name: "TYPE_UNKNOWN"
    }, {
      no: 1,
      name: "TYPE_DOUBLE"
    }, {
      no: 2,
      name: "TYPE_FLOAT"
    }, {
      no: 3,
      name: "TYPE_INT64"
    }, {
      no: 4,
      name: "TYPE_UINT64"
    }, {
      no: 5,
      name: "TYPE_INT32"
    }, {
      no: 6,
      name: "TYPE_FIXED64"
    }, {
      no: 7,
      name: "TYPE_FIXED32"
    }, {
      no: 8,
      name: "TYPE_BOOL"
    }, {
      no: 9,
      name: "TYPE_STRING"
    }, {
      no: 10,
      name: "TYPE_GROUP"
    }, {
      no: 11,
      name: "TYPE_MESSAGE"
    }, {
      no: 12,
      name: "TYPE_BYTES"
    }, {
      no: 13,
      name: "TYPE_UINT32"
    }, {
      no: 14,
      name: "TYPE_ENUM"
    }, {
      no: 15,
      name: "TYPE_SFIXED32"
    }, {
      no: 16,
      name: "TYPE_SFIXED64"
    }, {
      no: 17,
      name: "TYPE_SINT32"
    }, {
      no: 18,
      name: "TYPE_SINT64"
    }]);
    var oer = (t => (t[t.UNKNOWN = 0] = "UNKNOWN", t[t.OPTIONAL = 1] = "OPTIONAL", t[t.REQUIRED = 2] = "REQUIRED", t[t.REPEATED = 3] = "REPEATED", t))(oer || {});
    W7t.util.setEnumType(oer, "google.protobuf.Field.Cardinality", [{
      no: 0,
      name: "CARDINALITY_UNKNOWN"
    }, {
      no: 1,
      name: "CARDINALITY_OPTIONAL"
    }, {
      no: 2,
      name: "CARDINALITY_REQUIRED"
    }, {
      no: 3,
      name: "CARDINALITY_REPEATED"
    }]);
    const aer = class t extends P6t {
      constructor(t) {
        super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", W7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    aer.runtime = W7t, aer.typeName = "google.protobuf.Enum", aer.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "enumvalue",
      kind: "message",
      T: cer,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: mer,
      repeated: !0
    }, {
      no: 4,
      name: "source_context",
      kind: "message",
      T: ter
    }, {
      no: 5,
      name: "syntax",
      kind: "enum",
      T: W7t.getEnumType(rer)
    }, {
      no: 6,
      name: "edition",
      kind: "scalar",
      T: 9
    }]);
    const uer = class t extends P6t {
      constructor(t) {
        super(), this.name = "", this.number = 0, this.options = [], W7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    uer.runtime = W7t, uer.typeName = "google.protobuf.EnumValue", uer.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: mer,
      repeated: !0
    }]);
    let cer = uer;
    const ler = class t extends P6t {
      constructor(t) {
        super(), this.name = "", W7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    ler.runtime = W7t, ler.typeName = "google.protobuf.Option", ler.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "message",
      T: Prr
    }]);
    let mer = ler;
    const der = class t extends P6t {
      constructor(t) {
        super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = rer.PROTO2, W7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    der.runtime = W7t, der.typeName = "google.protobuf.Api", der.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "methods",
      kind: "message",
      T: per,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: mer,
      repeated: !0
    }, {
      no: 4,
      name: "version",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "source_context",
      kind: "message",
      T: ter
    }, {
      no: 6,
      name: "mixins",
      kind: "message",
      T: ger,
      repeated: !0
    }, {
      no: 7,
      name: "syntax",
      kind: "enum",
      T: W7t.getEnumType(rer)
    }]);
    const fer = class t extends P6t {
      constructor(t) {
        super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = rer.PROTO2, W7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    fer.runtime = W7t, fer.typeName = "google.protobuf.Method", fer.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "request_type_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "request_streaming",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "response_type_url",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "response_streaming",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "options",
      kind: "message",
      T: mer,
      repeated: !0
    }, {
      no: 7,
      name: "syntax",
      kind: "enum",
      T: W7t.getEnumType(rer)
    }]);
    let per = fer;
    const her = class t extends P6t {
      constructor(t) {
        super(), this.name = "", this.root = "", W7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    her.runtime = W7t, her.typeName = "google.protobuf.Mixin", her.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "root",
      kind: "scalar",
      T: 9
    }]);
    let ger = her;