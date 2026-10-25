var Ji = g((wT, Su) => {
    "use strict";

    var vy = I("events"),
      by = I("https"),
      wy = I("http"),
      hu = I("net"),
      Sy = I("tls"),
      {
        randomBytes: Ty,
        createHash: Ey
      } = I("crypto"),
      {
        Duplex: vT,
        Readable: bT
      } = I("stream"),
      {
        URL: Hi
      } = I("url"),
      Qe = zt(),
      xy = qi(),
      Ay = Wi(),
      {
        BINARY_TYPES: du,
        EMPTY_BUFFER: hr,
        GUID: Cy,
        kForOnEventAttribute: Ki,
        kListener: Iy,
        kStatusCode: Oy,
        kWebSocket: Q,
        NOOP: gu
      } = Je(),
      {
        EventTarget: {
          addEventListener: Ny,
          removeEventListener: Py
        }
      } = lu(),
      {
        format: Ry,
        parse: My
      } = $i(),
      {
        toBuffer: Dy
      } = Ht(),
      ky = 30 * 1e3,
      mu = Symbol("kAborted"),
      Yi = [8, 13],
      He = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"],
      By = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/,
      j = class t extends vy {
        constructor(e, n, r) {
          super(), this._binaryType = du[0], this._closeCode = 1006, this._closeFrameReceived = !1, this._closeFrameSent = !1, this._closeMessage = hr, this._closeTimer = null, this._extensions = {}, this._paused = !1, this._protocol = "", this._readyState = t.CONNECTING, this._receiver = null, this._sender = null, this._socket = null, e !== null ? (this._bufferedAmount = 0, this._isServer = !1, this._redirects = 0, n === void 0 ? n = [] : Array.isArray(n) || (typeof n == "object" && n !== null ? (r = n, n = []) : n = [n]), yu(this, e, n, r)) : (this._autoPong = r.autoPong, this._isServer = !0);
        }
        get binaryType() {
          return this._binaryType;
        }
        set binaryType(e) {
          du.includes(e) && (this._binaryType = e, this._receiver && (this._receiver._binaryType = e));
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
        setSocket(e, n, r) {
          let i = new xy({
            allowSynchronousEvents: r.allowSynchronousEvents,
            binaryType: this.binaryType,
            extensions: this._extensions,
            isServer: this._isServer,
            maxPayload: r.maxPayload,
            skipUTF8Validation: r.skipUTF8Validation
          });
          this._sender = new Ay(e, this._extensions, r.generateMask), this._receiver = i, this._socket = e, i[Q] = this, e[Q] = this, i.on("conclude", Fy), i.on("drain", Uy), i.on("error", qy), i.on("message", Gy), i.on("ping", Wy), i.on("pong", Vy), e.setTimeout && e.setTimeout(0), e.setNoDelay && e.setNoDelay(), n.length > 0 && e.unshift(n), e.on("close", vu), e.on("data", mr), e.on("end", bu), e.on("error", wu), this._readyState = t.OPEN, this.emit("open");
        }
        emitClose() {
          if (!this._socket) {
            this._readyState = t.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
            return;
          }
          this._extensions[Qe.extensionName] && this._extensions[Qe.extensionName].cleanup(), this._receiver.removeAllListeners(), this._readyState = t.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
        }
        close(e, n) {
          if (this.readyState !== t.CLOSED) {
            if (this.readyState === t.CONNECTING) {
              ae(this, this._req, "WebSocket was closed before the connection was established");
              return;
            }
            if (this.readyState === t.CLOSING) {
              this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end();
              return;
            }
            this._readyState = t.CLOSING, this._sender.close(e, n, !this._isServer, r => {
              r || (this._closeFrameSent = !0, (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end());
            }), this._closeTimer = setTimeout(this._socket.destroy.bind(this._socket), ky);
          }
        }
        pause() {
          this.readyState === t.CONNECTING || this.readyState === t.CLOSED || (this._paused = !0, this._socket.pause());
        }
        ping(e, n, r) {
          if (this.readyState === t.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          if (typeof e == "function" ? (r = e, e = n = void 0) : typeof n == "function" && (r = n, n = void 0), typeof e == "number" && (e = e.toString()), this.readyState !== t.OPEN) {
            zi(this, e, r);
            return;
          }
          n === void 0 && (n = !this._isServer), this._sender.ping(e || hr, n, r);
        }
        pong(e, n, r) {
          if (this.readyState === t.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          if (typeof e == "function" ? (r = e, e = n = void 0) : typeof n == "function" && (r = n, n = void 0), typeof e == "number" && (e = e.toString()), this.readyState !== t.OPEN) {
            zi(this, e, r);
            return;
          }
          n === void 0 && (n = !this._isServer), this._sender.pong(e || hr, n, r);
        }
        resume() {
          this.readyState === t.CONNECTING || this.readyState === t.CLOSED || (this._paused = !1, this._receiver._writableState.needDrain || this._socket.resume());
        }
        send(e, n, r) {
          if (this.readyState === t.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          if (typeof n == "function" && (r = n, n = {}), typeof e == "number" && (e = e.toString()), this.readyState !== t.OPEN) {
            zi(this, e, r);
            return;
          }
          let i = {
            binary: typeof e != "string",
            mask: !this._isServer,
            compress: !0,
            fin: !0,
            ...n
          };
          this._extensions[Qe.extensionName] || (i.compress = !1), this._sender.send(e || hr, i, r);
        }
        terminate() {
          if (this.readyState !== t.CLOSED) {
            if (this.readyState === t.CONNECTING) {
              ae(this, this._req, "WebSocket was closed before the connection was established");
              return;
            }
            this._socket && (this._readyState = t.CLOSING, this._socket.destroy());
          }
        }
      };
    Object.defineProperty(j, "CONNECTING", {
      enumerable: !0,
      value: He.indexOf("CONNECTING")
    });
    Object.defineProperty(j.prototype, "CONNECTING", {
      enumerable: !0,
      value: He.indexOf("CONNECTING")
    });
    Object.defineProperty(j, "OPEN", {
      enumerable: !0,
      value: He.indexOf("OPEN")
    });
    Object.defineProperty(j.prototype, "OPEN", {
      enumerable: !0,
      value: He.indexOf("OPEN")
    });
    Object.defineProperty(j, "CLOSING", {
      enumerable: !0,
      value: He.indexOf("CLOSING")
    });
    Object.defineProperty(j.prototype, "CLOSING", {
      enumerable: !0,
      value: He.indexOf("CLOSING")
    });
    Object.defineProperty(j, "CLOSED", {
      enumerable: !0,
      value: He.indexOf("CLOSED")
    });
    Object.defineProperty(j.prototype, "CLOSED", {
      enumerable: !0,
      value: He.indexOf("CLOSED")
    });
    ["binaryType", "bufferedAmount", "extensions", "isPaused", "protocol", "readyState", "url"].forEach(t => {
      Object.defineProperty(j.prototype, t, {
        enumerable: !0
      });
    });
    ["open", "error", "close", "message"].forEach(t => {
      Object.defineProperty(j.prototype, `on${t}`, {
        enumerable: !0,
        get() {
          for (let e of this.listeners(t)) if (e[Ki]) return e[Iy];
          return null;
        },
        set(e) {
          for (let n of this.listeners(t)) if (n[Ki]) {
            this.removeListener(t, n);
            break;
          }
          typeof e == "function" && this.addEventListener(t, e, {
            [Ki]: !0
          });
        }
      });
    });
    j.prototype.addEventListener = Ny;
    j.prototype.removeEventListener = Py;
    Su.exports = j;
    function yu(t, e, n, r) {
      let i = {
        allowSynchronousEvents: !0,
        autoPong: !0,
        protocolVersion: Yi[1],
        maxPayload: 104857600,
        skipUTF8Validation: !1,
        perMessageDeflate: !0,
        followRedirects: !1,
        maxRedirects: 10,
        ...r,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (t._autoPong = i.autoPong, !Yi.includes(i.protocolVersion)) throw new RangeError(`Unsupported protocol version: ${i.protocolVersion} (supported versions: ${Yi.join(", ")})`);
      let o;
      if (e instanceof Hi) o = e;else try {
        o = new Hi(e);
      } catch {
        throw new SyntaxError(`Invalid URL: ${e}`);
      }
      o.protocol === "http:" ? o.protocol = "ws:" : o.protocol === "https:" && (o.protocol = "wss:"), t._url = o.href;
      let s = o.protocol === "wss:",
        u = o.protocol === "ws+unix:",
        c;
      if (o.protocol !== "ws:" && !s && !u ? c = `The URL's protocol must be one of "ws:", "wss:", "http:", "https", or "ws+unix:"` : u && !o.pathname ? c = "The URL's pathname is empty" : o.hash && (c = "The URL contains a fragment identifier"), c) {
        let w = new SyntaxError(c);
        if (t._redirects === 0) throw w;
        gr(t, w);
        return;
      }
      let a = s ? 443 : 80,
        l = Ty(16).toString("base64"),
        p = s ? by.request : wy.request,
        m = new Set(),
        b;
      if (i.createConnection = i.createConnection || (s ? jy : Ly), i.defaultPort = i.defaultPort || a, i.port = o.port || a, i.host = o.hostname.startsWith("[") ? o.hostname.slice(1, -1) : o.hostname, i.headers = {
        ...i.headers,
        "Sec-WebSocket-Version": i.protocolVersion,
        "Sec-WebSocket-Key": l,
        Connection: "Upgrade",
        Upgrade: "websocket"
      }, i.path = o.pathname + o.search, i.timeout = i.handshakeTimeout, i.perMessageDeflate && (b = new Qe(i.perMessageDeflate !== !0 ? i.perMessageDeflate : {}, !1, i.maxPayload), i.headers["Sec-WebSocket-Extensions"] = Ry({
        [Qe.extensionName]: b.offer()
      })), n.length) {
        for (let w of n) {
          if (typeof w != "string" || !By.test(w) || m.has(w)) throw new SyntaxError("An invalid or duplicated subprotocol was specified");
          m.add(w);
        }
        i.headers["Sec-WebSocket-Protocol"] = n.join(",");
      }
      if (i.origin && (i.protocolVersion < 13 ? i.headers["Sec-WebSocket-Origin"] = i.origin : i.headers.Origin = i.origin), (o.username || o.password) && (i.auth = `${o.username}:${o.password}`), u) {
        let w = i.path.split(":");
        i.socketPath = w[0], i.path = w[1];
      }
      let T;
      if (i.followRedirects) {
        if (t._redirects === 0) {
          t._originalIpc = u, t._originalSecure = s, t._originalHostOrSocketPath = u ? i.socketPath : o.host;
          let w = r && r.headers;
          if (r = {
            ...r,
            headers: {}
          }, w) for (let [R, K] of Object.entries(w)) r.headers[R.toLowerCase()] = K;
        } else if (t.listenerCount("redirect") === 0) {
          let w = u ? t._originalIpc ? i.socketPath === t._originalHostOrSocketPath : !1 : t._originalIpc ? !1 : o.host === t._originalHostOrSocketPath;
          (!w || t._originalSecure && !s) && (delete i.headers.authorization, delete i.headers.cookie, w || delete i.headers.host, i.auth = void 0);
        }
        i.auth && !r.headers.authorization && (r.headers.authorization = "Basic " + Buffer.from(i.auth).toString("base64")), T = t._req = p(i), t._redirects && t.emit("redirect", t.url, T);
      } else T = t._req = p(i);
      i.timeout && T.on("timeout", () => {
        ae(t, T, "Opening handshake has timed out");
      }), T.on("error", w => {
        T === null || T[mu] || (T = t._req = null, gr(t, w));
      }), T.on("response", w => {
        let R = w.headers.location,
          K = w.statusCode;
        if (R && i.followRedirects && K >= 300 && K < 400) {
          if (++t._redirects > i.maxRedirects) {
            ae(t, T, "Maximum redirects exceeded");
            return;
          }
          T.abort();
          let ue;
          try {
            ue = new Hi(R, e);
          } catch {
            let ge = new SyntaxError(`Invalid URL: ${R}`);
            gr(t, ge);
            return;
          }
          yu(t, ue, n, r);
        } else t.emit("unexpected-response", T, w) || ae(t, T, `Unexpected server response: ${w.statusCode}`);
      }), T.on("upgrade", (w, R, K) => {
        if (t.emit("upgrade", w), t.readyState !== j.CONNECTING) return;
        T = t._req = null;
        let ue = w.headers.upgrade;
        if (ue === void 0 || ue.toLowerCase() !== "websocket") {
          ae(t, R, "Invalid Upgrade header");
          return;
        }
        let pt = Ey("sha1").update(l + Cy).digest("base64");
        if (w.headers["sec-websocket-accept"] !== pt) {
          ae(t, R, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        let ge = w.headers["sec-websocket-protocol"],
          be;
        if (ge !== void 0 ? m.size ? m.has(ge) || (be = "Server sent an invalid subprotocol") : be = "Server sent a subprotocol but none was requested" : m.size && (be = "Server sent no subprotocol"), be) {
          ae(t, R, be);
          return;
        }
        ge && (t._protocol = ge);
        let Ze = w.headers["sec-websocket-extensions"];
        if (Ze !== void 0) {
          if (!b) {
            ae(t, R, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
            return;
          }
          let Ke;
          try {
            Ke = My(Ze);
          } catch {
            ae(t, R, "Invalid Sec-WebSocket-Extensions header");
            return;
          }
          let vn = Object.keys(Ke);
          if (vn.length !== 1 || vn[0] !== Qe.extensionName) {
            ae(t, R, "Server indicated an extension that was not requested");
            return;
          }
          try {
            b.accept(Ke[Qe.extensionName]);
          } catch {
            ae(t, R, "Invalid Sec-WebSocket-Extensions header");
            return;
          }
          t._extensions[Qe.extensionName] = b;
        }
        t.setSocket(R, K, {
          allowSynchronousEvents: i.allowSynchronousEvents,
          generateMask: i.generateMask,
          maxPayload: i.maxPayload,
          skipUTF8Validation: i.skipUTF8Validation
        });
      }), i.finishRequest ? i.finishRequest(T, t) : T.end();
    }
    function gr(t, e) {
      t._readyState = j.CLOSING, t.emit("error", e), t.emitClose();
    }
    function Ly(t) {
      return t.path = t.socketPath, hu.connect(t);
    }
    function jy(t) {
      return t.path = void 0, !t.servername && t.servername !== "" && (t.servername = hu.isIP(t.host) ? "" : t.host), Sy.connect(t);
    }
    function ae(t, e, n) {
      t._readyState = j.CLOSING;
      let r = new Error(n);
      Error.captureStackTrace(r, ae), e.setHeader ? (e[mu] = !0, e.abort(), e.socket && !e.socket.destroyed && e.socket.destroy(), process.nextTick(gr, t, r)) : (e.destroy(r), e.once("error", t.emit.bind(t, "error")), e.once("close", t.emitClose.bind(t)));
    }
    function zi(t, e, n) {
      if (e) {
        let r = Dy(e).length;
        t._socket ? t._sender._bufferedBytes += r : t._bufferedAmount += r;
      }
      if (n) {
        let r = new Error(`WebSocket is not open: readyState ${t.readyState} (${He[t.readyState]})`);
        process.nextTick(n, r);
      }
    }
    function Fy(t, e) {
      let n = this[Q];
      n._closeFrameReceived = !0, n._closeMessage = e, n._closeCode = t, n._socket[Q] !== void 0 && (n._socket.removeListener("data", mr), process.nextTick(_u, n._socket), t === 1005 ? n.close() : n.close(t, e));
    }
    function Uy() {
      let t = this[Q];
      t.isPaused || t._socket.resume();
    }
    function qy(t) {
      let e = this[Q];
      e._socket[Q] !== void 0 && (e._socket.removeListener("data", mr), process.nextTick(_u, e._socket), e.close(t[Oy])), e.emit("error", t);
    }
    function pu() {
      this[Q].emitClose();
    }
    function Gy(t, e) {
      this[Q].emit("message", t, e);
    }
    function Wy(t) {
      let e = this[Q];
      e._autoPong && e.pong(t, !this._isServer, gu), e.emit("ping", t);
    }
    function Vy(t) {
      this[Q].emit("pong", t);
    }
    function _u(t) {
      t.resume();
    }
    function vu() {
      let t = this[Q];
      this.removeListener("close", vu), this.removeListener("data", mr), this.removeListener("end", bu), t._readyState = j.CLOSING;
      let e;
      !this._readableState.endEmitted && !t._closeFrameReceived && !t._receiver._writableState.errorEmitted && (e = t._socket.read()) !== null && t._receiver.write(e), t._receiver.end(), this[Q] = void 0, clearTimeout(t._closeTimer), t._receiver._writableState.finished || t._receiver._writableState.errorEmitted ? t.emitClose() : (t._receiver.on("error", pu), t._receiver.on("finish", pu));
    }
    function mr(t) {
      this[Q]._receiver.write(t) || this.pause();
    }
    function bu() {
      let t = this[Q];
      t._readyState = j.CLOSING, t._receiver.end(), this.end();
    }
    function wu() {
      let t = this[Q];
      this.removeListener("error", wu), this.on("error", gu), t && (t._readyState = j.CLOSING, this.destroy());
    }
  });
  var Eu = g((ST, Tu) => {
    "use strict";

    var {
      tokenChars: $y
    } = Jt();
    function Hy(t) {
      let e = new Set(),
        n = -1,
        r = -1,
        i = 0;
      for (i; i < t.length; i++) {
        let s = t.charCodeAt(i);
        if (r === -1 && $y[s] === 1) n === -1 && (n = i);else if (i !== 0 && (s === 32 || s === 9)) r === -1 && n !== -1 && (r = i);else if (s === 44) {
          if (n === -1) throw new SyntaxError(`Unexpected character at index ${i}`);
          r === -1 && (r = i);
          let u = t.slice(n, r);
          if (e.has(u)) throw new SyntaxError(`The "${u}" subprotocol is duplicated`);
          e.add(u), n = r = -1;
        } else throw new SyntaxError(`Unexpected character at index ${i}`);
      }
      if (n === -1 || r !== -1) throw new SyntaxError("Unexpected end of input");
      let o = t.slice(n, i);
      if (e.has(o)) throw new SyntaxError(`The "${o}" subprotocol is duplicated`);
      return e.add(o), e;
    }
    Tu.exports = {
      parse: Hy
    };
  });
  var Pu = g((ET, Nu) => {
    "use strict";

    var Ky = I("events"),
      yr = I("http"),
      {
        Duplex: TT
      } = I("stream"),
      {
        createHash: Yy
      } = I("crypto"),
      xu = $i(),
      st = zt(),
      zy = Eu(),
      Jy = Ji(),
      {
        GUID: Xy,
        kWebSocket: Qy
      } = Je(),
      Zy = /^[+/0-9A-Za-z]{22}==$/,
      Au = 0,
      Cu = 1,
      Ou = 2,
      Xi = class extends Ky {
        constructor(e, n) {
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
            WebSocket: Jy,
            ...e
          }, e.port == null && !e.server && !e.noServer || e.port != null && (e.server || e.noServer) || e.server && e.noServer) throw new TypeError('One and only one of the "port", "server", or "noServer" options must be specified');
          if (e.port != null ? (this._server = yr.createServer((r, i) => {
            let o = yr.STATUS_CODES[426];
            i.writeHead(426, {
              "Content-Length": o.length,
              "Content-Type": "text/plain"
            }), i.end(o);
          }), this._server.listen(e.port, e.host, e.backlog, n)) : e.server && (this._server = e.server), this._server) {
            let r = this.emit.bind(this, "connection");
            this._removeListeners = e_(this._server, {
              listening: this.emit.bind(this, "listening"),
              error: this.emit.bind(this, "error"),
              upgrade: (i, o, s) => {
                this.handleUpgrade(i, o, s, r);
              }
            });
          }
          e.perMessageDeflate === !0 && (e.perMessageDeflate = {}), e.clientTracking && (this.clients = new Set(), this._shouldEmitClose = !1), this.options = e, this._state = Au;
        }
        address() {
          if (this.options.noServer) throw new Error('The server is operating in "noServer" mode');
          return this._server ? this._server.address() : null;
        }
        close(e) {
          if (this._state === Ou) {
            e && this.once("close", () => {
              e(new Error("The server is not running"));
            }), process.nextTick(en, this);
            return;
          }
          if (e && this.once("close", e), this._state !== Cu) if (this._state = Cu, this.options.noServer || this.options.server) this._server && (this._removeListeners(), this._removeListeners = this._server = null), this.clients ? this.clients.size ? this._shouldEmitClose = !0 : process.nextTick(en, this) : process.nextTick(en, this);else {
            let n = this._server;
            this._removeListeners(), this._removeListeners = this._server = null, n.close(() => {
              en(this);
            });
          }
        }
        shouldHandle(e) {
          if (this.options.path) {
            let n = e.url.indexOf("?");
            if ((n !== -1 ? e.url.slice(0, n) : e.url) !== this.options.path) return !1;
          }
          return !0;
        }
        handleUpgrade(e, n, r, i) {
          n.on("error", Iu);
          let o = e.headers["sec-websocket-key"],
            s = e.headers.upgrade,
            u = +e.headers["sec-websocket-version"];
          if (e.method !== "GET") {
            at(this, e, n, 405, "Invalid HTTP method");
            return;
          }
          if (s === void 0 || s.toLowerCase() !== "websocket") {
            at(this, e, n, 400, "Invalid Upgrade header");
            return;
          }
          if (o === void 0 || !Zy.test(o)) {
            at(this, e, n, 400, "Missing or invalid Sec-WebSocket-Key header");
            return;
          }
          if (u !== 8 && u !== 13) {
            at(this, e, n, 400, "Missing or invalid Sec-WebSocket-Version header");
            return;
          }
          if (!this.shouldHandle(e)) {
            tn(n, 400);
            return;
          }
          let c = e.headers["sec-websocket-protocol"],
            a = new Set();
          if (c !== void 0) try {
            a = zy.parse(c);
          } catch {
            at(this, e, n, 400, "Invalid Sec-WebSocket-Protocol header");
            return;
          }
          let l = e.headers["sec-websocket-extensions"],
            p = {};
          if (this.options.perMessageDeflate && l !== void 0) {
            let m = new st(this.options.perMessageDeflate, !0, this.options.maxPayload);
            try {
              let b = xu.parse(l);
              b[st.extensionName] && (m.accept(b[st.extensionName]), p[st.extensionName] = m);
            } catch {
              at(this, e, n, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
              return;
            }
          }
          if (this.options.verifyClient) {
            let m = {
              origin: e.headers[`${u === 8 ? "sec-websocket-origin" : "origin"}`],
              secure: !!(e.socket.authorized || e.socket.encrypted),
              req: e
            };
            if (this.options.verifyClient.length === 2) {
              this.options.verifyClient(m, (b, T, w, R) => {
                if (!b) return tn(n, T || 401, w, R);
                this.completeUpgrade(p, o, a, e, n, r, i);
              });
              return;
            }
            if (!this.options.verifyClient(m)) return tn(n, 401);
          }
          this.completeUpgrade(p, o, a, e, n, r, i);
        }
        completeUpgrade(e, n, r, i, o, s, u) {
          if (!o.readable || !o.writable) return o.destroy();
          if (o[Qy]) throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
          if (this._state > Au) return tn(o, 503);
          let a = ["HTTP/1.1 101 Switching Protocols", "Upgrade: websocket", "Connection: Upgrade", `Sec-WebSocket-Accept: ${Yy("sha1").update(n + Xy).digest("base64")}`],
            l = new this.options.WebSocket(null, void 0, this.options);
          if (r.size) {
            let p = this.options.handleProtocols ? this.options.handleProtocols(r, i) : r.values().next().value;
            p && (a.push(`Sec-WebSocket-Protocol: ${p}`), l._protocol = p);
          }
          if (e[st.extensionName]) {
            let p = e[st.extensionName].params,
              m = xu.format({
                [st.extensionName]: [p]
              });
            a.push(`Sec-WebSocket-Extensions: ${m}`), l._extensions = e;
          }
          this.emit("headers", a, i), o.write(a.concat(`\r
`).join(`\r
`)), o.removeListener("error", Iu), l.setSocket(o, s, {
            allowSynchronousEvents: this.options.allowSynchronousEvents,
            maxPayload: this.options.maxPayload,
            skipUTF8Validation: this.options.skipUTF8Validation
          }), this.clients && (this.clients.add(l), l.on("close", () => {
            this.clients.delete(l), this._shouldEmitClose && !this.clients.size && process.nextTick(en, this);
          })), u(l, i);
        }
      };
    Nu.exports = Xi;
    function e_(t, e) {
      for (let n of Object.keys(e)) t.on(n, e[n]);
      return function () {
        for (let r of Object.keys(e)) t.removeListener(r, e[r]);
      };
    }
    function en(t) {
      t._state = Ou, t.emit("close");
    }
    function Iu() {
      this.destroy();
    }
    function tn(t, e, n, r) {
      n = n || yr.STATUS_CODES[e], r = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(n),
        ...r
      }, t.once("finish", t.destroy), t.end(`HTTP/1.1 ${e} ${yr.STATUS_CODES[e]}\r
` + Object.keys(r).map(i => `${i}: ${r[i]}`).join(`\r
`) + `\r
\r
` + n);
    }
    function at(t, e, n, r, i) {
      if (t.listenerCount("wsClientError")) {
        let o = new Error(i);
        Error.captureStackTrace(o, at), t.emit("wsClientError", o, n, e);
      } else tn(n, r, i);
    }
  });
  var Pc = g((XT, Nc) => {
    Nc.exports = Oc;
    Oc.sync = tv;
    var Cc = I("fs");
    function ev(t, e) {
      var n = e.pathExt !== void 0 ? e.pathExt : process.env.PATHEXT;
      if (!n || (n = n.split(";"), n.indexOf("") !== -1)) return !0;
      for (var r = 0; r < n.length; r++) {
        var i = n[r].toLowerCase();
        if (i && t.substr(-i.length).toLowerCase() === i) return !0;
      }
      return !1;
    }
    function Ic(t, e, n) {
      return !t.isSymbolicLink() && !t.isFile() ? !1 : ev(e, n);
    }
    function Oc(t, e, n) {
      Cc.stat(t, function (r, i) {
        n(r, r ? !1 : Ic(i, t, e));
      });
    }
    function tv(t, e) {
      return Ic(Cc.statSync(t), t, e);
    }
  });
  var Bc = g((QT, kc) => {
    kc.exports = Mc;
    Mc.sync = nv;
    var Rc = I("fs");
    function Mc(t, e, n) {
      Rc.stat(t, function (r, i) {
        n(r, r ? !1 : Dc(i, e));
      });
    }
    function nv(t, e) {
      return Dc(Rc.statSync(t), e);
    }
    function Dc(t, e) {
      return t.isFile() && rv(t, e);
    }
    function rv(t, e) {
      var n = t.mode,
        r = t.uid,
        i = t.gid,
        o = e.uid !== void 0 ? e.uid : process.getuid && process.getuid(),
        s = e.gid !== void 0 ? e.gid : process.getgid && process.getgid(),
        u = parseInt("100", 8),
        c = parseInt("010", 8),
        a = parseInt("001", 8),
        l = u | c,
        p = n & a || n & c && i === s || n & u && r === o || n & l && o === 0;
      return p;
    }
  });
  var jc = g((eE, Lc) => {
    var ZT = I("fs"),
      Cr;
    process.platform === "win32" || global.TESTING_WINDOWS ? Cr = Pc() : Cr = Bc();
    Lc.exports = uo;
    uo.sync = iv;
    function uo(t, e, n) {
      if (typeof e == "function" && (n = e, e = {}), !n) {
        if (typeof Promise != "function") throw new TypeError("callback not provided");
        return new Promise(function (r, i) {
          uo(t, e || {}, function (o, s) {
            o ? i(o) : r(s);
          });
        });
      }
      Cr(t, e || {}, function (r, i) {
        r && (r.code === "EACCES" || e && e.ignoreErrors) && (r = null, i = !1), n(r, i);
      });
    }
    function iv(t, e) {
      try {
        return Cr.sync(t, e || {});
      } catch (n) {
        if (e && e.ignoreErrors || n.code === "EACCES") return !1;
        throw n;
      }
    }
  });
  var $c = g((tE, Vc) => {
    var Rt = process.platform === "win32" || process.env.OSTYPE === "cygwin" || process.env.OSTYPE === "msys",
      Fc = I("path"),
      ov = Rt ? ";" : ":",
      Uc = jc(),
      qc = t => Object.assign(new Error(`not found: ${t}`), {
        code: "ENOENT"
      }),
      Gc = (t, e) => {
        let n = e.colon || ov,
          r = t.match(/\//) || Rt && t.match(/\\/) ? [""] : [...(Rt ? [process.cwd()] : []), ...(e.path || process.env.PATH || "").split(n)],
          i = Rt ? e.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "",
          o = Rt ? i.split(n) : [""];
        return Rt && t.indexOf(".") !== -1 && o[0] !== "" && o.unshift(""), {
          pathEnv: r,
          pathExt: o,
          pathExtExe: i
        };
      },
      Wc = (t, e, n) => {
        typeof e == "function" && (n = e, e = {}), e || (e = {});
        let {
            pathEnv: r,
            pathExt: i,
            pathExtExe: o
          } = Gc(t, e),
          s = [],
          u = a => new Promise((l, p) => {
            if (a === r.length) return e.all && s.length ? l(s) : p(qc(t));
            let m = r[a],
              b = /^".*"$/.test(m) ? m.slice(1, -1) : m,
              T = Fc.join(b, t),
              w = !b && /^\.[\\\/]/.test(t) ? t.slice(0, 2) + T : T;
            l(c(w, a, 0));
          }),
          c = (a, l, p) => new Promise((m, b) => {
            if (p === i.length) return m(u(l + 1));
            let T = i[p];
            Uc(a + T, {
              pathExt: o
            }, (w, R) => {
              if (!w && R) if (e.all) s.push(a + T);else return m(a + T);
              return m(c(a, l, p + 1));
            });
          });
        return n ? u(0).then(a => n(null, a), n) : u(0);
      },
      sv = (t, e) => {
        e = e || {};
        let {
            pathEnv: n,
            pathExt: r,
            pathExtExe: i
          } = Gc(t, e),
          o = [];
        for (let s = 0; s < n.length; s++) {
          let u = n[s],
            c = /^".*"$/.test(u) ? u.slice(1, -1) : u,
            a = Fc.join(c, t),
            l = !c && /^\.[\\\/]/.test(t) ? t.slice(0, 2) + a : a;
          for (let p = 0; p < r.length; p++) {
            let m = l + r[p];
            try {
              if (Uc.sync(m, {
                pathExt: i
              })) if (e.all) o.push(m);else return m;
            } catch {}
          }
        }
        if (e.all && o.length) return o;
        if (e.nothrow) return null;
        throw qc(t);
      };
    Vc.exports = Wc;
    Wc.sync = sv;
  });
  var Kc = g((nE, co) => {
    "use strict";

    var Hc = (t = {}) => {
      let e = t.env || process.env;
      return (t.platform || process.platform) !== "win32" ? "PATH" : Object.keys(e).reverse().find(r => r.toUpperCase() === "PATH") || "Path";
    };
    co.exports = Hc;
    co.exports.default = Hc;
  });
  var Xc = g((rE, Jc) => {
    "use strict";

    var Yc = I("path"),
      av = $c(),
      uv = Kc();
    function zc(t, e) {
      let n = t.options.env || process.env,
        r = process.cwd(),
        i = t.options.cwd != null,
        o = i && process.chdir !== void 0 && !process.chdir.disabled;
      if (o) try {
        process.chdir(t.options.cwd);
      } catch {}
      let s;
      try {
        s = av.sync(t.command, {
          path: n[uv({
            env: n
          })],
          pathExt: e ? Yc.delimiter : void 0
        });
      } catch {} finally {
        o && process.chdir(r);
      }
      return s && (s = Yc.resolve(i ? t.options.cwd : "", s)), s;
    }
    function cv(t) {
      return zc(t) || zc(t, !0);
    }
    Jc.exports = cv;
  });
  var Qc = g((iE, fo) => {
    "use strict";

    var lo = /([()\][%!^"`<>&|;, *?])/g;
    function lv(t) {
      return t = t.replace(lo, "^$1"), t;
    }
    function fv(t, e) {
      return t = `${t}`, t = t.replace(/(\\*)"/g, '$1$1\\"'), t = t.replace(/(\\*)$/, "$1$1"), t = `"${t}"`, t = t.replace(lo, "^$1"), e && (t = t.replace(lo, "^$1")), t;
    }
    fo.exports.command = lv;
    fo.exports.argument = fv;
  });
  var el = g((oE, Zc) => {
    "use strict";

    Zc.exports = /^#!(.*)/;
  });
  var nl = g((sE, tl) => {
    "use strict";

    var dv = el();
    tl.exports = (t = "") => {
      let e = t.match(dv);
      if (!e) return null;
      let [n, r] = e[0].replace(/#! ?/, "").split(" "),
        i = n.split("/").pop();
      return i === "env" ? r : r ? `${i} ${r}` : i;
    };
  });
  var il = g((aE, rl) => {
    "use strict";

    var po = I("fs"),
      pv = nl();
    function hv(t) {
      let n = Buffer.alloc(150),
        r;
      try {
        r = po.openSync(t, "r"), po.readSync(r, n, 0, 150, 0), po.closeSync(r);
      } catch {}
      return pv(n.toString());
    }
    rl.exports = hv;
  });
  var ul = g((uE, al) => {
    "use strict";

    var gv = I("path"),
      ol = Xc(),
      sl = Qc(),
      mv = il(),
      yv = process.platform === "win32",
      _v = /\.(?:com|exe)$/i,
      vv = /node_modules[\\/].bin[\\/][^\\/]+\.cmd$/i;
    function bv(t) {
      t.file = ol(t);
      let e = t.file && mv(t.file);
      return e ? (t.args.unshift(t.file), t.command = e, ol(t)) : t.file;
    }
    function wv(t) {
      if (!yv) return t;
      let e = bv(t),
        n = !_v.test(e);
      if (t.options.forceShell || n) {
        let r = vv.test(e);
        t.command = gv.normalize(t.command), t.command = sl.command(t.command), t.args = t.args.map(o => sl.argument(o, r));
        let i = [t.command].concat(t.args).join(" ");
        t.args = ["/d", "/s", "/c", `"${i}"`], t.command = process.env.comspec || "cmd.exe", t.options.windowsVerbatimArguments = !0;
      }
      return t;
    }
    function Sv(t, e, n) {
      e && !Array.isArray(e) && (n = e, e = null), e = e ? e.slice(0) : [], n = Object.assign({}, n);
      let r = {
        command: t,
        args: e,
        options: n,
        file: void 0,
        original: {
          command: t,
          args: e
        }
      };
      return n.shell ? r : wv(r);
    }
    al.exports = Sv;
  });
  var fl = g((cE, ll) => {
    "use strict";

    var ho = process.platform === "win32";
    function go(t, e) {
      return Object.assign(new Error(`${e} ${t.command} ENOENT`), {
        code: "ENOENT",
        errno: "ENOENT",
        syscall: `${e} ${t.command}`,
        path: t.command,
        spawnargs: t.args
      });
    }
    function Tv(t, e) {
      if (!ho) return;
      let n = t.emit;
      t.emit = function (r, i) {
        if (r === "exit") {
          let o = cl(i, e, "spawn");
          if (o) return n.call(t, "error", o);
        }
        return n.apply(t, arguments);
      };
    }
    function cl(t, e) {
      return ho && t === 1 && !e.file ? go(e.original, "spawn") : null;
    }
    function Ev(t, e) {
      return ho && t === 1 && !e.file ? go(e.original, "spawnSync") : null;
    }
    ll.exports = {
      hookChildProcess: Tv,
      verifyENOENT: cl,
      verifyENOENTSync: Ev,
      notFoundError: go
    };
  });