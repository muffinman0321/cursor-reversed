var init_wrappers_pb = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/wrappers_pb.js"() {
    init_message();
    init_proto3();
    init_scalar();
    init_proto_int64();
    DoubleValue = class _DoubleValue extends Message {
      constructor(data) {
        super();
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.DOUBLE, this.value, true);
      }
      fromJson(json2, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.DOUBLE, json2);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.DoubleValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _DoubleValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DoubleValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DoubleValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoubleValue, a, b2);
      }
    };
    DoubleValue.runtime = proto3;
    DoubleValue.typeName = "google.protobuf.DoubleValue";
    DoubleValue.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 1
    }]);
    DoubleValue.fieldWrapper = {
      wrapField(value) {
        return new DoubleValue({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    FloatValue = class _FloatValue extends Message {
      constructor(data) {
        super();
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.FLOAT, this.value, true);
      }
      fromJson(json2, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.FLOAT, json2);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.FloatValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _FloatValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FloatValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FloatValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FloatValue, a, b2);
      }
    };
    FloatValue.runtime = proto3;
    FloatValue.typeName = "google.protobuf.FloatValue";
    FloatValue.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 2
    }]);
    FloatValue.fieldWrapper = {
      wrapField(value) {
        return new FloatValue({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    Int64Value = class _Int64Value extends Message {
      constructor(data) {
        super();
        this.value = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.INT64, this.value, true);
      }
      fromJson(json2, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.INT64, json2);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.Int64Value from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _Int64Value().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Int64Value().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Int64Value().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Int64Value, a, b2);
      }
    };
    Int64Value.runtime = proto3;
    Int64Value.typeName = "google.protobuf.Int64Value";
    Int64Value.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 3
    }]);
    Int64Value.fieldWrapper = {
      wrapField(value) {
        return new Int64Value({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    UInt64Value = class _UInt64Value extends Message {
      constructor(data) {
        super();
        this.value = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.UINT64, this.value, true);
      }
      fromJson(json2, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.UINT64, json2);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.UInt64Value from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _UInt64Value().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UInt64Value().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UInt64Value().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UInt64Value, a, b2);
      }
    };
    UInt64Value.runtime = proto3;
    UInt64Value.typeName = "google.protobuf.UInt64Value";
    UInt64Value.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 4
    }]);
    UInt64Value.fieldWrapper = {
      wrapField(value) {
        return new UInt64Value({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    Int32Value = class _Int32Value extends Message {
      constructor(data) {
        super();
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.INT32, this.value, true);
      }
      fromJson(json2, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.INT32, json2);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.Int32Value from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _Int32Value().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Int32Value().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Int32Value().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Int32Value, a, b2);
      }
    };
    Int32Value.runtime = proto3;
    Int32Value.typeName = "google.protobuf.Int32Value";
    Int32Value.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 5
    }]);
    Int32Value.fieldWrapper = {
      wrapField(value) {
        return new Int32Value({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    UInt32Value = class _UInt32Value extends Message {
      constructor(data) {
        super();
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.UINT32, this.value, true);
      }
      fromJson(json2, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.UINT32, json2);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.UInt32Value from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _UInt32Value().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UInt32Value().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UInt32Value().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UInt32Value, a, b2);
      }
    };
    UInt32Value.runtime = proto3;
    UInt32Value.typeName = "google.protobuf.UInt32Value";
    UInt32Value.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 13
    }]);
    UInt32Value.fieldWrapper = {
      wrapField(value) {
        return new UInt32Value({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    BoolValue = class _BoolValue extends Message {
      constructor(data) {
        super();
        this.value = false;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.BOOL, this.value, true);
      }
      fromJson(json2, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.BOOL, json2);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.BoolValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _BoolValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BoolValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BoolValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BoolValue, a, b2);
      }
    };
    BoolValue.runtime = proto3;
    BoolValue.typeName = "google.protobuf.BoolValue";
    BoolValue.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 8
    }]);
    BoolValue.fieldWrapper = {
      wrapField(value) {
        return new BoolValue({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    StringValue = class _StringValue extends Message {
      constructor(data) {
        super();
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.STRING, this.value, true);
      }
      fromJson(json2, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.STRING, json2);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.StringValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _StringValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StringValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StringValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StringValue, a, b2);
      }
    };
    StringValue.runtime = proto3;
    StringValue.typeName = "google.protobuf.StringValue";
    StringValue.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9
    }]);
    StringValue.fieldWrapper = {
      wrapField(value) {
        return new StringValue({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    BytesValue = class _BytesValue extends Message {
      constructor(data) {
        super();
        this.value = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.BYTES, this.value, true);
      }
      fromJson(json2, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.BYTES, json2);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.BytesValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _BytesValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BytesValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BytesValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BytesValue, a, b2);
      }
    };
    BytesValue.runtime = proto3;
    BytesValue.typeName = "google.protobuf.BytesValue";
    BytesValue.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 12
    }]);
    BytesValue.fieldWrapper = {
      wrapField(value) {
        return new BytesValue({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
  }
});
var Version, CodeGeneratorRequest, CodeGeneratorResponse, CodeGeneratorResponse_Feature, CodeGeneratorResponse_File;
var init_plugin_pb = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/compiler/plugin_pb.js"() {
    init_message();
    init_proto2();
    init_descriptor_pb();
    Version = class _Version extends Message {
      constructor(data) {
        super();
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Version().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Version().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Version().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_Version, a, b2);
      }
    };
    Version.runtime = proto2;
    Version.typeName = "google.protobuf.compiler.Version";
    Version.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "major",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 2,
      name: "minor",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 3,
      name: "patch",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "suffix",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    CodeGeneratorRequest = class _CodeGeneratorRequest extends Message {
      constructor(data) {
        super();
        this.fileToGenerate = [];
        this.protoFile = [];
        this.sourceFileDescriptors = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeGeneratorRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeGeneratorRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeGeneratorRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_CodeGeneratorRequest, a, b2);
      }
    };
    CodeGeneratorRequest.runtime = proto2;
    CodeGeneratorRequest.typeName = "google.protobuf.compiler.CodeGeneratorRequest";
    CodeGeneratorRequest.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "file_to_generate",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "parameter",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 15,
      name: "proto_file",
      kind: "message",
      T: FileDescriptorProto,
      repeated: true
    }, {
      no: 17,
      name: "source_file_descriptors",
      kind: "message",
      T: FileDescriptorProto,
      repeated: true
    }, {
      no: 3,
      name: "compiler_version",
      kind: "message",
      T: Version,
      opt: true
    }]);
    CodeGeneratorResponse = class _CodeGeneratorResponse extends Message {
      constructor(data) {
        super();
        this.file = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeGeneratorResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeGeneratorResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeGeneratorResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_CodeGeneratorResponse, a, b2);
      }
    };
    CodeGeneratorResponse.runtime = proto2;
    CodeGeneratorResponse.typeName = "google.protobuf.compiler.CodeGeneratorResponse";
    CodeGeneratorResponse.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "supported_features",
      kind: "scalar",
      T: 4,
      opt: true
    }, {
      no: 3,
      name: "minimum_edition",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "maximum_edition",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 15,
      name: "file",
      kind: "message",
      T: CodeGeneratorResponse_File,
      repeated: true
    }]);
    (function (CodeGeneratorResponse_Feature2) {
      CodeGeneratorResponse_Feature2[CodeGeneratorResponse_Feature2["NONE"] = 0] = "NONE";
      CodeGeneratorResponse_Feature2[CodeGeneratorResponse_Feature2["PROTO3_OPTIONAL"] = 1] = "PROTO3_OPTIONAL";
      CodeGeneratorResponse_Feature2[CodeGeneratorResponse_Feature2["SUPPORTS_EDITIONS"] = 2] = "SUPPORTS_EDITIONS";
    })(CodeGeneratorResponse_Feature || (CodeGeneratorResponse_Feature = {}));
    proto2.util.setEnumType(CodeGeneratorResponse_Feature, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
      no: 0,
      name: "FEATURE_NONE"
    }, {
      no: 1,
      name: "FEATURE_PROTO3_OPTIONAL"
    }, {
      no: 2,
      name: "FEATURE_SUPPORTS_EDITIONS"
    }]);
    CodeGeneratorResponse_File = class _CodeGeneratorResponse_File extends Message {
      constructor(data) {
        super();
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeGeneratorResponse_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeGeneratorResponse_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeGeneratorResponse_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_CodeGeneratorResponse_File, a, b2);
      }
    };
    CodeGeneratorResponse_File.runtime = proto2;
    CodeGeneratorResponse_File.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File";
    CodeGeneratorResponse_File.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "insertion_point",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 15,
      name: "content",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 16,
      name: "generated_code_info",
      kind: "message",
      T: GeneratedCodeInfo,
      opt: true
    }]);
  }
});
var SourceContext;
var init_source_context_pb = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/source_context_pb.js"() {
    init_message();
    init_proto3();
    SourceContext = class _SourceContext extends Message {
      constructor(data) {
        super();
        this.fileName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SourceContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SourceContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SourceContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SourceContext, a, b2);
      }
    };
    SourceContext.runtime = proto3;
    SourceContext.typeName = "google.protobuf.SourceContext";
    SourceContext.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9
    }]);
  }
});
var Syntax, Type, Field, Field_Kind, Field_Cardinality, Enum, EnumValue, Option;
var init_type_pb = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/type_pb.js"() {
    init_proto3();
    init_message();
    init_source_context_pb();
    init_any_pb();
    (function (Syntax2) {
      Syntax2[Syntax2["PROTO2"] = 0] = "PROTO2";
      Syntax2[Syntax2["PROTO3"] = 1] = "PROTO3";
      Syntax2[Syntax2["EDITIONS"] = 2] = "EDITIONS";
    })(Syntax || (Syntax = {}));
    proto3.util.setEnumType(Syntax, "google.protobuf.Syntax", [{
      no: 0,
      name: "SYNTAX_PROTO2"
    }, {
      no: 1,
      name: "SYNTAX_PROTO3"
    }, {
      no: 2,
      name: "SYNTAX_EDITIONS"
    }]);
    Type = class _Type extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.fields = [];
        this.oneofs = [];
        this.options = [];
        this.syntax = Syntax.PROTO2;
        this.edition = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Type().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Type().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Type().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Type, a, b2);
      }
    };
    Type.runtime = proto3;
    Type.typeName = "google.protobuf.Type";
    Type.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "fields",
      kind: "message",
      T: Field,
      repeated: true
    }, {
      no: 3,
      name: "oneofs",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 4,
      name: "options",
      kind: "message",
      T: Option,
      repeated: true
    }, {
      no: 5,
      name: "source_context",
      kind: "message",
      T: SourceContext
    }, {
      no: 6,
      name: "syntax",
      kind: "enum",
      T: proto3.getEnumType(Syntax)
    }, {
      no: 7,
      name: "edition",
      kind: "scalar",
      T: 9
    }]);
    Field = class _Field extends Message {
      constructor(data) {
        super();
        this.kind = Field_Kind.TYPE_UNKNOWN;
        this.cardinality = Field_Cardinality.UNKNOWN;
        this.number = 0;
        this.name = "";
        this.typeUrl = "";
        this.oneofIndex = 0;
        this.packed = false;
        this.options = [];
        this.jsonName = "";
        this.defaultValue = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Field().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Field().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Field().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Field, a, b2);
      }
    };
    Field.runtime = proto3;
    Field.typeName = "google.protobuf.Field";
    Field.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "kind",
      kind: "enum",
      T: proto3.getEnumType(Field_Kind)
    }, {
      no: 2,
      name: "cardinality",
      kind: "enum",
      T: proto3.getEnumType(Field_Cardinality)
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
      T: Option,
      repeated: true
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
    (function (Field_Kind2) {
      Field_Kind2[Field_Kind2["TYPE_UNKNOWN"] = 0] = "TYPE_UNKNOWN";
      Field_Kind2[Field_Kind2["TYPE_DOUBLE"] = 1] = "TYPE_DOUBLE";
      Field_Kind2[Field_Kind2["TYPE_FLOAT"] = 2] = "TYPE_FLOAT";
      Field_Kind2[Field_Kind2["TYPE_INT64"] = 3] = "TYPE_INT64";
      Field_Kind2[Field_Kind2["TYPE_UINT64"] = 4] = "TYPE_UINT64";
      Field_Kind2[Field_Kind2["TYPE_INT32"] = 5] = "TYPE_INT32";
      Field_Kind2[Field_Kind2["TYPE_FIXED64"] = 6] = "TYPE_FIXED64";
      Field_Kind2[Field_Kind2["TYPE_FIXED32"] = 7] = "TYPE_FIXED32";
      Field_Kind2[Field_Kind2["TYPE_BOOL"] = 8] = "TYPE_BOOL";
      Field_Kind2[Field_Kind2["TYPE_STRING"] = 9] = "TYPE_STRING";
      Field_Kind2[Field_Kind2["TYPE_GROUP"] = 10] = "TYPE_GROUP";
      Field_Kind2[Field_Kind2["TYPE_MESSAGE"] = 11] = "TYPE_MESSAGE";
      Field_Kind2[Field_Kind2["TYPE_BYTES"] = 12] = "TYPE_BYTES";
      Field_Kind2[Field_Kind2["TYPE_UINT32"] = 13] = "TYPE_UINT32";
      Field_Kind2[Field_Kind2["TYPE_ENUM"] = 14] = "TYPE_ENUM";
      Field_Kind2[Field_Kind2["TYPE_SFIXED32"] = 15] = "TYPE_SFIXED32";
      Field_Kind2[Field_Kind2["TYPE_SFIXED64"] = 16] = "TYPE_SFIXED64";
      Field_Kind2[Field_Kind2["TYPE_SINT32"] = 17] = "TYPE_SINT32";
      Field_Kind2[Field_Kind2["TYPE_SINT64"] = 18] = "TYPE_SINT64";
    })(Field_Kind || (Field_Kind = {}));
    proto3.util.setEnumType(Field_Kind, "google.protobuf.Field.Kind", [{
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
    (function (Field_Cardinality2) {
      Field_Cardinality2[Field_Cardinality2["UNKNOWN"] = 0] = "UNKNOWN";
      Field_Cardinality2[Field_Cardinality2["OPTIONAL"] = 1] = "OPTIONAL";
      Field_Cardinality2[Field_Cardinality2["REQUIRED"] = 2] = "REQUIRED";
      Field_Cardinality2[Field_Cardinality2["REPEATED"] = 3] = "REPEATED";
    })(Field_Cardinality || (Field_Cardinality = {}));
    proto3.util.setEnumType(Field_Cardinality, "google.protobuf.Field.Cardinality", [{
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
    Enum = class _Enum extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.enumvalue = [];
        this.options = [];
        this.syntax = Syntax.PROTO2;
        this.edition = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Enum().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Enum().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Enum().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Enum, a, b2);
      }
    };
    Enum.runtime = proto3;
    Enum.typeName = "google.protobuf.Enum";
    Enum.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "enumvalue",
      kind: "message",
      T: EnumValue,
      repeated: true
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: Option,
      repeated: true
    }, {
      no: 4,
      name: "source_context",
      kind: "message",
      T: SourceContext
    }, {
      no: 5,
      name: "syntax",
      kind: "enum",
      T: proto3.getEnumType(Syntax)
    }, {
      no: 6,
      name: "edition",
      kind: "scalar",
      T: 9
    }]);
    EnumValue = class _EnumValue extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.number = 0;
        this.options = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnumValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnumValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnumValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnumValue, a, b2);
      }
    };
    EnumValue.runtime = proto3;
    EnumValue.typeName = "google.protobuf.EnumValue";
    EnumValue.fields = proto3.util.newFieldList(() => [{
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
      T: Option,
      repeated: true
    }]);
    Option = class _Option extends Message {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Option().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Option().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Option().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Option, a, b2);
      }
    };
    Option.runtime = proto3;
    Option.typeName = "google.protobuf.Option";
    Option.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "message",
      T: Any
    }]);
  }
});
var Api, Method, Mixin;