var UWc = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.aiService = t, this.structuredLogService = e, this.storageService = n, this.cursorAuthenticationService = i, this.experimentService = r, this._provenAccessibleGithubRepos = new Map(), this._reposFoundByLookup = new Map(), this._gitRepoLookups = new Map(), this._gitRepoLookupLimiter = this._register(new Rx(XJE)), this._signOutEpoch = 0, this._refreshFlight = this._register(new hJ()), this._logicalEnvironmentsAbort = new AbortController(), this._lastCompletedRefreshMs = 0, this._register(On(() => this._logicalEnvironmentsAbort.abort())), this._activeAuthId = this.cursorAuthenticationService.getCurrentAuthId(), this._activeTeamId = this.cursorAuthenticationService.getTeamId(), this._gitRepoAuthEpoch = new aa(0), this._gitRepoFetchedAuthEpoch = new aa(null), this._gitRepoFetchFailedAuthEpoch = new aa(null), this._gitRepoCatalogGeneration = new aa(0), this._gitRepoLookupsInFlight = new aa(0), this._githubConnected = new aa(void 0), this.storageService.remove(JEb, 0), this.storageService.remove(eIb, 0), this._githubRepos = FWc(this.storageService, tIb, [], s => s), this._truncatedScmInstallations = this._register(FWc(this.storageService, nIb, {}, YEw)), this._bitbucketServerHosts = this._register(FWc(this.storageService, iIb, {}, VEw)), this._logicalEnvironments = new aa([]), this._isFetchingGitRepoEnvironmentTemplates = new aa(!1), this._isFetchingLogicalEnvironments = new aa(!1), this._hasFetchedGitRepoEnvironmentTemplates = new aa(!1), this._hasFetchedLogicalEnvironments = new aa(!1), this._hasSettledLogicalEnvironments = new aa(!1), this._lastError = new aa(void 0), this._data = this._register(new I4e([this._githubRepos, this._logicalEnvironments, this._isFetchingGitRepoEnvironmentTemplates, this._isFetchingLogicalEnvironments, this._hasFetchedGitRepoEnvironmentTemplates, this._hasFetchedLogicalEnvironments, this._hasSettledLogicalEnvironments, this._lastError, this._gitRepoAuthEpoch, this._gitRepoFetchedAuthEpoch, this._gitRepoFetchFailedAuthEpoch, this._gitRepoCatalogGeneration, this._truncatedScmInstallations, this._githubConnected, this._gitRepoLookupsInFlight], (s, o, a, l, c, u, d, h, p, f, g, _, b, y, S) => ({
      githubRepos: s,
      logicalEnvironments: o,
      isFetching: a || l,
      isFetchingLogicalEnvironments: l,
      hasFetchedInitial: u && c,
      hasFetchedCoreEnvironments: u,
      hasFetchedGitRepoEnvironmentTemplates: c,
      githubConnected: y,
      gitRepoAuthEpoch: p,
      gitRepoFetchedAuthEpoch: f,
      gitRepoFetchFailedAuthEpoch: g,
      gitRepoCatalogGeneration: _,
      gitRepoCatalogIncomplete: Object.keys(b).length > 0,
      gitRepoLookupsInFlight: S,
      hasFetchedLogicalEnvironments: u,
      hasSettledLogicalEnvironments: d,
      lastError: h
    }))), this._register(this.cursorAuthenticationService.onDidChangeAccessToken(() => {
      this._clearGitRepoEnvironmentTemplatesForAuthChange();
      const s = this.cursorAuthenticationService.getCurrentAuthId();
      s !== this._activeAuthId && (this._activeAuthId = s, this._refreshLogicalEnvironmentsForPrincipalChange());
    })), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(s => {
      s !== this._activeTeamId && (this._activeTeamId = s, this._clearGitRepoEnvironmentTemplatesForAuthChange(), this._refreshLogicalEnvironmentsForPrincipalChange());
    })), this.refresh("initial").catch(s => {
      Ra(s) || this.structuredLogService.error("cloud_environment_template", "CloudEnvironmentTemplateService: Initial fetch failed", s instanceof Error ? s : void 0);
    });
  }
  get data() {
    return this._data;
  }
  _refreshLogicalEnvironmentsForPrincipalChange() {
    this._clearLogicalEnvironmentsForPrincipalChange(), this.cursorAuthenticationService.isAuthenticated() && this.refresh("initial").catch(t => {
      Ra(t) || this.structuredLogService.error("cloud_environment_template", "CloudEnvironmentTemplateService: Principal refresh failed", t instanceof Error ? t : void 0);
    });
  }
  refresh(t = "manual") {
    return this._runRefresh(t).catch(e => {
      if (Ra(e)) throw e;
    });
  }
  _runRefresh(t) {
    return this._refreshFlight.isInFlight && this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: Coalesced refresh", {
      reason: t
    }), this._refreshFlight.run(e => this._refresh(xi(), t, e));
  }
  refreshIfStale(t) {
    return Date.now() - this._lastCompletedRefreshMs < t ? Promise.resolve() : this.refresh("staleness");
  }
  refreshGitRepoEnvironmentTemplates() {
    const t = this._gitRepoAuthEpoch.value,
      e = this._gitRepoRefreshOperation;
    if (e?.authEpoch === t) return this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: Coalesced GitHub repo refresh", {
      reason: "project-picker"
    }), e.promise;
    const n = xi();
    let i;
    const r = this._refreshGitRepoEnvironmentTemplates(n, "project-picker", t).finally(() => {
      this._gitRepoRefreshOperation === i && (this._gitRepoRefreshOperation = void 0, this._gitRepoAuthEpoch.value === i.authEpoch && this._isFetchingGitRepoEnvironmentTemplates.set(!1));
    });
    return i = {
      authEpoch: t,
      promise: r
    }, this._gitRepoRefreshOperation = i, this._isFetchingGitRepoEnvironmentTemplates.set(!0), r;
  }
  async _refresh(t, e, n) {
    const i = Date.now();
    this._lastError.set(void 0), this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: Refresh started", {
      requestId: t,
      reason: e
    }), await this._fetchLogicalEnvironments(t, n), this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: Refresh completed", {
      requestId: t,
      reason: e,
      elapsedMs: Date.now() - i
    });
  }
  async _refreshGitRepoEnvironmentTemplates(t, e, n) {
    if (n !== this._gitRepoAuthEpoch.value) return;
    const i = Date.now();
    this._lastError.set(void 0), this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: GitHub repo refresh started", {
      requestId: t,
      reason: e
    }), await this._fetchGitRepoEnvironmentTemplatesAndUpdate(t, n), this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: GitHub repo refresh completed", {
      requestId: t,
      reason: e,
      elapsedMs: Date.now() - i
    });
  }
  markGithubRepoAccessible(t) {
    const e = BWc(t);
    if (e === void 0) return;
    const n = this._githubRepos.value;
    n.some(i => i.url === e.url) || this._githubRepos.set([...n, e]), this._provenAccessibleGithubRepos.set(e.url, e), this._githubConnected.set(!0), this._hasFetchedGitRepoEnvironmentTemplates.set(!0), this._gitRepoFetchedAuthEpoch.set(this._gitRepoAuthEpoch.value), this._gitRepoFetchFailedAuthEpoch.set(null);
  }
  lookUpGitReposMissingFromCatalog(t) {
    if (Object.keys(this._truncatedScmInstallations.value).length === 0 || !this._isSearchFirstRepoPickerEnabled()) return !1;
    const e = this._gitRepoAuthEpoch.value;
    for (const n of t) {
      const i = BWc(n);
      if (i === void 0) continue;
      const r = tf(i.url);
      r === "" || this._gitRepoLookups.has(r) || this._listedGitRepoKeys().has(r) || (this._gitRepoLookups.set(r, "pending"), this._gitRepoLookupsInFlight.set(this._gitRepoLookupsInFlight.value + 1), this._gitRepoLookupLimiter.queue(() => this._lookUpGitRepo(i, r, e)));
    }
    return !0;
  }
  isGitRepoLookupPending(t) {
    if (this._gitRepoLookups.size === 0) return !1;
    const e = BWc(t);
    return e !== void 0 && this._gitRepoLookups.get(tf(e.url)) === "pending";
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
    const t = this._githubRepos.value;
    return this._listedRepoKeys?.repos !== t && (this._listedRepoKeys = {
      repos: t,
      keys: new Set(t.map(e => tf(e.url)))
    }), this._listedRepoKeys.keys;
  }
  async _lookUpGitRepo(t, e, n) {
    const i = () => n === this._gitRepoAuthEpoch.value;
    let r;
    try {
      if (!i()) return;
      const s = t.name.slice(t.name.lastIndexOf("/") + 1);
      r = (await this.listGitRepoEnvironmentTemplatesBySearch(s)).find(a => tf(a.url) === e);
    } catch (s) {
      !Ra(s) && !xP(s) && this.structuredLogService.error("cloud_environment_template", "CloudEnvironmentTemplateService: Failed to look up a repo missing from the catalog", s instanceof Error ? s : void 0);
    } finally {
      i() && (r !== void 0 ? (this._reposFoundByLookup.set(r.url, r), this._listedGitRepoKeys().has(e) || this._githubRepos.set([...this._githubRepos.value, r]), this._gitRepoLookups.delete(e)) : this._gitRepoLookups.set(e, "missed"), this._gitRepoLookupsInFlight.set(Math.max(0, this._gitRepoLookupsInFlight.value - 1)));
    }
  }
  async refreshLogicalEnvironments(t) {
    var e = [];
    try {
      const r = QEb(e, Pde(t?.signal));
      if (r.token.isCancellationRequested) throw new Mc();
      await zN(this._runRefresh("manual"), r.token);
    } catch (r) {
      var n = r,
        i = !0;
    } finally {
      ZEb(e, n, i);
    }
  }
  async listLogicalEnvironmentsBySearch(t, e) {
    const n = t.trim();
    if (n === "") return [];
    if (e?.signal?.aborted) throw new Mc();
    const i = this._signOutEpoch,
      r = xi(),
      s = await this.aiService.backgroundComposerClient();
    if (e?.signal?.aborted || i !== this._signOutEpoch) throw new Mc();
    const o = await s.listEnvironments(new zot({
      includeEnvironmentJson: !1,
      searchQuery: n
    }), {
      headers: bh(r),
      signal: e?.signal
    });
    if (i !== this._signOutEpoch) throw new Mc();
    return [...o.environments];
  }
  async listGitRepoEnvironmentTemplatesBySearch(t, e) {
    const n = t.trim();
    if (n === "") return [];
    if (e?.signal?.aborted) throw new Mc();
    const i = this._gitRepoAuthEpoch.value,
      r = await this._awaitSearchableScmPartitions(e?.signal);
    if (e?.signal?.aborted || i !== this._gitRepoAuthEpoch.value) throw new Mc();
    if (!r.some(l => rZl(l).length > 0)) return [];
    const s = await this.cursorAuthenticationService.dashboardClient();
    if (e?.signal?.aborted || i !== this._gitRepoAuthEpoch.value) throw new Mc();
    const o = await dIw(s, r, n, {
      signal: e?.signal,
      logService: this.structuredLogService
    });
    if (i !== this._gitRepoAuthEpoch.value) throw new Mc();
    const a = this._isBitbucketServerListingEnabled() ? this._bitbucketServerHosts.value : {};
    return o.filter(l => !HOn(l.installation) || Object.hasOwn(a, Jut(l.installation))).flatMap(l => this._mapInstallationReposToTemplates([{
      repos: l.repos
    }], l.installation));
  }
  async _awaitSearchableScmPartitions(t) {
    const e = this._gitRepoRefreshOperation;
    this._scmPartitions === void 0 && e !== void 0 && e.authEpoch === this._gitRepoAuthEpoch.value && (await new Promise((i, r) => {
      const s = () => r(new Mc());
      t?.addEventListener("abort", s, {
        once: !0
      });
      const o = () => {
        t?.removeEventListener("abort", s), i();
      };
      e.promise.then(o, o);
    }));
    const n = this._scmPartitions ?? this._restoredScmPartitions();
    return this._isBitbucketServerListingEnabled() ? n : n.filter(i => !HOn(i.installation));
  }
  _restoredScmPartitions() {
    return QEw(this._githubRepos.value, this._truncatedScmInstallations.value, this._bitbucketServerHosts.value);
  }
  _setScmPartitions(t) {
    this._scmPartitions = t;
    for (const [e, n] of this._gitRepoLookups) n === "missed" && this._gitRepoLookups.delete(e);
    t !== void 0 && (this._truncatedScmInstallations.set(KEw(t)), this._bitbucketServerHosts.set(XEw(t))), this._gitRepoCatalogGeneration.set(this._gitRepoCatalogGeneration.value + 1);
  }
  clearForSignOut() {
    this._activeAuthId = this.cursorAuthenticationService.getCurrentAuthId(), this._activeTeamId = this.cursorAuthenticationService.getTeamId(), this._clearGitRepoEnvironmentTemplatesForAuthChange(), this._refreshLogicalEnvironmentsForPrincipalChange();
  }
  _clearLogicalEnvironmentsForPrincipalChange() {
    this._logicalEnvironmentsAbort.abort(), this._logicalEnvironmentsAbort = new AbortController(), this._refreshFlight.invalidate(), this._lastCompletedRefreshMs = 0, this._signOutEpoch++, this._isFetchingLogicalEnvironments.set(!1), this._logicalEnvironments.set([]), this._hasFetchedLogicalEnvironments.set(!1), this._hasSettledLogicalEnvironments.set(!1), this._lastError.set(void 0), this.storageService.remove(JEb, 0), this.storageService.remove(eIb, 0);
  }
  _clearGitRepoEnvironmentTemplatesForAuthChange() {
    this._isFetchingGitRepoEnvironmentTemplates.set(!1), this._gitRepoAuthEpoch.set(this._gitRepoAuthEpoch.value + 1), this._gitRepoFetchedAuthEpoch.set(null), this._gitRepoFetchFailedAuthEpoch.set(null), this._hasFetchedGitRepoEnvironmentTemplates.set(!1), this._githubConnected.set(void 0), this._githubRepos.set([]), this._setScmPartitions(void 0), this._truncatedScmInstallations.set({}), this._bitbucketServerHosts.set({}), this._provenAccessibleGithubRepos.clear(), this._reposFoundByLookup.clear(), this._gitRepoLookups.clear(), this._gitRepoLookupsInFlight.set(0), this.storageService.remove(tIb, 0), this.storageService.remove(nIb, 0), this.storageService.remove(iIb, 0);
  }
  async _fetchGitRepoEnvironmentTemplatesAndUpdate(t, e) {
    const n = () => e === this._gitRepoAuthEpoch.value;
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
            results: l,
            partitions: c,
            githubDotcomError: u,
            firstError: d
          } = await Nkv(i, {
            expandIncomplete: "installation-pages",
            searchOnlyAboveRepoCount: s ? YFi : void 0,
            shouldAbort: () => !n(),
            previous: r,
            bitbucketServerHosts: o ? "list" : "drop-restored"
          });
        if (!n()) return;
        let h = 0,
          p = !1;
        for (const [_, b] of l.entries()) {
          const y = a[_];
          if (b.status === "fulfilled") {
            b.value.status === "success" && (h++, VFi(y) && (p = !0, this._githubConnected.set(b.value.connected)));
            continue;
          }
          if (HOn(y)) {
            this.structuredLogService.error("cloud_environment_template", "Bitbucket Data Center repo refresh failed", void 0, Ikv(y.id, b.reason, t));
            continue;
          }
          this.structuredLogService.error("cloud_environment_template", `Failed to fetch ${y.id} repositories`, b.reason instanceof Error ? b.reason : void 0, t === void 0 ? void 0 : {
            requestId: t
          });
        }
        if (h === 0) throw d ?? new Error("No SCM providers were refreshed");
        if (!o) {
          const _ = this._bitbucketServerHosts.value;
          for (const [b, y] of this._reposFoundByLookup) y.gitEnterpriseUuid !== void 0 && Object.hasOwn(_, y.gitEnterpriseUuid) && this._reposFoundByLookup.delete(b);
        }
        const f = c.flatMap(_ => this._mapInstallationReposToTemplates(_.repoResponses, _.installation));
        for (const _ of [...this._provenAccessibleGithubRepos.values(), ...this._reposFoundByLookup.values()]) f.some(b => b.url === _.url) || f.push(_);
        const g = neI(this._githubRepos.value, f);
        g && this._githubRepos.set(g), this._setScmPartitions(c), p ? (this._hasFetchedGitRepoEnvironmentTemplates.set(!0), this._gitRepoFetchedAuthEpoch.set(e), this._gitRepoFetchFailedAuthEpoch.set(null)) : (this._lastError.set(u instanceof Error ? u.message : String(u)), this._gitRepoFetchFailedAuthEpoch.set(e));
      } catch (i) {
        if (!n()) return;
        this.structuredLogService.error("cloud_environment_template", "CloudEnvironmentTemplateService: Failed to fetch GitHub repos", i instanceof Error ? i : void 0, t === void 0 ? void 0 : {
          requestId: t
        }), this._lastError.set(i instanceof Error ? i.message : String(i)), this._gitRepoFetchFailedAuthEpoch.set(e);
      }
    }
  }
  _mapInstallationReposToTemplates(t, e) {
    return t.flatMap(n => n.repos.map(i => ({
      type: "gitRepo",
      name: `${i.owner}/${i.name}`,
      url: rIb(i.htmlUrl),
      ...(e.gitEnterpriseUuid !== void 0 ? {
        gitEnterpriseUuid: e.gitEnterpriseUuid
      } : {}),
      ...(e.provider === "github" && i.repoNodeId !== "" ? {
        scmRepoNodeId: i.repoNodeId
      } : {})
    })));
  }
  async _fetchLogicalEnvironments(t, e) {
    var n = [];
    try {
      this._isFetchingLogicalEnvironments.set(!0);
      const s = this._signOutEpoch,
        o = () => s === this._signOutEpoch && e.isCurrent(),
        a = this._logicalEnvironmentsAbort.signal,
        l = QEb(n, Pde(a)),
        c = this._logicalEnvironments.value.length === 0;
      try {
        const u = await this.aiService.backgroundComposerClient(),
          d = [];
        let h;
        do {
          const p = new zot({
              limit: QJE,
              pageToken: h,
              includeEnvironmentJson: !1
            }),
            f = await this._listLogicalEnvironmentsPage({
              listPage: () => u.listEnvironments(p, {
                headers: bh(t),
                signal: a
              }),
              isCurrent: o,
              requestId: t,
              cancellation: l.token
            });
          if (!o()) throw new Mc();
          d.push(...f.environments), c && this._publishLogicalEnvironments(d);
          const g = f.nextPageToken ?? "";
          if (f.hasMore && g === "") throw new Error("ListEnvironments reported more pages without a next_page_token");
          h = f.hasMore ? g : void 0;
        } while (h !== void 0);
        c || this._publishLogicalEnvironments(d), this._hasFetchedLogicalEnvironments.set(!0), this._hasSettledLogicalEnvironments.set(!0), this._lastCompletedRefreshMs = Date.now();
      } catch (u) {
        throw xP(u) || Ra(u) || !o() ? Ra(u) ? u : new Mc() : (this.structuredLogService.error("cloud_environment_template", "CloudEnvironmentTemplateService: Failed to fetch logical environments", u instanceof Error ? u : void 0, {
          requestId: t
        }), this._lastError.set(u instanceof Error ? u.message : String(u)), this._hasSettledLogicalEnvironments.set(!0), u);
      } finally {
        o() && this._isFetchingLogicalEnvironments.set(!1);
      }
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      ZEb(n, i, r);
    }
  }
  _publishLogicalEnvironments(t) {
    const e = ieI(this._logicalEnvironments.value, reI(t));
    e && this._logicalEnvironments.set(e);
  }
  async _listLogicalEnvironmentsPage({
    listPage: t,
    isCurrent: e,
    requestId: n,
    cancellation: i
  }) {
    for (let r = 0;; r++) {
      if (!e()) throw new Mc();
      try {
        return await t();
      } catch (s) {
        const o = seI(s, r);
        if (o === void 0 || !e() || this._arePageRetriesDisabled()) throw s;
        this.structuredLogService.info("cloud_environment_template", "CloudEnvironmentTemplateService: Retrying a ListEnvironments page", {
          requestId: n,
          retryAttempt: r + 1,
          code: s instanceof Ts ? tr[s.code] : void 0,
          delayMs: Math.round(o)
        }), await pd(o, i);
      }
    }
  }
  _arePageRetriesDisabled() {
    return this.experimentService.checkFeatureGate("retry_interceptor_disabled", {
      disableExposureLog: !0
    });
  }
};
UWc = Ae([XVi(0, Ql), XVi(1, qh), XVi(2, yi), XVi(3, ts), XVi(4, Pr)], UWc), Cn($1, UWc, 1, 1), WGf(), E(), Ve(), sa(), Rs(), Ime();
var QVi = class extends at {
  constructor(t) {
    super();
    let e = t.getCurrentAuthId();
    const n = () => {
      const i = t.getCurrentAuthId();
      i !== e && NVg(), e = i;
    };
    t.addLoginChangedListener(n), this._register({
      dispose: () => t.removeLoginChangedListener(n)
    });
  }
};
QVi.ID = "workbench.contrib.viewerScopedPullRequestCache", QVi = Ae([F(0, ts)], QVi), Wo(QVi.ID, QVi, Ho.AfterRestored, {
  disableInGlass: !0
}), E(), Ve(), sa(), wat(), vT();
var jWc = class extends at {
  constructor(t, e) {
    super(), this._register(t.onDidEndCloudAgentTurn(n => {
      e.invalidateArtifactListing(n);
    }));
  }
};
jWc = Ae([F(0, BC), F(1, Zqe)], jWc), Wo(void 0, jWc, Ho.AfterRestored), E(), Ve(), Un(), Ug();
var oeI = class extends at {
  constructor() {
    super(...arguments), this._workerId = new aa(Mp.pending()), this.workerId = this._workerId;
  }
  setWorkerId(t) {
    Mp.isResolved(this._workerId.value) && this._workerId.value.value === t || this._workerId.set(Mp.resolved(t));
  }
};
Cn(A8c, oeI, 1), E(), qt(), Ve(), Un(), kt(), S_(), er(), wr(), Sn(), CPi(), Bh(), Ale(), aZl(), Ng();
var sIb = "workspaceMetadata.entries",
  aeI = Ge.object({
    gitRemoteUrl: Ge.string().optional(),
    paths: Ge.array(Ge.object({
      gitRemoteUrl: Ge.string().optional()
    }).passthrough()).optional()
  }),
  leI = Ge.object({
    path: Ge.string(),
    gitRemoteUrl: Ge.string().optional()
  }),
  ceI = Ge.object({
    gitRemoteUrl: Ge.string().optional(),
    folderUri: Ge.string().optional(),
    paths: Ge.array(Ge.unknown()).optional()
  });
