function mGk(e) {
  const t = e.enforced === !0,
    n = [...new Set(dGk(e.allowedOrganizationIdsCsv))],
    i = [...T2a(e.allowedTeamIdsCsv), ...T2a(e.legacyAllowedTeamIdPolicyCsv)],
    r = [...new Set(E2a(e.allowedLoginEmailsCsv).map(l => l.toLowerCase()).filter(l => l.includes("@")))],
    s = [...new Set(E2a(e.allowedLoginDomainsCsv).map(hGk).filter(l => l !== void 0))],
    o = n.length > 0 || i.length > 0 || r.length > 0 || s.length > 0,
    a = !t && !o,
    c = [...new Set([...i, ...(a ? T2a(e.legacyAllowedTeamIdMergedCsv) : [])])];
  if (!(!t && n.length === 0 && c.length === 0 && r.length === 0 && s.length === 0)) return {
    enforced: t,
    allowedOrganizationIds: n,
    allowedTeamIds: c,
    allowedLoginEmails: r,
    allowedLoginDomains: s
  };
}
function gGk(e) {
  return e.allowedOrganizationIds.length > 0 || e.allowedTeamIds.length > 0 || e.allowedLoginEmails.length > 0 || e.allowedLoginDomains.length > 0;
}
function fGk(e) {
  const t = JSON.stringify({
    enforced: e.enforced,
    allowedOrganizationIds: e.allowedOrganizationIds,
    allowedTeamIds: e.allowedTeamIds.map(String),
    allowedLoginEmails: e.allowedLoginEmails,
    allowedLoginDomains: e.allowedLoginDomains
  });
  return uGk + vx(Ai.fromString(t), !1, !0);
}
function vGk(e) {
  const {
    policy: t
  } = e;
  if (!gGk(t)) return "deny";
  const n = e.userEmail?.trim().toLowerCase();
  if (n !== void 0 && n.length > 0) {
    if (t.allowedLoginEmails.includes(n)) return "allow";
    const i = pGk(n);
    if (i !== void 0 && t.allowedLoginDomains.includes(i)) return "allow";
  }
  if (e.userTeamIds?.some(i => t.allowedTeamIds.includes(i))) return "allow";
  if (t.allowedOrganizationIds.length > 0) {
    if (e.userOrganizationIds === void 0) return "indeterminate";
    if (e.userOrganizationIds.some(i => t.allowedOrganizationIds.includes(i))) return "allow";
  }
  return (n === void 0 || n.length === 0) && (t.allowedLoginEmails.length > 0 || t.allowedLoginDomains.length > 0) ? "indeterminate" : "deny";
}
function _Gk(e) {
  const {
    persistedTeamId: t,
    existingTeamIds: n,
    newTeamIds: i
  } = e;
  if (t !== void 0 && i.includes(t)) return t;
  const r = n?.[0];
  return r !== void 0 && i.includes(r) ? r : i[0];
}
I();
var bGk = /[*?[\]{}!]/;
function yGk(e) {
  try {
    const t = e.match(/^git@[^:]+:([^/]+)\/([^/]+?)(\.git)?$/);
    if (t) return v8m(t[2]);
    const n = e.match(/^https?:\/\/[^/]+\/[^/]+\/([^/]+?)(\.git)?$/);
    return n ? v8m(n[1]) : void 0;
  } catch {
    return;
  }
}
function v8m(e) {
  if (!bGk.test(e)) return e;
}
function SGk(e, t) {
  t = t.trim();
  let n = "";
  return t.startsWith("!") && (t = t.slice(1), n += "!"), n += `**/${e}/` + t, n;
}
I(), Sc(), gn(), Lr(), we(), fm(), $I(), G1t(), Bv(), wo();
var kGk = 0,
  wGk = 1e4,
  CGk = 300 * 1e3,
  TGk = 8,
  EGk = 256,
  IGk = 3,
  xGk = 1e3,
  AGk = 8e3,
  RGk = 3e4,
  MGk = {
    privacyModeForced: !0,
    privacyMode: bl.UNSPECIFIED
  },
  _8m = {
    privacyModeForced: !0,
    privacyMode: bl.NO_STORAGE
  },
  DGk = class extends Ee {
    constructor(e, t) {
      super(), this.deps = e, this.limiter = this._register(new pA(TGk)), this.generation = new So(), this.random = t?.random ?? Math.random, this.requests = this._register(new xit({
        cacheTtlMs: kGk,
        timeoutMs: wGk,
        defaultBackoffMs: CGk,
        maxEntries: EGk,
        _testing: {
          createTimeoutSignal: t?.createTimeoutSignal
        }
      })), this._register(en(() => this.generation.dispose(!0)));
    }
    async poll(e) {
      const {
        teamIds: t
      } = e;
      if (t === void 0 || t.length === 0) return {
        ..._8m
      };
      const n = this.generation.token,
        i = await this.readTeams(t, n);
      if (n.isCancellationRequested) return {
        ..._8m
      };
      const r = NGk(e);
      if (i.kind === "fetched") return this.lastKnownGood = {
        queryKey: r,
        mode: i.mode
      }, this.countPoll({
        outcome: i.retried ? "fetched_after_retry" : "fetched"
      }), {
        ...i.mode
      };
      const s = this.lastKnownGood?.queryKey === r ? this.lastKnownGood.mode : void 0;
      return this.deps.logService.warn(`[TeamPrivacyMode] Every team privacy read failed (${i.reasons.join(", ")}); ${s ? "keeping the last fetched mode" : "using the fail-closed default"} until the next poll`), this.countPoll({
        outcome: s ? "fell_back_to_last_known_good" : "fell_back_to_default",
        reason: i.reasons[0]
      }), {
        ...(s ?? MGk)
      };
    }
    invalidate() {
      this.generation.dispose(!0), this.generation = new So(), this.lastKnownGood = void 0, this.requests.invalidateAll({
        abortInFlight: !0
      });
    }
    countPoll(e) {
      this.deps.metricsService.increment({
        stat: "cursor_team_privacy_mode.poll",
        value: 1,
        tags: {
          ...e
        }
      });
    }
    async readTeams(e, t) {
      const n = await Promise.allSettled(e.map(r => this.readTeamWithRetry(r, t))),
        i = n.filter(r => r.status === "fulfilled");
      return i.length === 0 ? {
        kind: "failed",
        reasons: n.filter(r => r.status === "rejected").map(r => LGk(r.reason))
      } : {
        kind: "fetched",
        mode: OGk(i.map(({
          value: r
        }) => r.mode)),
        retried: i.some(({
          value: r
        }) => r.attempts > 1)
      };
    }
    async readTeamWithRetry(e, t) {
      for (let n = 0;; n++) try {
        return {
          mode: await this.requests.get(e, r => this.limiter.queue(async () => (r.throwIfAborted(), this.deps.fetchTeamPrivacyMode(e, r))), {
            cache: n === 0
          }),
          attempts: n + 1
        };
      } catch (i) {
        const r = PGk(i, n, this.random);
        if (r === void 0 || t.isCancellationRequested) throw i;
        await $l(r, t);
      }
    }
  };
