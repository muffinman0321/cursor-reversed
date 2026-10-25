492(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.Duration = void 0;
      const a = t(228),
        r = t(727),
        o = t(100);
      class s extends a.Message {
        constructor(e) {
          super(), this.seconds = r.protoInt64.zero, this.nanos = 0, o.proto3.util.initPartial(e, this);
        }
        fromJson(e, n) {
          if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${o.proto3.json.debug(e)}`);
          const t = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
          if (null === t) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${o.proto3.json.debug(e)}`);
          const a = Number(t[1]);
          if (a > 315576e6 || a < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${o.proto3.json.debug(e)}`);
          if (this.seconds = r.protoInt64.parse(a), "string" == typeof t[2]) {
            const e = t[2] + "0".repeat(9 - t[2].length);
            this.nanos = parseInt(e), (a < 0 || Object.is(a, -0)) && (this.nanos = -this.nanos);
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
        static fromBinary(e, n) {
          return new s().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new s().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new s().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto3.util.equals(s, e, n);
        }
      }
      n.Duration = s, s.runtime = o.proto3, s.typeName = "google.protobuf.Duration", s.fields = o.proto3.util.newFieldList(() => [{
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
    723(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.Empty = void 0;
      const a = t(228),
        r = t(100);
      class o extends a.Message {
        constructor(e) {
          super(), r.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new o().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new o().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new o().fromJsonString(e, n);
        }
        static equals(e, n) {
          return r.proto3.util.equals(o, e, n);
        }
      }
      n.Empty = o, o.runtime = r.proto3, o.typeName = "google.protobuf.Empty", o.fields = r.proto3.util.newFieldList(() => []);
    },
    559(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.FieldMask = void 0;
      const a = t(228),
        r = t(100);
      class o extends a.Message {
        constructor(e) {
          super(), this.paths = [], r.proto3.util.initPartial(e, this);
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
          if ("string" != typeof e) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + r.proto3.json.debug(e));
          if ("" === e) return this;
          return this.paths = e.split(",").map((function (e) {
            if (e.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
            const n = e.replace(/[A-Z]/g, e => "_" + e.toLowerCase());
            return "_" === n[0] ? n.substring(1) : n;
          })), this;
        }
        static fromBinary(e, n) {
          return new o().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new o().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new o().fromJsonString(e, n);
        }
        static equals(e, n) {
          return r.proto3.util.equals(o, e, n);
        }
      }
      n.FieldMask = o, o.runtime = r.proto3, o.typeName = "google.protobuf.FieldMask", o.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    },
    827(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.SourceContext = void 0;
      const a = t(228),
        r = t(100);
      class o extends a.Message {
        constructor(e) {
          super(), this.fileName = "", r.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new o().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new o().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new o().fromJsonString(e, n);
        }
        static equals(e, n) {
          return r.proto3.util.equals(o, e, n);
        }
      }
      n.SourceContext = o, o.runtime = r.proto3, o.typeName = "google.protobuf.SourceContext", o.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "file_name",
        kind: "scalar",
        T: 9
      }]);
    },
    779(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.ListValue = n.Value = n.Struct = n.NullValue = void 0;
      const a = t(100),
        r = t(228);
      var o;
      !function (e) {
        e[e.NULL_VALUE = 0] = "NULL_VALUE";
      }(o || (n.NullValue = o = {})), a.proto3.util.setEnumType(o, "google.protobuf.NullValue", [{
        no: 0,
        name: "NULL_VALUE"
      }]);
      class s extends r.Message {
        constructor(e) {
          super(), this.fields = {}, a.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          const n = {};
          for (const [t, a] of Object.entries(this.fields)) n[t] = a.toJson(e);
          return n;
        }
        fromJson(e, n) {
          if ("object" != typeof e || null == e || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + a.proto3.json.debug(e));
          for (const [n, t] of Object.entries(e)) this.fields[n] = i.fromJson(t);
          return this;
        }
        static fromBinary(e, n) {
          return new s().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new s().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new s().fromJsonString(e, n);
        }
        static equals(e, n) {
          return a.proto3.util.equals(s, e, n);
        }
      }
      n.Struct = s, s.runtime = a.proto3, s.typeName = "google.protobuf.Struct", s.fields = a.proto3.util.newFieldList(() => [{
        no: 1,
        name: "fields",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: i
        }
      }]);
      class i extends r.Message {
        constructor(e) {
          super(), this.kind = {
            case: void 0
          }, a.proto3.util.initPartial(e, this);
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
                value: o.NULL_VALUE
              } : Array.isArray(e) ? this.kind = {
                case: "listValue",
                value: l.fromJson(e)
              } : this.kind = {
                case: "structValue",
                value: s.fromJson(e)
              };
              break;
            default:
              throw new Error("cannot decode google.protobuf.Value from JSON " + a.proto3.json.debug(e));
          }
          return this;
        }
        static fromBinary(e, n) {
          return new i().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new i().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new i().fromJsonString(e, n);
        }
        static equals(e, n) {
          return a.proto3.util.equals(i, e, n);
        }
      }
      n.Value = i, i.runtime = a.proto3, i.typeName = "google.protobuf.Value", i.fields = a.proto3.util.newFieldList(() => [{
        no: 1,
        name: "null_value",
        kind: "enum",
        T: a.proto3.getEnumType(o),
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
        T: l,
        oneof: "kind"
      }]);
      class l extends r.Message {
        constructor(e) {
          super(), this.values = [], a.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return this.values.map(e => e.toJson());
        }
        fromJson(e, n) {
          if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + a.proto3.json.debug(e));
          for (let n of e) this.values.push(i.fromJson(n));
          return this;
        }
        static fromBinary(e, n) {
          return new l().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new l().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new l().fromJsonString(e, n);
        }
        static equals(e, n) {
          return a.proto3.util.equals(l, e, n);
        }
      }
      n.ListValue = l, l.runtime = a.proto3, l.typeName = "google.protobuf.ListValue", l.fields = a.proto3.util.newFieldList(() => [{
        no: 1,
        name: "values",
        kind: "message",
        T: i,
        repeated: !0
      }]);
    },
    847(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.Timestamp = void 0;
      const a = t(228),
        r = t(727),
        o = t(100);
      class s extends a.Message {
        constructor(e) {
          super(), this.seconds = r.protoInt64.zero, this.nanos = 0, o.proto3.util.initPartial(e, this);
        }
        fromJson(e, n) {
          if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${o.proto3.json.debug(e)}`);
          const t = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
          if (!t) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          const a = Date.parse(t[1] + "-" + t[2] + "-" + t[3] + "T" + t[4] + ":" + t[5] + ":" + t[6] + (t[8] ? t[8] : "Z"));
          if (Number.isNaN(a)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          if (a < Date.parse("0001-01-01T00:00:00Z") || a > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          return this.seconds = r.protoInt64.parse(a / 1e3), this.nanos = 0, t[7] && (this.nanos = parseInt("1" + t[7] + "0".repeat(9 - t[7].length)) - 1e9), this;
        }
        toJson(e) {
          const n = 1e3 * Number(this.seconds);
          if (n < Date.parse("0001-01-01T00:00:00Z") || n > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
          let t = "Z";
          if (this.nanos > 0) {
            const e = (this.nanos + 1e9).toString().substring(1);
            t = "000000" === e.substring(3) ? "." + e.substring(0, 3) + "Z" : "000" === e.substring(6) ? "." + e.substring(0, 6) + "Z" : "." + e + "Z";
          }
          return new Date(n).toISOString().replace(".000Z", t);
        }
        toDate() {
          return new Date(1e3 * Number(this.seconds) + Math.ceil(this.nanos / 1e6));
        }
        static now() {
          return s.fromDate(new Date());
        }
        static fromDate(e) {
          const n = e.getTime();
          return new s({
            seconds: r.protoInt64.parse(Math.floor(n / 1e3)),
            nanos: n % 1e3 * 1e6
          });
        }
        static fromBinary(e, n) {
          return new s().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new s().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new s().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto3.util.equals(s, e, n);
        }
      }
      n.Timestamp = s, s.runtime = o.proto3, s.typeName = "google.protobuf.Timestamp", s.fields = o.proto3.util.newFieldList(() => [{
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
    948(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.Option = n.EnumValue = n.Enum = n.Field_Cardinality = n.Field_Kind = n.Field = n.Type = n.Syntax = void 0;
      const a = t(100),
        r = t(228),
        o = t(827),
        s = t(262);
      var i, l, c;
      !function (e) {
        e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS";
      }(i || (n.Syntax = i = {})), a.proto3.util.setEnumType(i, "google.protobuf.Syntax", [{
        no: 0,
        name: "SYNTAX_PROTO2"
      }, {
        no: 1,
        name: "SYNTAX_PROTO3"
      }, {
        no: 2,
        name: "SYNTAX_EDITIONS"
      }]);
      class m extends r.Message {
        constructor(e) {
          super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = i.PROTO2, this.edition = "", a.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new m().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new m().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new m().fromJsonString(e, n);
        }
        static equals(e, n) {
          return a.proto3.util.equals(m, e, n);
        }
      }
      n.Type = m, m.runtime = a.proto3, m.typeName = "google.protobuf.Type", m.fields = a.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "fields",
        kind: "message",
        T: u,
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
        T: f,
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
        T: a.proto3.getEnumType(i)
      }, {
        no: 7,
        name: "edition",
        kind: "scalar",
        T: 9
      }]);
      class u extends r.Message {
        constructor(e) {
          super(), this.kind = l.TYPE_UNKNOWN, this.cardinality = c.UNKNOWN, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", a.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new u().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new u().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new u().fromJsonString(e, n);
        }
        static equals(e, n) {
          return a.proto3.util.equals(u, e, n);
        }
      }
      n.Field = u, u.runtime = a.proto3, u.typeName = "google.protobuf.Field", u.fields = a.proto3.util.newFieldList(() => [{
        no: 1,
        name: "kind",
        kind: "enum",
        T: a.proto3.getEnumType(l)
      }, {
        no: 2,
        name: "cardinality",
        kind: "enum",
        T: a.proto3.getEnumType(c)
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
        T: f,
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
      }(l || (n.Field_Kind = l = {})), a.proto3.util.setEnumType(l, "google.protobuf.Field.Kind", [{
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
      }(c || (n.Field_Cardinality = c = {})), a.proto3.util.setEnumType(c, "google.protobuf.Field.Cardinality", [{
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
      class d extends r.Message {
        constructor(e) {
          super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = i.PROTO2, this.edition = "", a.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new d().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new d().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new d().fromJsonString(e, n);
        }
        static equals(e, n) {
          return a.proto3.util.equals(d, e, n);
        }
      }
      n.Enum = d, d.runtime = a.proto3, d.typeName = "google.protobuf.Enum", d.fields = a.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "enumvalue",
        kind: "message",
        T: p,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: f,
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
        T: a.proto3.getEnumType(i)
      }, {
        no: 6,
        name: "edition",
        kind: "scalar",
        T: 9
      }]);
      class p extends r.Message {
        constructor(e) {
          super(), this.name = "", this.number = 0, this.options = [], a.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new p().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new p().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new p().fromJsonString(e, n);
        }
        static equals(e, n) {
          return a.proto3.util.equals(p, e, n);
        }
      }
      n.EnumValue = p, p.runtime = a.proto3, p.typeName = "google.protobuf.EnumValue", p.fields = a.proto3.util.newFieldList(() => [{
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
        T: f,
        repeated: !0
      }]);
      class f extends r.Message {
        constructor(e) {
          super(), this.name = "", a.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new f().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new f().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new f().fromJsonString(e, n);
        }
        static equals(e, n) {
          return a.proto3.util.equals(f, e, n);
        }
      }
      n.Option = f, f.runtime = a.proto3, f.typeName = "google.protobuf.Option", f.fields = a.proto3.util.newFieldList(() => [{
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