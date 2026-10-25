61754(e, t, r) {
      "use strict";

      r.d(t, {
        CQ: () => a,
        eN: () => d
      });
      const n = ["dogfood", "candidate", "stable", "local", "other", "unknown"],
        s = "static";
      const o = "module_publish_version",
        i = ["module_sequence"];
      function a(e) {
        if (void 0 === e) return {};
        const t = String(e);
        return Object.fromEntries([o, ...i].map(e => [e, t]));
      }
      const c = /^[0-9a-f]{64}$/,
        l = /^[0-9a-f]{40}$/;
      function u(e) {
        return void 0 === e ? "unknown" : n.find(t => t === e) ?? "other";
      }
      function d(e, t) {
        if (!p(e.generation, e.source)) return;
        const r = {
          version: m(e.generation),
          generation: e.generation,
          source: e.source,
          channel: u(t)
        };
        if ("static" === e.source) return r;
        const n = function (e) {
          if (void 0 === e || !/(?:Z|[+-]\d{2}:\d{2})$/.test(e)) return;
          const t = Date.parse(e);
          if (Number.isNaN(t)) return;
          return new Date(t).toISOString().slice(0, 19).replace(/[-:]/g, "").replace("T", "-");
        }(e.builtAt);
        return {
          ...r,
          ...(void 0 !== e.commit && l.test(e.commit) ? {
            commit: e.commit
          } : {}),
          ...(void 0 === n ? {} : {
            built: n
          })
        };
      }
      function p(e, t) {
        return "static" === t ? e === s : c.test(e);
      }
      function m(e) {
        return e.slice(0, 12);
      }
    },
    61933(e, t, r) {
      "use strict";

      r.d(t, {
        A8: () => P,
        Ae: () => x,
        Ju: () => p,
        Ko: () => y,
        PZ: () => E,
        XW: () => v,
        Y6: () => C,
        Z6: () => g,
        ZJ: () => w,
        _N: () => f,
        j6: () => R,
        v8: () => T
      });
      const n = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-57][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
        s = /^store-[0-9a-f]{8}-[0-9a-f]{4}-[1-57][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
        o = /^store-[A-Za-z0-9_-]{24}$/,
        i = /^bc-(?:[0-9a-z][0-9a-z-]*-)?[0-9a-f]{8}-[0-9a-f]{4}-[1-57][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
        a = /^(?:t([1-9][0-9]*)-)?u([1-9][0-9]*)$/,
        c = /^t([1-9][0-9]*)$/,
        l = "user",
        u = "automation",
        d = ".cursor";
      function p(e) {
        return e.slice(0, 7).toLowerCase() === d;
      }
      function m(e, t) {
        if (!Number.isSafeInteger(e) || e <= 0) throw new Error(`${t} must be a positive safe integer`);
      }
      function h(e) {
        const t = Number(e);
        return Number.isSafeInteger(t) && t > 0 ? t : void 0;
      }
      function f(e) {
        m(e.userId, "userId");
        const t = e.teamId ?? void 0;
        return void 0 === t ? `u${e.userId}` : (m(t, "teamId"), `t${t}-u${e.userId}`);
      }
      function g(e) {
        const t = a.exec(e);
        if (null === t || void 0 === t[2]) return;
        const r = h(t[2]),
          n = void 0 === t[1] ? void 0 : h(t[1]);
        return void 0 === r || void 0 !== t[1] && void 0 === n ? void 0 : {
          userId: r,
          teamId: n
        };
      }
      function y(e) {
        return m(e, "teamId"), `t${e}`;
      }
      function w(e) {
        const t = c.exec(e);
        if (null === t || void 0 === t[1]) return;
        const r = h(t[1]);
        return void 0 === r ? void 0 : {
          teamId: r
        };
      }
      function v(e) {
        return void 0 !== g(e) || void 0 !== w(e);
      }
      const _ = "/cursor/stores",
        b = "canvases",
        S = `${_}/${l}/${b}`,
        k = [S, `${_}/${u}/${b}`],
        I = new Set(["agent-stores", "shared-agent-stores"]);
      function x(e) {
        return n.test(e);
      }
      function E(e) {
        return i.test(e);
      }
      function C(e) {
        return s.test(e);
      }
      function T(e) {
        return E(e) || x(e);
      }
      function P(e) {
        return o.test(e);
      }
      function A(e) {
        const t = e.protocol.toLowerCase();
        return ("http:" === t || "https:" === t) && function (e) {
          const t = e.replace(/\/+$/, "").split("/").filter(Boolean);
          if (t.length < 2) return !1;
          let r = t.length;
          return !("shared" === t[r - 1] && (r -= 1, r < 2) || !I.has(t[r - 1] ?? "") || (r -= 1, r < 1 || !("dashboard" === t[r - 1] || r >= 2 && "t" === t[r - 2])));
        }(e.pathname);
      }
      function J(e) {
        const t = e.trim();
        if (0 === t.length) return;
        let r;
        try {
          r = new URL(t);
        } catch {
          return;
        }
        return function (e) {
          if (!A(e)) return;
          const t = e.searchParams.get("shareId")?.trim();
          if (void 0 !== t && o.test(t)) return {
            kind: "share",
            shareId: t
          };
          const r = e.searchParams.get("storeId")?.trim();
          return void 0 !== r && (T(r) || C(r)) ? {
            kind: "peer",
            agentId: r
          } : void 0;
        }(r);
      }
      function R(e) {
        const t = e.shareId?.trim();
        if (void 0 !== t && t.length > 0) {
          if (!o.test(t)) return;
          return {
            kind: "share",
            shareId: t
          };
        }
        const r = e.storeId?.trim();
        if (void 0 !== r && r.length > 0) {
          if (!T(r) && !C(r)) return;
          return {
            kind: "peer",
            agentId: r
          };
        }
        const n = e.input?.trim();
        if (void 0 !== n && n.length > 0) return J(n);
      }
      r.d(t, ["$8", 0, "agent_store_sync_client_config", "EJ", 0, "cursor_agent_stores", "EN", 0, "source.canvas.tsx", "EO", 0, 104857600, "OE", 0, "cursor_agent_stores_dev", "QT", 0, "agent_store_use_dedicated_service", "SN", 0, u, "__", 0, n, "b1", 0, S, "eX", 0, "CURSOR_AGENT_STORE_SHARED_PATHS", "f", 0, _, "hG", 0, s, "jO", 0, "CURSOR_AGENT_STORE_FILES_DIR", "sz", 0, b, "ur", 0, k]);
    },
    14170(e, t, r) {
      "use strict";

      r.d(t, ["E", 0, "x-cursor-agent-transport-mode", "f", 0, "x-cursor-agent-ws-socket-reuse"]);
    },
    57614(e, t, r) {
      "use strict";

      r.d(t, {
        YN: () => o
      });
      const n = Math.floor(35927136),
        s = (["Skip changes that cannot affect what runs in any deployed environment:", "- documentation-only changes (Markdown, docs sites, code comments, changelogs)", "- formatting, lint, or typo fixes with no behavior change", "- test-only changes (test files, fixtures, snapshots)", "Monitor everything else, including dependency bumps, configuration, and infrastructure changes."].join("\n"), /computer[-_ ]use|\bcua\b/i);
      function o(e) {
        return s.test(`${e.fullPath ?? ""}\n${e.description ?? ""}`);
      }
      const i = "/opt/cursor/artifacts/";
      r.d(t, ["Jk", 0, "/workspace", "VE", 0, n, "We", 0, "0d1cbb47-6f2e-4f0e-9c2a-58c0a1f6f0d4", "c9", 0, "env-setup", "eS", 0, i, "gz", 0, "CLOUD_AGENT_ALL_SECRET_NAMES", "k", 0, "getcursor/universal", "l1", 0, "CLOUD_AGENT_INJECTED_SECRET_NAMES"]);
    },
    20941(e, t, r) {
      "use strict";

      r.d(t, ["p", 0, 8388608]);
    },
    49137(e, t, r) {
      "use strict";

      function n(e, t) {
        if ((e.disabledEnvironments ?? []).includes(t)) return !1;
        const r = e.environments ?? [];
        return 0 === r.length || r.includes(t);
      }
      function s(e, t) {
        return e.filter(e => n(e, t));
      }
      r.d(t, {
        D: () => s,
        r: () => n
      });
    },
    61771(e, t, r) {
      "use strict";

      r.d(t, {
        NC: () => b,
        OY: () => M,
        RJ: () => q,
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
        I = "https://www.cursor.com/agents/mcp/oauth/callback",
        x = "https://www.cursor.com/bot/mcp/oauth/callback",
        E = {
          portal: I,
          grokBotBounce: x
        };
      const C = "grokbot://mcp/oauth/callback",
        T = "http://localhost:8787/callback",
        P = "gb",
        A = "gd",
        J = [18787, 28787, 31787];
      function R(e) {
        const t = new URL(T);
        return t.port = String(e), t.toString();
      }
      new Map([[P, C], ["gw", n], [A, T], ["xa", s], ...J.map(e => [`${A}${e}`, R(e)])]);
      new Map([[C, P], [x, P], [n, "gw"], [s, "xa"]]);
      function B(e) {
        try {
          const t = new URL(e);
          if ("http:" !== t.protocol) return !1;
          const r = t.hostname;
          return "localhost" === r || "127.0.0.1" === r || "[::1]" === r;
        } catch {
          return !1;
        }
      }
      function M(e) {
        const t = e.redirectUrl ?? T;
        if (!0 !== e.loopbackIpv4 || !B(t)) return t;
        const r = new URL(t);
        return r.hostname = "127.0.0.1", r.toString();
      }
      M({
        loopbackIpv4: !0
      });
      function q(e, t = E) {
        const r = new Set(),
          n = void 0 !== e && B(e);
        return e && !n && r.add(e), r.add(t.portal), e === C && r.add(t.grokBotBounce), r.add(T), e && n && r.add(e), Array.from(r);
      }
      r.d(t, ["G$", 0, k, "Qy", 0, "x-cursor-auth", "T8", 0, "cursor.hostedMcpRouting.reportState", "TI", 0, "cursor/requiresConfirmation", "cK", 0, a, "tl", 0, T]);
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
    11485(e, t, r) {
      "use strict";

      function n(e, t, r, n = Math.random) {
        const s = t * 2 ** e,
          o = Math.min(s, r);
        return n() * o;
      }
      r.d(t, {
        w: () => n
      });
    },
    60431(e, t, r) {
      "use strict";

      r.d(t, {
        Zj: () => f,
        iU: () => p
      });
      var n = r(98875),
        s = r(59844),
        o = r(36835),
        i = r(30753);
      const a = (0, o.n)(void 0, {
        description: "anysphere.callerContext"
      });
      function c(e) {
        return null !== e && "object" == typeof e && Symbol.asyncIterator in e;
      }
      function l(e) {
        return null !== e && "object" == typeof e && "then" in e && "function" == typeof e.then;
      }
      function u(e, t, r) {
        return {
          [Symbol.asyncIterator]() {
            const n = e[Symbol.asyncIterator]();
            let s = !1;
            const o = e => {
              s || (s = !0, e ? (t?.recordException(e instanceof Error ? e : new Error(String(e))), t?.setStatus({
                code: i.sY.ERROR,
                message: e instanceof Error ? e.message : "Stream failed"
              })) : t?.setStatus({
                code: i.sY.OK
              }), t?.end(), r?.());
            };
            return {
              async next() {
                try {
                  const e = await n.next();
                  return e.done && o(), e;
                } catch (e) {
                  throw o(e), e;
                }
              },
              return: async e => (o(), n.return ? n.return(e) : {
                done: !0,
                value: void 0
              }),
              async throw(e) {
                if (o(e), n.throw) return n.throw(e);
                throw e;
              }
            };
          }
        };
      }
      function d(e) {
        try {
          const t = e.get("traceparent") || e.get("backend-traceparent");
          if (!t) return;
          const r = function (e) {
            const t = e.split("-");
            if (4 !== t.length) return null;
            const [r, n, s, o] = t;
            if ("00" !== r) return null;
            if (32 !== n.length || 16 !== s.length || 2 !== o.length) return null;
            const i = parseInt(o, 16);
            return Number.isNaN(i) ? null : {
              traceId: n,
              spanId: s,
              traceFlags: i
            };
          }(t);
          if (!r) return;
          return {
            traceId: r.traceId,
            spanId: r.spanId,
            traceFlags: r.traceFlags,
            isRemote: !0
          };
        } catch {
          return;
        }
      }
      function p(e, t) {
        const r = d(t);
        return void 0 !== r && (0, i.YA)(r) ? e.with(n.Rm, i.uP.wrapSpanContext({
          ...r,
          isRemote: !1
        })) : e;
      }
      function m(...e) {
        const t = new Headers();
        for (const r of e) r && (r instanceof Headers ? r.forEach((e, r) => {
          t.set(r, e);
        }) : Object.entries(r).forEach(([e, r]) => {
          t.set(e, r);
        }));
        return t;
      }
      function h(e, t) {
        const {
          injectTraceHeaders: r = !0,
          extractHeaders: s
        } = t;
        return new Proxy(e, {
          get(e, d) {
            const p = e[d];
            return "function" != typeof p ? p : (h, f, g = {}) => {
              const y = (0, n.fR)(h.withName(`rpc.${String(d)}`), {
                  kind: i.v8.CLIENT,
                  attributes: {
                    "rpc.method": String(d),
                    "rpc.system": "connect"
                  }
                }),
                w = (0, n.fU)(y);
              let v;
              try {
                let d;
                if (r && (d = function (e) {
                  const t = new Headers();
                  try {
                    const r = (0, n.fU)(e),
                      s = r?.spanContext?.();
                    if (s?.traceId && s.spanId) {
                      const e = s.traceFlags ?? 0,
                        r = `00-${s.traceId}-${s.spanId}-${e.toString(16).padStart(2, "0")}`;
                      if (t.set("traceparent", r), t.set("backend-traceparent", r), s.traceState) {
                        const e = "function" == typeof s.traceState.serialize ? s.traceState.serialize() : String(s.traceState);
                        t.set("tracestate", e);
                      }
                    }
                  } catch {}
                  return t;
                }(y)), s) {
                  const e = s(y);
                  e && (d = m(d, e));
                }
                const h = m(g.headers, d),
                  {
                    signal: _,
                    cleanup: b
                  } = !0 === t.enableAbortSignal ? function (e, t) {
                    if (void 0 === t || t === e) return {
                      signal: e
                    };
                    const r = new AbortController(),
                      n = () => {
                        r.abort(e.reason);
                      },
                      s = () => {
                        r.abort(t.reason);
                      };
                    e.addEventListener("abort", n, {
                      once: !0
                    }), t.addEventListener("abort", s, {
                      once: !0
                    }), e.aborted ? n() : t.aborted && s();
                    const o = () => {
                      e.removeEventListener("abort", n), t.removeEventListener("abort", s);
                    };
                    return {
                      signal: r.signal,
                      cleanup: o
                    };
                  }(y.signal, g.signal) : {
                    signal: g.signal,
                    cleanup: void 0
                  };
                v = b;
                const S = (g.contextValues ?? (0, o.k)()).set(a, y),
                  k = {
                    ...g,
                    headers: h,
                    signal: _,
                    contextValues: S
                  },
                  I = p.call(e, f, k);
                return c(I) ? u(I, w, v) : l(I) ? I.then(e => c(e) ? u(e, w, v) : (w?.setStatus({
                  code: i.sY.OK
                }), w?.end(), v?.(), e)).catch(e => {
                  throw w?.recordException(e instanceof Error ? e : new Error(String(e))), w?.setStatus({
                    code: i.sY.ERROR,
                    message: e instanceof Error ? e.message : "RPC call failed"
                  }), w?.end(), v?.(), e;
                }) : (w?.setStatus({
                  code: i.sY.OK
                }), w?.end(), v?.(), I);
              } catch (e) {
                throw w?.recordException(e instanceof Error ? e : new Error(String(e))), w?.setStatus({
                  code: i.sY.ERROR,
                  message: e instanceof Error ? e.message : "RPC call failed"
                }), w?.end(), v?.(), e;
              }
            };
          }
        });
      }
      function f(e, t, r = {}) {
        return h((0, s.UU)(e, t), r);
      }
    },
    70144(e, t, r) {
      "use strict";

      function n(e) {
        return e instanceof Error ? {
          abortReasonType: "error",
          abortReasonName: e.name,
          abortReasonMessage: e.message
        } : "string" == typeof e ? {
          abortReasonType: "string",
          abortReasonMessage: e
        } : void 0 === e ? {
          abortReasonType: "undefined"
        } : {
          abortReasonType: typeof e
        };
      }
      r.d(t, {
        R: () => n
      });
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
        q6: () => i,
        uk: () => a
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
      function a(e) {
        return new Promise(t => {
          e.canceled ? t() : e.signal.addEventListener("abort", () => t(), {
            once: !0
          });
        });
      }
    }