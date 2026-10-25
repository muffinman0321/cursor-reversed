$o1 = L({
    "text-format.js"() {
      "use strict";

      E(), A$e(), Obt(), t6e();
    }
  }),
  Ho1 = L({
    "feature-set.js"() {
      "use strict";

      E(), Mii(), q0r();
    }
  }),
  Wo1,
  ZId = L({
    "create-descriptor-set.js"() {
      "use strict";

      E(), Mii(), A$e(), EId(), tii(), $o1(), Ho1(), t6e(), $bt(), Wo1 = {
        [Nj.DOUBLE]: Gc.DOUBLE,
        [Nj.FLOAT]: Gc.FLOAT,
        [Nj.INT64]: Gc.INT64,
        [Nj.UINT64]: Gc.UINT64,
        [Nj.INT32]: Gc.INT32,
        [Nj.FIXED64]: Gc.FIXED64,
        [Nj.FIXED32]: Gc.FIXED32,
        [Nj.BOOL]: Gc.BOOL,
        [Nj.STRING]: Gc.STRING,
        [Nj.GROUP]: void 0,
        [Nj.MESSAGE]: void 0,
        [Nj.BYTES]: Gc.BYTES,
        [Nj.UINT32]: Gc.UINT32,
        [Nj.ENUM]: void 0,
        [Nj.SFIXED32]: Gc.SFIXED32,
        [Nj.SFIXED64]: Gc.SFIXED64,
        [Nj.SINT32]: Gc.SINT32,
        [Nj.SINT64]: Gc.SINT64
      };
    }
  }),
  Go1 = L({
    "create-registry.js"() {
      "use strict";

      E();
    }
  }),
  Dii,
  Fs,
  Ffn = L({
    "timestamp_pb.js"() {
      "use strict";

      E(), Gde(), Obt(), PAe(), Dii = class Xan extends Rm {
        constructor(e) {
          super(), this.seconds = X9.zero, this.nanos = 0, x.util.initPartial(e, this);
        }
        fromJson(e, n) {
          if (typeof e != "string") throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${x.json.debug(e)}`);
          const i = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
          if (!i) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          const r = Date.parse(i[1] + "-" + i[2] + "-" + i[3] + "T" + i[4] + ":" + i[5] + ":" + i[6] + (i[8] ? i[8] : "Z"));
          if (Number.isNaN(r)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          if (r < Date.parse("0001-01-01T00:00:00Z") || r > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          return this.seconds = X9.parse(r / 1e3), this.nanos = 0, i[7] && (this.nanos = parseInt("1" + i[7] + "0".repeat(9 - i[7].length)) - 1e9), this;
        }
        toJson(e) {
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
          return Xan.fromDate(new Date());
        }
        static fromDate(e) {
          const n = e.getTime();
          return new Xan({
            seconds: X9.parse(Math.floor(n / 1e3)),
            nanos: n % 1e3 * 1e6
          });
        }
        static fromBinary(e, n) {
          return new Xan().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Xan().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Xan().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Xan, e, n);
        }
      }, Dii.runtime = x, Dii.typeName = "google.protobuf.Timestamp", Dii.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "seconds",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "nanos",
        kind: "scalar",
        T: 5
      }]), Fs = Dii;
    }
  }),
  Nii,
  Bfn,
  c9o = L({
    "duration_pb.js"() {
      "use strict";

      E(), Gde(), Obt(), PAe(), Nii = class Onr extends Rm {
        constructor(e) {
          super(), this.seconds = X9.zero, this.nanos = 0, x.util.initPartial(e, this);
        }
        fromJson(e, n) {
          if (typeof e != "string") throw new Error(`cannot decode google.protobuf.Duration from JSON: ${x.json.debug(e)}`);
          const i = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
          if (i === null) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${x.json.debug(e)}`);
          const r = Number(i[1]);
          if (r > 315576e6 || r < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${x.json.debug(e)}`);
          if (this.seconds = X9.parse(r), typeof i[2] == "string") {
            const s = i[2] + "0".repeat(9 - i[2].length);
            this.nanos = parseInt(s), (r < 0 || Object.is(r, -0)) && (this.nanos = -this.nanos);
          }
          return this;
        }
        toJson(e) {
          if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
          let n = this.seconds.toString();
          if (this.nanos !== 0) {
            let i = Math.abs(this.nanos).toString();
            i = "0".repeat(9 - i.length) + i, i.substring(3) === "000000" ? i = i.substring(0, 3) : i.substring(6) === "000" && (i = i.substring(0, 6)), n += "." + i, this.nanos < 0 && Number(this.seconds) == 0 && (n = "-" + n);
          }
          return n + "s";
        }
        static fromBinary(e, n) {
          return new Onr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Onr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Onr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Onr, e, n);
        }
      }, Nii.runtime = x, Nii.typeName = "google.protobuf.Duration", Nii.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "seconds",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "nanos",
        kind: "scalar",
        T: 5
      }]), Bfn = Nii;
    }
  }),
  Lii,
  u9o,
  d9o = L({
    "any_pb.js"() {
      "use strict";

      E(), Gde(), PAe(), Lii = class uGn extends Rm {
        constructor(e) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), x.util.initPartial(e, this);
        }
        toJson(e) {
          if (this.typeUrl === "") return {};
          const n = this.typeUrlToName(this.typeUrl),
            i = e?.typeRegistry?.findMessage(n);
          if (!i) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let s = i.fromBinary(this.value).toJson(e);
          return (n.startsWith("google.protobuf.") || s === null || Array.isArray(s) || typeof s != "object") && (s = {
            value: s
          }), s["@type"] = this.typeUrl, s;
        }
        fromJson(e, n) {
          if (e === null || Array.isArray(e) || typeof e != "object") throw new Error(`cannot decode message google.protobuf.Any from JSON: expected object but got ${e === null ? "null" : Array.isArray(e) ? "array" : typeof e}`);
          if (Object.keys(e).length == 0) return this;
          const i = e["@type"];
          if (typeof i != "string" || i == "") throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const r = this.typeUrlToName(i),
            s = n?.typeRegistry?.findMessage(r);
          if (!s) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${i} is not in the type registry`);
          let o;
          if (r.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) o = s.fromJson(e.value, n);else {
            const a = Object.assign({}, e);
            delete a["@type"], o = s.fromJson(a, n);
          }
          return this.packFrom(o), this;
        }
        packFrom(e) {
          this.value = e.toBinary(), this.typeUrl = this.typeNameToUrl(e.getType().typeName);
        }
        unpackTo(e) {
          return this.is(e.getType()) ? (e.fromBinary(this.value), !0) : !1;
        }
        unpack(e) {
          if (this.typeUrl === "") return;
          const n = e.findMessage(this.typeUrlToName(this.typeUrl));
          if (n) return n.fromBinary(this.value);
        }
        is(e) {
          if (this.typeUrl === "") return !1;
          const n = this.typeUrlToName(this.typeUrl);
          let i = "";
          return typeof e == "string" ? i = e : i = e.typeName, n === i;
        }
        typeNameToUrl(e) {
          return `type.googleapis.com/${e}`;
        }
        typeUrlToName(e) {
          if (!e.length) throw new Error(`invalid type url: ${e}`);
          const n = e.lastIndexOf("/"),
            i = n >= 0 ? e.substring(n + 1) : e;
          if (!i.length) throw new Error(`invalid type url: ${e}`);
          return i;
        }
        static pack(e) {
          const n = new uGn();
          return n.packFrom(e), n;
        }
        static fromBinary(e, n) {
          return new uGn().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new uGn().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new uGn().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(uGn, e, n);
        }
      }, Lii.runtime = x, Lii.typeName = "google.protobuf.Any", Lii.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "type_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 12
      }]), u9o = Lii;
    }
  }),
  Oii,
  P6,
  JId = L({
    "empty_pb.js"() {
      "use strict";

      E(), Gde(), PAe(), Oii = class Fnr extends Rm {
        constructor(e) {
          super(), x.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Fnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Fnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Fnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Fnr, e, n);
        }
      }, Oii.runtime = x, Oii.typeName = "google.protobuf.Empty", Oii.fields = x.util.newFieldList(() => []), P6 = Oii;
    }
  }),
  gwr,
  exd = L({
    "field_mask_pb.js"() {
      "use strict";

      E(), Gde(), PAe(), gwr = class Bnr extends Rm {
        constructor(e) {
          super(), this.paths = [], x.util.initPartial(e, this);
        }
        toJson(e) {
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
        fromJson(e, n) {
          if (typeof e != "string") throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + x.json.debug(e));
          if (e === "") return this;
          function i(r) {
            if (r.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
            const s = r.replace(/[A-Z]/g, o => "_" + o.toLowerCase());
            return s[0] === "_" ? s.substring(1) : s;
          }
          return this.paths = e.split(",").map(i), this;
        }
        static fromBinary(e, n) {
          return new Bnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Bnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Bnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Bnr, e, n);
        }
      }, gwr.runtime = x, gwr.typeName = "google.protobuf.FieldMask", gwr.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    }
  }),
  Fii,
  Bii,
  _h,
  Uii,
  Lj,
  jii,
  h9o,
  $ii = L({
    "struct_pb.js"() {
      "use strict";

      E(), PAe(), Gde(), Fii = (t => (t[t.NULL_VALUE = 0] = "NULL_VALUE", t))(Fii || {}), x.util.setEnumType(Fii, "google.protobuf.NullValue", [{
        no: 0,
        name: "NULL_VALUE"
      }]), Bii = class Unr extends Rm {
        constructor(e) {
          super(), this.fields = {}, x.util.initPartial(e, this);
        }
        toJson(e) {
          const n = {};
          for (const [i, r] of Object.entries(this.fields)) n[i] = r.toJson(e);
          return n;
        }
        fromJson(e, n) {
          if (typeof e != "object" || e == null || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + x.json.debug(e));
          for (const [i, r] of Object.entries(e)) this.fields[i] = Lj.fromJson(r);
          return this;
        }
        static fromBinary(e, n) {
          return new Unr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Unr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Unr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Unr, e, n);
        }
      }, Bii.runtime = x, Bii.typeName = "google.protobuf.Struct", Bii.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "fields",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: Lj
        }
      }]), _h = Bii, Uii = class jnr extends Rm {
        constructor(e) {
          super(), this.kind = {
            case: void 0
          }, x.util.initPartial(e, this);
        }
        toJson(e) {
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
              e === null ? this.kind = {
                case: "nullValue",
                value: 0
              } : Array.isArray(e) ? this.kind = {
                case: "listValue",
                value: h9o.fromJson(e)
              } : this.kind = {
                case: "structValue",
                value: _h.fromJson(e)
              };
              break;
            default:
              throw new Error("cannot decode google.protobuf.Value from JSON " + x.json.debug(e));
          }
          return this;
        }
        static fromBinary(e, n) {
          return new jnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new jnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new jnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(jnr, e, n);
        }
      }, Uii.runtime = x, Uii.typeName = "google.protobuf.Value", Uii.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "null_value",
        kind: "enum",
        T: x.getEnumType(Fii),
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
        T: _h,
        oneof: "kind"
      }, {
        no: 6,
        name: "list_value",
        kind: "message",
        T: h9o,
        oneof: "kind"
      }]), Lj = Uii, jii = class $nr extends Rm {
        constructor(e) {
          super(), this.values = [], x.util.initPartial(e, this);
        }
        toJson(e) {
          return this.values.map(n => n.toJson());
        }
        fromJson(e, n) {
          if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + x.json.debug(e));
          for (let i of e) this.values.push(Lj.fromJson(i));
          return this;
        }
        static fromBinary(e, n) {
          return new $nr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new $nr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new $nr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals($nr, e, n);
        }
      }, jii.runtime = x, jii.typeName = "google.protobuf.ListValue", jii.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "values",
        kind: "message",
        T: Lj,
        repeated: !0
      }]), h9o = jii;
    }
  }),
  Ufn,
  jfn,
  $fn,
  Hfn,
  Wfn,
  Gfn,
  qfn,
  zfn,
  Vfn,
  txd = L({
    "wrappers_pb.js"() {
      "use strict";

      E(), Gde(), PAe(), t6e(), Obt(), Ufn = class Hnr extends Rm {
        constructor(e) {
          super(), this.value = 0, x.util.initPartial(e, this);
        }
        toJson(e) {
          return x.json.writeScalar(Gc.DOUBLE, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = x.json.readScalar(Gc.DOUBLE, e);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.DoubleValue from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new Hnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Hnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Hnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Hnr, e, n);
        }
      }, Ufn.runtime = x, Ufn.typeName = "google.protobuf.DoubleValue", Ufn.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 1
      }]), Ufn.fieldWrapper = {
        wrapField(t) {
          return new Ufn({
            value: t
          });
        },
        unwrapField(t) {
          return t.value;
        }
      }, jfn = class Wnr extends Rm {
        constructor(e) {
          super(), this.value = 0, x.util.initPartial(e, this);
        }
        toJson(e) {
          return x.json.writeScalar(Gc.FLOAT, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = x.json.readScalar(Gc.FLOAT, e);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.FloatValue from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new Wnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Wnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Wnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Wnr, e, n);
        }
      }, jfn.runtime = x, jfn.typeName = "google.protobuf.FloatValue", jfn.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 2
      }]), jfn.fieldWrapper = {
        wrapField(t) {
          return new jfn({
            value: t
          });
        },
        unwrapField(t) {
          return t.value;
        }
      }, $fn = class Gnr extends Rm {
        constructor(e) {
          super(), this.value = X9.zero, x.util.initPartial(e, this);
        }
        toJson(e) {
          return x.json.writeScalar(Gc.INT64, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = x.json.readScalar(Gc.INT64, e);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.Int64Value from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new Gnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Gnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Gnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Gnr, e, n);
        }
      }, $fn.runtime = x, $fn.typeName = "google.protobuf.Int64Value", $fn.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 3
      }]), $fn.fieldWrapper = {
        wrapField(t) {
          return new $fn({
            value: t
          });
        },
        unwrapField(t) {
          return t.value;
        }
      }, Hfn = class qnr extends Rm {
        constructor(e) {
          super(), this.value = X9.zero, x.util.initPartial(e, this);
        }
        toJson(e) {
          return x.json.writeScalar(Gc.UINT64, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = x.json.readScalar(Gc.UINT64, e);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.UInt64Value from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new qnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new qnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new qnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(qnr, e, n);
        }
      }, Hfn.runtime = x, Hfn.typeName = "google.protobuf.UInt64Value", Hfn.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 4
      }]), Hfn.fieldWrapper = {
        wrapField(t) {
          return new Hfn({
            value: t
          });
        },
        unwrapField(t) {
          return t.value;
        }
      }, Wfn = class znr extends Rm {
        constructor(e) {
          super(), this.value = 0, x.util.initPartial(e, this);
        }
        toJson(e) {
          return x.json.writeScalar(Gc.INT32, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = x.json.readScalar(Gc.INT32, e);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.Int32Value from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new znr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new znr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new znr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(znr, e, n);
        }
      }, Wfn.runtime = x, Wfn.typeName = "google.protobuf.Int32Value", Wfn.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 5
      }]), Wfn.fieldWrapper = {
        wrapField(t) {
          return new Wfn({
            value: t
          });
        },
        unwrapField(t) {
          return t.value;
        }
      }, Gfn = class Vnr extends Rm {
        constructor(e) {
          super(), this.value = 0, x.util.initPartial(e, this);
        }
        toJson(e) {
          return x.json.writeScalar(Gc.UINT32, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = x.json.readScalar(Gc.UINT32, e);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.UInt32Value from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new Vnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Vnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Vnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Vnr, e, n);
        }
      }, Gfn.runtime = x, Gfn.typeName = "google.protobuf.UInt32Value", Gfn.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 13
      }]), Gfn.fieldWrapper = {
        wrapField(t) {
          return new Gfn({
            value: t
          });
        },
        unwrapField(t) {
          return t.value;
        }
      }, qfn = class Knr extends Rm {
        constructor(e) {
          super(), this.value = !1, x.util.initPartial(e, this);
        }
        toJson(e) {
          return x.json.writeScalar(Gc.BOOL, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = x.json.readScalar(Gc.BOOL, e);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.BoolValue from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new Knr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Knr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Knr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Knr, e, n);
        }
      }, qfn.runtime = x, qfn.typeName = "google.protobuf.BoolValue", qfn.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 8
      }]), qfn.fieldWrapper = {
        wrapField(t) {
          return new qfn({
            value: t
          });
        },
        unwrapField(t) {
          return t.value;
        }
      }, zfn = class Ynr extends Rm {
        constructor(e) {
          super(), this.value = "", x.util.initPartial(e, this);
        }
        toJson(e) {
          return x.json.writeScalar(Gc.STRING, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = x.json.readScalar(Gc.STRING, e);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.StringValue from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new Ynr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Ynr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Ynr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Ynr, e, n);
        }
      }, zfn.runtime = x, zfn.typeName = "google.protobuf.StringValue", zfn.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
      }]), zfn.fieldWrapper = {
        wrapField(t) {
          return new zfn({
            value: t
          });
        },
        unwrapField(t) {
          return t.value;
        }
      }, Vfn = class Xnr extends Rm {
        constructor(e) {
          super(), this.value = new Uint8Array(0), x.util.initPartial(e, this);
        }
        toJson(e) {
          return x.json.writeScalar(Gc.BYTES, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = x.json.readScalar(Gc.BYTES, e);
          } catch (i) {
            let r = 'cannot decode message google.protobuf.BytesValue from JSON"';
            throw i instanceof Error && i.message.length > 0 && (r += `: ${i.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new Xnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Xnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Xnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return x.util.equals(Xnr, e, n);
        }
      }, Vfn.runtime = x, Vfn.typeName = "google.protobuf.BytesValue", Vfn.fields = x.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 12
      }]), Vfn.fieldWrapper = {
        wrapField(t) {
          return new Vfn({
            value: t
          });
        },
        unwrapField(t) {
          return t.value;
        }
      };
    }
  }),
  qo1,
  zo1 = L({
    "create-registry-from-desc.js"() {
      "use strict";

      E(), A$e(), PAe(), X0r(), tii(), Ffn(), c9o(), d9o(), JId(), exd(), $ii(), W4o(), txd(), Mii(), ZId(), $bt(), qo1 = [WEd(Fii)];
    }
  })