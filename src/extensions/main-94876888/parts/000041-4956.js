4956(e, t, r) {
      "use strict";

      r.d(t, {
        jI: () => E
      });
      var n = r(4792),
        s = r(2557);
      const o = new Map(["AWS4-HMAC-SHA256", "Api-Key", "ApiKey", "Basic", "Bearer", "Bot", "DPoP", "Digest", "GNAP", "HOBA", "Key", "Mutual", "NTLM", "Negotiate", "OAuth", "PrivateToken", "SCRAM-SHA-1", "SCRAM-SHA-256", "Token", "vapid"].map(e => [e.toLowerCase(), e])),
        i = 4096;
      function a(e) {
        return "object" == typeof e && null !== e && "url" in e && "string" == typeof e.url;
      }
      function c(e) {
        return "string" == typeof e ? e : e instanceof URL ? e.toString() : e.url;
      }
      function u(e) {
        const t = [];
        return e.forEach((e, r) => {
          t.push(r);
        }), t.sort();
      }
      function l(e) {
        if (null === e) return null;
        const t = Number.parseInt(e, 10);
        return Number.isNaN(t) ? null : t;
      }
      function d(e, t) {
        if (null == e) return {
          kind: "none",
          bytes: 0,
          contentLength: l(t.get("content-length"))
        };
        if ("string" == typeof e) {
          const r = new TextEncoder().encode(e).length;
          return {
            kind: "text",
            bytes: r,
            contentLength: l(t.get("content-length")) ?? r
          };
        }
        if (e instanceof URLSearchParams) {
          const r = e.toString(),
            n = new TextEncoder().encode(r).length;
          return {
            kind: "text",
            bytes: n,
            contentLength: l(t.get("content-length")) ?? n
          };
        }
        return e instanceof Blob ? {
          kind: "blob",
          bytes: e.size,
          contentLength: l(t.get("content-length")) ?? e.size
        } : e instanceof ArrayBuffer || ArrayBuffer.isView(e) ? {
          kind: "binary",
          bytes: e.byteLength,
          contentLength: l(t.get("content-length")) ?? e.byteLength
        } : "object" == typeof e && null !== e && ("getReader" in e || Symbol.asyncIterator in e) ? {
          kind: "stream",
          bytes: null,
          contentLength: l(t.get("content-length"))
        } : {
          kind: "unknown",
          bytes: null,
          contentLength: l(t.get("content-length"))
        };
      }
      function p(e, t) {
        if (null === e || !e.toLowerCase().startsWith("application/x-www-form-urlencoded")) return;
        const r = "string" == typeof t ? function (e, t) {
          for (const r of e.split("&")) {
            const e = r.indexOf("="),
              n = e >= 0 ? r.slice(0, e) : r;
            let s;
            try {
              s = decodeURIComponent(n.replaceAll("+", " "));
            } catch {
              return;
            }
            if (s !== t) continue;
            const o = e >= 0 ? r.slice(e + 1) : "";
            try {
              return decodeURIComponent(o.replaceAll("+", " "));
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
      function f(e) {
        const {
            input: t,
            init: r
          } = e,
          i = c(t),
          l = (0, n.nT)(i),
          p = function (e, t) {
            const r = new Headers(a(e) ? e.headers : void 0);
            return new Headers(t?.headers).forEach((e, t) => {
              r.set(t, e);
            }), r;
          }(t, r),
          f = u(p),
          h = p.get("content-type"),
          m = (0, s.wN)(p.get("mcp-session-id") ?? void 0),
          g = function (e) {
            if (!e) return null;
            const t = e.trim().split(/\s+/, 1)[0] ?? "";
            return o.get(t.toLowerCase()) ?? "unrecognized";
          }(p.get("authorization"));
        return {
          method: (r?.method ?? (a(t) ? t.method : void 0) ?? "GET").toUpperCase(),
          url: l,
          headers: {
            names: f,
            count: f.length
          },
          contentType: h,
          body: d(r?.body, p),
          sessionIdHash: m ?? null,
          authorizationScheme: g
        };
      }
      function h(e, t) {
        const r = u(e.headers),
          n = l(e.headers.get("content-length"));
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
          sessionIdHash: (0, s.wN)(e.headers.get("mcp-session-id") ?? void 0) ?? null,
          wwwAuthenticateHash: (0, s.wN)(e.headers.get("www-authenticate") ?? void 0) ?? null,
          mcpProtocolVersion: e.headers.get("mcp-protocol-version") ?? null,
          requestId: e.headers.get("x-request-id") ?? null,
          retryAfter: m(e.headers, "retry-after"),
          slackRateLimitType: m(e.headers, "x-slack-ratelimit-type")
        };
      }
      function m(e, t) {
        return e.get(t)?.slice(0, 64) ?? null;
      }
      function g(e) {
        const t = {};
        return void 0 !== e.errorName && (t.name = e.errorName), void 0 !== e.errorMessage && (t.message = e.errorMessage), void 0 !== e.errorType && (t.type = e.errorType), void 0 !== e.oauthErrorCode && (t.oauthErrorCode = e.oauthErrorCode), void 0 !== e.errorResponseSummary && (t.responseSummary = e.errorResponseSummary), void 0 !== e.networkClassification && (t.networkClassification = e.networkClassification), void 0 !== e.sdkErrorKind && (t.sdkErrorKind = e.sdkErrorKind), t;
      }
      function y(e, t) {
        const r = f({
          input: e,
          init: t
        });
        if (void 0 !== p(r.contentType, t?.body)) return !0;
        const n = r.url.path?.toLowerCase() ?? "";
        return n.endsWith("/token") || n.includes("/oauth/token") || n.includes("/connect/token");
      }
      async function _(e, t) {
        try {
          const r = await e.clone().text();
          return r.length > t ? r.slice(0, t) : r;
        } catch {
          return;
        }
      }
      function v(e) {
        if (!function (e) {
          return "/mcp" === e || !0 === e?.endsWith("/mcp");
        }((0, n.nT)(c(e.input)).path)) return (0, s.e)(e.rawText, {
          maxLength: i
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
              o = "string" == typeof r.message ? (0, s.e)(r.message, {
                maxLength: i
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
      async function w(e) {
        const t = await async function (e, t) {
            try {
              if (t.ok) return;
              const r = t.headers.get("content-type")?.toLowerCase() ?? "";
              if (!r.includes("json") && !r.includes("text")) return;
              const n = await _(t, i);
              if (void 0 === n) return;
              return v({
                input: e,
                rawText: n
              });
            } catch {
              return;
            }
          }(e.input, e.response),
          r = void 0 === t ? await async function (e) {
            if (!y(e.input, e.init)) return;
            const t = await _(e.response, i);
            if (void 0 !== t) try {
              return (0, s.dE)(JSON.parse(t));
            } catch {
              return (0, s.e)(t, {
                maxLength: i
              });
            }
          }({
            input: e.input,
            response: e.response,
            init: e.init
          }) : void 0;
        return {
          responseErrorSummary: t,
          oauthTokenErrorBodySummary: r
        };
      }
      function b(e) {
        const {
            logger: t,
            response: r
          } = e,
          n = function (e) {
            const {
                input: t,
                init: r,
                response: n,
                durationMs: s,
                metadata: o,
                responseErrorSummary: i,
                oauthTokenErrorBodySummary: a
              } = e,
              c = f({
                input: t,
                init: r
              }),
              u = p(c.contentType, r?.body);
            return {
              event: "mcp_http_exchange",
              outcome: n.ok ? "success" : "http_error",
              durationMs: s,
              cursorMcp: {
                transport: {
                  ...o,
                  request: c,
                  response: h(n, i),
                  ...(void 0 !== u ? {
                    oauth: {
                      grantType: u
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
          return 401 === e.response.status && null === e.request.authorizationScheme && e.response.headers.has("www-authenticate") && !y(e.input, e.init);
        }({
          response: r,
          request: n.cursorMcp.transport.request,
          input: e.input,
          init: e.init
        }) ? t.warn?.("MCP HTTP exchange completed", n) : t.debug?.("MCP HTTP exchange completed", n);
      }
      function S(e) {
        const {
          logger: t
        } = e;
        t.warn?.("MCP HTTP exchange failed", function (e) {
          const {
              input: t,
              init: r,
              error: n,
              durationMs: o,
              metadata: i,
              responseFromError: a,
              responseErrorSummary: c,
              oauthTokenErrorBodySummary: u
            } = e,
            l = (0, s.X5)(n),
            d = f({
              input: t,
              init: r
            }),
            m = p(d.contentType, r?.body);
          return {
            event: "mcp_http_exchange",
            outcome: "error",
            durationMs: o,
            cursorMcp: {
              transport: {
                ...i,
                request: d,
                response: void 0 !== a ? h(a, c) : {
                  status: l.httpStatus ?? null,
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
                    ...(void 0 !== c ? {
                      errorSummary: c
                    } : {})
                  },
                  requestId: null,
                  sessionIdHash: null,
                  wwwAuthenticateHash: null,
                  mcpProtocolVersion: null,
                  retryAfter: null,
                  slackRateLimitType: null
                },
                ...(void 0 !== m ? {
                  oauth: {
                    grantType: m
                  }
                } : {}),
                ...(void 0 !== u ? {
                  oauthTokenErrorBodySummary: u
                } : {}),
                error: g(l)
              }
            }
          };
        }(e));
      }
      function k(e, t, r) {
        try {
          e();
        } catch {
          t.warn?.("MCP HTTP exchange logging failed", {
            event: "mcp_http_exchange_logging_failure",
            phase: r
          });
        }
      }
      function E(e) {
        const {
          fetch: t,
          logger: r,
          metadata: n,
          logSuccessfulExchanges: o = !0
        } = e;
        return async (e, i) => {
          const a = Date.now();
          try {
            const s = await t(e, i),
              {
                responseErrorSummary: c,
                oauthTokenErrorBodySummary: u
              } = s.ok ? {} : await w({
                input: e,
                init: i,
                response: s
              });
            return !o && s.ok || k(() => {
              b({
                logger: r,
                input: e,
                init: i,
                response: s,
                durationMs: Date.now() - a,
                metadata: n,
                responseErrorSummary: c,
                oauthTokenErrorBodySummary: u
              });
            }, r, "success"), s;
          } catch (t) {
            const o = (0, s.xn)(t),
              {
                responseErrorSummary: c,
                oauthTokenErrorBodySummary: u
              } = o ? await w({
                input: e,
                init: i,
                response: o
              }) : {};
            throw k(() => {
              S({
                logger: r,
                input: e,
                init: i,
                error: t,
                durationMs: Date.now() - a,
                metadata: n,
                responseFromError: o,
                responseErrorSummary: c,
                oauthTokenErrorBodySummary: u
              });
            }, r, "failure"), t;
          }
        };
      }
    },
    9526(e, t, r) {
      "use strict";

      r.d(t, {
        B1j: () => s.B,
        fz: () => a,
        RRj: () => I.RR,
        c8u: () => g.c,
        uOd: () => 8192,
        NjG: () => I.Nj,
        XUi: () => N,
        E_S: () => P,
        Ico: () => h.I,
        O3I: () => p.O3,
        tBH: () => p.tB,
        UKO: () => f.U,
        yZp: () => k.yZ,
        nwZ: () => k.nw,
        eod: () => l.e,
        Fmf: () => m.F,
        jIB: () => d.jI,
        SAT: () => R.SA,
        FMv: () => T.FM,
        $yO: () => p.$y,
        VDJ: () => p.VD,
        VOp: () => b.VO,
        qhs: () => v.qh,
        ptw: () => b.pt,
        eZ7: () => _.eZ,
        Zo$: () => b.Zo,
        X5z: () => p.X5,
        vn5: () => w.v,
        dg: () => _.dg,
        $HQ: () => n.$H,
        zfx: () => $.zf,
        MBX: () => v.MB,
        Gpm: () => I.Gp,
        PKk: () => J.P,
        NOL: () => y.N,
        bIe: () => u,
        sfL: () => c,
        Yl9: () => n.Yl,
        qYO: () => p.qY,
        gOx: () => $.gO,
        _NE: () => n._N,
        Q2T: () => R.Q2,
        Ezk: () => R.Ez,
        qFm: () => A,
        eaG: () => p.e,
        zBU: () => T.zB,
        iOk: () => E.iO,
        YMW: () => T.YM,
        dQS: () => T.dQ,
        KXj: () => x.KX,
        lV: () => w.l,
        mYE: () => T.mY,
        H$2: () => T.H$,
        J_m: () => v.J_,
        X1r: () => v.X1,
        koU: () => S,
        QDM: () => p.QD,
        q2e: () => p.q2,
        mtU: () => M.m,
        utF: () => M.u
      });
      var n = r(768);
      r(623);
      var s = r(8881),
        o = r(1771),
        i = r(1195);
      const a = "mcp_tool.attempt";
      function c(e) {
        return void 0 === e ? "unknown" : "url" in e && e.url.length > 0 ? void 0 !== (0, o.sr)(e.url) ? "rest_mcp" : "streamable_http" : "command" in e ? "stdio" : "unknown";
      }
      function u(e) {
        const t = e.httpStatus ?? (void 0 !== e.error ? (0, i.RI)(e.error) : void 0);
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
      var l = r(8088);
      var d = r(4956),
        p = r(2557),
        f = r(3080),
        h = r(5553),
        m = r(8644),
        g = r(6078);
      var y = r(2573),
        _ = r(6768),
        v = (r(3309), r(4152)),
        w = r(496),
        b = r(7223);
      r(7030);
      function S(e, t) {
        if ("needsUserAuth" === t.type) return !1;
        if ("expired" === t.type) switch (e.type) {
          case "idle":
          case "transient_failure":
          case "dormant":
            return !0;
          case "failed":
          case "closed":
            return !1 !== e.automaticRetry;
          case "connecting":
          case "connected":
          case "degraded":
            return !1;
          default:
            return e;
        }
        switch (e.type) {
          case "idle":
          case "transient_failure":
          case "dormant":
            return !0;
          case "failed":
          case "closed":
            return !1 !== e.automaticRetry;
          case "connecting":
          case "connected":
          case "degraded":
            return !1;
          default:
            return e;
        }
      }
      r(9175);
      var k = r(8691),
        E = r(9052),
        x = r(4420),
        T = r(2915),
        I = r(1521);
      function P(e, t) {
        void 0 !== t && t.length > 0 && e.searchParams.set("scope", t.join(" "));
      }
      new Set(["invalid_refresh_token", "token_revoked", "token_expired"]);
      const O = /\$\{[^}]*\}/;
      function C(e) {
        if (void 0 === e) return;
        const t = e.trim();
        return 0 !== t.length && O.test(t) ? t : void 0;
      }
      function A(e) {
        if (void 0 !== C(e)) return;
        const t = e?.trim();
        return t && t.length > 0 ? t : void 0;
      }
      var R = r(5015),
        $ = r(1219);
      class N {
        constructor() {
          this.listeners = new Set(), this.event = e => (this.listeners.add(e), {
            dispose: () => {
              this.listeners.delete(e);
            }
          });
        }
        fire(e) {
          for (const t of Array.from(this.listeners)) t(e);
        }
        dispose() {
          this.listeners.clear();
        }
      }
      var M = r(2047),
        J = r(8228);
    },
    4420(e, t, r) {
      "use strict";

      let n;
      function s(e) {
        n = e;
      }
      function o() {
        if (!n) throw new Error("McpLifecycleOAuthClientProviderFactory has not been registered. The host (cursor-mcp or mcpProcess) must call setMcpLifecycleOAuthClientProviderFactory() at activation.");
        return n;
      }
      r.d(t, {
        KX: () => s,
        rl: () => o
      });
    },
    4792(e, t, r) {
      "use strict";

      r.d(t, {
        EL: () => s,
        QD: () => c,
        Qt: () => u,
        nT: () => i,
        q2: () => a,
        zd: () => o
      });
      var n = r(9052);
      function s(e) {
        const t = (0, n.KR)(e.identifier);
        if ("error" !== e.level) "warn" !== e.level ? "debug" !== e.level ? t.info(e.message, e.metadata) : t.debug?.(e.message, e.metadata) : t.warn(e.message, e.metadata);else {
          const r = e.error instanceof Error ? e.error : void 0 !== e.error ? new Error(String(e.error)) : void 0;
          t.error(e.message, r, e.metadata);
        }
      }
      function o(e) {
        return Object.fromEntries(Object.entries(e).filter(([, e]) => void 0 !== e));
      }
      function i(e, t) {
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
      function a(e, t) {
        return i(e, t);
      }
      function c(e, t) {
        return i(e, t);
      }
      function u(e) {
        return {
          mcpAuthMeta: e
        };
      }
    },
    9052(e, t, r) {
      "use strict";

      let n;
      function s(e) {
        n = e;
      }
      r.d(t, {
        KR: () => i,
        iO: () => s
      });
      const o = {
        info: () => {},
        warn: () => {},
        error: () => {},
        debug: () => {}
      };
      function i(e) {
        return n?.getLogger(e) ?? o;
      }
    },
    738(e, t, r) {
      "use strict";

      r.d(t, {
        NY: () => o,
        X5: () => i,
        z9: () => s
      });
      var n = r(1771);
      function s(e, t) {
        return !0 !== t?.[n.TI] ? e : {
          ...e,
          [n.TI]: !0
        };
      }
      function o(e) {
        return void 0 !== e && !0 !== e.destructiveHint && !0 === e.readOnlyHint;
      }
      function i(e) {
        return o(e) ? "declared_read" : !1 === e?.readOnlyHint || !0 === e?.destructiveHint ? "write" : "unannotated";
      }
    },
    1970(e, t, r) {
      "use strict";

      r.d(t, {
        $y: () => c,
        qY: () => i,
        tB: () => o
      });
      var n = r(4792),
        s = r(9465);
      function o(e, t) {
        const r = e?.access_token,
          n = "string" == typeof r ? r.length : 0,
          s = Boolean(e?.refresh_token),
          o = "number" == typeof e?.expires_in && Number.isFinite(e.expires_in) ? e.expires_in : null;
        return {
          accessTokenLen: n,
          refreshTokenPresent: s,
          expiresAtTimestamp: t?.expiresInIsFresh && null !== o ? Date.now() + Math.round(1e3 * o) : null,
          grantedScope: "string" == typeof e?.scope && e.scope.length > 0 ? e.scope : null
        };
      }
      function i(e) {
        return e.includes(s.Lt.TOKENS) ? "tokens" : e.includes(s.Lt.CLIENT_INFORMATION) ? "client_information" : e.includes(s.Lt.CODE_VERIFIER) ? "verifier" : "multiple";
      }
      const a = {
        mcp_oauth_callback_completion: "MCP OAuth callback exchange completed",
        mcp_oauth_token_save: "MCP OAuth tokens persisted",
        mcp_oauth_token_client_binding_mismatch: "MCP OAuth token client binding mismatch",
        mcp_oauth_tokens_returned: "MCP OAuth tokens returned to SDK",
        mcp_oauth_refresh_prepare: "MCP OAuth refresh prepared",
        mcp_oauth_refresh_error: "MCP OAuth refresh error",
        mcp_oauth_refresh_result: "MCP OAuth refresh result",
        mcp_oauth_refresh_lease_acquired: "MCP OAuth refresh lock acquired",
        mcp_oauth_refresh_lease_waiting: "MCP OAuth refresh lock held by sibling",
        mcp_oauth_refresh_lease_wait_complete: "MCP OAuth refresh lock released by sibling",
        mcp_oauth_refresh_lease_released: "MCP OAuth refresh lock released",
        mcp_oauth_refresh_lease_heartbeat_renewed: "MCP OAuth refresh lock heartbeat renewed",
        mcp_oauth_refresh_lease_heartbeat_lost: "MCP OAuth refresh lock heartbeat lost",
        mcp_oauth_sibling_refresh_detected: "MCP OAuth sibling already refreshed",
        mcp_oauth_invalidate_credentials_skipped: "MCP OAuth invalidate skipped — preserving tokens",
        mcp_oauth_sdk_refresh_catch_branch: "MCP OAuth SDK refresh catch branch",
        mcp_oauth_invalidate_credentials: "MCP OAuth credentials invalidated",
        mcp_oauth_credentials_cleared: "MCP OAuth credentials cleared (local housekeeping)",
        mcp_oauth_redirect: "MCP OAuth redirect"
      };
      function c(e) {
        !function (e) {
          (0, n.EL)({
            identifier: e.identifier,
            level: e.level ?? "info",
            message: e.message ?? a[e.event],
            metadata: (0, n.Qt)({
              event: e.event,
              commandsVersion: e.commandsVersion ?? "process",
              mcpOAuthOwner: e.mcpOAuthOwner ?? "mcp_process",
              ...(e.fields ?? {})
            }),
            error: e.error
          });
        }({
          identifier: e.identifier,
          event: "mcp_oauth_credentials_cleared",
          level: e.level ?? "debug",
          commandsVersion: e.commandsVersion,
          mcpOAuthOwner: e.mcpOAuthOwner,
          fields: {
            reason: e.reason,
            clearScope: e.clearScope,
            storageKey: e.storageKey,
            hadRefreshToken: e.hadRefreshToken,
            ...(e.fields ?? {})
          }
        });
      }
    },
    2557(e, t, r) {
      "use strict";

      r.d(t, {
        $y: () => o.$y,
        O3: () => c,
        QD: () => s.QD,
        VD: () => T,
        X5: () => E,
        dE: () => b,
        e: () => w,
        q2: () => s.q2,
        qY: () => o.qY,
        tB: () => o.tB,
        wN: () => i,
        xn: () => k
      });
      var n = r(6982),
        s = r(4792),
        o = r(1970);
      function i(e) {
        if (e) return (0, n.createHash)("sha256").update(e).digest("hex").slice(0, 12);
      }
      function a(e) {
        if (e && 0 !== e.length) return i(JSON.stringify([...e].sort()));
      }
      function c(e) {
        return {
          clientIdHash: i(e?.client_id),
          hasClientSecret: (e?.client_secret ?? "").length > 0,
          redirectUrisHash: a(e?.redirect_uris),
          redirectUriCount: e?.redirect_uris?.length ?? 0
        };
      }
      function u(e, t) {
        let r = e;
        for (const e of t) {
          if ("object" != typeof r || null === r || !(e in r)) return;
          r = r[e];
        }
        return r;
      }
      function l(e, t) {
        for (const r of t) if ("string" == typeof u(e, r.split("."))) return u(e, r.split("."));
      }
      function d(e) {
        if (!e || "object" != typeof e) return;
        const t = e.errorCode;
        return "string" == typeof t ? t : void 0;
      }
      function p(e) {
        if (!e) return;
        const t = e.match(/\(HTTP (\d+)\)|Non-200 status code \((\d+)\)|\bHTTP\s+(\d{3})\b/i),
          r = t?.[1] ?? t?.[2] ?? t?.[3];
        if (!r) return;
        const n = Number.parseInt(r, 10);
        return Number.isNaN(n) ? void 0 : n;
      }
      function f(e) {
        if (e instanceof Error) {
          const t = e.message;
          return t && t !== e.name ? w(t) : void 0;
        }
        if (null != e) {
          const t = String(e);
          return t ? w(t) : void 0;
        }
      }
      function h(e) {
        if (e && "object" == typeof e) return e.cause;
      }
      function m(e, t = 4) {
        const r = [];
        let n = e;
        for (let e = 0; e < t && null != n; e++) {
          if (!(n instanceof Error)) {
            r.push(w(String(n)));
            break;
          }
          {
            const e = f(n);
            r.push(e ? `${n.name}: ${e}` : n.name), n = h(n);
          }
        }
        return r.length > 1 ? r.join(" > ") : void 0;
      }
      const g = "[REDACTED]",
        y = /(^|_|-)(token|secret|password|assertion|authorization|verifier|challenge|code)(_|-|$)/i;
      function _(e) {
        return e.replace(/(authorization[^:=\r\n]{0,32}[:=]\s*["']?)(?:[A-Za-z][\w.~+/-]*[ \t]+)?[^"',\s&}]+/gi, `$1${g}`).replace(/((?:access_token|refresh_token|id_token|client_secret|code|password|assertion|token|secret)[^:=\r\n]{0,32}[:=]\s*["']?)([^"',\s&}]+)/gi, `$1${g}`).replace(/(\bBearer\s+)([A-Za-z0-9\-._~+/]+=*)/gi, `$1${g}`);
      }
      function v(e, t = 256) {
        return e.length > t ? `${e.slice(0, Math.max(0, t - 3))}...` : e;
      }
      function w(e, t) {
        return v(_(e), t?.maxLength);
      }
      function b(e) {
        return S(e);
      }
      function S(e) {
        if ("string" == typeof e) return v(_(e));
        if (void 0 !== e) try {
          const t = JSON.stringify(e, (e, t) => e && function (e) {
            const t = e.toLowerCase();
            return "code" === t || "authorization" === t || t.includes("token") || t.includes("secret") || t.includes("password") || t.includes("assertion") || t.includes("verifier") || t.includes("challenge") || y.test(t);
          }(e) ? g : "string" == typeof t ? _(t) : t);
          if (!t) return;
          return v(t);
        } catch {
          return;
        }
      }
      function k(e) {
        if (!e || "object" != typeof e) return;
        const t = [e.response, e.cause?.response];
        for (const e of t) if (e && "object" == typeof e && "status" in e && "number" == typeof e.status && "headers" in e && "function" == typeof e.headers?.get) return e;
      }
      function E(e) {
        const t = h(e),
          r = e instanceof Error ? e.name : null != e ? typeof e : void 0,
          n = t instanceof Error ? t.name : void 0,
          o = f(t),
          i = f(e) ?? o,
          a = l(e, ["code", "cause.code"]),
          c = d(e) ?? d(t) ?? l(e, ["errorCode", "error", "cause.errorCode", "cause.error", "body.error", "response.body.error"]),
          g = function (e, t) {
            for (const r of t) {
              const t = u(e, r.split("."));
              if ("number" == typeof t && Number.isFinite(t)) return t;
            }
          }(e, ["status", "statusCode", "response.status", "response.statusCode", "cause.status", "cause.statusCode", "cause.response.status", "cause.response.statusCode"]) ?? p(i) ?? p(o),
          y = S(u(e, ["response", "body"]) ?? u(e, ["body"]) ?? u(e, ["data"]) ?? u(e, ["cause", "body"]) ?? u(e, ["cause", "response", "body"])),
          _ = function (e) {
            const t = e.message?.toLowerCase(),
              r = e.code?.toLowerCase();
            return t?.includes("timed out") || t?.includes("timeout") || t?.includes("etimedout") || "etimedout" === r ? "timeout" : t?.includes("enotfound") || t?.includes("eai_again") || t?.includes("dns") || "enotfound" === r || "eai_again" === r ? "dns" : t?.includes("certificate") || t?.includes("tls") || t?.includes("ssl") ? "tls" : t?.includes("econnreset") || t?.includes("connection reset") || "econnreset" === r ? "connection_reset" : t?.includes("econnrefused") || t?.includes("connection refused") || "econnrefused" === r ? "connection_refused" : void 0;
          }({
            message: i,
            code: a
          }),
          v = c ? "oauth_error" : _ ? "auth_transport_error" : i ? "generic_error" : void 0;
        return (0, s.zd)({
          errorName: r,
          errorMessage: i,
          errorType: null != e ? typeof e : void 0,
          httpStatus: g,
          oauthErrorCode: c,
          errorResponseSummary: y,
          networkClassification: _,
          causeName: n,
          causeMessage: o,
          causeChain: m(e),
          sdkErrorKind: v
        });
      }
      const x = {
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
      function T(e) {
        const t = e.message ?? x[e.event],
          r = {
            event: e.event,
            cursorMcp: {
              oauth: (0, s.zd)({
                ...e.metadata
              })
            }
          },
          n = e.level ?? "info";
        "error" !== n ? "warn" !== n ? "debug" !== n ? e.logger.info?.(t, r) : e.logger.debug?.(t, r) : e.logger.warn?.(t, r) : e.logger.error?.(t, e.error, r);
      }
    },
    9206(e, t, r) {
      "use strict";

      function n(e) {
        const t = new TextEncoder().encode(e);
        let r = "";
        for (const e of t) r += String.fromCharCode(e);
        return ("function" == typeof btoa ? btoa(r) : Buffer.from(t).toString("base64")).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/u, "");
      }
      function s(e) {
        const t = e.padEnd(4 * Math.ceil(e.length / 4), "=").replace(/-/g, "+").replace(/_/g, "/"),
          r = "function" == typeof atob ? atob(t) : Buffer.from(t, "base64").toString("binary"),
          n = Uint8Array.from(r, e => e.charCodeAt(0));
        return new TextDecoder().decode(n);
      }
      r.d(t, {
        $: () => n,
        Z: () => s
      });
    },
    9465(e, t, r) {
      "use strict";

      r.d(t, {
        L1: () => u,
        S$: () => i,
        ds: () => c,
        vL: () => a
      });
      var n = r(768),
        s = r(9206);
      const o = {
        CODE_VERIFIER: "mcp_code_verifier",
        SERVER_URL: "mcp_server_url",
        TOKENS: "mcp_tokens",
        CLIENT_INFORMATION: "mcp_client_information",
        OAUTH_RETENTION: "mcp_oauth_retention",
        OAUTH_ATTEMPT: "mcp_oauth_attempt",
        OAUTH_ATTEMPT_CLIENT_SECRET: "mcp_oauth_attempt_client_secret",
        UPDATED_AT: "mcp_oauth_updated_at_ms",
        GRANT_HOLD: "mcp_grant_hold"
      };
      function i({
        baseKey: e,
        identifier: t
      }) {
        return `[${t}] ${e}`;
      }
      function a({
        baseKey: e,
        serverUrl: t
      }) {
        const r = (0, n.Yl)(t);
        return `[url:${(0, s.$)(r)}] ${e}`;
      }
      function c(e) {
        return `[oauth-attempt:${e}] ${o.OAUTH_ATTEMPT_CLIENT_SECRET}`;
      }
      function u(e) {
        return `[oauth-attempt:${e}] ${o.CODE_VERIFIER}`;
      }
      r.d(t, ["Lt", 0, o]);
    },
    1521(e, t, r) {
      "use strict";

      r.d(t, {
        Gp: () => d,
        Nj: () => n,
        RR: () => s,
        ZN: () => o,
        zG: () => a
      });
      class n extends Error {
        constructor(e) {
          super(`OAuth refresh race detected for ${e}: sibling already rotated tokens; reconnecting to use fresh credentials`), this.name = "SiblingAlreadyRefreshedError";
        }
      }
      class s extends Error {
        constructor(e) {
          super(`OAuth loopback redirect ${e} could not be bound; it is the only redirect registered for this desktop client`), this.name = "McpOAuthLoopbackUnavailableError";
        }
      }
      function o(e) {
        return e instanceof Error && "McpOAuthLoopbackUnavailableError" === e.name;
      }
      const i = "OAuthRefreshTransientError";
      function a(e) {
        return e instanceof Error && e.name === i;
      }
      const c = new Set(["UnauthorizedError", "InvalidGrantError", "InvalidTokenError", "InvalidClientError", "UnauthorizedClientError"]),
        u = new Set(["invalid_grant", "invalid_token", "invalid_client", "unauthorized_client"]),
        l = [/\btoken (?:has |is )?expired\b/i, /\btoken (?:was|is) invalid\b/i, /\binvalid (?:refresh[ _]?)?token\b/i, /\btoken (?:has been |was )?revoked\b/i];
      function d(e) {
        if (null === e || "object" != typeof e) return !1;
        const t = e.name;
        if ("string" == typeof t && c.has(t)) return !0;
        const r = e.errorCode;
        return !("string" != typeof r || !u.has(r.toLowerCase())) || function (e) {
          if (null === e || "object" != typeof e) return !1;
          const t = e.name,
            r = e.errorCode;
          if ("InvalidRequestError" !== t && ("string" != typeof r || "invalid_request" !== r.toLowerCase())) return !1;
          const n = e.message;
          return "string" == typeof n && l.some(e => e.test(n));
        }(e);
      }
      r.d(t, ["S2", 0, u, "k_", 0, c, "yV", 0, i]);
    }