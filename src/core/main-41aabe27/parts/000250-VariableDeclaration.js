var HSe,
  qSe,
  KSe,
  Z9,
  zSe,
  YSe,
  JSe,
  XSe,
  QSe,
  ZSe,
  eL,
  Act = g({
    "xaiIdentitySession.js"() {
      "use strict";

      p(), LSe(), g$(), Ge(), re(), j(), bct(), HSe = 5 * 6e4, qSe = 5e3, KSe = 3e4, Z9 = 3e4, zSe = 5 * 6e4, YSe = 15e3, JSe = 5 * 6e4, XSe = "A sign-on proxy on this network blocked Cursor from completing sign-in. Ask your IT team to let Cursor reach the sign-in service, then try again.", QSe = "A sign-on proxy on this network blocked Cursor from renewing your session, so it ended. Sign in again.", ZSe = class extends Y {
        constructor(e) {
          super(), this.options = e, this._onDidChangeState = this._register(new N()), this.onDidChangeState = this._onDidChangeState.event, this.state = {
            kind: "disabled"
          }, this.generation = 0, this.refreshFlight = this._register(new p$()), this.refreshTimer = this._register(new Ot()), this.refreshFailures = 0, this.storeWrites = Promise.resolve(), this.now = e.now ?? Date.now, this.setTimer = e.setTimer ?? ((t, n) => {
            const r = setTimeout(t, n);
            return ge(() => clearTimeout(r));
          }), this.startLoopback = e.startLoopback ?? Ect, this.loginTimeoutMs = e.loginTimeoutMs ?? HSe, this._register(ge(() => {
            this.generation++, this.pendingLogin?.controller.abort(new Error("disposed"));
          })), this.ready = this.restore();
        }
        async getState() {
          return await this.ready, this.state;
        }
        async reloadConfig() {
          await this.ready;
          const e = this.options.resolveConfig();
          if (e.kind !== "enabled") {
            this.abortPendingLogin(new Error("xAI sign-in was turned off")), await this.endSession(void 0, e.kind === "disabled" ? {
              kind: "disabled"
            } : e);
            return;
          }
          if (this.state.kind === "disabled" || this.state.kind === "unavailable") {
            await this.restore();
            return;
          }
          const t = this.session;
          if (!t) return;
          if (t.issuer !== e.config.issuer || t.clientId !== e.config.clientId) {
            await this.endSession(void 0, {
              kind: "signedOut"
            });
            return;
          }
          const n = this.generation,
            r = Qu(t.account.email, !0, e.config),
            s = r.ok ? await j9({
              accessToken: t.accessToken
            }, t.account, e.config, {
              nowUnixSeconds: this.nowSeconds()
            }) : r;
          n === this.generation && !s.ok && s.code !== "expired" && (this.options.logger.info(`[xaiIdentity] session ended by config change: ${s.code}`), await this.endSession(n, {
            kind: "signedOut",
            lastError: Q9(s, e.config)
          }));
        }
        login() {
          this.pendingLogin?.controller.abort(new Error("superseded by a new sign-in"));
          const e = new AbortController(),
            t = this.runLogin(e).finally(() => {
              this.pendingLogin?.controller === e && (this.pendingLogin = void 0);
            });
          return this.pendingLogin = {
            controller: e,
            promise: t
          }, t;
        }
        async cancelLogin() {
          this.pendingLogin?.controller.abort(new Error("cancelled"));
        }
        abortPendingLogin(e) {
          const t = this.pendingLogin;
          this.pendingLogin = void 0, t?.controller.abort(e);
        }
        async logout() {
          this.abortPendingLogin(new Error("signed out")), await this.ready;
          const e = this.options.resolveConfig(),
            t = this.session;
          await this.endSession(void 0, e.kind === "enabled" ? {
            kind: "signedOut"
          } : e.kind === "disabled" ? {
            kind: "disabled"
          } : e), t && e.kind === "enabled" && (await this.revoke(t, e.endpoints));
        }
        async getAccessToken() {
          if (await this.ready, !this.session) return;
          this.refreshFailures === 0 && this.now() >= this.session.expiresAtMs - Z9 && (await this.refresh());
          const e = this.session;
          return e && this.now() < e.expiresAtMs ? e.accessToken : void 0;
        }
        async refresh() {
          try {
            await this.refreshFlight.run(() => this.runRefresh());
          } catch (e) {
            if (!us(e)) throw e;
          }
        }
        async restore() {
          const e = this.options.resolveConfig();
          if (e.kind !== "enabled") {
            this.setState(e.kind === "disabled" ? {
              kind: "disabled"
            } : e);
            return;
          }
          const t = await this.readStore(),
            n = t === void 0 ? void 0 : Cct(t);
          if (!n || n.issuer !== e.config.issuer || n.clientId !== e.config.clientId) {
            t !== void 0 && (await this.writeStore(void 0)), this.setState({
              kind: "signedOut"
            });
            return;
          }
          const r = Qu(n.account.email, !0, e.config),
            s = r.ok ? await j9({
              accessToken: n.accessToken
            }, n.account, e.config, {
              nowUnixSeconds: this.nowSeconds()
            }) : r;
          if (s.ok) {
            this.activate({
              ...n,
              account: X9(s.identity)
            }, s.identity.expiresAtUnixSeconds * 1e3);
            return;
          }
          if (s.code === "expired" && n.refreshToken) {
            this.activate(n, this.now(), {
              refreshNow: !0
            });
            return;
          }
          this.options.logger.info(`[xaiIdentity] stored session discarded: ${s.code}`), await this.writeStore(void 0), this.setState({
            kind: "signedOut"
          });
        }
        async runLogin(e) {
          if (await this.ready, e.signal.aborted) return {
            ok: !1,
            error: {
              code: "cancelled",
              message: "Sign-in was cancelled."
            }
          };
          const t = this.options.resolveConfig();
          if (t.kind !== "enabled") return {
            ok: !1,
            error: t.kind === "disabled" ? {
              code: "disabled",
              message: "This sign-in option is not enabled on this device."
            } : {
              code: "unavailable",
              message: `Sign-in is misconfigured on this device: ${t.reason}`
            }
          };
          const {
              config: n,
              endpoints: r
            } = t,
            s = e.signal,
            i = this.setTimer(() => e.abort(new eL()), this.loginTimeoutMs);
          let a;
          this.setState({
            kind: "signingIn"
          });
          const o = l => ((!s.aborted || this.pendingLogin?.controller === e) && this.setState(this.session ? jSe(this.session) : {
            kind: "signedOut",
            lastError: l
          }), {
            ok: !1,
            error: l
          });
          try {
            a = await this.startLoopback();
            const l = qot(),
              d = Kot(),
              u = zot(),
              m = Yot({
                authorizationEndpoint: r.authorizationEndpoint,
                clientId: n.clientId,
                redirectUri: a.redirectUri,
                scopes: n.scopes,
                state: d,
                nonce: u,
                codeChallenge: l.challenge
              });
            if (s.aborted) throw s.reason;
            if (!(await this.options.openExternal(m))) return o({
              code: "unavailable",
              message: "Cursor could not open the browser to sign in."
            });
            for (;;) {
              const f = await a.nextCallback(s),
                v = Jot({
                  expectedState: d,
                  ...f.params
                });
              if (!v.ok && (v.code === "missing_state" || v.code === "state_mismatch")) {
                this.options.logger.warn(`[xaiIdentity] ignored loopback callback: ${v.code}`), f.respond({
                  message: "This sign-in link is not for the current attempt.",
                  hint: "Return to Cursor and try again."
                });
                continue;
              }
              if (!v.ok) return f.respond({
                message: "Sign-in did not complete.",
                hint: "Return to Cursor and try again."
              }), o({
                code: "callback_rejected",
                message: `Sign-in did not complete: ${v.message}`
              });
              const T = await tct(this.options.fetch, r.tokenEndpoint, {
                code: v.authorizationCode,
                redirectUri: a.redirectUri,
                clientId: n.clientId,
                codeVerifier: l.verifier
              }, {
                signal: s
              });
              if (!T.ok) {
                if (s.aborted) throw f.respond({
                  message: "This sign-in attempt has ended.",
                  hint: "Return to Cursor and sign in again."
                }), s.reason;
                return T.code === "blocked_by_proxy" ? (this.options.logger.warn(`[xaiIdentity] sign-in blocked: ${T.message}`), f.respond({
                  message: "A sign-on proxy blocked the sign-in.",
                  hint: "Return to Cursor for details."
                }), o({
                  code: "blocked_by_proxy",
                  message: XSe
                })) : (f.respond({
                  message: "Sign-in failed.",
                  hint: "Return to Cursor and try again."
                }), o({
                  code: T.code === "network_error" ? "network_error" : "token_error",
                  message: `Sign-in failed: ${T.message}`
                }));
              }
              const S = T.tokens,
                k = {
                  accessToken: S.accessToken,
                  ...(S.refreshToken ? {
                    refreshToken: S.refreshToken
                  } : {}),
                  clientId: n.clientId
                };
              if (S.idToken === void 0) return f.respond({
                message: "Sign-in failed.",
                hint: "Return to Cursor and try again."
              }), this.revoke(k, r), o({
                code: "session_rejected",
                message: "The sign-in service did not return an ID token, so Cursor cannot verify who signed in."
              });
              const y = await sct({
                accessToken: S.accessToken,
                idToken: S.idToken
              }, n, {
                nonce: u,
                nowUnixSeconds: this.nowSeconds()
              });
              if (!y.ok) {
                this.options.logger.info(`[xaiIdentity] sign-in rejected: ${y.code}`);
                const B = Q9(y, n);
                return f.respond({
                  message: "Cursor could not sign you in with this account.",
                  hint: B.message
                }), this.revoke(k, r), o(B);
              }
              if (s.aborted) throw f.respond({
                message: "This sign-in attempt has ended.",
                hint: "Return to Cursor and sign in again."
              }), this.revoke(k, r), s.reason;
              const b = X9(y.identity),
                I = this.session;
              return this.endSession(void 0, void 0), this.activate({
                v: 1,
                issuer: n.issuer,
                clientId: n.clientId,
                accessToken: S.accessToken,
                ...(S.refreshToken ? {
                  refreshToken: S.refreshToken
                } : {}),
                issuedAtMs: this.now(),
                account: b
              }, y.identity.expiresAtUnixSeconds * 1e3, {
                persist: !0
              }), I && this.revoke(I, r), f.respond({
                message: `Signed in to Cursor as ${b.email}.`,
                hint: "You can close this tab and return to Cursor."
              }), this.options.logger.info("[xaiIdentity] signed in"), {
                ok: !0,
                account: b
              };
            }
          } catch (l) {
            if (s.aborted) {
              const d = s.reason;
              return o(d instanceof eL ? {
                code: "timeout",
                message: "Sign-in timed out. Try again."
              } : {
                code: "cancelled",
                message: "Sign-in was cancelled."
              });
            }
            return this.options.logger.error(`[xaiIdentity] sign-in failed: ${l instanceof Error ? l.message : String(l)}`), o({
              code: "unavailable",
              message: "Sign-in failed unexpectedly. Try again."
            });
          } finally {
            i.dispose(), await a?.close();
          }
        }
        async runRefresh() {
          const e = this.session,
            t = this.options.resolveConfig();
          if (!e || t.kind !== "enabled") return;
          const n = this.generation;
          if (!e.refreshToken) {
            this.now() >= e.expiresAtMs ? await this.endSession(n, {
              kind: "signedOut",
              lastError: {
                code: "session_expired",
                message: "Your session expired. Sign in again."
              }
            }) : this.scheduleRefresh(e.expiresAtMs - this.now());
            return;
          }
          const r = new AbortController(),
            s = this.setTimer(() => r.abort(new Error("refresh timed out")), KSe);
          let i;
          try {
            i = await nct(this.options.fetch, t.endpoints.tokenEndpoint, {
              refreshToken: e.refreshToken,
              clientId: t.config.clientId
            }, {
              signal: r.signal
            });
          } finally {
            s.dispose();
          }
          if (n === this.generation) {
            if (!i.ok) {
              if (i.oauthError === "invalid_grant" || (i.httpStatus === 400 || i.httpStatus === 401) && i.oauthError !== void 0) {
                this.options.logger.info(`[xaiIdentity] refresh token rejected: ${i.oauthError ?? i.httpStatus}`), await this.endSession(n, {
                  kind: "signedOut",
                  lastError: {
                    code: "session_expired",
                    message: "Your session ended. Sign in again."
                  }
                });
                return;
              }
              const o = i.code === "blocked_by_proxy";
              if (o && this.now() >= e.expiresAtMs) {
                this.options.logger.warn(`[xaiIdentity] refresh blocked after the session expired; signing out: ${i.message}`), await this.endSession(n, {
                  kind: "signedOut",
                  lastError: {
                    code: "blocked_by_proxy",
                    message: QSe
                  }
                });
                return;
              }
              this.refreshFailures++;
              const l = Math.min(JSe, YSe * 2 ** (this.refreshFailures - 1)),
                d = o ? Math.min(l, e.expiresAtMs - this.now()) : l;
              this.options.logger.warn(`[xaiIdentity] refresh failed (${i.code}); retrying in ${Math.round(d / 1e3)}s`), this.scheduleRefresh(d);
              return;
            }
            await this.acceptRefreshed(e, i.tokens, t.config, t.endpoints, n);
          }
        }
        async acceptRefreshed(e, t, n, r, s) {
          const i = await j9({
            accessToken: t.accessToken,
            ...(t.idToken ? {
              idToken: t.idToken
            } : {})
          }, e.account, n, {
            nowUnixSeconds: this.nowSeconds()
          });
          if (s === this.generation) {
            if (!i.ok) {
              this.options.logger.info(`[xaiIdentity] refreshed session rejected: ${i.code}`), await this.endSession(s, {
                kind: "signedOut",
                lastError: Q9(i, n)
              });
              const a = t.refreshToken ?? e.refreshToken;
              this.revoke({
                accessToken: t.accessToken,
                ...(a ? {
                  refreshToken: a
                } : {}),
                clientId: n.clientId
              }, r);
              return;
            }
            this.refreshFailures = 0, this.activate({
              ...e,
              accessToken: t.accessToken,
              refreshToken: t.refreshToken ?? e.refreshToken,
              issuedAtMs: this.now(),
              account: X9(i.identity)
            }, i.identity.expiresAtUnixSeconds * 1e3, {
              persist: !0
            });
          }
        }
        activate(e, t, n = {}) {
          const {
            v: r,
            issuer: s,
            clientId: i,
            accessToken: a,
            refreshToken: o,
            issuedAtMs: l,
            account: d
          } = e;
          if (this.session = {
            v: r,
            issuer: s,
            clientId: i,
            accessToken: a,
            ...(o ? {
              refreshToken: o
            } : {}),
            issuedAtMs: l,
            account: d,
            expiresAtMs: t
          }, n.persist) {
            const m = {
              v: r,
              issuer: s,
              clientId: i,
              accessToken: a,
              ...(o ? {
                refreshToken: o
              } : {}),
              issuedAtMs: l,
              account: d
            };
            this.writeStore(JSON.stringify(m));
          }
          this.setState(jSe(this.session));
          const u = Math.max(0, t - l);
          this.scheduleRefresh(n.refreshNow ? 0 : Math.max(0, t - Rct(u) - this.now()));
        }
        async endSession(e, t) {
          if (e !== void 0 && e !== this.generation) return;
          this.generation++, this.refreshFlight.invalidate(), this.refreshTimer.clear(), this.refreshFailures = 0;
          const n = this.session !== void 0;
          this.session = void 0, n && (await this.writeStore(void 0)), t && this.setState(t);
        }
        async revoke(e, t) {
          const n = t.revocationEndpoint;
          if (!n) return;
          const r = new AbortController(),
            s = this.setTimer(() => r.abort(new Error("revocation timed out")), qSe);
          try {
            const i = [],
              a = async (o, l) => {
                const d = await act(this.options.fetch, n, {
                  token: o,
                  tokenTypeHint: l,
                  clientId: e.clientId
                }, {
                  signal: r.signal
                });
                this.options.logger.info(`[xaiIdentity] revoke ${l}: ${d.ok ? "ok" : d.message}`);
              };
            e.refreshToken && i.push(a(e.refreshToken, "refresh_token")), i.push(a(e.accessToken, "access_token")), await Promise.all(i);
          } finally {
            s.dispose();
          }
        }
        scheduleRefresh(e) {
          this.refreshTimer.value = this.setTimer(() => {
            this.refresh();
          }, e);
        }
        setState(e) {
          this.state = e, this._onDidChangeState.fire(e);
        }
        nowSeconds() {
          return Math.floor(this.now() / 1e3);
        }
        async readStore() {
          try {
            return await this.options.store.read();
          } catch (e) {
            this.options.logger.error(`[xaiIdentity] could not read the stored session: ${e instanceof Error ? e.message : String(e)}`);
            return;
          }
        }
        writeStore(e) {
          return this.storeWrites = this.storeWrites.then(async () => {
            try {
              await this.options.store.write(e);
            } catch (t) {
              this.options.logger.error(`[xaiIdentity] could not ${e === void 0 ? "clear" : "save"} the session: ${t instanceof Error ? t.message : String(t)}`);
            }
          }), this.storeWrites;
        }
      }, eL = class extends Error {
        constructor() {
          super("xAI sign-in timed out");
        }
      };
    }
  });
