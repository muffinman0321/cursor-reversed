async saveTokens(e) {
        await this.clearRetentionState();
        let t,
          r = !1;
        try {
          const e = await this.getSecretWithFallback({
            primaryKey: this.tokensKey,
            fallbackKey: this.tokensFallbackKey,
            migrationCompleteKey: this.tokensMigrationCompleteKey
          });
          r = Boolean(e), e && (t = await Gf.parseAsync(JSON.parse(e)));
        } catch {
          Gh(this.identifier).debug("Unable to inspect existing OAuth tokens before persisting");
        }
        let n = e;
        r && t?.refresh_token && !e.refresh_token && (n = {
          ...e,
          refresh_token: t.refresh_token
        });
        const o = this._refreshInProgress,
          i = this._refreshTokenForAttempt;
        this.clearRefreshAttemptTracking();
        const a = lm(n, {
            expiresInIsFresh: !0
          }),
          u = this.latestAuthorizationClientInformation?.client_id ?? this.attemptClientInformation?.client_id;
        if (o && (await this._hasStoredRefreshTokenRotated(i))) throw Gh(this.identifier).info("Sibling refreshed before this refresh result was saved — discarding stale tokens", c({
          event: "mcp_oauth_sibling_refresh_detected",
          outcome: "skipped_save_rotation",
          scope: "saveTokens",
          ...pm(this.serverUrl)
        })), await this._releaseRefreshLeaseIfHeld("save_skipped_sibling_rotated"), new s.NjG(this.identifier);
        Gh(this.identifier).info("MCP OAuth tokens persisted", c({
          event: "mcp_oauth_token_save",
          hadExistingTokens: r,
          isRefresh: o,
          tokenOwnerClientId: u,
          mergedPriorRefreshToken: Boolean(r && t?.refresh_token && !e.refresh_token),
          ...a,
          ...pm(this.serverUrl)
        })), o && Gh(this.identifier).info("MCP OAuth refresh succeeded", c({
          event: "mcp_oauth_refresh_result",
          outcome: "success",
          tokenOwnerClientId: u,
          ...a,
          ...pm(this.serverUrl)
        }));
        const l = JSON.stringify(n);
        await this.storeSecretWithFallback({
          primaryKey: this.tokensKey,
          fallbackKey: this.tokensFallbackKey,
          value: l,
          migrationCompleteKey: this.tokensMigrationCompleteKey
        }), await this.rememberServerUrl(), this.lastReturnedRefreshToken = n.refresh_token;
        try {
          const e = await this.getSecretWithFallback({
            primaryKey: this.clientInformationKey,
            fallbackKey: this.clientInformationFallbackKey,
            migrationCompleteKey: this.clientInformationMigrationCompleteKey
          });
          if (e) {
            const t = JSON.parse(e);
            "string" == typeof t.client_id && (this.lastSavedClientId = t.client_id);
          }
        } catch {}
        if (await this.setLocalUpdatedAtMs(Date.now()), n.access_token || n.refresh_token) try {
          await this.mcpSharedOAuth.notifyStateChanged({
            serverUrl: this.serverUrl,
            identifier: this.identifier,
            sourceWorkspaceId: mm().workspaceId,
            change: "tokens_saved",
            saveKind: o ? "refresh" : "first"
          });
        } catch (e) {
          Gh(this.identifier).warn(`Failed to notify shared OAuth save state change: ${e instanceof Error ? e.message : String(e)}`);
        }
        await this._releaseRefreshLeaseIfHeld("save_success");
        try {
          this.disposeRedirectHandle(), this.onTokensSaved?.();
        } catch (e) {
          Gh(this.identifier).warn(`onTokensSaved callback threw: ${e instanceof Error ? e.message : String(e)}`);
        }
      }
      async redirectToAuthorization(t) {
        if (this.usesLoopbackRedirect && (await this.ensureLoopbackRedirectUrl()), this.armLoopbackOnRedirect && (await this.prepareRedirectUrl()), this.armLoopbackOnRedirect && !this.redirectHandle) throw new s.RRj(this.loopbackRedirectUrl);
        t.searchParams.set("redirect_uri", this.redirectUrl);
        const r = t.searchParams.get("state");
        null !== r && this.redirectHandle?.setExpectedState?.(r);
        const n = Dm(this.rawAuthConfig);
        n?.length ? t.searchParams.set("scope", n.join(" ")) : this.scopes?.length && !t.searchParams.has("scope") && t.searchParams.set("scope", this.scopes.join(" "));
        const o = await (0, s.Ezk)(this.serverUrl);
        for (const [e, r] of Object.entries(o?.authorizationParams ?? {})) t.searchParams.set(e, r);
        (!0 === o?.omitConsentPrompt || (0, e.NC)(t)) && (0, e.TS)(t), Gh(this.identifier).info("MCP OAuth redirect to authorization", c({
          event: "mcp_oauth_redirect",
          ...pm(this.serverUrl),
          ...dm(t.href)
        }));
        const i = this.latestAuthorizationClientInformation ?? (await this.getCurrentClientInformationForAttempt());
        let a;
        try {
          a = new URL(t.origin).href;
        } catch {
          Gh(this.identifier).warn("Could not extract origin from authorization URL");
        }
        await this.updateOAuthAttemptState({
          serverUrl: this.serverUrl,
          transportServerUrl: this.transportServerUrl,
          clientInformation: i,
          authorizationServerUrl: a
        }), this.oauthContext.globalState.get(this.serverUrlKey) !== this.serverUrl && (await this.oauthContext.globalState.update(this.serverUrlKey, this.serverUrl)), Gh(this.identifier).info("Stored server URL for OAuth flow"), this.needsAuthCallback(t);
      }
      async saveCodeVerifier(e) {
        Gh(this.identifier).info("Saving PKCE code verifier", {
          verifierLen: e.length
        }), await this.updateOAuthAttemptState({
          codeVerifier: e
        }), this.oauthContext.globalState.get(this.codeVerifierKey) !== e && (await this.oauthContext.globalState.update(this.codeVerifierKey, e));
      }
      async codeVerifier() {
        if (this.oauthAttemptId) {
          const e = await Rm(this.oauthContext, this.oauthAttemptId);
          if (e?.codeVerifier) return e.codeVerifier;
          throw Gh(this.identifier).error(`No code verifier saved for OAuth attempt ${this.oauthAttemptId}`), new Error("No code verifier saved for OAuth attempt");
        }
        const e = await this.oauthContext.secrets.get(this.codeVerifierKey);
        if (e) return e;
        const t = this.oauthContext.globalState.get(this.codeVerifierKey);
        if (!t) throw Gh(this.identifier).error("No code verifier saved for session"), new Error("No code verifier saved for session");
        return t;
      }
      async clear(e) {
        const t = e?.notifySharedStateChange ?? !0,
          r = e?.cause;
        if (Gh(this.identifier).info("Clearing stored OAuth data"), this.clearRefreshAttemptTracking(), await this.deleteSecretWithFallback({
          primaryKey: this.clientInformationKey,
          fallbackKey: this.clientInformationFallbackKey,
          migrationCompleteKey: this.clientInformationMigrationCompleteKey,
          clearReason: "ext_host_provider_clear",
          emitCredentialsClearedLog: !1
        }), await this.deleteSecretWithFallback({
          primaryKey: this.tokensKey,
          fallbackKey: this.tokensFallbackKey,
          migrationCompleteKey: this.tokensMigrationCompleteKey,
          clearReason: "ext_host_provider_clear",
          emitCredentialsClearedLog: !1
        }), (0, s.$yO)({
          identifier: this.identifier,
          reason: "ext_host_provider_clear",
          clearScope: "all",
          commandsVersion: "v2",
          mcpOAuthOwner: "ext_host"
        }), await this._releaseRegistrationLeaseIfHeld("clear"), await this._releaseRefreshLeaseIfHeld("clear"), await this.setLocalUpdatedAtMs(void 0), "canonicalServerUrl" === this.storageScope && (await this.clearAllLocalStateForCurrentServerUrl({
          skipClearLogForIdentifier: this.identifier
        })), await this.clearIdentifierScopedOAuthState({
          emitClearLog: !1
        }), t) try {
          await this.mcpSharedOAuth.notifyStateChanged({
            serverUrl: this.serverUrl,
            identifier: this.identifier,
            sourceWorkspaceId: mm().workspaceId,
            change: "cleared",
            cause: r
          });
        } catch (e) {
          Gh(this.identifier).warn(`Failed to notify OAuth clear state change: ${e instanceof Error ? e.message : String(e)}`);
        }
      }
      async softClear(e) {
        const t = e.serverUrl ?? this.serverUrl,
          r = t ? fm(t) : void 0,
          n = {
            clearedAtMs: Date.now(),
            expiresAtMs: Date.now() + e.expiresInMs,
            normalizedServerUrl: r?.normalizedServerUrl,
            serverOrigin: r?.serverOrigin,
            clientId: e.clientId,
            authHash: e.authHash
          };
        Gh(this.identifier).info("Soft-clearing OAuth data for temporary MCP removal", {
          expiresAtMs: n.expiresAtMs,
          serverOrigin: n.serverOrigin,
          clientIdPresent: Boolean(e.clientId)
        });
        const s = this.oauthContext.globalState.get(this.retentionKey);
        JSON.stringify(s) !== JSON.stringify(n) && (await this.oauthContext.globalState.update(this.retentionKey, n)), await Zh(this.oauthContext.globalState, [this.codeVerifierKey]), t && this.oauthContext.globalState.get(this.serverUrlKey) !== t && (await this.oauthContext.globalState.update(this.serverUrlKey, t));
      }
      get _oauthLockScopeKey() {
        return "serverIdentifier" === this.storageScope ? this.identifier : (0, s.Yl9)(this.serverUrl);
      }
      get _refreshLockKey() {
        return `mcp_oauth_refresh_lock::${this._oauthLockScopeKey}`;
      }
      async _readStoredRefreshToken() {
        const e = await this.getSecretWithFallback({
          primaryKey: this.tokensKey,
          fallbackKey: this.tokensFallbackKey,
          migrationCompleteKey: this.tokensMigrationCompleteKey
        });
        if (e) try {
          return (await Gf.parseAsync(JSON.parse(e))).refresh_token;
        } catch {
          return;
        }
      }
      async _hasStoredRefreshTokenRotated(e) {
        const t = e ?? this._refreshTokenForAttempt ?? this.lastReturnedRefreshToken;
        if (!t) return !1;
        const r = await this._readStoredRefreshToken();
        return Boolean(r && r !== t);
      }
      _stopRefreshLockHeartbeat() {
        void 0 !== this._refreshLockHeartbeatTimer && (clearInterval(this._refreshLockHeartbeatTimer), this._refreshLockHeartbeatTimer = void 0);
      }
      async _handleRefreshHeartbeatLost(e) {
        this._stopRefreshLockHeartbeat();
        const t = this._refreshLeaseValue;
        if (this._refreshLeaseValue = void 0, this._refreshLockHeldSinceMs = void 0, this._refreshLockMaxHoldMs = void 0, Gh(this.identifier).warn("Refresh lock heartbeat lost", c({
          event: "mcp_oauth_refresh_lease_heartbeat_lost",
          ...e,
          ...pm(this.serverUrl)
        })), t) try {
          await this.oauthContext.diskKVDelete?.(this._refreshLockKey, t);
        } catch {}
      }
      async _relinquishRefreshLockForMaxHold() {
        const e = void 0 !== this._refreshLockHeldSinceMs ? Date.now() - this._refreshLockHeldSinceMs : void 0,
          t = this._refreshLockMaxHoldMs;
        await this._handleRefreshHeartbeatLost({
          reason: "max_hold_exceeded",
          ...(void 0 !== e ? {
            heldMs: e
          } : {}),
          ...(void 0 !== t ? {
            maxHoldMs: t
          } : {})
        });
      }
      async _renewRefreshLockLease(e) {
        const t = this.oauthContext.diskKVReplaceIfEquals,
          r = this._refreshLeaseValue;
        if (!r || !t) return;
        const n = this._refreshLockMaxHoldMs;
        if (void 0 !== n && void 0 !== this._refreshLockHeldSinceMs && Date.now() - this._refreshLockHeldSinceMs >= n) return void (await this._relinquishRefreshLockForMaxHold());
        if (this._refreshLockRenewInFlight) return;
        this._refreshLockRenewInFlight = !0;
        const s = this._refreshLockKey;
        try {
          const e = ko(r);
          if (!(await t(s, r, e))) return void (await this._handleRefreshHeartbeatLost({
            reason: "renew_replace_if_equals_failed"
          }));
          this._refreshLeaseValue = e;
        } finally {
          this._refreshLockRenewInFlight = !1;
        }
      }
      _startRefreshLockHeartbeat() {
        this._stopRefreshLockHeartbeat();
        const e = this._refreshLeaseValue;
        cm(this.oauthContext, "refresh").then(t => {
          if (!e || this._refreshLeaseValue !== e) return;
          const r = Math.max(2e3, Math.floor(t / 3));
          this._refreshLockHeartbeatTimer = setInterval(() => {
            cm(this.oauthContext, "refresh").then(e => this._renewRefreshLockLease(e));
          }, r);
        });
      }
      async _finishStaleLockAcquisition(e) {
        return (await this._hasStoredRefreshTokenRotated(this.lastReturnedRefreshToken)) ? (this._refreshLeaseValue = e.lockValue, await this._releaseRefreshLeaseIfHeld("stale_evict_sibling_rotated"), Gh(this.identifier).info("Sibling already refreshed after stale lock eviction", c({
          event: "mcp_oauth_sibling_refresh_detected",
          outcome: "skipped_stale_lock_sibling_rotated",
          staleLockAgeMs: e.staleLockAgeMs,
          ...pm(this.serverUrl)
        })), !1) : (this._refreshLeaseValue = e.lockValue, Gh(this.identifier).info("Refresh lock acquired after stale cleanup — this provider will refresh", c({
          event: "mcp_oauth_refresh_lease_acquired",
          refreshingClientId: this.latestAuthorizationClientInformation?.client_id ?? this.attemptClientInformation?.client_id,
          ...pm(this.serverUrl),
          staleLockAgeMs: e.staleLockAgeMs
        })), !0);
      }
      async _acquireRefreshLockOrWait() {
        const e = this.oauthContext.diskKVSetIfAbsent;
        if (!e) return !0;
        const t = this._refreshLockKey,
          r = So(),
          n = await cm(this.oauthContext, "refresh"),
          s = Date.now(),
          o = this.oauthContext.diskKVGet,
          i = this.oauthContext.diskKVDelete,
          a = await e(t, r);
        if (!a && o && i) {
          const s = await o(t);
          if (s) {
            const o = Eo(s);
            if (Date.now() - o > n) {
              await i(t, s);
              if (await e(t, r)) return this._finishStaleLockAcquisition({
                lockValue: r,
                staleLockAgeMs: Date.now() - o
              });
            }
          }
        }
        if (a) return this._refreshLeaseValue = r, Gh(this.identifier).info("Refresh lock acquired — this provider will refresh", c({
          event: "mcp_oauth_refresh_lease_acquired",
          refreshingClientId: this.latestAuthorizationClientInformation?.client_id ?? this.attemptClientInformation?.client_id,
          ...pm(this.serverUrl)
        })), !0;
        Gh(this.identifier).info("Refresh lock held by sibling — waiting", c({
          event: "mcp_oauth_refresh_lease_waiting",
          ...pm(this.serverUrl)
        }));
        const u = Date.now() + n + 2e3;
        let l,
          d = !1;
        for (; Date.now() < u;) {
          await new Promise(e => setTimeout(e, 200));
          const e = await o?.(t);
          if (!e) break;
          const r = Eo(e);
          if (Date.now() - r > n) {
            d = !0, l = Date.now() - r, await i?.(t, e);
            break;
          }
        }
        const p = Date.now() - s;
        if (await this._hasStoredRefreshTokenRotated(this.lastReturnedRefreshToken)) return Gh(this.identifier).info("Refresh lock released and tokens rotated — aborting to reconnect with fresh tokens", c({
          event: "mcp_oauth_refresh_lease_wait_complete",
          siblingTokensRotated: !0,
          waitDurationMs: p,
          ...(d ? {
            staleLockEvictedDuringWait: d,
            staleLockAgeMs: l
          } : {}),
          ...pm(this.serverUrl)
        })), !1;
        return (await e(t, r)) ? (this._refreshLeaseValue = r, Gh(this.identifier).info("Refresh lock acquired after wait — prior holder dropped lease without rotating tokens", c({
          event: "mcp_oauth_refresh_lease_acquired",
          acquiredAfterWaitTakeover: !0,
          waitDurationMs: p,
          refreshingClientId: this.latestAuthorizationClientInformation?.client_id ?? this.attemptClientInformation?.client_id,
          ...(d ? {
            staleLockEvictedDuringWait: d,
            staleLockAgeMs: l
          } : {}),
          ...pm(this.serverUrl)
        })), !0) : (Gh(this.identifier).info("Refresh lock released by sibling — aborting to reconnect with fresh tokens", c({
          event: "mcp_oauth_refresh_lease_wait_complete",
          waitDurationMs: p,
          ...pm(this.serverUrl)
        })), !1);
      }
      getOAuthHttpFetch() {
        if (void 0 === this._loggedOAuthFetch) {
          const e = globalThis.fetch ? globalThis.fetch.bind(globalThis) : void 0;
          if (void 0 === e) throw new Error("No fetch available for MCP OAuth HTTP logging");
          const r = t.cursor?.isGlass ?? !0,
            n = Ge({
              identifier: this.identifier,
              baseFetch: e,
              serverUrl: this.serverUrl,
              transportType: "oauth",
              clientSurface: r ? "glass" : "ide",
              extraMetadata: {
                source: "cursor-mcp"
              }
            });
          this._loggedOAuthFetch = n;
        }
        return this._loggedOAuthFetch;
      }
      async releaseRefreshLeaseOnError(e) {
        this.lastRefreshError = e;
        try {
          this.onRefreshError(e);
        } catch {}
        this.clearRefreshAttemptTracking(), await this._releaseRefreshLeaseIfHeld("refresh_error_uncaught", e);
      }
      onRefreshError(e) {
        const t = this.latestAuthorizationClientInformation?.client_id ?? this.attemptClientInformation?.client_id;
        Gh(this.identifier).warn("MCP OAuth refresh error caught by SDK", c({
          event: "mcp_oauth_refresh_error",
          refreshingClientId: t,
          ...(0, s.X5z)(e),
          ...pm(this.serverUrl)
        }));
      }
      isRetryableOAuthRefreshError(e) {
        return qe(e);
      }
      getOAuthRefreshDiagnosticsForLog() {
        return {
          precededByRefreshError: Boolean(this.lastRefreshError),
          refreshRetryClassificationEnabled: !0 === this._refreshPolicy?.classifyBeforeWipe,
          ...(0, s.X5z)(this.lastRefreshError)
        };
      }
      logRefreshCatchBranch(e) {
        const t = (0, s.X5z)(e.underlyingError ?? (e.errorMessage ? new Error(e.errorMessage) : void 0)),
          {
            underlyingError: r,
            ...n
          } = e;
        Gh(this.identifier).info("SDK refresh catch branch decision", c({
          event: "mcp_oauth_sdk_refresh_catch_branch",
          ...n,
          ...t,
          errorMessage: t.errorMessage ?? e.errorMessage,
          ...pm(this.serverUrl)
        }));
      }
      async _resolveRefreshPolicy() {
        return this._refreshPolicy ? this._refreshPolicy : (this._refreshPolicyPromise || (this._refreshPolicyPromise = sm(this.oauthContext).then(e => (this._refreshPolicy = e, e))), this._refreshPolicyPromise);
      }
      async _releaseRefreshLeaseIfHeld(e, t) {
        this._stopRefreshLockHeartbeat();
        const r = this._refreshLeaseValue;
        if (r) {
          this._refreshLeaseValue = void 0, this._refreshLockHeldSinceMs = void 0, this._refreshLockMaxHoldMs = void 0;
          try {
            await this.oauthContext.diskKVDelete?.(this._refreshLockKey, r), Gh(this.identifier).info(`Refresh lock released (${e})`, c({
              event: "mcp_oauth_refresh_lease_released",
              reason: e,
              ...pm(this.serverUrl)
            })), "refresh_error_uncaught" === e && void 0 !== t && (await em(this.identifier, "silent_fallthrough", t, this.executeCommand));
          } catch (e) {
            Gh(this.identifier).warn(`Failed to release refresh lock: ${e instanceof Error ? e.message : String(e)}`);
          }
        }
      }
      get _registrationLockKey() {
        return `mcp_oauth_registration_lock::${this._oauthLockScopeKey}`;
      }
      async _releaseRegistrationLeaseIfHeld(e) {
        const t = this._registrationLeaseValue;
        if (t) {
          this._registrationLeaseValue = void 0;
          try {
            await this.oauthContext.diskKVDelete?.(this._registrationLockKey, t), Gh(this.identifier).info(`Registration lock released (${e})`, c({
              event: "mcp_oauth_registration_lease_released",
              reason: e,
              ...pm(this.serverUrl)
            }));
          } catch (e) {
            Gh(this.identifier).warn(`Failed to release registration lock: ${e instanceof Error ? e.message : String(e)}`);
          }
        }
      }
      async _acquireRegistrationLockOrWait() {
        const e = this.oauthContext.diskKVSetIfAbsent;
        if (!e) return;
        const t = this._registrationLockKey,
          r = `${this.identifier}:${Date.now()}`,
          n = await cm(this.oauthContext, "registration"),
          s = this.oauthContext.diskKVGet,
          o = this.oauthContext.diskKVDelete,
          i = await e(t, r);
        if (!i && s && o) {
          const i = await s(t);
          if (i) {
            const s = Eo(i);
            if (Date.now() - s > n) {
              await o(t, i);
              if (await e(t, r)) return this._registrationLeaseValue = r, void Gh(this.identifier).info("Registration lock acquired after stale cleanup — this provider will register", c({
                event: "mcp_oauth_registration_lease_acquired",
                ...pm(this.serverUrl)
              }));
            }
          }
        }
        if (i) return this._registrationLeaseValue = r, void Gh(this.identifier).info("Registration lock acquired — this provider will register", c({
          event: "mcp_oauth_registration_lease_acquired",
          ...pm(this.serverUrl)
        }));
        Gh(this.identifier).info("Registration lock held by sibling — waiting", c({
          event: "mcp_oauth_registration_lease_waiting",
          ...pm(this.serverUrl)
        }));
        const a = Date.now() + n + 2e3;
        for (; Date.now() < a;) {
          await new Promise(e => setTimeout(e, 200));
          const e = await s?.(t);
          if (!e) break;
          const r = parseInt(e.split(":").pop() ?? "0", 10);
          if (Date.now() - r > n) {
            await o?.(t, e);
            break;
          }
        }
        const u = await this.getSecretWithFallback({
          primaryKey: this.clientInformationKey,
          fallbackKey: this.clientInformationFallbackKey,
          migrationCompleteKey: this.clientInformationMigrationCompleteKey
        });
        if (u) try {
          const e = await eh.parseAsync(JSON.parse(u));
          return Gh(this.identifier).info("Registration lock released — using sibling registration", c({
            event: "mcp_oauth_registration_lease_sibling_completed",
            ...Qh(e),
            ...pm(this.serverUrl)
          })), e;
        } catch (e) {
          Gh(this.identifier).warn("Failed to parse sibling client registration data — will re-register", c({
            event: "mcp_oauth_registration_sibling_data_corrupted",
            error: e instanceof Error ? e.message : String(e),
            ...pm(this.serverUrl)
          }));
        }
        Gh(this.identifier).info("Registration lock released — sibling did not complete, proceeding with own registration", c({
          event: "mcp_oauth_registration_lease_sibling_failed",
          ...pm(this.serverUrl)
        }));
      }
      async invalidateCredentials(e) {
        this.clearRefreshAttemptTracking(), "tokens" === e && (await this._releaseRefreshLeaseIfHeld("refresh_failed")), "client" !== e && "all" !== e || (await this._releaseRegistrationLeaseIfHeld("invalidation_" + e));
        let t = !1;
        if ("tokens" === e) try {
          const e = await this.getSecretWithFallback({
            primaryKey: this.tokensKey,
            fallbackKey: this.tokensFallbackKey,
            migrationCompleteKey: this.tokensMigrationCompleteKey
          });
          if (e) {
            const r = await Gf.parseAsync(JSON.parse(e));
            t = Boolean(r.refresh_token);
          }
        } catch {}
        let r = !1;
        if ("tokens" === e && this.lastReturnedRefreshToken) try {
          const e = await this.getSecretWithFallback({
            primaryKey: this.tokensKey,
            fallbackKey: this.tokensFallbackKey,
            migrationCompleteKey: this.tokensMigrationCompleteKey
          });
          if (e) {
            const t = await Gf.parseAsync(JSON.parse(e));
            t.refresh_token && t.refresh_token !== this.lastReturnedRefreshToken && (r = !0);
          }
        } catch (o) {
          Gh(this.identifier).warn(`Failed to check sibling refresh rotation: ${o instanceof Error ? o.message : String(o)}`);
        }
        const n = this.latestAuthorizationClientInformation?.client_id ?? this.attemptClientInformation?.client_id;
        switch (Gh(this.identifier).warn(`Invalidating credentials: ${e}`, c({
          event: "mcp_oauth_invalidate_credentials",
          scope: e,
          hadRefreshToken: t,
          likelyConcurrentRefreshRace: "tokens" === e && t,
          siblingAlreadyRefreshed: r,
          invalidatingClientId: n,
          ...pm(this.serverUrl)
        })), e) {
          case "tokens":
            {
              if (r) throw Gh(this.identifier).info("Sibling already refreshed; aborting SDK retry to reconnect with fresh tokens", c({
                event: "mcp_oauth_sibling_refresh_detected",
                outcome: "skipped_sibling_rotated",
                scope: e,
                siblingAlreadyRefreshed: !0,
                ...pm(this.serverUrl)
              })), await em(this.identifier, "sibling_already_refreshed", void 0, this.executeCommand), new s.NjG(this.identifier);
              const i = await this._resolveRefreshPolicy();
              if (i.classifyBeforeWipe && qe(o = this.lastRefreshError)) {
                Gh(this.identifier).info("Refresh network failure — preserving tokens for retry", c({
                  event: "mcp_oauth_invalidate_credentials_skipped",
                  scope: e,
                  hadRefreshToken: t,
                  ...(0, s.X5z)(this.lastRefreshError),
                  ...pm(this.serverUrl)
                })), await em(this.identifier, "classify_network_transient", this.lastRefreshError, this.executeCommand);
                const r = this.lastRefreshError;
                throw this.lastRefreshError = void 0, function (e, t) {
                  const r = new Error(e instanceof Error ? e.message : t);
                  return r.name = Me.yV, void 0 !== e && (r.cause = e), e instanceof Error && e.stack && (r.stack = e.stack), r;
                }(r, "Network refresh failure");
              }
              if (i.classifyBeforeWipe) {
                const e = (0, s.UKO)(this.lastRefreshError, {
                  allowInvalidGrantGeneric: !0
                });
                Gh(this.identifier).warn("MCP OAuth refresh failed — wiping tokens", c({
                  event: "mcp_oauth_refresh_result",
                  outcome: "failure_tokens_wiped",
                  hadRefreshToken: t,
                  invalidatingClientId: n,
                  permanentReason: e?.reason ?? "not_network_timeout",
                  ...(0, s.X5z)(this.lastRefreshError),
                  ...pm(this.serverUrl)
                }));
              } else Gh(this.identifier).warn("MCP OAuth refresh failed — wiping tokens", c({
                event: "mcp_oauth_refresh_result",
                outcome: "failure_tokens_wiped",
                hadRefreshToken: t,
                invalidatingClientId: n,
                ...(0, s.X5z)(this.lastRefreshError),
                ...pm(this.serverUrl)
              }));
              await em(this.identifier, "tokens_wiped", this.lastRefreshError, this.executeCommand), await this.deleteSecretWithFallback({
                primaryKey: this.tokensKey,
                fallbackKey: this.tokensFallbackKey,
                migrationCompleteKey: this.tokensMigrationCompleteKey,
                emitCredentialsClearedLog: !1
              }), await this.setLocalUpdatedAtMs(-1), this.lastRefreshError = void 0;
              break;
            }
          case "client":
            await this.deleteSecretWithFallback({
              primaryKey: this.clientInformationKey,
              fallbackKey: this.clientInformationFallbackKey,
              migrationCompleteKey: this.clientInformationMigrationCompleteKey,
              emitCredentialsClearedLog: !1
            }), await this._releaseRegistrationLeaseIfHeld("client_invalidated");
            break;
          case "verifier":
            await this.clearOAuthAttemptState(), await Zh(this.oauthContext.globalState, [this.codeVerifierKey]);
            break;
          case "all":
            await this.clear();
        }
        var o;
      }