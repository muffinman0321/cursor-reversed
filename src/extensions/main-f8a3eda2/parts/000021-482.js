482(e, t, n) {
      t.parseTextFormatScalarValue = t.parseTextFormatEnumValue = void 0;
      const r = n(401),
        o = n(727),
        a = n(411);
      t.parseTextFormatEnumValue = function (e, t) {
        const n = e.values.find(e => e.name === t);
        return (0, r.assert)(n, `cannot parse ${e.name} default value: ${t}`), n.number;
      }, t.parseTextFormatScalarValue = function (e, t) {
        switch (e) {
          case a.ScalarType.STRING:
            return t;
          case a.ScalarType.BYTES:
            {
              const n = function (e) {
                const t = [],
                  n = {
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
                for (; n.next();) if ("\\" === n.c) {
                  if (n.next()) switch (n.c) {
                    case "\\":
                      t.push(n.c.charCodeAt(0));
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
                        const e = n.c,
                          r = n.take(2);
                        if (!1 === r) return !1;
                        const o = parseInt(e + r, 8);
                        if (isNaN(o)) return !1;
                        t.push(o);
                        break;
                      }
                    case "x":
                      {
                        const e = n.c,
                          r = n.take(2);
                        if (!1 === r) return !1;
                        const o = parseInt(e + r, 16);
                        if (isNaN(o)) return !1;
                        t.push(o);
                        break;
                      }
                    case "u":
                      {
                        const e = n.c,
                          r = n.take(4);
                        if (!1 === r) return !1;
                        const o = parseInt(e + r, 16);
                        if (isNaN(o)) return !1;
                        const a = new Uint8Array(4);
                        new DataView(a.buffer).setInt32(0, o, !0), t.push(a[0], a[1], a[2], a[3]);
                        break;
                      }
                    case "U":
                      {
                        const e = n.c,
                          r = n.take(8);
                        if (!1 === r) return !1;
                        const a = o.protoInt64.uEnc(e + r),
                          s = new Uint8Array(8),
                          i = new DataView(s.buffer);
                        i.setInt32(0, a.lo, !0), i.setInt32(4, a.hi, !0), t.push(s[0], s[1], s[2], s[3], s[4], s[5], s[6], s[7]);
                        break;
                      }
                  }
                } else t.push(n.c.charCodeAt(0));
                return new Uint8Array(t);
              }(t);
              if (!1 === n) throw new Error(`cannot parse ${a.ScalarType[e]} default value: ${t}`);
              return n;
            }
          case a.ScalarType.INT64:
          case a.ScalarType.SFIXED64:
          case a.ScalarType.SINT64:
            return o.protoInt64.parse(t);
          case a.ScalarType.UINT64:
          case a.ScalarType.FIXED64:
            return o.protoInt64.uParse(t);
          case a.ScalarType.DOUBLE:
          case a.ScalarType.FLOAT:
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
          case a.ScalarType.BOOL:
            return "true" === t;
          case a.ScalarType.INT32:
          case a.ScalarType.UINT32:
          case a.ScalarType.SINT32:
          case a.ScalarType.FIXED32:
          case a.ScalarType.SFIXED32:
            return parseInt(t, 10);
        }
      };
    },
    673(e, t, n) {
      t.makeUtilCommon = void 0;
      const r = n(586),
        o = n(498),
        a = n(411),
        s = n(457);
      function i(e) {
        if (void 0 === e) return e;
        if ((0, s.isMessage)(e)) return e.clone();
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
          setEnumType: r.setEnumType,
          initPartial(e, t) {
            if (void 0 === e) return;
            const n = t.getType();
            for (const r of n.fields.byMember()) {
              const n = r.localName,
                o = t,
                i = e;
              if (null != i[n]) switch (r.kind) {
                case "oneof":
                  const e = i[n].case;
                  if (void 0 === e) continue;
                  const t = r.findField(e);
                  let u = i[n].value;
                  t && "message" == t.kind && !(0, s.isMessage)(u, t.T) ? u = new t.T(u) : t && "scalar" === t.kind && t.T === a.ScalarType.BYTES && (u = l(u)), o[n] = {
                    case: e,
                    value: u
                  };
                  break;
                case "scalar":
                case "enum":
                  let c = i[n];
                  r.T === a.ScalarType.BYTES && (c = r.repeated ? c.map(l) : l(c)), o[n] = c;
                  break;
                case "map":
                  switch (r.V.kind) {
                    case "scalar":
                    case "enum":
                      if (r.V.T === a.ScalarType.BYTES) for (const [e, t] of Object.entries(i[n])) o[n][e] = l(t);else Object.assign(o[n], i[n]);
                      break;
                    case "message":
                      const e = r.V.T;
                      for (const t of Object.keys(i[n])) {
                        let r = i[n][t];
                        e.fieldWrapper || (r = new e(r)), o[n][t] = r;
                      }
                  }
                  break;
                case "message":
                  const m = r.T;
                  if (r.repeated) o[n] = i[n].map(e => (0, s.isMessage)(e, m) ? e : new m(e));else {
                    const e = i[n];
                    m.fieldWrapper ? "google.protobuf.BytesValue" === m.typeName ? o[n] = l(e) : o[n] = e : o[n] = (0, s.isMessage)(e, m) ? e : new m(e);
                  }
              }
            }
          },
          equals: (e, t, n) => t === n || !(!t || !n) && e.fields.byMember().every(e => {
            const r = t[e.localName],
              i = n[e.localName];
            if (e.repeated) {
              if (r.length !== i.length) return !1;
              switch (e.kind) {
                case "message":
                  return r.every((t, n) => e.T.equals(t, i[n]));
                case "scalar":
                  return r.every((t, n) => (0, o.scalarEquals)(e.T, t, i[n]));
                case "enum":
                  return r.every((e, t) => (0, o.scalarEquals)(a.ScalarType.INT32, e, i[t]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                let t = r,
                  n = i;
                return e.T.fieldWrapper && (void 0 === t || (0, s.isMessage)(t) || (t = e.T.fieldWrapper.wrapField(t)), void 0 === n || (0, s.isMessage)(n) || (n = e.T.fieldWrapper.wrapField(n))), e.T.equals(t, n);
              case "enum":
                return (0, o.scalarEquals)(a.ScalarType.INT32, r, i);
              case "scalar":
                return (0, o.scalarEquals)(e.T, r, i);
              case "oneof":
                if (r.case !== i.case) return !1;
                const l = e.findField(r.case);
                if (void 0 === l) return !0;
                switch (l.kind) {
                  case "message":
                    return l.T.equals(r.value, i.value);
                  case "enum":
                    return (0, o.scalarEquals)(a.ScalarType.INT32, r.value, i.value);
                  case "scalar":
                    return (0, o.scalarEquals)(l.T, r.value, i.value);
                }
                throw new Error(`oneof cannot contain ${l.kind}`);
              case "map":
                const u = Object.keys(r).concat(Object.keys(i));
                switch (e.V.kind) {
                  case "message":
                    const t = e.V.T;
                    return u.every(e => t.equals(r[e], i[e]));
                  case "enum":
                    return u.every(e => (0, o.scalarEquals)(a.ScalarType.INT32, r[e], i[e]));
                  case "scalar":
                    const n = e.V.T;
                    return u.every(e => (0, o.scalarEquals)(n, r[e], i[e]));
                }
            }
          }),
          clone(e) {
            const t = e.getType(),
              n = new t(),
              r = n;
            for (const n of t.fields.byMember()) {
              const t = e[n.localName];
              let o;
              if (n.repeated) o = t.map(i);else if ("map" == n.kind) {
                o = r[n.localName];
                for (const [e, n] of Object.entries(t)) o[e] = i(n);
              } else if ("oneof" == n.kind) {
                o = n.findField(t.case) ? {
                  case: t.case,
                  value: i(t.value)
                } : {
                  case: void 0
                };
              } else o = i(t);
              r[n.localName] = o;
            }
            for (const n of t.runtime.bin.listUnknownFields(e)) t.runtime.bin.onUnknownField(r, n.no, n.wireType, n.data);
            return n;
          }
        };
      };
    },
    625(e, t) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.protoBase64 = void 0;
      let n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
        r = [];
      for (let e = 0; e < n.length; e++) r[n[e].charCodeAt(0)] = e;
      r["-".charCodeAt(0)] = n.indexOf("+"), r["_".charCodeAt(0)] = n.indexOf("/"), t.protoBase64 = {
        dec(e) {
          let t = 3 * e.length / 4;
          "=" == e[e.length - 2] ? t -= 2 : "=" == e[e.length - 1] && (t -= 1);
          let n,
            o = new Uint8Array(t),
            a = 0,
            s = 0,
            i = 0;
          for (let t = 0; t < e.length; t++) {
            if (n = r[e.charCodeAt(t)], void 0 === n) switch (e[t]) {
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
                i = n, s = 1;
                break;
              case 1:
                o[a++] = i << 2 | (48 & n) >> 4, i = n, s = 2;
                break;
              case 2:
                o[a++] = (15 & i) << 4 | (60 & n) >> 2, i = n, s = 3;
                break;
              case 3:
                o[a++] = (3 & i) << 6 | n, s = 0;
            }
          }
          if (1 == s) throw Error("invalid base64 string.");
          return o.subarray(0, a);
        },
        enc(e) {
          let t,
            r = "",
            o = 0,
            a = 0;
          for (let s = 0; s < e.length; s++) switch (t = e[s], o) {
            case 0:
              r += n[t >> 2], a = (3 & t) << 4, o = 1;
              break;
            case 1:
              r += n[a | t >> 4], a = (15 & t) << 2, o = 2;
              break;
            case 2:
              r += n[a | t >> 6], r += n[63 & t], o = 0;
          }
          return o && (r += n[a], r += "=", 1 == o && (r += "=")), r;
        }
      };
    },
    867(e, t, n) {
      var r = this && this.__asyncValues || function (e) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var t,
            n = e[Symbol.asyncIterator];
          return n ? n.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), t = {}, r("next"), r("throw"), r("return"), t[Symbol.asyncIterator] = function () {
            return this;
          }, t);
          function r(n) {
            t[n] = e[n] && function (t) {
              return new Promise((function (r, o) {
                (function (e, t, n, r) {
                  Promise.resolve(r).then((function (t) {
                    e({
                      value: t,
                      done: n
                    });
                  }), t);
                })(r, o, (t = e[n](t)).done, t.value);
              }));
            };
          }
        },
        o = this && this.__await || function (e) {
          return this instanceof o ? (this.v = e, this) : new o(e);
        },
        a = this && this.__asyncGenerator || function (e, t, n) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var r,
            a = n.apply(e, t || []),
            s = [];
          return r = {}, i("next"), i("throw"), i("return", (function (e) {
            return function (t) {
              return Promise.resolve(t).then(e, c);
            };
          })), r[Symbol.asyncIterator] = function () {
            return this;
          }, r;
          function i(e, t) {
            a[e] && (r[e] = function (t) {
              return new Promise((function (n, r) {
                s.push([e, t, n, r]) > 1 || l(e, t);
              }));
            }, t && (r[e] = t(r[e])));
          }
          function l(e, t) {
            try {
              (n = a[e](t)).value instanceof o ? Promise.resolve(n.value.v).then(u, c) : m(s[0][2], n);
            } catch (e) {
              m(s[0][3], e);
            }
            var n;
          }
          function u(e) {
            l("next", e);
          }
          function c(e) {
            l("throw", e);
          }
          function m(e, t) {
            e(t), s.shift(), s.length && l(s[0][0], s[0][1]);
          }
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.protoDelimited = void 0;
      const s = n(526);
      t.protoDelimited = {
        enc(e, t) {
          const n = e.getType().runtime.bin.makeWriteOptions(t);
          return n.writerFactory().bytes(e.toBinary(n)).finish();
        },
        dec(e, t, n) {
          const r = e.runtime.bin.makeReadOptions(n);
          return e.fromBinary(r.readerFactory(t).bytes(), r);
        },
        decStream(e, n) {
          return a(this, arguments, (function* () {
            var a, s, i, l;
            function u(e, t) {
              const n = new Uint8Array(e.byteLength + t.byteLength);
              return n.set(e), n.set(t, e.length), n;
            }
            let c = new Uint8Array(0);
            try {
              for (var m, p = !0, d = r(n); !(a = (m = yield o(d.next())).done); p = !0) {
                l = m.value, p = !1;
                for (c = u(c, l);;) {
                  const n = t.protoDelimited.peekSize(c);
                  if (n.eof) break;
                  if (n.offset + n.size > c.byteLength) break;
                  yield yield o(t.protoDelimited.dec(e, c)), c = c.subarray(n.offset + n.size);
                }
              }
            } catch (e) {
              s = {
                error: e
              };
            } finally {
              try {
                p || a || !(i = d.return) || (yield o(i.call(d)));
              } finally {
                if (s) throw s.error;
              }
            }
            if (c.byteLength > 0) throw new Error("incomplete data");
          }));
        },
        peekSize(e) {
          const t = {
            eof: !0,
            size: null,
            offset: null
          };
          for (let n = 0; n < 10; n++) {
            if (n > e.byteLength) return t;
            if (!(128 & e[n])) {
              const n = new s.BinaryReader(e);
              let r;
              try {
                r = n.uint32();
              } catch (e) {
                if (e instanceof RangeError) return t;
                throw e;
              }
              return {
                eof: !1,
                size: r,
                offset: n.pos
              };
            }
          }
          throw new Error("invalid varint");
        }
      };
    },
    67(e, t) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.protoDouble = void 0, t.protoDouble = {
        NaN: Number.NaN,
        POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
        NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
      };
    },
    727(e, t, n) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.protoInt64 = void 0;
      const r = n(401),
        o = n(629);
      t.protoInt64 = function () {
        const e = new DataView(new ArrayBuffer(8));
        if ("function" == typeof BigInt && "function" == typeof e.getBigInt64 && "function" == typeof e.getBigUint64 && "function" == typeof e.setBigInt64 && "function" == typeof e.setBigUint64 && ("object" != typeof process || "object" != typeof process.env || "1" !== process.env.BUF_BIGINT_DISABLE)) {
          const t = BigInt("-9223372036854775808"),
            n = BigInt("9223372036854775807"),
            r = BigInt("0"),
            o = BigInt("18446744073709551615");
          return {
            zero: BigInt(0),
            supported: !0,
            parse(e) {
              const r = "bigint" == typeof e ? e : BigInt(e);
              if (r > n || r < t) throw new Error(`int64 invalid: ${e}`);
              return r;
            },
            uParse(e) {
              const t = "bigint" == typeof e ? e : BigInt(e);
              if (t > o || t < r) throw new Error(`uint64 invalid: ${e}`);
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
            dec: (t, n) => (e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigInt64(0, !0)),
            uDec: (t, n) => (e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigUint64(0, !0))
          };
        }
        const t = e => (0, r.assert)(/^-?[0-9]+$/.test(e), `int64 invalid: ${e}`),
          n = e => (0, r.assert)(/^[0-9]+$/.test(e), `uint64 invalid: ${e}`);
        return {
          zero: "0",
          supported: !1,
          parse: e => ("string" != typeof e && (e = e.toString()), t(e), e),
          uParse: e => ("string" != typeof e && (e = e.toString()), n(e), e),
          enc: e => ("string" != typeof e && (e = e.toString()), t(e), (0, o.int64FromString)(e)),
          uEnc: e => ("string" != typeof e && (e = e.toString()), n(e), (0, o.int64FromString)(e)),
          dec: (e, t) => (0, o.int64ToString)(e, t),
          uDec: (e, t) => (0, o.uInt64ToString)(e, t)
        };
      }();
    },
    99(e, t, n) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.proto2 = void 0;
      const r = n(8),
        o = n(708),
        a = n(893);
      t.proto2 = (0, r.makeProtoRuntime)("proto2", e => new o.InternalFieldList(e, e => (0, a.normalizeFieldInfos)(e, !1)), e => {
        for (const t of e.getType().fields.byMember()) {
          const n = t.localName,
            r = e;
          if (t.repeated) r[n] = [];else switch (t.kind) {
            case "oneof":
              r[n] = {
                case: void 0
              };
              break;
            case "map":
              r[n] = {};
          }
        }
      });
    },
    100(e, t, n) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.proto3 = void 0;
      const r = n(8),
        o = n(708),
        a = n(498),
        s = n(893);
      t.proto3 = (0, r.makeProtoRuntime)("proto3", e => new o.InternalFieldList(e, e => (0, s.normalizeFieldInfos)(e, !0)), e => {
        for (const t of e.getType().fields.byMember()) {
          if (t.opt) continue;
          const n = t.localName,
            r = e;
          if (t.repeated) r[n] = [];else switch (t.kind) {
            case "oneof":
              r[n] = {
                case: void 0
              };
              break;
            case "enum":
              r[n] = 0;
              break;
            case "map":
              r[n] = {};
              break;
            case "scalar":
              r[n] = (0, a.scalarZeroValue)(t.T, t.L);
          }
        }
      });
    },
    411(e, t) {
      var n, r;
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.LongType = t.ScalarType = void 0, function (e) {
        e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
      }(n || (t.ScalarType = n = {})), function (e) {
        e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING";
      }(r || (t.LongType = r = {}));
    },
    773(e, t) {
      var n, r;
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.MethodIdempotency = t.MethodKind = void 0, function (e) {
        e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming";
      }(n || (t.MethodKind = n = {})), function (e) {
        e[e.NoSideEffects = 1] = "NoSideEffects", e[e.Idempotent = 2] = "Idempotent";
      }(r || (t.MethodIdempotency = r = {}));
    },
    825(e, t, n) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.toPlainMessage = void 0;
      const r = n(457);
      function o(e) {
        if (!(0, r.isMessage)(e)) return e;
        const t = e.getType(),
          n = {};
        for (const r of t.fields.byMember()) {
          const t = e[r.localName];
          let o;
          if (r.repeated) o = t.map(e => a(e));else if ("map" == r.kind) {
            o = {};
            for (const [e, n] of Object.entries(t)) o[e] = a(n);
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
        return n;
      }
      function a(e) {
        if (void 0 === e) return e;
        if ((0, r.isMessage)(e)) return o(e);
        if (e instanceof Uint8Array) {
          const t = new Uint8Array(e.byteLength);
          return t.set(e), t;
        }
        return e;
      }
      t.toPlainMessage = o;
    }