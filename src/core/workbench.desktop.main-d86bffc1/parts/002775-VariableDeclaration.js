var Tfa = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.aiService = e, this.structuredLogService = t, this.storageService = n, this.cursorAuthenticationService = i, this.experimentService = r, this._provenAccessibleGithubRepos = new Map(), this._reposFoundByLookup = new Map(), this._gitRepoLookups = new Map(), this._gitRepoLookupLimiter = this._register(new pA(I4S)), this._signOutEpoch = 0, this._refreshFlight = this._register(new MTe()), this._logicalEnvironmentsAbort = new AbortController(), this._lastCompletedRefreshMs = 0, this._register(en(() => this._logicalEnvironmentsAbort.abort())), this._activeAuthId = this.cursorAuthenticationService.getCurrentAuthId(), this._activeTeamId = this.cursorAuthenticationService.getTeamId(), this._gitRepoAuthEpoch = new zd(0), this._gitRepoFetchedAuthEpoch = new zd(null), this._gitRepoFetchFailedAuthEpoch = new zd(null), this._gitRepoCatalogGeneration = new zd(0), this._gitRepoLookupsInFlight = new zd(0), this._githubConnected = new zd(void 0), this.storageService.remove(Qbm, 0), this.storageService.remove(Jbm, 0), this._githubRepos = wfa(this.storageService, eym, [], s => s), this._truncatedScmInstallations = this._register(wfa(this.storageService, tym, {}, Knb)), this._bitbucketServerHosts = this._register(wfa(this.storageService, nym, {}, qnb)), this._logicalEnvironments = new zd([]), this._isFetchingGitRepoEnvironmentTemplates = new zd(!1), this._isFetchingLogicalEnvironments = new zd(!1), this._hasFetchedGitRepoEnvironmentTemplates = new zd(!1), this._hasFetchedLogicalEnvironments = new zd(!1), this._hasSettledLogicalEnvironments = new zd(!1), this._lastError = new zd(void 0), this._data = this._register(new yzt([this._githubRepos, this._logicalEnvironments, this._isFetchingGitRepoEnvironmentTemplates, this._isFetchingLogicalEnvironments, this._hasFetchedGitRepoEnvironmentTemplates, this._hasFetchedLogicalEnvironments, this._hasSettledLogicalEnvironments, this._lastError, this._gitRepoAuthEpoch, this._gitRepoFetchedAuthEpoch, this._gitRepoFetchFailedAuthEpoch, this._gitRepoCatalogGeneration, this._truncatedScmInstallations, this._githubConnected, this._gitRepoLookupsInFlight], (s, o, a, c, l, u, h, p, g, f, v, b, y, w, E) => ({
      githubRepos: s,
      logicalEnvironments: o,
      isFetching: a || c,
      isFetchingLogicalEnvironments: c,
      hasFetchedInitial: u && l,
      hasFetchedCoreEnvironments: u,
      hasFetchedGitRepoEnvironmentTemplates: l,
      githubConnected: w,
      gitRepoAuthEpoch: g,
      gitRepoFetchedAuthEpoch: f,
      gitRepoFetchFailedAuthEpoch: v,
      gitRepoCatalogGeneration: b,
      gitRepoCatalogIncomplete: Object.keys(y).length > 0,
      gitRepoLookupsInFlight: E,
      hasFetchedLogicalEnvironments: u,
      hasSettledLogicalEnvironments: h,
      lastError: p
    }))), this._register(this.cursorAuthenticationService.onDidChangeAccessToken(() => {
      this._clearGitRepoEnvironmentTemplatesForAuthChange();
      const s = this.cursorAuthenticationService.getCurrentAuthId();
      s !== this._activeAuthId && (this._activeAuthId = s, this._refreshLogicalEnvironmentsForPrincipalChange());
    })), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(s => {
      s !== this._activeTeamId && (this._activeTeamId = s, this._clearGitRepoEnvironmentTemplatesForAuthChange(), this._refreshLogicalEnvironmentsForPrincipalChange());
    })), this.refresh("initial").catch(s => {
      Ia(s) || this.structuredLogService.error("cloud_environment_template", "CloudEnvironmentTemplateService: Initial fetch failed", s instanceof Error ? s : void 0);
    });
  }
  get data() {
    return this._data;
  }
  _refreshLogicalEnvironmentsForPrincipalChange() {
    this._clearLogicalEnvironmentsForPrincipalChange(), this.cursorAuthenticationService.isAuthenticated() && this.refresh("initial").catch(e => {
      Ia(e) || this.structuredLogService.error("cloud_environment_template", "CloudEnvironmentTemplateService: Principal refresh failed", e instanceof Error ? e : void 0);
    });
  }
  refresh(e = "manual") {
    return this._runRefresh(e).catch(t => {
      if (Ia(t)) throw t;
    });
  }
  _runRefresh(e) {
    return this._refreshFlight.isInFlight && this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: Coalesced refresh", {
      reason: e
    }), this._refreshFlight.run(t => this._refresh(zn(), e, t));
  }
  refreshIfStale(e) {
    return Date.now() - this._lastCompletedRefreshMs < e ? Promise.resolve() : this.refresh("staleness");
  }
  refreshGitRepoEnvironmentTemplates() {
    const e = this._gitRepoAuthEpoch.value,
      t = this._gitRepoRefreshOperation;
    if (t?.authEpoch === e) return this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: Coalesced GitHub repo refresh", {
      reason: "project-picker"
    }), t.promise;
    const n = zn();
    let i;
    const r = this._refreshGitRepoEnvironmentTemplates(n, "project-picker", e).finally(() => {
      this._gitRepoRefreshOperation === i && (this._gitRepoRefreshOperation = void 0, this._gitRepoAuthEpoch.value === i.authEpoch && this._isFetchingGitRepoEnvironmentTemplates.set(!1));
    });
    return i = {
      authEpoch: e,
      promise: r
    }, this._gitRepoRefreshOperation = i, this._isFetchingGitRepoEnvironmentTemplates.set(!0), r;
  }
  async _refresh(e, t, n) {
    const i = Date.now();
    this._lastError.set(void 0), this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: Refresh started", {
      requestId: e,
      reason: t
    }), await this._fetchLogicalEnvironments(e, n), this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: Refresh completed", {
      requestId: e,
      reason: t,
      elapsedMs: Date.now() - i
    });
  }
  async _refreshGitRepoEnvironmentTemplates(e, t, n) {
    if (n !== this._gitRepoAuthEpoch.value) return;
    const i = Date.now();
    this._lastError.set(void 0), this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: GitHub repo refresh started", {
      requestId: e,
      reason: t
    }), await this._fetchGitRepoEnvironmentTemplatesAndUpdate(e, n), this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: GitHub repo refresh completed", {
      requestId: e,
      reason: t,
      elapsedMs: Date.now() - i
    });
  }
  markGithubRepoAccessible(e) {
    const t = Cfa(e);
    if (t === void 0) return;
    const n = this._githubRepos.value;
    n.some(i => i.url === t.url) || this._githubRepos.set([...n, t]), this._provenAccessibleGithubRepos.set(t.url, t), this._githubConnected.set(!0), this._hasFetchedGitRepoEnvironmentTemplates.set(!0), this._gitRepoFetchedAuthEpoch.set(this._gitRepoAuthEpoch.value), this._gitRepoFetchFailedAuthEpoch.set(null);
  }
  lookUpGitReposMissingFromCatalog(e) {
    if (Object.keys(this._truncatedScmInstallations.value).length === 0 || !this._isSearchFirstRepoPickerEnabled()) return !1;
    const t = this._gitRepoAuthEpoch.value;
    for (const n of e) {
      const i = Cfa(n);
      if (i === void 0) continue;
      const r = BM(i.url);
      r === "" || this._gitRepoLookups.has(r) || this._listedGitRepoKeys().has(r) || (this._gitRepoLookups.set(r, "pending"), this._gitRepoLookupsInFlight.set(this._gitRepoLookupsInFlight.value + 1), this._gitRepoLookupLimiter.queue(() => this._lookUpGitRepo(i, r, t)));
    }
    return !0;
  }
  isGitRepoLookupPending(e) {
    if (this._gitRepoLookups.size === 0) return !1;
    const t = Cfa(e);
    return t !== void 0 && this._gitRepoLookups.get(BM(t.url)) === "pending";
  }
  whenGitRepoLookupsSettled() {
    return this._gitRepoLookupLimiter.whenIdle();
  }
  _isSearchFirstRepoPickerEnabled() {
    return this.experimentService.checkFeatureGate("glass_search_first_repo_picker", {
      disableExposureLog: !0
    });
  }
  _isBitbucketServerListingEnabled() {
    return this.experimentService.checkFeatureGate("cloud_agent_bitbucket_server_repos", {
      disableExposureLog: !0
    });
  }
  _listedGitRepoKeys() {
    const e = this._githubRepos.value;
    return this._listedRepoKeys?.repos !== e && (this._listedRepoKeys = {
      repos: e,
      keys: new Set(e.map(t => BM(t.url)))
    }), this._listedRepoKeys.keys;
  }
  async _lookUpGitRepo(e, t, n) {
    const i = () => n === this._gitRepoAuthEpoch.value;
    let r;
    try {
      if (!i()) return;
      const s = e.name.slice(e.name.lastIndexOf("/") + 1);
      r = (await this.listGitRepoEnvironmentTemplatesBySearch(s)).find(a => BM(a.url) === t);
    } catch (s) {
      !Ia(s) && !$2(s) && this.structuredLogService.error("cloud_environment_template", "CloudEnvironmentTemplateService: Failed to look up a repo missing from the catalog", s instanceof Error ? s : void 0);
    } finally {
      i() && (r !== void 0 ? (this._reposFoundByLookup.set(r.url, r), this._listedGitRepoKeys().has(t) || this._githubRepos.set([...this._githubRepos.value, r]), this._gitRepoLookups.delete(t)) : this._gitRepoLookups.set(t, "missed"), this._gitRepoLookupsInFlight.set(Math.max(0, this._gitRepoLookupsInFlight.value - 1)));
    }
  }
  async refreshLogicalEnvironments(e) {
    var t = [];
    try {
      const r = Xbm(t, Wre(e?.signal));
      if (r.token.isCancellationRequested) throw new Ml();
      await BP(this._runRefresh("manual"), r.token);
    } catch (r) {
      var n = r,
        i = !0;
    } finally {
      Zbm(t, n, i);
    }
  }
  async listLogicalEnvironmentsBySearch(e, t) {
    const n = e.trim();
    if (n === "") return [];
    if (t?.signal?.aborted) throw new Ml();
    const i = this._signOutEpoch,
      r = zn(),
      s = await this.aiService.backgroundComposerClient();
    if (t?.signal?.aborted || i !== this._signOutEpoch) throw new Ml();
    const o = await s.listEnvironments(new wCt({
      includeEnvironmentJson: !1,
      searchQuery: n
    }), {
      headers: od(r),
      signal: t?.signal
    });
    if (i !== this._signOutEpoch) throw new Ml();
    return [...o.environments];
  }
  async listGitRepoEnvironmentTemplatesBySearch(e, t) {
    const n = e.trim();
    if (n === "") return [];
    if (t?.signal?.aborted) throw new Ml();
    const i = this._gitRepoAuthEpoch.value,
      r = await this._awaitSearchableScmPartitions(t?.signal);
    if (t?.signal?.aborted || i !== this._gitRepoAuthEpoch.value) throw new Ml();
    if (!r.some(c => $Ho(c).length > 0)) return [];
    const s = await this.cursorAuthenticationService.dashboardClient();
    if (t?.signal?.aborted || i !== this._gitRepoAuthEpoch.value) throw new Ml();
    const o = await uib(s, r, n, {
      signal: t?.signal,
      logService: this.structuredLogService
    });
    if (i !== this._gitRepoAuthEpoch.value) throw new Ml();
    const a = this._isBitbucketServerListingEnabled() ? this._bitbucketServerHosts.value : {};
    return o.filter(c => !UZt(c.installation) || Object.hasOwn(a, AHe(c.installation))).flatMap(c => this._mapInstallationReposToTemplates([{
      repos: c.repos
    }], c.installation));
  }
  async _awaitSearchableScmPartitions(e) {
    const t = this._gitRepoRefreshOperation;
    this._scmPartitions === void 0 && t !== void 0 && t.authEpoch === this._gitRepoAuthEpoch.value && (await new Promise((i, r) => {
      const s = () => r(new Ml());
      e?.addEventListener("abort", s, {
        once: !0
      });
      const o = () => {
        e?.removeEventListener("abort", s), i();
      };
      t.promise.then(o, o);
    }));
    const n = this._scmPartitions ?? this._restoredScmPartitions();
    return this._isBitbucketServerListingEnabled() ? n : n.filter(i => !UZt(i.installation));
  }
  _restoredScmPartitions() {
    return Xnb(this._githubRepos.value, this._truncatedScmInstallations.value, this._bitbucketServerHosts.value);
  }
  _setScmPartitions(e) {
    this._scmPartitions = e;
    for (const [t, n] of this._gitRepoLookups) n === "missed" && this._gitRepoLookups.delete(t);
    e !== void 0 && (this._truncatedScmInstallations.set(znb(e)), this._bitbucketServerHosts.set(Ynb(e))), this._gitRepoCatalogGeneration.set(this._gitRepoCatalogGeneration.value + 1);
  }
  clearForSignOut() {
    this._activeAuthId = this.cursorAuthenticationService.getCurrentAuthId(), this._activeTeamId = this.cursorAuthenticationService.getTeamId(), this._clearGitRepoEnvironmentTemplatesForAuthChange(), this._refreshLogicalEnvironmentsForPrincipalChange();
  }
  _clearLogicalEnvironmentsForPrincipalChange() {
    this._logicalEnvironmentsAbort.abort(), this._logicalEnvironmentsAbort = new AbortController(), this._refreshFlight.invalidate(), this._lastCompletedRefreshMs = 0, this._signOutEpoch++, this._isFetchingLogicalEnvironments.set(!1), this._logicalEnvironments.set([]), this._hasFetchedLogicalEnvironments.set(!1), this._hasSettledLogicalEnvironments.set(!1), this._lastError.set(void 0), this.storageService.remove(Qbm, 0), this.storageService.remove(Jbm, 0);
  }
  _clearGitRepoEnvironmentTemplatesForAuthChange() {
    this._isFetchingGitRepoEnvironmentTemplates.set(!1), this._gitRepoAuthEpoch.set(this._gitRepoAuthEpoch.value + 1), this._gitRepoFetchedAuthEpoch.set(null), this._gitRepoFetchFailedAuthEpoch.set(null), this._hasFetchedGitRepoEnvironmentTemplates.set(!1), this._githubConnected.set(void 0), this._githubRepos.set([]), this._setScmPartitions(void 0), this._truncatedScmInstallations.set({}), this._bitbucketServerHosts.set({}), this._provenAccessibleGithubRepos.clear(), this._reposFoundByLookup.clear(), this._gitRepoLookups.clear(), this._gitRepoLookupsInFlight.set(0), this.storageService.remove(eym, 0), this.storageService.remove(tym, 0), this.storageService.remove(nym, 0);
  }
  async _fetchGitRepoEnvironmentTemplatesAndUpdate(e, t) {
    const n = () => t === this._gitRepoAuthEpoch.value;
    if (n()) {
      this._gitRepoFetchFailedAuthEpoch.set(null);
      try {
        const i = await this.cursorAuthenticationService.dashboardClient();
        if (!n()) return;
        const r = this._scmPartitions ?? this._restoredScmPartitions(),
          s = this._isSearchFirstRepoPickerEnabled(),
          o = this._isBitbucketServerListingEnabled(),
          {
            providers: a,
            results: c,
            partitions: l,
            githubDotcomError: u,
            firstError: h
          } = await Lyp(i, {
            expandIncomplete: "installation-pages",
            searchOnlyAboveRepoCount: s ? Fyp : void 0,
            shouldAbort: () => !n(),
            previous: r,
            bitbucketServerHosts: o ? "list" : "drop-restored"
          });
        if (!n()) return;
        let p = 0,
          g = !1;
        for (const [b, y] of c.entries()) {
          const w = a[b];
          if (y.status === "fulfilled") {
            y.value.status === "success" && (p++, t$n(w) && (g = !0, this._githubConnected.set(y.value.connected)));
            continue;
          }
          if (UZt(w)) {
            this.structuredLogService.error("cloud_environment_template", "Bitbucket Data Center repo refresh failed", void 0, Iyp(w.id, y.reason, e));
            continue;
          }
          this.structuredLogService.error("cloud_environment_template", `Failed to fetch ${w.id} repositories`, y.reason instanceof Error ? y.reason : void 0, e === void 0 ? void 0 : {
            requestId: e
          });
        }
        if (p === 0) throw h ?? new Error("No SCM providers were refreshed");
        if (!o) {
          const b = this._bitbucketServerHosts.value;
          for (const [y, w] of this._reposFoundByLookup) w.gitEnterpriseUuid !== void 0 && Object.hasOwn(b, w.gitEnterpriseUuid) && this._reposFoundByLookup.delete(y);
        }
        const f = l.flatMap(b => this._mapInstallationReposToTemplates(b.repoResponses, b.installation));
        for (const b of [...this._provenAccessibleGithubRepos.values(), ...this._reposFoundByLookup.values()]) f.some(y => y.url === b.url) || f.push(b);
        const v = P4S(this._githubRepos.value, f);
        v && this._githubRepos.set(v), this._setScmPartitions(l), g ? (this._hasFetchedGitRepoEnvironmentTemplates.set(!0), this._gitRepoFetchedAuthEpoch.set(t), this._gitRepoFetchFailedAuthEpoch.set(null)) : (this._lastError.set(u instanceof Error ? u.message : String(u)), this._gitRepoFetchFailedAuthEpoch.set(t));
      } catch (i) {
        if (!n()) return;
        this.structuredLogService.error("cloud_environment_template", "CloudEnvironmentTemplateService: Failed to fetch GitHub repos", i instanceof Error ? i : void 0, e === void 0 ? void 0 : {
          requestId: e
        }), this._lastError.set(i instanceof Error ? i.message : String(i)), this._gitRepoFetchFailedAuthEpoch.set(t);
      }
    }
  }
  _mapInstallationReposToTemplates(e, t) {
    return e.flatMap(n => n.repos.map(i => ({
      type: "gitRepo",
      name: `${i.owner}/${i.name}`,
      url: iym(i.htmlUrl),
      ...(t.gitEnterpriseUuid !== void 0 ? {
        gitEnterpriseUuid: t.gitEnterpriseUuid
      } : {}),
      ...(t.provider === "github" && i.repoNodeId !== "" ? {
        scmRepoNodeId: i.repoNodeId
      } : {})
    })));
  }
  async _fetchLogicalEnvironments(e, t) {
    var n = [];
    try {
      this._isFetchingLogicalEnvironments.set(!0);
      const s = this._signOutEpoch,
        o = () => s === this._signOutEpoch && t.isCurrent(),
        a = this._logicalEnvironmentsAbort.signal,
        c = Xbm(n, Wre(a)),
        l = this._logicalEnvironments.value.length === 0;
      try {
        const u = await this.aiService.backgroundComposerClient(),
          h = [];
        let p;
        do {
          const g = new wCt({
              limit: x4S,
              pageToken: p,
              includeEnvironmentJson: !1
            }),
            f = await this._listLogicalEnvironmentsPage({
              listPage: () => u.listEnvironments(g, {
                headers: od(e),
                signal: a
              }),
              isCurrent: o,
              requestId: e,
              cancellation: c.token
            });
          if (!o()) throw new Ml();
          h.push(...f.environments), l && this._publishLogicalEnvironments(h);
          const v = f.nextPageToken ?? "";
          if (f.hasMore && v === "") throw new Error("ListEnvironments reported more pages without a next_page_token");
          p = f.hasMore ? v : void 0;
        } while (p !== void 0);
        l || this._publishLogicalEnvironments(h), this._hasFetchedLogicalEnvironments.set(!0), this._hasSettledLogicalEnvironments.set(!0), this._lastCompletedRefreshMs = Date.now();
      } catch (u) {
        throw $2(u) || Ia(u) || !o() ? Ia(u) ? u : new Ml() : (this.structuredLogService.error("cloud_environment_template", "CloudEnvironmentTemplateService: Failed to fetch logical environments", u instanceof Error ? u : void 0, {
          requestId: e
        }), this._lastError.set(u instanceof Error ? u.message : String(u)), this._hasSettledLogicalEnvironments.set(!0), u);
      } finally {
        o() && this._isFetchingLogicalEnvironments.set(!1);
      }
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      Zbm(n, i, r);
    }
  }
  _publishLogicalEnvironments(e) {
    const t = L4S(this._logicalEnvironments.value, N4S(e));
    t && this._logicalEnvironments.set(t);
  }
  async _listLogicalEnvironmentsPage({
    listPage: e,
    isCurrent: t,
    requestId: n,
    cancellation: i
  }) {
    for (let r = 0;; r++) {
      if (!t()) throw new Ml();
      try {
        return await e();
      } catch (s) {
        const o = O4S(s, r);
        if (o === void 0 || !t() || this._arePageRetriesDisabled()) throw s;
        this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: Retrying a ListEnvironments page", {
          requestId: n,
          retryAttempt: r + 1,
          code: s instanceof Wo ? ps[s.code] : void 0,
          delayMs: Math.round(o)
        }), await $l(o, i);
      }
    }
  }
  _arePageRetriesDisabled() {
    return this.experimentService.checkFeatureGate("retry_interceptor_disabled", {
      disableExposureLog: !0
    });
  }
};
Tfa = re([Azn(0, ju), Azn(1, Yh), Azn(2, _n), Azn(3, Xs), Azn(4, zr)], Tfa), un(TEe, Tfa, 1, 1), GXh(), I(), we(), ms(), wo();
var Rzn = class extends Ee {
  constructor(e) {
    super();
    let t = e.getCurrentAuthId();
    const n = () => {
      const i = e.getCurrentAuthId();
      i !== t && nZy(), t = i;
    };
    e.addLoginChangedListener(n), this._register({
      dispose: () => e.removeLoginChangedListener(n)
    });
  }
};
Rzn.ID = "workbench.contrib.viewerScopedPullRequestCache", Rzn = re([C(0, Xs)], Rzn), ls(Rzn.ID, Rzn, ds.AfterRestored, {
  disableInGlass: !0
}), I(), we(), ms(), bqt(), wz();
var Efa = class extends Ee {
  constructor(e, t) {
    super(), this._register(e.onDidEndCloudAgentTurn(n => {
      t.invalidateArtifactListing(n);
    }));
  }
};
Efa = re([C(0, kz), C(1, H0t)], Efa), ls(void 0, Efa, ds.AfterRestored), I(), we(), Mn(), L1();
var F4S = class extends Ee {
  constructor() {
    super(...arguments), this._workerId = new zd(Ob.pending()), this.workerId = this._workerId;
  }
  setWorkerId(e) {
    Ob.isResolved(this._workerId.value) && this._workerId.value.value === e || this._workerId.set(Ob.resolved(e));
  }
};
un(_Jo, F4S, 1), I(), Ct(), we(), Mn(), nt(), Kw(), Vn(), di(), Qt(), Dar(), d0(), AYt(), I(), Il(), Kw(), RTt();
function B4S(e) {
  return xsr(e).map(k4n);
}
function U4S(e) {
  const t = new Set();
  for (const n of e ?? []) {
    const i = BM(n);
    i.length > 0 && t.add(i);
  }
  return t;
}
function rym(e) {
  return [e.fetchUrl, e.pushUrl].filter(t => t !== void 0 && t.length > 0);
}
function sym(e, t = {}) {
  const n = U4S(t.cloudEnvironmentRepoUrls);
  let i, r;
  for (const s of e) {
    const o = s.fetchUrl ?? s.pushUrl;
    if (!o || (i ??= o, n.size === 0)) continue;
    const a = rym(s).find(c => n.has(BM(c)));
    if (a !== void 0) {
      if (s.name === "origin") return a;
      r ??= a;
    }
  }
  return r ?? i;
}
function oym(e) {
  for (const t of e) {
    const n = rym(t).find(i => Ujt(i));
    if (n !== void 0) return n;
  }
}
PM();
var aym = "workspaceMetadata.entries",
  $4S = Pe.object({
    gitRemoteUrl: Pe.string().optional(),
    paths: Pe.array(Pe.object({
      gitRemoteUrl: Pe.string().optional()
    }).passthrough()).optional()
  }),
  H4S = Pe.object({
    path: Pe.string(),
    gitRemoteUrl: Pe.string().optional()
  }),
  W4S = Pe.object({
    gitRemoteUrl: Pe.string().optional(),
    folderUri: Pe.string().optional(),
    paths: Pe.array(Pe.unknown()).optional()
  });
