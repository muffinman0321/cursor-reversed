7281(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Duration = void 0;
      const n = r(37689),
        s = r(69474),
        o = r(35975);
      class i extends n.Message {
        constructor(e) {
          super(), this.seconds = s.protoInt64.zero, this.nanos = 0, o.proto3.util.initPartial(e, this);
        }
        fromJson(e, t) {
          if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${o.proto3.json.debug(e)}`);
          const r = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
          if (null === r) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${o.proto3.json.debug(e)}`);
          const n = Number(r[1]);
          if (n > 315576e6 || n < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${o.proto3.json.debug(e)}`);
          if (this.seconds = s.protoInt64.parse(n), "string" == typeof r[2]) {
            const e = r[2] + "0".repeat(9 - r[2].length);
            this.nanos = parseInt(e), (n < 0 || Object.is(n, -0)) && (this.nanos = -this.nanos);
          }
          return this;
        }
        toJson(e) {
          if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
          let t = this.seconds.toString();
          if (0 !== this.nanos) {
            let e = Math.abs(this.nanos).toString();
            e = "0".repeat(9 - e.length) + e, "000000" === e.substring(3) ? e = e.substring(0, 3) : "000" === e.substring(6) && (e = e.substring(0, 6)), t += "." + e, this.nanos < 0 && 0 == Number(this.seconds) && (t = "-" + t);
          }
          return t + "s";
        }
        static fromBinary(e, t) {
          return new i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(i, e, t);
        }
      }
      t.Duration = i, i.runtime = o.proto3, i.typeName = "google.protobuf.Duration", i.fields = o.proto3.util.newFieldList(() => [{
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
    74316(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Empty = void 0;
      const n = r(37689),
        s = r(35975);
      class o extends n.Message {
        constructor(e) {
          super(), s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new o().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new o().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new o().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(o, e, t);
        }
      }
      t.Empty = o, o.runtime = s.proto3, o.typeName = "google.protobuf.Empty", o.fields = s.proto3.util.newFieldList(() => []);
    },
    7010(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.FieldMask = void 0;
      const n = r(37689),
        s = r(35975);
      class o extends n.Message {
        constructor(e) {
          super(), this.paths = [], s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return this.paths.map(e => {
            if (e.match(/_[0-9]?_/g) || e.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + e + '" is irreversible');
            return function (e) {
              let t = !1;
              const r = [];
              for (let n = 0; n < e.length; n++) {
                let s = e.charAt(n);
                switch (s) {
                  case "_":
                    t = !0;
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
                    r.push(s), t = !1;
                    break;
                  default:
                    t && (t = !1, s = s.toUpperCase()), r.push(s);
                }
              }
              return r.join("");
            }(e);
          }).join(",");
        }
        fromJson(e, t) {
          if ("string" != typeof e) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + s.proto3.json.debug(e));
          if ("" === e) return this;
          return this.paths = e.split(",").map((function (e) {
            if (e.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
            const t = e.replace(/[A-Z]/g, e => "_" + e.toLowerCase());
            return "_" === t[0] ? t.substring(1) : t;
          })), this;
        }
        static fromBinary(e, t) {
          return new o().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new o().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new o().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(o, e, t);
        }
      }
      t.FieldMask = o, o.runtime = s.proto3, o.typeName = "google.protobuf.FieldMask", o.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    },
    38574(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.SourceContext = void 0;
      const n = r(37689),
        s = r(35975);
      class o extends n.Message {
        constructor(e) {
          super(), this.fileName = "", s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new o().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new o().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new o().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(o, e, t);
        }
      }
      t.SourceContext = o, o.runtime = s.proto3, o.typeName = "google.protobuf.SourceContext", o.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "file_name",
        kind: "scalar",
        T: 9
      }]);
    },
    18118(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ListValue = t.Value = t.Struct = t.NullValue = void 0;
      const n = r(35975),
        s = r(37689);
      var o;
      !function (e) {
        e[e.NULL_VALUE = 0] = "NULL_VALUE";
      }(o || (t.NullValue = o = {})), n.proto3.util.setEnumType(o, "google.protobuf.NullValue", [{
        no: 0,
        name: "NULL_VALUE"
      }]);
      class i extends s.Message {
        constructor(e) {
          super(), this.fields = {}, n.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          const t = {};
          for (const [r, n] of Object.entries(this.fields)) t[r] = n.toJson(e);
          return t;
        }
        fromJson(e, t) {
          if ("object" != typeof e || null == e || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + n.proto3.json.debug(e));
          for (const [t, r] of Object.entries(e)) this.fields[t] = a.fromJson(r);
          return this;
        }
        static fromBinary(e, t) {
          return new i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(i, e, t);
        }
      }
      t.Struct = i, i.runtime = n.proto3, i.typeName = "google.protobuf.Struct", i.fields = n.proto3.util.newFieldList(() => [{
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
        constructor(e) {
          super(), this.kind = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
        fromJson(e, t) {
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
                value: c.fromJson(e)
              } : this.kind = {
                case: "structValue",
                value: i.fromJson(e)
              };
              break;
            default:
              throw new Error("cannot decode google.protobuf.Value from JSON " + n.proto3.json.debug(e));
          }
          return this;
        }
        static fromBinary(e, t) {
          return new a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(a, e, t);
        }
      }
      t.Value = a, a.runtime = n.proto3, a.typeName = "google.protobuf.Value", a.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "null_value",
        kind: "enum",
        T: n.proto3.getEnumType(o),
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
        T: i,
        oneof: "kind"
      }, {
        no: 6,
        name: "list_value",
        kind: "message",
        T: c,
        oneof: "kind"
      }]);
      class c extends s.Message {
        constructor(e) {
          super(), this.values = [], n.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return this.values.map(e => e.toJson());
        }
        fromJson(e, t) {
          if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + n.proto3.json.debug(e));
          for (let t of e) this.values.push(a.fromJson(t));
          return this;
        }
        static fromBinary(e, t) {
          return new c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(c, e, t);
        }
      }
      t.ListValue = c, c.runtime = n.proto3, c.typeName = "google.protobuf.ListValue", c.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "values",
        kind: "message",
        T: a,
        repeated: !0
      }]);
    },
    33803(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Timestamp = void 0;
      const n = r(37689),
        s = r(69474),
        o = r(35975);
      class i extends n.Message {
        constructor(e) {
          super(), this.seconds = s.protoInt64.zero, this.nanos = 0, o.proto3.util.initPartial(e, this);
        }
        fromJson(e, t) {
          if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${o.proto3.json.debug(e)}`);
          const r = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
          if (!r) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          const n = Date.parse(r[1] + "-" + r[2] + "-" + r[3] + "T" + r[4] + ":" + r[5] + ":" + r[6] + (r[8] ? r[8] : "Z"));
          if (Number.isNaN(n)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          if (n < Date.parse("0001-01-01T00:00:00Z") || n > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          return this.seconds = s.protoInt64.parse(n / 1e3), this.nanos = 0, r[7] && (this.nanos = parseInt("1" + r[7] + "0".repeat(9 - r[7].length)) - 1e9), this;
        }
        toJson(e) {
          const t = 1e3 * Number(this.seconds);
          if (t < Date.parse("0001-01-01T00:00:00Z") || t > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
          let r = "Z";
          if (this.nanos > 0) {
            const e = (this.nanos + 1e9).toString().substring(1);
            r = "000000" === e.substring(3) ? "." + e.substring(0, 3) + "Z" : "000" === e.substring(6) ? "." + e.substring(0, 6) + "Z" : "." + e + "Z";
          }
          return new Date(t).toISOString().replace(".000Z", r);
        }
        toDate() {
          return new Date(1e3 * Number(this.seconds) + Math.ceil(this.nanos / 1e6));
        }
        static now() {
          return i.fromDate(new Date());
        }
        static fromDate(e) {
          const t = e.getTime();
          return new i({
            seconds: s.protoInt64.parse(Math.floor(t / 1e3)),
            nanos: t % 1e3 * 1e6
          });
        }
        static fromBinary(e, t) {
          return new i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(i, e, t);
        }
      }
      t.Timestamp = i, i.runtime = o.proto3, i.typeName = "google.protobuf.Timestamp", i.fields = o.proto3.util.newFieldList(() => [{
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
    6741(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Option = t.EnumValue = t.Enum = t.Field_Cardinality = t.Field_Kind = t.Field = t.Type = t.Syntax = void 0;
      const n = r(35975),
        s = r(37689),
        o = r(38574),
        i = r(94701);
      var a, c, l;
      !function (e) {
        e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS";
      }(a || (t.Syntax = a = {})), n.proto3.util.setEnumType(a, "google.protobuf.Syntax", [{
        no: 0,
        name: "SYNTAX_PROTO2"
      }, {
        no: 1,
        name: "SYNTAX_PROTO3"
      }, {
        no: 2,
        name: "SYNTAX_EDITIONS"
      }]);
      class u extends s.Message {
        constructor(e) {
          super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = a.PROTO2, this.edition = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(u, e, t);
        }
      }
      t.Type = u, u.runtime = n.proto3, u.typeName = "google.protobuf.Type", u.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "fields",
        kind: "message",
        T: d,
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
        T: h,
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
        T: n.proto3.getEnumType(a)
      }, {
        no: 7,
        name: "edition",
        kind: "scalar",
        T: 9
      }]);
      class d extends s.Message {
        constructor(e) {
          super(), this.kind = c.TYPE_UNKNOWN, this.cardinality = l.UNKNOWN, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(d, e, t);
        }
      }
      t.Field = d, d.runtime = n.proto3, d.typeName = "google.protobuf.Field", d.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: n.proto3.getEnumType(c)
      }, {
        no: 2,
        name: "cardinality",
        kind: "enum",
        T: n.proto3.getEnumType(l)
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
        T: h,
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
      }(c || (t.Field_Kind = c = {})), n.proto3.util.setEnumType(c, "google.protobuf.Field.Kind", [{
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
      }(l || (t.Field_Cardinality = l = {})), n.proto3.util.setEnumType(l, "google.protobuf.Field.Cardinality", [{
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
      class p extends s.Message {
        constructor(e) {
          super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = a.PROTO2, this.edition = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(p, e, t);
        }
      }
      t.Enum = p, p.runtime = n.proto3, p.typeName = "google.protobuf.Enum", p.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "enumvalue",
        kind: "message",
        T: m,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: h,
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
        T: n.proto3.getEnumType(a)
      }, {
        no: 6,
        name: "edition",
        kind: "scalar",
        T: 9
      }]);
      class m extends s.Message {
        constructor(e) {
          super(), this.name = "", this.number = 0, this.options = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(m, e, t);
        }
      }
      t.EnumValue = m, m.runtime = n.proto3, m.typeName = "google.protobuf.EnumValue", m.fields = n.proto3.util.newFieldList(() => [{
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
        T: h,
        repeated: !0
      }]);
      class h extends s.Message {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(h, e, t);
        }
      }
      t.Option = h, h.runtime = n.proto3, h.typeName = "google.protobuf.Option", h.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "message",
        T: i.Any
      }]);
    }