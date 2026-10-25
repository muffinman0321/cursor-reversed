var jd = y((ife, CR) => {
  "use strict";

  var Ud = require("zlib"),
    SR = Bd(),
    qz = _R(),
    {
      kStatusCode: ER
    } = as(),
    Gz = Buffer[Symbol.species],
    Kz = Buffer.from([0, 0, 255, 255]),
    og = Symbol("permessage-deflate"),
    Ho = Symbol("total-length"),
    Wd = Symbol("callback"),
    cs = Symbol("buffers"),
    ig = Symbol("error"),
    ng,
    u_ = class {
      constructor(e, t, n) {
        if (this._maxPayload = n | 0, this._options = e || {}, this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024, this._isServer = !!t, this._deflate = null, this._inflate = null, this.params = null, !ng) {
          let i = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          ng = new qz(i);
        }
      }
      static get extensionName() {
        return "permessage-deflate";
      }
      offer() {
        let e = {};
        return this._options.serverNoContextTakeover && (e.server_no_context_takeover = !0), this._options.clientNoContextTakeover && (e.client_no_context_takeover = !0), this._options.serverMaxWindowBits && (e.server_max_window_bits = this._options.serverMaxWindowBits), this._options.clientMaxWindowBits ? e.client_max_window_bits = this._options.clientMaxWindowBits : this._options.clientMaxWindowBits == null && (e.client_max_window_bits = !0), e;
      }
      accept(e) {
        return e = this.normalizeParams(e), this.params = this._isServer ? this.acceptAsServer(e) : this.acceptAsClient(e), this.params;
      }
      cleanup() {
        if (this._inflate && (this._inflate.close(), this._inflate = null), this._deflate) {
          let e = this._deflate[Wd];
          this._deflate.close(), this._deflate = null, e && e(new Error("The deflate stream was closed while data was being processed"));
        }
      }
      acceptAsServer(e) {
        let t = this._options,
          n = e.find(i => !(t.serverNoContextTakeover === !1 && i.server_no_context_takeover || i.server_max_window_bits && (t.serverMaxWindowBits === !1 || typeof t.serverMaxWindowBits == "number" && t.serverMaxWindowBits > i.server_max_window_bits) || typeof t.clientMaxWindowBits == "number" && !i.client_max_window_bits));
        if (!n) throw new Error("None of the extension offers can be accepted");
        return t.serverNoContextTakeover && (n.server_no_context_takeover = !0), t.clientNoContextTakeover && (n.client_no_context_takeover = !0), typeof t.serverMaxWindowBits == "number" && (n.server_max_window_bits = t.serverMaxWindowBits), typeof t.clientMaxWindowBits == "number" ? n.client_max_window_bits = t.clientMaxWindowBits : (n.client_max_window_bits === !0 || t.clientMaxWindowBits === !1) && delete n.client_max_window_bits, n;
      }
      acceptAsClient(e) {
        let t = e[0];
        if (this._options.clientNoContextTakeover === !1 && t.client_no_context_takeover) throw new Error('Unexpected parameter "client_no_context_takeover"');
        if (!t.client_max_window_bits) typeof this._options.clientMaxWindowBits == "number" && (t.client_max_window_bits = this._options.clientMaxWindowBits);else if (this._options.clientMaxWindowBits === !1 || typeof this._options.clientMaxWindowBits == "number" && t.client_max_window_bits > this._options.clientMaxWindowBits) throw new Error('Unexpected or invalid parameter "client_max_window_bits"');
        return t;
      }
      normalizeParams(e) {
        return e.forEach(t => {
          Object.keys(t).forEach(n => {
            let i = t[n];
            if (i.length > 1) throw new Error(`Parameter "${n}" must have only a single value`);
            if (i = i[0], n === "client_max_window_bits") {
              if (i !== !0) {
                let o = +i;
                if (!Number.isInteger(o) || o < 8 || o > 15) throw new TypeError(`Invalid value for parameter "${n}": ${i}`);
                i = o;
              } else if (!this._isServer) throw new TypeError(`Invalid value for parameter "${n}": ${i}`);
            } else if (n === "server_max_window_bits") {
              let o = +i;
              if (!Number.isInteger(o) || o < 8 || o > 15) throw new TypeError(`Invalid value for parameter "${n}": ${i}`);
              i = o;
            } else if (n === "client_no_context_takeover" || n === "server_no_context_takeover") {
              if (i !== !0) throw new TypeError(`Invalid value for parameter "${n}": ${i}`);
            } else throw new Error(`Unknown parameter "${n}"`);
            t[n] = i;
          });
        }), e;
      }
      decompress(e, t, n) {
        ng.add(i => {
          this._decompress(e, t, (o, s) => {
            i(), n(o, s);
          });
        });
      }
      compress(e, t, n) {
        ng.add(i => {
          this._compress(e, t, (o, s) => {
            i(), n(o, s);
          });
        });
      }
      _decompress(e, t, n) {
        let i = this._isServer ? "client" : "server";
        if (!this._inflate) {
          let o = `${i}_max_window_bits`,
            s = typeof this.params[o] != "number" ? Ud.Z_DEFAULT_WINDOWBITS : this.params[o];
          this._inflate = Ud.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits: s
          }), this._inflate[og] = this, this._inflate[Ho] = 0, this._inflate[cs] = [], this._inflate.on("error", zz), this._inflate.on("data", PR);
        }
        this._inflate[Wd] = n, this._inflate.write(e), t && this._inflate.write(Kz), this._inflate.flush(() => {
          let o = this._inflate[ig];
          if (o) {
            this._inflate.close(), this._inflate = null, n(o);
            return;
          }
          let s = SR.concat(this._inflate[cs], this._inflate[Ho]);
          this._inflate._readableState.endEmitted ? (this._inflate.close(), this._inflate = null) : (this._inflate[Ho] = 0, this._inflate[cs] = [], t && this.params[`${i}_no_context_takeover`] && this._inflate.reset()), n(null, s);
        });
      }
      _compress(e, t, n) {
        let i = this._isServer ? "server" : "client";
        if (!this._deflate) {
          let o = `${i}_max_window_bits`,
            s = typeof this.params[o] != "number" ? Ud.Z_DEFAULT_WINDOWBITS : this.params[o];
          this._deflate = Ud.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits: s
          }), this._deflate[Ho] = 0, this._deflate[cs] = [], this._deflate.on("data", Xz);
        }
        this._deflate[Wd] = n, this._deflate.write(e), this._deflate.flush(Ud.Z_SYNC_FLUSH, () => {
          if (!this._deflate) return;
          let o = SR.concat(this._deflate[cs], this._deflate[Ho]);
          t && (o = new Gz(o.buffer, o.byteOffset, o.length - 4)), this._deflate[Wd] = null, this._deflate[Ho] = 0, this._deflate[cs] = [], t && this.params[`${i}_no_context_takeover`] && this._deflate.reset(), n(null, o);
        });
      }
    };
  CR.exports = u_;
  function Xz(r) {
    this[cs].push(r), this[Ho] += r.length;
  }
  function PR(r) {
    if (this[Ho] += r.length, this[og]._maxPayload < 1 || this[Ho] <= this[og]._maxPayload) {
      this[cs].push(r);
      return;
    }
    this[ig] = new RangeError("Max payload size exceeded"), this[ig].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH", this[ig][ER] = 1009, this.removeListener("data", PR), this.reset();
  }
  function zz(r) {
    this[og]._inflate = null, r[ER] = 1007, this[Wd](r);
  }
});
var Vd = y((ofe, sg) => {
  "use strict";

  var {
      isUtf8: xR
    } = require("buffer"),
    Jz = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0];
  function Yz(r) {
    return r >= 1e3 && r <= 1014 && r !== 1004 && r !== 1005 && r !== 1006 || r >= 3e3 && r <= 4999;
  }
  function l_(r) {
    let e = r.length,
      t = 0;
    for (; t < e;) if (!(r[t] & 128)) t++;else if ((r[t] & 224) === 192) {
      if (t + 1 === e || (r[t + 1] & 192) !== 128 || (r[t] & 254) === 192) return !1;
      t += 2;
    } else if ((r[t] & 240) === 224) {
      if (t + 2 >= e || (r[t + 1] & 192) !== 128 || (r[t + 2] & 192) !== 128 || r[t] === 224 && (r[t + 1] & 224) === 128 || r[t] === 237 && (r[t + 1] & 224) === 160) return !1;
      t += 3;
    } else if ((r[t] & 248) === 240) {
      if (t + 3 >= e || (r[t + 1] & 192) !== 128 || (r[t + 2] & 192) !== 128 || (r[t + 3] & 192) !== 128 || r[t] === 240 && (r[t + 1] & 240) === 128 || r[t] === 244 && r[t + 1] > 143 || r[t] > 244) return !1;
      t += 4;
    } else return !1;
    return !0;
  }
  sg.exports = {
    isValidStatusCode: Yz,
    isValidUTF8: l_,
    tokenChars: Jz
  };
  if (xR) sg.exports.isValidUTF8 = function (r) {
    return r.length < 24 ? l_(r) : xR(r);
  };else if (!process.env.WS_NO_UTF_8_VALIDATE) try {
    let r = require("utf-8-validate");
    sg.exports.isValidUTF8 = function (e) {
      return e.length < 32 ? l_(e) : r(e);
    };
  } catch {}
});
var m_ = y((sfe, MR) => {
  "use strict";

  var {
      Writable: Qz
    } = require("stream"),
    DR = jd(),
    {
      BINARY_TYPES: Zz,
      EMPTY_BUFFER: LR,
      kStatusCode: eJ,
      kWebSocket: tJ
    } = as(),
    {
      concat: p_,
      toArrayBuffer: rJ,
      unmask: nJ
    } = Bd(),
    {
      isValidStatusCode: iJ,
      isValidUTF8: TR
    } = Vd(),
    ag = Buffer[Symbol.species],
    Hn = 0,
    $R = 1,
    kR = 2,
    RR = 3,
    d_ = 4,
    f_ = 5,
    cg = 6,
    h_ = class extends Qz {
      constructor(e = {}) {
        super(), this._allowSynchronousEvents = e.allowSynchronousEvents !== void 0 ? e.allowSynchronousEvents : !0, this._binaryType = e.binaryType || Zz[0], this._extensions = e.extensions || {}, this._isServer = !!e.isServer, this._maxPayload = e.maxPayload | 0, this._skipUTF8Validation = !!e.skipUTF8Validation, this[tJ] = void 0, this._bufferedBytes = 0, this._buffers = [], this._compressed = !1, this._payloadLength = 0, this._mask = void 0, this._fragmented = 0, this._masked = !1, this._fin = !1, this._opcode = 0, this._totalPayloadLength = 0, this._messageLength = 0, this._fragments = [], this._errored = !1, this._loop = !1, this._state = Hn;
      }
      _write(e, t, n) {
        if (this._opcode === 8 && this._state == Hn) return n();
        this._bufferedBytes += e.length, this._buffers.push(e), this.startLoop(n);
      }
      consume(e) {
        if (this._bufferedBytes -= e, e === this._buffers[0].length) return this._buffers.shift();
        if (e < this._buffers[0].length) {
          let n = this._buffers[0];
          return this._buffers[0] = new ag(n.buffer, n.byteOffset + e, n.length - e), new ag(n.buffer, n.byteOffset, e);
        }
        let t = Buffer.allocUnsafe(e);
        do {
          let n = this._buffers[0],
            i = t.length - e;
          e >= n.length ? t.set(this._buffers.shift(), i) : (t.set(new Uint8Array(n.buffer, n.byteOffset, e), i), this._buffers[0] = new ag(n.buffer, n.byteOffset + e, n.length - e)), e -= n.length;
        } while (e > 0);
        return t;
      }
      startLoop(e) {
        this._loop = !0;
        do switch (this._state) {
          case Hn:
            this.getInfo(e);
            break;
          case $R:
            this.getPayloadLength16(e);
            break;
          case kR:
            this.getPayloadLength64(e);
            break;
          case RR:
            this.getMask();
            break;
          case d_:
            this.getData(e);
            break;
          case f_:
          case cg:
            this._loop = !1;
            return;
        } while (this._loop);
        this._errored || e();
      }
      getInfo(e) {
        if (this._bufferedBytes < 2) {
          this._loop = !1;
          return;
        }
        let t = this.consume(2);
        if (t[0] & 48) {
          let i = this.createError(RangeError, "RSV2 and RSV3 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_2_3");
          e(i);
          return;
        }
        let n = (t[0] & 64) === 64;
        if (n && !this._extensions[DR.extensionName]) {
          let i = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
          e(i);
          return;
        }
        if (this._fin = (t[0] & 128) === 128, this._opcode = t[0] & 15, this._payloadLength = t[1] & 127, this._opcode === 0) {
          if (n) {
            let i = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
            e(i);
            return;
          }
          if (!this._fragmented) {
            let i = this.createError(RangeError, "invalid opcode 0", !0, 1002, "WS_ERR_INVALID_OPCODE");
            e(i);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            let i = this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE");
            e(i);
            return;
          }
          this._compressed = n;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            let i = this.createError(RangeError, "FIN must be set", !0, 1002, "WS_ERR_EXPECTED_FIN");
            e(i);
            return;
          }
          if (n) {
            let i = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
            e(i);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            let i = this.createError(RangeError, `invalid payload length ${this._payloadLength}`, !0, 1002, "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH");
            e(i);
            return;
          }
        } else {
          let i = this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE");
          e(i);
          return;
        }
        if (!this._fin && !this._fragmented && (this._fragmented = this._opcode), this._masked = (t[1] & 128) === 128, this._isServer) {
          if (!this._masked) {
            let i = this.createError(RangeError, "MASK must be set", !0, 1002, "WS_ERR_EXPECTED_MASK");
            e(i);
            return;
          }
        } else if (this._masked) {
          let i = this.createError(RangeError, "MASK must be clear", !0, 1002, "WS_ERR_UNEXPECTED_MASK");
          e(i);
          return;
        }
        this._payloadLength === 126 ? this._state = $R : this._payloadLength === 127 ? this._state = kR : this.haveLength(e);
      }
      getPayloadLength16(e) {
        if (this._bufferedBytes < 2) {
          this._loop = !1;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0), this.haveLength(e);
      }
      getPayloadLength64(e) {
        if (this._bufferedBytes < 8) {
          this._loop = !1;
          return;
        }
        let t = this.consume(8),
          n = t.readUInt32BE(0);
        if (n > Math.pow(2, 21) - 1) {
          let i = this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", !1, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH");
          e(i);
          return;
        }
        this._payloadLength = n * Math.pow(2, 32) + t.readUInt32BE(4), this.haveLength(e);
      }
      haveLength(e) {
        if (this._payloadLength && this._opcode < 8 && (this._totalPayloadLength += this._payloadLength, this._totalPayloadLength > this._maxPayload && this._maxPayload > 0)) {
          let t = this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
          e(t);
          return;
        }
        this._masked ? this._state = RR : this._state = d_;
      }
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = !1;
          return;
        }
        this._mask = this.consume(4), this._state = d_;
      }
      getData(e) {
        let t = LR;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = !1;
            return;
          }
          t = this.consume(this._payloadLength), this._masked && this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3] && nJ(t, this._mask);
        }
        if (this._opcode > 7) {
          this.controlMessage(t, e);
          return;
        }
        if (this._compressed) {
          this._state = f_, this.decompress(t, e);
          return;
        }
        t.length && (this._messageLength = this._totalPayloadLength, this._fragments.push(t)), this.dataMessage(e);
      }
      decompress(e, t) {
        this._extensions[DR.extensionName].decompress(e, this._fin, (i, o) => {
          if (i) return t(i);
          if (o.length) {
            if (this._messageLength += o.length, this._messageLength > this._maxPayload && this._maxPayload > 0) {
              let s = this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
              t(s);
              return;
            }
            this._fragments.push(o);
          }
          this.dataMessage(t), this._state === Hn && this.startLoop(t);
        });
      }
      dataMessage(e) {
        if (!this._fin) {
          this._state = Hn;
          return;
        }
        let t = this._messageLength,
          n = this._fragments;
        if (this._totalPayloadLength = 0, this._messageLength = 0, this._fragmented = 0, this._fragments = [], this._opcode === 2) {
          let i;
          this._binaryType === "nodebuffer" ? i = p_(n, t) : this._binaryType === "arraybuffer" ? i = rJ(p_(n, t)) : i = n, this._allowSynchronousEvents ? (this.emit("message", i, !0), this._state = Hn) : (this._state = cg, setImmediate(() => {
            this.emit("message", i, !0), this._state = Hn, this.startLoop(e);
          }));
        } else {
          let i = p_(n, t);
          if (!this._skipUTF8Validation && !TR(i)) {
            let o = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
            e(o);
            return;
          }
          this._state === f_ || this._allowSynchronousEvents ? (this.emit("message", i, !1), this._state = Hn) : (this._state = cg, setImmediate(() => {
            this.emit("message", i, !1), this._state = Hn, this.startLoop(e);
          }));
        }
      }
      controlMessage(e, t) {
        if (this._opcode === 8) {
          if (e.length === 0) this._loop = !1, this.emit("conclude", 1005, LR), this.end();else {
            let n = e.readUInt16BE(0);
            if (!iJ(n)) {
              let o = this.createError(RangeError, `invalid status code ${n}`, !0, 1002, "WS_ERR_INVALID_CLOSE_CODE");
              t(o);
              return;
            }
            let i = new ag(e.buffer, e.byteOffset + 2, e.length - 2);
            if (!this._skipUTF8Validation && !TR(i)) {
              let o = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
              t(o);
              return;
            }
            this._loop = !1, this.emit("conclude", n, i), this.end();
          }
          this._state = Hn;
          return;
        }
        this._allowSynchronousEvents ? (this.emit(this._opcode === 9 ? "ping" : "pong", e), this._state = Hn) : (this._state = cg, setImmediate(() => {
          this.emit(this._opcode === 9 ? "ping" : "pong", e), this._state = Hn, this.startLoop(t);
        }));
      }
      createError(e, t, n, i, o) {
        this._loop = !1, this._errored = !0;
        let s = new e(n ? `Invalid WebSocket frame: ${t}` : t);
        return Error.captureStackTrace(s, this.createError), s.code = o, s[eJ] = i, s;
      }
    };
  MR.exports = h_;
});
var g_ = y((cfe, FR) => {
  "use strict";

  var {
      Duplex: afe
    } = require("stream"),
    {
      randomFillSync: oJ
    } = require("crypto"),
    OR = jd(),
    {
      EMPTY_BUFFER: sJ
    } = as(),
    {
      isValidStatusCode: aJ
    } = Vd(),
    {
      mask: NR,
      toBuffer: Du
    } = Bd(),
    qn = Symbol("kByteLength"),
    cJ = Buffer.alloc(4),
    ug = 8 * 1024,
    La,
    Lu = ug,
    H_ = class r {
      constructor(e, t, n) {
        this._extensions = t || {}, n && (this._generateMask = n, this._maskBuffer = Buffer.alloc(4)), this._socket = e, this._firstFragment = !0, this._compress = !1, this._bufferedBytes = 0, this._deflating = !1, this._queue = [];
      }
      static frame(e, t) {
        let n,
          i = !1,
          o = 2,
          s = !1;
        t.mask && (n = t.maskBuffer || cJ, t.generateMask ? t.generateMask(n) : (Lu === ug && (La === void 0 && (La = Buffer.alloc(ug)), oJ(La, 0, ug), Lu = 0), n[0] = La[Lu++], n[1] = La[Lu++], n[2] = La[Lu++], n[3] = La[Lu++]), s = (n[0] | n[1] | n[2] | n[3]) === 0, o = 6);
        let a;
        typeof e == "string" ? (!t.mask || s) && t[qn] !== void 0 ? a = t[qn] : (e = Buffer.from(e), a = e.length) : (a = e.length, i = t.mask && t.readOnly && !s);
        let c = a;
        a >= 65536 ? (o += 8, c = 127) : a > 125 && (o += 2, c = 126);
        let u = Buffer.allocUnsafe(i ? a + o : o);
        return u[0] = t.fin ? t.opcode | 128 : t.opcode, t.rsv1 && (u[0] |= 64), u[1] = c, c === 126 ? u.writeUInt16BE(a, 2) : c === 127 && (u[2] = u[3] = 0, u.writeUIntBE(a, 4, 6)), t.mask ? (u[1] |= 128, u[o - 4] = n[0], u[o - 3] = n[1], u[o - 2] = n[2], u[o - 1] = n[3], s ? [u, e] : i ? (NR(e, n, u, o, a), [u]) : (NR(e, n, e, 0, a), [u, e])) : [u, e];
      }
      close(e, t, n, i) {
        let o;
        if (e === void 0) o = sJ;else {
          if (typeof e != "number" || !aJ(e)) throw new TypeError("First argument must be a valid error code number");
          if (t === void 0 || !t.length) o = Buffer.allocUnsafe(2), o.writeUInt16BE(e, 0);else {
            let a = Buffer.byteLength(t);
            if (a > 123) throw new RangeError("The message must not be greater than 123 bytes");
            o = Buffer.allocUnsafe(2 + a), o.writeUInt16BE(e, 0), typeof t == "string" ? o.write(t, 2) : o.set(t, 2);
          }
        }
        let s = {
          [qn]: o.length,
          fin: !0,
          generateMask: this._generateMask,
          mask: n,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: !1,
          rsv1: !1
        };
        this._deflating ? this.enqueue([this.dispatch, o, !1, s, i]) : this.sendFrame(r.frame(o, s), i);
      }
      ping(e, t, n) {
        let i, o;
        if (typeof e == "string" ? (i = Buffer.byteLength(e), o = !1) : (e = Du(e), i = e.length, o = Du.readOnly), i > 125) throw new RangeError("The data size must not be greater than 125 bytes");
        let s = {
          [qn]: i,
          fin: !0,
          generateMask: this._generateMask,
          mask: t,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly: o,
          rsv1: !1
        };
        this._deflating ? this.enqueue([this.dispatch, e, !1, s, n]) : this.sendFrame(r.frame(e, s), n);
      }
      pong(e, t, n) {
        let i, o;
        if (typeof e == "string" ? (i = Buffer.byteLength(e), o = !1) : (e = Du(e), i = e.length, o = Du.readOnly), i > 125) throw new RangeError("The data size must not be greater than 125 bytes");
        let s = {
          [qn]: i,
          fin: !0,
          generateMask: this._generateMask,
          mask: t,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly: o,
          rsv1: !1
        };
        this._deflating ? this.enqueue([this.dispatch, e, !1, s, n]) : this.sendFrame(r.frame(e, s), n);
      }
      send(e, t, n) {
        let i = this._extensions[OR.extensionName],
          o = t.binary ? 2 : 1,
          s = t.compress,
          a,
          c;
        if (typeof e == "string" ? (a = Buffer.byteLength(e), c = !1) : (e = Du(e), a = e.length, c = Du.readOnly), this._firstFragment ? (this._firstFragment = !1, s && i && i.params[i._isServer ? "server_no_context_takeover" : "client_no_context_takeover"] && (s = a >= i._threshold), this._compress = s) : (s = !1, o = 0), t.fin && (this._firstFragment = !0), i) {
          let u = {
            [qn]: a,
            fin: t.fin,
            generateMask: this._generateMask,
            mask: t.mask,
            maskBuffer: this._maskBuffer,
            opcode: o,
            readOnly: c,
            rsv1: s
          };
          this._deflating ? this.enqueue([this.dispatch, e, this._compress, u, n]) : this.dispatch(e, this._compress, u, n);
        } else this.sendFrame(r.frame(e, {
          [qn]: a,
          fin: t.fin,
          generateMask: this._generateMask,
          mask: t.mask,
          maskBuffer: this._maskBuffer,
          opcode: o,
          readOnly: c,
          rsv1: !1
        }), n);
      }
      dispatch(e, t, n, i) {
        if (!t) {
          this.sendFrame(r.frame(e, n), i);
          return;
        }
        let o = this._extensions[OR.extensionName];
        this._bufferedBytes += n[qn], this._deflating = !0, o.compress(e, n.fin, (s, a) => {
          if (this._socket.destroyed) {
            let c = new Error("The socket was closed while data was being compressed");
            typeof i == "function" && i(c);
            for (let u = 0; u < this._queue.length; u++) {
              let l = this._queue[u],
                p = l[l.length - 1];
              typeof p == "function" && p(c);
            }
            return;
          }
          this._bufferedBytes -= n[qn], this._deflating = !1, n.readOnly = !1, this.sendFrame(r.frame(a, n), i), this.dequeue();
        });
      }
      dequeue() {
        for (; !this._deflating && this._queue.length;) {
          let e = this._queue.shift();
          this._bufferedBytes -= e[3][qn], Reflect.apply(e[0], this, e.slice(1));
        }
      }
      enqueue(e) {
        this._bufferedBytes += e[3][qn], this._queue.push(e);
      }
      sendFrame(e, t) {
        e.length === 2 ? (this._socket.cork(), this._socket.write(e[0]), this._socket.write(e[1], t), this._socket.uncork()) : this._socket.write(e[0], t);
      }
    };
  FR.exports = H_;
});
var XR = y((ufe, KR) => {
  "use strict";

  var {
      kForOnEventAttribute: qd,
      kListener: y_
    } = as(),
    BR = Symbol("kCode"),
    UR = Symbol("kData"),
    WR = Symbol("kError"),
    jR = Symbol("kMessage"),
    VR = Symbol("kReason"),
    Tu = Symbol("kTarget"),
    qR = Symbol("kType"),
    GR = Symbol("kWasClean"),
    go = class {
      constructor(e) {
        this[Tu] = null, this[qR] = e;
      }
      get target() {
        return this[Tu];
      }
      get type() {
        return this[qR];
      }
    };
  Object.defineProperty(go.prototype, "target", {
    enumerable: !0
  });
  Object.defineProperty(go.prototype, "type", {
    enumerable: !0
  });
  var Ta = class extends go {
    constructor(e, t = {}) {
      super(e), this[BR] = t.code === void 0 ? 0 : t.code, this[VR] = t.reason === void 0 ? "" : t.reason, this[GR] = t.wasClean === void 0 ? !1 : t.wasClean;
    }
    get code() {
      return this[BR];
    }
    get reason() {
      return this[VR];
    }
    get wasClean() {
      return this[GR];
    }
  };
  Object.defineProperty(Ta.prototype, "code", {
    enumerable: !0
  });
  Object.defineProperty(Ta.prototype, "reason", {
    enumerable: !0
  });
  Object.defineProperty(Ta.prototype, "wasClean", {
    enumerable: !0
  });
  var $u = class extends go {
    constructor(e, t = {}) {
      super(e), this[WR] = t.error === void 0 ? null : t.error, this[jR] = t.message === void 0 ? "" : t.message;
    }
    get error() {
      return this[WR];
    }
    get message() {
      return this[jR];
    }
  };
  Object.defineProperty($u.prototype, "error", {
    enumerable: !0
  });
  Object.defineProperty($u.prototype, "message", {
    enumerable: !0
  });
  var Gd = class extends go {
    constructor(e, t = {}) {
      super(e), this[UR] = t.data === void 0 ? null : t.data;
    }
    get data() {
      return this[UR];
    }
  };
  Object.defineProperty(Gd.prototype, "data", {
    enumerable: !0
  });
  var uJ = {
    addEventListener(r, e, t = {}) {
      for (let i of this.listeners(r)) if (!t[qd] && i[y_] === e && !i[qd]) return;
      let n;
      if (r === "message") n = function (o, s) {
        let a = new Gd("message", {
          data: s ? o : o.toString()
        });
        a[Tu] = this, lg(e, this, a);
      };else if (r === "close") n = function (o, s) {
        let a = new Ta("close", {
          code: o,
          reason: s.toString(),
          wasClean: this._closeFrameReceived && this._closeFrameSent
        });
        a[Tu] = this, lg(e, this, a);
      };else if (r === "error") n = function (o) {
        let s = new $u("error", {
          error: o,
          message: o.message
        });
        s[Tu] = this, lg(e, this, s);
      };else if (r === "open") n = function () {
        let o = new go("open");
        o[Tu] = this, lg(e, this, o);
      };else return;
      n[qd] = !!t[qd], n[y_] = e, t.once ? this.once(r, n) : this.on(r, n);
    },
    removeEventListener(r, e) {
      for (let t of this.listeners(r)) if (t[y_] === e && !t[qd]) {
        this.removeListener(r, t);
        break;
      }
    }
  };
  KR.exports = {
    CloseEvent: Ta,
    ErrorEvent: $u,
    Event: go,
    EventTarget: uJ,
    MessageEvent: Gd
  };
  function lg(r, e, t) {
    typeof r == "object" && r.handleEvent ? r.handleEvent.call(r, t) : r.call(e, t);
  }
});
var b_ = y((lfe, zR) => {
  "use strict";

  var {
    tokenChars: Kd
  } = Vd();
  function Fi(r, e, t) {
    r[e] === void 0 ? r[e] = [t] : r[e].push(t);
  }
  function lJ(r) {
    let e = Object.create(null),
      t = Object.create(null),
      n = !1,
      i = !1,
      o = !1,
      s,
      a,
      c = -1,
      u = -1,
      l = -1,
      p = 0;
    for (; p < r.length; p++) if (u = r.charCodeAt(p), s === void 0) {
      if (l === -1 && Kd[u] === 1) c === -1 && (c = p);else if (p !== 0 && (u === 32 || u === 9)) l === -1 && c !== -1 && (l = p);else if (u === 59 || u === 44) {
        if (c === -1) throw new SyntaxError(`Unexpected character at index ${p}`);
        l === -1 && (l = p);
        let f = r.slice(c, l);
        u === 44 ? (Fi(e, f, t), t = Object.create(null)) : s = f, c = l = -1;
      } else throw new SyntaxError(`Unexpected character at index ${p}`);
    } else if (a === void 0) {
      if (l === -1 && Kd[u] === 1) c === -1 && (c = p);else if (u === 32 || u === 9) l === -1 && c !== -1 && (l = p);else if (u === 59 || u === 44) {
        if (c === -1) throw new SyntaxError(`Unexpected character at index ${p}`);
        l === -1 && (l = p), Fi(t, r.slice(c, l), !0), u === 44 && (Fi(e, s, t), t = Object.create(null), s = void 0), c = l = -1;
      } else if (u === 61 && c !== -1 && l === -1) a = r.slice(c, p), c = l = -1;else throw new SyntaxError(`Unexpected character at index ${p}`);
    } else if (i) {
      if (Kd[u] !== 1) throw new SyntaxError(`Unexpected character at index ${p}`);
      c === -1 ? c = p : n || (n = !0), i = !1;
    } else if (o) {
      if (Kd[u] === 1) c === -1 && (c = p);else if (u === 34 && c !== -1) o = !1, l = p;else if (u === 92) i = !0;else throw new SyntaxError(`Unexpected character at index ${p}`);
    } else if (u === 34 && r.charCodeAt(p - 1) === 61) o = !0;else if (l === -1 && Kd[u] === 1) c === -1 && (c = p);else if (c !== -1 && (u === 32 || u === 9)) l === -1 && (l = p);else if (u === 59 || u === 44) {
      if (c === -1) throw new SyntaxError(`Unexpected character at index ${p}`);
      l === -1 && (l = p);
      let f = r.slice(c, l);
      n && (f = f.replace(/\\/g, ""), n = !1), Fi(t, a, f), u === 44 && (Fi(e, s, t), t = Object.create(null), s = void 0), a = void 0, c = l = -1;
    } else throw new SyntaxError(`Unexpected character at index ${p}`);
    if (c === -1 || o || u === 32 || u === 9) throw new SyntaxError("Unexpected end of input");
    l === -1 && (l = p);
    let d = r.slice(c, l);
    return s === void 0 ? Fi(e, d, t) : (a === void 0 ? Fi(t, d, !0) : n ? Fi(t, a, d.replace(/\\/g, "")) : Fi(t, a, d), Fi(e, s, t)), e;
  }
  function pJ(r) {
    return Object.keys(r).map(e => {
      let t = r[e];
      return Array.isArray(t) || (t = [t]), t.map(n => [e].concat(Object.keys(n).map(i => {
        let o = n[i];
        return Array.isArray(o) || (o = [o]), o.map(s => s === !0 ? i : `${i}=${s}`).join("; ");
      })).join("; ")).join(", ");
    }).join(", ");
  }
  zR.exports = {
    format: pJ,
    parse: lJ
  };
});