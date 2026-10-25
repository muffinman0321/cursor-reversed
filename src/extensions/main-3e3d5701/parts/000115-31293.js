31293(e, t, r) {
      "use strict";

      const n = r(43106),
        s = r(39796),
        o = r(29597),
        {
          kStatusCode: i
        } = r(78864),
        a = Buffer[Symbol.species],
        c = Buffer.from([0, 0, 255, 255]),
        l = Symbol("permessage-deflate"),
        u = Symbol("total-length"),
        d = Symbol("callback"),
        p = Symbol("buffers"),
        m = Symbol("error");
      let h;
      function f(e) {
        this[p].push(e), this[u] += e.length;
      }
      function g(e) {
        this[u] += e.length, this[l]._maxPayload < 1 || this[u] <= this[l]._maxPayload ? this[p].push(e) : (this[m] = new RangeError("Max payload size exceeded"), this[m].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH", this[m][i] = 1009, this.removeListener("data", g), this.reset());
      }
      function y(e) {
        this[l]._inflate = null, this[m] ? this[d](this[m]) : (e[i] = 1007, this[d](e));
      }
      e.exports = class {
        constructor(e) {
          if (this._options = e || {}, this._threshold = void 0 !== this._options.threshold ? this._options.threshold : 1024, this._maxPayload = 0 | this._options.maxPayload, this._isServer = !!this._options.isServer, this._deflate = null, this._inflate = null, this.params = null, !h) {
            const e = void 0 !== this._options.concurrencyLimit ? this._options.concurrencyLimit : 10;
            h = new o(e);
          }
        }
        static get extensionName() {
          return "permessage-deflate";
        }
        offer() {
          const e = {};
          return this._options.serverNoContextTakeover && (e.server_no_context_takeover = !0), this._options.clientNoContextTakeover && (e.client_no_context_takeover = !0), this._options.serverMaxWindowBits && (e.server_max_window_bits = this._options.serverMaxWindowBits), this._options.clientMaxWindowBits ? e.client_max_window_bits = this._options.clientMaxWindowBits : null == this._options.clientMaxWindowBits && (e.client_max_window_bits = !0), e;
        }
        accept(e) {
          return e = this.normalizeParams(e), this.params = this._isServer ? this.acceptAsServer(e) : this.acceptAsClient(e), this.params;
        }
        cleanup() {
          if (this._inflate && (this._inflate.close(), this._inflate = null), this._deflate) {
            const e = this._deflate[d];
            this._deflate.close(), this._deflate = null, e && e(new Error("The deflate stream was closed while data was being processed"));
          }
        }
        acceptAsServer(e) {
          const t = this._options,
            r = e.find(e => !(!1 === t.serverNoContextTakeover && e.server_no_context_takeover || e.server_max_window_bits && (!1 === t.serverMaxWindowBits || "number" == typeof t.serverMaxWindowBits && t.serverMaxWindowBits > e.server_max_window_bits) || "number" == typeof t.clientMaxWindowBits && ("number" == typeof e.client_max_window_bits ? t.clientMaxWindowBits > e.client_max_window_bits : !e.client_max_window_bits)));
          if (!r) throw new Error("None of the extension offers can be accepted");
          return t.serverNoContextTakeover && (r.server_no_context_takeover = !0), t.clientNoContextTakeover && (r.client_no_context_takeover = !0), "number" == typeof t.serverMaxWindowBits && (r.server_max_window_bits = t.serverMaxWindowBits), "number" == typeof t.clientMaxWindowBits ? r.client_max_window_bits = t.clientMaxWindowBits : !0 !== r.client_max_window_bits && !1 !== t.clientMaxWindowBits || delete r.client_max_window_bits, r;
        }
        acceptAsClient(e) {
          const t = e[0];
          if (!1 === this._options.clientNoContextTakeover && t.client_no_context_takeover) throw new Error('Unexpected parameter "client_no_context_takeover"');
          if (t.client_max_window_bits) {
            if (!1 === this._options.clientMaxWindowBits || "number" == typeof this._options.clientMaxWindowBits && t.client_max_window_bits > this._options.clientMaxWindowBits) throw new Error('Unexpected or invalid parameter "client_max_window_bits"');
          } else "number" == typeof this._options.clientMaxWindowBits && (t.client_max_window_bits = this._options.clientMaxWindowBits);
          return t;
        }
        normalizeParams(e) {
          return e.forEach(e => {
            Object.keys(e).forEach(t => {
              let r = e[t];
              if (r.length > 1) throw new Error(`Parameter "${t}" must have only a single value`);
              if (r = r[0], "client_max_window_bits" === t) {
                if (!0 !== r) {
                  const e = +r;
                  if (!Number.isInteger(e) || e < 8 || e > 15) throw new TypeError(`Invalid value for parameter "${t}": ${r}`);
                  r = e;
                } else if (!this._isServer) throw new TypeError(`Invalid value for parameter "${t}": ${r}`);
              } else if ("server_max_window_bits" === t) {
                const e = +r;
                if (!Number.isInteger(e) || e < 8 || e > 15) throw new TypeError(`Invalid value for parameter "${t}": ${r}`);
                r = e;
              } else {
                if ("client_no_context_takeover" !== t && "server_no_context_takeover" !== t) throw new Error(`Unknown parameter "${t}"`);
                if (!0 !== r) throw new TypeError(`Invalid value for parameter "${t}": ${r}`);
              }
              e[t] = r;
            });
          }), e;
        }
        decompress(e, t, r) {
          h.add(n => {
            this._decompress(e, t, (e, t) => {
              n(), r(e, t);
            });
          });
        }
        compress(e, t, r) {
          h.add(n => {
            this._compress(e, t, (e, t) => {
              n(), r(e, t);
            });
          });
        }
        _decompress(e, t, r) {
          const o = this._isServer ? "client" : "server";
          if (!this._inflate) {
            const e = `${o}_max_window_bits`,
              t = "number" != typeof this.params[e] ? n.Z_DEFAULT_WINDOWBITS : this.params[e];
            this._inflate = n.createInflateRaw({
              ...this._options.zlibInflateOptions,
              windowBits: t
            }), this._inflate[l] = this, this._inflate[u] = 0, this._inflate[p] = [], this._inflate.on("error", y), this._inflate.on("data", g);
          }
          this._inflate[d] = r, this._inflate.write(e), t && this._inflate.write(c), this._inflate.flush(() => {
            const e = this._inflate[m];
            if (e) return this._inflate.close(), this._inflate = null, void r(e);
            const n = s.concat(this._inflate[p], this._inflate[u]);
            this._inflate._readableState.endEmitted ? (this._inflate.close(), this._inflate = null) : (this._inflate[u] = 0, this._inflate[p] = [], t && this.params[`${o}_no_context_takeover`] && this._inflate.reset()), r(null, n);
          });
        }
        _compress(e, t, r) {
          const o = this._isServer ? "server" : "client";
          if (!this._deflate) {
            const e = `${o}_max_window_bits`,
              t = "number" != typeof this.params[e] ? n.Z_DEFAULT_WINDOWBITS : this.params[e];
            this._deflate = n.createDeflateRaw({
              ...this._options.zlibDeflateOptions,
              windowBits: t
            }), this._deflate[u] = 0, this._deflate[p] = [], this._deflate.on("data", f);
          }
          this._deflate[d] = r, this._deflate.write(e), this._deflate.flush(n.Z_SYNC_FLUSH, () => {
            if (!this._deflate) return;
            let e = s.concat(this._deflate[p], this._deflate[u]);
            t && (e = new a(e.buffer, e.byteOffset, e.length - 4)), this._deflate[d] = null, this._deflate[u] = 0, this._deflate[p] = [], t && this.params[`${o}_no_context_takeover`] && this._deflate.reset(), r(null, e);
          });
        }
      };
    },
    87492(e, t, r) {
      "use strict";

      const {
          Writable: n
        } = r(2203),
        s = r(31293),
        {
          BINARY_TYPES: o,
          EMPTY_BUFFER: i,
          kStatusCode: a,
          kWebSocket: c
        } = r(78864),
        {
          concat: l,
          toArrayBuffer: u,
          unmask: d
        } = r(39796),
        {
          isValidStatusCode: p,
          isValidUTF8: m
        } = r(16818),
        h = Buffer[Symbol.species];
      e.exports = class extends n {
        constructor(e = {}) {
          super(), this._allowSynchronousEvents = void 0 === e.allowSynchronousEvents || e.allowSynchronousEvents, this._binaryType = e.binaryType || o[0], this._extensions = e.extensions || {}, this._isServer = !!e.isServer, this._maxBufferedChunks = 0 | e.maxBufferedChunks, this._maxFragments = 0 | e.maxFragments, this._maxPayload = 0 | e.maxPayload, this._skipUTF8Validation = !!e.skipUTF8Validation, this[c] = void 0, this._bufferedBytes = 0, this._buffers = [], this._compressed = !1, this._payloadLength = 0, this._mask = void 0, this._fragmented = 0, this._masked = !1, this._fin = !1, this._opcode = 0, this._totalPayloadLength = 0, this._messageLength = 0, this._numFragments = 0, this._fragments = [], this._errored = !1, this._loop = !1, this._state = 0;
        }
        _write(e, t, r) {
          if (8 === this._opcode && 0 == this._state) return r();
          this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks ? r(this.createError(RangeError, "Too many buffered chunks", !1, 1008, "WS_ERR_TOO_MANY_BUFFERED_PARTS")) : (this._bufferedBytes += e.length, this._buffers.push(e), this.startLoop(r));
        }
        consume(e) {
          if (this._bufferedBytes -= e, e === this._buffers[0].length) return this._buffers.shift();
          if (e < this._buffers[0].length) {
            const t = this._buffers[0];
            return this._buffers[0] = new h(t.buffer, t.byteOffset + e, t.length - e), new h(t.buffer, t.byteOffset, e);
          }
          const t = Buffer.allocUnsafe(e);
          do {
            const r = this._buffers[0],
              n = t.length - e;
            e >= r.length ? t.set(this._buffers.shift(), n) : (t.set(new Uint8Array(r.buffer, r.byteOffset, e), n), this._buffers[0] = new h(r.buffer, r.byteOffset + e, r.length - e)), e -= r.length;
          } while (e > 0);
          return t;
        }
        startLoop(e) {
          this._loop = !0;
          do {
            switch (this._state) {
              case 0:
                this.getInfo(e);
                break;
              case 1:
                this.getPayloadLength16(e);
                break;
              case 2:
                this.getPayloadLength64(e);
                break;
              case 3:
                this.getMask();
                break;
              case 4:
                this.getData(e);
                break;
              case 5:
              case 6:
                return void (this._loop = !1);
            }
          } while (this._loop);
          this._errored || e();
        }
        getInfo(e) {
          if (this._bufferedBytes < 2) return void (this._loop = !1);
          const t = this.consume(2);
          if (48 & t[0]) {
            return void e(this.createError(RangeError, "RSV2 and RSV3 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_2_3"));
          }
          const r = !(64 & ~t[0]);
          if (!r || this._extensions[s.extensionName]) {
            if (this._fin = !(128 & ~t[0]), this._opcode = 15 & t[0], this._payloadLength = 127 & t[1], 0 === this._opcode) {
              if (r) {
                return void e(this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
              }
              if (!this._fragmented) {
                return void e(this.createError(RangeError, "invalid opcode 0", !0, 1002, "WS_ERR_INVALID_OPCODE"));
              }
              this._opcode = this._fragmented;
            } else if (1 === this._opcode || 2 === this._opcode) {
              if (this._fragmented) {
                return void e(this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE"));
              }
              this._compressed = r;
            } else {
              if (!(this._opcode > 7 && this._opcode < 11)) {
                return void e(this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE"));
              }
              if (!this._fin) {
                return void e(this.createError(RangeError, "FIN must be set", !0, 1002, "WS_ERR_EXPECTED_FIN"));
              }
              if (r) {
                return void e(this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
              }
              if (this._payloadLength > 125 || 8 === this._opcode && 1 === this._payloadLength) {
                return void e(this.createError(RangeError, `invalid payload length ${this._payloadLength}`, !0, 1002, "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"));
              }
            }
            if (this._fin || this._fragmented || (this._fragmented = this._opcode), this._masked = !(128 & ~t[1]), this._isServer) {
              if (!this._masked) {
                return void e(this.createError(RangeError, "MASK must be set", !0, 1002, "WS_ERR_EXPECTED_MASK"));
              }
            } else if (this._masked) {
              return void e(this.createError(RangeError, "MASK must be clear", !0, 1002, "WS_ERR_UNEXPECTED_MASK"));
            }
            126 === this._payloadLength ? this._state = 1 : 127 === this._payloadLength ? this._state = 2 : this.haveLength(e);
          } else {
            e(this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
          }
        }
        getPayloadLength16(e) {
          this._bufferedBytes < 2 ? this._loop = !1 : (this._payloadLength = this.consume(2).readUInt16BE(0), this.haveLength(e));
        }
        getPayloadLength64(e) {
          if (this._bufferedBytes < 8) return void (this._loop = !1);
          const t = this.consume(8),
            r = t.readUInt32BE(0);
          if (r > Math.pow(2, 21) - 1) {
            e(this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", !1, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"));
          } else this._payloadLength = r * Math.pow(2, 32) + t.readUInt32BE(4), this.haveLength(e);
        }
        haveLength(e) {
          if (this._payloadLength && this._opcode < 8 && (this._totalPayloadLength += this._payloadLength, this._totalPayloadLength > this._maxPayload && this._maxPayload > 0)) {
            e(this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"));
          } else this._masked ? this._state = 3 : this._state = 4;
        }
        getMask() {
          this._bufferedBytes < 4 ? this._loop = !1 : (this._mask = this.consume(4), this._state = 4);
        }
        getData(e) {
          let t = i;
          if (this._payloadLength) {
            if (this._bufferedBytes < this._payloadLength) return void (this._loop = !1);
            t = this.consume(this._payloadLength), this._masked && this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3] && d(t, this._mask);
          }
          if (this._opcode > 7) this.controlMessage(t, e);else if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
            e(this.createError(RangeError, "Too many message fragments", !1, 1008, "WS_ERR_TOO_MANY_BUFFERED_PARTS"));
          } else {
            if (this._compressed) return this._state = 5, void this.decompress(t, e);
            t.length && (this._messageLength = this._totalPayloadLength, this._fragments.push(t)), this.dataMessage(e);
          }
        }
        decompress(e, t) {
          this._extensions[s.extensionName].decompress(e, this._fin, (e, r) => {
            if (e) return t(e);
            if (r.length) {
              if (this._messageLength += r.length, this._messageLength > this._maxPayload && this._maxPayload > 0) {
                const e = this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
                return void t(e);
              }
              this._fragments.push(r);
            }
            this.dataMessage(t), 0 === this._state && this.startLoop(t);
          });
        }
        dataMessage(e) {
          if (!this._fin) return void (this._state = 0);
          const t = this._messageLength,
            r = this._fragments;
          if (this._totalPayloadLength = 0, this._messageLength = 0, this._fragmented = 0, this._numFragments = 0, this._fragments = [], 2 === this._opcode) {
            let n;
            n = "nodebuffer" === this._binaryType ? l(r, t) : "arraybuffer" === this._binaryType ? u(l(r, t)) : "blob" === this._binaryType ? new Blob(r) : r, this._allowSynchronousEvents ? (this.emit("message", n, !0), this._state = 0) : (this._state = 6, setImmediate(() => {
              this.emit("message", n, !0), this._state = 0, this.startLoop(e);
            }));
          } else {
            const n = l(r, t);
            if (!this._skipUTF8Validation && !m(n)) {
              const t = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
              return void e(t);
            }
            5 === this._state || this._allowSynchronousEvents ? (this.emit("message", n, !1), this._state = 0) : (this._state = 6, setImmediate(() => {
              this.emit("message", n, !1), this._state = 0, this.startLoop(e);
            }));
          }
        }
        controlMessage(e, t) {
          if (8 !== this._opcode) this._allowSynchronousEvents ? (this.emit(9 === this._opcode ? "ping" : "pong", e), this._state = 0) : (this._state = 6, setImmediate(() => {
            this.emit(9 === this._opcode ? "ping" : "pong", e), this._state = 0, this.startLoop(t);
          }));else {
            if (0 === e.length) this._loop = !1, this.emit("conclude", 1005, i), this.end();else {
              const r = e.readUInt16BE(0);
              if (!p(r)) {
                const e = this.createError(RangeError, `invalid status code ${r}`, !0, 1002, "WS_ERR_INVALID_CLOSE_CODE");
                return void t(e);
              }
              const n = new h(e.buffer, e.byteOffset + 2, e.length - 2);
              if (!this._skipUTF8Validation && !m(n)) {
                const e = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
                return void t(e);
              }
              this._loop = !1, this.emit("conclude", r, n), this.end();
            }
            this._state = 0;
          }
        }
        createError(e, t, r, n, s) {
          this._loop = !1, this._errored = !0;
          const o = new e(r ? `Invalid WebSocket frame: ${t}` : t);
          return Error.captureStackTrace(o, this.createError), o.code = s, o[a] = n, o;
        }
      };
    },
    35100(e, t, r) {
      "use strict";

      const {
          Duplex: n
        } = r(2203),
        {
          randomFillSync: s
        } = r(76982),
        {
          types: {
            isUint8Array: o
          }
        } = r(39023),
        i = r(31293),
        {
          EMPTY_BUFFER: a,
          kWebSocket: c,
          NOOP: l
        } = r(78864),
        {
          isBlob: u,
          isValidStatusCode: d
        } = r(16818),
        {
          mask: p,
          toBuffer: m
        } = r(39796),
        h = Symbol("kByteLength"),
        f = Buffer.alloc(4),
        g = 8192;
      let y,
        w = g;
      class v {
        constructor(e, t, r) {
          this._extensions = t || {}, r && (this._generateMask = r, this._maskBuffer = Buffer.alloc(4)), this._socket = e, this._firstFragment = !0, this._compress = !1, this._bufferedBytes = 0, this._queue = [], this._state = 0, this.onerror = l, this[c] = void 0;
        }
        static frame(e, t) {
          let r,
            n,
            o = !1,
            i = 2,
            a = !1;
          t.mask && (r = t.maskBuffer || f, t.generateMask ? t.generateMask(r) : (w === g && (void 0 === y && (y = Buffer.alloc(g)), s(y, 0, g), w = 0), r[0] = y[w++], r[1] = y[w++], r[2] = y[w++], r[3] = y[w++]), a = !(r[0] | r[1] | r[2] | r[3]), i = 6), "string" == typeof e ? n = t.mask && !a || void 0 === t[h] ? (e = Buffer.from(e)).length : t[h] : (n = e.length, o = t.mask && t.readOnly && !a);
          let c = n;
          n >= 65536 ? (i += 8, c = 127) : n > 125 && (i += 2, c = 126);
          const l = Buffer.allocUnsafe(o ? n + i : i);
          return l[0] = t.fin ? 128 | t.opcode : t.opcode, t.rsv1 && (l[0] |= 64), l[1] = c, 126 === c ? l.writeUInt16BE(n, 2) : 127 === c && (l[2] = l[3] = 0, l.writeUIntBE(n, 4, 6)), t.mask ? (l[1] |= 128, l[i - 4] = r[0], l[i - 3] = r[1], l[i - 2] = r[2], l[i - 1] = r[3], a ? [l, e] : o ? (p(e, r, l, i, n), [l]) : (p(e, r, e, 0, n), [l, e])) : [l, e];
        }
        close(e, t, r, n) {
          let s;
          if (void 0 === e) s = a;else {
            if ("number" != typeof e || !d(e)) throw new TypeError("First argument must be a valid error code number");
            if (void 0 !== t && t.length) {
              const r = Buffer.byteLength(t);
              if (r > 123) throw new RangeError("The message must not be greater than 123 bytes");
              if (s = Buffer.allocUnsafe(2 + r), s.writeUInt16BE(e, 0), "string" == typeof t) s.write(t, 2);else {
                if (!o(t)) throw new TypeError("Second argument must be a string or a Uint8Array");
                s.set(t, 2);
              }
            } else s = Buffer.allocUnsafe(2), s.writeUInt16BE(e, 0);
          }
          const i = {
            [h]: s.length,
            fin: !0,
            generateMask: this._generateMask,
            mask: r,
            maskBuffer: this._maskBuffer,
            opcode: 8,
            readOnly: !1,
            rsv1: !1
          };
          0 !== this._state ? this.enqueue([this.dispatch, s, !1, i, n]) : this.sendFrame(v.frame(s, i), n);
        }
        ping(e, t, r) {
          let n, s;
          if ("string" == typeof e ? (n = Buffer.byteLength(e), s = !1) : u(e) ? (n = e.size, s = !1) : (n = (e = m(e)).length, s = m.readOnly), n > 125) throw new RangeError("The data size must not be greater than 125 bytes");
          const o = {
            [h]: n,
            fin: !0,
            generateMask: this._generateMask,
            mask: t,
            maskBuffer: this._maskBuffer,
            opcode: 9,
            readOnly: s,
            rsv1: !1
          };
          u(e) ? 0 !== this._state ? this.enqueue([this.getBlobData, e, !1, o, r]) : this.getBlobData(e, !1, o, r) : 0 !== this._state ? this.enqueue([this.dispatch, e, !1, o, r]) : this.sendFrame(v.frame(e, o), r);
        }
        pong(e, t, r) {
          let n, s;
          if ("string" == typeof e ? (n = Buffer.byteLength(e), s = !1) : u(e) ? (n = e.size, s = !1) : (n = (e = m(e)).length, s = m.readOnly), n > 125) throw new RangeError("The data size must not be greater than 125 bytes");
          const o = {
            [h]: n,
            fin: !0,
            generateMask: this._generateMask,
            mask: t,
            maskBuffer: this._maskBuffer,
            opcode: 10,
            readOnly: s,
            rsv1: !1
          };
          u(e) ? 0 !== this._state ? this.enqueue([this.getBlobData, e, !1, o, r]) : this.getBlobData(e, !1, o, r) : 0 !== this._state ? this.enqueue([this.dispatch, e, !1, o, r]) : this.sendFrame(v.frame(e, o), r);
        }
        send(e, t, r) {
          const n = this._extensions[i.extensionName];
          let s,
            o,
            a = t.binary ? 2 : 1,
            c = t.compress;
          "string" == typeof e ? (s = Buffer.byteLength(e), o = !1) : u(e) ? (s = e.size, o = !1) : (s = (e = m(e)).length, o = m.readOnly), this._firstFragment ? (this._firstFragment = !1, c && n && n.params[n._isServer ? "server_no_context_takeover" : "client_no_context_takeover"] && (c = s >= n._threshold), this._compress = c) : (c = !1, a = 0), t.fin && (this._firstFragment = !0);
          const l = {
            [h]: s,
            fin: t.fin,
            generateMask: this._generateMask,
            mask: t.mask,
            maskBuffer: this._maskBuffer,
            opcode: a,
            readOnly: o,
            rsv1: c
          };
          u(e) ? 0 !== this._state ? this.enqueue([this.getBlobData, e, this._compress, l, r]) : this.getBlobData(e, this._compress, l, r) : 0 !== this._state ? this.enqueue([this.dispatch, e, this._compress, l, r]) : this.dispatch(e, this._compress, l, r);
        }
        getBlobData(e, t, r, n) {
          this._bufferedBytes += r[h], this._state = 2, e.arrayBuffer().then(e => {
            if (this._socket.destroyed) {
              const e = new Error("The socket was closed while the blob was being read");
              return void process.nextTick(_, this, e, n);
            }
            this._bufferedBytes -= r[h];
            const s = m(e);
            t ? this.dispatch(s, t, r, n) : (this._state = 0, this.sendFrame(v.frame(s, r), n), this.dequeue());
          }).catch(e => {
            process.nextTick(b, this, e, n);
          });
        }
        dispatch(e, t, r, n) {
          if (!t) return void this.sendFrame(v.frame(e, r), n);
          const s = this._extensions[i.extensionName];
          this._bufferedBytes += r[h], this._state = 1, s.compress(e, r.fin, (e, t) => {
            if (this._socket.destroyed) {
              _(this, new Error("The socket was closed while data was being compressed"), n);
            } else this._bufferedBytes -= r[h], this._state = 0, r.readOnly = !1, this.sendFrame(v.frame(t, r), n), this.dequeue();
          });
        }
        dequeue() {
          for (; 0 === this._state && this._queue.length;) {
            const e = this._queue.shift();
            this._bufferedBytes -= e[3][h], Reflect.apply(e[0], this, e.slice(1));
          }
        }
        enqueue(e) {
          this._bufferedBytes += e[3][h], this._queue.push(e);
        }
        sendFrame(e, t) {
          2 === e.length ? (this._socket.cork(), this._socket.write(e[0]), this._socket.write(e[1], t), this._socket.uncork()) : this._socket.write(e[0], t);
        }
      }
      function _(e, t, r) {
        "function" == typeof r && r(t);
        for (let r = 0; r < e._queue.length; r++) {
          const n = e._queue[r],
            s = n[n.length - 1];
          "function" == typeof s && s(t);
        }
      }
      function b(e, t, r) {
        _(e, t, r), e.onerror(t);
      }
      e.exports = v;
    },
    13405(e, t, r) {
      "use strict";

      r(49038);
      const {
        Duplex: n
      } = r(2203);
      function s(e) {
        e.emit("close");
      }
      function o() {
        !this.destroyed && this._writableState.finished && this.destroy();
      }
      function i(e) {
        this.removeListener("error", i), this.destroy(), 0 === this.listenerCount("error") && this.emit("error", e);
      }
      e.exports = function (e, t) {
        let r = !0;
        const a = new n({
          ...t,
          autoDestroy: !1,
          emitClose: !1,
          objectMode: !1,
          writableObjectMode: !1
        });
        return e.on("message", (function (t, r) {
          const n = !r && a._readableState.objectMode ? t.toString() : t;
          a.push(n) || e.pause();
        })), e.once("error", (function (e) {
          a.destroyed || (r = !1, a.destroy(e));
        })), e.once("close", (function () {
          a.destroyed || a.push(null);
        })), a._destroy = function (t, n) {
          if (e.readyState === e.CLOSED) return n(t), void process.nextTick(s, a);
          let o = !1;
          e.once("error", (function (e) {
            o = !0, n(e);
          })), e.once("close", (function () {
            o || n(t), process.nextTick(s, a);
          })), r && e.terminate();
        }, a._final = function (t) {
          e.readyState !== e.CONNECTING ? null !== e._socket && (e._socket._writableState.finished ? (t(), a._readableState.endEmitted && a.destroy()) : (e._socket.once("finish", (function () {
            t();
          })), e.close())) : e.once("open", (function () {
            a._final(t);
          }));
        }, a._read = function () {
          e.isPaused && e.resume();
        }, a._write = function (t, r, n) {
          e.readyState !== e.CONNECTING ? e.send(t, n) : e.once("open", (function () {
            a._write(t, r, n);
          }));
        }, a.on("end", o), a.on("error", i), a;
      };
    },
    41403(e, t, r) {
      "use strict";

      const {
        tokenChars: n
      } = r(16818);
      e.exports = {
        parse: function (e) {
          const t = new Set();
          let r = -1,
            s = -1,
            o = 0;
          for (; o < e.length; o++) {
            const i = e.charCodeAt(o);
            if (-1 === s && 1 === n[i]) -1 === r && (r = o);else if (0 === o || 32 !== i && 9 !== i) {
              if (44 !== i) throw new SyntaxError(`Unexpected character at index ${o}`);
              {
                if (-1 === r) throw new SyntaxError(`Unexpected character at index ${o}`);
                -1 === s && (s = o);
                const n = e.slice(r, s);
                if (t.has(n)) throw new SyntaxError(`The "${n}" subprotocol is duplicated`);
                t.add(n), r = s = -1;
              }
            } else -1 === s && -1 !== r && (s = o);
          }
          if (-1 === r || -1 !== s) throw new SyntaxError("Unexpected end of input");
          const i = e.slice(r, o);
          if (t.has(i)) throw new SyntaxError(`The "${i}" subprotocol is duplicated`);
          return t.add(i), t;
        }
      };
    },
    16818(e, t, r) {
      "use strict";

      const {
          isUtf8: n
        } = r(20181),
        {
          hasBlob: s
        } = r(78864);
      function o(e) {
        const t = e.length;
        let r = 0;
        for (; r < t;) if (128 & e[r]) {
          if (192 == (224 & e[r])) {
            if (r + 1 === t || 128 != (192 & e[r + 1]) || 192 == (254 & e[r])) return !1;
            r += 2;
          } else if (224 == (240 & e[r])) {
            if (r + 2 >= t || 128 != (192 & e[r + 1]) || 128 != (192 & e[r + 2]) || 224 === e[r] && 128 == (224 & e[r + 1]) || 237 === e[r] && 160 == (224 & e[r + 1])) return !1;
            r += 3;
          } else {
            if (240 != (248 & e[r])) return !1;
            if (r + 3 >= t || 128 != (192 & e[r + 1]) || 128 != (192 & e[r + 2]) || 128 != (192 & e[r + 3]) || 240 === e[r] && 128 == (240 & e[r + 1]) || 244 === e[r] && e[r + 1] > 143 || e[r] > 244) return !1;
            r += 4;
          }
        } else r++;
        return !0;
      }
      if (e.exports = {
        isBlob: function (e) {
          return s && "object" == typeof e && "function" == typeof e.arrayBuffer && "string" == typeof e.type && "function" == typeof e.stream && ("Blob" === e[Symbol.toStringTag] || "File" === e[Symbol.toStringTag]);
        },
        isValidStatusCode: function (e) {
          return e >= 1e3 && e <= 1014 && 1004 !== e && 1005 !== e && 1006 !== e || e >= 3e3 && e <= 4999;
        },
        isValidUTF8: o,
        tokenChars: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0]
      }, n) e.exports.isValidUTF8 = function (e) {
        return e.length < 24 ? o(e) : n(e);
      };else if (!process.env.WS_NO_UTF_8_VALIDATE) try {
        const t = r(26809);
        e.exports.isValidUTF8 = function (e) {
          return e.length < 32 ? o(e) : t(e);
        };
      } catch (e) {}
    }