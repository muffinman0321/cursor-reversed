var rr = f((rf, Ns) => {
  "use strict";

  var {
    tokenChars: ve
  } = xe();
  function L(t, e, r) {
    t[e] === void 0 ? t[e] = [r] : t[e].push(r);
  }
  function oa(t) {
    let e = Object.create(null),
      r = Object.create(null),
      s = !1,
      n = !1,
      i = !1,
      o,
      a,
      c = -1,
      l = -1,
      u = -1,
      d = 0;
    for (; d < t.length; d++) if (l = t.charCodeAt(d), o === void 0) {
      if (u === -1 && ve[l] === 1) c === -1 && (c = d);else if (d !== 0 && (l === 32 || l === 9)) u === -1 && c !== -1 && (u = d);else if (l === 59 || l === 44) {
        if (c === -1) throw new SyntaxError(`Unexpected character at index ${d}`);
        u === -1 && (u = d);
        let g = t.slice(c, u);
        l === 44 ? (L(e, g, r), r = Object.create(null)) : o = g, c = u = -1;
      } else throw new SyntaxError(`Unexpected character at index ${d}`);
    } else if (a === void 0) {
      if (u === -1 && ve[l] === 1) c === -1 && (c = d);else if (l === 32 || l === 9) u === -1 && c !== -1 && (u = d);else if (l === 59 || l === 44) {
        if (c === -1) throw new SyntaxError(`Unexpected character at index ${d}`);
        u === -1 && (u = d), L(r, t.slice(c, u), !0), l === 44 && (L(e, o, r), r = Object.create(null), o = void 0), c = u = -1;
      } else if (l === 61 && c !== -1 && u === -1) a = t.slice(c, d), c = u = -1;else throw new SyntaxError(`Unexpected character at index ${d}`);
    } else if (n) {
      if (ve[l] !== 1) throw new SyntaxError(`Unexpected character at index ${d}`);
      c === -1 ? c = d : s || (s = !0), n = !1;
    } else if (i) {
      if (ve[l] === 1) c === -1 && (c = d);else if (l === 34 && c !== -1) i = !1, u = d;else if (l === 92) n = !0;else throw new SyntaxError(`Unexpected character at index ${d}`);
    } else if (l === 34 && t.charCodeAt(d - 1) === 61) i = !0;else if (u === -1 && ve[l] === 1) c === -1 && (c = d);else if (c !== -1 && (l === 32 || l === 9)) u === -1 && (u = d);else if (l === 59 || l === 44) {
      if (c === -1) throw new SyntaxError(`Unexpected character at index ${d}`);
      u === -1 && (u = d);
      let g = t.slice(c, u);
      s && (g = g.replace(/\\/g, ""), s = !1), L(r, a, g), l === 44 && (L(e, o, r), r = Object.create(null), o = void 0), a = void 0, c = u = -1;
    } else throw new SyntaxError(`Unexpected character at index ${d}`);
    if (c === -1 || i || l === 32 || l === 9) throw new SyntaxError("Unexpected end of input");
    u === -1 && (u = d);
    let p = t.slice(c, u);
    return o === void 0 ? L(e, p, r) : (a === void 0 ? L(r, p, !0) : s ? L(r, a, p.replace(/\\/g, "")) : L(r, a, p), L(e, o, r)), e;
  }
  function aa(t) {
    return Object.keys(t).map(e => {
      let r = t[e];
      return Array.isArray(r) || (r = [r]), r.map(s => [e].concat(Object.keys(s).map(n => {
        let i = s[n];
        return Array.isArray(i) || (i = [i]), i.map(o => o === !0 ? n : `${n}=${o}`).join("; ");
      })).join("; ")).join(", ");
    }).join(", ");
  }
  Ns.exports = {
    format: aa,
    parse: oa
  };
});
var ar = f((of, zs) => {
  "use strict";

  var ca = require("events"),
    la = require("https"),
    ua = require("http"),
    Ds = require("net"),
    fa = require("tls"),
    {
      randomBytes: da,
      createHash: ha
    } = require("crypto"),
    {
      Duplex: sf,
      Readable: nf
    } = require("stream"),
    {
      URL: sr
    } = require("url"),
    W = we(),
    pa = Zt(),
    ma = er(),
    {
      BINARY_TYPES: Ms,
      EMPTY_BUFFER: Ye,
      GUID: ga,
      kForOnEventAttribute: nr,
      kListener: ya,
      kStatusCode: _a,
      kWebSocket: E,
      NOOP: $s
    } = U(),
    {
      EventTarget: {
        addEventListener: wa,
        removeEventListener: xa
      }
    } = qs(),
    {
      format: Sa,
      parse: Ea
    } = rr(),
    {
      toBuffer: va
    } = ge(),
    ba = 30 * 1e3,
    Us = Symbol("kAborted"),
    ir = [8, 13],
    M = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"],
    Ca = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/,
    w = class t extends ca {
      constructor(e, r, s) {
        super(), this._binaryType = Ms[0], this._closeCode = 1006, this._closeFrameReceived = !1, this._closeFrameSent = !1, this._closeMessage = Ye, this._closeTimer = null, this._extensions = {}, this._paused = !1, this._protocol = "", this._readyState = t.CONNECTING, this._receiver = null, this._sender = null, this._socket = null, e !== null ? (this._bufferedAmount = 0, this._isServer = !1, this._redirects = 0, r === void 0 ? r = [] : Array.isArray(r) || (typeof r == "object" && r !== null ? (s = r, r = []) : r = [r]), Gs(this, e, r, s)) : (this._autoPong = s.autoPong, this._isServer = !0);
      }
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(e) {
        Ms.includes(e) && (this._binaryType = e, this._receiver && (this._receiver._binaryType = e));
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
      setSocket(e, r, s) {
        let n = new pa({
          allowSynchronousEvents: s.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxPayload: s.maxPayload,
          skipUTF8Validation: s.skipUTF8Validation
        });
        this._sender = new ma(e, this._extensions, s.generateMask), this._receiver = n, this._socket = e, n[E] = this, e[E] = this, n.on("conclude", Ta), n.on("drain", ka), n.on("error", Ia), n.on("message", Aa), n.on("ping", La), n.on("pong", Ra), e.setTimeout && e.setTimeout(0), e.setNoDelay && e.setNoDelay(), r.length > 0 && e.unshift(r), e.on("close", js), e.on("data", Ze), e.on("end", Hs), e.on("error", Vs), this._readyState = t.OPEN, this.emit("open");
      }
      emitClose() {
        if (!this._socket) {
          this._readyState = t.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        this._extensions[W.extensionName] && this._extensions[W.extensionName].cleanup(), this._receiver.removeAllListeners(), this._readyState = t.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
      }
      close(e, r) {
        if (this.readyState !== t.CLOSED) {
          if (this.readyState === t.CONNECTING) {
            C(this, this._req, "WebSocket was closed before the connection was established");
            return;
          }
          if (this.readyState === t.CLOSING) {
            this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end();
            return;
          }
          this._readyState = t.CLOSING, this._sender.close(e, r, !this._isServer, s => {
            s || (this._closeFrameSent = !0, (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end());
          }), this._closeTimer = setTimeout(this._socket.destroy.bind(this._socket), ba);
        }
      }
      pause() {
        this.readyState === t.CONNECTING || this.readyState === t.CLOSED || (this._paused = !0, this._socket.pause());
      }
      ping(e, r, s) {
        if (this.readyState === t.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        if (typeof e == "function" ? (s = e, e = r = void 0) : typeof r == "function" && (s = r, r = void 0), typeof e == "number" && (e = e.toString()), this.readyState !== t.OPEN) {
          or(this, e, s);
          return;
        }
        r === void 0 && (r = !this._isServer), this._sender.ping(e || Ye, r, s);
      }
      pong(e, r, s) {
        if (this.readyState === t.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        if (typeof e == "function" ? (s = e, e = r = void 0) : typeof r == "function" && (s = r, r = void 0), typeof e == "number" && (e = e.toString()), this.readyState !== t.OPEN) {
          or(this, e, s);
          return;
        }
        r === void 0 && (r = !this._isServer), this._sender.pong(e || Ye, r, s);
      }
      resume() {
        this.readyState === t.CONNECTING || this.readyState === t.CLOSED || (this._paused = !1, this._receiver._writableState.needDrain || this._socket.resume());
      }
      send(e, r, s) {
        if (this.readyState === t.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        if (typeof r == "function" && (s = r, r = {}), typeof e == "number" && (e = e.toString()), this.readyState !== t.OPEN) {
          or(this, e, s);
          return;
        }
        let n = {
          binary: typeof e != "string",
          mask: !this._isServer,
          compress: !0,
          fin: !0,
          ...r
        };
        this._extensions[W.extensionName] || (n.compress = !1), this._sender.send(e || Ye, n, s);
      }
      terminate() {
        if (this.readyState !== t.CLOSED) {
          if (this.readyState === t.CONNECTING) {
            C(this, this._req, "WebSocket was closed before the connection was established");
            return;
          }
          this._socket && (this._readyState = t.CLOSING, this._socket.destroy());
        }
      }
    };
  Object.defineProperty(w, "CONNECTING", {
    enumerable: !0,
    value: M.indexOf("CONNECTING")
  });
  Object.defineProperty(w.prototype, "CONNECTING", {
    enumerable: !0,
    value: M.indexOf("CONNECTING")
  });
  Object.defineProperty(w, "OPEN", {
    enumerable: !0,
    value: M.indexOf("OPEN")
  });
  Object.defineProperty(w.prototype, "OPEN", {
    enumerable: !0,
    value: M.indexOf("OPEN")
  });
  Object.defineProperty(w, "CLOSING", {
    enumerable: !0,
    value: M.indexOf("CLOSING")
  });
  Object.defineProperty(w.prototype, "CLOSING", {
    enumerable: !0,
    value: M.indexOf("CLOSING")
  });
  Object.defineProperty(w, "CLOSED", {
    enumerable: !0,
    value: M.indexOf("CLOSED")
  });
  Object.defineProperty(w.prototype, "CLOSED", {
    enumerable: !0,
    value: M.indexOf("CLOSED")
  });
  ["binaryType", "bufferedAmount", "extensions", "isPaused", "protocol", "readyState", "url"].forEach(t => {
    Object.defineProperty(w.prototype, t, {
      enumerable: !0
    });
  });
  ["open", "error", "close", "message"].forEach(t => {
    Object.defineProperty(w.prototype, `on${t}`, {
      enumerable: !0,
      get() {
        for (let e of this.listeners(t)) if (e[nr]) return e[ya];
        return null;
      },
      set(e) {
        for (let r of this.listeners(t)) if (r[nr]) {
          this.removeListener(t, r);
          break;
        }
        typeof e == "function" && this.addEventListener(t, e, {
          [nr]: !0
        });
      }
    });
  });
  w.prototype.addEventListener = wa;
  w.prototype.removeEventListener = xa;
  zs.exports = w;
  function Gs(t, e, r, s) {
    let n = {
      allowSynchronousEvents: !0,
      autoPong: !0,
      protocolVersion: ir[1],
      maxPayload: 104857600,
      skipUTF8Validation: !1,
      perMessageDeflate: !0,
      followRedirects: !1,
      maxRedirects: 10,
      ...s,
      socketPath: void 0,
      hostname: void 0,
      protocol: void 0,
      timeout: void 0,
      method: "GET",
      host: void 0,
      path: void 0,
      port: void 0
    };
    if (t._autoPong = n.autoPong, !ir.includes(n.protocolVersion)) throw new RangeError(`Unsupported protocol version: ${n.protocolVersion} (supported versions: ${ir.join(", ")})`);
    let i;
    if (e instanceof sr) i = e;else try {
      i = new sr(e);
    } catch {
      throw new SyntaxError(`Invalid URL: ${e}`);
    }
    i.protocol === "http:" ? i.protocol = "ws:" : i.protocol === "https:" && (i.protocol = "wss:"), t._url = i.href;
    let o = i.protocol === "wss:",
      a = i.protocol === "ws+unix:",
      c;
    if (i.protocol !== "ws:" && !o && !a ? c = `The URL's protocol must be one of "ws:", "wss:", "http:", "https", or "ws+unix:"` : a && !i.pathname ? c = "The URL's pathname is empty" : i.hash && (c = "The URL contains a fragment identifier"), c) {
      let h = new SyntaxError(c);
      if (t._redirects === 0) throw h;
      Qe(t, h);
      return;
    }
    let l = o ? 443 : 80,
      u = da(16).toString("base64"),
      d = o ? la.request : ua.request,
      p = new Set(),
      g;
    if (n.createConnection = n.createConnection || (o ? Oa : Pa), n.defaultPort = n.defaultPort || l, n.port = i.port || l, n.host = i.hostname.startsWith("[") ? i.hostname.slice(1, -1) : i.hostname, n.headers = {
      ...n.headers,
      "Sec-WebSocket-Version": n.protocolVersion,
      "Sec-WebSocket-Key": u,
      Connection: "Upgrade",
      Upgrade: "websocket"
    }, n.path = i.pathname + i.search, n.timeout = n.handshakeTimeout, n.perMessageDeflate && (g = new W(n.perMessageDeflate !== !0 ? n.perMessageDeflate : {}, !1, n.maxPayload), n.headers["Sec-WebSocket-Extensions"] = Sa({
      [W.extensionName]: g.offer()
    })), r.length) {
      for (let h of r) {
        if (typeof h != "string" || !Ca.test(h) || p.has(h)) throw new SyntaxError("An invalid or duplicated subprotocol was specified");
        p.add(h);
      }
      n.headers["Sec-WebSocket-Protocol"] = r.join(",");
    }
    if (n.origin && (n.protocolVersion < 13 ? n.headers["Sec-WebSocket-Origin"] = n.origin : n.headers.Origin = n.origin), (i.username || i.password) && (n.auth = `${i.username}:${i.password}`), a) {
      let h = n.path.split(":");
      n.socketPath = h[0], n.path = h[1];
    }
    let m;
    if (n.followRedirects) {
      if (t._redirects === 0) {
        t._originalIpc = a, t._originalSecure = o, t._originalHostOrSocketPath = a ? n.socketPath : i.host;
        let h = s && s.headers;
        if (s = {
          ...s,
          headers: {}
        }, h) for (let [_, k] of Object.entries(h)) s.headers[_.toLowerCase()] = k;
      } else if (t.listenerCount("redirect") === 0) {
        let h = a ? t._originalIpc ? n.socketPath === t._originalHostOrSocketPath : !1 : t._originalIpc ? !1 : i.host === t._originalHostOrSocketPath;
        (!h || t._originalSecure && !o) && (delete n.headers.authorization, delete n.headers.cookie, h || delete n.headers.host, n.auth = void 0);
      }
      n.auth && !s.headers.authorization && (s.headers.authorization = "Basic " + Buffer.from(n.auth).toString("base64")), m = t._req = d(n), t._redirects && t.emit("redirect", t.url, m);
    } else m = t._req = d(n);
    n.timeout && m.on("timeout", () => {
      C(t, m, "Opening handshake has timed out");
    }), m.on("error", h => {
      m === null || m[Us] || (m = t._req = null, Qe(t, h));
    }), m.on("response", h => {
      let _ = h.headers.location,
        k = h.statusCode;
      if (_ && n.followRedirects && k >= 300 && k < 400) {
        if (++t._redirects > n.maxRedirects) {
          C(t, m, "Maximum redirects exceeded");
          return;
        }
        m.abort();
        let A;
        try {
          A = new sr(_, e);
        } catch {
          let B = new SyntaxError(`Invalid URL: ${_}`);
          Qe(t, B);
          return;
        }
        Gs(t, A, r, s);
      } else t.emit("unexpected-response", m, h) || C(t, m, `Unexpected server response: ${h.statusCode}`);
    }), m.on("upgrade", (h, _, k) => {
      if (t.emit("upgrade", h), t.readyState !== w.CONNECTING) return;
      m = t._req = null;
      let A = h.headers.upgrade;
      if (A === void 0 || A.toLowerCase() !== "websocket") {
        C(t, _, "Invalid Upgrade header");
        return;
      }
      let Ne = ha("sha1").update(u + ga).digest("base64");
      if (h.headers["sec-websocket-accept"] !== Ne) {
        C(t, _, "Invalid Sec-WebSocket-Accept header");
        return;
      }
      let B = h.headers["sec-websocket-protocol"],
        $;
      if (B !== void 0 ? p.size ? p.has(B) || ($ = "Server sent an invalid subprotocol") : $ = "Server sent a subprotocol but none was requested" : p.size && ($ = "Server sent no subprotocol"), $) {
        C(t, _, $);
        return;
      }
      B && (t._protocol = B);
      let pe = h.headers["sec-websocket-extensions"];
      if (pe !== void 0) {
        if (!g) {
          C(t, _, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
          return;
        }
        let Z;
        try {
          Z = Ea(pe);
        } catch {
          C(t, _, "Invalid Sec-WebSocket-Extensions header");
          return;
        }
        let jr = Object.keys(Z);
        if (jr.length !== 1 || jr[0] !== W.extensionName) {
          C(t, _, "Server indicated an extension that was not requested");
          return;
        }
        try {
          g.accept(Z[W.extensionName]);
        } catch {
          C(t, _, "Invalid Sec-WebSocket-Extensions header");
          return;
        }
        t._extensions[W.extensionName] = g;
      }
      t.setSocket(_, k, {
        allowSynchronousEvents: n.allowSynchronousEvents,
        generateMask: n.generateMask,
        maxPayload: n.maxPayload,
        skipUTF8Validation: n.skipUTF8Validation
      });
    }), n.finishRequest ? n.finishRequest(m, t) : m.end();
  }
  function Qe(t, e) {
    t._readyState = w.CLOSING, t.emit("error", e), t.emitClose();
  }
  function Pa(t) {
    return t.path = t.socketPath, Ds.connect(t);
  }
  function Oa(t) {
    return t.path = void 0, !t.servername && t.servername !== "" && (t.servername = Ds.isIP(t.host) ? "" : t.host), fa.connect(t);
  }
  function C(t, e, r) {
    t._readyState = w.CLOSING;
    let s = new Error(r);
    Error.captureStackTrace(s, C), e.setHeader ? (e[Us] = !0, e.abort(), e.socket && !e.socket.destroyed && e.socket.destroy(), process.nextTick(Qe, t, s)) : (e.destroy(s), e.once("error", t.emit.bind(t, "error")), e.once("close", t.emitClose.bind(t)));
  }
  function or(t, e, r) {
    if (e) {
      let s = va(e).length;
      t._socket ? t._sender._bufferedBytes += s : t._bufferedAmount += s;
    }
    if (r) {
      let s = new Error(`WebSocket is not open: readyState ${t.readyState} (${M[t.readyState]})`);
      process.nextTick(r, s);
    }
  }
  function Ta(t, e) {
    let r = this[E];
    r._closeFrameReceived = !0, r._closeMessage = e, r._closeCode = t, r._socket[E] !== void 0 && (r._socket.removeListener("data", Ze), process.nextTick(Ws, r._socket), t === 1005 ? r.close() : r.close(t, e));
  }
  function ka() {
    let t = this[E];
    t.isPaused || t._socket.resume();
  }
  function Ia(t) {
    let e = this[E];
    e._socket[E] !== void 0 && (e._socket.removeListener("data", Ze), process.nextTick(Ws, e._socket), e.close(t[_a])), e.emit("error", t);
  }
  function Fs() {
    this[E].emitClose();
  }
  function Aa(t, e) {
    this[E].emit("message", t, e);
  }
  function La(t) {
    let e = this[E];
    e._autoPong && e.pong(t, !this._isServer, $s), e.emit("ping", t);
  }
  function Ra(t) {
    this[E].emit("pong", t);
  }
  function Ws(t) {
    t.resume();
  }
  function js() {
    let t = this[E];
    this.removeListener("close", js), this.removeListener("data", Ze), this.removeListener("end", Hs), t._readyState = w.CLOSING;
    let e;
    !this._readableState.endEmitted && !t._closeFrameReceived && !t._receiver._writableState.errorEmitted && (e = t._socket.read()) !== null && t._receiver.write(e), t._receiver.end(), this[E] = void 0, clearTimeout(t._closeTimer), t._receiver._writableState.finished || t._receiver._writableState.errorEmitted ? t.emitClose() : (t._receiver.on("error", Fs), t._receiver.on("finish", Fs));
  }
  function Ze(t) {
    this[E]._receiver.write(t) || this.pause();
  }
  function Hs() {
    let t = this[E];
    t._readyState = w.CLOSING, t._receiver.end(), this.end();
  }
  function Vs() {
    let t = this[E];
    this.removeListener("error", Vs), this.on("error", $s), t && (t._readyState = w.CLOSING, this.destroy());
  }
});
var Xs = f((af, Ks) => {
  "use strict";

  var {
    tokenChars: Ba
  } = xe();
  function qa(t) {
    let e = new Set(),
      r = -1,
      s = -1,
      n = 0;
    for (n; n < t.length; n++) {
      let o = t.charCodeAt(n);
      if (s === -1 && Ba[o] === 1) r === -1 && (r = n);else if (n !== 0 && (o === 32 || o === 9)) s === -1 && r !== -1 && (s = n);else if (o === 44) {
        if (r === -1) throw new SyntaxError(`Unexpected character at index ${n}`);
        s === -1 && (s = n);
        let a = t.slice(r, s);
        if (e.has(a)) throw new SyntaxError(`The "${a}" subprotocol is duplicated`);
        e.add(a), r = s = -1;
      } else throw new SyntaxError(`Unexpected character at index ${n}`);
    }
    if (r === -1 || s !== -1) throw new SyntaxError("Unexpected end of input");
    let i = t.slice(r, n);
    if (e.has(i)) throw new SyntaxError(`The "${i}" subprotocol is duplicated`);
    return e.add(i), e;
  }
  Ks.exports = {
    parse: qa
  };
});
var rn = f((lf, tn) => {
  "use strict";

  var Na = require("events"),
    Je = require("http"),
    {
      Duplex: cf
    } = require("stream"),
    {
      createHash: Ma
    } = require("crypto"),
    Ys = rr(),
    z = we(),
    Fa = Xs(),
    Da = ar(),
    {
      GUID: $a,
      kWebSocket: Ua
    } = U(),
    Ga = /^[+/0-9A-Za-z]{22}==$/,
    Qs = 0,
    Zs = 1,
    en = 2,
    cr = class extends Na {
      constructor(e, r) {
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
          WebSocket: Da,
          ...e
        }, e.port == null && !e.server && !e.noServer || e.port != null && (e.server || e.noServer) || e.server && e.noServer) throw new TypeError('One and only one of the "port", "server", or "noServer" options must be specified');
        if (e.port != null ? (this._server = Je.createServer((s, n) => {
          let i = Je.STATUS_CODES[426];
          n.writeHead(426, {
            "Content-Length": i.length,
            "Content-Type": "text/plain"
          }), n.end(i);
        }), this._server.listen(e.port, e.host, e.backlog, r)) : e.server && (this._server = e.server), this._server) {
          let s = this.emit.bind(this, "connection");
          this._removeListeners = Wa(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (n, i, o) => {
              this.handleUpgrade(n, i, o, s);
            }
          });
        }
        e.perMessageDeflate === !0 && (e.perMessageDeflate = {}), e.clientTracking && (this.clients = new Set(), this._shouldEmitClose = !1), this.options = e, this._state = Qs;
      }
      address() {
        if (this.options.noServer) throw new Error('The server is operating in "noServer" mode');
        return this._server ? this._server.address() : null;
      }
      close(e) {
        if (this._state === en) {
          e && this.once("close", () => {
            e(new Error("The server is not running"));
          }), process.nextTick(be, this);
          return;
        }
        if (e && this.once("close", e), this._state !== Zs) if (this._state = Zs, this.options.noServer || this.options.server) this._server && (this._removeListeners(), this._removeListeners = this._server = null), this.clients ? this.clients.size ? this._shouldEmitClose = !0 : process.nextTick(be, this) : process.nextTick(be, this);else {
          let r = this._server;
          this._removeListeners(), this._removeListeners = this._server = null, r.close(() => {
            be(this);
          });
        }
      }
      shouldHandle(e) {
        if (this.options.path) {
          let r = e.url.indexOf("?");
          if ((r !== -1 ? e.url.slice(0, r) : e.url) !== this.options.path) return !1;
        }
        return !0;
      }
      handleUpgrade(e, r, s, n) {
        r.on("error", Js);
        let i = e.headers["sec-websocket-key"],
          o = e.headers.upgrade,
          a = +e.headers["sec-websocket-version"];
        if (e.method !== "GET") {
          K(this, e, r, 405, "Invalid HTTP method");
          return;
        }
        if (o === void 0 || o.toLowerCase() !== "websocket") {
          K(this, e, r, 400, "Invalid Upgrade header");
          return;
        }
        if (i === void 0 || !Ga.test(i)) {
          K(this, e, r, 400, "Missing or invalid Sec-WebSocket-Key header");
          return;
        }
        if (a !== 8 && a !== 13) {
          K(this, e, r, 400, "Missing or invalid Sec-WebSocket-Version header");
          return;
        }
        if (!this.shouldHandle(e)) {
          Ce(r, 400);
          return;
        }
        let c = e.headers["sec-websocket-protocol"],
          l = new Set();
        if (c !== void 0) try {
          l = Fa.parse(c);
        } catch {
          K(this, e, r, 400, "Invalid Sec-WebSocket-Protocol header");
          return;
        }
        let u = e.headers["sec-websocket-extensions"],
          d = {};
        if (this.options.perMessageDeflate && u !== void 0) {
          let p = new z(this.options.perMessageDeflate, !0, this.options.maxPayload);
          try {
            let g = Ys.parse(u);
            g[z.extensionName] && (p.accept(g[z.extensionName]), d[z.extensionName] = p);
          } catch {
            K(this, e, r, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
            return;
          }
        }
        if (this.options.verifyClient) {
          let p = {
            origin: e.headers[`${a === 8 ? "sec-websocket-origin" : "origin"}`],
            secure: !!(e.socket.authorized || e.socket.encrypted),
            req: e
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(p, (g, m, h, _) => {
              if (!g) return Ce(r, m || 401, h, _);
              this.completeUpgrade(d, i, l, e, r, s, n);
            });
            return;
          }
          if (!this.options.verifyClient(p)) return Ce(r, 401);
        }
        this.completeUpgrade(d, i, l, e, r, s, n);
      }
      completeUpgrade(e, r, s, n, i, o, a) {
        if (!i.readable || !i.writable) return i.destroy();
        if (i[Ua]) throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
        if (this._state > Qs) return Ce(i, 503);
        let l = ["HTTP/1.1 101 Switching Protocols", "Upgrade: websocket", "Connection: Upgrade", `Sec-WebSocket-Accept: ${Ma("sha1").update(r + $a).digest("base64")}`],
          u = new this.options.WebSocket(null, void 0, this.options);
        if (s.size) {
          let d = this.options.handleProtocols ? this.options.handleProtocols(s, n) : s.values().next().value;
          d && (l.push(`Sec-WebSocket-Protocol: ${d}`), u._protocol = d);
        }
        if (e[z.extensionName]) {
          let d = e[z.extensionName].params,
            p = Ys.format({
              [z.extensionName]: [d]
            });
          l.push(`Sec-WebSocket-Extensions: ${p}`), u._extensions = e;
        }
        this.emit("headers", l, n), i.write(l.concat(`\r
`).join(`\r
`)), i.removeListener("error", Js), u.setSocket(i, o, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        }), this.clients && (this.clients.add(u), u.on("close", () => {
          this.clients.delete(u), this._shouldEmitClose && !this.clients.size && process.nextTick(be, this);
        })), a(u, n);
      }
    };
  tn.exports = cr;
  function Wa(t, e) {
    for (let r of Object.keys(e)) t.on(r, e[r]);
    return function () {
      for (let s of Object.keys(e)) t.removeListener(s, e[s]);
    };
  }
  function be(t) {
    t._state = en, t.emit("close");
  }
  function Js() {
    this.destroy();
  }
  function Ce(t, e, r, s) {
    r = r || Je.STATUS_CODES[e], s = {
      Connection: "close",
      "Content-Type": "text/html",
      "Content-Length": Buffer.byteLength(r),
      ...s
    }, t.once("finish", t.destroy), t.end(`HTTP/1.1 ${e} ${Je.STATUS_CODES[e]}\r
` + Object.keys(s).map(n => `${n}: ${s[n]}`).join(`\r
`) + `\r
\r
` + r);
  }
  function K(t, e, r, s, n) {
    if (t.listenerCount("wsClientError")) {
      let i = new Error(n);
      Error.captureStackTrace(i, K), t.emit("wsClientError", i, r, e);
    } else Ce(r, s, n);
  }
});
var fn = f((mf, un) => {
  "use strict";

  var {
      Transform: Xa
    } = require("stream"),
    {
      StringDecoder: Ya
    } = require("string_decoder"),
    j = Symbol("last"),
    rt = Symbol("decoder");
  function Qa(t, e, r) {
    let s;
    if (this.overflow) {
      if (s = this[rt].write(t).split(this.matcher), s.length === 1) return r();
      s.shift(), this.overflow = !1;
    } else this[j] += this[rt].write(t), s = this[j].split(this.matcher);
    this[j] = s.pop();
    for (let n = 0; n < s.length; n++) try {
      ln(this, this.mapper(s[n]));
    } catch (i) {
      return r(i);
    }
    if (this.overflow = this[j].length > this.maxLength, this.overflow && !this.skipOverflow) {
      r(new Error("maximum buffer reached"));
      return;
    }
    r();
  }
  function Za(t) {
    if (this[j] += this[rt].end(), this[j]) try {
      ln(this, this.mapper(this[j]));
    } catch (e) {
      return t(e);
    }
    t();
  }
  function ln(t, e) {
    e !== void 0 && t.push(e);
  }
  function cn(t) {
    return t;
  }
  function Ja(t, e, r) {
    switch (t = t || /\r?\n/, e = e || cn, r = r || {}, arguments.length) {
      case 1:
        typeof t == "function" ? (e = t, t = /\r?\n/) : typeof t == "object" && !(t instanceof RegExp) && !t[Symbol.split] && (r = t, t = /\r?\n/);
        break;
      case 2:
        typeof t == "function" ? (r = e, e = t, t = /\r?\n/) : typeof e == "object" && (r = e, e = cn);
    }
    r = Object.assign({}, r), r.autoDestroy = !0, r.transform = Qa, r.flush = Za, r.readableObjectMode = !0;
    let s = new Xa(r);
    return s[j] = "", s[rt] = new Ya("utf8"), s.matcher = t, s.mapper = e, s.maxLength = r.maxLength, s.skipOverflow = r.skipOverflow || !1, s.overflow = !1, s._destroy = function (n, i) {
      this._writableState.errorEmitted = !1, i(n);
    }, s;
  }
  un.exports = Ja;
});
var F = f(v => {
  "use strict";

  Object.defineProperty(v, "__esModule", {
    value: !0
  });
  v.findWindowsCandidates = v.sort = v.preferredEdgePath = v.preferredFirefoxPath = v.preferredChromePath = v.escapeRegexSpecialChars = v.canAccess = void 0;
  var rc = require("path");
  async function Te({
    access: t
  }, e) {
    if (!e) return !1;
    try {
      return await t(e), !0;
    } catch {
      return !1;
    }
  }
  v.canAccess = Te;
  var sc = "/\\.?*()^${}|[]+";
  function nc(t, e) {
    let r = sc.split("").filter(n => !e || e.indexOf(n) < 0).join("").replace(/[\\\]]/g, "\\$&"),
      s = new RegExp(`[${r}]`, "g");
    return t.replace(s, "\\$&");
  }
  v.escapeRegexSpecialChars = nc;
  async function ic(t, e) {
    if (await Te(t, e.CHROME_PATH)) return e.CHROME_PATH;
  }
  v.preferredChromePath = ic;
  async function oc(t, e) {
    if (await Te(t, e.FIREFOX_PATH)) return e.FIREFOX_PATH;
  }
  v.preferredFirefoxPath = oc;
  async function ac(t, e) {
    if (await Te(t, e.EDGE_PATH)) return e.EDGE_PATH;
  }
  v.preferredEdgePath = ac;
  function cc(t, e) {
    return [...t].filter(s => !!s).map(s => {
      let n = e.find(i => i.regex.test(s));
      return n ? {
        path: s,
        weight: n.weight,
        quality: n.quality
      } : {
        path: s,
        weight: 10,
        quality: "dev"
      };
    }).sort((s, n) => n.weight - s.weight).map(s => ({
      path: s.path,
      quality: s.quality
    }));
  }
  v.sort = cc;
  async function lc(t, e, r) {
    let s = [t.LOCALAPPDATA, t.PROGRAMFILES, t["PROGRAMFILES(X86)"]].filter(i => !!i),
      n = [];
    for (let i of s) for (let o of r) {
      let a = rc.win32.join(i, o.name);
      n.push(Te(e, a).then(c => c ? {
        path: a,
        quality: o.type
      } : void 0));
    }
    return (await Promise.all(n)).filter(i => !!i);
  }
  v.findWindowsCandidates = lc;
});
var at = f(ot => {
  "use strict";

  Object.defineProperty(ot, "__esModule", {
    value: !0
  });
  ot.DarwinFinderBase = void 0;
  var uc = require("path"),
    fc = require("fs"),
    fr = F(),
    _n = /( \(0x[a-f0-9]+\))/,
    dr = class {
      constructor(e = process.env, r = fc.promises, s = s) {
        this.env = e, this.fs = r, this.execa = s, this.lsRegisterCommand = "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/LaunchServices.framework/Versions/A/Support/lsregister -dump", this.wellKnownPaths = [];
      }
      async findWhere(e) {
        for (let r of this.wellKnownPaths) if (e(r) && (await (0, fr.canAccess)(this.fs, r.path))) return r;
        return (await this.findAll()).find(e);
      }
      findAll() {
        var e;
        return (e = this.foundAll) !== null && e !== void 0 || (this.foundAll = this.findAllInner()), this.foundAll;
      }
      async findLaunchRegisteredApps(e, r, s) {
        let {
            stdout: n
          } = await this.execa.command(`${this.lsRegisterCommand} | awk 'tolower($0) ~ /${e.toLowerCase()}${_n.source}?$/ { $1=""; print $0 }'`, {
            shell: !0,
            stdio: "pipe"
          }),
          i = [...r, ...n.split(`
`).map(c => c.trim().replace(_n, ""))].filter(c => !!c),
          o = this.getPreferredPath();
        o && i.push(o);
        let a = new Set();
        for (let c of i) for (let l of s) {
          let u = uc.posix.join(c.trim(), l);
          try {
            await this.fs.access(u), a.add(u);
          } catch {}
        }
        return a;
      }
      createPriorities(e) {
        let r = this.env.HOME && (0, fr.escapeRegexSpecialChars)(this.env.HOME),
          s = this.getPreferredPath(),
          n = e.reduce((i, o) => [...i, {
            regex: new RegExp(`^/Applications/.*${o.name}`),
            weight: o.weight + 100,
            quality: o.quality
          }, {
            regex: new RegExp(`^${r}/Applications/.*${o.name}`),
            weight: o.weight,
            quality: o.quality
          }, {
            regex: new RegExp(`^/Volumes/.*${o.name}`),
            weight: o.weight - 100,
            quality: o.quality
          }], []);
        return s && n.unshift({
          regex: new RegExp((0, fr.escapeRegexSpecialChars)(s)),
          weight: 151,
          quality: "custom"
        }), n;
      }
    };
  ot.DarwinFinderBase = dr;
});