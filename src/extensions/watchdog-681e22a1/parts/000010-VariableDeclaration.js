var qi = g((hT, Qa) => {
    "use strict";

    var {
        Writable: oy
      } = I("stream"),
      Ha = zt(),
      {
        BINARY_TYPES: sy,
        EMPTY_BUFFER: Ka,
        kStatusCode: ay,
        kWebSocket: uy
      } = Je(),
      {
        concat: Li,
        toArrayBuffer: cy,
        unmask: ly
      } = Ht(),
      {
        isValidStatusCode: fy,
        isValidUTF8: Ya
      } = Jt(),
      lr = Buffer[Symbol.species],
      he = 0,
      za = 1,
      Ja = 2,
      Xa = 3,
      ji = 4,
      Fi = 5,
      fr = 6,
      Ui = class extends oy {
        constructor(e = {}) {
          super(), this._allowSynchronousEvents = e.allowSynchronousEvents !== void 0 ? e.allowSynchronousEvents : !0, this._binaryType = e.binaryType || sy[0], this._extensions = e.extensions || {}, this._isServer = !!e.isServer, this._maxPayload = e.maxPayload | 0, this._skipUTF8Validation = !!e.skipUTF8Validation, this[uy] = void 0, this._bufferedBytes = 0, this._buffers = [], this._compressed = !1, this._payloadLength = 0, this._mask = void 0, this._fragmented = 0, this._masked = !1, this._fin = !1, this._opcode = 0, this._totalPayloadLength = 0, this._messageLength = 0, this._fragments = [], this._errored = !1, this._loop = !1, this._state = he;
        }
        _write(e, n, r) {
          if (this._opcode === 8 && this._state == he) return r();
          this._bufferedBytes += e.length, this._buffers.push(e), this.startLoop(r);
        }
        consume(e) {
          if (this._bufferedBytes -= e, e === this._buffers[0].length) return this._buffers.shift();
          if (e < this._buffers[0].length) {
            let r = this._buffers[0];
            return this._buffers[0] = new lr(r.buffer, r.byteOffset + e, r.length - e), new lr(r.buffer, r.byteOffset, e);
          }
          let n = Buffer.allocUnsafe(e);
          do {
            let r = this._buffers[0],
              i = n.length - e;
            e >= r.length ? n.set(this._buffers.shift(), i) : (n.set(new Uint8Array(r.buffer, r.byteOffset, e), i), this._buffers[0] = new lr(r.buffer, r.byteOffset + e, r.length - e)), e -= r.length;
          } while (e > 0);
          return n;
        }
        startLoop(e) {
          this._loop = !0;
          do switch (this._state) {
            case he:
              this.getInfo(e);
              break;
            case za:
              this.getPayloadLength16(e);
              break;
            case Ja:
              this.getPayloadLength64(e);
              break;
            case Xa:
              this.getMask();
              break;
            case ji:
              this.getData(e);
              break;
            case Fi:
            case fr:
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
          let n = this.consume(2);
          if (n[0] & 48) {
            let i = this.createError(RangeError, "RSV2 and RSV3 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_2_3");
            e(i);
            return;
          }
          let r = (n[0] & 64) === 64;
          if (r && !this._extensions[Ha.extensionName]) {
            let i = this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1");
            e(i);
            return;
          }
          if (this._fin = (n[0] & 128) === 128, this._opcode = n[0] & 15, this._payloadLength = n[1] & 127, this._opcode === 0) {
            if (r) {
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
            this._compressed = r;
          } else if (this._opcode > 7 && this._opcode < 11) {
            if (!this._fin) {
              let i = this.createError(RangeError, "FIN must be set", !0, 1002, "WS_ERR_EXPECTED_FIN");
              e(i);
              return;
            }
            if (r) {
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
          if (!this._fin && !this._fragmented && (this._fragmented = this._opcode), this._masked = (n[1] & 128) === 128, this._isServer) {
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
          this._payloadLength === 126 ? this._state = za : this._payloadLength === 127 ? this._state = Ja : this.haveLength(e);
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
          let n = this.consume(8),
            r = n.readUInt32BE(0);
          if (r > Math.pow(2, 21) - 1) {
            let i = this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", !1, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH");
            e(i);
            return;
          }
          this._payloadLength = r * Math.pow(2, 32) + n.readUInt32BE(4), this.haveLength(e);
        }
        haveLength(e) {
          if (this._payloadLength && this._opcode < 8 && (this._totalPayloadLength += this._payloadLength, this._totalPayloadLength > this._maxPayload && this._maxPayload > 0)) {
            let n = this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
            e(n);
            return;
          }
          this._masked ? this._state = Xa : this._state = ji;
        }
        getMask() {
          if (this._bufferedBytes < 4) {
            this._loop = !1;
            return;
          }
          this._mask = this.consume(4), this._state = ji;
        }
        getData(e) {
          let n = Ka;
          if (this._payloadLength) {
            if (this._bufferedBytes < this._payloadLength) {
              this._loop = !1;
              return;
            }
            n = this.consume(this._payloadLength), this._masked && this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3] && ly(n, this._mask);
          }
          if (this._opcode > 7) {
            this.controlMessage(n, e);
            return;
          }
          if (this._compressed) {
            this._state = Fi, this.decompress(n, e);
            return;
          }
          n.length && (this._messageLength = this._totalPayloadLength, this._fragments.push(n)), this.dataMessage(e);
        }
        decompress(e, n) {
          this._extensions[Ha.extensionName].decompress(e, this._fin, (i, o) => {
            if (i) return n(i);
            if (o.length) {
              if (this._messageLength += o.length, this._messageLength > this._maxPayload && this._maxPayload > 0) {
                let s = this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
                n(s);
                return;
              }
              this._fragments.push(o);
            }
            this.dataMessage(n), this._state === he && this.startLoop(n);
          });
        }
        dataMessage(e) {
          if (!this._fin) {
            this._state = he;
            return;
          }
          let n = this._messageLength,
            r = this._fragments;
          if (this._totalPayloadLength = 0, this._messageLength = 0, this._fragmented = 0, this._fragments = [], this._opcode === 2) {
            let i;
            this._binaryType === "nodebuffer" ? i = Li(r, n) : this._binaryType === "arraybuffer" ? i = cy(Li(r, n)) : i = r, this._allowSynchronousEvents ? (this.emit("message", i, !0), this._state = he) : (this._state = fr, setImmediate(() => {
              this.emit("message", i, !0), this._state = he, this.startLoop(e);
            }));
          } else {
            let i = Li(r, n);
            if (!this._skipUTF8Validation && !Ya(i)) {
              let o = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
              e(o);
              return;
            }
            this._state === Fi || this._allowSynchronousEvents ? (this.emit("message", i, !1), this._state = he) : (this._state = fr, setImmediate(() => {
              this.emit("message", i, !1), this._state = he, this.startLoop(e);
            }));
          }
        }
        controlMessage(e, n) {
          if (this._opcode === 8) {
            if (e.length === 0) this._loop = !1, this.emit("conclude", 1005, Ka), this.end();else {
              let r = e.readUInt16BE(0);
              if (!fy(r)) {
                let o = this.createError(RangeError, `invalid status code ${r}`, !0, 1002, "WS_ERR_INVALID_CLOSE_CODE");
                n(o);
                return;
              }
              let i = new lr(e.buffer, e.byteOffset + 2, e.length - 2);
              if (!this._skipUTF8Validation && !Ya(i)) {
                let o = this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8");
                n(o);
                return;
              }
              this._loop = !1, this.emit("conclude", r, i), this.end();
            }
            this._state = he;
            return;
          }
          this._allowSynchronousEvents ? (this.emit(this._opcode === 9 ? "ping" : "pong", e), this._state = he) : (this._state = fr, setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", e), this._state = he, this.startLoop(n);
          }));
        }
        createError(e, n, r, i, o) {
          this._loop = !1, this._errored = !0;
          let s = new e(r ? `Invalid WebSocket frame: ${n}` : n);
          return Error.captureStackTrace(s, this.createError), s.code = o, s[ay] = i, s;
        }
      };
    Qa.exports = Ui;
  });
  var Wi = g((mT, tu) => {
    "use strict";

    var {
        Duplex: gT
      } = I("stream"),
      {
        randomFillSync: dy
      } = I("crypto"),
      Za = zt(),
      {
        EMPTY_BUFFER: py
      } = Je(),
      {
        isValidStatusCode: hy
      } = Jt(),
      {
        mask: eu,
        toBuffer: Et
      } = Ht(),
      ve = Symbol("kByteLength"),
      gy = Buffer.alloc(4),
      dr = 8 * 1024,
      it,
      xt = dr,
      Gi = class t {
        constructor(e, n, r) {
          this._extensions = n || {}, r && (this._generateMask = r, this._maskBuffer = Buffer.alloc(4)), this._socket = e, this._firstFragment = !0, this._compress = !1, this._bufferedBytes = 0, this._deflating = !1, this._queue = [];
        }
        static frame(e, n) {
          let r,
            i = !1,
            o = 2,
            s = !1;
          n.mask && (r = n.maskBuffer || gy, n.generateMask ? n.generateMask(r) : (xt === dr && (it === void 0 && (it = Buffer.alloc(dr)), dy(it, 0, dr), xt = 0), r[0] = it[xt++], r[1] = it[xt++], r[2] = it[xt++], r[3] = it[xt++]), s = (r[0] | r[1] | r[2] | r[3]) === 0, o = 6);
          let u;
          typeof e == "string" ? (!n.mask || s) && n[ve] !== void 0 ? u = n[ve] : (e = Buffer.from(e), u = e.length) : (u = e.length, i = n.mask && n.readOnly && !s);
          let c = u;
          u >= 65536 ? (o += 8, c = 127) : u > 125 && (o += 2, c = 126);
          let a = Buffer.allocUnsafe(i ? u + o : o);
          return a[0] = n.fin ? n.opcode | 128 : n.opcode, n.rsv1 && (a[0] |= 64), a[1] = c, c === 126 ? a.writeUInt16BE(u, 2) : c === 127 && (a[2] = a[3] = 0, a.writeUIntBE(u, 4, 6)), n.mask ? (a[1] |= 128, a[o - 4] = r[0], a[o - 3] = r[1], a[o - 2] = r[2], a[o - 1] = r[3], s ? [a, e] : i ? (eu(e, r, a, o, u), [a]) : (eu(e, r, e, 0, u), [a, e])) : [a, e];
        }
        close(e, n, r, i) {
          let o;
          if (e === void 0) o = py;else {
            if (typeof e != "number" || !hy(e)) throw new TypeError("First argument must be a valid error code number");
            if (n === void 0 || !n.length) o = Buffer.allocUnsafe(2), o.writeUInt16BE(e, 0);else {
              let u = Buffer.byteLength(n);
              if (u > 123) throw new RangeError("The message must not be greater than 123 bytes");
              o = Buffer.allocUnsafe(2 + u), o.writeUInt16BE(e, 0), typeof n == "string" ? o.write(n, 2) : o.set(n, 2);
            }
          }
          let s = {
            [ve]: o.length,
            fin: !0,
            generateMask: this._generateMask,
            mask: r,
            maskBuffer: this._maskBuffer,
            opcode: 8,
            readOnly: !1,
            rsv1: !1
          };
          this._deflating ? this.enqueue([this.dispatch, o, !1, s, i]) : this.sendFrame(t.frame(o, s), i);
        }
        ping(e, n, r) {
          let i, o;
          if (typeof e == "string" ? (i = Buffer.byteLength(e), o = !1) : (e = Et(e), i = e.length, o = Et.readOnly), i > 125) throw new RangeError("The data size must not be greater than 125 bytes");
          let s = {
            [ve]: i,
            fin: !0,
            generateMask: this._generateMask,
            mask: n,
            maskBuffer: this._maskBuffer,
            opcode: 9,
            readOnly: o,
            rsv1: !1
          };
          this._deflating ? this.enqueue([this.dispatch, e, !1, s, r]) : this.sendFrame(t.frame(e, s), r);
        }
        pong(e, n, r) {
          let i, o;
          if (typeof e == "string" ? (i = Buffer.byteLength(e), o = !1) : (e = Et(e), i = e.length, o = Et.readOnly), i > 125) throw new RangeError("The data size must not be greater than 125 bytes");
          let s = {
            [ve]: i,
            fin: !0,
            generateMask: this._generateMask,
            mask: n,
            maskBuffer: this._maskBuffer,
            opcode: 10,
            readOnly: o,
            rsv1: !1
          };
          this._deflating ? this.enqueue([this.dispatch, e, !1, s, r]) : this.sendFrame(t.frame(e, s), r);
        }
        send(e, n, r) {
          let i = this._extensions[Za.extensionName],
            o = n.binary ? 2 : 1,
            s = n.compress,
            u,
            c;
          if (typeof e == "string" ? (u = Buffer.byteLength(e), c = !1) : (e = Et(e), u = e.length, c = Et.readOnly), this._firstFragment ? (this._firstFragment = !1, s && i && i.params[i._isServer ? "server_no_context_takeover" : "client_no_context_takeover"] && (s = u >= i._threshold), this._compress = s) : (s = !1, o = 0), n.fin && (this._firstFragment = !0), i) {
            let a = {
              [ve]: u,
              fin: n.fin,
              generateMask: this._generateMask,
              mask: n.mask,
              maskBuffer: this._maskBuffer,
              opcode: o,
              readOnly: c,
              rsv1: s
            };
            this._deflating ? this.enqueue([this.dispatch, e, this._compress, a, r]) : this.dispatch(e, this._compress, a, r);
          } else this.sendFrame(t.frame(e, {
            [ve]: u,
            fin: n.fin,
            generateMask: this._generateMask,
            mask: n.mask,
            maskBuffer: this._maskBuffer,
            opcode: o,
            readOnly: c,
            rsv1: !1
          }), r);
        }
        dispatch(e, n, r, i) {
          if (!n) {
            this.sendFrame(t.frame(e, r), i);
            return;
          }
          let o = this._extensions[Za.extensionName];
          this._bufferedBytes += r[ve], this._deflating = !0, o.compress(e, r.fin, (s, u) => {
            if (this._socket.destroyed) {
              let c = new Error("The socket was closed while data was being compressed");
              typeof i == "function" && i(c);
              for (let a = 0; a < this._queue.length; a++) {
                let l = this._queue[a],
                  p = l[l.length - 1];
                typeof p == "function" && p(c);
              }
              return;
            }
            this._bufferedBytes -= r[ve], this._deflating = !1, r.readOnly = !1, this.sendFrame(t.frame(u, r), i), this.dequeue();
          });
        }
        dequeue() {
          for (; !this._deflating && this._queue.length;) {
            let e = this._queue.shift();
            this._bufferedBytes -= e[3][ve], Reflect.apply(e[0], this, e.slice(1));
          }
        }
        enqueue(e) {
          this._bufferedBytes += e[3][ve], this._queue.push(e);
        }
        sendFrame(e, n) {
          e.length === 2 ? (this._socket.cork(), this._socket.write(e[0]), this._socket.write(e[1], n), this._socket.uncork()) : this._socket.write(e[0], n);
        }
      };
    tu.exports = Gi;
  });
  var lu = g((yT, cu) => {
    "use strict";

    var {
        kForOnEventAttribute: Xt,
        kListener: Vi
      } = Je(),
      nu = Symbol("kCode"),
      ru = Symbol("kData"),
      iu = Symbol("kError"),
      ou = Symbol("kMessage"),
      su = Symbol("kReason"),
      At = Symbol("kTarget"),
      au = Symbol("kType"),
      uu = Symbol("kWasClean"),
      $e = class {
        constructor(e) {
          this[At] = null, this[au] = e;
        }
        get target() {
          return this[At];
        }
        get type() {
          return this[au];
        }
      };
    Object.defineProperty($e.prototype, "target", {
      enumerable: !0
    });
    Object.defineProperty($e.prototype, "type", {
      enumerable: !0
    });
    var ot = class extends $e {
      constructor(e, n = {}) {
        super(e), this[nu] = n.code === void 0 ? 0 : n.code, this[su] = n.reason === void 0 ? "" : n.reason, this[uu] = n.wasClean === void 0 ? !1 : n.wasClean;
      }
      get code() {
        return this[nu];
      }
      get reason() {
        return this[su];
      }
      get wasClean() {
        return this[uu];
      }
    };
    Object.defineProperty(ot.prototype, "code", {
      enumerable: !0
    });
    Object.defineProperty(ot.prototype, "reason", {
      enumerable: !0
    });
    Object.defineProperty(ot.prototype, "wasClean", {
      enumerable: !0
    });
    var Ct = class extends $e {
      constructor(e, n = {}) {
        super(e), this[iu] = n.error === void 0 ? null : n.error, this[ou] = n.message === void 0 ? "" : n.message;
      }
      get error() {
        return this[iu];
      }
      get message() {
        return this[ou];
      }
    };
    Object.defineProperty(Ct.prototype, "error", {
      enumerable: !0
    });
    Object.defineProperty(Ct.prototype, "message", {
      enumerable: !0
    });
    var Qt = class extends $e {
      constructor(e, n = {}) {
        super(e), this[ru] = n.data === void 0 ? null : n.data;
      }
      get data() {
        return this[ru];
      }
    };
    Object.defineProperty(Qt.prototype, "data", {
      enumerable: !0
    });
    var my = {
      addEventListener(t, e, n = {}) {
        for (let i of this.listeners(t)) if (!n[Xt] && i[Vi] === e && !i[Xt]) return;
        let r;
        if (t === "message") r = function (o, s) {
          let u = new Qt("message", {
            data: s ? o : o.toString()
          });
          u[At] = this, pr(e, this, u);
        };else if (t === "close") r = function (o, s) {
          let u = new ot("close", {
            code: o,
            reason: s.toString(),
            wasClean: this._closeFrameReceived && this._closeFrameSent
          });
          u[At] = this, pr(e, this, u);
        };else if (t === "error") r = function (o) {
          let s = new Ct("error", {
            error: o,
            message: o.message
          });
          s[At] = this, pr(e, this, s);
        };else if (t === "open") r = function () {
          let o = new $e("open");
          o[At] = this, pr(e, this, o);
        };else return;
        r[Xt] = !!n[Xt], r[Vi] = e, n.once ? this.once(t, r) : this.on(t, r);
      },
      removeEventListener(t, e) {
        for (let n of this.listeners(t)) if (n[Vi] === e && !n[Xt]) {
          this.removeListener(t, n);
          break;
        }
      }
    };
    cu.exports = {
      CloseEvent: ot,
      ErrorEvent: Ct,
      Event: $e,
      EventTarget: my,
      MessageEvent: Qt
    };
    function pr(t, e, n) {
      typeof t == "object" && t.handleEvent ? t.handleEvent.call(t, n) : t.call(e, n);
    }
  });
  var $i = g((_T, fu) => {
    "use strict";

    var {
      tokenChars: Zt
    } = Jt();
    function je(t, e, n) {
      t[e] === void 0 ? t[e] = [n] : t[e].push(n);
    }
    function yy(t) {
      let e = Object.create(null),
        n = Object.create(null),
        r = !1,
        i = !1,
        o = !1,
        s,
        u,
        c = -1,
        a = -1,
        l = -1,
        p = 0;
      for (; p < t.length; p++) if (a = t.charCodeAt(p), s === void 0) {
        if (l === -1 && Zt[a] === 1) c === -1 && (c = p);else if (p !== 0 && (a === 32 || a === 9)) l === -1 && c !== -1 && (l = p);else if (a === 59 || a === 44) {
          if (c === -1) throw new SyntaxError(`Unexpected character at index ${p}`);
          l === -1 && (l = p);
          let b = t.slice(c, l);
          a === 44 ? (je(e, b, n), n = Object.create(null)) : s = b, c = l = -1;
        } else throw new SyntaxError(`Unexpected character at index ${p}`);
      } else if (u === void 0) {
        if (l === -1 && Zt[a] === 1) c === -1 && (c = p);else if (a === 32 || a === 9) l === -1 && c !== -1 && (l = p);else if (a === 59 || a === 44) {
          if (c === -1) throw new SyntaxError(`Unexpected character at index ${p}`);
          l === -1 && (l = p), je(n, t.slice(c, l), !0), a === 44 && (je(e, s, n), n = Object.create(null), s = void 0), c = l = -1;
        } else if (a === 61 && c !== -1 && l === -1) u = t.slice(c, p), c = l = -1;else throw new SyntaxError(`Unexpected character at index ${p}`);
      } else if (i) {
        if (Zt[a] !== 1) throw new SyntaxError(`Unexpected character at index ${p}`);
        c === -1 ? c = p : r || (r = !0), i = !1;
      } else if (o) {
        if (Zt[a] === 1) c === -1 && (c = p);else if (a === 34 && c !== -1) o = !1, l = p;else if (a === 92) i = !0;else throw new SyntaxError(`Unexpected character at index ${p}`);
      } else if (a === 34 && t.charCodeAt(p - 1) === 61) o = !0;else if (l === -1 && Zt[a] === 1) c === -1 && (c = p);else if (c !== -1 && (a === 32 || a === 9)) l === -1 && (l = p);else if (a === 59 || a === 44) {
        if (c === -1) throw new SyntaxError(`Unexpected character at index ${p}`);
        l === -1 && (l = p);
        let b = t.slice(c, l);
        r && (b = b.replace(/\\/g, ""), r = !1), je(n, u, b), a === 44 && (je(e, s, n), n = Object.create(null), s = void 0), u = void 0, c = l = -1;
      } else throw new SyntaxError(`Unexpected character at index ${p}`);
      if (c === -1 || o || a === 32 || a === 9) throw new SyntaxError("Unexpected end of input");
      l === -1 && (l = p);
      let m = t.slice(c, l);
      return s === void 0 ? je(e, m, n) : (u === void 0 ? je(n, m, !0) : r ? je(n, u, m.replace(/\\/g, "")) : je(n, u, m), je(e, s, n)), e;
    }
    function _y(t) {
      return Object.keys(t).map(e => {
        let n = t[e];
        return Array.isArray(n) || (n = [n]), n.map(r => [e].concat(Object.keys(r).map(i => {
          let o = r[i];
          return Array.isArray(o) || (o = [o]), o.map(s => s === !0 ? i : `${i}=${s}`).join("; ");
        })).join("; ")).join(", ");
      }).join(", ");
    }
    fu.exports = {
      format: _y,
      parse: yy
    };
  });