function PGk(e, t, n) {
  if (t + 1 >= IGk || W0t(e) || $2(e)) return;
  const i = M7e(e) ?? 0;
  if (i > RGk) return;
  const r = ZXe(t, xGk, AGk, n);
  return Math.max(r, i);
}
function LGk(e) {
  return e instanceof Wo ? ps[e.code] : e instanceof Error ? e.name : "unknown";
}
function NGk({
  authId: e,
  teamIds: t
}) {
  return `${e ?? ""}:${[...(t ?? [])].sort((n, i) => n - i).join(",")}`;
}
function OGk(e) {
  const t = {
    privacyModeForced: !0,
    privacyMode: bl.UNSPECIFIED
  };
  for (const n of e) n.privacyMode !== bl.UNSPECIFIED && (t.privacyMode === bl.UNSPECIFIED || i3n[n.privacyMode] < i3n[t.privacyMode]) && (t.privacyMode = n.privacyMode, t.privacyModeForced = n.privacyModeForced);
  return (t.privacyMode === bl.NO_STORAGE || t.privacyMode === bl.NO_TRAINING || t.privacyMode === bl.UNSPECIFIED) && (t.privacyModeForced = !0), t;
}
I(), we();
var FGk = "cursorAuth/openAIKey",
  BGk = "cursorAuth/claudeKey",
  UGk = "cursorAuth/googleKey",
  mDt = {
    openAI: FGk,
    claude: BGk,
    google: UGk
  },
  $Gk = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.storageService = e, this.secretStorageService = t, this.logService = n, this.onDidHydrateKey = i, this.keysWrittenAfterConstruction = new Set(), this.openAIKeyValue = this.getLegacyPlaintextValue("openAI"), this.claudeKeyValue = this.getLegacyPlaintextValue("claude"), this.googleKeyValue = this.getLegacyPlaintextValue("google"), this._register(this.secretStorageService.onDidChangeSecret(r => {
        const s = this.getProviderKeyName(r);
        s !== void 0 && this.refreshKeyFromSecretStorage(s);
      })), this.hydrationPromise = this.hydrateFromSecretStorage();
    }
    openAIKey() {
      return this.openAIKeyValue;
    }
    claudeKey() {
      return this.claudeKeyValue;
    }
    googleKey() {
      return this.googleKeyValue;
    }
    storeOpenAIKey(e) {
      this.storeKey("openAI", e).catch(() => {});
    }
    storeOpenAIKeyAndWait(e) {
      return this.storeKey("openAI", e);
    }
    storeClaudeKey(e) {
      this.storeKey("claude", e).catch(() => {});
    }
    storeGoogleKey(e) {
      this.storeKey("google", e).catch(() => {});
    }
    whenHydrated() {
      return this.hydrationPromise;
    }
    getLegacyPlaintextValue(e) {
      return this.storageService.get(mDt[e], -1);
    }
    getProviderKeyName(e) {
      for (const t of Object.keys(mDt)) if (mDt[t] === e) return t;
    }
    async storeKey(e, t) {
      this.keysWrittenAfterConstruction.add(e), this.setCachedValue(e, t);
      try {
        await this.secretStorageService.set(mDt[e], t), this.syncLegacyPlaintextFallback(e, t);
      } catch (n) {
        throw this.logService.error(n), n;
      }
    }
    async hydrateFromSecretStorage() {
      await this.hydrateKey("openAI"), await this.hydrateKey("claude"), await this.hydrateKey("google");
    }
    async hydrateKey(e) {
      const t = mDt[e];
      try {
        const n = await this.secretStorageService.get(t),
          i = this.getLegacyPlaintextValue(e);
        if (n !== void 0) {
          this.keysWrittenAfterConstruction.has(e) || (this.setCachedValue(e, n), this.onDidHydrateKey(e, n)), i !== void 0 && this.syncLegacyPlaintextFallback(e, i);
          return;
        }
        i !== void 0 && (this.keysWrittenAfterConstruction.has(e) || (this.setCachedValue(e, i), await this.secretStorageService.set(t, i)), this.syncLegacyPlaintextFallback(e, i));
      } catch (n) {
        this.logService.error(n);
      }
    }
    syncLegacyPlaintextFallback(e, t) {
      const n = mDt[e];
      if (this.secretStorageService.type === "persisted") {
        this.storageService.remove(n, -1);
        return;
      }
      this.storageService.store(n, t, -1, 1);
    }
    async refreshKeyFromSecretStorage(e) {
      try {
        const t = await this.secretStorageService.get(mDt[e]);
        if (this.getCachedValue(e) === t) return;
        this.setCachedValue(e, t), this.onDidHydrateKey(e, t);
      } catch (t) {
        this.logService.error(t);
      }
    }
    getCachedValue(e) {
      switch (e) {
        case "openAI":
          return this.openAIKeyValue;
        case "claude":
          return this.claudeKeyValue;
        case "google":
          return this.googleKeyValue;
        default:
          return e;
      }
    }
    setCachedValue(e, t) {
      switch (e) {
        case "openAI":
          this.openAIKeyValue = t;
          return;
        case "claude":
          this.claudeKeyValue = t;
          return;
        case "google":
          this.googleKeyValue = t;
          return;
        default:
          return e;
      }
    }
  };
