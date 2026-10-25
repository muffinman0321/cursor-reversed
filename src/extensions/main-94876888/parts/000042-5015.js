5015(e, t, r) {
      "use strict";

      r.d(t, {
        Ez: () => o,
        Q2: () => i,
        SA: () => a
      });
      var n = r(1771);
      const s = new Map();
      async function o(e, t = fetch) {
        if (void 0 === (0, n.sr)(e)) return;
        const r = new URL(e),
          o = `${r.origin}/.well-known/oauth-protected-resource${r.pathname.replace(/\/+$/, "")}`,
          i = s.get(o);
        if (void 0 !== i && i.expiresAtMs > Date.now()) return i.metadata;
        let a;
        try {
          const e = await t(o);
          if (!e.ok) return;
          a = (0, n.vI)(await e.json());
        } catch {
          return;
        }
        return s.set(o, {
          metadata: a,
          expiresAtMs: Date.now() + 3e5
        }), a;
      }
      async function i(e) {
        const t = await o(e.serverUrl, e.fetchImpl);
        return (0, n.OY)({
          loopbackIpv4: !0 === t?.loopbackIpv4 || (0, n.HY)(e.serverUrl, e.ipv4Hosts),
          redirectUrl: e.redirectUrl
        });
      }
      function a(e, t) {
        return void 0 === e || void 0 === (0, n.sr)(e) ? n.U4 : async (r, s) => {
          const i = await o(e, t);
          if (!0 !== i?.omitResourceIndicator) return (0, n.U4)(r, s);
        };
      }
    },
    2915(e, t, r) {
      "use strict";

      r.d(t, {
        E7: () => _,
        FM: () => l,
        H$: () => h,
        OV: () => u,
        UZ: () => y,
        XP: () => m,
        YM: () => c,
        dQ: () => a,
        ef: () => v,
        mY: () => d,
        zB: () => g
      });
      var n = r(8691);
      let s,
        o,
        i = "local";
      function a(e) {
        s = e;
      }
      function c(e) {
        i = e;
      }
      function u() {
        return i;
      }
      function l(e, t, r = "distribution", n = []) {
        if (!s) return;
        const o = [`lease_connection:${i}`, ...n];
        try {
          s.emit(e, t, r, o);
        } catch {}
      }
      function d(e) {
        o = e;
      }
      let p,
        f = "v1";
      function h(e) {
        f = e;
      }
      function m() {
        return f;
      }
      function g(e) {
        p = e;
      }
      function y(e) {
        return p ? p(e) : {
          mcpAuthMeta: e
        };
      }
      function _(e) {
        const t = [`failure_reason:${e.reason}`, `retryable:${String(e.retryable)}`];
        return void 0 !== e.httpStatus && t.push(`status_code:${String(e.httpStatus)}`), t;
      }
      function v({
        identifier: e,
        phase: t,
        error: r,
        serverType: s,
        classification: i,
        captureException: a = !0,
        extraData: c
      }) {
        const u = i ?? (0, n.FI)(r, s),
          l = r instanceof Error ? r.message : String(r),
          d = {
            identifier: e,
            phase: t,
            reason: u.reason,
            retryable: u.retryable,
            http_status: u.httpStatus,
            server_type: s,
            ...c
          };
        if (o && (o.addBreadcrumb({
          category: "mcp.v2.failure",
          level: "error",
          message: l,
          data: d
        }), a)) {
          const e = new Error(l);
          e.name = "McpV2Error", e.stack = r instanceof Error ? r.stack : void 0, e.mcpFailure = d, o.captureException(e);
        }
        return u;
      }
    },
    3080(e, t, r) {
      "use strict";

      r.d(t, {
        U: () => h
      });
      const n = new Set(["admin_policy_enforced", "policy_enforced"]),
        s = new Set(["invalid_grant", "interaction_required", "unauthorized_client", "invalid_resource"]),
        o = new Set(["50105", "53000", "53001", "53002", "53003", "53004", "530032", "90094", "7000112", "500014"]),
        i = new Map([["50173", "refresh_token_revoked"], ["50076", "mfa_required"], ["50078", "mfa_required"], ["50079", "mfa_required"], ["50057", "account_disabled"], ["65001", "consent_required"]]),
        a = "expired or revoked",
        c = new Set(["InvalidGrantError", "InvalidRequestError"]),
        u = /^http 4\d\d: invalid oauth error response\b.*\braw body: (.*)$/s,
        l = [{
          reason: "refresh_token_does_not_exist",
          needle: "no such refresh token"
        }, {
          reason: "refresh_token_does_not_exist",
          needle: "refresh token not found"
        }, {
          reason: "refresh_token_invalid",
          needle: "refresh token is invalid"
        }],
        d = [{
          reason: "client_id_mismatch",
          needle: "client id mismatch"
        }, {
          reason: "client_id_mismatch",
          needle: "client_id mismatch"
        }, {
          reason: "issued_to_different_client",
          needle: "issued to different client"
        }, {
          reason: "issued_to_different_client",
          needle: "issued to another client"
        }, {
          reason: "grant_not_found",
          needle: "grant not found"
        }, {
          reason: "refresh_token_revoked",
          needle: "has been revoked"
        }, {
          reason: "refresh_token_revoked",
          needle: "token revoked"
        }, {
          reason: "refresh_token_does_not_exist",
          needle: "refresh token does not exist"
        }, {
          reason: "refresh_token_expired",
          needle: "token has expired"
        }, {
          reason: "refresh_token_expired",
          needle: "token is expired"
        }, {
          reason: "refresh_token_expired",
          needle: "token expired"
        }, {
          reason: "refresh_token_invalid",
          needle: "token was invalid"
        }, {
          reason: "refresh_token_invalid",
          needle: "token is invalid"
        }],
        p = ["invalid refresh token", "refresh token is invalid", "invalid or expired refresh token", "failed to refresh token", "invalid_grant"];
      function f(e) {
        const {
          code: t,
          message: r
        } = e;
        if (void 0 !== t) return n.has(t) ? {
          reason: "admin_blocked",
          matchedMessage: t
        } : s.has(t) ? function (e) {
          const t = /^aadsts(\d+)\b/.exec(e)?.[1];
          return void 0 !== t && o.has(t) ? {
            reason: "admin_blocked",
            matchedMessage: `aadsts${t}`
          } : void 0;
        }(r) : e.allowNonRfcDeadGrant ? function (e) {
          const {
            code: t,
            message: r
          } = e;
          return "unauthorized_user" === t || "access_denied" === t && "missing or unknown user" === r ? {
            reason: "user_access_revoked",
            matchedMessage: t
          } : void 0;
        }({
          code: t,
          message: r
        }) : void 0;
      }
      function h(e, t) {
        const r = function (e) {
          return e instanceof Error || null !== e && "object" == typeof e ? e : void 0;
        }(e);
        if (void 0 === r) return;
        const n = t ?? {},
          s = "string" == typeof (o = r.message) ? o.toLowerCase().trim() : "";
        var o;
        const h = !0 === n.allowNonRfcDeadGrant,
          m = f({
            code: n.tokenEndpointErrorCode?.toLowerCase(),
            message: s,
            allowNonRfcDeadGrant: h
          });
        if (void 0 !== m) return m;
        const g = "string" == typeof r.name ? r.name : "";
        return c.has(g) ? function (e) {
          const t = d.find(({
            needle: t
          }) => e.includes(t));
          return void 0 === t ? void 0 : {
            reason: t.reason,
            matchedMessage: e
          };
        }(s) ?? (!0 === n.allowInvalidGrantGeneric ? function (e) {
          if ("InvalidGrantError" !== e.name) return;
          const t = /^aadsts(\d+)\b/.exec(e.message)?.[1],
            r = void 0 === t ? void 0 : i.get(t);
          return void 0 === r ? void 0 : {
            reason: r,
            matchedMessage: `aadsts${t}`
          };
        }({
          name: g,
          message: s
        }) ?? ("InvalidGrantError" === (y = {
          name: g,
          message: s
        }).name && y.message.includes(a) ? {
          reason: "refresh_token_revoked",
          matchedMessage: a
        } : void 0) ?? function (e) {
          return p.some(t => e.includes(t)) ? {
            reason: "invalid_grant_generic",
            matchedMessage: e
          } : void 0;
        }(s) : void 0) : h ? function (e) {
          const {
            name: t,
            message: r
          } = e;
          if ("ServerError" !== t) return;
          const n = u.exec(r)?.[1];
          if (void 0 === n) return;
          const s = l.find(({
            needle: e
          }) => n.includes(e));
          return void 0 === s ? void 0 : {
            reason: s.reason,
            matchedMessage: s.needle
          };
        }({
          name: g,
          message: s
        }) : void 0;
        var y;
      }
    },
    1219(e, t, r) {
      "use strict";

      r.d(t, {
        gO: () => o,
        zf: () => i
      });
      class n extends Error {
        constructor() {
          super("MCP operation aborted"), this.isMcpAbortError = !0, this.name = "McpAbortError";
        }
      }
      function s(e) {
        return e.reason instanceof Error && !("undefined" != typeof DOMException && e.reason instanceof DOMException) ? e.reason : new n();
      }
      function o(e, t) {
        return t ? t.aborted ? (e.catch(() => {}), Promise.reject(s(t))) : new Promise((r, n) => {
          const o = () => n(s(t));
          t.addEventListener("abort", o, {
            once: !0
          }), e.then(r, n).finally(() => t.removeEventListener("abort", o));
        }) : e;
      }
      function i(e, t) {
        return e instanceof n || !0 === t?.aborted;
      }
    },
    3168(e, t, r) {
      "use strict";

      function n(e) {
        return /\b(timeout|timed out|deadline exceeded)\b/i.test(e);
      }
      r.d(t, {
        v: () => n
      });
    },
    8644(e, t, r) {
      "use strict";

      r.d(t, {
        F: () => i
      });
      var n = r(768);
      const s = ["0.0.0.0/0", "::/0"];
      function o(e) {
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
      function i(e) {
        const t = !0 === e.enabled,
          r = o(e.mcpNetworkDenylist),
          i = "deny_all" === e.mcpNetworkMode || r.entries.includes("*") || r.hasInvalidEntries,
          a = t ? function (e) {
            if ("allow_all" === e.mcpNetworkMode) return [...s];
            const t = o(e.mcpNetworkAllowlist);
            if ("allowlist" === e.mcpNetworkMode) return t.entries.includes("*") ? [...s] : t.entries;
            if (!function (e) {
              return (e.mcpNetworkAllowlist ?? []).some(e => e.trim().length > 0);
            }(e)) return [...s];
            const r = (0, n.b6)(e);
            return r.includes("*") ? [...s] : r;
          }(e) : [],
          c = t ? i ? ["*"] : r.entries : [];
        return JSON.stringify({
          enabled: t,
          mode: e.mcpNetworkMode,
          allow: i ? [] : a,
          deny: c
        });
      }
    },
    5553(e, t, r) {
      "use strict";

      r.d(t, {
        I: () => a
      });
      var n = r(768);
      const s = ["0.0.0.0/0", "::/0"];
      function o(e) {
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
      function i(e) {
        const t = o(e.mcpNetworkAllowlist),
          r = o(e.mcpNetworkDenylist),
          n = e.mcpNetworkMode;
        if ("deny_all" === n || r.entries.includes("*") || r.hasInvalidEntries) return {
          version: 1,
          default: "deny"
        };
        if ("allow_all" === n) return {
          version: 1,
          default: "deny",
          allow: [...s],
          ...(r.entries.length > 0 ? {
            deny: r.entries
          } : {})
        };
        if ("allowlist" === n || t.hasConfiguredEntries) {
          const e = function (e) {
            return e.entries.includes("*") ? [...s] : e.entries;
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
          allow: [...s],
          ...(r.entries.length > 0 ? {
            deny: r.entries
          } : {})
        };
      }
      async function a(e, t) {
        const {
            resolveSandboxPolicyForWorkspace: n
          } = await Promise.resolve().then(r.bind(r, 5880)),
          s = {
            type: "workspace_readwrite",
            sandboxWorkspaceRoot: t,
            networkPolicy: i(e),
            networkPolicyStrict: !0
          },
          {
            policy: o
          } = await n(t, {
            perUser: s
          });
        return o;
      }
    },
    6078(e, t, r) {
      "use strict";

      r.d(t, {
        c: () => n
      });
      class n extends Error {
        constructor(e, t) {
          super(`MCP server "${e}" requires sandboxing because MCP Network Controls are enabled, but the sandbox is not supported on this platform or system. The server was not started.`), this.serverName = e, this.name = "McpSandboxUnavailableError", void 0 !== t && (this.cause = t);
        }
      }
    },
    768(e, t, r) {
      "use strict";

      r.d(t, {
        $H: () => W,
        WV: () => g,
        Yl: () => m,
        _N: () => K,
        b6: () => q,
        bi: () => R,
        si: () => y
      });
      const n = BigInt(0),
        s = BigInt(8),
        o = BigInt(16),
        i = BigInt(65535);
      function a(e) {
        const t = e.split(".");
        if (4 !== t.length) return;
        let r = n;
        for (const e of t) {
          if (!/^\d{1,3}$/.test(e)) return;
          const t = Number(e);
          if (!Number.isInteger(t) || t < 0 || t > 255) return;
          r = r << s | BigInt(t);
        }
        return {
          version: 4,
          value: r
        };
      }
      function c(e) {
        if (0 === e.length) return [];
        const t = [],
          r = e.split(":");
        for (let e = 0; e < r.length; e++) {
          const n = r[e];
          if (0 === n.length) return;
          if (n.includes(".")) {
            if (e !== r.length - 1) return;
            const s = a(n);
            if (!s) return;
            t.push(Number(s.value >> o & i)), t.push(Number(s.value & i));
          } else {
            if (!/^[0-9a-f]{1,4}$/i.test(n)) return;
            t.push(Number.parseInt(n, 16));
          }
        }
        return t;
      }
      function u(e) {
        return a(e) ?? function (e) {
          const t = D(e);
          if (0 === t.length || t.includes(":::")) return;
          const r = t.indexOf("::");
          if (-1 === r) {
            const e = c(t);
            if (!e || 8 !== e.length) return;
            return {
              version: 6,
              value: e.reduce((e, t) => e << o | BigInt(t), n)
            };
          }
          if (-1 !== t.indexOf("::", r + 1)) return;
          const s = t.slice(0, r),
            i = t.slice(r + 2),
            a = c(s),
            u = c(i);
          if (!a || !u) return;
          const l = a.length + u.length;
          if (l > 7) return;
          return {
            version: 6,
            value: [...a, ...new Array(8 - l).fill(0), ...u].reduce((e, t) => e << o | BigInt(t), n)
          };
        }(e);
      }
      const l = new Map(),
        d = new Map();
      function p(e) {
        const t = l.get(e);
        if (t) return t;
        l.size >= $ && l.clear();
        const r = function (e) {
          const t = D(e);
          if ("*" === t) return {
            kind: "matchAll"
          };
          if (t.includes("/")) {
            const e = t.lastIndexOf("/");
            if (e <= 0 || e === t.length - 1) return {
              kind: "invalidCidr"
            };
            const r = u(t.slice(0, e));
            if (!r) return {
              kind: "invalidCidr"
            };
            const n = Number(t.slice(e + 1)),
              s = 4 === r.version ? 32 : 128;
            if (!Number.isInteger(n) || n < 0 || n > s) return {
              kind: "invalidCidr"
            };
            const o = BigInt(s - n);
            return {
              kind: "cidr",
              version: r.version,
              shift: o,
              shiftedNetwork: r.value >> o
            };
          }
          return t.startsWith("*.") ? {
            kind: "subdomainOrBase",
            suffix: t.slice(2)
          } : {
            kind: "exact",
            value: t
          };
        }(e);
        return l.set(e, r), r;
      }
      function f(e, t) {
        switch (t.kind) {
          case "matchAll":
            return !0;
          case "invalidCidr":
            return !1;
          case "cidr":
            {
              const r = function (e) {
                if (d.has(e)) return d.get(e);
                d.size >= $ && d.clear();
                const t = u(e);
                return d.set(e, t), t;
              }(e);
              return void 0 !== r && r.version === t.version && r.value >> t.shift === t.shiftedNetwork;
            }
          case "subdomainOrBase":
            return e === t.suffix || e.endsWith(`.${t.suffix}`);
          case "exact":
            return e === t.value;
        }
      }
      function h(e, t) {
        return f(D(e), p(t));
      }
      function m(e) {
        try {
          const t = new URL(e),
            r = new URL(t.pathname, t.origin);
          return r.search = t.search, r.pathname.endsWith("/") && r.pathname.length > 1 && (r.pathname = r.pathname.slice(0, -1)), "/" === r.pathname ? r.origin + r.search : r.toString();
        } catch {
          return e.toLowerCase().trim();
        }
      }
      function g(e) {
        return {
          transportServerUrl: e,
          canonicalServerUrl: m(e)
        };
      }
      function y(e) {
        try {
          return new URL(m(e)).hostname.toLowerCase();
        } catch {
          return;
        }
      }
      new Set(["airtable.com", "anysphere.co", "api.aws", "apify.com", "asana.com", "ashbyhq.com", "atlassian.com", "atlassian.net", "azuredatabricks.net", "box.com", "buildkite.com", "calendly.com", "canva.com", "clickhouse.cloud", "clickup.com", "cloudflare.com", "composio.dev", "context7.com", "cursor.com", "cursor.sh", "cursorapi.com", "databricks.com", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "dropbox.com", "elevenlabs.io", "exa.ai", "figma.com", "firecrawl.dev", "github.com", "githubcopilot.com", "gitlab.com", "google.com", "googleapis.com", "granola.ai", "hex.tech", "hubspot.com", "huggingface.co", "intercom.com", "linear.app", "monday.com", "neon.tech", "notion.com", "plain.com", "posthog.com", "prisma.io", "railway.com", "ramp.com", "render.com", "salesforce.com", "sentry.dev", "sentry.io", "slack.com", "snowflakecomputing.com", "spacelift.io", "statsig.com", "stripe.com", "supabase.com", "todoist.net", "vercel.com", "workos.com", "x.ai", "x.com", "zapier.com"]);
      function _(e) {
        return /\s/.test(e);
      }
      const v = "[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?",
        w = new RegExp(`^(?:${v}\\.)*${v}$`),
        b = new RegExp(`^\\*\\.(?:${v}\\.)*${v}$`),
        S = "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)",
        k = new RegExp(`^${S}(?:\\.${S}){3}$`),
        E = /^[0-9a-f:]+$/,
        x = new RegExp(`^(?:${S}(?:\\.${S}){3}|[0-9a-f:]+)\\/\\d{1,3}$`);
      function T(e) {
        const t = D(e);
        return t.length > 0 && t.length <= 253 && w.test(t);
      }
      function I(e) {
        const t = D(e);
        return k.test(t) || function (e) {
          const t = D(e);
          if (!E.test(t)) return !1;
          try {
            return new URL(`https://[${t}]`), !0;
          } catch {
            return !1;
          }
        }(t);
      }
      function P(e, t) {
        return "" === t || "http:" === e && "80" === t || "https:" === e && "443" === t;
      }
      function O(e) {
        try {
          const t = new URL(e);
          return ("http:" === t.protocol || "https:" === t.protocol) && !(0 === t.hostname.length || t.username.length > 0 || t.password.length > 0) && "" === t.hash && function (e) {
            const t = e.toLowerCase();
            return !t.includes("*") && (T(t) || I(t));
          }(t.hostname);
        } catch {
          return !1;
        }
      }
      function C(e) {
        const t = new URL(e.pathname || "/", e.origin);
        if (t.search = e.search, t.pathname.endsWith("/") && t.pathname.length > 1 && (t.pathname = t.pathname.slice(0, -1)), "/" === t.pathname && "" === t.search) {
          const t = e.protocol.toLowerCase();
          let r = `${t}//${e.hostname.toLowerCase()}`;
          return P(t, e.port) || (r += `:${e.port}`), r;
        }
        const r = e.protocol.toLowerCase();
        let n = `${r}//${e.hostname.toLowerCase()}`;
        return P(r, e.port) || (n += `:${e.port}`), `${n}${t.pathname}${t.search}`;
      }
      function A(e) {
        if (e.includes("://")) return O(e);
        const t = D(e);
        return "*" === t || !!b.test(t) || (t.includes("/") ? function (e) {
          const t = D(e);
          if (!x.test(t)) return !1;
          const [r] = t.split("/");
          return void 0 !== r && h(r, t);
        }(t) : T(t) || I(t));
      }
      function R(e) {
        if (N.has(e)) return N.get(e);
        N.size >= $ && N.clear();
        const t = function (e) {
          const t = e.trim();
          if (0 === t.length) return;
          const r = t.lastIndexOf("/");
          if (!t.includes("://") && r > 0 && /^\d+$/.test(t.slice(r + 1).trim())) {
            const e = `${D(t.slice(0, r))}/${t.slice(r + 1).trim()}`;
            return A(e) ? e : void 0;
          }
          if (_(t) || t.includes("#") || t.includes("@")) return;
          const n = t.indexOf("://");
          if (-1 !== n) {
            const e = t.slice(0, n).toLowerCase();
            if ("http" !== e && "https" !== e) return;
            try {
              const e = new URL(t);
              if (0 === e.hostname.length || e.username.length > 0 || e.password.length > 0) return;
              const r = "/" !== e.pathname && "" !== e.pathname,
                n = "" !== e.search;
              if (e.hostname.includes("*")) return;
              if (r || n) {
                const t = C(e);
                if (!A(t)) return;
                return t;
              }
              {
                const t = C(e);
                if (!A(t)) return;
                return t;
              }
            } catch {
              return;
            }
          } else if (t.includes("/")) return;
          const s = t.trim().toLowerCase(),
            o = function (e) {
              const t = e.indexOf(":");
              if (-1 === t) return e;
              const r = e.slice(t + 1);
              return /^\d+$/.test(r) ? e.slice(0, t) : e;
            }(s);
          if (0 === o.length || !A(o)) return;
          if (o !== s && "*" === o) return;
          return o;
        }(e);
        return N.set(e, t), t;
      }
      const $ = 2048,
        N = new Map(),
        M = new Map();
      function J(e, t) {
        if (!e.includes("*")) return e === t;
        const r = e.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
        return new RegExp(`^${r}$`).test(t);
      }
      function j(e) {
        return (e ?? []).flatMap(e => {
          const t = R(e);
          return void 0 === t ? [] : [t];
        });
      }
      function D(e) {
        const t = e.trim().toLowerCase();
        return t.startsWith("[") && t.endsWith("]") ? t.slice(1, -1) : t;
      }
      function F(e) {
        const t = e.trim();
        if (0 === t.length) return;
        const r = t.includes("://") ? t : `https://${t}`;
        try {
          return new URL(r);
        } catch {
          return;
        }
      }
      function q(e) {
        return j(e.mcpNetworkAllowlist);
      }
      function U(e) {
        const t = e?.trim();
        return t && t.length > 0 ? t : void 0;
      }
      function B(e) {
        if (!0 !== e?.allowUserOverrideMcpServers) return;
        const t = (e.deniedMcpServers ?? []).flatMap(e => {
          const t = U(e.serverUrl),
            r = void 0 === t ? void 0 : function (e) {
              const t = e.trim();
              if (0 === t.length) return;
              if (function (e) {
                const t = e.indexOf("://");
                if (-1 === t) return !1;
                const r = e.slice(t + 3),
                  n = r.indexOf("/");
                return -1 === n ? r.includes("?") : r.slice(n).includes("*");
              }(t)) {
                const e = t.indexOf("://");
                if (-1 !== e) {
                  const r = t.slice(e + 3).split(/[/?#]/, 1)[0];
                  if (r?.includes("*")) {
                    const e = R(r.replace(/:\d+$/, ""));
                    if (void 0 !== e) return e;
                  }
                }
                return;
              }
              if (!t.includes("://") && t.includes("*") && "*" !== t && !t.startsWith("*.")) return;
              const r = R(e);
              if (void 0 !== r) return r;
              const n = e.indexOf("://");
              if (-1 === n) return;
              const s = e.slice(0, n).toLowerCase();
              if ("http" !== s && "https" !== s) return;
              const o = e.slice(n + 3).split(/[/?#]/, 1)[0];
              if (void 0 === o || o.includes("@")) return;
              const i = R(o.replace(/:\d+$/, ""));
              if (void 0 !== i) return i;
              try {
                return R(new URL(e).hostname);
              } catch {
                return;
              }
            }(t);
          return void 0 === r ? [] : [r];
        });
        return t.length > 0 ? t : void 0;
      }
      function z(e) {
        return U(e)?.toLowerCase();
      }
      function L(e, t) {
        const r = z(e.builtinServer),
          n = z(t.builtinServer);
        if (void 0 !== r || void 0 !== n) return void 0 !== r && r === n;
        const s = U(e.command),
          o = U(e.serverUrl);
        if (void 0 === s && void 0 === o) return !1;
        const i = void 0 === s || void 0 !== t.command && J(s, t.command),
          a = void 0 === o || void 0 !== t.url && function (e, t) {
            if (J(e, t)) return !0;
            let r;
            return M.has(t) ? r = M.get(t) : (M.size >= $ && M.clear(), r = F(t), M.set(t, r)), !!r && h(r.hostname, e);
          }(o, t.url);
        return i && a;
      }
      function V(e, t, r) {
        return void 0 !== r?.command && void 0 === r.url && void 0 === t && !0 === e?.allowUserOverrideMcpServers;
      }
      function K({
        allowedMcpConfiguration: e,
        server: t,
        localAgentNetworkAllowlist: r,
        blockMessage: n,
        unmatchedServerAllowlist: s,
        aggregateManagedServerNetworkAllowlists: o = !0,
        stdioPlatform: i,
        unsandboxUserExtensionStdio: a
      }) {
        const c = e?.allowedMcpServers,
          u = B(e),
          l = void 0 === t ? void 0 : function (e, t) {
            return e?.find(e => L(e, t));
          }(c, t),
          d = V(e, l, t),
          p = function ({
            allowedMcpConfiguration: e,
            matchedServer: t,
            server: r
          }) {
            return void 0 === r ? (e?.allowedMcpServers?.length ?? 0) > 0 : void 0 !== t || V(e, t, r);
          }({
            allowedMcpConfiguration: e,
            matchedServer: l,
            server: t
          }) || void 0 === t && void 0 !== u,
          f = void 0 === t ? o ? c?.flatMap(e => e.networkAllowlist ?? []) : void 0 : d ? [] : function (e, t, r) {
            return void 0 === e ? r : [...(e.networkAllowlist ?? []), ...(void 0 !== U(e.serverUrl) && void 0 !== t.url ? [t.url] : [])];
          }(l, t, s),
          h = d && "win32" === i && !0 === a;
        let m;
        m = void 0 === t ? void 0 : h ? "no_sandbox" : d ? "allow_all" : function (e, t) {
          var r;
          if (void 0 !== U(e?.command) && void 0 !== t.command && void 0 === t.url) return r = e?.networkMode, ("allow_all" === r || "allowlist" === r || "deny_all" === r || "no_sandbox" === r ? r : void 0) ?? "no_sandbox";
        }(l, t);
        const g = void 0 === t || d ? u : void 0;
        return {
          enabled: p,
          mcpNetworkAllowlist: f,
          ...(void 0 !== m ? {
            mcpNetworkMode: m
          } : {}),
          ...(void 0 !== g ? {
            mcpNetworkDenylist: g
          } : {}),
          ...(void 0 !== r ? {
            localAgentNetworkAllowlist: r
          } : {}),
          ...(void 0 !== n ? {
            blockMessage: n
          } : {}),
          ...(h ? {
            win32UserExtensionUnsandbox: !0
          } : {})
        };
      }
      function W(e) {
        if (!0 === e?.enabled && "no_sandbox" !== e.mcpNetworkMode) return e;
      }
    },
    1195(e, t, r) {
      "use strict";

      r.d(t, {
        AR: () => y,
        Hr: () => p,
        QB: () => _,
        RI: () => d
      });
      var n = r(3168);
      const s = new Set(["EAI_AGAIN", "ECONNABORTED", "ECONNREFUSED", "ECONNRESET", "EHOSTUNREACH", "ENETDOWN", "ENETUNREACH", "ENOTFOUND", "EPIPE", "ETIMEDOUT", "EADDRNOTAVAIL", "UND_ERR_CONNECT_TIMEOUT"]),
        o = /net::ERR_(?:CERT_[A-Z_]+|SSL_[A-Z_]+|BAD_SSL_[A-Z_]+|BLOCKED_BY_[A-Z_]+|DISALLOWED_URL_SCHEME|UNKNOWN_URL_SCHEME|INVALID_[A-Z_]+|ACCESS_DENIED|NETWORK_ACCESS_DENIED|PROXY_AUTH_[A-Z_]+|INSUFFICIENT_RESOURCES|OUT_OF_MEMORY)\b/,
        i = [/fetch failed/i, /network error/i, /socket hang up/i, /client network socket disconnected/i, /connection (?:timed out|timeout|closed|terminated)/i, /request timed out/i, /net::ERR_(?:NETWORK_CHANGED|NETWORK_IO_SUSPENDED|INTERNET_DISCONNECTED|CONNECTION_(?:RESET|CLOSED|ABORTED|FAILED|REFUSED|TIMED_OUT)|TIMED_OUT|ABORTED|NAME_NOT_RESOLVED|NAME_RESOLUTION_FAILED|DNS_TIMED_OUT|SOCKET_NOT_CONNECTED|ADDRESS_UNREACHABLE|TUNNEL_CONNECTION_FAILED|EMPTY_RESPONSE|HTTP2_(?:PROTOCOL_ERROR|PING_FAILED)|QUIC_PROTOCOL_ERROR)\b/],
        a = new Set(["ECONNRESET", "EPIPE"]),
        c = [/socket hang up/i, /client network socket disconnected/i, /connection (?:closed|terminated)/i, /ERR_STREAM_PREMATURE_CLOSE/i, /premature close/i, /net::ERR_(?:NETWORK_CHANGED|NETWORK_IO_SUSPENDED|CONNECTION_(?:RESET|CLOSED|ABORTED)|HTTP2_(?:PROTOCOL_ERROR|PING_FAILED)|QUIC_PROTOCOL_ERROR|EMPTY_RESPONSE)\b/],
        u = new Set([429, 502, 503, 504]);
      function l(e) {
        const t = e.code,
          r = (e instanceof Error || "string" == typeof e.message ? e.message : "").match(/\(HTTP (\d+)\)|Non-200 status code \((\d+)\)|\bHTTP\s+(\d{3})\b/i),
          n = r?.[1] ?? r?.[2] ?? r?.[3],
          s = void 0 !== n ? parseInt(n, 10) : void 0;
        if ("number" == typeof t && t >= 100) return void 0 !== s && u.has(s) && !u.has(t) ? s : t;
        if ("string" == typeof t && /^\d{3}$/.test(t)) {
          const e = Number.parseInt(t, 10);
          return e >= 100 && e <= 599 ? e : s;
        }
        return s;
      }
      function d(e) {
        if (!e || "object" != typeof e) return;
        const t = l(e);
        if (void 0 !== t) return t;
        const r = e.cause;
        return r && "object" == typeof r ? l(r) : void 0;
      }
      function p(e) {
        const t = e.message ?? "",
          r = d(e);
        if (function (e) {
          return /Failed to open SSE stream:?\s*$/i.test(e.trim());
        }(t)) return void 0 !== r && u.has(r);
        if (o.test(t)) return !1;
        const n = e.code ?? e.cause?.code;
        return !("string" != typeof n || !s.has(n)) || !(void 0 === r || !u.has(r)) || i.some(e => e.test(t));
      }
      const f = new Set(["ENOENT", "EACCES", "ENOTDIR", "EPERM"]),
        h = [/cannot find module/i, /module not found/i, /syntaxerror/i, /command not found/i, /is not recognized as an internal or external command/i, /no such file or directory/i, /err_module_not_found/i];
      function m(e) {
        return /MCP error -32000:\s*Connection closed/i.test(e.message ?? "");
      }
      function g(e, t) {
        return [e, ...t].map(e => e.toLowerCase()).some(e => e.includes("mcp-remote"));
      }
      function y(e, t, r, o, a) {
        if (e instanceof Error) {
          const t = e.code ?? e.cause?.code;
          if ("string" == typeof t && f.has(t)) return !1;
          if (g(o, a) && (0, n.v)(e.message ?? "")) return !0;
          if (!m(e) && p(e)) return !0;
        }
        const c = t;
        if (c.trim().length > 0) {
          if (function (e) {
            return h.some(t => t.test(e));
          }(c)) return !1;
          if (function (e) {
            for (const t of s) if (e.includes(t)) return !0;
            return i.some(t => t.test(e));
          }(c)) return !0;
        }
        return !(e instanceof Error && m(e) && 0 === c.trim().length && !g(o, a)) && !r;
      }
      function _(e) {
        const t = e.code ?? e.cause?.code;
        if ("string" == typeof t && a.has(t)) return !0;
        const r = e.message ?? "";
        return c.some(e => e.test(r));
      }
      r.d(t, ["R0", 0, s, "a6", 0, u, "qL", 0, i]);
    },
    2047(e, t, r) {
      "use strict";

      r.d(t, {
        m: () => s,
        u: () => o
      });
      var n = r(1771);
      function s(e, t) {
        if (void 0 === t) return {
          headers: t,
          cursorAuthHeaderValue: void 0,
          cursorAuthOrigin: void 0
        };
        const r = Object.entries(t),
          s = r.find(([e]) => e.toLowerCase() === n.Qy);
        if (void 0 === s) return {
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
          headers: Object.fromEntries(r.filter(([e]) => e.toLowerCase() !== n.Qy)),
          cursorAuthHeaderValue: s[1],
          cursorAuthOrigin: o
        };
      }
      function o(e, t, r) {
        return async (s, o) => {
          let i;
          try {
            i = new URL("string" == typeof s ? s : s.toString()).origin;
          } catch {
            return r(s, o);
          }
          if (i !== t) return r(s, o);
          const a = await e();
          if (void 0 === a || 0 === a.length) return r(s, o);
          const c = new Headers(o?.headers);
          return c.set(n.Qy, a), r(s, {
            ...o,
            headers: c,
            redirect: "manual"
          });
        };
      }
    },
    8228(e, t, r) {
      "use strict";

      function n(e) {
        if (!(e instanceof Error)) return !1;
        const t = e,
          r = e.cause?.code;
        return "ECONNREFUSED" === t.code || "ECONNREFUSED" === r || e.message.includes("ECONNREFUSED");
      }
      function s(e) {
        const t = function (e) {
          if (!e || "object" != typeof e) return;
          const t = e.code;
          if ("number" == typeof t && t >= 100 && t <= 599) return t;
          if ("string" == typeof t && /^\d{3}$/.test(t) && Number(t) >= 100 && Number(t) <= 599) return Number(t);
          const r = e instanceof Error || "string" == typeof e.message ? e.message : void 0;
          if (!r) return;
          const n = r.match(/\bHTTP\s+(\d{3})\b/i);
          if (!n?.[1]) return;
          const s = Number.parseInt(n[1], 10);
          return Number.isNaN(s) ? void 0 : s;
        }(e);
        return void 0 !== t ? 400 === t || 404 === t || 405 === t : !!(e instanceof Error && e.message.toLowerCase().includes("sessionid must be provided")) || n(e);
      }
      r.d(t, {
        P: () => s,
        X: () => n
      });
    }