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
    },
    81208(e, t, r) {
      "use strict";

      const n = r(24434),
        s = r(58611),
        {
          Duplex: o
        } = r(2203),
        {
          createHash: i
        } = r(76982),
        a = r(67592),
        c = r(31293),
        l = r(41403),
        u = r(49038),
        {
          CLOSE_TIMEOUT: d,
          GUID: p,
          kWebSocket: m
        } = r(78864),
        h = /^[+/0-9A-Za-z]{22}==$/;
      function f(e) {
        e._state = 2, e.emit("close");
      }
      function g() {
        this.destroy();
      }
      function y(e, t, r, n) {
        r = r || s.STATUS_CODES[t], n = {
          Connection: "close",
          "Content-Type": "text/html",
          "Content-Length": Buffer.byteLength(r),
          ...n
        }, e.once("finish", e.destroy), e.end(`HTTP/1.1 ${t} ${s.STATUS_CODES[t]}\r\n` + Object.keys(n).map(e => `${e}: ${n[e]}`).join("\r\n") + "\r\n\r\n" + r);
      }
      function w(e, t, r, n, s, o) {
        if (e.listenerCount("wsClientError")) {
          const n = new Error(s);
          Error.captureStackTrace(n, w), e.emit("wsClientError", n, r, t);
        } else y(r, n, s, o);
      }
      e.exports = class extends n {
        constructor(e, t) {
          if (super(), null == (e = {
            allowSynchronousEvents: !0,
            autoPong: !0,
            maxBufferedChunks: 262144,
            maxFragments: 16384,
            maxPayload: 104857600,
            skipUTF8Validation: !1,
            perMessageDeflate: !1,
            handleProtocols: null,
            clientTracking: !0,
            closeTimeout: d,
            verifyClient: null,
            noServer: !1,
            backlog: null,
            server: null,
            host: null,
            path: null,
            port: null,
            WebSocket: u,
            ...e
          }).port && !e.server && !e.noServer || null != e.port && (e.server || e.noServer) || e.server && e.noServer) throw new TypeError('One and only one of the "port", "server", or "noServer" options must be specified');
          if (null != e.port ? (this._server = s.createServer((e, t) => {
            const r = s.STATUS_CODES[426];
            t.writeHead(426, {
              "Content-Length": r.length,
              "Content-Type": "text/plain"
            }), t.end(r);
          }), this._server.listen(e.port, e.host, e.backlog, t)) : e.server && (this._server = e.server), this._server) {
            const e = this.emit.bind(this, "connection");
            this._removeListeners = function (e, t) {
              for (const r of Object.keys(t)) e.on(r, t[r]);
              return function () {
                for (const r of Object.keys(t)) e.removeListener(r, t[r]);
              };
            }(this._server, {
              listening: this.emit.bind(this, "listening"),
              error: this.emit.bind(this, "error"),
              upgrade: (t, r, n) => {
                this.handleUpgrade(t, r, n, e);
              }
            });
          }
          !0 === e.perMessageDeflate && (e.perMessageDeflate = {}), e.clientTracking && (this.clients = new Set(), this._shouldEmitClose = !1), this.options = e, this._state = 0;
        }
        address() {
          if (this.options.noServer) throw new Error('The server is operating in "noServer" mode');
          return this._server ? this._server.address() : null;
        }
        close(e) {
          if (2 === this._state) return e && this.once("close", () => {
            e(new Error("The server is not running"));
          }), void process.nextTick(f, this);
          if (e && this.once("close", e), 1 !== this._state) if (this._state = 1, this.options.noServer || this.options.server) this._server && (this._removeListeners(), this._removeListeners = this._server = null), this.clients && this.clients.size ? this._shouldEmitClose = !0 : process.nextTick(f, this);else {
            const e = this._server;
            this._removeListeners(), this._removeListeners = this._server = null, e.close(() => {
              f(this);
            });
          }
        }
        shouldHandle(e) {
          if (this.options.path) {
            const t = e.url.indexOf("?");
            if ((-1 !== t ? e.url.slice(0, t) : e.url) !== this.options.path) return !1;
          }
          return !0;
        }
        handleUpgrade(e, t, r, n) {
          t.on("error", g);
          const s = e.headers["sec-websocket-key"],
            o = e.headers.upgrade,
            i = +e.headers["sec-websocket-version"];
          if ("GET" !== e.method) {
            return void w(this, e, t, 405, "Invalid HTTP method");
          }
          if (void 0 === o || "websocket" !== o.toLowerCase()) {
            return void w(this, e, t, 400, "Invalid Upgrade header");
          }
          if (void 0 === s || !h.test(s)) {
            return void w(this, e, t, 400, "Missing or invalid Sec-WebSocket-Key header");
          }
          if (13 !== i && 8 !== i) {
            return void w(this, e, t, 400, "Missing or invalid Sec-WebSocket-Version header", {
              "Sec-WebSocket-Version": "13, 8"
            });
          }
          if (!this.shouldHandle(e)) return void y(t, 400);
          const u = e.headers["sec-websocket-protocol"];
          let d = new Set();
          if (void 0 !== u) try {
            d = l.parse(u);
          } catch (r) {
            return void w(this, e, t, 400, "Invalid Sec-WebSocket-Protocol header");
          }
          const p = e.headers["sec-websocket-extensions"],
            m = {};
          if (this.options.perMessageDeflate && void 0 !== p) {
            const r = new c({
              ...this.options.perMessageDeflate,
              isServer: !0,
              maxPayload: this.options.maxPayload
            });
            try {
              const e = a.parse(p);
              e[c.extensionName] && (r.accept(e[c.extensionName]), m[c.extensionName] = r);
            } catch (r) {
              return void w(this, e, t, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
            }
          }
          if (this.options.verifyClient) {
            const o = {
              origin: e.headers["" + (8 === i ? "sec-websocket-origin" : "origin")],
              secure: !(!e.socket.authorized && !e.socket.encrypted),
              req: e
            };
            if (2 === this.options.verifyClient.length) return void this.options.verifyClient(o, (o, i, a, c) => {
              if (!o) return y(t, i || 401, a, c);
              this.completeUpgrade(m, s, d, e, t, r, n);
            });
            if (!this.options.verifyClient(o)) return y(t, 401);
          }
          this.completeUpgrade(m, s, d, e, t, r, n);
        }
        completeUpgrade(e, t, r, n, s, o, l) {
          if (!s.readable || !s.writable) return s.destroy();
          if (s[m]) throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
          if (this._state > 0) return y(s, 503);
          const u = ["HTTP/1.1 101 Switching Protocols", "Upgrade: websocket", "Connection: Upgrade", `Sec-WebSocket-Accept: ${i("sha1").update(t + p).digest("base64")}`],
            d = new this.options.WebSocket(null, void 0, this.options);
          if (r.size) {
            const e = this.options.handleProtocols ? this.options.handleProtocols(r, n) : r.values().next().value;
            e && (u.push(`Sec-WebSocket-Protocol: ${e}`), d._protocol = e);
          }
          if (e[c.extensionName]) {
            const t = e[c.extensionName].params,
              r = a.format({
                [c.extensionName]: [t]
              });
            u.push(`Sec-WebSocket-Extensions: ${r}`), d._extensions = e;
          }
          this.emit("headers", u, n), s.write(u.concat("\r\n").join("\r\n")), s.removeListener("error", g), d.setSocket(s, o, {
            allowSynchronousEvents: this.options.allowSynchronousEvents,
            maxBufferedChunks: this.options.maxBufferedChunks,
            maxFragments: this.options.maxFragments,
            maxPayload: this.options.maxPayload,
            skipUTF8Validation: this.options.skipUTF8Validation
          }), this.clients && (this.clients.add(d), d.on("close", () => {
            this.clients.delete(d), this._shouldEmitClose && !this.clients.size && process.nextTick(f, this);
          })), l(d, n);
        }
      };
    }