setGithubConnectionCache(e, t) {
    this.githubConnectionCache.change({
      isConnected: e,
      lastCheckedAt: t
    });
  }
  reconcilePrivacyMode() {
    try {
      this.storageService.get(Tfo, -1) === "true" && this.reactivePrivacyMode() !== !0 && this._reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !0);
    } catch (e) {
      console.error(e);
    }
  }
  parsePrivacyModeFromStorage() {
    try {
      const e = this.storageService.get(Efo, -1);
      return e ? Elo.fromJsonString(e).privacyMode : bl.UNSPECIFIED;
    } catch (e) {
      return console.error(e), bl.NO_STORAGE;
    }
  }
  reactiveServerPrivacyMode() {
    return wZv({
      mirrored: this._reactiveStorageService.applicationUserPersistentStorage.serverPrivacyMode,
      durable: this.parsePrivacyModeFromStorage()
    });
  }
  async fetchFullStripeProfile(e, t) {
    let n = await this.getAccessToken();
    if (e.throwIfAborted(), !n) return;
    const i = async s => fetch(`${this.cursorCredsService.getBackendUrl()}/auth/full_stripe_profile`, {
      signal: e,
      headers: this.getRawAuthFetchHeaders(s)
    });
    let r = await i(n);
    return r.status === 401 && t && (this.authDebugLog("fetchFullStripeProfile: refreshing access token after 401"), await this.refreshAccessToken(!0), e.throwIfAborted(), n = await this.getAccessToken(), e.throwIfAborted(), n && (r = await i(n))), SNh("full_stripe_profile", r), await r.json();
  }
  async fetchLegacyStripeProfile(e) {
    const t = await this.getAccessToken();
    if (e.throwIfAborted(), !t) return;
    const n = await fetch(`${this.cursorCredsService.getBackendUrl()}/auth/stripe_profile`, {
      signal: e,
      headers: this.getRawAuthFetchHeaders(t)
    });
    if (n.status === 404) return;
    SNh("stripe_profile", n);
    const i = await n.json();
    return typeof i == "string" ? {
      membershipType: Ji.PRO,
      paymentId: i
    } : void 0;
  }
  clearLocalSession(e) {
    this.refreshTokenTimeout.clear(), this.storageService.store(wfo, null, -1, 1), this.clearAuthTokensAndMembership(), this.storageService.store(oYi, null, -1, 1), this.storeServerPrivacyMode(bl.UNSPECIFIED), this.clearStoredEmailAndSignUpType(), this.clearCachedScopedAccount(), this.jobRoleCache = void 0, this._teamsFetch.invalidate({
      abortInFlight: !0
    }), this.invalidateStripeProfileCache({
      abortInFlight: !0
    }), this._teamPrivacyMode.invalidate(), this.abortInFlightGetMe(), this._membershipRefreshPoller?.resetBackoff(), this.notifySubscriptionChangedListeners(Ji.FREE, Ji.FREE), this.notifySubscriptionChangedEmitter(Ji.FREE), this.notifyLoginChangedListeners(!1), this.setTeamId(void 0), this.authDebugLog(`${e}: Cleared tokens and storage`), this.refreshMembership();
  }
  async revokeCursorSession(e) {
    await fetch(`${this.cursorCredsService.getBackendUrl()}/auth/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${e}`,
        [jCt]: this.getDesktopBackendClientType()
      }
    });
  }
  shouldHaveGhostModeFromEnterprise() {
    return this.isTeamsPrivacyModeOn();
  }
  async setServerRecordedPrivacyMode({
    privacyModeEnabled: e,
    newOnboardingDone: t,
    newChangeManagementDone: n,
    eligibleForSnippetLearning: i,
    timestampOfOnboarding: r,
    timestampOfChangeManagement: s
  }) {
    await (await this.authClient()).setPrivacyMode({
      machineIdentifier: this._machineId,
      privacyModeEnabled: e,
      newOnboardingDone: t,
      newChangeManagementDone: n,
      eligibleForSnippetLearning: i && e === !1,
      timestampOfOnboarding: r ? BigInt(r) : void 0,
      timestampOfChangeManagement: s ? BigInt(s) : void 0
    });
  }
  privacyMode() {
    return yr(() => this.reactivePrivacyMode());
  }
  reactivePrivacyMode() {
    const e = this.noStorageModeEnabledOrTooCloseToOnboarding();
    return this.isPrivateInferenceEnabled() ? !0 : this.reactiveMembershipType() === Ji.ENTERPRISE ? this.shouldHaveGhostModeFromEnterprise().privacyModeForced ? (this.isTeamPrivacyModeFetched && this._reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !0), !0) : this.isTeamPrivacyModeFetched ? !1 : e : kZv(e, this.reactiveServerPrivacyMode());
  }
  granularPrivacyModeRawEnum() {
    return this.isPrivateInferenceEnabled() ? bl.NO_STORAGE : this.userPrivacyModeRawEnum();
  }
  userPrivacyModeRawEnum() {
    if (this.reactiveMembershipType() === Ji.ENTERPRISE) return this.shouldHaveGhostModeFromEnterprise().privacyMode;
    const e = this.reactiveServerPrivacyMode();
    switch (e) {
      case bl.UNSPECIFIED:
        return this.inferPrivacyModeFromLegacyValues();
      default:
        return e;
    }
  }
  async refreshAuthService() {
    this.authBackendClient.createServer(), this.dashboardBackendClient.createServer();
  }
  async dashboardClient() {
    return await this.dashboardBackendClient.get();
  }
  async authClient() {
    return await this.authBackendClient.get();
  }
  async requestTeamPrivacyMode(e, t) {
    const n = await this.dashboardClient();
    t.throwIfAborted();
    const i = await n.getTeamPrivacyModeForced(new Gao({
      teamId: e
    }), {
      headers: od(zn()),
      signal: t
    });
    return {
      privacyModeForced: i.privacyModeForced,
      privacyMode: i.privacyMode
    };
  }
  async getTeams(e) {
    if (e?.signal?.throwIfAborted(), this.authDebugLog("getTeams: called", {
      forceRefresh: e?.forceRefresh ?? !1
    }), !this.accessToken()) return this.authDebugLog("getTeams: no access token, returning empty"), [];
    try {
      const t = !e?.forceRefresh && this._teamsFetch.hasFreshValue(),
        n = await this._teamsFetch.get(i => this.fetchTeamsFromServer(i), e);
      return t && this.authDebugLog("getTeams: served from short-lived cache", {
        teamCount: n.length
      }), n;
    } catch (t) {
      throw $2(t) || this.authDebugLog("getTeams: error", {
        error: String(t),
        errorType: t instanceof Error ? t.constructor.name : typeof t
      }), t;
    }
  }
  async fetchTeamsFromServer(e) {
    const t = await this.dashboardClient();
    e.throwIfAborted();
    try {
      const n = await t.getTeams(new RVi({}), {
        headers: od(zn()),
        signal: e
      });
      return this.authDebugLog("getTeams: response received", {
        teamCount: n.teams.length,
        teams: n.teams.map(i => ({
          id: i.id,
          name: i.name,
          hasBilling: i.hasBilling,
          seats: i.seats,
          isEnterprise: i.isEnterprise
        }))
      }), n.teams;
    } catch (n) {
      if (n instanceof Wo && (n.code === ps.NotFound || n.rawMessage.includes("404"))) return this.logService.warn("GetTeams is unavailable on this pre-teams backend"), this.authDebugLog("getTeams: 404, using pre-teams backend", {
        error: String(n)
      }), [];
      throw n;
    }
  }
  isPrivateInferenceEnabled() {
    return this.privateInferenceEnablementService.reactiveStoredEnablement() === "enabled";
  }
  refreshRepoBlocklistIfActiveTeamChanged() {
    const e = this.getTeamId();
    e !== this._repoBlocklistTeamId && (this._repoBlocklistTeamId = e, this.pollRepoBlocklist());
  }
  hasSameTeamMembership(e, t) {
    return e.length === t.length && t.every(n => e.includes(n));
  }
  async resolveTeamDisplayNameFallbacks(e, t) {
    if (t !== void 0) try {
      const i = (await this.getTeams()).find(r => r.id === t)?.name?.trim();
      if (i) return i;
    } catch {}
    try {
      const i = (await this.fetchGetMe(e, new oCt({}))).teamName?.trim();
      return i && i.length > 0 ? i : void 0;
    } catch {
      return;
    }
  }
  async resolveTeamDisplayName(e, t, n) {
    const i = n?.trim();
    if (i) return i;
    if (t !== void 0) return this.resolveTeamDisplayNameFallbacks(e, t);
  }
  fetchGetMe(e, t) {
    return this.fetchGetMeCoalesced(t, n => e.getMe(t, {
      signal: n
    }));
  }
  clearCachedScopedAccount() {
    this.storageService.remove(cYi, -1), this.storageService.remove(lYi, -1);
  }
  observeAccountClosed() {
    this.clearCachedScopedAccount(), this._onDidObserveAccountClosed.fire();
  }
  cacheScopedProfile(e, t) {
    const n = aHo(e.firstName, e.lastName);
    if (n.length > 0 && e.authId.length > 0) {
      const r = {
        authId: e.authId,
        displayName: n,
        pictureUrl: e.pictureUrl
      };
      this.storageService.store(cYi, r, -1, 1);
    }
    const i = e.teamName.trim();
    if (t !== void 0 && i.length > 0) {
      const r = {
        teamId: t,
        name: i
      };
      this.storageService.store(lYi, r, -1, 1);
    }
  }
  authDebugLog(e, t) {
    if (!this._authDebugEnabled) return;
    const n = this.outputService.getChannel(this.authDebugOutputChannelId);
    if (!n) return;
    const i = new Date().toISOString(),
      r = t ? `[${i}] ${e} ${JSON.stringify(t)}` : `[${i}] ${e}`;
    n.append(r + `
`);
  }
  notifyDevLoginFailed() {
    this.notificationService.notify({
      severity: _i.Error,
      message: _Fk
    });
  }
  getAuthDebugOutputChannelId() {
    return this.authDebugOutputChannelId;
  }
  async getCurrentRepoUrl() {
    try {
      const e = this.workspaceContextService.getWorkspace().folders;
      if (e.length === 0) return;
      const n = e[0].uri.fsPath;
      return await this.gitContextService.getGitUpstreamURL(n);
    } catch (e) {
      this.logService.warn("Failed to get current repository URL:", e);
      return;
    }
  }
  async getSlackInstallUrl() {
    const e = await this.dashboardClient(),
      t = this.getTeamId(),
      n = await this.getCurrentRepoUrl();
    try {
      return (await e.getSlackInstallUrl(new ico({
        teamId: t,
        repoUrl: n
      }), {
        headers: od(zn())
      })).url;
    } catch (i) {
      throw console.error("Failed to get Slack install URL:", i), i;
    }
  }
  async getEmailAndSignUpType() {
    const e = this.storageService.get(n3n, -1),
      t = this.storageService.get(aYi, -1);
    if (e && e !== "" && t) {
      const o = Object.values(Vq).includes(t) ? t : Vq.UNKNOWN;
      return {
        email: e,
        signUpType: o
      };
    }
    if (!this.isAuthenticated()) return {
      email: void 0,
      signUpType: Vq.UNKNOWN
    };
    const n = zn(),
      r = await (await this.authClient()).getEmail({}, {
        headers: od(n)
      });
    let s = Vq.UNKNOWN;
    switch (r.signUpType) {
      case Iot.AUTH_0:
        s = Vq.AUTH_0;
        break;
      case Iot.GOOGLE:
        s = Vq.GOOGLE;
        break;
      case Iot.GITHUB:
        s = Vq.GITHUB;
        break;
      case Iot.WORKOS:
        s = Vq.WORKOS;
        break;
      case Iot.GROK:
        s = Vq.GROK;
        break;
      case Iot.X:
        s = Vq.X;
        break;
    }
    return this.storeEmailAndSignUpType(r.email, s), {
      email: r.email,
      signUpType: s
    };
  }
  async fetchJobRole(e) {
    if (!e?.forceRefresh && this.jobRoleCache !== void 0) return this.jobRoleCache.value;
    if (this.isAuthenticated()) try {
      const n = await (await this.authClient()).getEmail({}, {
          headers: od(zn())
        }),
        i = n.jobRole && n.jobRole.length > 0 ? n.jobRole : void 0;
      return this.jobRoleCache = {
        value: i
      }, i;
    } catch (t) {
      this.authDebugLog("fetchJobRole: RPC failed, returning undefined", {
        error: String(t)
      });
      return;
    }
  }
  resetAuthFuture() {
    this.handleAuthFuture = new Promise((e, t) => {
      this.resolveAuthFuture = e;
    });
  }
  currentAuthFlowSurface() {
    return pOe({
      isGlass: this.environmentService.isGlass === !0,
      storageService: this.storageService
    });
  }
  emitAuthFlowStarted(e) {
    this._onDidAuthFlowStarted.fire({
      loginFlowId: e.loginFlowId,
      mode: e.mode,
      surface: this.currentAuthFlowSurface(),
      supportsSelectedTeamLogin: e.supportsSelectedTeamLogin,
      copyLinkFlow: e.copyLinkFlow
    });
  }
  emitAuthFlowCompleted(e) {
    this._onDidAuthFlowCompleted.fire({
      completionPath: e.completionPath,
      selectedTeamIdPresent: e.selectedTeamIdPresent
    });
  }
  async handleAuth(e) {
    const t = e.get("route");
    switch (this.authDebugLog("handleAuth: called", {
      route: t
    }), t) {
      case "login":
        {
          const n = e.get("refreshToken"),
            i = e.get("accessToken"),
            r = e.get("selectedTeamId"),
            s = r === null ? void 0 : Number.parseInt(r, 10),
            o = Number.isNaN(s) ? void 0 : s;
          n && i ? (this.authDebugLog("handleAuth: Storing tokens via login route", {
            hasRefreshToken: !!n,
            hasAccessToken: !!i,
            selectedTeamId: o
          }), this.pendingBrowserLogin = void 0, this.clearLogin(), o !== void 0 && this.setTeamId(o), this.storeAccessRefreshToken(i, n), await this.refreshMembership(), this.emitAuthFlowCompleted({
            completionPath: "deep_link",
            selectedTeamIdPresent: o !== void 0
          }), this.resolveAuthFuture()) : this.pendingBrowserLogin !== void 0 ? (this.authDebugLog("handleAuth: Tokenless login deep link; fetching pending browser session", {
            uuid: this.pendingBrowserLogin.uuid
          }), await this.fetchPendingBrowserLoginSession(this.pendingBrowserLogin, "deep_link")) : this.authDebugLog("handleAuth: Missing tokens in login route", {
            hasRefreshToken: !!n,
            hasAccessToken: !!i
          });
          return;
        }
      case "pay":
        this.authDebugLog("handleAuth: Processing pay route"), this.invalidateStripeProfileCache({
          abortInFlight: !0
        }), await this.refreshAccessToken(), await this.refreshMembership(), this.resolveAuthFuture();
        return;
      default:
        this.authDebugLog("handleAuth: Unknown route", {
          route: t
        });
        return;
    }
  }
  base64URLEncode(e) {
    const t = Ai.wrap(e);
    return vx(t, !1, !0);
  }
  async sha256(e) {
    if (!crypto.subtle) throw new Error("'crypto.subtle' is not available so webviews will not work. This is likely because the editor is not running in a secure context (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");
    const n = new TextEncoder().encode(e);
    return await crypto.subtle.digest("sha-256", n);
  }
  identify(e) {
    this.telemetryService.publicLogCapture("$identify_cursordelimiter_" + e);
  }
  async login(e = "login") {
    return this.authProvider.login(e);
  }
  async loginWithCursor(e) {
    if (this.authDebugLog("login: called", {
      mode: e
    }), e === "dev" || e === "dev-trial" || e === "dev-free" || e === "dev-pro-plus-trial" || e === "dev-ultra" || e === "dev-pro" || e === "dev-enterprise" || e === "dev-pro-plus") {
      this.resetAuthFuture();
      const n = this.cursorCredsService.getBackendUrl(),
        i = ejk(this.cursorCredsService);
      i !== n && this.authDebugLog("login: Switched to local backend for dev login", {
        previousBackendUrl: n,
        backendUrl: i
      });
      let r;
      if (e === "dev-trial" ? r = `${i}/auth/cursor_dev_session_token?plan=pro&trial=true` : e === "dev-free" ? r = `${i}/auth/cursor_dev_session_token?plan=free` : e === "dev-pro-plus-trial" ? r = `${i}/auth/cursor_dev_session_token?plan=pro_plus&trial=true` : e === "dev-pro-plus" ? r = `${i}/auth/cursor_dev_session_token?plan=pro_plus` : e === "dev-ultra" ? r = `${i}/auth/cursor_dev_session_token?plan=ultra` : e === "dev-enterprise" ? r = `${i}/auth/cursor_dev_session_token?plan=enterprise` : e === "dev-pro" ? r = `${i}/auth/cursor_dev_session_token?plan=pro` : r = `${i}/auth/cursor_dev_session_token`, this.devLoginEmail) {
        const s = r.includes("?") ? "&" : "?";
        r += `${s}email=${encodeURIComponent(this.devLoginEmail)}`;
      }
      this.authDebugLog("login: Dev mode polling", {
        pollingEndpoint: r
      });
      try {
        const s = await fetch(r, {
          headers: {
            [jCt]: this.getDesktopBackendClientType()
          }
        });
        if (!s.ok) {
          this.authDebugLog("login: Dev login HTTP error", {
            status: s.status,
            pollingEndpoint: r
          }), this.notifyDevLoginFailed();
          return;
        }
        const o = await s.json();
        o?.accessToken && o?.refreshToken ? (o.authId && this.identify(o.authId), this.authDebugLog("login: Dev login successful, storing tokens"), this.storeAccessRefreshToken(o.accessToken, o.refreshToken), await this.refreshMembership(), this.resolveAuthFuture()) : (this.authDebugLog("login: Dev login response missing tokens", {
          hasAccessToken: !!o?.accessToken,
          hasRefreshToken: !!o?.refreshToken
        }), this.notifyDevLoginFailed());
      } catch (s) {
        const o = s instanceof Error ? s.message : String(s);
        console.error("Dev login failed:", s), this.authDebugLog("login: Dev login failed", {
          error: o
        }), this.notifyDevLoginFailed();
      }
      return;
    }
    if (this.environmentService.enableSmokeTestDriver) throw this.clearLogin(), this.authDebugLog("login: Refusing to start external login flow during smoke tests"), new Error("Refusing to open external login URL during smoke tests");
    const t = await this.loginLink(e);
    this.authDebugLog("login: Opening login link", {
      url: t
    });
    try {
      await this.openerService.open(t, {
        openExternal: !0
      }), await Promise.race([new Promise(n => setTimeout(() => n(!1), 180 * 1e3)), this.handleAuthFuture]);
    } finally {
      this.clearLogin();
    }
  }
  async pay(e, t, n) {
    const i = s => {
      switch (e) {
        case "pro":
          return s !== Ji.FREE && s !== Ji.FREE_TRIAL && s !== Ji.EXPRESS;
        case "pro_plus":
          return s === Ji.PRO_PLUS || s === Ji.ULTRA || s === Ji.ENTERPRISE;
        case "ultra":
          return s === Ji.ULTRA || s === Ji.ENTERPRISE;
        default:
          return e;
      }
    };
    if (this.resetAuthFuture(), this.clearStripe(), this.membershipType() === Ji.EXPRESS && e === "pro") {
      await this.openerService.open(this.cursorCredsService.getSettingsUrl(), {
        openExternal: !0
      }), this.resetAuthFuture();
      return;
    }
    await this.openerService.open(this.cursorCredsService.upgradeToPlanOrGetUrl(e, t, n), {
      openExternal: !0
    }), this.clearStripe();
    const r = rn.setInterval(async () => {
      await this.refreshAuthentication(), i(this.membershipType()) && rn.clearInterval(r);
    }, 200);
    this.clearStripe = () => {
      rn.clearInterval(r);
    }, await Promise.race([new Promise(s => setTimeout(() => s(!1), 180 * 1e3))]), rn.clearInterval(r), this.resetAuthFuture();
  }
  async tryImmediateUpgrade(e) {
    const t = await this.getAccessToken(),
      n = this.cursorCredsService.getBackendUrl();
    if (!t) throw new Error("Not authenticated");
    const i = await fetch(`${n}/auth/start-subscription-now`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${t}`,
        "Content-Type": "application/json",
        [qKi]: "desktop",
        [jCt]: this.getDesktopBackendClientType()
      },
      body: JSON.stringify({
        tier: e
      })
    });
    if (!i.ok) {
      const s = new Error(`Subscription upgrade failed: ${i.status} ${i.statusText}`);
      throw s.status = i.status, s;
    }
    const r = await i.json();
    return r.success && !r.invoiceUrl && (this.invalidateStripeProfileCache({
      abortInFlight: !0
    }), await new Promise(s => setTimeout(s, 1e3)), await this.refreshAuthentication()), r;
  }
  getAuthIdFromToken(e) {
    return this.authProvider.getAuthIdFromToken(e);
  }
  get authProvider() {
    return this.xaiIdentityMode ? (this.xaiIdentityAuthProvider ??= this.createXaiIdentityAuthProvider(), this.xaiIdentityAuthProvider) : (this.cursorAuthProvider ??= {
      id: "cursor",
      refreshMarginMs: b8m,
      login: e => this.loginWithCursor(e),
      refreshAccessToken: e => this._performAccessTokenRefresh(e),
      revokeSession: e => this.revokeCursorSession(e),
      getAuthIdFromToken: y8m
    }, this.cursorAuthProvider);
  }
  createXaiIdentityAuthProvider() {
    return this._register(new jGk(this.xaiIdentityService, {
      storedAccessToken: () => this.accessToken(),
      hasStoredXaiSession: () => this.refreshToken() === I2a,
      storeXaiSession: ({
        accessToken: e,
        email: t
      }) => {
        this.storeAccessRefreshToken(e, I2a), this.storeEmailAndSignUpType(t, Vq.UNKNOWN);
      },
      endLocalSession: () => void this.logout()
    }, this.notificationService, this.logService));
  }
  readXaiIdentityPolicy() {
    return this.configurationService.inspect(k8m).policyValue === !0;
  }
  onDidChangeXaiIdentityPolicy() {
    const e = this.readXaiIdentityPolicy();
    e !== this.xaiIdentityMode && (this.authDebugLog("xaiIdentity: sign-in mode changed by policy", {
      enabled: e
    }), this.xaiIdentityMode = e, this.dropSessionFromOtherSignInMode(), e ? this.xaiIdentityAuthProvider ??= this.createXaiIdentityAuthProvider() : this.xaiIdentityAuthProvider && (this._store.delete(this.xaiIdentityAuthProvider), this.xaiIdentityAuthProvider = void 0));
  }
  dropSessionFromOtherSignInMode() {
    const e = this.refreshToken();
    !e || e === I2a === this.xaiIdentityMode || (this.authDebugLog("xaiIdentity: dropped a session from the other sign-in mode", {
      xaiIdentityMode: this.xaiIdentityMode
    }), this.resetTeamPolicyEnforcementState(), this.clearLocalSession("xaiIdentity"));
  }
  accessTokenRefreshMarginMs() {
    return this.authProvider.refreshMarginMs;
  }
  async _performAccessTokenRefresh(e) {
    let t;
    try {
      const n = this.accessToken();
      if (n && !e && new Date(OFt(n).exp * 1e3).getTime() - Date.now() > this.accessTokenRefreshMarginMs()) {
        this.authDebugLog("refreshAccessToken: Token not expired, skipping refresh");
        return;
      }
      const i = this.refreshToken();
      if (this.authDebugLog("refreshAccessToken: Token state", {
        hasOrigAccessToken: !!n,
        hasRefreshToken: !!i,
        forceRefresh: e
      }), i) {
        this.authDebugLog("refreshAccessToken: Fetching new token");
        const r = new AbortController();
        t = setTimeout(() => r.abort(), 2e4);
        const s = {
            method: "POST",
            headers: {
              "content-type": "application/json",
              [jCt]: this.getDesktopBackendClientType(),
              ...this.mdmSignInPolicyHeaders()
            },
            body: JSON.stringify({
              grant_type: "refresh_token",
              client_id: this.cursorCredsService.getCredentials().authClientId,
              refresh_token: i
            }),
            signal: r.signal
          },
          o = `${this.cursorCredsService.getCredentials().backendUrl}/oauth/token`,
          a = await fetch(o, s);
        if (clearTimeout(t), a instanceof Error) throw this.authDebugLog("refreshAccessToken: Fetch error", {
          error: String(a)
        }), new Error("Failed to refresh access token");
        console.log("successfully refreshed access token!");
        const c = await a.json();
        c.shouldLogout === !0 ? (this.authDebugLog("refreshAccessToken: Server requested logout", {
          error: c.error
        }), c.error === g8m && this.showSignInPolicyViolationError(), this.logout()) : (this.authDebugLog("refreshAccessToken: Storing new tokens"), this.storeAccessRefreshToken(c.access_token, c.access_token)), this.authDebugLog("refreshAccessToken: Completed successfully");
      } else this.authDebugLog("refreshAccessToken: No refresh token available");
    } catch (n) {
      console.error(n), this.authDebugLog("refreshAccessToken: Error", {
        error: String(n),
        errorType: n instanceof Error ? n.constructor.name : typeof n
      });
    } finally {
      t && clearTimeout(t);
    }
  }
  _startMembershipRefreshLoop() {
    this._membershipRefreshPoller = this._register(new qq(e => this.refreshMembership(e), {
      focusedIntervalMs: 60 * 1e3,
      unfocusedIntervalMs: 600 * 1e3,
      maxIntervalMs: 900 * 1e3,
      focus: this.hostService,
      getErrorBackoffMs: e => iMo(e, {
        defaultDelayMs: x2a
      }),
      isCancellation: e => $2(e),
      onTickError: e => {
        $2(e) || this.logService.error("Failed to refresh membership, scheduling next attempt", {
          error: e
        });
      },
      context: rn
    })), this._membershipRefreshPoller.start();
  }
  async signup() {
    await this.login("signup");
  }
  async settings() {
    await this.openerService.open(this.cursorCredsService.getSettingsUrl(), {
      openExternal: !0
    });
  }
  async backgroundAgentSettings() {
    await this.openerService.open(this.cursorCredsService.getBackgroundAgentSettingsUrl(), {
      openExternal: !0
    });
  }
  async integrations() {
    await this.openerService.open(this.cursorCredsService.getIntegrationsUrl(), {
      openExternal: !0
    });
  }
  async refreshAuthentication() {
    (await this.getAccessToken()) || (await this.refreshAccessToken()), await this.refreshMembership();
  }
  isAuthenticated() {
    const e = this.accessToken(),
      t = this.refreshToken();
    return this.scheduleTeamPolicyCheck(), !!(e && t);
  }
  scheduleTeamPolicyCheck() {
    this.hasScheduledTeamPolicyCheck || (this.hasScheduledTeamPolicyCheck = !0, setTimeout(() => {
      this.hasScheduledTeamPolicyCheck = !1, this.runTeamPolicyCheck();
    }, 3e3));
  }
  runTeamPolicyCheck() {
    const e = oGk({
      hasAllowedTeamPolicy: this.mdmSignInPolicy() !== void 0,
      hasWorkspaceTeamEnforcement: this.workspaceTeamId !== void 0,
      hasRefreshedMembership: this.hasRefreshedMembership,
      hasCachedTeamMembership: (this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds?.length ?? 0) > 0,
      consecutiveMembershipFailures: this.consecutiveMembershipFailures,
      maxMembershipFailures: this.MAX_CONSECUTIVE_MEMBERSHIP_FAILURES,
      deferralStartedAt: this.teamPolicyDeferralStartedAt,
      now: Date.now(),
      maxDeferralMs: this.MAX_TEAM_POLICY_DEFERRAL_MS
    });
    if (this.teamPolicyDeferralStartedAt = e.deferralStartedAt, e.action === "defer") {
      this.authDebugLog("runTeamPolicyCheck: membership not yet refreshed, deferring enforcement"), this.scheduleTeamPolicyCheck();
      return;
    }
    this.isAllowedByTeamPolicy() && this.isInTeamIfEnforced();
  }
  mdmSignInPolicy() {
    const e = t => this.configurationService.inspect(t).policyValue;
    return mGk({
      enforced: e("cursorAuth.signInEnforcement"),
      allowedOrganizationIdsCsv: e("cursorAuth.allowedOrganizationIds"),
      allowedTeamIdsCsv: e("cursorAuth.allowedTeamIds"),
      legacyAllowedTeamIdPolicyCsv: e(Slt.AllowedTeamIdConfigKey),
      legacyAllowedTeamIdMergedCsv: this.configurationService.getValue(Slt.AllowedTeamIdConfigKey),
      allowedLoginEmailsCsv: e("cursorAuth.allowedLoginEmails"),
      allowedLoginDomainsCsv: e("cursorAuth.allowedLoginDomains")
    });
  }
  mdmSignInPolicyHeaders() {
    const e = this.mdmSignInPolicy();
    return e === void 0 ? {} : {
      [lGk]: fGk(e)
    };
  }
  showSignInPolicyViolationError() {
    this.notificationService.notify({
      severity: _i.Error,
      message: f8m
    }), this.uiOverlayService.showErrorMetadata({
      case: "auth",
      source: "other",
      error: new Mb({
        error: uo.NOT_LOGGED_IN,
        isExpected: !0,
        details: {
          title: "Sign-in restricted",
          detail: f8m,
          shouldShowImmediateError: !0,
          isRetryable: !1,
          showRequestId: !1
        }
      })
    });
  }
  resetTeamPolicyEnforcementState() {
    this.hasRefreshedMembership = !1, this.teamPolicyDeferralStartedAt = void 0, this.consecutiveMembershipFailures = 0, this.teamPrivacyModeTeamIds = void 0, this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds?.length !== 0 && (this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "teamIds", []), this.notifyTeamIdsChangedEmitter([]));
  }
  onAccessTokenStored(e, t) {
    cGk({
      previousAuthId: e !== void 0 ? this.getAuthIdFromToken(e) : void 0,
      newAuthId: this.getAuthIdFromToken(t)
    }) && this.resetTeamPolicyEnforcementState();
  }
  isAllowedByTeamPolicy() {
    this.authDebugLog("isAllowedByTeamPolicy: called");
    const e = this.mdmSignInPolicy();
    if (e === void 0) return this.authDebugLog("isAllowedByTeamPolicy: Policy not set, allowing"), !0;
    const t = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds,
      n = this.storageService.get(n3n, -1),
      i = vGk({
        policy: e,
        userEmail: n,
        userTeamIds: t,
        userOrganizationIds: void 0
      }),
      r = i !== "deny";
    if (this.authDebugLog("isAllowedByTeamPolicy: Comparison result", {
      userTeamIds: t,
      hasEmail: n !== void 0 && n.length > 0,
      policyEnforced: e.enforced,
      verdict: i,
      willLogout: r === !1
    }), r === !1) {
      const s = Date.now(),
        o = s - this.lastErrorShownTime,
        a = o >= this.ERROR_COOLDOWN_MS;
      this.authDebugLog("isAllowedByTeamPolicy: User not allowed", {
        currentTime: s,
        lastErrorShownTime: this.lastErrorShownTime,
        timeSinceLastError: o,
        errorCooldownMs: this.ERROR_COOLDOWN_MS,
        shouldLogout: a
      }), a && (this.lastErrorShownTime = s, this.authDebugLog("isAllowedByTeamPolicy: Logging out user due to MDM sign-in policy violation"), this.showSignInPolicyViolationError(), this.logout());
    } else this.uiOverlayService.errorMetadata.value.case === "auth" && this.uiOverlayService.closeErrorMetadata();
    return r;
  }
  isInTeamIfEnforced() {
    this.authDebugLog("isInTeamIfEnforced: called");
    const e = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds,
      t = !!(this.workspaceTeamId === void 0 || this.workspaceTeamId !== void 0 && e?.includes(this.workspaceTeamId));
    if (this.authDebugLog("isInTeamIfEnforced: Check result", {
      workspaceTeamId: this.workspaceTeamId,
      userTeamIds: e,
      result: t,
      willLogout: t === !1
    }), t === !1) {
      const n = Date.now(),
        i = n - this.lastErrorShownTime,
        r = i >= this.ERROR_COOLDOWN_MS;
      this.authDebugLog("isInTeamIfEnforced: User not in required team", {
        currentTime: n,
        lastErrorShownTime: this.lastErrorShownTime,
        timeSinceLastError: i,
        errorCooldownMs: this.ERROR_COOLDOWN_MS,
        shouldLogout: r
      }), r && (this.lastErrorShownTime = n, this.authDebugLog("isInTeamIfEnforced: Logging out user due to workspace team enforcement violation"), this.uiOverlayService.showErrorMetadata({
        case: "auth",
        source: "other",
        error: new Mb({
          error: uo.NOT_LOGGED_IN,
          isExpected: !0,
          details: {
            title: "Not in Cursor Enterprise team",
            detail: `This repository requires that you belong to the companies Cursor Enterprise account to use AI features.
Please ensure you are logged in to the correct account to continue`,
            shouldShowImmediateError: !0,
            isRetryable: !1,
            showRequestId: !1
          }
        })
      }), this.logout());
    } else this.uiOverlayService.errorMetadata.value.case === "auth" && this.uiOverlayService.closeErrorMetadata();
    return t;
  }
  setCppSessionId(e) {
    this.cppSessionId = e;
  }
  getDesktopBackendClientType() {
    return this.environmentService.isGlass ? "glass" : "ide";
  }
  getRawAuthFetchHeaders(e) {
    const t = this.reactivePrivacyMode(),
      n = {
        [a_n]: Gyi(),
        [jCt]: this.getDesktopBackendClientType(),
        [qKi]: this.productService.version,
        [jKi]: GKi(t),
        [VKi]: (this.eligibleForSnippetLearning() && t === !1).toString()
      },
      i = this.getTeamId();
    return i !== void 0 && (n[zKi] = i.toString()), e !== void 0 && (n.Authorization = `Bearer ${e}`), n;
  }
  async createExpressMandateReauthorizationSession() {
    const e = await this.getAccessToken(),
      t = await fetch(`${this.cursorCredsService.getBackendUrl()}/auth/create-express-mandate-reauthorization-session`, {
        method: "POST",
        headers: this.getRawAuthFetchHeaders(e),
        signal: AbortSignal.timeout(VGk)
      });
    if (!t.ok) throw new Error(`Failed to create mandate reauthorization session: ${t.status}`);
    const n = await t.json();
    if (typeof n != "object" || n === null || !("checkoutUrl" in n) || typeof n.checkoutUrl != "string") throw new Error("Mandate reauthorization response is missing checkoutUrl");
    return n.checkoutUrl;
  }
  async getAccessToken() {
    this.authDebugLog("getAccessToken: called");
    const e = this.accessToken();
    if (this.authDebugLog("getAccessToken: accessToken check", {
      hasAccessToken: e !== void 0
    }), e === void 0) {
      this.authDebugLog("getAccessToken: No access token found, returning undefined");
      return;
    }
    const t = new Date(),
      n = OFt(e),
      i = new Date(n.exp * 1e3),
      r = i.getTime(),
      s = t.getTime(),
      o = r - s,
      a = r < s + this.accessTokenRefreshMarginMs();
    if (this.authDebugLog("getAccessToken: Token expiration check", {
      expirationDate: i.toISOString(),
      currentTime: t.toISOString()
    }), a) {
      this.authDebugLog("getAccessToken: Token expired or expiring, refreshing"), await this.refreshAccessToken();
      const c = this.accessToken();
      return this.authDebugLog("getAccessToken: Token refreshed", {
        hasNewAccessToken: c !== void 0
      }), c;
    } else {
      const c = new Date(i.getTime() - this.accessTokenRefreshMarginMs());
      this.scheduleAccessTokenRefresh(c);
    }
    return e;
  }
  setCommonHeaders(e) {
    const t = pOe({
      isGlass: this.environmentService.isGlass ?? !1,
      storageService: this.storageService
    });
    cXv({
      req: e,
      machineId: this._machineId ?? this.telemetryService.machineId,
      macMachineId: this._macMachineId ?? this.telemetryService.macMachineId,
      base64Fn: n => vx(Ai.wrap(n), !1, !0),
      cursorVersion: this.productService.version,
      cursorCommit: this.isAnysphereUser() ? this.productService.commit ?? this.productService.devCommit ?? this.productService.nightlyCommit : void 0,
      privacyMode: this.reactivePrivacyMode(),
      eligibleForSnippetLearning: this.eligibleForSnippetLearning(),
      sessionId: this.cppSessionId,
      isAnysphereUser: this.isAnysphereUser(),
      clientType: this.getDesktopBackendClientType(),
      clientLayout: t,
      clientOs: Bfe,
      clientArch: Ffe,
      localCliMode: Dc.localMode
    });
  }
  async adminBlocklistPath() {
    const e = await this.pathService.userHome();
    return Ae.joinPath(e, this.productService.dataFolderName, "blocklist");
  }
  async adminUnifiedJsonBlocklistPath() {
    const e = await this.pathService.userHome();
    return Ae.joinPath(e, this.productService.dataFolderName, "unified_repo_list.json");
  }
  _startRepoBlocklistRefreshLoop() {
    const e = new qq(() => this.pollRepoBlocklist(), {
      ...qGk,
      focus: this.hostService,
      context: rn
    });
    this._repoBlocklistPoller.value = e, e.start();
  }