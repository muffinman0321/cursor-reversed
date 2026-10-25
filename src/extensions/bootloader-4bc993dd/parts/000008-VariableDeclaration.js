var sr = w((vl, us) => {
    "use strict";

    var Ni = E("events"),
      Pi = E("https"),
      Li = E("http"),
      ts = E("net"),
      Di = E("tls"),
      {
        randomBytes: Bi,
        createHash: Hi
      } = E("crypto"),
      {
        Duplex: bl,
        Readable: Sl
      } = E("stream"),
      {
        URL: er
      } = E("url"),
      me = $e(),
      Mi = zt(),
      $i = Yt(),
      {
        BINARY_TYPES: Jn,
        EMPTY_BUFFER: dt,
        GUID: Fi,
        kForOnEventAttribute: tr,
        kListener: Ui,
        kStatusCode: ji,
        kWebSocket: W,
        NOOP: rs
      } = he(),
      {
        EventTarget: {
          addEventListener: qi,
          removeEventListener: Wi
        }
      } = Yn(),
      {
        format: Gi,
        parse: Vi
      } = Jt(),
      {
        toBuffer: Ki
      } = Be(),
      Xi = 30 * 1e3,
      ns = Symbol("kAborted"),
      rr = [8, 13],
      pe = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"],
      zi = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/,
      M = class e extends Ni {
        constructor(t, r, n) {
          super(), this._binaryType = Jn[0], this._closeCode = 1006, this._closeFrameReceived = !1, this._closeFrameSent = !1, this._closeMessage = dt, this._closeTimer = null, this._extensions = {}, this._paused = !1, this._protocol = "", this._readyState = e.CONNECTING, this._receiver = null, this._sender = null, this._socket = null, t !== null ? (this._bufferedAmount = 0, this._isServer = !1, this._redirects = 0, r === void 0 ? r = [] : Array.isArray(r) || (typeof r == "object" && r !== null ? (n = r, r = []) : r = [r]), ss(this, t, r, n)) : (this._autoPong = n.autoPong, this._isServer = !0);
        }
        get binaryType() {
          return this._binaryType;
        }
        set binaryType(t) {
          Jn.includes(t) && (this._binaryType = t, this._receiver && (this._receiver._binaryType = t));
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
        setSocket(t, r, n) {
          let s = new Mi({
            allowSynchronousEvents: n.allowSynchronousEvents,
            binaryType: this.binaryType,
            extensions: this._extensions,
            isServer: this._isServer,
            maxPayload: n.maxPayload,
            skipUTF8Validation: n.skipUTF8Validation
          });
          this._sender = new $i(t, this._extensions, n.generateMask), this._receiver = s, this._socket = t, s[W] = this, t[W] = this, s.on("conclude", Zi), s.on("drain", Ji), s.on("error", ea), s.on("message", ta), s.on("ping", ra), s.on("pong", na), t.setTimeout && t.setTimeout(0), t.setNoDelay && t.setNoDelay(), r.length > 0 && t.unshift(r), t.on("close", is), t.on("data", gt), t.on("end", as), t.on("error", ls), this._readyState = e.OPEN, this.emit("open");
        }
        emitClose() {
          if (!this._socket) {
            this._readyState = e.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
            return;
          }
          this._extensions[me.extensionName] && this._extensions[me.extensionName].cleanup(), this._receiver.removeAllListeners(), this._readyState = e.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
        }
        close(t, r) {
          if (this.readyState !== e.CLOSED) {
            if (this.readyState === e.CONNECTING) {
              Y(this, this._req, "WebSocket was closed before the connection was established");
              return;
            }
            if (this.readyState === e.CLOSING) {
              this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end();
              return;
            }
            this._readyState = e.CLOSING, this._sender.close(t, r, !this._isServer, n => {
              n || (this._closeFrameSent = !0, (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end());
            }), this._closeTimer = setTimeout(this._socket.destroy.bind(this._socket), Xi);
          }
        }
        pause() {
          this.readyState === e.CONNECTING || this.readyState === e.CLOSED || (this._paused = !0, this._socket.pause());
        }
        ping(t, r, n) {
          if (this.readyState === e.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          if (typeof t == "function" ? (n = t, t = r = void 0) : typeof r == "function" && (n = r, r = void 0), typeof t == "number" && (t = t.toString()), this.readyState !== e.OPEN) {
            nr(this, t, n);
            return;
          }
          r === void 0 && (r = !this._isServer), this._sender.ping(t || dt, r, n);
        }
        pong(t, r, n) {
          if (this.readyState === e.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          if (typeof t == "function" ? (n = t, t = r = void 0) : typeof r == "function" && (n = r, r = void 0), typeof t == "number" && (t = t.toString()), this.readyState !== e.OPEN) {
            nr(this, t, n);
            return;
          }
          r === void 0 && (r = !this._isServer), this._sender.pong(t || dt, r, n);
        }
        resume() {
          this.readyState === e.CONNECTING || this.readyState === e.CLOSED || (this._paused = !1, this._receiver._writableState.needDrain || this._socket.resume());
        }
        send(t, r, n) {
          if (this.readyState === e.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          if (typeof r == "function" && (n = r, r = {}), typeof t == "number" && (t = t.toString()), this.readyState !== e.OPEN) {
            nr(this, t, n);
            return;
          }
          let s = {
            binary: typeof t != "string",
            mask: !this._isServer,
            compress: !0,
            fin: !0,
            ...r
          };
          this._extensions[me.extensionName] || (s.compress = !1), this._sender.send(t || dt, s, n);
        }
        terminate() {
          if (this.readyState !== e.CLOSED) {
            if (this.readyState === e.CONNECTING) {
              Y(this, this._req, "WebSocket was closed before the connection was established");
              return;
            }
            this._socket && (this._readyState = e.CLOSING, this._socket.destroy());
          }
        }
      };
    Object.defineProperty(M, "CONNECTING", {
      enumerable: !0,
      value: pe.indexOf("CONNECTING")
    });
    Object.defineProperty(M.prototype, "CONNECTING", {
      enumerable: !0,
      value: pe.indexOf("CONNECTING")
    });
    Object.defineProperty(M, "OPEN", {
      enumerable: !0,
      value: pe.indexOf("OPEN")
    });
    Object.defineProperty(M.prototype, "OPEN", {
      enumerable: !0,
      value: pe.indexOf("OPEN")
    });
    Object.defineProperty(M, "CLOSING", {
      enumerable: !0,
      value: pe.indexOf("CLOSING")
    });
    Object.defineProperty(M.prototype, "CLOSING", {
      enumerable: !0,
      value: pe.indexOf("CLOSING")
    });
    Object.defineProperty(M, "CLOSED", {
      enumerable: !0,
      value: pe.indexOf("CLOSED")
    });
    Object.defineProperty(M.prototype, "CLOSED", {
      enumerable: !0,
      value: pe.indexOf("CLOSED")
    });
    ["binaryType", "bufferedAmount", "extensions", "isPaused", "protocol", "readyState", "url"].forEach(e => {
      Object.defineProperty(M.prototype, e, {
        enumerable: !0
      });
    });
    ["open", "error", "close", "message"].forEach(e => {
      Object.defineProperty(M.prototype, `on${e}`, {
        enumerable: !0,
        get() {
          for (let t of this.listeners(e)) if (t[tr]) return t[Ui];
          return null;
        },
        set(t) {
          for (let r of this.listeners(e)) if (r[tr]) {
            this.removeListener(e, r);
            break;
          }
          typeof t == "function" && this.addEventListener(e, t, {
            [tr]: !0
          });
        }
      });
    });
    M.prototype.addEventListener = qi;
    M.prototype.removeEventListener = Wi;
    us.exports = M;
    function ss(e, t, r, n) {
      let s = {
        allowSynchronousEvents: !0,
        autoPong: !0,
        protocolVersion: rr[1],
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
      if (e._autoPong = s.autoPong, !rr.includes(s.protocolVersion)) throw new RangeError(`Unsupported protocol version: ${s.protocolVersion} (supported versions: ${rr.join(", ")})`);
      let o;
      if (t instanceof er) o = t;else try {
        o = new er(t);
      } catch {
        throw new SyntaxError(`Invalid URL: ${t}`);
      }
      o.protocol === "http:" ? o.protocol = "ws:" : o.protocol === "https:" && (o.protocol = "wss:"), e._url = o.href;
      let i = o.protocol === "wss:",
        a = o.protocol === "ws+unix:",
        l;
      if (o.protocol !== "ws:" && !i && !a ? l = `The URL's protocol must be one of "ws:", "wss:", "http:", "https", or "ws+unix:"` : a && !o.pathname ? l = "The URL's pathname is empty" : o.hash && (l = "The URL contains a fragment identifier"), l) {
        let m = new SyntaxError(l);
        if (e._redirects === 0) throw m;
        ht(e, m);
        return;
      }
      let u = i ? 443 : 80,
        c = Bi(16).toString("base64"),
        g = i ? Pi.request : Li.request,
        p = new Set(),
        b;
      if (s.createConnection = s.createConnection || (i ? Yi : Qi), s.defaultPort = s.defaultPort || u, s.port = o.port || u, s.host = o.hostname.startsWith("[") ? o.hostname.slice(1, -1) : o.hostname, s.headers = {
        ...s.headers,
        "Sec-WebSocket-Version": s.protocolVersion,
        "Sec-WebSocket-Key": c,
        Connection: "Upgrade",
        Upgrade: "websocket"
      }, s.path = o.pathname + o.search, s.timeout = s.handshakeTimeout, s.perMessageDeflate && (b = new me(s.perMessageDeflate !== !0 ? s.perMessageDeflate : {}, !1, s.maxPayload), s.headers["Sec-WebSocket-Extensions"] = Gi({
        [me.extensionName]: b.offer()
      })), r.length) {
        for (let m of r) {
          if (typeof m != "string" || !zi.test(m) || p.has(m)) throw new SyntaxError("An invalid or duplicated subprotocol was specified");
          p.add(m);
        }
        s.headers["Sec-WebSocket-Protocol"] = r.join(",");
      }
      if (s.origin && (s.protocolVersion < 13 ? s.headers["Sec-WebSocket-Origin"] = s.origin : s.headers.Origin = s.origin), (o.username || o.password) && (s.auth = `${o.username}:${o.password}`), a) {
        let m = s.path.split(":");
        s.socketPath = m[0], s.path = m[1];
      }
      let _;
      if (s.followRedirects) {
        if (e._redirects === 0) {
          e._originalIpc = a, e._originalSecure = i, e._originalHostOrSocketPath = a ? s.socketPath : o.host;
          let m = n && n.headers;
          if (n = {
            ...n,
            headers: {}
          }, m) for (let [v, k] of Object.entries(m)) n.headers[v.toLowerCase()] = k;
        } else if (e.listenerCount("redirect") === 0) {
          let m = a ? e._originalIpc ? s.socketPath === e._originalHostOrSocketPath : !1 : e._originalIpc ? !1 : o.host === e._originalHostOrSocketPath;
          (!m || e._originalSecure && !i) && (delete s.headers.authorization, delete s.headers.cookie, m || delete s.headers.host, s.auth = void 0);
        }
        s.auth && !n.headers.authorization && (n.headers.authorization = "Basic " + Buffer.from(s.auth).toString("base64")), _ = e._req = g(s), e._redirects && e.emit("redirect", e.url, _);
      } else _ = e._req = g(s);
      s.timeout && _.on("timeout", () => {
        Y(e, _, "Opening handshake has timed out");
      }), _.on("error", m => {
        _ === null || _[ns] || (_ = e._req = null, ht(e, m));
      }), _.on("response", m => {
        let v = m.headers.location,
          k = m.statusCode;
        if (v && s.followRedirects && k >= 300 && k < 400) {
          if (++e._redirects > s.maxRedirects) {
            Y(e, _, "Maximum redirects exceeded");
            return;
          }
          _.abort();
          let $;
          try {
            $ = new er(v, t);
          } catch {
            let q = new SyntaxError(`Invalid URL: ${v}`);
            ht(e, q);
            return;
          }
          ss(e, $, r, n);
        } else e.emit("unexpected-response", _, m) || Y(e, _, `Unexpected server response: ${m.statusCode}`);
      }), _.on("upgrade", (m, v, k) => {
        if (e.emit("upgrade", m), e.readyState !== M.CONNECTING) return;
        _ = e._req = null;
        let $ = m.headers.upgrade;
        if ($ === void 0 || $.toLowerCase() !== "websocket") {
          Y(e, v, "Invalid Upgrade header");
          return;
        }
        let O = Hi("sha1").update(c + Fi).digest("base64");
        if (m.headers["sec-websocket-accept"] !== O) {
          Y(e, v, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        let q = m.headers["sec-websocket-protocol"],
          B;
        if (q !== void 0 ? p.size ? p.has(q) || (B = "Server sent an invalid subprotocol") : B = "Server sent a subprotocol but none was requested" : p.size && (B = "Server sent no subprotocol"), B) {
          Y(e, v, B);
          return;
        }
        q && (e._protocol = q);
        let ee = m.headers["sec-websocket-extensions"];
        if (ee !== void 0) {
          if (!b) {
            Y(e, v, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
            return;
          }
          let F;
          try {
            F = Vi(ee);
          } catch {
            Y(e, v, "Invalid Sec-WebSocket-Extensions header");
            return;
          }
          let S = Object.keys(F);
          if (S.length !== 1 || S[0] !== me.extensionName) {
            Y(e, v, "Server indicated an extension that was not requested");
            return;
          }
          try {
            b.accept(F[me.extensionName]);
          } catch {
            Y(e, v, "Invalid Sec-WebSocket-Extensions header");
            return;
          }
          e._extensions[me.extensionName] = b;
        }
        e.setSocket(v, k, {
          allowSynchronousEvents: s.allowSynchronousEvents,
          generateMask: s.generateMask,
          maxPayload: s.maxPayload,
          skipUTF8Validation: s.skipUTF8Validation
        });
      }), s.finishRequest ? s.finishRequest(_, e) : _.end();
    }
    function ht(e, t) {
      e._readyState = M.CLOSING, e.emit("error", t), e.emitClose();
    }
    function Qi(e) {
      return e.path = e.socketPath, ts.connect(e);
    }
    function Yi(e) {
      return e.path = void 0, !e.servername && e.servername !== "" && (e.servername = ts.isIP(e.host) ? "" : e.host), Di.connect(e);
    }
    function Y(e, t, r) {
      e._readyState = M.CLOSING;
      let n = new Error(r);
      Error.captureStackTrace(n, Y), t.setHeader ? (t[ns] = !0, t.abort(), t.socket && !t.socket.destroyed && t.socket.destroy(), process.nextTick(ht, e, n)) : (t.destroy(n), t.once("error", e.emit.bind(e, "error")), t.once("close", e.emitClose.bind(e)));
    }
    function nr(e, t, r) {
      if (t) {
        let n = Ki(t).length;
        e._socket ? e._sender._bufferedBytes += n : e._bufferedAmount += n;
      }
      if (r) {
        let n = new Error(`WebSocket is not open: readyState ${e.readyState} (${pe[e.readyState]})`);
        process.nextTick(r, n);
      }
    }
    function Zi(e, t) {
      let r = this[W];
      r._closeFrameReceived = !0, r._closeMessage = t, r._closeCode = e, r._socket[W] !== void 0 && (r._socket.removeListener("data", gt), process.nextTick(os, r._socket), e === 1005 ? r.close() : r.close(e, t));
    }
    function Ji() {
      let e = this[W];
      e.isPaused || e._socket.resume();
    }
    function ea(e) {
      let t = this[W];
      t._socket[W] !== void 0 && (t._socket.removeListener("data", gt), process.nextTick(os, t._socket), t.close(e[ji])), t.emit("error", e);
    }
    function es() {
      this[W].emitClose();
    }
    function ta(e, t) {
      this[W].emit("message", e, t);
    }
    function ra(e) {
      let t = this[W];
      t._autoPong && t.pong(e, !this._isServer, rs), t.emit("ping", e);
    }
    function na(e) {
      this[W].emit("pong", e);
    }
    function os(e) {
      e.resume();
    }
    function is() {
      let e = this[W];
      this.removeListener("close", is), this.removeListener("data", gt), this.removeListener("end", as), e._readyState = M.CLOSING;
      let t;
      !this._readableState.endEmitted && !e._closeFrameReceived && !e._receiver._writableState.errorEmitted && (t = e._socket.read()) !== null && e._receiver.write(t), e._receiver.end(), this[W] = void 0, clearTimeout(e._closeTimer), e._receiver._writableState.finished || e._receiver._writableState.errorEmitted ? e.emitClose() : (e._receiver.on("error", es), e._receiver.on("finish", es));
    }
    function gt(e) {
      this[W]._receiver.write(e) || this.pause();
    }
    function as() {
      let e = this[W];
      e._readyState = M.CLOSING, e._receiver.end(), this.end();
    }
    function ls() {
      let e = this[W];
      this.removeListener("error", ls), this.on("error", rs), e && (e._readyState = M.CLOSING, this.destroy());
    }
  });
  var fs = w((El, cs) => {
    "use strict";

    var {
      tokenChars: sa
    } = Fe();
    function oa(e) {
      let t = new Set(),
        r = -1,
        n = -1,
        s = 0;
      for (s; s < e.length; s++) {
        let i = e.charCodeAt(s);
        if (n === -1 && sa[i] === 1) r === -1 && (r = s);else if (s !== 0 && (i === 32 || i === 9)) n === -1 && r !== -1 && (n = s);else if (i === 44) {
          if (r === -1) throw new SyntaxError(`Unexpected character at index ${s}`);
          n === -1 && (n = s);
          let a = e.slice(r, n);
          if (t.has(a)) throw new SyntaxError(`The "${a}" subprotocol is duplicated`);
          t.add(a), r = n = -1;
        } else throw new SyntaxError(`Unexpected character at index ${s}`);
      }
      if (r === -1 || n !== -1) throw new SyntaxError("Unexpected end of input");
      let o = e.slice(r, s);
      if (t.has(o)) throw new SyntaxError(`The "${o}" subprotocol is duplicated`);
      return t.add(o), t;
    }
    cs.exports = {
      parse: oa
    };
  });
  var ys = w((Cl, _s) => {
    "use strict";

    var ia = E("events"),
      mt = E("http"),
      {
        Duplex: Tl
      } = E("stream"),
      {
        createHash: aa
      } = E("crypto"),
      ps = Jt(),
      ve = $e(),
      la = fs(),
      ua = sr(),
      {
        GUID: ca,
        kWebSocket: fa
      } = he(),
      pa = /^[+/0-9A-Za-z]{22}==$/,
      ds = 0,
      hs = 1,
      ms = 2,
      or = class extends ia {
        constructor(t, r) {
          if (super(), t = {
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
            WebSocket: ua,
            ...t
          }, t.port == null && !t.server && !t.noServer || t.port != null && (t.server || t.noServer) || t.server && t.noServer) throw new TypeError('One and only one of the "port", "server", or "noServer" options must be specified');
          if (t.port != null ? (this._server = mt.createServer((n, s) => {
            let o = mt.STATUS_CODES[426];
            s.writeHead(426, {
              "Content-Length": o.length,
              "Content-Type": "text/plain"
            }), s.end(o);
          }), this._server.listen(t.port, t.host, t.backlog, r)) : t.server && (this._server = t.server), this._server) {
            let n = this.emit.bind(this, "connection");
            this._removeListeners = da(this._server, {
              listening: this.emit.bind(this, "listening"),
              error: this.emit.bind(this, "error"),
              upgrade: (s, o, i) => {
                this.handleUpgrade(s, o, i, n);
              }
            });
          }
          t.perMessageDeflate === !0 && (t.perMessageDeflate = {}), t.clientTracking && (this.clients = new Set(), this._shouldEmitClose = !1), this.options = t, this._state = ds;
        }
        address() {
          if (this.options.noServer) throw new Error('The server is operating in "noServer" mode');
          return this._server ? this._server.address() : null;
        }
        close(t) {
          if (this._state === ms) {
            t && this.once("close", () => {
              t(new Error("The server is not running"));
            }), process.nextTick(We, this);
            return;
          }
          if (t && this.once("close", t), this._state !== hs) if (this._state = hs, this.options.noServer || this.options.server) this._server && (this._removeListeners(), this._removeListeners = this._server = null), this.clients ? this.clients.size ? this._shouldEmitClose = !0 : process.nextTick(We, this) : process.nextTick(We, this);else {
            let r = this._server;
            this._removeListeners(), this._removeListeners = this._server = null, r.close(() => {
              We(this);
            });
          }
        }
        shouldHandle(t) {
          if (this.options.path) {
            let r = t.url.indexOf("?");
            if ((r !== -1 ? t.url.slice(0, r) : t.url) !== this.options.path) return !1;
          }
          return !0;
        }
        handleUpgrade(t, r, n, s) {
          r.on("error", gs);
          let o = t.headers["sec-websocket-key"],
            i = t.headers.upgrade,
            a = +t.headers["sec-websocket-version"];
          if (t.method !== "GET") {
            Ee(this, t, r, 405, "Invalid HTTP method");
            return;
          }
          if (i === void 0 || i.toLowerCase() !== "websocket") {
            Ee(this, t, r, 400, "Invalid Upgrade header");
            return;
          }
          if (o === void 0 || !pa.test(o)) {
            Ee(this, t, r, 400, "Missing or invalid Sec-WebSocket-Key header");
            return;
          }
          if (a !== 8 && a !== 13) {
            Ee(this, t, r, 400, "Missing or invalid Sec-WebSocket-Version header");
            return;
          }
          if (!this.shouldHandle(t)) {
            Ge(r, 400);
            return;
          }
          let l = t.headers["sec-websocket-protocol"],
            u = new Set();
          if (l !== void 0) try {
            u = la.parse(l);
          } catch {
            Ee(this, t, r, 400, "Invalid Sec-WebSocket-Protocol header");
            return;
          }
          let c = t.headers["sec-websocket-extensions"],
            g = {};
          if (this.options.perMessageDeflate && c !== void 0) {
            let p = new ve(this.options.perMessageDeflate, !0, this.options.maxPayload);
            try {
              let b = ps.parse(c);
              b[ve.extensionName] && (p.accept(b[ve.extensionName]), g[ve.extensionName] = p);
            } catch {
              Ee(this, t, r, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
              return;
            }
          }
          if (this.options.verifyClient) {
            let p = {
              origin: t.headers[`${a === 8 ? "sec-websocket-origin" : "origin"}`],
              secure: !!(t.socket.authorized || t.socket.encrypted),
              req: t
            };
            if (this.options.verifyClient.length === 2) {
              this.options.verifyClient(p, (b, _, m, v) => {
                if (!b) return Ge(r, _ || 401, m, v);
                this.completeUpgrade(g, o, u, t, r, n, s);
              });
              return;
            }
            if (!this.options.verifyClient(p)) return Ge(r, 401);
          }
          this.completeUpgrade(g, o, u, t, r, n, s);
        }
        completeUpgrade(t, r, n, s, o, i, a) {
          if (!o.readable || !o.writable) return o.destroy();
          if (o[fa]) throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
          if (this._state > ds) return Ge(o, 503);
          let u = ["HTTP/1.1 101 Switching Protocols", "Upgrade: websocket", "Connection: Upgrade", `Sec-WebSocket-Accept: ${aa("sha1").update(r + ca).digest("base64")}`],
            c = new this.options.WebSocket(null, void 0, this.options);
          if (n.size) {
            let g = this.options.handleProtocols ? this.options.handleProtocols(n, s) : n.values().next().value;
            g && (u.push(`Sec-WebSocket-Protocol: ${g}`), c._protocol = g);
          }
          if (t[ve.extensionName]) {
            let g = t[ve.extensionName].params,
              p = ps.format({
                [ve.extensionName]: [g]
              });
            u.push(`Sec-WebSocket-Extensions: ${p}`), c._extensions = t;
          }
          this.emit("headers", u, s), o.write(u.concat(`\r
`).join(`\r
`)), o.removeListener("error", gs), c.setSocket(o, i, {
            allowSynchronousEvents: this.options.allowSynchronousEvents,
            maxPayload: this.options.maxPayload,
            skipUTF8Validation: this.options.skipUTF8Validation
          }), this.clients && (this.clients.add(c), c.on("close", () => {
            this.clients.delete(c), this._shouldEmitClose && !this.clients.size && process.nextTick(We, this);
          })), a(c, s);
        }
      };
    _s.exports = or;
    function da(e, t) {
      for (let r of Object.keys(t)) e.on(r, t[r]);
      return function () {
        for (let n of Object.keys(t)) e.removeListener(n, t[n]);
      };
    }
    function We(e) {
      e._state = ms, e.emit("close");
    }
    function gs() {
      this.destroy();
    }
    function Ge(e, t, r, n) {
      r = r || mt.STATUS_CODES[t], n = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(r),
        ...n
      }, e.once("finish", e.destroy), e.end(`HTTP/1.1 ${t} ${mt.STATUS_CODES[t]}\r
` + Object.keys(n).map(s => `${s}: ${n[s]}`).join(`\r
`) + `\r
\r
` + r);
    }
    function Ee(e, t, r, n, s) {
      if (e.listenerCount("wsClientError")) {
        let o = new Error(s);
        Error.captureStackTrace(o, Ee), e.emit("wsClientError", o, r, t);
      } else Ge(r, n, s);
    }
  });
  var xt = E("child_process"),
    bt = se(E("fs")),
    Te = se(E("inspector")),
    Ns = se(_n()),
    St = se(E("path"));
  var ni = {
      "pwa-extensionHost": null,
      "node-terminal": null,
      "pwa-node": null,
      "pwa-chrome": null,
      "pwa-msedge": null
    },
    si = {
      "extension.js-debug.addCustomBreakpoints": null,
      "extension.js-debug.addXHRBreakpoints": null,
      "extension.js-debug.editXHRBreakpoints": null,
      "extension.pwa-node-debug.attachNodeProcess": null,
      "extension.js-debug.clearAutoAttachVariables": null,
      "extension.js-debug.setAutoAttachVariables": null,
      "extension.js-debug.autoAttachToProcess": null,
      "extension.js-debug.createDebuggerTerminal": null,
      "extension.js-debug.createDiagnostics": null,
      "extension.js-debug.getDiagnosticLogs": null,
      "extension.js-debug.debugLink": null,
      "extension.js-debug.npmScript": null,
      "extension.js-debug.pickNodeProcess": null,
      "extension.js-debug.prettyPrint": null,
      "extension.js-debug.removeXHRBreakpoint": null,
      "extension.js-debug.removeAllCustomBreakpoints": null,
      "extension.js-debug.revealPage": null,
      "extension.js-debug.startProfile": null,
      "extension.js-debug.stopProfile": null,
      "extension.js-debug.toggleSkippingFile": null,
      "extension.node-debug.startWithStopOnEntry": null,
      "extension.js-debug.requestCDPProxy": null,
      "extension.js-debug.openEdgeDevTools": null,
      "extension.js-debug.callers.add": null,
      "extension.js-debug.callers.goToCaller": null,
      "extension.js-debug.callers.gotToTarget": null,
      "extension.js-debug.callers.remove": null,
      "extension.js-debug.callers.removeAll": null,
      "extension.js-debug.enableSourceMapStepping": null,
      "extension.js-debug.disableSourceMapStepping": null,
      "extension.js-debug.network.viewRequest": null,
      "extension.js-debug.network.copyUri": null,
      "extension.js-debug.network.openBody": null,
      "extension.js-debug.network.openBodyInHex": null,
      "extension.js-debug.network.replayXHR": null,
      "extension.js-debug.network.clear": null
    },
    il = new Set(Object.keys(si)),
    al = new Set(Object.keys(ni));
  var bs = E("child_process");
  var ha = se(Sn(), 1),
    ga = se(zt(), 1),
    ma = se(Yt(), 1),
    _a = se(sr(), 1),
    xs = se(ys(), 1);
  var kl = Symbol("unset");
  var Ol = 2 ** 31 - 1;
  var ba = Object.freeze(function (e, t) {
      let r = setTimeout(e.bind(t), 0);
      return {
        dispose() {
          clearTimeout(r);
        }
      };
    }),
    Sa = Object.freeze({
      isCancellationRequested: !1,
      onCancellationRequested: () => ({
        dispose: () => {}
      })
    }),
    Wl = Object.freeze({
      isCancellationRequested: !0,
      onCancellationRequested: ba
    });
  var ir = (e, t) => e + Math.floor(Math.random() * (t - e));
  function Ss({
    min: e = 53e3,
    max: t = 54e3,
    attempts: r = 1e3
  } = {}) {
    let n = va(),
      s = ir(e, t);
    for (let o = Math.min(r, t - e); o >= 0; o--) {
      if (n(s)) return s;
      s = s === t - 1 ? e : s + 1;
    }
    throw new Error("No open port found");
  }
  var va = () => e => (0, bs.spawnSync)(process.execPath, ["-e", 'require("net").createServer().on("listening",()=>process.exit(0)).on("error",()=>process.exit(1)).listen(+process.env.PORT)'], {
    env: {
      ...process.env,
      PORT: String(e),
      NODE_OPTIONS: void 0,
      ELECTRON_RUN_AS_NODE: "1"
    }
  }).status === 0;
  var Ea = new Set(["mocha", "jest", "jest-cli", "ava", "tape", "tap", "ts-node", "babel-node"]),
    vs = "$KNOWN_TOOLS$",
    Es = `{${[...Ea].join(",")}}`;
  var Ta = {
      runtime: null,
      "runtime.sourcecreate": null,
      "runtime.assertion": null,
      "runtime.launch": null,
      "runtime.target": null,
      "runtime.welcome": null,
      "runtime.exception": null,
      "runtime.sourcemap": null,
      "runtime.breakpoints": null,
      "sourcemap.parsing": null,
      "perf.function": null,
      "cdp.send": null,
      "cdp.receive": null,
      "dap.send": null,
      "dap.receive": null,
      internal: null,
      proxyActivity: null
    },
    uu = Object.keys(Ta),
    cu = Symbol("ILogger");
  var Ca = ":::",
    _t = class {
      constructor(t) {
        this.processEnv = t;
      }
      get nodeOptions() {
        return this.processEnv.NODE_OPTIONS;
      }
      set nodeOptions(t) {
        t === void 0 ? delete this.processEnv.NODE_OPTIONS : this.processEnv.NODE_OPTIONS = t;
      }
      get inspectorOptions() {
        let t = this.processEnv.VSCODE_INSPECTOR_OPTIONS;
        if (!t) return;
        let r = t.split(Ca).find(n => !!n);
        if (r) try {
          return JSON.parse(r);
        } catch {
          return;
        }
      }
      set inspectorOptions(t) {
        t === void 0 ? delete this.processEnv.VSCODE_INSPECTOR_OPTIONS : this.processEnv.VSCODE_INSPECTOR_OPTIONS = JSON.stringify(t);
      }
      unsetForTree() {
        delete this.processEnv.VSCODE_INSPECTOR_OPTIONS;
      }
      updateInspectorOption(t, r) {
        let n = this.inspectorOptions;
        n && (this.inspectorOptions = {
          ...n,
          [t]: r
        });
      }
    };
  var ar = E("path");
  var Ts = E("crypto"),
    Ve = E("fs"),
    Cs = E("os"),
    Rs = se(E("path")),
    Ie = class Ie {
      constructor() {
        this.disposed = !1;
        this.path = Rs.join((0, Cs.tmpdir)(), `node-debug-callback-${(0, Ts.randomBytes)(8).toString("hex")}`);
        this.file = Ve.promises.open(this.path, "w");
      }
      static isValid(t) {
        try {
          let r = (0, Ve.readFileSync)(t);
          return r.length ? r.readDoubleBE() > Date.now() - Ie.recencyDeadline : !1;
        } catch {
          return !1;
        }
      }
      async startTouchLoop() {
        await this.touch(), this.disposed || (this.updateInterval = setInterval(() => this.touch(), Ie.updateInterval));
      }
      async touch(t = () => Date.now()) {
        let r = await this.file,
          n = Buffer.alloc(8);
        n.writeDoubleBE(t()), await r.write(n, 0, n.length, 0);
      }
      async dispose() {
        if (!this.disposed) {
          this.disposed = !0, this.updateInterval && clearInterval(this.updateInterval);
          try {
            await (await this.file).close(), await Ve.promises.unlink(this.path);
          } catch {}
        }
      }
    };
  Ie.updateInterval = 1e3, Ie.recencyDeadline = 2e3;
  var yt = Ie;
  var le = {
    enabled: !1,
    info: (...e) => {
      le.enabled && console.log(...e);
    }
  };
  var Aa = e => !e || !e.inspectorIpc ? (le.info("runtime.launch", "Disabling due to lack of IPC server"), !1) : !0,
    wa = e => {
      let t = e.requireLease;
      return t && !yt.isValid(t) ? (le.info("runtime.launch", "Disabling due to invalid lease file"), !1) : !0;
    },
    ka = () => typeof window < "u" ? (le.info("runtime.launch", "Disabling in Electron (window is set)"), !1) : !0,
    Oa = e => {
      let t = "";
      try {
        t = E.resolve(process.argv[1]);
      } catch {
        t = process.argv[1];
      }
      let r;
      try {
        r = new RegExp(e.waitForDebugger || "").test(t);
      } catch {
        r = !0;
      }
      return r || le.info("runtime.launch", "Disabling due to not matching pattern", {
        pattern: e.waitForDebugger,
        scriptName: t
      }), r;
    },
    Ia = () => {
      let e = process.argv;
      return !(e.length === 4 && (0, ar.basename)(e[1]) === "npm-cli.js" && e[2] === "prefix" && e[3] === "-g");
    },
    Na = e => !(e.deferredMode && process.argv.length >= 2 && (0, ar.basename)(process.argv[1]) === "node-gyp.js"),
    Pa = [Na, Aa, wa, ka, Oa, Ia],
    As = e => !!e && !Pa.some(t => !t(e));
  var lr = E("path"),
    ws = (0, lr.join)(__dirname, "watchdog.js"),
    bu = (0, lr.join)(__dirname, "bootloader.js");
  var ks = E("crypto"),
    Os = () => (0, ks.randomBytes)(12).toString("hex");
  var Ps = {
      cwd: process.cwd(),
      processId: process.pid,
      nodeVersion: process.version,
      architecture: process.arch
    },
    Is = "$jsDebugIsRegistered";
  (() => {
    try {
      if (Is in global) return;
      let e = new _t(process.env),
        t = e.inspectorOptions;
      if (le.enabled = !!(t != null && t.verbose), le.info("runtime.launch", "Bootloader imported", {
        env: t,
        args: process.argv
      }), Object.defineProperty(global, Is, {
        value: !0,
        enumerable: !1
      }), !As(t)) {
        e.unsetForTree();
        return;
      }
      try {
        if (!E("worker_threads").isMainThread) return;
      } catch {}
      Fa(e), /(\\|\/|^)node(64)?(.exe)?$/.test(process.execPath) && (t.execPath = process.execPath);
      let r = Os(),
        n = La(t, r);
      t.onlyEntrypoint ? e.unsetForTree() : n && e.updateInspectorOption("openerId", r);
    } catch (e) {
      console.error(`Error in the js-debug bootloader, please report to https://aka.ms/js-dbg-issue: ${e.stack || e.message || e}`);
    }
  })();