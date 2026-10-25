482(e, a, n) {
      a.parseTextFormatScalarValue = a.parseTextFormatEnumValue = void 0;
      const s = n(3401),
        o = n(7727),
        r = n(4411);
      a.parseTextFormatEnumValue = function (e, a) {
        const n = e.values.find(e => e.name === a);
        return (0, s.assert)(n, `cannot parse ${e.name} default value: ${a}`), n.number;
      }, a.parseTextFormatScalarValue = function (e, a) {
        switch (e) {
          case r.ScalarType.STRING:
            return a;
          case r.ScalarType.BYTES:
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
                          s = n.take(2);
                        if (!1 === s) return !1;
                        const o = parseInt(e + s, 8);
                        if (isNaN(o)) return !1;
                        a.push(o);
                        break;
                      }
                    case "x":
                      {
                        const e = n.c,
                          s = n.take(2);
                        if (!1 === s) return !1;
                        const o = parseInt(e + s, 16);
                        if (isNaN(o)) return !1;
                        a.push(o);
                        break;
                      }
                    case "u":
                      {
                        const e = n.c,
                          s = n.take(4);
                        if (!1 === s) return !1;
                        const o = parseInt(e + s, 16);
                        if (isNaN(o)) return !1;
                        const r = new Uint8Array(4);
                        new DataView(r.buffer).setInt32(0, o, !0), a.push(r[0], r[1], r[2], r[3]);
                        break;
                      }
                    case "U":
                      {
                        const e = n.c,
                          s = n.take(8);
                        if (!1 === s) return !1;
                        const r = o.protoInt64.uEnc(e + s),
                          t = new Uint8Array(8),
                          i = new DataView(t.buffer);
                        i.setInt32(0, r.lo, !0), i.setInt32(4, r.hi, !0), a.push(t[0], t[1], t[2], t[3], t[4], t[5], t[6], t[7]);
                        break;
                      }
                  }
                } else a.push(n.c.charCodeAt(0));
                return new Uint8Array(a);
              }(a);
              if (!1 === n) throw new Error(`cannot parse ${r.ScalarType[e]} default value: ${a}`);
              return n;
            }
          case r.ScalarType.INT64:
          case r.ScalarType.SFIXED64:
          case r.ScalarType.SINT64:
            return o.protoInt64.parse(a);
          case r.ScalarType.UINT64:
          case r.ScalarType.FIXED64:
            return o.protoInt64.uParse(a);
          case r.ScalarType.DOUBLE:
          case r.ScalarType.FLOAT:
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
          case r.ScalarType.BOOL:
            return "true" === a;
          case r.ScalarType.INT32:
          case r.ScalarType.UINT32:
          case r.ScalarType.SINT32:
          case r.ScalarType.FIXED32:
          case r.ScalarType.SFIXED32:
            return parseInt(a, 10);
        }
      };
    },
    9673(e, a, n) {
      a.makeUtilCommon = void 0;
      const s = n(3586),
        o = n(4498),
        r = n(4411),
        t = n(3457);
      function i(e) {
        if (void 0 === e) return e;
        if ((0, t.isMessage)(e)) return e.clone();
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
          setEnumType: s.setEnumType,
          initPartial(e, a) {
            if (void 0 === e) return;
            const n = a.getType();
            for (const s of n.fields.byMember()) {
              const n = s.localName,
                o = a,
                i = e;
              if (null != i[n]) switch (s.kind) {
                case "oneof":
                  const e = i[n].case;
                  if (void 0 === e) continue;
                  const a = s.findField(e);
                  let l = i[n].value;
                  a && "message" == a.kind && !(0, t.isMessage)(l, a.T) ? l = new a.T(l) : a && "scalar" === a.kind && a.T === r.ScalarType.BYTES && (l = m(l)), o[n] = {
                    case: e,
                    value: l
                  };
                  break;
                case "scalar":
                case "enum":
                  let d = i[n];
                  s.T === r.ScalarType.BYTES && (d = s.repeated ? d.map(m) : m(d)), o[n] = d;
                  break;
                case "map":
                  switch (s.V.kind) {
                    case "scalar":
                    case "enum":
                      if (s.V.T === r.ScalarType.BYTES) for (const [e, a] of Object.entries(i[n])) o[n][e] = m(a);else Object.assign(o[n], i[n]);
                      break;
                    case "message":
                      const e = s.V.T;
                      for (const a of Object.keys(i[n])) {
                        let s = i[n][a];
                        e.fieldWrapper || (s = new e(s)), o[n][a] = s;
                      }
                  }
                  break;
                case "message":
                  const c = s.T;
                  if (s.repeated) o[n] = i[n].map(e => (0, t.isMessage)(e, c) ? e : new c(e));else {
                    const e = i[n];
                    c.fieldWrapper ? "google.protobuf.BytesValue" === c.typeName ? o[n] = m(e) : o[n] = e : o[n] = (0, t.isMessage)(e, c) ? e : new c(e);
                  }
              }
            }
          },
          equals: (e, a, n) => a === n || !(!a || !n) && e.fields.byMember().every(e => {
            const s = a[e.localName],
              i = n[e.localName];
            if (e.repeated) {
              if (s.length !== i.length) return !1;
              switch (e.kind) {
                case "message":
                  return s.every((a, n) => e.T.equals(a, i[n]));
                case "scalar":
                  return s.every((a, n) => (0, o.scalarEquals)(e.T, a, i[n]));
                case "enum":
                  return s.every((e, a) => (0, o.scalarEquals)(r.ScalarType.INT32, e, i[a]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                let a = s,
                  n = i;
                return e.T.fieldWrapper && (void 0 === a || (0, t.isMessage)(a) || (a = e.T.fieldWrapper.wrapField(a)), void 0 === n || (0, t.isMessage)(n) || (n = e.T.fieldWrapper.wrapField(n))), e.T.equals(a, n);
              case "enum":
                return (0, o.scalarEquals)(r.ScalarType.INT32, s, i);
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
                    return (0, o.scalarEquals)(r.ScalarType.INT32, s.value, i.value);
                  case "scalar":
                    return (0, o.scalarEquals)(m.T, s.value, i.value);
                }
                throw new Error(`oneof cannot contain ${m.kind}`);
              case "map":
                const l = Object.keys(s).concat(Object.keys(i));
                switch (e.V.kind) {
                  case "message":
                    const a = e.V.T;
                    return l.every(e => a.equals(s[e], i[e]));
                  case "enum":
                    return l.every(e => (0, o.scalarEquals)(r.ScalarType.INT32, s[e], i[e]));
                  case "scalar":
                    const n = e.V.T;
                    return l.every(e => (0, o.scalarEquals)(n, s[e], i[e]));
                }
            }
          }),
          clone(e) {
            const a = e.getType(),
              n = new a(),
              s = n;
            for (const n of a.fields.byMember()) {
              const a = e[n.localName];
              let o;
              if (n.repeated) o = a.map(i);else if ("map" == n.kind) {
                o = s[n.localName];
                for (const [e, n] of Object.entries(a)) o[e] = i(n);
              } else if ("oneof" == n.kind) {
                o = n.findField(a.case) ? {
                  case: a.case,
                  value: i(a.value)
                } : {
                  case: void 0
                };
              } else o = i(a);
              s[n.localName] = o;
            }
            for (const n of a.runtime.bin.listUnknownFields(e)) a.runtime.bin.onUnknownField(s, n.no, n.wireType, n.data);
            return n;
          }
        };
      };
    },
    6625(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.protoBase64 = void 0;
      let n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
        s = [];
      for (let e = 0; e < n.length; e++) s[n[e].charCodeAt(0)] = e;
      s["-".charCodeAt(0)] = n.indexOf("+"), s["_".charCodeAt(0)] = n.indexOf("/"), a.protoBase64 = {
        dec(e) {
          let a = 3 * e.length / 4;
          "=" == e[e.length - 2] ? a -= 2 : "=" == e[e.length - 1] && (a -= 1);
          let n,
            o = new Uint8Array(a),
            r = 0,
            t = 0,
            i = 0;
          for (let a = 0; a < e.length; a++) {
            if (n = s[e.charCodeAt(a)], void 0 === n) switch (e[a]) {
              case "=":
                t = 0;
              case "\n":
              case "\r":
              case "\t":
              case " ":
                continue;
              default:
                throw Error("invalid base64 string.");
            }
            switch (t) {
              case 0:
                i = n, t = 1;
                break;
              case 1:
                o[r++] = i << 2 | (48 & n) >> 4, i = n, t = 2;
                break;
              case 2:
                o[r++] = (15 & i) << 4 | (60 & n) >> 2, i = n, t = 3;
                break;
              case 3:
                o[r++] = (3 & i) << 6 | n, t = 0;
            }
          }
          if (1 == t) throw Error("invalid base64 string.");
          return o.subarray(0, r);
        },
        enc(e) {
          let a,
            s = "",
            o = 0,
            r = 0;
          for (let t = 0; t < e.length; t++) switch (a = e[t], o) {
            case 0:
              s += n[a >> 2], r = (3 & a) << 4, o = 1;
              break;
            case 1:
              s += n[r | a >> 4], r = (15 & a) << 2, o = 2;
              break;
            case 2:
              s += n[r | a >> 6], s += n[63 & a], o = 0;
          }
          return o && (s += n[r], s += "=", 1 == o && (s += "=")), s;
        }
      };
    },
    5867(e, a, n) {
      var s = this && this.__asyncValues || function (e) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var a,
            n = e[Symbol.asyncIterator];
          return n ? n.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), a = {}, s("next"), s("throw"), s("return"), a[Symbol.asyncIterator] = function () {
            return this;
          }, a);
          function s(n) {
            a[n] = e[n] && function (a) {
              return new Promise((function (s, o) {
                (function (e, a, n, s) {
                  Promise.resolve(s).then((function (a) {
                    e({
                      value: a,
                      done: n
                    });
                  }), a);
                })(s, o, (a = e[n](a)).done, a.value);
              }));
            };
          }
        },
        o = this && this.__await || function (e) {
          return this instanceof o ? (this.v = e, this) : new o(e);
        },
        r = this && this.__asyncGenerator || function (e, a, n) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var s,
            r = n.apply(e, a || []),
            t = [];
          return s = {}, i("next"), i("throw"), i("return", (function (e) {
            return function (a) {
              return Promise.resolve(a).then(e, d);
            };
          })), s[Symbol.asyncIterator] = function () {
            return this;
          }, s;
          function i(e, a) {
            r[e] && (s[e] = function (a) {
              return new Promise((function (n, s) {
                t.push([e, a, n, s]) > 1 || m(e, a);
              }));
            }, a && (s[e] = a(s[e])));
          }
          function m(e, a) {
            try {
              (n = r[e](a)).value instanceof o ? Promise.resolve(n.value.v).then(l, d) : c(t[0][2], n);
            } catch (e) {
              c(t[0][3], e);
            }
            var n;
          }
          function l(e) {
            m("next", e);
          }
          function d(e) {
            m("throw", e);
          }
          function c(e, a) {
            e(a), t.shift(), t.length && m(t[0][0], t[0][1]);
          }
        };
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.protoDelimited = void 0;
      const t = n(4526);
      a.protoDelimited = {
        enc(e, a) {
          const n = e.getType().runtime.bin.makeWriteOptions(a);
          return n.writerFactory().bytes(e.toBinary(n)).finish();
        },
        dec(e, a, n) {
          const s = e.runtime.bin.makeReadOptions(n);
          return e.fromBinary(s.readerFactory(a).bytes(), s);
        },
        decStream(e, n) {
          return r(this, arguments, (function* () {
            var r, t, i, m;
            function l(e, a) {
              const n = new Uint8Array(e.byteLength + a.byteLength);
              return n.set(e), n.set(a, e.length), n;
            }
            let d = new Uint8Array(0);
            try {
              for (var c, T = !0, p = s(n); !(r = (c = yield o(p.next())).done); T = !0) {
                m = c.value, T = !1;
                for (d = l(d, m);;) {
                  const n = a.protoDelimited.peekSize(d);
                  if (n.eof) break;
                  if (n.offset + n.size > d.byteLength) break;
                  yield yield o(a.protoDelimited.dec(e, d)), d = d.subarray(n.offset + n.size);
                }
              }
            } catch (e) {
              t = {
                error: e
              };
            } finally {
              try {
                T || r || !(i = p.return) || (yield o(i.call(p)));
              } finally {
                if (t) throw t.error;
              }
            }
            if (d.byteLength > 0) throw new Error("incomplete data");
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
              const n = new t.BinaryReader(e);
              let s;
              try {
                s = n.uint32();
              } catch (e) {
                if (e instanceof RangeError) return a;
                throw e;
              }
              return {
                eof: !1,
                size: s,
                offset: n.pos
              };
            }
          }
          throw new Error("invalid varint");
        }
      };
    },
    1067(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.protoDouble = void 0, a.protoDouble = {
        NaN: Number.NaN,
        POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
        NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
      };
    },
    7727(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.protoInt64 = void 0;
      const s = n(3401),
        o = n(5629);
      a.protoInt64 = function () {
        const e = new DataView(new ArrayBuffer(8));
        if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
          const a = BigInt("-9223372036854775808"),
            n = BigInt("9223372036854775807"),
            s = BigInt("0"),
            o = BigInt("18446744073709551615");
          return {
            zero: BigInt(0),
            supported: !0,
            parse(e) {
              const s = "bigint" == typeof e ? e : BigInt(e);
              if (s > n || s < a) throw new Error(`int64 invalid: ${e}`);
              return s;
            },
            uParse(e) {
              const a = "bigint" == typeof e ? e : BigInt(e);
              if (a > o || a < s) throw new Error(`uint64 invalid: ${e}`);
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
        const a = e => (0, s.assert)(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
          n = e => (0, s.assert)(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
        return {
          zero: "0",
          supported: !1,
          parse: e => ("string" != typeof e && (e = e.toString()), a(e), e),
          uParse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
          enc: e => ("string" != typeof e && (e = e.toString()), a(e), (0, o.int64FromString)(e)),
          uEnc: e => ("string" != typeof e && (e = e.toString()), n(e), (0, o.int64FromString)(e)),
          dec: (e, a) => (0, o.int64ToString)(e, a),
          uDec: (e, a) => (0, o.uInt64ToString)(e, a)
        };
      }();
    },
    1099(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.proto2 = void 0;
      const s = n(8008),
        o = n(4708),
        r = n(4893);
      a.proto2 = (0, s.makeProtoRuntime)("proto2", e => new o.InternalFieldList(e, e => (0, r.normalizeFieldInfos)(e, !1)), e => {
        for (const a of e.getType().fields.byMember()) {
          const n = a.localName,
            s = e;
          if (a.repeated) s[n] = [];else switch (a.kind) {
            case "oneof":
              s[n] = {
                case: void 0
              };
              break;
            case "map":
              s[n] = {};
          }
        }
      });
    },
    4100(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.proto3 = void 0;
      const s = n(8008),
        o = n(4708),
        r = n(4498),
        t = n(4893);
      a.proto3 = (0, s.makeProtoRuntime)("proto3", e => new o.InternalFieldList(e, e => (0, t.normalizeFieldInfos)(e, !0)), e => {
        for (const a of e.getType().fields.byMember()) {
          if (a.opt) continue;
          const n = a.localName,
            s = e;
          if (a.repeated) s[n] = [];else switch (a.kind) {
            case "oneof":
              s[n] = {
                case: void 0
              };
              break;
            case "enum":
              s[n] = 0;
              break;
            case "map":
              s[n] = {};
              break;
            case "scalar":
              s[n] = (0, r.scalarZeroValue)(a.T, a.L);
          }
        }
      });
    },
    4411(e, a) {
      var n, s;
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.LongType = a.ScalarType = void 0, function (e) {
        e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
      }(n || (a.ScalarType = n = {})), function (e) {
        e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING";
      }(s || (a.LongType = s = {}));
    },
    1773(e, a) {
      var n, s;
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.MethodIdempotency = a.MethodKind = void 0, function (e) {
        e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming";
      }(n || (a.MethodKind = n = {})), function (e) {
        e[e.NoSideEffects = 1] = "NoSideEffects", e[e.Idempotent = 2] = "Idempotent";
      }(s || (a.MethodIdempotency = s = {}));
    },
    4825(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.toPlainMessage = void 0;
      const s = n(3457);
      function o(e) {
        if (!(0, s.isMessage)(e)) return e;
        const a = e.getType(),
          n = {};
        for (const s of a.fields.byMember()) {
          const a = e[s.localName];
          let o;
          if (s.repeated) o = a.map(e => r(e));else if ("map" == s.kind) {
            o = {};
            for (const [e, n] of Object.entries(a)) o[e] = r(n);
          } else if ("oneof" == s.kind) {
            o = s.findField(a.case) ? {
              case: a.case,
              value: r(a.value)
            } : {
              case: void 0
            };
          } else o = r(a);
          n[s.localName] = o;
        }
        return n;
      }
      function r(e) {
        if (void 0 === e) return e;
        if ((0, s.isMessage)(e)) return o(e);
        if (e instanceof Uint8Array) {
          const a = new Uint8Array(e.byteLength);
          return a.set(e), a;
        }
        return e;
      }
      a.toPlainMessage = o;
    }