I(), Fo();
var b8m = 1272 * 60 * 60 * 1e3;
function y8m(e) {
  try {
    return OFt(e).sub;
  } catch {
    return;
  }
}
I(), nt();
var HGk = "xaiIdentity",
  S8m = vn("xaiIdentityService");
I();
var k8m = "cursorAuth.xaiIdentity.enabled",
  WGk = "XaiIdentityEnabled",
  iOC = {
    [WGk]: {
      type: "boolean",
      defaultValue: !1
    }
  };
I(), we(), tr();
var I2a = "xai-identity-session",
  GGk = 3e4,
  jGk = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.identityService = e, this.host = t, this.notificationService = n, this.logService = i, this.id = "xaiIdentity", this.refreshMarginMs = GGk, this.revoking = !1, this._register(e.onDidChangeState(r => this.onDidChangeState(r))), e.getState().then(r => {
        this._store.isDisposed || this.onDidChangeState(r);
      });
    }
    async login(e) {
      if (e !== "login" && e !== "signup") {
        this.logService.info(`[xaiIdentity] ignored a Cursor ${e} sign-in`);
        return;
      }
      const t = await this.identityService.login();
      if (!this._store.isDisposed) {
        if (!t.ok) {
          t.error.code !== "cancelled" && this.showError(t.error.message);
          return;
        }
        await this.adoptSession(t.account.email);
      }
    }
    async refreshAccessToken(e) {
      const t = this.state ?? (await this.identityService.getState());
      t.kind === "signedIn" && (await this.adoptSession(t.account.email));
    }
    async revokeSession(e) {
      if (!(this.state !== void 0 && this.state.kind !== "signedIn" && this.state.kind !== "signingIn")) {
        this.revoking = !0;
        try {
          await this.identityService.logout();
        } finally {
          this.revoking = !1;
        }
      }
    }
    getAuthIdFromToken(e) {
      return y8m(e);
    }
    async adoptSession(e) {
      const t = await this.identityService.getAccessToken();
      t === void 0 || this._store.isDisposed || (!this.host.hasStoredXaiSession() || t !== this.host.storedAccessToken()) && this.host.storeXaiSession({
        accessToken: t,
        email: e
      });
    }
    onDidChangeState(e) {
      switch (this.state = e, e.kind) {
        case "signedIn":
          this.clearError(), this.adoptSession(e.account.email);
          return;
        case "signingIn":
          this.clearError();
          return;
        default:
          if (this.revoking || !this.host.hasStoredXaiSession()) return;
          e.kind === "signedOut" && e.lastError && this.showError(e.lastError.message), this.host.endLocalSession();
      }
    }
    showError(e) {
      this.clearError(), this.error = this.notificationService.notify({
        severity: _i.Error,
        message: e,
        sticky: !0
      });
    }
    clearError() {
      this.error?.close(), this.error = void 0;
    }
  },
  VGk = 15 * 1e3,
  x2a = 300 * 1e3,
  qGk = {
    focusedIntervalMs: 300 * 1e3,
    unfocusedIntervalMs: 900 * 1e3,
    maxIntervalMs: 1800 * 1e3
  },
  zGk = 14400 * 1e3,
  KGk = 5 * 6e4;