import { net as Mct, shell as Pct } from "electron";
var $f,
  eye,
  tye,
  AE,
  Nct = g({
    "xaiIdentityMainService.js"() {
      "use strict";

      p(), re(), j(), dd(), ze(), te(), Js(), ht(), zn(), wot(), lct(), Act(), $f = "cursorAuth/xaiIdentity/session", eye = (e, t) => new Promise((n, r) => {
        const {
          signal: s
        } = t;
        if (s?.aborted) {
          r(s.reason);
          return;
        }
        const i = Mct.request({
            method: t.method,
            url: e,
            redirect: t.redirect
          }),
          a = () => {
            i.abort(), r(s?.reason);
          };
        s?.addEventListener("abort", a, {
          once: !0
        });
        const o = () => s?.removeEventListener("abort", a);
        i.on("redirect", l => {
          o(), i.abort(), n({
            status: l,
            text: async () => ""
          });
        }), i.on("response", l => {
          const d = [];
          l.on("end", () => {
            o(), n({
              status: l.statusCode,
              text: async () => Buffer.concat(d).toString("utf8")
            });
          }), l.on("data", u => d.push(u)), l.on("error", u => {
            o(), r(u);
          });
        }), i.on("error", l => {
          o(), r(l);
        });
        for (const [l, d] of Object.entries(t.headers)) i.setHeader(l, d);
        i.end(t.body.toString());
      }), tye = class {
        constructor(e, t, n) {
          this.storage = e, this.encryption = t, this.logService = n;
        }
        async read() {
          if (!(await this.encryption.isEncryptionAvailable())) return this.memory;
          await this.storage.whenReady;
          const e = this.storage.get($f, -1);
          if (e !== void 0) try {
            return await this.encryption.decrypt(e);
          } catch {
            this.logService.warn("[xaiIdentity] stored session could not be decrypted; discarding it"), this.storage.remove($f, -1);
            return;
          }
        }
        async write(e) {
          const t = await this.encryption.isEncryptionAvailable();
          if (this.memory = t ? void 0 : e, await this.storage.whenReady, e === void 0 || !t) {
            this.storage.remove($f, -1);
            return;
          }
          this.storage.store($f, await this.encryption.encrypt(e), -1, 1);
        }
      }, AE = class extends Y {
        constructor(e, t, n, r, s, i) {
          super(), this.policyService = e, this.productService = t, this.environmentMainService = n, this._onDidChangeState = this._register(new N()), this.onDidChangeState = this._onDidChangeState.event;
          const a = new tye(r, s, i);
          this.session = this.policyService.updatePolicyDefinitions(fSe).then(() => {
            const o = this._register(new ZSe({
              resolveConfig: () => this.resolveConfig(),
              fetch: eye,
              openExternal: async l => {
                try {
                  return await Pct.openExternal(l), !0;
                } catch (d) {
                  return i.error(`[xaiIdentity] could not open the browser: ${d instanceof Error ? d.message : String(d)}`), !1;
                }
              },
              store: a,
              logger: i
            }));
            return this._register(o.onDidChangeState(l => this._onDidChangeState.fire(l))), this._register(this.policyService.onDidChange(l => {
              l.includes(CE) && o.reloadConfig();
            })), o;
          });
        }
        resolveConfig() {
          return cct({
            product: this.productService.xaiIdentity,
            enabledPolicy: this.policyService.getPolicyValue(CE),
            devClientId: oct(process.env, this.environmentMainService.isBuilt)
          });
        }
        async getState() {
          return (await this.session).getState();
        }
        async login() {
          return (await this.session).login();
        }
        async cancelLogin() {
          return (await this.session).cancelLogin();
        }
        async logout() {
          return (await this.session).logout();
        }
        async getAccessToken() {
          return (await this.session).getAccessToken();
        }
      }, AE = W([w(0, Da), w(1, Qe), w(2, je), w(3, vn), w(4, gc), w(5, Z)], AE);
    }
  }),
  tL,
  Dct = g({
    "browserSessionData.js"() {
      "use strict";

      p(), ne(), tL = Q("browserSessionDataMainService");
    }
  }),
  nye,
  rye,
  sye,
  Oct = g({
    "browserSessionDataMainService.js"() {
      "use strict";

      p(), $n(), fn(), BTe(), nye = ["backgroundFetch", "cache", "cookies", "downloads", "fileSystems", "indexedDB", "localStorage", "serviceWorkers", "webSQL"], rye = ["cachestorage", "shadercache"], sye = class {
        constructor(e, t) {
          this.sessionProvider = e, this.partitionsPath = t;
        }
        async clearAllPartitionsData() {
          let e;
          try {
            e = await ae.readdir(this.partitionsPath);
          } catch (n) {
            if (n.code !== "ENOENT") throw n;
            e = [];
          }
          let t;
          for (const n of bn(e.map(FTe))) try {
            await this.clearAllData(n);
          } catch (r) {
            t ??= r;
          }
          if (t) throw t;
        }
        async clearAllData(e) {
          const t = this.getSession(e),
            r = (await Promise.allSettled([t.clearData({
              dataTypes: nye,
              originMatchingMode: "origin-in-all-contexts"
            }), t.clearStorageData({
              storages: rye
            }), t.clearAuthCache()])).find(s => s.status === "rejected");
          if (r) throw r.reason;
        }
        async clearCache(e) {
          await this.getSession(e).clearData({
            dataTypes: ["cache"]
          });
        }
        async clearCookies(e) {
          const t = this.getSession(e);
          await t.clearData({
            dataTypes: ["cookies"],
            originMatchingMode: "origin-in-all-contexts"
          }), await t.clearAuthCache();
        }
        getSession(e) {
          if (!xTe(e)) throw new Error("Browser session partition must be a persisted browser partition");
          return this.sessionProvider.fromPartition(e);
        }
      };
    }
  }),
  iye,
  Zu,
  Lct = g({
    "extensionSignatureVerificationService.js"() {
      "use strict";

      p(), Ge(), ne(), te(), ht(), c1(), iye = Q("IExtensionSignatureVerificationService"), Zu = class {
        constructor(e, t) {
          this.logService = e, this.productService = t, this.configureRegistryUrl();
        }
        configureRegistryUrl() {
          if (process.env.OVSX_REGISTRY_URL) return;
          const e = this.productService.extensionsGallery?.serviceUrl;
          if (e) try {
            const t = new URL(e),
              n = t.host,
              r = Zu.SIGNING_REGISTRY_MAP[n];
            if (r) process.env.OVSX_REGISTRY_URL = r;else {
              const s = `${t.protocol}//${t.host}`;
              process.env.OVSX_REGISTRY_URL = s;
            }
          } catch (t) {
            this.logService.warn(`Failed to parse gallery URL ${e}: ${Ie(t)}`);
          }
        }
        getSignModule() {
          return this.moduleLoadingPromise || (this.moduleLoadingPromise = this.resolveSignModule()), this.moduleLoadingPromise;
        }
        async resolveSignModule() {
          return import("node-ovsx-sign");
        }
        mapErrorCode(e) {
          if (!e) return ws.UnknownError;
          switch (e) {
            case "PackageIsInvalidZip":
              return ws.PackageIsInvalidZip;
            case "SignatureArchiveIsInvalidZip":
              return ws.SignatureArchiveIsInvalidZip;
            case "SignatureIsMissing":
              return ws.SignatureIsMissing;
            case "SignatureManifestIsMissing":
              return ws.SignatureManifestIsMissing;
            case "SignatureManifestIsInvalid":
              return ws.SignatureManifestIsInvalid;
            case "ExtensionManifestIsInvalid":
              return ws.PackageIsUnreadable;
            case "SignatureIsInvalid":
            case "SignatureIsNotValid":
              return ws.SignatureIsInvalid;
            default:
              return Object.values(ws).includes(e) ? e : (this.logService.warn(`Unknown signature verification error code: ${e}`), ws.UnknownError);
          }
        }
        async verify(e, t, n, r, s) {
          let i;
          try {
            i = await this.getSignModule();
          } catch (d) {
            this.logService.error("Could not load node-ovsx-sign module", Ie(d));
            return;
          }
          const a = new Date().getTime();
          let o;
          try {
            await i.verify(n, r, this.logService.getLevel() === an.Trace), o = {
              code: ws.Success,
              didExecute: !0
            };
          } catch (d) {
            const u = d;
            o = {
              code: this.mapErrorCode(u.code),
              didExecute: u.didExecute ?? !1,
              output: u.output ?? u.message ?? Ie(d)
            };
          }
          const l = new Date().getTime() - a;
          return this.logService.info(`Extension signature verification result for ${e}: ${o.code}. Executed: ${o.didExecute}. Duration: ${l}ms.`), this.logService.trace(`Extension signature verification output for ${e}:
${o.output}`), {
            code: o.code
          };
        }
      }, Zu.SIGNING_REGISTRY_MAP = {
        "marketplace.cursorapi.com": "https://open-vsx.org",
        "open-vsx.org": "https://open-vsx.org"
      }, Zu = W([w(0, Z), w(1, Qe)], Zu);
    }
  });
function Uct(e) {
  const t = e?.samples;
  if (!Array.isArray(t)) return {
    sampleCount: 0,
    sampledBytes: 0
  };
  let n = 0;
  for (const r of t) {
    const s = r?.size;
    typeof s == "number" && (n += s);
  }
  return {
    sampleCount: t.length,
    sampledBytes: n
  };
}
var xct,
  Fct,
  Wct = g({
    "continuousProfilingService.js"() {
      "use strict";

      p(), ne(), xct = Q("continuousProfilingMainService"), Fct = Q("continuousProfilingService");
    }
  });
import as from "fs";
import { tmpdir as Bct } from "os";
import xo from "path";
import { createGzip as Gct } from "zlib";
import Vct from "electron";
function $ct(e, t, n, r, s = Ae.None) {
  if (s.isCancellationRequested) return Promise.reject(new ct());
  const i = new Te(),
    a = new Promise((o, l) => {
      i.add(Wn(() => l(new nL(t, r)), r)), i.add(s.onCancellationRequested(() => l(new ct())));
    });
  return Promise.race([e.debugger.sendCommand(t, n), a]).finally(() => i.dispose());
}