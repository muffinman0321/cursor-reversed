5111(t, r, e) {
      "use strict";

      const {
          Writable: n
        } = e(2203),
        s = e(1293),
        {
          BINARY_TYPES: i,
          EMPTY_BUFFER: o,
          kStatusCode: a,
          kWebSocket: u
        } = e(8864),
        {
          concat: c,
          toArrayBuffer: l,
          unmask: m
        } = e(9796),
        {
          isValidStatusCode: d,
          isValidUTF8: f
        } = e(6818),
        p = Buffer[Symbol.species];
      t.exports = class extends n {
        constructor(t = {}) {
          super(), this._allowSynchronousEvents = void 0 === t.allowSynchronousEvents || t.allowSynchronousEvents, this._binaryType = t.binaryType || i[0], this._extensions = t.extensions || {}, this._isServer = !!t.isServer, this._maxBufferedChunks = 0 | t.maxBufferedChunks, this._maxFragments = 0 | t.maxFragments, this._maxPayload = 0 | t.maxPayload, this._skipUTF8Validation = !!t.skipUTF8Validation, this[u] = void 0, this._bufferedBytes = 0, this._buffers = [], this._compressed = !1, this._payloadLength = 0, this._mask = void 0, this._fragmented = 0, this._masked = !1, this._fin = !1, this._opcode = 0, this._totalPayloadLength = 0, this._messageLength = 0, this._numFragments = 0, this._fragments = [], this._errored = !1, this._loop = !1, this._state = 0;
        }
        _write(t, r, e) {
          if (8 === this._opcode && 0 == this._state) return e();
          this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks ? e(this.createError(RangeError, "Too many buffered chunks", !1, 1008, "WS_ERR_TOO_MANY_BUFFERED_PARTS")) : (this._bufferedBytes += t.length, this._buffers.push(t), this.startLoop(e));
        }
        consume(t) {
          if (this._bufferedBytes -= t, t === this._buffers[0].length) return this._buffers.shift();
          if (t < this._buffers[0].length) {
            const r = this._buffers[0];
            return this._buffers[0] = new p(r.buffer, r.byteOffset + t, r.length - t), new p(r.buffer, r.byteOffset, t);
          }
          const r = Buffer.allocUnsafe(t);
          do {
            const e = this._buffers[0],
              n = r.length - t;
            t >= e.length ? r.set(this._buffers.shift(), n) : (r.set(new Uint8Array(e.buffer, e.byteOffset, t), n), this._buffers[0] = new p(e.buffer, e.byteOffset + t, e.length - t)), t -= e.length;
          } while (t > 0);
          return r;
        }
        startLoop(t) {
          this._loop = !0;
          do {
            switch (this._state) {
              case 0:
                this.getInfo(t);
                break;
              case 1:
                this.getPayloadLength16(t);
                break;
              case 2:
                this.getPayloadLength64(t);
                break;
              case 3:
                this.getMask();
                break;
              case 4:
                this.getData(t);
                break;
              case 5:
              case 6:
                return void (this._loop = !1);
            }
          } while (this._loop);
          this._errored || t();
        }
        getInfo(t) {
          if (this._bufferedBytes < 2) return void (this._loop = !1);
          const r = this.consume(2);
          if (48 & r[0]) {
            return void t(this.createError(RangeError, "RSV2 and RSV3 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_2_3"));
          }
          const e = !(64 & ~r[0]);
          if (!e || this._extensions[s.extensionName]) {
            if (this._fin = !(128 & ~r[0]), this._opcode = 15 & r[0], this._payloadLength = 127 & r[1], 0 === this._opcode) {
              if (e) {
                return void t(this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
              }
              if (!this._fragmented) {
                return void t(this.createError(RangeError, "invalid opcode 0", !0, 1002, "WS_ERR_INVALID_OPCODE"));
              }
              this._opcode = this._fragmented;
            } else if (1 === this._opcode || 2 === this._opcode) {
              if (this._fragmented) {
                return void t(this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE"));
              }
              this._compressed = e;
            } else {
              if (!(this._opcode > 7 && this._opcode < 11)) {
                return void t(this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE"));
              }
              if (!this._fin) {
                return void t(this.createError(RangeError, "FIN must be set", !0, 1002, "WS_ERR_EXPECTED_FIN"));
              }
              if (e) {
                return void t(this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
              }
              if (this._payloadLength > 125 || 8 === this._opcode && 1 === this._payloadLength) {
                return void t(this.createError(RangeError, `invalid payload length ${this._payloadLength}`, !0, 1002, "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"));
              }
            }
            if (this._fin || this._fragmented || (this._fragmented = this._opcode), this._masked = !(128 & ~r[1]), this._isServer) {
              if (!this._masked) {
                return void t(this.createError(RangeError, "MASK must be set", !0, 1002, "WS_ERR_EXPECTED_MASK"));
              }
            } else if (this._masked) {
              return void t(this.createError(RangeError, "MASK must be clear", !0, 1002, "WS_ERR_UNEXPECTED_MASK"));
            }
            126 === this._payloadLength ? this._state = 1 : 127 === this._payloadLength ? this._state = 2 : this.haveLength(t);
          } else {
            t(this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
          }
        }
        getPayloadLength16(t) {
          this._bufferedBytes < 2 ? this._loop = !1 : (this._payloadLength = this.consume(2).readUInt16BE(0), this.haveLength(t));
        }
        getPayloadLength64(t) {
          if (this._bufferedBytes < 8) return void (this._loop = !1);
          const r = this.consume(8),
            e = r.readUInt32BE(0);
          if (e > Math.pow(2, 21) - 1) {
            t(this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", !1, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"));
          } else this._payloadLength = e * Math.pow(2, 32) + r.readUInt32BE(4), this.haveLength(t);
        }
        haveLength(t) {
          if (this._payloadLength && this._opcode < 8 && (this._totalPayloadLength += this._payloadLength, this._totalPayloadLength > this._maxPayload && this._maxPayload > 0)) {
            t(this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"));
          } else this._masked ? this._state = 3 : this._state = 4;
        }
        getMask() {
          this._bufferedBytes < 4 ? this._loop = !1 : (this._mask = this.consume(4), this._state = 4);
        }
        getData(t) {
          let r = o;
          if (this._payloadLength) {
            if (this._bufferedBytes < this._payloadLength) return void (this._loop = !1);
            r = this.consume(this._payloadLength), this._masked && this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3] && m(r, this._mask);
          }
          if (this._opcode > 7) this.controlMessage(r, t);else if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
            t(this.createError(RangeError, "Too many message fragments", !1, 1008, "WS_ERR_TOO_MANY_BUFFERED_PARTS"));
          } else {
            if (this._compressed) return this._state = 5, void this.decompress(r, t);
            r.length && (this._messageLength = this._totalPayloadLength, this._fragments.push(r)), this.dataMessage(t);
          }
        }
        decompress(t, r) {
          this._extensions[s.extensionName].decompress(t, this._fin, (t, e) => {
            if (t) return r(t);
            if (e.length) {
              if (this._messageLength += e.length, this._messageLength > this._maxPayload && this._maxPayload > 0) {
                const t = this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
                return void r(t);
              }
              this._fragments.push(e);
            }
            this.dataMessage(r), 0 === this._state && this.startLoop(r);
          });
        }
        dataMessage(t) {
          if (!this._fin) return void (this._state = 0);
          const r = this._messageLength,
            e = this._fragments;
          if (this._totalPayloadLength = 0, this._messageLength = 0, this._fragmented = 0, this._numFragments = 0, this._fragments = [], 2 === this._opcode) {
            let n;
            n = "nodebuffer" === this._binaryType ? c(e, r) : "arraybuffer" === this._binaryType ? l(c(e, r)) : "blob" === this._binaryType ? new Blob(e) : e, this._allowSynchronousEvents ? (this.emit("message", n, !0), this._state = 0) : (this._state = 6, setImmediate(() => {
              this.emit("message", n, !0), this._state = 0, this.startLoop(t);
            }));
          } else {
            const n = c(e, r);
            if (!this._skipUTF8Validation && !f(n)) {
              const r = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
              return void t(r);
            }
            5 === this._state || this._allowSynchronousEvents ? (this.emit("message", n, !1), this._state = 0) : (this._state = 6, setImmediate(() => {
              this.emit("message", n, !1), this._state = 0, this.startLoop(t);
            }));
          }
        }
        controlMessage(t, r) {
          if (8 !== this._opcode) this._allowSynchronousEvents ? (this.emit(9 === this._opcode ? "ping" : "pong", t), this._state = 0) : (this._state = 6, setImmediate(() => {
            this.emit(9 === this._opcode ? "ping" : "pong", t), this._state = 0, this.startLoop(r);
          }));else {
            if (0 === t.length) this._loop = !1, this.emit("conclude", 1005, o), this.end();else {
              const e = t.readUInt16BE(0);
              if (!d(e)) {
                const t = this.createError(RangeError, `invalid status code ${e}`, !0, 1002, "WS_ERR_INVALID_CLOSE_CODE");
                return void r(t);
              }
              const n = new p(t.buffer, t.byteOffset + 2, t.length - 2);
              if (!this._skipUTF8Validation && !f(n)) {
                const t = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
                return void r(t);
              }
              this._loop = !1, this.emit("conclude", e, n), this.end();
            }
            this._state = 0;
          }
        }
        createError(t, r, e, n, s) {
          this._loop = !1, this._errored = !0;
          const i = new t(e ? `Invalid WebSocket frame: ${r}` : r);
          return Error.captureStackTrace(i, this.createError), i.code = s, i[a] = n, i;
        }
      };
    },
    5100(t, r, e) {
      "use strict";

      const {
          Duplex: n
        } = e(2203),
        {
          randomFillSync: s
        } = e(6982),
        {
          types: {
            isUint8Array: i
          }
        } = e(9023),
        o = e(1293),
        {
          EMPTY_BUFFER: a,
          kWebSocket: u,
          NOOP: c
        } = e(8864),
        {
          isBlob: l,
          isValidStatusCode: m
        } = e(6818),
        {
          mask: d,
          toBuffer: f
        } = e(9796),
        p = Symbol("kByteLength"),
        h = Buffer.alloc(4),
        g = 8192;
      let _,
        y = g;
      class w {
        constructor(t, r, e) {
          this._extensions = r || {}, e && (this._generateMask = e, this._maskBuffer = Buffer.alloc(4)), this._socket = t, this._firstFragment = !0, this._compress = !1, this._bufferedBytes = 0, this._queue = [], this._state = 0, this.onerror = c, this[u] = void 0;
        }
        static frame(t, r) {
          let e,
            n,
            i = !1,
            o = 2,
            a = !1;
          r.mask && (e = r.maskBuffer || h, r.generateMask ? r.generateMask(e) : (y === g && (void 0 === _ && (_ = Buffer.alloc(g)), s(_, 0, g), y = 0), e[0] = _[y++], e[1] = _[y++], e[2] = _[y++], e[3] = _[y++]), a = !(e[0] | e[1] | e[2] | e[3]), o = 6), "string" == typeof t ? n = r.mask && !a || void 0 === r[p] ? (t = Buffer.from(t)).length : r[p] : (n = t.length, i = r.mask && r.readOnly && !a);
          let u = n;
          n >= 65536 ? (o += 8, u = 127) : n > 125 && (o += 2, u = 126);
          const c = Buffer.allocUnsafe(i ? n + o : o);
          return c[0] = r.fin ? 128 | r.opcode : r.opcode, r.rsv1 && (c[0] |= 64), c[1] = u, 126 === u ? c.writeUInt16BE(n, 2) : 127 === u && (c[2] = c[3] = 0, c.writeUIntBE(n, 4, 6)), r.mask ? (c[1] |= 128, c[o - 4] = e[0], c[o - 3] = e[1], c[o - 2] = e[2], c[o - 1] = e[3], a ? [c, t] : i ? (d(t, e, c, o, n), [c]) : (d(t, e, t, 0, n), [c, t])) : [c, t];
        }
        close(t, r, e, n) {
          let s;
          if (void 0 === t) s = a;else {
            if ("number" != typeof t || !m(t)) throw new TypeError("First argument must be a valid error code number");
            if (void 0 !== r && r.length) {
              const e = Buffer.byteLength(r);
              if (e > 123) throw new RangeError("The message must not be greater than 123 bytes");
              if (s = Buffer.allocUnsafe(2 + e), s.writeUInt16BE(t, 0), "string" == typeof r) s.write(r, 2);else {
                if (!i(r)) throw new TypeError("Second argument must be a string or a Uint8Array");
                s.set(r, 2);
              }
            } else s = Buffer.allocUnsafe(2), s.writeUInt16BE(t, 0);
          }
          const o = {
            [p]: s.length,
            fin: !0,
            generateMask: this._generateMask,
            mask: e,
            maskBuffer: this._maskBuffer,
            opcode: 8,
            readOnly: !1,
            rsv1: !1
          };
          0 !== this._state ? this.enqueue([this.dispatch, s, !1, o, n]) : this.sendFrame(w.frame(s, o), n);
        }
        ping(t, r, e) {
          let n, s;
          if ("string" == typeof t ? (n = Buffer.byteLength(t), s = !1) : l(t) ? (n = t.size, s = !1) : (n = (t = f(t)).length, s = f.readOnly), n > 125) throw new RangeError("The data size must not be greater than 125 bytes");
          const i = {
            [p]: n,
            fin: !0,
            generateMask: this._generateMask,
            mask: r,
            maskBuffer: this._maskBuffer,
            opcode: 9,
            readOnly: s,
            rsv1: !1
          };
          l(t) ? 0 !== this._state ? this.enqueue([this.getBlobData, t, !1, i, e]) : this.getBlobData(t, !1, i, e) : 0 !== this._state ? this.enqueue([this.dispatch, t, !1, i, e]) : this.sendFrame(w.frame(t, i), e);
        }
        pong(t, r, e) {
          let n, s;
          if ("string" == typeof t ? (n = Buffer.byteLength(t), s = !1) : l(t) ? (n = t.size, s = !1) : (n = (t = f(t)).length, s = f.readOnly), n > 125) throw new RangeError("The data size must not be greater than 125 bytes");
          const i = {
            [p]: n,
            fin: !0,
            generateMask: this._generateMask,
            mask: r,
            maskBuffer: this._maskBuffer,
            opcode: 10,
            readOnly: s,
            rsv1: !1
          };
          l(t) ? 0 !== this._state ? this.enqueue([this.getBlobData, t, !1, i, e]) : this.getBlobData(t, !1, i, e) : 0 !== this._state ? this.enqueue([this.dispatch, t, !1, i, e]) : this.sendFrame(w.frame(t, i), e);
        }
        send(t, r, e) {
          const n = this._extensions[o.extensionName];
          let s,
            i,
            a = r.binary ? 2 : 1,
            u = r.compress;
          "string" == typeof t ? (s = Buffer.byteLength(t), i = !1) : l(t) ? (s = t.size, i = !1) : (s = (t = f(t)).length, i = f.readOnly), this._firstFragment ? (this._firstFragment = !1, u && n && n.params[n._isServer ? "server_no_context_takeover" : "client_no_context_takeover"] && (u = s >= n._threshold), this._compress = u) : (u = !1, a = 0), r.fin && (this._firstFragment = !0);
          const c = {
            [p]: s,
            fin: r.fin,
            generateMask: this._generateMask,
            mask: r.mask,
            maskBuffer: this._maskBuffer,
            opcode: a,
            readOnly: i,
            rsv1: u
          };
          l(t) ? 0 !== this._state ? this.enqueue([this.getBlobData, t, this._compress, c, e]) : this.getBlobData(t, this._compress, c, e) : 0 !== this._state ? this.enqueue([this.dispatch, t, this._compress, c, e]) : this.dispatch(t, this._compress, c, e);
        }
        getBlobData(t, r, e, n) {
          this._bufferedBytes += e[p], this._state = 2, t.arrayBuffer().then(t => {
            if (this._socket.destroyed) {
              const t = new Error("The socket was closed while the blob was being read");
              return void process.nextTick(J, this, t, n);
            }
            this._bufferedBytes -= e[p];
            const s = f(t);
            r ? this.dispatch(s, r, e, n) : (this._state = 0, this.sendFrame(w.frame(s, e), n), this.dequeue());
          }).catch(t => {
            process.nextTick(S, this, t, n);
          });
        }
        dispatch(t, r, e, n) {
          if (!r) return void this.sendFrame(w.frame(t, e), n);
          const s = this._extensions[o.extensionName];
          this._bufferedBytes += e[p], this._state = 1, s.compress(t, e.fin, (t, r) => {
            if (this._socket.destroyed) {
              J(this, new Error("The socket was closed while data was being compressed"), n);
            } else this._bufferedBytes -= e[p], this._state = 0, e.readOnly = !1, this.sendFrame(w.frame(r, e), n), this.dequeue();
          });
        }
        dequeue() {
          for (; 0 === this._state && this._queue.length;) {
            const t = this._queue.shift();
            this._bufferedBytes -= t[3][p], Reflect.apply(t[0], this, t.slice(1));
          }
        }
        enqueue(t) {
          this._bufferedBytes += t[3][p], this._queue.push(t);
        }
        sendFrame(t, r) {
          2 === t.length ? (this._socket.cork(), this._socket.write(t[0]), this._socket.write(t[1], r), this._socket.uncork()) : this._socket.write(t[0], r);
        }
      }
      function J(t, r, e) {
        "function" == typeof e && e(r);
        for (let e = 0; e < t._queue.length; e++) {
          const n = t._queue[e],
            s = n[n.length - 1];
          "function" == typeof s && s(r);
        }
      }
      function S(t, r, e) {
        J(t, r, e), t.onerror(r);
      }
      t.exports = w;
    },
    3405(t, r, e) {
      "use strict";

      e(9038);
      const {
        Duplex: n
      } = e(2203);
      function s(t) {
        t.emit("close");
      }
      function i() {
        !this.destroyed && this._writableState.finished && this.destroy();
      }
      function o(t) {
        this.removeListener("error", o), this.destroy(), 0 === this.listenerCount("error") && this.emit("error", t);
      }
      t.exports = function (t, r) {
        let e = !0;
        const a = new n({
          ...r,
          autoDestroy: !1,
          emitClose: !1,
          objectMode: !1,
          writableObjectMode: !1
        });
        return t.on("message", (function (r, e) {
          const n = !e && a._readableState.objectMode ? r.toString() : r;
          a.push(n) || t.pause();
        })), t.once("error", (function (t) {
          a.destroyed || (e = !1, a.destroy(t));
        })), t.once("close", (function () {
          a.destroyed || a.push(null);
        })), a._destroy = function (r, n) {
          if (t.readyState === t.CLOSED) return n(r), void process.nextTick(s, a);
          let i = !1;
          t.once("error", (function (t) {
            i = !0, n(t);
          })), t.once("close", (function () {
            i || n(r), process.nextTick(s, a);
          })), e && t.terminate();
        }, a._final = function (r) {
          t.readyState !== t.CONNECTING ? null !== t._socket && (t._socket._writableState.finished ? (r(), a._readableState.endEmitted && a.destroy()) : (t._socket.once("finish", (function () {
            r();
          })), t.close())) : t.once("open", (function () {
            a._final(r);
          }));
        }, a._read = function () {
          t.isPaused && t.resume();
        }, a._write = function (r, e, n) {
          t.readyState !== t.CONNECTING ? t.send(r, n) : t.once("open", (function () {
            a._write(r, e, n);
          }));
        }, a.on("end", i), a.on("error", o), a;
      };
    },
    1403(t, r, e) {
      "use strict";

      const {
        tokenChars: n
      } = e(6818);
      t.exports = {
        parse: function (t) {
          const r = new Set();
          let e = -1,
            s = -1,
            i = 0;
          for (; i < t.length; i++) {
            const o = t.charCodeAt(i);
            if (-1 === s && 1 === n[o]) -1 === e && (e = i);else if (0 === i || 32 !== o && 9 !== o) {
              if (44 !== o) throw new SyntaxError(`Unexpected character at index ${i}`);
              {
                if (-1 === e) throw new SyntaxError(`Unexpected character at index ${i}`);
                -1 === s && (s = i);
                const n = t.slice(e, s);
                if (r.has(n)) throw new SyntaxError(`The "${n}" subprotocol is duplicated`);
                r.add(n), e = s = -1;
              }
            } else -1 === s && -1 !== e && (s = i);
          }
          if (-1 === e || -1 !== s) throw new SyntaxError("Unexpected end of input");
          const o = t.slice(e, i);
          if (r.has(o)) throw new SyntaxError(`The "${o}" subprotocol is duplicated`);
          return r.add(o), r;
        }
      };
    },
    6818(t, r, e) {
      "use strict";

      const {
          isUtf8: n
        } = e(181),
        {
          hasBlob: s
        } = e(8864);
      function i(t) {
        const r = t.length;
        let e = 0;
        for (; e < r;) if (128 & t[e]) {
          if (192 == (224 & t[e])) {
            if (e + 1 === r || 128 != (192 & t[e + 1]) || 192 == (254 & t[e])) return !1;
            e += 2;
          } else if (224 == (240 & t[e])) {
            if (e + 2 >= r || 128 != (192 & t[e + 1]) || 128 != (192 & t[e + 2]) || 224 === t[e] && 128 == (224 & t[e + 1]) || 237 === t[e] && 160 == (224 & t[e + 1])) return !1;
            e += 3;
          } else {
            if (240 != (248 & t[e])) return !1;
            if (e + 3 >= r || 128 != (192 & t[e + 1]) || 128 != (192 & t[e + 2]) || 128 != (192 & t[e + 3]) || 240 === t[e] && 128 == (240 & t[e + 1]) || 244 === t[e] && t[e + 1] > 143 || t[e] > 244) return !1;
            e += 4;
          }
        } else e++;
        return !0;
      }
      if (t.exports = {
        isBlob: function (t) {
          return s && "object" == typeof t && "function" == typeof t.arrayBuffer && "string" == typeof t.type && "function" == typeof t.stream && ("Blob" === t[Symbol.toStringTag] || "File" === t[Symbol.toStringTag]);
        },
        isValidStatusCode: function (t) {
          return t >= 1e3 && t <= 1014 && 1004 !== t && 1005 !== t && 1006 !== t || t >= 3e3 && t <= 4999;
        },
        isValidUTF8: i,
        tokenChars: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0]
      }, n) t.exports.isValidUTF8 = function (t) {
        return t.length < 24 ? i(t) : n(t);
      };else if (!process.env.WS_NO_UTF_8_VALIDATE) try {
        const r = e(6809);
        t.exports.isValidUTF8 = function (t) {
          return t.length < 32 ? i(t) : r(t);
        };
      } catch (t) {}
    },
    1208(t, r, e) {
      "use strict";

      const n = e(4434),
        s = e(8611),
        {
          Duplex: i
        } = e(2203),
        {
          createHash: o
        } = e(6982),
        a = e(7592),
        u = e(1293),
        c = e(1403),
        l = e(9038),
        {
          CLOSE_TIMEOUT: m,
          GUID: d,
          kWebSocket: f
        } = e(8864),
        p = /^[+/0-9A-Za-z]{22}==$/;
      function h(t) {
        t._state = 2, t.emit("close");
      }
      function g() {
        this.destroy();
      }
      function _(t, r, e, n) {
        e = e || s.STATUS_CODES[r], n = {
          Connection: "close",
          "Content-Type": "text/html",
          "Content-Length": Buffer.byteLength(e),
          ...n
        }, t.once("finish", t.destroy), t.end(`HTTP/1.1 ${r} ${s.STATUS_CODES[r]}\r\n` + Object.keys(n).map(t => `${t}: ${n[t]}`).join("\r\n") + "\r\n\r\n" + e);
      }
      function y(t, r, e, n, s, i) {
        if (t.listenerCount("wsClientError")) {
          const n = new Error(s);
          Error.captureStackTrace(n, y), t.emit("wsClientError", n, e, r);
        } else _(e, n, s, i);
      }
      t.exports = class extends n {
        constructor(t, r) {
          if (super(), null == (t = {
            allowSynchronousEvents: !0,
            autoPong: !0,
            maxBufferedChunks: 262144,
            maxFragments: 16384,
            maxPayload: 104857600,
            skipUTF8Validation: !1,
            perMessageDeflate: !1,
            handleProtocols: null,
            clientTracking: !0,
            closeTimeout: m,
            verifyClient: null,
            noServer: !1,
            backlog: null,
            server: null,
            host: null,
            path: null,
            port: null,
            WebSocket: l,
            ...t
          }).port && !t.server && !t.noServer || null != t.port && (t.server || t.noServer) || t.server && t.noServer) throw new TypeError('One and only one of the "port", "server", or "noServer" options must be specified');
          if (null != t.port ? (this._server = s.createServer((t, r) => {
            const e = s.STATUS_CODES[426];
            r.writeHead(426, {
              "Content-Length": e.length,
              "Content-Type": "text/plain"
            }), r.end(e);
          }), this._server.listen(t.port, t.host, t.backlog, r)) : t.server && (this._server = t.server), this._server) {
            const t = this.emit.bind(this, "connection");
            this._removeListeners = function (t, r) {
              for (const e of Object.keys(r)) t.on(e, r[e]);
              return function () {
                for (const e of Object.keys(r)) t.removeListener(e, r[e]);
              };
            }(this._server, {
              listening: this.emit.bind(this, "listening"),
              error: this.emit.bind(this, "error"),
              upgrade: (r, e, n) => {
                this.handleUpgrade(r, e, n, t);
              }
            });
          }
          !0 === t.perMessageDeflate && (t.perMessageDeflate = {}), t.clientTracking && (this.clients = new Set(), this._shouldEmitClose = !1), this.options = t, this._state = 0;
        }
        address() {
          if (this.options.noServer) throw new Error('The server is operating in "noServer" mode');
          return this._server ? this._server.address() : null;
        }
        close(t) {
          if (2 === this._state) return t && this.once("close", () => {
            t(new Error("The server is not running"));
          }), void process.nextTick(h, this);
          if (t && this.once("close", t), 1 !== this._state) if (this._state = 1, this.options.noServer || this.options.server) this._server && (this._removeListeners(), this._removeListeners = this._server = null), this.clients && this.clients.size ? this._shouldEmitClose = !0 : process.nextTick(h, this);else {
            const t = this._server;
            this._removeListeners(), this._removeListeners = this._server = null, t.close(() => {
              h(this);
            });
          }
        }
        shouldHandle(t) {
          if (this.options.path) {
            const r = t.url.indexOf("?");
            if ((-1 !== r ? t.url.slice(0, r) : t.url) !== this.options.path) return !1;
          }
          return !0;
        }
        handleUpgrade(t, r, e, n) {
          r.on("error", g);
          const s = t.headers["sec-websocket-key"],
            i = t.headers.upgrade,
            o = +t.headers["sec-websocket-version"];
          if ("GET" !== t.method) {
            return void y(this, t, r, 405, "Invalid HTTP method");
          }
          if (void 0 === i || "websocket" !== i.toLowerCase()) {
            return void y(this, t, r, 400, "Invalid Upgrade header");
          }
          if (void 0 === s || !p.test(s)) {
            return void y(this, t, r, 400, "Missing or invalid Sec-WebSocket-Key header");
          }
          if (13 !== o && 8 !== o) {
            return void y(this, t, r, 400, "Missing or invalid Sec-WebSocket-Version header", {
              "Sec-WebSocket-Version": "13, 8"
            });
          }
          if (!this.shouldHandle(t)) return void _(r, 400);
          const l = t.headers["sec-websocket-protocol"];
          let m = new Set();
          if (void 0 !== l) try {
            m = c.parse(l);
          } catch (e) {
            return void y(this, t, r, 400, "Invalid Sec-WebSocket-Protocol header");
          }
          const d = t.headers["sec-websocket-extensions"],
            f = {};
          if (this.options.perMessageDeflate && void 0 !== d) {
            const e = new u({
              ...this.options.perMessageDeflate,
              isServer: !0,
              maxPayload: this.options.maxPayload
            });
            try {
              const t = a.parse(d);
              t[u.extensionName] && (e.accept(t[u.extensionName]), f[u.extensionName] = e);
            } catch (e) {
              return void y(this, t, r, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
            }
          }
          if (this.options.verifyClient) {
            const i = {
              origin: t.headers["" + (8 === o ? "sec-websocket-origin" : "origin")],
              secure: !(!t.socket.authorized && !t.socket.encrypted),
              req: t
            };
            if (2 === this.options.verifyClient.length) return void this.options.verifyClient(i, (i, o, a, u) => {
              if (!i) return _(r, o || 401, a, u);
              this.completeUpgrade(f, s, m, t, r, e, n);
            });
            if (!this.options.verifyClient(i)) return _(r, 401);
          }
          this.completeUpgrade(f, s, m, t, r, e, n);
        }
        completeUpgrade(t, r, e, n, s, i, c) {
          if (!s.readable || !s.writable) return s.destroy();
          if (s[f]) throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
          if (this._state > 0) return _(s, 503);
          const l = ["HTTP/1.1 101 Switching Protocols", "Upgrade: websocket", "Connection: Upgrade", `Sec-WebSocket-Accept: ${o("sha1").update(r + d).digest("base64")}`],
            m = new this.options.WebSocket(null, void 0, this.options);
          if (e.size) {
            const t = this.options.handleProtocols ? this.options.handleProtocols(e, n) : e.values().next().value;
            t && (l.push(`Sec-WebSocket-Protocol: ${t}`), m._protocol = t);
          }
          if (t[u.extensionName]) {
            const r = t[u.extensionName].params,
              e = a.format({
                [u.extensionName]: [r]
              });
            l.push(`Sec-WebSocket-Extensions: ${e}`), m._extensions = t;
          }
          this.emit("headers", l, n), s.write(l.concat("\r\n").join("\r\n")), s.removeListener("error", g), m.setSocket(s, i, {
            allowSynchronousEvents: this.options.allowSynchronousEvents,
            maxBufferedChunks: this.options.maxBufferedChunks,
            maxFragments: this.options.maxFragments,
            maxPayload: this.options.maxPayload,
            skipUTF8Validation: this.options.skipUTF8Validation
          }), this.clients && (this.clients.add(m), m.on("close", () => {
            this.clients.delete(m), this._shouldEmitClose && !this.clients.size && process.nextTick(h, this);
          })), c(m, n);
        }
      };
    }