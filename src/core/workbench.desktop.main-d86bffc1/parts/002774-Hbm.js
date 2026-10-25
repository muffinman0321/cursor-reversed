function Hbm(e) {
  const t = l4S(e);
  if (t) try {
    const n = new URL(t),
      i = n.hostname.toLowerCase(),
      r = n.pathname.split("/").filter(Boolean);
    if (r.length < 2) return;
    const s = r[0],
      o = r[1].replace(/\.git$/i, "");
    return !xGv(i) || !$bm.test(s) || !$bm.test(o) ? void 0 : {
      owner: s,
      repo: o
    };
  } catch {
    return;
  }
}
function u4S(e) {
  return Hbm(e) !== void 0;
}
function d4S(e) {
  return typeof e == "object" && e !== null;
}
function h4S(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return {
      status: "error"
    };
  }
  if (!Array.isArray(t)) return {
    status: "error"
  };
  let n;
  for (const i of t) {
    if (!d4S(i)) continue;
    const r = typeof i.url == "string" ? i.url.trim() : "";
    if (r) {
      if (typeof i.state == "string" && i.state.trim().toUpperCase() === "OPEN") return {
        status: "found",
        url: r
      };
      n ??= r;
    }
  }
  return n ? {
    status: "found",
    url: n
  } : {
    status: "none"
  };
}
async function p4S(e) {
  const t = e.branchName.trim();
  if (!t) return {
    status: "unavailable"
  };
  const n = Hbm(e.repoUrl);
  if (!n) return {
    status: "unavailable"
  };
  const i = xzn("gh pr list", ["--repo", `${n.owner}/${n.repo}`, "--head", t, "--state", "all", "--json", "url,state"]);
  if (i === void 0) return {
    status: "unavailable"
  };
  try {
    if (await e.agentExecProviderService.waitForProviderRegistration(), (await e.agentExecProviderService.spawn("gh --version", {
      cwd: e.cwd
    })).code !== 0) return {
      status: "unavailable"
    };
  } catch {
    return {
      status: "unavailable"
    };
  }
  try {
    const r = await e.agentExecProviderService.spawn(i, {
      cwd: e.cwd
    });
    return r.code === c4S ? {
      status: "unavailable"
    } : r.code !== 0 ? {
      status: "error"
    } : h4S(r.stdout);
  } catch {
    return {
      status: "error"
    };
  }
}
var m4S = 5 * 6e4,
  Wbm = 6e4,
  Gbm = 1e3,
  g4S = 5,
  f4S = "glass_branch_lookup_force_refresh_retry_cap_killswitch",
  v4S = 6e4,
  _4S = 15,
  b4S = "glass_branch_lookup_outage_slow_retry_killswitch",
  y4S = 8,
  S4S = "scm.branch_pr_gh_cli_fallback",
  k4S = {
    found: "success",
    none: "no_result",
    unavailable: "unavailable",
    error: "error"
  },
  w4S = "branchMetadata.prUrl.v1::",
  jbm = class extends Ee {
    constructor(e, t) {
      super(), this.repoUrl = e, this.branchName = t, this.prUrl = new zd(Ob.pending()), this.fetchEpoch = 0, this.inFlight = void 0, this.lastResolvedAtMs = void 0, this.pendingRevalidationCadence = "retry", this.forceRefresh = void 0, this.forceRefreshRetryHandle = this._register(new on()), this.lastLookupUnanswered = !1, this.outageRetry = void 0, this.outageRetryHandle = this._register(new on()), this.latched = !1;
    }
  };
