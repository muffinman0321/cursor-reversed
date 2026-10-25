var Eo = Object.create;
var Me = Object.defineProperty;
var vo = Object.getOwnPropertyDescriptor;
var bo = Object.getOwnPropertyNames;
var Co = Object.getPrototypeOf,
  Po = Object.prototype.hasOwnProperty;
var f = (t, e) => () => (e || t((e = {
    exports: {}
  }).exports, e), e.exports),
  Oo = (t, e) => {
    for (var r in e) Me(t, r, {
      get: e[r],
      enumerable: !0
    });
  },
  Hr = (t, e, r, s) => {
    if (e && typeof e == "object" || typeof e == "function") for (let n of bo(e)) !Po.call(t, n) && n !== r && Me(t, n, {
      get: () => e[n],
      enumerable: !(s = vo(e, n)) || s.enumerable
    });
    return t;
  };
var S = (t, e, r) => (r = t != null ? Eo(Co(t)) : {}, Hr(e || !t || !t.__esModule ? Me(r, "default", {
    value: t,
    enumerable: !0
  }) : r, t)),
  To = t => Hr(Me({}, "__esModule", {
    value: !0
  }), t);
var is = f((Vu, ns) => {
  "use strict";

  var {
    Duplex: qo
  } = require("stream");
  function rs(t) {
    t.emit("close");
  }
  function No() {
    !this.destroyed && this._writableState.finished && this.destroy();
  }
  function ss(t) {
    this.removeListener("error", ss), this.destroy(), this.listenerCount("error") === 0 && this.emit("error", t);
  }
  function Mo(t, e) {
    let r = !0,
      s = new qo({
        ...e,
        autoDestroy: !1,
        emitClose: !1,
        objectMode: !1,
        writableObjectMode: !1
      });
    return t.on("message", function (i, o) {
      let a = !o && s._readableState.objectMode ? i.toString() : i;
      s.push(a) || t.pause();
    }), t.once("error", function (i) {
      s.destroyed || (r = !1, s.destroy(i));
    }), t.once("close", function () {
      s.destroyed || s.push(null);
    }), s._destroy = function (n, i) {
      if (t.readyState === t.CLOSED) {
        i(n), process.nextTick(rs, s);
        return;
      }
      let o = !1;
      t.once("error", function (c) {
        o = !0, i(c);
      }), t.once("close", function () {
        o || i(n), process.nextTick(rs, s);
      }), r && t.terminate();
    }, s._final = function (n) {
      if (t.readyState === t.CONNECTING) {
        t.once("open", function () {
          s._final(n);
        });
        return;
      }
      t._socket !== null && (t._socket._writableState.finished ? (n(), s._readableState.endEmitted && s.destroy()) : (t._socket.once("finish", function () {
        n();
      }), t.close()));
    }, s._read = function () {
      t.isPaused && t.resume();
    }, s._write = function (n, i, o) {
      if (t.readyState === t.CONNECTING) {
        t.once("open", function () {
          s._write(n, i, o);
        });
        return;
      }
      t.send(n, o);
    }, s.on("end", No), s.on("error", ss), s;
  }
  ns.exports = Mo;
});
var U = f((zu, os) => {
  "use strict";

  os.exports = {
    BINARY_TYPES: ["nodebuffer", "arraybuffer", "fragments"],
    EMPTY_BUFFER: Buffer.alloc(0),
    GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
    kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
    kListener: Symbol("kListener"),
    kStatusCode: Symbol("status-code"),
    kWebSocket: Symbol("websocket"),
    NOOP: () => {}
  };
});
var ge = f((Ku, Ue) => {
  "use strict";

  var {
      EMPTY_BUFFER: Fo
    } = U(),
    Gt = Buffer[Symbol.species];
  function Do(t, e) {
    if (t.length === 0) return Fo;
    if (t.length === 1) return t[0];
    let r = Buffer.allocUnsafe(e),
      s = 0;
    for (let n = 0; n < t.length; n++) {
      let i = t[n];
      r.set(i, s), s += i.length;
    }
    return s < e ? new Gt(r.buffer, r.byteOffset, s) : r;
  }
  function as(t, e, r, s, n) {
    for (let i = 0; i < n; i++) r[s + i] = t[i] ^ e[i & 3];
  }
  function cs(t, e) {
    for (let r = 0; r < t.length; r++) t[r] ^= e[r & 3];
  }
  function $o(t) {
    return t.length === t.buffer.byteLength ? t.buffer : t.buffer.slice(t.byteOffset, t.byteOffset + t.length);
  }
  function Wt(t) {
    if (Wt.readOnly = !0, Buffer.isBuffer(t)) return t;
    let e;
    return t instanceof ArrayBuffer ? e = new Gt(t) : ArrayBuffer.isView(t) ? e = new Gt(t.buffer, t.byteOffset, t.byteLength) : (e = Buffer.from(t), Wt.readOnly = !1), e;
  }
  Ue.exports = {
    concat: Do,
    mask: as,
    toArrayBuffer: $o,
    toBuffer: Wt,
    unmask: cs
  };
  if (!process.env.WS_NO_BUFFER_UTIL) try {
    let t = require("bufferutil");
    Ue.exports.mask = function (e, r, s, n, i) {
      i < 48 ? as(e, r, s, n, i) : t.mask(e, r, s, n, i);
    }, Ue.exports.unmask = function (e, r) {
      e.length < 32 ? cs(e, r) : t.unmask(e, r);
    };
  } catch {}
});
var fs = f((Xu, us) => {
  "use strict";

  var ls = Symbol("kDone"),
    jt = Symbol("kRun"),
    Ht = class {
      constructor(e) {
        this[ls] = () => {
          this.pending--, this[jt]();
        }, this.concurrency = e || 1 / 0, this.jobs = [], this.pending = 0;
      }
      add(e) {
        this.jobs.push(e), this[jt]();
      }
      [jt]() {
        if (this.pending !== this.concurrency && this.jobs.length) {
          let e = this.jobs.shift();
          this.pending++, e(this[ls]);
        }
      }
    };
  us.exports = Ht;
});
var we = f((Yu, ms) => {
  "use strict";

  var ye = require("zlib"),
    ds = ge(),
    Uo = fs(),
    {
      kStatusCode: hs
    } = U(),
    Go = Buffer[Symbol.species],
    Wo = Buffer.from([0, 0, 255, 255]),
    je = Symbol("permessage-deflate"),
    q = Symbol("total-length"),
    _e = Symbol("callback"),
    G = Symbol("buffers"),
    We = Symbol("error"),
    Ge,
    Vt = class {
      constructor(e, r, s) {
        if (this._maxPayload = s | 0, this._options = e || {}, this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024, this._isServer = !!r, this._deflate = null, this._inflate = null, this.params = null, !Ge) {
          let n = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          Ge = new Uo(n);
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
          let e = this._deflate[_e];
          this._deflate.close(), this._deflate = null, e && e(new Error("The deflate stream was closed while data was being processed"));
        }
      }
      acceptAsServer(e) {
        let r = this._options,
          s = e.find(n => !(r.serverNoContextTakeover === !1 && n.server_no_context_takeover || n.server_max_window_bits && (r.serverMaxWindowBits === !1 || typeof r.serverMaxWindowBits == "number" && r.serverMaxWindowBits > n.server_max_window_bits) || typeof r.clientMaxWindowBits == "number" && !n.client_max_window_bits));
        if (!s) throw new Error("None of the extension offers can be accepted");
        return r.serverNoContextTakeover && (s.server_no_context_takeover = !0), r.clientNoContextTakeover && (s.client_no_context_takeover = !0), typeof r.serverMaxWindowBits == "number" && (s.server_max_window_bits = r.serverMaxWindowBits), typeof r.clientMaxWindowBits == "number" ? s.client_max_window_bits = r.clientMaxWindowBits : (s.client_max_window_bits === !0 || r.clientMaxWindowBits === !1) && delete s.client_max_window_bits, s;
      }
      acceptAsClient(e) {
        let r = e[0];
        if (this._options.clientNoContextTakeover === !1 && r.client_no_context_takeover) throw new Error('Unexpected parameter "client_no_context_takeover"');
        if (!r.client_max_window_bits) typeof this._options.clientMaxWindowBits == "number" && (r.client_max_window_bits = this._options.clientMaxWindowBits);else if (this._options.clientMaxWindowBits === !1 || typeof this._options.clientMaxWindowBits == "number" && r.client_max_window_bits > this._options.clientMaxWindowBits) throw new Error('Unexpected or invalid parameter "client_max_window_bits"');
        return r;
      }
      normalizeParams(e) {
        return e.forEach(r => {
          Object.keys(r).forEach(s => {
            let n = r[s];
            if (n.length > 1) throw new Error(`Parameter "${s}" must have only a single value`);
            if (n = n[0], s === "client_max_window_bits") {
              if (n !== !0) {
                let i = +n;
                if (!Number.isInteger(i) || i < 8 || i > 15) throw new TypeError(`Invalid value for parameter "${s}": ${n}`);
                n = i;
              } else if (!this._isServer) throw new TypeError(`Invalid value for parameter "${s}": ${n}`);
            } else if (s === "server_max_window_bits") {
              let i = +n;
              if (!Number.isInteger(i) || i < 8 || i > 15) throw new TypeError(`Invalid value for parameter "${s}": ${n}`);
              n = i;
            } else if (s === "client_no_context_takeover" || s === "server_no_context_takeover") {
              if (n !== !0) throw new TypeError(`Invalid value for parameter "${s}": ${n}`);
            } else throw new Error(`Unknown parameter "${s}"`);
            r[s] = n;
          });
        }), e;
      }
      decompress(e, r, s) {
        Ge.add(n => {
          this._decompress(e, r, (i, o) => {
            n(), s(i, o);
          });
        });
      }
      compress(e, r, s) {
        Ge.add(n => {
          this._compress(e, r, (i, o) => {
            n(), s(i, o);
          });
        });
      }
      _decompress(e, r, s) {
        let n = this._isServer ? "client" : "server";
        if (!this._inflate) {
          let i = `${n}_max_window_bits`,
            o = typeof this.params[i] != "number" ? ye.Z_DEFAULT_WINDOWBITS : this.params[i];
          this._inflate = ye.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits: o
          }), this._inflate[je] = this, this._inflate[q] = 0, this._inflate[G] = [], this._inflate.on("error", Ho), this._inflate.on("data", ps);
        }
        this._inflate[_e] = s, this._inflate.write(e), r && this._inflate.write(Wo), this._inflate.flush(() => {
          let i = this._inflate[We];
          if (i) {
            this._inflate.close(), this._inflate = null, s(i);
            return;
          }
          let o = ds.concat(this._inflate[G], this._inflate[q]);
          this._inflate._readableState.endEmitted ? (this._inflate.close(), this._inflate = null) : (this._inflate[q] = 0, this._inflate[G] = [], r && this.params[`${n}_no_context_takeover`] && this._inflate.reset()), s(null, o);
        });
      }
      _compress(e, r, s) {
        let n = this._isServer ? "server" : "client";
        if (!this._deflate) {
          let i = `${n}_max_window_bits`,
            o = typeof this.params[i] != "number" ? ye.Z_DEFAULT_WINDOWBITS : this.params[i];
          this._deflate = ye.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits: o
          }), this._deflate[q] = 0, this._deflate[G] = [], this._deflate.on("data", jo);
        }
        this._deflate[_e] = s, this._deflate.write(e), this._deflate.flush(ye.Z_SYNC_FLUSH, () => {
          if (!this._deflate) return;
          let i = ds.concat(this._deflate[G], this._deflate[q]);
          r && (i = new Go(i.buffer, i.byteOffset, i.length - 4)), this._deflate[_e] = null, this._deflate[q] = 0, this._deflate[G] = [], r && this.params[`${n}_no_context_takeover`] && this._deflate.reset(), s(null, i);
        });
      }
    };
  ms.exports = Vt;
  function jo(t) {
    this[G].push(t), this[q] += t.length;
  }
  function ps(t) {
    if (this[q] += t.length, this[je]._maxPayload < 1 || this[q] <= this[je]._maxPayload) {
      this[G].push(t);
      return;
    }
    this[We] = new RangeError("Max payload size exceeded"), this[We].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH", this[We][hs] = 1009, this.removeListener("data", ps), this.reset();
  }
  function Ho(t) {
    this[je]._inflate = null, t[hs] = 1007, this[_e](t);
  }
});
var xe = f((Qu, He) => {
  "use strict";

  var {
      isUtf8: gs
    } = require("buffer"),
    Vo = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0];
  function zo(t) {
    return t >= 1e3 && t <= 1014 && t !== 1004 && t !== 1005 && t !== 1006 || t >= 3e3 && t <= 4999;
  }
  function zt(t) {
    let e = t.length,
      r = 0;
    for (; r < e;) if (!(t[r] & 128)) r++;else if ((t[r] & 224) === 192) {
      if (r + 1 === e || (t[r + 1] & 192) !== 128 || (t[r] & 254) === 192) return !1;
      r += 2;
    } else if ((t[r] & 240) === 224) {
      if (r + 2 >= e || (t[r + 1] & 192) !== 128 || (t[r + 2] & 192) !== 128 || t[r] === 224 && (t[r + 1] & 224) === 128 || t[r] === 237 && (t[r + 1] & 224) === 160) return !1;
      r += 3;
    } else if ((t[r] & 248) === 240) {
      if (r + 3 >= e || (t[r + 1] & 192) !== 128 || (t[r + 2] & 192) !== 128 || (t[r + 3] & 192) !== 128 || t[r] === 240 && (t[r + 1] & 240) === 128 || t[r] === 244 && t[r + 1] > 143 || t[r] > 244) return !1;
      r += 4;
    } else return !1;
    return !0;
  }
  He.exports = {
    isValidStatusCode: zo,
    isValidUTF8: zt,
    tokenChars: Vo
  };
  if (gs) He.exports.isValidUTF8 = function (t) {
    return t.length < 24 ? zt(t) : gs(t);
  };else if (!process.env.WS_NO_UTF_8_VALIDATE) try {
    let t = require("utf-8-validate");
    He.exports.isValidUTF8 = function (e) {
      return e.length < 32 ? zt(e) : t(e);
    };
  } catch {}
});
var Zt = f((Zu, vs) => {
  "use strict";

  var {
      Writable: Ko
    } = require("stream"),
    ys = we(),
    {
      BINARY_TYPES: Xo,
      EMPTY_BUFFER: _s,
      kStatusCode: Yo,
      kWebSocket: Qo
    } = U(),
    {
      concat: Kt,
      toArrayBuffer: Zo,
      unmask: Jo
    } = ge(),
    {
      isValidStatusCode: ea,
      isValidUTF8: ws
    } = xe(),
    Ve = Buffer[Symbol.species],
    T = 0,
    xs = 1,
    Ss = 2,
    Es = 3,
    Xt = 4,
    Yt = 5,
    ze = 6,
    Qt = class extends Ko {
      constructor(e = {}) {
        super(), this._allowSynchronousEvents = e.allowSynchronousEvents !== void 0 ? e.allowSynchronousEvents : !0, this._binaryType = e.binaryType || Xo[0], this._extensions = e.extensions || {}, this._isServer = !!e.isServer, this._maxPayload = e.maxPayload | 0, this._skipUTF8Validation = !!e.skipUTF8Validation, this[Qo] = void 0, this._bufferedBytes = 0, this._buffers = [], this._compressed = !1, this._payloadLength = 0, this._mask = void 0, this._fragmented = 0, this._masked = !1, this._fin = !1, this._opcode = 0, this._totalPayloadLength = 0, this._messageLength = 0, this._fragments = [], this._errored = !1, this._loop = !1, this._state = T;
      }
      _write(e, r, s) {
        if (this._opcode === 8 && this._state == T) return s();
        this._bufferedBytes += e.length, this._buffers.push(e), this.startLoop(s);
      }
      consume(e) {
        if (this._bufferedBytes -= e, e === this._buffers[0].length) return this._buffers.shift();
        if (e < this._buffers[0].length) {
          let s = this._buffers[0];
          return this._buffers[0] = new Ve(s.buffer, s.byteOffset + e, s.length - e), new Ve(s.buffer, s.byteOffset, e);
        }
        let r = Buffer.allocUnsafe(e);
        do {
          let s = this._buffers[0],
            n = r.length - e;
          e >= s.length ? r.set(this._buffers.shift(), n) : (r.set(new Uint8Array(s.buffer, s.byteOffset, e), n), this._buffers[0] = new Ve(s.buffer, s.byteOffset + e, s.length - e)), e -= s.length;
        } while (e > 0);
        return r;
      }
      startLoop(e) {
        this._loop = !0;
        do switch (this._state) {
          case T:
            this.getInfo(e);
            break;
          case xs:
            this.getPayloadLength16(e);
            break;
          case Ss:
            this.getPayloadLength64(e);
            break;
          case Es:
            this.getMask();
            break;
          case Xt:
            this.getData(e);
            break;
          case Yt:
          case ze:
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
        let r = this.consume(2);
        if (r[0] & 48) {
          let n = this.createError(RangeError, "RSV2 and RSV3 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_2_3");
          e(n);
          return;
        }
        let s = (r[0] & 64) === 64;
        if (s && !this._extensions[ys.extensionName]) {
          let n = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
          e(n);
          return;
        }
        if (this._fin = (r[0] & 128) === 128, this._opcode = r[0] & 15, this._payloadLength = r[1] & 127, this._opcode === 0) {
          if (s) {
            let n = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
            e(n);
            return;
          }
          if (!this._fragmented) {
            let n = this.createError(RangeError, "invalid opcode 0", !0, 1002, "WS_ERR_INVALID_OPCODE");
            e(n);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            let n = this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE");
            e(n);
            return;
          }
          this._compressed = s;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            let n = this.createError(RangeError, "FIN must be set", !0, 1002, "WS_ERR_EXPECTED_FIN");
            e(n);
            return;
          }
          if (s) {
            let n = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
            e(n);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            let n = this.createError(RangeError, `invalid payload length ${this._payloadLength}`, !0, 1002, "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH");
            e(n);
            return;
          }
        } else {
          let n = this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE");
          e(n);
          return;
        }
        if (!this._fin && !this._fragmented && (this._fragmented = this._opcode), this._masked = (r[1] & 128) === 128, this._isServer) {
          if (!this._masked) {
            let n = this.createError(RangeError, "MASK must be set", !0, 1002, "WS_ERR_EXPECTED_MASK");
            e(n);
            return;
          }
        } else if (this._masked) {
          let n = this.createError(RangeError, "MASK must be clear", !0, 1002, "WS_ERR_UNEXPECTED_MASK");
          e(n);
          return;
        }
        this._payloadLength === 126 ? this._state = xs : this._payloadLength === 127 ? this._state = Ss : this.haveLength(e);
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
        let r = this.consume(8),
          s = r.readUInt32BE(0);
        if (s > Math.pow(2, 21) - 1) {
          let n = this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", !1, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH");
          e(n);
          return;
        }
        this._payloadLength = s * Math.pow(2, 32) + r.readUInt32BE(4), this.haveLength(e);
      }
      haveLength(e) {
        if (this._payloadLength && this._opcode < 8 && (this._totalPayloadLength += this._payloadLength, this._totalPayloadLength > this._maxPayload && this._maxPayload > 0)) {
          let r = this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
          e(r);
          return;
        }
        this._masked ? this._state = Es : this._state = Xt;
      }
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = !1;
          return;
        }
        this._mask = this.consume(4), this._state = Xt;
      }
      getData(e) {
        let r = _s;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = !1;
            return;
          }
          r = this.consume(this._payloadLength), this._masked && this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3] && Jo(r, this._mask);
        }
        if (this._opcode > 7) {
          this.controlMessage(r, e);
          return;
        }
        if (this._compressed) {
          this._state = Yt, this.decompress(r, e);
          return;
        }
        r.length && (this._messageLength = this._totalPayloadLength, this._fragments.push(r)), this.dataMessage(e);
      }
      decompress(e, r) {
        this._extensions[ys.extensionName].decompress(e, this._fin, (n, i) => {
          if (n) return r(n);
          if (i.length) {
            if (this._messageLength += i.length, this._messageLength > this._maxPayload && this._maxPayload > 0) {
              let o = this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
              r(o);
              return;
            }
            this._fragments.push(i);
          }
          this.dataMessage(r), this._state === T && this.startLoop(r);
        });
      }
      dataMessage(e) {
        if (!this._fin) {
          this._state = T;
          return;
        }
        let r = this._messageLength,
          s = this._fragments;
        if (this._totalPayloadLength = 0, this._messageLength = 0, this._fragmented = 0, this._fragments = [], this._opcode === 2) {
          let n;
          this._binaryType === "nodebuffer" ? n = Kt(s, r) : this._binaryType === "arraybuffer" ? n = Zo(Kt(s, r)) : n = s, this._allowSynchronousEvents ? (this.emit("message", n, !0), this._state = T) : (this._state = ze, setImmediate(() => {
            this.emit("message", n, !0), this._state = T, this.startLoop(e);
          }));
        } else {
          let n = Kt(s, r);
          if (!this._skipUTF8Validation && !ws(n)) {
            let i = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
            e(i);
            return;
          }
          this._state === Yt || this._allowSynchronousEvents ? (this.emit("message", n, !1), this._state = T) : (this._state = ze, setImmediate(() => {
            this.emit("message", n, !1), this._state = T, this.startLoop(e);
          }));
        }
      }
      controlMessage(e, r) {
        if (this._opcode === 8) {
          if (e.length === 0) this._loop = !1, this.emit("conclude", 1005, _s), this.end();else {
            let s = e.readUInt16BE(0);
            if (!ea(s)) {
              let i = this.createError(RangeError, `invalid status code ${s}`, !0, 1002, "WS_ERR_INVALID_CLOSE_CODE");
              r(i);
              return;
            }
            let n = new Ve(e.buffer, e.byteOffset + 2, e.length - 2);
            if (!this._skipUTF8Validation && !ws(n)) {
              let i = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
              r(i);
              return;
            }
            this._loop = !1, this.emit("conclude", s, n), this.end();
          }
          this._state = T;
          return;
        }
        this._allowSynchronousEvents ? (this.emit(this._opcode === 9 ? "ping" : "pong", e), this._state = T) : (this._state = ze, setImmediate(() => {
          this.emit(this._opcode === 9 ? "ping" : "pong", e), this._state = T, this.startLoop(r);
        }));
      }
      createError(e, r, s, n, i) {
        this._loop = !1, this._errored = !0;
        let o = new e(s ? `Invalid WebSocket frame: ${r}` : r);
        return Error.captureStackTrace(o, this.createError), o.code = i, o[Yo] = n, o;
      }
    };
  vs.exports = Qt;
});
var er = f((ef, Ps) => {
  "use strict";

  var {
      Duplex: Ju
    } = require("stream"),
    {
      randomFillSync: ta
    } = require("crypto"),
    bs = we(),
    {
      EMPTY_BUFFER: ra
    } = U(),
    {
      isValidStatusCode: sa
    } = xe(),
    {
      mask: Cs,
      toBuffer: J
    } = ge(),
    I = Symbol("kByteLength"),
    na = Buffer.alloc(4),
    Ke = 8 * 1024,
    H,
    ee = Ke,
    Jt = class t {
      constructor(e, r, s) {
        this._extensions = r || {}, s && (this._generateMask = s, this._maskBuffer = Buffer.alloc(4)), this._socket = e, this._firstFragment = !0, this._compress = !1, this._bufferedBytes = 0, this._deflating = !1, this._queue = [];
      }
      static frame(e, r) {
        let s,
          n = !1,
          i = 2,
          o = !1;
        r.mask && (s = r.maskBuffer || na, r.generateMask ? r.generateMask(s) : (ee === Ke && (H === void 0 && (H = Buffer.alloc(Ke)), ta(H, 0, Ke), ee = 0), s[0] = H[ee++], s[1] = H[ee++], s[2] = H[ee++], s[3] = H[ee++]), o = (s[0] | s[1] | s[2] | s[3]) === 0, i = 6);
        let a;
        typeof e == "string" ? (!r.mask || o) && r[I] !== void 0 ? a = r[I] : (e = Buffer.from(e), a = e.length) : (a = e.length, n = r.mask && r.readOnly && !o);
        let c = a;
        a >= 65536 ? (i += 8, c = 127) : a > 125 && (i += 2, c = 126);
        let l = Buffer.allocUnsafe(n ? a + i : i);
        return l[0] = r.fin ? r.opcode | 128 : r.opcode, r.rsv1 && (l[0] |= 64), l[1] = c, c === 126 ? l.writeUInt16BE(a, 2) : c === 127 && (l[2] = l[3] = 0, l.writeUIntBE(a, 4, 6)), r.mask ? (l[1] |= 128, l[i - 4] = s[0], l[i - 3] = s[1], l[i - 2] = s[2], l[i - 1] = s[3], o ? [l, e] : n ? (Cs(e, s, l, i, a), [l]) : (Cs(e, s, e, 0, a), [l, e])) : [l, e];
      }
      close(e, r, s, n) {
        let i;
        if (e === void 0) i = ra;else {
          if (typeof e != "number" || !sa(e)) throw new TypeError("First argument must be a valid error code number");
          if (r === void 0 || !r.length) i = Buffer.allocUnsafe(2), i.writeUInt16BE(e, 0);else {
            let a = Buffer.byteLength(r);
            if (a > 123) throw new RangeError("The message must not be greater than 123 bytes");
            i = Buffer.allocUnsafe(2 + a), i.writeUInt16BE(e, 0), typeof r == "string" ? i.write(r, 2) : i.set(r, 2);
          }
        }
        let o = {
          [I]: i.length,
          fin: !0,
          generateMask: this._generateMask,
          mask: s,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: !1,
          rsv1: !1
        };
        this._deflating ? this.enqueue([this.dispatch, i, !1, o, n]) : this.sendFrame(t.frame(i, o), n);
      }
      ping(e, r, s) {
        let n, i;
        if (typeof e == "string" ? (n = Buffer.byteLength(e), i = !1) : (e = J(e), n = e.length, i = J.readOnly), n > 125) throw new RangeError("The data size must not be greater than 125 bytes");
        let o = {
          [I]: n,
          fin: !0,
          generateMask: this._generateMask,
          mask: r,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly: i,
          rsv1: !1
        };
        this._deflating ? this.enqueue([this.dispatch, e, !1, o, s]) : this.sendFrame(t.frame(e, o), s);
      }
      pong(e, r, s) {
        let n, i;
        if (typeof e == "string" ? (n = Buffer.byteLength(e), i = !1) : (e = J(e), n = e.length, i = J.readOnly), n > 125) throw new RangeError("The data size must not be greater than 125 bytes");
        let o = {
          [I]: n,
          fin: !0,
          generateMask: this._generateMask,
          mask: r,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly: i,
          rsv1: !1
        };
        this._deflating ? this.enqueue([this.dispatch, e, !1, o, s]) : this.sendFrame(t.frame(e, o), s);
      }
      send(e, r, s) {
        let n = this._extensions[bs.extensionName],
          i = r.binary ? 2 : 1,
          o = r.compress,
          a,
          c;
        if (typeof e == "string" ? (a = Buffer.byteLength(e), c = !1) : (e = J(e), a = e.length, c = J.readOnly), this._firstFragment ? (this._firstFragment = !1, o && n && n.params[n._isServer ? "server_no_context_takeover" : "client_no_context_takeover"] && (o = a >= n._threshold), this._compress = o) : (o = !1, i = 0), r.fin && (this._firstFragment = !0), n) {
          let l = {
            [I]: a,
            fin: r.fin,
            generateMask: this._generateMask,
            mask: r.mask,
            maskBuffer: this._maskBuffer,
            opcode: i,
            readOnly: c,
            rsv1: o
          };
          this._deflating ? this.enqueue([this.dispatch, e, this._compress, l, s]) : this.dispatch(e, this._compress, l, s);
        } else this.sendFrame(t.frame(e, {
          [I]: a,
          fin: r.fin,
          generateMask: this._generateMask,
          mask: r.mask,
          maskBuffer: this._maskBuffer,
          opcode: i,
          readOnly: c,
          rsv1: !1
        }), s);
      }
      dispatch(e, r, s, n) {
        if (!r) {
          this.sendFrame(t.frame(e, s), n);
          return;
        }
        let i = this._extensions[bs.extensionName];
        this._bufferedBytes += s[I], this._deflating = !0, i.compress(e, s.fin, (o, a) => {
          if (this._socket.destroyed) {
            let c = new Error("The socket was closed while data was being compressed");
            typeof n == "function" && n(c);
            for (let l = 0; l < this._queue.length; l++) {
              let u = this._queue[l],
                d = u[u.length - 1];
              typeof d == "function" && d(c);
            }
            return;
          }
          this._bufferedBytes -= s[I], this._deflating = !1, s.readOnly = !1, this.sendFrame(t.frame(a, s), n), this.dequeue();
        });
      }
      dequeue() {
        for (; !this._deflating && this._queue.length;) {
          let e = this._queue.shift();
          this._bufferedBytes -= e[3][I], Reflect.apply(e[0], this, e.slice(1));
        }
      }
      enqueue(e) {
        this._bufferedBytes += e[3][I], this._queue.push(e);
      }
      sendFrame(e, r) {
        e.length === 2 ? (this._socket.cork(), this._socket.write(e[0]), this._socket.write(e[1], r), this._socket.uncork()) : this._socket.write(e[0], r);
      }
    };
  Ps.exports = Jt;
});
var qs = f((tf, Bs) => {
  "use strict";

  var {
      kForOnEventAttribute: Se,
      kListener: tr
    } = U(),
    Os = Symbol("kCode"),
    Ts = Symbol("kData"),
    ks = Symbol("kError"),
    Is = Symbol("kMessage"),
    As = Symbol("kReason"),
    te = Symbol("kTarget"),
    Ls = Symbol("kType"),
    Rs = Symbol("kWasClean"),
    N = class {
      constructor(e) {
        this[te] = null, this[Ls] = e;
      }
      get target() {
        return this[te];
      }
      get type() {
        return this[Ls];
      }
    };
  Object.defineProperty(N.prototype, "target", {
    enumerable: !0
  });
  Object.defineProperty(N.prototype, "type", {
    enumerable: !0
  });
  var V = class extends N {
    constructor(e, r = {}) {
      super(e), this[Os] = r.code === void 0 ? 0 : r.code, this[As] = r.reason === void 0 ? "" : r.reason, this[Rs] = r.wasClean === void 0 ? !1 : r.wasClean;
    }
    get code() {
      return this[Os];
    }
    get reason() {
      return this[As];
    }
    get wasClean() {
      return this[Rs];
    }
  };
  Object.defineProperty(V.prototype, "code", {
    enumerable: !0
  });
  Object.defineProperty(V.prototype, "reason", {
    enumerable: !0
  });
  Object.defineProperty(V.prototype, "wasClean", {
    enumerable: !0
  });
  var re = class extends N {
    constructor(e, r = {}) {
      super(e), this[ks] = r.error === void 0 ? null : r.error, this[Is] = r.message === void 0 ? "" : r.message;
    }
    get error() {
      return this[ks];
    }
    get message() {
      return this[Is];
    }
  };
  Object.defineProperty(re.prototype, "error", {
    enumerable: !0
  });
  Object.defineProperty(re.prototype, "message", {
    enumerable: !0
  });
  var Ee = class extends N {
    constructor(e, r = {}) {
      super(e), this[Ts] = r.data === void 0 ? null : r.data;
    }
    get data() {
      return this[Ts];
    }
  };
  Object.defineProperty(Ee.prototype, "data", {
    enumerable: !0
  });
  var ia = {
    addEventListener(t, e, r = {}) {
      for (let n of this.listeners(t)) if (!r[Se] && n[tr] === e && !n[Se]) return;
      let s;
      if (t === "message") s = function (i, o) {
        let a = new Ee("message", {
          data: o ? i : i.toString()
        });
        a[te] = this, Xe(e, this, a);
      };else if (t === "close") s = function (i, o) {
        let a = new V("close", {
          code: i,
          reason: o.toString(),
          wasClean: this._closeFrameReceived && this._closeFrameSent
        });
        a[te] = this, Xe(e, this, a);
      };else if (t === "error") s = function (i) {
        let o = new re("error", {
          error: i,
          message: i.message
        });
        o[te] = this, Xe(e, this, o);
      };else if (t === "open") s = function () {
        let i = new N("open");
        i[te] = this, Xe(e, this, i);
      };else return;
      s[Se] = !!r[Se], s[tr] = e, r.once ? this.once(t, s) : this.on(t, s);
    },
    removeEventListener(t, e) {
      for (let r of this.listeners(t)) if (r[tr] === e && !r[Se]) {
        this.removeListener(t, r);
        break;
      }
    }
  };
  Bs.exports = {
    CloseEvent: V,
    ErrorEvent: re,
    Event: N,
    EventTarget: ia,
    MessageEvent: Ee
  };
  function Xe(t, e, r) {
    typeof t == "object" && t.handleEvent ? t.handleEvent.call(t, r) : t.call(e, r);
  }
});