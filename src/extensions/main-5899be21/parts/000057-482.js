482(t, r, e) {
      "use strict";

      r.parseTextFormatScalarValue = r.parseTextFormatEnumValue = void 0;
      const n = e(3401),
        s = e(7727),
        i = e(4411);
      r.parseTextFormatEnumValue = function (t, r) {
        const e = t.values.find(t => t.name === r);
        return (0, n.assert)(e, `cannot parse ${t.name} default value: ${r}`), e.number;
      }, r.parseTextFormatScalarValue = function (t, r) {
        switch (t) {
          case i.ScalarType.STRING:
            return r;
          case i.ScalarType.BYTES:
            {
              const e = function (t) {
                const r = [],
                  e = {
                    tail: t,
                    c: "",
                    next() {
                      return 0 != this.tail.length && (this.c = this.tail[0], this.tail = this.tail.substring(1), !0);
                    },
                    take(t) {
                      if (this.tail.length >= t) {
                        const r = this.tail.substring(0, t);
                        return this.tail = this.tail.substring(t), r;
                      }
                      return !1;
                    }
                  };
                for (; e.next();) if ("\\" === e.c) {
                  if (e.next()) switch (e.c) {
                    case "\\":
                      r.push(e.c.charCodeAt(0));
                      break;
                    case "b":
                      r.push(8);
                      break;
                    case "f":
                      r.push(12);
                      break;
                    case "n":
                      r.push(10);
                      break;
                    case "r":
                      r.push(13);
                      break;
                    case "t":
                      r.push(9);
                      break;
                    case "v":
                      r.push(11);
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
                        const t = e.c,
                          n = e.take(2);
                        if (!1 === n) return !1;
                        const s = parseInt(t + n, 8);
                        if (isNaN(s)) return !1;
                        r.push(s);
                        break;
                      }
                    case "x":
                      {
                        const t = e.c,
                          n = e.take(2);
                        if (!1 === n) return !1;
                        const s = parseInt(t + n, 16);
                        if (isNaN(s)) return !1;
                        r.push(s);
                        break;
                      }
                    case "u":
                      {
                        const t = e.c,
                          n = e.take(4);
                        if (!1 === n) return !1;
                        const s = parseInt(t + n, 16);
                        if (isNaN(s)) return !1;
                        const i = new Uint8Array(4);
                        new DataView(i.buffer).setInt32(0, s, !0), r.push(i[0], i[1], i[2], i[3]);
                        break;
                      }
                    case "U":
                      {
                        const t = e.c,
                          n = e.take(8);
                        if (!1 === n) return !1;
                        const i = s.protoInt64.uEnc(t + n),
                          o = new Uint8Array(8),
                          a = new DataView(o.buffer);
                        a.setInt32(0, i.lo, !0), a.setInt32(4, i.hi, !0), r.push(o[0], o[1], o[2], o[3], o[4], o[5], o[6], o[7]);
                        break;
                      }
                  }
                } else r.push(e.c.charCodeAt(0));
                return new Uint8Array(r);
              }(r);
              if (!1 === e) throw new Error(`cannot parse ${i.ScalarType[t]} default value: ${r}`);
              return e;
            }
          case i.ScalarType.INT64:
          case i.ScalarType.SFIXED64:
          case i.ScalarType.SINT64:
            return s.protoInt64.parse(r);
          case i.ScalarType.UINT64:
          case i.ScalarType.FIXED64:
            return s.protoInt64.uParse(r);
          case i.ScalarType.DOUBLE:
          case i.ScalarType.FLOAT:
            switch (r) {
              case "inf":
                return Number.POSITIVE_INFINITY;
              case "-inf":
                return Number.NEGATIVE_INFINITY;
              case "nan":
                return Number.NaN;
              default:
                return parseFloat(r);
            }
          case i.ScalarType.BOOL:
            return "true" === r;
          case i.ScalarType.INT32:
          case i.ScalarType.UINT32:
          case i.ScalarType.SINT32:
          case i.ScalarType.FIXED32:
          case i.ScalarType.SFIXED32:
            return parseInt(r, 10);
        }
      };
    },
    9673(t, r, e) {
      "use strict";

      r.makeUtilCommon = void 0;
      const n = e(3586),
        s = e(4498),
        i = e(4411),
        o = e(3457);
      function a(t) {
        if (void 0 === t) return t;
        if ((0, o.isMessage)(t)) return t.clone();
        if (t instanceof Uint8Array) {
          const r = new Uint8Array(t.byteLength);
          return r.set(t), r;
        }
        return t;
      }
      function u(t) {
        return t instanceof Uint8Array ? t : new Uint8Array(t);
      }
      r.makeUtilCommon = function () {
        return {
          setEnumType: n.setEnumType,
          initPartial(t, r) {
            if (void 0 === t) return;
            const e = r.getType();
            for (const n of e.fields.byMember()) {
              const e = n.localName,
                s = r,
                a = t;
              if (null != a[e]) switch (n.kind) {
                case "oneof":
                  const t = a[e].case;
                  if (void 0 === t) continue;
                  const r = n.findField(t);
                  let c = a[e].value;
                  r && "message" == r.kind && !(0, o.isMessage)(c, r.T) ? c = new r.T(c) : r && "scalar" === r.kind && r.T === i.ScalarType.BYTES && (c = u(c)), s[e] = {
                    case: t,
                    value: c
                  };
                  break;
                case "scalar":
                case "enum":
                  let l = a[e];
                  n.T === i.ScalarType.BYTES && (l = n.repeated ? l.map(u) : u(l)), s[e] = l;
                  break;
                case "map":
                  switch (n.V.kind) {
                    case "scalar":
                    case "enum":
                      if (n.V.T === i.ScalarType.BYTES) for (const [t, r] of Object.entries(a[e])) s[e][t] = u(r);else Object.assign(s[e], a[e]);
                      break;
                    case "message":
                      const t = n.V.T;
                      for (const r of Object.keys(a[e])) {
                        let n = a[e][r];
                        t.fieldWrapper || (n = new t(n)), s[e][r] = n;
                      }
                  }
                  break;
                case "message":
                  const m = n.T;
                  if (n.repeated) s[e] = a[e].map(t => (0, o.isMessage)(t, m) ? t : new m(t));else {
                    const t = a[e];
                    m.fieldWrapper ? "google.protobuf.BytesValue" === m.typeName ? s[e] = u(t) : s[e] = t : s[e] = (0, o.isMessage)(t, m) ? t : new m(t);
                  }
              }
            }
          },
          equals: (t, r, e) => r === e || !(!r || !e) && t.fields.byMember().every(t => {
            const n = r[t.localName],
              a = e[t.localName];
            if (t.repeated) {
              if (n.length !== a.length) return !1;
              switch (t.kind) {
                case "message":
                  return n.every((r, e) => t.T.equals(r, a[e]));
                case "scalar":
                  return n.every((r, e) => (0, s.scalarEquals)(t.T, r, a[e]));
                case "enum":
                  return n.every((t, r) => (0, s.scalarEquals)(i.ScalarType.INT32, t, a[r]));
              }
              throw new Error(`repeated cannot contain ${t.kind}`);
            }
            switch (t.kind) {
              case "message":
                let r = n,
                  e = a;
                return t.T.fieldWrapper && (void 0 === r || (0, o.isMessage)(r) || (r = t.T.fieldWrapper.wrapField(r)), void 0 === e || (0, o.isMessage)(e) || (e = t.T.fieldWrapper.wrapField(e))), t.T.equals(r, e);
              case "enum":
                return (0, s.scalarEquals)(i.ScalarType.INT32, n, a);
              case "scalar":
                return (0, s.scalarEquals)(t.T, n, a);
              case "oneof":
                if (n.case !== a.case) return !1;
                const u = t.findField(n.case);
                if (void 0 === u) return !0;
                switch (u.kind) {
                  case "message":
                    return u.T.equals(n.value, a.value);
                  case "enum":
                    return (0, s.scalarEquals)(i.ScalarType.INT32, n.value, a.value);
                  case "scalar":
                    return (0, s.scalarEquals)(u.T, n.value, a.value);
                }
                throw new Error(`oneof cannot contain ${u.kind}`);
              case "map":
                const c = Object.keys(n).concat(Object.keys(a));
                switch (t.V.kind) {
                  case "message":
                    const r = t.V.T;
                    return c.every(t => r.equals(n[t], a[t]));
                  case "enum":
                    return c.every(t => (0, s.scalarEquals)(i.ScalarType.INT32, n[t], a[t]));
                  case "scalar":
                    const e = t.V.T;
                    return c.every(t => (0, s.scalarEquals)(e, n[t], a[t]));
                }
            }
          }),
          clone(t) {
            const r = t.getType(),
              e = new r(),
              n = e;
            for (const e of r.fields.byMember()) {
              const r = t[e.localName];
              let s;
              if (e.repeated) s = r.map(a);else if ("map" == e.kind) {
                s = n[e.localName];
                for (const [t, e] of Object.entries(r)) s[t] = a(e);
              } else if ("oneof" == e.kind) {
                s = e.findField(r.case) ? {
                  case: r.case,
                  value: a(r.value)
                } : {
                  case: void 0
                };
              } else s = a(r);
              n[e.localName] = s;
            }
            for (const e of r.runtime.bin.listUnknownFields(t)) r.runtime.bin.onUnknownField(n, e.no, e.wireType, e.data);
            return e;
          }
        };
      };
    },
    6625(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.protoBase64 = void 0;
      let e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
        n = [];
      for (let t = 0; t < e.length; t++) n[e[t].charCodeAt(0)] = t;
      n["-".charCodeAt(0)] = e.indexOf("+"), n["_".charCodeAt(0)] = e.indexOf("/"), r.protoBase64 = {
        dec(t) {
          let r = 3 * t.length / 4;
          "=" == t[t.length - 2] ? r -= 2 : "=" == t[t.length - 1] && (r -= 1);
          let e,
            s = new Uint8Array(r),
            i = 0,
            o = 0,
            a = 0;
          for (let r = 0; r < t.length; r++) {
            if (e = n[t.charCodeAt(r)], void 0 === e) switch (t[r]) {
              case "=":
                o = 0;
              case "\n":
              case "\r":
              case "\t":
              case " ":
                continue;
              default:
                throw Error("invalid base64 string.");
            }
            switch (o) {
              case 0:
                a = e, o = 1;
                break;
              case 1:
                s[i++] = a << 2 | (48 & e) >> 4, a = e, o = 2;
                break;
              case 2:
                s[i++] = (15 & a) << 4 | (60 & e) >> 2, a = e, o = 3;
                break;
              case 3:
                s[i++] = (3 & a) << 6 | e, o = 0;
            }
          }
          if (1 == o) throw Error("invalid base64 string.");
          return s.subarray(0, i);
        },
        enc(t) {
          let r,
            n = "",
            s = 0,
            i = 0;
          for (let o = 0; o < t.length; o++) switch (r = t[o], s) {
            case 0:
              n += e[r >> 2], i = (3 & r) << 4, s = 1;
              break;
            case 1:
              n += e[i | r >> 4], i = (15 & r) << 2, s = 2;
              break;
            case 2:
              n += e[i | r >> 6], n += e[63 & r], s = 0;
          }
          return s && (n += e[i], n += "=", 1 == s && (n += "=")), n;
        }
      };
    },
    5867(t, r, e) {
      "use strict";

      var n = this && this.__asyncValues || function (t) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var r,
            e = t[Symbol.asyncIterator];
          return e ? e.call(t) : (t = "function" == typeof __values ? __values(t) : t[Symbol.iterator](), r = {}, n("next"), n("throw"), n("return"), r[Symbol.asyncIterator] = function () {
            return this;
          }, r);
          function n(e) {
            r[e] = t[e] && function (r) {
              return new Promise((function (n, s) {
                (function (t, r, e, n) {
                  Promise.resolve(n).then((function (r) {
                    t({
                      value: r,
                      done: e
                    });
                  }), r);
                })(n, s, (r = t[e](r)).done, r.value);
              }));
            };
          }
        },
        s = this && this.__await || function (t) {
          return this instanceof s ? (this.v = t, this) : new s(t);
        },
        i = this && this.__asyncGenerator || function (t, r, e) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var n,
            i = e.apply(t, r || []),
            o = [];
          return n = {}, a("next"), a("throw"), a("return", (function (t) {
            return function (r) {
              return Promise.resolve(r).then(t, l);
            };
          })), n[Symbol.asyncIterator] = function () {
            return this;
          }, n;
          function a(t, r) {
            i[t] && (n[t] = function (r) {
              return new Promise((function (e, n) {
                o.push([t, r, e, n]) > 1 || u(t, r);
              }));
            }, r && (n[t] = r(n[t])));
          }
          function u(t, r) {
            try {
              (e = i[t](r)).value instanceof s ? Promise.resolve(e.value.v).then(c, l) : m(o[0][2], e);
            } catch (t) {
              m(o[0][3], t);
            }
            var e;
          }
          function c(t) {
            u("next", t);
          }
          function l(t) {
            u("throw", t);
          }
          function m(t, r) {
            t(r), o.shift(), o.length && u(o[0][0], o[0][1]);
          }
        };
      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.protoDelimited = void 0;
      const o = e(4526);
      r.protoDelimited = {
        enc(t, r) {
          const e = t.getType().runtime.bin.makeWriteOptions(r);
          return e.writerFactory().bytes(t.toBinary(e)).finish();
        },
        dec(t, r, e) {
          const n = t.runtime.bin.makeReadOptions(e);
          return t.fromBinary(n.readerFactory(r).bytes(), n);
        },
        decStream(t, e) {
          return i(this, arguments, (function* () {
            var i, o, a, u;
            function c(t, r) {
              const e = new Uint8Array(t.byteLength + r.byteLength);
              return e.set(t), e.set(r, t.length), e;
            }
            let l = new Uint8Array(0);
            try {
              for (var m, d = !0, f = n(e); !(i = (m = yield s(f.next())).done); d = !0) {
                u = m.value, d = !1;
                for (l = c(l, u);;) {
                  const e = r.protoDelimited.peekSize(l);
                  if (e.eof) break;
                  if (e.offset + e.size > l.byteLength) break;
                  yield yield s(r.protoDelimited.dec(t, l)), l = l.subarray(e.offset + e.size);
                }
              }
            } catch (t) {
              o = {
                error: t
              };
            } finally {
              try {
                d || i || !(a = f.return) || (yield s(a.call(f)));
              } finally {
                if (o) throw o.error;
              }
            }
            if (l.byteLength > 0) throw new Error("incomplete data");
          }));
        },
        peekSize(t) {
          const r = {
            eof: !0,
            size: null,
            offset: null
          };
          for (let e = 0; e < 10; e++) {
            if (e > t.byteLength) return r;
            if (!(128 & t[e])) {
              const e = new o.BinaryReader(t);
              let n;
              try {
                n = e.uint32();
              } catch (t) {
                if (t instanceof RangeError) return r;
                throw t;
              }
              return {
                eof: !1,
                size: n,
                offset: e.pos
              };
            }
          }
          throw new Error("invalid varint");
        }
      };
    },
    1067(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.protoDouble = void 0, r.protoDouble = {
        NaN: Number.NaN,
        POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
        NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
      };
    },
    7727(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.protoInt64 = void 0;
      const n = e(3401),
        s = e(5629);
      r.protoInt64 = function () {
        const t = new DataView(new ArrayBuffer(8));
        if ("function" == typeof BigInt && "function" == typeof t.getBigInt64 && "function" == typeof t.getBigUint64 && "function" == typeof t.setBigInt64 && "function" == typeof t.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
          const r = BigInt("-9223372036854775808"),
            e = BigInt("9223372036854775807"),
            n = BigInt("0"),
            s = BigInt("18446744073709551615");
          return {
            zero: BigInt(0),
            supported: !0,
            parse(t) {
              const n = "bigint" == typeof t ? t : BigInt(t);
              if (n > e || n < r) throw new Error(`int64 invalid: ${t}`);
              return n;
            },
            uParse(t) {
              const r = "bigint" == typeof t ? t : BigInt(t);
              if (r > s || r < n) throw new Error(`uint64 invalid: ${t}`);
              return r;
            },
            enc(r) {
              return t.setBigInt64(0, this.parse(r), !0), {
                lo: t.getInt32(0, !0),
                hi: t.getInt32(4, !0)
              };
            },
            uEnc(r) {
              return t.setBigInt64(0, this.uParse(r), !0), {
                lo: t.getInt32(0, !0),
                hi: t.getInt32(4, !0)
              };
            },
            dec: (r, e) => (t.setInt32(0, r, !0), t.setInt32(4, e, !0), t.getBigInt64(0, !0)),
            uDec: (r, e) => (t.setInt32(0, r, !0), t.setInt32(4, e, !0), t.getBigUint64(0, !0))
          };
        }
        const r = t => (0, n.assert)(/^-?[0-9]+$/.test(t), `int64 invalid: ${t}`),
          e = t => (0, n.assert)(/^[0-9]+$/.test(t), `uint64 invalid: ${t}`);
        return {
          zero: "0",
          supported: !1,
          parse: t => ("string" != typeof t && (t = t.toString()), r(t), t),
          uParse: t => ("string" != typeof t && (t = t.toString()), e(t), t),
          enc: t => ("string" != typeof t && (t = t.toString()), r(t), (0, s.int64FromString)(t)),
          uEnc: t => ("string" != typeof t && (t = t.toString()), e(t), (0, s.int64FromString)(t)),
          dec: (t, r) => (0, s.int64ToString)(t, r),
          uDec: (t, r) => (0, s.uInt64ToString)(t, r)
        };
      }();
    },
    1099(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.proto2 = void 0;
      const n = e(8008),
        s = e(4708),
        i = e(4893);
      r.proto2 = (0, n.makeProtoRuntime)("proto2", t => new s.InternalFieldList(t, t => (0, i.normalizeFieldInfos)(t, !1)), t => {
        for (const r of t.getType().fields.byMember()) {
          const e = r.localName,
            n = t;
          if (r.repeated) n[e] = [];else switch (r.kind) {
            case "oneof":
              n[e] = {
                case: void 0
              };
              break;
            case "map":
              n[e] = {};
          }
        }
      });
    },
    4100(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.proto3 = void 0;
      const n = e(8008),
        s = e(4708),
        i = e(4498),
        o = e(4893);
      r.proto3 = (0, n.makeProtoRuntime)("proto3", t => new s.InternalFieldList(t, t => (0, o.normalizeFieldInfos)(t, !0)), t => {
        for (const r of t.getType().fields.byMember()) {
          if (r.opt) continue;
          const e = r.localName,
            n = t;
          if (r.repeated) n[e] = [];else switch (r.kind) {
            case "oneof":
              n[e] = {
                case: void 0
              };
              break;
            case "enum":
              n[e] = 0;
              break;
            case "map":
              n[e] = {};
              break;
            case "scalar":
              n[e] = (0, i.scalarZeroValue)(r.T, r.L);
          }
        }
      });
    },
    4411(t, r) {
      "use strict";

      var e, n;
      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.LongType = r.ScalarType = void 0, function (t) {
        t[t.DOUBLE = 1] = "DOUBLE", t[t.FLOAT = 2] = "FLOAT", t[t.INT64 = 3] = "INT64", t[t.UINT64 = 4] = "UINT64", t[t.INT32 = 5] = "INT32", t[t.FIXED64 = 6] = "FIXED64", t[t.FIXED32 = 7] = "FIXED32", t[t.BOOL = 8] = "BOOL", t[t.STRING = 9] = "STRING", t[t.BYTES = 12] = "BYTES", t[t.UINT32 = 13] = "UINT32", t[t.SFIXED32 = 15] = "SFIXED32", t[t.SFIXED64 = 16] = "SFIXED64", t[t.SINT32 = 17] = "SINT32", t[t.SINT64 = 18] = "SINT64";
      }(e || (r.ScalarType = e = {})), function (t) {
        t[t.BIGINT = 0] = "BIGINT", t[t.STRING = 1] = "STRING";
      }(n || (r.LongType = n = {}));
    },
    1773(t, r) {
      "use strict";

      var e, n;
      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.MethodIdempotency = r.MethodKind = void 0, function (t) {
        t[t.Unary = 0] = "Unary", t[t.ServerStreaming = 1] = "ServerStreaming", t[t.ClientStreaming = 2] = "ClientStreaming", t[t.BiDiStreaming = 3] = "BiDiStreaming";
      }(e || (r.MethodKind = e = {})), function (t) {
        t[t.NoSideEffects = 1] = "NoSideEffects", t[t.Idempotent = 2] = "Idempotent";
      }(n || (r.MethodIdempotency = n = {}));
    },
    4825(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.toPlainMessage = void 0;
      const n = e(3457);
      function s(t) {
        if (!(0, n.isMessage)(t)) return t;
        const r = t.getType(),
          e = {};
        for (const n of r.fields.byMember()) {
          const r = t[n.localName];
          let s;
          if (n.repeated) s = r.map(t => i(t));else if ("map" == n.kind) {
            s = {};
            for (const [t, e] of Object.entries(r)) s[t] = i(e);
          } else if ("oneof" == n.kind) {
            s = n.findField(r.case) ? {
              case: r.case,
              value: i(r.value)
            } : {
              case: void 0
            };
          } else s = i(r);
          e[n.localName] = s;
        }
        return e;
      }
      function i(t) {
        if (void 0 === t) return t;
        if ((0, n.isMessage)(t)) return s(t);
        if (t instanceof Uint8Array) {
          const r = new Uint8Array(t.byteLength);
          return r.set(t), r;
        }
        return t;
      }
      r.toPlainMessage = s;
    },
    8032(t, r, e) {
      "use strict";

      var n;
      e.d(r, {
        C: () => n
      }), function (t) {
        t[t.Canceled = 1] = "Canceled", t[t.Unknown = 2] = "Unknown", t[t.InvalidArgument = 3] = "InvalidArgument", t[t.DeadlineExceeded = 4] = "DeadlineExceeded", t[t.NotFound = 5] = "NotFound", t[t.AlreadyExists = 6] = "AlreadyExists", t[t.PermissionDenied = 7] = "PermissionDenied", t[t.ResourceExhausted = 8] = "ResourceExhausted", t[t.FailedPrecondition = 9] = "FailedPrecondition", t[t.Aborted = 10] = "Aborted", t[t.OutOfRange = 11] = "OutOfRange", t[t.Unimplemented = 12] = "Unimplemented", t[t.Internal = 13] = "Internal", t[t.Unavailable = 14] = "Unavailable", t[t.DataLoss = 15] = "DataLoss", t[t.Unauthenticated = 16] = "Unauthenticated";
      }(n || (n = {}));
    },
    328(t, r, e) {
      "use strict";

      e.d(r, {
        T: () => i
      });
      var n = e(8032),
        s = e(6928);
      class i extends Error {
        constructor(t, r = n.C.Unknown, e, i, o) {
          super(function (t, r) {
            return t.length ? `[${(0, s.s)(r)}] ${t}` : `[${(0, s.s)(r)}]`;
          }(t, r)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = t, this.code = r, this.metadata = new Headers(null != e ? e : {}), this.details = null != i ? i : [], this.cause = o;
        }
        static from(t, r = n.C.Unknown) {
          return t instanceof i ? t : t instanceof Error ? "AbortError" == t.name ? new i(t.message, n.C.Canceled) : new i(t.message, r, void 0, void 0, t) : new i(String(t), r, void 0, void 0, t);
        }
        findDetails(t) {
          const r = "typeName" in t ? {
              findMessage: r => r === t.typeName ? t : void 0
            } : t,
            e = [];
          for (const t of this.details) {
            if ("getType" in t) {
              r.findMessage(t.getType().typeName) && e.push(t);
              continue;
            }
            const n = r.findMessage(t.type);
            if (n) try {
              e.push(n.fromBinary(t.value));
            } catch (t) {}
          }
          return e;
        }
      }
    },
    6928(t, r, e) {
      "use strict";

      e.d(r, {
        X: () => o,
        s: () => s
      });
      var n = e(8032);
      function s(t) {
        const r = n.C[t];
        return "string" != typeof r ? t.toString() : r[0].toLowerCase() + r.substring(1).replace(/[A-Z]/g, t => "_" + t.toLowerCase());
      }
      let i;
      function o(t) {
        if (!i) {
          i = {};
          for (const t of Object.values(n.C)) "string" != typeof t && (i[s(t)] = t);
        }
        return i[t];
      }
    },
    7670(t, r, e) {
      "use strict";

      e.d(r, {
        kb: () => n
      });
      e(3405), e(7592), e(1293), e(5111), e(5100), e(1403);
      var n = e(9038);
      e(1208);
    },
    4170(t, r, e) {
      "use strict";

      e.d(r, ["E", 0, "x-cursor-agent-transport-mode", "f", 0, "x-cursor-agent-ws-socket-reuse"]);
    },
    4991(t, r, e) {
      "use strict";

      e.d(r, {
        Es: () => s,
        Hn: () => u,
        sw: () => c,
        tH: () => i,
        wN: () => o
      });
      var n = e(7598);
      function s(t, r) {
        return t.endpoint === r.endpoint && t.credentialFingerprint === r.credentialFingerprint && t.teamId === r.teamId && t.hasEffectiveProxy === r.hasEffectiveProxy;
      }
      class i {
        constructor(t, r, e = () => !0) {
          this.source = t, this.observeChange = r, this.shouldObserveChange = e;
        }
        current() {
          const t = this.source.read();
          if (void 0 !== this.context && void 0 !== this.controller && s(this.context, t)) return this.ensureSubscription(this.controller), {
            context: this.context,
            signal: this.controller.signal
          };
          if (this.invalidate(), void 0 !== this.context && void 0 !== this.controller) return this.current();
          const r = new AbortController();
          return this.context = t, this.controller = r, this.ensureSubscription(r), {
            context: t,
            signal: r.signal
          };
        }
        pause() {
          const t = this.subscription;
          this.subscription = void 0, t?.dispose();
        }
        invalidate() {
          const t = this.subscription,
            r = this.controller;
          this.subscription = void 0, this.context = void 0, this.controller = void 0, r?.abort(), t?.dispose();
        }
        ensureSubscription(t) {
          if (void 0 !== this.subscription) return;
          let r;
          try {
            r = this.source.subscribe(r => {
              let e = "unknown";
              try {
                e = void 0 === this.context || !s(this.context, this.source.read());
              } catch {}
              let n = !1;
              try {
                n = this.shouldObserveChange();
              } catch {}
              n && this.emitChange({
                cause: r,
                identityChanged: e
              }), !1 !== e && this.invalidateGeneration(t);
            });
          } catch (r) {
            throw this.invalidateGeneration(t), r;
          }
          this.controller === t ? this.subscription = r : r.dispose();
        }
        invalidateGeneration(t) {
          this.controller === t && this.invalidate();
        }
        emitChange(t) {
          try {
            this.observeChange?.(t);
          } catch {}
        }
      }
      function o(t) {
        return (0, n.createHash)("sha256").update(void 0 === t ? "missing" : `present\0${t}`).digest("hex");
      }
      const a = ["authorization"];
      function u(t) {
        const r = (0, n.createHash)("sha256");
        for (const e of a) {
          const n = t.get(e);
          r.update(`${e}\0`), r.update(null === n ? "missing\0" : `present\0${Buffer.byteLength(n, "utf8")}\0${n}`), r.update("\0");
        }
        return r.digest("hex");
      }
      function c(t, r) {
        return {
          read: () => ({
            endpoint: r.endpoint,
            credentialFingerprint: o(t.getCursorAuthToken()),
            teamId: t.getTeamId(),
            hasEffectiveProxy: t.hasEffectiveProxy?.() ?? !1
          }),
          subscribe: r => {
            const e = [];
            try {
              e.push(t.onDidChangeCursorAuthToken(() => r("auth_token"))), e.push(t.onDidChangeCursorCreds(() => r("cursor_creds"))), void 0 !== t.onDidChangeActiveTeamId && e.push(t.onDidChangeActiveTeamId(() => r("active_team"))), void 0 !== t.onDidChangeProxy && e.push(t.onDidChangeProxy(() => r("proxy")));
            } catch (t) {
              for (const t of e) try {
                t.dispose();
              } catch {}
              throw t;
            }
            return {
              dispose: () => {
                let t,
                  r = !1;
                for (const n of e) try {
                  n.dispose();
                } catch (e) {
                  r || (r = !0, t = e);
                }
                if (r) throw t;
              }
            };
          }
        };
      }
    },
    8592(t, r, e) {
      "use strict";

      e.d(r, {
        HL: () => o,
        QT: () => a,
        kU: () => s
      });
      var n = e(9507);
      function s(t, r, e) {
        return Object.defineProperty(t, r, {
          value: e,
          writable: !0,
          enumerable: !0,
          configurable: !0
        }), e;
      }
      function i(t, r, e) {
        if ("#" !== e.charAt(0)) return {
          kind: "scalar",
          T: Number(e)
        };
        const n = r[Number(e.slice(1))];
        return "function" == typeof n ? {
          kind: "message",
          T: n
        } : {
          kind: "enum",
          T: t.getEnumType(n)
        };
      }
      class o extends n.Message {
        static get typeName() {
          const t = this;
          return s(t, "typeName", t.$p() + function (t) {
            const r = t[0],
              e = r.indexOf("|");
            return -1 === e ? r : r.slice(0, e);
          }(t.$()));
        }
        static get fields() {
          const t = this,
            r = t.$(),
            e = t.runtime;
          return s(t, "fields", e.util.newFieldList(() => function (t, r) {
            const e = r[0].split("|"),
              n = r.slice(1),
              s = [];
            for (let r = 1; r < e.length; r++) {
              const o = e[r].split(" "),
                a = Number(o[0]),
                u = o[1];
              let c = o[2],
                l = o[3];
              const m = c.charAt(c.length - 1);
              "?" !== m && "*" !== m || (l = m, c = c.slice(0, -1));
              const d = c.indexOf(",");
              if (-1 !== d) {
                s.push({
                  no: a,
                  name: u,
                  kind: "map",
                  K: Number(c.slice(0, d)),
                  V: i(t, n, c.slice(d + 1))
                });
                continue;
              }
              const f = Object.assign({
                no: a,
                name: u
              }, i(t, n, c));
              "?" === l ? f.opt = !0 : "*" === l ? f.repeated = !0 : void 0 !== l && (f.oneof = l), s.push(f);
            }
            return s;
          }(e, r)));
        }
      }
      function a(t, r, e, n, s) {
        const i = e.slice(e.lastIndexOf(".") + 1);
        let o, a;
        if (1 === s) {
          const t = function (t) {
            return (t.charAt(0) + t.slice(1).replace(/[A-Z]/g, t => "_" + t)).toUpperCase() + "_";
          }(i);
          a = n.map(t => t[1]), o = a.map(r => t + r);
        } else o = n.map(t => t[1]), a = void 0 === s ? function (t, r) {
          const e = (t.charAt(0) + t.slice(1).replace(/[A-Z]/g, t => "_" + t)).toLowerCase() + "_",
            n = [];
          for (const t of r) {
            if (!t.toLowerCase().startsWith(e)) return r.slice();
            const s = t.slice(e.length);
            if ("" === s || /^[0-9]/.test(s)) return r.slice();
            n.push(s);
          }
          return n;
        }(i, o) : s;
        const u = {},
          c = [];
        for (let t = 0; t < n.length; t++) {
          const r = n[t][0];
          u[a[t]] = r, u[r] = a[t], c.push({
            no: r,
            name: o[t]
          });
        }
        return t.util.setEnumType(u, r + e, c), u;
      }
    }