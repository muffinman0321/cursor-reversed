constructor(t) {
        this.loopbackRedirectUrl = e.tl, this._refreshInProgress = !1, this._refreshLockRenewInFlight = !1, this.oauthContext = t.oauthContext, this.appRoot = t.appRoot, this.executeCommand = t.executeCommand, this.mcpSharedOAuth = t.mcpSharedOAuth, this.storageScope = t.storageScope ?? "canonicalServerUrl", this.serverUrl = t.serverUrl, this.transportServerUrl = t.transportServerUrl ?? t.serverUrl, this.validateResourceURL = (0, s.SAT)(this.serverUrl), this.identifier = t.identifier, this.callbackOwner = t.callbackOwner ?? mm(), this.oauthAttemptId = t.oauthAttemptId, this.needsAuthCallback = t.needsAuthCallback, this.onTokensSaved = t.onTokensSaved, this.staticClientInformation = t.staticClientInformation, this.attemptClientInformation = t.attemptClientInformation, this.scopes = t.scopes, this.rawAuthConfig = t.rawAuthConfig, this.defaultRedirectUrl = t.redirectUrl ?? function (t) {
          const r = rm(t),
            [n] = (0, e.ny)(r);
          return n ?? `${r}://anysphere.cursor-mcp/oauth/callback`;
        }(this.appRoot), this.activeRedirectUrl = this.defaultRedirectUrl, this.createRedirectHandle = t.redirectUrl ? void 0 : t.createRedirectHandle, this.usesLoopbackRedirect = void 0 !== this.createRedirectHandle, this.armLoopbackOnRedirect = this.usesLoopbackRedirect && !0 === t.armLoopbackOnRedirect, this.hostedCallback = this.usesLoopbackRedirect && !0 === t.hostedCallback && void 0 === t.staticClientInformation, this.skipRetentionStateReconciliation = t.skipRetentionStateReconciliation ?? !1, Gh(this.identifier).info("MCP OAuth provider initialized", c({
          event: "mcp_oauth_provider_initialized",
          ...pm(this.serverUrl)
        }));
      }
      clearRefreshAttemptTracking() {
        this._refreshInProgress = !1, this._refreshTokenForAttempt = void 0;
      }
      get retentionKey() {
        return "serverIdentifier" === this.storageScope ? Sm({
          baseKey: nm.OAUTH_RETENTION,
          identifier: this.identifier
        }) : bm({
          baseKey: nm.OAUTH_RETENTION,
          identifier: this.identifier
        });
      }
      get sharedTokensKey() {
        return xm({
          baseKey: nm.TOKENS,
          serverUrl: this.serverUrl
        });
      }
      get sharedClientInformationKey() {
        return xm({
          baseKey: nm.CLIENT_INFORMATION,
          serverUrl: this.serverUrl
        });
      }
      get sharedUpdatedAtKey() {
        return xm({
          baseKey: nm.UPDATED_AT,
          serverUrl: this.serverUrl
        });
      }
      get legacyTokensKey() {
        return bm({
          baseKey: nm.TOKENS,
          identifier: this.identifier
        });
      }
      get identifierTokensKey() {
        return Sm({
          baseKey: nm.TOKENS,
          identifier: this.identifier
        });
      }
      get legacyClientInformationKey() {
        return bm({
          baseKey: nm.CLIENT_INFORMATION,
          identifier: this.identifier
        });
      }
      get identifierClientInformationKey() {
        return Sm({
          baseKey: nm.CLIENT_INFORMATION,
          identifier: this.identifier
        });
      }
      get tokensKey() {
        return "serverIdentifier" === this.storageScope ? this.identifierTokensKey : this.sharedTokensKey;
      }
      get tokensFallbackKey() {
        return "serverIdentifier" === this.storageScope ? this.sharedTokensKey : this.legacyTokensKey;
      }
      get clientInformationKey() {
        return "serverIdentifier" === this.storageScope ? this.identifierClientInformationKey : this.sharedClientInformationKey;
      }
      get clientInformationFallbackKey() {
        return "serverIdentifier" === this.storageScope ? this.sharedClientInformationKey : this.legacyClientInformationKey;
      }
      get updatedAtKey() {
        return "serverIdentifier" === this.storageScope ? Sm({
          baseKey: nm.UPDATED_AT,
          identifier: this.identifier
        }) : this.sharedUpdatedAtKey;
      }
      get tokensCanonicalMigrationCompleteKey() {
        return "serverIdentifier" === this.storageScope ? Sm({
          baseKey: "mcp_tokens_canonical_migration_complete",
          identifier: this.identifier
        }) : bm({
          baseKey: "mcp_tokens_canonical_migration_complete",
          identifier: this.identifier
        });
      }
      get clientInformationCanonicalMigrationCompleteKey() {
        return "serverIdentifier" === this.storageScope ? Sm({
          baseKey: "mcp_client_information_canonical_migration_complete",
          identifier: this.identifier
        }) : bm({
          baseKey: "mcp_client_information_canonical_migration_complete",
          identifier: this.identifier
        });
      }
      get tokensMigrationCompleteKey() {
        return "serverIdentifier" === this.storageScope ? this.tokensCanonicalMigrationCompleteKey : void 0;
      }
      get clientInformationMigrationCompleteKey() {
        return "serverIdentifier" === this.storageScope ? this.clientInformationCanonicalMigrationCompleteKey : void 0;
      }
      get codeVerifierKey() {
        return "serverIdentifier" === this.storageScope ? Sm({
          baseKey: nm.CODE_VERIFIER,
          identifier: this.identifier
        }) : bm({
          baseKey: nm.CODE_VERIFIER,
          identifier: this.identifier
        });
      }
      get serverUrlKey() {
        return "serverIdentifier" === this.storageScope ? Sm({
          baseKey: nm.SERVER_URL,
          identifier: this.identifier
        }) : bm({
          baseKey: nm.SERVER_URL,
          identifier: this.identifier
        });
      }
      getOrCreateOAuthAttemptId() {
        return this.oauthAttemptId || (this.oauthAttemptId = (0, bn.randomUUID)()), this.oauthAttemptId;
      }
      async getCurrentClientInformationForAttempt() {
        if (this.staticClientInformation) {
          try {
            const e = await this.getSecretWithFallback({
              primaryKey: this.clientInformationKey,
              fallbackKey: this.clientInformationFallbackKey,
              migrationCompleteKey: this.clientInformationMigrationCompleteKey
            });
            if (e) {
              const t = await eh.parseAsync(JSON.parse(e));
              if (t.client_id === this.staticClientInformation.client_id) return t;
            }
          } catch (e) {
            Gh(this.identifier).warn(`Failed to read stored client information for OAuth attempt: ${e instanceof Error ? e.message : String(e)}`);
          }
          return {
            ...this.staticClientInformation,
            redirect_uris: this.canonicalAuthRedirectUrls
          };
        }
        try {
          return await this.getStoredClientInformationLocally();
        } catch (e) {
          return void Gh(this.identifier).warn(`Failed to read client information for OAuth attempt: ${e instanceof Error ? e.message : String(e)}`);
        }
      }
      async updateOAuthAttemptState(e) {
        try {
          await Jm(this.oauthContext);
        } catch (e) {
          Gh(this.identifier).warn(`Failed to sweep stale OAuth attempts before updating active OAuth state: ${e instanceof Error ? e.message : String(e)}`);
        }
        const t = this.getOrCreateOAuthAttemptId(),
          r = await Rm(this.oauthContext, t),
          n = e.clientInformation ?? r?.clientInformation;
        if (e.clientInformation) {
          const r = Tm(t);
          if (e.clientInformation.client_secret) {
            (await this.oauthContext.secrets.get(r)) !== e.clientInformation.client_secret && (await this.oauthContext.secrets.store(r, e.clientInformation.client_secret));
          } else {
            void 0 !== (await this.oauthContext.secrets.get(r)) && (await this.oauthContext.secrets.delete(r));
          }
        }
        const s = {
            attemptId: t,
            identifier: this.identifier,
            owner: this.callbackOwner,
            createdAtMs: r?.createdAtMs ?? Date.now(),
            serverUrl: e.serverUrl ?? r?.serverUrl,
            transportServerUrl: e.transportServerUrl ?? r?.transportServerUrl,
            codeVerifier: e.codeVerifier ?? r?.codeVerifier,
            clientInformation: n,
            authorizationServerUrl: e.authorizationServerUrl ?? r?.authorizationServerUrl
          },
          o = {
            ...s,
            clientInformation: Am(n)
          };
        if (r) {
          const e = {
            ...r,
            clientInformation: Am(r.clientInformation)
          };
          if (JSON.stringify(e) === JSON.stringify(o)) return Im.set(t, s), s;
        }
        const i = await this.oauthContext.oauthAttempts.readAttempt(t);
        if (void 0 !== i) {
          const e = Pm(i);
          if (e) {
            const r = {
              ...e,
              clientInformation: Am(e.clientInformation)
            };
            if (JSON.stringify(r) === JSON.stringify(o)) return Im.set(t, s), s;
          }
        }
        return await this.oauthContext.oauthAttempts.writeAttempt(t, o), Im.set(t, s), s;
      }
      async clearOAuthAttemptState(e) {
        if (e) return Im.delete(e), await this.oauthContext.oauthAttempts.deleteAttempt(e), void (this.oauthAttemptId === e && (this.oauthAttemptId = void 0));
        const t = await async function (e) {
          const t = new Map();
          for (const e of Im.values()) t.set(e.attemptId, e);
          const r = await e.oauthAttempts.listAttempts();
          for (const e of r) {
            const r = Pm(e);
            r && (t.has(r.attemptId) || t.set(r.attemptId, r));
          }
          return Array.from(t.values());
        }(this.oauthContext);
        for (const e of t) e.identifier === this.identifier && e.owner.workspaceId === this.callbackOwner.workspaceId && (Im.delete(e.attemptId), await this.oauthContext.oauthAttempts.deleteAttempt(e.attemptId));
        this.oauthAttemptId = void 0;
      }
      async canUseIdentifierScopedSecret() {
        if ("serverIdentifier" !== this.storageScope) return !0;
        const e = this.oauthContext.globalState.get(this.serverUrlKey);
        if (!e) return Gh(this.identifier).warn("Refusing identifier-scoped OAuth reuse without a stored server URL", {
          ...pm(this.serverUrl)
        }), !1;
        try {
          if ((0, s.Yl9)(e) === (0, s.Yl9)(this.serverUrl)) return !0;
        } catch (e) {
          return Gh(this.identifier).warn(`Refusing identifier-scoped OAuth reuse because URL normalization failed: ${e instanceof Error ? e.message : String(e)}`), !1;
        }
        return Gh(this.identifier).warn("Refusing identifier-scoped OAuth reuse for mismatched server URL", {
          stored: pm(e),
          current: pm(this.serverUrl)
        }), !1;
      }
      async getSecretWithFallback({
        primaryKey: e,
        fallbackKey: t,
        migrationCompleteKey: r
      }) {
        const n = await this.oauthContext.secrets.get(e);
        if (n) {
          if (!(await this.canUseIdentifierScopedSecret())) return;
          return n;
        }
        if (r && this.oauthContext.globalState.get(r)) return;
        const s = this.oauthContext.secrets.getFallback ? await this.oauthContext.secrets.getFallback(t) : await this.oauthContext.secrets.get(t);
        return s && ("canonicalServerUrl" !== this.storageScope || (await this.canReuseLegacyIdentifierState())) ? (await this.oauthContext.secrets.store(e, s), await this.rememberServerUrl(), r && (await this.oauthContext.globalState.update(r, !0)), s) : void 0;
      }
      async canReuseLegacyIdentifierState() {
        const e = this.oauthContext.globalState.get(this.serverUrlKey);
        if (!e) return Gh(this.identifier).info("Refusing legacy identifier-scoped OAuth reuse without a stored server URL", {
          ...pm(this.serverUrl)
        }), !1;
        try {
          const t = (0, s.Yl9)(this.serverUrl);
          if ((0, s.Yl9)(e) !== t) return Gh(this.identifier).warn("Refusing legacy identifier-scoped OAuth reuse for mismatched server URL", {
            stored: pm(e),
            current: pm(this.serverUrl)
          }), !1;
        } catch (e) {
          return Gh(this.identifier).warn(`Refusing legacy identifier-scoped OAuth reuse because URL normalization failed: ${e instanceof Error ? e.message : String(e)}`), !1;
        }
        return !0;
      }
      async storeSecretWithFallback({
        primaryKey: e,
        fallbackKey: t,
        value: r,
        migrationCompleteKey: n
      }) {
        if ((await this.oauthContext.secrets.get(e)) !== r && (await this.oauthContext.secrets.store(e, r)), n && (await this.oauthContext.globalState.update(n, !0)), "canonicalServerUrl" === this.storageScope) {
          (await this.oauthContext.secrets.get(t)) !== r && (await this.oauthContext.secrets.store(t, r));
        }
      }
      async deleteSecretWithFallback({
        primaryKey: e,
        fallbackKey: t,
        migrationCompleteKey: r,
        clearReason: n = "ext_host_delete_secret",
        emitCredentialsClearedLog: o = !0
      }) {
        await this.oauthContext.secrets.delete(e), r && (await this.oauthContext.globalState.update(r, !0)), "canonicalServerUrl" === this.storageScope && (await this.deleteFallbackSecret(t)), o && (0, s.$yO)({
          identifier: this.identifier,
          reason: n,
          clearScope: (0, s.qYO)(e),
          storageKey: e,
          commandsVersion: "v2",
          mcpOAuthOwner: "ext_host"
        });
      }
      async deleteFallbackSecret(e) {
        this.oauthContext.secrets.deleteFallback ? await this.oauthContext.secrets.deleteFallback(e) : await this.oauthContext.secrets.delete(e);
      }
      async setLocalUpdatedAtMs(e) {
        this.oauthContext.globalState.get(this.updatedAtKey) !== e && (await this.oauthContext.globalState.update(this.updatedAtKey, e));
      }
      async rememberServerUrl() {
        this.oauthContext.globalState.get(this.serverUrlKey) !== this.serverUrl && (await this.oauthContext.globalState.update(this.serverUrlKey, this.serverUrl));
      }
      async clearIdentifierScopedOAuthState(e) {
        await this.clearIdentifierScopedOAuthStateInternal({
          clearRetentionState: !0,
          clearReason: "ext_host_clear_identifier_scoped",
          emitClearLog: e?.emitClearLog ?? !0
        });
      }
      async clearIdentifierScopedState() {
        Gh(this.identifier).info("Clearing identifier-scoped OAuth data"), "serverIdentifier" === this.storageScope && (this.clearRefreshAttemptTracking(), await this._releaseRegistrationLeaseIfHeld("clear_identifier_scoped"), await this._releaseRefreshLeaseIfHeld("clear_identifier_scoped"), await this.setLocalUpdatedAtMs(void 0)), await this.clearIdentifierScopedOAuthState();
      }
      async clearIdentifierScopedOAuthStatePreservingRetention(e) {
        await this.clearIdentifierScopedOAuthStateInternal({
          clearRetentionState: !1,
          clearReason: e
        });
      }
      async clearIdentifierScopedOAuthStateInternal(e) {
        await this.clearOAuthAttemptState();
        const t = "serverIdentifier" === this.storageScope ? [this.identifierClientInformationKey, this.identifierTokensKey] : [],
          r = [this.legacyClientInformationKey, this.legacyTokensKey];
        for (const e of new Set(r)) await this.deleteFallbackSecret(e);
        for (const e of new Set(t)) await this.oauthContext.secrets.delete(e);
        "serverIdentifier" === this.storageScope && (await this.oauthContext.globalState.update(this.clientInformationCanonicalMigrationCompleteKey, !0), await this.oauthContext.globalState.update(this.tokensCanonicalMigrationCompleteKey, !0)), await Zh(this.oauthContext.globalState, "serverIdentifier" === this.storageScope ? [this.codeVerifierKey] : [this.codeVerifierKey, this.serverUrlKey]), e.clearRetentionState && (await this.clearRetentionState()), !1 !== e.emitClearLog && (0, s.$yO)({
          identifier: this.identifier,
          reason: e.clearReason,
          clearScope: "all",
          commandsVersion: "v2",
          mcpOAuthOwner: "ext_host"
        });
      }
      async clearAllLocalStateForCurrentServerUrl(e) {
        const t = (0, s.Yl9)(this.serverUrl),
          r = /^\[(.+?)\] mcp_server_url$/;
        for (const n of this.oauthContext.globalState.keys()) {
          const o = n.match(r);
          if (!o) continue;
          const i = o[1];
          if (!i) continue;
          const a = km(i),
            c = Em(i) ? (e, t) => Sm({
              baseKey: e,
              identifier: t
            }) : (e, t) => bm({
              baseKey: e,
              identifier: t
            }),
            u = this.oauthContext.globalState.get(n);
          if (!u || (0, s.Yl9)(u) !== t) continue;
          const l = c(nm.CLIENT_INFORMATION, a),
            d = c(nm.TOKENS, a);
          await this.oauthContext.secrets.delete(l), await this.oauthContext.secrets.delete(d), await Zh(this.oauthContext.globalState, [c(nm.CODE_VERIFIER, a), c(nm.SERVER_URL, a), c(nm.OAUTH_RETENTION, a)]), a !== e?.skipClearLogForIdentifier && (0, s.$yO)({
            identifier: a,
            reason: "ext_host_clear_all_local_state",
            clearScope: "all",
            commandsVersion: "v2",
            mcpOAuthOwner: "ext_host"
          });
        }
      }
      async getStoredTokensLocally() {
        const e = await this.getSecretWithFallback({
          primaryKey: this.tokensKey,
          fallbackKey: this.tokensFallbackKey,
          migrationCompleteKey: this.tokensMigrationCompleteKey
        });
        if (e) return await Gf.parseAsync(JSON.parse(e));
      }
      async hasStoredTokensLocally() {
        const e = await this.getStoredTokensLocally();
        return Boolean(e?.access_token || e?.refresh_token);
      }
      async getStoredClientInformationLocally() {
        const e = await this.getSecretWithFallback({
          primaryKey: this.clientInformationKey,
          fallbackKey: this.clientInformationFallbackKey,
          migrationCompleteKey: this.clientInformationMigrationCompleteKey
        });
        if (e) return await eh.parseAsync(JSON.parse(e));
      }
      async getRetentionState() {
        const e = this.oauthContext.globalState.get(this.retentionKey);
        if (!e) return;
        const t = um.safeParse(e);
        return t.success ? t.data : (Gh(this.identifier).warn("Invalid OAuth retention state found; clearing it"), void (await Zh(this.oauthContext.globalState, [this.retentionKey])));
      }
      async clearRetentionState() {
        await Zh(this.oauthContext.globalState, [this.retentionKey]);
      }
      getCurrentRetentionFingerprint(e, t) {
        const r = fm(this.serverUrl);
        return {
          clearedAtMs: Date.now(),
          expiresAtMs: Date.now(),
          normalizedServerUrl: r?.normalizedServerUrl,
          serverOrigin: r?.serverOrigin,
          clientId: e,
          authHash: t
        };
      }
      isRetentionStateCompatible(e, t, r) {
        const n = this.getCurrentRetentionFingerprint(t, r);
        return e.normalizedServerUrl === n.normalizedServerUrl && e.clientId === n.clientId && e.authHash === n.authHash;
      }
      async reconcileRetentionState() {
        const e = await this.getRetentionState();
        if (!e) return !0;
        if (Date.now() > e.expiresAtMs) return !0 === e.expiredTombstone ? Gh(this.identifier).debug("Expired OAuth retention tombstone still active; blocking shared OAuth reuse", {
          expiresAtMs: e.expiresAtMs
        }) : (Gh(this.identifier).info("OAuth retention expired; clearing stored OAuth data and preserving tombstone", {
          expiresAtMs: e.expiresAtMs
        }), await this.oauthContext.globalState.update(this.retentionKey, {
          ...e,
          expiredTombstone: !0
        })), await this.clearIdentifierScopedOAuthStatePreservingRetention("retention_expired"), !1;
        const t = this.staticClientInformation?.client_id,
          r = function (e) {
            if (!e) return;
            const t = JSON.stringify(Object.keys(e).sort().reduce((t, r) => (t[r] = e[r], t), {}));
            let r = 0;
            for (let e = 0; e < t.length; e++) r = (r << 5) - r + t.charCodeAt(e) | 0;
            return r.toString(36);
          }(this.rawAuthConfig);
        return this.isRetentionStateCompatible(e, t, r) ? (Gh(this.identifier).info("Reusing retained OAuth state after temporary MCP removal", {
          expiresAtMs: e.expiresAtMs,
          serverOrigin: e.serverOrigin
        }), await this.clearRetentionState(), !0) : (Gh(this.identifier).info("OAuth retention fingerprint mismatch; clearing stored OAuth data", {
          retainedServerUrl: e.normalizedServerUrl,
          retainedClientIdPresent: Boolean(e.clientId),
          currentClientIdPresent: Boolean(t)
        }), await this.clearIdentifierScopedOAuthStatePreservingRetention("retention_incompatible"), !1);
      }
      async ensureLoopbackRedirectUrl() {
        this.loopbackRedirectUrlPromise ??= am(this.oauthContext).then(e => (0, s.Q2T)({
          serverUrl: this.serverUrl,
          ipv4Hosts: e
        })).then(e => {
          this.loopbackRedirectUrl = e;
        }), await this.loopbackRedirectUrlPromise;
      }
      get redirectUrl() {
        if (this.hostedCallback) return e.qN;
        if (this.usesLoopbackRedirect && !this.redirectHandle) return this.loopbackRedirectUrl;
        const t = this.activeRedirectUrl;
        return Gh(this.identifier).info("Using redirect URL", {
          url: t
        }), t;
      }
      get canonicalAuthRedirectUrls() {
        return (0, e.RJ)();
      }
      get requestedRedirectUris() {
        const e = this.canonicalAuthRedirectUrls,
          t = this.redirectUrl;
        return e.includes(t) ? e : [...e, t];
      }
      async prepareForClientRegistration() {
        this.usesLoopbackRedirect && (await this.ensureLoopbackRedirectUrl());
      }
      get clientMetadata() {
        return {
          redirect_uris: this.canonicalAuthRedirectUrls,
          token_endpoint_auth_method: "none",
          grant_types: ["authorization_code", "refresh_token"],
          response_types: ["code"],
          client_name: "Cursor",
          logo_uri: e.G$
        };
      }
      async prepareRedirectUrl() {
        if (this.createRedirectHandle && !this.redirectHandle) {
          if (!this.redirectHandlePromise) {
            let e;
            this.redirectHandlePromise = this.createRedirectHandle(() => {
              this.redirectHandle === e && (this.redirectHandle = void 0, this.activeRedirectUrl = this.defaultRedirectUrl);
            }).then(async t => {
              if (!t) return;
              e = t, this.redirectHandle = t, this.activeRedirectUrl = t.redirectUrl;
              const r = await (0, s.Q2T)({
                serverUrl: this.serverUrl,
                redirectUrl: t.redirectUrl,
                ipv4Hosts: await am(this.oauthContext)
              });
              this.redirectHandle === t && (this.activeRedirectUrl = r);
            }).finally(() => {
              this.redirectHandlePromise = void 0;
            });
          }
          await this.redirectHandlePromise;
        }
      }
      cancelAuthorizationFlow() {
        Gh(this.identifier).info("Cancelling MCP OAuth authorization flow", c({
          event: "mcp_oauth_authorization_cancelled",
          ...pm(this.serverUrl)
        })), this.disposeRedirectHandle();
      }
      disposeRedirectHandle() {
        const e = this.redirectHandle;
        var t, r;
        e && (this.redirectHandle = void 0, this.activeRedirectUrl = this.defaultRedirectUrl, e.dispose(), t = this.identifier, r = this, Um.get(t) === r && Um.delete(t));
      }
      state() {
        const t = this.getOrCreateOAuthAttemptId(),
          r = gm(this.identifier, this.callbackOwner, t, {
            surface: "exthost"
          });
        return this.hostedCallback ? (0, e.kG)(r, "gd") : r;
      }
      async clientInformation() {
        if (!this.skipRetentionStateReconciliation && !(await this.reconcileRetentionState())) return;
        if (this.attemptClientInformation) return Gh(this.identifier).info("Using attempt-scoped OAuth client information for callback flow", {
          ...Qh(this.attemptClientInformation)
        }), this.latestAuthorizationClientInformation = this.attemptClientInformation, this.attemptClientInformation;
        if (this.staticClientInformation) {
          const e = await this.getSecretWithFallback({
            primaryKey: this.clientInformationKey,
            fallbackKey: this.clientInformationFallbackKey,
            migrationCompleteKey: this.clientInformationMigrationCompleteKey
          });
          if (e) try {
            const t = await eh.parseAsync(JSON.parse(e)),
              r = t;
            if (t.client_id === this.staticClientInformation.client_id) return Gh(this.identifier).info("Using enriched static OAuth client information from storage", {
              ...Qh(r)
            }), this.latestAuthorizationClientInformation = r, t;
          } catch (e) {
            Gh(this.identifier).error("Failed to parse stored client information", e instanceof Error ? e : void 0), await this.deleteSecretWithFallback({
              primaryKey: this.clientInformationKey,
              fallbackKey: this.clientInformationFallbackKey,
              migrationCompleteKey: this.clientInformationMigrationCompleteKey,
              clearReason: "client_info_parse_error"
            }), await tm(this.identifier, "client_info_parse_error", this.executeCommand);
          }
          const t = {
            ...this.staticClientInformation,
            redirect_uris: this.canonicalAuthRedirectUrls
          };
          return Gh(this.identifier).info("Using static OAuth client information with redirect_uris", {
            ...Qh(this.staticClientInformation)
          }), this.latestAuthorizationClientInformation = t, t;
        }
        const e = await this.getSecretWithFallback({
          primaryKey: this.clientInformationKey,
          fallbackKey: this.clientInformationFallbackKey,
          migrationCompleteKey: this.clientInformationMigrationCompleteKey
        });
        if (!e) {
          const e = await this._acquireRegistrationLockOrWait();
          return e ? (this.latestAuthorizationClientInformation = e, e) : void Gh(this.identifier).info("No stored client information found");
        }
        try {
          const t = JSON.parse(e),
            r = await eh.parseAsync(t),
            n = await hm.parseAsync(t),
            s = {
              ...r,
              redirect_uris: n.redirect_uris
            },
            o = s.redirect_uris;
          return o && this.usesLoopbackRedirect && (await this.ensureLoopbackRedirectUrl()), o && !o.includes(this.redirectUrl) ? (Gh(this.identifier).warn("Stored OAuth client information redirect_uri mismatch – clearing and re-registering", c({
            event: "mcp_oauth_client_info_redirect_mismatch",
            ...Qh(s),
            storedRedirectUris: o.join(","),
            expectedRedirectUrl: this.redirectUrl,
            ...pm(this.serverUrl)
          })), await this.deleteSecretWithFallback({
            primaryKey: this.clientInformationKey,
            fallbackKey: this.clientInformationFallbackKey,
            migrationCompleteKey: this.clientInformationMigrationCompleteKey,
            clearReason: "client_info_redirect_mismatch"
          }), await tm(this.identifier, "client_info_redirect_mismatch", this.executeCommand), void (this.latestAuthorizationClientInformation = void 0)) : (Gh(this.identifier).info("Returning stored OAuth client_id", c({
            event: "mcp_oauth_client_info_returned",
            ...Qh(s),
            ...pm(this.serverUrl)
          })), this.latestAuthorizationClientInformation = s, s);
        } catch (e) {
          return Gh(this.identifier).error("Failed to parse client information from secrets", e instanceof Error ? e : void 0), await this.deleteSecretWithFallback({
            primaryKey: this.clientInformationKey,
            fallbackKey: this.clientInformationFallbackKey,
            migrationCompleteKey: this.clientInformationMigrationCompleteKey,
            clearReason: "client_info_parse_error"
          }), await tm(this.identifier, "client_info_parse_error", this.executeCommand), void (this.latestAuthorizationClientInformation = void 0);
        }
      }
      async saveClientInformation(t) {
        const r = function (t, r) {
          const n = r.redirect_uris;
          return {
            ...r,
            redirect_uris: (0, e.Hj)({
              echoed: n,
              requested: t
            })
          };
        }(this.requestedRedirectUris, t);
        if (await this.clearRetentionState(), this.latestAuthorizationClientInformation = r, this.staticClientInformation) {
          const e = this.staticClientInformation.client_id,
            t = r.client_id;
          if (e && t && e === t) {
            Gh(this.identifier).info("Persisting static OAuth client information for callback flow");
            const e = JSON.stringify(r);
            await this.storeSecretWithFallback({
              primaryKey: this.clientInformationKey,
              fallbackKey: this.clientInformationFallbackKey,
              value: e,
              migrationCompleteKey: this.clientInformationMigrationCompleteKey
            }), this.oauthAttemptId && (await this.updateOAuthAttemptState({
              clientInformation: r
            })), await this.rememberServerUrl(), await this.setLocalUpdatedAtMs(Date.now());
            if (await this.hasStoredTokensLocally()) try {
              await this.mcpSharedOAuth.notifyStateChanged({
                serverUrl: this.serverUrl,
                identifier: this.identifier,
                sourceWorkspaceId: mm().workspaceId,
                change: "client_info_saved"
              });
            } catch (e) {
              Gh(this.identifier).warn(`Failed to notify shared OAuth save state change: ${e instanceof Error ? e.message : String(e)}`);
            }
          } else Gh(this.identifier).info("Static OAuth client configured; ignoring mismatched client information save");
          return;
        }
        const n = r;
        let s;
        Gh(this.identifier).info("saveClientInformation() entered", c({
          event: "mcp_oauth_save_client_info_entered",
          isStaticClient: Boolean(this.staticClientInformation),
          ...Qh(n),
          ...pm(this.serverUrl)
        }));
        try {
          const e = await this.oauthContext.secrets.get(this.clientInformationKey);
          if (e) {
            const t = JSON.parse(e);
            if (s = "string" == typeof t.client_id ? t.client_id : void 0, s && s !== r.client_id) return Gh(this.identifier).info("Skipping client info save — sibling already registered a different client_id", c({
              event: "mcp_oauth_client_info_save_skipped",
              existingClientIdHash: Xh(s),
              attemptedClientIdHash: Xh(r.client_id),
              ...pm(this.serverUrl)
            })), void (await this._releaseRegistrationLeaseIfHeld("save_skipped_sibling_registered"));
          }
        } catch {}
        Gh(this.identifier).info("Persisting new OAuth client registration", c({
          event: "mcp_oauth_client_info_saved",
          ...Qh(n),
          redirectUrl: this.redirectUrl,
          ...pm(this.serverUrl)
        }));
        const o = JSON.stringify(r);
        await this.storeSecretWithFallback({
          primaryKey: this.clientInformationKey,
          fallbackKey: this.clientInformationFallbackKey,
          value: o,
          migrationCompleteKey: this.clientInformationMigrationCompleteKey
        }), await this._releaseRegistrationLeaseIfHeld("registration_saved"), this.oauthAttemptId && (await this.updateOAuthAttemptState({
          clientInformation: r
        })), await this.rememberServerUrl(), await this.setLocalUpdatedAtMs(Date.now());
        if (await this.hasStoredTokensLocally()) try {
          await this.mcpSharedOAuth.notifyStateChanged({
            serverUrl: this.serverUrl,
            identifier: this.identifier,
            sourceWorkspaceId: mm().workspaceId,
            change: "client_info_saved"
          });
        } catch (e) {
          Gh(this.identifier).warn(`Failed to notify shared OAuth save state change: ${e instanceof Error ? e.message : String(e)}`);
        }
      }
      async prepareForRefresh() {
        await function (e, t) {
          const r = (_o.get(e) ?? Promise.resolve()).catch(() => {}).then(t);
          return _o.set(e, r), r.finally(() => {
            _o.get(e) === r && _o.delete(e);
          });
        }(this._refreshLockKey, async () => {
          this.lastRefreshError = void 0, await this._resolveRefreshPolicy();
          if (await this._acquireRefreshLockOrWait()) {
            const e = await cm(this.oauthContext, "refresh");
            return this._refreshLockMaxHoldMs = await async function (e, t) {
              const r = (await om(e))?.refreshLockMaxHoldMs;
              return "number" == typeof r && Number.isFinite(r) && r > 0 ? Math.max(r, t) : Math.max(12e4, t);
            }(this.oauthContext, e), this._refreshLockHeldSinceMs = Date.now(), this._refreshInProgress = !0, this._refreshTokenForAttempt = this.lastReturnedRefreshToken, this._startRefreshLockHeartbeat(), void Gh(this.identifier).info("MCP OAuth refresh prepared", c({
              event: "mcp_oauth_refresh_prepare",
              mcpOAuthOwner: "ext_host",
              holdsDiskLock: Boolean(this.oauthContext.diskKVSetIfAbsent),
              refreshingClientId: this.latestAuthorizationClientInformation?.client_id ?? this.attemptClientInformation?.client_id,
              ...pm(this.serverUrl)
            }));
          }
          throw new s.NjG(this.identifier);
        });
      }
      async tokens() {
        if (!this.skipRetentionStateReconciliation && !(await this.reconcileRetentionState())) return;
        const e = await this.getSecretWithFallback({
          primaryKey: this.tokensKey,
          fallbackKey: this.tokensFallbackKey,
          migrationCompleteKey: this.tokensMigrationCompleteKey
        });
        if (e) try {
          const t = await Gf.parseAsync(JSON.parse(e));
          let r;
          try {
            const e = await this.getSecretWithFallback({
              primaryKey: this.clientInformationKey,
              fallbackKey: this.clientInformationFallbackKey,
              migrationCompleteKey: this.clientInformationMigrationCompleteKey
            });
            if (e) {
              const t = JSON.parse(e);
              r = "string" == typeof t.client_id ? t.client_id : void 0;
            }
          } catch {}
          return this.lastSavedClientId && r && this.lastSavedClientId !== r && Gh(this.identifier).warn("Token-client binding mismatch: tokens were saved under a different client_id", c({
            event: "mcp_oauth_token_client_binding_mismatch",
            tokenBoundClientIdHash: Xh(this.lastSavedClientId),
            currentClientIdHash: Xh(r),
            ...pm(this.serverUrl),
            refreshTokenPresent: Boolean(t.refresh_token)
          })), this.lastReturnedRefreshToken = t.refresh_token, r && (this.lastSavedClientId = r), t;
        } catch (e) {
          return Gh(this.identifier).error("Failed to parse tokens from secrets", e instanceof Error ? e : void 0), await this.deleteSecretWithFallback({
            primaryKey: this.tokensKey,
            fallbackKey: this.tokensFallbackKey,
            migrationCompleteKey: this.tokensMigrationCompleteKey,
            clearReason: "tokens_parse_error"
          }), await this.setLocalUpdatedAtMs(void 0), void (await tm(this.identifier, "tokens_parse_error", this.executeCommand));
        } else Gh(this.identifier).debug("No stored tokens found");
      }