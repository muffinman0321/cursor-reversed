var $e = w((dl, In) => {
    "use strict";

    var He = E("zlib"),
      wn = Be(),
      fi = An(),
      {
        kStatusCode: kn
      } = he(),
      pi = Buffer[Symbol.species],
      di = Buffer.from([0, 0, 255, 255]),
      at = Symbol("permessage-deflate"),
      ce = Symbol("total-length"),
      Me = Symbol("callback"),
      ge = Symbol("buffers"),
      it = Symbol("error"),
      ot,
      qt = class {
        constructor(t, r, n) {
          if (this._maxPayload = n | 0, this._options = t || {}, this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024, this._isServer = !!r, this._deflate = null, this._inflate = null, this.params = null, !ot) {
            let s = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
            ot = new fi(s);
          }
        }
        static get extensionName() {
          return "permessage-deflate";
        }
        offer() {
          let t = {};
          return this._options.serverNoContextTakeover && (t.server_no_context_takeover = !0), this._options.clientNoContextTakeover && (t.client_no_context_takeover = !0), this._options.serverMaxWindowBits && (t.server_max_window_bits = this._options.serverMaxWindowBits), this._options.clientMaxWindowBits ? t.client_max_window_bits = this._options.clientMaxWindowBits : this._options.clientMaxWindowBits == null && (t.client_max_window_bits = !0), t;
        }
        accept(t) {
          return t = this.normalizeParams(t), this.params = this._isServer ? this.acceptAsServer(t) : this.acceptAsClient(t), this.params;
        }
        cleanup() {
          if (this._inflate && (this._inflate.close(), this._inflate = null), this._deflate) {
            let t = this._deflate[Me];
            this._deflate.close(), this._deflate = null, t && t(new Error("The deflate stream was closed while data was being processed"));
          }
        }
        acceptAsServer(t) {
          let r = this._options,
            n = t.find(s => !(r.serverNoContextTakeover === !1 && s.server_no_context_takeover || s.server_max_window_bits && (r.serverMaxWindowBits === !1 || typeof r.serverMaxWindowBits == "number" && r.serverMaxWindowBits > s.server_max_window_bits) || typeof r.clientMaxWindowBits == "number" && !s.client_max_window_bits));
          if (!n) throw new Error("None of the extension offers can be accepted");
          return r.serverNoContextTakeover && (n.server_no_context_takeover = !0), r.clientNoContextTakeover && (n.client_no_context_takeover = !0), typeof r.serverMaxWindowBits == "number" && (n.server_max_window_bits = r.serverMaxWindowBits), typeof r.clientMaxWindowBits == "number" ? n.client_max_window_bits = r.clientMaxWindowBits : (n.client_max_window_bits === !0 || r.clientMaxWindowBits === !1) && delete n.client_max_window_bits, n;
        }
        acceptAsClient(t) {
          let r = t[0];
          if (this._options.clientNoContextTakeover === !1 && r.client_no_context_takeover) throw new Error('Unexpected parameter "client_no_context_takeover"');
          if (!r.client_max_window_bits) typeof this._options.clientMaxWindowBits == "number" && (r.client_max_window_bits = this._options.clientMaxWindowBits);else if (this._options.clientMaxWindowBits === !1 || typeof this._options.clientMaxWindowBits == "number" && r.client_max_window_bits > this._options.clientMaxWindowBits) throw new Error('Unexpected or invalid parameter "client_max_window_bits"');
          return r;
        }
        normalizeParams(t) {
          return t.forEach(r => {
            Object.keys(r).forEach(n => {
              let s = r[n];
              if (s.length > 1) throw new Error(`Parameter "${n}" must have only a single value`);
              if (s = s[0], n === "client_max_window_bits") {
                if (s !== !0) {
                  let o = +s;
                  if (!Number.isInteger(o) || o < 8 || o > 15) throw new TypeError(`Invalid value for parameter "${n}": ${s}`);
                  s = o;
                } else if (!this._isServer) throw new TypeError(`Invalid value for parameter "${n}": ${s}`);
              } else if (n === "server_max_window_bits") {
                let o = +s;
                if (!Number.isInteger(o) || o < 8 || o > 15) throw new TypeError(`Invalid value for parameter "${n}": ${s}`);
                s = o;
              } else if (n === "client_no_context_takeover" || n === "server_no_context_takeover") {
                if (s !== !0) throw new TypeError(`Invalid value for parameter "${n}": ${s}`);
              } else throw new Error(`Unknown parameter "${n}"`);
              r[n] = s;
            });
          }), t;
        }
        decompress(t, r, n) {
          ot.add(s => {
            this._decompress(t, r, (o, i) => {
              s(), n(o, i);
            });
          });
        }
        compress(t, r, n) {
          ot.add(s => {
            this._compress(t, r, (o, i) => {
              s(), n(o, i);
            });
          });
        }
        _decompress(t, r, n) {
          let s = this._isServer ? "client" : "server";
          if (!this._inflate) {
            let o = `${s}_max_window_bits`,
              i = typeof this.params[o] != "number" ? He.Z_DEFAULT_WINDOWBITS : this.params[o];
            this._inflate = He.createInflateRaw({
              ...this._options.zlibInflateOptions,
              windowBits: i
            }), this._inflate[at] = this, this._inflate[ce] = 0, this._inflate[ge] = [], this._inflate.on("error", gi), this._inflate.on("data", On);
          }
          this._inflate[Me] = n, this._inflate.write(t), r && this._inflate.write(di), this._inflate.flush(() => {
            let o = this._inflate[it];
            if (o) {
              this._inflate.close(), this._inflate = null, n(o);
              return;
            }
            let i = wn.concat(this._inflate[ge], this._inflate[ce]);
            this._inflate._readableState.endEmitted ? (this._inflate.close(), this._inflate = null) : (this._inflate[ce] = 0, this._inflate[ge] = [], r && this.params[`${s}_no_context_takeover`] && this._inflate.reset()), n(null, i);
          });
        }
        _compress(t, r, n) {
          let s = this._isServer ? "server" : "client";
          if (!this._deflate) {
            let o = `${s}_max_window_bits`,
              i = typeof this.params[o] != "number" ? He.Z_DEFAULT_WINDOWBITS : this.params[o];
            this._deflate = He.createDeflateRaw({
              ...this._options.zlibDeflateOptions,
              windowBits: i
            }), this._deflate[ce] = 0, this._deflate[ge] = [], this._deflate.on("data", hi);
          }
          this._deflate[Me] = n, this._deflate.write(t), this._deflate.flush(He.Z_SYNC_FLUSH, () => {
            if (!this._deflate) return;
            let o = wn.concat(this._deflate[ge], this._deflate[ce]);
            r && (o = new pi(o.buffer, o.byteOffset, o.length - 4)), this._deflate[Me] = null, this._deflate[ce] = 0, this._deflate[ge] = [], r && this.params[`${s}_no_context_takeover`] && this._deflate.reset(), n(null, o);
          });
        }
      };
    In.exports = qt;
    function hi(e) {
      this[ge].push(e), this[ce] += e.length;
    }
    function On(e) {
      if (this[ce] += e.length, this[at]._maxPayload < 1 || this[ce] <= this[at]._maxPayload) {
        this[ge].push(e);
        return;
      }
      this[it] = new RangeError("Max payload size exceeded"), this[it].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH", this[it][kn] = 1009, this.removeListener("data", On), this.reset();
    }
    function gi(e) {
      this[at]._inflate = null, e[kn] = 1007, this[Me](e);
    }
  });
  var Fe = w((hl, lt) => {
    "use strict";

    var {
        isUtf8: Nn
      } = E("buffer"),
      mi = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0];
    function _i(e) {
      return e >= 1e3 && e <= 1014 && e !== 1004 && e !== 1005 && e !== 1006 || e >= 3e3 && e <= 4999;
    }
    function Wt(e) {
      let t = e.length,
        r = 0;
      for (; r < t;) if (!(e[r] & 128)) r++;else if ((e[r] & 224) === 192) {
        if (r + 1 === t || (e[r + 1] & 192) !== 128 || (e[r] & 254) === 192) return !1;
        r += 2;
      } else if ((e[r] & 240) === 224) {
        if (r + 2 >= t || (e[r + 1] & 192) !== 128 || (e[r + 2] & 192) !== 128 || e[r] === 224 && (e[r + 1] & 224) === 128 || e[r] === 237 && (e[r + 1] & 224) === 160) return !1;
        r += 3;
      } else if ((e[r] & 248) === 240) {
        if (r + 3 >= t || (e[r + 1] & 192) !== 128 || (e[r + 2] & 192) !== 128 || (e[r + 3] & 192) !== 128 || e[r] === 240 && (e[r + 1] & 240) === 128 || e[r] === 244 && e[r + 1] > 143 || e[r] > 244) return !1;
        r += 4;
      } else return !1;
      return !0;
    }
    lt.exports = {
      isValidStatusCode: _i,
      isValidUTF8: Wt,
      tokenChars: mi
    };
    if (Nn) lt.exports.isValidUTF8 = function (e) {
      return e.length < 24 ? Wt(e) : Nn(e);
    };else if (!process.env.WS_NO_UTF_8_VALIDATE) try {
      let e = E("utf-8-validate");
      lt.exports.isValidUTF8 = function (t) {
        return t.length < 32 ? Wt(t) : e(t);
      };
    } catch {}
  });
  var zt = w((gl, $n) => {
    "use strict";

    var {
        Writable: yi
      } = E("stream"),
      Pn = $e(),
      {
        BINARY_TYPES: xi,
        EMPTY_BUFFER: Ln,
        kStatusCode: bi,
        kWebSocket: Si
      } = he(),
      {
        concat: Gt,
        toArrayBuffer: vi,
        unmask: Ei
      } = Be(),
      {
        isValidStatusCode: Ti,
        isValidUTF8: Dn
      } = Fe(),
      ut = Buffer[Symbol.species],
      J = 0,
      Bn = 1,
      Hn = 2,
      Mn = 3,
      Vt = 4,
      Kt = 5,
      ct = 6,
      Xt = class extends yi {
        constructor(t = {}) {
          super(), this._allowSynchronousEvents = t.allowSynchronousEvents !== void 0 ? t.allowSynchronousEvents : !0, this._binaryType = t.binaryType || xi[0], this._extensions = t.extensions || {}, this._isServer = !!t.isServer, this._maxPayload = t.maxPayload | 0, this._skipUTF8Validation = !!t.skipUTF8Validation, this[Si] = void 0, this._bufferedBytes = 0, this._buffers = [], this._compressed = !1, this._payloadLength = 0, this._mask = void 0, this._fragmented = 0, this._masked = !1, this._fin = !1, this._opcode = 0, this._totalPayloadLength = 0, this._messageLength = 0, this._fragments = [], this._errored = !1, this._loop = !1, this._state = J;
        }
        _write(t, r, n) {
          if (this._opcode === 8 && this._state == J) return n();
          this._bufferedBytes += t.length, this._buffers.push(t), this.startLoop(n);
        }
        consume(t) {
          if (this._bufferedBytes -= t, t === this._buffers[0].length) return this._buffers.shift();
          if (t < this._buffers[0].length) {
            let n = this._buffers[0];
            return this._buffers[0] = new ut(n.buffer, n.byteOffset + t, n.length - t), new ut(n.buffer, n.byteOffset, t);
          }
          let r = Buffer.allocUnsafe(t);
          do {
            let n = this._buffers[0],
              s = r.length - t;
            t >= n.length ? r.set(this._buffers.shift(), s) : (r.set(new Uint8Array(n.buffer, n.byteOffset, t), s), this._buffers[0] = new ut(n.buffer, n.byteOffset + t, n.length - t)), t -= n.length;
          } while (t > 0);
          return r;
        }
        startLoop(t) {
          this._loop = !0;
          do switch (this._state) {
            case J:
              this.getInfo(t);
              break;
            case Bn:
              this.getPayloadLength16(t);
              break;
            case Hn:
              this.getPayloadLength64(t);
              break;
            case Mn:
              this.getMask();
              break;
            case Vt:
              this.getData(t);
              break;
            case Kt:
            case ct:
              this._loop = !1;
              return;
          } while (this._loop);
          this._errored || t();
        }
        getInfo(t) {
          if (this._bufferedBytes < 2) {
            this._loop = !1;
            return;
          }
          let r = this.consume(2);
          if (r[0] & 48) {
            let s = this.createError(RangeError, "RSV2 and RSV3 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_2_3");
            t(s);
            return;
          }
          let n = (r[0] & 64) === 64;
          if (n && !this._extensions[Pn.extensionName]) {
            let s = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
            t(s);
            return;
          }
          if (this._fin = (r[0] & 128) === 128, this._opcode = r[0] & 15, this._payloadLength = r[1] & 127, this._opcode === 0) {
            if (n) {
              let s = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
              t(s);
              return;
            }
            if (!this._fragmented) {
              let s = this.createError(RangeError, "invalid opcode 0", !0, 1002, "WS_ERR_INVALID_OPCODE");
              t(s);
              return;
            }
            this._opcode = this._fragmented;
          } else if (this._opcode === 1 || this._opcode === 2) {
            if (this._fragmented) {
              let s = this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE");
              t(s);
              return;
            }
            this._compressed = n;
          } else if (this._opcode > 7 && this._opcode < 11) {
            if (!this._fin) {
              let s = this.createError(RangeError, "FIN must be set", !0, 1002, "WS_ERR_EXPECTED_FIN");
              t(s);
              return;
            }
            if (n) {
              let s = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
              t(s);
              return;
            }
            if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
              let s = this.createError(RangeError, `invalid payload length ${this._payloadLength}`, !0, 1002, "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH");
              t(s);
              return;
            }
          } else {
            let s = this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE");
            t(s);
            return;
          }
          if (!this._fin && !this._fragmented && (this._fragmented = this._opcode), this._masked = (r[1] & 128) === 128, this._isServer) {
            if (!this._masked) {
              let s = this.createError(RangeError, "MASK must be set", !0, 1002, "WS_ERR_EXPECTED_MASK");
              t(s);
              return;
            }
          } else if (this._masked) {
            let s = this.createError(RangeError, "MASK must be clear", !0, 1002, "WS_ERR_UNEXPECTED_MASK");
            t(s);
            return;
          }
          this._payloadLength === 126 ? this._state = Bn : this._payloadLength === 127 ? this._state = Hn : this.haveLength(t);
        }
        getPayloadLength16(t) {
          if (this._bufferedBytes < 2) {
            this._loop = !1;
            return;
          }
          this._payloadLength = this.consume(2).readUInt16BE(0), this.haveLength(t);
        }
        getPayloadLength64(t) {
          if (this._bufferedBytes < 8) {
            this._loop = !1;
            return;
          }
          let r = this.consume(8),
            n = r.readUInt32BE(0);
          if (n > Math.pow(2, 21) - 1) {
            let s = this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", !1, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH");
            t(s);
            return;
          }
          this._payloadLength = n * Math.pow(2, 32) + r.readUInt32BE(4), this.haveLength(t);
        }
        haveLength(t) {
          if (this._payloadLength && this._opcode < 8 && (this._totalPayloadLength += this._payloadLength, this._totalPayloadLength > this._maxPayload && this._maxPayload > 0)) {
            let r = this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
            t(r);
            return;
          }
          this._masked ? this._state = Mn : this._state = Vt;
        }
        getMask() {
          if (this._bufferedBytes < 4) {
            this._loop = !1;
            return;
          }
          this._mask = this.consume(4), this._state = Vt;
        }
        getData(t) {
          let r = Ln;
          if (this._payloadLength) {
            if (this._bufferedBytes < this._payloadLength) {
              this._loop = !1;
              return;
            }
            r = this.consume(this._payloadLength), this._masked && this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3] && Ei(r, this._mask);
          }
          if (this._opcode > 7) {
            this.controlMessage(r, t);
            return;
          }
          if (this._compressed) {
            this._state = Kt, this.decompress(r, t);
            return;
          }
          r.length && (this._messageLength = this._totalPayloadLength, this._fragments.push(r)), this.dataMessage(t);
        }
        decompress(t, r) {
          this._extensions[Pn.extensionName].decompress(t, this._fin, (s, o) => {
            if (s) return r(s);
            if (o.length) {
              if (this._messageLength += o.length, this._messageLength > this._maxPayload && this._maxPayload > 0) {
                let i = this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
                r(i);
                return;
              }
              this._fragments.push(o);
            }
            this.dataMessage(r), this._state === J && this.startLoop(r);
          });
        }
        dataMessage(t) {
          if (!this._fin) {
            this._state = J;
            return;
          }
          let r = this._messageLength,
            n = this._fragments;
          if (this._totalPayloadLength = 0, this._messageLength = 0, this._fragmented = 0, this._fragments = [], this._opcode === 2) {
            let s;
            this._binaryType === "nodebuffer" ? s = Gt(n, r) : this._binaryType === "arraybuffer" ? s = vi(Gt(n, r)) : s = n, this._allowSynchronousEvents ? (this.emit("message", s, !0), this._state = J) : (this._state = ct, setImmediate(() => {
              this.emit("message", s, !0), this._state = J, this.startLoop(t);
            }));
          } else {
            let s = Gt(n, r);
            if (!this._skipUTF8Validation && !Dn(s)) {
              let o = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
              t(o);
              return;
            }
            this._state === Kt || this._allowSynchronousEvents ? (this.emit("message", s, !1), this._state = J) : (this._state = ct, setImmediate(() => {
              this.emit("message", s, !1), this._state = J, this.startLoop(t);
            }));
          }
        }
        controlMessage(t, r) {
          if (this._opcode === 8) {
            if (t.length === 0) this._loop = !1, this.emit("conclude", 1005, Ln), this.end();else {
              let n = t.readUInt16BE(0);
              if (!Ti(n)) {
                let o = this.createError(RangeError, `invalid status code ${n}`, !0, 1002, "WS_ERR_INVALID_CLOSE_CODE");
                r(o);
                return;
              }
              let s = new ut(t.buffer, t.byteOffset + 2, t.length - 2);
              if (!this._skipUTF8Validation && !Dn(s)) {
                let o = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
                r(o);
                return;
              }
              this._loop = !1, this.emit("conclude", n, s), this.end();
            }
            this._state = J;
            return;
          }
          this._allowSynchronousEvents ? (this.emit(this._opcode === 9 ? "ping" : "pong", t), this._state = J) : (this._state = ct, setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", t), this._state = J, this.startLoop(r);
          }));
        }
        createError(t, r, n, s, o) {
          this._loop = !1, this._errored = !0;
          let i = new t(n ? `Invalid WebSocket frame: ${r}` : r);
          return Error.captureStackTrace(i, this.createError), i.code = o, i[bi] = s, i;
        }
      };
    $n.exports = Xt;
  });
  var Yt = w((_l, jn) => {
    "use strict";

    var {
        Duplex: ml
      } = E("stream"),
      {
        randomFillSync: Ci
      } = E("crypto"),
      Fn = $e(),
      {
        EMPTY_BUFFER: Ri
      } = he(),
      {
        isValidStatusCode: Ai
      } = Fe(),
      {
        mask: Un,
        toBuffer: Ae
      } = Be(),
      te = Symbol("kByteLength"),
      wi = Buffer.alloc(4),
      ft = 8 * 1024,
      be,
      we = ft,
      Qt = class e {
        constructor(t, r, n) {
          this._extensions = r || {}, n && (this._generateMask = n, this._maskBuffer = Buffer.alloc(4)), this._socket = t, this._firstFragment = !0, this._compress = !1, this._bufferedBytes = 0, this._deflating = !1, this._queue = [];
        }
        static frame(t, r) {
          let n,
            s = !1,
            o = 2,
            i = !1;
          r.mask && (n = r.maskBuffer || wi, r.generateMask ? r.generateMask(n) : (we === ft && (be === void 0 && (be = Buffer.alloc(ft)), Ci(be, 0, ft), we = 0), n[0] = be[we++], n[1] = be[we++], n[2] = be[we++], n[3] = be[we++]), i = (n[0] | n[1] | n[2] | n[3]) === 0, o = 6);
          let a;
          typeof t == "string" ? (!r.mask || i) && r[te] !== void 0 ? a = r[te] : (t = Buffer.from(t), a = t.length) : (a = t.length, s = r.mask && r.readOnly && !i);
          let l = a;
          a >= 65536 ? (o += 8, l = 127) : a > 125 && (o += 2, l = 126);
          let u = Buffer.allocUnsafe(s ? a + o : o);
          return u[0] = r.fin ? r.opcode | 128 : r.opcode, r.rsv1 && (u[0] |= 64), u[1] = l, l === 126 ? u.writeUInt16BE(a, 2) : l === 127 && (u[2] = u[3] = 0, u.writeUIntBE(a, 4, 6)), r.mask ? (u[1] |= 128, u[o - 4] = n[0], u[o - 3] = n[1], u[o - 2] = n[2], u[o - 1] = n[3], i ? [u, t] : s ? (Un(t, n, u, o, a), [u]) : (Un(t, n, t, 0, a), [u, t])) : [u, t];
        }
        close(t, r, n, s) {
          let o;
          if (t === void 0) o = Ri;else {
            if (typeof t != "number" || !Ai(t)) throw new TypeError("First argument must be a valid error code number");
            if (r === void 0 || !r.length) o = Buffer.allocUnsafe(2), o.writeUInt16BE(t, 0);else {
              let a = Buffer.byteLength(r);
              if (a > 123) throw new RangeError("The message must not be greater than 123 bytes");
              o = Buffer.allocUnsafe(2 + a), o.writeUInt16BE(t, 0), typeof r == "string" ? o.write(r, 2) : o.set(r, 2);
            }
          }
          let i = {
            [te]: o.length,
            fin: !0,
            generateMask: this._generateMask,
            mask: n,
            maskBuffer: this._maskBuffer,
            opcode: 8,
            readOnly: !1,
            rsv1: !1
          };
          this._deflating ? this.enqueue([this.dispatch, o, !1, i, s]) : this.sendFrame(e.frame(o, i), s);
        }
        ping(t, r, n) {
          let s, o;
          if (typeof t == "string" ? (s = Buffer.byteLength(t), o = !1) : (t = Ae(t), s = t.length, o = Ae.readOnly), s > 125) throw new RangeError("The data size must not be greater than 125 bytes");
          let i = {
            [te]: s,
            fin: !0,
            generateMask: this._generateMask,
            mask: r,
            maskBuffer: this._maskBuffer,
            opcode: 9,
            readOnly: o,
            rsv1: !1
          };
          this._deflating ? this.enqueue([this.dispatch, t, !1, i, n]) : this.sendFrame(e.frame(t, i), n);
        }
        pong(t, r, n) {
          let s, o;
          if (typeof t == "string" ? (s = Buffer.byteLength(t), o = !1) : (t = Ae(t), s = t.length, o = Ae.readOnly), s > 125) throw new RangeError("The data size must not be greater than 125 bytes");
          let i = {
            [te]: s,
            fin: !0,
            generateMask: this._generateMask,
            mask: r,
            maskBuffer: this._maskBuffer,
            opcode: 10,
            readOnly: o,
            rsv1: !1
          };
          this._deflating ? this.enqueue([this.dispatch, t, !1, i, n]) : this.sendFrame(e.frame(t, i), n);
        }
        send(t, r, n) {
          let s = this._extensions[Fn.extensionName],
            o = r.binary ? 2 : 1,
            i = r.compress,
            a,
            l;
          if (typeof t == "string" ? (a = Buffer.byteLength(t), l = !1) : (t = Ae(t), a = t.length, l = Ae.readOnly), this._firstFragment ? (this._firstFragment = !1, i && s && s.params[s._isServer ? "server_no_context_takeover" : "client_no_context_takeover"] && (i = a >= s._threshold), this._compress = i) : (i = !1, o = 0), r.fin && (this._firstFragment = !0), s) {
            let u = {
              [te]: a,
              fin: r.fin,
              generateMask: this._generateMask,
              mask: r.mask,
              maskBuffer: this._maskBuffer,
              opcode: o,
              readOnly: l,
              rsv1: i
            };
            this._deflating ? this.enqueue([this.dispatch, t, this._compress, u, n]) : this.dispatch(t, this._compress, u, n);
          } else this.sendFrame(e.frame(t, {
            [te]: a,
            fin: r.fin,
            generateMask: this._generateMask,
            mask: r.mask,
            maskBuffer: this._maskBuffer,
            opcode: o,
            readOnly: l,
            rsv1: !1
          }), n);
        }
        dispatch(t, r, n, s) {
          if (!r) {
            this.sendFrame(e.frame(t, n), s);
            return;
          }
          let o = this._extensions[Fn.extensionName];
          this._bufferedBytes += n[te], this._deflating = !0, o.compress(t, n.fin, (i, a) => {
            if (this._socket.destroyed) {
              let l = new Error("The socket was closed while data was being compressed");
              typeof s == "function" && s(l);
              for (let u = 0; u < this._queue.length; u++) {
                let c = this._queue[u],
                  g = c[c.length - 1];
                typeof g == "function" && g(l);
              }
              return;
            }
            this._bufferedBytes -= n[te], this._deflating = !1, n.readOnly = !1, this.sendFrame(e.frame(a, n), s), this.dequeue();
          });
        }
        dequeue() {
          for (; !this._deflating && this._queue.length;) {
            let t = this._queue.shift();
            this._bufferedBytes -= t[3][te], Reflect.apply(t[0], this, t.slice(1));
          }
        }
        enqueue(t) {
          this._bufferedBytes += t[3][te], this._queue.push(t);
        }
        sendFrame(t, r) {
          t.length === 2 ? (this._socket.cork(), this._socket.write(t[0]), this._socket.write(t[1], r), this._socket.uncork()) : this._socket.write(t[0], r);
        }
      };
    jn.exports = Qt;
  });
  var Yn = w((yl, Qn) => {
    "use strict";

    var {
        kForOnEventAttribute: Ue,
        kListener: Zt
      } = he(),
      qn = Symbol("kCode"),
      Wn = Symbol("kData"),
      Gn = Symbol("kError"),
      Vn = Symbol("kMessage"),
      Kn = Symbol("kReason"),
      ke = Symbol("kTarget"),
      Xn = Symbol("kType"),
      zn = Symbol("kWasClean"),
      fe = class {
        constructor(t) {
          this[ke] = null, this[Xn] = t;
        }
        get target() {
          return this[ke];
        }
        get type() {
          return this[Xn];
        }
      };
    Object.defineProperty(fe.prototype, "target", {
      enumerable: !0
    });
    Object.defineProperty(fe.prototype, "type", {
      enumerable: !0
    });
    var Se = class extends fe {
      constructor(t, r = {}) {
        super(t), this[qn] = r.code === void 0 ? 0 : r.code, this[Kn] = r.reason === void 0 ? "" : r.reason, this[zn] = r.wasClean === void 0 ? !1 : r.wasClean;
      }
      get code() {
        return this[qn];
      }
      get reason() {
        return this[Kn];
      }
      get wasClean() {
        return this[zn];
      }
    };
    Object.defineProperty(Se.prototype, "code", {
      enumerable: !0
    });
    Object.defineProperty(Se.prototype, "reason", {
      enumerable: !0
    });
    Object.defineProperty(Se.prototype, "wasClean", {
      enumerable: !0
    });
    var Oe = class extends fe {
      constructor(t, r = {}) {
        super(t), this[Gn] = r.error === void 0 ? null : r.error, this[Vn] = r.message === void 0 ? "" : r.message;
      }
      get error() {
        return this[Gn];
      }
      get message() {
        return this[Vn];
      }
    };
    Object.defineProperty(Oe.prototype, "error", {
      enumerable: !0
    });
    Object.defineProperty(Oe.prototype, "message", {
      enumerable: !0
    });
    var je = class extends fe {
      constructor(t, r = {}) {
        super(t), this[Wn] = r.data === void 0 ? null : r.data;
      }
      get data() {
        return this[Wn];
      }
    };
    Object.defineProperty(je.prototype, "data", {
      enumerable: !0
    });
    var ki = {
      addEventListener(e, t, r = {}) {
        for (let s of this.listeners(e)) if (!r[Ue] && s[Zt] === t && !s[Ue]) return;
        let n;
        if (e === "message") n = function (o, i) {
          let a = new je("message", {
            data: i ? o : o.toString()
          });
          a[ke] = this, pt(t, this, a);
        };else if (e === "close") n = function (o, i) {
          let a = new Se("close", {
            code: o,
            reason: i.toString(),
            wasClean: this._closeFrameReceived && this._closeFrameSent
          });
          a[ke] = this, pt(t, this, a);
        };else if (e === "error") n = function (o) {
          let i = new Oe("error", {
            error: o,
            message: o.message
          });
          i[ke] = this, pt(t, this, i);
        };else if (e === "open") n = function () {
          let o = new fe("open");
          o[ke] = this, pt(t, this, o);
        };else return;
        n[Ue] = !!r[Ue], n[Zt] = t, r.once ? this.once(e, n) : this.on(e, n);
      },
      removeEventListener(e, t) {
        for (let r of this.listeners(e)) if (r[Zt] === t && !r[Ue]) {
          this.removeListener(e, r);
          break;
        }
      }
    };
    Qn.exports = {
      CloseEvent: Se,
      ErrorEvent: Oe,
      Event: fe,
      EventTarget: ki,
      MessageEvent: je
    };
    function pt(e, t, r) {
      typeof e == "object" && e.handleEvent ? e.handleEvent.call(e, r) : e.call(t, r);
    }
  });
  var Jt = w((xl, Zn) => {
    "use strict";

    var {
      tokenChars: qe
    } = Fe();
    function ae(e, t, r) {
      e[t] === void 0 ? e[t] = [r] : e[t].push(r);
    }
    function Oi(e) {
      let t = Object.create(null),
        r = Object.create(null),
        n = !1,
        s = !1,
        o = !1,
        i,
        a,
        l = -1,
        u = -1,
        c = -1,
        g = 0;
      for (; g < e.length; g++) if (u = e.charCodeAt(g), i === void 0) {
        if (c === -1 && qe[u] === 1) l === -1 && (l = g);else if (g !== 0 && (u === 32 || u === 9)) c === -1 && l !== -1 && (c = g);else if (u === 59 || u === 44) {
          if (l === -1) throw new SyntaxError(`Unexpected character at index ${g}`);
          c === -1 && (c = g);
          let b = e.slice(l, c);
          u === 44 ? (ae(t, b, r), r = Object.create(null)) : i = b, l = c = -1;
        } else throw new SyntaxError(`Unexpected character at index ${g}`);
      } else if (a === void 0) {
        if (c === -1 && qe[u] === 1) l === -1 && (l = g);else if (u === 32 || u === 9) c === -1 && l !== -1 && (c = g);else if (u === 59 || u === 44) {
          if (l === -1) throw new SyntaxError(`Unexpected character at index ${g}`);
          c === -1 && (c = g), ae(r, e.slice(l, c), !0), u === 44 && (ae(t, i, r), r = Object.create(null), i = void 0), l = c = -1;
        } else if (u === 61 && l !== -1 && c === -1) a = e.slice(l, g), l = c = -1;else throw new SyntaxError(`Unexpected character at index ${g}`);
      } else if (s) {
        if (qe[u] !== 1) throw new SyntaxError(`Unexpected character at index ${g}`);
        l === -1 ? l = g : n || (n = !0), s = !1;
      } else if (o) {
        if (qe[u] === 1) l === -1 && (l = g);else if (u === 34 && l !== -1) o = !1, c = g;else if (u === 92) s = !0;else throw new SyntaxError(`Unexpected character at index ${g}`);
      } else if (u === 34 && e.charCodeAt(g - 1) === 61) o = !0;else if (c === -1 && qe[u] === 1) l === -1 && (l = g);else if (l !== -1 && (u === 32 || u === 9)) c === -1 && (c = g);else if (u === 59 || u === 44) {
        if (l === -1) throw new SyntaxError(`Unexpected character at index ${g}`);
        c === -1 && (c = g);
        let b = e.slice(l, c);
        n && (b = b.replace(/\\/g, ""), n = !1), ae(r, a, b), u === 44 && (ae(t, i, r), r = Object.create(null), i = void 0), a = void 0, l = c = -1;
      } else throw new SyntaxError(`Unexpected character at index ${g}`);
      if (l === -1 || o || u === 32 || u === 9) throw new SyntaxError("Unexpected end of input");
      c === -1 && (c = g);
      let p = e.slice(l, c);
      return i === void 0 ? ae(t, p, r) : (a === void 0 ? ae(r, p, !0) : n ? ae(r, a, p.replace(/\\/g, "")) : ae(r, a, p), ae(t, i, r)), t;
    }
    function Ii(e) {
      return Object.keys(e).map(t => {
        let r = e[t];
        return Array.isArray(r) || (r = [r]), r.map(n => [t].concat(Object.keys(n).map(s => {
          let o = n[s];
          return Array.isArray(o) || (o = [o]), o.map(i => i === !0 ? s : `${s}=${i}`).join("; ");
        })).join("; ")).join(", ");
      }).join(", ");
    }
    Zn.exports = {
      format: Ii,
      parse: Oi
    };
  });