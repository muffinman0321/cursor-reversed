"use strict";

      r.d(t, {
        wB: () => ui,
        mJ: () => di,
        qU: () => mi
      });
      var n = r(57736),
        s = r(37949),
        o = r(33002),
        i = r(95226),
        a = r(60431),
        c = r(14123),
        l = r(17714),
        u = r(31791),
        d = r(4410),
        p = r(5326),
        m = r(59844),
        h = r(94831),
        f = r(95750),
        g = r(1025);
      var y = r(77598);
      const w = "local-cli-mode";
      function v() {
        return "undefined" != typeof process && "true" === process.env?.CURSOR_AGENT_CLI_LOCAL_MODE;
      }
      function _(e) {
        return v() ? {
          ...e,
          [w]: "true"
        } : e;
      }
      var b = r(31421),
        S = r(73024),
        k = r(48161),
        I = r(76760);
      const x = (0, r(57975).promisify)(b.execFile),
        E = "x-cursor-mdm-signin-policy",
        C = "sign_in_policy_violation";
      class T extends Error {
        constructor() {
          super("Sign-in on this device is restricted by your organization's device policy. Sign in with an allowed account to continue."), this.name = "SignInPolicyViolationError";
        }
      }
      const P = ["com.todesktop.230313mzl4w4u92", "co.anysphere.cursor.dev"],
        A = ["HKLM\\SOFTWARE\\Policies\\Cursor\\Cursor", "HKLM\\SOFTWARE\\Policies\\Microsoft\\Cursor", "HKLM\\SOFTWARE\\Policies\\Cursor\\Cursor Dev"];
      function J(e) {
        return (e ?? "").split(",").map(e => e.trim()).filter(e => e.length > 0);
      }
      function R(e) {
        return [...new Set(J(e).map(Number).filter(e => Number.isSafeInteger(e) && e > 0))];
      }
      function B(e) {
        let t = e.trim().toLowerCase();
        if (t.startsWith("@") && (t = t.slice(1)), 0 !== t.length && !t.includes("@") && !/\s/.test(t)) return t;
      }
      function M(e) {
        return void 0 !== q(e);
      }
      function q(e) {
        const t = function (e) {
            return "boolean" == typeof e ? e : "number" == typeof e ? 1 === e : "string" == typeof e && ["1", "true", "yes", "on"].includes(e.trim().toLowerCase());
          }(e.SignInEnforcement),
          r = function (e) {
            return [...new Set(J(e).filter(e => /^\d+$/.test(e)).map(e => BigInt(e).toString()).filter(e => "0" !== e))];
          }(e.AllowedOrganizationIds),
          n = [...new Set([...R(e.AllowedTeamIds), ...R(e.AllowedTeamId)])],
          s = [...new Set(J(e.AllowedLoginEmails).map(e => e.toLowerCase()).filter(e => e.includes("@")))],
          o = [...new Set(J(e.AllowedLoginDomains).map(B).filter(e => void 0 !== e))];
        if (!t && 0 === r.length && 0 === n.length && 0 === s.length && 0 === o.length) return;
        const i = JSON.stringify({
          enforced: t,
          allowedOrganizationIds: r,
          allowedTeamIds: n.map(String),
          allowedLoginEmails: s,
          allowedLoginDomains: o
        });
        return `v1.${Buffer.from(i, "utf-8").toString("base64url")}`;
      }
      function O(e) {
        const t = ["SignInEnforcement", "AllowedOrganizationIds", "AllowedTeamIds", "AllowedTeamId", "AllowedLoginEmails", "AllowedLoginDomains"],
          r = {};
        let n = !1;
        for (const s of t) void 0 !== e[s] && (r[s] = e[s], n = !0);
        return n ? r : void 0;
      }
      async function D() {
        const e = process.env.CURSOR_MDM_SIGN_IN_POLICY_JSON;
        if (void 0 !== e && e.length > 0) try {
          return O(JSON.parse(e));
        } catch {
          return;
        }
        switch (process.platform) {
          case "darwin":
            return await async function () {
              const e = [];
              for (const t of P) e.push(I.join("/Library/Managed Preferences", k.userInfo().username, `${t}.plist`), I.join("/Library/Managed Preferences", `${t}.plist`));
              let t;
              for (const r of e) {
                try {
                  await S.promises.access(r);
                } catch {
                  continue;
                }
                try {
                  const {
                      stdout: e
                    } = await x("plutil", ["-convert", "json", "-o", "-", r]),
                    n = O(JSON.parse(e));
                  if (void 0 !== n) {
                    if (M(n)) return n;
                    t ??= n;
                  }
                } catch {}
              }
              return t;
            }();
          case "win32":
            return await async function () {
              let e;
              for (const t of A) {
                let r;
                try {
                  ({
                    stdout: r
                  } = await x("reg.exe", ["query", t]));
                } catch {
                  continue;
                }
                const n = {};
                for (const e of r.split(/\r?\n/)) {
                  const t = /^\s{4}(\S+)\s+(REG_\w+)\s+(.*)$/.exec(e);
                  if (null === t) continue;
                  const [, r, s, o] = t;
                  n[r] = "REG_DWORD" === s ? Number.parseInt(o.trim(), 16) : o.trim();
                }
                const s = O(n);
                if (void 0 !== s) {
                  if (M(s)) return s;
                  e ??= s;
                }
              }
              return e;
            }();
          case "linux":
            return await async function () {
              const e = I.join(k.homedir(), ".cursor", "policy.json");
              try {
                const t = await S.promises.readFile(e, "utf-8");
                return O(JSON.parse(t));
              } catch {
                return;
              }
            }();
          default:
            return;
        }
      }
      let N,
        U = 0;
      async function F() {
        const e = await async function () {
          const e = Date.now();
          if (e - U < 3e4) return N;
          try {
            const e = await D();
            N = void 0 === e ? void 0 : q(e);
          } catch {
            N = void 0;
          }
          return U = e, N;
        }();
        return void 0 === e ? {} : {
          [E]: e
        };
      }
      var $ = r(41692);
      const L = process.env.HTTPS_PROXY || process.env.https_proxy || void 0;
      let j;
      function G(e) {
        try {
          return function (e, t, r) {
            if (void 0 !== t && t.length > 0) return void 0 === r ? new e.ProxyAgent(t) : new e.ProxyAgent({
              uri: t,
              proxyTls: r,
              requestTls: r
            });
            return void 0 === r ? void 0 : new e.Agent({
              connect: r
            });
          }(e, L, function () {
            try {
              return function () {
                const e = $.getCACertificates;
                if (void 0 === e) return;
                const t = e("default"),
                  r = e("system");
                return 0 === r.length ? void 0 : {
                  ca: [...new Set([...t, ...r])]
                };
              }();
            } catch {
              return;
            }
          }());
        } catch {
          return;
        }
      }
      async function z(e, t) {
        j ??= r.e(613).then(r.t.bind(r, 77613, 19)).then(e => ({
          fetch: e.fetch,
          dispatcher: G(e)
        }));
        const {
          fetch: n,
          dispatcher: s
        } = await j;
        return n(e, void 0 !== s ? {
          ...t,
          dispatcher: s
        } : t);
      }
      function H(e) {
        return e.replace(/\/+$/, "");
      }
      function W(e) {
        return H(e ?? process.env.CURSOR_WEBSITE_URL ?? "https://cursor.com");
      }
      function K(e) {
        return H(e ?? process.env.CURSOR_API_BASE_URL ?? "https://api2.cursor.sh");
      }
      function V(e) {
        return e.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
      }
      function Y(e = "cli", t = W(), r = !1) {
        const n = V(y.randomBytes(32));
        var s;
        const o = V((s = n, y.createHash("sha256").update(s).digest())),
          i = y.randomUUID(),
          a = new URL("/loginDeepControl", t);
        return a.searchParams.set("challenge", o), a.searchParams.set("uuid", i), a.searchParams.set("mode", "login"), a.searchParams.set("redirectTarget", e), r && a.searchParams.set("supportsSelectedTeamLogin", "true"), {
          uuid: i,
          challenge: o,
          verifier: n,
          loginUrl: a.toString()
        };
      }
      class Z extends Error {
        constructor(e) {
          const t = process.env.HTTPS_PROXY || process.env.https_proxy,
            r = "Failed to reach the Cursor API. " + (t ? `Check that your proxy (${function (e) {
              try {
                const t = new URL(e);
                return t.username = "", t.password = "", t.toString();
              } catch {
                return "[proxy URL redacted]";
              }
            }(t)}) is reachable.` : "If you are behind a corporate proxy, set the HTTPS_PROXY environment variable.");
          super(r), this.name = "AuthNetworkError", this.cause = e;
        }
      }
      function Q(e) {
        return !0 === e?.aborted;
      }
      function X(e, t) {
        return new Promise(r => {
          if (!0 === t?.aborted) return void r();
          const n = () => {
              clearTimeout(s), r();
            },
            s = setTimeout(() => {
              t?.removeEventListener("abort", n), r();
            }, e);
          t?.addEventListener("abort", n, {
            once: !0
          });
        });
      }
      function ee(e) {
        if ("object" != typeof e || null === e) return "unknown";
        const t = e;
        return "string" == typeof t.code && /^[A-Z][A-Z0-9_]{0,63}$/.test(t.code) ? t.code.includes("TIMEOUT") || "ETIMEDOUT" === t.code ? "timeout" : t.code : void 0 !== t.cause ? ee(t.cause) : "other";
      }
      class te {
        constructor(e) {
          this.redirectTarget = e?.redirectTarget ?? "cli", this.supportsSelectedTeamLogin = e?.supportsSelectedTeamLogin ?? !1, this.apiUrl = K(e?.apiUrl), this.websiteUrl = W(e?.websiteUrl), this.onPollGiveUp = e?.onPollGiveUp, this.fetch = e?.fetch;
        }
        startLogin() {
          const e = Y(this.redirectTarget, this.websiteUrl, this.supportsSelectedTeamLogin);
          return {
            metadata: {
              uuid: e.uuid,
              verifier: e.verifier
            },
            loginUrl: e.loginUrl
          };
        }
        async waitForResult(e, t) {
          return async function ({
            uuid: e,
            verifier: t,
            apiBaseUrl: r = K(),
            signal: n,
            onGiveUp: s,
            fetch: o = z
          }) {
            const i = `${r}/auth/poll`,
              a = 1e3,
              c = 1e4,
              l = await F();
            let u,
              d,
              p = 0,
              m = 0;
            const h = Date.now(),
              f = t => {
                try {
                  s?.({
                    uuid: e,
                    elapsedMs: Math.max(0, Date.now() - h),
                    reason: t,
                    lastHttpStatus: u,
                    clientErrorClass: d,
                    consecutiveErrorCount: p,
                    pollAttemptCount: m
                  });
                } catch {}
                return null;
              };
            for (let r = 0; r < 150; r++) {
              if (Q(n)) return f("other");
              m++;
              try {
                const s = _({
                    "Content-Type": "application/json",
                    ...l
                  }),
                  m = await o(`${i}?uuid=${e}&verifier=${t}`, {
                    headers: s,
                    signal: n
                  });
                if (u = m.status, d = void 0, 403 === m.status) {
                  const e = await m.json().catch(() => {});
                  if (e?.error === C) throw new T();
                }
                if (404 === m.status) {
                  p = 0;
                  const e = Math.min(a * 1.2 ** r, c);
                  await X(e, n);
                  continue;
                }
                if (!m.ok) {
                  if (p++, p >= 3) return f("three_non_404");
                  const e = Math.min(a * 1.2 ** r, c);
                  await X(e, n);
                  continue;
                }
                p = 0;
                const h = await m.json();
                return "object" == typeof h && null !== h && "accessToken" in h && "refreshToken" in h ? h : f("bad_200");
              } catch (e) {
                if (e instanceof T) throw e;
                if (Q(n)) return f("other");
                if (u = void 0, d = ee(e), p++, p >= 3) return f("three_non_404");
                const t = Math.min(a * 1.2 ** r, c);
                await X(t, n);
              }
            }
            return f("other");
          }({
            uuid: e.uuid,
            verifier: e.verifier,
            apiBaseUrl: this.apiUrl,
            signal: t,
            onGiveUp: this.onPollGiveUp,
            fetch: this.fetch
          });
        }
        async loginWithApiKey(e, t) {
          return async function (e, t) {
            const r = K(t?.endpoint),
              n = await F(),
              s = t?.fetch ?? z;
            try {
              const t = _({
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${e}`,
                  ...n
                }),
                o = await s(`${r}/auth/exchange_user_api_key`, {
                  method: "POST",
                  headers: t,
                  body: JSON.stringify({})
                });
              if (403 === o.status) {
                const e = await o.json().catch(() => {});
                if (e?.error === C) throw new T();
                return null;
              }
              if (o.status >= 500) throw new Z(new Error(`exchange_user_api_key returned HTTP ${o.status}`));
              if (!o.ok) return null;
              const i = await o.json();
              return "object" == typeof i && null !== i && "accessToken" in i && "refreshToken" in i ? i : null;
            } catch (e) {
              if (e instanceof T || e instanceof Z) throw e;
              throw new Z(e);
            }
          }(e, {
            endpoint: t?.endpoint ?? this.apiUrl,
            fetch: t?.fetch ?? this.fetch
          });
        }
        async login(e, t) {
          const {
            metadata: r,
            loginUrl: n
          } = this.startLogin();
          return await e.openUrl(n), this.waitForResult(r, t);
        }
      }
      var re = r(5289),
        ne = r(17479),
        se = r(60666);
      class oe {
        constructor(e) {
          this.disposeFn = e;
        }
        dispose() {
          this.disposeFn();
        }
      }
      function ie(e) {
        try {
          const t = e.split(".")[1],
            r = Buffer.from(t, "base64"),
            n = JSON.parse(r.toString());
          if ("number" != typeof n.exp) return !0;
          const s = Math.floor(Date.now() / 1e3);
          return n.exp - s < 300;
        } catch {
          return !0;
        }
      }
      class ae {
        constructor(e) {
          this.options = e, this.authReadyWarned = !1, this.refreshEpoch = 0, this.applyingCredentialRefresh = !1, this.tokenListeners = new Set(), this.log = e.log ?? se.G, this.debugLog = e.log ?? se.G;
          const t = function (e) {
              if (e) return e;
              return process.env.CURSOR_API_ENDPOINT || "https://api2.cursor.sh";
            }(e.backendUrl),
            r = e.agentBackendUrl ?? t;
          this.creds = function (e, t) {
            return {
              backendUrl: e,
              repoBackendUrl: e,
              geoCppBackendUrl: e,
              cppConfigBackendUrl: e,
              cmdkBackendUrl: e,
              telemBackendUrl: e,
              originBackendUrl: e,
              bcProxyUrl: e,
              agentBackendUrlNonPrivacy: {
                default: t
              }
            };
          }(t, r);
          const n = this;
          this.options.credentialManager.onDidChangeAccessToken?.((function (e) {
            n.handleCredentialAccessTokenChanged(0 === arguments.length ? [] : [e]);
          }));
        }
        handleCredentialAccessTokenChanged(e) {
          this.applyingCredentialRefresh || (this.refreshEpoch += 1, 0 !== e.length ? (void 0 === e[0] && this.clearTransportAuthToken(), this.refreshToken()) : this.refreshAfterUnspecifiedCredentialChange(this.refreshEpoch));
        }
        async refreshAfterUnspecifiedCredentialChange(e) {
          let t;
          try {
            t = (await this.options.credentialManager.getAccessToken()) ?? void 0;
          } catch (t) {
            if (e !== this.refreshEpoch) return;
            return this.log.warn(`[agent-host] Unspecified credential peek failed; refreshing without clearing: ${(0, ne.g)(t)}`), void this.refreshToken();
          }
          e === this.refreshEpoch && (void 0 === t && this.clearTransportAuthToken(), this.refreshToken());
        }
        async initialize() {
          const e = this.refreshEpoch,
            t = await this.resolveAccessToken(e);
          e === this.refreshEpoch && (this.cachedToken = t), void 0 !== this.cachedToken || this.authReadyWarned || (this.authReadyWarned = !0, this.log.warn("[agent-host] Starting without an access token; requests may fail until auth is configured."));
        }
        getCreds() {
          return this.creds;
        }
        getAuthToken() {
          return this.cachedToken;
        }
        getPrivacyModeEnum() {
          return this.options.credentialManager.privacyMode ?? re.Y.UNSPECIFIED;
        }
        onDidChangeAuthToken(e) {
          return this.tokenListeners.add(e), new oe(() => {
            this.tokenListeners.delete(e);
          });
        }
        triggerTokenRefresh() {
          this.refreshToken();
        }
        checkFeatureGate(e) {
          return !0 === this.options.enabledFeatureGates?.has(e);
        }
        getDebugTimeoutPreventionMode() {
          return "never";
        }
        isDevelopment() {
          return !1;
        }
        metricsIncrement(e) {
          this.options.metricsIncrement?.(e);
        }
        async resolveAccessToken(e) {
          const t = this.creds.backendUrl,
            r = (await this.options.credentialManager.getAccessToken()) ?? null;
          return (await async function (e) {
            const {
                currentToken: t,
                ephemeralToken: r,
                isTokenExpiringSoon: n,
                refreshToken: s
              } = e,
              o = r ?? t;
            return o ? n(o) ? (await s()) ?? o : o : await s();
          }({
            currentToken: r,
            ephemeralToken: null,
            isTokenExpiringSoon: ie,
            refreshToken: async () => {
              const r = await this.options.credentialManager.getApiKey();
              if (!r) return null;
              const n = new te();
              let s;
              try {
                s = await n.loginWithApiKey(r, {
                  endpoint: t
                });
              } catch (e) {
                if (e instanceof Z) return this.log.warn(`[agent-host] Token refresh failed transiently; keeping current token: ${e.message}`), null;
                throw e;
              }
              if (!s?.accessToken || !s.refreshToken) return null;
              if (e !== this.refreshEpoch) return null;
              this.applyingCredentialRefresh = !0;
              try {
                await this.options.credentialManager.setAuthentication(s.accessToken, s.refreshToken, r);
              } finally {
                this.applyingCredentialRefresh = !1;
              }
              return s.accessToken;
            }
          })) ?? void 0;
        }
        clearTransportAuthToken() {
          if (void 0 !== this.cachedToken) {
            this.cachedToken = void 0;
            for (const e of this.tokenListeners) e(void 0);
          }
        }
        async refreshToken() {
          const e = this.refreshEpoch,
            t = this.cachedToken;
          let r;
          try {
            r = await this.resolveAccessToken(e);
          } catch (t) {
            if (e !== this.refreshEpoch) return;
            if (void 0 === this.cachedToken) try {
              const t = (await this.options.credentialManager.getAccessToken()) ?? void 0;
              if (e === this.refreshEpoch && void 0 !== t) {
                this.cachedToken = t;
                for (const e of this.tokenListeners) e(t);
              }
            } catch (e) {
              this.log.warn(`[agent-host] Token refresh recovery failed: ${(0, ne.g)(e)}`);
            }
            return void this.log.warn(`[agent-host] Token refresh failed; keeping ${void 0 === this.cachedToken ? "empty" : "current"} transport token: ${(0, ne.g)(t)}`);
          }
          if (e === this.refreshEpoch && r !== t) {
            this.cachedToken = r;
            for (const e of this.tokenListeners) e(r);
          }
        }
      }
      var ce = r(87339);
      async function le(e, t = {}) {
        if ("external" === e.kind) {
          const t = e.agentTransport;
          return {
            agentClient: new i.PW({
              run: (e, r, n) => t.run(e, r, n)
            }, e.agentBackendUrl),
            dispose: () => {}
          };
        }
        const r = await async function (e) {
            const t = {
                credentialManager: e.credentialManager,
                backendUrl: e.backendUrl,
                agentBackendUrl: e.agentBackendUrl,
                clientIdentity: e.clientIdentity,
                enabledFeatureGates: e.enabledFeatureGates
              },
              r = e.createNetworkHost?.(t) ?? (0, ce.Z)((n = t, new ae(n)), {
                clientIdentity: t.clientIdentity
              });
            var n;
            return await r.initialize(), r;
          }(e),
          n = void 0 !== t.createNetworkAgentClient ? await t.createNetworkAgentClient(r) : await async function (e, t = {}) {
            const r = e,
              n = t.createTransportHandler ?? (e => new c.Wk(e)),
              s = t.createContextClient ?? ((e, t) => (0, a.Zj)(e, t)),
              o = t.createConnectClient ?? m.UU,
              y = t.createAgentClient ?? ((e, t) => new i.PW(e, t)),
              w = t.loadBackgroundComposerService ?? (async () => u._),
              v = n(r),
              _ = v.isSetup.then(() => {});
            let b;
            var S, k;
            void 0 === r.getCursorAuthToken() && void 0 !== r.getCursorCreds() ? (S = v, k = _, b = {
              unary: async (e, t, r, n, s, o, i) => (await k, S.getTransport().unary(e, t, r, n, s, o, i)),
              stream: async (e, t, r, n, s, o, i) => (await k, S.getTransport().stream(e, t, r, n, s, o, i))
            }) : (await _, b = v.getTransport());
            const I = r.getCursorCreds()?.agentBackendUrlNonPrivacy.default ?? r.getCursorCreds()?.backendUrl ?? "",
              x = s(l.N, b),
              E = (0, f.u)({
                run: (e, t, r) => x.run(e, t, r)
              });
            let C;
            const T = y(void 0 === t.wrapAgentTransport ? E : t.wrapAgentTransport(E), I),
              P = {
                transport: b,
                isHttp2TransportFor: e => v.isHttp2TransportFor(e)
              },
              A = void 0 === t.wrapInferenceTransport ? P : t.wrapInferenceTransport(P),
              J = o(d.h, A.transport),
              R = (0, h.Z)(A.transport, o),
              B = new g.ZC(r, o(p.q, A.transport)),
              M = o(l.N, A.transport);
            return {
              client: T,
              transport: b,
              inferenceTransport: A.transport,
              managedInferenceClient: J,
              managedAgentToolsClient: R,
              managedAgentServiceClient: M,
              privateInferenceBackend: B,
              backgroundComposerClientProvider: () => (C ??= Promise.resolve().then(() => w()).then(e => o(e, b)).catch(e => {
                throw C = void 0, e;
              }), C),
              transportReady: _,
              dispose: () => {
                B.dispose(), v.dispose(), e.dispose?.();
              }
            };
          }(r, {
            wrapAgentTransport: e.wrapAgentTransport,
            wrapInferenceTransport: e.wrapInferenceTransport
          });
        return void 0 !== n.transport && void 0 !== e.onConnectTransportReady && e.onConnectTransportReady(n.transport), {
          agentClient: n.client,
          managedInferenceClient: n.managedInferenceClient,
          managedAgentToolsClient: n.managedAgentToolsClient,
          managedAgentServiceClient: n.managedAgentServiceClient,
          inferenceTransport: n.inferenceTransport,
          privateInferenceBackend: n.privateInferenceBackend,
          backgroundComposerClientProvider: n.backgroundComposerClientProvider,
          runtimeCapabilities: r,
          dispose: () => n.dispose()
        };
      }
      var ue = r(98106),
        de = r(16090);
      const pe = "InferenceService.RunInference is not enabled for this account";
      class me {
        constructor() {
          this.latched = !1, this.denials = 0, this.gateReadOff = !1;
        }
        recordDenial() {
          this.latched || (this.latched = !0, this.denials += 1, this.gateReadOff = !1);
        }
        observeGate(e) {
          return !!this.latched && (e ? this.gateReadOff && 1 === this.denials && (this.latched = !1) : this.gateReadOff = !0, this.latched);
        }
      }
      class he extends i.SK {
        constructor(e) {
          super("The local agent loop was turned off for this account during the turn", {
            cause: e,
            displayInfo: {
              title: "Local agent loop turned off",
              detail: "The local agent loop was turned off for your account while this turn was running. Resume to continue on the backend loop.",
              isRetryable: !0
            }
          });
        }
      }
      var fe = r(49296),
        ge = r(56151),
        ye = r(45904),
        we = r(81958);
      const ve = 524288,
        _e = 3e4,
        be = 1e3,
        Se = we.Ik({
          token: we.Yj().min(1),
          expiresAt: we.ai().finite(),
          retryAt: we.ai().finite(),
          failures: we.ai().int().min(0).max(10)
        }),
        ke = "~turn";
      class Ie {
        constructor(e) {
          this.options = e, this.disposed = !1, this.identityVersion = 0, this.flushAgain = !1;
        }
        start() {
          this.disposed || void 0 !== this.identitySubscription || (this.identitySubscription = this.options.backend.onDidChangeIdentity(() => {
            this.identityVersion++, this.cancelRequest?.(), this.schedule(0);
          }), this.schedule(0));
        }
        enqueue(e, t) {
          if (0 === t.usageUuid.length || 0 === t.invocationId.length) throw new Error("Private inference usage requires a complete identity");
          this.enqueueRecord(e, {
            kind: "invocation",
            value: t
          });
        }
        enqueueTurn(e, t) {
          if (0 === t.usageUuid.length) throw new Error("Private inference turn outcome requires a usage id");
          this.enqueueRecord(e, {
            kind: "turn",
            value: t
          });
        }
        enqueueRecord(e, t) {
          if (this.disposed) throw new Error("Private inference usage outbox is disposed");
          if (0 === e.authId.length || 0 === e.backendUrl.length) throw new Error("Private inference usage requires a complete identity");
          if (Pe(t) > ve) throw new Error("Private inference usage record exceeds batch size");
          const r = Ee(e, t),
            n = t.value.toJsonString();
          this.options.store.transaction(() => {
            const e = this.options.store.items.get(r);
            if (void 0 !== e && e !== n) throw new Error(`Conflicting private inference usage ${t.kind}`);
            void 0 === e && this.options.store.items.set(r, n);
          }), this.start(), this.schedule(0);
        }
        flush() {
          if (this.disposed) return Promise.resolve();
          if (void 0 !== this.inFlight) return this.inFlight;
          this.start(), this.cancelScheduled(), this.flushAgain = !1;
          let e = be;
          return this.inFlight = this.flushOnce().then(t => {
            e = t;
          }).finally(() => {
            this.inFlight = void 0, this.schedule(this.flushAgain ? 0 : e);
          }), this.inFlight;
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.identitySubscription?.dispose(), this.identitySubscription = void 0, this.cancelScheduled(), this.cancelRequest?.(), this.cancelRequest = void 0);
        }
        async flushOnce() {
          const [e, t] = (0, o.q6)().withTimeoutAndCancel(2e4);
          this.cancelRequest = t;
          const r = this.identityVersion;
          let n;
          try {
            const t = await Ae(e, () => this.options.backend.getIdentity());
            if (e.canceled) throw e.reason;
            if (void 0 === t || 0 === this.options.store.items.keys(xe("pending", t)).length) return _e;
            const r = this.claimLease(t);
            if ("waitMs" in r) return r.waitMs;
            n = r;
            const s = this.readBatch(t);
            if (e.canceled || Date.now() >= n.expiresAt) throw new Error("Private inference usage flush lease expired");
            const o = s.length > 0;
            if (o && (await Ae(e, () => this.options.backend.reportUsage(t, Te(s), e.signal))), e.canceled) throw e.reason;
            return this.settleLease(n, s), o && this.countFlush("sent"), o ? 0 : _e;
          } catch (e) {
            if (this.disposed) return _e;
            let t = be;
            if (void 0 !== n) try {
              t = this.settleLease(n);
            } catch (e) {
              this.options.onError(e);
            }
            return r !== this.identityVersion ? (this.countFlush("superseded"), 0) : (this.countFlush("failed", function (e) {
              if (e instanceof de.T) return ue.C[e.code] ?? "Unknown";
              if (e instanceof Error) return "" === e.name ? "Error" : e.name;
              return "Unknown";
            }(e)), this.options.onError(e), t);
          } finally {
            t(), this.cancelRequest = void 0;
          }
        }
        readCoordination(e) {
          return Se.optional().parse(this.options.store.items.get(e));
        }
        claimLease(e) {
          const t = xe("coordination", e);
          return this.options.store.transaction(() => {
            const e = this.readCoordination(t),
              r = Date.now(),
              n = Math.max(e?.expiresAt ?? 0, e?.retryAt ?? 0);
            if (n > r) return {
              waitMs: Math.min(_e, n - r)
            };
            const s = {
              token: (0, y.randomUUID)(),
              expiresAt: r + 6e4,
              retryAt: 0,
              failures: e?.failures ?? 0
            };
            return this.options.store.items.set(t, s), {
              key: t,
              token: s.token,
              expiresAt: s.expiresAt
            };
          });
        }
        readBatch(e) {
          const t = [];
          let r = 0;
          const n = this.options.store.items.keys(xe("pending", e)).slice(0, 50);
          for (const s of n) {
            const n = this.options.store.items.get(s);
            if (void 0 === n) continue;
            if ("string" != typeof n) throw new Error("Invalid private inference usage record");
            const o = Ce(s, n);
            if (Ee(e, o) !== s) throw new Error("Private inference usage record identity mismatch");
            const i = Pe(o);
            if (i > ve) throw new Error("Private inference usage record exceeds batch size");
            if (r + i > ve) break;
            r += i, t.push({
              key: s,
              json: n,
              record: o
            });
          }
          return t;
        }
        settleLease(e, t) {
          return this.options.store.transaction(() => {
            const r = this.readCoordination(e.key),
              n = Date.now();
            if (r?.token !== e.token || r.expiresAt <= n) return 0;
            if (void 0 !== t) {
              for (const e of t) {
                const t = this.options.store.items.get(e.key);
                if (void 0 !== t) {
                  if (t !== e.json) throw new Error("Private inference usage changed during upload");
                  this.options.store.items.delete(e.key);
                }
              }
              return this.options.store.items.delete(e.key), 0;
            }
            const s = Math.min(3e5, be * 2 ** r.failures);
            return this.options.store.items.set(e.key, {
              ...r,
              expiresAt: 0,
              retryAt: n + s,
              failures: Math.min(10, r.failures + 1)
            }), s;
          });
        }
        schedule(e) {
          if (this.disposed) return;
          if (void 0 !== this.inFlight) return void (this.flushAgain = !0);
          const t = Date.now() + e;
          if (void 0 !== this.scheduled && this.scheduled.at <= t) return;
          this.cancelScheduled();
          const [r, n] = (0, o.q6)().withTimeoutAndCancel(e),
            s = {
              at: t,
              cancel: n
            };
          this.scheduled = s, (0, o.uk)(r).then(() => {
            this.scheduled !== s || this.disposed || (this.scheduled = void 0, this.flush().catch(this.options.onError));
          });
        }
        cancelScheduled() {
          const e = this.scheduled;
          this.scheduled = void 0, e?.cancel();
        }
        countFlush(e, t) {
          try {
            this.options.metrics?.increment?.({
              stat: "agent_host.private_inference.usage_flush",
              value: 1,
              tags: void 0 === t ? {
                outcome: e
              } : {
                outcome: e,
                reason: t
              }
            });
          } catch (e) {
            this.options.onError(e);
          }
        }
      }
      function xe(e, t) {
        return `private-inference-usage/v1/${e}/${encodeURIComponent(t.authId)}/${encodeURIComponent(t.backendUrl)}/`;
      }
      function Ee(e, t) {
        const r = `${xe("pending", e)}${encodeURIComponent(t.value.usageUuid)}/`;
        return "invocation" === t.kind ? `${r}${encodeURIComponent(t.value.invocationId)}` : `${r}${ke}`;
      }
      function Ce(e, t) {
        return e.endsWith(`/${ke}`) ? {
          kind: "turn",
          value: ye.YN.fromJsonString(t, {
            ignoreUnknownFields: !0
          })
        } : {
          kind: "invocation",
          value: ye.u0.fromJsonString(t, {
            ignoreUnknownFields: !0
          })
        };
      }
      function Te(e) {
        const t = new ye.Ln();
        for (const {
          record: r
        } of e) "invocation" === r.kind ? t.invocations.push(r.value) : t.turns.push(r.value);
        return t;
      }
      function Pe(e) {
        return Te([{
          key: "",
          json: "",
          record: e
        }]).toBinary().byteLength;
      }
      function Ae(e, t) {
        return e.canceled ? Promise.reject(e.reason) : new Promise((r, n) => {
          const s = () => n(e.reason);
          e.signal.addEventListener("abort", s, {
            once: !0
          });
          try {
            t().then(r, n).finally(() => e.signal.removeEventListener("abort", s));
          } catch (t) {
            e.signal.removeEventListener("abort", s), n(t);
          }
        });
      }
      var Je = r(26184),
        Re = r(84304);
      function Be(e, t) {
        let r = e;
        return void 0 !== t.requestId && (r = r.with(Re.ku, t.requestId)), void 0 !== t.parentRequestId && (r = r.with(Re.UI, t.parentRequestId)), void 0 !== t.rootParentRequestId && (r = r.with(Re.OR, t.rootParentRequestId)), r;
      }
      const Me = (0, o.cF)(Symbol.for("@anysphere/agent-host/turnClientInstanceId"), void 0);
      var qe = r(34472);
      const Oe = [["IS_CLOUD_AGENT", "true"], ["EVERYSPHERE_DEV_IN_CLOUD", "1"]];
      var De = r(88608);
      class Ne extends Error {
        constructor() {
          super(...arguments), this.name = "LlmGatewayCredentialError";
        }
      }