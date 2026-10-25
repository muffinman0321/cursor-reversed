uJe = g({
    "text-format.js"() {
      "use strict";

      p(), Yi(), So(), fi();
    }
  }),
  mJe = g({
    "feature-set.js"() {
      "use strict";

      p(), bg(), mP();
    }
  }),
  pJe,
  Zq = g({
    "create-descriptor-set.js"() {
      "use strict";

      p(), bg(), Yi(), Cq(), zh(), uJe(), mJe(), fi(), bo(), pJe = {
        [kn.DOUBLE]: V.DOUBLE,
        [kn.FLOAT]: V.FLOAT,
        [kn.INT64]: V.INT64,
        [kn.UINT64]: V.UINT64,
        [kn.INT32]: V.INT32,
        [kn.FIXED64]: V.FIXED64,
        [kn.FIXED32]: V.FIXED32,
        [kn.BOOL]: V.BOOL,
        [kn.STRING]: V.STRING,
        [kn.GROUP]: void 0,
        [kn.MESSAGE]: void 0,
        [kn.BYTES]: V.BYTES,
        [kn.UINT32]: V.UINT32,
        [kn.ENUM]: void 0,
        [kn.SFIXED32]: V.SFIXED32,
        [kn.SFIXED64]: V.SFIXED64,
        [kn.SINT32]: V.SINT32,
        [kn.SINT64]: V.SINT64
      };
    }
  }),
  hJe = g({
    "create-registry.js"() {
      "use strict";

      p();
    }
  }),
  Rg,
  zc,
  eK = g({
    "timestamp_pb.js"() {
      "use strict";

      p(), qr(), So(), Ks(), Rg = class Nl extends fe {
        constructor(t) {
          super(), this.seconds = An.zero, this.nanos = 0, c.util.initPartial(t, this);
        }
        fromJson(t, n) {
          if (typeof t != "string") throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${c.json.debug(t)}`);
          const r = t.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
          if (!r) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          const s = Date.parse(r[1] + "-" + r[2] + "-" + r[3] + "T" + r[4] + ":" + r[5] + ":" + r[6] + (r[8] ? r[8] : "Z"));
          if (Number.isNaN(s)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
          if (s < Date.parse("0001-01-01T00:00:00Z") || s > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          return this.seconds = An.parse(s / 1e3), this.nanos = 0, r[7] && (this.nanos = parseInt("1" + r[7] + "0".repeat(9 - r[7].length)) - 1e9), this;
        }
        toJson(t) {
          const n = Number(this.seconds) * 1e3;
          if (n < Date.parse("0001-01-01T00:00:00Z") || n > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
          if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
          let r = "Z";
          if (this.nanos > 0) {
            const s = (this.nanos + 1e9).toString().substring(1);
            s.substring(3) === "000000" ? r = "." + s.substring(0, 3) + "Z" : s.substring(6) === "000" ? r = "." + s.substring(0, 6) + "Z" : r = "." + s + "Z";
          }
          return new Date(n).toISOString().replace(".000Z", r);
        }
        toDate() {
          return new Date(Number(this.seconds) * 1e3 + Math.ceil(this.nanos / 1e6));
        }
        static now() {
          return Nl.fromDate(new Date());
        }
        static fromDate(t) {
          const n = t.getTime();
          return new Nl({
            seconds: An.parse(Math.floor(n / 1e3)),
            nanos: n % 1e3 * 1e6
          });
        }
        static fromBinary(t, n) {
          return new Nl().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Nl().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Nl().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(Nl, t, n);
        }
      }, Rg.runtime = c, Rg.typeName = "google.protobuf.Timestamp", Rg.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "seconds",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "nanos",
        kind: "scalar",
        T: 5
      }]), zc = Rg;
    }
  }),
  Yy,
  tK = g({
    "duration_pb.js"() {
      "use strict";

      p(), qr(), So(), Ks(), Yy = class hv extends fe {
        constructor(t) {
          super(), this.seconds = An.zero, this.nanos = 0, c.util.initPartial(t, this);
        }
        fromJson(t, n) {
          if (typeof t != "string") throw new Error(`cannot decode google.protobuf.Duration from JSON: ${c.json.debug(t)}`);
          const r = t.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
          if (r === null) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${c.json.debug(t)}`);
          const s = Number(r[1]);
          if (s > 315576e6 || s < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${c.json.debug(t)}`);
          if (this.seconds = An.parse(s), typeof r[2] == "string") {
            const i = r[2] + "0".repeat(9 - r[2].length);
            this.nanos = parseInt(i), (s < 0 || Object.is(s, -0)) && (this.nanos = -this.nanos);
          }
          return this;
        }
        toJson(t) {
          if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
          let n = this.seconds.toString();
          if (this.nanos !== 0) {
            let r = Math.abs(this.nanos).toString();
            r = "0".repeat(9 - r.length) + r, r.substring(3) === "000000" ? r = r.substring(0, 3) : r.substring(6) === "000" && (r = r.substring(0, 6)), n += "." + r, this.nanos < 0 && Number(this.seconds) == 0 && (n = "-" + n);
          }
          return n + "s";
        }
        static fromBinary(t, n) {
          return new hv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new hv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new hv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(hv, t, n);
        }
      }, Yy.runtime = c, Yy.typeName = "google.protobuf.Duration", Yy.fields = c.util.newFieldList(() => [{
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
    }
  }),
  Cg,
  RP,
  CP = g({
    "any_pb.js"() {
      "use strict";

      p(), qr(), Ks(), Cg = class Pm extends fe {
        constructor(t) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), c.util.initPartial(t, this);
        }
        toJson(t) {
          if (this.typeUrl === "") return {};
          const n = this.typeUrlToName(this.typeUrl),
            r = t?.typeRegistry?.findMessage(n);
          if (!r) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let i = r.fromBinary(this.value).toJson(t);
          return (n.startsWith("google.protobuf.") || i === null || Array.isArray(i) || typeof i != "object") && (i = {
            value: i
          }), i["@type"] = this.typeUrl, i;
        }
        fromJson(t, n) {
          if (t === null || Array.isArray(t) || typeof t != "object") throw new Error(`cannot decode message google.protobuf.Any from JSON: expected object but got ${t === null ? "null" : Array.isArray(t) ? "array" : typeof t}`);
          if (Object.keys(t).length == 0) return this;
          const r = t["@type"];
          if (typeof r != "string" || r == "") throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const s = this.typeUrlToName(r),
            i = n?.typeRegistry?.findMessage(s);
          if (!i) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${r} is not in the type registry`);
          let a;
          if (s.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(t, "value")) a = i.fromJson(t.value, n);else {
            const o = Object.assign({}, t);
            delete o["@type"], a = i.fromJson(o, n);
          }
          return this.packFrom(a), this;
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
          let r = "";
          return typeof t == "string" ? r = t : r = t.typeName, n === r;
        }
        typeNameToUrl(t) {
          return `type.googleapis.com/${t}`;
        }
        typeUrlToName(t) {
          if (!t.length) throw new Error(`invalid type url: ${t}`);
          const n = t.lastIndexOf("/"),
            r = n >= 0 ? t.substring(n + 1) : t;
          if (!r.length) throw new Error(`invalid type url: ${t}`);
          return r;
        }
        static pack(t) {
          const n = new Pm();
          return n.packFrom(t), n;
        }
        static fromBinary(t, n) {
          return new Pm().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Pm().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Pm().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(Pm, t, n);
        }
      }, Cg.runtime = c, Cg.typeName = "google.protobuf.Any", Cg.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "type_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 12
      }]), RP = Cg;
    }
  }),
  Ig,
  zr,
  nK = g({
    "empty_pb.js"() {
      "use strict";

      p(), qr(), Ks(), Ig = class gv extends fe {
        constructor(t) {
          super(), c.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new gv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new gv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new gv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(gv, t, n);
        }
      }, Ig.runtime = c, Ig.typeName = "google.protobuf.Empty", Ig.fields = c.util.newFieldList(() => []), zr = Ig;
    }
  }),
  Jy,
  rK = g({
    "field_mask_pb.js"() {
      "use strict";

      p(), qr(), Ks(), Jy = class fv extends fe {
        constructor(t) {
          super(), this.paths = [], c.util.initPartial(t, this);
        }
        toJson(t) {
          function n(r) {
            let s = !1;
            const i = [];
            for (let a = 0; a < r.length; a++) {
              let o = r.charAt(a);
              switch (o) {
                case "_":
                  s = !0;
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
                  i.push(o), s = !1;
                  break;
                default:
                  s && (s = !1, o = o.toUpperCase()), i.push(o);
                  break;
              }
            }
            return i.join("");
          }
          return this.paths.map(r => {
            if (r.match(/_[0-9]?_/g) || r.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + r + '" is irreversible');
            return n(r);
          }).join(",");
        }
        fromJson(t, n) {
          if (typeof t != "string") throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + c.json.debug(t));
          if (t === "") return this;
          function r(s) {
            if (s.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
            const i = s.replace(/[A-Z]/g, a => "_" + a.toLowerCase());
            return i[0] === "_" ? i.substring(1) : i;
          }
          return this.paths = t.split(",").map(r), this;
        }
        static fromBinary(t, n) {
          return new fv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new fv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new fv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(fv, t, n);
        }
      }, Jy.runtime = c, Jy.typeName = "google.protobuf.FieldMask", Jy.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    }
  }),
  Ag,
  Mg,
  Aa,
  Pg,
  Ro,
  Ng,
  IP,
  sK = g({
    "struct_pb.js"() {
      "use strict";

      p(), Ks(), qr(), Ag = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(Ag || {}), c.util.setEnumType(Ag, "google.protobuf.NullValue", [{
        no: 0,
        name: "NULL_VALUE"
      }]), Mg = class _v extends fe {
        constructor(t) {
          super(), this.fields = {}, c.util.initPartial(t, this);
        }
        toJson(t) {
          const n = {};
          for (const [r, s] of Object.entries(this.fields)) n[r] = s.toJson(t);
          return n;
        }
        fromJson(t, n) {
          if (typeof t != "object" || t == null || Array.isArray(t)) throw new Error("cannot decode google.protobuf.Struct from JSON " + c.json.debug(t));
          for (const [r, s] of Object.entries(t)) this.fields[r] = Ro.fromJson(s);
          return this;
        }
        static fromBinary(t, n) {
          return new _v().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new _v().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new _v().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(_v, t, n);
        }
      }, Mg.runtime = c, Mg.typeName = "google.protobuf.Struct", Mg.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "fields",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: Ro
        }
      }]), Aa = Mg, Pg = class vv extends fe {
        constructor(t) {
          super(), this.kind = {
            case: void 0
          }, c.util.initPartial(t, this);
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
                value: IP.fromJson(t)
              } : this.kind = {
                case: "structValue",
                value: Aa.fromJson(t)
              };
              break;
            default:
              throw new Error("cannot decode google.protobuf.Value from JSON " + c.json.debug(t));
          }
          return this;
        }
        static fromBinary(t, n) {
          return new vv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new vv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new vv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(vv, t, n);
        }
      }, Pg.runtime = c, Pg.typeName = "google.protobuf.Value", Pg.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "null_value",
        kind: "enum",
        T: c.getEnumType(Ag),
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
        T: Aa,
        oneof: "kind"
      }, {
        no: 6,
        name: "list_value",
        kind: "message",
        T: IP,
        oneof: "kind"
      }]), Ro = Pg, Ng = class Tv extends fe {
        constructor(t) {
          super(), this.values = [], c.util.initPartial(t, this);
        }
        toJson(t) {
          return this.values.map(n => n.toJson());
        }
        fromJson(t, n) {
          if (!Array.isArray(t)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + c.json.debug(t));
          for (let r of t) this.values.push(Ro.fromJson(r));
          return this;
        }
        static fromBinary(t, n) {
          return new Tv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Tv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Tv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(Tv, t, n);
        }
      }, Ng.runtime = c, Ng.typeName = "google.protobuf.ListValue", Ng.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "values",
        kind: "message",
        T: Ro,
        repeated: !0
      }]), IP = Ng;
    }
  }),
  uu,
  mu,
  pu,
  hu,
  gu,
  fu,
  _u,
  vu,
  Tu,
  iK = g({
    "wrappers_pb.js"() {
      "use strict";

      p(), qr(), Ks(), fi(), So(), uu = class kv extends fe {
        constructor(t) {
          super(), this.value = 0, c.util.initPartial(t, this);
        }
        toJson(t) {
          return c.json.writeScalar(V.DOUBLE, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = c.json.readScalar(V.DOUBLE, t);
          } catch (r) {
            let s = 'cannot decode message google.protobuf.DoubleValue from JSON"';
            throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new kv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new kv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new kv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(kv, t, n);
        }
      }, uu.runtime = c, uu.typeName = "google.protobuf.DoubleValue", uu.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 1
      }]), uu.fieldWrapper = {
        wrapField(e) {
          return new uu({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, mu = class Sv extends fe {
        constructor(t) {
          super(), this.value = 0, c.util.initPartial(t, this);
        }
        toJson(t) {
          return c.json.writeScalar(V.FLOAT, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = c.json.readScalar(V.FLOAT, t);
          } catch (r) {
            let s = 'cannot decode message google.protobuf.FloatValue from JSON"';
            throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new Sv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Sv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Sv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(Sv, t, n);
        }
      }, mu.runtime = c, mu.typeName = "google.protobuf.FloatValue", mu.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 2
      }]), mu.fieldWrapper = {
        wrapField(e) {
          return new mu({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, pu = class yv extends fe {
        constructor(t) {
          super(), this.value = An.zero, c.util.initPartial(t, this);
        }
        toJson(t) {
          return c.json.writeScalar(V.INT64, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = c.json.readScalar(V.INT64, t);
          } catch (r) {
            let s = 'cannot decode message google.protobuf.Int64Value from JSON"';
            throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new yv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new yv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new yv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(yv, t, n);
        }
      }, pu.runtime = c, pu.typeName = "google.protobuf.Int64Value", pu.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 3
      }]), pu.fieldWrapper = {
        wrapField(e) {
          return new pu({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, hu = class wv extends fe {
        constructor(t) {
          super(), this.value = An.zero, c.util.initPartial(t, this);
        }
        toJson(t) {
          return c.json.writeScalar(V.UINT64, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = c.json.readScalar(V.UINT64, t);
          } catch (r) {
            let s = 'cannot decode message google.protobuf.UInt64Value from JSON"';
            throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new wv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new wv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new wv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(wv, t, n);
        }
      }, hu.runtime = c, hu.typeName = "google.protobuf.UInt64Value", hu.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 4
      }]), hu.fieldWrapper = {
        wrapField(e) {
          return new hu({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, gu = class Ev extends fe {
        constructor(t) {
          super(), this.value = 0, c.util.initPartial(t, this);
        }
        toJson(t) {
          return c.json.writeScalar(V.INT32, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = c.json.readScalar(V.INT32, t);
          } catch (r) {
            let s = 'cannot decode message google.protobuf.Int32Value from JSON"';
            throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new Ev().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Ev().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Ev().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(Ev, t, n);
        }
      }, gu.runtime = c, gu.typeName = "google.protobuf.Int32Value", gu.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 5
      }]), gu.fieldWrapper = {
        wrapField(e) {
          return new gu({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, fu = class bv extends fe {
        constructor(t) {
          super(), this.value = 0, c.util.initPartial(t, this);
        }
        toJson(t) {
          return c.json.writeScalar(V.UINT32, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = c.json.readScalar(V.UINT32, t);
          } catch (r) {
            let s = 'cannot decode message google.protobuf.UInt32Value from JSON"';
            throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new bv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new bv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new bv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(bv, t, n);
        }
      }, fu.runtime = c, fu.typeName = "google.protobuf.UInt32Value", fu.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 13
      }]), fu.fieldWrapper = {
        wrapField(e) {
          return new fu({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, _u = class Rv extends fe {
        constructor(t) {
          super(), this.value = !1, c.util.initPartial(t, this);
        }
        toJson(t) {
          return c.json.writeScalar(V.BOOL, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = c.json.readScalar(V.BOOL, t);
          } catch (r) {
            let s = 'cannot decode message google.protobuf.BoolValue from JSON"';
            throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new Rv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Rv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Rv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(Rv, t, n);
        }
      }, _u.runtime = c, _u.typeName = "google.protobuf.BoolValue", _u.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 8
      }]), _u.fieldWrapper = {
        wrapField(e) {
          return new _u({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, vu = class Cv extends fe {
        constructor(t) {
          super(), this.value = "", c.util.initPartial(t, this);
        }
        toJson(t) {
          return c.json.writeScalar(V.STRING, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = c.json.readScalar(V.STRING, t);
          } catch (r) {
            let s = 'cannot decode message google.protobuf.StringValue from JSON"';
            throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new Cv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Cv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Cv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(Cv, t, n);
        }
      }, vu.runtime = c, vu.typeName = "google.protobuf.StringValue", vu.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
      }]), vu.fieldWrapper = {
        wrapField(e) {
          return new vu({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      }, Tu = class Iv extends fe {
        constructor(t) {
          super(), this.value = new Uint8Array(0), c.util.initPartial(t, this);
        }
        toJson(t) {
          return c.json.writeScalar(V.BYTES, this.value, !0);
        }
        fromJson(t, n) {
          try {
            this.value = c.json.readScalar(V.BYTES, t);
          } catch (r) {
            let s = 'cannot decode message google.protobuf.BytesValue from JSON"';
            throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
          }
          return this;
        }
        static fromBinary(t, n) {
          return new Iv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Iv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Iv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(Iv, t, n);
        }
      }, Tu.runtime = c, Tu.typeName = "google.protobuf.BytesValue", Tu.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 12
      }]), Tu.fieldWrapper = {
        wrapField(e) {
          return new Tu({
            value: e
          });
        },
        unwrapField(e) {
          return e.value;
        }
      };
    }
  }),
  gJe,
  fJe = g({
    "create-registry-from-desc.js"() {
      "use strict";

      p(), Yi(), Ks(), Ay(), zh(), eK(), tK(), CP(), nK(), rK(), sK(), oP(), iK(), bg(), Zq(), bo(), gJe = [VH(Ag)];
    }
  }),
  _Je = g({
    "to-plain-message.js"() {
      "use strict";

      p(), bo();
    }
  }),
  Dg,
  aK,
  Xy,
  Qy,
  AP,
  Og,
  oK,
  vJe = g({
    "plugin_pb.js"() {
      "use strict";

      p(), qr(), Ay(), bg(), Dg = class Av extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Av().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Av().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Av().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(Av, t, n);
        }
      }, Dg.runtime = P, Dg.typeName = "google.protobuf.compiler.Version", Dg.fields = P.util.newFieldList(() => [{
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
      }]), aK = Dg, Xy = class Mv extends fe {
        constructor(t) {
          super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Mv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Mv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Mv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(Mv, t, n);
        }
      }, Xy.runtime = P, Xy.typeName = "google.protobuf.compiler.CodeGeneratorRequest", Xy.fields = P.util.newFieldList(() => [{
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
        T: Py,
        repeated: !0
      }, {
        no: 17,
        name: "source_file_descriptors",
        kind: "message",
        T: Py,
        repeated: !0
      }, {
        no: 3,
        name: "compiler_version",
        kind: "message",
        T: aK,
        opt: !0
      }]), Qy = class Pv extends fe {
        constructor(t) {
          super(), this.file = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Pv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Pv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Pv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(Pv, t, n);
        }
      }, Qy.runtime = P, Qy.typeName = "google.protobuf.compiler.CodeGeneratorResponse", Qy.fields = P.util.newFieldList(() => [{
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
        T: oK,
        repeated: !0
      }]), AP = (e => (e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", e))(AP || {}), P.util.setEnumType(AP, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
        no: 0,
        name: "FEATURE_NONE"
      }, {
        no: 1,
        name: "FEATURE_PROTO3_OPTIONAL"
      }, {
        no: 2,
        name: "FEATURE_SUPPORTS_EDITIONS"
      }]), Og = class Nv extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Nv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Nv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Nv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(Nv, t, n);
        }
      }, Og.runtime = P, Og.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", Og.fields = P.util.newFieldList(() => [{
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
        T: Xq,
        opt: !0
      }]), oK = Og;
    }
  }),
  Lg,
  Zy,
  MP = g({
    "source_context_pb.js"() {
      "use strict";

      p(), qr(), Ks(), Lg = class Dv extends fe {
        constructor(t) {
          super(), this.fileName = "", c.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Dv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Dv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Dv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return c.util.equals(Dv, t, n);
        }
      }, Lg.runtime = c, Lg.typeName = "google.protobuf.SourceContext", Lg.fields = c.util.newFieldList(() => [{
        no: 1,
        name: "file_name",
        kind: "scalar",
        T: 9
      }]), Zy = Lg;
    }
  }),
  Ma,
  ew,
  Ug,
  cK,
  tw,
  nw,
  rw,
  xg,
  lK,
  Fg,
  Yc