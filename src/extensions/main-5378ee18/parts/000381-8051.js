8051(e, t, r) {
      "use strict";

      r.r(t), r.d(t, {
        ChunkerRouter: () => n.ChunkerRouter
      });
      const n = require("../../cursor-agent-exec/dist/node_modules/@anysphere/tree-chunk-napi");
    },
    20941(e, t, r) {
      "use strict";

      r.d(t, ["p", 0, 8388608]);
    },
    61771(e, t, r) {
      "use strict";

      r.d(t, {
        NC: () => _,
        OY: () => D,
        RJ: () => N,
        TS: () => S,
        U_: () => w,
        sr: () => l,
        uS: () => b,
        vI: () => c
      });
      const n = "https://grok.com/connectors-oauth-exchange-code/",
        o = "https://x.com/i/connectors/oauth_callback",
        s = {
          provider: "google-workspace",
          clientRegistration: "static",
          unauthenticatedConnect: !0,
          rejectsCustomSchemeRedirects: !0,
          authorizationParams: {
            access_type: "offline",
            prompt: "select_account consent"
          }
        },
        i = {
          provider: "x-money",
          clientRegistration: "static",
          rejectsCustomSchemeRedirects: !0,
          unauthenticatedConnect: !1,
          backendOnlyTokenExchange: !0,
          registeredAppRedirectUris: [n, o]
        },
        a = {
          notConnected: "scm_not_connected",
          tokenUnavailable: "scm_token_unavailable",
          tokenRejected: "scm_token_rejected",
          repoNotAccessible: "scm_repo_not_accessible",
          orgBlocked: "scm_org_blocked"
        };
      new Set(Object.values(a)), new Set(Object.values({
        originNotEnabled: "origin_not_enabled",
        teamDisabled: "team_disabled",
        admissionRejected: "admission_rejected"
      }));
      function l(e) {
        if (void 0 === e) return;
        let t;
        try {
          t = new URL(e);
        } catch {
          return;
        }
        const r = /^\/rest-mcp\/([^/]+)\/mcp\/?$/.exec(t.pathname);
        return r?.[1];
      }
      function c(e) {
        if ("object" != typeof e || null === e) return {};
        const t = e,
          r = "string" == typeof t.cursor_client_id && t.cursor_client_id.length > 0 ? t.cursor_client_id : void 0;
        let n;
        if ("object" == typeof t.cursor_authorization_params && null !== t.cursor_authorization_params) {
          const e = Object.entries(t.cursor_authorization_params).filter(e => "string" == typeof e[1]);
          e.length > 0 && (n = Object.fromEntries(e));
        }
        return {
          ...(void 0 !== r ? {
            clientId: r
          } : {}),
          ...(!0 === t.cursor_omit_resource_indicator ? {
            omitResourceIndicator: !0
          } : {}),
          ...(!0 === t.cursor_omit_consent_prompt ? {
            omitConsentPrompt: !0
          } : {}),
          ...(void 0 !== n ? {
            authorizationParams: n
          } : {}),
          ...(!0 === t.cursor_rejects_custom_scheme_redirects ? {
            rejectsCustomSchemeRedirects: !0
          } : {}),
          ...(!0 === t.cursor_unauthenticated_connect ? {
            unauthenticatedConnect: !0
          } : {}),
          ...(!0 === t.cursor_loopback_ipv4 ? {
            loopbackIpv4: !0
          } : {}),
          ...(!0 === t.cursor_backend_only_token_exchange ? {
            backendOnlyTokenExchange: !0
          } : {})
        };
      }
      const u = {
          provider: "grok-connectors",
          clientRegistration: "static",
          rejectsCustomSchemeRedirects: !0,
          unauthenticatedConnect: !1,
          scopes: ["grok-plugins:access", "offline_access"]
        },
        d = new Map([["gmailmcp.googleapis.com", {
          ...s,
          scopes: ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/gmail.compose", "https://www.googleapis.com/auth/gmail.modify"]
        }], ["drivemcp.googleapis.com", {
          ...s,
          scopes: ["https://www.googleapis.com/auth/drive.readonly", "https://www.googleapis.com/auth/drive.file"]
        }], ["calendarmcp.googleapis.com", {
          ...s,
          scopes: ["https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/calendar.calendarlist.readonly", "https://www.googleapis.com/auth/calendar.events.readonly", "https://www.googleapis.com/auth/calendar.events.freebusy"]
        }], ["docsmcp.googleapis.com", {
          ...s,
          scopes: ["https://www.googleapis.com/auth/documents"]
        }], ["sheetsmcp.googleapis.com", {
          ...s,
          scopes: ["https://www.googleapis.com/auth/spreadsheets"]
        }], ["slidesmcp.googleapis.com", {
          ...s,
          scopes: ["https://www.googleapis.com/auth/presentations"]
        }], ["bigquery.googleapis.com", {
          ...s,
          scopes: ["https://www.googleapis.com/auth/bigquery"]
        }], ["api.x.com", {
          provider: "x",
          clientRegistration: "static",
          unauthenticatedConnect: !1,
          rejectsCustomSchemeRedirects: !1,
          scopes: ["tweet.read", "users.read", "follows.read", "space.read", "mute.read", "like.read", "list.read", "list.write", "block.read", "block.write", "bookmark.read", "bookmark.write", "dm.read", "dm.write", "developer.billing.write", "developer.write", "offline.access"],
          pinsScopesOverConfiguredScopes: !0
        }], ["mcp.money-dev.x.com", i], ["mcp.money-staging.x.com", i], ["mcp.money.x.com", i], ["connectors-gateway.grok.gcp.mouseion.dev", u], ["connectors-gateway.grok.com", u], ["mcp.hubspot.com", {
          provider: "hubspot",
          clientRegistration: "static",
          rejectsCustomSchemeRedirects: !0,
          unauthenticatedConnect: !1,
          backendOnlyTokenExchange: !0
        }], ["setup.shopify.com", {
          provider: "shopify",
          clientRegistration: "static",
          unauthenticatedConnect: !0,
          rejectsCustomSchemeRedirects: !1
        }]]);
      function p(e) {
        if (void 0 === e) return;
        let t;
        try {
          t = new URL(e).hostname;
        } catch {
          return;
        }
        return function (e) {
          return d.get(e.toLowerCase());
        }(t);
      }
      const h = new URL("https://gtm-api.corp.anysphere.co");
      function m(e) {
        return e.endsWith("/") ? e : `${e}/`;
      }
      async function f(e, t) {
        if (void 0 === t) return;
        const r = new URL(e),
          n = new URL(t);
        if (r.origin !== n.origin || !m(r.pathname).startsWith(m(n.pathname))) throw new Error(`Protected resource ${t} does not match expected ${r.href} (or origin)`);
        return n;
      }
      const g = /^\/shops\/[A-Za-z0-9-]+\/mcp$/;
      function y(e) {
        if (void 0 !== e) try {
          return new URL(e);
        } catch {
          return;
        }
      }
      async function v(e, t) {
        if (void 0 === t) return;
        const r = new URL(e),
          n = y(t);
        if (!(void 0 !== n && n.origin === r.origin && (n.pathname === r.pathname || g.test(n.pathname)))) throw new Error(`Protected resource ${t} does not match expected ${r.href} (or origin)`);
        return n;
      }
      function w(e) {
        if (function (e) {
          if (void 0 === e) return !1;
          let t;
          try {
            t = new URL(e);
          } catch {
            return !1;
          }
          return t.protocol === h.protocol && t.hostname === h.hostname && "" === t.port && "/mcp" === t.pathname;
        }(e)) return async () => {};
        const t = y(e);
        return void 0 !== t && function (e) {
          return "https:" === e.protocol && "setup.shopify.com" === e.hostname && "" === e.port && "/mcp" === e.pathname;
        }(t) ? v : f;
      }
      function b(e, t) {
        const r = p(t)?.authorizationParams;
        if (void 0 !== r) for (const [t, n] of Object.entries(r)) e.searchParams.set(t, n);
      }
      function _(e) {
        return "login.microsoftonline.com" === e.hostname;
      }
      function S(e) {
        const t = new Set(e.searchParams.getAll("prompt").flatMap(e => e.split(" ")).filter(e => "" !== e && "consent" !== e));
        e.searchParams.delete("prompt"), t.size > 0 && e.searchParams.set("prompt", [...t].join(" "));
      }
      new Set([...d].filter(([, e]) => "google-workspace" === e.provider).map(([e]) => e));
      const x = "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/uploads/cursorlogomcpv3.svg",
        k = "https://www.cursor.com/agents/mcp/oauth/callback",
        T = "https://www.cursor.com/bot/mcp/oauth/callback",
        E = {
          portal: k,
          grokBotBounce: T
        };
      const C = "grokbot://mcp/oauth/callback",
        I = "http://localhost:8787/callback",
        A = "gb",
        P = "gd",
        M = [18787, 28787, 31787];
      function R(e) {
        const t = new URL(I);
        return t.port = String(e), t.toString();
      }
      new Map([[A, C], ["gw", n], [P, I], ["xa", o], ...M.map(e => [`${P}${e}`, R(e)])]);
      new Map([[C, A], [T, A], [n, "gw"], [o, "xa"]]);
      function O(e) {
        try {
          const t = new URL(e);
          if ("http:" !== t.protocol) return !1;
          const r = t.hostname;
          return "localhost" === r || "127.0.0.1" === r || "[::1]" === r;
        } catch {
          return !1;
        }
      }
      function D(e) {
        const t = e.redirectUrl ?? I;
        if (!0 !== e.loopbackIpv4 || !O(t)) return t;
        const r = new URL(t);
        return r.hostname = "127.0.0.1", r.toString();
      }
      D({
        loopbackIpv4: !0
      });
      function N(e, t = E) {
        const r = new Set(),
          n = void 0 !== e && O(e);
        return e && !n && r.add(e), r.add(t.portal), e === C && r.add(t.grokBotBounce), r.add(I), e && n && r.add(e), Array.from(r);
      }
      r.d(t, ["G$", 0, x, "Qy", 0, "x-cursor-auth", "TI", 0, "cursor/requiresConfirmation", "cK", 0, a, "tl", 0, I]);
    },
    33002(e, t, r) {
      "use strict";

      function n(e, t) {
        return {
          symbol: e,
          defaultValue: t
        };
      }
      function o(e) {
        const t = new AbortController();
        if (e.aborted) return t.abort(e.reason), t;
        const r = () => t.abort(e.reason);
        return e.addEventListener("abort", r, {
          once: !0
        }), {
          signal: t.signal,
          abort(n) {
            e.removeEventListener("abort", r), t.abort(n);
          }
        };
      }
      r.d(t, {
        cF: () => n,
        q6: () => i
      });
      class s {
        constructor(e, t, r, n) {
          this.parent = e, this.values = r || new Map(), this.name = n, this.signal = t || (e ? e.signal : new AbortController().signal);
        }
        get canceled() {
          return this.signal.aborted;
        }
        get reason() {
          return this.signal.reason;
        }
        get(e) {
          return this.values.has(e.symbol) ? this.values.get(e.symbol) : this.parent ? this.parent.get(e) : e.defaultValue;
        }
        with(e, t) {
          const r = new Map(this.values);
          return r.set(e.symbol, t), new s(this, void 0, r);
        }
        withCancel() {
          const e = o(this.signal);
          return [new s(this, e.signal), t => e.abort(t)];
        }
        withTimeout(e) {
          const t = o(this.signal),
            r = new s(this, t.signal),
            n = setTimeout(() => {
              t.abort(new Error("context deadline exceeded"));
            }, e);
          return t.signal.addEventListener("abort", () => {
            clearTimeout(n);
          }, {
            once: !0
          }), r;
        }
        withDeadline(e) {
          const t = e.getTime() - Date.now();
          if (t <= 0) {
            const e = o(this.signal);
            return e.abort(new Error("context deadline exceeded")), new s(this, e.signal);
          }
          return this.withTimeout(t);
        }
        withTimeoutAndCancel(e) {
          const [t, r] = this.withCancel();
          return [t.withTimeout(e), r];
        }
        withName(e) {
          return new s(this, void 0, void 0, e);
        }
        withDetached() {
          return new s(this, new AbortController().signal);
        }
        getParent() {
          return this.parent;
        }
        getPath() {
          const e = [];
          let t = this;
          for (; t;) t.name && e.unshift(t.name), t = t.getParent();
          return e;
        }
      }
      function i() {
        return new s();
      }
    },
    37949(e, t, r) {
      "use strict";

      r.d(t, {
        _O: () => d,
        h: () => p,
        o1: () => m
      });
      var n = r(33002);
      function o(e) {
        return "object" == typeof e && null !== e && "getPath" in e && "function" == typeof e.getPath;
      }
      function s(e) {
        return "object" == typeof e && null !== e && ("message" in e || "stack" in e || "name" in e || "cause" in e);
      }
      function i(e, t, r, n, o, c) {
        const u = function (e, t, r, n) {
          if (!t.inlineSerializer) return e;
          try {
            const o = t.inlineSerializer(e, {
              path: r,
              depth: n
            });
            return void 0 === o ? e : o;
          } catch {
            return e;
          }
        }(e, t, c, n);
        if (function (e) {
          return "object" == typeof e && null !== e && "summary" === e.kind && "string" == typeof e.summary;
        }(u)) return r.dim(`<${u.summary}>`);
        if (null === (e = u)) return r.gray("null");
        if (void 0 === e) return r.gray("undefined");
        if ("string" == typeof e) {
          const n = function (e, t) {
            return e.length <= t ? e : `${e.slice(0, t)}...`;
          }(e, t.maxStringLength);
          return r.green(JSON.stringify(n));
        }
        if ("number" == typeof e) return r.yellow(String(e));
        if ("boolean" == typeof e) return r.magenta(String(e));
        if ("bigint" == typeof e) return r.yellow(`${e}n`);
        if ("symbol" == typeof e) return r.cyan(e.toString());
        if ("function" == typeof e) {
          const t = e.name ? ` ${e.name}` : "";
          return r.dim(`[Function${t}]`);
        }
        if (e instanceof Date) {
          const t = Number.isNaN(e.getTime()) ? "Invalid Date" : e.toISOString();
          return r.green(t);
        }
        if (e instanceof RegExp) return r.cyan(e.toString());
        if (s(e)) return a(e, t, r, n, o, c);
        if (Array.isArray(e)) return l(e, t, r, n, o, c);
        if ("undefined" != typeof ArrayBuffer && e instanceof ArrayBuffer) return r.dim(`ArrayBuffer(${e.byteLength})`);
        if ("undefined" != typeof ArrayBuffer && "function" == typeof ArrayBuffer.isView && ArrayBuffer.isView(e)) {
          const t = e,
            n = t.constructor?.name ?? "TypedArray";
          return r.dim(`${n}(${t.byteLength})`);
        }
        return e instanceof Map ? function (e, t, r, n, o, s) {
          if (n >= t.maxDepth) return r.dim(`Map(${e.size})`);
          if (o.has(e)) return r.dim("[Circular]");
          o.add(e);
          const a = Array.from(e.entries()),
            l = Math.min(a.length, t.maxEntries),
            c = a.slice(0, l).map(([e, a]) => {
              const l = i(e, t, r, n + 1, o, s.concat("<key>")),
                c = i(a, t, r, n + 1, o, s.concat(String(e)));
              return `${l} ${r.dim("=>")} ${c}`;
            });
          a.length > l && c.push(r.dim(`... ${a.length - l} more`));
          const u = r.dim(", "),
            d = `${r.dim("Map{")}${c.join(u)}${r.dim("}")}`;
          return o.delete(e), d;
        }(e, t, r, n, o, c) : e instanceof Set ? l(Array.from(e.values()), t, r, n, o, c) : function (e, t, r, n, o, s) {
          if (n >= t.maxDepth) {
            const t = e?.constructor?.name ?? "Object";
            return r.dim(`[${t}]`);
          }
          if (o.has(e)) return r.dim("[Circular]");
          o.add(e);
          const a = Object.entries(e);
          if (0 === a.length) {
            const t = r.dim("{}");
            return o.delete(e), t;
          }
          const l = Math.min(a.length, t.maxEntries),
            c = a.slice(0, l).map(([e, a]) => {
              const l = i(a, t, r, n + 1, o, s.concat(e));
              return `${r.cyan(e)}: ${l}`;
            });
          a.length > l && c.push(r.dim(`... ${a.length - l} more`));
          const u = r.dim(", "),
            d = `${r.dim("{")}${c.join(u)}${r.dim("}")}`;
          return o.delete(e), d;
        }(e, t, r, n, o, c);
      }
      function a(e, t, r, n, o, s) {
        const a = e;
        if (o.has(a)) return r.dim("[Circular]");
        o.add(a);
        const l = "string" == typeof e.name ? e.name : "Error",
          c = "string" == typeof e.message ? e.message : "",
          u = c ? `${l}: ${c}` : l;
        let d = r.red(u);
        if ("cause" in e && void 0 !== e.cause) {
          const a = i(e.cause, t, r, n + 1, o, s.concat("cause"));
          d = `${d} ${r.dim("cause=")}${a}`;
        }
        return o.delete(a), d;
      }
      function l(e, t, r, n, o, s) {
        if (n >= t.maxDepth) return r.dim(`[Array(${e.length})]`);
        if (o.has(e)) return r.dim("[Circular]");
        if (o.add(e), 0 === e.length) {
          const t = r.dim("[]");
          return o.delete(e), t;
        }
        const a = Math.min(e.length, t.maxArrayLength),
          l = e.slice(0, a).map((e, a) => i(e, t, r, n + 1, o, s.concat(a)));
        e.length > a && l.push(r.dim(`... ${e.length - a} more`));
        const c = r.dim(", "),
          u = `${r.dim("[")}${l.join(c)}${r.dim("]")}`;
        return o.delete(e), u;
      }
      let c = function (e = {}) {
        const t = function (e) {
            return {
              indent: " ".repeat(e.indent ?? 2),
              maxDepth: e.maxDepth ?? 6,
              maxEntries: e.maxEntries ?? 50,
              maxArrayLength: e.maxArrayLength ?? 40,
              maxStringLength: e.maxStringLength ?? 200,
              includeTimestamp: e.includeTimestamp ?? !0,
              includeContextPath: e.includeContextPath ?? !0,
              inlineSerializer: e.inlineSerializer
            };
          }(e),
          r = function (e) {
            const t = t => r => e ? `[${t.join(";")}m${r}[0m` : r,
              r = t([2]),
              n = t([90]),
              o = t([31]),
              s = t([32]),
              i = t([33]),
              a = t([34]),
              l = t([35]),
              c = t([36]),
              u = t([1]),
              d = t([1, 31]);
            return {
              dim: r,
              gray: n,
              red: o,
              green: s,
              yellow: i,
              blue: a,
              magenta: l,
              cyan: c,
              bold: u,
              level: (e, t) => {
                switch (e) {
                  case "debug":
                    return l(t);
                  case "info":
                    return a(t);
                  case "warn":
                    return i(t);
                  case "error":
                    return d(t);
                  default:
                    return e;
                }
              }
            };
          }(function (e) {
            if ("boolean" == typeof e) return e;
            if ("undefined" == typeof process) return !1;
            const t = process.env ?? {};
            if ("NO_COLOR" in t) return !1;
            if ("dumb" === t.TERM) return !1;
            const r = t.FORCE_COLOR;
            return "1" === r || "true" === r || "0" !== r && Boolean(process.stdout?.isTTY);
          }(e.useColors)),
          n = e.console ?? console;
        return {
          log: (e, l) => {
            const c = [];
            t.includeTimestamp && c.push(r.dim(l.timestamp.toISOString().slice(11, 23)));
            const u = l.level.toUpperCase().padEnd(5);
            c.push(r.level(l.level, u));
            const d = "error" === l.level ? r.bold(l.message) : l.message;
            if (c.push(d), t.includeContextPath && o(l.context)) {
              const e = l.context.getPath();
              e.length > 0 && c.push(r.dim(`ctx=${e.join("/")}`));
            }
            const p = new WeakSet();
            if (!o(l.context) && l.context && Object.keys(l.context).length > 0) {
              const e = i(l.context, t, r, 0, p, ["context"]);
              c.push(`${r.dim("context=")}${e}`);
            }
            if (l.metadata && Object.keys(l.metadata).length > 0) {
              const e = i(l.metadata, t, r, 0, p, ["metadata"]);
              c.push(`${r.dim("meta=")}${e}`);
            }
            const h = [c.join(" ")];
            if (void 0 !== l.error) {
              const e = s(l.error) ? a(l.error, t, r, 0, p, ["error"]) : i(l.error, t, r, 0, p, ["error"]);
              if (h[0] = `${h[0]} ${r.dim("error=")}${e}`, s(l.error) && "string" == typeof l.error.stack) {
                const e = l.error.stack.split("\n").slice(1);
                for (const n of e) {
                  const e = n.trim();
                  e && h.push(`${t.indent}${r.dim(e)}`);
                }
              }
            }
            const m = h.join("\n");
            switch (l.level) {
              case "debug":
              case "info":
                n.log(m);
                break;
              case "warn":
                n.warn(m);
                break;
              case "error":
                n.error(m);
                break;
              default:
                {
                  const e = l.level;
                  throw new Error(`Unhandled log level: ${e}`);
                }
            }
          }
        };
      }();
      const u = {
        log: (e, t) => c.log(e, t)
      };
      const d = (0, n.cF)(Symbol("loggerBackend"), u);
      function p(e) {
        function t(t, r) {
          const n = new Date(),
            o = function (e) {
              return e.get(d);
            }(t);
          o.log(t, {
            ...r,
            timestamp: n,
            logger: e
          });
        }
        return {
          debug: (e, r, n) => {
            t(e, {
              level: "debug",
              message: r,
              context: e,
              metadata: n
            });
          },
          info: (e, r, n) => {
            t(e, {
              level: "info",
              message: r,
              context: e,
              metadata: n
            });
          },
          warn: (e, r, n) => {
            t(e, {
              level: "warn",
              message: r,
              context: e,
              metadata: n
            });
          },
          error: (e, r, n, o) => {
            t(e, {
              level: "error",
              message: r,
              context: e,
              error: n,
              metadata: o
            });
          }
        };
      }
      function h(e, t) {
        return {
          log: (r, n) => {
            e.log(r, {
              ...n,
              metadata: {
                ...t,
                ...n.metadata
              }
            });
          }
        };
      }
      function m(e, t) {
        return e.with(d, h(e.get(d), {
          ...t
        }));
      }
    },
    98875(e, t, r) {
      "use strict";

      r.d(t, {
        HF: () => w,
        OA: () => y,
        VI: () => _,
        fU: () => g,
        mJ: () => v,
        xd: () => S
      });
      var n = r(30753),
        o = r(33002);
      const s = (0, o.cF)(Symbol("otel.span"), void 0),
        i = (0, o.cF)(Symbol("otel.root_span"), void 0),
        a = (0, o.cF)(Symbol("otel.root_start_ms"), void 0),
        l = (0, o.cF)(Symbol("otel.suppress_child_spans"), !1),
        c = (0, o.cF)(Symbol("otel.inheritable_span_attributes"), {});
      function u(e, t) {
        const r = t.get(c);
        for (const t in r) {
          const n = r[t];
          "string" != typeof n && "number" != typeof n && "boolean" != typeof n || e.setAttribute(t, n);
        }
      }
      let d;
      function p(e) {
        return e.name || "anonymous-context";
      }
      function h(e, t) {
        return !!t && (e.get(l) || (r = p(e), d?.(r) ?? !1));
        var r;
      }
      function m(e = "context-tracer") {
        return n.uP.getTracer(e);
      }
      function f(e, t) {
        const r = m(),
          o = e.get(s);
        if (h(e, o)) return e;
        const l = p(e);
        let c;
        if (o) {
          const e = n.uP.setSpan(n._O.active(), o);
          c = r.startSpan(l, t, e);
        } else c = r.startSpan(l, t);
        u(c, e);
        const d = Date.now();
        let f = e.with(s, c);
        return o || (f = f.with(i, c).with(a, d)), f;
      }
      function g(e) {
        return e.get(s);
      }
      function y(e) {
        return e.with(l, !0);
      }
      function v(e) {
        try {
          const t = g(e);
          if (!t) return;
          const r = t.spanContext(),
            n = e.get(l);
          return {
            traceId: r.traceId,
            spanId: r.spanId,
            traceFlags: n ? 0 : r.traceFlags,
            traceState: r.traceState?.toString()
          };
        } catch {
          return;
        }
      }
      Symbol.for("anysphere.context.activeOtelSpanAls");
      function w(e, t) {
        try {
          const r = m(),
            o = g(e);
          if (!o) return;
          const s = n.uP.setSpan(n._O.active(), o),
            l = r.startSpan(t, void 0, s);
          u(l, e);
          const c = Date.now(),
            d = e.get(a),
            p = "number" == typeof d ? c - d : 0,
            h = `event.${t}`;
          (e.get(i) ?? o).setAttribute(h, p), l.setAttribute(h, p), l.end();
        } catch {}
      }
      class b {
        constructor(e, t, r = !0) {
          this.ctx = e, this.span = t, this.shouldEnd = r;
        }
        [Symbol.dispose]() {
          this.shouldEnd && this.span.end();
        }
      }
      function _(e, t) {
        const r = h(e, g(e)),
          n = f(e, t),
          o = g(n);
        return new b(n, o, !r);
      }
      function S(e, t, r) {
        const n = g(e);
        if (!n || h(e, n)) return;
        const o = g(f(e, t));
        return o.end(r), o;
      }
      r.d(t, ["b6", 0, c]);
    },
    307(e, t, r) {
      "use strict";

      r.d(t, {
        af: () => m,
        Qu: () => d,
        _E: () => n,
        Mw: () => h
      });
      const n = {
          beforeShellExecution: "beforeShellExecution",
          beforeMCPExecution: "beforeMCPExecution",
          afterShellExecution: "afterShellExecution",
          afterMCPExecution: "afterMCPExecution",
          beforeReadFile: "beforeReadFile",
          afterFileEdit: "afterFileEdit",
          beforeTabFileRead: "beforeTabFileRead",
          afterTabFileEdit: "afterTabFileEdit",
          stop: "stop",
          beforeSubmitPrompt: "beforeSubmitPrompt",
          afterAgentResponse: "afterAgentResponse",
          afterAgentThought: "afterAgentThought",
          sessionStart: "sessionStart",
          sessionEnd: "sessionEnd",
          preCompact: "preCompact",
          subagentStart: "subagentStart",
          subagentStop: "subagentStop",
          preToolUse: "preToolUse",
          postToolUse: "postToolUse",
          postToolUseFailure: "postToolUseFailure",
          workspaceOpen: "workspaceOpen"
        },
        o = {
          PreToolUse: n.preToolUse,
          PermissionRequest: null,
          PostToolUse: n.postToolUse,
          UserPromptSubmit: n.beforeSubmitPrompt,
          Stop: n.stop,
          SubagentStop: n.subagentStop,
          SessionStart: n.sessionStart,
          SessionEnd: n.sessionEnd,
          PreCompact: n.preCompact,
          Notification: null
        };
      Object.fromEntries(Object.entries(o).filter(e => null !== e[1]).map(([e, t]) => [t, e]));
      const s = e => "string" == typeof e,
        i = e => null !== e && "object" == typeof e && !Array.isArray(e),
        a = (e, t = []) => ({
          isValid: e,
          errors: t
        });
      function l(e, t, r) {
        void 0 === e || s(e) || r.push(`${t} must be a string if provided`);
      }
      const c = e => {
          const t = [];
          return i(e) ? a(!0) : (t.push("Expected an object"), a(!1, t));
        },
        u = e => {
          const t = [],
            r = c(e);
          if (!r.isValid) return r;
          if (void 0 !== e.permission) {
            const r = ["allow", "deny", "ask"];
            r.includes(e.permission) || t.push(`Invalid permission value. Expected one of: ${r.join(", ")}, or undefined`);
          }
          return void 0 !== e.user_message && "string" != typeof e.user_message && t.push("Invalid user_message value. Expected a string if provided"), void 0 !== e.agent_message && "string" != typeof e.agent_message && t.push("Invalid agent_message value. Expected a string if provided"), a(0 === t.length, t);
        };
      const d = new Set([n.sessionStart, n.beforeSubmitPrompt, n.preToolUse, n.postToolUse, n.postToolUseFailure]);
      n.beforeShellExecution, n.beforeMCPExecution, n.afterShellExecution, n.afterMCPExecution, n.beforeReadFile, n.afterFileEdit, n.beforeTabFileRead, n.afterTabFileEdit, n.beforeSubmitPrompt, n.stop, n.afterAgentResponse, n.afterAgentThought, n.sessionStart, n.sessionEnd, n.preCompact, n.subagentStart, n.subagentStop, n.preToolUse, n.postToolUse, n.postToolUseFailure, n.workspaceOpen, n.beforeShellExecution, n.beforeMCPExecution, n.beforeReadFile, n.beforeTabFileRead, n.subagentStart, n.preToolUse, n.workspaceOpen;
      const p = /<(\/?)system_reminder>/gi;
      function h(e) {
        return e.replace(p, (e, t) => `<${t}system_reminder_>`);
      }
      const m = ["stdin", "argv_base64", "argv_heredoc", "windows_temp_file", "prompt"];
    },
    42233(e, t, r) {
      "use strict";

      r.d(t, {
        buildMcpSandboxPolicy: () => n.Ico
      });
      var n = r(58458);
    },
    50623(e, t, r) {
      "use strict";

      r(50768);
    }