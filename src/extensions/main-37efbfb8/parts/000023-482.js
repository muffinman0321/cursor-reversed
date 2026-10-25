482(e, a, n) {
      "use strict";

      a.parseTextFormatScalarValue = a.parseTextFormatEnumValue = void 0;
      const t = n(3401),
        s = n(7727),
        o = n(4411);
      a.parseTextFormatEnumValue = function (e, a) {
        const n = e.values.find(e => e.name === a);
        return (0, t.assert)(n, `cannot parse ${e.name} default value: ${a}`), n.number;
      }, a.parseTextFormatScalarValue = function (e, a) {
        switch (e) {
          case o.ScalarType.STRING:
            return a;
          case o.ScalarType.BYTES:
            {
              const n = function (e) {
                const a = [],
                  n = {
                    tail: e,
                    c: "",
                    next() {
                      return 0 != this.tail.length && (this.c = this.tail[0], this.tail = this.tail.substring(1), !0);
                    },
                    take(e) {
                      if (this.tail.length >= e) {
                        const a = this.tail.substring(0, e);
                        return this.tail = this.tail.substring(e), a;
                      }
                      return !1;
                    }
                  };
                for (; n.next();) if ("\\" === n.c) {
                  if (n.next()) switch (n.c) {
                    case "\\":
                      a.push(n.c.charCodeAt(0));
                      break;
                    case "b":
                      a.push(8);
                      break;
                    case "f":
                      a.push(12);
                      break;
                    case "n":
                      a.push(10);
                      break;
                    case "r":
                      a.push(13);
                      break;
                    case "t":
                      a.push(9);
                      break;
                    case "v":
                      a.push(11);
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
                        const e = n.c,
                          t = n.take(2);
                        if (!1 === t) return !1;
                        const s = parseInt(e + t, 8);
                        if (isNaN(s)) return !1;
                        a.push(s);
                        break;
                      }
                    case "x":
                      {
                        const e = n.c,
                          t = n.take(2);
                        if (!1 === t) return !1;
                        const s = parseInt(e + t, 16);
                        if (isNaN(s)) return !1;
                        a.push(s);
                        break;
                      }
                    case "u":
                      {
                        const e = n.c,
                          t = n.take(4);
                        if (!1 === t) return !1;
                        const s = parseInt(e + t, 16);
                        if (isNaN(s)) return !1;
                        const o = new Uint8Array(4);
                        new DataView(o.buffer).setInt32(0, s, !0), a.push(o[0], o[1], o[2], o[3]);
                        break;
                      }
                    case "U":
                      {
                        const e = n.c,
                          t = n.take(8);
                        if (!1 === t) return !1;
                        const o = s.protoInt64.uEnc(e + t),
                          r = new Uint8Array(8),
                          i = new DataView(r.buffer);
                        i.setInt32(0, o.lo, !0), i.setInt32(4, o.hi, !0), a.push(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7]);
                        break;
                      }
                  }
                } else a.push(n.c.charCodeAt(0));
                return new Uint8Array(a);
              }(a);
              if (!1 === n) throw new Error(`cannot parse ${o.ScalarType[e]} default value: ${a}`);
              return n;
            }
          case o.ScalarType.INT64:
          case o.ScalarType.SFIXED64:
          case o.ScalarType.SINT64:
            return s.protoInt64.parse(a);
          case o.ScalarType.UINT64:
          case o.ScalarType.FIXED64:
            return s.protoInt64.uParse(a);
          case o.ScalarType.DOUBLE:
          case o.ScalarType.FLOAT:
            switch (a) {
              case "inf":
                return Number.POSITIVE_INFINITY;
              case "-inf":
                return Number.NEGATIVE_INFINITY;
              case "nan":
                return Number.NaN;
              default:
                return parseFloat(a);
            }
          case o.ScalarType.BOOL:
            return "true" === a;
          case o.ScalarType.INT32:
          case o.ScalarType.UINT32:
          case o.ScalarType.SINT32:
          case o.ScalarType.FIXED32:
          case o.ScalarType.SFIXED32:
            return parseInt(a, 10);
        }
      };
    },
    9673(e, a, n) {
      "use strict";

      a.makeUtilCommon = void 0;
      const t = n(3586),
        s = n(4498),
        o = n(4411),
        r = n(3457);
      function i(e) {
        if (void 0 === e) return e;
        if ((0, r.isMessage)(e)) return e.clone();
        if (e instanceof Uint8Array) {
          const a = new Uint8Array(e.byteLength);
          return a.set(e), a;
        }
        return e;
      }
      function m(e) {
        return e instanceof Uint8Array ? e : new Uint8Array(e);
      }
      a.makeUtilCommon = function () {
        return {
          setEnumType: t.setEnumType,
          initPartial(e, a) {
            if (void 0 === e) return;
            const n = a.getType();
            for (const t of n.fields.byMember()) {
              const n = t.localName,
                s = a,
                i = e;
              if (null != i[n]) switch (t.kind) {
                case "oneof":
                  const e = i[n].case;
                  if (void 0 === e) continue;
                  const a = t.findField(e);
                  let d = i[n].value;
                  a && "message" == a.kind && !(0, r.isMessage)(d, a.T) ? d = new a.T(d) : a && "scalar" === a.kind && a.T === o.ScalarType.BYTES && (d = m(d)), s[n] = {
                    case: e,
                    value: d
                  };
                  break;
                case "scalar":
                case "enum":
                  let l = i[n];
                  t.T === o.ScalarType.BYTES && (l = t.repeated ? l.map(m) : m(l)), s[n] = l;
                  break;
                case "map":
                  switch (t.V.kind) {
                    case "scalar":
                    case "enum":
                      if (t.V.T === o.ScalarType.BYTES) for (const [e, a] of Object.entries(i[n])) s[n][e] = m(a);else Object.assign(s[n], i[n]);
                      break;
                    case "message":
                      const e = t.V.T;
                      for (const a of Object.keys(i[n])) {
                        let t = i[n][a];
                        e.fieldWrapper || (t = new e(t)), s[n][a] = t;
                      }
                  }
                  break;
                case "message":
                  const p = t.T;
                  if (t.repeated) s[n] = i[n].map(e => (0, r.isMessage)(e, p) ? e : new p(e));else {
                    const e = i[n];
                    p.fieldWrapper ? "google.protobuf.BytesValue" === p.typeName ? s[n] = m(e) : s[n] = e : s[n] = (0, r.isMessage)(e, p) ? e : new p(e);
                  }
              }
            }
          },
          equals: (e, a, n) => a === n || !(!a || !n) && e.fields.byMember().every(e => {
            const t = a[e.localName],
              i = n[e.localName];
            if (e.repeated) {
              if (t.length !== i.length) return !1;
              switch (e.kind) {
                case "message":
                  return t.every((a, n) => e.T.equals(a, i[n]));
                case "scalar":
                  return t.every((a, n) => (0, s.scalarEquals)(e.T, a, i[n]));
                case "enum":
                  return t.every((e, a) => (0, s.scalarEquals)(o.ScalarType.INT32, e, i[a]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                let a = t,
                  n = i;
                return e.T.fieldWrapper && (void 0 === a || (0, r.isMessage)(a) || (a = e.T.fieldWrapper.wrapField(a)), void 0 === n || (0, r.isMessage)(n) || (n = e.T.fieldWrapper.wrapField(n))), e.T.equals(a, n);
              case "enum":
                return (0, s.scalarEquals)(o.ScalarType.INT32, t, i);
              case "scalar":
                return (0, s.scalarEquals)(e.T, t, i);
              case "oneof":
                if (t.case !== i.case) return !1;
                const m = e.findField(t.case);
                if (void 0 === m) return !0;
                switch (m.kind) {
                  case "message":
                    return m.T.equals(t.value, i.value);
                  case "enum":
                    return (0, s.scalarEquals)(o.ScalarType.INT32, t.value, i.value);
                  case "scalar":
                    return (0, s.scalarEquals)(m.T, t.value, i.value);
                }
                throw new Error(`oneof cannot contain ${m.kind}`);
              case "map":
                const d = Object.keys(t).concat(Object.keys(i));
                switch (e.V.kind) {
                  case "message":
                    const a = e.V.T;
                    return d.every(e => a.equals(t[e], i[e]));
                  case "enum":
                    return d.every(e => (0, s.scalarEquals)(o.ScalarType.INT32, t[e], i[e]));
                  case "scalar":
                    const n = e.V.T;
                    return d.every(e => (0, s.scalarEquals)(n, t[e], i[e]));
                }
            }
          }),
          clone(e) {
            const a = e.getType(),
              n = new a(),
              t = n;
            for (const n of a.fields.byMember()) {
              const a = e[n.localName];
              let s;
              if (n.repeated) s = a.map(i);else if ("map" == n.kind) {
                s = t[n.localName];
                for (const [e, n] of Object.entries(a)) s[e] = i(n);
              } else if ("oneof" == n.kind) {
                s = n.findField(a.case) ? {
                  case: a.case,
                  value: i(a.value)
                } : {
                  case: void 0
                };
              } else s = i(a);
              t[n.localName] = s;
            }
            for (const n of a.runtime.bin.listUnknownFields(e)) a.runtime.bin.onUnknownField(t, n.no, n.wireType, n.data);
            return n;
          }
        };
      };
    },
    6625(e, a) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.protoBase64 = void 0;
      let n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
        t = [];
      for (let e = 0; e < n.length; e++) t[n[e].charCodeAt(0)] = e;
      t["-".charCodeAt(0)] = n.indexOf("+"), t["_".charCodeAt(0)] = n.indexOf("/"), a.protoBase64 = {
        dec(e) {
          let a = 3 * e.length / 4;
          "=" == e[e.length - 2] ? a -= 2 : "=" == e[e.length - 1] && (a -= 1);
          let n,
            s = new Uint8Array(a),
            o = 0,
            r = 0,
            i = 0;
          for (let a = 0; a < e.length; a++) {
            if (n = t[e.charCodeAt(a)], void 0 === n) switch (e[a]) {
              case "=":
                r = 0;
              case "\n":
              case "\r":
              case "\t":
              case " ":
                continue;
              default:
                throw Error("invalid base64 string.");
            }
            switch (r) {
              case 0:
                i = n, r = 1;
                break;
              case 1:
                s[o++] = i << 2 | (48 & n) >> 4, i = n, r = 2;
                break;
              case 2:
                s[o++] = (15 & i) << 4 | (60 & n) >> 2, i = n, r = 3;
                break;
              case 3:
                s[o++] = (3 & i) << 6 | n, r = 0;
            }
          }
          if (1 == r) throw Error("invalid base64 string.");
          return s.subarray(0, o);
        },
        enc(e) {
          let a,
            t = "",
            s = 0,
            o = 0;
          for (let r = 0; r < e.length; r++) switch (a = e[r], s) {
            case 0:
              t += n[a >> 2], o = (3 & a) << 4, s = 1;
              break;
            case 1:
              t += n[o | a >> 4], o = (15 & a) << 2, s = 2;
              break;
            case 2:
              t += n[o | a >> 6], t += n[63 & a], s = 0;
          }
          return s && (t += n[o], t += "=", 1 == s && (t += "=")), t;
        }
      };
    },
    5867(e, a, n) {
      "use strict";

      var t = this && this.__asyncValues || function (e) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var a,
            n = e[Symbol.asyncIterator];
          return n ? n.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), a = {}, t("next"), t("throw"), t("return"), a[Symbol.asyncIterator] = function () {
            return this;
          }, a);
          function t(n) {
            a[n] = e[n] && function (a) {
              return new Promise((function (t, s) {
                (function (e, a, n, t) {
                  Promise.resolve(t).then((function (a) {
                    e({
                      value: a,
                      done: n
                    });
                  }), a);
                })(t, s, (a = e[n](a)).done, a.value);
              }));
            };
          }
        },
        s = this && this.__await || function (e) {
          return this instanceof s ? (this.v = e, this) : new s(e);
        },
        o = this && this.__asyncGenerator || function (e, a, n) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var t,
            o = n.apply(e, a || []),
            r = [];
          return t = {}, i("next"), i("throw"), i("return", (function (e) {
            return function (a) {
              return Promise.resolve(a).then(e, l);
            };
          })), t[Symbol.asyncIterator] = function () {
            return this;
          }, t;
          function i(e, a) {
            o[e] && (t[e] = function (a) {
              return new Promise((function (n, t) {
                r.push([e, a, n, t]) > 1 || m(e, a);
              }));
            }, a && (t[e] = a(t[e])));
          }
          function m(e, a) {
            try {
              (n = o[e](a)).value instanceof s ? Promise.resolve(n.value.v).then(d, l) : p(r[0][2], n);
            } catch (e) {
              p(r[0][3], e);
            }
            var n;
          }
          function d(e) {
            m("next", e);
          }
          function l(e) {
            m("throw", e);
          }
          function p(e, a) {
            e(a), r.shift(), r.length && m(r[0][0], r[0][1]);
          }
        };
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.protoDelimited = void 0;
      const r = n(4526);
      a.protoDelimited = {
        enc(e, a) {
          const n = e.getType().runtime.bin.makeWriteOptions(a);
          return n.writerFactory().bytes(e.toBinary(n)).finish();
        },
        dec(e, a, n) {
          const t = e.runtime.bin.makeReadOptions(n);
          return e.fromBinary(t.readerFactory(a).bytes(), t);
        },
        decStream(e, n) {
          return o(this, arguments, (function* () {
            var o, r, i, m;
            function d(e, a) {
              const n = new Uint8Array(e.byteLength + a.byteLength);
              return n.set(e), n.set(a, e.length), n;
            }
            let l = new Uint8Array(0);
            try {
              for (var p, c = !0, u = t(n); !(o = (p = yield s(u.next())).done); c = !0) {
                m = p.value, c = !1;
                for (l = d(l, m);;) {
                  const n = a.protoDelimited.peekSize(l);
                  if (n.eof) break;
                  if (n.offset + n.size > l.byteLength) break;
                  yield yield s(a.protoDelimited.dec(e, l)), l = l.subarray(n.offset + n.size);
                }
              }
            } catch (e) {
              r = {
                error: e
              };
            } finally {
              try {
                c || o || !(i = u.return) || (yield s(i.call(u)));
              } finally {
                if (r) throw r.error;
              }
            }
            if (l.byteLength > 0) throw new Error("incomplete data");
          }));
        },
        peekSize(e) {
          const a = {
            eof: !0,
            size: null,
            offset: null
          };
          for (let n = 0; n < 10; n++) {
            if (n > e.byteLength) return a;
            if (!(128 & e[n])) {
              const n = new r.BinaryReader(e);
              let t;
              try {
                t = n.uint32();
              } catch (e) {
                if (e instanceof RangeError) return a;
                throw e;
              }
              return {
                eof: !1,
                size: t,
                offset: n.pos
              };
            }
          }
          throw new Error("invalid varint");
        }
      };
    },
    1067(e, a) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.protoDouble = void 0, a.protoDouble = {
        NaN: Number.NaN,
        POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
        NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
      };
    },
    7727(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.protoInt64 = void 0;
      const t = n(3401),
        s = n(5629);
      a.protoInt64 = function () {
        const e = new DataView(new ArrayBuffer(8));
        if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
          const a = BigInt("-9223372036854775808"),
            n = BigInt("9223372036854775807"),
            t = BigInt("0"),
            s = BigInt("18446744073709551615");
          return {
            zero: BigInt(0),
            supported: !0,
            parse(e) {
              const t = "bigint" == typeof e ? e : BigInt(e);
              if (t > n || t < a) throw new Error(`int64 invalid: ${e}`);
              return t;
            },
            uParse(e) {
              const a = "bigint" == typeof e ? e : BigInt(e);
              if (a > s || a < t) throw new Error(`uint64 invalid: ${e}`);
              return a;
            },
            enc(a) {
              return e.setBigInt64(0, this.parse(a), !0), {
                lo: e.getInt32(0, !0),
                hi: e.getInt32(4, !0)
              };
            },
            uEnc(a) {
              return e.setBigInt64(0, this.uParse(a), !0), {
                lo: e.getInt32(0, !0),
                hi: e.getInt32(4, !0)
              };
            },
            dec: (a, n) => (e.setInt32(0, a, !0), e.setInt32(4, n, !0), e.getBigInt64(0, !0)),
            uDec: (a, n) => (e.setInt32(0, a, !0), e.setInt32(4, n, !0), e.getBigUint64(0, !0))
          };
        }
        const a = e => (0, t.assert)(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
          n = e => (0, t.assert)(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
        return {
          zero: "0",
          supported: !1,
          parse: e => ("string" != typeof e && (e = e.toString()), a(e), e),
          uParse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
          enc: e => ("string" != typeof e && (e = e.toString()), a(e), (0, s.int64FromString)(e)),
          uEnc: e => ("string" != typeof e && (e = e.toString()), n(e), (0, s.int64FromString)(e)),
          dec: (e, a) => (0, s.int64ToString)(e, a),
          uDec: (e, a) => (0, s.uInt64ToString)(e, a)
        };
      }();
    },
    1099(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.proto2 = void 0;
      const t = n(8008),
        s = n(4708),
        o = n(4893);
      a.proto2 = (0, t.makeProtoRuntime)("proto2", e => new s.InternalFieldList(e, e => (0, o.normalizeFieldInfos)(e, !1)), e => {
        for (const a of e.getType().fields.byMember()) {
          const n = a.localName,
            t = e;
          if (a.repeated) t[n] = [];else switch (a.kind) {
            case "oneof":
              t[n] = {
                case: void 0
              };
              break;
            case "map":
              t[n] = {};
          }
        }
      });
    },
    4100(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.proto3 = void 0;
      const t = n(8008),
        s = n(4708),
        o = n(4498),
        r = n(4893);
      a.proto3 = (0, t.makeProtoRuntime)("proto3", e => new s.InternalFieldList(e, e => (0, r.normalizeFieldInfos)(e, !0)), e => {
        for (const a of e.getType().fields.byMember()) {
          if (a.opt) continue;
          const n = a.localName,
            t = e;
          if (a.repeated) t[n] = [];else switch (a.kind) {
            case "oneof":
              t[n] = {
                case: void 0
              };
              break;
            case "enum":
              t[n] = 0;
              break;
            case "map":
              t[n] = {};
              break;
            case "scalar":
              t[n] = (0, o.scalarZeroValue)(a.T, a.L);
          }
        }
      });
    },
    4411(e, a) {
      "use strict";

      var n, t;
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.LongType = a.ScalarType = void 0, function (e) {
        e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
      }(n || (a.ScalarType = n = {})), function (e) {
        e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING";
      }(t || (a.LongType = t = {}));
    },
    1773(e, a) {
      "use strict";

      var n, t;
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.MethodIdempotency = a.MethodKind = void 0, function (e) {
        e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming";
      }(n || (a.MethodKind = n = {})), function (e) {
        e[e.NoSideEffects = 1] = "NoSideEffects", e[e.Idempotent = 2] = "Idempotent";
      }(t || (a.MethodIdempotency = t = {}));
    },
    4825(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.toPlainMessage = void 0;
      const t = n(3457);
      function s(e) {
        if (!(0, t.isMessage)(e)) return e;
        const a = e.getType(),
          n = {};
        for (const t of a.fields.byMember()) {
          const a = e[t.localName];
          let s;
          if (t.repeated) s = a.map(e => o(e));else if ("map" == t.kind) {
            s = {};
            for (const [e, n] of Object.entries(a)) s[e] = o(n);
          } else if ("oneof" == t.kind) {
            s = t.findField(a.case) ? {
              case: a.case,
              value: o(a.value)
            } : {
              case: void 0
            };
          } else s = o(a);
          n[t.localName] = s;
        }
        return n;
      }
      function o(e) {
        if (void 0 === e) return e;
        if ((0, t.isMessage)(e)) return s(e);
        if (e instanceof Uint8Array) {
          const a = new Uint8Array(e.byteLength);
          return a.set(e), a;
        }
        return e;
      }
      a.toPlainMessage = s;
    },
    2414(e, a, n) {
      let t = n(6982),
        {
          urlAlphabet: s
        } = n(7182);
      let o,
        r,
        i = e => {
          if (e < 0 || e > 1024) throw new RangeError("Wrong ID size");
          !o || o.length < e ? (o = Buffer.allocUnsafe(128 * e), t.randomFillSync(o), r = 0) : r + e > o.length && (t.randomFillSync(o), r = 0), r += e;
        },
        m = e => (i(e |= 0), o.subarray(r - e, r)),
        d = (e, a, n) => {
          let t = (2 << 31 - Math.clz32(e.length - 1 | 1)) - 1,
            s = Math.ceil(1.6 * t * a / e.length);
          return (o = a) => {
            if (o <= 0) return "";
            let r = "";
            for (;;) {
              let a = n(s),
                i = s;
              for (; i--;) if (r += e[a[i] & t] || "", r.length === o) return r;
            }
          };
        };
      e.exports = {
        nanoid: (e = 21) => {
          i(e |= 0);
          let a = "";
          for (let n = r - e; n < r; n++) a += s[63 & o[n]];
          return a;
        },
        customAlphabet: (e, a = 21) => d(e, a, m),
        customRandom: d,
        urlAlphabet: s,
        random: m
      };
    },
    7182(e) {
      e.exports = {
        urlAlphabet: "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"
      };
    },
    9864(e, a, n) {
      "use strict";

      n.d(a, {
        isexe: () => _,
        sync: () => g
      });
      var t = {};
      n.r(t), n.d(t, {
        isexe: () => i,
        sync: () => m
      });
      var s = {};
      n.r(s), n.d(s, {
        isexe: () => p,
        sync: () => c
      });
      var o = n(9896),
        r = n(1943);
      const i = async (e, a = {}) => {
          const {
            ignoreErrors: n = !1
          } = a;
          try {
            return d(await (0, r.stat)(e), a);
          } catch (e) {
            const a = e;
            if (n || "EACCES" === a.code) return !1;
            throw a;
          }
        },
        m = (e, a = {}) => {
          const {
            ignoreErrors: n = !1
          } = a;
          try {
            return d((0, o.statSync)(e), a);
          } catch (e) {
            const a = e;
            if (n || "EACCES" === a.code) return !1;
            throw a;
          }
        },
        d = (e, a) => e.isFile() && l(e, a),
        l = (e, a) => {
          const n = a.uid ?? process.getuid?.(),
            t = a.groups ?? process.getgroups?.() ?? [],
            s = a.gid ?? process.getgid?.() ?? t[0];
          if (void 0 === n || void 0 === s) throw new Error("cannot get uid or gid");
          const o = new Set([s, ...t]),
            r = e.mode,
            i = e.uid,
            m = e.gid,
            d = parseInt("100", 8),
            l = parseInt("010", 8),
            p = d | l;
          return !!(r & parseInt("001", 8) || r & l && o.has(m) || r & d && i === n || r & p && 0 === n);
        },
        p = async (e, a = {}) => {
          const {
            ignoreErrors: n = !1
          } = a;
          try {
            return u(await (0, r.stat)(e), e, a);
          } catch (e) {
            const a = e;
            if (n || "EACCES" === a.code) return !1;
            throw a;
          }
        },
        c = (e, a = {}) => {
          const {
            ignoreErrors: n = !1
          } = a;
          try {
            return u((0, o.statSync)(e), e, a);
          } catch (e) {
            const a = e;
            if (n || "EACCES" === a.code) return !1;
            throw a;
          }
        },
        u = (e, a, n) => e.isFile() && ((e, a) => {
          const {
              pathExt: n = process.env.PATHEXT || ""
            } = a,
            t = n.split(";");
          if (-1 !== t.indexOf("")) return !0;
          for (let a = 0; a < t.length; a++) {
            const n = t[a].toLowerCase(),
              s = e.substring(e.length - n.length).toLowerCase();
            if (n && s === n) return !0;
          }
          return !1;
        })(a, n),
        T = "win32" === (process.env._ISEXE_TEST_PLATFORM_ || process.platform) ? s : t,
        _ = T.isexe,
        g = T.sync;
    }