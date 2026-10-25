482(e, n, a) {
      n.parseTextFormatScalarValue = n.parseTextFormatEnumValue = void 0;
      const s = a(3401),
        o = a(7727),
        t = a(4411);
      n.parseTextFormatEnumValue = function (e, n) {
        const a = e.values.find(e => e.name === n);
        return (0, s.assert)(a, `cannot parse ${e.name} default value: ${n}`), a.number;
      }, n.parseTextFormatScalarValue = function (e, n) {
        switch (e) {
          case t.ScalarType.STRING:
            return n;
          case t.ScalarType.BYTES:
            {
              const a = function (e) {
                const n = [],
                  a = {
                    tail: e,
                    c: "",
                    next() {
                      return 0 != this.tail.length && (this.c = this.tail[0], this.tail = this.tail.substring(1), !0);
                    },
                    take(e) {
                      if (this.tail.length >= e) {
                        const n = this.tail.substring(0, e);
                        return this.tail = this.tail.substring(e), n;
                      }
                      return !1;
                    }
                  };
                for (; a.next();) if ("\\" === a.c) {
                  if (a.next()) switch (a.c) {
                    case "\\":
                      n.push(a.c.charCodeAt(0));
                      break;
                    case "b":
                      n.push(8);
                      break;
                    case "f":
                      n.push(12);
                      break;
                    case "n":
                      n.push(10);
                      break;
                    case "r":
                      n.push(13);
                      break;
                    case "t":
                      n.push(9);
                      break;
                    case "v":
                      n.push(11);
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
                        const e = a.c,
                          s = a.take(2);
                        if (!1 === s) return !1;
                        const o = parseInt(e + s, 8);
                        if (isNaN(o)) return !1;
                        n.push(o);
                        break;
                      }
                    case "x":
                      {
                        const e = a.c,
                          s = a.take(2);
                        if (!1 === s) return !1;
                        const o = parseInt(e + s, 16);
                        if (isNaN(o)) return !1;
                        n.push(o);
                        break;
                      }
                    case "u":
                      {
                        const e = a.c,
                          s = a.take(4);
                        if (!1 === s) return !1;
                        const o = parseInt(e + s, 16);
                        if (isNaN(o)) return !1;
                        const t = new Uint8Array(4);
                        new DataView(t.buffer).setInt32(0, o, !0), n.push(t[0], t[1], t[2], t[3]);
                        break;
                      }
                    case "U":
                      {
                        const e = a.c,
                          s = a.take(8);
                        if (!1 === s) return !1;
                        const t = o.protoInt64.uEnc(e + s),
                          r = new Uint8Array(8),
                          i = new DataView(r.buffer);
                        i.setInt32(0, t.lo, !0), i.setInt32(4, t.hi, !0), n.push(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7]);
                        break;
                      }
                  }
                } else n.push(a.c.charCodeAt(0));
                return new Uint8Array(n);
              }(n);
              if (!1 === a) throw new Error(`cannot parse ${t.ScalarType[e]} default value: ${n}`);
              return a;
            }
          case t.ScalarType.INT64:
          case t.ScalarType.SFIXED64:
          case t.ScalarType.SINT64:
            return o.protoInt64.parse(n);
          case t.ScalarType.UINT64:
          case t.ScalarType.FIXED64:
            return o.protoInt64.uParse(n);
          case t.ScalarType.DOUBLE:
          case t.ScalarType.FLOAT:
            switch (n) {
              case "inf":
                return Number.POSITIVE_INFINITY;
              case "-inf":
                return Number.NEGATIVE_INFINITY;
              case "nan":
                return Number.NaN;
              default:
                return parseFloat(n);
            }
          case t.ScalarType.BOOL:
            return "true" === n;
          case t.ScalarType.INT32:
          case t.ScalarType.UINT32:
          case t.ScalarType.SINT32:
          case t.ScalarType.FIXED32:
          case t.ScalarType.SFIXED32:
            return parseInt(n, 10);
        }
      };
    },
    9673(e, n, a) {
      n.makeUtilCommon = void 0;
      const s = a(3586),
        o = a(4498),
        t = a(4411),
        r = a(3457);
      function i(e) {
        if (void 0 === e) return e;
        if ((0, r.isMessage)(e)) return e.clone();
        if (e instanceof Uint8Array) {
          const n = new Uint8Array(e.byteLength);
          return n.set(e), n;
        }
        return e;
      }
      function m(e) {
        return e instanceof Uint8Array ? e : new Uint8Array(e);
      }
      n.makeUtilCommon = function () {
        return {
          setEnumType: s.setEnumType,
          initPartial(e, n) {
            if (void 0 === e) return;
            const a = n.getType();
            for (const s of a.fields.byMember()) {
              const a = s.localName,
                o = n,
                i = e;
              if (null != i[a]) switch (s.kind) {
                case "oneof":
                  const e = i[a].case;
                  if (void 0 === e) continue;
                  const n = s.findField(e);
                  let l = i[a].value;
                  n && "message" == n.kind && !(0, r.isMessage)(l, n.T) ? l = new n.T(l) : n && "scalar" === n.kind && n.T === t.ScalarType.BYTES && (l = m(l)), o[a] = {
                    case: e,
                    value: l
                  };
                  break;
                case "scalar":
                case "enum":
                  let d = i[a];
                  s.T === t.ScalarType.BYTES && (d = s.repeated ? d.map(m) : m(d)), o[a] = d;
                  break;
                case "map":
                  switch (s.V.kind) {
                    case "scalar":
                    case "enum":
                      if (s.V.T === t.ScalarType.BYTES) for (const [e, n] of Object.entries(i[a])) o[a][e] = m(n);else Object.assign(o[a], i[a]);
                      break;
                    case "message":
                      const e = s.V.T;
                      for (const n of Object.keys(i[a])) {
                        let s = i[a][n];
                        e.fieldWrapper || (s = new e(s)), o[a][n] = s;
                      }
                  }
                  break;
                case "message":
                  const c = s.T;
                  if (s.repeated) o[a] = i[a].map(e => (0, r.isMessage)(e, c) ? e : new c(e));else {
                    const e = i[a];
                    c.fieldWrapper ? "google.protobuf.BytesValue" === c.typeName ? o[a] = m(e) : o[a] = e : o[a] = (0, r.isMessage)(e, c) ? e : new c(e);
                  }
              }
            }
          },
          equals: (e, n, a) => n === a || !(!n || !a) && e.fields.byMember().every(e => {
            const s = n[e.localName],
              i = a[e.localName];
            if (e.repeated) {
              if (s.length !== i.length) return !1;
              switch (e.kind) {
                case "message":
                  return s.every((n, a) => e.T.equals(n, i[a]));
                case "scalar":
                  return s.every((n, a) => (0, o.scalarEquals)(e.T, n, i[a]));
                case "enum":
                  return s.every((e, n) => (0, o.scalarEquals)(t.ScalarType.INT32, e, i[n]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                let n = s,
                  a = i;
                return e.T.fieldWrapper && (void 0 === n || (0, r.isMessage)(n) || (n = e.T.fieldWrapper.wrapField(n)), void 0 === a || (0, r.isMessage)(a) || (a = e.T.fieldWrapper.wrapField(a))), e.T.equals(n, a);
              case "enum":
                return (0, o.scalarEquals)(t.ScalarType.INT32, s, i);
              case "scalar":
                return (0, o.scalarEquals)(e.T, s, i);
              case "oneof":
                if (s.case !== i.case) return !1;
                const m = e.findField(s.case);
                if (void 0 === m) return !0;
                switch (m.kind) {
                  case "message":
                    return m.T.equals(s.value, i.value);
                  case "enum":
                    return (0, o.scalarEquals)(t.ScalarType.INT32, s.value, i.value);
                  case "scalar":
                    return (0, o.scalarEquals)(m.T, s.value, i.value);
                }
                throw new Error(`oneof cannot contain ${m.kind}`);
              case "map":
                const l = Object.keys(s).concat(Object.keys(i));
                switch (e.V.kind) {
                  case "message":
                    const n = e.V.T;
                    return l.every(e => n.equals(s[e], i[e]));
                  case "enum":
                    return l.every(e => (0, o.scalarEquals)(t.ScalarType.INT32, s[e], i[e]));
                  case "scalar":
                    const a = e.V.T;
                    return l.every(e => (0, o.scalarEquals)(a, s[e], i[e]));
                }
            }
          }),
          clone(e) {
            const n = e.getType(),
              a = new n(),
              s = a;
            for (const a of n.fields.byMember()) {
              const n = e[a.localName];
              let o;
              if (a.repeated) o = n.map(i);else if ("map" == a.kind) {
                o = s[a.localName];
                for (const [e, a] of Object.entries(n)) o[e] = i(a);
              } else if ("oneof" == a.kind) {
                o = a.findField(n.case) ? {
                  case: n.case,
                  value: i(n.value)
                } : {
                  case: void 0
                };
              } else o = i(n);
              s[a.localName] = o;
            }
            for (const a of n.runtime.bin.listUnknownFields(e)) n.runtime.bin.onUnknownField(s, a.no, a.wireType, a.data);
            return a;
          }
        };
      };
    },
    6625(e, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.protoBase64 = void 0;
      let a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
        s = [];
      for (let e = 0; e < a.length; e++) s[a[e].charCodeAt(0)] = e;
      s["-".charCodeAt(0)] = a.indexOf("+"), s["_".charCodeAt(0)] = a.indexOf("/"), n.protoBase64 = {
        dec(e) {
          let n = 3 * e.length / 4;
          "=" == e[e.length - 2] ? n -= 2 : "=" == e[e.length - 1] && (n -= 1);
          let a,
            o = new Uint8Array(n),
            t = 0,
            r = 0,
            i = 0;
          for (let n = 0; n < e.length; n++) {
            if (a = s[e.charCodeAt(n)], void 0 === a) switch (e[n]) {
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
                i = a, r = 1;
                break;
              case 1:
                o[t++] = i << 2 | (48 & a) >> 4, i = a, r = 2;
                break;
              case 2:
                o[t++] = (15 & i) << 4 | (60 & a) >> 2, i = a, r = 3;
                break;
              case 3:
                o[t++] = (3 & i) << 6 | a, r = 0;
            }
          }
          if (1 == r) throw Error("invalid base64 string.");
          return o.subarray(0, t);
        },
        enc(e) {
          let n,
            s = "",
            o = 0,
            t = 0;
          for (let r = 0; r < e.length; r++) switch (n = e[r], o) {
            case 0:
              s += a[n >> 2], t = (3 & n) << 4, o = 1;
              break;
            case 1:
              s += a[t | n >> 4], t = (15 & n) << 2, o = 2;
              break;
            case 2:
              s += a[t | n >> 6], s += a[63 & n], o = 0;
          }
          return o && (s += a[t], s += "=", 1 == o && (s += "=")), s;
        }
      };
    },
    5867(e, n, a) {
      var s = this && this.__asyncValues || function (e) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var n,
            a = e[Symbol.asyncIterator];
          return a ? a.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), n = {}, s("next"), s("throw"), s("return"), n[Symbol.asyncIterator] = function () {
            return this;
          }, n);
          function s(a) {
            n[a] = e[a] && function (n) {
              return new Promise((function (s, o) {
                (function (e, n, a, s) {
                  Promise.resolve(s).then((function (n) {
                    e({
                      value: n,
                      done: a
                    });
                  }), n);
                })(s, o, (n = e[a](n)).done, n.value);
              }));
            };
          }
        },
        o = this && this.__await || function (e) {
          return this instanceof o ? (this.v = e, this) : new o(e);
        },
        t = this && this.__asyncGenerator || function (e, n, a) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var s,
            t = a.apply(e, n || []),
            r = [];
          return s = {}, i("next"), i("throw"), i("return", (function (e) {
            return function (n) {
              return Promise.resolve(n).then(e, d);
            };
          })), s[Symbol.asyncIterator] = function () {
            return this;
          }, s;
          function i(e, n) {
            t[e] && (s[e] = function (n) {
              return new Promise((function (a, s) {
                r.push([e, n, a, s]) > 1 || m(e, n);
              }));
            }, n && (s[e] = n(s[e])));
          }
          function m(e, n) {
            try {
              (a = t[e](n)).value instanceof o ? Promise.resolve(a.value.v).then(l, d) : c(r[0][2], a);
            } catch (e) {
              c(r[0][3], e);
            }
            var a;
          }
          function l(e) {
            m("next", e);
          }
          function d(e) {
            m("throw", e);
          }
          function c(e, n) {
            e(n), r.shift(), r.length && m(r[0][0], r[0][1]);
          }
        };
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.protoDelimited = void 0;
      const r = a(4526);
      n.protoDelimited = {
        enc(e, n) {
          const a = e.getType().runtime.bin.makeWriteOptions(n);
          return a.writerFactory().bytes(e.toBinary(a)).finish();
        },
        dec(e, n, a) {
          const s = e.runtime.bin.makeReadOptions(a);
          return e.fromBinary(s.readerFactory(n).bytes(), s);
        },
        decStream(e, a) {
          return t(this, arguments, (function* () {
            var t, r, i, m;
            function l(e, n) {
              const a = new Uint8Array(e.byteLength + n.byteLength);
              return a.set(e), a.set(n, e.length), a;
            }
            let d = new Uint8Array(0);
            try {
              for (var c, T = !0, p = s(a); !(t = (c = yield o(p.next())).done); T = !0) {
                m = c.value, T = !1;
                for (d = l(d, m);;) {
                  const a = n.protoDelimited.peekSize(d);
                  if (a.eof) break;
                  if (a.offset + a.size > d.byteLength) break;
                  yield yield o(n.protoDelimited.dec(e, d)), d = d.subarray(a.offset + a.size);
                }
              }
            } catch (e) {
              r = {
                error: e
              };
            } finally {
              try {
                T || t || !(i = p.return) || (yield o(i.call(p)));
              } finally {
                if (r) throw r.error;
              }
            }
            if (d.byteLength > 0) throw new Error("incomplete data");
          }));
        },
        peekSize(e) {
          const n = {
            eof: !0,
            size: null,
            offset: null
          };
          for (let a = 0; a < 10; a++) {
            if (a > e.byteLength) return n;
            if (!(128 & e[a])) {
              const a = new r.BinaryReader(e);
              let s;
              try {
                s = a.uint32();
              } catch (e) {
                if (e instanceof RangeError) return n;
                throw e;
              }
              return {
                eof: !1,
                size: s,
                offset: a.pos
              };
            }
          }
          throw new Error("invalid varint");
        }
      };
    },
    1067(e, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.protoDouble = void 0, n.protoDouble = {
        NaN: Number.NaN,
        POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
        NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
      };
    },
    7727(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.protoInt64 = void 0;
      const s = a(3401),
        o = a(5629);
      n.protoInt64 = function () {
        const e = new DataView(new ArrayBuffer(8));
        if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
          const n = BigInt("-9223372036854775808"),
            a = BigInt("9223372036854775807"),
            s = BigInt("0"),
            o = BigInt("18446744073709551615");
          return {
            zero: BigInt(0),
            supported: !0,
            parse(e) {
              const s = "bigint" == typeof e ? e : BigInt(e);
              if (s > a || s < n) throw new Error(`int64 invalid: ${e}`);
              return s;
            },
            uParse(e) {
              const n = "bigint" == typeof e ? e : BigInt(e);
              if (n > o || n < s) throw new Error(`uint64 invalid: ${e}`);
              return n;
            },
            enc(n) {
              return e.setBigInt64(0, this.parse(n), !0), {
                lo: e.getInt32(0, !0),
                hi: e.getInt32(4, !0)
              };
            },
            uEnc(n) {
              return e.setBigInt64(0, this.uParse(n), !0), {
                lo: e.getInt32(0, !0),
                hi: e.getInt32(4, !0)
              };
            },
            dec: (n, a) => (e.setInt32(0, n, !0), e.setInt32(4, a, !0), e.getBigInt64(0, !0)),
            uDec: (n, a) => (e.setInt32(0, n, !0), e.setInt32(4, a, !0), e.getBigUint64(0, !0))
          };
        }
        const n = e => (0, s.assert)(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
          a = e => (0, s.assert)(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
        return {
          zero: "0",
          supported: !1,
          parse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
          uParse: e => ("string" != typeof e && (e = e.toString()), a(e), e),
          enc: e => ("string" != typeof e && (e = e.toString()), n(e), (0, o.int64FromString)(e)),
          uEnc: e => ("string" != typeof e && (e = e.toString()), a(e), (0, o.int64FromString)(e)),
          dec: (e, n) => (0, o.int64ToString)(e, n),
          uDec: (e, n) => (0, o.uInt64ToString)(e, n)
        };
      }();
    },
    1099(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.proto2 = void 0;
      const s = a(8008),
        o = a(4708),
        t = a(4893);
      n.proto2 = (0, s.makeProtoRuntime)("proto2", e => new o.InternalFieldList(e, e => (0, t.normalizeFieldInfos)(e, !1)), e => {
        for (const n of e.getType().fields.byMember()) {
          const a = n.localName,
            s = e;
          if (n.repeated) s[a] = [];else switch (n.kind) {
            case "oneof":
              s[a] = {
                case: void 0
              };
              break;
            case "map":
              s[a] = {};
          }
        }
      });
    },
    4100(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.proto3 = void 0;
      const s = a(8008),
        o = a(4708),
        t = a(4498),
        r = a(4893);
      n.proto3 = (0, s.makeProtoRuntime)("proto3", e => new o.InternalFieldList(e, e => (0, r.normalizeFieldInfos)(e, !0)), e => {
        for (const n of e.getType().fields.byMember()) {
          if (n.opt) continue;
          const a = n.localName,
            s = e;
          if (n.repeated) s[a] = [];else switch (n.kind) {
            case "oneof":
              s[a] = {
                case: void 0
              };
              break;
            case "enum":
              s[a] = 0;
              break;
            case "map":
              s[a] = {};
              break;
            case "scalar":
              s[a] = (0, t.scalarZeroValue)(n.T, n.L);
          }
        }
      });
    },
    4411(e, n) {
      var a, s;
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.LongType = n.ScalarType = void 0, function (e) {
        e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
      }(a || (n.ScalarType = a = {})), function (e) {
        e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING";
      }(s || (n.LongType = s = {}));
    },
    1773(e, n) {
      var a, s;
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.MethodIdempotency = n.MethodKind = void 0, function (e) {
        e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming";
      }(a || (n.MethodKind = a = {})), function (e) {
        e[e.NoSideEffects = 1] = "NoSideEffects", e[e.Idempotent = 2] = "Idempotent";
      }(s || (n.MethodIdempotency = s = {}));
    },
    4825(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.toPlainMessage = void 0;
      const s = a(3457);
      function o(e) {
        if (!(0, s.isMessage)(e)) return e;
        const n = e.getType(),
          a = {};
        for (const s of n.fields.byMember()) {
          const n = e[s.localName];
          let o;
          if (s.repeated) o = n.map(e => t(e));else if ("map" == s.kind) {
            o = {};
            for (const [e, a] of Object.entries(n)) o[e] = t(a);
          } else if ("oneof" == s.kind) {
            o = s.findField(n.case) ? {
              case: n.case,
              value: t(n.value)
            } : {
              case: void 0
            };
          } else o = t(n);
          a[s.localName] = o;
        }
        return a;
      }
      function t(e) {
        if (void 0 === e) return e;
        if ((0, s.isMessage)(e)) return o(e);
        if (e instanceof Uint8Array) {
          const n = new Uint8Array(e.byteLength);
          return n.set(e), n;
        }
        return e;
      }
      n.toPlainMessage = o;
    }