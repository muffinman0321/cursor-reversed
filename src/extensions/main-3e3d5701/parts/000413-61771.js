61771(e, t, r) {
      "use strict";

      r.d(t, {
        NC: () => b,
        OY: () => O,
        RJ: () => B,
        TS: () => S,
        U_: () => v,
        sr: () => c,
        uS: () => _,
        vI: () => l
      });
      const n = "https://grok.com/connectors-oauth-exchange-code/",
        s = "https://x.com/i/connectors/oauth_callback",
        o = {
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
          registeredAppRedirectUris: [n, s]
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
      function c(e) {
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
      function l(e) {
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
          ...o,
          scopes: ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/gmail.compose", "https://www.googleapis.com/auth/gmail.modify"]
        }], ["drivemcp.googleapis.com", {
          ...o,
          scopes: ["https://www.googleapis.com/auth/drive.readonly", "https://www.googleapis.com/auth/drive.file"]
        }], ["calendarmcp.googleapis.com", {
          ...o,
          scopes: ["https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/calendar.calendarlist.readonly", "https://www.googleapis.com/auth/calendar.events.readonly", "https://www.googleapis.com/auth/calendar.events.freebusy"]
        }], ["docsmcp.googleapis.com", {
          ...o,
          scopes: ["https://www.googleapis.com/auth/documents"]
        }], ["sheetsmcp.googleapis.com", {
          ...o,
          scopes: ["https://www.googleapis.com/auth/spreadsheets"]
        }], ["slidesmcp.googleapis.com", {
          ...o,
          scopes: ["https://www.googleapis.com/auth/presentations"]
        }], ["bigquery.googleapis.com", {
          ...o,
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
      const m = new URL("https://gtm-api.corp.anysphere.co");
      function h(e) {
        return e.endsWith("/") ? e : `${e}/`;
      }
      async function f(e, t) {
        if (void 0 === t) return;
        const r = new URL(e),
          n = new URL(t);
        if (r.origin !== n.origin || !h(r.pathname).startsWith(h(n.pathname))) throw new Error(`Protected resource ${t} does not match expected ${r.href} (or origin)`);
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
      async function w(e, t) {
        if (void 0 === t) return;
        const r = new URL(e),
          n = y(t);
        if (!(void 0 !== n && n.origin === r.origin && (n.pathname === r.pathname || g.test(n.pathname)))) throw new Error(`Protected resource ${t} does not match expected ${r.href} (or origin)`);
        return n;
      }
      function v(e) {
        if (function (e) {
          if (void 0 === e) return !1;
          let t;
          try {
            t = new URL(e);
          } catch {
            return !1;
          }
          return t.protocol === m.protocol && t.hostname === m.hostname && "" === t.port && "/mcp" === t.pathname;
        }(e)) return async () => {};
        const t = y(e);
        return void 0 !== t && function (e) {
          return "https:" === e.protocol && "setup.shopify.com" === e.hostname && "" === e.port && "/mcp" === e.pathname;
        }(t) ? w : f;
      }
      function _(e, t) {
        const r = p(t)?.authorizationParams;
        if (void 0 !== r) for (const [t, n] of Object.entries(r)) e.searchParams.set(t, n);
      }
      function b(e) {
        return "login.microsoftonline.com" === e.hostname;
      }
      function S(e) {
        const t = new Set(e.searchParams.getAll("prompt").flatMap(e => e.split(" ")).filter(e => "" !== e && "consent" !== e));
        e.searchParams.delete("prompt"), t.size > 0 && e.searchParams.set("prompt", [...t].join(" "));
      }
      new Set([...d].filter(([, e]) => "google-workspace" === e.provider).map(([e]) => e));
      const k = "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/uploads/cursorlogomcpv3.svg",
        x = "https://www.cursor.com/agents/mcp/oauth/callback",
        E = "https://www.cursor.com/bot/mcp/oauth/callback",
        I = {
          portal: x,
          grokBotBounce: E
        };
      const T = "grokbot://mcp/oauth/callback",
        C = "http://localhost:8787/callback",
        P = "gb",
        A = "gd",
        R = [18787, 28787, 31787];
      function M(e) {
        const t = new URL(C);
        return t.port = String(e), t.toString();
      }
      new Map([[P, T], ["gw", n], [A, C], ["xa", s], ...R.map(e => [`${A}${e}`, M(e)])]);
      new Map([[T, P], [E, P], [n, "gw"], [s, "xa"]]);
      function J(e) {
        try {
          const t = new URL(e);
          if ("http:" !== t.protocol) return !1;
          const r = t.hostname;
          return "localhost" === r || "127.0.0.1" === r || "[::1]" === r;
        } catch {
          return !1;
        }
      }
      function O(e) {
        const t = e.redirectUrl ?? C;
        if (!0 !== e.loopbackIpv4 || !J(t)) return t;
        const r = new URL(t);
        return r.hostname = "127.0.0.1", r.toString();
      }
      O({
        loopbackIpv4: !0
      });
      function B(e, t = I) {
        const r = new Set(),
          n = void 0 !== e && J(e);
        return e && !n && r.add(e), r.add(t.portal), e === T && r.add(t.grokBotBounce), r.add(C), e && n && r.add(e), Array.from(r);
      }
      r.d(t, ["G$", 0, k, "Qy", 0, "x-cursor-auth", "TI", 0, "cursor/requiresConfirmation", "cK", 0, a, "tl", 0, C]);
    },
    53024(e, t, r) {
      "use strict";

      r.d(t, {
        TD: () => a,
        YC: () => c,
        C3: () => i
      });
      const n = "cursor.com",
        s = "staging.cursor.com";
      const o = [{
        stage: "prod",
        gitHost: "origin.cursor.com",
        apiHost: "api.origin.cursor.com",
        internalHost: "origin-prod.internal.cursor.com",
        prIdentityHost: n
      }, {
        stage: "staging",
        gitHost: "origin-staging.cursor.com",
        apiHost: "api.origin-staging.cursor.com",
        internalHost: "origin-staging.internal.cursor.com",
        prIdentityHost: s
      }, {
        stage: "test",
        gitHost: "origin-test.cursor.com",
        apiHost: "api.origin-test.cursor.com",
        internalHost: "origin-test.internal.cursor.com",
        prIdentityHost: void 0
      }];
      function i(e) {
        const t = o.find(t => t.stage === e);
        if (void 0 === t) throw new Error(`unknown Origin stage: ${e}`);
        return t;
      }
      new Map(o.map(e => [e.gitHost, e.apiHost]));
      const a = new Map(o.map(e => [e.apiHost, e.gitHost])),
        c = (new Map(o.map(e => [e.apiHost, e.internalHost])), new Map(o.flatMap(e => void 0 === e.prIdentityHost ? [] : [[e.prIdentityHost, e.gitHost]])));
    },
    33002(e, t, r) {
      "use strict";

      function n(e, t) {
        return {
          symbol: e,
          defaultValue: t
        };
      }
      function s(e) {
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
      class o {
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
          return r.set(e.symbol, t), new o(this, void 0, r);
        }
        withCancel() {
          const e = s(this.signal);
          return [new o(this, e.signal), t => e.abort(t)];
        }
        withTimeout(e) {
          const t = s(this.signal),
            r = new o(this, t.signal),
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
            const e = s(this.signal);
            return e.abort(new Error("context deadline exceeded")), new o(this, e.signal);
          }
          return this.withTimeout(t);
        }
        withTimeoutAndCancel(e) {
          const [t, r] = this.withCancel();
          return [t.withTimeout(e), r];
        }
        withName(e) {
          return new o(this, void 0, void 0, e);
        }
        withDetached() {
          return new o(this, new AbortController().signal);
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
        return new o();
      }
    },
    37949(e, t, r) {
      "use strict";

      r.d(t, {
        _O: () => d,
        h: () => p,
        o1: () => h
      });
      var n = r(33002);
      function s(e) {
        return "object" == typeof e && null !== e && "getPath" in e && "function" == typeof e.getPath;
      }
      function o(e) {
        return "object" == typeof e && null !== e && ("message" in e || "stack" in e || "name" in e || "cause" in e);
      }
      function i(e, t, r, n, s, l) {
        const u = function (e, t, r, n) {
          if (!t.inlineSerializer) return e;
          try {
            const s = t.inlineSerializer(e, {
              path: r,
              depth: n
            });
            return void 0 === s ? e : s;
          } catch {
            return e;
          }
        }(e, t, l, n);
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
        if (o(e)) return a(e, t, r, n, s, l);
        if (Array.isArray(e)) return c(e, t, r, n, s, l);
        if ("undefined" != typeof ArrayBuffer && e instanceof ArrayBuffer) return r.dim(`ArrayBuffer(${e.byteLength})`);
        if ("undefined" != typeof ArrayBuffer && "function" == typeof ArrayBuffer.isView && ArrayBuffer.isView(e)) {
          const t = e,
            n = t.constructor?.name ?? "TypedArray";
          return r.dim(`${n}(${t.byteLength})`);
        }
        return e instanceof Map ? function (e, t, r, n, s, o) {
          if (n >= t.maxDepth) return r.dim(`Map(${e.size})`);
          if (s.has(e)) return r.dim("[Circular]");
          s.add(e);
          const a = Array.from(e.entries()),
            c = Math.min(a.length, t.maxEntries),
            l = a.slice(0, c).map(([e, a]) => {
              const c = i(e, t, r, n + 1, s, o.concat("<key>")),
                l = i(a, t, r, n + 1, s, o.concat(String(e)));
              return `${c} ${r.dim("=>")} ${l}`;
            });
          a.length > c && l.push(r.dim(`... ${a.length - c} more`));
          const u = r.dim(", "),
            d = `${r.dim("Map{")}${l.join(u)}${r.dim("}")}`;
          return s.delete(e), d;
        }(e, t, r, n, s, l) : e instanceof Set ? c(Array.from(e.values()), t, r, n, s, l) : function (e, t, r, n, s, o) {
          if (n >= t.maxDepth) {
            const t = e?.constructor?.name ?? "Object";
            return r.dim(`[${t}]`);
          }
          if (s.has(e)) return r.dim("[Circular]");
          s.add(e);
          const a = Object.entries(e);
          if (0 === a.length) {
            const t = r.dim("{}");
            return s.delete(e), t;
          }
          const c = Math.min(a.length, t.maxEntries),
            l = a.slice(0, c).map(([e, a]) => {
              const c = i(a, t, r, n + 1, s, o.concat(e));
              return `${r.cyan(e)}: ${c}`;
            });
          a.length > c && l.push(r.dim(`... ${a.length - c} more`));
          const u = r.dim(", "),
            d = `${r.dim("{")}${l.join(u)}${r.dim("}")}`;
          return s.delete(e), d;
        }(e, t, r, n, s, l);
      }
      function a(e, t, r, n, s, o) {
        const a = e;
        if (s.has(a)) return r.dim("[Circular]");
        s.add(a);
        const c = "string" == typeof e.name ? e.name : "Error",
          l = "string" == typeof e.message ? e.message : "",
          u = l ? `${c}: ${l}` : c;
        let d = r.red(u);
        if ("cause" in e && void 0 !== e.cause) {
          const a = i(e.cause, t, r, n + 1, s, o.concat("cause"));
          d = `${d} ${r.dim("cause=")}${a}`;
        }
        return s.delete(a), d;
      }
      function c(e, t, r, n, s, o) {
        if (n >= t.maxDepth) return r.dim(`[Array(${e.length})]`);
        if (s.has(e)) return r.dim("[Circular]");
        if (s.add(e), 0 === e.length) {
          const t = r.dim("[]");
          return s.delete(e), t;
        }
        const a = Math.min(e.length, t.maxArrayLength),
          c = e.slice(0, a).map((e, a) => i(e, t, r, n + 1, s, o.concat(a)));
        e.length > a && c.push(r.dim(`... ${e.length - a} more`));
        const l = r.dim(", "),
          u = `${r.dim("[")}${c.join(l)}${r.dim("]")}`;
        return s.delete(e), u;
      }
      let l = function (e = {}) {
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
              s = t([31]),
              o = t([32]),
              i = t([33]),
              a = t([34]),
              c = t([35]),
              l = t([36]),
              u = t([1]),
              d = t([1, 31]);
            return {
              dim: r,
              gray: n,
              red: s,
              green: o,
              yellow: i,
              blue: a,
              magenta: c,
              cyan: l,
              bold: u,
              level: (e, t) => {
                switch (e) {
                  case "debug":
                    return c(t);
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
          log: (e, c) => {
            const l = [];
            t.includeTimestamp && l.push(r.dim(c.timestamp.toISOString().slice(11, 23)));
            const u = c.level.toUpperCase().padEnd(5);
            l.push(r.level(c.level, u));
            const d = "error" === c.level ? r.bold(c.message) : c.message;
            if (l.push(d), t.includeContextPath && s(c.context)) {
              const e = c.context.getPath();
              e.length > 0 && l.push(r.dim(`ctx=${e.join("/")}`));
            }
            const p = new WeakSet();
            if (!s(c.context) && c.context && Object.keys(c.context).length > 0) {
              const e = i(c.context, t, r, 0, p, ["context"]);
              l.push(`${r.dim("context=")}${e}`);
            }
            if (c.metadata && Object.keys(c.metadata).length > 0) {
              const e = i(c.metadata, t, r, 0, p, ["metadata"]);
              l.push(`${r.dim("meta=")}${e}`);
            }
            const m = [l.join(" ")];
            if (void 0 !== c.error) {
              const e = o(c.error) ? a(c.error, t, r, 0, p, ["error"]) : i(c.error, t, r, 0, p, ["error"]);
              if (m[0] = `${m[0]} ${r.dim("error=")}${e}`, o(c.error) && "string" == typeof c.error.stack) {
                const e = c.error.stack.split("\n").slice(1);
                for (const n of e) {
                  const e = n.trim();
                  e && m.push(`${t.indent}${r.dim(e)}`);
                }
              }
            }
            const h = m.join("\n");
            switch (c.level) {
              case "debug":
              case "info":
                n.log(h);
                break;
              case "warn":
                n.warn(h);
                break;
              case "error":
                n.error(h);
                break;
              default:
                {
                  const e = c.level;
                  throw new Error(`Unhandled log level: ${e}`);
                }
            }
          }
        };
      }();
      const u = {
        log: (e, t) => l.log(e, t)
      };
      const d = (0, n.cF)(Symbol("loggerBackend"), u);
      function p(e) {
        function t(t, r) {
          const n = new Date(),
            s = function (e) {
              return e.get(d);
            }(t);
          s.log(t, {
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
          error: (e, r, n, s) => {
            t(e, {
              level: "error",
              message: r,
              context: e,
              error: n,
              metadata: s
            });
          }
        };
      }
      function m(e, t) {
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
      function h(e, t) {
        return e.with(d, m(e.get(d), {
          ...t
        }));
      }
    },
    98875(e, t, r) {
      "use strict";

      r.d(t, {
        HF: () => x,
        Mf: () => w,
        OA: () => y,
        V5: () => E,
        VI: () => T,
        fU: () => g,
        mJ: () => v,
        r2: () => I,
        uj: () => k,
        xd: () => C
      });
      var n = r(30753),
        s = r(33002);
      const o = (0, s.cF)(Symbol("otel.span"), void 0),
        i = (0, s.cF)(Symbol("otel.root_span"), void 0),
        a = (0, s.cF)(Symbol("otel.root_start_ms"), void 0),
        c = (0, s.cF)(Symbol("otel.suppress_child_spans"), !1),
        l = (0, s.cF)(Symbol("otel.inheritable_span_attributes"), {});
      function u(e, t) {
        const r = t.get(l);
        for (const t in r) {
          const n = r[t];
          "string" != typeof n && "number" != typeof n && "boolean" != typeof n || e.setAttribute(t, n);
        }
      }
      let d;
      function p(e) {
        return e.name || "anonymous-context";
      }
      function m(e, t) {
        return !!t && (e.get(c) || (r = p(e), d?.(r) ?? !1));
        var r;
      }
      function h(e = "context-tracer") {
        return n.uP.getTracer(e);
      }
      function f(e, t) {
        const r = h(),
          s = e.get(o);
        if (m(e, s)) return e;
        const c = p(e);
        let l;
        if (s) {
          const e = n.uP.setSpan(n._O.active(), s);
          l = r.startSpan(c, t, e);
        } else l = r.startSpan(c, t);
        u(l, e);
        const d = Date.now();
        let f = e.with(o, l);
        return s || (f = f.with(i, l).with(a, d)), f;
      }
      function g(e) {
        return e.get(o);
      }
      function y(e) {
        return e.with(c, !0);
      }
      function w(e, t, r) {
        const n = e.get(l),
          s = g(e);
        return s && null !== r && s.setAttribute(t, r), e.with(l, {
          ...n,
          [t]: r
        });
      }
      function v(e) {
        try {
          const t = g(e);
          if (!t) return;
          const r = t.spanContext(),
            n = e.get(c);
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
      const _ = Symbol.for("anysphere.context.activeOtelSpanAls");
      function b() {
        return globalThis[_];
      }
      function S(e, t) {
        const r = () => n._O.with(n.uP.setSpan(n._O.active(), e), t),
          s = b();
        return void 0 === s ? r() : s.run(e, r);
      }
      async function k(e, t, r) {
        const n = g(e);
        if (n && m(e, n)) return S(n, () => t(e, n));
        const s = f(e, r),
          o = g(s);
        try {
          const e = await S(o, () => t(s, o));
          return o.setStatus({
            code: 1
          }), e;
        } catch (e) {
          const t = function (e) {
            if (e instanceof Error) return e.message;
            if ("string" == typeof e) return e;
            if (null == e) return String(e);
            if ("object" == typeof e) {
              const t = e.message;
              if ("string" == typeof t && t.length > 0) return t;
              try {
                const t = JSON.stringify(e);
                if (void 0 !== t && "{}" !== t) return t;
              } catch {}
            }
            return String(e);
          }(e);
          throw o.recordException(e instanceof Error ? e : new Error(t)), o.setStatus({
            code: 2,
            message: t
          }), e;
        } finally {
          o.end();
        }
      }
      function x(e, t) {
        try {
          const r = h(),
            s = g(e);
          if (!s) return;
          const o = n.uP.setSpan(n._O.active(), s),
            c = r.startSpan(t, void 0, o);
          u(c, e);
          const l = Date.now(),
            d = e.get(a),
            p = "number" == typeof d ? l - d : 0,
            m = `event.${t}`;
          (e.get(i) ?? s).setAttribute(m, p), c.setAttribute(m, p), c.end();
        } catch {}
      }
      function E(e, t, r) {
        const i = h(),
          a = {
            traceId: e.traceId,
            spanId: e.spanId,
            traceFlags: e.traceFlags,
            isRemote: !0
          },
          c = n.uP.setSpanContext(n._O.active(), a),
          l = t || "child.span",
          u = i.startSpan(l, {
            kind: n.v8.INTERNAL
          }, c),
          d = r ?? (0, s.q6)();
        return (t ? d.withName(t) : d).with(o, u);
      }
      class I {
        constructor(e, t, r = !0) {
          this.ctx = e, this.span = t, this.shouldEnd = r;
        }
        [Symbol.dispose]() {
          this.shouldEnd && this.span.end();
        }
      }
      function T(e, t) {
        const r = m(e, g(e)),
          n = f(e, t),
          s = g(n);
        return new I(n, s, !r);
      }
      function C(e, t, r) {
        const n = g(e);
        if (!n || m(e, n)) return;
        const s = g(f(e, t));
        return s.end(r), s;
      }
      r.d(t, ["b6", 0, l]);
    },
    76849(e, t, r) {
      "use strict";

      r.d(t, {
        WI: () => i,
        Xq: () => l,
        m4: () => c
      });
      r(77598);
      var n = r(48161),
        s = r(76760),
        o = r(68503);
      function i() {
        const e = process.env.CURSOR_CONFIG_DIR;
        if (e?.trim()) return e;
        const t = process.env.XDG_CONFIG_HOME;
        return t?.trim() ? (0, s.join)(t, "cursor") : (0, s.join)((0, n.homedir)(), ".cursor");
      }
      function a() {
        const e = process.env.CURSOR_DATA_DIR;
        return e?.trim() ? e : (0, s.join)((0, n.homedir)(), ".cursor");
      }
      function c() {
        return (0, s.join)(a(), "projects");
      }
      function l(e) {
        return (0, s.join)(c(), (0, o.r_)(e));
      }
    }