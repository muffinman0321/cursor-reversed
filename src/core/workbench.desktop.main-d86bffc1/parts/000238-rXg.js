rXg = W({
    "text-format.js"() {
      "use strict";

      I(), JMe(), WXe(), y0e();
    }
  }),
  sXg = W({
    "feature-set.js"() {
      "use strict";

      I(), gwn(), _Ti();
    }
  }),
  oXg,
  Col = W({
    "create-descriptor-set.js"() {
      "use strict";

      I(), gwn(), JMe(), Qsl(), Bkn(), rXg(), sXg(), y0e(), zXe(), oXg = {
        [F5.DOUBLE]: Wc.DOUBLE,
        [F5.FLOAT]: Wc.FLOAT,
        [F5.INT64]: Wc.INT64,
        [F5.UINT64]: Wc.UINT64,
        [F5.INT32]: Wc.INT32,
        [F5.FIXED64]: Wc.FIXED64,
        [F5.FIXED32]: Wc.FIXED32,
        [F5.BOOL]: Wc.BOOL,
        [F5.STRING]: Wc.STRING,
        [F5.GROUP]: void 0,
        [F5.MESSAGE]: void 0,
        [F5.BYTES]: Wc.BYTES,
        [F5.UINT32]: Wc.UINT32,
        [F5.ENUM]: void 0,
        [F5.SFIXED32]: Wc.SFIXED32,
        [F5.SFIXED64]: Wc.SFIXED64,
        [F5.SINT32]: Wc.SINT32,
        [F5.SINT64]: Wc.SINT64
      };
    }
  }),
  aXg = W({
    "create-registry.js"() {
      "use strict";

      I();
    }
  }),
  fwn,
  Mr,
  E9t = W({
    "timestamp_pb.js"() {
      "use strict";

      I(), Iee(), WXe(), Nve(), fwn = class qDt extends Cg {
        constructor(t) {
          super(), this.seconds = O5.zero, this.nanos = 0, S.util.initPartial(t, this);
        }
        fromJson(t, n) {
          if (typeof t != "string") throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${S.json.debug(t)}`);
          const i = t.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
          if (!i) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          const r = Date.parse(i[1] + "-" + i[2] + "-" + i[3] + "T" + i[4] + ":" + i[5] + ":" + i[6] + (i[8] ? i[8] : "Z"));
          if (Number.isNaN(r)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          if (r < Date.parse("0001-01-01T00:00:00Z") || r > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          return this.seconds = O5.parse(r / 1e3), this.nanos = 0, i[7] && (this.nanos = parseInt("1" + i[7] + "0".repeat(9 - i[7].length)) - 1e9), this;
        }
        toJson(t) {
          const n = Number(this.seconds) * 1e3;
          if (n < Date.parse("0001-01-01T00:00:00Z") || n > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
          let i = "Z";
          if (this.nanos > 0) {
            const r = (this.nanos + 1e9).toString().substring(1);
            r.substring(3) === "000000" ? i = "." + r.substring(0, 3) + "Z" : r.substring(6) === "000" ? i = "." + r.substring(0, 6) + "Z" : i = "." + r + "Z";
          }
          return new Date(n).toISOString().replace(".000Z", i);
        }
        toDate() {
          return new Date(Number(this.seconds) * 1e3 + Math.ceil(this.nanos / 1e6));
        }
        static now() {
          return qDt.fromDate(new Date());
        }
        static fromDate(t) {
          const n = t.getTime();
          return new qDt({
            seconds: O5.parse(Math.floor(n / 1e3)),
            nanos: n % 1e3 * 1e6
          });
        }
        static fromBinary(t, n) {
          return new qDt().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new qDt().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new qDt().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(qDt, t, n);
        }
      }, fwn.runtime = S, fwn.typeName = "google.protobuf.Timestamp", fwn.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "seconds",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "nanos",
        kind: "scalar",
        T: 5
      }]), Mr = fwn;
    }
  }),
  vwn,
  I9t,
  ums = W({
    "duration_pb.js"() {
      "use strict";

      I(), Iee(), WXe(), Nve(), vwn = class Lii extends Cg {
        constructor(t) {
          super(), this.seconds = O5.zero, this.nanos = 0, S.util.initPartial(t, this);
        }
        fromJson(t, n) {
          if (typeof t != "string") throw new Error(`cannot decode google.protobuf.Duration from JSON: ${S.json.debug(t)}`);
          const i = t.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
          if (i === null) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${S.json.debug(t)}`);
          const r = Number(i[1]);
          if (r > 315576e6 || r < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${S.json.debug(t)}`);
          if (this.seconds = O5.parse(r), typeof i[2] == "string") {
            const s = i[2] + "0".repeat(9 - i[2].length);
            this.nanos = parseInt(s), (r < 0 || Object.is(r, -0)) && (this.nanos = -this.nanos);
          }
          return this;
        }
        toJson(t) {
          if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
          let n = this.seconds.toString();
          if (this.nanos !== 0) {
            let i = Math.abs(this.nanos).toString();
            i = "0".repeat(9 - i.length) + i, i.substring(3) === "000000" ? i = i.substring(0, 3) : i.substring(6) === "000" && (i = i.substring(0, 6)), n += "." + i, this.nanos < 0 && Number(this.seconds) == 0 && (n = "-" + n);
          }
          return n + "s";
        }
        static fromBinary(t, n) {
          return new Lii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Lii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Lii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(Lii, t, n);
        }
      }, vwn.runtime = S, vwn.typeName = "google.protobuf.Duration", vwn.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "seconds",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "nanos",
        kind: "scalar",
        T: 5
      }]), I9t = vwn;
    }
  }),
  _wn,
  dms,
  hms = W({
    "any_pb.js"() {
      "use strict";

      I(), Iee(), Nve(), _wn = class Han extends Cg {
        constructor(t) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), S.util.initPartial(t, this);
        }
        toJson(t) {
          if (this.typeUrl === "") return {};
          const n = this.typeUrlToName(this.typeUrl),
            i = t?.typeRegistry?.findMessage(n);
          if (!i) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let s = i.fromBinary(this.value).toJson(t);
          return (n.startsWith("google.protobuf.") || s === null || Array.isArray(s) || typeof s != "object") && (s = {
            value: s
          }), s["@type"] = this.typeUrl, s;
        }
        fromJson(t, n) {
          if (t === null || Array.isArray(t) || typeof t != "object") throw new Error(`cannot decode message google.protobuf.Any from JSON: expected object but got ${t === null ? "null" : Array.isArray(t) ? "array" : typeof t}`);
          if (Object.keys(t).length == 0) return this;
          const i = t["@type"];
          if (typeof i != "string" || i == "") throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const r = this.typeUrlToName(i),
            s = n?.typeRegistry?.findMessage(r);
          if (!s) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${i} is not in the type registry`);
          let o;
          if (r.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(t, "value")) o = s.fromJson(t.value, n);else {
            const a = Object.assign({}, t);
            delete a["@type"], o = s.fromJson(a, n);
          }
          return this.packFrom(o), this;
        }
        packFrom(t) {
          this.value = t.toBinary(), this.typeUrl = this.typeNameToUrl(t.getType().typeName);
        }
        unpackTo(t) {
          return this.is(t.getType()) ? (t.fromBinary(this.value), !0) : !1;
        }
        unpack(t) {
          if (this.typeUrl === "") return;
          const n = t.findMessage(this.typeUrlToName(this.typeUrl));
          if (n) return n.fromBinary(this.value);
        }
        is(t) {
          if (this.typeUrl === "") return !1;
          const n = this.typeUrlToName(this.typeUrl);
          let i = "";
          return typeof t == "string" ? i = t : i = t.typeName, n === i;
        }
        typeNameToUrl(t) {
          return `type.googleapis.com/${t}`;
        }
        typeUrlToName(t) {
          if (!t.length) throw new Error(`invalid type url: ${t}`);
          const n = t.lastIndexOf("/"),
            i = n >= 0 ? t.substring(n + 1) : t;
          if (!i.length) throw new Error(`invalid type url: ${t}`);
          return i;
        }
        static pack(t) {
          const n = new Han();
          return n.packFrom(t), n;
        }
        static fromBinary(t, n) {
          return new Han().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Han().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Han().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(Han, t, n);
        }
      }, _wn.runtime = S, _wn.typeName = "google.protobuf.Any", _wn.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "type_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 12
      }]), dms = _wn;
    }
  }),
  bwn,
  JP,
  Tol = W({
    "empty_pb.js"() {
      "use strict";

      I(), Iee(), Nve(), bwn = class Nii extends Cg {
        constructor(t) {
          super(), S.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Nii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Nii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Nii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(Nii, t, n);
        }
      }, bwn.runtime = S, bwn.typeName = "google.protobuf.Empty", bwn.fields = S.util.newFieldList(() => []), JP = bwn;
    }
  }),
  GTi,
  Eol = W({
    "field_mask_pb.js"() {
      "use strict";

      I(), Iee(), Nve(), GTi = class Oii extends Cg {
        constructor(t) {
          super(), this.paths = [], S.util.initPartial(t, this);
        }
        toJson(t) {
          function n(i) {
            let r = !1;
            const s = [];
            for (let o = 0; o < i.length; o++) {
              let a = i.charAt(o);
              switch (a) {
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
                  s.push(a), r = !1;
                  break;
                default:
                  r && (r = !1, a = a.toUpperCase()), s.push(a);
                  break;
              }
            }
            return s.join("");
          }
          return this.paths.map(i => {
            if (i.match(/_[0-9]?_/g) || i.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + i + '" is irreversible');
            return n(i);
          }).join(",");
        }
        fromJson(t, n) {
          if (typeof t != "string") throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + S.json.debug(t));
          if (t === "") return this;
          function i(r) {
            if (r.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
            const s = r.replace(/[A-Z]/g, o => "_" + o.toLowerCase());
            return s[0] === "_" ? s.substring(1) : s;
          }
          return this.paths = t.split(",").map(i), this;
        }
        static fromBinary(t, n) {
          return new Oii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Oii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Oii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(Oii, t, n);
        }
      }, GTi.runtime = S, GTi.typeName = "google.protobuf.FieldMask", GTi.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    }
  }),
  ywn,
  Swn,
  rd,
  kwn,
  KU,
  wwn,
  pms,
  Cwn = W({
    "struct_pb.js"() {
      "use strict";

      I(), Nve(), Iee(), ywn = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(ywn || {}), S.util.setEnumType(ywn, "google.protobuf.NullValue", [{
        no: 0,
        name: "NULL_VALUE"
      }]), Swn = class Fii extends Cg {
        constructor(t) {
          super(), this.fields = {}, S.util.initPartial(t, this);
        }
        toJson(t) {
          const n = {};
          for (const [i, r] of Object.entries(this.fields)) n[i] = r.toJson(t);
          return n;
        }
        fromJson(t, n) {
          if (typeof t != "object" || t == null || Array.isArray(t)) throw new Error("cannot decode google.protobuf.Struct from JSON " + S.json.debug(t));
          for (const [i, r] of Object.entries(t)) this.fields[i] = KU.fromJson(r);
          return this;
        }
        static fromBinary(t, n) {
          return new Fii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Fii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Fii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(Fii, t, n);
        }
      }, Swn.runtime = S, Swn.typeName = "google.protobuf.Struct", Swn.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "fields",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: KU
        }
      }]), rd = Swn, kwn = class Bii extends Cg {
        constructor(t) {
          super(), this.kind = {
            case: void 0
          }, S.util.initPartial(t, this);
        }
        toJson(t) {
          switch (this.kind.case) {
            case "nullValue":
              return null;
            case "numberValue":
              if (!Number.isFinite(this.kind.value)) throw new Error("google.protobuf.Value cannot be NaN or Infinity");
              return this.kind.value;
            case "boolValue":
              return this.kind.value;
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
        fromJson(t, n) {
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
              t === null ? this.kind = {
                case: "nullValue",
                value: 0
              } : Array.isArray(t) ? this.kind = {
                case: "listValue",
                value: pms.fromJson(t)
              } : this.kind = {
                case: "structValue",
                value: rd.fromJson(t)
              };
              break;
            default:
              throw new Error("cannot decode google.protobuf.Value from JSON " + S.json.debug(t));
          }
          return this;
        }
        static fromBinary(t, n) {
          return new Bii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Bii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Bii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(Bii, t, n);
        }
      }, kwn.runtime = S, kwn.typeName = "google.protobuf.Value", kwn.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "null_value",
        kind: "enum",
        T: S.getEnumType(ywn),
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
        T: rd,
        oneof: "kind"
      }, {
        no: 6,
        name: "list_value",
        kind: "message",
        T: pms,
        oneof: "kind"
      }]), KU = kwn, wwn = class Uii extends Cg {
        constructor(t) {
          super(), this.values = [], S.util.initPartial(t, this);
        }
        toJson(t) {
          return this.values.map(n => n.toJson());
        }
        fromJson(t, n) {
          if (!Array.isArray(t)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + S.json.debug(t));
          for (let i of t) this.values.push(KU.fromJson(i));
          return this;
        }
        static fromBinary(t, n) {
          return new Uii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Uii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Uii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(Uii, t, n);
        }
      }, wwn.runtime = S, wwn.typeName = "google.protobuf.ListValue", wwn.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "values",
        kind: "message",
        T: KU,
        repeated: !0
      }]), pms = wwn;
    }
  }),
  x9t,
  A9t,
  R9t,
  M9t,
  D9t,
  P9t,
  L9t,
  N9t,
  O9t,
  Iol = W({
    "wrappers_pb.js"() {
      "use strict";

      I(), Iee(), Nve(), y0e(), WXe(), x9t = class $ii extends Cg {
        constructor(t) {
          super(), this.value = 0, S.util.initPartial(t, this);
        }
        toJson(t) {
          return S.json.writeScalar(Wc.DOUBLE, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = S.json.readScalar(Wc.DOUBLE, t);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.DoubleValue from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new $ii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new $ii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new $ii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals($ii, t, n);
        }
      }, x9t.runtime = S, x9t.typeName = "google.protobuf.DoubleValue", x9t.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 1
      }]), x9t.fieldWrapper = {
        wrapField(e) {
          return new x9t({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, A9t = class Hii extends Cg {
        constructor(t) {
          super(), this.value = 0, S.util.initPartial(t, this);
        }
        toJson(t) {
          return S.json.writeScalar(Wc.FLOAT, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = S.json.readScalar(Wc.FLOAT, t);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.FloatValue from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new Hii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Hii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Hii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(Hii, t, n);
        }
      }, A9t.runtime = S, A9t.typeName = "google.protobuf.FloatValue", A9t.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 2
      }]), A9t.fieldWrapper = {
        wrapField(e) {
          return new A9t({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, R9t = class Wii extends Cg {
        constructor(t) {
          super(), this.value = O5.zero, S.util.initPartial(t, this);
        }
        toJson(t) {
          return S.json.writeScalar(Wc.INT64, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = S.json.readScalar(Wc.INT64, t);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.Int64Value from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new Wii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Wii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Wii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(Wii, t, n);
        }
      }, R9t.runtime = S, R9t.typeName = "google.protobuf.Int64Value", R9t.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 3
      }]), R9t.fieldWrapper = {
        wrapField(e) {
          return new R9t({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, M9t = class Gii extends Cg {
        constructor(t) {
          super(), this.value = O5.zero, S.util.initPartial(t, this);
        }
        toJson(t) {
          return S.json.writeScalar(Wc.UINT64, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = S.json.readScalar(Wc.UINT64, t);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.UInt64Value from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new Gii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Gii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Gii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(Gii, t, n);
        }
      }, M9t.runtime = S, M9t.typeName = "google.protobuf.UInt64Value", M9t.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 4
      }]), M9t.fieldWrapper = {
        wrapField(e) {
          return new M9t({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, D9t = class jii extends Cg {
        constructor(t) {
          super(), this.value = 0, S.util.initPartial(t, this);
        }
        toJson(t) {
          return S.json.writeScalar(Wc.INT32, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = S.json.readScalar(Wc.INT32, t);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.Int32Value from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new jii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new jii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new jii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(jii, t, n);
        }
      }, D9t.runtime = S, D9t.typeName = "google.protobuf.Int32Value", D9t.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 5
      }]), D9t.fieldWrapper = {
        wrapField(e) {
          return new D9t({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, P9t = class Vii extends Cg {
        constructor(t) {
          super(), this.value = 0, S.util.initPartial(t, this);
        }
        toJson(t) {
          return S.json.writeScalar(Wc.UINT32, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = S.json.readScalar(Wc.UINT32, t);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.UInt32Value from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new Vii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Vii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Vii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(Vii, t, n);
        }
      }, P9t.runtime = S, P9t.typeName = "google.protobuf.UInt32Value", P9t.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 13
      }]), P9t.fieldWrapper = {
        wrapField(e) {
          return new P9t({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, L9t = class qii extends Cg {
        constructor(t) {
          super(), this.value = !1, S.util.initPartial(t, this);
        }
        toJson(t) {
          return S.json.writeScalar(Wc.BOOL, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = S.json.readScalar(Wc.BOOL, t);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.BoolValue from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new qii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new qii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new qii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(qii, t, n);
        }
      }, L9t.runtime = S, L9t.typeName = "google.protobuf.BoolValue", L9t.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 8
      }]), L9t.fieldWrapper = {
        wrapField(e) {
          return new L9t({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, N9t = class zii extends Cg {
        constructor(t) {
          super(), this.value = "", S.util.initPartial(t, this);
        }
        toJson(t) {
          return S.json.writeScalar(Wc.STRING, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = S.json.readScalar(Wc.STRING, t);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.StringValue from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new zii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new zii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new zii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(zii, t, n);
        }
      }, N9t.runtime = S, N9t.typeName = "google.protobuf.StringValue", N9t.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
      }]), N9t.fieldWrapper = {
        wrapField(e) {
          return new N9t({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, O9t = class Kii extends Cg {
        constructor(t) {
          super(), this.value = new Uint8Array(0), S.util.initPartial(t, this);
        }
        toJson(t) {
          return S.json.writeScalar(Wc.BYTES, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = S.json.readScalar(Wc.BYTES, t);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.BytesValue from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new Kii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Kii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Kii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return S.util.equals(Kii, t, n);
        }
      }, O9t.runtime = S, O9t.typeName = "google.protobuf.BytesValue", O9t.fields = S.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 12
      }]), O9t.fieldWrapper = {
        wrapField(e) {
          return new O9t({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      };
    }
  }),
  cXg,
  lXg = W({
    "create-registry-from-desc.js"() {
      "use strict";

      I(), JMe(), Nve(), wTi(), Bkn(), E9t(), ums(), hms(), Tol(), Eol(), Cwn(), jps(), Iol(), gwn(), Col(), zXe(), cXg = [gsl(ywn)];
    }
  })