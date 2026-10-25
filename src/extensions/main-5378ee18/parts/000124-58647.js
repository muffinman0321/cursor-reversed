58647(e, t, r) {
      "use strict";

      t.parseTextFormatScalarValue = t.parseTextFormatEnumValue = void 0;
      const n = r(16946),
        o = r(69474),
        s = r(85624);
      t.parseTextFormatEnumValue = function (e, t) {
        const r = e.values.find(e => e.name === t);
        return (0, n.assert)(r, `cannot parse ${e.name} default value: ${t}`), r.number;
      }, t.parseTextFormatScalarValue = function (e, t) {
        switch (e) {
          case s.ScalarType.STRING:
            return t;
          case s.ScalarType.BYTES:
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
                        const o = parseInt(e + n, 8);
                        if (isNaN(o)) return !1;
                        t.push(o);
                        break;
                      }
                    case "x":
                      {
                        const e = r.c,
                          n = r.take(2);
                        if (!1 === n) return !1;
                        const o = parseInt(e + n, 16);
                        if (isNaN(o)) return !1;
                        t.push(o);
                        break;
                      }
                    case "u":
                      {
                        const e = r.c,
                          n = r.take(4);
                        if (!1 === n) return !1;
                        const o = parseInt(e + n, 16);
                        if (isNaN(o)) return !1;
                        const s = new Uint8Array(4);
                        new DataView(s.buffer).setInt32(0, o, !0), t.push(s[0], s[1], s[2], s[3]);
                        break;
                      }
                    case "U":
                      {
                        const e = r.c,
                          n = r.take(8);
                        if (!1 === n) return !1;
                        const s = o.protoInt64.uEnc(e + n),
                          i = new Uint8Array(8),
                          a = new DataView(i.buffer);
                        a.setInt32(0, s.lo, !0), a.setInt32(4, s.hi, !0), t.push(i[0], i[1], i[2], i[3], i[4], i[5], i[6], i[7]);
                        break;
                      }
                  }
                } else t.push(r.c.charCodeAt(0));
                return new Uint8Array(t);
              }(t);
              if (!1 === r) throw new Error(`cannot parse ${s.ScalarType[e]} default value: ${t}`);
              return r;
            }
          case s.ScalarType.INT64:
          case s.ScalarType.SFIXED64:
          case s.ScalarType.SINT64:
            return o.protoInt64.parse(t);
          case s.ScalarType.UINT64:
          case s.ScalarType.FIXED64:
            return o.protoInt64.uParse(t);
          case s.ScalarType.DOUBLE:
          case s.ScalarType.FLOAT:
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
          case s.ScalarType.BOOL:
            return "true" === t;
          case s.ScalarType.INT32:
          case s.ScalarType.UINT32:
          case s.ScalarType.SINT32:
          case s.ScalarType.FIXED32:
          case s.ScalarType.SFIXED32:
            return parseInt(t, 10);
        }
      };
    },
    82360(e, t, r) {
      "use strict";

      t.makeUtilCommon = void 0;
      const n = r(91353),
        o = r(98583),
        s = r(85624),
        i = r(69114);
      function a(e) {
        if (void 0 === e) return e;
        if ((0, i.isMessage)(e)) return e.clone();
        if (e instanceof Uint8Array) {
          const t = new Uint8Array(e.byteLength);
          return t.set(e), t;
        }
        return e;
      }
      function l(e) {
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
                o = t,
                a = e;
              if (null != a[r]) switch (n.kind) {
                case "oneof":
                  const e = a[r].case;
                  if (void 0 === e) continue;
                  const t = n.findField(e);
                  let c = a[r].value;
                  t && "message" == t.kind && !(0, i.isMessage)(c, t.T) ? c = new t.T(c) : t && "scalar" === t.kind && t.T === s.ScalarType.BYTES && (c = l(c)), o[r] = {
                    case: e,
                    value: c
                  };
                  break;
                case "scalar":
                case "enum":
                  let u = a[r];
                  n.T === s.ScalarType.BYTES && (u = n.repeated ? u.map(l) : l(u)), o[r] = u;
                  break;
                case "map":
                  switch (n.V.kind) {
                    case "scalar":
                    case "enum":
                      if (n.V.T === s.ScalarType.BYTES) for (const [e, t] of Object.entries(a[r])) o[r][e] = l(t);else Object.assign(o[r], a[r]);
                      break;
                    case "message":
                      const e = n.V.T;
                      for (const t of Object.keys(a[r])) {
                        let n = a[r][t];
                        e.fieldWrapper || (n = new e(n)), o[r][t] = n;
                      }
                  }
                  break;
                case "message":
                  const d = n.T;
                  if (n.repeated) o[r] = a[r].map(e => (0, i.isMessage)(e, d) ? e : new d(e));else {
                    const e = a[r];
                    d.fieldWrapper ? "google.protobuf.BytesValue" === d.typeName ? o[r] = l(e) : o[r] = e : o[r] = (0, i.isMessage)(e, d) ? e : new d(e);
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
                  return n.every((t, r) => (0, o.scalarEquals)(e.T, t, a[r]));
                case "enum":
                  return n.every((e, t) => (0, o.scalarEquals)(s.ScalarType.INT32, e, a[t]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                let t = n,
                  r = a;
                return e.T.fieldWrapper && (void 0 === t || (0, i.isMessage)(t) || (t = e.T.fieldWrapper.wrapField(t)), void 0 === r || (0, i.isMessage)(r) || (r = e.T.fieldWrapper.wrapField(r))), e.T.equals(t, r);
              case "enum":
                return (0, o.scalarEquals)(s.ScalarType.INT32, n, a);
              case "scalar":
                return (0, o.scalarEquals)(e.T, n, a);
              case "oneof":
                if (n.case !== a.case) return !1;
                const l = e.findField(n.case);
                if (void 0 === l) return !0;
                switch (l.kind) {
                  case "message":
                    return l.T.equals(n.value, a.value);
                  case "enum":
                    return (0, o.scalarEquals)(s.ScalarType.INT32, n.value, a.value);
                  case "scalar":
                    return (0, o.scalarEquals)(l.T, n.value, a.value);
                }
                throw new Error(`oneof cannot contain ${l.kind}`);
              case "map":
                const c = Object.keys(n).concat(Object.keys(a));
                switch (e.V.kind) {
                  case "message":
                    const t = e.V.T;
                    return c.every(e => t.equals(n[e], a[e]));
                  case "enum":
                    return c.every(e => (0, o.scalarEquals)(s.ScalarType.INT32, n[e], a[e]));
                  case "scalar":
                    const r = e.V.T;
                    return c.every(e => (0, o.scalarEquals)(r, n[e], a[e]));
                }
            }
          }),
          clone(e) {
            const t = e.getType(),
              r = new t(),
              n = r;
            for (const r of t.fields.byMember()) {
              const t = e[r.localName];
              let o;
              if (r.repeated) o = t.map(a);else if ("map" == r.kind) {
                o = n[r.localName];
                for (const [e, r] of Object.entries(t)) o[e] = a(r);
              } else if ("oneof" == r.kind) {
                o = r.findField(t.case) ? {
                  case: t.case,
                  value: a(t.value)
                } : {
                  case: void 0
                };
              } else o = a(t);
              n[r.localName] = o;
            }
            for (const r of t.runtime.bin.listUnknownFields(e)) t.runtime.bin.onUnknownField(n, r.no, r.wireType, r.data);
            return r;
          }
        };
      };
    },
    59118(e, t) {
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
            o = new Uint8Array(t),
            s = 0,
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
                o[s++] = a << 2 | (48 & r) >> 4, a = r, i = 2;
                break;
              case 2:
                o[s++] = (15 & a) << 4 | (60 & r) >> 2, a = r, i = 3;
                break;
              case 3:
                o[s++] = (3 & a) << 6 | r, i = 0;
            }
          }
          if (1 == i) throw Error("invalid base64 string.");
          return o.subarray(0, s);
        },
        enc(e) {
          let t,
            n = "",
            o = 0,
            s = 0;
          for (let i = 0; i < e.length; i++) switch (t = e[i], o) {
            case 0:
              n += r[t >> 2], s = (3 & t) << 4, o = 1;
              break;
            case 1:
              n += r[s | t >> 4], s = (15 & t) << 2, o = 2;
              break;
            case 2:
              n += r[s | t >> 6], n += r[63 & t], o = 0;
          }
          return o && (n += r[s], n += "=", 1 == o && (n += "=")), n;
        }
      };
    },
    5038(e, t, r) {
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
              return new Promise((function (n, o) {
                (function (e, t, r, n) {
                  Promise.resolve(n).then((function (t) {
                    e({
                      value: t,
                      done: r
                    });
                  }), t);
                })(n, o, (t = e[r](t)).done, t.value);
              }));
            };
          }
        },
        o = this && this.__await || function (e) {
          return this instanceof o ? (this.v = e, this) : new o(e);
        },
        s = this && this.__asyncGenerator || function (e, t, r) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var n,
            s = r.apply(e, t || []),
            i = [];
          return n = {}, a("next"), a("throw"), a("return", (function (e) {
            return function (t) {
              return Promise.resolve(t).then(e, u);
            };
          })), n[Symbol.asyncIterator] = function () {
            return this;
          }, n;
          function a(e, t) {
            s[e] && (n[e] = function (t) {
              return new Promise((function (r, n) {
                i.push([e, t, r, n]) > 1 || l(e, t);
              }));
            }, t && (n[e] = t(n[e])));
          }
          function l(e, t) {
            try {
              (r = s[e](t)).value instanceof o ? Promise.resolve(r.value.v).then(c, u) : d(i[0][2], r);
            } catch (e) {
              d(i[0][3], e);
            }
            var r;
          }
          function c(e) {
            l("next", e);
          }
          function u(e) {
            l("throw", e);
          }
          function d(e, t) {
            e(t), i.shift(), i.length && l(i[0][0], i[0][1]);
          }
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.protoDelimited = void 0;
      const i = r(73943);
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
          return s(this, arguments, (function* () {
            var s, i, a, l;
            function c(e, t) {
              const r = new Uint8Array(e.byteLength + t.byteLength);
              return r.set(e), r.set(t, e.length), r;
            }
            let u = new Uint8Array(0);
            try {
              for (var d, p = !0, h = n(r); !(s = (d = yield o(h.next())).done); p = !0) {
                l = d.value, p = !1;
                for (u = c(u, l);;) {
                  const r = t.protoDelimited.peekSize(u);
                  if (r.eof) break;
                  if (r.offset + r.size > u.byteLength) break;
                  yield yield o(t.protoDelimited.dec(e, u)), u = u.subarray(r.offset + r.size);
                }
              }
            } catch (e) {
              i = {
                error: e
              };
            } finally {
              try {
                p || s || !(a = h.return) || (yield o(a.call(h)));
              } finally {
                if (i) throw i.error;
              }
            }
            if (u.byteLength > 0) throw new Error("incomplete data");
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
    90700(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.protoDouble = void 0, t.protoDouble = {
        NaN: Number.NaN,
        POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
        NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
      };
    },
    69474(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.protoInt64 = void 0;
      const n = r(16946),
        o = r(54692);
      t.protoInt64 = function () {
        const e = new DataView(new ArrayBuffer(8));
        if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
          const t = BigInt("-9223372036854775808"),
            r = BigInt("9223372036854775807"),
            n = BigInt("0"),
            o = BigInt("18446744073709551615");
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
              if (t > o || t < n) throw new Error(`uint64 invalid: ${e}`);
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
          enc: e => ("string" != typeof e && (e = e.toString()), t(e), (0, o.int64FromString)(e)),
          uEnc: e => ("string" != typeof e && (e = e.toString()), r(e), (0, o.int64FromString)(e)),
          dec: (e, t) => (0, o.int64ToString)(e, t),
          uDec: (e, t) => (0, o.uInt64ToString)(e, t)
        };
      }();
    },
    11824(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.proto2 = void 0;
      const n = r(80341),
        o = r(75011),
        s = r(17324);
      t.proto2 = (0, n.makeProtoRuntime)("proto2", e => new o.InternalFieldList(e, e => (0, s.normalizeFieldInfos)(e, !1)), e => {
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
    35975(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.proto3 = void 0;
      const n = r(80341),
        o = r(75011),
        s = r(98583),
        i = r(17324);
      t.proto3 = (0, n.makeProtoRuntime)("proto3", e => new o.InternalFieldList(e, e => (0, i.normalizeFieldInfos)(e, !0)), e => {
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
              n[r] = (0, s.scalarZeroValue)(t.T, t.L);
          }
        }
      });
    },
    85624(e, t) {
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
    56638(e, t) {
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
    84022(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.toPlainMessage = void 0;
      const n = r(69114);
      function o(e) {
        if (!(0, n.isMessage)(e)) return e;
        const t = e.getType(),
          r = {};
        for (const n of t.fields.byMember()) {
          const t = e[n.localName];
          let o;
          if (n.repeated) o = t.map(e => s(e));else if ("map" == n.kind) {
            o = {};
            for (const [e, r] of Object.entries(t)) o[e] = s(r);
          } else if ("oneof" == n.kind) {
            o = n.findField(t.case) ? {
              case: t.case,
              value: s(t.value)
            } : {
              case: void 0
            };
          } else o = s(t);
          r[n.localName] = o;
        }
        return r;
      }
      function s(e) {
        if (void 0 === e) return e;
        if ((0, n.isMessage)(e)) return o(e);
        if (e instanceof Uint8Array) {
          const t = new Uint8Array(e.byteLength);
          return t.set(e), t;
        }
        return e;
      }
      t.toPlainMessage = o;
    },
    41248(e, t, r) {
      "use strict";

      const {
          normalizeIPv6: n,
          removeDotSegments: o,
          recomposeAuthority: s,
          normalizePercentEncoding: i,
          normalizePathEncoding: a,
          serializePathEncoding: l,
          normalizeQueryFragmentEncoding: c,
          encodeQuery: u,
          encodeFragment: d,
          reescapeHostDelimiters: p,
          isIPv4: h,
          nonSimpleDomain: m
        } = r(30021),
        {
          SCHEMES: f,
          getSchemeHandler: g
        } = r(96644),
        y = /^[A-Za-z][A-Za-z0-9+.-]*$/u,
        v = "URI scheme is malformed.";
      function w(e) {
        const t = unescape(String(e));
        if (!y.test(t)) throw new TypeError(v);
        return t;
      }
      function b(e, t, r, n) {
        const s = {};
        return n || (e = A(_(e, r), r), t = A(_(t, r), r)), !(r = r || {}).tolerant && t.scheme ? (s.scheme = t.scheme, s.userinfo = t.userinfo, s.host = t.host, s.port = t.port, s.path = o(t.path || ""), s.query = t.query) : (void 0 !== t.userinfo || void 0 !== t.host || void 0 !== t.port ? (s.userinfo = t.userinfo, s.host = t.host, s.port = t.port, s.path = o(t.path || ""), s.query = t.query) : (t.path ? ("/" === t.path[0] ? s.path = o(t.path) : (void 0 === e.userinfo && void 0 === e.host && void 0 === e.port || e.path ? e.path ? s.path = e.path.slice(0, e.path.lastIndexOf("/") + 1) + t.path : s.path = t.path : s.path = "/" + t.path, s.path = o(s.path)), s.query = t.query) : (s.path = e.path, void 0 !== t.query ? s.query = t.query : s.query = e.query), s.userinfo = e.userinfo, s.host = e.host, s.port = e.port), s.scheme = e.scheme), s.fragment = t.fragment, s;
      }
      function _(e, t) {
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
        r.scheme && (r.scheme = w(r.scheme));
        const c = g(n.scheme || r.scheme);
        c && c.serialize && c.serialize(r, n);
        const p = void 0 !== r.userinfo || void 0 !== r.host || void 0 !== r.port,
          h = !n.skipEscape && void 0 === r.scheme && !p;
        void 0 !== r.path && (n.skipEscape ? r.path = i(r.path) : r.path = l(r.path, h)), "suffix" !== n.reference && r.scheme && (r.scheme = w(r.scheme), a.push(r.scheme, ":"));
        const m = s(r);
        if (void 0 !== m && ("suffix" !== n.reference && a.push("//"), a.push(m), r.path && "/" !== r.path[0] && a.push("/")), void 0 !== r.path) {
          let e = r.path;
          n.absolutePath || c && c.absolutePath || (e = o(e)), h && (e = l(e, !0)), void 0 === m && "/" === e[0] && "/" === e[1] && (e = "/%2F" + e.slice(2)), a.push(e);
        }
        return void 0 !== r.query && a.push("?", u(r.query)), void 0 !== r.fragment && a.push("#", d(r.fragment)), a.join("");
      }
      const S = /^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u,
        x = /^(?:[^#/:?]+:)?\/\/([^/?#]*)/,
        k = /^(?:[^#/:?]+:)?([/\\\t\n\r]*)/;
      function T(e) {
        if (void 0 === e) return !1;
        let t = e.indexOf("%");
        for (; -1 !== t;) {
          if (t + 2 >= e.length || !/^[\da-f]{2}$/iu.test(e.slice(t + 1, t + 3))) return !0;
          t = e.indexOf("%", t + 3);
        }
        return !1;
      }
      function E(e) {
        return "[" === e[0] && "]" === e[e.length - 1];
      }
      function C(e, t, r, n) {
        if (!t.unicodeSupport && (!r || !r.unicodeSupport) && e.host && !E(e.host) && (t.domainHost || r && r.domainHost) && !1 === n && m(e.host)) try {
          e.host = new URL("http://" + e.host).hostname;
        } catch (t) {
          return e.error = e.error || "Host's domain name can not be converted to ASCII: " + t, !0;
        }
        return !1;
      }
      function I(e, t) {
        const r = Object.assign({}, t),
          o = {
            scheme: void 0,
            userinfo: void 0,
            host: "",
            port: void 0,
            path: "",
            query: void 0,
            fragment: void 0
          };
        let s = !1,
          l = !1,
          u = !1,
          d = !1,
          m = !1,
          w = !1,
          b = !1;
        "suffix" === r.reference && (e = r.scheme ? r.scheme + ":" + e : "//" + e);
        const _ = e.match(x);
        null !== _ && -1 !== _[1].indexOf("\\") && (o.error = "URI authority must not contain a literal backslash.", s = !0);
        const I = e.match(k);
        if (null !== I) {
          const e = I[1],
            t = e.replace(/[\t\n\r]/g, "");
          t.length >= 2 && ("//" !== t.slice(0, 2) ? (o.error = o.error || "URI authority must not contain a literal backslash.", s = !0) : e.length !== t.length && (o.error = o.error || "URI authority introducer must not contain whitespace.", s = !0));
        }
        const A = e.match(S);
        if (A) {
          if (o.scheme = A[1], o.userinfo = A[3], o.host = A[4], o.port = parseInt(A[5], 10), o.path = A[6] || "", o.query = A[7], o.fragment = A[8], void 0 !== o.scheme) {
            const e = unescape(o.scheme);
            y.test(e) ? o.scheme = e.toLowerCase() : (o.error = o.error || v, w = !0);
          }
          l = function (e) {
            const t = e[4];
            return T(e[3]) || void 0 !== t && !E(t) && T(t) || T(e[6]) || T(e[7]) || T(e[8]);
          }(A), l && (o.error = o.error || "URI contains malformed percent-encoding."), isNaN(o.port) && (o.port = A[5]);
          const t = function (e, t) {
            return void 0 !== t[2] && e.path && "/" !== e.path[0] ? 'URI path must start with "/" when authority is present.' : "number" == typeof e.port && (e.port < 0 || e.port > 65535) ? "URI port is malformed." : void 0;
          }(o, A);
          if (void 0 !== t && (o.error = o.error || t, s = !0), o.host) {
            if (!1 === h(o.host)) {
              const e = E(o.host),
                t = -1 !== o.host.indexOf("[") || -1 !== o.host.indexOf("]"),
                r = n(o.host);
              b = r.isIPV6 || !0 === r.isIPVFuture, m = t && (!e || !0 === r.error), o.host = b ? r.host : r.host.toLowerCase(), m && (o.error = o.error || "URI host is malformed.", s = !0);
            } else b = !0;
          }
          void 0 !== o.scheme || void 0 !== o.userinfo || void 0 !== o.host || void 0 !== o.port || void 0 !== o.query || o.path ? void 0 === o.scheme ? o.reference = "relative" : void 0 === o.fragment ? o.reference = "absolute" : o.reference = "uri" : o.reference = "same-document", r.reference && "suffix" !== r.reference && r.reference !== o.reference && (o.error = o.error || "URI is not a " + r.reference + " reference.");
          const _ = g(r.scheme || o.scheme);
          if (m || (d = C(o, r, _, b)), -1 !== e.indexOf("%") && void 0 !== o.host && !m) {
            let e = b ? o.host : i(o.host, !0);
            b || (e = i(e.toLowerCase())), o.host = p(e, b);
          }
          (!_ || _ && !_.skipNormalize) && (o.path && (o.path = a(o.path)), o.query && (o.query = c(o.query)), o.fragment && (o.fragment = c(o.fragment))), _ && _.parse && (_.parse(o, r), _ === f.urn && void 0 === o.nid && (u = !0));
        } else o.error = o.error || "URI can not be parsed.";
        return {
          parsed: o,
          malformedAuthorityOrPort: s,
          malformedPercentEncoding: l,
          malformedSchemeSpecific: u,
          malformedHost: d,
          malformedScheme: w
        };
      }
      function A(e, t) {
        return I(e, t).parsed;
      }
      function P(e, t) {
        const {
          parsed: r,
          malformedAuthorityOrPort: n,
          malformedPercentEncoding: o,
          malformedSchemeSpecific: s,
          malformedHost: i,
          malformedScheme: a
        } = I(e, t);
        return {
          normalized: n || o || s || i || a ? e : _(r, t),
          malformedAuthorityOrPort: n,
          malformedPercentEncoding: o,
          malformedSchemeSpecific: s,
          malformedHost: i,
          malformedScheme: a
        };
      }
      function M(e, t) {
        if ("string" != typeof e && "object" != typeof e) return;
        let r;
        try {
          r = "string" == typeof e ? e : _(e, t);
        } catch {
          return;
        }
        const {
          normalized: n,
          malformedAuthorityOrPort: o,
          malformedPercentEncoding: s,
          malformedSchemeSpecific: i,
          malformedHost: a,
          malformedScheme: l
        } = P(r, t);
        return o || s || i || a || l ? void 0 : n;
      }
      const R = {
        SCHEMES: f,
        normalize: function (e, t) {
          return "string" == typeof e ? e = function (e, t) {
            return P(e, t).normalized;
          }(e, t) : "object" == typeof e && (e = A(_(e, t), t)), e;
        },
        resolve: function (e, t, r) {
          const o = r ? Object.assign({
              scheme: "null"
            }, r) : {
              scheme: "null"
            },
            {
              parsed: s,
              malformedAuthorityOrPort: i,
              malformedPercentEncoding: a,
              malformedSchemeSpecific: l,
              malformedHost: c,
              malformedScheme: u
            } = I(e, o),
            {
              parsed: d,
              malformedAuthorityOrPort: p,
              malformedPercentEncoding: m,
              malformedSchemeSpecific: f,
              malformedHost: y,
              malformedScheme: v
            } = I(t, o);
          if (i || p || a || m || l || f || c || y || u || v) throw new Error(s.error || d.error || "URI is malformed.");
          const w = b(s, d, o, !0),
            S = g(r && r.scheme || w.scheme),
            x = w.host;
          C(w, r || {}, S, void 0 !== x && "" !== x && (h(x) || n(x).isIPV6));
          const k = x && -1 !== x.indexOf("%") && !/\P{ASCII}/u.test(x);
          if (w.error && !k) throw new Error(w.error);
          return o.skipEscape = !0, _(w, o);
        },
        resolveComponent: b,
        equal: function (e, t, r) {
          const n = M(e, r),
            o = M(t, r);
          return void 0 !== n && void 0 !== o && n === o;
        },
        serialize: _,
        parse: A
      };
      e.exports = R, e.exports.default = R, e.exports.fastUri = R;
    }