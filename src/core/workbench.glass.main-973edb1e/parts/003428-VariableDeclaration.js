var NWc = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._instantiationService = t, this._storageService = e, this._metricsService = n, this._prLifecycleStore = i, this._privateInferenceEnablementService = r, this._experimentService = s, this._onDidChangeBranchMetadata = this._register(new Ze()), this.onDidChangeBranchMetadata = this._onDidChangeBranchMetadata.event, this._emptyResult = new aa(Mp.resolved(void 0)), this._branchByKey = this._register(new ua()), this._entryByResolvedPrUrl = new Map(), this._scmBackendClient = this._register(this._instantiationService.createInstance(gb, {
      service: j3i
    })), this._revalidationBatcher = this._register(new BYt(o => `${o.repoUrl}::${o.branchName}`, o => this._fetchBatch(o))), this._register(this._prLifecycleStore.onDidChangeLifecycle(o => this._onResolvedPrLifecycleChanged(o)));
  }
  _persistedPrUrlKey(t, e) {
    return `${zJE}${t}::${e}`;
  }
  _readPersistedPrRecord(t, e) {
    const n = this._storageService.get(this._persistedPrUrlKey(t, e), 0);
    if (n) try {
      return {
        prUrl: JSON.parse(n).prUrl?.trim() || void 0
      };
    } catch {
      return;
    }
  }
  resolveBranch(t, e, n) {
    const i = DWc(t),
      r = e.trim();
    if (!i || !r) return this._emptyResult;
    const s = `${i}::${r}`;
    let o = this._branchByKey.get(s);
    if (!o) {
      o = new qEb(i, r), this._branchByKey.set(s, o);
      const d = this._readPersistedPrRecord(i, r);
      d && o.prUrl.set(Mp.resolved(d.prUrl));
    }
    const a = n?.revalidate === !0,
      l = n?.forceRefresh === !0 || a,
      c = l || this._shouldRevalidate(o),
      u = l || o.inFlight === void 0;
    if (c && u) {
      const d = o.prUrl.value,
        h = Mp.isResolved(d) && (d.value?.trim() ?? "").length > 0;
      n?.forceRefresh === !0 && (this._beginForceRefresh(o), h || o.prUrl.set(Mp.pending())), this._enqueueRevalidation(o, i, r, {
        forceRefresh: n?.forceRefresh === !0,
        revalidate: a
      });
    }
    return o.prUrl;
  }
  seedKnownPrUrl(t, e, n) {
    const i = DWc(t),
      r = e.trim();
    if (!i || !r) return;
    const s = `${i}::${r}`;
    let o = this._branchByKey.get(s);
    o || (o = new qEb(i, r), this._branchByKey.set(s, o));
    const a = n?.trim() || void 0;
    Mp.isResolved(o.prUrl.value) && a === this._peekResolvedPrUrl(o) || (o.lastResolvedAtMs = this._now(), this._commitResolvedPrUrl({
      entry: o,
      repoUrl: i,
      branchName: r,
      resolved: a,
      latched: !1
    }));
  }
  _peekResolvedPrUrl(t) {
    return Mp.isResolved(t.prUrl.value) && t.prUrl.value.value?.trim() || void 0;
  }
  peekBranch(t, e) {
    const n = this.peekBranchState(t, e);
    return Mp.isResolved(n) && n.value?.trim() || void 0;
  }
  peekBranchState(t, e) {
    const n = DWc(t),
      i = e.trim();
    if (!n || !i) return Mp.pending();
    const r = this._branchByKey.get(`${n}::${i}`);
    if (r) return r.prUrl.value;
    const s = this._readPersistedPrRecord(n, i);
    return s ? Mp.resolved(s.prUrl) : Mp.pending();
  }
  _now() {
    return Date.now();
  }
  _shouldRevalidate(t) {
    if (t.lastResolvedAtMs === void 0) return !0;
    if (t.latched) return !1;
    const e = t.prUrl.value,
      n = !Mp.isResolved(e),
      i = this._peekResolvedPrUrl(t),
      r = i !== void 0 && this._isResolvedPrUrlTerminal(i),
      s = t.forceRefresh !== void 0 && n && this._isForceRefreshRetryCapDisabled() ? GEb : r ? WEb : Mp.isResolved(e) || t.pendingRevalidationCadence === "passive" ? FJE : WEb;
    return this._now() - t.lastResolvedAtMs >= s;
  }
  _endForceRefresh(t) {
    t.forceRefresh = void 0, t.forceRefreshRetryHandle.clear();
  }
  _isForceRefreshRetryCapDisabled() {
    return this._experimentService.checkFeatureGate(UJE, {
      disableExposureLog: !0
    });
  }
  _isOutageSlowRetryDisabled() {
    return this._experimentService.checkFeatureGate(HJE, {
      disableExposureLog: !0
    });
  }
  _endOutageRetry(t) {
    t.outageRetry = void 0, t.outageRetryHandle.clear();
  }
  _beginForceRefresh(t) {
    this._endOutageRetry(t), t.forceRefresh ??= {
      retries: 0
    };
  }
  _armOutageRetry(t, e, n) {
    const i = t.outageRetry;
    if (!(i === void 0 || t.outageRetryHandle.value !== void 0)) {
      if (i.retries >= $JE || this._isOutageSlowRetryDisabled()) {
        this._endOutageRetry(t);
        return;
      }
      zEb(t.outageRetryHandle, jJE, () => {
        if (!(t.outageRetry !== i || t.inFlight !== void 0)) {
          if (Mp.isResolved(t.prUrl.value)) {
            this._endOutageRetry(t);
            return;
          }
          i.retries += 1, this._enqueueRevalidation(t, e, n, {
            outageRetry: !0
          });
        }
      });
    }
  }
  _scheduleForceRefreshRetry(t, e, n, i) {
    const r = this._isForceRefreshRetryCapDisabled();
    let s = GEb;
    if (r) t.forceRefreshRetryHandle.clear();else {
      if (t.forceRefreshRetryHandle.value !== void 0) return;
      if (e.retries >= BJE) {
        this._endForceRefresh(t), t.lastLookupUnanswered && (t.outageRetry = {
          retries: 0
        }, this._armOutageRetry(t, n, i));
        return;
      }
      s *= 2 ** e.retries, e.retries += 1;
    }
    const o = t.fetchEpoch;
    zEb(t.forceRefreshRetryHandle, s, () => {
      if (t.forceRefresh !== e || t.inFlight !== void 0) return;
      const a = t.prUrl.value;
      if (Mp.isResolved(a) && (a.value?.trim() ?? "").length > 0) {
        this._endForceRefresh(t);
        return;
      }
      if (!r && t.fetchEpoch !== o) {
        this._scheduleForceRefreshRetry(t, e, n, i);
        return;
      }
      this._enqueueRevalidation(t, n, i, {
        forceRefresh: !0
      });
    });
  }
  _enqueueRevalidation(t, e, n, i) {
    t.fetchEpoch += 1, t.lastLookupUnanswered = !1;
    const r = t.fetchEpoch,
      s = this._revalidationBatcher.schedule({
        repoUrl: e,
        branchName: n,
        forceRefresh: i.forceRefresh === !0 || t.forceRefresh !== void 0,
        revalidate: i.revalidate,
        outageRetry: i.outageRetry
      }).finally(() => {
        if (t.fetchEpoch === r && ((i.outageRetry !== !0 || Mp.isResolved(t.prUrl.value)) && (t.lastResolvedAtMs = this._now()), t.inFlight === s)) {
          t.inFlight = void 0;
          const o = t.prUrl.value,
            a = !Mp.isResolved(o),
            l = Mp.isResolved(o) && (o.value?.trim() ?? "").length > 0,
            c = t.forceRefresh;
          c === void 0 || (this._isForceRefreshRetryCapDisabled() ? l : !a) ? this._endForceRefresh(t) : a && this._scheduleForceRefreshRetry(t, c, e, n), t.outageRetry !== void 0 && (a && t.lastLookupUnanswered ? this._armOutageRetry(t, e, n) : this._endOutageRetry(t));
        }
      });
    t.inFlight = s;
  }
  _refWantsGhCliFallbackOnBatchError(t) {
    return t.forceRefresh === !0 ? !0 : this._branchByKey.get(`${t.repoUrl}::${t.branchName}`)?.forceRefresh !== void 0;
  }
  async _resolveAndApplyGhCliFallbackForRef(t, e) {
    const n = this._branchByKey.get(`${t.repoUrl}::${t.branchName}`);
    if (!n || n.fetchEpoch !== e) return "stale";
    if (t.revalidate || t.outageRetry || !DJE(t.repoUrl)) return "unavailable";
    const i = await this._resolvePullRequestUrlViaGhCli(t.repoUrl, t.branchName);
    return this._metricsService.increment({
      stat: GJE,
      tags: {
        outcome: qJE[i.status]
      }
    }), n.fetchEpoch !== e ? "stale" : (i.status === "found" && this._applyResolvedPrUrl(n, t.repoUrl, t.branchName, [i.url]), i.status);
  }
  _isLegacyGhCliFallbackEnabled() {
    return this._experimentService.checkFeatureGate("glass_branch_pr_gh_fallback_legacy", {
      disableExposureLog: !0
    });
  }
  async _tryGhCliFallbackForRefs(t, e) {
    for (const n of t) {
      const i = e.get(`${n.repoUrl}::${n.branchName}`);
      i !== void 0 && (await this._resolveAndApplyGhCliFallbackForRef(n, i));
    }
  }
  async _resolvePullRequestUrlViaGhCli(t, e) {
    try {
      return await this._instantiationService.invokeFunction(n => OJE({
        repoUrl: t,
        branchName: e,
        agentExecProviderService: n.get(Vbe)
      }));
    } catch {
      return {
        status: "unavailable"
      };
    }
  }
  async _fetchBatch(t) {
    if (t.length === 0) return;
    const e = new Map();
    for (const i of t) {
      let r = e.get(i.repoUrl);
      r === void 0 && (r = [], e.set(i.repoUrl, r)), r.push(i);
    }
    const n = new Rx(WJE);
    try {
      await Promise.all([...e.values()].map(i => n.queue(() => this._fetchRepoBatch(i))));
    } finally {
      n.dispose();
    }
  }
  async _fetchRepoBatch(t) {
    if (t.length === 0) return;
    const e = new Map();
    for (const n of t) {
      const i = `${n.repoUrl}::${n.branchName}`,
        r = this._branchByKey.get(i);
      r && e.set(i, r.fetchEpoch);
    }
    if (!dL(this._privateInferenceEnablementService, "scm-integration")) {
      for (const n of t) {
        const i = `${n.repoUrl}::${n.branchName}`,
          r = this._branchByKey.get(i);
        !r || r.fetchEpoch !== e.get(i) || (Mp.isResolved(r.prUrl.value) || r.prUrl.set(Mp.resolved(void 0)), this._endForceRefresh(r));
      }
      return;
    }
    try {
      const n = s9(await this._scmBackendClient.get(), "scm"),
        i = t.some(o => o.forceRefresh === !0 || o.outageRetry === !0 || this._branchByKey.get(`${o.repoUrl}::${o.branchName}`)?.forceRefresh !== void 0),
        r = await n.batchGetPullRequestForBranch({
          branches: t.map(o => ({
            repoUrl: o.repoUrl,
            branchName: o.branchName
          })),
          skipCache: i
        }),
        s = new Map();
      for (const o of r.results) s.set(`${o.repoUrl}::${o.branchName}`, o.prUrls);
      for (const o of t) {
        const a = `${o.repoUrl}::${o.branchName}`,
          l = s.get(a),
          c = this._branchByKey.get(a),
          u = e.get(a);
        if (!c || u === void 0 || c.fetchEpoch !== u || l === void 0) continue;
        if (l.map(p => p.trim()).find(p => p.length > 0)) {
          this._applyResolvedPrUrl(c, o.repoUrl, o.branchName, l);
          continue;
        }
        if (!this._peekResolvedPrUrl(c)) {
          if (o.outageRetry) continue;
          const p = await this._resolveAndApplyGhCliFallbackForRef(o, u);
          switch (p) {
            case "found":
            case "stale":
              continue;
            case "error":
              c.pendingRevalidationCadence = "passive", this._endForceRefresh(c);
              continue;
            case "none":
            case "unavailable":
              break;
            default:
              return p;
          }
        }
        c.fetchEpoch === u && this._applyResolvedPrUrl(c, o.repoUrl, o.branchName, l);
      }
    } catch (n) {
      const i = WEw(n);
      this._isLegacyGhCliFallbackEnabled() && (i || t.some(s => this._refWantsGhCliFallbackOnBatchError(s))) && (await this._tryGhCliFallbackForRefs(t, e));
      for (const s of t) {
        const o = `${s.repoUrl}::${s.branchName}`,
          a = this._branchByKey.get(o);
        if (!a || a.fetchEpoch !== e.get(o)) continue;
        const l = a.prUrl.value;
        if (!Mp.isResolved(l)) {
          if (i) {
            if (s.outageRetry) continue;
            this._applyResolvedPrUrl(a, s.repoUrl, s.branchName, []);
            continue;
          }
          a.lastLookupUnanswered = !Tat(n), a.forceRefresh !== void 0 && this._isForceRefreshRetryCapDisabled() && this._scheduleForceRefreshRetry(a, a.forceRefresh, s.repoUrl, s.branchName);
          continue;
        }
        a.prUrl.set(Mp.resolved(l.value)), this._endForceRefresh(a);
      }
    }
  }
  _applyResolvedPrUrl(t, e, n, i) {
    const r = i.map(a => a.trim()).filter(a => a.length > 0),
      s = this._peekResolvedPrUrl(t),
      o = r.find(a => !this._isResolvedPrUrlTerminal(a)) ?? (s !== void 0 && r.includes(s) ? s : void 0) ?? r[0];
    this._commitResolvedPrUrl({
      entry: t,
      repoUrl: e,
      branchName: n,
      resolved: o,
      latched: o !== void 0 && !this._isResolvedPrUrlTerminal(o)
    }), this._endForceRefresh(t);
  }
  _isResolvedPrUrlTerminal(t) {
    return Gp0(this._prLifecycleStore.getLifecycle(t));
  }
  _onResolvedPrLifecycleChanged(t) {
    const e = this._entryByResolvedPrUrl.get(t),
      n = e && this._peekResolvedPrUrl(e);
    !e || !n || !e.latched || !this._isResolvedPrUrlTerminal(n) || (e.latched = !1, this._beginForceRefresh(e), this._enqueueRevalidation(e, e.repoUrl, e.branchName, {
      forceRefresh: !0
    }));
  }
  _commitResolvedPrUrl(t) {
    const e = this._peekResolvedPrUrl(t.entry);
    if (!t.resolved && e) return;
    t.entry.prUrl.set(Mp.resolved(t.resolved)), t.entry.latched = t.latched, t.entry.pendingRevalidationCadence = "retry";
    const n = ap(e);
    n && n !== ap(t.resolved) && this._entryByResolvedPrUrl.get(n) === t.entry && this._entryByResolvedPrUrl.delete(n), t.resolved && this._entryByResolvedPrUrl.set(ap(t.resolved), t.entry), this._storageService.store(this._persistedPrUrlKey(t.repoUrl, t.branchName), JSON.stringify({
      prUrl: t.resolved ?? null,
      updatedAt: Date.now()
    }), 0, 1), t.resolved !== e && this._onDidChangeBranchMetadata.fire();
  }
};
NWc = Ae([F(0, _n), F(1, yi), F(2, Mh), F(3, xle), F(4, zT), F(5, Pr)], NWc), Cn(qEt, NWc, 1, 1), E(), Xn(), fo(), qt(), Ve(), Un(), Xi(), fIt();
var VJE = 8,
  VEb = 100,
  KEb = 10,
  KJE = 20;
