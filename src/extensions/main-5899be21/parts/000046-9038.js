9038(t, r, e) {
      "use strict";

      const n = e(4434),
        s = e(5692),
        i = e(8611),
        o = e(9278),
        a = e(4756),
        {
          randomBytes: u,
          createHash: c
        } = e(6982),
        {
          Duplex: l,
          Readable: m
        } = e(2203),
        {
          URL: d
        } = e(7016),
        f = e(1293),
        p = e(5111),
        h = e(5100),
        {
          isBlob: g
        } = e(6818),
        {
          BINARY_TYPES: _,
          CLOSE_TIMEOUT: y,
          EMPTY_BUFFER: w,
          GUID: J,
          kForOnEventAttribute: S,
          kListener: B,
          kStatusCode: q,
          kWebSocket: b,
          NOOP: v
        } = e(8864),
        {
          EventTarget: {
            addEventListener: k,
            removeEventListener: P
          }
        } = e(6555),
        {
          format: I,
          parse: T
        } = e(7592),
        {
          toBuffer: x
        } = e(9796),
        E = Symbol("kAborted"),
        R = [8, 13],
        C = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"],
        U = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
      class A extends n {
        constructor(t, r, e) {
          super(), this._binaryType = _[0], this._closeCode = 1006, this._closeFrameReceived = !1, this._closeFrameSent = !1, this._closeMessage = w, this._closeTimer = null, this._errorEmitted = !1, this._extensions = {}, this._paused = !1, this._protocol = "", this._readyState = A.CONNECTING, this._receiver = null, this._sender = null, this._socket = null, null !== t ? (this._bufferedAmount = 0, this._isServer = !1, this._redirects = 0, void 0 === r ? r = [] : Array.isArray(r) || ("object" == typeof r && null !== r ? (e = r, r = []) : r = [r]), O(this, t, r, e)) : (this._autoPong = e.autoPong, this._closeTimeout = e.closeTimeout, this._isServer = !0);
        }
        get binaryType() {
          return this._binaryType;
        }
        set binaryType(t) {
          _.includes(t) && (this._binaryType = t, this._receiver && (this._receiver._binaryType = t));
        }
        get bufferedAmount() {
          return this._socket ? this._socket._writableState.length + this._sender._bufferedBytes : this._bufferedAmount;
        }
        get extensions() {
          return Object.keys(this._extensions).join();
        }
        get isPaused() {
          return this._paused;
        }
        get onclose() {
          return null;
        }
        get onerror() {
          return null;
        }
        get onopen() {
          return null;
        }
        get onmessage() {
          return null;
        }
        get protocol() {
          return this._protocol;
        }
        get readyState() {
          return this._readyState;
        }
        get url() {
          return this._url;
        }
        setSocket(t, r, e) {
          const n = new p({
              allowSynchronousEvents: e.allowSynchronousEvents,
              binaryType: this.binaryType,
              extensions: this._extensions,
              isServer: this._isServer,
              maxBufferedChunks: e.maxBufferedChunks,
              maxFragments: e.maxFragments,
              maxPayload: e.maxPayload,
              skipUTF8Validation: e.skipUTF8Validation
            }),
            s = new h(t, this._extensions, e.generateMask);
          this._receiver = n, this._sender = s, this._socket = t, n[b] = this, s[b] = this, t[b] = this, n.on("conclude", L), n.on("drain", G), n.on("error", z), n.on("message", j), n.on("ping", V), n.on("pong", H), s.onerror = Q, t.setTimeout && t.setTimeout(0), t.setNoDelay && t.setNoDelay(), r.length > 0 && t.unshift(r), t.on("close", X), t.on("data", Z), t.on("end", tt), t.on("error", rt), this._readyState = A.OPEN, this.emit("open");
        }
        emitClose() {
          if (!this._socket) return this._readyState = A.CLOSED, void this.emit("close", this._closeCode, this._closeMessage);
          this._extensions[f.extensionName] && this._extensions[f.extensionName].cleanup(), this._receiver.removeAllListeners(), this._readyState = A.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
        }
        close(t, r) {
          if (this.readyState !== A.CLOSED) if (this.readyState !== A.CONNECTING) this.readyState !== A.CLOSING ? (this._readyState = A.CLOSING, this._sender.close(t, r, !this._isServer, t => {
            t || (this._closeFrameSent = !0, (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end());
          }), Y(this)) : this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end();else {
            const t = "WebSocket was closed before the connection was established";
            D(this, this._req, t);
          }
        }
        pause() {
          this.readyState !== A.CONNECTING && this.readyState !== A.CLOSED && (this._paused = !0, this._socket.pause());
        }
        ping(t, r, e) {
          if (this.readyState === A.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          "function" == typeof t ? (e = t, t = r = void 0) : "function" == typeof r && (e = r, r = void 0), "number" == typeof t && (t = t.toString()), this.readyState === A.OPEN ? (void 0 === r && (r = !this._isServer), this._sender.ping(t || w, r, e)) : F(this, t, e);
        }
        pong(t, r, e) {
          if (this.readyState === A.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          "function" == typeof t ? (e = t, t = r = void 0) : "function" == typeof r && (e = r, r = void 0), "number" == typeof t && (t = t.toString()), this.readyState === A.OPEN ? (void 0 === r && (r = !this._isServer), this._sender.pong(t || w, r, e)) : F(this, t, e);
        }
        resume() {
          this.readyState !== A.CONNECTING && this.readyState !== A.CLOSED && (this._paused = !1, this._receiver._writableState.needDrain || this._socket.resume());
        }
        send(t, r, e) {
          if (this.readyState === A.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          if ("function" == typeof r && (e = r, r = {}), "number" == typeof t && (t = t.toString()), this.readyState !== A.OPEN) return void F(this, t, e);
          const n = {
            binary: "string" != typeof t,
            mask: !this._isServer,
            compress: !0,
            fin: !0,
            ...r
          };
          this._extensions[f.extensionName] || (n.compress = !1), this._sender.send(t || w, n, e);
        }
        terminate() {
          if (this.readyState !== A.CLOSED) if (this.readyState !== A.CONNECTING) this._socket && (this._readyState = A.CLOSING, this._socket.destroy());else {
            const t = "WebSocket was closed before the connection was established";
            D(this, this._req, t);
          }
        }
      }
      function O(t, r, e, n) {
        const o = {
          allowSynchronousEvents: !0,
          autoPong: !0,
          closeTimeout: y,
          protocolVersion: R[1],
          maxBufferedChunks: 262144,
          maxFragments: 16384,
          maxPayload: 104857600,
          skipUTF8Validation: !1,
          perMessageDeflate: !0,
          followRedirects: !1,
          maxRedirects: 10,
          ...n,
          socketPath: void 0,
          hostname: void 0,
          protocol: void 0,
          timeout: void 0,
          method: "GET",
          host: void 0,
          path: void 0,
          port: void 0
        };
        if (t._autoPong = o.autoPong, t._closeTimeout = o.closeTimeout, !R.includes(o.protocolVersion)) throw new RangeError(`Unsupported protocol version: ${o.protocolVersion} (supported versions: ${R.join(", ")})`);
        let a;
        if (r instanceof d) a = r;else try {
          a = new d(r);
        } catch {
          throw new SyntaxError(`Invalid URL: ${r}`);
        }
        "http:" === a.protocol ? a.protocol = "ws:" : "https:" === a.protocol && (a.protocol = "wss:"), t._url = a.href;
        const l = "wss:" === a.protocol,
          m = "ws+unix:" === a.protocol;
        let p;
        if ("ws:" === a.protocol || l || m ? m && !a.pathname ? p = "The URL's pathname is empty" : a.hash && (p = "The URL contains a fragment identifier") : p = 'The URL\'s protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"', p) {
          const r = new SyntaxError(p);
          if (0 === t._redirects) throw r;
          return void N(t, r);
        }
        const h = l ? 443 : 80,
          g = u(16).toString("base64"),
          _ = l ? s.request : i.request,
          w = new Set();
        let S, B;
        if (o.createConnection = o.createConnection || (l ? $ : M), o.defaultPort = o.defaultPort || h, o.port = a.port || h, o.host = a.hostname.startsWith("[") ? a.hostname.slice(1, -1) : a.hostname, o.headers = {
          ...o.headers,
          "Sec-WebSocket-Version": o.protocolVersion,
          "Sec-WebSocket-Key": g,
          Connection: "Upgrade",
          Upgrade: "websocket"
        }, o.path = a.pathname + a.search, o.timeout = o.handshakeTimeout, o.perMessageDeflate && (S = new f({
          ...o.perMessageDeflate,
          isServer: !1,
          maxPayload: o.maxPayload
        }), o.headers["Sec-WebSocket-Extensions"] = I({
          [f.extensionName]: S.offer()
        })), e.length) {
          for (const t of e) {
            if ("string" != typeof t || !U.test(t) || w.has(t)) throw new SyntaxError("An invalid or duplicated subprotocol was specified");
            w.add(t);
          }
          o.headers["Sec-WebSocket-Protocol"] = e.join(",");
        }
        if (o.origin && (o.protocolVersion < 13 ? o.headers["Sec-WebSocket-Origin"] = o.origin : o.headers.Origin = o.origin), (a.username || a.password) && (o.auth = `${a.username}:${a.password}`), m) {
          const t = o.path.split(":");
          o.socketPath = t[0], o.path = t[1];
        }
        if (o.followRedirects) {
          if (0 === t._redirects) {
            t._originalIpc = m, t._originalSecure = l, t._originalHostOrSocketPath = m ? o.socketPath : a.host;
            const r = n && n.headers;
            if (n = {
              ...n,
              headers: {}
            }, r) for (const [t, e] of Object.entries(r)) n.headers[t.toLowerCase()] = e;
          } else if (0 === t.listenerCount("redirect")) {
            const r = m ? !!t._originalIpc && o.socketPath === t._originalHostOrSocketPath : !t._originalIpc && a.host === t._originalHostOrSocketPath;
            (!r || t._originalSecure && !l) && (delete o.headers.authorization, delete o.headers.cookie, r || delete o.headers.host, o.auth = void 0);
          }
          o.auth && !n.headers.authorization && (n.headers.authorization = "Basic " + Buffer.from(o.auth).toString("base64")), B = t._req = _(o), t._redirects && t.emit("redirect", t.url, B);
        } else B = t._req = _(o);
        o.timeout && B.on("timeout", () => {
          D(t, B, "Opening handshake has timed out");
        }), B.on("error", r => {
          null === B || B[E] || (B = t._req = null, N(t, r));
        }), B.on("response", s => {
          const i = s.headers.location,
            a = s.statusCode;
          if (i && o.followRedirects && a >= 300 && a < 400) {
            if (++t._redirects > o.maxRedirects) return void D(t, B, "Maximum redirects exceeded");
            let s;
            B.abort();
            try {
              s = new d(i, r);
            } catch (r) {
              const e = new SyntaxError(`Invalid URL: ${i}`);
              return void N(t, e);
            }
            O(t, s, e, n);
          } else t.emit("unexpected-response", B, s) || D(t, B, `Unexpected server response: ${s.statusCode}`);
        }), B.on("upgrade", (r, e, n) => {
          if (t.emit("upgrade", r), t.readyState !== A.CONNECTING) return;
          B = t._req = null;
          const s = r.headers.upgrade;
          if (void 0 === s || "websocket" !== s.toLowerCase()) return void D(t, e, "Invalid Upgrade header");
          const i = c("sha1").update(g + J).digest("base64");
          if (r.headers["sec-websocket-accept"] !== i) return void D(t, e, "Invalid Sec-WebSocket-Accept header");
          const a = r.headers["sec-websocket-protocol"];
          let u;
          if (void 0 !== a ? w.size ? w.has(a) || (u = "Server sent an invalid subprotocol") : u = "Server sent a subprotocol but none was requested" : w.size && (u = "Server sent no subprotocol"), u) return void D(t, e, u);
          a && (t._protocol = a);
          const l = r.headers["sec-websocket-extensions"];
          if (void 0 !== l) {
            if (!S) {
              return void D(t, e, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
            }
            let r;
            try {
              r = T(l);
            } catch (r) {
              return void D(t, e, "Invalid Sec-WebSocket-Extensions header");
            }
            const n = Object.keys(r);
            if (1 !== n.length || n[0] !== f.extensionName) {
              return void D(t, e, "Server indicated an extension that was not requested");
            }
            try {
              S.accept(r[f.extensionName]);
            } catch (r) {
              return void D(t, e, "Invalid Sec-WebSocket-Extensions header");
            }
            t._extensions[f.extensionName] = S;
          }
          t.setSocket(e, n, {
            allowSynchronousEvents: o.allowSynchronousEvents,
            generateMask: o.generateMask,
            maxBufferedChunks: o.maxBufferedChunks,
            maxFragments: o.maxFragments,
            maxPayload: o.maxPayload,
            skipUTF8Validation: o.skipUTF8Validation
          });
        }), o.finishRequest ? o.finishRequest(B, t) : B.end();
      }
      function N(t, r) {
        t._readyState = A.CLOSING, t._errorEmitted = !0, t.emit("error", r), t.emitClose();
      }
      function M(t) {
        return t.path = t.socketPath, o.connect(t);
      }
      function $(t) {
        return t.path = void 0, t.servername || "" === t.servername || (t.servername = o.isIP(t.host) ? "" : t.host), a.connect(t);
      }
      function D(t, r, e) {
        t._readyState = A.CLOSING;
        const n = new Error(e);
        Error.captureStackTrace(n, D), r.setHeader ? (r[E] = !0, r.abort(), r.socket && !r.socket.destroyed && r.socket.destroy(), process.nextTick(N, t, n)) : (r.destroy(n), r.once("error", t.emit.bind(t, "error")), r.once("close", t.emitClose.bind(t)));
      }
      function F(t, r, e) {
        if (r) {
          const e = g(r) ? r.size : x(r).length;
          t._socket ? t._sender._bufferedBytes += e : t._bufferedAmount += e;
        }
        if (e) {
          const r = new Error(`WebSocket is not open: readyState ${t.readyState} (${C[t.readyState]})`);
          process.nextTick(e, r);
        }
      }
      function L(t, r) {
        const e = this[b];
        e._closeFrameReceived = !0, e._closeMessage = r, e._closeCode = t, void 0 !== e._socket[b] && (e._socket.removeListener("data", Z), process.nextTick(W, e._socket), 1005 === t ? e.close() : e.close(t, r));
      }
      function G() {
        const t = this[b];
        t.isPaused || t._socket.resume();
      }
      function z(t) {
        const r = this[b];
        void 0 !== r._socket[b] && (r._socket.removeListener("data", Z), process.nextTick(W, r._socket), r.close(t[q])), r._errorEmitted || (r._errorEmitted = !0, r.emit("error", t));
      }
      function K() {
        this[b].emitClose();
      }
      function j(t, r) {
        this[b].emit("message", t, r);
      }
      function V(t) {
        const r = this[b];
        r._autoPong && r.pong(t, !this._isServer, v), r.emit("ping", t);
      }
      function H(t) {
        this[b].emit("pong", t);
      }
      function W(t) {
        t.resume();
      }
      function Q(t) {
        const r = this[b];
        r.readyState !== A.CLOSED && (r.readyState === A.OPEN && (r._readyState = A.CLOSING, Y(r)), this._socket.end(), r._errorEmitted || (r._errorEmitted = !0, r.emit("error", t)));
      }
      function Y(t) {
        t._closeTimer = setTimeout(t._socket.destroy.bind(t._socket), t._closeTimeout);
      }
      function X() {
        const t = this[b];
        if (this.removeListener("close", X), this.removeListener("data", Z), this.removeListener("end", tt), t._readyState = A.CLOSING, !this._readableState.endEmitted && !t._closeFrameReceived && !t._receiver._writableState.errorEmitted && 0 !== this._readableState.length) {
          const r = this.read(this._readableState.length);
          t._receiver.write(r);
        }
        t._receiver.end(), this[b] = void 0, clearTimeout(t._closeTimer), t._receiver._writableState.finished || t._receiver._writableState.errorEmitted ? t.emitClose() : (t._receiver.on("error", K), t._receiver.on("finish", K));
      }
      function Z(t) {
        this[b]._receiver.write(t) || this.pause();
      }
      function tt() {
        const t = this[b];
        t._readyState = A.CLOSING, t._receiver.end(), this.end();
      }
      function rt() {
        const t = this[b];
        this.removeListener("error", rt), this.on("error", v), t && (t._readyState = A.CLOSING, this.destroy());
      }
      Object.defineProperty(A, "CONNECTING", {
        enumerable: !0,
        value: C.indexOf("CONNECTING")
      }), Object.defineProperty(A.prototype, "CONNECTING", {
        enumerable: !0,
        value: C.indexOf("CONNECTING")
      }), Object.defineProperty(A, "OPEN", {
        enumerable: !0,
        value: C.indexOf("OPEN")
      }), Object.defineProperty(A.prototype, "OPEN", {
        enumerable: !0,
        value: C.indexOf("OPEN")
      }), Object.defineProperty(A, "CLOSING", {
        enumerable: !0,
        value: C.indexOf("CLOSING")
      }), Object.defineProperty(A.prototype, "CLOSING", {
        enumerable: !0,
        value: C.indexOf("CLOSING")
      }), Object.defineProperty(A, "CLOSED", {
        enumerable: !0,
        value: C.indexOf("CLOSED")
      }), Object.defineProperty(A.prototype, "CLOSED", {
        enumerable: !0,
        value: C.indexOf("CLOSED")
      }), ["binaryType", "bufferedAmount", "extensions", "isPaused", "protocol", "readyState", "url"].forEach(t => {
        Object.defineProperty(A.prototype, t, {
          enumerable: !0
        });
      }), ["open", "error", "close", "message"].forEach(t => {
        Object.defineProperty(A.prototype, `on${t}`, {
          enumerable: !0,
          get() {
            for (const r of this.listeners(t)) if (r[S]) return r[B];
            return null;
          },
          set(r) {
            for (const r of this.listeners(t)) if (r[S]) {
              this.removeListener(t, r);
              break;
            }
            "function" == typeof r && this.addEventListener(t, r, {
              [S]: !0
            });
          }
        });
      }), A.prototype.addEventListener = k, A.prototype.removeEventListener = P, t.exports = A;
    },
    6637(t) {
      "use strict";

      t.exports = require("@vscode/proxy-agent");
    },
    1962(t) {
      "use strict";

      t.exports = require("bufferutil");
    },
    4482(t) {
      "use strict";

      t.exports = require("electron");
    },
    6809(t) {
      "use strict";

      t.exports = require("utf-8-validate");
    },
    181(t) {
      "use strict";

      t.exports = require("buffer");
    },
    6982(t) {
      "use strict";

      t.exports = require("crypto");
    },
    4434(t) {
      "use strict";

      t.exports = require("events");
    },
    8611(t) {
      "use strict";

      t.exports = require("http");
    },
    5692(t) {
      "use strict";

      t.exports = require("https");
    },
    9278(t) {
      "use strict";

      t.exports = require("net");
    },
    7598(t) {
      "use strict";

      t.exports = require("node:crypto");
    },
    2203(t) {
      "use strict";

      t.exports = require("stream");
    },
    4756(t) {
      "use strict";

      t.exports = require("tls");
    },
    7016(t) {
      "use strict";

      t.exports = require("url");
    },
    9023(t) {
      "use strict";

      t.exports = require("util");
    },
    3106(t) {
      "use strict";

      t.exports = require("zlib");
    },
    4526(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.BinaryReader = r.BinaryWriter = r.WireType = void 0;
      const n = e(5629),
        s = e(3401),
        i = e(7727);
      var o;
      !function (t) {
        t[t.Varint = 0] = "Varint", t[t.Bit64 = 1] = "Bit64", t[t.LengthDelimited = 2] = "LengthDelimited", t[t.StartGroup = 3] = "StartGroup", t[t.EndGroup = 4] = "EndGroup", t[t.Bit32 = 5] = "Bit32";
      }(o || (r.WireType = o = {}));
      r.BinaryWriter = class {
        constructor(t) {
          this.stack = [], this.textEncoder = null != t ? t : new TextEncoder(), this.chunks = [], this.buf = [];
        }
        finish() {
          this.chunks.push(new Uint8Array(this.buf));
          let t = 0;
          for (let r = 0; r < this.chunks.length; r++) t += this.chunks[r].length;
          let r = new Uint8Array(t),
            e = 0;
          for (let t = 0; t < this.chunks.length; t++) r.set(this.chunks[t], e), e += this.chunks[t].length;
          return this.chunks = [], r;
        }
        fork() {
          return this.stack.push({
            chunks: this.chunks,
            buf: this.buf
          }), this.chunks = [], this.buf = [], this;
        }
        join() {
          let t = this.finish(),
            r = this.stack.pop();
          if (!r) throw new Error("invalid state, fork stack empty");
          return this.chunks = r.chunks, this.buf = r.buf, this.uint32(t.byteLength), this.raw(t);
        }
        tag(t, r) {
          return this.uint32((t << 3 | r) >>> 0);
        }
        raw(t) {
          return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(t), this;
        }
        uint32(t) {
          for ((0, s.assertUInt32)(t); t > 127;) this.buf.push(127 & t | 128), t >>>= 7;
          return this.buf.push(t), this;
        }
        int32(t) {
          return (0, s.assertInt32)(t), (0, n.varint32write)(t, this.buf), this;
        }
        bool(t) {
          return this.buf.push(t ? 1 : 0), this;
        }
        bytes(t) {
          return this.uint32(t.byteLength), this.raw(t);
        }
        string(t) {
          let r = this.textEncoder.encode(t);
          return this.uint32(r.byteLength), this.raw(r);
        }
        float(t) {
          (0, s.assertFloat32)(t);
          let r = new Uint8Array(4);
          return new DataView(r.buffer).setFloat32(0, t, !0), this.raw(r);
        }
        double(t) {
          let r = new Uint8Array(8);
          return new DataView(r.buffer).setFloat64(0, t, !0), this.raw(r);
        }
        fixed32(t) {
          (0, s.assertUInt32)(t);
          let r = new Uint8Array(4);
          return new DataView(r.buffer).setUint32(0, t, !0), this.raw(r);
        }
        sfixed32(t) {
          (0, s.assertInt32)(t);
          let r = new Uint8Array(4);
          return new DataView(r.buffer).setInt32(0, t, !0), this.raw(r);
        }
        sint32(t) {
          return (0, s.assertInt32)(t), t = (t << 1 ^ t >> 31) >>> 0, (0, n.varint32write)(t, this.buf), this;
        }
        sfixed64(t) {
          let r = new Uint8Array(8),
            e = new DataView(r.buffer),
            n = i.protoInt64.enc(t);
          return e.setInt32(0, n.lo, !0), e.setInt32(4, n.hi, !0), this.raw(r);
        }
        fixed64(t) {
          let r = new Uint8Array(8),
            e = new DataView(r.buffer),
            n = i.protoInt64.uEnc(t);
          return e.setInt32(0, n.lo, !0), e.setInt32(4, n.hi, !0), this.raw(r);
        }
        int64(t) {
          let r = i.protoInt64.enc(t);
          return (0, n.varint64write)(r.lo, r.hi, this.buf), this;
        }
        sint64(t) {
          let r = i.protoInt64.enc(t),
            e = r.hi >> 31,
            s = r.lo << 1 ^ e,
            o = (r.hi << 1 | r.lo >>> 31) ^ e;
          return (0, n.varint64write)(s, o, this.buf), this;
        }
        uint64(t) {
          let r = i.protoInt64.uEnc(t);
          return (0, n.varint64write)(r.lo, r.hi, this.buf), this;
        }
      };
      r.BinaryReader = class {
        constructor(t, r) {
          this.varint64 = n.varint64read, this.uint32 = n.varint32read, this.buf = t, this.len = t.length, this.pos = 0, this.view = new DataView(t.buffer, t.byteOffset, t.byteLength), this.textDecoder = null != r ? r : new TextDecoder();
        }
        tag() {
          let t = this.uint32(),
            r = t >>> 3,
            e = 7 & t;
          if (r <= 0 || e < 0 || e > 5) throw new Error("illegal tag: field no " + r + " wire type " + e);
          return [r, e];
        }
        skip(t, r) {
          let e = this.pos;
          switch (t) {
            case o.Varint:
              for (; 128 & this.buf[this.pos++];);
              break;
            case o.Bit64:
              this.pos += 4;
            case o.Bit32:
              this.pos += 4;
              break;
            case o.LengthDelimited:
              let e = this.uint32();
              this.pos += e;
              break;
            case o.StartGroup:
              for (;;) {
                const [t, e] = this.tag();
                if (e === o.EndGroup) {
                  if (void 0 !== r && t !== r) throw new Error("invalid end group tag");
                  break;
                }
                this.skip(e, t);
              }
              break;
            default:
              throw new Error("cant skip wire type " + t);
          }
          return this.assertBounds(), this.buf.subarray(e, this.pos);
        }
        assertBounds() {
          if (this.pos > this.len) throw new RangeError("premature EOF");
        }
        int32() {
          return 0 | this.uint32();
        }
        sint32() {
          let t = this.uint32();
          return t >>> 1 ^ -(1 & t);
        }
        int64() {
          return i.protoInt64.dec(...this.varint64());
        }
        uint64() {
          return i.protoInt64.uDec(...this.varint64());
        }
        sint64() {
          let [t, r] = this.varint64(),
            e = -(1 & t);
          return t = (t >>> 1 | (1 & r) << 31) ^ e, r = r >>> 1 ^ e, i.protoInt64.dec(t, r);
        }
        bool() {
          let [t, r] = this.varint64();
          return 0 !== t || 0 !== r;
        }
        fixed32() {
          return this.view.getUint32((this.pos += 4) - 4, !0);
        }
        sfixed32() {
          return this.view.getInt32((this.pos += 4) - 4, !0);
        }
        fixed64() {
          return i.protoInt64.uDec(this.sfixed32(), this.sfixed32());
        }
        sfixed64() {
          return i.protoInt64.dec(this.sfixed32(), this.sfixed32());
        }
        float() {
          return this.view.getFloat32((this.pos += 4) - 4, !0);
        }
        double() {
          return this.view.getFloat64((this.pos += 8) - 8, !0);
        }
        bytes() {
          let t = this.uint32(),
            r = this.pos;
          return this.pos += t, this.assertBounds(), this.buf.subarray(r, r + t);
        }
        string() {
          return this.textDecoder.decode(this.bytes());
        }
      };
    },
    6667(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.codegenInfo = void 0;
      const n = e(2883),
        s = e(3721),
        i = e(4498),
        o = e(9125),
        a = "@bufbuild/protobuf";
      r.codegenInfo = {
        packageName: "@bufbuild/protobuf",
        localName: n.localName,
        reifyWkt: o.reifyWkt,
        getUnwrappedFieldType: s.getUnwrappedFieldType,
        scalarDefaultValue: i.scalarZeroValue,
        scalarZeroValue: i.scalarZeroValue,
        safeIdentifier: n.safeIdentifier,
        safeObjectProperty: n.safeObjectProperty,
        symbols: {
          proto2: {
            typeOnly: !1,
            privateImportPath: "./proto2.js",
            publicImportPath: a
          },
          proto3: {
            typeOnly: !1,
            privateImportPath: "./proto3.js",
            publicImportPath: a
          },
          Message: {
            typeOnly: !1,
            privateImportPath: "./message.js",
            publicImportPath: a
          },
          PartialMessage: {
            typeOnly: !0,
            privateImportPath: "./message.js",
            publicImportPath: a
          },
          PlainMessage: {
            typeOnly: !0,
            privateImportPath: "./message.js",
            publicImportPath: a
          },
          FieldList: {
            typeOnly: !0,
            privateImportPath: "./field-list.js",
            publicImportPath: a
          },
          MessageType: {
            typeOnly: !0,
            privateImportPath: "./message-type.js",
            publicImportPath: a
          },
          Extension: {
            typeOnly: !0,
            privateImportPath: "./extension.js",
            publicImportPath: a
          },
          BinaryReadOptions: {
            typeOnly: !0,
            privateImportPath: "./binary-format.js",
            publicImportPath: a
          },
          BinaryWriteOptions: {
            typeOnly: !0,
            privateImportPath: "./binary-format.js",
            publicImportPath: a
          },
          JsonReadOptions: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          JsonWriteOptions: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          JsonValue: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          JsonObject: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          protoDouble: {
            typeOnly: !1,
            privateImportPath: "./proto-double.js",
            publicImportPath: a
          },
          protoInt64: {
            typeOnly: !1,
            privateImportPath: "./proto-int64.js",
            publicImportPath: a
          },
          ScalarType: {
            typeOnly: !1,
            privateImportPath: "./scalar.js",
            publicImportPath: a
          },
          LongType: {
            typeOnly: !1,
            privateImportPath: "./scalar.js",
            publicImportPath: a
          },
          MethodKind: {
            typeOnly: !1,
            privateImportPath: "./service-type.js",
            publicImportPath: a
          },
          MethodIdempotency: {
            typeOnly: !1,
            privateImportPath: "./service-type.js",
            publicImportPath: a
          },
          IMessageTypeRegistry: {
            typeOnly: !0,
            privateImportPath: "./type-registry.js",
            publicImportPath: a
          }
        },
        wktSourceFiles: ["google/protobuf/compiler/plugin.proto", "google/protobuf/any.proto", "google/protobuf/api.proto", "google/protobuf/descriptor.proto", "google/protobuf/duration.proto", "google/protobuf/empty.proto", "google/protobuf/field_mask.proto", "google/protobuf/source_context.proto", "google/protobuf/struct.proto", "google/protobuf/timestamp.proto", "google/protobuf/type.proto", "google/protobuf/wrappers.proto"]
      };
    }