function Vbm(e, t, n) {
  e.value = nl(() => {
    e.clear(), n();
  }, t);
}
function bfa(e) {
  const t = a0(e);
  if (!(!t || t.split("/").filter(Boolean).length < 3)) return t;
}
var yfa = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._instantiationService = e, this._storageService = t, this._metricsService = n, this._prLifecycleStore = i, this._privateInferenceEnablementService = r, this._experimentService = s, this._onDidChangeBranchMetadata = this._register(new be()), this.onDidChangeBranchMetadata = this._onDidChangeBranchMetadata.event, this._emptyResult = new zd(Ob.resolved(void 0)), this._branchByKey = this._register(new fo()), this._entryByResolvedPrUrl = new Map(), this._scmBackendClient = this._register(this._instantiationService.createInstance(fb, {
      service: TJo
    })), this._revalidationBatcher = this._register(new HTt(o => `${o.repoUrl}::${o.branchName}`, o => this._fetchBatch(o))), this._register(this._prLifecycleStore.onDidChangeLifecycle(o => this._onResolvedPrLifecycleChanged(o)));
  }
  _persistedPrUrlKey(e, t) {
    return `${w4S}${e}::${t}`;
  }
  _readPersistedPrRecord(e, t) {
    const n = this._storageService.get(this._persistedPrUrlKey(e, t), 0);
    if (n) try {
      return {
        prUrl: JSON.parse(n).prUrl?.trim() || void 0
      };
    } catch {
      return;
    }
  }
  resolveBranch(e, t, n) {
    const i = bfa(e),
      r = t.trim();
    if (!i || !r) return this._emptyResult;
    const s = `${i}::${r}`;
    let o = this._branchByKey.get(s);
    if (!o) {
      o = new jbm(i, r), this._branchByKey.set(s, o);
      const h = this._readPersistedPrRecord(i, r);
      h && o.prUrl.set(Ob.resolved(h.prUrl));
    }
    const a = n?.revalidate === !0,
      c = n?.forceRefresh === !0 || a,
      l = c || this._shouldRevalidate(o),
      u = c || o.inFlight === void 0;
    if (l && u) {
      const h = o.prUrl.value,
        p = Ob.isResolved(h) && (h.value?.trim() ?? "").length > 0;
      n?.forceRefresh === !0 && (this._beginForceRefresh(o), p || o.prUrl.set(Ob.pending())), this._enqueueRevalidation(o, i, r, {
        forceRefresh: n?.forceRefresh === !0,
        revalidate: a
      });
    }
    return o.prUrl;
  }
  seedKnownPrUrl(e, t, n) {
    const i = bfa(e),
      r = t.trim();
    if (!i || !r) return;
    const s = `${i}::${r}`;
    let o = this._branchByKey.get(s);
    o || (o = new jbm(i, r), this._branchByKey.set(s, o));
    const a = n?.trim() || void 0;
    Ob.isResolved(o.prUrl.value) && a === this._peekResolvedPrUrl(o) || (o.lastResolvedAtMs = this._now(), this._commitResolvedPrUrl({
      entry: o,
      repoUrl: i,
      branchName: r,
      resolved: a,
      latched: !1
    }));
  }
  _peekResolvedPrUrl(e) {
    return Ob.isResolved(e.prUrl.value) && e.prUrl.value.value?.trim() || void 0;
  }
  peekBranch(e, t) {
    const n = this.peekBranchState(e, t);
    return Ob.isResolved(n) && n.value?.trim() || void 0;
  }
  peekBranchState(e, t) {
    const n = bfa(e),
      i = t.trim();
    if (!n || !i) return Ob.pending();
    const r = this._branchByKey.get(`${n}::${i}`);
    if (r) return r.prUrl.value;
    const s = this._readPersistedPrRecord(n, i);
    return s ? Ob.resolved(s.prUrl) : Ob.pending();
  }
  _now() {
    return Date.now();
  }
  _shouldRevalidate(e) {
    if (e.lastResolvedAtMs === void 0) return !0;
    if (e.latched) return !1;
    const t = e.prUrl.value,
      n = !Ob.isResolved(t),
      i = this._peekResolvedPrUrl(e),
      r = i !== void 0 && this._isResolvedPrUrlTerminal(i),
      s = e.forceRefresh !== void 0 && n && this._isForceRefreshRetryCapDisabled() ? Gbm : r ? Wbm : Ob.isResolved(t) || e.pendingRevalidationCadence === "passive" ? m4S : Wbm;
    return this._now() - e.lastResolvedAtMs >= s;
  }
  _endForceRefresh(e) {
    e.forceRefresh = void 0, e.forceRefreshRetryHandle.clear();
  }
  _isForceRefreshRetryCapDisabled() {
    return this._experimentService.checkFeatureGate(f4S, {
      disableExposureLog: !0
    });
  }
  _isOutageSlowRetryDisabled() {
    return this._experimentService.checkFeatureGate(b4S, {
      disableExposureLog: !0
    });
  }
  _endOutageRetry(e) {
    e.outageRetry = void 0, e.outageRetryHandle.clear();
  }
  _beginForceRefresh(e) {
    this._endOutageRetry(e), e.forceRefresh ??= {
      retries: 0
    };
  }
  _armOutageRetry(e, t, n) {
    const i = e.outageRetry;
    if (!(i === void 0 || e.outageRetryHandle.value !== void 0)) {
      if (i.retries >= _4S || this._isOutageSlowRetryDisabled()) {
        this._endOutageRetry(e);
        return;
      }
      Vbm(e.outageRetryHandle, v4S, () => {
        if (!(e.outageRetry !== i || e.inFlight !== void 0)) {
          if (Ob.isResolved(e.prUrl.value)) {
            this._endOutageRetry(e);
            return;
          }
          i.retries += 1, this._enqueueRevalidation(e, t, n, {
            outageRetry: !0
          });
        }
      });
    }
  }
  _scheduleForceRefreshRetry(e, t, n, i) {
    const r = this._isForceRefreshRetryCapDisabled();
    let s = Gbm;
    if (r) e.forceRefreshRetryHandle.clear();else {
      if (e.forceRefreshRetryHandle.value !== void 0) return;
      if (t.retries >= g4S) {
        this._endForceRefresh(e), e.lastLookupUnanswered && (e.outageRetry = {
          retries: 0
        }, this._armOutageRetry(e, n, i));
        return;
      }
      s *= 2 ** t.retries, t.retries += 1;
    }
    const o = e.fetchEpoch;
    Vbm(e.forceRefreshRetryHandle, s, () => {
      if (e.forceRefresh !== t || e.inFlight !== void 0) return;
      const a = e.prUrl.value;
      if (Ob.isResolved(a) && (a.value?.trim() ?? "").length > 0) {
        this._endForceRefresh(e);
        return;
      }
      if (!r && e.fetchEpoch !== o) {
        this._scheduleForceRefreshRetry(e, t, n, i);
        return;
      }
      this._enqueueRevalidation(e, n, i, {
        forceRefresh: !0
      });
    });
  }
  _enqueueRevalidation(e, t, n, i) {
    e.fetchEpoch += 1, e.lastLookupUnanswered = !1;
    const r = e.fetchEpoch,
      s = this._revalidationBatcher.schedule({
        repoUrl: t,
        branchName: n,
        forceRefresh: i.forceRefresh === !0 || e.forceRefresh !== void 0,
        revalidate: i.revalidate,
        outageRetry: i.outageRetry
      }).finally(() => {
        if (e.fetchEpoch === r && ((i.outageRetry !== !0 || Ob.isResolved(e.prUrl.value)) && (e.lastResolvedAtMs = this._now()), e.inFlight === s)) {
          e.inFlight = void 0;
          const o = e.prUrl.value,
            a = !Ob.isResolved(o),
            c = Ob.isResolved(o) && (o.value?.trim() ?? "").length > 0,
            l = e.forceRefresh;
          l === void 0 || (this._isForceRefreshRetryCapDisabled() ? c : !a) ? this._endForceRefresh(e) : a && this._scheduleForceRefreshRetry(e, l, t, n), e.outageRetry !== void 0 && (a && e.lastLookupUnanswered ? this._armOutageRetry(e, t, n) : this._endOutageRetry(e));
        }
      });
    e.inFlight = s;
  }
  _refWantsGhCliFallbackOnBatchError(e) {
    return e.forceRefresh === !0 ? !0 : this._branchByKey.get(`${e.repoUrl}::${e.branchName}`)?.forceRefresh !== void 0;
  }
  async _resolveAndApplyGhCliFallbackForRef(e, t) {
    const n = this._branchByKey.get(`${e.repoUrl}::${e.branchName}`);
    if (!n || n.fetchEpoch !== t) return "stale";
    if (e.revalidate || e.outageRetry || !u4S(e.repoUrl)) return "unavailable";
    const i = await this._resolvePullRequestUrlViaGhCli(e.repoUrl, e.branchName);
    return this._metricsService.increment({
      stat: S4S,
      tags: {
        outcome: k4S[i.status]
      }
    }), n.fetchEpoch !== t ? "stale" : (i.status === "found" && this._applyResolvedPrUrl(n, e.repoUrl, e.branchName, [i.url]), i.status);
  }
  _isLegacyGhCliFallbackEnabled() {
    return this._experimentService.checkFeatureGate("glass_branch_pr_gh_fallback_legacy", {
      disableExposureLog: !0
    });
  }
  async _tryGhCliFallbackForRefs(e, t) {
    for (const n of e) {
      const i = t.get(`${n.repoUrl}::${n.branchName}`);
      i !== void 0 && (await this._resolveAndApplyGhCliFallbackForRef(n, i));
    }
  }
  async _resolvePullRequestUrlViaGhCli(e, t) {
    try {
      return await this._instantiationService.invokeFunction(n => p4S({
        repoUrl: e,
        branchName: t,
        agentExecProviderService: n.get(mae)
      }));
    } catch {
      return {
        status: "unavailable"
      };
    }
  }
  async _fetchBatch(e) {
    if (e.length === 0) return;
    const t = new Map();
    for (const i of e) {
      let r = t.get(i.repoUrl);
      r === void 0 && (r = [], t.set(i.repoUrl, r)), r.push(i);
    }
    const n = new pA(y4S);
    try {
      await Promise.all([...t.values()].map(i => n.queue(() => this._fetchRepoBatch(i))));
    } finally {
      n.dispose();
    }
  }
  async _fetchRepoBatch(e) {
    if (e.length === 0) return;
    const t = new Map();
    for (const n of e) {
      const i = `${n.repoUrl}::${n.branchName}`,
        r = this._branchByKey.get(i);
      r && t.set(i, r.fetchEpoch);
    }
    if (!XD(this._privateInferenceEnablementService, "scm-integration")) {
      for (const n of e) {
        const i = `${n.repoUrl}::${n.branchName}`,
          r = this._branchByKey.get(i);
        !r || r.fetchEpoch !== t.get(i) || (Ob.isResolved(r.prUrl.value) || r.prUrl.set(Ob.resolved(void 0)), this._endForceRefresh(r));
      }
      return;
    }
    try {
      const n = tO(await this._scmBackendClient.get(), "scm"),
        i = e.some(o => o.forceRefresh === !0 || o.outageRetry === !0 || this._branchByKey.get(`${o.repoUrl}::${o.branchName}`)?.forceRefresh !== void 0),
        r = await n.batchGetPullRequestForBranch({
          branches: e.map(o => ({
            repoUrl: o.repoUrl,
            branchName: o.branchName
          })),
          skipCache: i
        }),
        s = new Map();
      for (const o of r.results) s.set(`${o.repoUrl}::${o.branchName}`, o.prUrls);
      for (const o of e) {
        const a = `${o.repoUrl}::${o.branchName}`,
          c = s.get(a),
          l = this._branchByKey.get(a),
          u = t.get(a);
        if (!l || u === void 0 || l.fetchEpoch !== u || c === void 0) continue;
        if (c.map(g => g.trim()).find(g => g.length > 0)) {
          this._applyResolvedPrUrl(l, o.repoUrl, o.branchName, c);
          continue;
        }
        if (!this._peekResolvedPrUrl(l)) {
          if (o.outageRetry) continue;
          const g = await this._resolveAndApplyGhCliFallbackForRef(o, u);
          switch (g) {
            case "found":
            case "stale":
              continue;
            case "error":
              l.pendingRevalidationCadence = "passive", this._endForceRefresh(l);
              continue;
            case "none":
            case "unavailable":
              break;
            default:
              return g;
          }
        }
        l.fetchEpoch === u && this._applyResolvedPrUrl(l, o.repoUrl, o.branchName, c);
      }
    } catch (n) {
      const i = r4S(n);
      this._isLegacyGhCliFallbackEnabled() && (i || e.some(s => this._refWantsGhCliFallbackOnBatchError(s))) && (await this._tryGhCliFallbackForRefs(e, t));
      for (const s of e) {
        const o = `${s.repoUrl}::${s.branchName}`,
          a = this._branchByKey.get(o);
        if (!a || a.fetchEpoch !== t.get(o)) continue;
        const c = a.prUrl.value;
        if (!Ob.isResolved(c)) {
          if (i) {
            if (s.outageRetry) continue;
            this._applyResolvedPrUrl(a, s.repoUrl, s.branchName, []);
            continue;
          }
          a.lastLookupUnanswered = !W0t(n), a.forceRefresh !== void 0 && this._isForceRefreshRetryCapDisabled() && this._scheduleForceRefreshRetry(a, a.forceRefresh, s.repoUrl, s.branchName);
          continue;
        }
        a.prUrl.set(Ob.resolved(c.value)), this._endForceRefresh(a);
      }
    }
  }
  _applyResolvedPrUrl(e, t, n, i) {
    const r = i.map(a => a.trim()).filter(a => a.length > 0),
      s = this._peekResolvedPrUrl(e),
      o = r.find(a => !this._isResolvedPrUrlTerminal(a)) ?? (s !== void 0 && r.includes(s) ? s : void 0) ?? r[0];
    this._commitResolvedPrUrl({
      entry: e,
      repoUrl: t,
      branchName: n,
      resolved: o,
      latched: o !== void 0 && !this._isResolvedPrUrlTerminal(o)
    }), this._endForceRefresh(e);
  }
  _isResolvedPrUrlTerminal(e) {
    return M9_(this._prLifecycleStore.getLifecycle(e));
  }
  _onResolvedPrLifecycleChanged(e) {
    const t = this._entryByResolvedPrUrl.get(e),
      n = t && this._peekResolvedPrUrl(t);
    !t || !n || !t.latched || !this._isResolvedPrUrlTerminal(n) || (t.latched = !1, this._beginForceRefresh(t), this._enqueueRevalidation(t, t.repoUrl, t.branchName, {
      forceRefresh: !0
    }));
  }
  _commitResolvedPrUrl(e) {
    const t = this._peekResolvedPrUrl(e.entry);
    if (!e.resolved && t) return;
    e.entry.prUrl.set(Ob.resolved(e.resolved)), e.entry.latched = e.latched, e.entry.pendingRevalidationCadence = "retry";
    const n = Sw(t);
    n && n !== Sw(e.resolved) && this._entryByResolvedPrUrl.get(n) === e.entry && this._entryByResolvedPrUrl.delete(n), e.resolved && this._entryByResolvedPrUrl.set(Sw(e.resolved), e.entry), this._storageService.store(this._persistedPrUrlKey(e.repoUrl, e.branchName), JSON.stringify({
      prUrl: e.resolved ?? null,
      updatedAt: Date.now()
    }), 0, 1), e.resolved !== t && this._onDidChangeBranchMetadata.fire();
  }
};
yfa = re([C(0, wt), C(1, _n), C(2, yp), C(3, x$e), C(4, A1), C(5, zr)], yfa), un(Pir, yfa, 1, 1), I(), gn(), Lr(), Ct(), we(), Mn(), Xn(), iYt();
var C4S = 8,
  qbm = 100,
  zbm = 10,
  T4S = 20;
