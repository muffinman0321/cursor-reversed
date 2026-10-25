49038(e, t, r) {
      "use strict";

      const n = r(24434),
        s = r(65692),
        o = r(58611),
        i = r(69278),
        a = r(64756),
        {
          randomBytes: c,
          createHash: l
        } = r(76982),
        {
          Duplex: u,
          Readable: d
        } = r(2203),
        {
          URL: p
        } = r(87016),
        m = r(31293),
        h = r(87492),
        f = r(35100),
        {
          isBlob: g
        } = r(16818),
        {
          BINARY_TYPES: y,
          CLOSE_TIMEOUT: w,
          EMPTY_BUFFER: v,
          GUID: _,
          kForOnEventAttribute: b,
          kListener: S,
          kStatusCode: k,
          kWebSocket: I,
          NOOP: x
        } = r(78864),
        {
          EventTarget: {
            addEventListener: E,
            removeEventListener: C
          }
        } = r(86555),
        {
          format: T,
          parse: P
        } = r(67592),
        {
          toBuffer: A
        } = r(39796),
        J = Symbol("kAborted"),
        R = [8, 13],
        B = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"],
        M = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
      class q extends n {
        constructor(e, t, r) {
          super(), this._binaryType = y[0], this._closeCode = 1006, this._closeFrameReceived = !1, this._closeFrameSent = !1, this._closeMessage = v, this._closeTimer = null, this._errorEmitted = !1, this._extensions = {}, this._paused = !1, this._protocol = "", this._readyState = q.CONNECTING, this._receiver = null, this._sender = null, this._socket = null, null !== e ? (this._bufferedAmount = 0, this._isServer = !1, this._redirects = 0, void 0 === t ? t = [] : Array.isArray(t) || ("object" == typeof t && null !== t ? (r = t, t = []) : t = [t]), O(this, e, t, r)) : (this._autoPong = r.autoPong, this._closeTimeout = r.closeTimeout, this._isServer = !0);
        }
        get binaryType() {
          return this._binaryType;
        }
        set binaryType(e) {
          y.includes(e) && (this._binaryType = e, this._receiver && (this._receiver._binaryType = e));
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
        setSocket(e, t, r) {
          const n = new h({
              allowSynchronousEvents: r.allowSynchronousEvents,
              binaryType: this.binaryType,
              extensions: this._extensions,
              isServer: this._isServer,
              maxBufferedChunks: r.maxBufferedChunks,
              maxFragments: r.maxFragments,
              maxPayload: r.maxPayload,
              skipUTF8Validation: r.skipUTF8Validation
            }),
            s = new f(e, this._extensions, r.generateMask);
          this._receiver = n, this._sender = s, this._socket = e, n[I] = this, s[I] = this, e[I] = this, n.on("conclude", L), n.on("drain", j), n.on("error", G), n.on("message", H), n.on("ping", W), n.on("pong", K), s.onerror = Y, e.setTimeout && e.setTimeout(0), e.setNoDelay && e.setNoDelay(), t.length > 0 && e.unshift(t), e.on("close", Q), e.on("data", X), e.on("end", ee), e.on("error", te), this._readyState = q.OPEN, this.emit("open");
        }
        emitClose() {
          if (!this._socket) return this._readyState = q.CLOSED, void this.emit("close", this._closeCode, this._closeMessage);
          this._extensions[m.extensionName] && this._extensions[m.extensionName].cleanup(), this._receiver.removeAllListeners(), this._readyState = q.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
        }
        close(e, t) {
          if (this.readyState !== q.CLOSED) if (this.readyState !== q.CONNECTING) this.readyState !== q.CLOSING ? (this._readyState = q.CLOSING, this._sender.close(e, t, !this._isServer, e => {
            e || (this._closeFrameSent = !0, (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end());
          }), Z(this)) : this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end();else {
            const e = "WebSocket was closed before the connection was established";
            F(this, this._req, e);
          }
        }
        pause() {
          this.readyState !== q.CONNECTING && this.readyState !== q.CLOSED && (this._paused = !0, this._socket.pause());
        }
        ping(e, t, r) {
          if (this.readyState === q.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          "function" == typeof e ? (r = e, e = t = void 0) : "function" == typeof t && (r = t, t = void 0), "number" == typeof e && (e = e.toString()), this.readyState === q.OPEN ? (void 0 === t && (t = !this._isServer), this._sender.ping(e || v, t, r)) : $(this, e, r);
        }
        pong(e, t, r) {
          if (this.readyState === q.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          "function" == typeof e ? (r = e, e = t = void 0) : "function" == typeof t && (r = t, t = void 0), "number" == typeof e && (e = e.toString()), this.readyState === q.OPEN ? (void 0 === t && (t = !this._isServer), this._sender.pong(e || v, t, r)) : $(this, e, r);
        }
        resume() {
          this.readyState !== q.CONNECTING && this.readyState !== q.CLOSED && (this._paused = !1, this._receiver._writableState.needDrain || this._socket.resume());
        }
        send(e, t, r) {
          if (this.readyState === q.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
          if ("function" == typeof t && (r = t, t = {}), "number" == typeof e && (e = e.toString()), this.readyState !== q.OPEN) return void $(this, e, r);
          const n = {
            binary: "string" != typeof e,
            mask: !this._isServer,
            compress: !0,
            fin: !0,
            ...t
          };
          this._extensions[m.extensionName] || (n.compress = !1), this._sender.send(e || v, n, r);
        }
        terminate() {
          if (this.readyState !== q.CLOSED) if (this.readyState !== q.CONNECTING) this._socket && (this._readyState = q.CLOSING, this._socket.destroy());else {
            const e = "WebSocket was closed before the connection was established";
            F(this, this._req, e);
          }
        }
      }
      function O(e, t, r, n) {
        const i = {
          allowSynchronousEvents: !0,
          autoPong: !0,
          closeTimeout: w,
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
        if (e._autoPong = i.autoPong, e._closeTimeout = i.closeTimeout, !R.includes(i.protocolVersion)) throw new RangeError(`Unsupported protocol version: ${i.protocolVersion} (supported versions: ${R.join(", ")})`);
        let a;
        if (t instanceof p) a = t;else try {
          a = new p(t);
        } catch {
          throw new SyntaxError(`Invalid URL: ${t}`);
        }
        "http:" === a.protocol ? a.protocol = "ws:" : "https:" === a.protocol && (a.protocol = "wss:"), e._url = a.href;
        const u = "wss:" === a.protocol,
          d = "ws+unix:" === a.protocol;
        let h;
        if ("ws:" === a.protocol || u || d ? d && !a.pathname ? h = "The URL's pathname is empty" : a.hash && (h = "The URL contains a fragment identifier") : h = 'The URL\'s protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"', h) {
          const t = new SyntaxError(h);
          if (0 === e._redirects) throw t;
          return void D(e, t);
        }
        const f = u ? 443 : 80,
          g = c(16).toString("base64"),
          y = u ? s.request : o.request,
          v = new Set();
        let b, S;
        if (i.createConnection = i.createConnection || (u ? U : N), i.defaultPort = i.defaultPort || f, i.port = a.port || f, i.host = a.hostname.startsWith("[") ? a.hostname.slice(1, -1) : a.hostname, i.headers = {
          ...i.headers,
          "Sec-WebSocket-Version": i.protocolVersion,
          "Sec-WebSocket-Key": g,
          Connection: "Upgrade",
          Upgrade: "websocket"
        }, i.path = a.pathname + a.search, i.timeout = i.handshakeTimeout, i.perMessageDeflate && (b = new m({
          ...i.perMessageDeflate,
          isServer: !1,
          maxPayload: i.maxPayload
        }), i.headers["Sec-WebSocket-Extensions"] = T({
          [m.extensionName]: b.offer()
        })), r.length) {
          for (const e of r) {
            if ("string" != typeof e || !M.test(e) || v.has(e)) throw new SyntaxError("An invalid or duplicated subprotocol was specified");
            v.add(e);
          }
          i.headers["Sec-WebSocket-Protocol"] = r.join(",");
        }
        if (i.origin && (i.protocolVersion < 13 ? i.headers["Sec-WebSocket-Origin"] = i.origin : i.headers.Origin = i.origin), (a.username || a.password) && (i.auth = `${a.username}:${a.password}`), d) {
          const e = i.path.split(":");
          i.socketPath = e[0], i.path = e[1];
        }
        if (i.followRedirects) {
          if (0 === e._redirects) {
            e._originalIpc = d, e._originalSecure = u, e._originalHostOrSocketPath = d ? i.socketPath : a.host;
            const t = n && n.headers;
            if (n = {
              ...n,
              headers: {}
            }, t) for (const [e, r] of Object.entries(t)) n.headers[e.toLowerCase()] = r;
          } else if (0 === e.listenerCount("redirect")) {
            const t = d ? !!e._originalIpc && i.socketPath === e._originalHostOrSocketPath : !e._originalIpc && a.host === e._originalHostOrSocketPath;
            (!t || e._originalSecure && !u) && (delete i.headers.authorization, delete i.headers.cookie, t || delete i.headers.host, i.auth = void 0);
          }
          i.auth && !n.headers.authorization && (n.headers.authorization = "Basic " + Buffer.from(i.auth).toString("base64")), S = e._req = y(i), e._redirects && e.emit("redirect", e.url, S);
        } else S = e._req = y(i);
        i.timeout && S.on("timeout", () => {
          F(e, S, "Opening handshake has timed out");
        }), S.on("error", t => {
          null === S || S[J] || (S = e._req = null, D(e, t));
        }), S.on("response", s => {
          const o = s.headers.location,
            a = s.statusCode;
          if (o && i.followRedirects && a >= 300 && a < 400) {
            if (++e._redirects > i.maxRedirects) return void F(e, S, "Maximum redirects exceeded");
            let s;
            S.abort();
            try {
              s = new p(o, t);
            } catch (t) {
              const r = new SyntaxError(`Invalid URL: ${o}`);
              return void D(e, r);
            }
            O(e, s, r, n);
          } else e.emit("unexpected-response", S, s) || F(e, S, `Unexpected server response: ${s.statusCode}`);
        }), S.on("upgrade", (t, r, n) => {
          if (e.emit("upgrade", t), e.readyState !== q.CONNECTING) return;
          S = e._req = null;
          const s = t.headers.upgrade;
          if (void 0 === s || "websocket" !== s.toLowerCase()) return void F(e, r, "Invalid Upgrade header");
          const o = l("sha1").update(g + _).digest("base64");
          if (t.headers["sec-websocket-accept"] !== o) return void F(e, r, "Invalid Sec-WebSocket-Accept header");
          const a = t.headers["sec-websocket-protocol"];
          let c;
          if (void 0 !== a ? v.size ? v.has(a) || (c = "Server sent an invalid subprotocol") : c = "Server sent a subprotocol but none was requested" : v.size && (c = "Server sent no subprotocol"), c) return void F(e, r, c);
          a && (e._protocol = a);
          const u = t.headers["sec-websocket-extensions"];
          if (void 0 !== u) {
            if (!b) {
              return void F(e, r, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
            }
            let t;
            try {
              t = P(u);
            } catch (t) {
              return void F(e, r, "Invalid Sec-WebSocket-Extensions header");
            }
            const n = Object.keys(t);
            if (1 !== n.length || n[0] !== m.extensionName) {
              return void F(e, r, "Server indicated an extension that was not requested");
            }
            try {
              b.accept(t[m.extensionName]);
            } catch (t) {
              return void F(e, r, "Invalid Sec-WebSocket-Extensions header");
            }
            e._extensions[m.extensionName] = b;
          }
          e.setSocket(r, n, {
            allowSynchronousEvents: i.allowSynchronousEvents,
            generateMask: i.generateMask,
            maxBufferedChunks: i.maxBufferedChunks,
            maxFragments: i.maxFragments,
            maxPayload: i.maxPayload,
            skipUTF8Validation: i.skipUTF8Validation
          });
        }), i.finishRequest ? i.finishRequest(S, e) : S.end();
      }
      function D(e, t) {
        e._readyState = q.CLOSING, e._errorEmitted = !0, e.emit("error", t), e.emitClose();
      }
      function N(e) {
        return e.path = e.socketPath, i.connect(e);
      }
      function U(e) {
        return e.path = void 0, e.servername || "" === e.servername || (e.servername = i.isIP(e.host) ? "" : e.host), a.connect(e);
      }
      function F(e, t, r) {
        e._readyState = q.CLOSING;
        const n = new Error(r);
        Error.captureStackTrace(n, F), t.setHeader ? (t[J] = !0, t.abort(), t.socket && !t.socket.destroyed && t.socket.destroy(), process.nextTick(D, e, n)) : (t.destroy(n), t.once("error", e.emit.bind(e, "error")), t.once("close", e.emitClose.bind(e)));
      }
      function $(e, t, r) {
        if (t) {
          const r = g(t) ? t.size : A(t).length;
          e._socket ? e._sender._bufferedBytes += r : e._bufferedAmount += r;
        }
        if (r) {
          const t = new Error(`WebSocket is not open: readyState ${e.readyState} (${B[e.readyState]})`);
          process.nextTick(r, t);
        }
      }
      function L(e, t) {
        const r = this[I];
        r._closeFrameReceived = !0, r._closeMessage = t, r._closeCode = e, void 0 !== r._socket[I] && (r._socket.removeListener("data", X), process.nextTick(V, r._socket), 1005 === e ? r.close() : r.close(e, t));
      }
      function j() {
        const e = this[I];
        e.isPaused || e._socket.resume();
      }
      function G(e) {
        const t = this[I];
        void 0 !== t._socket[I] && (t._socket.removeListener("data", X), process.nextTick(V, t._socket), t.close(e[k])), t._errorEmitted || (t._errorEmitted = !0, t.emit("error", e));
      }
      function z() {
        this[I].emitClose();
      }
      function H(e, t) {
        this[I].emit("message", e, t);
      }
      function W(e) {
        const t = this[I];
        t._autoPong && t.pong(e, !this._isServer, x), t.emit("ping", e);
      }
      function K(e) {
        this[I].emit("pong", e);
      }
      function V(e) {
        e.resume();
      }
      function Y(e) {
        const t = this[I];
        t.readyState !== q.CLOSED && (t.readyState === q.OPEN && (t._readyState = q.CLOSING, Z(t)), this._socket.end(), t._errorEmitted || (t._errorEmitted = !0, t.emit("error", e)));
      }
      function Z(e) {
        e._closeTimer = setTimeout(e._socket.destroy.bind(e._socket), e._closeTimeout);
      }
      function Q() {
        const e = this[I];
        if (this.removeListener("close", Q), this.removeListener("data", X), this.removeListener("end", ee), e._readyState = q.CLOSING, !this._readableState.endEmitted && !e._closeFrameReceived && !e._receiver._writableState.errorEmitted && 0 !== this._readableState.length) {
          const t = this.read(this._readableState.length);
          e._receiver.write(t);
        }
        e._receiver.end(), this[I] = void 0, clearTimeout(e._closeTimer), e._receiver._writableState.finished || e._receiver._writableState.errorEmitted ? e.emitClose() : (e._receiver.on("error", z), e._receiver.on("finish", z));
      }
      function X(e) {
        this[I]._receiver.write(e) || this.pause();
      }
      function ee() {
        const e = this[I];
        e._readyState = q.CLOSING, e._receiver.end(), this.end();
      }
      function te() {
        const e = this[I];
        this.removeListener("error", te), this.on("error", x), e && (e._readyState = q.CLOSING, this.destroy());
      }
      Object.defineProperty(q, "CONNECTING", {
        enumerable: !0,
        value: B.indexOf("CONNECTING")
      }), Object.defineProperty(q.prototype, "CONNECTING", {
        enumerable: !0,
        value: B.indexOf("CONNECTING")
      }), Object.defineProperty(q, "OPEN", {
        enumerable: !0,
        value: B.indexOf("OPEN")
      }), Object.defineProperty(q.prototype, "OPEN", {
        enumerable: !0,
        value: B.indexOf("OPEN")
      }), Object.defineProperty(q, "CLOSING", {
        enumerable: !0,
        value: B.indexOf("CLOSING")
      }), Object.defineProperty(q.prototype, "CLOSING", {
        enumerable: !0,
        value: B.indexOf("CLOSING")
      }), Object.defineProperty(q, "CLOSED", {
        enumerable: !0,
        value: B.indexOf("CLOSED")
      }), Object.defineProperty(q.prototype, "CLOSED", {
        enumerable: !0,
        value: B.indexOf("CLOSED")
      }), ["binaryType", "bufferedAmount", "extensions", "isPaused", "protocol", "readyState", "url"].forEach(e => {
        Object.defineProperty(q.prototype, e, {
          enumerable: !0
        });
      }), ["open", "error", "close", "message"].forEach(e => {
        Object.defineProperty(q.prototype, `on${e}`, {
          enumerable: !0,
          get() {
            for (const t of this.listeners(e)) if (t[b]) return t[S];
            return null;
          },
          set(t) {
            for (const t of this.listeners(e)) if (t[b]) {
              this.removeListener(e, t);
              break;
            }
            "function" == typeof t && this.addEventListener(e, t, {
              [b]: !0
            });
          }
        });
      }), q.prototype.addEventListener = E, q.prototype.removeEventListener = C, e.exports = q;
    },
    13920(e, t, r) {
      "use strict";

      r.d(t, {
        X7: () => s
      });
      const n = {
        symbol: Symbol.for("cursor.agentStreamMetadata"),
        defaultValue: void 0
      };
      var s = (e => (e.GetCachedServerConfig = "aiServerConfigService.getCachedServerConfig", e))(s || {}),
        o = (e => (e.FREE = "free", e.PRO = "pro", e.PRO_PLUS = "pro_plus", e.ENTERPRISE = "enterprise", e.FREE_TRIAL = "free_trial", e.ULTRA = "ultra", e.PRO_STUDENT = "pro_student", e.EXPRESS = "express", e.PREMIUM = "premium", e.PLUS = "plus", e.SUPER = "super", e.UNIFIED_ULTRA = "unified_ultra", e))(o || {});
      new Set(Object.values(o));
      r.d(t, ["ak", 0, "cursor.general.disableHttp1SSE", "db", 0, "cursor.general.disableHttp2", "zN", 0, n]);
    },
    77273(e, t, r) {
      "use strict";

      r.d(t, {
        L: () => s,
        o: () => o
      });
      var n = r(13920);
      function s(e, t) {
        return e.get(n.zN)?.conversationId ?? t;
      }
      function o(e, t) {
        return e.get(n.zN)?.composerId ?? t;
      }
    },
    38669(e, t, r) {
      "use strict";

      r.d(t, {
        r: () => s
      });
      const n = "hosted_mcp_routing_enabled";
      async function s(e) {
        try {
          return !0 === (await e.checkFeatureGate(n, {
            disableExposureLog: !0
          }));
        } catch {
          return !1;
        }
      }
      r.d(t, ["Y", 0, n]);
    },
    64472(e, t, r) {
      "use strict";

      r.d(t, {
        b: () => i
      });
      var n = r(91398);
      const s = {
          disableConsoleFallback: !0
        },
        o = (async () => {
          try {
            return await n.cursor.checkFeatureGate("mcp_structured_logging");
          } catch {
            return !1;
          }
        })();
      function i(e) {
        var t;
        t = () => {
          n.cursor.logStructuredInfo("mcp", e.message, {
            mcpMeta: {
              ...e.metadata,
              subkey: e.subkey,
              mcp_version: "snapshots"
            }
          }, s);
        }, o.then(e => {
          e && t();
        });
      }
    },
    15599(e, t, r) {
      "use strict";

      r.d(t, {
        A: () => c,
        K: () => a
      });
      var n = r(98875),
        s = r(13920),
        o = r(91398),
        i = r(77273);
      function a(e) {
        const t = (0, n.mJ)(e),
          r = e.get(s.zN);
        return {
          spanContext: t ? {
            traceId: t.traceId,
            spanId: t.spanId,
            traceFlags: t.traceFlags
          } : void 0,
          name: e.name,
          conversationId: (0, i.L)(e, r?.conversationId),
          composerId: (0, i.o)(e, r?.composerId)
        };
      }
      function c(e) {
        const t = a(e),
          r = new o.CancellationTokenSource(),
          n = () => {
            r.cancel();
          };
        return e.signal.aborted ? r.cancel() : e.signal.addEventListener("abort", n), {
          serializableContext: t,
          cancellationTokenSource: r,
          dispose: () => {
            e.signal.removeEventListener("abort", n), r.dispose();
          }
        };
      }
    },
    42358(e, t, r) {
      "use strict";

      function n(e, t, r) {
        const n = e.get(t);
        e.set(t, r), n?.();
      }
      function s(e, t) {
        const r = e.get(t);
        return void 0 !== r && e.delete(t), r;
      }
      function o(e, t, r) {
        let n = e.get(t);
        void 0 === n && (n = {
          value: r(),
          refs: 0
        }, e.set(t, n)), n.refs += 1;
        const s = n;
        let o = !1;
        return {
          get value() {
            return s.value;
          },
          release() {
            o || (o = !0, e.get(t) === s && (s.refs -= 1, s.refs <= 0 && (e.delete(t), s.value.dispose())));
          }
        };
      }
      r.d(t, {
        B4: () => o,
        Dp: () => n,
        Qr: () => s
      });
    },
    46862(e, t, r) {
      "use strict";

      function n(e, t) {
        return void 0 !== e ? [...e] : (r = t, r?.map(e => e.uri.fsPath) ?? []);
        var r;
      }
      function s(e, t) {
        return 0 === e.length ? [t] : [...e];
      }
      r.d(t, {
        BS: () => n,
        En: () => s
      });
      const o = s;
      r.d(t, ["x3", 0, o]);
    },
    14521(e, t, r) {
      "use strict";

      r.d(t, {
        eA: () => s,
        y2: () => o,
        yT: () => i
      });
      function n(e) {
        return !0 === e.logger?.startsWith("@anysphere/agent-client:");
      }
      function s(e, t) {
        return {
          log: (r, s) => {
            n(s) ? t(s) : e.log(r, s);
          }
        };
      }
      function o(e) {
        return {
          log: (t, r) => {
            const s = n(r);
            s && e.structuredTransport(r);
            const o = function (e) {
                return "storage" === e.metadata?.component;
              }(r) ? e.storageChannel : void 0,
              i = "info" === r.level && ("Selected Agent Host turn runtime" === r.message || "UX stats client gate agent_host_replace_re2js" === r.message || function (e) {
                return "placement-routing-mcp:call" === e.logger;
              }(r));
            if (void 0 === o && "error" !== r.level && "warn" !== r.level && !i) return;
            const a = o ?? e.channel;
            let c = "";
            if (void 0 !== r.metadata && Object.keys(r.metadata).length > 0) try {
              c = ` ${JSON.stringify(r.metadata)}`;
            } catch {
              c = " [metadata not serializable]";
            }
            const l = `${r.message}${c}`;
            "error" === r.level ? (a.error(l, r.error), s || e.structuredError(r.message, r.error instanceof Error ? r.error : void 0, r.metadata)) : "warn" === r.level ? (a.warn(l), s || e.structuredWarn(r.message, r.metadata)) : "debug" === r.level && void 0 !== o ? o.debug(l) : a.info(l);
          }
        };
      }
      function i(e, t) {
        return e ?? t;
      }
    },
    30306(e, t, r) {
      "use strict";

      r.d(t, {
        EW: () => _,
        H1: () => b,
        M$: () => l,
        QE: () => a,
        km: () => p,
        so: () => c
      });
      var n = r(91398);
      const s = "agent_exec",
        o = "agent_host",
        i = {
          disableConsoleFallback: !0
        };
      function a(e) {
        return {
          ...e,
          subkey: o
        };
      }
      function c(e) {
        l("transport", e.level, e.message, e.metadata, e.error);
      }
      function l(e, t, r, s, a) {
        const c = {
          ...s,
          runtime: o
        };
        try {
          switch (t) {
            case "debug":
              n.cursor.logStructuredDebug(e, r, c, i);
              break;
            case "info":
              n.cursor.logStructuredInfo(e, r, c, i);
              break;
            case "warn":
              n.cursor.logStructuredWarn(e, r, c, i);
              break;
            case "error":
              n.cursor.logStructuredError(e, r, a instanceof Error ? a : void 0, c, i);
          }
        } catch {}
      }
      let u;
      function d() {
        return void 0 === u && (u = n.window.createOutputChannel("Cursor Agent Host", {
          log: !0
        })), u;
      }
      function p() {
        return d();
      }
      const m = {
        trace(e) {
          d().trace(e);
        },
        isTraceEnabled() {
          const e = d().logLevel;
          return e !== n.LogLevel.Off && e <= n.LogLevel.Trace;
        },
        info(e) {
          d().info(e);
        },
        warn(e) {
          d().warn(e);
        },
        error(e, t) {
          const r = d();
          t instanceof Error ? r.error(t, e) : void 0 !== t ? r.error(`${e}: ${String(t)}`) : r.error(e);
        },
        dispose() {
          u?.dispose(), u = void 0;
        }
      };
      let h;
      function f() {
        return h ??= n.window.createOutputChannel("Cursor Agent Host Network", {
          log: !0
        }), h;
      }
      const g = {
        trace(e, ...t) {
          f().trace(e, ...t);
        },
        debug(e, ...t) {
          f().debug(e, ...t);
        },
        info(e, ...t) {
          f().info(e, ...t);
        },
        warn(e, ...t) {
          f().warn(e, ...t);
        },
        error(e, ...t) {
          f().error(e, ...t);
        },
        dispose() {
          h?.dispose(), h = void 0;
        }
      };
      let y;
      function w() {
        return void 0 === y && (y = n.window.createOutputChannel("Cursor Agent Host Storage", {
          log: !0
        })), y;
      }
      const v = {
        debug(e) {
          w().debug(e);
        },
        info(e) {
          w().info(e);
        },
        warn(e) {
          w().warn(e);
        },
        error(e, t) {
          const r = w();
          t instanceof Error ? r.error(t, e) : void 0 !== t ? r.error(`${e}: ${String(t)}`) : r.error(e);
        },
        dispose() {
          y?.dispose(), y = void 0;
        }
      };
      function _(e, t) {
        if (m.error(e, t), function (e, t) {
          try {
            n.cursor.logStructuredError(s, e, t instanceof Error ? t : void 0, a(), i);
          } catch {}
        }(e, t), void 0 !== t) throw t;
        throw new Error(e);
      }
      async function b(e, t) {
        try {
          return await t();
        } catch (t) {
          _(e, t);
        }
      }
      r.d(t, ["Wo", 0, g, "XX", 0, s, "bn", 0, i, "gW", 0, m, "nx", 0, v]);
    },
    71385(e, t, r) {
      "use strict";

      r.d(t, {
        createLiveExecRuntime: () => c
      });
      var n = r(91398),
        s = r(30306);
      const o = "cursor-agent-exec registered an invalid agent runtime handle",
        i = "anysphere.cursor-agent-exec";
      function a() {
        const e = n.extensions.getExtension(i);
        return void 0 === e ? Promise.reject(new Error(`${i} is not running in this extension host`)) : e.activate();
      }
      async function c(e = {}) {
        const t = e.acquire ?? (() => n.cursor.acquireAgentHostRuntime()),
          r = e.reporting ?? function () {
            const e = void 0 !== n.env.remoteName ? "true" : "false";
            return {
              onSlowAcquire: (t, r) => {
                s.gW.warn(`Still waiting for cursor-agent-exec to register the agent runtime after ${t}ms (report ${r})`), n.cursor.logStructuredWarn(s.XX, "Still waiting for cursor-agent-exec to register the agent runtime", (0, s.QE)({
                  waitedMs: t,
                  ordinal: r,
                  remote: e
                }), s.bn);
              },
              onAcquired: (t, r) => {
                n.cursor.metricsDistribution({
                  stat: "agent_host.exec_runtime_acquire_ms",
                  value: t,
                  tags: {
                    slow: r ? "true" : "false",
                    remote: e
                  }
                });
              }
            };
          }(),
          c = e.slowAcquireReportIntervalMs ?? 6e4,
          l = Date.now();
        let u = 0;
        const d = setInterval(() => {
          u++, r.onSlowAcquire(Date.now() - l, u), u >= 10 && clearInterval(d);
        }, c);
        let p;
        try {
          p = await Promise.race([t(), new Promise((e, t) => {
            Promise.resolve().then(a).then(void 0, e => {
              const r = e instanceof Error ? e : new Error(`${i} failed to activate: ${String(e)}`);
              setTimeout(() => t(r), 0);
            });
          })]);
        } finally {
          clearInterval(d);
        }
        if (r.onAcquired(Date.now() - l, u > 0), !function (e) {
          return "object" == typeof e && null !== e;
        }(m = p) || "function" != typeof m.activate || "function" != typeof m.deactivate || "function" != typeof m.getGitExecutor || "function" != typeof m.getMcpProvider || "function" != typeof m.createAgentHostResourceProvider || "string" != typeof m.extensionPath) throw new Error(o);
        var m;
        return function (e) {
          return {
            extensionPath: e.extensionPath,
            activate: (t, r) => e.activate(t, r),
            deactivate: () => e.deactivate(),
            getGitExecutor: () => e.getGitExecutor(),
            getMcpProvider: () => e.getMcpProvider(),
            createAgentHostResourceProvider: t => e.createAgentHostResourceProvider(t)
          };
        }(p);
      }
      r.d(t, ["oD", 0, o]);
    },
    60677(e) {
      "use strict";

      e.exports = require("../../cursor-agent-exec/dist/node_modules/better-sqlite3");
    },
    55461(e) {
      "use strict";

      e.exports = require("../../cursor-agent-exec/dist/node_modules/tree-sitter");
    },
    80686(e) {
      "use strict";

      e.exports = require("../../cursor-agent-exec/dist/node_modules/tree-sitter-bash");
    },
    89018(e) {
      "use strict";

      e.exports = require("@vscode/proxy-agent");
    },
    1962(e) {
      "use strict";

      e.exports = require("bufferutil");
    },
    41503(e) {
      "use strict";

      e.exports = require("esbuild-wasm");
    },
    59899(e) {
      "use strict";

      e.exports = require("typescript");
    },
    26809(e) {
      "use strict";

      e.exports = require("utf-8-validate");
    },
    91398(e) {
      "use strict";

      e.exports = require("vscode");
    },
    42613(e) {
      "use strict";

      e.exports = require("assert");
    },
    20181(e) {
      "use strict";

      e.exports = require("buffer");
    },
    35317(e) {
      "use strict";

      e.exports = require("child_process");
    },
    76982(e) {
      "use strict";

      e.exports = require("crypto");
    },
    24434(e) {
      "use strict";

      e.exports = require("events");
    },
    79896(e) {
      "use strict";

      e.exports = require("fs");
    },
    91943(e) {
      "use strict";

      e.exports = require("fs/promises");
    },
    58611(e) {
      "use strict";

      e.exports = require("http");
    },
    65692(e) {
      "use strict";

      e.exports = require("https");
    },
    69278(e) {
      "use strict";

      e.exports = require("net");
    },
    56970(e) {
      "use strict";

      e.exports = require("node:assert");
    },
    16698(e) {
      "use strict";

      e.exports = require("node:async_hooks");
    },
    4573(e) {
      "use strict";

      e.exports = require("node:buffer");
    },
    31421(e) {
      "use strict";

      e.exports = require("node:child_process");
    },
    37540(e) {
      "use strict";

      e.exports = require("node:console");
    },
    77598(e) {
      "use strict";

      e.exports = require("node:crypto");
    },
    53053(e) {
      "use strict";

      e.exports = require("node:diagnostics_channel");
    },
    40610(e) {
      "use strict";

      e.exports = require("node:dns");
    },
    78474(e) {
      "use strict";

      e.exports = require("node:events");
    },
    73024(e) {
      "use strict";

      e.exports = require("node:fs");
    },
    51455(e) {
      "use strict";

      e.exports = require("node:fs/promises");
    },
    37067(e) {
      "use strict";

      e.exports = require("node:http");
    },
    32467(e) {
      "use strict";

      e.exports = require("node:http2");
    },
    44708(e) {
      "use strict";

      e.exports = require("node:https");
    },
    98995(e) {
      "use strict";

      e.exports = require("node:module");
    },
    77030(e) {
      "use strict";

      e.exports = require("node:net");
    },
    48161(e) {
      "use strict";

      e.exports = require("node:os");
    },
    76760(e) {
      "use strict";

      e.exports = require("node:path");
    },
    643(e) {
      "use strict";

      e.exports = require("node:perf_hooks");
    },
    41792(e) {
      "use strict";

      e.exports = require("node:querystring");
    },
    57075(e) {
      "use strict";

      e.exports = require("node:stream");
    },
    46466(e) {
      "use strict";

      e.exports = require("node:stream/promises");
    },
    87997(e) {
      "use strict";

      e.exports = require("node:timers");
    },
    41692(e) {
      "use strict";

      e.exports = require("node:tls");
    },
    73136(e) {
      "use strict";

      e.exports = require("node:url");
    },
    57975(e) {
      "use strict";

      e.exports = require("node:util");
    },
    73429(e) {
      "use strict";

      e.exports = require("node:util/types");
    },
    78877(e) {
      "use strict";

      e.exports = require("node:v8");
    },
    75919(e) {
      "use strict";

      e.exports = require("node:worker_threads");
    },
    38522(e) {
      "use strict";

      e.exports = require("node:zlib");
    },
    70857(e) {
      "use strict";

      e.exports = require("os");
    },
    16928(e) {
      "use strict";

      e.exports = require("path");
    },
    82987(e) {
      "use strict";

      e.exports = require("perf_hooks");
    },
    2203(e) {
      "use strict";

      e.exports = require("stream");
    },
    13193(e) {
      "use strict";

      e.exports = require("string_decoder");
    },
    64756(e) {
      "use strict";

      e.exports = require("tls");
    },
    87016(e) {
      "use strict";

      e.exports = require("url");
    },
    39023(e) {
      "use strict";

      e.exports = require("util");
    },
    43106(e) {
      "use strict";

      e.exports = require("zlib");
    }