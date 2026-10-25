const Xr = class e extends it {
      constructor(e) {
        super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = Gr.PROTO2, ws.util.initPartial(e, this);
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
    Xr.runtime = ws, Xr.typeName = "google.protobuf.Method", Xr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "request_type_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "request_streaming",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "response_type_url",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "response_streaming",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "options",
      kind: "message",
      T: Jr,
      repeated: !0
    }, {
      no: 7,
      name: "syntax",
      kind: "enum",
      T: ws.getEnumType(Gr)
    }]);
    let Qr = Xr;
    const Zr = class e extends it {
      constructor(e) {
        super(), this.name = "", this.root = "", ws.util.initPartial(e, this);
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
    Zr.runtime = ws, Zr.typeName = "google.protobuf.Mixin", Zr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "root",
      kind: "scalar",
      T: 9
    }]);
    let ei = Zr;