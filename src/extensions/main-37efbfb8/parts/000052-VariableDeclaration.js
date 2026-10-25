const dr = class e extends it {
      constructor(e) {
        super(), this.typeUrl = "", this.value = new Uint8Array(0), ws.util.initPartial(e, this);
      }
      toJson(e) {
        if ("" === this.typeUrl) return {};
        const a = this.typeUrlToName(this.typeUrl),
          n = e?.typeRegistry?.findMessage(a);
        if (!n) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
        let t = n.fromBinary(this.value).toJson(e);
        return (a.startsWith("google.protobuf.") || null === t || Array.isArray(t) || "object" != typeof t) && (t = {
          value: t
        }), t["@type"] = this.typeUrl, t;
      }
      fromJson(e, a) {
        if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
        if (0 == Object.keys(e).length) return this;
        const n = e["@type"];
        if ("string" != typeof n || "" == n) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
        const t = this.typeUrlToName(n),
          s = a?.typeRegistry?.findMessage(t);
        if (!s) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${n} is not in the type registry`);
        let o;
        if (t.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) o = s.fromJson(e.value, a);else {
          const n = Object.assign({}, e);
          delete n["@type"], o = s.fromJson(n, a);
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
        const a = e.findMessage(this.typeUrlToName(this.typeUrl));
        return a ? a.fromBinary(this.value) : void 0;
      }
      is(e) {
        if ("" === this.typeUrl) return !1;
        const a = this.typeUrlToName(this.typeUrl);
        let n = "";
        return n = "string" == typeof e ? e : e.typeName, a === n;
      }
      typeNameToUrl(e) {
        return `type.googleapis.com/${e}`;
      }
      typeUrlToName(e) {
        if (!e.length) throw new Error(`invalid type url: ${e}`);
        const a = e.lastIndexOf("/"),
          n = a >= 0 ? e.substring(a + 1) : e;
        if (!n.length) throw new Error(`invalid type url: ${e}`);
        return n;
      }
      static pack(a) {
        const n = new e();
        return n.packFrom(a), n;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    dr.runtime = ws, dr.typeName = "google.protobuf.Any", dr.fields = ws.util.newFieldList(() => [{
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
    let lr = dr;
    const pr = class e extends it {
      constructor(e) {
        super(), ws.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    pr.runtime = ws, pr.typeName = "google.protobuf.Empty", pr.fields = ws.util.newFieldList(() => []);
    let cr = pr;
    const ur = class e extends it {
      constructor(e) {
        super(), this.paths = [], ws.util.initPartial(e, this);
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
        if ("string" != typeof e) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + ws.json.debug(e));
        if ("" === e) return this;
        return this.paths = e.split(",").map((function (e) {
          if (e.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
          const a = e.replace(/[A-Z]/g, e => "_" + e.toLowerCase());
          return "_" === a[0] ? a.substring(1) : a;
        })), this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    ur.runtime = ws, ur.typeName = "google.protobuf.FieldMask", ur.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    var Tr = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(Tr || {});
    ws.util.setEnumType(Tr, "google.protobuf.NullValue", [{
      no: 0,
      name: "NULL_VALUE"
    }]);
    const _r = class e extends it {
      constructor(e) {
        super(), this.fields = {}, ws.util.initPartial(e, this);
      }
      toJson(e) {
        const a = {};
        for (const [n, t] of Object.entries(this.fields)) a[n] = t.toJson(e);
        return a;
      }
      fromJson(e, a) {
        if ("object" != typeof e || null == e || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + ws.json.debug(e));
        for (const [a, n] of Object.entries(e)) this.fields[a] = hr.fromJson(n);
        return this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    _r.runtime = ws, _r.typeName = "google.protobuf.Struct", _r.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "fields",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: hr
      }
    }]);
    let gr = _r;
    const kr = class e extends it {
      constructor(e) {
        super(), this.kind = {
          case: void 0
        }, ws.util.initPartial(e, this);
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
              value: 0
            } : Array.isArray(e) ? this.kind = {
              case: "listValue",
              value: vr.fromJson(e)
            } : this.kind = {
              case: "structValue",
              value: gr.fromJson(e)
            };
            break;
          default:
            throw new Error("cannot decode google.protobuf.Value from JSON " + ws.json.debug(e));
        }
        return this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    kr.runtime = ws, kr.typeName = "google.protobuf.Value", kr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "null_value",
      kind: "enum",
      T: ws.getEnumType(Tr),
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
      T: gr,
      oneof: "kind"
    }, {
      no: 6,
      name: "list_value",
      kind: "message",
      T: vr,
      oneof: "kind"
    }]);
    let hr = kr;
    const fr = class e extends it {
      constructor(e) {
        super(), this.values = [], ws.util.initPartial(e, this);
      }
      toJson(e) {
        return this.values.map(e => e.toJson());
      }
      fromJson(e, a) {
        if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + ws.json.debug(e));
        for (let a of e) this.values.push(hr.fromJson(a));
        return this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    fr.runtime = ws, fr.typeName = "google.protobuf.ListValue", fr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "values",
      kind: "message",
      T: hr,
      repeated: !0
    }]);
    let vr = fr;
    const Er = class e extends it {
      constructor(e) {
        super(), this.value = 0, ws.util.initPartial(e, this);
      }
      toJson(e) {
        return ws.json.writeScalar(ft.DOUBLE, this.value, !0);
      }
      fromJson(e, a) {
        try {
          this.value = ws.json.readScalar(ft.DOUBLE, e);
        } catch (e) {
          let a = 'cannot decode message google.protobuf.DoubleValue from JSON"';
          throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
        }
        return this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    Er.runtime = ws, Er.typeName = "google.protobuf.DoubleValue", Er.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 1
    }]), Er.fieldWrapper = {
      wrapField: e => new Er({
        value: e
      }),
      unwrapField: e => e.value
    };
    const yr = class e extends it {
      constructor(e) {
        super(), this.value = 0, ws.util.initPartial(e, this);
      }
      toJson(e) {
        return ws.json.writeScalar(ft.FLOAT, this.value, !0);
      }
      fromJson(e, a) {
        try {
          this.value = ws.json.readScalar(ft.FLOAT, e);
        } catch (e) {
          let a = 'cannot decode message google.protobuf.FloatValue from JSON"';
          throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
        }
        return this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    yr.runtime = ws, yr.typeName = "google.protobuf.FloatValue", yr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 2
    }]), yr.fieldWrapper = {
      wrapField: e => new yr({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Sr = class e extends it {
      constructor(e) {
        super(), this.value = ht.zero, ws.util.initPartial(e, this);
      }
      toJson(e) {
        return ws.json.writeScalar(ft.INT64, this.value, !0);
      }
      fromJson(e, a) {
        try {
          this.value = ws.json.readScalar(ft.INT64, e);
        } catch (e) {
          let a = 'cannot decode message google.protobuf.Int64Value from JSON"';
          throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
        }
        return this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    Sr.runtime = ws, Sr.typeName = "google.protobuf.Int64Value", Sr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 3
    }]), Sr.fieldWrapper = {
      wrapField: e => new Sr({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Rr = class e extends it {
      constructor(e) {
        super(), this.value = ht.zero, ws.util.initPartial(e, this);
      }
      toJson(e) {
        return ws.json.writeScalar(ft.UINT64, this.value, !0);
      }
      fromJson(e, a) {
        try {
          this.value = ws.json.readScalar(ft.UINT64, e);
        } catch (e) {
          let a = 'cannot decode message google.protobuf.UInt64Value from JSON"';
          throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
        }
        return this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    Rr.runtime = ws, Rr.typeName = "google.protobuf.UInt64Value", Rr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 4
    }]), Rr.fieldWrapper = {
      wrapField: e => new Rr({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Nr = class e extends it {
      constructor(e) {
        super(), this.value = 0, ws.util.initPartial(e, this);
      }
      toJson(e) {
        return ws.json.writeScalar(ft.INT32, this.value, !0);
      }
      fromJson(e, a) {
        try {
          this.value = ws.json.readScalar(ft.INT32, e);
        } catch (e) {
          let a = 'cannot decode message google.protobuf.Int32Value from JSON"';
          throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
        }
        return this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    Nr.runtime = ws, Nr.typeName = "google.protobuf.Int32Value", Nr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 5
    }]), Nr.fieldWrapper = {
      wrapField: e => new Nr({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Cr = class e extends it {
      constructor(e) {
        super(), this.value = 0, ws.util.initPartial(e, this);
      }
      toJson(e) {
        return ws.json.writeScalar(ft.UINT32, this.value, !0);
      }
      fromJson(e, a) {
        try {
          this.value = ws.json.readScalar(ft.UINT32, e);
        } catch (e) {
          let a = 'cannot decode message google.protobuf.UInt32Value from JSON"';
          throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
        }
        return this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    Cr.runtime = ws, Cr.typeName = "google.protobuf.UInt32Value", Cr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 13
    }]), Cr.fieldWrapper = {
      wrapField: e => new Cr({
        value: e
      }),
      unwrapField: e => e.value
    };
    const Ir = class e extends it {
      constructor(e) {
        super(), this.value = !1, ws.util.initPartial(e, this);
      }
      toJson(e) {
        return ws.json.writeScalar(ft.BOOL, this.value, !0);
      }
      fromJson(e, a) {
        try {
          this.value = ws.json.readScalar(ft.BOOL, e);
        } catch (e) {
          let a = 'cannot decode message google.protobuf.BoolValue from JSON"';
          throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
        }
        return this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    Ir.runtime = ws, Ir.typeName = "google.protobuf.BoolValue", Ir.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 8
    }]), Ir.fieldWrapper = {
      wrapField: e => new Ir({
        value: e
      }),
      unwrapField: e => e.value
    };
    const br = class e extends it {
      constructor(e) {
        super(), this.value = "", ws.util.initPartial(e, this);
      }
      toJson(e) {
        return ws.json.writeScalar(ft.STRING, this.value, !0);
      }
      fromJson(e, a) {
        try {
          this.value = ws.json.readScalar(ft.STRING, e);
        } catch (e) {
          let a = 'cannot decode message google.protobuf.StringValue from JSON"';
          throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
        }
        return this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    br.runtime = ws, br.typeName = "google.protobuf.StringValue", br.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9
    }]), br.fieldWrapper = {
      wrapField: e => new br({
        value: e
      }),
      unwrapField: e => e.value
    };
    const wr = class e extends it {
      constructor(e) {
        super(), this.value = new Uint8Array(0), ws.util.initPartial(e, this);
      }
      toJson(e) {
        return ws.json.writeScalar(ft.BYTES, this.value, !0);
      }
      fromJson(e, a) {
        try {
          this.value = ws.json.readScalar(ft.BYTES, e);
        } catch (e) {
          let a = 'cannot decode message google.protobuf.BytesValue from JSON"';
          throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
        }
        return this;
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    wr.runtime = ws, wr.typeName = "google.protobuf.BytesValue", wr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 12
    }]), wr.fieldWrapper = {
      wrapField: e => new wr({
        value: e
      }),
      unwrapField: e => e.value
    };
    nt(Tr);
    const Ar = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Ar.runtime = As, Ar.typeName = "google.protobuf.compiler.Version", Ar.fields = As.util.newFieldList(() => [{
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
    let Or = Ar;
    const Mr = class e extends it {
      constructor(e) {
        super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Mr.runtime = As, Mr.typeName = "google.protobuf.compiler.CodeGeneratorRequest", Mr.fields = As.util.newFieldList(() => [{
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
      T: Us,
      repeated: !0
    }, {
      no: 17,
      name: "source_file_descriptors",
      kind: "message",
      T: Us,
      repeated: !0
    }, {
      no: 3,
      name: "compiler_version",
      kind: "message",
      T: Or,
      opt: !0
    }]);
    const Pr = class e extends it {
      constructor(e) {
        super(), this.file = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Pr.runtime = As, Pr.typeName = "google.protobuf.compiler.CodeGeneratorResponse", Pr.fields = As.util.newFieldList(() => [{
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
      T: Fr,
      repeated: !0
    }]);
    var Dr = (e => (e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", e))(Dr || {});
    As.util.setEnumType(Dr, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
      no: 0,
      name: "FEATURE_NONE"
    }, {
      no: 1,
      name: "FEATURE_PROTO3_OPTIONAL"
    }, {
      no: 2,
      name: "FEATURE_SUPPORTS_EDITIONS"
    }]);
    const Ur = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Ur.runtime = As, Ur.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", Ur.fields = As.util.newFieldList(() => [{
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
      T: nr,
      opt: !0
    }]);
    let Fr = Ur;
    const Lr = class e extends it {
      constructor(e) {
        super(), this.fileName = "", ws.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    Lr.runtime = ws, Lr.typeName = "google.protobuf.SourceContext", Lr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9
    }]);
    let xr = Lr;
    var Gr = (e => (e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS", e))(Gr || {});
    ws.util.setEnumType(Gr, "google.protobuf.Syntax", [{
      no: 0,
      name: "SYNTAX_PROTO2"
    }, {
      no: 1,
      name: "SYNTAX_PROTO3"
    }, {
      no: 2,
      name: "SYNTAX_EDITIONS"
    }]);
    const Br = class e extends it {
      constructor(e) {
        super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", ws.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    Br.runtime = ws, Br.typeName = "google.protobuf.Type", Br.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "fields",
      kind: "message",
      T: Vr,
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
      T: Jr,
      repeated: !0
    }, {
      no: 5,
      name: "source_context",
      kind: "message",
      T: xr
    }, {
      no: 6,
      name: "syntax",
      kind: "enum",
      T: ws.getEnumType(Gr)
    }, {
      no: 7,
      name: "edition",
      kind: "scalar",
      T: 9
    }]);
    const qr = class e extends it {
      constructor(e) {
        super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", ws.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    qr.runtime = ws, qr.typeName = "google.protobuf.Field", qr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "kind",
      kind: "enum",
      T: ws.getEnumType(Wr)
    }, {
      no: 2,
      name: "cardinality",
      kind: "enum",
      T: ws.getEnumType(Hr)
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
      T: Jr,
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
    }]);
    let Vr = qr;
    var Wr = (e => (e[e.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", e[e.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", e[e.TYPE_FLOAT = 2] = "TYPE_FLOAT", e[e.TYPE_INT64 = 3] = "TYPE_INT64", e[e.TYPE_UINT64 = 4] = "TYPE_UINT64", e[e.TYPE_INT32 = 5] = "TYPE_INT32", e[e.TYPE_FIXED64 = 6] = "TYPE_FIXED64", e[e.TYPE_FIXED32 = 7] = "TYPE_FIXED32", e[e.TYPE_BOOL = 8] = "TYPE_BOOL", e[e.TYPE_STRING = 9] = "TYPE_STRING", e[e.TYPE_GROUP = 10] = "TYPE_GROUP", e[e.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", e[e.TYPE_BYTES = 12] = "TYPE_BYTES", e[e.TYPE_UINT32 = 13] = "TYPE_UINT32", e[e.TYPE_ENUM = 14] = "TYPE_ENUM", e[e.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", e[e.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", e[e.TYPE_SINT32 = 17] = "TYPE_SINT32", e[e.TYPE_SINT64 = 18] = "TYPE_SINT64", e))(Wr || {});
    ws.util.setEnumType(Wr, "google.protobuf.Field.Kind", [{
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
    }]);
    var Hr = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REQUIRED = 2] = "REQUIRED", e[e.REPEATED = 3] = "REPEATED", e))(Hr || {});
    ws.util.setEnumType(Hr, "google.protobuf.Field.Cardinality", [{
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
    const $r = class e extends it {
      constructor(e) {
        super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", ws.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    $r.runtime = ws, $r.typeName = "google.protobuf.Enum", $r.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "enumvalue",
      kind: "message",
      T: jr,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: Jr,
      repeated: !0
    }, {
      no: 4,
      name: "source_context",
      kind: "message",
      T: xr
    }, {
      no: 5,
      name: "syntax",
      kind: "enum",
      T: ws.getEnumType(Gr)
    }, {
      no: 6,
      name: "edition",
      kind: "scalar",
      T: 9
    }]);
    const Kr = class e extends it {
      constructor(e) {
        super(), this.name = "", this.number = 0, this.options = [], ws.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    Kr.runtime = ws, Kr.typeName = "google.protobuf.EnumValue", Kr.fields = ws.util.newFieldList(() => [{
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
      T: Jr,
      repeated: !0
    }]);
    let jr = Kr;
    const Yr = class e extends it {
      constructor(e) {
        super(), this.name = "", ws.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    Yr.runtime = ws, Yr.typeName = "google.protobuf.Option", Yr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "message",
      T: lr
    }]);
    let Jr = Yr;
    const zr = class e extends it {
      constructor(e) {
        super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = Gr.PROTO2, ws.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    zr.runtime = ws, zr.typeName = "google.protobuf.Api", zr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "methods",
      kind: "message",
      T: Qr,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: Jr,
      repeated: !0
    }, {
      no: 4,
      name: "version",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "source_context",
      kind: "message",
      T: xr
    }, {
      no: 6,
      name: "mixins",
      kind: "message",
      T: ei,
      repeated: !0
    }, {
      no: 7,
      name: "syntax",
      kind: "enum",
      T: ws.getEnumType(Gr)
    }]);