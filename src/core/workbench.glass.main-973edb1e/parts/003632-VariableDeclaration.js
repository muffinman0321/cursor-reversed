var Ptu = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.storageService = t, this.environmentService = e, this._reactiveStorageService = n, this.openAIKeyChangedListeners = [], this.claudeKeyChangedListeners = [], this.googleKeyChangedListeners = [], this.loginChangedListeners = [], this.subscriptionChangedListeners = [], this.subscriptionStatusChangedListeners = [], this.refreshTokenTimeout = this._register(new ei()), this._stripeProfileFetch = this._register(new MEt({
      cacheTtlMs: q4b,
      timeoutMs: WDI,
      defaultBackoffMs: Atu
    })), this._didObserveUnifiedV2MembershipRefreshPending = !1, this._getMeInFlight = new Map(), this._onDidChangeSubscription = this._register(new Ze()), this._onDidChangeTeamIds = this._register(new Ze()), this._onDidChangeActiveTeamId = this._register(new Ze()), this._onDidChangeAccessToken = this._register(new Ze()), this._onDidObserveAccountClosed = this._register(new Ze()), this.cachedExpirationResult = null, this._repoBlocklistPoller = this._register(new ei()), this._privacyEligibilityRefreshTimer = this._register(new JE()), this._teamUserPrivacyRefreshTimer = this._register(new JE()), this.onDidChangeSubscription = this._onDidChangeSubscription.event, this.onDidChangeTeamIds = this._onDidChangeTeamIds.event, this.onDidChangeActiveTeamId = this._onDidChangeActiveTeamId.event, this.onDidChangeAccessToken = this._onDidChangeAccessToken.event, this.onDidObserveAccountClosed = this._onDidObserveAccountClosed.event, this.localOverrideAccessToken = void 0, this.refreshToken = () => this.storageService.get("cursorAuth/refreshToken", -1), this.accessToken = () => this.localOverrideAccessToken ? this.localOverrideAccessToken : this.environmentService.overrideCursorAuthToken ? this.environmentService.overrideCursorAuthToken : this.storageService.get("cursorAuth/accessToken", -1), this.getCurrentAuthId = () => {
      const s = this.accessToken();
      return s ? this.getAuthIdFromToken(s) : void 0;
    }, this._membershipType = () => this.storageService.get(pxn, -1), this._subscriptionStatus = () => this.storageService.get(zns, -1), this.subscriptionStatus = () => this._subscriptionStatus(), this.isUnifiedV2MembershipRefreshPending = () => {
      const s = this.storageService.get(Rtu, -1) === "true";
      return this._didObserveUnifiedV2MembershipRefreshPending ||= s, s;
    }, this.membershipType = () => DXm(this._membershipType()), this.openAIKey = () => this.byokProviderKeyStorage.openAIKey(), this.claudeKey = () => this.byokProviderKeyStorage.claudeKey(), this.googleKey = () => this.byokProviderKeyStorage.googleKey(), this.whenByokProviderKeysHydrated = () => this.byokProviderKeyStorage.whenHydrated(), this.overrideAccessToken = s => {
      this.localOverrideAccessToken = s, this.notifyAccessTokenChangedEmitter(s), this.notifyLoginChangedListeners(!0);
    }, this.storeAccessRefreshToken = (s, o) => {
      const a = this.accessToken();
      this.storageService.store("cursorAuth/refreshToken", o, -1, 1), this.storageService.store("cursorAuth/accessToken", s, -1, 1), this.notifyAccessTokenChangedEmitter(s), this.onAccessTokenStored(a, s);
      const l = !!s && !!o;
      for (const c of this.loginChangedListeners) c(l);
      if (l) {
        const c = Wpn(s),
          u = new Date(c.exp * 1e3),
          d = new Date(u.getTime() - this.accessTokenRefreshMarginMs());
        d.getTime() > Date.now() && this.scheduleAccessTokenRefresh(d);
      }
    }, this.storeEmailAndSignUpType = (s, o) => {
      this.storageService.store(DTi, s, -1, 1), this.storageService.store(Vns, o, -1, 1);
    }, this.clearStoredEmailAndSignUpType = () => {
      this.storageService.store(DTi, "", -1, 1), this.storageService.store(Vns, cie.UNKNOWN, -1, 1);
    }, this.isTokenExpired = s => {
      const o = Wpn(s);
      return new Date(o.exp * 1e3).getTime() < Date.now();
    }, this.storeMembershipType = s => {
      const o = this.membershipType(),
        a = this.subscriptionStatus();
      this.isUnifiedV2MembershipRefreshPending();
      const l = this._didObserveUnifiedV2MembershipRefreshPending;
      this._didObserveUnifiedV2MembershipRefreshPending = !1, this.storageService.remove(Rtu, -1);
      const c = DXm(s);
      this.storageService.store(pxn, c, -1, 1), this.storageService.store(qns, this.getCurrentAuthId(), -1, 1), this._reactiveStorageService.setApplicationUserPersistentStorage("membershipType", c), o !== c && this.notifySubscriptionChangedListeners(c, o, a), (o !== c || l) && this._onDidChangeSubscription.fire(c);
    }, this.storeSubscriptionStatus = s => {
      const o = this.subscriptionStatus(),
        a = this.membershipType();
      this.storageService.store(zns, s, -1, 1), o !== s && (this.notifySubscriptionStatusChangedListeners(s), this.notifySubscriptionChangedListeners(a, a, o));
    }, this.storeOpenAIKey = s => {
      this.notifyProviderKeyChangedListeners("openAI", s), this.byokProviderKeyStorage.storeOpenAIKey(s);
    }, this.storeOpenAIKeyAndWait = async s => {
      this.notifyProviderKeyChangedListeners("openAI", s), await this.byokProviderKeyStorage.storeOpenAIKeyAndWait(s);
    }, this.storeClaudeKey = s => {
      this.notifyProviderKeyChangedListeners("claude", s), this.byokProviderKeyStorage.storeClaudeKey(s);
    }, this.storeGoogleKey = s => {
      this.notifyProviderKeyChangedListeners("google", s), this.byokProviderKeyStorage.storeGoogleKey(s);
    }, this.byokProviderKeyStorage = this._register(new MDI(t, i, r, (s, o) => this.notifyProviderKeyChangedListeners(s, o ?? null))), this.lastAccessTokenEmitted = this.accessToken(), this._membershipCacheAuthId = this.getCurrentAuthId();
  }
  async fetchStripeProfileCoalesced(t, e) {
    return this._stripeProfileFetch.get(t, {
      forceRefresh: e.forceRefresh,
      signal: e.signal,
      coalesceKey: e.refreshOn401 ? GDI : qDI
    });
  }
  invalidateStripeProfileCache(t = {}) {
    this._stripeProfileFetch.invalidate(t);
  }
  invalidatePersistedMembershipForUnifiedSemanticsV2() {
    const t = this.isUnifiedV2MembershipRefreshPending();
    if (this.storageService.get(EJa, -1) === "true") return;
    const e = this._membershipType();
    (e === Ur.PLUS || e === Ur.PREMIUM || t) && (this.storageService.store(Rtu, "true", -1, 1), this.storageService.remove(pxn, -1), this.storageService.remove(qns, -1), this._reactiveStorageService.setApplicationUserPersistentStorage("membershipType", Ur.FREE)), this.invalidateStripeProfileCache({
      abortInFlight: !0
    }), this.storageService.store(EJa, "true", -1, 1);
  }
  fetchGetMeCoalesced(t, e) {
    const n = `${this.getCurrentAuthId() ?? ""}\0${t.toJsonString()}`,
      i = this._getMeInFlight.get(n);
    if (i) return i.promise;
    const r = new AbortController(),
      s = aV(e, {
        timeoutMs: HDI,
        signal: r.signal
      }).finally(() => {
        this._getMeInFlight.get(n)?.promise === s && this._getMeInFlight.delete(n);
      });
    return this._getMeInFlight.set(n, {
      promise: s,
      controller: r
    }), s;
  }
  abortInFlightGetMe() {
    for (const {
      controller: t
    } of this._getMeInFlight.values()) t.abort(xde("getMe invalidated"));
    this._getMeInFlight.clear();
  }
  getApiKeyForModel(t) {
    const e = QMf(t, this._reactiveStorageService.applicationUserPersistentStorage);
    switch (e) {
      case "anthropic":
        return this.claudeKey() ?? void 0;
      case "google":
        return this.googleKey() ?? void 0;
      case "openai":
        return this.openAIKey() ?? void 0;
      case void 0:
        return;
      default:
        return e;
    }
  }
  getExpirationTime(t) {
    return Wpn(t).exp * 1e3;
  }
  isAlmostExpired(t) {
    if (this.cachedExpirationResult === null || this.cachedExpirationResult.accessToken !== t || this.cachedExpirationResult.cacheExpiration < Date.now()) {
      const n = this.getExpirationTime(t) - 300 * 1e3;
      return Date.now() > n ? (this.cachedExpirationResult = null, !0) : (this.cachedExpirationResult = {
        accessToken: t,
        cacheExpiration: n
      }, !1);
    } else return !1;
  }
  addOpenAIKeyChangedListener(t) {
    this.openAIKeyChangedListeners.push(t);
  }
  addClaudeKeyChangedListener(t) {
    this.claudeKeyChangedListeners.push(t);
  }
  addGoogleKeyChangedListener(t) {
    this.googleKeyChangedListeners.push(t);
  }
  addLoginChangedListener(t) {
    this.loginChangedListeners.push(t);
  }
  addSubscriptionChangedListener(t) {
    this.subscriptionChangedListeners.push(t);
  }
  addSubscriptionStatusChangedListener(t) {
    this.subscriptionStatusChangedListeners.push(t);
  }
  removeOpenAIKeyChangedListener(t) {
    this.openAIKeyChangedListeners = this.openAIKeyChangedListeners.filter(e => e !== t);
  }
  removeClaudeKeyChangedListener(t) {
    this.claudeKeyChangedListeners = this.claudeKeyChangedListeners.filter(e => e !== t);
  }
  removeGoogleKeyChangedListener(t) {
    this.googleKeyChangedListeners = this.googleKeyChangedListeners.filter(e => e !== t);
  }
  removeLoginChangedListener(t) {
    this.loginChangedListeners = this.loginChangedListeners.filter(e => e !== t);
  }
  removeSubscriptionChangedListener(t) {
    this.subscriptionChangedListeners = this.subscriptionChangedListeners.filter(e => e !== t);
  }
  removeSubscriptionStatusChangedListener(t) {
    this.subscriptionStatusChangedListeners = this.subscriptionStatusChangedListeners.filter(e => e !== t);
  }
  accessTokenRefreshMarginMs() {
    return $4b;
  }
  scheduleAccessTokenRefresh(t) {
    const e = setTimeout(() => {
      this.refreshAccessToken();
    }, Math.max(t.getTime() - Date.now(), 0));
    this.refreshTokenTimeout.value = On(() => clearTimeout(e));
  }
  onAccessTokenStored(t, e) {}
  isAnysphereUser() {
    return this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds?.includes(1) ?? !1;
  }
  notifySubscriptionChangedListeners(t, e, n) {
    for (const i of this.subscriptionChangedListeners) i(t, e, n);
  }
  notifySubscriptionStatusChangedListeners(t) {
    for (const e of this.subscriptionStatusChangedListeners) e(t);
  }
  notifyLoginChangedListeners(t) {
    for (const e of this.loginChangedListeners) e(t);
  }
  notifyAccessTokenChangedEmitter(t) {
    this.lastAccessTokenEmitted !== t && (this.lastAccessTokenEmitted = t, this._onDidChangeAccessToken.fire(t));
  }
  notifyProviderKeyChangedListeners(t, e) {
    switch (t) {
      case "openAI":
        for (const n of this.openAIKeyChangedListeners) n(e);
        return;
      case "claude":
        for (const n of this.claudeKeyChangedListeners) n(e);
        return;
      case "google":
        for (const n of this.googleKeyChangedListeners) n(e);
        return;
      default:
        return t;
    }
  }
  notifySubscriptionChangedEmitter(t) {
    this._onDidChangeSubscription.fire(t);
  }
  notifyTeamIdsChangedEmitter(t) {
    this._onDidChangeTeamIds.fire(t);
  }
  stripeMembershipOwnedByCurrentSession() {
    const t = this.getCurrentAuthId();
    return t !== void 0 && this.storageService.get(qns, -1) === t;
  }
  mirrorStripeMembershipToReactiveIfOwned() {
    !this.stripeMembershipOwnedByCurrentSession() || !this._membershipType() || this._reactiveStorageService.setApplicationUserPersistentStorage("membershipType", this.membershipType());
  }
  registerMembershipHydration(t) {
    this.mirrorStripeMembershipToReactiveIfOwned(), this.storageService.onDidChangeValue(-1, pxn, t)(() => {
      this.mirrorStripeMembershipToReactiveIfOwned();
    }, void 0, t), this.storageService.onDidChangeValue(-1, "cursorAuth/accessToken", t)(() => {
      this.healReactiveMembershipFromStripeIfPaid();
    }, void 0, t);
  }
  healReactiveMembershipFromStripeIfPaid() {
    const t = this.membershipType();
    !this.stripeMembershipOwnedByCurrentSession() || !xns(t) || this._reactiveStorageService.setApplicationUserPersistentStorage("membershipType", t);
  }
  clearAuthTokensAndMembership() {
    this.storageService.store("cursorAuth/refreshToken", null, -1, 1), this.storageService.store("cursorAuth/accessToken", null, -1, 1), this.storeMembershipType(Ur.FREE);
  }
};
Ptu = Ae([F(0, yi), F(1, cs), F(2, ia)], Ptu);