function Sfa(e, t) {
  return e.score !== t.score ? t.score - e.score : e.recency !== t.recency ? t.recency - e.recency : e.conversationId.localeCompare(t.conversationId);
}
var E4S = class extends Ee {
    constructor(e, t, n) {
      super(), this.query = e, this.providers = t, this.logService = n, this.cancellationTokenSource = this._register(new So()), this.completionDeferred = new $p(), this.resultByConversationId = new Map(), this._onDidProgress = this._register(new be()), this.onDidProgress = this._onDidProgress.event, this.completion = this.completionDeferred.p, e.deadlineAt !== void 0 && (this.deadlineTimer = setTimeout(() => {
        this.deadlineTimer = void 0, this.cancellationTokenSource.cancel(), this.finish("deadline");
      }, Math.max(0, e.deadlineAt - Date.now()))), this._register(en(() => {
        this.deadlineTimer !== void 0 && (clearTimeout(this.deadlineTimer), this.deadlineTimer = void 0);
      })), queueMicrotask(() => void this.run());
    }
    dispose() {
      this.completionDeferred.isSettled || (this.cancellationTokenSource.cancel(), this.finish("cancelled")), super.dispose();
    }
    async run() {
      if (this.cancellationTokenSource.token.isCancellationRequested) {
        this.finish("cancelled");
        return;
      }
      if (this.providers.length === 0 || this.query.text.length === 0) {
        this.finish("complete");
        return;
      }
      const e = await Promise.allSettled(this.providers.map(r => r.search(this.query, this.createProviderProgressReporter(r), this.cancellationTokenSource.token)));
      if (this.completionDeferred.isSettled) return;
      if (this.cancellationTokenSource.token.isCancellationRequested) {
        this.finish("cancelled");
        return;
      }
      let t = 0,
        n = 0,
        i = !1;
      for (let r = 0; r < e.length; r++) {
        const s = e[r],
          o = this.providers[r];
        if (s.status === "rejected") {
          t++, this.logService.warn(`[ConversationSearch] provider failed: ${o.id}`);
          continue;
        }
        s.value.status === "failed" && t++, s.value.status === "cancelled" && n++, s.value.status === "deadline" && (i = !0);
      }
      t + n === this.providers.length ? this.finish(t > 0 ? "failed" : "cancelled") : i ? this.finish("deadline") : this.finish("complete");
    }
    createProviderProgressReporter(e) {
      return {
        report: t => {
          if (this.completionDeferred.isSettled || this.cancellationTokenSource.token.isCancellationRequested) return;
          if (t.kind === "status") {
            this._onDidProgress.fire(t);
            return;
          }
          const n = t.results.slice(0, qbm);
          for (const i of n) this.mergeResult({
            ...i,
            providerId: e.id
          });
          this._onDidProgress.fire({
            kind: "results",
            results: this.getSortedResults()
          });
        }
      };
    }
    mergeResult(e) {
      const t = this.resultByConversationId.get(e.conversationId);
      if (t !== void 0) {
        Sfa(e, t) < 0 && this.resultByConversationId.set(e.conversationId, e);
        return;
      }
      const n = this.query.limit;
      if (this.resultByConversationId.size < n) {
        this.resultByConversationId.set(e.conversationId, e);
        return;
      }
      const r = this.getSortedResults().at(-1);
      r !== void 0 && Sfa(e, r) < 0 && (this.resultByConversationId.delete(r.conversationId), this.resultByConversationId.set(e.conversationId, e));
    }
    getSortedResults() {
      return Array.from(this.resultByConversationId.values()).sort(Sfa);
    }
    finish(e) {
      this.completionDeferred.isSettled || (this.deadlineTimer !== void 0 && (clearTimeout(this.deadlineTimer), this.deadlineTimer = void 0), this.completionDeferred.complete({
        status: e
      }));
    }
  },
  kfa = class extends Ee {
    constructor(e) {
      super(), this.logService = e, this._onDidChangeIndex = this._register(new be()), this.providers = new Map(), this.providerDiagnosticsLeases = this._register(new fo()), this.diagnosticsLeaseCount = 0, this.diagnosticsGeneration = 0, this.activeQueries = new Map(), this.recentQueryEvents = [], this.onDidChangeIndex = this._onDidChangeIndex.event;
    }
    acquireDiagnostics() {
      if (this.diagnosticsLeaseCount++, this.diagnosticsLeaseCount === 1) {
        this.diagnosticsGeneration++;
        for (const t of this.providers.values()) this.acquireProviderDiagnostics(t);
      }
      let e = !1;
      return en(() => {
        e || (e = !0, this.diagnosticsLeaseCount = Math.max(0, this.diagnosticsLeaseCount - 1), this.diagnosticsLeaseCount === 0 && (this.diagnosticsGeneration++, this.activeQueries.clear(), this.recentQueryEvents.length = 0, this.providerDiagnosticsLeases.clearAndDisposeAll()));
      });
    }
    acquireProviderDiagnostics(e) {
      this.providerDiagnosticsLeases.has(e.id) || e.acquireDiagnostics === void 0 || this.providerDiagnosticsLeases.set(e.id, e.acquireDiagnostics());
    }
    getAvailability() {
      if (this.providers.size === 0) return {
        available: !1,
        reason: "no-providers"
      };
      for (const e of this.providers.values()) if (e.getAvailability().available) return {
        available: !0
      };
      return {
        available: !1,
        reason: "disabled"
      };
    }
    registerProvider(e) {
      if (this.providers.has(e.id)) throw new Error(`Conversation search provider already registered: ${e.id}`);
      if (this.providers.size >= C4S) throw new Error("Conversation search provider limit reached");
      return this.providers.set(e.id, e), this.diagnosticsLeaseCount > 0 && this.acquireProviderDiagnostics(e), en(() => {
        this.providers.get(e.id) === e && (this.providerDiagnosticsLeases.deleteAndDispose(e.id), this.providers.delete(e.id));
      });
    }
    search(e) {
      const t = this.diagnosticsLeaseCount > 0 ? {
          generation: this.diagnosticsGeneration,
          startedAt: Date.now()
        } : void 0,
        n = new E4S({
          ...e,
          text: e.text.trim(),
          limit: Math.min(Math.max(1, e.limit), qbm)
        }, Array.from(this.providers.values()), this.logService);
      if (t !== void 0) {
        const {
          generation: i,
          startedAt: r
        } = t;
        this.activeQueries.set(n, r), n.completion.then(s => {
          if (this.diagnosticsLeaseCount === 0 || this.diagnosticsGeneration !== i) return;
          this.activeQueries.delete(n);
          const o = Date.now();
          this.recentQueryEvents.push({
            kind: "query",
            startedAt: r,
            durationMs: Math.max(0, o - r),
            status: s.status
          }), this.recentQueryEvents.length > zbm && this.recentQueryEvents.splice(0, this.recentQueryEvents.length - zbm);
        });
      }
      return n;
    }
    async getDiagnostics() {
      const e = Array.from(this.providers.values()),
        t = await Promise.all(e.map(async o => {
          if (o.getDiagnostics === void 0) return {
            kind: "unsupported",
            providerId: o.id
          };
          try {
            return {
              kind: "available",
              providerId: o.id,
              index: await o.getDiagnostics()
            };
          } catch (a) {
            return this.logService.warn(`[ConversationSearch] provider diagnostics unavailable: ${o.id}`, a), {
              kind: "unavailable",
              providerId: o.id
            };
          }
        })),
        n = Date.now(),
        i = Array.from(this.activeQueries.values(), o => ({
          kind: "query",
          startedAt: o,
          durationMs: Math.max(0, n - o),
          status: "in-progress"
        })),
        r = t.flatMap(o => o.kind === "available" ? o.index.recentUpdateEvents.map(a => ({
          kind: "index-update",
          ...a
        })) : []);
      return {
        events: [...i, ...this.recentQueryEvents, ...r].sort((o, a) => a.startedAt - o.startedAt).slice(0, T4S),
        providers: t
      };
    }
    notifyIndexChanged() {
      this._onDidChangeIndex.fire();
    }
    conversationsChanged(e) {
      if (e.length !== 0) for (const t of this.providers.values()) try {
        t.conversationsChanged?.(e);
      } catch {
        this.logService.warn(`[ConversationSearch] provider change notification failed: ${t.id}`);
      }
    }
    conversationsDeleted(e) {
      if (e.length !== 0) for (const t of this.providers.values()) try {
        t.conversationsDeleted?.(e);
      } catch {
        this.logService.warn(`[ConversationSearch] provider delete notification failed: ${t.id}`);
      }
    }
  };
