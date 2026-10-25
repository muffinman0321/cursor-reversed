41135(A, e, t) {
    "use strict";

    const {
        Writable: r
      } = t(57075),
      s = t(56970),
      {
        parserStates: o,
        opcodes: n,
        states: i,
        emptyBuffer: a,
        sentCloseFrameState: Q
      } = t(30229),
      {
        kReadyState: g,
        kSentClose: E,
        kResponse: B,
        kReceivedClose: c
      } = t(47489),
      {
        channels: I
      } = t(98565),
      {
        isValidStatusCode: C,
        isValidOpcode: h,
        failWebsocketConnection: l,
        websocketMessageReceived: u,
        utf8Decode: d,
        isControlFrame: f,
        isTextBinaryFrame: w,
        isContinuationFrame: y
      } = t(79946),
      {
        WebsocketFrameSend: D
      } = t(35553),
      {
        closeWebSocketConnection: p
      } = t(81674),
      {
        PerMessageDeflate: k
      } = t(88774),
      {
        MessageSizeExceededError: R
      } = t(38238);
    function F(A, e, t) {
      p(A, e, t, Buffer.byteLength(t)), l(A, t);
    }
    A.exports = {
      ByteParser: class extends r {
        #j = [];
        #$ = 0;
        #AA = 0;
        #eA = !1;
        #f = o.INFO;
        #tA = {};
        #rA = [];
        #sA;
        #oA;
        #_;
        constructor(A, e, t = {}) {
          super(), this.ws = A, this.#sA = e ?? new Map(), this.#oA = t.maxFragments ?? 0, this.#_ = t.maxPayloadSize ?? 0, this.#sA.has("permessage-deflate") && this.#sA.set("permessage-deflate", new k(e, t));
        }
        _write(A, e, t) {
          this.#j.push(A), this.#AA += A.length, this.#eA = !0, this.run(t);
        }
        #nA() {
          return !(this.#_ > 0 && !f(this.#tA.opcode) && this.#tA.payloadLength + this.#$ > this.#_) || (F(this.ws, 1009, "Payload size exceeds maximum allowed size"), !1);
        }
        run(A) {
          for (; this.#eA;) if (this.#f === o.INFO) {
            if (this.#AA < 2) return A();
            const e = this.consume(2),
              t = !!(128 & e[0]),
              r = 15 & e[0],
              s = !(128 & ~e[1]),
              i = !t && r !== n.CONTINUATION,
              a = 127 & e[1],
              Q = 64 & e[0],
              g = 32 & e[0],
              E = 16 & e[0];
            if (!h(r)) return l(this.ws, "Invalid opcode received"), A();
            if (s) return l(this.ws, "Frame cannot be masked"), A();
            if (0 !== Q && !this.#sA.has("permessage-deflate")) return void l(this.ws, "Expected RSV1 to be clear.");
            if (0 !== g || 0 !== E) return void l(this.ws, "RSV1, RSV2, RSV3 must be clear");
            if (i && !w(r)) return void l(this.ws, "Invalid frame type was fragmented.");
            if (w(r) && this.#rA.length > 0) return void l(this.ws, "Expected continuation frame");
            if (this.#tA.fragmented && i) return void l(this.ws, "Fragmented frame exceeded 125 bytes.");
            if ((a > 125 || i) && f(r)) return void l(this.ws, "Control frame either too large or fragmented");
            if (y(r) && 0 === this.#rA.length && !this.#tA.compressed) return void l(this.ws, "Unexpected continuation frame");
            if (a <= 125) {
              if (this.#tA.payloadLength = a, this.#f = o.READ_DATA, !this.#nA()) return;
            } else 126 === a ? this.#f = o.PAYLOADLENGTH_16 : 127 === a && (this.#f = o.PAYLOADLENGTH_64);
            w(r) && (this.#tA.binaryType = r, this.#tA.compressed = 0 !== Q), this.#tA.opcode = r, this.#tA.masked = s, this.#tA.fin = t, this.#tA.fragmented = i;
          } else if (this.#f === o.PAYLOADLENGTH_16) {
            if (this.#AA < 2) return A();
            const e = this.consume(2);
            if (this.#tA.payloadLength = e.readUInt16BE(0), this.#f = o.READ_DATA, !this.#nA()) return;
          } else if (this.#f === o.PAYLOADLENGTH_64) {
            if (this.#AA < 8) return A();
            const e = this.consume(8),
              t = e.readUInt32BE(0),
              r = e.readUInt32BE(4);
            if (0 !== t || r > 2 ** 31 - 1) return void l(this.ws, "Received payload length > 2^31 bytes.");
            if (this.#tA.payloadLength = r, this.#f = o.READ_DATA, !this.#nA()) return;
          } else if (this.#f === o.READ_DATA) {
            if (this.#AA < this.#tA.payloadLength) return A();
            const e = this.consume(this.#tA.payloadLength);
            if (f(this.#tA.opcode)) this.#eA = this.parseControlFrame(e), this.#f = o.INFO;else {
              if (this.#tA.compressed) {
                this.#sA.get("permessage-deflate").decompress(e, this.#tA.fin, (e, t) => {
                  if (e) {
                    const A = e instanceof R ? 1009 : 1007;
                    F(this.ws, A, e.message);
                  } else if (this.writeFragments(t)) if (this.#_ > 0 && this.#$ > this.#_) F(this.ws, 1009, new R().message);else {
                    if (!this.#tA.fin) return this.#f = o.INFO, this.#eA = !0, void this.run(A);
                    u(this.ws, this.#tA.binaryType, this.consumeFragments()), this.#eA = !0, this.#f = o.INFO, this.run(A);
                  }
                }), this.#eA = !1;
                break;
              }
              if (!this.writeFragments(e)) return;
              if (this.#_ > 0 && this.#$ > this.#_) return void F(this.ws, 1009, new R().message);
              !this.#tA.fragmented && this.#tA.fin && u(this.ws, this.#tA.binaryType, this.consumeFragments()), this.#f = o.INFO;
            }
          }
        }
        consume(A) {
          if (A > this.#AA) throw new Error("Called consume() before buffers satiated.");
          if (0 === A) return a;
          if (this.#j[0].length === A) return this.#AA -= this.#j[0].length, this.#j.shift();
          const e = Buffer.allocUnsafe(A);
          let t = 0;
          for (; t !== A;) {
            const r = this.#j[0],
              {
                length: s
              } = r;
            if (s + t === A) {
              e.set(this.#j.shift(), t);
              break;
            }
            if (s + t > A) {
              e.set(r.subarray(0, A - t), t), this.#j[0] = r.subarray(A - t);
              break;
            }
            e.set(this.#j.shift(), t), t += r.length;
          }
          return this.#AA -= A, e;
        }
        writeFragments(A) {
          return this.#oA > 0 && this.#rA.length === this.#oA ? (F(this.ws, 1008, "Too many message fragments"), !1) : (this.#$ += A.length, this.#rA.push(A), !0);
        }
        consumeFragments() {
          const A = this.#rA;
          if (1 === A.length) return this.#$ = 0, A.shift();
          const e = Buffer.concat(A, this.#$);
          return this.#rA = [], this.#$ = 0, e;
        }
        parseCloseBody(A) {
          let e;
          if (s(1 !== A.length), A.length >= 2 && (e = A.readUInt16BE(0)), void 0 !== e && !C(e)) return {
            code: 1002,
            reason: "Invalid status code",
            error: !0
          };
          let t = A.subarray(2);
          239 === t[0] && 187 === t[1] && 191 === t[2] && (t = t.subarray(3));
          try {
            t = d(t);
          } catch {
            return {
              code: 1007,
              reason: "Invalid UTF-8",
              error: !0
            };
          }
          return {
            code: e,
            reason: t,
            error: !1
          };
        }
        parseControlFrame(A) {
          const {
            opcode: e,
            payloadLength: t
          } = this.#tA;
          if (e === n.CLOSE) {
            if (1 === t) return l(this.ws, "Received close frame with a 1-byte body."), !1;
            if (this.#tA.closeInfo = this.parseCloseBody(A), this.#tA.closeInfo.error) {
              const {
                code: A,
                reason: e
              } = this.#tA.closeInfo;
              return p(this.ws, A, e, e.length), l(this.ws, e), !1;
            }
            if (this.ws[E] !== Q.SENT) {
              let A = a;
              this.#tA.closeInfo.code && (A = Buffer.allocUnsafe(2), A.writeUInt16BE(this.#tA.closeInfo.code, 0));
              const e = new D(A);
              this.ws[B].socket.write(e.createFrame(n.CLOSE), A => {
                A || (this.ws[E] = Q.SENT);
              });
            }
            return this.ws[g] = i.CLOSING, this.ws[c] = !0, !1;
          }
          if (e === n.PING) {
            if (!this.ws[c]) {
              const e = new D(A);
              this.ws[B].socket.write(e.createFrame(n.PONG)), I.ping.hasSubscribers && I.ping.publish({
                payload: A
              });
            }
          } else e === n.PONG && I.pong.hasSubscribers && I.pong.publish({
            payload: A
          });
          return !0;
        }
        get closingInfo() {
          return this.#tA.closeInfo;
        }
      }
    };
  },
  62187(A, e, t) {
    "use strict";

    const {
        WebsocketFrameSend: r
      } = t(35553),
      {
        opcodes: s,
        sendHints: o
      } = t(30229),
      n = t(50423),
      i = Buffer[Symbol.species];
    function a(A, e) {
      return new r(function (A, e) {
        switch (e) {
          case o.string:
            return Buffer.from(A);
          case o.arrayBuffer:
          case o.blob:
            return new i(A);
          case o.typedArray:
            return new i(A.buffer, A.byteOffset, A.byteLength);
        }
      }(A, e)).createFrame(e === o.string ? s.TEXT : s.BINARY);
    }
    A.exports = {
      SendQueue: class {
        #iA = new n();
        #aA = !1;
        #QA;
        constructor(A) {
          this.#QA = A;
        }
        add(A, e, t) {
          if (t !== o.blob) {
            const r = a(A, t);
            if (this.#aA) {
              const A = {
                promise: null,
                callback: e,
                frame: r
              };
              this.#iA.push(A);
            } else this.#QA.write(r, e);
            return;
          }
          const r = {
            promise: A.arrayBuffer().then(A => {
              r.promise = null, r.frame = a(A, t);
            }),
            callback: e,
            frame: null
          };
          this.#iA.push(r), this.#aA || this.#gA();
        }
        async #gA() {
          this.#aA = !0;
          const A = this.#iA;
          for (; !A.isEmpty();) {
            const e = A.shift();
            null !== e.promise && (await e.promise), this.#QA.write(e.frame, e.callback), e.callback = e.frame = null;
          }
          this.#aA = !1;
        }
      }
    };
  },
  47489(A) {
    "use strict";

    A.exports = {
      kWebSocketURL: Symbol("url"),
      kReadyState: Symbol("ready state"),
      kController: Symbol("controller"),
      kResponse: Symbol("response"),
      kBinaryType: Symbol("binary type"),
      kSentClose: Symbol("sent close"),
      kReceivedClose: Symbol("received close"),
      kByteParser: Symbol("byte parser")
    };
  },
  79946(A, e, t) {
    "use strict";

    const {
        kReadyState: r,
        kController: s,
        kResponse: o,
        kBinaryType: n,
        kWebSocketURL: i
      } = t(47489),
      {
        states: a,
        opcodes: Q
      } = t(30229),
      {
        ErrorEvent: g,
        createFastMessageEvent: E
      } = t(63315),
      {
        isUtf8: B
      } = t(4573),
      {
        collectASequenceOfCodePointsFast: c,
        removeHTTPWhitespace: I
      } = t(52603);
    function C(A, e, t = (A, e) => new Event(A, e), r = {}) {
      const s = t(A, r);
      e.dispatchEvent(s);
    }
    function h(A, e) {
      const {
        [s]: t,
        [o]: r
      } = A;
      t.abort(), r?.socket && !r.socket.destroyed && r.socket.destroy(), e && C("error", A, (A, e) => new g(A, e), {
        error: new Error(e),
        message: e
      });
    }
    function l(A) {
      return A === Q.CLOSE || A === Q.PING || A === Q.PONG;
    }
    function u(A) {
      return A === Q.CONTINUATION;
    }
    function d(A) {
      return A === Q.TEXT || A === Q.BINARY;
    }
    const f = "string" == typeof process.versions.icu,
      w = f ? new TextDecoder("utf-8", {
        fatal: !0
      }) : void 0,
      y = f ? w.decode.bind(w) : function (A) {
        if (B(A)) return A.toString("utf-8");
        throw new TypeError("Invalid utf-8 received.");
      };
    A.exports = {
      isConnecting: function (A) {
        return A[r] === a.CONNECTING;
      },
      isEstablished: function (A) {
        return A[r] === a.OPEN;
      },
      isClosing: function (A) {
        return A[r] === a.CLOSING;
      },
      isClosed: function (A) {
        return A[r] === a.CLOSED;
      },
      fireEvent: C,
      isValidSubprotocol: function (A) {
        if (0 === A.length) return !1;
        for (let e = 0; e < A.length; ++e) {
          const t = A.charCodeAt(e);
          if (t < 33 || t > 126 || 34 === t || 40 === t || 41 === t || 44 === t || 47 === t || 58 === t || 59 === t || 60 === t || 61 === t || 62 === t || 63 === t || 64 === t || 91 === t || 92 === t || 93 === t || 123 === t || 125 === t) return !1;
        }
        return !0;
      },
      isValidStatusCode: function (A) {
        return A >= 1e3 && A < 1015 ? 1004 !== A && 1005 !== A && 1006 !== A : A >= 3e3 && A <= 4999;
      },
      failWebsocketConnection: h,
      websocketMessageReceived: function (A, e, t) {
        if (A[r] !== a.OPEN) return;
        let s;
        if (e === Q.TEXT) try {
          s = y(t);
        } catch {
          return void h(A, "Received invalid UTF-8 in text frame.");
        } else e === Q.BINARY && (s = "blob" === A[n] ? new Blob([t]) : function (A) {
          if (A.byteLength === A.buffer.byteLength) return A.buffer;
          return A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength);
        }(t));
        C("message", A, E, {
          origin: A[i].origin,
          data: s
        });
      },
      utf8Decode: y,
      isControlFrame: l,
      isContinuationFrame: u,
      isTextBinaryFrame: d,
      isValidOpcode: function (A) {
        return d(A) || u(A) || l(A);
      },
      parseExtensions: function (A) {
        const e = {
            position: 0
          },
          t = new Map();
        for (; e.position < A.length;) {
          const r = c(";", A, e),
            [s, o = ""] = r.split("=");
          t.set(I(s, !0, !1), I(o, !1, !0)), e.position++;
        }
        return t;
      },
      isValidClientWindowBits: function (A) {
        if (0 === A.length) return !1;
        for (let e = 0; e < A.length; e++) {
          const t = A.charCodeAt(e);
          if (t < 48 || t > 57) return !1;
        }
        const e = Number.parseInt(A, 10);
        return e >= 8 && e <= 15;
      }
    };
  },
  75519(A, e, t) {
    "use strict";

    const {
        webidl: r
      } = t(43290),
      {
        URLSerializer: s
      } = t(52603),
      {
        environmentSettingsObject: o
      } = t(48215),
      {
        staticPropertyDescriptors: n,
        states: i,
        sentCloseFrameState: a,
        sendHints: Q
      } = t(30229),
      {
        kWebSocketURL: g,
        kReadyState: E,
        kController: B,
        kBinaryType: c,
        kResponse: I,
        kSentClose: C,
        kByteParser: h
      } = t(47489),
      {
        isConnecting: l,
        isEstablished: u,
        isClosing: d,
        isValidSubprotocol: f,
        fireEvent: w
      } = t(79946),
      {
        establishWebSocketConnection: y,
        closeWebSocketConnection: D
      } = t(81674),
      {
        ByteParser: p
      } = t(41135),
      {
        kEnumerableProperty: k,
        isBlobLike: R
      } = t(55201),
      {
        getGlobalDispatcher: F
      } = t(37922),
      {
        types: m
      } = t(57975),
      {
        ErrorEvent: b,
        CloseEvent: N
      } = t(63315),
      {
        SendQueue: S
      } = t(62187);
    class M extends EventTarget {
      #T = {
        open: null,
        error: null,
        close: null,
        message: null
      };
      #EA = 0;
      #BA = "";
      #sA = "";
      #cA;
      constructor(A, e = []) {
        super(), r.util.markAsUncloneable(this);
        const t = "WebSocket constructor";
        r.argumentLengthCheck(arguments, 1, t);
        const s = r.converters["DOMString or sequence<DOMString> or WebSocketInit"](e, t, "options");
        A = r.converters.USVString(A, t, "url"), e = s.protocols;
        const n = o.settingsObject.baseUrl;
        let i;
        try {
          i = new URL(A, n);
        } catch (A) {
          throw new DOMException(A, "SyntaxError");
        }
        if ("http:" === i.protocol ? i.protocol = "ws:" : "https:" === i.protocol && (i.protocol = "wss:"), "ws:" !== i.protocol && "wss:" !== i.protocol) throw new DOMException(`Expected a ws: or wss: protocol, got ${i.protocol}`, "SyntaxError");
        if (i.hash || i.href.endsWith("#")) throw new DOMException("Got fragment", "SyntaxError");
        if ("string" == typeof e && (e = [e]), e.length !== new Set(e.map(A => A.toLowerCase())).size) throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
        if (e.length > 0 && !e.every(A => f(A))) throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
        this[g] = new URL(i.href);
        const Q = o.settingsObject;
        this[B] = y(i, e, Q, this, (A, e) => this.#IA(A, e), s), this[E] = M.CONNECTING, this[C] = a.NOT_SENT, this[c] = "blob";
      }
      close(A = void 0, e = void 0) {
        r.brandCheck(this, M);
        const t = "WebSocket.close";
        if (void 0 !== A && (A = r.converters["unsigned short"](A, t, "code", {
          clamp: !0
        })), void 0 !== e && (e = r.converters.USVString(e, t, "reason")), void 0 !== A && 1e3 !== A && (A < 3e3 || A > 4999)) throw new DOMException("invalid code", "InvalidAccessError");
        let s = 0;
        if (void 0 !== e && (s = Buffer.byteLength(e), s > 123)) throw new DOMException(`Reason must be less than 123 bytes; received ${s}`, "SyntaxError");
        D(this, A, e, s);
      }
      send(A) {
        r.brandCheck(this, M);
        const e = "WebSocket.send";
        if (r.argumentLengthCheck(arguments, 1, e), A = r.converters.WebSocketSendData(A, e, "data"), l(this)) throw new DOMException("Sent before connected.", "InvalidStateError");
        if (u(this) && !d(this)) if ("string" == typeof A) {
          const e = Buffer.byteLength(A);
          this.#EA += e, this.#cA.add(A, () => {
            this.#EA -= e;
          }, Q.string);
        } else m.isArrayBuffer(A) ? (this.#EA += A.byteLength, this.#cA.add(A, () => {
          this.#EA -= A.byteLength;
        }, Q.arrayBuffer)) : ArrayBuffer.isView(A) ? (this.#EA += A.byteLength, this.#cA.add(A, () => {
          this.#EA -= A.byteLength;
        }, Q.typedArray)) : R(A) && (this.#EA += A.size, this.#cA.add(A, () => {
          this.#EA -= A.size;
        }, Q.blob));
      }
      get readyState() {
        return r.brandCheck(this, M), this[E];
      }
      get bufferedAmount() {
        return r.brandCheck(this, M), this.#EA;
      }
      get url() {
        return r.brandCheck(this, M), s(this[g]);
      }
      get extensions() {
        return r.brandCheck(this, M), this.#sA;
      }
      get protocol() {
        return r.brandCheck(this, M), this.#BA;
      }
      get onopen() {
        return r.brandCheck(this, M), this.#T.open;
      }
      set onopen(A) {
        r.brandCheck(this, M), this.#T.open && this.removeEventListener("open", this.#T.open), "function" == typeof A ? (this.#T.open = A, this.addEventListener("open", A)) : this.#T.open = null;
      }
      get onerror() {
        return r.brandCheck(this, M), this.#T.error;
      }
      set onerror(A) {
        r.brandCheck(this, M), this.#T.error && this.removeEventListener("error", this.#T.error), "function" == typeof A ? (this.#T.error = A, this.addEventListener("error", A)) : this.#T.error = null;
      }
      get onclose() {
        return r.brandCheck(this, M), this.#T.close;
      }
      set onclose(A) {
        r.brandCheck(this, M), this.#T.close && this.removeEventListener("close", this.#T.close), "function" == typeof A ? (this.#T.close = A, this.addEventListener("close", A)) : this.#T.close = null;
      }
      get onmessage() {
        return r.brandCheck(this, M), this.#T.message;
      }
      set onmessage(A) {
        r.brandCheck(this, M), this.#T.message && this.removeEventListener("message", this.#T.message), "function" == typeof A ? (this.#T.message = A, this.addEventListener("message", A)) : this.#T.message = null;
      }
      get binaryType() {
        return r.brandCheck(this, M), this[c];
      }
      set binaryType(A) {
        r.brandCheck(this, M), this[c] = "blob" !== A && "arraybuffer" !== A ? "blob" : A;
      }
      #IA(A, e) {
        this[I] = A;
        const t = this[B]?.dispatcher?.webSocketOptions,
          r = t?.maxFragments,
          s = t?.maxPayloadSize,
          o = new p(this, e, {
            maxFragments: r,
            maxPayloadSize: s
          });
        o.on("drain", U), o.on("error", L.bind(this)), A.socket.ws = this, this[h] = o, this.#cA = new S(A.socket), this[E] = i.OPEN;
        const n = A.headersList.get("sec-websocket-extensions");
        null !== n && (this.#sA = n);
        const a = A.headersList.get("sec-websocket-protocol");
        null !== a && (this.#BA = a), w("open", this);
      }
    }
    function U() {
      this.ws[I].socket.resume();
    }
    function L(A) {
      let e, t;
      A instanceof N ? (e = A.reason, t = A.code) : e = A.message, w("error", this, () => new b("error", {
        error: A,
        message: e
      })), D(this, t);
    }
    M.CONNECTING = M.prototype.CONNECTING = i.CONNECTING, M.OPEN = M.prototype.OPEN = i.OPEN, M.CLOSING = M.prototype.CLOSING = i.CLOSING, M.CLOSED = M.prototype.CLOSED = i.CLOSED, Object.defineProperties(M.prototype, {
      CONNECTING: n,
      OPEN: n,
      CLOSING: n,
      CLOSED: n,
      url: k,
      readyState: k,
      bufferedAmount: k,
      onopen: k,
      onerror: k,
      onclose: k,
      close: k,
      onmessage: k,
      binaryType: k,
      send: k,
      extensions: k,
      protocol: k,
      [Symbol.toStringTag]: {
        value: "WebSocket",
        writable: !1,
        enumerable: !1,
        configurable: !0
      }
    }), Object.defineProperties(M, {
      CONNECTING: n,
      OPEN: n,
      CLOSING: n,
      CLOSED: n
    }), r.converters["sequence<DOMString>"] = r.sequenceConverter(r.converters.DOMString), r.converters["DOMString or sequence<DOMString>"] = function (A, e, t) {
      return "Object" === r.util.Type(A) && Symbol.iterator in A ? r.converters["sequence<DOMString>"](A) : r.converters.DOMString(A, e, t);
    }, r.converters.WebSocketInit = r.dictionaryConverter([{
      key: "protocols",
      converter: r.converters["DOMString or sequence<DOMString>"],
      defaultValue: () => new Array(0)
    }, {
      key: "dispatcher",
      converter: r.converters.any,
      defaultValue: () => F()
    }, {
      key: "headers",
      converter: r.nullableConverter(r.converters.HeadersInit)
    }]), r.converters["DOMString or sequence<DOMString> or WebSocketInit"] = function (A) {
      return "Object" !== r.util.Type(A) || Symbol.iterator in A ? {
        protocols: r.converters["DOMString or sequence<DOMString>"](A)
      } : r.converters.WebSocketInit(A);
    }, r.converters.WebSocketSendData = function (A) {
      if ("Object" === r.util.Type(A)) {
        if (R(A)) return r.converters.Blob(A, {
          strict: !1
        });
        if (ArrayBuffer.isView(A) || m.isArrayBuffer(A)) return r.converters.BufferSource(A);
      }
      return r.converters.USVString(A);
    }, A.exports = {
      WebSocket: M
    };
  }