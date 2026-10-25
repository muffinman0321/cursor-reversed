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
  let Mn = An;
  const Cn = class e extends M {
    constructor(e) {
      super(), this.seconds = q.zero, this.nanos = 0, $e.util.initPartial(e, this);
    }
    fromJson(e, a) {
      if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${$e.json.debug(e)}`);
      const n = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
      if (null === n) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${$e.json.debug(e)}`);
      const s = Number(n[1]);
      if (s > 315576e6 || s < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${$e.json.debug(e)}`);
      if (this.seconds = q.parse(s), "string" == typeof n[2]) {
        const e = n[2] + "0".repeat(9 - n[2].length);
        this.nanos = parseInt(e), (s < 0 || Object.is(s, -0)) && (this.nanos = -this.nanos);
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
  Cn.runtime = $e, Cn.typeName = "google.protobuf.Duration", Cn.fields = $e.util.newFieldList(() => [{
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
  const bn = class e extends M {
    constructor(e) {
      super(), this.typeUrl = "", this.value = new Uint8Array(0), $e.util.initPartial(e, this);
    }
    toJson(e) {
      if ("" === this.typeUrl) return {};
      const a = this.typeUrlToName(this.typeUrl),
        n = e?.typeRegistry?.findMessage(a);
      if (!n) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
      let s = n.fromBinary(this.value).toJson(e);
      return (a.startsWith("google.protobuf.") || null === s || Array.isArray(s) || "object" != typeof s) && (s = {
        value: s
      }), s["@type"] = this.typeUrl, s;
    }
    fromJson(e, a) {
      if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
      if (0 == Object.keys(e).length) return this;
      const n = e["@type"];
      if ("string" != typeof n || "" == n) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
      const s = this.typeUrlToName(n),
        o = a?.typeRegistry?.findMessage(s);
      if (!o) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${n} is not in the type registry`);
      let r;
      if (s.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) r = o.fromJson(e.value, a);else {
        const n = Object.assign({}, e);
        delete n["@type"], r = o.fromJson(n, a);
      }
      return this.packFrom(r), this;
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
  bn.runtime = $e, bn.typeName = "google.protobuf.Any", bn.fields = $e.util.newFieldList(() => [{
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
  let Un = bn;
  const Pn = class e extends M {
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
  Pn.runtime = $e, Pn.typeName = "google.protobuf.Empty", Pn.fields = $e.util.newFieldList(() => []);
  let Dn = Pn;
  const Ln = class e extends M {
    constructor(e) {
      super(), this.paths = [], $e.util.initPartial(e, this);
    }
    toJson(e) {
      return this.paths.map(e => {
        if (e.match(/_[0-9]?_/g) || e.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + e + '" is irreversible');
        return function (e) {
          let a = !1;
          const n = [];
          for (let s = 0; s < e.length; s++) {
            let o = e.charAt(s);
            switch (o) {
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
                n.push(o), a = !1;
                break;
              default:
                a && (a = !1, o = o.toUpperCase()), n.push(o);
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
  Ln.runtime = $e, Ln.typeName = "google.protobuf.FieldMask", Ln.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  var Gn = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(Gn || {});
  $e.util.setEnumType(Gn, "google.protobuf.NullValue", [{
    no: 0,
    name: "NULL_VALUE"
  }]);
  const wn = class e extends M {
    constructor(e) {
      super(), this.fields = {}, $e.util.initPartial(e, this);
    }
    toJson(e) {
      const a = {};
      for (const [n, s] of Object.entries(this.fields)) a[n] = s.toJson(e);
      return a;
    }
    fromJson(e, a) {
      if ("object" != typeof e || null == e || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + $e.json.debug(e));
      for (const [a, n] of Object.entries(e)) this.fields[a] = qn.fromJson(n);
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
  wn.runtime = $e, wn.typeName = "google.protobuf.Struct", wn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "fields",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: qn
    }
  }]);
  let Fn = wn;
  const Bn = class e extends M {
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
            value: Fn.fromJson(e)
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
    T: $e.getEnumType(Gn),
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
    T: Fn,
    oneof: "kind"
  }, {
    no: 6,
    name: "list_value",
    kind: "message",
    T: Vn,
    oneof: "kind"
  }]);
  let qn = Bn;
  const xn = class e extends M {
    constructor(e) {
      super(), this.values = [], $e.util.initPartial(e, this);
    }
    toJson(e) {
      return this.values.map(e => e.toJson());
    }
    fromJson(e, a) {
      if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + $e.json.debug(e));
      for (let a of e) this.values.push(qn.fromJson(a));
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
    T: qn,
    repeated: !0
  }]);
  let Vn = xn;
  const Kn = class e extends M {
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
  Kn.runtime = $e, Kn.typeName = "google.protobuf.DoubleValue", Kn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 1
  }]), Kn.fieldWrapper = {
    wrapField: e => new Kn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Yn = class e extends M {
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
  const jn = class e extends M {
    constructor(e) {
      super(), this.value = q.zero, $e.util.initPartial(e, this);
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
  jn.runtime = $e, jn.typeName = "google.protobuf.Int64Value", jn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 3
  }]), jn.fieldWrapper = {
    wrapField: e => new jn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Wn = class e extends M {
    constructor(e) {
      super(), this.value = q.zero, $e.util.initPartial(e, this);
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
  Wn.runtime = $e, Wn.typeName = "google.protobuf.UInt64Value", Wn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 4
  }]), Wn.fieldWrapper = {
    wrapField: e => new Wn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Hn = class e extends M {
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
  Hn.runtime = $e, Hn.typeName = "google.protobuf.Int32Value", Hn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 5
  }]), Hn.fieldWrapper = {
    wrapField: e => new Hn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Jn = class e extends M {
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
  Jn.runtime = $e, Jn.typeName = "google.protobuf.UInt32Value", Jn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 13
  }]), Jn.fieldWrapper = {
    wrapField: e => new Jn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const zn = class e extends M {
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
  zn.runtime = $e, zn.typeName = "google.protobuf.BoolValue", zn.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 8
  }]), zn.fieldWrapper = {
    wrapField: e => new zn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Xn = class e extends M {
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
  const $n = class e extends M {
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
  N(Gn);
  const Qn = class e extends M {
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
  let Zn = Qn;
  const es = class e extends M {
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
  es.runtime = Qe, es.typeName = "google.protobuf.compiler.CodeGeneratorRequest", es.fields = Qe.util.newFieldList(() => [{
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
    T: sa,
    repeated: !0
  }, {
    no: 17,
    name: "source_file_descriptors",
    kind: "message",
    T: sa,
    repeated: !0
  }, {
    no: 3,
    name: "compiler_version",
    kind: "message",
    T: Zn,
    opt: !0
  }]);
  const as = class e extends M {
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
  as.runtime = Qe, as.typeName = "google.protobuf.compiler.CodeGeneratorResponse", as.fields = Qe.util.newFieldList(() => [{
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
    T: os,
    repeated: !0
  }]);
  var ns = (e => (e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", e))(ns || {});
  Qe.util.setEnumType(ns, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
    no: 0,
    name: "FEATURE_NONE"
  }, {
    no: 1,
    name: "FEATURE_PROTO3_OPTIONAL"
  }, {
    no: 2,
    name: "FEATURE_SUPPORTS_EDITIONS"
  }]);
  const ss = class e extends M {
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
  ss.runtime = Qe, ss.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", ss.fields = Qe.util.newFieldList(() => [{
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
    T: Nn,
    opt: !0
  }]);
  let os = ss;
  const rs = class e extends M {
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
  rs.runtime = $e, rs.typeName = "google.protobuf.SourceContext", rs.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "file_name",
    kind: "scalar",
    T: 9
  }]);
  let ts = rs;
  var is = (e => (e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS", e))(is || {});
  $e.util.setEnumType(is, "google.protobuf.Syntax", [{
    no: 0,
    name: "SYNTAX_PROTO2"
  }, {
    no: 1,
    name: "SYNTAX_PROTO3"
  }, {
    no: 2,
    name: "SYNTAX_EDITIONS"
  }]);
  const ms = class e extends M {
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
  ms.runtime = $e, ms.typeName = "google.protobuf.Type", ms.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "fields",
    kind: "message",
    T: ds,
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
    T: gs,
    repeated: !0
  }, {
    no: 5,
    name: "source_context",
    kind: "message",
    T: ts
  }, {
    no: 6,
    name: "syntax",
    kind: "enum",
    T: $e.getEnumType(is)
  }, {
    no: 7,
    name: "edition",
    kind: "scalar",
    T: 9
  }]);
  const ls = class e extends M {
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
  ls.runtime = $e, ls.typeName = "google.protobuf.Field", ls.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: $e.getEnumType(cs)
  }, {
    no: 2,
    name: "cardinality",
    kind: "enum",
    T: $e.getEnumType(Ts)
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
    T: gs,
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
  let ds = ls;
  var cs = (e => (e[e.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", e[e.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", e[e.TYPE_FLOAT = 2] = "TYPE_FLOAT", e[e.TYPE_INT64 = 3] = "TYPE_INT64", e[e.TYPE_UINT64 = 4] = "TYPE_UINT64", e[e.TYPE_INT32 = 5] = "TYPE_INT32", e[e.TYPE_FIXED64 = 6] = "TYPE_FIXED64", e[e.TYPE_FIXED32 = 7] = "TYPE_FIXED32", e[e.TYPE_BOOL = 8] = "TYPE_BOOL", e[e.TYPE_STRING = 9] = "TYPE_STRING", e[e.TYPE_GROUP = 10] = "TYPE_GROUP", e[e.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", e[e.TYPE_BYTES = 12] = "TYPE_BYTES", e[e.TYPE_UINT32 = 13] = "TYPE_UINT32", e[e.TYPE_ENUM = 14] = "TYPE_ENUM", e[e.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", e[e.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", e[e.TYPE_SINT32 = 17] = "TYPE_SINT32", e[e.TYPE_SINT64 = 18] = "TYPE_SINT64", e))(cs || {});
  $e.util.setEnumType(cs, "google.protobuf.Field.Kind", [{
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
  var Ts = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REQUIRED = 2] = "REQUIRED", e[e.REPEATED = 3] = "REPEATED", e))(Ts || {});
  $e.util.setEnumType(Ts, "google.protobuf.Field.Cardinality", [{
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
  const ps = class e extends M {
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
  ps.runtime = $e, ps.typeName = "google.protobuf.Enum", ps.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enumvalue",
    kind: "message",
    T: ks,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: gs,
    repeated: !0
  }, {
    no: 4,
    name: "source_context",
    kind: "message",
    T: ts
  }, {
    no: 5,
    name: "syntax",
    kind: "enum",
    T: $e.getEnumType(is)
  }, {
    no: 6,
    name: "edition",
    kind: "scalar",
    T: 9
  }]);
  const _s = class e extends M {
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
  _s.runtime = $e, _s.typeName = "google.protobuf.EnumValue", _s.fields = $e.util.newFieldList(() => [{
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
    T: gs,
    repeated: !0
  }]);
  let ks = _s;
  const us = class e extends M {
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
  us.runtime = $e, us.typeName = "google.protobuf.Option", us.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "message",
    T: Un
  }]);
  let gs = us;
  const Es = class e extends M {
    constructor(e) {
      super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = is.PROTO2, $e.util.initPartial(e, this);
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
  Es.runtime = $e, Es.typeName = "google.protobuf.Api", Es.fields = $e.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "methods",
    kind: "message",
    T: ys,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: gs,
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
    T: ts
  }, {
    no: 6,
    name: "mixins",
    kind: "message",
    T: Rs,
    repeated: !0
  }, {
    no: 7,
    name: "syntax",
    kind: "enum",
    T: $e.getEnumType(is)
  }]);