482(e, a, n) {
      a.parseTextFormatScalarValue = a.parseTextFormatEnumValue = void 0;
      const o = n(401),
        s = n(727),
        t = n(411);
      a.parseTextFormatEnumValue = function (e, a) {
        const n = e.values.find(e => e.name === a);
        return (0, o.assert)(n, `cannot parse ${e.name} default value: ${a}`), n.number;
      }, a.parseTextFormatScalarValue = function (e, a) {
        switch (e) {
          case t.ScalarType.STRING:
            return a;
          case t.ScalarType.BYTES:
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
                          o = n.take(2);
                        if (!1 === o) return !1;
                        const s = parseInt(e + o, 8);
                        if (isNaN(s)) return !1;
                        a.push(s);
                        break;
                      }
                    case "x":
                      {
                        const e = n.c,
                          o = n.take(2);
                        if (!1 === o) return !1;
                        const s = parseInt(e + o, 16);
                        if (isNaN(s)) return !1;
                        a.push(s);
                        break;
                      }
                    case "u":
                      {
                        const e = n.c,
                          o = n.take(4);
                        if (!1 === o) return !1;
                        const s = parseInt(e + o, 16);
                        if (isNaN(s)) return !1;
                        const t = new Uint8Array(4);
                        new DataView(t.buffer).setInt32(0, s, !0), a.push(t[0], t[1], t[2], t[3]);
                        break;
                      }
                    case "U":
                      {
                        const e = n.c,
                          o = n.take(8);
                        if (!1 === o) return !1;
                        const t = s.protoInt64.uEnc(e + o),
                          r = new Uint8Array(8),
                          i = new DataView(r.buffer);
                        i.setInt32(0, t.lo, !0), i.setInt32(4, t.hi, !0), a.push(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7]);
                        break;
                      }
                  }
                } else a.push(n.c.charCodeAt(0));
                return new Uint8Array(a);
              }(a);
              if (!1 === n) throw new Error(`cannot parse ${t.ScalarType[e]} default value: ${a}`);
              return n;
            }
          case t.ScalarType.INT64:
          case t.ScalarType.SFIXED64:
          case t.ScalarType.SINT64:
            return s.protoInt64.parse(a);
          case t.ScalarType.UINT64:
          case t.ScalarType.FIXED64:
            return s.protoInt64.uParse(a);
          case t.ScalarType.DOUBLE:
          case t.ScalarType.FLOAT:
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
          case t.ScalarType.BOOL:
            return "true" === a;
          case t.ScalarType.INT32:
          case t.ScalarType.UINT32:
          case t.ScalarType.SINT32:
          case t.ScalarType.FIXED32:
          case t.ScalarType.SFIXED32:
            return parseInt(a, 10);
        }
      };
    },
    673(e, a, n) {
      a.makeUtilCommon = void 0;
      const o = n(586),
        s = n(498),
        t = n(411),
        r = n(457);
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
          setEnumType: o.setEnumType,
          initPartial(e, a) {
            if (void 0 === e) return;
            const n = a.getType();
            for (const o of n.fields.byMember()) {
              const n = o.localName,
                s = a,
                i = e;
              if (null != i[n]) switch (o.kind) {
                case "oneof":
                  const e = i[n].case;
                  if (void 0 === e) continue;
                  const a = o.findField(e);
                  let l = i[n].value;
                  a && "message" == a.kind && !(0, r.isMessage)(l, a.T) ? l = new a.T(l) : a && "scalar" === a.kind && a.T === t.ScalarType.BYTES && (l = m(l)), s[n] = {
                    case: e,
                    value: l
                  };
                  break;
                case "scalar":
                case "enum":
                  let d = i[n];
                  o.T === t.ScalarType.BYTES && (d = o.repeated ? d.map(m) : m(d)), s[n] = d;
                  break;
                case "map":
                  switch (o.V.kind) {
                    case "scalar":
                    case "enum":
                      if (o.V.T === t.ScalarType.BYTES) for (const [e, a] of Object.entries(i[n])) s[n][e] = m(a);else Object.assign(s[n], i[n]);
                      break;
                    case "message":
                      const e = o.V.T;
                      for (const a of Object.keys(i[n])) {
                        let o = i[n][a];
                        e.fieldWrapper || (o = new e(o)), s[n][a] = o;
                      }
                  }
                  break;
                case "message":
                  const c = o.T;
                  if (o.repeated) s[n] = i[n].map(e => (0, r.isMessage)(e, c) ? e : new c(e));else {
                    const e = i[n];
                    c.fieldWrapper ? "google.protobuf.BytesValue" === c.typeName ? s[n] = m(e) : s[n] = e : s[n] = (0, r.isMessage)(e, c) ? e : new c(e);
                  }
              }
            }
          },
          equals: (e, a, n) => a === n || !(!a || !n) && e.fields.byMember().every(e => {
            const o = a[e.localName],
              i = n[e.localName];
            if (e.repeated) {
              if (o.length !== i.length) return !1;
              switch (e.kind) {
                case "message":
                  return o.every((a, n) => e.T.equals(a, i[n]));
                case "scalar":
                  return o.every((a, n) => (0, s.scalarEquals)(e.T, a, i[n]));
                case "enum":
                  return o.every((e, a) => (0, s.scalarEquals)(t.ScalarType.INT32, e, i[a]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                let a = o,
                  n = i;
                return e.T.fieldWrapper && (void 0 === a || (0, r.isMessage)(a) || (a = e.T.fieldWrapper.wrapField(a)), void 0 === n || (0, r.isMessage)(n) || (n = e.T.fieldWrapper.wrapField(n))), e.T.equals(a, n);
              case "enum":
                return (0, s.scalarEquals)(t.ScalarType.INT32, o, i);
              case "scalar":
                return (0, s.scalarEquals)(e.T, o, i);
              case "oneof":
                if (o.case !== i.case) return !1;
                const m = e.findField(o.case);
                if (void 0 === m) return !0;
                switch (m.kind) {
                  case "message":
                    return m.T.equals(o.value, i.value);
                  case "enum":
                    return (0, s.scalarEquals)(t.ScalarType.INT32, o.value, i.value);
                  case "scalar":
                    return (0, s.scalarEquals)(m.T, o.value, i.value);
                }
                throw new Error(`oneof cannot contain ${m.kind}`);
              case "map":
                const l = Object.keys(o).concat(Object.keys(i));
                switch (e.V.kind) {
                  case "message":
                    const a = e.V.T;
                    return l.every(e => a.equals(o[e], i[e]));
                  case "enum":
                    return l.every(e => (0, s.scalarEquals)(t.ScalarType.INT32, o[e], i[e]));
                  case "scalar":
                    const n = e.V.T;
                    return l.every(e => (0, s.scalarEquals)(n, o[e], i[e]));
                }
            }
          }),
          clone(e) {
            const a = e.getType(),
              n = new a(),
              o = n;
            for (const n of a.fields.byMember()) {
              const a = e[n.localName];
              let s;
              if (n.repeated) s = a.map(i);else if ("map" == n.kind) {
                s = o[n.localName];
                for (const [e, n] of Object.entries(a)) s[e] = i(n);
              } else if ("oneof" == n.kind) {
                s = n.findField(a.case) ? {
                  case: a.case,
                  value: i(a.value)
                } : {
                  case: void 0
                };
              } else s = i(a);
              o[n.localName] = s;
            }
            for (const n of a.runtime.bin.listUnknownFields(e)) a.runtime.bin.onUnknownField(o, n.no, n.wireType, n.data);
            return n;
          }
        };
      };
    },
    625(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.protoBase64 = void 0;
      let n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
        o = [];
      for (let e = 0; e < n.length; e++) o[n[e].charCodeAt(0)] = e;
      o["-".charCodeAt(0)] = n.indexOf("+"), o["_".charCodeAt(0)] = n.indexOf("/"), a.protoBase64 = {
        dec(e) {
          let a = 3 * e.length / 4;
          "=" == e[e.length - 2] ? a -= 2 : "=" == e[e.length - 1] && (a -= 1);
          let n,
            s = new Uint8Array(a),
            t = 0,
            r = 0,
            i = 0;
          for (let a = 0; a < e.length; a++) {
            if (n = o[e.charCodeAt(a)], void 0 === n) switch (e[a]) {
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
                s[t++] = i << 2 | (48 & n) >> 4, i = n, r = 2;
                break;
              case 2:
                s[t++] = (15 & i) << 4 | (60 & n) >> 2, i = n, r = 3;
                break;
              case 3:
                s[t++] = (3 & i) << 6 | n, r = 0;
            }
          }
          if (1 == r) throw Error("invalid base64 string.");
          return s.subarray(0, t);
        },
        enc(e) {
          let a,
            o = "",
            s = 0,
            t = 0;
          for (let r = 0; r < e.length; r++) switch (a = e[r], s) {
            case 0:
              o += n[a >> 2], t = (3 & a) << 4, s = 1;
              break;
            case 1:
              o += n[t | a >> 4], t = (15 & a) << 2, s = 2;
              break;
            case 2:
              o += n[t | a >> 6], o += n[63 & a], s = 0;
          }
          return s && (o += n[t], o += "=", 1 == s && (o += "=")), o;
        }
      };
    },
    867(e, a, n) {
      var o = this && this.__asyncValues || function (e) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var a,
            n = e[Symbol.asyncIterator];
          return n ? n.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), a = {}, o("next"), o("throw"), o("return"), a[Symbol.asyncIterator] = function () {
            return this;
          }, a);
          function o(n) {
            a[n] = e[n] && function (a) {
              return new Promise((function (o, s) {
                (function (e, a, n, o) {
                  Promise.resolve(o).then((function (a) {
                    e({
                      value: a,
                      done: n
                    });
                  }), a);
                })(o, s, (a = e[n](a)).done, a.value);
              }));
            };
          }
        },
        s = this && this.__await || function (e) {
          return this instanceof s ? (this.v = e, this) : new s(e);
        },
        t = this && this.__asyncGenerator || function (e, a, n) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var o,
            t = n.apply(e, a || []),
            r = [];
          return o = {}, i("next"), i("throw"), i("return", (function (e) {
            return function (a) {
              return Promise.resolve(a).then(e, d);
            };
          })), o[Symbol.asyncIterator] = function () {
            return this;
          }, o;
          function i(e, a) {
            t[e] && (o[e] = function (a) {
              return new Promise((function (n, o) {
                r.push([e, a, n, o]) > 1 || m(e, a);
              }));
            }, a && (o[e] = a(o[e])));
          }
          function m(e, a) {
            try {
              (n = t[e](a)).value instanceof s ? Promise.resolve(n.value.v).then(l, d) : c(r[0][2], n);
            } catch (e) {
              c(r[0][3], e);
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
            e(a), r.shift(), r.length && m(r[0][0], r[0][1]);
          }
        };
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.protoDelimited = void 0;
      const r = n(526);
      a.protoDelimited = {
        enc(e, a) {
          const n = e.getType().runtime.bin.makeWriteOptions(a);
          return n.writerFactory().bytes(e.toBinary(n)).finish();
        },
        dec(e, a, n) {
          const o = e.runtime.bin.makeReadOptions(n);
          return e.fromBinary(o.readerFactory(a).bytes(), o);
        },
        decStream(e, n) {
          return t(this, arguments, (function* () {
            var t, r, i, m;
            function l(e, a) {
              const n = new Uint8Array(e.byteLength + a.byteLength);
              return n.set(e), n.set(a, e.length), n;
            }
            let d = new Uint8Array(0);
            try {
              for (var c, T = !0, _ = o(n); !(t = (c = yield s(_.next())).done); T = !0) {
                m = c.value, T = !1;
                for (d = l(d, m);;) {
                  const n = a.protoDelimited.peekSize(d);
                  if (n.eof) break;
                  if (n.offset + n.size > d.byteLength) break;
                  yield yield s(a.protoDelimited.dec(e, d)), d = d.subarray(n.offset + n.size);
                }
              }
            } catch (e) {
              r = {
                error: e
              };
            } finally {
              try {
                T || t || !(i = _.return) || (yield s(i.call(_)));
              } finally {
                if (r) throw r.error;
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
              const n = new r.BinaryReader(e);
              let o;
              try {
                o = n.uint32();
              } catch (e) {
                if (e instanceof RangeError) return a;
                throw e;
              }
              return {
                eof: !1,
                size: o,
                offset: n.pos
              };
            }
          }
          throw new Error("invalid varint");
        }
      };
    },
    67(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.protoDouble = void 0, a.protoDouble = {
        NaN: Number.NaN,
        POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
        NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
      };
    },
    727(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.protoInt64 = void 0;
      const o = n(401),
        s = n(629);
      a.protoInt64 = function () {
        const e = new DataView(new ArrayBuffer(8));
        if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
          const a = BigInt("-9223372036854775808"),
            n = BigInt("9223372036854775807"),
            o = BigInt("0"),
            s = BigInt("18446744073709551615");
          return {
            zero: BigInt(0),
            supported: !0,
            parse(e) {
              const o = "bigint" == typeof e ? e : BigInt(e);
              if (o > n || o < a) throw new Error(`int64 invalid: ${e}`);
              return o;
            },
            uParse(e) {
              const a = "bigint" == typeof e ? e : BigInt(e);
              if (a > s || a < o) throw new Error(`uint64 invalid: ${e}`);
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
        const a = e => (0, o.assert)(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
          n = e => (0, o.assert)(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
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
    99(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.proto2 = void 0;
      const o = n(8),
        s = n(708),
        t = n(893);
      a.proto2 = (0, o.makeProtoRuntime)("proto2", e => new s.InternalFieldList(e, e => (0, t.normalizeFieldInfos)(e, !1)), e => {
        for (const a of e.getType().fields.byMember()) {
          const n = a.localName,
            o = e;
          if (a.repeated) o[n] = [];else switch (a.kind) {
            case "oneof":
              o[n] = {
                case: void 0
              };
              break;
            case "map":
              o[n] = {};
          }
        }
      });
    },
    100(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.proto3 = void 0;
      const o = n(8),
        s = n(708),
        t = n(498),
        r = n(893);
      a.proto3 = (0, o.makeProtoRuntime)("proto3", e => new s.InternalFieldList(e, e => (0, r.normalizeFieldInfos)(e, !0)), e => {
        for (const a of e.getType().fields.byMember()) {
          if (a.opt) continue;
          const n = a.localName,
            o = e;
          if (a.repeated) o[n] = [];else switch (a.kind) {
            case "oneof":
              o[n] = {
                case: void 0
              };
              break;
            case "enum":
              o[n] = 0;
              break;
            case "map":
              o[n] = {};
              break;
            case "scalar":
              o[n] = (0, t.scalarZeroValue)(a.T, a.L);
          }
        }
      });
    },
    411(e, a) {
      var n, o;
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.LongType = a.ScalarType = void 0, function (e) {
        e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
      }(n || (a.ScalarType = n = {})), function (e) {
        e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING";
      }(o || (a.LongType = o = {}));
    },
    773(e, a) {
      var n, o;
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.MethodIdempotency = a.MethodKind = void 0, function (e) {
        e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming";
      }(n || (a.MethodKind = n = {})), function (e) {
        e[e.NoSideEffects = 1] = "NoSideEffects", e[e.Idempotent = 2] = "Idempotent";
      }(o || (a.MethodIdempotency = o = {}));
    },
    825(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.toPlainMessage = void 0;
      const o = n(457);
      function s(e) {
        if (!(0, o.isMessage)(e)) return e;
        const a = e.getType(),
          n = {};
        for (const o of a.fields.byMember()) {
          const a = e[o.localName];
          let s;
          if (o.repeated) s = a.map(e => t(e));else if ("map" == o.kind) {
            s = {};
            for (const [e, n] of Object.entries(a)) s[e] = t(n);
          } else if ("oneof" == o.kind) {
            s = o.findField(a.case) ? {
              case: a.case,
              value: t(a.value)
            } : {
              case: void 0
            };
          } else s = t(a);
          n[o.localName] = s;
        }
        return n;
      }
      function t(e) {
        if (void 0 === e) return e;
        if ((0, o.isMessage)(e)) return s(e);
        if (e instanceof Uint8Array) {
          const a = new Uint8Array(e.byteLength);
          return a.set(e), a;
        }
        return e;
      }
      a.toPlainMessage = s;
    }