kfa = re([C(0, Gn)], kfa), un(FTt, kfa, 1, 1), WTt(), zFo(), Kzt(), Ktr(), I(), Sc(), Il(), we(), gn(), Ov(), Lr(), fm(), Mn(), Rp(), eh(), Ayp(), Byp(), em(), eo(), ii(), Bv(), Cw(), Vn(), L1(), wo(), Ks(), JNe();
var Kbm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  Ybm = e => {
    throw TypeError(e);
  },
  Azn = (e, t) => (n, i) => t(n, i, e),
  Xbm = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && Ybm("Object expected");
      var i, r;
      n && (i = t[Kbm("asyncDispose")]), i === void 0 && (i = t[Kbm("dispose")], n && (r = i)), typeof i != "function" && Ybm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  Zbm = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  Qbm = "cloudEnvironmentTemplate.personal",
  Jbm = "cloudEnvironmentTemplate.team",
  eym = "cloudEnvironmentTemplate.githubRepos",
  tym = "cloudEnvironmentTemplate.scmTruncatedInstallations",
  nym = "cloudEnvironmentTemplate.scmBitbucketServerHosts";
function wfa(e, t, n, i) {
  return new Zxo(n, {
    load: () => {
      const r = e.get(t, 0);
      return r ? i(JSON.parse(r)) : void 0;
    },
    save: r => e.store(t, JSON.stringify(r), 0, 1)
  });
}
var I4S = 4,
  x4S = 200,
  A4S = 3,
  R4S = 1e3,
  M4S = 8e3,
  D4S = 3e4;
