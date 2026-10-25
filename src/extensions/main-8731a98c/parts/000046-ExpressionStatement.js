so.runtime = xn, so.typeName = "google.protobuf.SourceCodeInfo.Location", so.fields = xn.util.newFieldList(() => [{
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
    let ao = so;
    const uo = class e extends mt {
      constructor(e) {
        super(), this.annotation = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    uo.runtime = xn, uo.typeName = "google.protobuf.GeneratedCodeInfo", uo.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "annotation",
      kind: "message",
      T: po,
      repeated: !0
    }]);
    let lo = uo;
    const co = class e extends mt {
      constructor(e) {
        super(), this.path = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    co.runtime = xn, co.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", co.fields = xn.util.newFieldList(() => [{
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
      T: xn.getEnumType(fo),
      opt: !0
    }]);
    let po = co;
    var fo = (e => (e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS", e))(fo || {});
    xn.util.setEnumType(fo, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
      no: 0,
      name: "NONE"
    }, {
      no: 1,
      name: "SET"
    }, {
      no: 2,
      name: "ALIAS"
    }]);
    rr.DOUBLE, kt.DOUBLE, rr.FLOAT, kt.FLOAT, rr.INT64, kt.INT64, rr.UINT64, kt.UINT64, rr.INT32, kt.INT32, rr.FIXED64, kt.FIXED64, rr.FIXED32, kt.FIXED32, rr.BOOL, kt.BOOL, rr.STRING, kt.STRING, rr.GROUP, rr.MESSAGE, rr.BYTES, kt.BYTES, rr.UINT32, kt.UINT32, rr.ENUM, rr.SFIXED32, kt.SFIXED32, rr.SFIXED64, kt.SFIXED64, rr.SINT32, kt.SINT32, rr.SINT64, kt.SINT64;
    const mo = class e extends mt {
      constructor(e) {
        super(), this.seconds = Nt.zero, this.nanos = 0, Jn.util.initPartial(e, this);
      }
      fromJson(e, t) {
        if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${Jn.json.debug(e)}`);
        const n = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
        if (!n) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
        const r = Date.parse(n[1] + "-" + n[2] + "-" + n[3] + "T" + n[4] + ":" + n[5] + ":" + n[6] + (n[8] ? n[8] : "Z"));
        if (Number.isNaN(r)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
        if (r < Date.parse("0001-01-01T00:00:00Z") || r > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
        return this.seconds = Nt.parse(r / 1e3), this.nanos = 0, n[7] && (this.nanos = parseInt("1" + n[7] + "0".repeat(9 - n[7].length)) - 1e9), this;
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
        return e.fromDate(new Date());
      }
      static fromDate(t) {
        const n = t.getTime();
        return new e({
          seconds: Nt.parse(Math.floor(n / 1e3)),
          nanos: n % 1e3 * 1e6
        });
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    mo.runtime = Jn, mo.typeName = "google.protobuf.Timestamp", mo.fields = Jn.util.newFieldList(() => [{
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
    const ho = class e extends mt {
      constructor(e) {
        super(), this.seconds = Nt.zero, this.nanos = 0, Jn.util.initPartial(e, this);
      }
      fromJson(e, t) {
        if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${Jn.json.debug(e)}`);
        const n = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
        if (null === n) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${Jn.json.debug(e)}`);
        const r = Number(n[1]);
        if (r > 315576e6 || r < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${Jn.json.debug(e)}`);
        if (this.seconds = Nt.parse(r), "string" == typeof n[2]) {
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
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    ho.runtime = Jn, ho.typeName = "google.protobuf.Duration", ho.fields = Jn.util.newFieldList(() => [{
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
    const go = class e extends mt {
      constructor(e) {
        super(), this.typeUrl = "", this.value = new Uint8Array(0), Jn.util.initPartial(e, this);
      }
      toJson(e) {
        if ("" === this.typeUrl) return {};
        const t = this.typeUrlToName(this.typeUrl),
          n = e?.typeRegistry?.findMessage(t);
        if (!n) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
        let r = n.fromBinary(this.value).toJson(e);
        return (t.startsWith("google.protobuf.") || null === r || Array.isArray(r) || "object" != typeof r) && (r = {
          value: r
        }), r["@type"] = this.typeUrl, r;
      }
      fromJson(e, t) {
        if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
        if (0 == Object.keys(e).length) return this;
        const n = e["@type"];
        if ("string" != typeof n || "" == n) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
        const r = this.typeUrlToName(n),
          o = t?.typeRegistry?.findMessage(r);
        if (!o) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${n} is not in the type registry`);
        let i;
        if (r.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) i = o.fromJson(e.value, t);else {
          const n = Object.assign({}, e);
          delete n["@type"], i = o.fromJson(n, t);
        }
        return this.packFrom(i), this;
      }
      packFrom(e) {
        this.value = e.toBinary(), this.typeUrl = this.typeNameToUrl(e.getType().typeName);
      }
      unpackTo(e) {
        return !!this.is(e.getType()) && (e.fromBinary(this.value), !0);
      }
      unpack(e) {
        if ("" === this.typeUrl) return;
        const t = e.findMessage(this.typeUrlToName(this.typeUrl));
        return t ? t.fromBinary(this.value) : void 0;
      }
      is(e) {
        if ("" === this.typeUrl) return !1;
        const t = this.typeUrlToName(this.typeUrl);
        let n = "";
        return n = "string" == typeof e ? e : e.typeName, t === n;
      }
      typeNameToUrl(e) {
        return `type.googleapis.com/${e}`;
      }
      typeUrlToName(e) {
        if (!e.length) throw new Error(`invalid type url: ${e}`);
        const t = e.lastIndexOf("/"),
          n = t >= 0 ? e.substring(t + 1) : e;
        if (!n.length) throw new Error(`invalid type url: ${e}`);
        return n;
      }
      static pack(t) {
        const n = new e();
        return n.packFrom(t), n;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    go.runtime = Jn, go.typeName = "google.protobuf.Any", go.fields = Jn.util.newFieldList(() => [{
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
    let yo = go;
    const To = class e extends mt {
      constructor(e) {
        super(), Jn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    To.runtime = Jn, To.typeName = "google.protobuf.Empty", To.fields = Jn.util.newFieldList(() => []);
    const wo = class e extends mt {
      constructor(e) {
        super(), this.paths = [], Jn.util.initPartial(e, this);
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
        if ("string" != typeof e) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + Jn.json.debug(e));
        if ("" === e) return this;
        return this.paths = e.split(",").map((function (e) {
          if (e.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
          const t = e.replace(/[A-Z]/g, e => "_" + e.toLowerCase());
          return "_" === t[0] ? t.substring(1) : t;
        })), this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    wo.runtime = Jn, wo.typeName = "google.protobuf.FieldMask", wo.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    var Eo = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(Eo || {});
    Jn.util.setEnumType(Eo, "google.protobuf.NullValue", [{
      no: 0,
      name: "NULL_VALUE"
    }]);
    const vo = class e extends mt {
      constructor(e) {
        super(), this.fields = {}, Jn.util.initPartial(e, this);
      }
      toJson(e) {
        const t = {};
        for (const [n, r] of Object.entries(this.fields)) t[n] = r.toJson(e);
        return t;
      }
      fromJson(e, t) {
        if ("object" != typeof e || null == e || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + Jn.json.debug(e));
        for (const [t, n] of Object.entries(e)) this.fields[t] = So.fromJson(n);
        return this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    vo.runtime = Jn, vo.typeName = "google.protobuf.Struct", vo.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "fields",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: So
      }
    }]);
    let bo = vo;
    const _o = class e extends mt {
      constructor(e) {
        super(), this.kind = {
          case: void 0
        }, Jn.util.initPartial(e, this);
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
              value: 0
            } : Array.isArray(e) ? this.kind = {
              case: "listValue",
              value: ko.fromJson(e)
            } : this.kind = {
              case: "structValue",
              value: bo.fromJson(e)
            };
            break;
          default:
            throw new Error("cannot decode google.protobuf.Value from JSON " + Jn.json.debug(e));
        }
        return this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    _o.runtime = Jn, _o.typeName = "google.protobuf.Value", _o.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "null_value",
      kind: "enum",
      T: Jn.getEnumType(Eo),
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
      T: bo,
      oneof: "kind"
    }, {
      no: 6,
      name: "list_value",
      kind: "message",
      T: ko,
      oneof: "kind"
    }]);
    let So = _o;
    const No = class e extends mt {
      constructor(e) {
        super(), this.values = [], Jn.util.initPartial(e, this);
      }
      toJson(e) {
        return this.values.map(e => e.toJson());
      }
      fromJson(e, t) {
        if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + Jn.json.debug(e));
        for (let t of e) this.values.push(So.fromJson(t));
        return this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    No.runtime = Jn, No.typeName = "google.protobuf.ListValue", No.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "values",
      kind: "message",
      T: So,
      repeated: !0
    }]);
    let ko = No;
    const Io = class e extends mt {
      constructor(e) {
        super(), this.value = 0, Jn.util.initPartial(e, this);
      }
      toJson(e) {
        return Jn.json.writeScalar(kt.DOUBLE, this.value, !0);
      }
      fromJson(e, t) {
        try {
          this.value = Jn.json.readScalar(kt.DOUBLE, e);
        } catch (e) {
          let t = 'cannot decode message google.protobuf.DoubleValue from JSON"';
          throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
        }
        return this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    Io.runtime = Jn, Io.typeName = "google.protobuf.DoubleValue", Io.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 1
    }]), Io.fieldWrapper = {
      wrapField: e => new Io({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Oo = class e extends mt {
      constructor(e) {
        super(), this.value = 0, Jn.util.initPartial(e, this);
      }
      toJson(e) {
        return Jn.json.writeScalar(kt.FLOAT, this.value, !0);
      }
      fromJson(e, t) {
        try {
          this.value = Jn.json.readScalar(kt.FLOAT, e);
        } catch (e) {
          let t = 'cannot decode message google.protobuf.FloatValue from JSON"';
          throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
        }
        return this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    Oo.runtime = Jn, Oo.typeName = "google.protobuf.FloatValue", Oo.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 2
    }]), Oo.fieldWrapper = {
      wrapField: e => new Oo({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Po = class e extends mt {
      constructor(e) {
        super(), this.value = Nt.zero, Jn.util.initPartial(e, this);
      }
      toJson(e) {
        return Jn.json.writeScalar(kt.INT64, this.value, !0);
      }
      fromJson(e, t) {
        try {
          this.value = Jn.json.readScalar(kt.INT64, e);
        } catch (e) {
          let t = 'cannot decode message google.protobuf.Int64Value from JSON"';
          throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
        }
        return this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    Po.runtime = Jn, Po.typeName = "google.protobuf.Int64Value", Po.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 3
    }]), Po.fieldWrapper = {
      wrapField: e => new Po({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Mo = class e extends mt {
      constructor(e) {
        super(), this.value = Nt.zero, Jn.util.initPartial(e, this);
      }
      toJson(e) {
        return Jn.json.writeScalar(kt.UINT64, this.value, !0);
      }
      fromJson(e, t) {
        try {
          this.value = Jn.json.readScalar(kt.UINT64, e);
        } catch (e) {
          let t = 'cannot decode message google.protobuf.UInt64Value from JSON"';
          throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
        }
        return this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    Mo.runtime = Jn, Mo.typeName = "google.protobuf.UInt64Value", Mo.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 4
    }]), Mo.fieldWrapper = {
      wrapField: e => new Mo({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Fo = class e extends mt {
      constructor(e) {
        super(), this.value = 0, Jn.util.initPartial(e, this);
      }
      toJson(e) {
        return Jn.json.writeScalar(kt.INT32, this.value, !0);
      }
      fromJson(e, t) {
        try {
          this.value = Jn.json.readScalar(kt.INT32, e);
        } catch (e) {
          let t = 'cannot decode message google.protobuf.Int32Value from JSON"';
          throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
        }
        return this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    Fo.runtime = Jn, Fo.typeName = "google.protobuf.Int32Value", Fo.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 5
    }]), Fo.fieldWrapper = {
      wrapField: e => new Fo({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Ro = class e extends mt {
      constructor(e) {
        super(), this.value = 0, Jn.util.initPartial(e, this);
      }
      toJson(e) {
        return Jn.json.writeScalar(kt.UINT32, this.value, !0);
      }
      fromJson(e, t) {
        try {
          this.value = Jn.json.readScalar(kt.UINT32, e);
        } catch (e) {
          let t = 'cannot decode message google.protobuf.UInt32Value from JSON"';
          throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
        }
        return this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    Ro.runtime = Jn, Ro.typeName = "google.protobuf.UInt32Value", Ro.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 13
    }]), Ro.fieldWrapper = {
      wrapField: e => new Ro({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Do = class e extends mt {
      constructor(e) {
        super(), this.value = !1, Jn.util.initPartial(e, this);
      }
      toJson(e) {
        return Jn.json.writeScalar(kt.BOOL, this.value, !0);
      }
      fromJson(e, t) {
        try {
          this.value = Jn.json.readScalar(kt.BOOL, e);
        } catch (e) {
          let t = 'cannot decode message google.protobuf.BoolValue from JSON"';
          throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
        }
        return this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    Do.runtime = Jn, Do.typeName = "google.protobuf.BoolValue", Do.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 8
    }]), Do.fieldWrapper = {
      wrapField: e => new Do({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Ao = class e extends mt {
      constructor(e) {
        super(), this.value = "", Jn.util.initPartial(e, this);
      }
      toJson(e) {
        return Jn.json.writeScalar(kt.STRING, this.value, !0);
      }
      fromJson(e, t) {
        try {
          this.value = Jn.json.readScalar(kt.STRING, e);
        } catch (e) {
          let t = 'cannot decode message google.protobuf.StringValue from JSON"';
          throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
        }
        return this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    Ao.runtime = Jn, Ao.typeName = "google.protobuf.StringValue", Ao.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9
    }]), Ao.fieldWrapper = {
      wrapField: e => new Ao({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Bo = class e extends mt {
      constructor(e) {
        super(), this.value = new Uint8Array(0), Jn.util.initPartial(e, this);
      }
      toJson(e) {
        return Jn.json.writeScalar(kt.BYTES, this.value, !0);
      }
      fromJson(e, t) {
        try {
          this.value = Jn.json.readScalar(kt.BYTES, e);
        } catch (e) {
          let t = 'cannot decode message google.protobuf.BytesValue from JSON"';
          throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
        }
        return this;
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    Bo.runtime = Jn, Bo.typeName = "google.protobuf.BytesValue", Bo.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 12
    }]), Bo.fieldWrapper = {
      wrapField: e => new Bo({
        value: e
      }),
      unwrapField: e => e.value
    };
    lt(Eo);
    const Uo = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Uo.runtime = xn, Uo.typeName = "google.protobuf.compiler.Version", Uo.fields = xn.util.newFieldList(() => [{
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
    let Jo = Uo;
    const xo = class e extends mt {
      constructor(e) {
        super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    xo.runtime = xn, xo.typeName = "google.protobuf.compiler.CodeGeneratorRequest", xo.fields = xn.util.newFieldList(() => [{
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
      T: Vn,
      repeated: !0
    }, {
      no: 17,
      name: "source_file_descriptors",
      kind: "message",
      T: Vn,
      repeated: !0
    }, {
      no: 3,
      name: "compiler_version",
      kind: "message",
      T: Jo,
      opt: !0
    }]);
    const Lo = class e extends mt {
      constructor(e) {
        super(), this.file = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Lo.runtime = xn, Lo.typeName = "google.protobuf.compiler.CodeGeneratorResponse", Lo.fields = xn.util.newFieldList(() => [{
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
      T: qo,
      repeated: !0
    }]);
    var Co = (e => (e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", e))(Co || {});
    xn.util.setEnumType(Co, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
      no: 0,
      name: "FEATURE_NONE"
    }, {
      no: 1,
      name: "FEATURE_PROTO3_OPTIONAL"
    }, {
      no: 2,
      name: "FEATURE_SUPPORTS_EDITIONS"
    }]);
    const jo = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    jo.runtime = xn, jo.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", jo.fields = xn.util.newFieldList(() => [{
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
      T: lo,
      opt: !0
    }]);
    let qo = jo;
    const Vo = class e extends mt {
      constructor(e) {
        super(), this.fileName = "", Jn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    Vo.runtime = Jn, Vo.typeName = "google.protobuf.SourceContext", Vo.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9
    }]);
    let Yo = Vo;
    var Go = (e => (e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS", e))(Go || {});
    Jn.util.setEnumType(Go, "google.protobuf.Syntax", [{
      no: 0,
      name: "SYNTAX_PROTO2"
    }, {
      no: 1,
      name: "SYNTAX_PROTO3"
    }, {
      no: 2,
      name: "SYNTAX_EDITIONS"
    }]);
    const $o = class e extends mt {
      constructor(e) {
        super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", Jn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };