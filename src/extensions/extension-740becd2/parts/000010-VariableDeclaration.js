var __ = y((ffe, sM) => {
  "use strict";

  var dJ = require("events"),
    fJ = require("https"),
    hJ = require("http"),
    QR = require("net"),
    mJ = require("tls"),
    {
      randomBytes: HJ,
      createHash: gJ
    } = require("crypto"),
    {
      Duplex: pfe,
      Readable: dfe
    } = require("stream"),
    {
      URL: v_
    } = require("url"),
    us = jd(),
    yJ = m_(),
    bJ = g_(),
    {
      BINARY_TYPES: JR,
      EMPTY_BUFFER: pg,
      GUID: vJ,
      kForOnEventAttribute: I_,
      kListener: IJ,
      kStatusCode: wJ,
      kWebSocket: ar,
      NOOP: ZR
    } = as(),
    {
      EventTarget: {
        addEventListener: AJ,
        removeEventListener: _J
      }
    } = XR(),
    {
      format: SJ,
      parse: EJ
    } = b_(),
    {
      toBuffer: PJ
    } = Bd(),
    CJ = 30 * 1e3,
    eM = Symbol("kAborted"),
    w_ = [8, 13],
    yo = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"],
    xJ = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/,
    mt = class r extends dJ {
      constructor(e, t, n) {
        super(), this._binaryType = JR[0], this._closeCode = 1006, this._closeFrameReceived = !1, this._closeFrameSent = !1, this._closeMessage = pg, this._closeTimer = null, this._extensions = {}, this._paused = !1, this._protocol = "", this._readyState = r.CONNECTING, this._receiver = null, this._sender = null, this._socket = null, e !== null ? (this._bufferedAmount = 0, this._isServer = !1, this._redirects = 0, t === void 0 ? t = [] : Array.isArray(t) || (typeof t == "object" && t !== null ? (n = t, t = []) : t = [t]), tM(this, e, t, n)) : (this._autoPong = n.autoPong, this._isServer = !0);
      }
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(e) {
        JR.includes(e) && (this._binaryType = e, this._receiver && (this._receiver._binaryType = e));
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
      setSocket(e, t, n) {
        let i = new yJ({
          allowSynchronousEvents: n.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxPayload: n.maxPayload,
          skipUTF8Validation: n.skipUTF8Validation
        });
        this._sender = new bJ(e, this._extensions, n.generateMask), this._receiver = i, this._socket = e, i[ar] = this, e[ar] = this, i.on("conclude", TJ), i.on("drain", $J), i.on("error", kJ), i.on("message", RJ), i.on("ping", MJ), i.on("pong", OJ), e.setTimeout && e.setTimeout(0), e.setNoDelay && e.setNoDelay(), t.length > 0 && e.unshift(t), e.on("close", nM), e.on("data", fg), e.on("end", iM), e.on("error", oM), this._readyState = r.OPEN, this.emit("open");
      }
      emitClose() {
        if (!this._socket) {
          this._readyState = r.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        this._extensions[us.extensionName] && this._extensions[us.extensionName].cleanup(), this._receiver.removeAllListeners(), this._readyState = r.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
      }
      close(e, t) {
        if (this.readyState !== r.CLOSED) {
          if (this.readyState === r.CONNECTING) {
            Kr(this, this._req, "WebSocket was closed before the connection was established");
            return;
          }
          if (this.readyState === r.CLOSING) {
            this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end();
            return;
          }
          this._readyState = r.CLOSING, this._sender.close(e, t, !this._isServer, n => {
            n || (this._closeFrameSent = !0, (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end());
          }), this._closeTimer = setTimeout(this._socket.destroy.bind(this._socket), CJ);
        }
      }
      pause() {
        this.readyState === r.CONNECTING || this.readyState === r.CLOSED || (this._paused = !0, this._socket.pause());
      }
      ping(e, t, n) {
        if (this.readyState === r.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        if (typeof e == "function" ? (n = e, e = t = void 0) : typeof t == "function" && (n = t, t = void 0), typeof e == "number" && (e = e.toString()), this.readyState !== r.OPEN) {
          A_(this, e, n);
          return;
        }
        t === void 0 && (t = !this._isServer), this._sender.ping(e || pg, t, n);
      }
      pong(e, t, n) {
        if (this.readyState === r.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        if (typeof e == "function" ? (n = e, e = t = void 0) : typeof t == "function" && (n = t, t = void 0), typeof e == "number" && (e = e.toString()), this.readyState !== r.OPEN) {
          A_(this, e, n);
          return;
        }
        t === void 0 && (t = !this._isServer), this._sender.pong(e || pg, t, n);
      }
      resume() {
        this.readyState === r.CONNECTING || this.readyState === r.CLOSED || (this._paused = !1, this._receiver._writableState.needDrain || this._socket.resume());
      }
      send(e, t, n) {
        if (this.readyState === r.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        if (typeof t == "function" && (n = t, t = {}), typeof e == "number" && (e = e.toString()), this.readyState !== r.OPEN) {
          A_(this, e, n);
          return;
        }
        let i = {
          binary: typeof e != "string",
          mask: !this._isServer,
          compress: !0,
          fin: !0,
          ...t
        };
        this._extensions[us.extensionName] || (i.compress = !1), this._sender.send(e || pg, i, n);
      }
      terminate() {
        if (this.readyState !== r.CLOSED) {
          if (this.readyState === r.CONNECTING) {
            Kr(this, this._req, "WebSocket was closed before the connection was established");
            return;
          }
          this._socket && (this._readyState = r.CLOSING, this._socket.destroy());
        }
      }
    };
  Object.defineProperty(mt, "CONNECTING", {
    enumerable: !0,
    value: yo.indexOf("CONNECTING")
  });
  Object.defineProperty(mt.prototype, "CONNECTING", {
    enumerable: !0,
    value: yo.indexOf("CONNECTING")
  });
  Object.defineProperty(mt, "OPEN", {
    enumerable: !0,
    value: yo.indexOf("OPEN")
  });
  Object.defineProperty(mt.prototype, "OPEN", {
    enumerable: !0,
    value: yo.indexOf("OPEN")
  });
  Object.defineProperty(mt, "CLOSING", {
    enumerable: !0,
    value: yo.indexOf("CLOSING")
  });
  Object.defineProperty(mt.prototype, "CLOSING", {
    enumerable: !0,
    value: yo.indexOf("CLOSING")
  });
  Object.defineProperty(mt, "CLOSED", {
    enumerable: !0,
    value: yo.indexOf("CLOSED")
  });
  Object.defineProperty(mt.prototype, "CLOSED", {
    enumerable: !0,
    value: yo.indexOf("CLOSED")
  });
  ["binaryType", "bufferedAmount", "extensions", "isPaused", "protocol", "readyState", "url"].forEach(r => {
    Object.defineProperty(mt.prototype, r, {
      enumerable: !0
    });
  });
  ["open", "error", "close", "message"].forEach(r => {
    Object.defineProperty(mt.prototype, `on${r}`, {
      enumerable: !0,
      get() {
        for (let e of this.listeners(r)) if (e[I_]) return e[IJ];
        return null;
      },
      set(e) {
        for (let t of this.listeners(r)) if (t[I_]) {
          this.removeListener(r, t);
          break;
        }
        typeof e == "function" && this.addEventListener(r, e, {
          [I_]: !0
        });
      }
    });
  });
  mt.prototype.addEventListener = AJ;
  mt.prototype.removeEventListener = _J;
  sM.exports = mt;
  function tM(r, e, t, n) {
    let i = {
      allowSynchronousEvents: !0,
      autoPong: !0,
      protocolVersion: w_[1],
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
    if (r._autoPong = i.autoPong, !w_.includes(i.protocolVersion)) throw new RangeError(`Unsupported protocol version: ${i.protocolVersion} (supported versions: ${w_.join(", ")})`);
    let o;
    if (e instanceof v_) o = e;else try {
      o = new v_(e);
    } catch {
      throw new SyntaxError(`Invalid URL: ${e}`);
    }
    o.protocol === "http:" ? o.protocol = "ws:" : o.protocol === "https:" && (o.protocol = "wss:"), r._url = o.href;
    let s = o.protocol === "wss:",
      a = o.protocol === "ws+unix:",
      c;
    if (o.protocol !== "ws:" && !s && !a ? c = `The URL's protocol must be one of "ws:", "wss:", "http:", "https", or "ws+unix:"` : a && !o.pathname ? c = "The URL's pathname is empty" : o.hash && (c = "The URL contains a fragment identifier"), c) {
      let H = new SyntaxError(c);
      if (r._redirects === 0) throw H;
      dg(r, H);
      return;
    }
    let u = s ? 443 : 80,
      l = HJ(16).toString("base64"),
      p = s ? fJ.request : hJ.request,
      d = new Set(),
      f;
    if (i.createConnection = i.createConnection || (s ? LJ : DJ), i.defaultPort = i.defaultPort || u, i.port = o.port || u, i.host = o.hostname.startsWith("[") ? o.hostname.slice(1, -1) : o.hostname, i.headers = {
      ...i.headers,
      "Sec-WebSocket-Version": i.protocolVersion,
      "Sec-WebSocket-Key": l,
      Connection: "Upgrade",
      Upgrade: "websocket"
    }, i.path = o.pathname + o.search, i.timeout = i.handshakeTimeout, i.perMessageDeflate && (f = new us(i.perMessageDeflate !== !0 ? i.perMessageDeflate : {}, !1, i.maxPayload), i.headers["Sec-WebSocket-Extensions"] = SJ({
      [us.extensionName]: f.offer()
    })), t.length) {
      for (let H of t) {
        if (typeof H != "string" || !xJ.test(H) || d.has(H)) throw new SyntaxError("An invalid or duplicated subprotocol was specified");
        d.add(H);
      }
      i.headers["Sec-WebSocket-Protocol"] = t.join(",");
    }
    if (i.origin && (i.protocolVersion < 13 ? i.headers["Sec-WebSocket-Origin"] = i.origin : i.headers.Origin = i.origin), (o.username || o.password) && (i.auth = `${o.username}:${o.password}`), a) {
      let H = i.path.split(":");
      i.socketPath = H[0], i.path = H[1];
    }
    let h;
    if (i.followRedirects) {
      if (r._redirects === 0) {
        r._originalIpc = a, r._originalSecure = s, r._originalHostOrSocketPath = a ? i.socketPath : o.host;
        let H = n && n.headers;
        if (n = {
          ...n,
          headers: {}
        }, H) for (let [b, A] of Object.entries(H)) n.headers[b.toLowerCase()] = A;
      } else if (r.listenerCount("redirect") === 0) {
        let H = a ? r._originalIpc ? i.socketPath === r._originalHostOrSocketPath : !1 : r._originalIpc ? !1 : o.host === r._originalHostOrSocketPath;
        (!H || r._originalSecure && !s) && (delete i.headers.authorization, delete i.headers.cookie, H || delete i.headers.host, i.auth = void 0);
      }
      i.auth && !n.headers.authorization && (n.headers.authorization = "Basic " + Buffer.from(i.auth).toString("base64")), h = r._req = p(i), r._redirects && r.emit("redirect", r.url, h);
    } else h = r._req = p(i);
    i.timeout && h.on("timeout", () => {
      Kr(r, h, "Opening handshake has timed out");
    }), h.on("error", H => {
      h === null || h[eM] || (h = r._req = null, dg(r, H));
    }), h.on("response", H => {
      let b = H.headers.location,
        A = H.statusCode;
      if (b && i.followRedirects && A >= 300 && A < 400) {
        if (++r._redirects > i.maxRedirects) {
          Kr(r, h, "Maximum redirects exceeded");
          return;
        }
        h.abort();
        let L;
        try {
          L = new v_(b, e);
        } catch {
          let X = new SyntaxError(`Invalid URL: ${b}`);
          dg(r, X);
          return;
        }
        tM(r, L, t, n);
      } else r.emit("unexpected-response", h, H) || Kr(r, h, `Unexpected server response: ${H.statusCode}`);
    }), h.on("upgrade", (H, b, A) => {
      if (r.emit("upgrade", H), r.readyState !== mt.CONNECTING) return;
      h = r._req = null;
      let L = H.headers.upgrade;
      if (L === void 0 || L.toLowerCase() !== "websocket") {
        Kr(r, b, "Invalid Upgrade header");
        return;
      }
      let F = gJ("sha1").update(l + vJ).digest("base64");
      if (H.headers["sec-websocket-accept"] !== F) {
        Kr(r, b, "Invalid Sec-WebSocket-Accept header");
        return;
      }
      let X = H.headers["sec-websocket-protocol"],
        B;
      if (X !== void 0 ? d.size ? d.has(X) || (B = "Server sent an invalid subprotocol") : B = "Server sent a subprotocol but none was requested" : d.size && (B = "Server sent no subprotocol"), B) {
        Kr(r, b, B);
        return;
      }
      X && (r._protocol = X);
      let V = H.headers["sec-websocket-extensions"];
      if (V !== void 0) {
        if (!f) {
          Kr(r, b, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
          return;
        }
        let N;
        try {
          N = EJ(V);
        } catch {
          Kr(r, b, "Invalid Sec-WebSocket-Extensions header");
          return;
        }
        let G = Object.keys(N);
        if (G.length !== 1 || G[0] !== us.extensionName) {
          Kr(r, b, "Server indicated an extension that was not requested");
          return;
        }
        try {
          f.accept(N[us.extensionName]);
        } catch {
          Kr(r, b, "Invalid Sec-WebSocket-Extensions header");
          return;
        }
        r._extensions[us.extensionName] = f;
      }
      r.setSocket(b, A, {
        allowSynchronousEvents: i.allowSynchronousEvents,
        generateMask: i.generateMask,
        maxPayload: i.maxPayload,
        skipUTF8Validation: i.skipUTF8Validation
      });
    }), i.finishRequest ? i.finishRequest(h, r) : h.end();
  }
  function dg(r, e) {
    r._readyState = mt.CLOSING, r.emit("error", e), r.emitClose();
  }
  function DJ(r) {
    return r.path = r.socketPath, QR.connect(r);
  }
  function LJ(r) {
    return r.path = void 0, !r.servername && r.servername !== "" && (r.servername = QR.isIP(r.host) ? "" : r.host), mJ.connect(r);
  }
  function Kr(r, e, t) {
    r._readyState = mt.CLOSING;
    let n = new Error(t);
    Error.captureStackTrace(n, Kr), e.setHeader ? (e[eM] = !0, e.abort(), e.socket && !e.socket.destroyed && e.socket.destroy(), process.nextTick(dg, r, n)) : (e.destroy(n), e.once("error", r.emit.bind(r, "error")), e.once("close", r.emitClose.bind(r)));
  }
  function A_(r, e, t) {
    if (e) {
      let n = PJ(e).length;
      r._socket ? r._sender._bufferedBytes += n : r._bufferedAmount += n;
    }
    if (t) {
      let n = new Error(`WebSocket is not open: readyState ${r.readyState} (${yo[r.readyState]})`);
      process.nextTick(t, n);
    }
  }
  function TJ(r, e) {
    let t = this[ar];
    t._closeFrameReceived = !0, t._closeMessage = e, t._closeCode = r, t._socket[ar] !== void 0 && (t._socket.removeListener("data", fg), process.nextTick(rM, t._socket), r === 1005 ? t.close() : t.close(r, e));
  }
  function $J() {
    let r = this[ar];
    r.isPaused || r._socket.resume();
  }
  function kJ(r) {
    let e = this[ar];
    e._socket[ar] !== void 0 && (e._socket.removeListener("data", fg), process.nextTick(rM, e._socket), e.close(r[wJ])), e.emit("error", r);
  }
  function YR() {
    this[ar].emitClose();
  }
  function RJ(r, e) {
    this[ar].emit("message", r, e);
  }
  function MJ(r) {
    let e = this[ar];
    e._autoPong && e.pong(r, !this._isServer, ZR), e.emit("ping", r);
  }
  function OJ(r) {
    this[ar].emit("pong", r);
  }
  function rM(r) {
    r.resume();
  }
  function nM() {
    let r = this[ar];
    this.removeListener("close", nM), this.removeListener("data", fg), this.removeListener("end", iM), r._readyState = mt.CLOSING;
    let e;
    !this._readableState.endEmitted && !r._closeFrameReceived && !r._receiver._writableState.errorEmitted && (e = r._socket.read()) !== null && r._receiver.write(e), r._receiver.end(), this[ar] = void 0, clearTimeout(r._closeTimer), r._receiver._writableState.finished || r._receiver._writableState.errorEmitted ? r.emitClose() : (r._receiver.on("error", YR), r._receiver.on("finish", YR));
  }
  function fg(r) {
    this[ar]._receiver.write(r) || this.pause();
  }
  function iM() {
    let r = this[ar];
    r._readyState = mt.CLOSING, r._receiver.end(), this.end();
  }
  function oM() {
    let r = this[ar];
    this.removeListener("error", oM), this.on("error", ZR), r && (r._readyState = mt.CLOSING, this.destroy());
  }
});
var cM = y((hfe, aM) => {
  "use strict";

  var {
    tokenChars: NJ
  } = Vd();
  function FJ(r) {
    let e = new Set(),
      t = -1,
      n = -1,
      i = 0;
    for (i; i < r.length; i++) {
      let s = r.charCodeAt(i);
      if (n === -1 && NJ[s] === 1) t === -1 && (t = i);else if (i !== 0 && (s === 32 || s === 9)) n === -1 && t !== -1 && (n = i);else if (s === 44) {
        if (t === -1) throw new SyntaxError(`Unexpected character at index ${i}`);
        n === -1 && (n = i);
        let a = r.slice(t, n);
        if (e.has(a)) throw new SyntaxError(`The "${a}" subprotocol is duplicated`);
        e.add(a), t = n = -1;
      } else throw new SyntaxError(`Unexpected character at index ${i}`);
    }
    if (t === -1 || n !== -1) throw new SyntaxError("Unexpected end of input");
    let o = r.slice(t, i);
    if (e.has(o)) throw new SyntaxError(`The "${o}" subprotocol is duplicated`);
    return e.add(o), e;
  }
  aM.exports = {
    parse: FJ
  };
});
var mM = y((Hfe, hM) => {
  "use strict";

  var BJ = require("events"),
    hg = require("http"),
    {
      Duplex: mfe
    } = require("stream"),
    {
      createHash: UJ
    } = require("crypto"),
    uM = b_(),
    $a = jd(),
    WJ = cM(),
    jJ = __(),
    {
      GUID: VJ,
      kWebSocket: qJ
    } = as(),
    GJ = /^[+/0-9A-Za-z]{22}==$/,
    lM = 0,
    pM = 1,
    fM = 2,
    S_ = class extends BJ {
      constructor(e, t) {
        if (super(), e = {
          allowSynchronousEvents: !0,
          autoPong: !0,
          maxPayload: 100 * 1024 * 1024,
          skipUTF8Validation: !1,
          perMessageDeflate: !1,
          handleProtocols: null,
          clientTracking: !0,
          verifyClient: null,
          noServer: !1,
          backlog: null,
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: jJ,
          ...e
        }, e.port == null && !e.server && !e.noServer || e.port != null && (e.server || e.noServer) || e.server && e.noServer) throw new TypeError('One and only one of the "port", "server", or "noServer" options must be specified');
        if (e.port != null ? (this._server = hg.createServer((n, i) => {
          let o = hg.STATUS_CODES[426];
          i.writeHead(426, {
            "Content-Length": o.length,
            "Content-Type": "text/plain"
          }), i.end(o);
        }), this._server.listen(e.port, e.host, e.backlog, t)) : e.server && (this._server = e.server), this._server) {
          let n = this.emit.bind(this, "connection");
          this._removeListeners = KJ(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (i, o, s) => {
              this.handleUpgrade(i, o, s, n);
            }
          });
        }
        e.perMessageDeflate === !0 && (e.perMessageDeflate = {}), e.clientTracking && (this.clients = new Set(), this._shouldEmitClose = !1), this.options = e, this._state = lM;
      }
      address() {
        if (this.options.noServer) throw new Error('The server is operating in "noServer" mode');
        return this._server ? this._server.address() : null;
      }
      close(e) {
        if (this._state === fM) {
          e && this.once("close", () => {
            e(new Error("The server is not running"));
          }), process.nextTick(Xd, this);
          return;
        }
        if (e && this.once("close", e), this._state !== pM) if (this._state = pM, this.options.noServer || this.options.server) this._server && (this._removeListeners(), this._removeListeners = this._server = null), this.clients ? this.clients.size ? this._shouldEmitClose = !0 : process.nextTick(Xd, this) : process.nextTick(Xd, this);else {
          let t = this._server;
          this._removeListeners(), this._removeListeners = this._server = null, t.close(() => {
            Xd(this);
          });
        }
      }
      shouldHandle(e) {
        if (this.options.path) {
          let t = e.url.indexOf("?");
          if ((t !== -1 ? e.url.slice(0, t) : e.url) !== this.options.path) return !1;
        }
        return !0;
      }
      handleUpgrade(e, t, n, i) {
        t.on("error", dM);
        let o = e.headers["sec-websocket-key"],
          s = e.headers.upgrade,
          a = +e.headers["sec-websocket-version"];
        if (e.method !== "GET") {
          ka(this, e, t, 405, "Invalid HTTP method");
          return;
        }
        if (s === void 0 || s.toLowerCase() !== "websocket") {
          ka(this, e, t, 400, "Invalid Upgrade header");
          return;
        }
        if (o === void 0 || !GJ.test(o)) {
          ka(this, e, t, 400, "Missing or invalid Sec-WebSocket-Key header");
          return;
        }
        if (a !== 8 && a !== 13) {
          ka(this, e, t, 400, "Missing or invalid Sec-WebSocket-Version header");
          return;
        }
        if (!this.shouldHandle(e)) {
          zd(t, 400);
          return;
        }
        let c = e.headers["sec-websocket-protocol"],
          u = new Set();
        if (c !== void 0) try {
          u = WJ.parse(c);
        } catch {
          ka(this, e, t, 400, "Invalid Sec-WebSocket-Protocol header");
          return;
        }
        let l = e.headers["sec-websocket-extensions"],
          p = {};
        if (this.options.perMessageDeflate && l !== void 0) {
          let d = new $a(this.options.perMessageDeflate, !0, this.options.maxPayload);
          try {
            let f = uM.parse(l);
            f[$a.extensionName] && (d.accept(f[$a.extensionName]), p[$a.extensionName] = d);
          } catch {
            ka(this, e, t, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
            return;
          }
        }
        if (this.options.verifyClient) {
          let d = {
            origin: e.headers[`${a === 8 ? "sec-websocket-origin" : "origin"}`],
            secure: !!(e.socket.authorized || e.socket.encrypted),
            req: e
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(d, (f, h, H, b) => {
              if (!f) return zd(t, h || 401, H, b);
              this.completeUpgrade(p, o, u, e, t, n, i);
            });
            return;
          }
          if (!this.options.verifyClient(d)) return zd(t, 401);
        }
        this.completeUpgrade(p, o, u, e, t, n, i);
      }
      completeUpgrade(e, t, n, i, o, s, a) {
        if (!o.readable || !o.writable) return o.destroy();
        if (o[qJ]) throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
        if (this._state > lM) return zd(o, 503);
        let u = ["HTTP/1.1 101 Switching Protocols", "Upgrade: websocket", "Connection: Upgrade", `Sec-WebSocket-Accept: ${UJ("sha1").update(t + VJ).digest("base64")}`],
          l = new this.options.WebSocket(null, void 0, this.options);
        if (n.size) {
          let p = this.options.handleProtocols ? this.options.handleProtocols(n, i) : n.values().next().value;
          p && (u.push(`Sec-WebSocket-Protocol: ${p}`), l._protocol = p);
        }
        if (e[$a.extensionName]) {
          let p = e[$a.extensionName].params,
            d = uM.format({
              [$a.extensionName]: [p]
            });
          u.push(`Sec-WebSocket-Extensions: ${d}`), l._extensions = e;
        }
        this.emit("headers", u, i), o.write(u.concat(`\r
`).join(`\r
`)), o.removeListener("error", dM), l.setSocket(o, s, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        }), this.clients && (this.clients.add(l), l.on("close", () => {
          this.clients.delete(l), this._shouldEmitClose && !this.clients.size && process.nextTick(Xd, this);
        })), a(l, i);
      }
    };
  hM.exports = S_;
  function KJ(r, e) {
    for (let t of Object.keys(e)) r.on(t, e[t]);
    return function () {
      for (let n of Object.keys(e)) r.removeListener(n, e[n]);
    };
  }
  function Xd(r) {
    r._state = fM, r.emit("close");
  }
  function dM() {
    this.destroy();
  }
  function zd(r, e, t, n) {
    t = t || hg.STATUS_CODES[e], n = {
      Connection: "close",
      "Content-Type": "text/html",
      "Content-Length": Buffer.byteLength(t),
      ...n
    }, r.once("finish", r.destroy), r.end(`HTTP/1.1 ${e} ${hg.STATUS_CODES[e]}\r
` + Object.keys(n).map(i => `${i}: ${n[i]}`).join(`\r
`) + `\r
\r
` + t);
  }
  function ka(r, e, t, n, i) {
    if (r.listenerCount("wsClientError")) {
      let o = new Error(i);
      Error.captureStackTrace(o, ka), r.emit("wsClientError", o, t, e);
    } else zd(t, n, i);
  }
});
var LM = y((zfe, DM) => {
  "use strict";

  DM.exports = {
    aliceblue: [240, 248, 255],
    antiquewhite: [250, 235, 215],
    aqua: [0, 255, 255],
    aquamarine: [127, 255, 212],
    azure: [240, 255, 255],
    beige: [245, 245, 220],
    bisque: [255, 228, 196],
    black: [0, 0, 0],
    blanchedalmond: [255, 235, 205],
    blue: [0, 0, 255],
    blueviolet: [138, 43, 226],
    brown: [165, 42, 42],
    burlywood: [222, 184, 135],
    cadetblue: [95, 158, 160],
    chartreuse: [127, 255, 0],
    chocolate: [210, 105, 30],
    coral: [255, 127, 80],
    cornflowerblue: [100, 149, 237],
    cornsilk: [255, 248, 220],
    crimson: [220, 20, 60],
    cyan: [0, 255, 255],
    darkblue: [0, 0, 139],
    darkcyan: [0, 139, 139],
    darkgoldenrod: [184, 134, 11],
    darkgray: [169, 169, 169],
    darkgreen: [0, 100, 0],
    darkgrey: [169, 169, 169],
    darkkhaki: [189, 183, 107],
    darkmagenta: [139, 0, 139],
    darkolivegreen: [85, 107, 47],
    darkorange: [255, 140, 0],
    darkorchid: [153, 50, 204],
    darkred: [139, 0, 0],
    darksalmon: [233, 150, 122],
    darkseagreen: [143, 188, 143],
    darkslateblue: [72, 61, 139],
    darkslategray: [47, 79, 79],
    darkslategrey: [47, 79, 79],
    darkturquoise: [0, 206, 209],
    darkviolet: [148, 0, 211],
    deeppink: [255, 20, 147],
    deepskyblue: [0, 191, 255],
    dimgray: [105, 105, 105],
    dimgrey: [105, 105, 105],
    dodgerblue: [30, 144, 255],
    firebrick: [178, 34, 34],
    floralwhite: [255, 250, 240],
    forestgreen: [34, 139, 34],
    fuchsia: [255, 0, 255],
    gainsboro: [220, 220, 220],
    ghostwhite: [248, 248, 255],
    gold: [255, 215, 0],
    goldenrod: [218, 165, 32],
    gray: [128, 128, 128],
    green: [0, 128, 0],
    greenyellow: [173, 255, 47],
    grey: [128, 128, 128],
    honeydew: [240, 255, 240],
    hotpink: [255, 105, 180],
    indianred: [205, 92, 92],
    indigo: [75, 0, 130],
    ivory: [255, 255, 240],
    khaki: [240, 230, 140],
    lavender: [230, 230, 250],
    lavenderblush: [255, 240, 245],
    lawngreen: [124, 252, 0],
    lemonchiffon: [255, 250, 205],
    lightblue: [173, 216, 230],
    lightcoral: [240, 128, 128],
    lightcyan: [224, 255, 255],
    lightgoldenrodyellow: [250, 250, 210],
    lightgray: [211, 211, 211],
    lightgreen: [144, 238, 144],
    lightgrey: [211, 211, 211],
    lightpink: [255, 182, 193],
    lightsalmon: [255, 160, 122],
    lightseagreen: [32, 178, 170],
    lightskyblue: [135, 206, 250],
    lightslategray: [119, 136, 153],
    lightslategrey: [119, 136, 153],
    lightsteelblue: [176, 196, 222],
    lightyellow: [255, 255, 224],
    lime: [0, 255, 0],
    limegreen: [50, 205, 50],
    linen: [250, 240, 230],
    magenta: [255, 0, 255],
    maroon: [128, 0, 0],
    mediumaquamarine: [102, 205, 170],
    mediumblue: [0, 0, 205],
    mediumorchid: [186, 85, 211],
    mediumpurple: [147, 112, 219],
    mediumseagreen: [60, 179, 113],
    mediumslateblue: [123, 104, 238],
    mediumspringgreen: [0, 250, 154],
    mediumturquoise: [72, 209, 204],
    mediumvioletred: [199, 21, 133],
    midnightblue: [25, 25, 112],
    mintcream: [245, 255, 250],
    mistyrose: [255, 228, 225],
    moccasin: [255, 228, 181],
    navajowhite: [255, 222, 173],
    navy: [0, 0, 128],
    oldlace: [253, 245, 230],
    olive: [128, 128, 0],
    olivedrab: [107, 142, 35],
    orange: [255, 165, 0],
    orangered: [255, 69, 0],
    orchid: [218, 112, 214],
    palegoldenrod: [238, 232, 170],
    palegreen: [152, 251, 152],
    paleturquoise: [175, 238, 238],
    palevioletred: [219, 112, 147],
    papayawhip: [255, 239, 213],
    peachpuff: [255, 218, 185],
    peru: [205, 133, 63],
    pink: [255, 192, 203],
    plum: [221, 160, 221],
    powderblue: [176, 224, 230],
    purple: [128, 0, 128],
    rebeccapurple: [102, 51, 153],
    red: [255, 0, 0],
    rosybrown: [188, 143, 143],
    royalblue: [65, 105, 225],
    saddlebrown: [139, 69, 19],
    salmon: [250, 128, 114],
    sandybrown: [244, 164, 96],
    seagreen: [46, 139, 87],
    seashell: [255, 245, 238],
    sienna: [160, 82, 45],
    silver: [192, 192, 192],
    skyblue: [135, 206, 235],
    slateblue: [106, 90, 205],
    slategray: [112, 128, 144],
    slategrey: [112, 128, 144],
    snow: [255, 250, 250],
    springgreen: [0, 255, 127],
    steelblue: [70, 130, 180],
    tan: [210, 180, 140],
    teal: [0, 128, 128],
    thistle: [216, 191, 216],
    tomato: [255, 99, 71],
    turquoise: [64, 224, 208],
    violet: [238, 130, 238],
    wheat: [245, 222, 179],
    white: [255, 255, 255],
    whitesmoke: [245, 245, 245],
    yellow: [255, 255, 0],
    yellowgreen: [154, 205, 50]
  };
});
var $M = y((Jfe, TM) => {
  TM.exports = function (e) {
    return !e || typeof e == "string" ? !1 : e instanceof Array || Array.isArray(e) || e.length >= 0 && (e.splice instanceof Function || Object.getOwnPropertyDescriptor(e, e.length - 1) && e.constructor.name !== "String");
  };
});
var MM = y((Yfe, RM) => {
  "use strict";

  var rY = $M(),
    nY = Array.prototype.concat,
    iY = Array.prototype.slice,
    kM = RM.exports = function (e) {
      for (var t = [], n = 0, i = e.length; n < i; n++) {
        var o = e[n];
        rY(o) ? t = nY.call(t, iY.call(o)) : t.push(o);
      }
      return t;
    };
  kM.wrap = function (r) {
    return function () {
      return r(kM(arguments));
    };
  };
});
var BM = y((Qfe, FM) => {
  var Yd = LM(),
    Qd = MM(),
    OM = Object.hasOwnProperty,
    NM = {};
  for (vg in Yd) OM.call(Yd, vg) && (NM[Yd[vg]] = vg);
  var vg,
    Xr = FM.exports = {
      to: {},
      get: {}
    };
  Xr.get = function (r) {
    var e = r.substring(0, 3).toLowerCase(),
      t,
      n;
    switch (e) {
      case "hsl":
        t = Xr.get.hsl(r), n = "hsl";
        break;
      case "hwb":
        t = Xr.get.hwb(r), n = "hwb";
        break;
      default:
        t = Xr.get.rgb(r), n = "rgb";
        break;
    }
    return t ? {
      model: n,
      value: t
    } : null;
  };
  Xr.get.rgb = function (r) {
    if (!r) return null;
    var e = /^#([a-f0-9]{3,4})$/i,
      t = /^#([a-f0-9]{6})([a-f0-9]{2})?$/i,
      n = /^rgba?\(\s*([+-]?\d+)(?=[\s,])\s*(?:,\s*)?([+-]?\d+)(?=[\s,])\s*(?:,\s*)?([+-]?\d+)\s*(?:[,|\/]\s*([+-]?[\d\.]+)(%?)\s*)?\)$/,
      i = /^rgba?\(\s*([+-]?[\d\.]+)\%\s*,?\s*([+-]?[\d\.]+)\%\s*,?\s*([+-]?[\d\.]+)\%\s*(?:[,|\/]\s*([+-]?[\d\.]+)(%?)\s*)?\)$/,
      o = /^(\w+)$/,
      s = [0, 0, 0, 1],
      a,
      c,
      u;
    if (a = r.match(t)) {
      for (u = a[2], a = a[1], c = 0; c < 3; c++) {
        var l = c * 2;
        s[c] = parseInt(a.slice(l, l + 2), 16);
      }
      u && (s[3] = parseInt(u, 16) / 255);
    } else if (a = r.match(e)) {
      for (a = a[1], u = a[3], c = 0; c < 3; c++) s[c] = parseInt(a[c] + a[c], 16);
      u && (s[3] = parseInt(u + u, 16) / 255);
    } else if (a = r.match(n)) {
      for (c = 0; c < 3; c++) s[c] = parseInt(a[c + 1], 0);
      a[4] && (a[5] ? s[3] = parseFloat(a[4]) * .01 : s[3] = parseFloat(a[4]));
    } else if (a = r.match(i)) {
      for (c = 0; c < 3; c++) s[c] = Math.round(parseFloat(a[c + 1]) * 2.55);
      a[4] && (a[5] ? s[3] = parseFloat(a[4]) * .01 : s[3] = parseFloat(a[4]));
    } else return (a = r.match(o)) ? a[1] === "transparent" ? [0, 0, 0, 0] : OM.call(Yd, a[1]) ? (s = Yd[a[1]], s[3] = 1, s) : null : null;
    for (c = 0; c < 3; c++) s[c] = ps(s[c], 0, 255);
    return s[3] = ps(s[3], 0, 1), s;
  };
  Xr.get.hsl = function (r) {
    if (!r) return null;
    var e = /^hsla?\(\s*([+-]?(?:\d{0,3}\.)?\d+)(?:deg)?\s*,?\s*([+-]?[\d\.]+)%\s*,?\s*([+-]?[\d\.]+)%\s*(?:[,|\/]\s*([+-]?(?=\.\d|\d)(?:0|[1-9]\d*)?(?:\.\d*)?(?:[eE][+-]?\d+)?)\s*)?\)$/,
      t = r.match(e);
    if (t) {
      var n = parseFloat(t[4]),
        i = (parseFloat(t[1]) % 360 + 360) % 360,
        o = ps(parseFloat(t[2]), 0, 100),
        s = ps(parseFloat(t[3]), 0, 100),
        a = ps(isNaN(n) ? 1 : n, 0, 1);
      return [i, o, s, a];
    }
    return null;
  };
  Xr.get.hwb = function (r) {
    if (!r) return null;
    var e = /^hwb\(\s*([+-]?\d{0,3}(?:\.\d+)?)(?:deg)?\s*,\s*([+-]?[\d\.]+)%\s*,\s*([+-]?[\d\.]+)%\s*(?:,\s*([+-]?(?=\.\d|\d)(?:0|[1-9]\d*)?(?:\.\d*)?(?:[eE][+-]?\d+)?)\s*)?\)$/,
      t = r.match(e);
    if (t) {
      var n = parseFloat(t[4]),
        i = (parseFloat(t[1]) % 360 + 360) % 360,
        o = ps(parseFloat(t[2]), 0, 100),
        s = ps(parseFloat(t[3]), 0, 100),
        a = ps(isNaN(n) ? 1 : n, 0, 1);
      return [i, o, s, a];
    }
    return null;
  };
  Xr.to.hex = function () {
    var r = Qd(arguments);
    return "#" + Ig(r[0]) + Ig(r[1]) + Ig(r[2]) + (r[3] < 1 ? Ig(Math.round(r[3] * 255)) : "");
  };
  Xr.to.rgb = function () {
    var r = Qd(arguments);
    return r.length < 4 || r[3] === 1 ? "rgb(" + Math.round(r[0]) + ", " + Math.round(r[1]) + ", " + Math.round(r[2]) + ")" : "rgba(" + Math.round(r[0]) + ", " + Math.round(r[1]) + ", " + Math.round(r[2]) + ", " + r[3] + ")";
  };
  Xr.to.rgb.percent = function () {
    var r = Qd(arguments),
      e = Math.round(r[0] / 255 * 100),
      t = Math.round(r[1] / 255 * 100),
      n = Math.round(r[2] / 255 * 100);
    return r.length < 4 || r[3] === 1 ? "rgb(" + e + "%, " + t + "%, " + n + "%)" : "rgba(" + e + "%, " + t + "%, " + n + "%, " + r[3] + ")";
  };
  Xr.to.hsl = function () {
    var r = Qd(arguments);
    return r.length < 4 || r[3] === 1 ? "hsl(" + r[0] + ", " + r[1] + "%, " + r[2] + "%)" : "hsla(" + r[0] + ", " + r[1] + "%, " + r[2] + "%, " + r[3] + ")";
  };
  Xr.to.hwb = function () {
    var r = Qd(arguments),
      e = "";
    return r.length >= 4 && r[3] !== 1 && (e = ", " + r[3]), "hwb(" + r[0] + ", " + r[1] + "%, " + r[2] + "%" + e + ")";
  };
  Xr.to.keyword = function (r) {
    return NM[r.slice(0, 3)];
  };
  function ps(r, e, t) {
    return Math.min(Math.max(e, r), t);
  }
  function Ig(r) {
    var e = Math.round(r).toString(16).toUpperCase();
    return e.length < 2 ? "0" + e : e;
  }
});