function kQe(t) {
  if (!t) return;
  const e = cg(t);
  return e.length > 0 ? e : void 0;
}
function oIb(t, e, n) {
  if (!(t === void 0 && e === void 0 && n === void 0)) return {
    isWorktree: t,
    spawnedFromRepo: e,
    cursorManagedWorktreeRepoUrl: n
  };
}
function ueI(t, e) {
  return oIb(e?.isWorktree ?? t?.isWorktree, kQe(e?.spawnedFromRepo) ?? t?.spawnedFromRepo, kQe(e?.cursorManagedWorktreeRepoUrl) ?? t?.cursorManagedWorktreeRepoUrl);
}
function deI(t) {
  return oIb(t?.isWorktree, kQe(t?.spawnedFromRepo), kQe(t?.cursorManagedWorktreeRepoUrl));
}
function $Wc(t) {
  return t ? t.filter(e => e.uri.toString().trim().length > 0).map(e => ({
    uri: e.uri,
    displayPath: e.displayPath
  })) : [];
}
function heI(t) {
  if (!t) return [];
  const e = [];
  for (const n of t) {
    const i = CYk(n);
    i && e.push(i);
  }
  return e;
}
function HWc(t) {
  return t == null ? [] : t.filter(e => e.repoPath.length > 0).map(e => {
    const n = kQe(e.repoUrl),
      i = Tcs({
        repoUrl: n,
        originRepoUrl: kQe(e.originRepoUrl)
      });
    return {
      repoPath: e.repoPath,
      repoUrl: n,
      originRepoUrl: i
    };
  });
}
function peI(t, e, n) {
  return t.some(i => i.repoUrl === n.repoUrl) ? n.originRepoUrl ? t.map(i => i.repoUrl === n.repoUrl && !i.originRepoUrl ? {
    ...i,
    originRepoUrl: n.originRepoUrl
  } : i) : t : [...t, {
    repoPath: e,
    ...n
  }];
}
function aIb(t) {
  const e = t?.trim();
  return e || void 0;
}
function lIb(t) {
  const e = t?.trim();
  return e || void 0;
}
function meI(t) {
  const e = aeI.safeParse(t);
  if (!e.success) return !1;
  const {
    gitRemoteUrl: n,
    paths: i
  } = e.data;
  if (n !== void 0 && n.length > 0) return !0;
  for (const r of i ?? []) if (r.gitRemoteUrl !== void 0 && r.gitRemoteUrl.length > 0) return !0;
  return !1;
}
function feI(t) {
  if (!meI(t)) return [];
  const e = ceI.safeParse(t);
  if (!e.success) return [];
  const {
      gitRemoteUrl: n,
      folderUri: i,
      paths: r
    } = e.data,
    s = [];
  for (const c of r ?? []) {
    const u = leI.safeParse(c);
    if (!u.success) continue;
    const d = kQe(u.data.gitRemoteUrl);
    if (!d) continue;
    let h = "";
    try {
      h = st.parse(u.data.path).fsPath;
    } catch {
      h = u.data.path;
    }
    h.length > 0 && s.push({
      repoPath: h,
      repoUrl: d
    });
  }
  const o = kQe(n);
  if (o && i) {
    let c = "";
    try {
      c = st.parse(i).fsPath;
    } catch {
      c = i;
    }
    c.length > 0 && s.unshift({
      repoPath: c,
      repoUrl: o
    });
  }
  if (s.length === 0) return [];
  const a = new Set(),
    l = [];
  for (const c of s) a.has(c.repoPath) || (a.add(c.repoPath), l.push(c));
  return l;
}
function geI(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n].repoPath !== e[n].repoPath || t[n].repoUrl !== e[n].repoUrl || t[n].originRepoUrl !== e[n].originRepoUrl) return !1;
  return !0;
}
function veI(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (!TYk(t[n], e[n])) return !1;
  return !0;
}
function _eI(t, e) {
  return !!t && t.workspaceId === e.workspaceId && t.displayPath === e.displayPath && t.worktreeInfo?.isWorktree === e.worktreeInfo?.isWorktree && t.worktreeInfo?.spawnedFromRepo === e.worktreeInfo?.spawnedFromRepo && t.worktreeInfo?.cursorManagedWorktreeRepoUrl === e.worktreeInfo?.cursorManagedWorktreeRepoUrl && t.folderUri === e.folderUri && t.configPath === e.configPath && t.workerId === e.workerId && t.workerName === e.workerName && veI(t.paths, e.paths) && geI(t.trackedGitRepos, e.trackedGitRepos);
}
var WWc = class extends at {
  constructor(t, e) {
    super(), this.storageService = t, this._instantiationService = e, this._onDidChangeMetadata = this._register(new Ze()), this.onDidChangeMetadata = this._onDidChangeMetadata.event, this.metadataCache = new Map(), this.folderUriIndex = new Map(), this.orchestratorItemsByWorkspaceId = new Map(), this.loadFromStorage();
  }
  loadFromStorage() {
    const t = this.storageService.get(sIb, -1);
    if (t) try {
      const e = JSON.parse(t);
      if (Array.isArray(e.entries)) {
        for (const n of e.entries) if (n.workspaceId) {
          const i = $Wc(heI(Array.isArray(n.paths) ? n.paths : []));
          let r = HWc(n.trackedGitRepos);
          r.length === 0 && (r = feI(n)), this.setCachedMetadata({
            workspaceId: n.workspaceId,
            displayPath: n.displayPath,
            worktreeInfo: deI(n.worktreeInfo),
            folderUri: n.folderUri,
            configPath: n.configPath,
            paths: i,
            trackedGitRepos: r,
            workerId: aIb(n.workerId),
            workerName: lIb(n.workerName)
          });
        }
      }
    } catch {}
  }
  saveToStorage() {
    const t = [];
    for (const i of this.metadataCache.values()) {
      const r = $Wc(i.paths),
        s = HWc(i.trackedGitRepos);
      t.push({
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
      entries: t
    });
    this.storageService.store(sIb, n, -1, 1);
  }
  setCachedMetadata(t) {
    const e = this.metadataCache.get(t.workspaceId);
    if (e && e.folderUri !== t.folderUri && this.removeFromFolderUriIndex(e), this.metadataCache.set(t.workspaceId, t), t.folderUri !== void 0) {
      let n = this.folderUriIndex.get(t.folderUri);
      n || (n = new Set(), this.folderUriIndex.set(t.folderUri, n)), n.add(t.workspaceId);
    }
  }
  removeFromFolderUriIndex(t) {
    if (t.folderUri === void 0) return;
    const e = this.folderUriIndex.get(t.folderUri);
    e && (e.delete(t.workspaceId), e.size === 0 && this.folderUriIndex.delete(t.folderUri));
  }
  getMetadata(t) {
    const e = this.metadataCache.get(t.id) ?? this.getCursorManagedWorktreeFallbackMetadata(t) ?? this.getFolderUriFallbackMetadata(t),
      n = this.getOrchestratorFallbackGitRemote(t);
    if (!e && !n) return;
    const i = Kl(t) ? t.uri.toString() : e?.folderUri,
      r = Eh(t) ? t.configPath.toString() : e?.configPath,
      s = e?.paths ?? [];
    let o = e?.trackedGitRepos ?? [];
    return n && Kl(t) && (o = peI(o, t.uri.fsPath, n)), {
      workspaceId: t.id,
      displayPath: e?.displayPath,
      worktreeInfo: e?.worktreeInfo,
      folderUri: i,
      configPath: r,
      paths: s,
      trackedGitRepos: o,
      workerId: e?.workerId,
      workerName: e?.workerName
    };
  }
  getOrchestratorFallbackGitRemote(t) {
    if (!Kl(t)) return;
    this.explorerOrchestratorService ??= this._instantiationService.invokeFunction(i => i.get(RPn));
    const e = this.explorerOrchestratorService.remoteExplorerItems.value;
    if (this.orchestratorItemsIndexSource !== e) {
      this.orchestratorItemsByWorkspaceId.clear();
      for (const i of e) {
        let r = this.orchestratorItemsByWorkspaceId.get(i.workspaceId);
        r || (r = [], this.orchestratorItemsByWorkspaceId.set(i.workspaceId, r)), r.push(i);
      }
      this.orchestratorItemsIndexSource = e;
    }
    const n = this.orchestratorItemsByWorkspaceId.get(t.id);
    if (n) for (const i of n) {
      const r = kQe(oZl(i.remotes));
      if (r) {
        const s = Tcs({
          repoUrl: r,
          originRepoUrl: kQe(Bkv(i.remotes))
        });
        return {
          repoUrl: r,
          originRepoUrl: s
        };
      }
    }
  }
  getCursorManagedWorktreeFallbackMetadata(t) {
    if (Kl(t)) return this.findFolderUriMatches(t.uri).find(e => e.worktreeInfo?.cursorManagedWorktreeRepoUrl !== void 0);
  }
  getFolderUriFallbackMetadata(t) {
    if (!Kl(t)) return;
    const e = this.findFolderUriMatches(t.uri);
    if (e.length !== 0) return e.find(n => n.trackedGitRepos.some(i => !!i.repoUrl)) ?? e[0];
  }
  findCanonicalIdByFolderUri(t) {
    const e = this.findFolderUriMatches(t);
    return e.length === 0 ? void 0 : (e.find(i => Twl(i.workspaceId)) ?? e[0]).workspaceId;
  }
  findFolderUriMatches(t) {
    const e = this.folderUriIndex.get(t.toString());
    if (!e) return [];
    const n = [];
    for (const i of e) {
      const r = this.metadataCache.get(i);
      r && n.push(r);
    }
    return n;
  }
  updateMetadata(t, e) {
    const n = t.id,
      i = this.metadataCache.get(n),
      r = Kl(t) ? t.uri.toString() : i?.folderUri,
      s = Eh(t) ? t.configPath.toString() : i?.configPath,
      o = e.displayPath ?? i?.displayPath,
      a = e.paths !== void 0 ? $Wc(e.paths) : i?.paths ?? [],
      l = ueI(i?.worktreeInfo, e.worktreeInfo),
      c = Object.prototype.hasOwnProperty.call(e, "workerId") ? aIb(e.workerId) : i?.workerId,
      u = Object.prototype.hasOwnProperty.call(e, "workerName") ? lIb(e.workerName) : i?.workerName;
    let d;
    e.trackedGitRepos !== void 0 ? d = HWc(e.trackedGitRepos) : d = i?.trackedGitRepos ?? [];
    const h = {
      workspaceId: n,
      displayPath: o,
      worktreeInfo: l,
      folderUri: r,
      configPath: s,
      paths: a,
      trackedGitRepos: d,
      workerId: c,
      workerName: u
    };
    _eI(i, h) || (this.setCachedMetadata(h), this.saveToStorage(), this._onDidChangeMetadata.fire({
      kind: "updated",
      metadata: h
    }));
  }
  deleteMetadata(t) {
    const e = this.metadataCache.get(t);
    e && (this.metadataCache.delete(t), this.removeFromFolderUriIndex(e), this.saveToStorage(), this._onDidChangeMetadata.fire({
      kind: "deleted",
      metadata: e
    }));
  }
  getAllMetadata() {
    return Array.from(this.metadataCache.values());
  }
  clearAllMetadata() {
    if (this.metadataCache.size === 0) return;
    const t = Array.from(this.metadataCache.values());
    this.metadataCache.clear(), this.folderUriIndex.clear(), this.saveToStorage();
    for (const e of t) this._onDidChangeMetadata.fire({
      kind: "deleted",
      metadata: e
    });
  }
};
WWc = Ae([F(0, yi), F(1, _n)], WWc), Cn(tg, WWc, 1, 1), E(), Ve(), Yi(), PM(), HTt(), Ri(), Rr(), Sn(), fs(), Un(), zp(), wr(), qx(), HD(), s2(), ao(), y_(), Rw(), QFi(), Ng();
function cIb(t) {
  return t.trim().replace(/\s+/g, " ").replace(/[\\/:*?"<>|]+/g, "-").replace(/\.+$/g, "").trim();
}