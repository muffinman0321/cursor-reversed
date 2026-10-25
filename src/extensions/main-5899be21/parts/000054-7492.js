7492(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.Duration = void 0;
      const n = e(9228),
        s = e(7727),
        i = e(4100);
      class o extends n.Message {
        constructor(t) {
          super(), this.seconds = s.protoInt64.zero, this.nanos = 0, i.proto3.util.initPartial(t, this);
        }
        fromJson(t, r) {
          if ("string" != typeof t) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${i.proto3.json.debug(t)}`);
          const e = t.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
          if (null === e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${i.proto3.json.debug(t)}`);
          const n = Number(e[1]);
          if (n > 315576e6 || n < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${i.proto3.json.debug(t)}`);
          if (this.seconds = s.protoInt64.parse(n), "string" == typeof e[2]) {
            const t = e[2] + "0".repeat(9 - e[2].length);
            this.nanos = parseInt(t), (n < 0 || Object.is(n, -0)) && (this.nanos = -this.nanos);
          }
          return this;
        }
        toJson(t) {
          if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
          let r = this.seconds.toString();
          if (0 !== this.nanos) {
            let t = Math.abs(this.nanos).toString();
            t = "0".repeat(9 - t.length) + t, "000000" === t.substring(3) ? t = t.substring(0, 3) : "000" === t.substring(6) && (t = t.substring(0, 6)), r += "." + t, this.nanos < 0 && 0 == Number(this.seconds) && (r = "-" + r);
          }
          return r + "s";
        }
        static fromBinary(t, r) {
          return new o().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new o().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new o().fromJsonString(t, r);
        }
        static equals(t, r) {
          return i.proto3.util.equals(o, t, r);
        }
      }
      r.Duration = o, o.runtime = i.proto3, o.typeName = "google.protobuf.Duration", o.fields = i.proto3.util.newFieldList(() => [{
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
    },
    5723(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.Empty = void 0;
      const n = e(9228),
        s = e(4100);
      class i extends n.Message {
        constructor(t) {
          super(), s.proto3.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new i().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new i().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new i().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(i, t, r);
        }
      }
      r.Empty = i, i.runtime = s.proto3, i.typeName = "google.protobuf.Empty", i.fields = s.proto3.util.newFieldList(() => []);
    },
    7559(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.FieldMask = void 0;
      const n = e(9228),
        s = e(4100);
      class i extends n.Message {
        constructor(t) {
          super(), this.paths = [], s.proto3.util.initPartial(t, this);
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
          if ("string" != typeof t) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + s.proto3.json.debug(t));
          if ("" === t) return this;
          return this.paths = t.split(",").map((function (t) {
            if (t.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
            const r = t.replace(/[A-Z]/g, t => "_" + t.toLowerCase());
            return "_" === r[0] ? r.substring(1) : r;
          })), this;
        }
        static fromBinary(t, r) {
          return new i().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new i().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new i().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(i, t, r);
        }
      }
      r.FieldMask = i, i.runtime = s.proto3, i.typeName = "google.protobuf.FieldMask", i.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    },
    827(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.SourceContext = void 0;
      const n = e(9228),
        s = e(4100);
      class i extends n.Message {
        constructor(t) {
          super(), this.fileName = "", s.proto3.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new i().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new i().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new i().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(i, t, r);
        }
      }
      r.SourceContext = i, i.runtime = s.proto3, i.typeName = "google.protobuf.SourceContext", i.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "file_name",
        kind: "scalar",
        T: 9
      }]);
    },
    4779(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.ListValue = r.Value = r.Struct = r.NullValue = void 0;
      const n = e(4100),
        s = e(9228);
      var i;
      !function (t) {
        t[t.NULL_VALUE = 0] = "NULL_VALUE";
      }(i || (r.NullValue = i = {})), n.proto3.util.setEnumType(i, "google.protobuf.NullValue", [{
        no: 0,
        name: "NULL_VALUE"
      }]);
      class o extends s.Message {
        constructor(t) {
          super(), this.fields = {}, n.proto3.util.initPartial(t, this);
        }
        toJson(t) {
          const r = {};
          for (const [e, n] of Object.entries(this.fields)) r[e] = n.toJson(t);
          return r;
        }
        fromJson(t, r) {
          if ("object" != typeof t || null == t || Array.isArray(t)) throw new Error("cannot decode google.protobuf.Struct from JSON " + n.proto3.json.debug(t));
          for (const [r, e] of Object.entries(t)) this.fields[r] = a.fromJson(e);
          return this;
        }
        static fromBinary(t, r) {
          return new o().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new o().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new o().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto3.util.equals(o, t, r);
        }
      }
      r.Struct = o, o.runtime = n.proto3, o.typeName = "google.protobuf.Struct", o.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "fields",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: a
        }
      }]);
      class a extends s.Message {
        constructor(t) {
          super(), this.kind = {
            case: void 0
          }, n.proto3.util.initPartial(t, this);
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
              return this.kind.value.toJson(Object.assign(Object.assign({}, t), {
                emitDefaultValues: !0
              }));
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
                value: i.NULL_VALUE
              } : Array.isArray(t) ? this.kind = {
                case: "listValue",
                value: u.fromJson(t)
              } : this.kind = {
                case: "structValue",
                value: o.fromJson(t)
              };
              break;
            default:
              throw new Error("cannot decode google.protobuf.Value from JSON " + n.proto3.json.debug(t));
          }
          return this;
        }
        static fromBinary(t, r) {
          return new a().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new a().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new a().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto3.util.equals(a, t, r);
        }
      }
      r.Value = a, a.runtime = n.proto3, a.typeName = "google.protobuf.Value", a.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "null_value",
        kind: "enum",
        T: n.proto3.getEnumType(i),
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
        T: o,
        oneof: "kind"
      }, {
        no: 6,
        name: "list_value",
        kind: "message",
        T: u,
        oneof: "kind"
      }]);
      class u extends s.Message {
        constructor(t) {
          super(), this.values = [], n.proto3.util.initPartial(t, this);
        }
        toJson(t) {
          return this.values.map(t => t.toJson());
        }
        fromJson(t, r) {
          if (!Array.isArray(t)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + n.proto3.json.debug(t));
          for (let r of t) this.values.push(a.fromJson(r));
          return this;
        }
        static fromBinary(t, r) {
          return new u().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new u().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new u().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto3.util.equals(u, t, r);
        }
      }
      r.ListValue = u, u.runtime = n.proto3, u.typeName = "google.protobuf.ListValue", u.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "values",
        kind: "message",
        T: a,
        repeated: !0
      }]);
    },
    6847(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.Timestamp = void 0;
      const n = e(9228),
        s = e(7727),
        i = e(4100);
      class o extends n.Message {
        constructor(t) {
          super(), this.seconds = s.protoInt64.zero, this.nanos = 0, i.proto3.util.initPartial(t, this);
        }
        fromJson(t, r) {
          if ("string" != typeof t) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${i.proto3.json.debug(t)}`);
          const e = t.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
          if (!e) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          const n = Date.parse(e[1] + "-" + e[2] + "-" + e[3] + "T" + e[4] + ":" + e[5] + ":" + e[6] + (e[8] ? e[8] : "Z"));
          if (Number.isNaN(n)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          if (n < Date.parse("0001-01-01T00:00:00Z") || n > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          return this.seconds = s.protoInt64.parse(n / 1e3), this.nanos = 0, e[7] && (this.nanos = parseInt("1" + e[7] + "0".repeat(9 - e[7].length)) - 1e9), this;
        }
        toJson(t) {
          const r = 1e3 * Number(this.seconds);
          if (r < Date.parse("0001-01-01T00:00:00Z") || r > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
          let e = "Z";
          if (this.nanos > 0) {
            const t = (this.nanos + 1e9).toString().substring(1);
            e = "000000" === t.substring(3) ? "." + t.substring(0, 3) + "Z" : "000" === t.substring(6) ? "." + t.substring(0, 6) + "Z" : "." + t + "Z";
          }
          return new Date(r).toISOString().replace(".000Z", e);
        }
        toDate() {
          return new Date(1e3 * Number(this.seconds) + Math.ceil(this.nanos / 1e6));
        }
        static now() {
          return o.fromDate(new Date());
        }
        static fromDate(t) {
          const r = t.getTime();
          return new o({
            seconds: s.protoInt64.parse(Math.floor(r / 1e3)),
            nanos: r % 1e3 * 1e6
          });
        }
        static fromBinary(t, r) {
          return new o().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new o().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new o().fromJsonString(t, r);
        }
        static equals(t, r) {
          return i.proto3.util.equals(o, t, r);
        }
      }
      r.Timestamp = o, o.runtime = i.proto3, o.typeName = "google.protobuf.Timestamp", o.fields = i.proto3.util.newFieldList(() => [{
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
    },
    948(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.Option = r.EnumValue = r.Enum = r.Field_Cardinality = r.Field_Kind = r.Field = r.Type = r.Syntax = void 0;
      const n = e(4100),
        s = e(9228),
        i = e(827),
        o = e(7262);
      var a, u, c;
      !function (t) {
        t[t.PROTO2 = 0] = "PROTO2", t[t.PROTO3 = 1] = "PROTO3", t[t.EDITIONS = 2] = "EDITIONS";
      }(a || (r.Syntax = a = {})), n.proto3.util.setEnumType(a, "google.protobuf.Syntax", [{
        no: 0,
        name: "SYNTAX_PROTO2"
      }, {
        no: 1,
        name: "SYNTAX_PROTO3"
      }, {
        no: 2,
        name: "SYNTAX_EDITIONS"
      }]);
      class l extends s.Message {
        constructor(t) {
          super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = a.PROTO2, this.edition = "", n.proto3.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new l().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new l().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new l().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto3.util.equals(l, t, r);
        }
      }
      r.Type = l, l.runtime = n.proto3, l.typeName = "google.protobuf.Type", l.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "fields",
        kind: "message",
        T: m,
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
        T: p,
        repeated: !0
      }, {
        no: 5,
        name: "source_context",
        kind: "message",
        T: i.SourceContext
      }, {
        no: 6,
        name: "syntax",
        kind: "enum",
        T: n.proto3.getEnumType(a)
      }, {
        no: 7,
        name: "edition",
        kind: "scalar",
        T: 9
      }]);
      class m extends s.Message {
        constructor(t) {
          super(), this.kind = u.TYPE_UNKNOWN, this.cardinality = c.UNKNOWN, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", n.proto3.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new m().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new m().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new m().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto3.util.equals(m, t, r);
        }
      }
      r.Field = m, m.runtime = n.proto3, m.typeName = "google.protobuf.Field", m.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: n.proto3.getEnumType(u)
      }, {
        no: 2,
        name: "cardinality",
        kind: "enum",
        T: n.proto3.getEnumType(c)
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
        T: p,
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
      }]), function (t) {
        t[t.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", t[t.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", t[t.TYPE_FLOAT = 2] = "TYPE_FLOAT", t[t.TYPE_INT64 = 3] = "TYPE_INT64", t[t.TYPE_UINT64 = 4] = "TYPE_UINT64", t[t.TYPE_INT32 = 5] = "TYPE_INT32", t[t.TYPE_FIXED64 = 6] = "TYPE_FIXED64", t[t.TYPE_FIXED32 = 7] = "TYPE_FIXED32", t[t.TYPE_BOOL = 8] = "TYPE_BOOL", t[t.TYPE_STRING = 9] = "TYPE_STRING", t[t.TYPE_GROUP = 10] = "TYPE_GROUP", t[t.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", t[t.TYPE_BYTES = 12] = "TYPE_BYTES", t[t.TYPE_UINT32 = 13] = "TYPE_UINT32", t[t.TYPE_ENUM = 14] = "TYPE_ENUM", t[t.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", t[t.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", t[t.TYPE_SINT32 = 17] = "TYPE_SINT32", t[t.TYPE_SINT64 = 18] = "TYPE_SINT64";
      }(u || (r.Field_Kind = u = {})), n.proto3.util.setEnumType(u, "google.protobuf.Field.Kind", [{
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
      }]), function (t) {
        t[t.UNKNOWN = 0] = "UNKNOWN", t[t.OPTIONAL = 1] = "OPTIONAL", t[t.REQUIRED = 2] = "REQUIRED", t[t.REPEATED = 3] = "REPEATED";
      }(c || (r.Field_Cardinality = c = {})), n.proto3.util.setEnumType(c, "google.protobuf.Field.Cardinality", [{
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
      class d extends s.Message {
        constructor(t) {
          super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = a.PROTO2, this.edition = "", n.proto3.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new d().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new d().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new d().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto3.util.equals(d, t, r);
        }
      }
      r.Enum = d, d.runtime = n.proto3, d.typeName = "google.protobuf.Enum", d.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "enumvalue",
        kind: "message",
        T: f,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: p,
        repeated: !0
      }, {
        no: 4,
        name: "source_context",
        kind: "message",
        T: i.SourceContext
      }, {
        no: 5,
        name: "syntax",
        kind: "enum",
        T: n.proto3.getEnumType(a)
      }, {
        no: 6,
        name: "edition",
        kind: "scalar",
        T: 9
      }]);
      class f extends s.Message {
        constructor(t) {
          super(), this.name = "", this.number = 0, this.options = [], n.proto3.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new f().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new f().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new f().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto3.util.equals(f, t, r);
        }
      }
      r.EnumValue = f, f.runtime = n.proto3, f.typeName = "google.protobuf.EnumValue", f.fields = n.proto3.util.newFieldList(() => [{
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
        T: p,
        repeated: !0
      }]);
      class p extends s.Message {
        constructor(t) {
          super(), this.name = "", n.proto3.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new p().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new p().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new p().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto3.util.equals(p, t, r);
        }
      }
      r.Option = p, p.runtime = n.proto3, p.typeName = "google.protobuf.Option", p.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "message",
        T: o.Any
      }]);
    }