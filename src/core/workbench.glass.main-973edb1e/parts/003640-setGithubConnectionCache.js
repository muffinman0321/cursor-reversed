setGithubConnectionCache(t, e) {
    this.githubConnectionCache.change({
      isConnected: t,
      lastCheckedAt: e
    });
  }
  reconcilePrivacyMode() {
    try {
      this.storageService.get(IJa, -1) === "true" && this.reactivePrivacyMode() !== !0 && this._reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !0);
    } catch (t) {
      console.error(t);
    }
  }
  parsePrivacyModeFromStorage() {
    try {
      const t = this.storageService.get(xJa, -1);
      return t ? Iqa.fromJsonString(t).privacyMode : uu.UNSPECIFIED;
    } catch (t) {
      return console.error(t), uu.NO_STORAGE;
    }
  }
  reactiveServerPrivacyMode() {
    return Ixk({
      mirrored: this._reactiveStorageService.applicationUserPersistentStorage.serverPrivacyMode,
      durable: this.parsePrivacyModeFromStorage()
    });
  }
  async fetchFullStripeProfile(t, e) {
    let n = await this.getAccessToken();
    if (t.throwIfAborted(), !n) return;
    const i = async s => fetch(`${this.cursorCredsService.getBackendUrl()}/auth/full_stripe_profile`, {
      signal: t,
      headers: this.getRawAuthFetchHeaders(s)
    });
    let r = await i(n);
    return r.status === 401 && e && (this.authDebugLog("fetchFullStripeProfile: refreshing access token after 401"), await this.refreshAccessToken(!0), t.throwIfAborted(), n = await this.getAccessToken(), t.throwIfAborted(), n && (r = await i(n))), SAf("full_stripe_profile", r), await r.json();
  }
  async fetchLegacyStripeProfile(t) {
    const e = await this.getAccessToken();
    if (t.throwIfAborted(), !e) return;
    const n = await fetch(`${this.cursorCredsService.getBackendUrl()}/auth/stripe_profile`, {
      signal: t,
      headers: this.getRawAuthFetchHeaders(e)
    });
    if (n.status === 404) return;
    SAf("stripe_profile", n);
    const i = await n.json();
    return typeof i == "string" ? {
      membershipType: Ur.PRO,
      paymentId: i
    } : void 0;
  }
  clearLocalSession(t) {
    this.refreshTokenTimeout.clear(), this.storageService.store(TJa, null, -1, 1), this.clearAuthTokensAndMembership(), this.storageService.store(zns, null, -1, 1), this.storeServerPrivacyMode(uu.UNSPECIFIED), this.clearStoredEmailAndSignUpType(), this.clearCachedScopedAccount(), this.jobRoleCache = void 0, this._teamsFetch.invalidate({
      abortInFlight: !0
    }), this.invalidateStripeProfileCache({
      abortInFlight: !0
    }), this._teamPrivacyMode.invalidate(), this.abortInFlightGetMe(), this._membershipRefreshPoller?.resetBackoff(), this.notifySubscriptionChangedListeners(Ur.FREE, Ur.FREE), this.notifySubscriptionChangedEmitter(Ur.FREE), this.notifyLoginChangedListeners(!1), this.setTeamId(void 0), this.authDebugLog(`${t}: Cleared tokens and storage`), this.refreshMembership();
  }
  async revokeCursorSession(t) {
    await fetch(`${this.cursorCredsService.getBackendUrl()}/auth/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${t}`,
        [xzt]: this.getDesktopBackendClientType()
      }
    });
  }
  shouldHaveGhostModeFromEnterprise() {
    return this.isTeamsPrivacyModeOn();
  }
  async setServerRecordedPrivacyMode({
    privacyModeEnabled: t,
    newOnboardingDone: e,
    newChangeManagementDone: n,
    eligibleForSnippetLearning: i,
    timestampOfOnboarding: r,
    timestampOfChangeManagement: s
  }) {
    await (await this.authClient()).setPrivacyMode({
      machineIdentifier: this._machineId,
      privacyModeEnabled: t,
      newOnboardingDone: e,
      newChangeManagementDone: n,
      eligibleForSnippetLearning: i && t === !1,
      timestampOfOnboarding: r ? BigInt(r) : void 0,
      timestampOfChangeManagement: s ? BigInt(s) : void 0
    });
  }
  privacyMode() {
    return ws(() => this.reactivePrivacyMode());
  }
  reactivePrivacyMode() {
    const t = this.noStorageModeEnabledOrTooCloseToOnboarding();
    return this.isPrivateInferenceEnabled() ? !0 : this.reactiveMembershipType() === Ur.ENTERPRISE ? this.shouldHaveGhostModeFromEnterprise().privacyModeForced ? (this.isTeamPrivacyModeFetched && this._reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !0), !0) : this.isTeamPrivacyModeFetched ? !1 : t : Exk(t, this.reactiveServerPrivacyMode());
  }
  granularPrivacyModeRawEnum() {
    return this.isPrivateInferenceEnabled() ? uu.NO_STORAGE : this.userPrivacyModeRawEnum();
  }
  userPrivacyModeRawEnum() {
    if (this.reactiveMembershipType() === Ur.ENTERPRISE) return this.shouldHaveGhostModeFromEnterprise().privacyMode;
    const t = this.reactiveServerPrivacyMode();
    switch (t) {
      case uu.UNSPECIFIED:
        return this.inferPrivacyModeFromLegacyValues();
      default:
        return t;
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
  async requestTeamPrivacyMode(t, e) {
    const n = await this.dashboardClient();
    e.throwIfAborted();
    const i = await n.getTeamPrivacyModeForced(new BWa({
      teamId: t
    }), {
      headers: bh(xi()),
      signal: e
    });
    return {
      privacyModeForced: i.privacyModeForced,
      privacyMode: i.privacyMode
    };
  }
  async getTeams(t) {
    if (t?.signal?.throwIfAborted(), this.authDebugLog("getTeams: called", {
      forceRefresh: t?.forceRefresh ?? !1
    }), !this.accessToken()) return this.authDebugLog("getTeams: no access token, returning empty"), [];
    try {
      const e = !t?.forceRefresh && this._teamsFetch.hasFreshValue(),
        n = await this._teamsFetch.get(i => this.fetchTeamsFromServer(i), t);
      return e && this.authDebugLog("getTeams: served from short-lived cache", {
        teamCount: n.length
      }), n;
    } catch (e) {
      throw xP(e) || this.authDebugLog("getTeams: error", {
        error: String(e),
        errorType: e instanceof Error ? e.constructor.name : typeof e
      }), e;
    }
  }
  async fetchTeamsFromServer(t) {
    const e = await this.dashboardClient();
    t.throwIfAborted();
    try {
      const n = await e.getTeams(new PZr({}), {
        headers: bh(xi()),
        signal: t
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
      if (n instanceof Ts && (n.code === tr.NotFound || n.rawMessage.includes("404"))) return this.logService.warn("GetTeams is unavailable on this pre-teams backend"), this.authDebugLog("getTeams: 404, using pre-teams backend", {
        error: String(n)
      }), [];
      throw n;
    }
  }
  isPrivateInferenceEnabled() {
    return this.privateInferenceEnablementService.reactiveStoredEnablement() === "enabled";
  }
  refreshRepoBlocklistIfActiveTeamChanged() {
    const t = this.getTeamId();
    t !== this._repoBlocklistTeamId && (this._repoBlocklistTeamId = t, this.pollRepoBlocklist());
  }
  hasSameTeamMembership(t, e) {
    return t.length === e.length && e.every(n => t.includes(n));
  }
  async resolveTeamDisplayNameFallbacks(t, e) {
    if (e !== void 0) try {
      const i = (await this.getTeams()).find(r => r.id === e)?.name?.trim();
      if (i) return i;
    } catch {}
    try {
      const i = (await this.fetchGetMe(t, new jqt({}))).teamName?.trim();
      return i && i.length > 0 ? i : void 0;
    } catch {
      return;
    }
  }
  async resolveTeamDisplayName(t, e, n) {
    const i = n?.trim();
    if (i) return i;
    if (e !== void 0) return this.resolveTeamDisplayNameFallbacks(t, e);
  }
  fetchGetMe(t, e) {
    return this.fetchGetMeCoalesced(e, n => t.getMe(e, {
      signal: n
    }));
  }
  clearCachedScopedAccount() {
    this.storageService.remove(Kns, -1), this.storageService.remove(Yns, -1);
  }
  observeAccountClosed() {
    this.clearCachedScopedAccount(), this._onDidObserveAccountClosed.fire();
  }
  cacheScopedProfile(t, e) {
    const n = CWl(t.firstName, t.lastName);
    if (n.length > 0 && t.authId.length > 0) {
      const r = {
        authId: t.authId,
        displayName: n,
        pictureUrl: t.pictureUrl
      };
      this.storageService.store(Kns, r, -1, 1);
    }
    const i = t.teamName.trim();
    if (e !== void 0 && i.length > 0) {
      const r = {
        teamId: e,
        name: i
      };
      this.storageService.store(Yns, r, -1, 1);
    }
  }
  authDebugLog(t, e) {
    if (!this._authDebugEnabled) return;
    const n = this.outputService.getChannel(this.authDebugOutputChannelId);
    if (!n) return;
    const i = new Date().toISOString(),
      r = e ? `[${i}] ${t} ${JSON.stringify(e)}` : `[${i}] ${t}`;
    n.append(r + `
`);
  }
  notifyDevLoginFailed() {
    this.notificationService.notify({
      severity: ii.Error,
      message: iNv
    });
  }
  getAuthDebugOutputChannelId() {
    return this.authDebugOutputChannelId;
  }
  async getCurrentRepoUrl() {
    try {
      const t = this.workspaceContextService.getWorkspace().folders;
      if (t.length === 0) return;
      const n = t[0].uri.fsPath;
      return await this.gitContextService.getGitUpstreamURL(n);
    } catch (t) {
      this.logService.warn("Failed to get current repository URL:", t);
      return;
    }
  }
  async getSlackInstallUrl() {
    const t = await this.dashboardClient(),
      e = this.getTeamId(),
      n = await this.getCurrentRepoUrl();
    try {
      return (await t.getSlackInstallUrl(new iGa({
        teamId: e,
        repoUrl: n
      }), {
        headers: bh(xi())
      })).url;
    } catch (i) {
      throw console.error("Failed to get Slack install URL:", i), i;
    }
  }
  async getEmailAndSignUpType() {
    const t = this.storageService.get(DTi, -1),
      e = this.storageService.get(Vns, -1);
    if (t && t !== "" && e) {
      const o = Object.values(cie).includes(e) ? e : cie.UNKNOWN;
      return {
        email: t,
        signUpType: o
      };
    }
    if (!this.isAuthenticated()) return {
      email: void 0,
      signUpType: cie.UNKNOWN
    };
    const n = xi(),
      r = await (await this.authClient()).getEmail({}, {
        headers: bh(n)
      });
    let s = cie.UNKNOWN;
    switch (r.signUpType) {
      case _3t.AUTH_0:
        s = cie.AUTH_0;
        break;
      case _3t.GOOGLE:
        s = cie.GOOGLE;
        break;
      case _3t.GITHUB:
        s = cie.GITHUB;
        break;
      case _3t.WORKOS:
        s = cie.WORKOS;
        break;
      case _3t.GROK:
        s = cie.GROK;
        break;
      case _3t.X:
        s = cie.X;
        break;
    }
    return this.storeEmailAndSignUpType(r.email, s), {
      email: r.email,
      signUpType: s
    };
  }
  async fetchJobRole(t) {
    if (!t?.forceRefresh && this.jobRoleCache !== void 0) return this.jobRoleCache.value;
    if (this.isAuthenticated()) try {
      const n = await (await this.authClient()).getEmail({}, {
          headers: bh(xi())
        }),
        i = n.jobRole && n.jobRole.length > 0 ? n.jobRole : void 0;
      return this.jobRoleCache = {
        value: i
      }, i;
    } catch (e) {
      this.authDebugLog("fetchJobRole: RPC failed, returning undefined", {
        error: String(e)
      });
      return;
    }
  }
  resetAuthFuture() {
    this.handleAuthFuture = new Promise((t, e) => {
      this.resolveAuthFuture = t;
    });
  }
  currentAuthFlowSurface() {
    return YVe({
      isGlass: this.environmentService.isGlass === !0,
      storageService: this.storageService
    });
  }
  emitAuthFlowStarted(t) {
    this._onDidAuthFlowStarted.fire({
      loginFlowId: t.loginFlowId,
      mode: t.mode,
      surface: this.currentAuthFlowSurface(),
      supportsSelectedTeamLogin: t.supportsSelectedTeamLogin,
      copyLinkFlow: t.copyLinkFlow
    });
  }
  emitAuthFlowCompleted(t) {
    this._onDidAuthFlowCompleted.fire({
      completionPath: t.completionPath,
      selectedTeamIdPresent: t.selectedTeamIdPresent
    });
  }
  async handleAuth(t) {
    const e = t.get("route");
    switch (this.authDebugLog("handleAuth: called", {
      route: e
    }), e) {
      case "login":
        {
          const n = t.get("refreshToken"),
            i = t.get("accessToken"),
            r = t.get("selectedTeamId"),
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
          route: e
        });
        return;
    }
  }
  base64URLEncode(t) {
    const e = Ar.wrap(t);
    return e2(e, !1, !0);
  }
  async sha256(t) {
    if (!crypto.subtle) throw new Error("'crypto.subtle' is not available so webviews will not work. This is likely because the editor is not running in a secure context (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");
    const n = new TextEncoder().encode(t);
    return await crypto.subtle.digest("sha-256", n);
  }
  identify(t) {
    this.telemetryService.publicLogCapture("$identify_cursordelimiter_" + t);
  }
  async login(t = "login") {
    return this.authProvider.login(t);
  }
  async loginWithCursor(t) {
    if (this.authDebugLog("login: called", {
      mode: t
    }), t === "dev" || t === "dev-trial" || t === "dev-free" || t === "dev-pro-plus-trial" || t === "dev-ultra" || t === "dev-pro" || t === "dev-enterprise" || t === "dev-pro-plus") {
      this.resetAuthFuture();
      const n = this.cursorCredsService.getBackendUrl(),
        i = zDI(this.cursorCredsService);
      i !== n && this.authDebugLog("login: Switched to local backend for dev login", {
        previousBackendUrl: n,
        backendUrl: i
      });
      let r;
      if (t === "dev-trial" ? r = `${i}/auth/cursor_dev_session_token?plan=pro&trial=true` : t === "dev-free" ? r = `${i}/auth/cursor_dev_session_token?plan=free` : t === "dev-pro-plus-trial" ? r = `${i}/auth/cursor_dev_session_token?plan=pro_plus&trial=true` : t === "dev-pro-plus" ? r = `${i}/auth/cursor_dev_session_token?plan=pro_plus` : t === "dev-ultra" ? r = `${i}/auth/cursor_dev_session_token?plan=ultra` : t === "dev-enterprise" ? r = `${i}/auth/cursor_dev_session_token?plan=enterprise` : t === "dev-pro" ? r = `${i}/auth/cursor_dev_session_token?plan=pro` : r = `${i}/auth/cursor_dev_session_token`, this.devLoginEmail) {
        const s = r.includes("?") ? "&" : "?";
        r += `${s}email=${encodeURIComponent(this.devLoginEmail)}`;
      }
      this.authDebugLog("login: Dev mode polling", {
        pollingEndpoint: r
      });
      try {
        const s = await fetch(r, {
          headers: {
            [xzt]: this.getDesktopBackendClientType()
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
    const e = await this.loginLink(t);
    this.authDebugLog("login: Opening login link", {
      url: e
    });
    try {
      await this.openerService.open(e, {
        openExternal: !0
      }), await Promise.race([new Promise(n => setTimeout(() => n(!1), 180 * 1e3)), this.handleAuthFuture]);
    } finally {
      this.clearLogin();
    }
  }
  async pay(t, e, n) {
    const i = s => {
      switch (t) {
        case "pro":
          return s !== Ur.FREE && s !== Ur.FREE_TRIAL && s !== Ur.EXPRESS;
        case "pro_plus":
          return s === Ur.PRO_PLUS || s === Ur.ULTRA || s === Ur.ENTERPRISE;
        case "ultra":
          return s === Ur.ULTRA || s === Ur.ENTERPRISE;
        default:
          return t;
      }
    };
    if (this.resetAuthFuture(), this.clearStripe(), this.membershipType() === Ur.EXPRESS && t === "pro") {
      await this.openerService.open(this.cursorCredsService.getSettingsUrl(), {
        openExternal: !0
      }), this.resetAuthFuture();
      return;
    }
    await this.openerService.open(this.cursorCredsService.upgradeToPlanOrGetUrl(t, e, n), {
      openExternal: !0
    }), this.clearStripe();
    const r = Ut.setInterval(async () => {
      await this.refreshAuthentication(), i(this.membershipType()) && Ut.clearInterval(r);
    }, 200);
    this.clearStripe = () => {
      Ut.clearInterval(r);
    }, await Promise.race([new Promise(s => setTimeout(() => s(!1), 180 * 1e3))]), Ut.clearInterval(r), this.resetAuthFuture();
  }
  async tryImmediateUpgrade(t) {
    const e = await this.getAccessToken(),
      n = this.cursorCredsService.getBackendUrl();
    if (!e) throw new Error("Not authenticated");
    const i = await fetch(`${n}/auth/start-subscription-now`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${e}`,
        "Content-Type": "application/json",
        [Pns]: "desktop",
        [xzt]: this.getDesktopBackendClientType()
      },
      body: JSON.stringify({
        tier: t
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
  getAuthIdFromToken(t) {
    return this.authProvider.getAuthIdFromToken(t);
  }
  get authProvider() {
    return this.xaiIdentityMode ? (this.xaiIdentityAuthProvider ??= this.createXaiIdentityAuthProvider(), this.xaiIdentityAuthProvider) : (this.cursorAuthProvider ??= {
      id: "cursor",
      refreshMarginMs: $4b,
      login: t => this.loginWithCursor(t),
      refreshAccessToken: t => this._performAccessTokenRefresh(t),
      revokeSession: t => this.revokeCursorSession(t),
      getAuthIdFromToken: H4b
    }, this.cursorAuthProvider);
  }
  createXaiIdentityAuthProvider() {
    return this._register(new ODI(this.xaiIdentityService, {
      storedAccessToken: () => this.accessToken(),
      hasStoredXaiSession: () => this.refreshToken() === xtu,
      storeXaiSession: ({
        accessToken: t,
        email: e
      }) => {
        this.storeAccessRefreshToken(t, xtu), this.storeEmailAndSignUpType(e, cie.UNKNOWN);
      },
      endLocalSession: () => void this.logout()
    }, this.notificationService, this.logService));
  }
  readXaiIdentityPolicy() {
    return this.configurationService.inspect(G4b).policyValue === !0;
  }
  onDidChangeXaiIdentityPolicy() {
    const t = this.readXaiIdentityPolicy();
    t !== this.xaiIdentityMode && (this.authDebugLog("xaiIdentity: sign-in mode changed by policy", {
      enabled: t
    }), this.xaiIdentityMode = t, this.dropSessionFromOtherSignInMode(), t ? this.xaiIdentityAuthProvider ??= this.createXaiIdentityAuthProvider() : this.xaiIdentityAuthProvider && (this._store.delete(this.xaiIdentityAuthProvider), this.xaiIdentityAuthProvider = void 0));
  }
  dropSessionFromOtherSignInMode() {
    const t = this.refreshToken();
    !t || t === xtu === this.xaiIdentityMode || (this.authDebugLog("xaiIdentity: dropped a session from the other sign-in mode", {
      xaiIdentityMode: this.xaiIdentityMode
    }), this.resetTeamPolicyEnforcementState(), this.clearLocalSession("xaiIdentity"));
  }
  accessTokenRefreshMarginMs() {
    return this.authProvider.refreshMarginMs;
  }
  async _performAccessTokenRefresh(t) {
    let e;
    try {
      const n = this.accessToken();
      if (n && !t && new Date(Wpn(n).exp * 1e3).getTime() - Date.now() > this.accessTokenRefreshMarginMs()) {
        this.authDebugLog("refreshAccessToken: Token not expired, skipping refresh");
        return;
      }
      const i = this.refreshToken();
      if (this.authDebugLog("refreshAccessToken: Token state", {
        hasOrigAccessToken: !!n,
        hasRefreshToken: !!i,
        forceRefresh: t
      }), i) {
        this.authDebugLog("refreshAccessToken: Fetching new token");
        const r = new AbortController();
        e = setTimeout(() => r.abort(), 2e4);
        const s = {
            method: "POST",
            headers: {
              "content-type": "application/json",
              [xzt]: this.getDesktopBackendClientType(),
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
        if (clearTimeout(e), a instanceof Error) throw this.authDebugLog("refreshAccessToken: Fetch error", {
          error: String(a)
        }), new Error("Failed to refresh access token");
        console.log("successfully refreshed access token!");
        const l = await a.json();
        l.shouldLogout === !0 ? (this.authDebugLog("refreshAccessToken: Server requested logout", {
          error: l.error
        }), l.error === F4b && this.showSignInPolicyViolationError(), this.logout()) : (this.authDebugLog("refreshAccessToken: Storing new tokens"), this.storeAccessRefreshToken(l.access_token, l.access_token)), this.authDebugLog("refreshAccessToken: Completed successfully");
      } else this.authDebugLog("refreshAccessToken: No refresh token available");
    } catch (n) {
      console.error(n), this.authDebugLog("refreshAccessToken: Error", {
        error: String(n),
        errorType: n instanceof Error ? n.constructor.name : typeof n
      });
    } finally {
      e && clearTimeout(e);
    }
  }
  _startMembershipRefreshLoop() {
    this._membershipRefreshPoller = this._register(new pX(t => this.refreshMembership(t), {
      focusedIntervalMs: 60 * 1e3,
      unfocusedIntervalMs: 600 * 1e3,
      maxIntervalMs: 900 * 1e3,
      focus: this.hostService,
      getErrorBackoffMs: t => $fl(t, {
        defaultDelayMs: Atu
      }),
      isCancellation: t => xP(t),
      onTickError: t => {
        xP(t) || this.logService.error("Failed to refresh membership, scheduling next attempt", {
          error: t
        });
      },
      context: Ut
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
    const t = this.accessToken(),
      e = this.refreshToken();
    return this.scheduleTeamPolicyCheck(), !!(t && e);
  }
  scheduleTeamPolicyCheck() {
    this.hasScheduledTeamPolicyCheck || (this.hasScheduledTeamPolicyCheck = !0, setTimeout(() => {
      this.hasScheduledTeamPolicyCheck = !1, this.runTeamPolicyCheck();
    }, 3e3));
  }
  runTeamPolicyCheck() {
    const t = ZMI({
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
    if (this.teamPolicyDeferralStartedAt = t.deferralStartedAt, t.action === "defer") {
      this.authDebugLog("runTeamPolicyCheck: membership not yet refreshed, deferring enforcement"), this.scheduleTeamPolicyCheck();
      return;
    }
    this.isAllowedByTeamPolicy() && this.isInTeamIfEnforced();
  }
  mdmSignInPolicy() {
    const t = e => this.configurationService.inspect(e).policyValue;
    return oDI({
      enforced: t("cursorAuth.signInEnforcement"),
      allowedOrganizationIdsCsv: t("cursorAuth.allowedOrganizationIds"),
      allowedTeamIdsCsv: t("cursorAuth.allowedTeamIds"),
      legacyAllowedTeamIdPolicyCsv: t(bNt.AllowedTeamIdConfigKey),
      legacyAllowedTeamIdMergedCsv: this.configurationService.getValue(bNt.AllowedTeamIdConfigKey),
      allowedLoginEmailsCsv: t("cursorAuth.allowedLoginEmails"),
      allowedLoginDomainsCsv: t("cursorAuth.allowedLoginDomains")
    });
  }
  mdmSignInPolicyHeaders() {
    const t = this.mdmSignInPolicy();
    return t === void 0 ? {} : {
      [tDI]: lDI(t)
    };
  }
  showSignInPolicyViolationError() {
    this.notificationService.notify({
      severity: ii.Error,
      message: B4b
    }), this.uiOverlayService.showErrorMetadata({
      case: "auth",
      source: "other",
      error: new Mb({
        error: ko.NOT_LOGGED_IN,
        isExpected: !0,
        details: {
          title: "Sign-in restricted",
          detail: B4b,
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
  onAccessTokenStored(t, e) {
    eDI({
      previousAuthId: t !== void 0 ? this.getAuthIdFromToken(t) : void 0,
      newAuthId: this.getAuthIdFromToken(e)
    }) && this.resetTeamPolicyEnforcementState();
  }
  isAllowedByTeamPolicy() {
    this.authDebugLog("isAllowedByTeamPolicy: called");
    const t = this.mdmSignInPolicy();
    if (t === void 0) return this.authDebugLog("isAllowedByTeamPolicy: Policy not set, allowing"), !0;
    const e = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds,
      n = this.storageService.get(DTi, -1),
      i = cDI({
        policy: t,
        userEmail: n,
        userTeamIds: e,
        userOrganizationIds: void 0
      }),
      r = i !== "deny";
    if (this.authDebugLog("isAllowedByTeamPolicy: Comparison result", {
      userTeamIds: e,
      hasEmail: n !== void 0 && n.length > 0,
      policyEnforced: t.enforced,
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
    const t = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds,
      e = !!(this.workspaceTeamId === void 0 || this.workspaceTeamId !== void 0 && t?.includes(this.workspaceTeamId));
    if (this.authDebugLog("isInTeamIfEnforced: Check result", {
      workspaceTeamId: this.workspaceTeamId,
      userTeamIds: t,
      result: e,
      willLogout: e === !1
    }), e === !1) {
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
          error: ko.NOT_LOGGED_IN,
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
    return e;
  }
  setCppSessionId(t) {
    this.cppSessionId = t;
  }
  getDesktopBackendClientType() {
    return this.environmentService.isGlass ? "glass" : "ide";
  }
  getRawAuthFetchHeaders(t) {
    const e = this.reactivePrivacyMode(),
      n = {
        [Lei]: Ayr(),
        [xzt]: this.getDesktopBackendClientType(),
        [Pns]: this.productService.version,
        [Ans]: Ins(e),
        [Rns]: (this.eligibleForSnippetLearning() && e === !1).toString()
      },
      i = this.getTeamId();
    return i !== void 0 && (n[Mns] = i.toString()), t !== void 0 && (n.Authorization = `Bearer ${t}`), n;
  }
  async createExpressMandateReauthorizationSession() {
    const t = await this.getAccessToken(),
      e = await fetch(`${this.cursorCredsService.getBackendUrl()}/auth/create-express-mandate-reauthorization-session`, {
        method: "POST",
        headers: this.getRawAuthFetchHeaders(t),
        signal: AbortSignal.timeout(FDI)
      });
    if (!e.ok) throw new Error(`Failed to create mandate reauthorization session: ${e.status}`);
    const n = await e.json();
    if (typeof n != "object" || n === null || !("checkoutUrl" in n) || typeof n.checkoutUrl != "string") throw new Error("Mandate reauthorization response is missing checkoutUrl");
    return n.checkoutUrl;
  }
  async getAccessToken() {
    this.authDebugLog("getAccessToken: called");
    const t = this.accessToken();
    if (this.authDebugLog("getAccessToken: accessToken check", {
      hasAccessToken: t !== void 0
    }), t === void 0) {
      this.authDebugLog("getAccessToken: No access token found, returning undefined");
      return;
    }
    const e = new Date(),
      n = Wpn(t),
      i = new Date(n.exp * 1e3),
      r = i.getTime(),
      s = e.getTime(),
      o = r - s,
      a = r < s + this.accessTokenRefreshMarginMs();
    if (this.authDebugLog("getAccessToken: Token expiration check", {
      expirationDate: i.toISOString(),
      currentTime: e.toISOString()
    }), a) {
      this.authDebugLog("getAccessToken: Token expired or expiring, refreshing"), await this.refreshAccessToken();
      const l = this.accessToken();
      return this.authDebugLog("getAccessToken: Token refreshed", {
        hasNewAccessToken: l !== void 0
      }), l;
    } else {
      const l = new Date(i.getTime() - this.accessTokenRefreshMarginMs());
      this.scheduleAccessTokenRefresh(l);
    }
    return t;
  }
  setCommonHeaders(t) {
    const e = YVe({
      isGlass: this.environmentService.isGlass ?? !1,
      storageService: this.storageService
    });
    dIk({
      req: t,
      machineId: this._machineId ?? this.telemetryService.machineId,
      macMachineId: this._macMachineId ?? this.telemetryService.macMachineId,
      base64Fn: n => e2(Ar.wrap(n), !1, !0),
      cursorVersion: this.productService.version,
      cursorCommit: this.isAnysphereUser() ? this.productService.commit ?? this.productService.devCommit ?? this.productService.nightlyCommit : void 0,
      privacyMode: this.reactivePrivacyMode(),
      eligibleForSnippetLearning: this.eligibleForSnippetLearning(),
      sessionId: this.cppSessionId,
      isAnysphereUser: this.isAnysphereUser(),
      clientType: this.getDesktopBackendClientType(),
      clientLayout: e,
      clientOs: aAe,
      clientArch: oAe,
      localCliMode: Rl.localMode
    });
  }
  async adminBlocklistPath() {
    const t = await this.pathService.userHome();
    return st.joinPath(t, this.productService.dataFolderName, "blocklist");
  }
  async adminUnifiedJsonBlocklistPath() {
    const t = await this.pathService.userHome();
    return st.joinPath(t, this.productService.dataFolderName, "unified_repo_list.json");
  }
  _startRepoBlocklistRefreshLoop() {
    const t = new pX(() => this.pollRepoBlocklist(), {
      ...BDI,
      focus: this.hostService,
      context: Ut
    });
    this._repoBlocklistPoller.value = t, t.start();
  }