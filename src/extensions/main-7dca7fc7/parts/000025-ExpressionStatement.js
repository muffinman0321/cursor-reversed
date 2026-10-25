An.runtime = $e, An.typeName = "google.protobuf.Timestamp", An.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "seconds",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "nanos",
    kind: "scalar",
    T: 5
  }]);
  let Cn = An;
  const hn = class e extends C {
    constructor(e) {
      super(), this.seconds = G.zero, this.nanos = 0, $e.util.initPartial(e, this);
    }
    fromJson(e, a) {
      if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${$e.json.debug(e)}`);
      const n = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
      if (null === n) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${$e.json.debug(e)}`);
      const o = Number(n[1]);
      if (o > 315576e6 || o < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${$e.json.debug(e)}`);
      if (this.seconds = G.parse(o), "string" == typeof n[2]) {
        const e = n[2] + "0".repeat(9 - n[2].length);
        this.nanos = parseInt(e), (o < 0 || Object.is(o, -0)) && (this.nanos = -this.nanos);
      }
      return this;
    }
    toJson(e) {
      if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
      let a = this.seconds.toString();
      if (0 !== this.nanos) {
        let e = Math.abs(this.nanos).toString();
        e = "0".repeat(9 - e.length) + e, "000000" === e.substring(3) ? e = e.substring(0, 3) : "000" === e.substring(6) && (e = e.substring(0, 6)), a += "." + e, this.nanos < 0 && 0 == Number(this.seconds) && (a = "-" + a);
      }
      return a + "s";
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  hn.runtime = $e, hn.typeName = "google.protobuf.Duration", hn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "seconds",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "nanos",
    kind: "scalar",
    T: 5
  }]);
  const Mn = class e extends C {
    constructor(e) {
      super(), this.typeUrl = "", this.value = new Uint8Array(0), $e.util.initPartial(e, this);
    }
    toJson(e) {
      if ("" === this.typeUrl) return {};
      const a = this.typeUrlToName(this.typeUrl),
        n = e?.typeRegistry?.findMessage(a);
      if (!n) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
      let o = n.fromBinary(this.value).toJson(e);
      return (a.startsWith("google.protobuf.") || null === o || Array.isArray(o) || "object" != typeof o) && (o = {
        value: o
      }), o["@type"] = this.typeUrl, o;
    }
    fromJson(e, a) {
      if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
      if (0 == Object.keys(e).length) return this;
      const n = e["@type"];
      if ("string" != typeof n || "" == n) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
      const o = this.typeUrlToName(n),
        s = a?.typeRegistry?.findMessage(o);
      if (!s) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${n} is not in the type registry`);
      let t;
      if (o.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) t = s.fromJson(e.value, a);else {
        const n = Object.assign({}, e);
        delete n["@type"], t = s.fromJson(n, a);
      }
      return this.packFrom(t), this;
    }
    packFrom(e) {
      this.value = e.toBinary(), this.typeUrl = this.typeNameToUrl(e.getType().typeName);
    }
    unpackTo(e) {
      return !!this.is(e.getType()) && (e.fromBinary(this.value), !0);
    }
    unpack(e) {
      if ("" === this.typeUrl) return;
      const a = e.findMessage(this.typeUrlToName(this.typeUrl));
      return a ? a.fromBinary(this.value) : void 0;
    }
    is(e) {
      if ("" === this.typeUrl) return !1;
      const a = this.typeUrlToName(this.typeUrl);
      let n = "";
      return n = "string" == typeof e ? e : e.typeName, a === n;
    }
    typeNameToUrl(e) {
      return `type.googleapis.com/${e}`;
    }
    typeUrlToName(e) {
      if (!e.length) throw new Error(`invalid type url: ${e}`);
      const a = e.lastIndexOf("/"),
        n = a >= 0 ? e.substring(a + 1) : e;
      if (!n.length) throw new Error(`invalid type url: ${e}`);
      return n;
    }
    static pack(a) {
      const n = new e();
      return n.packFrom(a), n;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  Mn.runtime = $e, Mn.typeName = "google.protobuf.Any", Mn.fields = $e.util.newFieldList(() => [{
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
  let Pn = Mn;
  const Dn = class e extends C {
    constructor(e) {
      super(), $e.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  Dn.runtime = $e, Dn.typeName = "google.protobuf.Empty", Dn.fields = $e.util.newFieldList(() => []);
  let bn = Dn;
  const Un = class e extends C {
    constructor(e) {
      super(), this.paths = [], $e.util.initPartial(e, this);
    }
    toJson(e) {
      return this.paths.map(e => {
        if (e.match(/_[0-9]?_/g) || e.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + e + '" is irreversible');
        return function (e) {
          let a = !1;
          const n = [];
          for (let o = 0; o < e.length; o++) {
            let s = e.charAt(o);
            switch (s) {
              case "_":
                a = !0;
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
                n.push(s), a = !1;
                break;
              default:
                a && (a = !1, s = s.toUpperCase()), n.push(s);
            }
          }
          return n.join("");
        }(e);
      }).join(",");
    }
    fromJson(e, a) {
      if ("string" != typeof e) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + $e.json.debug(e));
      if ("" === e) return this;
      return this.paths = e.split(",").map((function (e) {
        if (e.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
        const a = e.replace(/[A-Z]/g, e => "_" + e.toLowerCase());
        return "_" === a[0] ? a.substring(1) : a;
      })), this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  Un.runtime = $e, Un.typeName = "google.protobuf.FieldMask", Un.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  var Ln = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(Ln || {});
  $e.util.setEnumType(Ln, "google.protobuf.NullValue", [{
    no: 0,
    name: "NULL_VALUE"
  }]);
  const Fn = class e extends C {
    constructor(e) {
      super(), this.fields = {}, $e.util.initPartial(e, this);
    }
    toJson(e) {
      const a = {};
      for (const [n, o] of Object.entries(this.fields)) a[n] = o.toJson(e);
      return a;
    }
    fromJson(e, a) {
      if ("object" != typeof e || null == e || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + $e.json.debug(e));
      for (const [a, n] of Object.entries(e)) this.fields[a] = Gn.fromJson(n);
      return this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  Fn.runtime = $e, Fn.typeName = "google.protobuf.Struct", Fn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "fields",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: Gn
    }
  }]);
  let wn = Fn;
  const Bn = class e extends C {
    constructor(e) {
      super(), this.kind = {
        case: void 0
      }, $e.util.initPartial(e, this);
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
    fromJson(e, a) {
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
            value: Vn.fromJson(e)
          } : this.kind = {
            case: "structValue",
            value: wn.fromJson(e)
          };
          break;
        default:
          throw new Error("cannot decode google.protobuf.Value from JSON " + $e.json.debug(e));
      }
      return this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  Bn.runtime = $e, Bn.typeName = "google.protobuf.Value", Bn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "null_value",
    kind: "enum",
    T: $e.getEnumType(Ln),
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
    T: wn,
    oneof: "kind"
  }, {
    no: 6,
    name: "list_value",
    kind: "message",
    T: Vn,
    oneof: "kind"
  }]);
  let Gn = Bn;
  const xn = class e extends C {
    constructor(e) {
      super(), this.values = [], $e.util.initPartial(e, this);
    }
    toJson(e) {
      return this.values.map(e => e.toJson());
    }
    fromJson(e, a) {
      if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + $e.json.debug(e));
      for (let a of e) this.values.push(Gn.fromJson(a));
      return this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  xn.runtime = $e, xn.typeName = "google.protobuf.ListValue", xn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "values",
    kind: "message",
    T: Gn,
    repeated: !0
  }]);
  let Vn = xn;
  const qn = class e extends C {
    constructor(e) {
      super(), this.value = 0, $e.util.initPartial(e, this);
    }
    toJson(e) {
      return $e.json.writeScalar(x.DOUBLE, this.value, !0);
    }
    fromJson(e, a) {
      try {
        this.value = $e.json.readScalar(x.DOUBLE, e);
      } catch (e) {
        let a = 'cannot decode message google.protobuf.DoubleValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
      }
      return this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  qn.runtime = $e, qn.typeName = "google.protobuf.DoubleValue", qn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 1
  }]), qn.fieldWrapper = {
    wrapField: e => new qn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Yn = class e extends C {
    constructor(e) {
      super(), this.value = 0, $e.util.initPartial(e, this);
    }
    toJson(e) {
      return $e.json.writeScalar(x.FLOAT, this.value, !0);
    }
    fromJson(e, a) {
      try {
        this.value = $e.json.readScalar(x.FLOAT, e);
      } catch (e) {
        let a = 'cannot decode message google.protobuf.FloatValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
      }
      return this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  Yn.runtime = $e, Yn.typeName = "google.protobuf.FloatValue", Yn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 2
  }]), Yn.fieldWrapper = {
    wrapField: e => new Yn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Jn = class e extends C {
    constructor(e) {
      super(), this.value = G.zero, $e.util.initPartial(e, this);
    }
    toJson(e) {
      return $e.json.writeScalar(x.INT64, this.value, !0);
    }
    fromJson(e, a) {
      try {
        this.value = $e.json.readScalar(x.INT64, e);
      } catch (e) {
        let a = 'cannot decode message google.protobuf.Int64Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
      }
      return this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  Jn.runtime = $e, Jn.typeName = "google.protobuf.Int64Value", Jn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 3
  }]), Jn.fieldWrapper = {
    wrapField: e => new Jn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Kn = class e extends C {
    constructor(e) {
      super(), this.value = G.zero, $e.util.initPartial(e, this);
    }
    toJson(e) {
      return $e.json.writeScalar(x.UINT64, this.value, !0);
    }
    fromJson(e, a) {
      try {
        this.value = $e.json.readScalar(x.UINT64, e);
      } catch (e) {
        let a = 'cannot decode message google.protobuf.UInt64Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
      }
      return this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  Kn.runtime = $e, Kn.typeName = "google.protobuf.UInt64Value", Kn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 4
  }]), Kn.fieldWrapper = {
    wrapField: e => new Kn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Wn = class e extends C {
    constructor(e) {
      super(), this.value = 0, $e.util.initPartial(e, this);
    }
    toJson(e) {
      return $e.json.writeScalar(x.INT32, this.value, !0);
    }
    fromJson(e, a) {
      try {
        this.value = $e.json.readScalar(x.INT32, e);
      } catch (e) {
        let a = 'cannot decode message google.protobuf.Int32Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
      }
      return this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  Wn.runtime = $e, Wn.typeName = "google.protobuf.Int32Value", Wn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 5
  }]), Wn.fieldWrapper = {
    wrapField: e => new Wn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const jn = class e extends C {
    constructor(e) {
      super(), this.value = 0, $e.util.initPartial(e, this);
    }
    toJson(e) {
      return $e.json.writeScalar(x.UINT32, this.value, !0);
    }
    fromJson(e, a) {
      try {
        this.value = $e.json.readScalar(x.UINT32, e);
      } catch (e) {
        let a = 'cannot decode message google.protobuf.UInt32Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
      }
      return this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  jn.runtime = $e, jn.typeName = "google.protobuf.UInt32Value", jn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 13
  }]), jn.fieldWrapper = {
    wrapField: e => new jn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Hn = class e extends C {
    constructor(e) {
      super(), this.value = !1, $e.util.initPartial(e, this);
    }
    toJson(e) {
      return $e.json.writeScalar(x.BOOL, this.value, !0);
    }
    fromJson(e, a) {
      try {
        this.value = $e.json.readScalar(x.BOOL, e);
      } catch (e) {
        let a = 'cannot decode message google.protobuf.BoolValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
      }
      return this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  Hn.runtime = $e, Hn.typeName = "google.protobuf.BoolValue", Hn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 8
  }]), Hn.fieldWrapper = {
    wrapField: e => new Hn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Xn = class e extends C {
    constructor(e) {
      super(), this.value = "", $e.util.initPartial(e, this);
    }
    toJson(e) {
      return $e.json.writeScalar(x.STRING, this.value, !0);
    }
    fromJson(e, a) {
      try {
        this.value = $e.json.readScalar(x.STRING, e);
      } catch (e) {
        let a = 'cannot decode message google.protobuf.StringValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
      }
      return this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  Xn.runtime = $e, Xn.typeName = "google.protobuf.StringValue", Xn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 9
  }]), Xn.fieldWrapper = {
    wrapField: e => new Xn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const $n = class e extends C {
    constructor(e) {
      super(), this.value = new Uint8Array(0), $e.util.initPartial(e, this);
    }
    toJson(e) {
      return $e.json.writeScalar(x.BYTES, this.value, !0);
    }
    fromJson(e, a) {
      try {
        this.value = $e.json.readScalar(x.BYTES, e);
      } catch (e) {
        let a = 'cannot decode message google.protobuf.BytesValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
      }
      return this;
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  $n.runtime = $e, $n.typeName = "google.protobuf.BytesValue", $n.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 12
  }]), $n.fieldWrapper = {
    wrapField: e => new $n({
      value: e
    }),
    unwrapField: e => e.value
  };
  S(Ln);
  const Qn = class e extends C {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return Qe.util.equals(e, a, n);
    }
  };
  Qn.runtime = Qe, Qn.typeName = "google.protobuf.compiler.Version", Qn.fields = Qe.util.newFieldList(() => [{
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
  let zn = Qn;
  const Zn = class e extends C {
    constructor(e) {
      super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], Qe.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return Qe.util.equals(e, a, n);
    }
  };
  Zn.runtime = Qe, Zn.typeName = "google.protobuf.compiler.CodeGeneratorRequest", Zn.fields = Qe.util.newFieldList(() => [{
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
    T: na,
    repeated: !0
  }, {
    no: 17,
    name: "source_file_descriptors",
    kind: "message",
    T: na,
    repeated: !0
  }, {
    no: 3,
    name: "compiler_version",
    kind: "message",
    T: zn,
    opt: !0
  }]);
  const eo = class e extends C {
    constructor(e) {
      super(), this.file = [], Qe.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return Qe.util.equals(e, a, n);
    }
  };
  eo.runtime = Qe, eo.typeName = "google.protobuf.compiler.CodeGeneratorResponse", eo.fields = Qe.util.newFieldList(() => [{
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
    T: oo,
    repeated: !0
  }]);
  var ao = (e => (e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", e))(ao || {});
  Qe.util.setEnumType(ao, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
    no: 0,
    name: "FEATURE_NONE"
  }, {
    no: 1,
    name: "FEATURE_PROTO3_OPTIONAL"
  }, {
    no: 2,
    name: "FEATURE_SUPPORTS_EDITIONS"
  }]);
  const no = class e extends C {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return Qe.util.equals(e, a, n);
    }
  };
  no.runtime = Qe, no.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", no.fields = Qe.util.newFieldList(() => [{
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
    T: Sn,
    opt: !0
  }]);
  let oo = no;
  const so = class e extends C {
    constructor(e) {
      super(), this.fileName = "", $e.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  so.runtime = $e, so.typeName = "google.protobuf.SourceContext", so.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "file_name",
    kind: "scalar",
    T: 9
  }]);
  let to = so;
  var ro = (e => (e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS", e))(ro || {});
  $e.util.setEnumType(ro, "google.protobuf.Syntax", [{
    no: 0,
    name: "SYNTAX_PROTO2"
  }, {
    no: 1,
    name: "SYNTAX_PROTO3"
  }, {
    no: 2,
    name: "SYNTAX_EDITIONS"
  }]);
  const io = class e extends C {
    constructor(e) {
      super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", $e.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  io.runtime = $e, io.typeName = "google.protobuf.Type", io.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "fields",
    kind: "message",
    T: lo,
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
    T: go,
    repeated: !0
  }, {
    no: 5,
    name: "source_context",
    kind: "message",
    T: to
  }, {
    no: 6,
    name: "syntax",
    kind: "enum",
    T: $e.getEnumType(ro)
  }, {
    no: 7,
    name: "edition",
    kind: "scalar",
    T: 9
  }]);
  const mo = class e extends C {
    constructor(e) {
      super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", $e.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  mo.runtime = $e, mo.typeName = "google.protobuf.Field", mo.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: $e.getEnumType(co)
  }, {
    no: 2,
    name: "cardinality",
    kind: "enum",
    T: $e.getEnumType(To)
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
    T: go,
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
  let lo = mo;
  var co = (e => (e[e.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", e[e.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", e[e.TYPE_FLOAT = 2] = "TYPE_FLOAT", e[e.TYPE_INT64 = 3] = "TYPE_INT64", e[e.TYPE_UINT64 = 4] = "TYPE_UINT64", e[e.TYPE_INT32 = 5] = "TYPE_INT32", e[e.TYPE_FIXED64 = 6] = "TYPE_FIXED64", e[e.TYPE_FIXED32 = 7] = "TYPE_FIXED32", e[e.TYPE_BOOL = 8] = "TYPE_BOOL", e[e.TYPE_STRING = 9] = "TYPE_STRING", e[e.TYPE_GROUP = 10] = "TYPE_GROUP", e[e.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", e[e.TYPE_BYTES = 12] = "TYPE_BYTES", e[e.TYPE_UINT32 = 13] = "TYPE_UINT32", e[e.TYPE_ENUM = 14] = "TYPE_ENUM", e[e.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", e[e.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", e[e.TYPE_SINT32 = 17] = "TYPE_SINT32", e[e.TYPE_SINT64 = 18] = "TYPE_SINT64", e))(co || {});
  $e.util.setEnumType(co, "google.protobuf.Field.Kind", [{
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
  var To = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REQUIRED = 2] = "REQUIRED", e[e.REPEATED = 3] = "REPEATED", e))(To || {});
  $e.util.setEnumType(To, "google.protobuf.Field.Cardinality", [{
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
  const _o = class e extends C {
    constructor(e) {
      super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", $e.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  _o.runtime = $e, _o.typeName = "google.protobuf.Enum", _o.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enumvalue",
    kind: "message",
    T: ko,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: go,
    repeated: !0
  }, {
    no: 4,
    name: "source_context",
    kind: "message",
    T: to
  }, {
    no: 5,
    name: "syntax",
    kind: "enum",
    T: $e.getEnumType(ro)
  }, {
    no: 6,
    name: "edition",
    kind: "scalar",
    T: 9
  }]);
  const po = class e extends C {
    constructor(e) {
      super(), this.name = "", this.number = 0, this.options = [], $e.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  po.runtime = $e, po.typeName = "google.protobuf.EnumValue", po.fields = $e.util.newFieldList(() => [{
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
    T: go,
    repeated: !0
  }]);
  let ko = po;
  const uo = class e extends C {
    constructor(e) {
      super(), this.name = "", $e.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  uo.runtime = $e, uo.typeName = "google.protobuf.Option", uo.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "message",
    T: Pn
  }]);
  let go = uo;
  const Eo = class e extends C {
    constructor(e) {
      super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = ro.PROTO2, $e.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return $e.util.equals(e, a, n);
    }
  };
  Eo.runtime = $e, Eo.typeName = "google.protobuf.Api", Eo.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "methods",
    kind: "message",
    T: No,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: go,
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
    T: to
  }, {
    no: 6,
    name: "mixins",
    kind: "message",
    T: yo,
    repeated: !0
  }, {
    no: 7,
    name: "syntax",
    kind: "enum",
    T: $e.getEnumType(ro)
  }]);