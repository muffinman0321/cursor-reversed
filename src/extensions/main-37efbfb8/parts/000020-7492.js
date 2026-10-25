7492(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.Duration = void 0;
      const t = n(9228),
        s = n(7727),
        o = n(4100);
      class r extends t.Message {
        constructor(e) {
          super(), this.seconds = s.protoInt64.zero, this.nanos = 0, o.proto3.util.initPartial(e, this);
        }
        fromJson(e, a) {
          if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${o.proto3.json.debug(e)}`);
          const n = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
          if (null === n) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${o.proto3.json.debug(e)}`);
          const t = Number(n[1]);
          if (t > 315576e6 || t < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${o.proto3.json.debug(e)}`);
          if (this.seconds = s.protoInt64.parse(t), "string" == typeof n[2]) {
            const e = n[2] + "0".repeat(9 - n[2].length);
            this.nanos = parseInt(e), (t < 0 || Object.is(t, -0)) && (this.nanos = -this.nanos);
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
        static fromBinary(e, a) {
          return new r().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new r().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new r().fromJsonString(e, a);
        }
        static equals(e, a) {
          return o.proto3.util.equals(r, e, a);
        }
      }
      a.Duration = r, r.runtime = o.proto3, r.typeName = "google.protobuf.Duration", r.fields = o.proto3.util.newFieldList(() => [{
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
    5723(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.Empty = void 0;
      const t = n(9228),
        s = n(4100);
      class o extends t.Message {
        constructor(e) {
          super(), s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new o().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new o().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new o().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(o, e, a);
        }
      }
      a.Empty = o, o.runtime = s.proto3, o.typeName = "google.protobuf.Empty", o.fields = s.proto3.util.newFieldList(() => []);
    },
    7559(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.FieldMask = void 0;
      const t = n(9228),
        s = n(4100);
      class o extends t.Message {
        constructor(e) {
          super(), this.paths = [], s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return this.paths.map(e => {
            if (e.match(/_[0-9]?_/g) || e.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + e + '" is irreversible');
            return function (e) {
              let a = !1;
              const n = [];
              for (let t = 0; t < e.length; t++) {
                let s = e.charAt(t);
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
          if ("string" != typeof e) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + s.proto3.json.debug(e));
          if ("" === e) return this;
          return this.paths = e.split(",").map((function (e) {
            if (e.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
            const a = e.replace(/[A-Z]/g, e => "_" + e.toLowerCase());
            return "_" === a[0] ? a.substring(1) : a;
          })), this;
        }
        static fromBinary(e, a) {
          return new o().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new o().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new o().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(o, e, a);
        }
      }
      a.FieldMask = o, o.runtime = s.proto3, o.typeName = "google.protobuf.FieldMask", o.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    },
    827(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.SourceContext = void 0;
      const t = n(9228),
        s = n(4100);
      class o extends t.Message {
        constructor(e) {
          super(), this.fileName = "", s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new o().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new o().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new o().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(o, e, a);
        }
      }
      a.SourceContext = o, o.runtime = s.proto3, o.typeName = "google.protobuf.SourceContext", o.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "file_name",
        kind: "scalar",
        T: 9
      }]);
    },
    4779(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.ListValue = a.Value = a.Struct = a.NullValue = void 0;
      const t = n(4100),
        s = n(9228);
      var o;
      !function (e) {
        e[e.NULL_VALUE = 0] = "NULL_VALUE";
      }(o || (a.NullValue = o = {})), t.proto3.util.setEnumType(o, "google.protobuf.NullValue", [{
        no: 0,
        name: "NULL_VALUE"
      }]);
      class r extends s.Message {
        constructor(e) {
          super(), this.fields = {}, t.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          const a = {};
          for (const [n, t] of Object.entries(this.fields)) a[n] = t.toJson(e);
          return a;
        }
        fromJson(e, a) {
          if ("object" != typeof e || null == e || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + t.proto3.json.debug(e));
          for (const [a, n] of Object.entries(e)) this.fields[a] = i.fromJson(n);
          return this;
        }
        static fromBinary(e, a) {
          return new r().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new r().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new r().fromJsonString(e, a);
        }
        static equals(e, a) {
          return t.proto3.util.equals(r, e, a);
        }
      }
      a.Struct = r, r.runtime = t.proto3, r.typeName = "google.protobuf.Struct", r.fields = t.proto3.util.newFieldList(() => [{
        no: 1,
        name: "fields",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: i
        }
      }]);
      class i extends s.Message {
        constructor(e) {
          super(), this.kind = {
            case: void 0
          }, t.proto3.util.initPartial(e, this);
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
              return this.kind.value.toJson(Object.assign(Object.assign({}, e), {
                emitDefaultValues: !0
              }));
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
                value: o.NULL_VALUE
              } : Array.isArray(e) ? this.kind = {
                case: "listValue",
                value: m.fromJson(e)
              } : this.kind = {
                case: "structValue",
                value: r.fromJson(e)
              };
              break;
            default:
              throw new Error("cannot decode google.protobuf.Value from JSON " + t.proto3.json.debug(e));
          }
          return this;
        }
        static fromBinary(e, a) {
          return new i().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new i().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new i().fromJsonString(e, a);
        }
        static equals(e, a) {
          return t.proto3.util.equals(i, e, a);
        }
      }
      a.Value = i, i.runtime = t.proto3, i.typeName = "google.protobuf.Value", i.fields = t.proto3.util.newFieldList(() => [{
        no: 1,
        name: "null_value",
        kind: "enum",
        T: t.proto3.getEnumType(o),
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
        T: r,
        oneof: "kind"
      }, {
        no: 6,
        name: "list_value",
        kind: "message",
        T: m,
        oneof: "kind"
      }]);
      class m extends s.Message {
        constructor(e) {
          super(), this.values = [], t.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return this.values.map(e => e.toJson());
        }
        fromJson(e, a) {
          if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + t.proto3.json.debug(e));
          for (let a of e) this.values.push(i.fromJson(a));
          return this;
        }
        static fromBinary(e, a) {
          return new m().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new m().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new m().fromJsonString(e, a);
        }
        static equals(e, a) {
          return t.proto3.util.equals(m, e, a);
        }
      }
      a.ListValue = m, m.runtime = t.proto3, m.typeName = "google.protobuf.ListValue", m.fields = t.proto3.util.newFieldList(() => [{
        no: 1,
        name: "values",
        kind: "message",
        T: i,
        repeated: !0
      }]);
    },
    6847(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.Timestamp = void 0;
      const t = n(9228),
        s = n(7727),
        o = n(4100);
      class r extends t.Message {
        constructor(e) {
          super(), this.seconds = s.protoInt64.zero, this.nanos = 0, o.proto3.util.initPartial(e, this);
        }
        fromJson(e, a) {
          if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${o.proto3.json.debug(e)}`);
          const n = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
          if (!n) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          const t = Date.parse(n[1] + "-" + n[2] + "-" + n[3] + "T" + n[4] + ":" + n[5] + ":" + n[6] + (n[8] ? n[8] : "Z"));
          if (Number.isNaN(t)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          if (t < Date.parse("0001-01-01T00:00:00Z") || t > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          return this.seconds = s.protoInt64.parse(t / 1e3), this.nanos = 0, n[7] && (this.nanos = parseInt("1" + n[7] + "0".repeat(9 - n[7].length)) - 1e9), this;
        }
        toJson(e) {
          const a = 1e3 * Number(this.seconds);
          if (a < Date.parse("0001-01-01T00:00:00Z") || a > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
          let n = "Z";
          if (this.nanos > 0) {
            const e = (this.nanos + 1e9).toString().substring(1);
            n = "000000" === e.substring(3) ? "." + e.substring(0, 3) + "Z" : "000" === e.substring(6) ? "." + e.substring(0, 6) + "Z" : "." + e + "Z";
          }
          return new Date(a).toISOString().replace(".000Z", n);
        }
        toDate() {
          return new Date(1e3 * Number(this.seconds) + Math.ceil(this.nanos / 1e6));
        }
        static now() {
          return r.fromDate(new Date());
        }
        static fromDate(e) {
          const a = e.getTime();
          return new r({
            seconds: s.protoInt64.parse(Math.floor(a / 1e3)),
            nanos: a % 1e3 * 1e6
          });
        }
        static fromBinary(e, a) {
          return new r().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new r().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new r().fromJsonString(e, a);
        }
        static equals(e, a) {
          return o.proto3.util.equals(r, e, a);
        }
      }
      a.Timestamp = r, r.runtime = o.proto3, r.typeName = "google.protobuf.Timestamp", r.fields = o.proto3.util.newFieldList(() => [{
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
    948(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.Option = a.EnumValue = a.Enum = a.Field_Cardinality = a.Field_Kind = a.Field = a.Type = a.Syntax = void 0;
      const t = n(4100),
        s = n(9228),
        o = n(827),
        r = n(7262);
      var i, m, d;
      !function (e) {
        e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS";
      }(i || (a.Syntax = i = {})), t.proto3.util.setEnumType(i, "google.protobuf.Syntax", [{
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
        constructor(e) {
          super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = i.PROTO2, this.edition = "", t.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new l().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new l().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new l().fromJsonString(e, a);
        }
        static equals(e, a) {
          return t.proto3.util.equals(l, e, a);
        }
      }
      a.Type = l, l.runtime = t.proto3, l.typeName = "google.protobuf.Type", l.fields = t.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "fields",
        kind: "message",
        T: p,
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
        T,
        repeated: !0
      }, {
        no: 5,
        name: "source_context",
        kind: "message",
        T: o.SourceContext
      }, {
        no: 6,
        name: "syntax",
        kind: "enum",
        T: t.proto3.getEnumType(i)
      }, {
        no: 7,
        name: "edition",
        kind: "scalar",
        T: 9
      }]);
      class p extends s.Message {
        constructor(e) {
          super(), this.kind = m.TYPE_UNKNOWN, this.cardinality = d.UNKNOWN, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", t.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new p().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new p().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new p().fromJsonString(e, a);
        }
        static equals(e, a) {
          return t.proto3.util.equals(p, e, a);
        }
      }
      a.Field = p, p.runtime = t.proto3, p.typeName = "google.protobuf.Field", p.fields = t.proto3.util.newFieldList(() => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: t.proto3.getEnumType(m)
      }, {
        no: 2,
        name: "cardinality",
        kind: "enum",
        T: t.proto3.getEnumType(d)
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
        T,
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
      }]), function (e) {
        e[e.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", e[e.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", e[e.TYPE_FLOAT = 2] = "TYPE_FLOAT", e[e.TYPE_INT64 = 3] = "TYPE_INT64", e[e.TYPE_UINT64 = 4] = "TYPE_UINT64", e[e.TYPE_INT32 = 5] = "TYPE_INT32", e[e.TYPE_FIXED64 = 6] = "TYPE_FIXED64", e[e.TYPE_FIXED32 = 7] = "TYPE_FIXED32", e[e.TYPE_BOOL = 8] = "TYPE_BOOL", e[e.TYPE_STRING = 9] = "TYPE_STRING", e[e.TYPE_GROUP = 10] = "TYPE_GROUP", e[e.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", e[e.TYPE_BYTES = 12] = "TYPE_BYTES", e[e.TYPE_UINT32 = 13] = "TYPE_UINT32", e[e.TYPE_ENUM = 14] = "TYPE_ENUM", e[e.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", e[e.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", e[e.TYPE_SINT32 = 17] = "TYPE_SINT32", e[e.TYPE_SINT64 = 18] = "TYPE_SINT64";
      }(m || (a.Field_Kind = m = {})), t.proto3.util.setEnumType(m, "google.protobuf.Field.Kind", [{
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
      }]), function (e) {
        e[e.UNKNOWN = 0] = "UNKNOWN", e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REQUIRED = 2] = "REQUIRED", e[e.REPEATED = 3] = "REPEATED";
      }(d || (a.Field_Cardinality = d = {})), t.proto3.util.setEnumType(d, "google.protobuf.Field.Cardinality", [{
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
      class c extends s.Message {
        constructor(e) {
          super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = i.PROTO2, this.edition = "", t.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new c().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new c().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new c().fromJsonString(e, a);
        }
        static equals(e, a) {
          return t.proto3.util.equals(c, e, a);
        }
      }
      a.Enum = c, c.runtime = t.proto3, c.typeName = "google.protobuf.Enum", c.fields = t.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "enumvalue",
        kind: "message",
        T: u,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T,
        repeated: !0
      }, {
        no: 4,
        name: "source_context",
        kind: "message",
        T: o.SourceContext
      }, {
        no: 5,
        name: "syntax",
        kind: "enum",
        T: t.proto3.getEnumType(i)
      }, {
        no: 6,
        name: "edition",
        kind: "scalar",
        T: 9
      }]);
      class u extends s.Message {
        constructor(e) {
          super(), this.name = "", this.number = 0, this.options = [], t.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new u().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new u().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new u().fromJsonString(e, a);
        }
        static equals(e, a) {
          return t.proto3.util.equals(u, e, a);
        }
      }
      a.EnumValue = u, u.runtime = t.proto3, u.typeName = "google.protobuf.EnumValue", u.fields = t.proto3.util.newFieldList(() => [{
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
        T,
        repeated: !0
      }]);
      class T extends s.Message {
        constructor(e) {
          super(), this.name = "", t.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new T().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new T().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new T().fromJsonString(e, a);
        }
        static equals(e, a) {
          return t.proto3.util.equals(T, e, a);
        }
      }
      a.Option = T, T.runtime = t.proto3, T.typeName = "google.protobuf.Option", T.fields = t.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "message",
        T: r.Any
      }]);
    }