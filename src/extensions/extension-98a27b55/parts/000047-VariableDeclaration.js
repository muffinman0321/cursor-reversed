var Hp = (e => (e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED", e))(Hp || {});
    Fu.util.setEnumType(Hp, "google.protobuf.FeatureSet.EnumType", [{
      no: 0,
      name: "ENUM_TYPE_UNKNOWN"
    }, {
      no: 1,
      name: "OPEN"
    }, {
      no: 2,
      name: "CLOSED"
    }]);
    var zp = (e => (e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED", e))(zp || {});
    Fu.util.setEnumType(zp, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
      no: 0,
      name: "REPEATED_FIELD_ENCODING_UNKNOWN"
    }, {
      no: 1,
      name: "PACKED"
    }, {
      no: 2,
      name: "EXPANDED"
    }]);
    var Zp = (e => (e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE", e))(Zp || {});
    Fu.util.setEnumType(Zp, "google.protobuf.FeatureSet.Utf8Validation", [{
      no: 0,
      name: "UTF8_VALIDATION_UNKNOWN"
    }, {
      no: 2,
      name: "VERIFY"
    }, {
      no: 3,
      name: "NONE"
    }]);
    var Xp = (e => (e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED", e))(Xp || {});
    Fu.util.setEnumType(Xp, "google.protobuf.FeatureSet.MessageEncoding", [{
      no: 0,
      name: "MESSAGE_ENCODING_UNKNOWN"
    }, {
      no: 1,
      name: "LENGTH_PREFIXED"
    }, {
      no: 2,
      name: "DELIMITED"
    }]);
    var Qp = (e => (e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", e))(Qp || {});
    Fu.util.setEnumType(Qp, "google.protobuf.FeatureSet.JsonFormat", [{
      no: 0,
      name: "JSON_FORMAT_UNKNOWN"
    }, {
      no: 1,
      name: "ALLOW"
    }, {
      no: 2,
      name: "LEGACY_BEST_EFFORT"
    }]);
    const eT = class e extends Td {
      constructor(e) {
        super(), this.defaults = [], Fu.util.initPartial(e, this);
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
        return Fu.util.equals(e, n, a);
      }
    };
    eT.runtime = Fu, eT.typeName = "google.protobuf.FeatureSetDefaults", eT.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "defaults",
      kind: "message",
      T: aT,
      repeated: !0
    }, {
      no: 4,
      name: "minimum_edition",
      kind: "enum",
      T: Fu.getEnumType(Bu),
      opt: !0
    }, {
      no: 5,
      name: "maximum_edition",
      kind: "enum",
      T: Fu.getEnumType(Bu),
      opt: !0
    }]);
    const nT = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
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
        return Fu.util.equals(e, n, a);
      }
    };
    nT.runtime = Fu, nT.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", nT.fields = Fu.util.newFieldList(() => [{
      no: 3,
      name: "edition",
      kind: "enum",
      T: Fu.getEnumType(Bu),
      opt: !0
    }, {
      no: 4,
      name: "overridable_features",
      kind: "message",
      T: Kp,
      opt: !0
    }, {
      no: 5,
      name: "fixed_features",
      kind: "message",
      T: Kp,
      opt: !0
    }]);
    let aT = nT;
    const tT = class e extends Td {
      constructor(e) {
        super(), this.location = [], Fu.util.initPartial(e, this);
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
        return Fu.util.equals(e, n, a);
      }
    };
    tT.runtime = Fu, tT.typeName = "google.protobuf.SourceCodeInfo", tT.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "location",
      kind: "message",
      T: rT,
      repeated: !0
    }]);
    let sT = tT;
    const oT = class e extends Td {
      constructor(e) {
        super(), this.path = [], this.span = [], this.leadingDetachedComments = [], Fu.util.initPartial(e, this);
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
        return Fu.util.equals(e, n, a);
      }
    };
    oT.runtime = Fu, oT.typeName = "google.protobuf.SourceCodeInfo.Location", oT.fields = Fu.util.newFieldList(() => [{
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
    let rT = oT;
    const iT = class e extends Td {
      constructor(e) {
        super(), this.annotation = [], Fu.util.initPartial(e, this);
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
        return Fu.util.equals(e, n, a);
      }
    };
    iT.runtime = Fu, iT.typeName = "google.protobuf.GeneratedCodeInfo", iT.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "annotation",
      kind: "message",
      T: cT,
      repeated: !0
    }]);
    let mT = iT;
    const lT = class e extends Td {
      constructor(e) {
        super(), this.path = [], Fu.util.initPartial(e, this);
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
        return Fu.util.equals(e, n, a);
      }
    };
    lT.runtime = Fu, lT.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", lT.fields = Fu.util.newFieldList(() => [{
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
      T: Fu.getEnumType(dT),
      opt: !0
    }]);
    let cT = lT;
    var dT = (e => (e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS", e))(dT || {});
    Fu.util.setEnumType(dT, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
      no: 0,
      name: "NONE"
    }, {
      no: 1,
      name: "SET"
    }, {
      no: 2,
      name: "ALIAS"
    }]);
    ap.DOUBLE, Rd.DOUBLE, ap.FLOAT, Rd.FLOAT, ap.INT64, Rd.INT64, ap.UINT64, Rd.UINT64, ap.INT32, Rd.INT32, ap.FIXED64, Rd.FIXED64, ap.FIXED32, Rd.FIXED32, ap.BOOL, Rd.BOOL, ap.STRING, Rd.STRING, ap.GROUP, ap.MESSAGE, ap.BYTES, Rd.BYTES, ap.UINT32, Rd.UINT32, ap.ENUM, ap.SFIXED32, Rd.SFIXED32, ap.SFIXED64, Rd.SFIXED64, ap.SINT32, Rd.SINT32, ap.SINT64, Rd.SINT64;
    const uT = class e extends Td {
      constructor(e) {
        super(), this.seconds = Id.zero, this.nanos = 0, Uu.util.initPartial(e, this);
      }
      fromJson(e, n) {
        if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${Uu.json.debug(e)}`);
        const a = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
        if (!a) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
        const t = Date.parse(a[1] + "-" + a[2] + "-" + a[3] + "T" + a[4] + ":" + a[5] + ":" + a[6] + (a[8] ? a[8] : "Z"));
        if (Number.isNaN(t)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
        if (t < Date.parse("0001-01-01T00:00:00Z") || t > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
        return this.seconds = Id.parse(t / 1e3), this.nanos = 0, a[7] && (this.nanos = parseInt("1" + a[7] + "0".repeat(9 - a[7].length)) - 1e9), this;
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
          seconds: Id.parse(Math.floor(a / 1e3)),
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
        return Uu.util.equals(e, n, a);
      }
    };
    uT.runtime = Uu, uT.typeName = "google.protobuf.Timestamp", uT.fields = Uu.util.newFieldList(() => [{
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
    let pT = uT;
    const TT = class e extends Td {
      constructor(e) {
        super(), this.seconds = Id.zero, this.nanos = 0, Uu.util.initPartial(e, this);
      }
      fromJson(e, n) {
        if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${Uu.json.debug(e)}`);
        const a = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
        if (null === a) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${Uu.json.debug(e)}`);
        const t = Number(a[1]);
        if (t > 315576e6 || t < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${Uu.json.debug(e)}`);
        if (this.seconds = Id.parse(t), "string" == typeof a[2]) {
          const e = a[2] + "0".repeat(9 - a[2].length);
          this.nanos = parseInt(e), (t < 0 || Object.is(t, -0)) && (this.nanos = -this.nanos);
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
        return Uu.util.equals(e, n, a);
      }
    };
    TT.runtime = Uu, TT.typeName = "google.protobuf.Duration", TT.fields = Uu.util.newFieldList(() => [{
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
    const _T = class e extends Td {
      constructor(e) {
        super(), this.typeUrl = "", this.value = new Uint8Array(0), Uu.util.initPartial(e, this);
      }
      toJson(e) {
        if ("" === this.typeUrl) return {};
        const n = this.typeUrlToName(this.typeUrl),
          a = e?.typeRegistry?.findMessage(n);
        if (!a) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
        let t = a.fromBinary(this.value).toJson(e);
        return (n.startsWith("google.protobuf.") || null === t || Array.isArray(t) || "object" != typeof t) && (t = {
          value: t
        }), t["@type"] = this.typeUrl, t;
      }
      fromJson(e, n) {
        if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
        if (0 == Object.keys(e).length) return this;
        const a = e["@type"];
        if ("string" != typeof a || "" == a) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
        const t = this.typeUrlToName(a),
          s = n?.typeRegistry?.findMessage(t);
        if (!s) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${a} is not in the type registry`);
        let o;
        if (t.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) o = s.fromJson(e.value, n);else {
          const a = Object.assign({}, e);
          delete a["@type"], o = s.fromJson(a, n);
        }
        return this.packFrom(o), this;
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
        return Uu.util.equals(e, n, a);
      }
    };
    _T.runtime = Uu, _T.typeName = "google.protobuf.Any", _T.fields = Uu.util.newFieldList(() => [{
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
    let gT = _T;
    const kT = class e extends Td {
      constructor(e) {
        super(), Uu.util.initPartial(e, this);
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
        return Uu.util.equals(e, n, a);
      }
    };
    kT.runtime = Uu, kT.typeName = "google.protobuf.Empty", kT.fields = Uu.util.newFieldList(() => []);
    let fT = kT;
    const hT = class e extends Td {
      constructor(e) {
        super(), this.paths = [], Uu.util.initPartial(e, this);
      }
      toJson(e) {
        return this.paths.map(e => {
          if (e.match(/_[0-9]?_/g) || e.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + e + '" is irreversible');
          return function (e) {
            let n = !1;
            const a = [];
            for (let t = 0; t < e.length; t++) {
              let s = e.charAt(t);
              switch (s) {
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
                  a.push(s), n = !1;
                  break;
                default:
                  n && (n = !1, s = s.toUpperCase()), a.push(s);
              }
            }
            return a.join("");
          }(e);
        }).join(",");
      }
      fromJson(e, n) {
        if ("string" != typeof e) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + Uu.json.debug(e));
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
        return Uu.util.equals(e, n, a);
      }
    };
    hT.runtime = Uu, hT.typeName = "google.protobuf.FieldMask", hT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    var vT = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(vT || {});
    Uu.util.setEnumType(vT, "google.protobuf.NullValue", [{
      no: 0,
      name: "NULL_VALUE"
    }]);
    const yT = class e extends Td {
      constructor(e) {
        super(), this.fields = {}, Uu.util.initPartial(e, this);
      }
      toJson(e) {
        const n = {};
        for (const [a, t] of Object.entries(this.fields)) n[a] = t.toJson(e);
        return n;
      }
      fromJson(e, n) {
        if ("object" != typeof e || null == e || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + Uu.json.debug(e));
        for (const [n, a] of Object.entries(e)) this.fields[n] = NT.fromJson(a);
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
        return Uu.util.equals(e, n, a);
      }
    };
    yT.runtime = Uu, yT.typeName = "google.protobuf.Struct", yT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "fields",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: NT
      }
    }]);
    let ET = yT;
    const ST = class e extends Td {
      constructor(e) {
        super(), this.kind = {
          case: void 0
        }, Uu.util.initPartial(e, this);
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
              value: RT.fromJson(e)
            } : this.kind = {
              case: "structValue",
              value: ET.fromJson(e)
            };
            break;
          default:
            throw new Error("cannot decode google.protobuf.Value from JSON " + Uu.json.debug(e));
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
        return Uu.util.equals(e, n, a);
      }
    };
    ST.runtime = Uu, ST.typeName = "google.protobuf.Value", ST.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "null_value",
      kind: "enum",
      T: Uu.getEnumType(vT),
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
      T: ET,
      oneof: "kind"
    }, {
      no: 6,
      name: "list_value",
      kind: "message",
      T: RT,
      oneof: "kind"
    }]);
    let NT = ST;
    const IT = class e extends Td {
      constructor(e) {
        super(), this.values = [], Uu.util.initPartial(e, this);
      }
      toJson(e) {
        return this.values.map(e => e.toJson());
      }
      fromJson(e, n) {
        if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + Uu.json.debug(e));
        for (let n of e) this.values.push(NT.fromJson(n));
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
        return Uu.util.equals(e, n, a);
      }
    };
    IT.runtime = Uu, IT.typeName = "google.protobuf.ListValue", IT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "values",
      kind: "message",
      T: NT,
      repeated: !0
    }]);
    let RT = IT;
    const wT = class e extends Td {
      constructor(e) {
        super(), this.value = 0, Uu.util.initPartial(e, this);
      }
      toJson(e) {
        return Uu.json.writeScalar(Rd.DOUBLE, this.value, !0);
      }
      fromJson(e, n) {
        try {
          this.value = Uu.json.readScalar(Rd.DOUBLE, e);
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
        return Uu.util.equals(e, n, a);
      }
    };
    wT.runtime = Uu, wT.typeName = "google.protobuf.DoubleValue", wT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 1
    }]), wT.fieldWrapper = {
      wrapField: e => new wT({
        value: e
      }),
      unwrapField: e => e.value
    };
    const bT = class e extends Td {
      constructor(e) {
        super(), this.value = 0, Uu.util.initPartial(e, this);
      }
      toJson(e) {
        return Uu.json.writeScalar(Rd.FLOAT, this.value, !0);
      }
      fromJson(e, n) {
        try {
          this.value = Uu.json.readScalar(Rd.FLOAT, e);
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
        return Uu.util.equals(e, n, a);
      }
    };
    bT.runtime = Uu, bT.typeName = "google.protobuf.FloatValue", bT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 2
    }]), bT.fieldWrapper = {
      wrapField: e => new bT({
        value: e
      }),
      unwrapField: e => e.value
    };
    const CT = class e extends Td {
      constructor(e) {
        super(), this.value = Id.zero, Uu.util.initPartial(e, this);
      }
      toJson(e) {
        return Uu.json.writeScalar(Rd.INT64, this.value, !0);
      }
      fromJson(e, n) {
        try {
          this.value = Uu.json.readScalar(Rd.INT64, e);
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
        return Uu.util.equals(e, n, a);
      }
    };
    CT.runtime = Uu, CT.typeName = "google.protobuf.Int64Value", CT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 3
    }]), CT.fieldWrapper = {
      wrapField: e => new CT({
        value: e
      }),
      unwrapField: e => e.value
    };
    const OT = class e extends Td {
      constructor(e) {
        super(), this.value = Id.zero, Uu.util.initPartial(e, this);
      }
      toJson(e) {
        return Uu.json.writeScalar(Rd.UINT64, this.value, !0);
      }
      fromJson(e, n) {
        try {
          this.value = Uu.json.readScalar(Rd.UINT64, e);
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
        return Uu.util.equals(e, n, a);
      }
    };
    OT.runtime = Uu, OT.typeName = "google.protobuf.UInt64Value", OT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 4
    }]), OT.fieldWrapper = {
      wrapField: e => new OT({
        value: e
      }),
      unwrapField: e => e.value
    };
    const MT = class e extends Td {
      constructor(e) {
        super(), this.value = 0, Uu.util.initPartial(e, this);
      }
      toJson(e) {
        return Uu.json.writeScalar(Rd.INT32, this.value, !0);
      }
      fromJson(e, n) {
        try {
          this.value = Uu.json.readScalar(Rd.INT32, e);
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
        return Uu.util.equals(e, n, a);
      }
    };
    MT.runtime = Uu, MT.typeName = "google.protobuf.Int32Value", MT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 5
    }]), MT.fieldWrapper = {
      wrapField: e => new MT({
        value: e
      }),
      unwrapField: e => e.value
    };
    const PT = class e extends Td {
      constructor(e) {
        super(), this.value = 0, Uu.util.initPartial(e, this);
      }
      toJson(e) {
        return Uu.json.writeScalar(Rd.UINT32, this.value, !0);
      }
      fromJson(e, n) {
        try {
          this.value = Uu.json.readScalar(Rd.UINT32, e);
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
        return Uu.util.equals(e, n, a);
      }
    };
    PT.runtime = Uu, PT.typeName = "google.protobuf.UInt32Value", PT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 13
    }]), PT.fieldWrapper = {
      wrapField: e => new PT({
        value: e
      }),
      unwrapField: e => e.value
    };
    const AT = class e extends Td {
      constructor(e) {
        super(), this.value = !1, Uu.util.initPartial(e, this);
      }
      toJson(e) {
        return Uu.json.writeScalar(Rd.BOOL, this.value, !0);
      }
      fromJson(e, n) {
        try {
          this.value = Uu.json.readScalar(Rd.BOOL, e);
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
        return Uu.util.equals(e, n, a);
      }
    };
    AT.runtime = Uu, AT.typeName = "google.protobuf.BoolValue", AT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 8
    }]), AT.fieldWrapper = {
      wrapField: e => new AT({
        value: e
      }),
      unwrapField: e => e.value
    };
    const DT = class e extends Td {
      constructor(e) {
        super(), this.value = "", Uu.util.initPartial(e, this);
      }
      toJson(e) {
        return Uu.json.writeScalar(Rd.STRING, this.value, !0);
      }
      fromJson(e, n) {
        try {
          this.value = Uu.json.readScalar(Rd.STRING, e);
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
        return Uu.util.equals(e, n, a);
      }
    };
    DT.runtime = Uu, DT.typeName = "google.protobuf.StringValue", DT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9
    }]), DT.fieldWrapper = {
      wrapField: e => new DT({
        value: e
      }),
      unwrapField: e => e.value
    };
    const xT = class e extends Td {
      constructor(e) {
        super(), this.value = new Uint8Array(0), Uu.util.initPartial(e, this);
      }
      toJson(e) {
        return Uu.json.writeScalar(Rd.BYTES, this.value, !0);
      }
      fromJson(e, n) {
        try {
          this.value = Uu.json.readScalar(Rd.BYTES, e);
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
        return Uu.util.equals(e, n, a);
      }
    };
    xT.runtime = Uu, xT.typeName = "google.protobuf.BytesValue", xT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 12
    }]), xT.fieldWrapper = {
      wrapField: e => new xT({
        value: e
      }),
      unwrapField: e => e.value
    };
    ld(vT);
    const UT = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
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
        return Fu.util.equals(e, n, a);
      }
    };
    UT.runtime = Fu, UT.typeName = "google.protobuf.compiler.Version", UT.fields = Fu.util.newFieldList(() => [{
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
    let FT = UT;
    const LT = class e extends Td {
      constructor(e) {
        super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], Fu.util.initPartial(e, this);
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
        return Fu.util.equals(e, n, a);
      }
    };