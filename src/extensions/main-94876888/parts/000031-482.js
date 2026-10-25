482(e, t, r) {
      "use strict";

      t.parseTextFormatScalarValue = t.parseTextFormatEnumValue = void 0;
      const n = r(3401),
        s = r(7727),
        o = r(4411);
      t.parseTextFormatEnumValue = function (e, t) {
        const r = e.values.find(e => e.name === t);
        return (0, n.assert)(r, `cannot parse ${e.name} default value: ${t}`), r.number;
      }, t.parseTextFormatScalarValue = function (e, t) {
        switch (e) {
          case o.ScalarType.STRING:
            return t;
          case o.ScalarType.BYTES:
            {
              const r = function (e) {
                const t = [],
                  r = {
                    tail: e,
                    c: "",
                    next() {
                      return 0 != this.tail.length && (this.c = this.tail[0], this.tail = this.tail.substring(1), !0);
                    },
                    take(e) {
                      if (this.tail.length >= e) {
                        const t = this.tail.substring(0, e);
                        return this.tail = this.tail.substring(e), t;
                      }
                      return !1;
                    }
                  };
                for (; r.next();) if ("\\" === r.c) {
                  if (r.next()) switch (r.c) {
                    case "\\":
                      t.push(r.c.charCodeAt(0));
                      break;
                    case "b":
                      t.push(8);
                      break;
                    case "f":
                      t.push(12);
                      break;
                    case "n":
                      t.push(10);
                      break;
                    case "r":
                      t.push(13);
                      break;
                    case "t":
                      t.push(9);
                      break;
                    case "v":
                      t.push(11);
                      break;
                    case "0":
                    case "1":
                    case "2":
                    case "3":
                    case "4":
                    case "5":
                    case "6":
                    case "7":
                      {
                        const e = r.c,
                          n = r.take(2);
                        if (!1 === n) return !1;
                        const s = parseInt(e + n, 8);
                        if (isNaN(s)) return !1;
                        t.push(s);
                        break;
                      }
                    case "x":
                      {
                        const e = r.c,
                          n = r.take(2);
                        if (!1 === n) return !1;
                        const s = parseInt(e + n, 16);
                        if (isNaN(s)) return !1;
                        t.push(s);
                        break;
                      }
                    case "u":
                      {
                        const e = r.c,
                          n = r.take(4);
                        if (!1 === n) return !1;
                        const s = parseInt(e + n, 16);
                        if (isNaN(s)) return !1;
                        const o = new Uint8Array(4);
                        new DataView(o.buffer).setInt32(0, s, !0), t.push(o[0], o[1], o[2], o[3]);
                        break;
                      }
                    case "U":
                      {
                        const e = r.c,
                          n = r.take(8);
                        if (!1 === n) return !1;
                        const o = s.protoInt64.uEnc(e + n),
                          i = new Uint8Array(8),
                          a = new DataView(i.buffer);
                        a.setInt32(0, o.lo, !0), a.setInt32(4, o.hi, !0), t.push(i[0], i[1], i[2], i[3], i[4], i[5], i[6], i[7]);
                        break;
                      }
                  }
                } else t.push(r.c.charCodeAt(0));
                return new Uint8Array(t);
              }(t);
              if (!1 === r) throw new Error(`cannot parse ${o.ScalarType[e]} default value: ${t}`);
              return r;
            }
          case o.ScalarType.INT64:
          case o.ScalarType.SFIXED64:
          case o.ScalarType.SINT64:
            return s.protoInt64.parse(t);
          case o.ScalarType.UINT64:
          case o.ScalarType.FIXED64:
            return s.protoInt64.uParse(t);
          case o.ScalarType.DOUBLE:
          case o.ScalarType.FLOAT:
            switch (t) {
              case "inf":
                return Number.POSITIVE_INFINITY;
              case "-inf":
                return Number.NEGATIVE_INFINITY;
              case "nan":
                return Number.NaN;
              default:
                return parseFloat(t);
            }
          case o.ScalarType.BOOL:
            return "true" === t;
          case o.ScalarType.INT32:
          case o.ScalarType.UINT32:
          case o.ScalarType.SINT32:
          case o.ScalarType.FIXED32:
          case o.ScalarType.SFIXED32:
            return parseInt(t, 10);
        }
      };
    },
    9673(e, t, r) {
      "use strict";

      t.makeUtilCommon = void 0;
      const n = r(3586),
        s = r(4498),
        o = r(4411),
        i = r(3457);
      function a(e) {
        if (void 0 === e) return e;
        if ((0, i.isMessage)(e)) return e.clone();
        if (e instanceof Uint8Array) {
          const t = new Uint8Array(e.byteLength);
          return t.set(e), t;
        }
        return e;
      }
      function c(e) {
        return e instanceof Uint8Array ? e : new Uint8Array(e);
      }
      t.makeUtilCommon = function () {
        return {
          setEnumType: n.setEnumType,
          initPartial(e, t) {
            if (void 0 === e) return;
            const r = t.getType();
            for (const n of r.fields.byMember()) {
              const r = n.localName,
                s = t,
                a = e;
              if (null != a[r]) switch (n.kind) {
                case "oneof":
                  const e = a[r].case;
                  if (void 0 === e) continue;
                  const t = n.findField(e);
                  let u = a[r].value;
                  t && "message" == t.kind && !(0, i.isMessage)(u, t.T) ? u = new t.T(u) : t && "scalar" === t.kind && t.T === o.ScalarType.BYTES && (u = c(u)), s[r] = {
                    case: e,
                    value: u
                  };
                  break;
                case "scalar":
                case "enum":
                  let l = a[r];
                  n.T === o.ScalarType.BYTES && (l = n.repeated ? l.map(c) : c(l)), s[r] = l;
                  break;
                case "map":
                  switch (n.V.kind) {
                    case "scalar":
                    case "enum":
                      if (n.V.T === o.ScalarType.BYTES) for (const [e, t] of Object.entries(a[r])) s[r][e] = c(t);else Object.assign(s[r], a[r]);
                      break;
                    case "message":
                      const e = n.V.T;
                      for (const t of Object.keys(a[r])) {
                        let n = a[r][t];
                        e.fieldWrapper || (n = new e(n)), s[r][t] = n;
                      }
                  }
                  break;
                case "message":
                  const d = n.T;
                  if (n.repeated) s[r] = a[r].map(e => (0, i.isMessage)(e, d) ? e : new d(e));else {
                    const e = a[r];
                    d.fieldWrapper ? "google.protobuf.BytesValue" === d.typeName ? s[r] = c(e) : s[r] = e : s[r] = (0, i.isMessage)(e, d) ? e : new d(e);
                  }
              }
            }
          },
          equals: (e, t, r) => t === r || !(!t || !r) && e.fields.byMember().every(e => {
            const n = t[e.localName],
              a = r[e.localName];
            if (e.repeated) {
              if (n.length !== a.length) return !1;
              switch (e.kind) {
                case "message":
                  return n.every((t, r) => e.T.equals(t, a[r]));
                case "scalar":
                  return n.every((t, r) => (0, s.scalarEquals)(e.T, t, a[r]));
                case "enum":
                  return n.every((e, t) => (0, s.scalarEquals)(o.ScalarType.INT32, e, a[t]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                let t = n,
                  r = a;
                return e.T.fieldWrapper && (void 0 === t || (0, i.isMessage)(t) || (t = e.T.fieldWrapper.wrapField(t)), void 0 === r || (0, i.isMessage)(r) || (r = e.T.fieldWrapper.wrapField(r))), e.T.equals(t, r);
              case "enum":
                return (0, s.scalarEquals)(o.ScalarType.INT32, n, a);
              case "scalar":
                return (0, s.scalarEquals)(e.T, n, a);
              case "oneof":
                if (n.case !== a.case) return !1;
                const c = e.findField(n.case);
                if (void 0 === c) return !0;
                switch (c.kind) {
                  case "message":
                    return c.T.equals(n.value, a.value);
                  case "enum":
                    return (0, s.scalarEquals)(o.ScalarType.INT32, n.value, a.value);
                  case "scalar":
                    return (0, s.scalarEquals)(c.T, n.value, a.value);
                }
                throw new Error(`oneof cannot contain ${c.kind}`);
              case "map":
                const u = Object.keys(n).concat(Object.keys(a));
                switch (e.V.kind) {
                  case "message":
                    const t = e.V.T;
                    return u.every(e => t.equals(n[e], a[e]));
                  case "enum":
                    return u.every(e => (0, s.scalarEquals)(o.ScalarType.INT32, n[e], a[e]));
                  case "scalar":
                    const r = e.V.T;
                    return u.every(e => (0, s.scalarEquals)(r, n[e], a[e]));
                }
            }
          }),
          clone(e) {
            const t = e.getType(),
              r = new t(),
              n = r;
            for (const r of t.fields.byMember()) {
              const t = e[r.localName];
              let s;
              if (r.repeated) s = t.map(a);else if ("map" == r.kind) {
                s = n[r.localName];
                for (const [e, r] of Object.entries(t)) s[e] = a(r);
              } else if ("oneof" == r.kind) {
                s = r.findField(t.case) ? {
                  case: t.case,
                  value: a(t.value)
                } : {
                  case: void 0
                };
              } else s = a(t);
              n[r.localName] = s;
            }
            for (const r of t.runtime.bin.listUnknownFields(e)) t.runtime.bin.onUnknownField(n, r.no, r.wireType, r.data);
            return r;
          }
        };
      };
    },
    6625(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.protoBase64 = void 0;
      let r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
        n = [];
      for (let e = 0; e < r.length; e++) n[r[e].charCodeAt(0)] = e;
      n["-".charCodeAt(0)] = r.indexOf("+"), n["_".charCodeAt(0)] = r.indexOf("/"), t.protoBase64 = {
        dec(e) {
          let t = 3 * e.length / 4;
          "=" == e[e.length - 2] ? t -= 2 : "=" == e[e.length - 1] && (t -= 1);
          let r,
            s = new Uint8Array(t),
            o = 0,
            i = 0,
            a = 0;
          for (let t = 0; t < e.length; t++) {
            if (r = n[e.charCodeAt(t)], void 0 === r) switch (e[t]) {
              case "=":
                i = 0;
              case "\n":
              case "\r":
              case "\t":
              case " ":
                continue;
              default:
                throw Error("invalid base64 string.");
            }
            switch (i) {
              case 0:
                a = r, i = 1;
                break;
              case 1:
                s[o++] = a << 2 | (48 & r) >> 4, a = r, i = 2;
                break;
              case 2:
                s[o++] = (15 & a) << 4 | (60 & r) >> 2, a = r, i = 3;
                break;
              case 3:
                s[o++] = (3 & a) << 6 | r, i = 0;
            }
          }
          if (1 == i) throw Error("invalid base64 string.");
          return s.subarray(0, o);
        },
        enc(e) {
          let t,
            n = "",
            s = 0,
            o = 0;
          for (let i = 0; i < e.length; i++) switch (t = e[i], s) {
            case 0:
              n += r[t >> 2], o = (3 & t) << 4, s = 1;
              break;
            case 1:
              n += r[o | t >> 4], o = (15 & t) << 2, s = 2;
              break;
            case 2:
              n += r[o | t >> 6], n += r[63 & t], s = 0;
          }
          return s && (n += r[o], n += "=", 1 == s && (n += "=")), n;
        }
      };
    },
    5867(e, t, r) {
      "use strict";

      var n = this && this.__asyncValues || function (e) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var t,
            r = e[Symbol.asyncIterator];
          return r ? r.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), t = {}, n("next"), n("throw"), n("return"), t[Symbol.asyncIterator] = function () {
            return this;
          }, t);
          function n(r) {
            t[r] = e[r] && function (t) {
              return new Promise((function (n, s) {
                (function (e, t, r, n) {
                  Promise.resolve(n).then((function (t) {
                    e({
                      value: t,
                      done: r
                    });
                  }), t);
                })(n, s, (t = e[r](t)).done, t.value);
              }));
            };
          }
        },
        s = this && this.__await || function (e) {
          return this instanceof s ? (this.v = e, this) : new s(e);
        },
        o = this && this.__asyncGenerator || function (e, t, r) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var n,
            o = r.apply(e, t || []),
            i = [];
          return n = {}, a("next"), a("throw"), a("return", (function (e) {
            return function (t) {
              return Promise.resolve(t).then(e, l);
            };
          })), n[Symbol.asyncIterator] = function () {
            return this;
          }, n;
          function a(e, t) {
            o[e] && (n[e] = function (t) {
              return new Promise((function (r, n) {
                i.push([e, t, r, n]) > 1 || c(e, t);
              }));
            }, t && (n[e] = t(n[e])));
          }
          function c(e, t) {
            try {
              (r = o[e](t)).value instanceof s ? Promise.resolve(r.value.v).then(u, l) : d(i[0][2], r);
            } catch (e) {
              d(i[0][3], e);
            }
            var r;
          }
          function u(e) {
            c("next", e);
          }
          function l(e) {
            c("throw", e);
          }
          function d(e, t) {
            e(t), i.shift(), i.length && c(i[0][0], i[0][1]);
          }
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.protoDelimited = void 0;
      const i = r(4526);
      t.protoDelimited = {
        enc(e, t) {
          const r = e.getType().runtime.bin.makeWriteOptions(t);
          return r.writerFactory().bytes(e.toBinary(r)).finish();
        },
        dec(e, t, r) {
          const n = e.runtime.bin.makeReadOptions(r);
          return e.fromBinary(n.readerFactory(t).bytes(), n);
        },
        decStream(e, r) {
          return o(this, arguments, (function* () {
            var o, i, a, c;
            function u(e, t) {
              const r = new Uint8Array(e.byteLength + t.byteLength);
              return r.set(e), r.set(t, e.length), r;
            }
            let l = new Uint8Array(0);
            try {
              for (var d, p = !0, f = n(r); !(o = (d = yield s(f.next())).done); p = !0) {
                c = d.value, p = !1;
                for (l = u(l, c);;) {
                  const r = t.protoDelimited.peekSize(l);
                  if (r.eof) break;
                  if (r.offset + r.size > l.byteLength) break;
                  yield yield s(t.protoDelimited.dec(e, l)), l = l.subarray(r.offset + r.size);
                }
              }
            } catch (e) {
              i = {
                error: e
              };
            } finally {
              try {
                p || o || !(a = f.return) || (yield s(a.call(f)));
              } finally {
                if (i) throw i.error;
              }
            }
            if (l.byteLength > 0) throw new Error("incomplete data");
          }));
        },
        peekSize(e) {
          const t = {
            eof: !0,
            size: null,
            offset: null
          };
          for (let r = 0; r < 10; r++) {
            if (r > e.byteLength) return t;
            if (!(128 & e[r])) {
              const r = new i.BinaryReader(e);
              let n;
              try {
                n = r.uint32();
              } catch (e) {
                if (e instanceof RangeError) return t;
                throw e;
              }
              return {
                eof: !1,
                size: n,
                offset: r.pos
              };
            }
          }
          throw new Error("invalid varint");
        }
      };
    },
    1067(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.protoDouble = void 0, t.protoDouble = {
        NaN: Number.NaN,
        POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
        NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
      };
    },
    7727(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.protoInt64 = void 0;
      const n = r(3401),
        s = r(5629);
      t.protoInt64 = function () {
        const e = new DataView(new ArrayBuffer(8));
        if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
          const t = BigInt("-9223372036854775808"),
            r = BigInt("9223372036854775807"),
            n = BigInt("0"),
            s = BigInt("18446744073709551615");
          return {
            zero: BigInt(0),
            supported: !0,
            parse(e) {
              const n = "bigint" == typeof e ? e : BigInt(e);
              if (n > r || n < t) throw new Error(`int64 invalid: ${e}`);
              return n;
            },
            uParse(e) {
              const t = "bigint" == typeof e ? e : BigInt(e);
              if (t > s || t < n) throw new Error(`uint64 invalid: ${e}`);
              return t;
            },
            enc(t) {
              return e.setBigInt64(0, this.parse(t), !0), {
                lo: e.getInt32(0, !0),
                hi: e.getInt32(4, !0)
              };
            },
            uEnc(t) {
              return e.setBigInt64(0, this.uParse(t), !0), {
                lo: e.getInt32(0, !0),
                hi: e.getInt32(4, !0)
              };
            },
            dec: (t, r) => (e.setInt32(0, t, !0), e.setInt32(4, r, !0), e.getBigInt64(0, !0)),
            uDec: (t, r) => (e.setInt32(0, t, !0), e.setInt32(4, r, !0), e.getBigUint64(0, !0))
          };
        }
        const t = e => (0, n.assert)(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
          r = e => (0, n.assert)(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
        return {
          zero: "0",
          supported: !1,
          parse: e => ("string" != typeof e && (e = e.toString()), t(e), e),
          uParse: e => ("string" != typeof e && (e = e.toString()), r(e), e),
          enc: e => ("string" != typeof e && (e = e.toString()), t(e), (0, s.int64FromString)(e)),
          uEnc: e => ("string" != typeof e && (e = e.toString()), r(e), (0, s.int64FromString)(e)),
          dec: (e, t) => (0, s.int64ToString)(e, t),
          uDec: (e, t) => (0, s.uInt64ToString)(e, t)
        };
      }();
    },
    1099(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.proto2 = void 0;
      const n = r(8008),
        s = r(4708),
        o = r(4893);
      t.proto2 = (0, n.makeProtoRuntime)("proto2", e => new s.InternalFieldList(e, e => (0, o.normalizeFieldInfos)(e, !1)), e => {
        for (const t of e.getType().fields.byMember()) {
          const r = t.localName,
            n = e;
          if (t.repeated) n[r] = [];else switch (t.kind) {
            case "oneof":
              n[r] = {
                case: void 0
              };
              break;
            case "map":
              n[r] = {};
          }
        }
      });
    },
    4100(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.proto3 = void 0;
      const n = r(8008),
        s = r(4708),
        o = r(4498),
        i = r(4893);
      t.proto3 = (0, n.makeProtoRuntime)("proto3", e => new s.InternalFieldList(e, e => (0, i.normalizeFieldInfos)(e, !0)), e => {
        for (const t of e.getType().fields.byMember()) {
          if (t.opt) continue;
          const r = t.localName,
            n = e;
          if (t.repeated) n[r] = [];else switch (t.kind) {
            case "oneof":
              n[r] = {
                case: void 0
              };
              break;
            case "enum":
              n[r] = 0;
              break;
            case "map":
              n[r] = {};
              break;
            case "scalar":
              n[r] = (0, o.scalarZeroValue)(t.T, t.L);
          }
        }
      });
    },
    4411(e, t) {
      "use strict";

      var r, n;
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.LongType = t.ScalarType = void 0, function (e) {
        e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
      }(r || (t.ScalarType = r = {})), function (e) {
        e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING";
      }(n || (t.LongType = n = {}));
    },
    1773(e, t) {
      "use strict";

      var r, n;
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.MethodIdempotency = t.MethodKind = void 0, function (e) {
        e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming";
      }(r || (t.MethodKind = r = {})), function (e) {
        e[e.NoSideEffects = 1] = "NoSideEffects", e[e.Idempotent = 2] = "Idempotent";
      }(n || (t.MethodIdempotency = n = {}));
    },
    4825(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.toPlainMessage = void 0;
      const n = r(3457);
      function s(e) {
        if (!(0, n.isMessage)(e)) return e;
        const t = e.getType(),
          r = {};
        for (const n of t.fields.byMember()) {
          const t = e[n.localName];
          let s;
          if (n.repeated) s = t.map(e => o(e));else if ("map" == n.kind) {
            s = {};
            for (const [e, r] of Object.entries(t)) s[e] = o(r);
          } else if ("oneof" == n.kind) {
            s = n.findField(t.case) ? {
              case: t.case,
              value: o(t.value)
            } : {
              case: void 0
            };
          } else s = o(t);
          r[n.localName] = s;
        }
        return r;
      }
      function o(e) {
        if (void 0 === e) return e;
        if ((0, n.isMessage)(e)) return s(e);
        if (e instanceof Uint8Array) {
          const t = new Uint8Array(e.byteLength);
          return t.set(e), t;
        }
        return e;
      }
      t.toPlainMessage = s;
    },
    1248(e, t, r) {
      "use strict";

      const {
          normalizeIPv6: n,
          removeDotSegments: s,
          recomposeAuthority: o,
          normalizePercentEncoding: i,
          normalizePathEncoding: a,
          serializePathEncoding: c,
          normalizeQueryFragmentEncoding: u,
          encodeQuery: l,
          encodeFragment: d,
          reescapeHostDelimiters: p,
          isIPv4: f,
          nonSimpleDomain: h
        } = r(21),
        {
          SCHEMES: m,
          getSchemeHandler: g
        } = r(6644),
        y = /^[A-Za-z][A-Za-z0-9+.-]*$/u,
        _ = "URI scheme is malformed.";
      function v(e) {
        const t = unescape(String(e));
        if (!y.test(t)) throw new TypeError(_);
        return t;
      }
      function w(e, t, r, n) {
        const o = {};
        return n || (e = O(b(e, r), r), t = O(b(t, r), r)), !(r = r || {}).tolerant && t.scheme ? (o.scheme = t.scheme, o.userinfo = t.userinfo, o.host = t.host, o.port = t.port, o.path = s(t.path || ""), o.query = t.query) : (void 0 !== t.userinfo || void 0 !== t.host || void 0 !== t.port ? (o.userinfo = t.userinfo, o.host = t.host, o.port = t.port, o.path = s(t.path || ""), o.query = t.query) : (t.path ? ("/" === t.path[0] ? o.path = s(t.path) : (void 0 === e.userinfo && void 0 === e.host && void 0 === e.port || e.path ? e.path ? o.path = e.path.slice(0, e.path.lastIndexOf("/") + 1) + t.path : o.path = t.path : o.path = "/" + t.path, o.path = s(o.path)), o.query = t.query) : (o.path = e.path, void 0 !== t.query ? o.query = t.query : o.query = e.query), o.userinfo = e.userinfo, o.host = e.host, o.port = e.port), o.scheme = e.scheme), o.fragment = t.fragment, o;
      }
      function b(e, t) {
        const r = {
            host: e.host,
            scheme: e.scheme,
            userinfo: e.userinfo,
            port: e.port,
            path: e.path,
            query: e.query,
            nid: e.nid,
            nss: e.nss,
            uuid: e.uuid,
            fragment: e.fragment,
            reference: e.reference,
            resourceName: e.resourceName,
            secure: e.secure,
            error: ""
          },
          n = Object.assign({}, t),
          a = [];
        r.scheme && (r.scheme = v(r.scheme));
        const u = g(n.scheme || r.scheme);
        u && u.serialize && u.serialize(r, n);
        const p = void 0 !== r.userinfo || void 0 !== r.host || void 0 !== r.port,
          f = !n.skipEscape && void 0 === r.scheme && !p;
        void 0 !== r.path && (n.skipEscape ? r.path = i(r.path) : r.path = c(r.path, f)), "suffix" !== n.reference && r.scheme && (r.scheme = v(r.scheme), a.push(r.scheme, ":"));
        const h = o(r);
        if (void 0 !== h && ("suffix" !== n.reference && a.push("//"), a.push(h), r.path && "/" !== r.path[0] && a.push("/")), void 0 !== r.path) {
          let e = r.path;
          n.absolutePath || u && u.absolutePath || (e = s(e)), f && (e = c(e, !0)), void 0 === h && "/" === e[0] && "/" === e[1] && (e = "/%2F" + e.slice(2)), a.push(e);
        }
        return void 0 !== r.query && a.push("?", l(r.query)), void 0 !== r.fragment && a.push("#", d(r.fragment)), a.join("");
      }
      const S = /^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u,
        k = /^(?:[^#/:?]+:)?\/\/([^/?#]*)/,
        E = /^(?:[^#/:?]+:)?([/\\\t\n\r]*)/;
      function x(e) {
        if (void 0 === e) return !1;
        let t = e.indexOf("%");
        for (; -1 !== t;) {
          if (t + 2 >= e.length || !/^[\da-f]{2}$/iu.test(e.slice(t + 1, t + 3))) return !0;
          t = e.indexOf("%", t + 3);
        }
        return !1;
      }
      function T(e) {
        return "[" === e[0] && "]" === e[e.length - 1];
      }
      function I(e, t, r, n) {
        if (!t.unicodeSupport && (!r || !r.unicodeSupport) && e.host && !T(e.host) && (t.domainHost || r && r.domainHost) && !1 === n && h(e.host)) try {
          e.host = new URL("http://" + e.host).hostname;
        } catch (t) {
          return e.error = e.error || "Host's domain name can not be converted to ASCII: " + t, !0;
        }
        return !1;
      }
      function P(e, t) {
        const r = Object.assign({}, t),
          s = {
            scheme: void 0,
            userinfo: void 0,
            host: "",
            port: void 0,
            path: "",
            query: void 0,
            fragment: void 0
          };
        let o = !1,
          c = !1,
          l = !1,
          d = !1,
          h = !1,
          v = !1,
          w = !1;
        "suffix" === r.reference && (e = r.scheme ? r.scheme + ":" + e : "//" + e);
        const b = e.match(k);
        null !== b && -1 !== b[1].indexOf("\\") && (s.error = "URI authority must not contain a literal backslash.", o = !0);
        const P = e.match(E);
        if (null !== P) {
          const e = P[1],
            t = e.replace(/[\t\n\r]/g, "");
          t.length >= 2 && ("//" !== t.slice(0, 2) ? (s.error = s.error || "URI authority must not contain a literal backslash.", o = !0) : e.length !== t.length && (s.error = s.error || "URI authority introducer must not contain whitespace.", o = !0));
        }
        const O = e.match(S);
        if (O) {
          if (s.scheme = O[1], s.userinfo = O[3], s.host = O[4], s.port = parseInt(O[5], 10), s.path = O[6] || "", s.query = O[7], s.fragment = O[8], void 0 !== s.scheme) {
            const e = unescape(s.scheme);
            y.test(e) ? s.scheme = e.toLowerCase() : (s.error = s.error || _, v = !0);
          }
          c = function (e) {
            const t = e[4];
            return x(e[3]) || void 0 !== t && !T(t) && x(t) || x(e[6]) || x(e[7]) || x(e[8]);
          }(O), c && (s.error = s.error || "URI contains malformed percent-encoding."), isNaN(s.port) && (s.port = O[5]);
          const t = function (e, t) {
            return void 0 !== t[2] && e.path && "/" !== e.path[0] ? 'URI path must start with "/" when authority is present.' : "number" == typeof e.port && (e.port < 0 || e.port > 65535) ? "URI port is malformed." : void 0;
          }(s, O);
          if (void 0 !== t && (s.error = s.error || t, o = !0), s.host) {
            if (!1 === f(s.host)) {
              const e = T(s.host),
                t = -1 !== s.host.indexOf("[") || -1 !== s.host.indexOf("]"),
                r = n(s.host);
              w = r.isIPV6 || !0 === r.isIPVFuture, h = t && (!e || !0 === r.error), s.host = w ? r.host : r.host.toLowerCase(), h && (s.error = s.error || "URI host is malformed.", o = !0);
            } else w = !0;
          }
          void 0 !== s.scheme || void 0 !== s.userinfo || void 0 !== s.host || void 0 !== s.port || void 0 !== s.query || s.path ? void 0 === s.scheme ? s.reference = "relative" : void 0 === s.fragment ? s.reference = "absolute" : s.reference = "uri" : s.reference = "same-document", r.reference && "suffix" !== r.reference && r.reference !== s.reference && (s.error = s.error || "URI is not a " + r.reference + " reference.");
          const b = g(r.scheme || s.scheme);
          if (h || (d = I(s, r, b, w)), -1 !== e.indexOf("%") && void 0 !== s.host && !h) {
            let e = w ? s.host : i(s.host, !0);
            w || (e = i(e.toLowerCase())), s.host = p(e, w);
          }
          (!b || b && !b.skipNormalize) && (s.path && (s.path = a(s.path)), s.query && (s.query = u(s.query)), s.fragment && (s.fragment = u(s.fragment))), b && b.parse && (b.parse(s, r), b === m.urn && void 0 === s.nid && (l = !0));
        } else s.error = s.error || "URI can not be parsed.";
        return {
          parsed: s,
          malformedAuthorityOrPort: o,
          malformedPercentEncoding: c,
          malformedSchemeSpecific: l,
          malformedHost: d,
          malformedScheme: v
        };
      }
      function O(e, t) {
        return P(e, t).parsed;
      }
      function C(e, t) {
        const {
          parsed: r,
          malformedAuthorityOrPort: n,
          malformedPercentEncoding: s,
          malformedSchemeSpecific: o,
          malformedHost: i,
          malformedScheme: a
        } = P(e, t);
        return {
          normalized: n || s || o || i || a ? e : b(r, t),
          malformedAuthorityOrPort: n,
          malformedPercentEncoding: s,
          malformedSchemeSpecific: o,
          malformedHost: i,
          malformedScheme: a
        };
      }
      function A(e, t) {
        if ("string" != typeof e && "object" != typeof e) return;
        let r;
        try {
          r = "string" == typeof e ? e : b(e, t);
        } catch {
          return;
        }
        const {
          normalized: n,
          malformedAuthorityOrPort: s,
          malformedPercentEncoding: o,
          malformedSchemeSpecific: i,
          malformedHost: a,
          malformedScheme: c
        } = C(r, t);
        return s || o || i || a || c ? void 0 : n;
      }
      const R = {
        SCHEMES: m,
        normalize: function (e, t) {
          return "string" == typeof e ? e = function (e, t) {
            return C(e, t).normalized;
          }(e, t) : "object" == typeof e && (e = O(b(e, t), t)), e;
        },
        resolve: function (e, t, r) {
          const s = r ? Object.assign({
              scheme: "null"
            }, r) : {
              scheme: "null"
            },
            {
              parsed: o,
              malformedAuthorityOrPort: i,
              malformedPercentEncoding: a,
              malformedSchemeSpecific: c,
              malformedHost: u,
              malformedScheme: l
            } = P(e, s),
            {
              parsed: d,
              malformedAuthorityOrPort: p,
              malformedPercentEncoding: h,
              malformedSchemeSpecific: m,
              malformedHost: y,
              malformedScheme: _
            } = P(t, s);
          if (i || p || a || h || c || m || u || y || l || _) throw new Error(o.error || d.error || "URI is malformed.");
          const v = w(o, d, s, !0),
            S = g(r && r.scheme || v.scheme),
            k = v.host;
          I(v, r || {}, S, void 0 !== k && "" !== k && (f(k) || n(k).isIPV6));
          const E = k && -1 !== k.indexOf("%") && !/\P{ASCII}/u.test(k);
          if (v.error && !E) throw new Error(v.error);
          return s.skipEscape = !0, b(v, s);
        },
        resolveComponent: w,
        equal: function (e, t, r) {
          const n = A(e, r),
            s = A(t, r);
          return void 0 !== n && void 0 !== s && n === s;
        },
        serialize: b,
        parse: O
      };
      e.exports = R, e.exports.default = R, e.exports.fastUri = R;
    }