function iym(e) {
  let t = e.trim();
  if (t.startsWith("https://") && (t = t.substring(8)), t.startsWith("http://") && (t = t.substring(7)), t.startsWith("ssh://") && (t = t.substring(6).replace(/:(?!\d+\/)/u, "/")), t.includes("@")) {
    const n = t.split("@");
    n.length > 1 && (t = n[1].replace(/:(?!\d+\/)/u, "/"));
  }
  return t.endsWith(".git") && (t = t.substring(0, t.length - 4)), t;
}
function P4S(e, t) {
  const n = new Map(e.map(s => [s.url, s]));
  let i = e.length !== t.length;
  const r = t.map((s, o) => {
    const a = n.get(s.url);
    return a && a.name === s.name && a.gitEnterpriseUuid === s.gitEnterpriseUuid && a.scmRepoNodeId === s.scmRepoNodeId ? (e[o] !== a && (i = !0), a) : (i = !0, s);
  });
  return i ? r : void 0;
}
function Cfa(e) {
  const t = iym(e);
  if (t === "") return;
  const [, n, i] = t.match(/^[^/]+\/([^/]+)\/([^/]+)$/u) ?? [];
  return {
    type: "gitRepo",
    name: n !== void 0 && i !== void 0 ? `${n}/${i}` : t,
    url: t
  };
}
function L4S(e, t) {
  const n = new Map(e.map(s => [s.id.toString(), s]));
  let i = e.length !== t.length;
  const r = t.map((s, o) => {
    const a = n.get(s.id.toString());
    return a && a.updatedAtMs.toString() === s.updatedAtMs.toString() ? (e[o] !== a && (i = !0), a) : (i = !0, s);
  });
  return i ? r : void 0;
}
function N4S(e) {
  const t = new Set();
  return e.filter(n => {
    const i = n.publicId !== "" ? `public:${n.publicId}` : `id:${n.id.toString()}`;
    return t.has(i) ? !1 : (t.add(i), !0);
  });
}
function O4S(e, t) {
  if (t + 1 >= A4S || !gko(e)) return;
  const n = M7e(e);
  if (n === void 0 && yqt(e) || n !== void 0 && n > D4S) return;
  const i = ZXe(t, R4S, M4S);
  return Math.max(i, n ?? 0);
}