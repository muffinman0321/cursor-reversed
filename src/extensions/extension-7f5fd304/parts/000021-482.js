482(e, n, t) {
      n.parseTextFormatScalarValue = n.parseTextFormatEnumValue = void 0;
      const a = t(401),
        r = t(727),
        o = t(411);
      n.parseTextFormatEnumValue = function (e, n) {
        const t = e.values.find(e => e.name === n);
        return (0, a.assert)(t, `cannot parse ${e.name} default value: ${n}`), t.number;
      }, n.parseTextFormatScalarValue = function (e, n) {
        switch (e) {
          case o.ScalarType.STRING:
            return n;
          case o.ScalarType.BYTES:
            {
              const t = function (e) {
                const n = [],
                  t = {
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
                for (; t.next();) if ("\\" === t.c) {
                  if (t.next()) switch (t.c) {
                    case "\\":
                      n.push(t.c.charCodeAt(0));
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
                        const e = t.c,
                          a = t.take(2);
                        if (!1 === a) return !1;
                        const r = parseInt(e + a, 8);
                        if (isNaN(r)) return !1;
                        n.push(r);
                        break;
                      }
                    case "x":
                      {
                        const e = t.c,
                          a = t.take(2);
                        if (!1 === a) return !1;
                        const r = parseInt(e + a, 16);
                        if (isNaN(r)) return !1;
                        n.push(r);
                        break;
                      }
                    case "u":
                      {
                        const e = t.c,
                          a = t.take(4);
                        if (!1 === a) return !1;
                        const r = parseInt(e + a, 16);
                        if (isNaN(r)) return !1;
                        const o = new Uint8Array(4);
                        new DataView(o.buffer).setInt32(0, r, !0), n.push(o[0], o[1], o[2], o[3]);
                        break;
                      }
                    case "U":
                      {
                        const e = t.c,
                          a = t.take(8);
                        if (!1 === a) return !1;
                        const o = r.protoInt64.uEnc(e + a),
                          s = new Uint8Array(8),
                          i = new DataView(s.buffer);
                        i.setInt32(0, o.lo, !0), i.setInt32(4, o.hi, !0), n.push(s[0], s[1], s[2], s[3], s[4], s[5], s[6], s[7]);
                        break;
                      }
                  }
                } else n.push(t.c.charCodeAt(0));
                return new Uint8Array(n);
              }(n);
              if (!1 === t) throw new Error(`cannot parse ${o.ScalarType[e]} default value: ${n}`);
              return t;
            }
          case o.ScalarType.INT64:
          case o.ScalarType.SFIXED64:
          case o.ScalarType.SINT64:
            return r.protoInt64.parse(n);
          case o.ScalarType.UINT64:
          case o.ScalarType.FIXED64:
            return r.protoInt64.uParse(n);
          case o.ScalarType.DOUBLE:
          case o.ScalarType.FLOAT:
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
          case o.ScalarType.BOOL:
            return "true" === n;
          case o.ScalarType.INT32:
          case o.ScalarType.UINT32:
          case o.ScalarType.SINT32:
          case o.ScalarType.FIXED32:
          case o.ScalarType.SFIXED32:
            return parseInt(n, 10);
        }
      };
    },
    673(e, n, t) {
      n.makeUtilCommon = void 0;
      const a = t(586),
        r = t(498),
        o = t(411),
        s = t(457);
      function i(e) {
        if (void 0 === e) return e;
        if ((0, s.isMessage)(e)) return e.clone();
        if (e instanceof Uint8Array) {
          const n = new Uint8Array(e.byteLength);
          return n.set(e), n;
        }
        return e;
      }
      function l(e) {
        return e instanceof Uint8Array ? e : new Uint8Array(e);
      }
      n.makeUtilCommon = function () {
        return {
          setEnumType: a.setEnumType,
          initPartial(e, n) {
            if (void 0 === e) return;
            const t = n.getType();
            for (const a of t.fields.byMember()) {
              const t = a.localName,
                r = n,
                i = e;
              if (null != i[t]) switch (a.kind) {
                case "oneof":
                  const e = i[t].case;
                  if (void 0 === e) continue;
                  const n = a.findField(e);
                  let c = i[t].value;
                  n && "message" == n.kind && !(0, s.isMessage)(c, n.T) ? c = new n.T(c) : n && "scalar" === n.kind && n.T === o.ScalarType.BYTES && (c = l(c)), r[t] = {
                    case: e,
                    value: c
                  };
                  break;
                case "scalar":
                case "enum":
                  let m = i[t];
                  a.T === o.ScalarType.BYTES && (m = a.repeated ? m.map(l) : l(m)), r[t] = m;
                  break;
                case "map":
                  switch (a.V.kind) {
                    case "scalar":
                    case "enum":
                      if (a.V.T === o.ScalarType.BYTES) for (const [e, n] of Object.entries(i[t])) r[t][e] = l(n);else Object.assign(r[t], i[t]);
                      break;
                    case "message":
                      const e = a.V.T;
                      for (const n of Object.keys(i[t])) {
                        let a = i[t][n];
                        e.fieldWrapper || (a = new e(a)), r[t][n] = a;
                      }
                  }
                  break;
                case "message":
                  const u = a.T;
                  if (a.repeated) r[t] = i[t].map(e => (0, s.isMessage)(e, u) ? e : new u(e));else {
                    const e = i[t];
                    u.fieldWrapper ? "google.protobuf.BytesValue" === u.typeName ? r[t] = l(e) : r[t] = e : r[t] = (0, s.isMessage)(e, u) ? e : new u(e);
                  }
              }
            }
          },
          equals: (e, n, t) => n === t || !(!n || !t) && e.fields.byMember().every(e => {
            const a = n[e.localName],
              i = t[e.localName];
            if (e.repeated) {
              if (a.length !== i.length) return !1;
              switch (e.kind) {
                case "message":
                  return a.every((n, t) => e.T.equals(n, i[t]));
                case "scalar":
                  return a.every((n, t) => (0, r.scalarEquals)(e.T, n, i[t]));
                case "enum":
                  return a.every((e, n) => (0, r.scalarEquals)(o.ScalarType.INT32, e, i[n]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                let n = a,
                  t = i;
                return e.T.fieldWrapper && (void 0 === n || (0, s.isMessage)(n) || (n = e.T.fieldWrapper.wrapField(n)), void 0 === t || (0, s.isMessage)(t) || (t = e.T.fieldWrapper.wrapField(t))), e.T.equals(n, t);
              case "enum":
                return (0, r.scalarEquals)(o.ScalarType.INT32, a, i);
              case "scalar":
                return (0, r.scalarEquals)(e.T, a, i);
              case "oneof":
                if (a.case !== i.case) return !1;
                const l = e.findField(a.case);
                if (void 0 === l) return !0;
                switch (l.kind) {
                  case "message":
                    return l.T.equals(a.value, i.value);
                  case "enum":
                    return (0, r.scalarEquals)(o.ScalarType.INT32, a.value, i.value);
                  case "scalar":
                    return (0, r.scalarEquals)(l.T, a.value, i.value);
                }
                throw new Error(`oneof cannot contain ${l.kind}`);
              case "map":
                const c = Object.keys(a).concat(Object.keys(i));
                switch (e.V.kind) {
                  case "message":
                    const n = e.V.T;
                    return c.every(e => n.equals(a[e], i[e]));
                  case "enum":
                    return c.every(e => (0, r.scalarEquals)(o.ScalarType.INT32, a[e], i[e]));
                  case "scalar":
                    const t = e.V.T;
                    return c.every(e => (0, r.scalarEquals)(t, a[e], i[e]));
                }
            }
          }),
          clone(e) {
            const n = e.getType(),
              t = new n(),
              a = t;
            for (const t of n.fields.byMember()) {
              const n = e[t.localName];
              let r;
              if (t.repeated) r = n.map(i);else if ("map" == t.kind) {
                r = a[t.localName];
                for (const [e, t] of Object.entries(n)) r[e] = i(t);
              } else if ("oneof" == t.kind) {
                r = t.findField(n.case) ? {
                  case: n.case,
                  value: i(n.value)
                } : {
                  case: void 0
                };
              } else r = i(n);
              a[t.localName] = r;
            }
            for (const t of n.runtime.bin.listUnknownFields(e)) n.runtime.bin.onUnknownField(a, t.no, t.wireType, t.data);
            return t;
          }
        };
      };
    },
    625(e, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.protoBase64 = void 0;
      let t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
        a = [];
      for (let e = 0; e < t.length; e++) a[t[e].charCodeAt(0)] = e;
      a["-".charCodeAt(0)] = t.indexOf("+"), a["_".charCodeAt(0)] = t.indexOf("/"), n.protoBase64 = {
        dec(e) {
          let n = 3 * e.length / 4;
          "=" == e[e.length - 2] ? n -= 2 : "=" == e[e.length - 1] && (n -= 1);
          let t,
            r = new Uint8Array(n),
            o = 0,
            s = 0,
            i = 0;
          for (let n = 0; n < e.length; n++) {
            if (t = a[e.charCodeAt(n)], void 0 === t) switch (e[n]) {
              case "=":
                s = 0;
              case "\n":
              case "\r":
              case "\t":
              case " ":
                continue;
              default:
                throw Error("invalid base64 string.");
            }
            switch (s) {
              case 0:
                i = t, s = 1;
                break;
              case 1:
                r[o++] = i << 2 | (48 & t) >> 4, i = t, s = 2;
                break;
              case 2:
                r[o++] = (15 & i) << 4 | (60 & t) >> 2, i = t, s = 3;
                break;
              case 3:
                r[o++] = (3 & i) << 6 | t, s = 0;
            }
          }
          if (1 == s) throw Error("invalid base64 string.");
          return r.subarray(0, o);
        },
        enc(e) {
          let n,
            a = "",
            r = 0,
            o = 0;
          for (let s = 0; s < e.length; s++) switch (n = e[s], r) {
            case 0:
              a += t[n >> 2], o = (3 & n) << 4, r = 1;
              break;
            case 1:
              a += t[o | n >> 4], o = (15 & n) << 2, r = 2;
              break;
            case 2:
              a += t[o | n >> 6], a += t[63 & n], r = 0;
          }
          return r && (a += t[o], a += "=", 1 == r && (a += "=")), a;
        }
      };
    },
    867(e, n, t) {
      var a = this && this.__asyncValues || function (e) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var n,
            t = e[Symbol.asyncIterator];
          return t ? t.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), n = {}, a("next"), a("throw"), a("return"), n[Symbol.asyncIterator] = function () {
            return this;
          }, n);
          function a(t) {
            n[t] = e[t] && function (n) {
              return new Promise((function (a, r) {
                (function (e, n, t, a) {
                  Promise.resolve(a).then((function (n) {
                    e({
                      value: n,
                      done: t
                    });
                  }), n);
                })(a, r, (n = e[t](n)).done, n.value);
              }));
            };
          }
        },
        r = this && this.__await || function (e) {
          return this instanceof r ? (this.v = e, this) : new r(e);
        },
        o = this && this.__asyncGenerator || function (e, n, t) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var a,
            o = t.apply(e, n || []),
            s = [];
          return a = {}, i("next"), i("throw"), i("return", (function (e) {
            return function (n) {
              return Promise.resolve(n).then(e, m);
            };
          })), a[Symbol.asyncIterator] = function () {
            return this;
          }, a;
          function i(e, n) {
            o[e] && (a[e] = function (n) {
              return new Promise((function (t, a) {
                s.push([e, n, t, a]) > 1 || l(e, n);
              }));
            }, n && (a[e] = n(a[e])));
          }
          function l(e, n) {
            try {
              (t = o[e](n)).value instanceof r ? Promise.resolve(t.value.v).then(c, m) : u(s[0][2], t);
            } catch (e) {
              u(s[0][3], e);
            }
            var t;
          }
          function c(e) {
            l("next", e);
          }
          function m(e) {
            l("throw", e);
          }
          function u(e, n) {
            e(n), s.shift(), s.length && l(s[0][0], s[0][1]);
          }
        };
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.protoDelimited = void 0;
      const s = t(526);
      n.protoDelimited = {
        enc(e, n) {
          const t = e.getType().runtime.bin.makeWriteOptions(n);
          return t.writerFactory().bytes(e.toBinary(t)).finish();
        },
        dec(e, n, t) {
          const a = e.runtime.bin.makeReadOptions(t);
          return e.fromBinary(a.readerFactory(n).bytes(), a);
        },
        decStream(e, t) {
          return o(this, arguments, (function* () {
            var o, s, i, l;
            function c(e, n) {
              const t = new Uint8Array(e.byteLength + n.byteLength);
              return t.set(e), t.set(n, e.length), t;
            }
            let m = new Uint8Array(0);
            try {
              for (var u, d = !0, p = a(t); !(o = (u = yield r(p.next())).done); d = !0) {
                l = u.value, d = !1;
                for (m = c(m, l);;) {
                  const t = n.protoDelimited.peekSize(m);
                  if (t.eof) break;
                  if (t.offset + t.size > m.byteLength) break;
                  yield yield r(n.protoDelimited.dec(e, m)), m = m.subarray(t.offset + t.size);
                }
              }
            } catch (e) {
              s = {
                error: e
              };
            } finally {
              try {
                d || o || !(i = p.return) || (yield r(i.call(p)));
              } finally {
                if (s) throw s.error;
              }
            }
            if (m.byteLength > 0) throw new Error("incomplete data");
          }));
        },
        peekSize(e) {
          const n = {
            eof: !0,
            size: null,
            offset: null
          };
          for (let t = 0; t < 10; t++) {
            if (t > e.byteLength) return n;
            if (!(128 & e[t])) {
              const t = new s.BinaryReader(e);
              let a;
              try {
                a = t.uint32();
              } catch (e) {
                if (e instanceof RangeError) return n;
                throw e;
              }
              return {
                eof: !1,
                size: a,
                offset: t.pos
              };
            }
          }
          throw new Error("invalid varint");
        }
      };
    },
    67(e, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.protoDouble = void 0, n.protoDouble = {
        NaN: Number.NaN,
        POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
        NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
      };
    },
    727(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.protoInt64 = void 0;
      const a = t(401),
        r = t(629);
      n.protoInt64 = function () {
        const e = new DataView(new ArrayBuffer(8));
        if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
          const n = BigInt("-9223372036854775808"),
            t = BigInt("9223372036854775807"),
            a = BigInt("0"),
            r = BigInt("18446744073709551615");
          return {
            zero: BigInt(0),
            supported: !0,
            parse(e) {
              const a = "bigint" == typeof e ? e : BigInt(e);
              if (a > t || a < n) throw new Error(`int64 invalid: ${e}`);
              return a;
            },
            uParse(e) {
              const n = "bigint" == typeof e ? e : BigInt(e);
              if (n > r || n < a) throw new Error(`uint64 invalid: ${e}`);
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
            dec: (n, t) => (e.setInt32(0, n, !0), e.setInt32(4, t, !0), e.getBigInt64(0, !0)),
            uDec: (n, t) => (e.setInt32(0, n, !0), e.setInt32(4, t, !0), e.getBigUint64(0, !0))
          };
        }
        const n = e => (0, a.assert)(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
          t = e => (0, a.assert)(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
        return {
          zero: "0",
          supported: !1,
          parse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
          uParse: e => ("string" != typeof e && (e = e.toString()), t(e), e),
          enc: e => ("string" != typeof e && (e = e.toString()), n(e), (0, r.int64FromString)(e)),
          uEnc: e => ("string" != typeof e && (e = e.toString()), t(e), (0, r.int64FromString)(e)),
          dec: (e, n) => (0, r.int64ToString)(e, n),
          uDec: (e, n) => (0, r.uInt64ToString)(e, n)
        };
      }();
    },
    99(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.proto2 = void 0;
      const a = t(8),
        r = t(708),
        o = t(893);
      n.proto2 = (0, a.makeProtoRuntime)("proto2", e => new r.InternalFieldList(e, e => (0, o.normalizeFieldInfos)(e, !1)), e => {
        for (const n of e.getType().fields.byMember()) {
          const t = n.localName,
            a = e;
          if (n.repeated) a[t] = [];else switch (n.kind) {
            case "oneof":
              a[t] = {
                case: void 0
              };
              break;
            case "map":
              a[t] = {};
          }
        }
      });
    },
    100(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.proto3 = void 0;
      const a = t(8),
        r = t(708),
        o = t(498),
        s = t(893);
      n.proto3 = (0, a.makeProtoRuntime)("proto3", e => new r.InternalFieldList(e, e => (0, s.normalizeFieldInfos)(e, !0)), e => {
        for (const n of e.getType().fields.byMember()) {
          if (n.opt) continue;
          const t = n.localName,
            a = e;
          if (n.repeated) a[t] = [];else switch (n.kind) {
            case "oneof":
              a[t] = {
                case: void 0
              };
              break;
            case "enum":
              a[t] = 0;
              break;
            case "map":
              a[t] = {};
              break;
            case "scalar":
              a[t] = (0, o.scalarZeroValue)(n.T, n.L);
          }
        }
      });
    },
    411(e, n) {
      var t, a;
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.LongType = n.ScalarType = void 0, function (e) {
        e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
      }(t || (n.ScalarType = t = {})), function (e) {
        e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING";
      }(a || (n.LongType = a = {}));
    },
    773(e, n) {
      var t, a;
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.MethodIdempotency = n.MethodKind = void 0, function (e) {
        e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming";
      }(t || (n.MethodKind = t = {})), function (e) {
        e[e.NoSideEffects = 1] = "NoSideEffects", e[e.Idempotent = 2] = "Idempotent";
      }(a || (n.MethodIdempotency = a = {}));
    },
    825(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.toPlainMessage = void 0;
      const a = t(457);
      function r(e) {
        if (!(0, a.isMessage)(e)) return e;
        const n = e.getType(),
          t = {};
        for (const a of n.fields.byMember()) {
          const n = e[a.localName];
          let r;
          if (a.repeated) r = n.map(e => o(e));else if ("map" == a.kind) {
            r = {};
            for (const [e, t] of Object.entries(n)) r[e] = o(t);
          } else if ("oneof" == a.kind) {
            r = a.findField(n.case) ? {
              case: n.case,
              value: o(n.value)
            } : {
              case: void 0
            };
          } else r = o(n);
          t[a.localName] = r;
        }
        return t;
      }
      function o(e) {
        if (void 0 === e) return e;
        if ((0, a.isMessage)(e)) return r(e);
        if (e instanceof Uint8Array) {
          const n = new Uint8Array(e.byteLength);
          return n.set(e), n;
        }
        return e;
      }
      n.toPlainMessage = r;
    }