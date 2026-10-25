const $r = class e extends qn {
    constructor(e) {
      super(), this.typeUrl = "", this.value = new Uint8Array(0), pa.util.initPartial(e, this);
    }
    toJson(e) {
      if ("" === this.typeUrl) return {};
      const n = this.typeUrlToName(this.typeUrl),
        t = e?.typeRegistry?.findMessage(n);
      if (!t) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
      let a = t.fromBinary(this.value).toJson(e);
      return (n.startsWith("google.protobuf.") || null === a || Array.isArray(a) || "object" != typeof a) && (a = {
        value: a
      }), a["@type"] = this.typeUrl, a;
    }
    fromJson(e, n) {
      if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
      if (0 == Object.keys(e).length) return this;
      const t = e["@type"];
      if ("string" != typeof t || "" == t) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
      const a = this.typeUrlToName(t),
        r = n?.typeRegistry?.findMessage(a);
      if (!r) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${t} is not in the type registry`);
      let o;
      if (a.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) o = r.fromJson(e.value, n);else {
        const t = Object.assign({}, e);
        delete t["@type"], o = r.fromJson(t, n);
      }
      return this.packFrom(o), this;
    }
    packFrom(e) {
      this.value = e.toBinary(), this.typeUrl = this.typeNameToUrl(e.getType().typeName);
    }
    unpackTo(e) {
      return !!this.is(e.getType()) && (e.fromBinary(this.value), !0);
    }
    unpack(e) {
      if ("" === this.typeUrl) return;
      const n = e.findMessage(this.typeUrlToName(this.typeUrl));
      return n ? n.fromBinary(this.value) : void 0;
    }
    is(e) {
      if ("" === this.typeUrl) return !1;
      const n = this.typeUrlToName(this.typeUrl);
      let t = "";
      return t = "string" == typeof e ? e : e.typeName, n === t;
    }
    typeNameToUrl(e) {
      return `type.googleapis.com/${e}`;
    }
    typeUrlToName(e) {
      if (!e.length) throw new Error(`invalid type url: ${e}`);
      const n = e.lastIndexOf("/"),
        t = n >= 0 ? e.substring(n + 1) : e;
      if (!t.length) throw new Error(`invalid type url: ${e}`);
      return t;
    }
    static pack(n) {
      const t = new e();
      return t.packFrom(n), t;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  $r.runtime = pa, $r.typeName = "google.protobuf.Any", $r.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "type_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 12
  }]);
  let Wr = $r;
  const Xr = class e extends qn {
    constructor(e) {
      super(), pa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  Xr.runtime = pa, Xr.typeName = "google.protobuf.Empty", Xr.fields = pa.util.newFieldList(() => []);
  const Kr = class e extends qn {
    constructor(e) {
      super(), this.paths = [], pa.util.initPartial(e, this);
    }
    toJson(e) {
      return this.paths.map(e => {
        if (e.match(/_[0-9]?_/g) || e.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + e + '" is irreversible');
        return function (e) {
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
        }(e);
      }).join(",");
    }
    fromJson(e, n) {
      if ("string" != typeof e) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + pa.json.debug(e));
      if ("" === e) return this;
      return this.paths = e.split(",").map((function (e) {
        if (e.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
        const n = e.replace(/[A-Z]/g, e => "_" + e.toLowerCase());
        return "_" === n[0] ? n.substring(1) : n;
      })), this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  Kr.runtime = pa, Kr.typeName = "google.protobuf.FieldMask", Kr.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  var Hr = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(Hr || {});
  pa.util.setEnumType(Hr, "google.protobuf.NullValue", [{
    no: 0,
    name: "NULL_VALUE"
  }]);
  const zr = class e extends qn {
    constructor(e) {
      super(), this.fields = {}, pa.util.initPartial(e, this);
    }
    toJson(e) {
      const n = {};
      for (const [t, a] of Object.entries(this.fields)) n[t] = a.toJson(e);
      return n;
    }
    fromJson(e, n) {
      if ("object" != typeof e || null == e || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + pa.json.debug(e));
      for (const [n, t] of Object.entries(e)) this.fields[n] = eo.fromJson(t);
      return this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  zr.runtime = pa, zr.typeName = "google.protobuf.Struct", zr.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "fields",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: eo
    }
  }]);
  let Qr = zr;
  const Zr = class e extends qn {
    constructor(e) {
      super(), this.kind = {
        case: void 0
      }, pa.util.initPartial(e, this);
    }
    toJson(e) {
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
            ...e,
            emitDefaultValues: !0
          });
      }
      throw new Error("google.protobuf.Value must have a value");
    }
    fromJson(e, n) {
      switch (typeof e) {
        case "number":
          this.kind = {
            case: "numberValue",
            value: e
          };
          break;
        case "string":
          this.kind = {
            case: "stringValue",
            value: e
          };
          break;
        case "boolean":
          this.kind = {
            case: "boolValue",
            value: e
          };
          break;
        case "object":
          null === e ? this.kind = {
            case: "nullValue",
            value: 0
          } : Array.isArray(e) ? this.kind = {
            case: "listValue",
            value: to.fromJson(e)
          } : this.kind = {
            case: "structValue",
            value: Qr.fromJson(e)
          };
          break;
        default:
          throw new Error("cannot decode google.protobuf.Value from JSON " + pa.json.debug(e));
      }
      return this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  Zr.runtime = pa, Zr.typeName = "google.protobuf.Value", Zr.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "null_value",
    kind: "enum",
    T: pa.getEnumType(Hr),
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
    T: Qr,
    oneof: "kind"
  }, {
    no: 6,
    name: "list_value",
    kind: "message",
    T: to,
    oneof: "kind"
  }]);
  let eo = Zr;
  const no = class e extends qn {
    constructor(e) {
      super(), this.values = [], pa.util.initPartial(e, this);
    }
    toJson(e) {
      return this.values.map(e => e.toJson());
    }
    fromJson(e, n) {
      if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + pa.json.debug(e));
      for (let n of e) this.values.push(eo.fromJson(n));
      return this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  no.runtime = pa, no.typeName = "google.protobuf.ListValue", no.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "values",
    kind: "message",
    T: eo,
    repeated: !0
  }]);
  let to = no;
  const ao = class e extends qn {
    constructor(e) {
      super(), this.value = 0, pa.util.initPartial(e, this);
    }
    toJson(e) {
      return pa.json.writeScalar(at.DOUBLE, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = pa.json.readScalar(at.DOUBLE, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.DoubleValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  ao.runtime = pa, ao.typeName = "google.protobuf.DoubleValue", ao.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 1
  }]), ao.fieldWrapper = {
    wrapField: e => new ao({
      value: e
    }),
    unwrapField: e => e.value
  };
  const ro = class e extends qn {
    constructor(e) {
      super(), this.value = 0, pa.util.initPartial(e, this);
    }
    toJson(e) {
      return pa.json.writeScalar(at.FLOAT, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = pa.json.readScalar(at.FLOAT, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.FloatValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  ro.runtime = pa, ro.typeName = "google.protobuf.FloatValue", ro.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 2
  }]), ro.fieldWrapper = {
    wrapField: e => new ro({
      value: e
    }),
    unwrapField: e => e.value
  };
  const oo = class e extends qn {
    constructor(e) {
      super(), this.value = tt.zero, pa.util.initPartial(e, this);
    }
    toJson(e) {
      return pa.json.writeScalar(at.INT64, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = pa.json.readScalar(at.INT64, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.Int64Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  oo.runtime = pa, oo.typeName = "google.protobuf.Int64Value", oo.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 3
  }]), oo.fieldWrapper = {
    wrapField: e => new oo({
      value: e
    }),
    unwrapField: e => e.value
  };
  const so = class e extends qn {
    constructor(e) {
      super(), this.value = tt.zero, pa.util.initPartial(e, this);
    }
    toJson(e) {
      return pa.json.writeScalar(at.UINT64, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = pa.json.readScalar(at.UINT64, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.UInt64Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  so.runtime = pa, so.typeName = "google.protobuf.UInt64Value", so.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 4
  }]), so.fieldWrapper = {
    wrapField: e => new so({
      value: e
    }),
    unwrapField: e => e.value
  };
  const io = class e extends qn {
    constructor(e) {
      super(), this.value = 0, pa.util.initPartial(e, this);
    }
    toJson(e) {
      return pa.json.writeScalar(at.INT32, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = pa.json.readScalar(at.INT32, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.Int32Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  io.runtime = pa, io.typeName = "google.protobuf.Int32Value", io.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 5
  }]), io.fieldWrapper = {
    wrapField: e => new io({
      value: e
    }),
    unwrapField: e => e.value
  };
  const lo = class e extends qn {
    constructor(e) {
      super(), this.value = 0, pa.util.initPartial(e, this);
    }
    toJson(e) {
      return pa.json.writeScalar(at.UINT32, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = pa.json.readScalar(at.UINT32, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.UInt32Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  lo.runtime = pa, lo.typeName = "google.protobuf.UInt32Value", lo.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 13
  }]), lo.fieldWrapper = {
    wrapField: e => new lo({
      value: e
    }),
    unwrapField: e => e.value
  };
  const co = class e extends qn {
    constructor(e) {
      super(), this.value = !1, pa.util.initPartial(e, this);
    }
    toJson(e) {
      return pa.json.writeScalar(at.BOOL, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = pa.json.readScalar(at.BOOL, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.BoolValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  co.runtime = pa, co.typeName = "google.protobuf.BoolValue", co.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 8
  }]), co.fieldWrapper = {
    wrapField: e => new co({
      value: e
    }),
    unwrapField: e => e.value
  };
  const mo = class e extends qn {
    constructor(e) {
      super(), this.value = "", pa.util.initPartial(e, this);
    }
    toJson(e) {
      return pa.json.writeScalar(at.STRING, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = pa.json.readScalar(at.STRING, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.StringValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  mo.runtime = pa, mo.typeName = "google.protobuf.StringValue", mo.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 9
  }]), mo.fieldWrapper = {
    wrapField: e => new mo({
      value: e
    }),
    unwrapField: e => e.value
  };
  const uo = class e extends qn {
    constructor(e) {
      super(), this.value = new Uint8Array(0), pa.util.initPartial(e, this);
    }
    toJson(e) {
      return pa.json.writeScalar(at.BYTES, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = pa.json.readScalar(at.BYTES, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.BytesValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  uo.runtime = pa, uo.typeName = "google.protobuf.BytesValue", uo.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 12
  }]), uo.fieldWrapper = {
    wrapField: e => new uo({
      value: e
    }),
    unwrapField: e => e.value
  };
  Bn(Hr);
  const po = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  po.runtime = fa, po.typeName = "google.protobuf.compiler.Version", po.fields = fa.util.newFieldList(() => [{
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
  let fo = po;
  const To = class e extends qn {
    constructor(e) {
      super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  To.runtime = fa, To.typeName = "google.protobuf.compiler.CodeGeneratorRequest", To.fields = fa.util.newFieldList(() => [{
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
    T: ha,
    repeated: !0
  }, {
    no: 17,
    name: "source_file_descriptors",
    kind: "message",
    T: ha,
    repeated: !0
  }, {
    no: 3,
    name: "compiler_version",
    kind: "message",
    T: fo,
    opt: !0
  }]);
  const go = class e extends qn {
    constructor(e) {
      super(), this.file = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  go.runtime = fa, go.typeName = "google.protobuf.compiler.CodeGeneratorResponse", go.fields = fa.util.newFieldList(() => [{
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
    T: ho,
    repeated: !0
  }]);
  var _o = (e => (e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", e))(_o || {});
  fa.util.setEnumType(_o, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
    no: 0,
    name: "FEATURE_NONE"
  }, {
    no: 1,
    name: "FEATURE_PROTO3_OPTIONAL"
  }, {
    no: 2,
    name: "FEATURE_SUPPORTS_EDITIONS"
  }]);
  const yo = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  yo.runtime = fa, yo.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", yo.fields = fa.util.newFieldList(() => [{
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
    T: xr,
    opt: !0
  }]);
  let ho = yo;
  const Eo = class e extends qn {
    constructor(e) {
      super(), this.fileName = "", pa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  Eo.runtime = pa, Eo.typeName = "google.protobuf.SourceContext", Eo.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "file_name",
    kind: "scalar",
    T: 9
  }]);
  let ko = Eo;
  var No = (e => (e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS", e))(No || {});
  pa.util.setEnumType(No, "google.protobuf.Syntax", [{
    no: 0,
    name: "SYNTAX_PROTO2"
  }, {
    no: 1,
    name: "SYNTAX_PROTO3"
  }, {
    no: 2,
    name: "SYNTAX_EDITIONS"
  }]);
  const So = class e extends qn {
    constructor(e) {
      super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", pa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  So.runtime = pa, So.typeName = "google.protobuf.Type", So.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "fields",
    kind: "message",
    T: Io,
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
    T: Fo,
    repeated: !0
  }, {
    no: 5,
    name: "source_context",
    kind: "message",
    T: ko
  }, {
    no: 6,
    name: "syntax",
    kind: "enum",
    T: pa.getEnumType(No)
  }, {
    no: 7,
    name: "edition",
    kind: "scalar",
    T: 9
  }]);
  const vo = class e extends qn {
    constructor(e) {
      super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", pa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  vo.runtime = pa, vo.typeName = "google.protobuf.Field", vo.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: pa.getEnumType(wo)
  }, {
    no: 2,
    name: "cardinality",
    kind: "enum",
    T: pa.getEnumType(Oo)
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
    T: Fo,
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
  let Io = vo;
  var wo = (e => (e[e.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", e[e.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", e[e.TYPE_FLOAT = 2] = "TYPE_FLOAT", e[e.TYPE_INT64 = 3] = "TYPE_INT64", e[e.TYPE_UINT64 = 4] = "TYPE_UINT64", e[e.TYPE_INT32 = 5] = "TYPE_INT32", e[e.TYPE_FIXED64 = 6] = "TYPE_FIXED64", e[e.TYPE_FIXED32 = 7] = "TYPE_FIXED32", e[e.TYPE_BOOL = 8] = "TYPE_BOOL", e[e.TYPE_STRING = 9] = "TYPE_STRING", e[e.TYPE_GROUP = 10] = "TYPE_GROUP", e[e.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", e[e.TYPE_BYTES = 12] = "TYPE_BYTES", e[e.TYPE_UINT32 = 13] = "TYPE_UINT32", e[e.TYPE_ENUM = 14] = "TYPE_ENUM", e[e.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", e[e.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", e[e.TYPE_SINT32 = 17] = "TYPE_SINT32", e[e.TYPE_SINT64 = 18] = "TYPE_SINT64", e))(wo || {});
  pa.util.setEnumType(wo, "google.protobuf.Field.Kind", [{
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
  var Oo = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REQUIRED = 2] = "REQUIRED", e[e.REPEATED = 3] = "REPEATED", e))(Oo || {});
  pa.util.setEnumType(Oo, "google.protobuf.Field.Cardinality", [{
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
  const bo = class e extends qn {
    constructor(e) {
      super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", pa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  bo.runtime = pa, bo.typeName = "google.protobuf.Enum", bo.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enumvalue",
    kind: "message",
    T: Po,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: Fo,
    repeated: !0
  }, {
    no: 4,
    name: "source_context",
    kind: "message",
    T: ko
  }, {
    no: 5,
    name: "syntax",
    kind: "enum",
    T: pa.getEnumType(No)
  }, {
    no: 6,
    name: "edition",
    kind: "scalar",
    T: 9
  }]);
  const Ro = class e extends qn {
    constructor(e) {
      super(), this.name = "", this.number = 0, this.options = [], pa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  Ro.runtime = pa, Ro.typeName = "google.protobuf.EnumValue", Ro.fields = pa.util.newFieldList(() => [{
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
    T: Fo,
    repeated: !0
  }]);
  let Po = Ro;
  const Do = class e extends qn {
    constructor(e) {
      super(), this.name = "", pa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  Do.runtime = pa, Do.typeName = "google.protobuf.Option", Do.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "message",
    T: Wr
  }]);
  let Fo = Do;
  const Mo = class e extends qn {
    constructor(e) {
      super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = No.PROTO2, pa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  Mo.runtime = pa, Mo.typeName = "google.protobuf.Api", Mo.fields = pa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "methods",
    kind: "message",
    T: Lo,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: Fo,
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
    T: ko
  }, {
    no: 6,
    name: "mixins",
    kind: "message",
    T: Uo,
    repeated: !0
  }, {
    no: 7,
    name: "syntax",
    kind: "enum",
    T: pa.getEnumType(No)
  }]);
  const Ao = class e extends qn {
    constructor(e) {
      super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = No.PROTO2, pa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  Ao.runtime = pa, Ao.typeName = "google.protobuf.Method", Ao.fields = pa.util.newFieldList(() => [{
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
    T: Fo,
    repeated: !0
  }, {
    no: 7,
    name: "syntax",
    kind: "enum",
    T: pa.getEnumType(No)
  }]);
  let Lo = Ao;
  const Co = class e extends qn {
    constructor(e) {
      super(), this.name = "", this.root = "", pa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  Co.runtime = pa, Co.typeName = "google.protobuf.Mixin", Co.fields = pa.util.newFieldList(() => [{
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
  let Uo = Co;