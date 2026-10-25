7246(e, t, r) {
      "use strict";

      function n(e) {
        const t = Object.values(e).filter(e => "number" == typeof e);
        return Object.entries(e).filter(([e, r]) => -1 === t.indexOf(+e)).map(([e, t]) => t);
      }
      function s(e, t) {
        return "bigint" == typeof t ? t.toString() : t;
      }
      function o(e) {
        return {
          get value() {
            {
              const t = e();
              return Object.defineProperty(this, "value", {
                value: t
              }), t;
            }
          }
        };
      }
      function i(e) {
        return null == e;
      }
      function a(e) {
        const t = e.startsWith("^") ? 1 : 0,
          r = e.endsWith("$") ? e.length - 1 : e.length;
        return e.slice(t, r);
      }
      function c(e, t) {
        const r = (e.toString().split(".")[1] || "").length,
          n = (t.toString().split(".")[1] || "").length,
          s = r > n ? r : n;
        return Number.parseInt(e.toFixed(s).replace(".", "")) % Number.parseInt(t.toFixed(s).replace(".", "")) / 10 ** s;
      }
      function u(e, t, r) {
        Object.defineProperty(e, t, {
          get() {
            {
              const n = r();
              return e[t] = n, n;
            }
          },
          set(r) {
            Object.defineProperty(e, t, {
              value: r
            });
          },
          configurable: !0
        });
      }
      function l(e, t, r) {
        Object.defineProperty(e, t, {
          value: r,
          writable: !0,
          enumerable: !0,
          configurable: !0
        });
      }
      function d(e) {
        return JSON.stringify(e);
      }
      r.d(t, {
        $f: () => y,
        A2: () => v,
        Gv: () => f,
        LG: () => c,
        NM: () => w,
        OH: () => T,
        PO: () => o,
        QH: () => P,
        Qd: () => m,
        Rc: () => R,
        UQ: () => d,
        Up: () => S,
        Vy: () => l,
        X$: () => E,
        cJ: () => k,
        cl: () => i,
        gJ: () => u,
        h1: () => x,
        iR: () => A,
        k8: () => s,
        lQ: () => O,
        mw: () => I,
        o8: () => _,
        p6: () => a,
        sn: () => $,
        w5: () => n
      });
      const p = Error.captureStackTrace ? Error.captureStackTrace : (...e) => {};
      function f(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      const h = o(() => {
        if ("undefined" != typeof navigator && navigator?.userAgent?.includes("Cloudflare")) return !1;
        try {
          return new Function(""), !0;
        } catch (e) {
          return !1;
        }
      });
      function m(e) {
        if (!1 === f(e)) return !1;
        const t = e.constructor;
        if (void 0 === t) return !0;
        const r = t.prototype;
        return !1 !== f(r) && !1 !== Object.prototype.hasOwnProperty.call(r, "isPrototypeOf");
      }
      const g = new Set(["string", "number", "symbol"]);
      new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);
      function y(e) {
        return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      }
      function _(e, t, r) {
        const n = new e._zod.constr(t ?? e._zod.def);
        return t && !r?.parent || (n._zod.parent = e), n;
      }
      function v(e) {
        const t = e;
        if (!t) return {};
        if ("string" == typeof t) return {
          error: () => t
        };
        if (void 0 !== t?.message) {
          if (void 0 !== t?.error) throw new Error("Cannot specify both `message` and `error` params");
          t.error = t.message;
        }
        return delete t.message, "string" == typeof t.error ? {
          ...t,
          error: () => t.error
        } : t;
      }
      function w(e) {
        return Object.keys(e).filter(t => "optional" === e[t]._zod.optin && "optional" === e[t]._zod.optout);
      }
      const b = {
        safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
        int32: [-2147483648, 2147483647],
        uint32: [0, 4294967295],
        float32: [-34028234663852886e22, 34028234663852886e22],
        float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
      };
      function S(e, t) {
        const r = {},
          n = e._zod.def;
        for (const e in t) {
          if (!(e in n.shape)) throw new Error(`Unrecognized key: "${e}"`);
          t[e] && (r[e] = n.shape[e]);
        }
        return _(e, {
          ...e._zod.def,
          shape: r,
          checks: []
        });
      }
      function k(e, t) {
        const r = {
            ...e._zod.def.shape
          },
          n = e._zod.def;
        for (const e in t) {
          if (!(e in n.shape)) throw new Error(`Unrecognized key: "${e}"`);
          t[e] && delete r[e];
        }
        return _(e, {
          ...e._zod.def,
          shape: r,
          checks: []
        });
      }
      function E(e, t) {
        if (!m(t)) throw new Error("Invalid input to extend: expected a plain object");
        const r = {
          ...e._zod.def,
          get shape() {
            const r = {
              ...e._zod.def.shape,
              ...t
            };
            return l(this, "shape", r), r;
          },
          checks: []
        };
        return _(e, r);
      }
      function x(e, t) {
        return _(e, {
          ...e._zod.def,
          get shape() {
            const r = {
              ...e._zod.def.shape,
              ...t._zod.def.shape
            };
            return l(this, "shape", r), r;
          },
          catchall: t._zod.def.catchall,
          checks: []
        });
      }
      function T(e, t, r) {
        const n = t._zod.def.shape,
          s = {
            ...n
          };
        if (r) for (const t in r) {
          if (!(t in n)) throw new Error(`Unrecognized key: "${t}"`);
          r[t] && (s[t] = e ? new e({
            type: "optional",
            innerType: n[t]
          }) : n[t]);
        } else for (const t in n) s[t] = e ? new e({
          type: "optional",
          innerType: n[t]
        }) : n[t];
        return _(t, {
          ...t._zod.def,
          shape: s,
          checks: []
        });
      }
      function I(e, t, r) {
        const n = t._zod.def.shape,
          s = {
            ...n
          };
        if (r) for (const t in r) {
          if (!(t in s)) throw new Error(`Unrecognized key: "${t}"`);
          r[t] && (s[t] = new e({
            type: "nonoptional",
            innerType: n[t]
          }));
        } else for (const t in n) s[t] = new e({
          type: "nonoptional",
          innerType: n[t]
        });
        return _(t, {
          ...t._zod.def,
          shape: s,
          checks: []
        });
      }
      function P(e, t = 0) {
        for (let r = t; r < e.issues.length; r++) if (!0 !== e.issues[r]?.continue) return !0;
        return !1;
      }
      function O(e, t) {
        return t.map(t => {
          var r;
          return (r = t).path ?? (r.path = []), t.path.unshift(e), t;
        });
      }
      function C(e) {
        return "string" == typeof e ? e : e?.message;
      }
      function A(e, t, r) {
        const n = {
          ...e,
          path: e.path ?? []
        };
        if (!e.message) {
          const s = C(e.inst?._zod.def?.error?.(e)) ?? C(t?.error?.(e)) ?? C(r.customError?.(e)) ?? C(r.localeError?.(e)) ?? "Invalid input";
          n.message = s;
        }
        return delete n.inst, delete n.continue, t?.reportInput || delete n.input, n;
      }
      function R(e) {
        return Array.isArray(e) ? "array" : "string" == typeof e ? "string" : "unknown";
      }
      function $(...e) {
        const [t, r, n] = e;
        return "string" == typeof t ? {
          message: t,
          code: "custom",
          input: r,
          inst: n
        } : {
          ...t
        };
      }
      r.d(t, ["gx", 0, p, "hI", 0, h, "qQ", 0, g, "zH", 0, b]);
    },
    1771(e, t, r) {
      "use strict";

      r.d(t, {
        HY: () => Y,
        HZ: () => o,
        Hj: () => Z,
        NC: () => E,
        OY: () => H,
        RJ: () => G,
        TG: () => m,
        TS: () => x,
        U4: () => _,
        U_: () => S,
        b0: () => z,
        ix: () => L,
        kG: () => B,
        ny: () => K,
        sr: () => d,
        uS: () => k,
        vI: () => p
      });
      const n = "cursor-origin",
        s = "https://api.origin.cursor.com/mcp";
      function o(e) {
        return e.identifier === n && e.serverUrl === s;
      }
      const i = "https://grok.com/connectors-oauth-exchange-code/",
        a = "https://x.com/i/connectors/oauth_callback",
        c = {
          provider: "google-workspace",
          clientRegistration: "static",
          unauthenticatedConnect: !0,
          rejectsCustomSchemeRedirects: !0,
          authorizationParams: {
            access_type: "offline",
            prompt: "select_account consent"
          }
        },
        u = {
          provider: "x-money",
          clientRegistration: "static",
          rejectsCustomSchemeRedirects: !0,
          unauthenticatedConnect: !1,
          backendOnlyTokenExchange: !0,
          registeredAppRedirectUris: [i, a]
        },
        l = {
          notConnected: "scm_not_connected",
          tokenUnavailable: "scm_token_unavailable",
          tokenRejected: "scm_token_rejected",
          repoNotAccessible: "scm_repo_not_accessible",
          orgBlocked: "scm_org_blocked"
        };
      new Set(Object.values(l)), new Set(Object.values({
        originNotEnabled: "origin_not_enabled",
        teamDisabled: "team_disabled",
        admissionRejected: "admission_rejected"
      }));
      function d(e) {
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
      function p(e) {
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
      const f = {
          provider: "grok-connectors",
          clientRegistration: "static",
          rejectsCustomSchemeRedirects: !0,
          unauthenticatedConnect: !1,
          scopes: ["grok-plugins:access", "offline_access"]
        },
        h = new Map([["gmailmcp.googleapis.com", {
          ...c,
          scopes: ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/gmail.compose", "https://www.googleapis.com/auth/gmail.modify"]
        }], ["drivemcp.googleapis.com", {
          ...c,
          scopes: ["https://www.googleapis.com/auth/drive.readonly", "https://www.googleapis.com/auth/drive.file"]
        }], ["calendarmcp.googleapis.com", {
          ...c,
          scopes: ["https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/calendar.calendarlist.readonly", "https://www.googleapis.com/auth/calendar.events.readonly", "https://www.googleapis.com/auth/calendar.events.freebusy"]
        }], ["docsmcp.googleapis.com", {
          ...c,
          scopes: ["https://www.googleapis.com/auth/documents"]
        }], ["sheetsmcp.googleapis.com", {
          ...c,
          scopes: ["https://www.googleapis.com/auth/spreadsheets"]
        }], ["slidesmcp.googleapis.com", {
          ...c,
          scopes: ["https://www.googleapis.com/auth/presentations"]
        }], ["bigquery.googleapis.com", {
          ...c,
          scopes: ["https://www.googleapis.com/auth/bigquery"]
        }], ["api.x.com", {
          provider: "x",
          clientRegistration: "static",
          unauthenticatedConnect: !1,
          rejectsCustomSchemeRedirects: !1,
          scopes: ["tweet.read", "users.read", "follows.read", "space.read", "mute.read", "like.read", "list.read", "list.write", "block.read", "block.write", "bookmark.read", "bookmark.write", "dm.read", "dm.write", "developer.billing.write", "developer.write", "offline.access"],
          pinsScopesOverConfiguredScopes: !0
        }], ["mcp.money-dev.x.com", u], ["mcp.money-staging.x.com", u], ["mcp.money.x.com", u], ["connectors-gateway.grok.gcp.mouseion.dev", f], ["connectors-gateway.grok.com", f], ["mcp.hubspot.com", {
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
      function m(e) {
        if (void 0 === e) return;
        let t;
        try {
          t = new URL(e).hostname;
        } catch {
          return;
        }
        return function (e) {
          return h.get(e.toLowerCase());
        }(t);
      }
      const g = new URL("https://gtm-api.corp.anysphere.co");
      function y(e) {
        return e.endsWith("/") ? e : `${e}/`;
      }
      async function _(e, t) {
        if (void 0 === t) return;
        const r = new URL(e),
          n = new URL(t);
        if (r.origin !== n.origin || !y(r.pathname).startsWith(y(n.pathname))) throw new Error(`Protected resource ${t} does not match expected ${r.href} (or origin)`);
        return n;
      }
      const v = /^\/shops\/[A-Za-z0-9-]+\/mcp$/;
      function w(e) {
        if (void 0 !== e) try {
          return new URL(e);
        } catch {
          return;
        }
      }
      async function b(e, t) {
        if (void 0 === t) return;
        const r = new URL(e),
          n = w(t);
        if (!(void 0 !== n && n.origin === r.origin && (n.pathname === r.pathname || v.test(n.pathname)))) throw new Error(`Protected resource ${t} does not match expected ${r.href} (or origin)`);
        return n;
      }
      function S(e) {
        if (function (e) {
          if (void 0 === e) return !1;
          let t;
          try {
            t = new URL(e);
          } catch {
            return !1;
          }
          return t.protocol === g.protocol && t.hostname === g.hostname && "" === t.port && "/mcp" === t.pathname;
        }(e)) return async () => {};
        const t = w(e);
        return void 0 !== t && function (e) {
          return "https:" === e.protocol && "setup.shopify.com" === e.hostname && "" === e.port && "/mcp" === e.pathname;
        }(t) ? b : _;
      }
      function k(e, t) {
        const r = m(t)?.authorizationParams;
        if (void 0 !== r) for (const [t, n] of Object.entries(r)) e.searchParams.set(t, n);
      }
      function E(e) {
        return "login.microsoftonline.com" === e.hostname;
      }
      function x(e) {
        const t = new Set(e.searchParams.getAll("prompt").flatMap(e => e.split(" ")).filter(e => "" !== e && "consent" !== e));
        e.searchParams.delete("prompt"), t.size > 0 && e.searchParams.set("prompt", [...t].join(" "));
      }
      new Set([...h].filter(([, e]) => "google-workspace" === e.provider).map(([e]) => e));
      const T = "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/uploads/cursorlogomcpv3.svg",
        I = "anysphere.cursor-mcp",
        P = "/oauth/callback",
        O = "/oauth/return",
        C = ["cursor"],
        A = "https://www.cursor.com/agents/mcp/oauth/callback",
        R = "https://www.cursor.com/bot/mcp/oauth/callback",
        $ = {
          portal: A,
          grokBotBounce: R
        };
      const N = "grokbot://mcp/oauth/callback",
        M = "http://localhost:8787/callback",
        J = "gb",
        j = "gd",
        D = ".t",
        F = [18787, 28787, 31787];
      function q(e) {
        const t = new URL(M);
        return t.port = String(e), t.toString();
      }
      const U = new Map([[J, N], ["gw", i], [j, M], ["xa", a], ...F.map(e => [`${j}${e}`, q(e)])]);
      new Map([[N, J], [R, J], [i, "gw"], [a, "xa"]]);
      function B(e, t) {
        return `${e}${D}${t}`;
      }
      function z(e) {
        if (null == e) return;
        const t = e.lastIndexOf(D);
        return -1 !== t ? U.get(e.slice(t + 2)) : void 0;
      }
      function L(e) {
        const t = e.lastIndexOf(D);
        return -1 !== t && U.has(e.slice(t + 2)) ? e.slice(0, t) : e;
      }
      function V(e) {
        return `${e}://${I}${P}`;
      }
      function K(e) {
        return Array.from(new Set([...(e ? [e] : []), ...C])).map(V);
      }
      function W(e) {
        try {
          const t = new URL(e);
          if ("http:" !== t.protocol) return !1;
          const r = t.hostname;
          return "localhost" === r || "127.0.0.1" === r || "[::1]" === r;
        } catch {
          return !1;
        }
      }
      function H(e) {
        const t = e.redirectUrl ?? M;
        if (!0 !== e.loopbackIpv4 || !W(t)) return t;
        const r = new URL(t);
        return r.hostname = "127.0.0.1", r.toString();
      }
      H({
        loopbackIpv4: !0
      });
      function Y(e, t) {
        if (void 0 === e || void 0 === t || 0 === t.length) return !1;
        try {
          const r = new URL(e).hostname.toLowerCase();
          return t.some(e => e.toLowerCase() === r);
        } catch {
          return !1;
        }
      }
      function Z(e) {
        const {
          echoed: t,
          requested: r
        } = e;
        return void 0 !== t && t.length > 0 && t.every(e => r.includes(e)) ? [...t] : [...r];
      }
      function G(e, t = $) {
        const r = new Set(),
          n = void 0 !== e && W(e);
        return e && !n && r.add(e), r.add(t.portal), e === N && r.add(t.grokBotBounce), r.add(M), e && n && r.add(e), Array.from(r);
      }
      r.d(t, ["G$", 0, T, "Qy", 0, "x-cursor-auth", "TI", 0, "cursor/requiresConfirmation", "aG", 0, O, "jQ", 0, I, "nG", 0, P, "qN", 0, A, "tl", 0, M]);
    },
    3002(e, t, r) {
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
    7949(e, t, r) {
      "use strict";

      r.d(t, {
        h: () => p
      });
      var n = r(3002);
      function s(e) {
        return "object" == typeof e && null !== e && "getPath" in e && "function" == typeof e.getPath;
      }
      function o(e) {
        return "object" == typeof e && null !== e && ("message" in e || "stack" in e || "name" in e || "cause" in e);
      }
      function i(e, t, r, n, s, u) {
        const l = function (e, t, r, n) {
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
        }(e, t, u, n);
        if (function (e) {
          return "object" == typeof e && null !== e && "summary" === e.kind && "string" == typeof e.summary;
        }(l)) return r.dim(`<${l.summary}>`);
        if (null === (e = l)) return r.gray("null");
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
        if (o(e)) return a(e, t, r, n, s, u);
        if (Array.isArray(e)) return c(e, t, r, n, s, u);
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
            u = a.slice(0, c).map(([e, a]) => {
              const c = i(e, t, r, n + 1, s, o.concat("<key>")),
                u = i(a, t, r, n + 1, s, o.concat(String(e)));
              return `${c} ${r.dim("=>")} ${u}`;
            });
          a.length > c && u.push(r.dim(`... ${a.length - c} more`));
          const l = r.dim(", "),
            d = `${r.dim("Map{")}${u.join(l)}${r.dim("}")}`;
          return s.delete(e), d;
        }(e, t, r, n, s, u) : e instanceof Set ? c(Array.from(e.values()), t, r, n, s, u) : function (e, t, r, n, s, o) {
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
            u = a.slice(0, c).map(([e, a]) => {
              const c = i(a, t, r, n + 1, s, o.concat(e));
              return `${r.cyan(e)}: ${c}`;
            });
          a.length > c && u.push(r.dim(`... ${a.length - c} more`));
          const l = r.dim(", "),
            d = `${r.dim("{")}${u.join(l)}${r.dim("}")}`;
          return s.delete(e), d;
        }(e, t, r, n, s, u);
      }
      function a(e, t, r, n, s, o) {
        const a = e;
        if (s.has(a)) return r.dim("[Circular]");
        s.add(a);
        const c = "string" == typeof e.name ? e.name : "Error",
          u = "string" == typeof e.message ? e.message : "",
          l = u ? `${c}: ${u}` : c;
        let d = r.red(l);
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
        const u = r.dim(", "),
          l = `${r.dim("[")}${c.join(u)}${r.dim("]")}`;
        return s.delete(e), l;
      }
      let u = function (e = {}) {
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
              u = t([36]),
              l = t([1]),
              d = t([1, 31]);
            return {
              dim: r,
              gray: n,
              red: s,
              green: o,
              yellow: i,
              blue: a,
              magenta: c,
              cyan: u,
              bold: l,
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
            const u = [];
            t.includeTimestamp && u.push(r.dim(c.timestamp.toISOString().slice(11, 23)));
            const l = c.level.toUpperCase().padEnd(5);
            u.push(r.level(c.level, l));
            const d = "error" === c.level ? r.bold(c.message) : c.message;
            if (u.push(d), t.includeContextPath && s(c.context)) {
              const e = c.context.getPath();
              e.length > 0 && u.push(r.dim(`ctx=${e.join("/")}`));
            }
            const p = new WeakSet();
            if (!s(c.context) && c.context && Object.keys(c.context).length > 0) {
              const e = i(c.context, t, r, 0, p, ["context"]);
              u.push(`${r.dim("context=")}${e}`);
            }
            if (c.metadata && Object.keys(c.metadata).length > 0) {
              const e = i(c.metadata, t, r, 0, p, ["metadata"]);
              u.push(`${r.dim("meta=")}${e}`);
            }
            const f = [u.join(" ")];
            if (void 0 !== c.error) {
              const e = o(c.error) ? a(c.error, t, r, 0, p, ["error"]) : i(c.error, t, r, 0, p, ["error"]);
              if (f[0] = `${f[0]} ${r.dim("error=")}${e}`, o(c.error) && "string" == typeof c.error.stack) {
                const e = c.error.stack.split("\n").slice(1);
                for (const n of e) {
                  const e = n.trim();
                  e && f.push(`${t.indent}${r.dim(e)}`);
                }
              }
            }
            const h = f.join("\n");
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
      const l = {
        log: (e, t) => u.log(e, t)
      };
      const d = (0, n.cF)(Symbol("loggerBackend"), l);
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
    },
    2233(e, t, r) {
      "use strict";

      r.d(t, {
        buildMcpSandboxPolicy: () => n.Ico
      });
      var n = r(9526);
    },
    623(e, t, r) {
      "use strict";

      r.d(t, {
        ht: () => o,
        rh: () => i
      });
      var n = r(738);
      r(768);
      function s(e) {
        return e.trim().toLowerCase();
      }
      function o({
        mode: e,
        tools: t
      }) {
        const r = (t ?? []).map(s).filter(e => e.length > 0);
        const n = void 0 === e ? void 0 : s(e);
        return "all" === n ? {
          mode: "all"
        } : "reads" === n ? {
          mode: "reads"
        } : r.length > 0 ? {
          mode: "custom",
          tools: r
        } : {
          mode: "all"
        };
      }
      function i(e, t) {
        switch (e.mode) {
          case "all":
            return !0;
          case "custom":
            return function (e, t) {
              const r = s(e);
              return 0 !== r.length && t.some(e => s(e) === r);
            }(t.name, e.tools);
          case "reads":
            return (0, n.NY)(t.annotations);
          default:
            return e;
        }
      }
    },
    8881(e, t, r) {
      "use strict";

      r.d(t, {
        B: () => n
      });
      class n {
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
    },
    8088(e, t, r) {
      "use strict";

      r.d(t, {
        e: () => n
      });
      async function n(e) {
        const t = [],
          r = new Set();
        let n;
        for (let s = 1;; s++) {
          const o = await e.fetchPage(n),
            i = e.itemsOf(o);
          t.push(...i);
          const a = e.nextCursorOf(o);
          if (!a || r.has(a)) return t;
          if (s >= 1e3) throw new Error("MCP list did not end after 1000 pages; refusing to keep paging");
          r.add(a), n = a;
        }
      }
    },
    2573(e, t, r) {
      "use strict";

      r.d(t, {
        N: () => i,
        e: () => o
      });
      var n = r(496);
      const s = 3e5;
      function o(e) {
        const t = (0, n.v)("focusRetryCooldownMs", e) ?? s;
        return Math.max(s, Math.min(t, 36e5));
      }
      function i(e, t, r) {
        return void 0 !== t && e - t < r;
      }
    }