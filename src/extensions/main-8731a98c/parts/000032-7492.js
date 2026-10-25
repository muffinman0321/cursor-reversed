7492(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Duration = void 0;
      const r = n(9228),
        o = n(7727),
        i = n(4100);
      class s extends r.Message {
        constructor(e) {
          super(), this.seconds = o.protoInt64.zero, this.nanos = 0, i.proto3.util.initPartial(e, this);
        }
        fromJson(e, t) {
          if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${i.proto3.json.debug(e)}`);
          const n = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
          if (null === n) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${i.proto3.json.debug(e)}`);
          const r = Number(n[1]);
          if (r > 315576e6 || r < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${i.proto3.json.debug(e)}`);
          if (this.seconds = o.protoInt64.parse(r), "string" == typeof n[2]) {
            const e = n[2] + "0".repeat(9 - n[2].length);
            this.nanos = parseInt(e), (r < 0 || Object.is(r, -0)) && (this.nanos = -this.nanos);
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
          return new s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return i.proto3.util.equals(s, e, t);
        }
      }
      t.Duration = s, s.runtime = i.proto3, s.typeName = "google.protobuf.Duration", s.fields = i.proto3.util.newFieldList(() => [{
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
    5723(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Empty = void 0;
      const r = n(9228),
        o = n(4100);
      class i extends r.Message {
        constructor(e) {
          super(), o.proto3.util.initPartial(e, this);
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
      t.Empty = i, i.runtime = o.proto3, i.typeName = "google.protobuf.Empty", i.fields = o.proto3.util.newFieldList(() => []);
    },
    7559(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.FieldMask = void 0;
      const r = n(9228),
        o = n(4100);
      class i extends r.Message {
        constructor(e) {
          super(), this.paths = [], o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return this.paths.map(e => {
            if (e.match(/_[0-9]?_/g) || e.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + e + '" is irreversible');
            return function (e) {
              let t = !1;
              const n = [];
              for (let r = 0; r < e.length; r++) {
                let o = e.charAt(r);
                switch (o) {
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
                    n.push(o), t = !1;
                    break;
                  default:
                    t && (t = !1, o = o.toUpperCase()), n.push(o);
                }
              }
              return n.join("");
            }(e);
          }).join(",");
        }
        fromJson(e, t) {
          if ("string" != typeof e) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + o.proto3.json.debug(e));
          if ("" === e) return this;
          return this.paths = e.split(",").map((function (e) {
            if (e.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
            const t = e.replace(/[A-Z]/g, e => "_" + e.toLowerCase());
            return "_" === t[0] ? t.substring(1) : t;
          })), this;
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
      t.FieldMask = i, i.runtime = o.proto3, i.typeName = "google.protobuf.FieldMask", i.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    },
    827(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.SourceContext = void 0;
      const r = n(9228),
        o = n(4100);
      class i extends r.Message {
        constructor(e) {
          super(), this.fileName = "", o.proto3.util.initPartial(e, this);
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
      t.SourceContext = i, i.runtime = o.proto3, i.typeName = "google.protobuf.SourceContext", i.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "file_name",
        kind: "scalar",
        T: 9
      }]);
    },
    4779(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ListValue = t.Value = t.Struct = t.NullValue = void 0;
      const r = n(4100),
        o = n(9228);
      var i;
      !function (e) {
        e[e.NULL_VALUE = 0] = "NULL_VALUE";
      }(i || (t.NullValue = i = {})), r.proto3.util.setEnumType(i, "google.protobuf.NullValue", [{
        no: 0,
        name: "NULL_VALUE"
      }]);
      class s extends o.Message {
        constructor(e) {
          super(), this.fields = {}, r.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          const t = {};
          for (const [n, r] of Object.entries(this.fields)) t[n] = r.toJson(e);
          return t;
        }
        fromJson(e, t) {
          if ("object" != typeof e || null == e || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + r.proto3.json.debug(e));
          for (const [t, n] of Object.entries(e)) this.fields[t] = a.fromJson(n);
          return this;
        }
        static fromBinary(e, t) {
          return new s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto3.util.equals(s, e, t);
        }
      }
      t.Struct = s, s.runtime = r.proto3, s.typeName = "google.protobuf.Struct", s.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "fields",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: a
        }
      }]);
      class a extends o.Message {
        constructor(e) {
          super(), this.kind = {
            case: void 0
          }, r.proto3.util.initPartial(e, this);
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
                value: i.NULL_VALUE
              } : Array.isArray(e) ? this.kind = {
                case: "listValue",
                value: u.fromJson(e)
              } : this.kind = {
                case: "structValue",
                value: s.fromJson(e)
              };
              break;
            default:
              throw new Error("cannot decode google.protobuf.Value from JSON " + r.proto3.json.debug(e));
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
          return r.proto3.util.equals(a, e, t);
        }
      }
      t.Value = a, a.runtime = r.proto3, a.typeName = "google.protobuf.Value", a.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "null_value",
        kind: "enum",
        T: r.proto3.getEnumType(i),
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
        T: s,
        oneof: "kind"
      }, {
        no: 6,
        name: "list_value",
        kind: "message",
        T: u,
        oneof: "kind"
      }]);
      class u extends o.Message {
        constructor(e) {
          super(), this.values = [], r.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return this.values.map(e => e.toJson());
        }
        fromJson(e, t) {
          if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + r.proto3.json.debug(e));
          for (let t of e) this.values.push(a.fromJson(t));
          return this;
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
          return r.proto3.util.equals(u, e, t);
        }
      }
      t.ListValue = u, u.runtime = r.proto3, u.typeName = "google.protobuf.ListValue", u.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "values",
        kind: "message",
        T: a,
        repeated: !0
      }]);
    },
    6847(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Timestamp = void 0;
      const r = n(9228),
        o = n(7727),
        i = n(4100);
      class s extends r.Message {
        constructor(e) {
          super(), this.seconds = o.protoInt64.zero, this.nanos = 0, i.proto3.util.initPartial(e, this);
        }
        fromJson(e, t) {
          if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${i.proto3.json.debug(e)}`);
          const n = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
          if (!n) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          const r = Date.parse(n[1] + "-" + n[2] + "-" + n[3] + "T" + n[4] + ":" + n[5] + ":" + n[6] + (n[8] ? n[8] : "Z"));
          if (Number.isNaN(r)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          if (r < Date.parse("0001-01-01T00:00:00Z") || r > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          return this.seconds = o.protoInt64.parse(r / 1e3), this.nanos = 0, n[7] && (this.nanos = parseInt("1" + n[7] + "0".repeat(9 - n[7].length)) - 1e9), this;
        }
        toJson(e) {
          const t = 1e3 * Number(this.seconds);
          if (t < Date.parse("0001-01-01T00:00:00Z") || t > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
          let n = "Z";
          if (this.nanos > 0) {
            const e = (this.nanos + 1e9).toString().substring(1);
            n = "000000" === e.substring(3) ? "." + e.substring(0, 3) + "Z" : "000" === e.substring(6) ? "." + e.substring(0, 6) + "Z" : "." + e + "Z";
          }
          return new Date(t).toISOString().replace(".000Z", n);
        }
        toDate() {
          return new Date(1e3 * Number(this.seconds) + Math.ceil(this.nanos / 1e6));
        }
        static now() {
          return s.fromDate(new Date());
        }
        static fromDate(e) {
          const t = e.getTime();
          return new s({
            seconds: o.protoInt64.parse(Math.floor(t / 1e3)),
            nanos: t % 1e3 * 1e6
          });
        }
        static fromBinary(e, t) {
          return new s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return i.proto3.util.equals(s, e, t);
        }
      }
      t.Timestamp = s, s.runtime = i.proto3, s.typeName = "google.protobuf.Timestamp", s.fields = i.proto3.util.newFieldList(() => [{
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
    948(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Option = t.EnumValue = t.Enum = t.Field_Cardinality = t.Field_Kind = t.Field = t.Type = t.Syntax = void 0;
      const r = n(4100),
        o = n(9228),
        i = n(827),
        s = n(7262);
      var a, u, l;
      !function (e) {
        e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS";
      }(a || (t.Syntax = a = {})), r.proto3.util.setEnumType(a, "google.protobuf.Syntax", [{
        no: 0,
        name: "SYNTAX_PROTO2"
      }, {
        no: 1,
        name: "SYNTAX_PROTO3"
      }, {
        no: 2,
        name: "SYNTAX_EDITIONS"
      }]);
      class c extends o.Message {
        constructor(e) {
          super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = a.PROTO2, this.edition = "", r.proto3.util.initPartial(e, this);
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
          return r.proto3.util.equals(c, e, t);
        }
      }
      t.Type = c, c.runtime = r.proto3, c.typeName = "google.protobuf.Type", c.fields = r.proto3.util.newFieldList(() => [{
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
        T: m,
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
        T: r.proto3.getEnumType(a)
      }, {
        no: 7,
        name: "edition",
        kind: "scalar",
        T: 9
      }]);
      class p extends o.Message {
        constructor(e) {
          super(), this.kind = u.TYPE_UNKNOWN, this.cardinality = l.UNKNOWN, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", r.proto3.util.initPartial(e, this);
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
          return r.proto3.util.equals(p, e, t);
        }
      }
      t.Field = p, p.runtime = r.proto3, p.typeName = "google.protobuf.Field", p.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: r.proto3.getEnumType(u)
      }, {
        no: 2,
        name: "cardinality",
        kind: "enum",
        T: r.proto3.getEnumType(l)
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
        T: m,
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
      }(u || (t.Field_Kind = u = {})), r.proto3.util.setEnumType(u, "google.protobuf.Field.Kind", [{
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
      }(l || (t.Field_Cardinality = l = {})), r.proto3.util.setEnumType(l, "google.protobuf.Field.Cardinality", [{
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
      class d extends o.Message {
        constructor(e) {
          super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = a.PROTO2, this.edition = "", r.proto3.util.initPartial(e, this);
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
          return r.proto3.util.equals(d, e, t);
        }
      }
      t.Enum = d, d.runtime = r.proto3, d.typeName = "google.protobuf.Enum", d.fields = r.proto3.util.newFieldList(() => [{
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
        T: m,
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
        T: r.proto3.getEnumType(a)
      }, {
        no: 6,
        name: "edition",
        kind: "scalar",
        T: 9
      }]);
      class f extends o.Message {
        constructor(e) {
          super(), this.name = "", this.number = 0, this.options = [], r.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto3.util.equals(f, e, t);
        }
      }
      t.EnumValue = f, f.runtime = r.proto3, f.typeName = "google.protobuf.EnumValue", f.fields = r.proto3.util.newFieldList(() => [{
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
        T: m,
        repeated: !0
      }]);
      class m extends o.Message {
        constructor(e) {
          super(), this.name = "", r.proto3.util.initPartial(e, this);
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
          return r.proto3.util.equals(m, e, t);
        }
      }
      t.Option = m, m.runtime = r.proto3, m.typeName = "google.protobuf.Option", m.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "message",
        T: s.Any
      }]);
    }