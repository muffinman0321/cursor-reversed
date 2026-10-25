"use strict";

    r.r(n), r.d(n, {
      __testOnly: () => iP,
      activate: () => sP,
      deactivate: () => oP
    });
    var e = r(1771);
    const t = require("vscode");
    var s = r(9526);
    const o = {
        disableConsoleFallback: !0
      },
      i = "mcp",
      a = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    function c(e) {
      return {
        mcpAuthMeta: {
          workspaceId: t.cursor.workspaceId(),
          windowSessionId: t.env.sessionId,
          workbenchId: a,
          ...e
        }
      };
    }
    let u = !1;
    (async () => {
      try {
        u = await t.cursor.checkFeatureGate("mcp_structured_logging");
      } catch {
        u = !1;
      }
    })();
    let l = "v1";
    const d = class e {
      static ensureOutput() {
        return e.output || (e.output = t.window.createOutputChannel("MCP Logs", {
          log: !0
        })), e.output;
      }
      static init(t = {}) {
        if (e.useAggregateOutputForInstances = !0 === t.useAggregateOutputForInstances, e.ensureOutput(), e.useAggregateOutputForInstances) for (const t of e.instances.values()) t.useAggregateOutput();
      }
      static getLogger(t) {
        return e.ensureOutput(), e.instances.has(t) || e.instances.set(t, new e(t)), e.instances.get(t);
      }
      constructor(r) {
        if (this.identifier = r, e.useAggregateOutputForInstances) this.output = e.output;else try {
          this.output = t.window.createOutputChannel(`MCP: ${r}`, {
            log: !0
          });
        } catch {
          this.output = e.output;
        }
      }
      useAggregateOutput() {
        this.output !== e.output && (this.output.dispose(), this.output = e.output);
      }
      _buildMcpMeta(e) {
        return {
          mcpMeta: {
            subkey: "cursor_mcp",
            identifier: this.identifier,
            mcp_version: l,
            ...e
          }
        };
      }
      static _buildMcpMeta(e) {
        return {
          mcpMeta: {
            subkey: "cursor_mcp",
            mcp_version: l,
            ...e
          }
        };
      }
      error(e, r, n, s) {
        this.output.error(e, r), u && !s?.localOnly && t.cursor.logStructuredError(i, e, r, this._buildMcpMeta(n), o);
      }
      warn(e, r, n) {
        this.output.warn(e), u && !n?.localOnly && t.cursor.logStructuredWarn(i, e, this._buildMcpMeta(r), o);
      }
      info(e, r, n) {
        this.output.info(e), u && !n?.localOnly && t.cursor.logStructuredInfo(i, e, this._buildMcpMeta(r), o);
      }
      debug(e, r, n) {
        this.output.debug(e), u && !n?.localOnly && t.cursor.logStructuredDebug(i, e, this._buildMcpMeta(r), o);
      }
      trace(e, r, n) {
        this.output.trace(e), u && !n?.localOnly && t.cursor.logStructuredDebug(i, e, this._buildMcpMeta(r), o);
      }
      static error(r, n, s, a) {
        e.ensureOutput().error(r, n), u && !a?.localOnly && t.cursor.logStructuredError(i, r, n, e._buildMcpMeta(s), o);
      }
      static warn(r, n, s) {
        e.ensureOutput().warn(r), u && !s?.localOnly && t.cursor.logStructuredWarn(i, r, e._buildMcpMeta(n), o);
      }
      static info(r, n, s) {
        e.ensureOutput().info(r), u && !s?.localOnly && t.cursor.logStructuredInfo(i, r, e._buildMcpMeta(n), o);
      }
      static debug(r, n, s) {
        e.ensureOutput().debug(r), u && !s?.localOnly && t.cursor.logStructuredDebug(i, r, e._buildMcpMeta(n), o);
      }
      static trace(r, n, s) {
        e.ensureOutput().trace(r), u && !s?.localOnly && t.cursor.logStructuredDebug(i, r, e._buildMcpMeta(n), o);
      }
    };
    d.instances = new Map(), d.useAggregateOutputForInstances = !1;
    let p = d;
    var f = r(7598),
      h = r(3024),
      m = r(8161),
      g = r(6760),
      y = r(6447);
    class _ extends Error {
      constructor(e, t) {
        super(e), this.name = "ParseError", this.type = t.type, this.field = t.field, this.value = t.value, this.line = t.line;
      }
    }
    const v = 32;
    function w(e) {}
    function b(e) {
      if ("function" == typeof e) throw new TypeError("`callbacks` must be an object, got a function instead. Did you mean `{onEvent: fn}`?");
      const {
          onEvent: t = w,
          onError: r = w,
          onRetry: n = w,
          onComment: s
        } = e,
        o = [];
      let i,
        a,
        c = !0,
        u = "",
        l = 0;
      function d(e) {
        let r = 0;
        if (-1 === e.indexOf("\r")) {
          let n = e.indexOf("\n", r);
          for (; -1 !== n;) {
            if (r === n) {
              l > 0 && t({
                id: i,
                event: a,
                data: u
              }), i = void 0, u = "", l = 0, a = void 0, r = n + 1, n = e.indexOf("\n", r);
              continue;
            }
            const s = e.charCodeAt(r);
            if (S(e, r, s)) {
              const s = e.charCodeAt(r + 5) === v ? r + 6 : r + 5,
                o = e.slice(s, n);
              if (0 === l && 10 === e.charCodeAt(n + 1)) {
                t({
                  id: i,
                  event: a,
                  data: o
                }), i = void 0, u = "", a = void 0, r = n + 2, n = e.indexOf("\n", r);
                continue;
              }
              u = 0 === l ? o : `${u}\n${o}`, l++;
            } else k(e, r, s) ? a = e.slice(e.charCodeAt(r + 6) === v ? r + 7 : r + 6, n) || void 0 : p(e, r, n);
            r = n + 1, n = e.indexOf("\n", r);
          }
          return e.slice(r);
        }
        for (; r < e.length;) {
          const t = e.indexOf("\r", r),
            n = e.indexOf("\n", r);
          let s = -1;
          if (-1 !== t && -1 !== n ? s = t < n ? t : n : -1 !== t ? s = t === e.length - 1 ? -1 : t : -1 !== n && (s = n), -1 === s) break;
          p(e, r, s), r = s + 1, 13 === e.charCodeAt(r - 1) && 10 === e.charCodeAt(r) && r++;
        }
        return e.slice(r);
      }
      function p(e, r, n) {
        if (r === n) return l > 0 && t({
          id: i,
          event: a,
          data: u
        }), i = void 0, u = "", l = 0, void (a = void 0);
        const o = e.charCodeAt(r);
        if (S(e, r, o)) {
          const t = e.charCodeAt(r + 5) === v ? r + 6 : r + 5,
            s = e.slice(t, n);
          return u = 0 === l ? s : `${u}\n${s}`, void l++;
        }
        if (k(e, r, o)) return void (a = e.slice(e.charCodeAt(r + 6) === v ? r + 7 : r + 6, n) || void 0);
        if (105 === o && 100 === e.charCodeAt(r + 1) && 58 === e.charCodeAt(r + 2)) {
          const t = e.slice(e.charCodeAt(r + 3) === v ? r + 4 : r + 3, n);
          return void (i = t.includes("\0") ? void 0 : t);
        }
        if (58 === o) {
          if (s) {
            const t = e.slice(r, n);
            s(t.slice(e.charCodeAt(r + 1) === v ? 2 : 1));
          }
          return;
        }
        const c = e.slice(r, n),
          d = c.indexOf(":");
        if (-1 === d) return void f(c, "", c);
        const p = c.slice(0, d),
          h = c.charCodeAt(d + 1) === v ? 2 : 1;
        f(p, c.slice(d + h), c);
      }
      function f(e, t, s) {
        switch (e) {
          case "event":
            a = t || void 0;
            break;
          case "data":
            u = 0 === l ? t : `${u}\n${t}`, l++;
            break;
          case "id":
            i = t.includes("\0") ? void 0 : t;
            break;
          case "retry":
            /^\d+$/.test(t) ? n(parseInt(t, 10)) : r(new _(`Invalid \`retry\` value: "${t}"`, {
              type: "invalid-retry",
              value: t,
              line: s
            }));
            break;
          default:
            r(new _(`Unknown field "${e.length > 20 ? `${e.slice(0, 20)}…` : e}"`, {
              type: "unknown-field",
              field: e,
              value: t,
              line: s
            }));
        }
      }
      return {
        feed: function (e) {
          if (c && (c = !1, 239 === e.charCodeAt(0) && 187 === e.charCodeAt(1) && 191 === e.charCodeAt(2) && (e = e.slice(3))), 0 === o.length) {
            const t = d(e);
            return void ("" !== t && o.push(t));
          }
          if (-1 === e.indexOf("\n") && -1 === e.indexOf("\r")) return void o.push(e);
          o.push(e);
          const t = o.join("");
          o.length = 0;
          const r = d(t);
          "" !== r && o.push(r);
        },
        reset: function (e = {}) {
          if (e.consume && o.length > 0) {
            const e = o.join("");
            p(e, 0, e.length);
          }
          c = !0, i = void 0, u = "", l = 0, a = void 0, o.length = 0;
        }
      };
    }
    function S(e, t, r) {
      return 100 === r && 97 === e.charCodeAt(t + 1) && 116 === e.charCodeAt(t + 2) && 97 === e.charCodeAt(t + 3) && 58 === e.charCodeAt(t + 4);
    }
    function k(e, t, r) {
      return 101 === r && 118 === e.charCodeAt(t + 1) && 101 === e.charCodeAt(t + 2) && 110 === e.charCodeAt(t + 3) && 116 === e.charCodeAt(t + 4) && 58 === e.charCodeAt(t + 5);
    }
    class E extends Event {
      constructor(e, t) {
        var r, n;
        super(e), this.code = null != (r = null == t ? void 0 : t.code) ? r : void 0, this.message = null != (n = null == t ? void 0 : t.message) ? n : void 0;
      }
      [Symbol.for("nodejs.util.inspect.custom")](e, t, r) {
        return r(T(this), t);
      }
      [Symbol.for("Deno.customInspect")](e, t) {
        return e(T(this), t);
      }
    }
    function x(e) {
      return e instanceof Error ? "errors" in e && Array.isArray(e.errors) ? e.errors.map(x).join(", ") : "cause" in e && e.cause instanceof Error ? `${e}: ${x(e.cause)}` : e.message : `${e}`;
    }
    function T(e) {
      return {
        type: e.type,
        message: e.message,
        code: e.code,
        defaultPrevented: e.defaultPrevented,
        cancelable: e.cancelable,
        timeStamp: e.timeStamp
      };
    }
    var I,
      P,
      O,
      C,
      A,
      R,
      $,
      N,
      M,
      J,
      j,
      D,
      F,
      q,
      U,
      B,
      z,
      L,
      V,
      K,
      W,
      H,
      Y,
      Z = e => {
        throw TypeError(e);
      },
      G = (e, t, r) => t.has(e) || Z("Cannot " + r),
      X = (e, t, r) => (G(e, t, "read from private field"), r ? r.call(e) : t.get(e)),
      Q = (e, t, r) => t.has(e) ? Z("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r),
      ee = (e, t, r, n) => (G(e, t, "write to private field"), t.set(e, r), r),
      te = (e, t, r) => (G(e, t, "access private method"), r);
    class re extends EventTarget {
      constructor(e, t) {
        var r, n;
        super(), Q(this, q), this.CONNECTING = 0, this.OPEN = 1, this.CLOSED = 2, Q(this, I), Q(this, P), Q(this, O), Q(this, C), Q(this, A), Q(this, R), Q(this, $), Q(this, N, null), Q(this, M), Q(this, J), Q(this, j, null), Q(this, D, null), Q(this, F, null), Q(this, B, async e => {
          var t;
          X(this, J).reset();
          const {
            body: r,
            redirected: n,
            status: s,
            headers: o
          } = e;
          if (204 === s) return te(this, q, W).call(this, "Server sent HTTP 204, not reconnecting", 204), void this.close();
          if (ee(this, O, n ? new URL(e.url) : void 0), 200 !== s) return void te(this, q, W).call(this, `Non-200 status code (${s})`, s);
          if (!(o.get("content-type") || "").startsWith("text/event-stream")) return void te(this, q, W).call(this, 'Invalid content type, expected "text/event-stream"', s);
          if (X(this, I) === this.CLOSED) return;
          ee(this, I, this.OPEN);
          const i = new Event("open");
          if (null == (t = X(this, F)) || t.call(this, i), this.dispatchEvent(i), "object" != typeof r || !r || !("getReader" in r)) return te(this, q, W).call(this, "Invalid response body, expected a web ReadableStream", s), void this.close();
          const a = new TextDecoder(),
            c = r.getReader();
          let u = !0;
          do {
            const {
              done: e,
              value: t
            } = await c.read();
            t && X(this, J).feed(a.decode(t, {
              stream: !e
            })), e && (u = !1, X(this, J).reset(), te(this, q, H).call(this));
          } while (u);
        }), Q(this, z, e => {
          ee(this, M, void 0), "AbortError" !== e.name && "aborted" !== e.type && te(this, q, H).call(this, x(e));
        }), Q(this, V, e => {
          "string" == typeof e.id && ee(this, N, e.id);
          const t = new MessageEvent(e.event || "message", {
            data: e.data,
            origin: X(this, O) ? X(this, O).origin : X(this, P).origin,
            lastEventId: e.id || ""
          });
          X(this, D) && (!e.event || "message" === e.event) && X(this, D).call(this, t), this.dispatchEvent(t);
        }), Q(this, K, e => {
          ee(this, R, e);
        }), Q(this, Y, () => {
          ee(this, $, void 0), X(this, I) === this.CONNECTING && te(this, q, U).call(this);
        });
        try {
          if (e instanceof URL) ee(this, P, e);else {
            if ("string" != typeof e) throw new Error("Invalid URL");
            ee(this, P, new URL(e, function () {
              const e = "document" in globalThis ? globalThis.document : void 0;
              return e && "object" == typeof e && "baseURI" in e && "string" == typeof e.baseURI ? e.baseURI : void 0;
            }()));
          }
        } catch {
          throw function (e) {
            const t = globalThis.DOMException;
            return "function" == typeof t ? new t(e, "SyntaxError") : new SyntaxError(e);
          }("An invalid or illegal string was specified");
        }
        ee(this, J, b({
          onEvent: X(this, V),
          onRetry: X(this, K)
        })), ee(this, I, this.CONNECTING), ee(this, R, 3e3), ee(this, A, null != (r = null == t ? void 0 : t.fetch) ? r : globalThis.fetch), ee(this, C, null != (n = null == t ? void 0 : t.withCredentials) && n), te(this, q, U).call(this);
      }
      get readyState() {
        return X(this, I);
      }
      get url() {
        return X(this, P).href;
      }
      get withCredentials() {
        return X(this, C);
      }
      get onerror() {
        return X(this, j);
      }
      set onerror(e) {
        ee(this, j, e);
      }
      get onmessage() {
        return X(this, D);
      }
      set onmessage(e) {
        ee(this, D, e);
      }
      get onopen() {
        return X(this, F);
      }
      set onopen(e) {
        ee(this, F, e);
      }
      addEventListener(e, t, r) {
        const n = t;
        super.addEventListener(e, n, r);
      }
      removeEventListener(e, t, r) {
        const n = t;
        super.removeEventListener(e, n, r);
      }
      close() {
        X(this, $) && clearTimeout(X(this, $)), X(this, I) !== this.CLOSED && (X(this, M) && X(this, M).abort(), ee(this, I, this.CLOSED), ee(this, M, void 0));
      }
    }
    function ne(e) {
      return e ? e instanceof Headers ? Object.fromEntries(e.entries()) : Array.isArray(e) ? Object.fromEntries(e) : {
        ...e
      } : {};
    }
    function se(e = fetch, t) {
      return t ? async (r, n) => {
        const s = {
          ...t,
          ...n,
          headers: n?.headers ? {
            ...ne(t.headers),
            ...ne(n.headers)
          } : t.headers
        };
        return e(r, s);
      } : e;
    }
    I = new WeakMap(), P = new WeakMap(), O = new WeakMap(), C = new WeakMap(), A = new WeakMap(), R = new WeakMap(), $ = new WeakMap(), N = new WeakMap(), M = new WeakMap(), J = new WeakMap(), j = new WeakMap(), D = new WeakMap(), F = new WeakMap(), q = new WeakSet(), U = function () {
      ee(this, I, this.CONNECTING), ee(this, M, new AbortController()), X(this, A)(X(this, P), te(this, q, L).call(this)).then(X(this, B)).catch(X(this, z));
    }, B = new WeakMap(), z = new WeakMap(), L = function () {
      var e;
      const t = {
        mode: "cors",
        redirect: "follow",
        headers: {
          Accept: "text/event-stream",
          ...(X(this, N) ? {
            "Last-Event-ID": X(this, N)
          } : void 0)
        },
        cache: "no-store",
        signal: null == (e = X(this, M)) ? void 0 : e.signal
      };
      return "window" in globalThis && (t.credentials = this.withCredentials ? "include" : "same-origin"), t;
    }, V = new WeakMap(), K = new WeakMap(), W = function (e, t) {
      var r;
      X(this, I) !== this.CLOSED && ee(this, I, this.CLOSED);
      const n = new E("error", {
        code: t,
        message: e
      });
      null == (r = X(this, j)) || r.call(this, n), this.dispatchEvent(n);
    }, H = function (e, t) {
      var r;
      if (X(this, I) === this.CLOSED) return;
      ee(this, I, this.CONNECTING);
      const n = new E("error", {
        code: t,
        message: e
      });
      null == (r = X(this, j)) || r.call(this, n), this.dispatchEvent(n), ee(this, $, setTimeout(X(this, Y), X(this, R)));
    }, Y = new WeakMap(), re.CONNECTING = 0, re.OPEN = 1, re.CLOSED = 2;
    var oe = r(9116);
    class ie extends Error {
      constructor(e, t, r) {
        super(`SSE error: ${t}`), this.code = e, this.event = r;
      }
    }
    class ae {
      constructor(e, t) {
        this._url = e, this._resourceMetadataUrl = void 0, this._scope = void 0, this._eventSourceInit = t?.eventSourceInit, this._requestInit = t?.requestInit, this._authProvider = t?.authProvider, this._fetch = t?.fetch, this._fetchWithInit = se(t?.fetch, t?.requestInit);
      }
      async _authThenStart() {
        if (!this._authProvider) throw new y.D_("No auth provider");
        let e;
        try {
          e = await (0, y.j2)(this._authProvider, {
            serverUrl: this._url,
            resourceMetadataUrl: this._resourceMetadataUrl,
            scope: this._scope,
            fetchFn: this._fetchWithInit
          });
        } catch (e) {
          throw this.onerror?.(e), e;
        }
        if ("AUTHORIZED" !== e) throw new y.D_();
        return await this._startOrAuth();
      }
      async _commonHeaders() {
        const e = {};
        if (this._authProvider) {
          const t = await this._authProvider.tokens();
          t && (e.Authorization = `Bearer ${t.access_token}`);
        }
        this._protocolVersion && (e["mcp-protocol-version"] = this._protocolVersion);
        const t = ne(this._requestInit?.headers);
        return new Headers({
          ...e,
          ...t
        });
      }
      _startOrAuth() {
        const e = this?._eventSourceInit?.fetch ?? this._fetch ?? fetch;
        return new Promise((t, r) => {
          this._eventSource = new re(this._url.href, {
            ...this._eventSourceInit,
            fetch: async (t, r) => {
              const n = await this._commonHeaders();
              n.set("Accept", "text/event-stream");
              const s = await e(t, {
                ...r,
                headers: n
              });
              if (401 === s.status && s.headers.has("www-authenticate")) {
                const {
                  resourceMetadataUrl: e,
                  scope: t
                } = (0, y.extractWWWAuthenticateParams)(s);
                this._resourceMetadataUrl = e, this._scope = t;
              }
              return s;
            }
          }), this._abortController = new AbortController(), this._eventSource.onerror = e => {
            if (401 === e.code && this._authProvider) return void this._authThenStart().then(t, r);
            const n = new ie(e.code, e.message, e);
            r(n), this.onerror?.(n);
          }, this._eventSource.onopen = () => {}, this._eventSource.addEventListener("endpoint", e => {
            const n = e;
            try {
              if (this._endpoint = new URL(n.data, this._url), this._endpoint.origin !== this._url.origin) throw new Error(`Endpoint origin does not match connection origin: ${this._endpoint.origin}`);
            } catch (e) {
              return r(e), this.onerror?.(e), void this.close();
            }
            t();
          }), this._eventSource.onmessage = e => {
            const t = e;
            let r;
            try {
              r = oe.OR.parse(JSON.parse(t.data));
            } catch (e) {
              return void this.onerror?.(e);
            }
            this.onmessage?.(r);
          };
        });
      }
      async start() {
        if (this._eventSource) throw new Error("SSEClientTransport already started! If using Client class, note that connect() calls start() automatically.");
        return await this._startOrAuth();
      }
      async finishAuth(e) {
        if (!this._authProvider) throw new y.D_("No auth provider");
        if ("AUTHORIZED" !== (await (0, y.j2)(this._authProvider, {
          serverUrl: this._url,
          authorizationCode: e,
          resourceMetadataUrl: this._resourceMetadataUrl,
          scope: this._scope,
          fetchFn: this._fetchWithInit
        }))) throw new y.D_("Failed to authorize");
      }
      async close() {
        this._abortController?.abort(), this._eventSource?.close(), this.onclose?.();
      }
      async send(e) {
        if (!this._endpoint) throw new Error("Not connected");
        try {
          const t = await this._commonHeaders();
          t.set("content-type", "application/json");
          const r = {
              ...this._requestInit,
              method: "POST",
              headers: t,
              body: JSON.stringify(e),
              signal: this._abortController?.signal
            },
            n = await (this._fetch ?? fetch)(this._endpoint, r);
          if (!n.ok) {
            const t = await n.text().catch(() => null);
            if (401 === n.status && this._authProvider) {
              const {
                resourceMetadataUrl: t,
                scope: r
              } = (0, y.extractWWWAuthenticateParams)(n);
              this._resourceMetadataUrl = t, this._scope = r;
              if ("AUTHORIZED" !== (await (0, y.j2)(this._authProvider, {
                serverUrl: this._url,
                resourceMetadataUrl: this._resourceMetadataUrl,
                scope: this._scope,
                fetchFn: this._fetchWithInit
              }))) throw new y.D_();
              return this.send(e);
            }
            throw new Error(`Error POSTing to endpoint (HTTP ${n.status}): ${t}`);
          }
          await n.body?.cancel();
        } catch (e) {
          throw this.onerror?.(e), e;
        }
      }
      setProtocolVersion(e) {
        this._protocolVersion = e;
      }
    }
    var ce = r(1762);
    const ue = require("node:process");
    var le = r(7075);
    class de {
      append(e) {
        this._buffer = this._buffer ? Buffer.concat([this._buffer, e]) : e;
      }
      readMessage() {
        if (!this._buffer) return null;
        const e = this._buffer.indexOf("\n");
        if (-1 === e) return null;
        const t = this._buffer.toString("utf8", 0, e).replace(/\r$/, "");
        return this._buffer = this._buffer.subarray(e + 1), function (e) {
          return oe.OR.parse(JSON.parse(e));
        }(t);
      }
      clear() {
        this._buffer = void 0;
      }
    }
    const pe = "win32" === ue.platform ? ["APPDATA", "HOMEDRIVE", "HOMEPATH", "LOCALAPPDATA", "PATH", "PROCESSOR_ARCHITECTURE", "SYSTEMDRIVE", "SYSTEMROOT", "TEMP", "USERNAME", "USERPROFILE", "PROGRAMFILES"] : ["HOME", "LOGNAME", "PATH", "SHELL", "TERM", "USER"];
    function fe() {
      const e = {};
      for (const t of pe) {
        const r = ue.env[t];
        void 0 !== r && (r.startsWith("()") || (e[t] = r));
      }
      return e;
    }
    class he {
      constructor(e) {
        this._readBuffer = new de(), this._stderrStream = null, this._serverParams = e, "pipe" !== e.stderr && "overlapped" !== e.stderr || (this._stderrStream = new le.PassThrough());
      }
      async start() {
        if (this._process) throw new Error("StdioClientTransport already started! If using Client class, note that connect() calls start() automatically.");
        return new Promise((e, t) => {
          const r = this._serverParams.spawn ?? ce;
          this._process = r(this._serverParams.command, this._serverParams.args ?? [], {
            env: {
              ...fe(),
              ...this._serverParams.env
            },
            stdio: ["pipe", "pipe", this._serverParams.stderr ?? "inherit"],
            shell: !1,
            windowsHide: "win32" === ue.platform && "" in ue,
            cwd: this._serverParams.cwd
          }), this._process.on("error", e => {
            t(e), this.onerror?.(e);
          }), this._process.on("spawn", () => {
            e();
          }), this._process.on("close", e => {
            this._process = void 0, this.onclose?.();
          }), this._process.stdin?.on("error", e => {
            this.onerror?.(e);
          }), this._process.stdout?.on("data", e => {
            this._readBuffer.append(e), this.processReadBuffer();
          }), this._process.stdout?.on("error", e => {
            this.onerror?.(e);
          }), this._stderrStream && this._process.stderr && this._process.stderr.pipe(this._stderrStream);
        });
      }
      get stderr() {
        return this._stderrStream ? this._stderrStream : this._process?.stderr ?? null;
      }
      get pid() {
        return this._process?.pid ?? null;
      }
      processReadBuffer() {
        for (;;) try {
          const e = this._readBuffer.readMessage();
          if (null === e) break;
          this.onmessage?.(e);
        } catch (e) {
          this.onerror?.(e);
        }
      }
      async close() {
        if (this._process) {
          const e = this._process;
          this._process = void 0;
          const t = new Promise(t => {
            e.once("close", () => {
              t();
            });
          });
          try {
            e.stdin?.end();
          } catch {}
          if (await Promise.race([t, new Promise(e => setTimeout(e, 2e3).unref())]), null === e.exitCode) {
            try {
              e.kill("SIGTERM");
            } catch {}
            await Promise.race([t, new Promise(e => setTimeout(e, 2e3).unref())]);
          }
          if (null === e.exitCode) try {
            e.kill("SIGKILL");
          } catch {}
        }
        this._readBuffer.clear();
      }
      send(e) {
        return new Promise(t => {
          if (!this._process?.stdin) throw new Error("Not connected");
          const r = function (e) {
            return JSON.stringify(e) + "\n";
          }(e);
          this._process.stdin.write(r) ? t() : this._process.stdin.once("drain", t);
        });
      }
    }
    class me extends TransformStream {
      constructor({
        onError: e,
        onRetry: t,
        onComment: r
      } = {}) {
        let n;
        super({
          start(s) {
            n = b({
              onEvent: e => {
                s.enqueue(e);
              },
              onError(t) {
                "terminate" === e ? s.error(t) : "function" == typeof e && e(t);
              },
              onRetry: t,
              onComment: r
            });
          },
          transform(e) {
            n.feed(e);
          }
        });
      }
    }
    const ge = {
      initialReconnectionDelay: 1e3,
      maxReconnectionDelay: 3e4,
      reconnectionDelayGrowFactor: 1.5,
      maxRetries: 2
    };
    class ye extends Error {
      constructor(e, t) {
        super(`Streamable HTTP error: ${t}`), this.code = e;
      }
    }