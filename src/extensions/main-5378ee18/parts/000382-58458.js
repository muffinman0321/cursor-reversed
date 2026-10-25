58458(e, t, r) {
      "use strict";

      r.d(t, {
        B1j: () => o,
        fz: () => c,
        c8u: () => de,
        uOd: () => 8192,
        E_S: () => ge,
        Ico: () => ae,
        O3I: () => b,
        tBH: () => y,
        eod: () => p,
        Fmf: () => ue,
        jIB: () => ne,
        VDJ: () => F,
        X5z: () => D,
        $HQ: () => n.$H,
        Gpm: () => fe,
        PKk: () => ke,
        bIe: () => d,
        sfL: () => u,
        Ezk: () => _e,
        qFm: () => we,
        eaG: () => R,
        q2e: () => f,
        mtU: () => Se,
        utF: () => xe
      });
      var n = r(50768);
      r(50623);
      class o {
        constructor(e = 864e5) {
          this.ttl = e, this.staleDirty = !1, this.refreshGeneration = 0;
        }
        async get(e) {
          const t = performance.now();
          if (this.state && this.state.expiresAt > t && !this.staleDirty) return this.state.value;
          if (this.staleDirty && this.state) {
            const t = this.state.value;
            if (!this.refreshInFlight) {
              const t = this.refreshGeneration;
              let r;
              r = (async () => {
                try {
                  const r = await e();
                  if (t !== this.refreshGeneration) return;
                  this.state = {
                    expiresAt: performance.now() + this.ttl,
                    value: r
                  }, this.staleDirty = !1;
                } catch {} finally {
                  r && this.refreshInFlight === r && (this.refreshInFlight = void 0);
                }
              })(), this.refreshInFlight = r;
            }
            return t;
          }
          const r = await e();
          return this.state = {
            expiresAt: performance.now() + this.ttl,
            value: r
          }, this.staleDirty = !1, r;
        }
        invalidate() {
          this.refreshGeneration++, this.state = void 0, this.staleDirty = !1, this.refreshInFlight = void 0;
        }
        invalidateKeepingStale() {
          this.state && (this.staleDirty = !0);
        }
      }
      var s = r(61771);
      new Set(["EAI_AGAIN", "ECONNABORTED", "ECONNREFUSED", "ECONNRESET", "EHOSTUNREACH", "ENETDOWN", "ENETUNREACH", "ENOTFOUND", "EPIPE", "ETIMEDOUT", "EADDRNOTAVAIL", "UND_ERR_CONNECT_TIMEOUT"]), new Set(["ECONNRESET", "EPIPE"]);
      const i = new Set([429, 502, 503, 504]);
      function a(e) {
        const t = e.code,
          r = (e instanceof Error || "string" == typeof e.message ? e.message : "").match(/\(HTTP (\d+)\)|Non-200 status code \((\d+)\)|\bHTTP\s+(\d{3})\b/i),
          n = r?.[1] ?? r?.[2] ?? r?.[3],
          o = void 0 !== n ? parseInt(n, 10) : void 0;
        if ("number" == typeof t && t >= 100) return void 0 !== o && i.has(o) && !i.has(t) ? o : t;
        if ("string" == typeof t && /^\d{3}$/.test(t)) {
          const e = Number.parseInt(t, 10);
          return e >= 100 && e <= 599 ? e : o;
        }
        return o;
      }
      function l(e) {
        if (!e || "object" != typeof e) return;
        const t = a(e);
        if (void 0 !== t) return t;
        const r = e.cause;
        return r && "object" == typeof r ? a(r) : void 0;
      }
      new Set(["ENOENT", "EACCES", "ENOTDIR", "EPERM"]);
      const c = "mcp_tool.attempt";
      function u(e) {
        return void 0 === e ? "unknown" : "url" in e && e.url.length > 0 ? void 0 !== (0, s.sr)(e.url) ? "rest_mcp" : "streamable_http" : "command" in e ? "stdio" : "unknown";
      }
      function d(e) {
        const t = e.httpStatus ?? (void 0 !== e.error ? l(e.error) : void 0);
        return void 0 !== t && Number.isInteger(t) && t >= 100 && t <= 599 ? {
          error_class: "http",
          error_code: String(t),
          transport: e.transport
        } : void 0 !== e.error || !0 === e.failed ? {
          error_class: "other",
          error_code: "exception",
          transport: e.transport
        } : !0 === e.isError ? {
          error_class: "payload",
          error_code: "is_error",
          transport: e.transport
        } : {
          error_class: "none",
          error_code: "none",
          transport: e.transport
        };
      }
      async function p(e) {
        const t = [],
          r = new Set();
        let n;
        for (let o = 1;; o++) {
          const s = await e.fetchPage(n),
            i = e.itemsOf(s);
          t.push(...i);
          const a = e.nextCursorOf(s);
          if (!a || r.has(a)) return t;
          if (o >= 1e3) throw new Error("MCP list did not end after 1000 pages; refusing to keep paging");
          r.add(a), n = a;
        }
      }
      function h(e) {
        return Object.fromEntries(Object.entries(e).filter(([, e]) => void 0 !== e));
      }
      function m(e, t) {
        const r = function (e) {
            try {
              const t = new URL(e);
              return {
                host: t.host,
                origin: t.origin,
                pathname: t.pathname
              };
            } catch {
              return {
                host: null,
                origin: null,
                pathname: null
              };
            }
          }(e),
          n = !1 !== t?.includePath;
        return {
          host: r.host,
          origin: r.origin,
          path: n ? r.pathname : null
        };
      }
      function f(e, t) {
        return m(e, t);
      }
      var g = r(76982);
      function y(e, t) {
        const r = e?.access_token,
          n = "string" == typeof r ? r.length : 0,
          o = Boolean(e?.refresh_token),
          s = "number" == typeof e?.expires_in && Number.isFinite(e.expires_in) ? e.expires_in : null;
        return {
          accessTokenLen: n,
          refreshTokenPresent: o,
          expiresAtTimestamp: t?.expiresInIsFresh && null !== s ? Date.now() + Math.round(1e3 * s) : null,
          grantedScope: "string" == typeof e?.scope && e.scope.length > 0 ? e.scope : null
        };
      }
      function v(e) {
        if (e) return (0, g.createHash)("sha256").update(e).digest("hex").slice(0, 12);
      }
      function w(e) {
        if (e && 0 !== e.length) return v(JSON.stringify([...e].sort()));
      }
      function b(e) {
        return {
          clientIdHash: v(e?.client_id),
          hasClientSecret: (e?.client_secret ?? "").length > 0,
          redirectUrisHash: w(e?.redirect_uris),
          redirectUriCount: e?.redirect_uris?.length ?? 0
        };
      }
      function _(e, t) {
        let r = e;
        for (const e of t) {
          if ("object" != typeof r || null === r || !(e in r)) return;
          r = r[e];
        }
        return r;
      }
      function S(e, t) {
        for (const r of t) if ("string" == typeof _(e, r.split("."))) return _(e, r.split("."));
      }
      function x(e) {
        if (!e || "object" != typeof e) return;
        const t = e.errorCode;
        return "string" == typeof t ? t : void 0;
      }
      function k(e) {
        if (!e) return;
        const t = e.match(/\(HTTP (\d+)\)|Non-200 status code \((\d+)\)|\bHTTP\s+(\d{3})\b/i),
          r = t?.[1] ?? t?.[2] ?? t?.[3];
        if (!r) return;
        const n = Number.parseInt(r, 10);
        return Number.isNaN(n) ? void 0 : n;
      }
      function T(e) {
        if (e instanceof Error) {
          const t = e.message;
          return t && t !== e.name ? R(t) : void 0;
        }
        if (null != e) {
          const t = String(e);
          return t ? R(t) : void 0;
        }
      }
      function E(e) {
        if (e && "object" == typeof e) return e.cause;
      }
      function C(e, t = 4) {
        const r = [];
        let n = e;
        for (let e = 0; e < t && null != n; e++) {
          if (!(n instanceof Error)) {
            r.push(R(String(n)));
            break;
          }
          {
            const e = T(n);
            r.push(e ? `${n.name}: ${e}` : n.name), n = E(n);
          }
        }
        return r.length > 1 ? r.join(" > ") : void 0;
      }
      const I = "[REDACTED]",
        A = /(^|_|-)(token|secret|password|assertion|authorization|verifier|challenge|code)(_|-|$)/i;
      function P(e) {
        return e.replace(/(authorization[^:=\r\n]{0,32}[:=]\s*["']?)(?:[A-Za-z][\w.~+/-]*[ \t]+)?[^"',\s&}]+/gi, `$1${I}`).replace(/((?:access_token|refresh_token|id_token|client_secret|code|password|assertion|token|secret)[^:=\r\n]{0,32}[:=]\s*["']?)([^"',\s&}]+)/gi, `$1${I}`).replace(/(\bBearer\s+)([A-Za-z0-9\-._~+/]+=*)/gi, `$1${I}`);
      }
      function M(e, t = 256) {
        return e.length > t ? `${e.slice(0, Math.max(0, t - 3))}...` : e;
      }
      function R(e, t) {
        return M(P(e), t?.maxLength);
      }
      function O(e) {
        if ("string" == typeof e) return M(P(e));
        if (void 0 !== e) try {
          const t = JSON.stringify(e, (e, t) => e && function (e) {
            const t = e.toLowerCase();
            return "code" === t || "authorization" === t || t.includes("token") || t.includes("secret") || t.includes("password") || t.includes("assertion") || t.includes("verifier") || t.includes("challenge") || A.test(t);
          }(e) ? I : "string" == typeof t ? P(t) : t);
          if (!t) return;
          return M(t);
        } catch {
          return;
        }
      }
      function D(e) {
        const t = E(e),
          r = e instanceof Error ? e.name : null != e ? typeof e : void 0,
          n = t instanceof Error ? t.name : void 0,
          o = T(t),
          s = T(e) ?? o,
          i = S(e, ["code", "cause.code"]),
          a = x(e) ?? x(t) ?? S(e, ["errorCode", "error", "cause.errorCode", "cause.error", "body.error", "response.body.error"]),
          l = function (e, t) {
            for (const r of t) {
              const t = _(e, r.split("."));
              if ("number" == typeof t && Number.isFinite(t)) return t;
            }
          }(e, ["status", "statusCode", "response.status", "response.statusCode", "cause.status", "cause.statusCode", "cause.response.status", "cause.response.statusCode"]) ?? k(s) ?? k(o),
          c = O(_(e, ["response", "body"]) ?? _(e, ["body"]) ?? _(e, ["data"]) ?? _(e, ["cause", "body"]) ?? _(e, ["cause", "response", "body"])),
          u = function (e) {
            const t = e.message?.toLowerCase(),
              r = e.code?.toLowerCase();
            return t?.includes("timed out") || t?.includes("timeout") || t?.includes("etimedout") || "etimedout" === r ? "timeout" : t?.includes("enotfound") || t?.includes("eai_again") || t?.includes("dns") || "enotfound" === r || "eai_again" === r ? "dns" : t?.includes("certificate") || t?.includes("tls") || t?.includes("ssl") ? "tls" : t?.includes("econnreset") || t?.includes("connection reset") || "econnreset" === r ? "connection_reset" : t?.includes("econnrefused") || t?.includes("connection refused") || "econnrefused" === r ? "connection_refused" : void 0;
          }({
            message: s,
            code: i
          }),
          d = a ? "oauth_error" : u ? "auth_transport_error" : s ? "generic_error" : void 0;
        return h({
          errorName: r,
          errorMessage: s,
          errorType: null != e ? typeof e : void 0,
          httpStatus: l,
          oauthErrorCode: a,
          errorResponseSummary: c,
          networkClassification: u,
          causeName: n,
          causeMessage: o,
          causeChain: C(e),
          sdkErrorKind: d
        });
      }
      const N = {
        mcp_oauth_provider_initialized: "MCP OAuth provider initialized",
        mcp_oauth_tokens_loaded: "MCP OAuth tokens loaded",
        mcp_oauth_tokens_saved: "MCP OAuth tokens saved",
        mcp_oauth_callback_completion: "MCP OAuth callback exchange completed",
        mcp_oauth_client_info_loaded: "MCP OAuth client information loaded",
        mcp_oauth_client_info_saved: "MCP OAuth client information saved",
        mcp_oauth_refresh_prepare: "MCP OAuth refresh prepared",
        mcp_oauth_refresh_error_release: "MCP OAuth refresh error released",
        mcp_oauth_state_transition: "MCP OAuth state transition",
        mcp_oauth_credentials_invalidated: "MCP OAuth credentials invalidated"
      };
      function F(e) {
        const t = e.message ?? N[e.event],
          r = {
            event: e.event,
            cursorMcp: {
              oauth: h({
                ...e.metadata
              })
            }
          },
          n = e.level ?? "info";
        "error" !== n ? "warn" !== n ? "debug" !== n ? e.logger.info?.(t, r) : e.logger.debug?.(t, r) : e.logger.warn?.(t, r) : e.logger.error?.(t, e.error, r);
      }
      const L = new Map(["AWS4-HMAC-SHA256", "Api-Key", "ApiKey", "Basic", "Bearer", "Bot", "DPoP", "Digest", "GNAP", "HOBA", "Key", "Mutual", "NTLM", "Negotiate", "OAuth", "PrivateToken", "SCRAM-SHA-1", "SCRAM-SHA-256", "Token", "vapid"].map(e => [e.toLowerCase(), e])),
        U = 4096;
      function B(e) {
        return "object" == typeof e && null !== e && "url" in e && "string" == typeof e.url;
      }
      function $(e) {
        return "string" == typeof e ? e : e instanceof URL ? e.toString() : e.url;
      }
      function q(e) {
        const t = [];
        return e.forEach((e, r) => {
          t.push(r);
        }), t.sort();
      }
      function j(e) {
        if (null === e) return null;
        const t = Number.parseInt(e, 10);
        return Number.isNaN(t) ? null : t;
      }
      function J(e, t) {
        if (null == e) return {
          kind: "none",
          bytes: 0,
          contentLength: j(t.get("content-length"))
        };
        if ("string" == typeof e) {
          const r = new TextEncoder().encode(e).length;
          return {
            kind: "text",
            bytes: r,
            contentLength: j(t.get("content-length")) ?? r
          };
        }
        if (e instanceof URLSearchParams) {
          const r = e.toString(),
            n = new TextEncoder().encode(r).length;
          return {
            kind: "text",
            bytes: n,
            contentLength: j(t.get("content-length")) ?? n
          };
        }
        return e instanceof Blob ? {
          kind: "blob",
          bytes: e.size,
          contentLength: j(t.get("content-length")) ?? e.size
        } : e instanceof ArrayBuffer || ArrayBuffer.isView(e) ? {
          kind: "binary",
          bytes: e.byteLength,
          contentLength: j(t.get("content-length")) ?? e.byteLength
        } : "object" == typeof e && null !== e && ("getReader" in e || Symbol.asyncIterator in e) ? {
          kind: "stream",
          bytes: null,
          contentLength: j(t.get("content-length"))
        } : {
          kind: "unknown",
          bytes: null,
          contentLength: j(t.get("content-length"))
        };
      }
      function z(e, t) {
        if (null === e || !e.toLowerCase().startsWith("application/x-www-form-urlencoded")) return;
        const r = "string" == typeof t ? function (e, t) {
          for (const r of e.split("&")) {
            const e = r.indexOf("="),
              n = e >= 0 ? r.slice(0, e) : r;
            let o;
            try {
              o = decodeURIComponent(n.replaceAll("+", " "));
            } catch {
              return;
            }
            if (o !== t) continue;
            const s = e >= 0 ? r.slice(e + 1) : "";
            try {
              return decodeURIComponent(s.replaceAll("+", " "));
            } catch {
              return;
            }
          }
        }(t, "grant_type") : t instanceof URLSearchParams ? t.get("grant_type") ?? void 0 : void 0;
        return r ? function (e) {
          switch (e) {
            case "authorization_code":
            case "refresh_token":
            case "client_credentials":
            case "urn:ietf:params:oauth:grant-type:jwt-bearer":
            case "urn:ietf:params:oauth:grant-type:token-exchange":
              return e;
            default:
              return "other";
          }
        }(r) : void 0;
      }
      function H(e) {
        const {
            input: t,
            init: r
          } = e,
          n = m($(t)),
          o = function (e, t) {
            const r = new Headers(B(e) ? e.headers : void 0);
            return new Headers(t?.headers).forEach((e, t) => {
              r.set(t, e);
            }), r;
          }(t, r),
          s = q(o),
          i = o.get("content-type"),
          a = v(o.get("mcp-session-id") ?? void 0),
          l = function (e) {
            if (!e) return null;
            const t = e.trim().split(/\s+/, 1)[0] ?? "";
            return L.get(t.toLowerCase()) ?? "unrecognized";
          }(o.get("authorization"));
        return {
          method: (r?.method ?? (B(t) ? t.method : void 0) ?? "GET").toUpperCase(),
          url: n,
          headers: {
            names: s,
            count: s.length
          },
          contentType: i,
          body: J(r?.body, o),
          sessionIdHash: a ?? null,
          authorizationScheme: l
        };
      }
      function W(e, t) {
        const r = q(e.headers),
          n = j(e.headers.get("content-length"));
        return {
          status: e.status,
          ok: e.ok,
          headers: {
            names: r,
            count: r.length
          },
          contentType: e.headers.get("content-type"),
          body: {
            kind: null === e.body ? "none" : "stream",
            bytes: null === e.body ? 0 : n,
            contentLength: n,
            ...(void 0 !== t ? {
              errorSummary: t
            } : {})
          },
          sessionIdHash: v(e.headers.get("mcp-session-id") ?? void 0) ?? null,
          wwwAuthenticateHash: v(e.headers.get("www-authenticate") ?? void 0) ?? null,
          mcpProtocolVersion: e.headers.get("mcp-protocol-version") ?? null,
          requestId: e.headers.get("x-request-id") ?? null,
          retryAfter: G(e.headers, "retry-after"),
          slackRateLimitType: G(e.headers, "x-slack-ratelimit-type")
        };
      }
      function G(e, t) {
        return e.get(t)?.slice(0, 64) ?? null;
      }
      function Y(e) {
        const t = {};
        return void 0 !== e.errorName && (t.name = e.errorName), void 0 !== e.errorMessage && (t.message = e.errorMessage), void 0 !== e.errorType && (t.type = e.errorType), void 0 !== e.oauthErrorCode && (t.oauthErrorCode = e.oauthErrorCode), void 0 !== e.errorResponseSummary && (t.responseSummary = e.errorResponseSummary), void 0 !== e.networkClassification && (t.networkClassification = e.networkClassification), void 0 !== e.sdkErrorKind && (t.sdkErrorKind = e.sdkErrorKind), t;
      }
      function V(e, t) {
        const r = H({
          input: e,
          init: t
        });
        if (void 0 !== z(r.contentType, t?.body)) return !0;
        const n = r.url.path?.toLowerCase() ?? "";
        return n.endsWith("/token") || n.includes("/oauth/token") || n.includes("/connect/token");
      }
      async function K(e, t) {
        try {
          const r = await e.clone().text();
          return r.length > t ? r.slice(0, t) : r;
        } catch {
          return;
        }
      }
      function Z(e) {
        if (!function (e) {
          return "/mcp" === e || !0 === e?.endsWith("/mcp");
        }(m($(e.input)).path)) return R(e.rawText, {
          maxLength: U
        });
        try {
          const t = JSON.parse(e.rawText);
          return "object" == typeof t && null !== t ? function (e) {
            const t = e.error;
            if ("string" == typeof t) return JSON.stringify({
              error: t
            });
            if ("object" != typeof t || null === t) return;
            const r = t,
              n = "number" == typeof r.code || "string" == typeof r.code ? r.code : void 0,
              o = "string" == typeof r.message ? R(r.message, {
                maxLength: U
              }) : void 0;
            if (void 0 === n && void 0 === o) return;
            return JSON.stringify({
              ...(void 0 !== n ? {
                code: n
              } : {}),
              ...(void 0 !== o ? {
                message: o
              } : {})
            });
          }(t) : void 0;
        } catch {
          return;
        }
      }
      async function X(e) {
        if (!V(e.input, e.init)) return;
        const t = await K(e.response, U);
        if (void 0 !== t) try {
          return O(JSON.parse(t));
        } catch {
          return R(t, {
            maxLength: U
          });
        }
      }
      async function Q(e) {
        const t = await async function (e, t) {
          try {
            if (t.ok) return;
            const r = t.headers.get("content-type")?.toLowerCase() ?? "";
            if (!r.includes("json") && !r.includes("text")) return;
            const n = await K(t, U);
            if (void 0 === n) return;
            return Z({
              input: e,
              rawText: n
            });
          } catch {
            return;
          }
        }(e.input, e.response);
        return {
          responseErrorSummary: t,
          oauthTokenErrorBodySummary: void 0 === t ? await X({
            input: e.input,
            response: e.response,
            init: e.init
          }) : void 0
        };
      }
      function ee(e) {
        const {
            logger: t,
            response: r
          } = e,
          n = function (e) {
            const {
                input: t,
                init: r,
                response: n,
                durationMs: o,
                metadata: s,
                responseErrorSummary: i,
                oauthTokenErrorBodySummary: a
              } = e,
              l = H({
                input: t,
                init: r
              }),
              c = z(l.contentType, r?.body);
            return {
              event: "mcp_http_exchange",
              outcome: n.ok ? "success" : "http_error",
              durationMs: o,
              cursorMcp: {
                transport: {
                  ...s,
                  request: l,
                  response: W(n, i),
                  ...(void 0 !== c ? {
                    oauth: {
                      grantType: c
                    }
                  } : {}),
                  ...(void 0 !== a ? {
                    oauthTokenErrorBodySummary: a
                  } : {})
                }
              }
            };
          }(e);
        r.ok ? t.info?.("MCP HTTP exchange completed", n) : !function (e) {
          return 401 === e.response.status && null === e.request.authorizationScheme && e.response.headers.has("www-authenticate") && !V(e.input, e.init);
        }({
          response: r,
          request: n.cursorMcp.transport.request,
          input: e.input,
          init: e.init
        }) ? t.warn?.("MCP HTTP exchange completed", n) : t.debug?.("MCP HTTP exchange completed", n);
      }
      function te(e) {
        const {
          logger: t
        } = e;
        t.warn?.("MCP HTTP exchange failed", function (e) {
          const {
              input: t,
              init: r,
              error: n,
              durationMs: o,
              metadata: s,
              responseFromError: i,
              responseErrorSummary: a,
              oauthTokenErrorBodySummary: l
            } = e,
            c = D(n),
            u = H({
              input: t,
              init: r
            }),
            d = z(u.contentType, r?.body);
          return {
            event: "mcp_http_exchange",
            outcome: "error",
            durationMs: o,
            cursorMcp: {
              transport: {
                ...s,
                request: u,
                response: void 0 !== i ? W(i, a) : {
                  status: c.httpStatus ?? null,
                  ok: null,
                  headers: {
                    names: [],
                    count: 0
                  },
                  contentType: null,
                  body: {
                    kind: "none",
                    bytes: null,
                    contentLength: null,
                    ...(void 0 !== a ? {
                      errorSummary: a
                    } : {})
                  },
                  requestId: null,
                  sessionIdHash: null,
                  wwwAuthenticateHash: null,
                  mcpProtocolVersion: null,
                  retryAfter: null,
                  slackRateLimitType: null
                },
                ...(void 0 !== d ? {
                  oauth: {
                    grantType: d
                  }
                } : {}),
                ...(void 0 !== l ? {
                  oauthTokenErrorBodySummary: l
                } : {}),
                error: Y(c)
              }
            }
          };
        }(e));
      }
      function re(e, t, r) {
        try {
          e();
        } catch {
          t.warn?.("MCP HTTP exchange logging failed", {
            event: "mcp_http_exchange_logging_failure",
            phase: r
          });
        }
      }
      function ne(e) {
        const {
          fetch: t,
          logger: r,
          metadata: n,
          logSuccessfulExchanges: o = !0
        } = e;
        return async (e, s) => {
          const i = Date.now();
          try {
            const a = await t(e, s),
              {
                responseErrorSummary: l,
                oauthTokenErrorBodySummary: c
              } = a.ok ? {} : await Q({
                input: e,
                init: s,
                response: a
              });
            return !o && a.ok || re(() => {
              ee({
                logger: r,
                input: e,
                init: s,
                response: a,
                durationMs: Date.now() - i,
                metadata: n,
                responseErrorSummary: l,
                oauthTokenErrorBodySummary: c
              });
            }, r, "success"), a;
          } catch (t) {
            const o = function (e) {
                if (!e || "object" != typeof e) return;
                const t = [e.response, e.cause?.response];
                for (const e of t) if (e && "object" == typeof e && "status" in e && "number" == typeof e.status && "headers" in e && "function" == typeof e.headers?.get) return e;
              }(t),
              {
                responseErrorSummary: a,
                oauthTokenErrorBodySummary: l
              } = o ? await Q({
                input: e,
                init: s,
                response: o
              }) : {};
            throw re(() => {
              te({
                logger: r,
                input: e,
                init: s,
                error: t,
                durationMs: Date.now() - i,
                metadata: n,
                responseFromError: o,
                responseErrorSummary: a,
                oauthTokenErrorBodySummary: l
              });
            }, r, "failure"), t;
          }
        };
      }
      new Set(["admin_policy_enforced", "policy_enforced"]), new Set(["invalid_grant", "interaction_required", "unauthorized_client", "invalid_resource"]), new Set(["50105", "53000", "53001", "53002", "53003", "53004", "530032", "90094", "7000112", "500014"]), new Map([["50173", "refresh_token_revoked"], ["50076", "mfa_required"], ["50078", "mfa_required"], ["50079", "mfa_required"], ["50057", "account_disabled"], ["65001", "consent_required"]]), new Set(["InvalidGrantError", "InvalidRequestError"]);
      const oe = ["0.0.0.0/0", "::/0"];
      function se(e) {
        const t = (e ?? []).filter(e => e.trim().length > 0),
          r = t.flatMap(e => {
            const t = (0, n.bi)(e);
            return void 0 === t ? [] : [t];
          });
        return {
          hasConfiguredEntries: t.length > 0,
          hasInvalidEntries: r.length !== t.length,
          entries: r
        };
      }
      function ie(e) {
        const t = se(e.mcpNetworkAllowlist),
          r = se(e.mcpNetworkDenylist),
          n = e.mcpNetworkMode;
        if ("deny_all" === n || r.entries.includes("*") || r.hasInvalidEntries) return {
          version: 1,
          default: "deny"
        };
        if ("allow_all" === n) return {
          version: 1,
          default: "deny",
          allow: [...oe],
          ...(r.entries.length > 0 ? {
            deny: r.entries
          } : {})
        };
        if ("allowlist" === n || t.hasConfiguredEntries) {
          const e = function (e) {
            return e.entries.includes("*") ? [...oe] : e.entries;
          }(t);
          return e.length > 0 ? {
            version: 1,
            default: "deny",
            allow: e,
            ...(r.entries.length > 0 ? {
              deny: r.entries
            } : {})
          } : {
            version: 1,
            default: "deny"
          };
        }
        return {
          version: 1,
          default: "deny",
          allow: [...oe],
          ...(r.entries.length > 0 ? {
            deny: r.entries
          } : {})
        };
      }
      async function ae(e, t) {
        const {
            resolveSandboxPolicyForWorkspace: n
          } = await Promise.resolve().then(r.bind(r, 75106)),
          o = {
            type: "workspace_readwrite",
            sandboxWorkspaceRoot: t,
            networkPolicy: ie(e),
            networkPolicyStrict: !0
          },
          {
            policy: s
          } = await n(t, {
            perUser: o
          });
        return s;
      }
      const le = ["0.0.0.0/0", "::/0"];
      function ce(e) {
        const t = (e ?? []).filter(e => e.trim().length > 0),
          r = t.flatMap(e => {
            const t = (0, n.bi)(e);
            return void 0 === t ? [] : [t];
          });
        return {
          hasInvalidEntries: r.length !== t.length,
          entries: r
        };
      }
      function ue(e) {
        const t = !0 === e.enabled,
          r = ce(e.mcpNetworkDenylist),
          o = "deny_all" === e.mcpNetworkMode || r.entries.includes("*") || r.hasInvalidEntries,
          s = t ? function (e) {
            if ("allow_all" === e.mcpNetworkMode) return [...le];
            const t = ce(e.mcpNetworkAllowlist);
            if ("allowlist" === e.mcpNetworkMode) return t.entries.includes("*") ? [...le] : t.entries;
            if (!function (e) {
              return (e.mcpNetworkAllowlist ?? []).some(e => e.trim().length > 0);
            }(e)) return [...le];
            const r = (0, n.b6)(e);
            return r.includes("*") ? [...le] : r;
          }(e) : [],
          i = t ? o ? ["*"] : r.entries : [];
        return JSON.stringify({
          enabled: t,
          mode: e.mcpNetworkMode,
          allow: o ? [] : s,
          deny: i
        });
      }
      class de extends Error {
        constructor(e, t) {
          super(`MCP server "${e}" requires sandboxing because MCP Network Controls are enabled, but the sandbox is not supported on this platform or system. The server was not started.`), this.serverName = e, this.name = "McpSandboxUnavailableError", void 0 !== t && (this.cause = t);
        }
      }
      new Map();
      new Set(), new Set(["connection_attempt"]), new Set(["health_probe"]);
      r(83977), r(7159);
      Error;
      Error;
      const pe = new Set(["UnauthorizedError", "InvalidGrantError", "InvalidTokenError", "InvalidClientError", "UnauthorizedClientError"]),
        he = new Set(["invalid_grant", "invalid_token", "invalid_client", "unauthorized_client"]),
        me = [/\btoken (?:has |is )?expired\b/i, /\btoken (?:was|is) invalid\b/i, /\binvalid (?:refresh[ _]?)?token\b/i, /\btoken (?:has been |was )?revoked\b/i];
      function fe(e) {
        if (null === e || "object" != typeof e) return !1;
        const t = e.name;
        if ("string" == typeof t && pe.has(t)) return !0;
        const r = e.errorCode;
        return !("string" != typeof r || !he.has(r.toLowerCase())) || function (e) {
          if (null === e || "object" != typeof e) return !1;
          const t = e.name,
            r = e.errorCode;
          if ("InvalidRequestError" !== t && ("string" != typeof r || "invalid_request" !== r.toLowerCase())) return !1;
          const n = e.message;
          return "string" == typeof n && me.some(e => e.test(n));
        }(e);
      }
      function ge(e, t) {
        void 0 !== t && t.length > 0 && e.searchParams.set("scope", t.join(" "));
      }
      new Set(["invalid_refresh_token", "token_revoked", "token_expired"]);
      const ye = /\$\{[^}]*\}/;
      function ve(e) {
        if (void 0 === e) return;
        const t = e.trim();
        return 0 !== t.length && ye.test(t) ? t : void 0;
      }
      function we(e) {
        if (void 0 !== ve(e)) return;
        const t = e?.trim();
        return t && t.length > 0 ? t : void 0;
      }
      const be = new Map();
      async function _e(e, t = fetch) {
        if (void 0 === (0, s.sr)(e)) return;
        const r = new URL(e),
          n = `${r.origin}/.well-known/oauth-protected-resource${r.pathname.replace(/\/+$/, "")}`,
          o = be.get(n);
        if (void 0 !== o && o.expiresAtMs > Date.now()) return o.metadata;
        let i;
        try {
          const e = await t(n);
          if (!e.ok) return;
          i = (0, s.vI)(await e.json());
        } catch {
          return;
        }
        return be.set(n, {
          metadata: i,
          expiresAtMs: Date.now() + 3e5
        }), i;
      }
      Error;
      function Se(e, t) {
        if (void 0 === t) return {
          headers: t,
          cursorAuthHeaderValue: void 0,
          cursorAuthOrigin: void 0
        };
        const r = Object.entries(t),
          n = r.find(([e]) => e.toLowerCase() === s.Qy);
        if (void 0 === n) return {
          headers: t,
          cursorAuthHeaderValue: void 0,
          cursorAuthOrigin: void 0
        };
        let o;
        try {
          o = new URL(e).origin;
        } catch {
          o = void 0;
        }
        return {
          headers: Object.fromEntries(r.filter(([e]) => e.toLowerCase() !== s.Qy)),
          cursorAuthHeaderValue: n[1],
          cursorAuthOrigin: o
        };
      }
      function xe(e, t, r) {
        return async (n, o) => {
          let i;
          try {
            i = new URL("string" == typeof n ? n : n.toString()).origin;
          } catch {
            return r(n, o);
          }
          if (i !== t) return r(n, o);
          const a = await e();
          if (void 0 === a || 0 === a.length) return r(n, o);
          const l = new Headers(o?.headers);
          return l.set(s.Qy, a), r(n, {
            ...o,
            headers: l,
            redirect: "manual"
          });
        };
      }
      function ke(e) {
        const t = function (e) {
          if (!e || "object" != typeof e) return;
          const t = e.code;
          if ("number" == typeof t && t >= 100 && t <= 599) return t;
          if ("string" == typeof t && /^\d{3}$/.test(t) && Number(t) >= 100 && Number(t) <= 599) return Number(t);
          const r = e instanceof Error || "string" == typeof e.message ? e.message : void 0;
          if (!r) return;
          const n = r.match(/\bHTTP\s+(\d{3})\b/i);
          if (!n?.[1]) return;
          const o = Number.parseInt(n[1], 10);
          return Number.isNaN(o) ? void 0 : o;
        }(e);
        return void 0 !== t ? 400 === t || 404 === t || 405 === t : !!(e instanceof Error && e.message.toLowerCase().includes("sessionid must be provided")) || function (e) {
          if (!(e instanceof Error)) return !1;
          const t = e,
            r = e.cause?.code;
          return "ECONNREFUSED" === t.code || "ECONNREFUSED" === r || e.message.includes("ECONNREFUSED");
        }(e);
      }
    }