function LWc(t, e) {
  return t.score !== e.score ? e.score - t.score : t.recency !== e.recency ? e.recency - t.recency : t.conversationId.localeCompare(e.conversationId);
}
var YJE = class extends at {
    constructor(t, e, n) {
      super(), this.query = t, this.providers = e, this.logService = n, this.cancellationTokenSource = this._register(new Al()), this.completionDeferred = new df(), this.resultByConversationId = new Map(), this._onDidProgress = this._register(new Ze()), this.onDidProgress = this._onDidProgress.event, this.completion = this.completionDeferred.p, t.deadlineAt !== void 0 && (this.deadlineTimer = setTimeout(() => {
        this.deadlineTimer = void 0, this.cancellationTokenSource.cancel(), this.finish("deadline");
      }, Math.max(0, t.deadlineAt - Date.now()))), this._register(On(() => {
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
      const t = await Promise.allSettled(this.providers.map(r => r.search(this.query, this.createProviderProgressReporter(r), this.cancellationTokenSource.token)));
      if (this.completionDeferred.isSettled) return;
      if (this.cancellationTokenSource.token.isCancellationRequested) {
        this.finish("cancelled");
        return;
      }
      let e = 0,
        n = 0,
        i = !1;
      for (let r = 0; r < t.length; r++) {
        const s = t[r],
          o = this.providers[r];
        if (s.status === "rejected") {
          e++, this.logService.warn(`[ConversationSearch] provider failed: ${o.id}`);
          continue;
        }
        s.value.status === "failed" && e++, s.value.status === "cancelled" && n++, s.value.status === "deadline" && (i = !0);
      }
      e + n === this.providers.length ? this.finish(e > 0 ? "failed" : "cancelled") : i ? this.finish("deadline") : this.finish("complete");
    }
    createProviderProgressReporter(t) {
      return {
        report: e => {
          if (this.completionDeferred.isSettled || this.cancellationTokenSource.token.isCancellationRequested) return;
          if (e.kind === "status") {
            this._onDidProgress.fire(e);
            return;
          }
          const n = e.results.slice(0, VEb);
          for (const i of n) this.mergeResult({
            ...i,
            providerId: t.id
          });
          this._onDidProgress.fire({
            kind: "results",
            results: this.getSortedResults()
          });
        }
      };
    }
    mergeResult(t) {
      const e = this.resultByConversationId.get(t.conversationId);
      if (e !== void 0) {
        LWc(t, e) < 0 && this.resultByConversationId.set(t.conversationId, t);
        return;
      }
      const n = this.query.limit;
      if (this.resultByConversationId.size < n) {
        this.resultByConversationId.set(t.conversationId, t);
        return;
      }
      const r = this.getSortedResults().at(-1);
      r !== void 0 && LWc(t, r) < 0 && (this.resultByConversationId.delete(r.conversationId), this.resultByConversationId.set(t.conversationId, t));
    }
    getSortedResults() {
      return Array.from(this.resultByConversationId.values()).sort(LWc);
    }
    finish(t) {
      this.completionDeferred.isSettled || (this.deadlineTimer !== void 0 && (clearTimeout(this.deadlineTimer), this.deadlineTimer = void 0), this.completionDeferred.complete({
        status: t
      }));
    }
  },
  OWc = class extends at {
    constructor(t) {
      super(), this.logService = t, this._onDidChangeIndex = this._register(new Ze()), this.providers = new Map(), this.providerDiagnosticsLeases = this._register(new ua()), this.diagnosticsLeaseCount = 0, this.diagnosticsGeneration = 0, this.activeQueries = new Map(), this.recentQueryEvents = [], this.onDidChangeIndex = this._onDidChangeIndex.event;
    }
    acquireDiagnostics() {
      if (this.diagnosticsLeaseCount++, this.diagnosticsLeaseCount === 1) {
        this.diagnosticsGeneration++;
        for (const e of this.providers.values()) this.acquireProviderDiagnostics(e);
      }
      let t = !1;
      return On(() => {
        t || (t = !0, this.diagnosticsLeaseCount = Math.max(0, this.diagnosticsLeaseCount - 1), this.diagnosticsLeaseCount === 0 && (this.diagnosticsGeneration++, this.activeQueries.clear(), this.recentQueryEvents.length = 0, this.providerDiagnosticsLeases.clearAndDisposeAll()));
      });
    }
    acquireProviderDiagnostics(t) {
      this.providerDiagnosticsLeases.has(t.id) || t.acquireDiagnostics === void 0 || this.providerDiagnosticsLeases.set(t.id, t.acquireDiagnostics());
    }
    getAvailability() {
      if (this.providers.size === 0) return {
        available: !1,
        reason: "no-providers"
      };
      for (const t of this.providers.values()) if (t.getAvailability().available) return {
        available: !0
      };
      return {
        available: !1,
        reason: "disabled"
      };
    }
    registerProvider(t) {
      if (this.providers.has(t.id)) throw new Error(`Conversation search provider already registered: ${t.id}`);
      if (this.providers.size >= VJE) throw new Error("Conversation search provider limit reached");
      return this.providers.set(t.id, t), this.diagnosticsLeaseCount > 0 && this.acquireProviderDiagnostics(t), On(() => {
        this.providers.get(t.id) === t && (this.providerDiagnosticsLeases.deleteAndDispose(t.id), this.providers.delete(t.id));
      });
    }
    search(t) {
      const e = this.diagnosticsLeaseCount > 0 ? {
          generation: this.diagnosticsGeneration,
          startedAt: Date.now()
        } : void 0,
        n = new YJE({
          ...t,
          text: t.text.trim(),
          limit: Math.min(Math.max(1, t.limit), VEb)
        }, Array.from(this.providers.values()), this.logService);
      if (e !== void 0) {
        const {
          generation: i,
          startedAt: r
        } = e;
        this.activeQueries.set(n, r), n.completion.then(s => {
          if (this.diagnosticsLeaseCount === 0 || this.diagnosticsGeneration !== i) return;
          this.activeQueries.delete(n);
          const o = Date.now();
          this.recentQueryEvents.push({
            kind: "query",
            startedAt: r,
            durationMs: Math.max(0, o - r),
            status: s.status
          }), this.recentQueryEvents.length > KEb && this.recentQueryEvents.splice(0, this.recentQueryEvents.length - KEb);
        });
      }
      return n;
    }
    async getDiagnostics() {
      const t = Array.from(this.providers.values()),
        e = await Promise.all(t.map(async o => {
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
        r = e.flatMap(o => o.kind === "available" ? o.index.recentUpdateEvents.map(a => ({
          kind: "index-update",
          ...a
        })) : []);
      return {
        events: [...i, ...this.recentQueryEvents, ...r].sort((o, a) => a.startedAt - o.startedAt).slice(0, KJE),
        providers: e
      };
    }
    notifyIndexChanged() {
      this._onDidChangeIndex.fire();
    }
    conversationsChanged(t) {
      if (t.length !== 0) for (const e of this.providers.values()) try {
        e.conversationsChanged?.(t);
      } catch {
        this.logService.warn(`[ConversationSearch] provider change notification failed: ${e.id}`);
      }
    }
    conversationsDeleted(t) {
      if (t.length !== 0) for (const e of this.providers.values()) try {
        e.conversationsDeleted?.(t);
      } catch {
        this.logService.warn(`[ConversationSearch] provider delete notification failed: ${e.id}`);
      }
    }
  };
OWc = Ae([F(0, Ni)], OWc), Cn(Ilt, OWc, 1, 1), dTe(), _jg(), S0l(), VRn(), sAi(), E(), _a(), zo(), Ve(), Xn(), Kg(), fo(), Gd(), Un(), Hu(), jc(), Akv(), T2s(), jm(), ta(), bi(), pf(), fT(), er(), Ug(), Rs(), bs(), xS();
var YEb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  XEb = t => {
    throw TypeError(t);
  },
  XVi = (t, e) => (n, i) => e(n, i, t),
  QEb = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && XEb("Object expected");
      var i, r;
      n && (i = e[YEb("asyncDispose")]), i === void 0 && (i = e[YEb("dispose")], n && (r = i)), typeof i != "function" && XEb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  ZEb = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  },
  JEb = "cloudEnvironmentTemplate.personal",
  eIb = "cloudEnvironmentTemplate.team",
  tIb = "cloudEnvironmentTemplate.githubRepos",
  nIb = "cloudEnvironmentTemplate.scmTruncatedInstallations",
  iIb = "cloudEnvironmentTemplate.scmBitbucketServerHosts";
function FWc(t, e, n, i) {
  return new kpl(n, {
    load: () => {
      const r = t.get(e, 0);
      return r ? i(JSON.parse(r)) : void 0;
    },
    save: r => t.store(e, JSON.stringify(r), 0, 1)
  });
}
var XJE = 4,
  QJE = 200,
  ZJE = 3,
  JJE = 1e3,
  eeI = 8e3,
  teI = 3e4;
function rIb(t) {
  let e = t.trim();
  if (e.startsWith("https://") && (e = e.substring(8)), e.startsWith("http://") && (e = e.substring(7)), e.startsWith("ssh://") && (e = e.substring(6).replace(/:(?!\d+\/)/u, "/")), e.includes("@")) {
    const n = e.split("@");
    n.length > 1 && (e = n[1].replace(/:(?!\d+\/)/u, "/"));
  }
  return e.endsWith(".git") && (e = e.substring(0, e.length - 4)), e;
}
function neI(t, e) {
  const n = new Map(t.map(s => [s.url, s]));
  let i = t.length !== e.length;
  const r = e.map((s, o) => {
    const a = n.get(s.url);
    return a && a.name === s.name && a.gitEnterpriseUuid === s.gitEnterpriseUuid && a.scmRepoNodeId === s.scmRepoNodeId ? (t[o] !== a && (i = !0), a) : (i = !0, s);
  });
  return i ? r : void 0;
}
function BWc(t) {
  const e = rIb(t);
  if (e === "") return;
  const [, n, i] = e.match(/^[^/]+\/([^/]+)\/([^/]+)$/u) ?? [];
  return {
    type: "gitRepo",
    name: n !== void 0 && i !== void 0 ? `${n}/${i}` : e,
    url: e
  };
}
function ieI(t, e) {
  const n = new Map(t.map(s => [s.id.toString(), s]));
  let i = t.length !== e.length;
  const r = e.map((s, o) => {
    const a = n.get(s.id.toString());
    return a && a.updatedAtMs.toString() === s.updatedAtMs.toString() ? (t[o] !== a && (i = !0), a) : (i = !0, s);
  });
  return i ? r : void 0;
}
function reI(t) {
  const e = new Set();
  return t.filter(n => {
    const i = n.publicId !== "" ? `public:${n.publicId}` : `id:${n.id.toString()}`;
    return e.has(i) ? !1 : (e.add(i), !0);
  });
}
function seI(t, e) {
  if (e + 1 >= ZJE || !lrl(t)) return;
  const n = Jqe(t);
  if (n === void 0 && Cat(t) || n !== void 0 && n > teI) return;
  const i = g$e(e, JJE, eeI);
  return Math.max(i, n ?? 0);
}