function YGk(e) {
  return Ia(e) || e instanceof qT && e.message.endsWith("(Canceled: Canceled)");
}
var w8m = 3e4,
  A2a = "cursorAuth/unifiedV2MembershipRefreshPending",
  C8m = 6e4,
  XGk = C8m,
  ZGk = 15e3,
  QGk = "stripe-profile:refresh-on-401",
  JGk = "stripe-profile:no-refresh-on-401";
function ejk(e) {
  const t = e.getCredentials().credentialsDisplayName;
  return wk_(t) || e.switchToLocalExceptCppAndEmbeddingsServer(), e.getBackendUrl();
}
var R2a = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.storageService = e, this.environmentService = t, this._reactiveStorageService = n, this.openAIKeyChangedListeners = [], this.claudeKeyChangedListeners = [], this.googleKeyChangedListeners = [], this.loginChangedListeners = [], this.subscriptionChangedListeners = [], this.subscriptionStatusChangedListeners = [], this.refreshTokenTimeout = this._register(new on()), this._stripeProfileFetch = this._register(new W1t({
      cacheTtlMs: w8m,
      timeoutMs: ZGk,
      defaultBackoffMs: x2a
    })), this._didObserveUnifiedV2MembershipRefreshPending = !1, this._getMeInFlight = new Map(), this._onDidChangeSubscription = this._register(new be()), this._onDidChangeTeamIds = this._register(new be()), this._onDidChangeActiveTeamId = this._register(new be()), this._onDidChangeAccessToken = this._register(new be()), this._onDidObserveAccountClosed = this._register(new be()), this.cachedExpirationResult = null, this._repoBlocklistPoller = this._register(new on()), this._privacyEligibilityRefreshTimer = this._register(new CI()), this._teamUserPrivacyRefreshTimer = this._register(new CI()), this.onDidChangeSubscription = this._onDidChangeSubscription.event, this.onDidChangeTeamIds = this._onDidChangeTeamIds.event, this.onDidChangeActiveTeamId = this._onDidChangeActiveTeamId.event, this.onDidChangeAccessToken = this._onDidChangeAccessToken.event, this.onDidObserveAccountClosed = this._onDidObserveAccountClosed.event, this.localOverrideAccessToken = void 0, this.refreshToken = () => this.storageService.get("cursorAuth/refreshToken", -1), this.accessToken = () => this.localOverrideAccessToken ? this.localOverrideAccessToken : this.environmentService.overrideCursorAuthToken ? this.environmentService.overrideCursorAuthToken : this.storageService.get("cursorAuth/accessToken", -1), this.getCurrentAuthId = () => {
      const s = this.accessToken();
      return s ? this.getAuthIdFromToken(s) : void 0;
    }, this._membershipType = () => this.storageService.get(t3n, -1), this._subscriptionStatus = () => this.storageService.get(oYi, -1), this.subscriptionStatus = () => this._subscriptionStatus(), this.isUnifiedV2MembershipRefreshPending = () => {
      const s = this.storageService.get(A2a, -1) === "true";
      return this._didObserveUnifiedV2MembershipRefreshPending ||= s, s;
    }, this.membershipType = () => ZJd(this._membershipType()), this.openAIKey = () => this.byokProviderKeyStorage.openAIKey(), this.claudeKey = () => this.byokProviderKeyStorage.claudeKey(), this.googleKey = () => this.byokProviderKeyStorage.googleKey(), this.whenByokProviderKeysHydrated = () => this.byokProviderKeyStorage.whenHydrated(), this.overrideAccessToken = s => {
      this.localOverrideAccessToken = s, this.notifyAccessTokenChangedEmitter(s), this.notifyLoginChangedListeners(!0);
    }, this.storeAccessRefreshToken = (s, o) => {
      const a = this.accessToken();
      this.storageService.store("cursorAuth/refreshToken", o, -1, 1), this.storageService.store("cursorAuth/accessToken", s, -1, 1), this.notifyAccessTokenChangedEmitter(s), this.onAccessTokenStored(a, s);
      const c = !!s && !!o;
      for (const l of this.loginChangedListeners) l(c);
      if (c) {
        const l = OFt(s),
          u = new Date(l.exp * 1e3),
          h = new Date(u.getTime() - this.accessTokenRefreshMarginMs());
        h.getTime() > Date.now() && this.scheduleAccessTokenRefresh(h);
      }
    }, this.storeEmailAndSignUpType = (s, o) => {
      this.storageService.store(n3n, s, -1, 1), this.storageService.store(aYi, o, -1, 1);
    }, this.clearStoredEmailAndSignUpType = () => {
      this.storageService.store(n3n, "", -1, 1), this.storageService.store(aYi, Vq.UNKNOWN, -1, 1);
    }, this.isTokenExpired = s => {
      const o = OFt(s);
      return new Date(o.exp * 1e3).getTime() < Date.now();
    }, this.storeMembershipType = s => {
      const o = this.membershipType(),
        a = this.subscriptionStatus();
      this.isUnifiedV2MembershipRefreshPending();
      const c = this._didObserveUnifiedV2MembershipRefreshPending;
      this._didObserveUnifiedV2MembershipRefreshPending = !1, this.storageService.remove(A2a, -1);
      const l = ZJd(s);
      this.storageService.store(t3n, l, -1, 1), this.storageService.store(sYi, this.getCurrentAuthId(), -1, 1), this._reactiveStorageService.setApplicationUserPersistentStorage("membershipType", l), o !== l && this.notifySubscriptionChangedListeners(l, o, a), (o !== l || c) && this._onDidChangeSubscription.fire(l);
    }, this.storeSubscriptionStatus = s => {
      const o = this.subscriptionStatus(),
        a = this.membershipType();
      this.storageService.store(oYi, s, -1, 1), o !== s && (this.notifySubscriptionStatusChangedListeners(s), this.notifySubscriptionChangedListeners(a, a, o));
    }, this.storeOpenAIKey = s => {
      this.notifyProviderKeyChangedListeners("openAI", s), this.byokProviderKeyStorage.storeOpenAIKey(s);
    }, this.storeOpenAIKeyAndWait = async s => {
      this.notifyProviderKeyChangedListeners("openAI", s), await this.byokProviderKeyStorage.storeOpenAIKeyAndWait(s);
    }, this.storeClaudeKey = s => {
      this.notifyProviderKeyChangedListeners("claude", s), this.byokProviderKeyStorage.storeClaudeKey(s);
    }, this.storeGoogleKey = s => {
      this.notifyProviderKeyChangedListeners("google", s), this.byokProviderKeyStorage.storeGoogleKey(s);
    }, this.byokProviderKeyStorage = this._register(new $Gk(e, i, r, (s, o) => this.notifyProviderKeyChangedListeners(s, o ?? null))), this.lastAccessTokenEmitted = this.accessToken(), this._membershipCacheAuthId = this.getCurrentAuthId();
  }
  async fetchStripeProfileCoalesced(e, t) {
    return this._stripeProfileFetch.get(e, {
      forceRefresh: t.forceRefresh,
      signal: t.signal,
      coalesceKey: t.refreshOn401 ? QGk : JGk
    });
  }
  invalidateStripeProfileCache(e = {}) {
    this._stripeProfileFetch.invalidate(e);
  }
  invalidatePersistedMembershipForUnifiedSemanticsV2() {
    const e = this.isUnifiedV2MembershipRefreshPending();
    if (this.storageService.get(Cfo, -1) === "true") return;
    const t = this._membershipType();
    (t === Ji.PLUS || t === Ji.PREMIUM || e) && (this.storageService.store(A2a, "true", -1, 1), this.storageService.remove(t3n, -1), this.storageService.remove(sYi, -1), this._reactiveStorageService.setApplicationUserPersistentStorage("membershipType", Ji.FREE)), this.invalidateStripeProfileCache({
      abortInFlight: !0
    }), this.storageService.store(Cfo, "true", -1, 1);
  }
  fetchGetMeCoalesced(e, t) {
    const n = `${this.getCurrentAuthId() ?? ""}\0${e.toJsonString()}`,
      i = this._getMeInFlight.get(n);
    if (i) return i.promise;
    const r = new AbortController(),
      s = Dhe(t, {
        timeoutMs: XGk,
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
      controller: e
    } of this._getMeInFlight.values()) e.abort(RCe("getMe invalidated"));
    this._getMeInFlight.clear();
  }
  getApiKeyForModel(e) {
    const t = kBh(e, this._reactiveStorageService.applicationUserPersistentStorage);
    switch (t) {
      case "anthropic":
        return this.claudeKey() ?? void 0;
      case "google":
        return this.googleKey() ?? void 0;
      case "openai":
        return this.openAIKey() ?? void 0;
      case void 0:
        return;
      default:
        return t;
    }
  }
  getExpirationTime(e) {
    return OFt(e).exp * 1e3;
  }
  isAlmostExpired(e) {
    if (this.cachedExpirationResult === null || this.cachedExpirationResult.accessToken !== e || this.cachedExpirationResult.cacheExpiration < Date.now()) {
      const n = this.getExpirationTime(e) - 300 * 1e3;
      return Date.now() > n ? (this.cachedExpirationResult = null, !0) : (this.cachedExpirationResult = {
        accessToken: e,
        cacheExpiration: n
      }, !1);
    } else return !1;
  }
  addOpenAIKeyChangedListener(e) {
    this.openAIKeyChangedListeners.push(e);
  }
  addClaudeKeyChangedListener(e) {
    this.claudeKeyChangedListeners.push(e);
  }
  addGoogleKeyChangedListener(e) {
    this.googleKeyChangedListeners.push(e);
  }
  addLoginChangedListener(e) {
    this.loginChangedListeners.push(e);
  }
  addSubscriptionChangedListener(e) {
    this.subscriptionChangedListeners.push(e);
  }
  addSubscriptionStatusChangedListener(e) {
    this.subscriptionStatusChangedListeners.push(e);
  }
  removeOpenAIKeyChangedListener(e) {
    this.openAIKeyChangedListeners = this.openAIKeyChangedListeners.filter(t => t !== e);
  }
  removeClaudeKeyChangedListener(e) {
    this.claudeKeyChangedListeners = this.claudeKeyChangedListeners.filter(t => t !== e);
  }
  removeGoogleKeyChangedListener(e) {
    this.googleKeyChangedListeners = this.googleKeyChangedListeners.filter(t => t !== e);
  }
  removeLoginChangedListener(e) {
    this.loginChangedListeners = this.loginChangedListeners.filter(t => t !== e);
  }
  removeSubscriptionChangedListener(e) {
    this.subscriptionChangedListeners = this.subscriptionChangedListeners.filter(t => t !== e);
  }
  removeSubscriptionStatusChangedListener(e) {
    this.subscriptionStatusChangedListeners = this.subscriptionStatusChangedListeners.filter(t => t !== e);
  }
  accessTokenRefreshMarginMs() {
    return b8m;
  }
  scheduleAccessTokenRefresh(e) {
    const t = setTimeout(() => {
      this.refreshAccessToken();
    }, Math.max(e.getTime() - Date.now(), 0));
    this.refreshTokenTimeout.value = en(() => clearTimeout(t));
  }
  onAccessTokenStored(e, t) {}
  isAnysphereUser() {
    return this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds?.includes(1) ?? !1;
  }
  notifySubscriptionChangedListeners(e, t, n) {
    for (const i of this.subscriptionChangedListeners) i(e, t, n);
  }
  notifySubscriptionStatusChangedListeners(e) {
    for (const t of this.subscriptionStatusChangedListeners) t(e);
  }
  notifyLoginChangedListeners(e) {
    for (const t of this.loginChangedListeners) t(e);
  }
  notifyAccessTokenChangedEmitter(e) {
    this.lastAccessTokenEmitted !== e && (this.lastAccessTokenEmitted = e, this._onDidChangeAccessToken.fire(e));
  }
  notifyProviderKeyChangedListeners(e, t) {
    switch (e) {
      case "openAI":
        for (const n of this.openAIKeyChangedListeners) n(t);
        return;
      case "claude":
        for (const n of this.claudeKeyChangedListeners) n(t);
        return;
      case "google":
        for (const n of this.googleKeyChangedListeners) n(t);
        return;
      default:
        return e;
    }
  }
  notifySubscriptionChangedEmitter(e) {
    this._onDidChangeSubscription.fire(e);
  }
  notifyTeamIdsChangedEmitter(e) {
    this._onDidChangeTeamIds.fire(e);
  }
  stripeMembershipOwnedByCurrentSession() {
    const e = this.getCurrentAuthId();
    return e !== void 0 && this.storageService.get(sYi, -1) === e;
  }
  mirrorStripeMembershipToReactiveIfOwned() {
    !this.stripeMembershipOwnedByCurrentSession() || !this._membershipType() || this._reactiveStorageService.setApplicationUserPersistentStorage("membershipType", this.membershipType());
  }
  registerMembershipHydration(e) {
    this.mirrorStripeMembershipToReactiveIfOwned(), this.storageService.onDidChangeValue(-1, t3n, e)(() => {
      this.mirrorStripeMembershipToReactiveIfOwned();
    }, void 0, e), this.storageService.onDidChangeValue(-1, "cursorAuth/accessToken", e)(() => {
      this.healReactiveMembershipFromStripeIfPaid();
    }, void 0, e);
  }
  healReactiveMembershipFromStripeIfPaid() {
    const e = this.membershipType();
    !this.stripeMembershipOwnedByCurrentSession() || !Ygo(e) || this._reactiveStorageService.setApplicationUserPersistentStorage("membershipType", e);
  }
  clearAuthTokensAndMembership() {
    this.storageService.store("cursorAuth/refreshToken", null, -1, 1), this.storageService.store("cursorAuth/accessToken", null, -1, 1), this.storeMembershipType(Ji.FREE);
  }
};
R2a = re([C(0, _n), C(1, nr), C(2, Co)], R2a);