function eFe(e) {
  if (!e) return;
  const t = a0(e);
  return t.length > 0 ? t : void 0;
}
function cym(e, t, n) {
  if (!(e === void 0 && t === void 0 && n === void 0)) return {
    isWorktree: e,
    spawnedFromRepo: t,
    cursorManagedWorktreeRepoUrl: n
  };
}
function G4S(e, t) {
  return cym(t?.isWorktree ?? e?.isWorktree, eFe(t?.spawnedFromRepo) ?? e?.spawnedFromRepo, eFe(t?.cursorManagedWorktreeRepoUrl) ?? e?.cursorManagedWorktreeRepoUrl);
}
function j4S(e) {
  return cym(e?.isWorktree, eFe(e?.spawnedFromRepo), eFe(e?.cursorManagedWorktreeRepoUrl));
}
function Ifa(e) {
  return e ? e.filter(t => t.uri.toString().trim().length > 0).map(t => ({
    uri: t.uri,
    displayPath: t.displayPath
  })) : [];
}
function V4S(e) {
  if (!e) return [];
  const t = [];
  for (const n of e) {
    const i = e1_(n);
    i && t.push(i);
  }
  return t;
}
function xfa(e) {
  return e == null ? [] : e.filter(t => t.repoPath.length > 0).map(t => {
    const n = eFe(t.repoUrl),
      i = Wtr({
        repoUrl: n,
        originRepoUrl: eFe(t.originRepoUrl)
      });
    return {
      repoPath: t.repoPath,
      repoUrl: n,
      originRepoUrl: i
    };
  });
}
function q4S(e, t, n) {
  return e.some(i => i.repoUrl === n.repoUrl) ? n.originRepoUrl ? e.map(i => i.repoUrl === n.repoUrl && !i.originRepoUrl ? {
    ...i,
    originRepoUrl: n.originRepoUrl
  } : i) : e : [...e, {
    repoPath: t,
    ...n
  }];
}
function lym(e) {
  const t = e?.trim();
  return t || void 0;
}
function uym(e) {
  const t = e?.trim();
  return t || void 0;
}
function z4S(e) {
  const t = $4S.safeParse(e);
  if (!t.success) return !1;
  const {
    gitRemoteUrl: n,
    paths: i
  } = t.data;
  if (n !== void 0 && n.length > 0) return !0;
  for (const r of i ?? []) if (r.gitRemoteUrl !== void 0 && r.gitRemoteUrl.length > 0) return !0;
  return !1;
}
function K4S(e) {
  if (!z4S(e)) return [];
  const t = W4S.safeParse(e);
  if (!t.success) return [];
  const {
      gitRemoteUrl: n,
      folderUri: i,
      paths: r
    } = t.data,
    s = [];
  for (const l of r ?? []) {
    const u = H4S.safeParse(l);
    if (!u.success) continue;
    const h = eFe(u.data.gitRemoteUrl);
    if (!h) continue;
    let p = "";
    try {
      p = Ae.parse(u.data.path).fsPath;
    } catch {
      p = u.data.path;
    }
    p.length > 0 && s.push({
      repoPath: p,
      repoUrl: h
    });
  }
  const o = eFe(n);
  if (o && i) {
    let l = "";
    try {
      l = Ae.parse(i).fsPath;
    } catch {
      l = i;
    }
    l.length > 0 && s.unshift({
      repoPath: l,
      repoUrl: o
    });
  }
  if (s.length === 0) return [];
  const a = new Set(),
    c = [];
  for (const l of s) a.has(l.repoPath) || (a.add(l.repoPath), c.push(l));
  return c;
}
function Y4S(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n].repoPath !== t[n].repoPath || e[n].repoUrl !== t[n].repoUrl || e[n].originRepoUrl !== t[n].originRepoUrl) return !1;
  return !0;
}
function X4S(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (!t1_(e[n], t[n])) return !1;
  return !0;
}
function Z4S(e, t) {
  return !!e && e.workspaceId === t.workspaceId && e.displayPath === t.displayPath && e.worktreeInfo?.isWorktree === t.worktreeInfo?.isWorktree && e.worktreeInfo?.spawnedFromRepo === t.worktreeInfo?.spawnedFromRepo && e.worktreeInfo?.cursorManagedWorktreeRepoUrl === t.worktreeInfo?.cursorManagedWorktreeRepoUrl && e.folderUri === t.folderUri && e.configPath === t.configPath && e.workerId === t.workerId && e.workerName === t.workerName && X4S(e.paths, t.paths) && Y4S(e.trackedGitRepos, t.trackedGitRepos);
}
var Afa = class extends Ee {
  constructor(e, t) {
    super(), this.storageService = e, this._instantiationService = t, this._onDidChangeMetadata = this._register(new be()), this.onDidChangeMetadata = this._onDidChangeMetadata.event, this.metadataCache = new Map(), this.folderUriIndex = new Map(), this.orchestratorItemsByWorkspaceId = new Map(), this.loadFromStorage();
  }
  loadFromStorage() {
    const e = this.storageService.get(aym, -1);
    if (e) try {
      const t = JSON.parse(e);
      if (Array.isArray(t.entries)) {
        for (const n of t.entries) if (n.workspaceId) {
          const i = Ifa(V4S(Array.isArray(n.paths) ? n.paths : []));
          let r = xfa(n.trackedGitRepos);
          r.length === 0 && (r = K4S(n)), this.setCachedMetadata({
            workspaceId: n.workspaceId,
            displayPath: n.displayPath,
            worktreeInfo: j4S(n.worktreeInfo),
            folderUri: n.folderUri,
            configPath: n.configPath,
            paths: i,
            trackedGitRepos: r,
            workerId: lym(n.workerId),
            workerName: uym(n.workerName)
          });
        }
      }
    } catch {}
  }
  saveToStorage() {
    const e = [];
    for (const i of this.metadataCache.values()) {
      const r = Ifa(i.paths),
        s = xfa(i.trackedGitRepos);
      e.push({
        workspaceId: i.workspaceId,
        displayPath: i.displayPath,
        worktreeInfo: i.worktreeInfo,
        folderUri: i.folderUri,
        configPath: i.configPath,
        paths: r,
        trackedGitRepos: s,
        workerId: i.workerId,
        workerName: i.workerName
      });
    }
    const n = JSON.stringify({
      entries: e
    });
    this.storageService.store(aym, n, -1, 1);
  }
  setCachedMetadata(e) {
    const t = this.metadataCache.get(e.workspaceId);
    if (t && t.folderUri !== e.folderUri && this.removeFromFolderUriIndex(t), this.metadataCache.set(e.workspaceId, e), e.folderUri !== void 0) {
      let n = this.folderUriIndex.get(e.folderUri);
      n || (n = new Set(), this.folderUriIndex.set(e.folderUri, n)), n.add(e.workspaceId);
    }
  }
  removeFromFolderUriIndex(e) {
    if (e.folderUri === void 0) return;
    const t = this.folderUriIndex.get(e.folderUri);
    t && (t.delete(e.workspaceId), t.size === 0 && this.folderUriIndex.delete(e.folderUri));
  }
  getMetadata(e) {
    const t = this.metadataCache.get(e.id) ?? this.getCursorManagedWorktreeFallbackMetadata(e) ?? this.getFolderUriFallbackMetadata(e),
      n = this.getOrchestratorFallbackGitRemote(e);
    if (!t && !n) return;
    const i = hp(e) ? e.uri.toString() : t?.folderUri,
      r = mk(e) ? e.configPath.toString() : t?.configPath,
      s = t?.paths ?? [];
    let o = t?.trackedGitRepos ?? [];
    return n && hp(e) && (o = q4S(o, e.uri.fsPath, n)), {
      workspaceId: e.id,
      displayPath: t?.displayPath,
      worktreeInfo: t?.worktreeInfo,
      folderUri: i,
      configPath: r,
      paths: s,
      trackedGitRepos: o,
      workerId: t?.workerId,
      workerName: t?.workerName
    };
  }
  getOrchestratorFallbackGitRemote(e) {
    if (!hp(e)) return;
    this.explorerOrchestratorService ??= this._instantiationService.invokeFunction(i => i.get(mUn));
    const t = this.explorerOrchestratorService.remoteExplorerItems.value;
    if (this.orchestratorItemsIndexSource !== t) {
      this.orchestratorItemsByWorkspaceId.clear();
      for (const i of t) {
        let r = this.orchestratorItemsByWorkspaceId.get(i.workspaceId);
        r || (r = [], this.orchestratorItemsByWorkspaceId.set(i.workspaceId, r)), r.push(i);
      }
      this.orchestratorItemsIndexSource = t;
    }
    const n = this.orchestratorItemsByWorkspaceId.get(e.id);
    if (n) for (const i of n) {
      const r = eFe(sym(i.remotes));
      if (r) {
        const s = Wtr({
          repoUrl: r,
          originRepoUrl: eFe(oym(i.remotes))
        });
        return {
          repoUrl: r,
          originRepoUrl: s
        };
      }
    }
  }
  getCursorManagedWorktreeFallbackMetadata(e) {
    if (hp(e)) return this.findFolderUriMatches(e.uri).find(t => t.worktreeInfo?.cursorManagedWorktreeRepoUrl !== void 0);
  }
  getFolderUriFallbackMetadata(e) {
    if (!hp(e)) return;
    const t = this.findFolderUriMatches(e.uri);
    if (t.length !== 0) return t.find(n => n.trackedGitRepos.some(i => !!i.repoUrl)) ?? t[0];
  }
  findCanonicalIdByFolderUri(e) {
    const t = this.findFolderUriMatches(e);
    return t.length === 0 ? void 0 : (t.find(i => K3o(i.workspaceId)) ?? t[0]).workspaceId;
  }
  findFolderUriMatches(e) {
    const t = this.folderUriIndex.get(e.toString());
    if (!t) return [];
    const n = [];
    for (const i of t) {
      const r = this.metadataCache.get(i);
      r && n.push(r);
    }
    return n;
  }
  updateMetadata(e, t) {
    const n = e.id,
      i = this.metadataCache.get(n),
      r = hp(e) ? e.uri.toString() : i?.folderUri,
      s = mk(e) ? e.configPath.toString() : i?.configPath,
      o = t.displayPath ?? i?.displayPath,
      a = t.paths !== void 0 ? Ifa(t.paths) : i?.paths ?? [],
      c = G4S(i?.worktreeInfo, t.worktreeInfo),
      l = Object.prototype.hasOwnProperty.call(t, "workerId") ? lym(t.workerId) : i?.workerId,
      u = Object.prototype.hasOwnProperty.call(t, "workerName") ? uym(t.workerName) : i?.workerName;
    let h;
    t.trackedGitRepos !== void 0 ? h = xfa(t.trackedGitRepos) : h = i?.trackedGitRepos ?? [];
    const p = {
      workspaceId: n,
      displayPath: o,
      worktreeInfo: c,
      folderUri: r,
      configPath: s,
      paths: a,
      trackedGitRepos: h,
      workerId: l,
      workerName: u
    };
    Z4S(i, p) || (this.setCachedMetadata(p), this.saveToStorage(), this._onDidChangeMetadata.fire({
      kind: "updated",
      metadata: p
    }));
  }
  deleteMetadata(e) {
    const t = this.metadataCache.get(e);
    t && (this.metadataCache.delete(e), this.removeFromFolderUriIndex(t), this.saveToStorage(), this._onDidChangeMetadata.fire({
      kind: "deleted",
      metadata: t
    }));
  }
  getAllMetadata() {
    return Array.from(this.metadataCache.values());
  }
  clearAllMetadata() {
    if (this.metadataCache.size === 0) return;
    const e = Array.from(this.metadataCache.values());
    this.metadataCache.clear(), this.folderUriIndex.clear(), this.saveToStorage();
    for (const t of e) this._onDidChangeMetadata.fire({
      kind: "deleted",
      metadata: t
    });
  }
};
Afa = re([C(0, _n), C(1, wt)], Afa), un(G2, Afa, 1, 1), I(), we(), hi(), YE(), T7e(), qn(), Ui(), Qt(), Wi(), Mn(), ul(), di(), OC(), FR(), SC(), jr(), Dg(), py(), I(), nt();
var dym = Zu("multiRootWorkspaceFileService");
PM();
function hym(e) {
  return e.trim().replace(/\s+/g, " ").replace(/[\\/:*?"<>|]+/g, "-").replace(/\.+$/g, "").trim();
}