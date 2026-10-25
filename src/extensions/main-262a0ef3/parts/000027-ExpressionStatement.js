eo.runtime = Pa, eo.typeName = "google.protobuf.SourceCodeInfo.Location", eo.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 5,
    repeated: !0,
    packed: !0
  }, {
    no: 2,
    name: "span",
    kind: "scalar",
    T: 5,
    repeated: !0,
    packed: !0
  }, {
    no: 3,
    name: "leading_comments",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "trailing_comments",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "leading_detached_comments",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  let no = eo;
  const ao = class e extends ln {
    constructor(e) {
      super(), this.annotation = [], Pa.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Pa.util.equals(e, n, a);
    }
  };
  ao.runtime = Pa, ao.typeName = "google.protobuf.GeneratedCodeInfo", ao.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "annotation",
    kind: "message",
    T: to,
    repeated: !0
  }]);
  let so = ao;
  const oo = class e extends ln {
    constructor(e) {
      super(), this.path = [], Pa.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Pa.util.equals(e, n, a);
    }
  };
  oo.runtime = Pa, oo.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", oo.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 5,
    repeated: !0,
    packed: !0
  }, {
    no: 2,
    name: "source_file",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "begin",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "end",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "semantic",
    kind: "enum",
    T: Pa.getEnumType(ro),
    opt: !0
  }]);
  let to = oo;
  var ro = (e => (e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS", e))(ro || {});
  Pa.util.setEnumType(ro, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
    no: 0,
    name: "NONE"
  }, {
    no: 1,
    name: "SET"
  }, {
    no: 2,
    name: "ALIAS"
  }]);
  za.DOUBLE, hn.DOUBLE, za.FLOAT, hn.FLOAT, za.INT64, hn.INT64, za.UINT64, hn.UINT64, za.INT32, hn.INT32, za.FIXED64, hn.FIXED64, za.FIXED32, hn.FIXED32, za.BOOL, hn.BOOL, za.STRING, hn.STRING, za.GROUP, za.MESSAGE, za.BYTES, hn.BYTES, za.UINT32, hn.UINT32, za.ENUM, za.SFIXED32, hn.SFIXED32, za.SFIXED64, hn.SFIXED64, za.SINT32, hn.SINT32, za.SINT64, hn.SINT64;
  const io = class e extends ln {
    constructor(e) {
      super(), this.seconds = vn.zero, this.nanos = 0, Da.util.initPartial(e, this);
    }
    fromJson(e, n) {
      if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${Da.json.debug(e)}`);
      const a = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
      if (!a) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      const s = Date.parse(a[1] + "-" + a[2] + "-" + a[3] + "T" + a[4] + ":" + a[5] + ":" + a[6] + (a[8] ? a[8] : "Z"));
      if (Number.isNaN(s)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      if (s < Date.parse("0001-01-01T00:00:00Z") || s > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      return this.seconds = vn.parse(s / 1e3), this.nanos = 0, a[7] && (this.nanos = parseInt("1" + a[7] + "0".repeat(9 - a[7].length)) - 1e9), this;
    }
    toJson(e) {
      const n = 1e3 * Number(this.seconds);
      if (n < Date.parse("0001-01-01T00:00:00Z") || n > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
      let a = "Z";
      if (this.nanos > 0) {
        const e = (this.nanos + 1e9).toString().substring(1);
        a = "000000" === e.substring(3) ? "." + e.substring(0, 3) + "Z" : "000" === e.substring(6) ? "." + e.substring(0, 6) + "Z" : "." + e + "Z";
      }
      return new Date(n).toISOString().replace(".000Z", a);
    }
    toDate() {
      return new Date(1e3 * Number(this.seconds) + Math.ceil(this.nanos / 1e6));
    }
    static now() {
      return e.fromDate(new Date());
    }
    static fromDate(n) {
      const a = n.getTime();
      return new e({
        seconds: vn.parse(Math.floor(a / 1e3)),
        nanos: a % 1e3 * 1e6
      });
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  io.runtime = Da, io.typeName = "google.protobuf.Timestamp", io.fields = Da.util.newFieldList(() => [{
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
  let mo = io;
  const lo = class e extends ln {
    constructor(e) {
      super(), this.seconds = vn.zero, this.nanos = 0, Da.util.initPartial(e, this);
    }
    fromJson(e, n) {
      if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${Da.json.debug(e)}`);
      const a = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
      if (null === a) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${Da.json.debug(e)}`);
      const s = Number(a[1]);
      if (s > 315576e6 || s < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${Da.json.debug(e)}`);
      if (this.seconds = vn.parse(s), "string" == typeof a[2]) {
        const e = a[2] + "0".repeat(9 - a[2].length);
        this.nanos = parseInt(e), (s < 0 || Object.is(s, -0)) && (this.nanos = -this.nanos);
      }
      return this;
    }
    toJson(e) {
      if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
      let n = this.seconds.toString();
      if (0 !== this.nanos) {
        let e = Math.abs(this.nanos).toString();
        e = "0".repeat(9 - e.length) + e, "000000" === e.substring(3) ? e = e.substring(0, 3) : "000" === e.substring(6) && (e = e.substring(0, 6)), n += "." + e, this.nanos < 0 && 0 == Number(this.seconds) && (n = "-" + n);
      }
      return n + "s";
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  lo.runtime = Da, lo.typeName = "google.protobuf.Duration", lo.fields = Da.util.newFieldList(() => [{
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
  const co = class e extends ln {
    constructor(e) {
      super(), this.typeUrl = "", this.value = new Uint8Array(0), Da.util.initPartial(e, this);
    }
    toJson(e) {
      if ("" === this.typeUrl) return {};
      const n = this.typeUrlToName(this.typeUrl),
        a = e?.typeRegistry?.findMessage(n);
      if (!a) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
      let s = a.fromBinary(this.value).toJson(e);
      return (n.startsWith("google.protobuf.") || null === s || Array.isArray(s) || "object" != typeof s) && (s = {
        value: s
      }), s["@type"] = this.typeUrl, s;
    }
    fromJson(e, n) {
      if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
      if (0 == Object.keys(e).length) return this;
      const a = e["@type"];
      if ("string" != typeof a || "" == a) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
      const s = this.typeUrlToName(a),
        o = n?.typeRegistry?.findMessage(s);
      if (!o) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${a} is not in the type registry`);
      let t;
      if (s.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) t = o.fromJson(e.value, n);else {
        const a = Object.assign({}, e);
        delete a["@type"], t = o.fromJson(a, n);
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
      const n = e.findMessage(this.typeUrlToName(this.typeUrl));
      return n ? n.fromBinary(this.value) : void 0;
    }
    is(e) {
      if ("" === this.typeUrl) return !1;
      const n = this.typeUrlToName(this.typeUrl);
      let a = "";
      return a = "string" == typeof e ? e : e.typeName, n === a;
    }
    typeNameToUrl(e) {
      return `type.googleapis.com/${e}`;
    }
    typeUrlToName(e) {
      if (!e.length) throw new Error(`invalid type url: ${e}`);
      const n = e.lastIndexOf("/"),
        a = n >= 0 ? e.substring(n + 1) : e;
      if (!a.length) throw new Error(`invalid type url: ${e}`);
      return a;
    }
    static pack(n) {
      const a = new e();
      return a.packFrom(n), a;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  co.runtime = Da, co.typeName = "google.protobuf.Any", co.fields = Da.util.newFieldList(() => [{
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
  let To = co;
  const po = class e extends ln {
    constructor(e) {
      super(), Da.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  po.runtime = Da, po.typeName = "google.protobuf.Empty", po.fields = Da.util.newFieldList(() => []);
  let uo = po;
  const _o = class e extends ln {
    constructor(e) {
      super(), this.paths = [], Da.util.initPartial(e, this);
    }
    toJson(e) {
      return this.paths.map(e => {
        if (e.match(/_[0-9]?_/g) || e.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + e + '" is irreversible');
        return function (e) {
          let n = !1;
          const a = [];
          for (let s = 0; s < e.length; s++) {
            let o = e.charAt(s);
            switch (o) {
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
                a.push(o), n = !1;
                break;
              default:
                n && (n = !1, o = o.toUpperCase()), a.push(o);
            }
          }
          return a.join("");
        }(e);
      }).join(",");
    }
    fromJson(e, n) {
      if ("string" != typeof e) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + Da.json.debug(e));
      if ("" === e) return this;
      return this.paths = e.split(",").map((function (e) {
        if (e.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
        const n = e.replace(/[A-Z]/g, e => "_" + e.toLowerCase());
        return "_" === n[0] ? n.substring(1) : n;
      })), this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  _o.runtime = Da, _o.typeName = "google.protobuf.FieldMask", _o.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  var ko = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(ko || {});
  Da.util.setEnumType(ko, "google.protobuf.NullValue", [{
    no: 0,
    name: "NULL_VALUE"
  }]);
  const go = class e extends ln {
    constructor(e) {
      super(), this.fields = {}, Da.util.initPartial(e, this);
    }
    toJson(e) {
      const n = {};
      for (const [a, s] of Object.entries(this.fields)) n[a] = s.toJson(e);
      return n;
    }
    fromJson(e, n) {
      if ("object" != typeof e || null == e || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + Da.json.debug(e));
      for (const [n, a] of Object.entries(e)) this.fields[n] = vo.fromJson(a);
      return this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  go.runtime = Da, go.typeName = "google.protobuf.Struct", go.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "fields",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: vo
    }
  }]);
  let fo = go;
  const Eo = class e extends ln {
    constructor(e) {
      super(), this.kind = {
        case: void 0
      }, Da.util.initPartial(e, this);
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
            value: yo.fromJson(e)
          } : this.kind = {
            case: "structValue",
            value: fo.fromJson(e)
          };
          break;
        default:
          throw new Error("cannot decode google.protobuf.Value from JSON " + Da.json.debug(e));
      }
      return this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Eo.runtime = Da, Eo.typeName = "google.protobuf.Value", Eo.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "null_value",
    kind: "enum",
    T: Da.getEnumType(ko),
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
    T: fo,
    oneof: "kind"
  }, {
    no: 6,
    name: "list_value",
    kind: "message",
    T: yo,
    oneof: "kind"
  }]);
  let vo = Eo;
  const ho = class e extends ln {
    constructor(e) {
      super(), this.values = [], Da.util.initPartial(e, this);
    }
    toJson(e) {
      return this.values.map(e => e.toJson());
    }
    fromJson(e, n) {
      if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + Da.json.debug(e));
      for (let n of e) this.values.push(vo.fromJson(n));
      return this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  ho.runtime = Da, ho.typeName = "google.protobuf.ListValue", ho.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "values",
    kind: "message",
    T: vo,
    repeated: !0
  }]);
  let yo = ho;
  const No = class e extends ln {
    constructor(e) {
      super(), this.value = 0, Da.util.initPartial(e, this);
    }
    toJson(e) {
      return Da.json.writeScalar(hn.DOUBLE, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = Da.json.readScalar(hn.DOUBLE, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.DoubleValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  No.runtime = Da, No.typeName = "google.protobuf.DoubleValue", No.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 1
  }]), No.fieldWrapper = {
    wrapField: e => new No({
      value: e
    }),
    unwrapField: e => e.value
  };
  const So = class e extends ln {
    constructor(e) {
      super(), this.value = 0, Da.util.initPartial(e, this);
    }
    toJson(e) {
      return Da.json.writeScalar(hn.FLOAT, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = Da.json.readScalar(hn.FLOAT, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.FloatValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  So.runtime = Da, So.typeName = "google.protobuf.FloatValue", So.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 2
  }]), So.fieldWrapper = {
    wrapField: e => new So({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Io = class e extends ln {
    constructor(e) {
      super(), this.value = vn.zero, Da.util.initPartial(e, this);
    }
    toJson(e) {
      return Da.json.writeScalar(hn.INT64, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = Da.json.readScalar(hn.INT64, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.Int64Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Io.runtime = Da, Io.typeName = "google.protobuf.Int64Value", Io.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 3
  }]), Io.fieldWrapper = {
    wrapField: e => new Io({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Ro = class e extends ln {
    constructor(e) {
      super(), this.value = vn.zero, Da.util.initPartial(e, this);
    }
    toJson(e) {
      return Da.json.writeScalar(hn.UINT64, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = Da.json.readScalar(hn.UINT64, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.UInt64Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Ro.runtime = Da, Ro.typeName = "google.protobuf.UInt64Value", Ro.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 4
  }]), Ro.fieldWrapper = {
    wrapField: e => new Ro({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Co = class e extends ln {
    constructor(e) {
      super(), this.value = 0, Da.util.initPartial(e, this);
    }
    toJson(e) {
      return Da.json.writeScalar(hn.INT32, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = Da.json.readScalar(hn.INT32, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.Int32Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Co.runtime = Da, Co.typeName = "google.protobuf.Int32Value", Co.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 5
  }]), Co.fieldWrapper = {
    wrapField: e => new Co({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Oo = class e extends ln {
    constructor(e) {
      super(), this.value = 0, Da.util.initPartial(e, this);
    }
    toJson(e) {
      return Da.json.writeScalar(hn.UINT32, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = Da.json.readScalar(hn.UINT32, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.UInt32Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Oo.runtime = Da, Oo.typeName = "google.protobuf.UInt32Value", Oo.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 13
  }]), Oo.fieldWrapper = {
    wrapField: e => new Oo({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Mo = class e extends ln {
    constructor(e) {
      super(), this.value = !1, Da.util.initPartial(e, this);
    }
    toJson(e) {
      return Da.json.writeScalar(hn.BOOL, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = Da.json.readScalar(hn.BOOL, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.BoolValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Mo.runtime = Da, Mo.typeName = "google.protobuf.BoolValue", Mo.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 8
  }]), Mo.fieldWrapper = {
    wrapField: e => new Mo({
      value: e
    }),
    unwrapField: e => e.value
  };
  const bo = class e extends ln {
    constructor(e) {
      super(), this.value = "", Da.util.initPartial(e, this);
    }
    toJson(e) {
      return Da.json.writeScalar(hn.STRING, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = Da.json.readScalar(hn.STRING, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.StringValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  bo.runtime = Da, bo.typeName = "google.protobuf.StringValue", bo.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 9
  }]), bo.fieldWrapper = {
    wrapField: e => new bo({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Do = class e extends ln {
    constructor(e) {
      super(), this.value = new Uint8Array(0), Da.util.initPartial(e, this);
    }
    toJson(e) {
      return Da.json.writeScalar(hn.BYTES, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = Da.json.readScalar(hn.BYTES, e);
      } catch (e) {
        let n = 'cannot decode message google.protobuf.BytesValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
      }
      return this;
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Do.runtime = Da, Do.typeName = "google.protobuf.BytesValue", Do.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 12
  }]), Do.fieldWrapper = {
    wrapField: e => new Do({
      value: e
    }),
    unwrapField: e => e.value
  };
  sn(ko);
  const Po = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Pa.util.equals(e, n, a);
    }
  };
  Po.runtime = Pa, Po.typeName = "google.protobuf.compiler.Version", Po.fields = Pa.util.newFieldList(() => [{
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
  let Ao = Po;
  const wo = class e extends ln {
    constructor(e) {
      super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], Pa.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Pa.util.equals(e, n, a);
    }
  };
  wo.runtime = Pa, wo.typeName = "google.protobuf.compiler.CodeGeneratorRequest", wo.fields = Pa.util.newFieldList(() => [{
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
    T: Ua,
    repeated: !0
  }, {
    no: 17,
    name: "source_file_descriptors",
    kind: "message",
    T: Ua,
    repeated: !0
  }, {
    no: 3,
    name: "compiler_version",
    kind: "message",
    T: Ao,
    opt: !0
  }]);
  const Fo = class e extends ln {
    constructor(e) {
      super(), this.file = [], Pa.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Pa.util.equals(e, n, a);
    }
  };
  Fo.runtime = Pa, Fo.typeName = "google.protobuf.compiler.CodeGeneratorResponse", Fo.fields = Pa.util.newFieldList(() => [{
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
    T: xo,
    repeated: !0
  }]);
  var Lo = (e => (e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", e))(Lo || {});
  Pa.util.setEnumType(Lo, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
    no: 0,
    name: "FEATURE_NONE"
  }, {
    no: 1,
    name: "FEATURE_PROTO3_OPTIONAL"
  }, {
    no: 2,
    name: "FEATURE_SUPPORTS_EDITIONS"
  }]);
  const Uo = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Pa.util.equals(e, n, a);
    }
  };
  Uo.runtime = Pa, Uo.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", Uo.fields = Pa.util.newFieldList(() => [{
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
    T: so,
    opt: !0
  }]);
  let xo = Uo;
  const Bo = class e extends ln {
    constructor(e) {
      super(), this.fileName = "", Da.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Bo.runtime = Da, Bo.typeName = "google.protobuf.SourceContext", Bo.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "file_name",
    kind: "scalar",
    T: 9
  }]);
  let Go = Bo;
  var qo = (e => (e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS", e))(qo || {});
  Da.util.setEnumType(qo, "google.protobuf.Syntax", [{
    no: 0,
    name: "SYNTAX_PROTO2"
  }, {
    no: 1,
    name: "SYNTAX_PROTO3"
  }, {
    no: 2,
    name: "SYNTAX_EDITIONS"
  }]);
  const Yo = class e extends ln {
    constructor(e) {
      super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", Da.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Yo.runtime = Da, Yo.typeName = "google.protobuf.Type", Yo.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "fields",
    kind: "message",
    T: Jo,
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
    T: zo,
    repeated: !0
  }, {
    no: 5,
    name: "source_context",
    kind: "message",
    T: Go
  }, {
    no: 6,
    name: "syntax",
    kind: "enum",
    T: Da.getEnumType(qo)
  }, {
    no: 7,
    name: "edition",
    kind: "scalar",
    T: 9
  }]);
  const Vo = class e extends ln {
    constructor(e) {
      super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", Da.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Vo.runtime = Da, Vo.typeName = "google.protobuf.Field", Vo.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: Da.getEnumType(Ko)
  }, {
    no: 2,
    name: "cardinality",
    kind: "enum",
    T: Da.getEnumType(jo)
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
    T: zo,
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
  let Jo = Vo;
  var Ko = (e => (e[e.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", e[e.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", e[e.TYPE_FLOAT = 2] = "TYPE_FLOAT", e[e.TYPE_INT64 = 3] = "TYPE_INT64", e[e.TYPE_UINT64 = 4] = "TYPE_UINT64", e[e.TYPE_INT32 = 5] = "TYPE_INT32", e[e.TYPE_FIXED64 = 6] = "TYPE_FIXED64", e[e.TYPE_FIXED32 = 7] = "TYPE_FIXED32", e[e.TYPE_BOOL = 8] = "TYPE_BOOL", e[e.TYPE_STRING = 9] = "TYPE_STRING", e[e.TYPE_GROUP = 10] = "TYPE_GROUP", e[e.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", e[e.TYPE_BYTES = 12] = "TYPE_BYTES", e[e.TYPE_UINT32 = 13] = "TYPE_UINT32", e[e.TYPE_ENUM = 14] = "TYPE_ENUM", e[e.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", e[e.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", e[e.TYPE_SINT32 = 17] = "TYPE_SINT32", e[e.TYPE_SINT64 = 18] = "TYPE_SINT64", e))(Ko || {});