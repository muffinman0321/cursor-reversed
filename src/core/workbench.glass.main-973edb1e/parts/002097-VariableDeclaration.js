var s0l,
  Mjf,
  Djf,
  xf0 = L({
    "cloudAgentPrStatePoller.js"() {
      "use strict";

      E(), Xn(), Ve(), Hu(), Tjf(), xlt(), ofs(), gfs(), nS(), Nss(), pf(), s0l = 5, Mjf = 5 * 6e4, Djf = class {
        constructor(t, e, n, i, r, s, o) {
          this._aiService = t, this._structuredLogService = e, this._cacheService = n, this._getTarget = i, this._pullRequestRepositoryService = r, this._experimentService = s, this._onPullRequestStateResolved = o, this._timers = new ua(), this._burstExtraTimeouts = new ua(), this._burstCancel = new Map(), this._inFlightFetches = new Map(), this._cacheHydrated = new Set(), this._consecutiveFailures = new Map(), this._lastRichFetchAtMs = new Map(), this._fetchedAtRowUpdatedAtMs = new Map(), this._stopped = new Set(), this._fetchGenerationByAgent = new Map();
        }
        _prPollingConfig() {
          return mfs(this._experimentService);
        }
        _steadyPollIntervalMs() {
          return this._prPollingConfig().cloudAgentPrStatePollIntervalMs;
        }
        _nextFetchGeneration(t) {
          const e = (this._fetchGenerationByAgent.get(t) ?? 0) + 1;
          return this._fetchGenerationByAgent.set(t, e), e;
        }
        _isLatestFetchGeneration(t, e) {
          return this._fetchGenerationByAgent.get(t) === e;
        }
        _isRichRefreshDue(t) {
          const e = this._lastRichFetchAtMs.get(t);
          return e === void 0 || Date.now() - e >= Mjf;
        }
        _burstBumpOffsetsMs() {
          return i0l(this._prPollingConfig().cloudAgentPrBurstBumpOffsetsMs);
        }
        start(t) {
          this._stopped.delete(t), !this._timers.has(t) && (this._cacheHydrated.has(t) || (this._cacheHydrated.add(t), this._hydrateFromCache(t)), this._fetch(t, {
            includeScmMetadata: !0
          }));
        }
        startBurst(t, e) {
          this._stopped.delete(t), this._cancelBurst(t);
          const n = new Pt();
          let i = !1;
          const r = () => {
            i || this._fetch(t, {
              suppressFollowingPoll: !0,
              skipDetailedStatusCache: e?.skipCache === !0,
              replaceInFlight: e?.skipCache === !0,
              includeScmMetadata: !0
            });
          };
          r();
          const s = this._burstBumpOffsetsMs();
          for (const a of s) n.add($l(r, a));
          n.add($l(() => {
            this._cancelBurst(t);
          }, Ejf(s)));
          const o = () => {
            i = !0, this._burstExtraTimeouts.deleteAndDispose(t), this._burstCancel.delete(t), this._stopped.has(t) || this._schedule(t, this._steadyPollIntervalMs());
          };
          this._burstCancel.set(t, o), this._burstExtraTimeouts.set(t, n);
        }
        refreshNow(t, e) {
          this._stopped.delete(t), this._fetch(t, {
            suppressFollowingPoll: !0,
            skipDetailedStatusCache: e?.skipCache === !0,
            replaceInFlight: e?.skipCache === !0,
            includeScmMetadata: !0
          });
        }
        cancelBurst(t) {
          this._cancelBurst(t);
        }
        _cancelBurst(t) {
          this._burstCancel.get(t)?.();
        }
        _schedule(t, e) {
          this._stopped.has(t) || (this._timers.deleteAndDispose(t), this._timers.set(t, $l(() => {
            this._timers.deleteAndDispose(t), this._fetch(t, {
              steadyTick: !0
            });
          }, e)));
        }
        async _hydrateFromCache(t) {
          try {
            const e = await this._cacheService.loadPrState(t);
            if (e && !Pjf(e)) {
              const n = this._getTarget(t);
              n && !n.isDisposed && n.pullRequestState.value === void 0 && n.pullRequestState.set({
                type: "resolved",
                value: e
              });
            }
          } catch {
            console.warn(`[PrStatePoller] Cache load failed for agent ${t}`);
          }
        }
        stop(t) {
          this._stopped.add(t), this._clearAgentState(t);
        }
        pause(t) {
          this._stopped.delete(t), this._clearAgentState(t);
        }
        _clearAgentState(t) {
          this._timers.deleteAndDispose(t), this._consecutiveFailures.delete(t), this._lastRichFetchAtMs.delete(t), this._fetchedAtRowUpdatedAtMs.delete(t), this._nextFetchGeneration(t);
          const e = this._inFlightFetches.get(t);
          e && (e.abortController.abort(), this._inFlightFetches.delete(t));
        }
        async prefetch(t, e, n, i) {
          try {
            const r = await this._cacheService.loadPrState(t);
            if (r && !Pjf(r)) return;
            const s = await this._fetchState(t, e, n, i, {
              includeScmMetadata: !1
            });
            if (!s || i?.aborted || this._stopped.has(t) || this._timers.has(t) || this._inFlightFetches.has(t)) return;
            this._cacheService.savePrState(t, s);
          } catch (r) {
            if (i?.aborted) return;
            Mss(r) || this._structuredLogService.warn("background_composer", "CloudAgentPrStatePoller: prefetch failed", {
              agentId: t,
              error: r instanceof Error ? r : void 0
            });
          }
        }
        dispose() {
          for (const t of [...this._burstCancel.keys()]) this._stopped.add(t), this._cancelBurst(t);
          this._timers.dispose(), this._burstExtraTimeouts.dispose();
          for (const t of this._inFlightFetches.values()) t.abortController.abort();
          this._inFlightFetches.clear(), this._fetchGenerationByAgent.clear(), this._consecutiveFailures.clear(), this._lastRichFetchAtMs.clear(), this._stopped.clear();
        }
        async _fetchScmMetadata(t, e) {
          const [n] = await this._pullRequestRepositoryService.getPullRequestMetadataBatch([t], {
            skipCache: e?.skipCache === !0,
            callsite: "cloud_agent_pr_state"
          });
          return n;
        }
        async _fetch(t, e) {
          const n = this._inFlightFetches.get(t),
            i = !e?.suppressFollowingPoll,
            r = e?.skipDetailedStatusCache ?? !0,
            s = e?.includeScmMetadata === !0 || this._isRichRefreshDue(t);
          if (n !== void 0 && e?.replaceInFlight !== !0 && (!r || n.skipDetailedStatusCache) && (!s || n.includeScmMetadata) && n) return n.shouldScheduleFollowing ||= i, n.promise;
          n?.abortController.abort();
          const a = this._nextFetchGeneration(t),
            l = {
              shouldScheduleFollowing: i
            },
            c = new AbortController(),
            u = this._runFetch(t, l, {
              fetchGeneration: a,
              skipDetailedStatusCache: r,
              includeScmMetadata: s,
              steadyTick: e?.steadyTick === !0,
              signal: c.signal
            }).finally(() => {
              this._inFlightFetches.get(t)?.promise === u && this._inFlightFetches.delete(t);
            });
          return this._inFlightFetches.set(t, {
            promise: u,
            abortController: c,
            skipDetailedStatusCache: r,
            includeScmMetadata: s,
            get shouldScheduleFollowing() {
              return l.shouldScheduleFollowing;
            },
            set shouldScheduleFollowing(d) {
              l.shouldScheduleFollowing = d;
            }
          }), u;
        }
        async _runFetch(t, e, n) {
          if (this._stopped.has(t)) return;
          const i = this._getTarget(t);
          if (!i || i.isDisposed) {
            this.pause(t);
            return;
          }
          const r = i.streamCoveredRowUpdatedAtMs;
          try {
            const s = this._getCurrentResolvedPrState(i),
              o = n?.includeScmMetadata === !0,
              a = n.steadyTick === !0 && r !== void 0 && r === this._fetchedAtRowUpdatedAtMs.get(t);
            if (a && !(o && s?.prUrl)) {
              e.shouldScheduleFollowing && this._schedule(t, this._steadyPollIntervalMs());
              return;
            }
            const l = await this._fetchStates(t, i.knownPrUrl, i.knownBranchName, n.signal, {
              skipDetailedStatusCache: n?.skipDetailedStatusCache === !0,
              includeScmMetadata: o,
              isProjectRoot: i.isProjectRoot === !0,
              preserveRichFieldsFrom: o ? void 0 : s,
              reuseDiffsFrom: a ? s : void 0
            });
            if (n.signal.aborted || i.isDisposed || this._stopped.has(t) || !this._isLatestFetchGeneration(t, n.fetchGeneration)) return;
            this._fetchedAtRowUpdatedAtMs.set(t, r), o && this._lastRichFetchAtMs.set(t, Date.now());
            const c = l[0];
            if (!c) {
              const u = i.pullRequestState.value;
              if (u?.type === "resolved" && u.value !== void 0) {
                e.shouldScheduleFollowing && this._schedule(t, this._steadyPollIntervalMs());
                return;
              }
              const d = i.applyResolvedPullRequestStates?.([]);
              (d === !0 || d === void 0 && u?.type !== "resolved") && (d === void 0 && i.pullRequestState.set({
                type: "resolved",
                value: void 0
              }), this._onPullRequestStateResolved?.(t, void 0, l)), e.shouldScheduleFollowing && this._schedule(t, this._steadyPollIntervalMs());
              return;
            }
            if (this._consecutiveFailures.set(t, 0), o) {
              const u = i.applyResolvedPullRequestStates?.(l);
              (u === !0 || u === void 0 && !sfs(s, c)) && (u === void 0 && i.pullRequestState.set({
                type: "resolved",
                value: c
              }), this._cacheService.savePrState(t, c), this._onPullRequestStateResolved?.(t, c, l));
            } else sfs(s, c) || (i.pullRequestState.set({
              type: "resolved",
              value: c
            }), this._cacheService.savePrState(t, c), this._onPullRequestStateResolved?.(t, c));
            if (o && l.every(Ef0)) {
              this.stop(t);
              return;
            }
            e.shouldScheduleFollowing && this._schedule(t, this._steadyPollIntervalMs());
          } catch (s) {
            if (n.signal.aborted || !this._isLatestFetchGeneration(t, n.fetchGeneration)) return;
            const o = Dss(s);
            if (o === "expected-transient-not-found" ? this._structuredLogService.debug("background_composer", "CloudAgentPrStatePoller: diff not available yet", {
              agentId: t
            }) : gVt(s) ? this._structuredLogService.debug("background_composer", "CloudAgentPrStatePoller: Failed to fetch pull request state", {
              agentId: t,
              error: s
            }) : (console.error(`[PrStatePoller] Error fetching PR state for agent ${t}:`, s), this._structuredLogService.warn("background_composer", "CloudAgentPrStatePoller: Failed to fetch pull request state", {
              agentId: t,
              error: s instanceof Error ? s : void 0
            })), o === "terminal") {
              this.stop(t);
              return;
            }
            const a = (this._consecutiveFailures.get(t) ?? 0) + 1;
            if (this._consecutiveFailures.set(t, a), !e.shouldScheduleFollowing) return;
            this._scheduleAfterFetchFailure(t, s);
          }
        }
        _scheduleAfterFetchFailure(t, e) {
          const n = this._consecutiveFailures.get(t) ?? 1;
          n >= s0l && this._consecutiveFailures.set(t, 0), this._schedule(t, this._computeAfterFetchFailureDelayMs({
            error: e,
            consecutiveFailures: n
          }));
        }
        _computeAfterFetchFailureDelayMs(t) {
          const e = this._steadyPollIntervalMs(),
            n = t.randomFn ?? Math.random;
          let i;
          if (t.consecutiveFailures >= s0l) i = e;else {
            const r = this._prPollingConfig();
            i = r0l({
              baseIntervalMs: e,
              consecutiveFailures: t.consecutiveFailures,
              multiplier: r.cloudAgentPrErrorBackoffMultiplier,
              maxBackoffMs: r.cloudAgentPrStatePollMaxBackoffMs
            }) + n() * 1e4;
          }
          return zTt(t.error) ? Math.max(i, prl({
            error: t.error,
            normalIntervalMs: e,
            randomFn: n
          })) : i;
        }
        async _fetchStates(t, e, n, i, r) {
          const s = r?.includeScmMetadata === !0,
            o = await this._fetchState(t, e, n, i, {
              skipDetailedStatusCache: r?.skipDetailedStatusCache === !0,
              includeScmMetadata: s,
              preserveRichFieldsFrom: r?.preserveRichFieldsFrom,
              reuseDiffsFrom: r?.reuseDiffsFrom
            });
          if (!o) return [];
          if (!s) return [o];
          if (r?.isProjectRoot === !0) return [o];
          const a = await this._fetchAdditionalPullRequestStates({
            agentId: t,
            primaryPrUrl: o.prUrl?.trim(),
            signal: i,
            skipDetailedStatusCache: r?.skipDetailedStatusCache === !0,
            includeScmMetadata: !0
          });
          return [o, ...a];
        }
        _getCurrentResolvedPrState(t) {
          return t.pullRequestState.value?.type === "resolved" ? t.pullRequestState.value.value : void 0;
        }
        async _fetchState(t, e, n, i, r) {
          const s = r?.reuseDiffsFrom;
          if (s?.prUrl) {
            const _ = await this._fetchScmMetadata(s.prUrl, {
                skipCache: r?.skipDetailedStatusCache === !0
              }),
              b = this._buildState(s.prUrl, n, {}, _);
            return b && {
              ...b,
              diffs: s.diffs,
              fileContentsOmitted: s.fileContentsOmitted
            };
          }
          const o = await this._aiService.backgroundComposerClient(),
            a = r?.includeScmMetadata === !0,
            l = i ? {
              signal: i
            } : void 0,
            [c, u] = await Promise.all([o.getBackgroundComposerPullRequest(new pCi({
              bcId: t
            }), l), o.getOptimizedDiffDetails(new CIn({
              bcId: t,
              excludeBeforeAfterDiffs: !1
            }), l)]);
          if (i?.aborted) return;
          const d = c.prUrl || e;
          let h;
          if (d && a && (h = await this._fetchScmMetadata(d, {
            skipCache: r?.skipDetailedStatusCache === !0
          })), i?.aborted) return;
          const p = this._buildState(d, n, u, h);
          if (!p) return;
          const f = r?.preserveRichFieldsFrom;
          return !a && !!f?.prUrl?.trim() && f.prUrl.trim() === p.prUrl?.trim() && f ? this._preserveRichFields(f, p) : p;
        }
        _preserveRichFields(t, e) {
          return {
            ...t,
            prUrl: e.prUrl ?? t.prUrl,
            repoUrl: e.repoUrl ?? t.repoUrl,
            branchName: e.branchName || t.branchName,
            baseBranch: e.baseBranch || t.baseBranch,
            diffs: e.diffs,
            fileContentsOmitted: e.fileContentsOmitted
          };
        }
        async _fetchAdditionalPullRequestStates(t) {
          const e = await this._aiService.backgroundComposerClient?.();
          if (!e?.getBackgroundComposerInfo) return [];
          let n;
          try {
            n = (await e.getBackgroundComposerInfo(new xqe({
              bcId: t.agentId
            }), t.signal ? {
              signal: t.signal
            } : void 0)).composer?.prs ?? [];
          } catch (s) {
            return t.signal?.aborted ? [] : (this._structuredLogService.warn("background_composer", "CloudAgentPrStatePoller: Failed to fetch additional pull requests", {
              agentId: t.agentId,
              error: s instanceof Error ? s : void 0
            }), []);
          }
          if (t.signal?.aborted) return [];
          const i = new Set();
          t.primaryPrUrl && i.add(t.primaryPrUrl);
          const r = [];
          for (const s of n) {
            if (t.signal?.aborted) break;
            const o = s.prUrl?.trim();
            if (!(!o || i.has(o))) {
              i.add(o);
              try {
                const a = await this._fetchStateForComposerPr({
                  agentId: t.agentId,
                  prUrl: o,
                  pr: s,
                  signal: t.signal,
                  skipDetailedStatusCache: t.skipDetailedStatusCache === !0,
                  includeScmMetadata: t.includeScmMetadata === !0
                });
                a && r.push(a);
              } catch (a) {
                if (t.signal?.aborted) break;
                this._structuredLogService.warn("background_composer", "CloudAgentPrStatePoller: Failed to fetch additional pull request state", {
                  agentId: t.agentId,
                  prUrl: o,
                  error: a instanceof Error ? a : void 0
                });
              }
            }
          }
          return r;
        }
        async _fetchStateForComposerPr(t) {
          const {
              agentId: e,
              prUrl: n,
              pr: i,
              signal: r
            } = t,
            s = await this._aiService.backgroundComposerClient(),
            o = rTt(n),
            a = t.includeScmMetadata === !0,
            l = r ? {
              signal: r
            } : void 0,
            c = await s.getOptimizedDiffDetails(new CIn({
              bcId: e,
              excludeBeforeAfterDiffs: !1,
              branchName: i.branchName || void 0,
              repoUrl: o
            }), l);
          if (r?.aborted) return;
          const u = a ? await this._fetchScmMetadata(n, {
            skipCache: t.skipDetailedStatusCache === !0
          }) : void 0;
          if (!r?.aborted) return this._buildState(n, i.branchName || void 0, c, u);
        }
        _buildState(t, e, n, i) {
          const r = n.diff?.diffs ?? [],
            s = Cjf(r, {
              onExpensiveDiffSkipped: (a, l) => this._structuredLogService.debug("background_composer", "CloudAgentPrStatePoller: skipped expensive PR diff to avoid blocking the UI thread", {
                prUrl: t,
                path: l.path,
                reason: a.reason,
                originalLength: a.originalLength,
                modifiedLength: a.modifiedLength
              })
            });
          if (s.length === 0 && !t) return;
          const o = Ums(t, i, void 0);
          return {
            ...o,
            prUrl: t,
            repoUrl: rTt(t),
            branchName: o?.branchName || e || "",
            baseBranch: o?.baseBranch ?? "",
            diffs: s,
            fileContentsOmitted: n.diff?.fileContentsOmitted
          };
        }
      };
    }
  });
function Af0(t, e) {
  const n = t?.trim(),
    i = e?.trim();
  if (!n || !i) return !1;
  if (n === i) return !0;
  const r = vCe(n),
    s = vCe(i);
  return !!(r && r === s);
}
function o0l(t) {
  if (!t.prUrl?.trim()) return !1;
  const e = lVe(t);
  return e !== void 0 && !Z2i(e);
}
function Rf0(t, e) {
  return t.find(o0l) ?? e ?? t[0];
}
function Njf(t) {
  const e = t.candidates.find(o0l);
  if (e?.prUrl?.trim()) return e.prUrl.trim();
  const n = t.currentPrUrl?.trim(),
    i = t.candidates.some(r => r.prUrl?.trim());
  if (n && i) {
    const r = t.candidates.find(s => Af0(s.prUrl, n));
    if (r === void 0 || o0l(r)) return n;
  }
  return Rf0(t.candidates, t.fallback)?.prUrl?.trim();
}
function Ljf(t) {
  return t?.flatMap(e => {
    const n = e.pullRequestState.value;
    return n?.type === "resolved" && n.value ? [n.value] : [];
  }) ?? [];
}
var Pf0 = L({
  "pullRequestStateIdentity.js"() {
    "use strict";

    E(), zo(), i7();
  }
});
function Ojf(t) {
  return Cat(t) || t instanceof Ts && t.code === tr.Unavailable;
}
function Fjf(t, e, n) {
  const i = Jqe(t, e) ?? n;
  return i === void 0 ? void 0 : e + i;
}
var Bjf = L({
    "scmRateLimit.js"() {
      "use strict";

      E(), Gd(), pf();
    }
  }),
  BYt,
  dPi = L({
    "microtaskBatcher.js"() {
      "use strict";

      E(), Xn(), Ve(), BYt = class extends at {
        constructor(t, e) {
          super(), this._keyOf = t, this._flush = e, this._pending = new Map(), this._scheduled = !1;
        }
        schedule(t) {
          return this._store.isDisposed ? Promise.resolve() : (this._pending.set(this._keyOf(t), t), this._deferred === void 0 && (this._deferred = new df()), this._scheduled || (this._scheduled = !0, queueMicrotask(() => void this._run())), this._deferred.p);
        }
        async _run() {
          this._scheduled = !1;
          const t = this._deferred;
          this._deferred = void 0;
          const e = [...this._pending.values()];
          this._pending.clear();
          try {
            !this._store.isDisposed && e.length > 0 && (await this._flush(e));
          } finally {
            t?.complete();
          }
        }
      };
    }
  }),
  a0l,
  Ujf,
  Plt,
  jjf,
  $jf,
  Mf0 = L({
    "prLifecycleIdbCache.js"() {
      "use strict";

      E(), i7(), a0l = "glassPrLifecycleCache", Ujf = 1, Plt = "lifecycle", jjf = 720 * 60 * 60 * 1e3, $jf = class {
        _getDb() {
          return this._dbPromise || (this._dbPromise = new Promise((t, e) => {
            const n = indexedDB.open(a0l, Ujf);
            n.onupgradeneeded = () => {
              const i = n.result;
              i.objectStoreNames.contains(Plt) || i.createObjectStore(Plt);
            }, n.onsuccess = () => t(n.result), n.onerror = () => e(n.error);
          })), this._dbPromise;
        }
        async loadAll() {
          const t = await this._getDb(),
            e = await new Promise((s, o) => {
              const l = t.transaction(Plt, "readonly").objectStore(Plt).getAll();
              l.onsuccess = () => s(l.result ?? []), l.onerror = () => o(l.error);
            }),
            n = Date.now() - jjf,
            i = [],
            r = [];
          for (const s of e) gkl(s.status) && s.fetchedAt >= n ? i.push(s) : r.push(s.prUrl);
          return r.length > 0 && this._deleteMany(r).catch(() => {}), i;
        }
        async save(t) {
          const e = await this._getDb();
          await new Promise((n, i) => {
            const r = e.transaction(Plt, "readwrite");
            r.objectStore(Plt).put(t, t.prUrl), r.oncomplete = () => n(), r.onerror = () => i(r.error), r.onabort = () => i(r.error);
          });
        }
        async _deleteMany(t) {
          const e = await this._getDb();
          await new Promise((n, i) => {
            const r = e.transaction(Plt, "readwrite"),
              s = r.objectStore(Plt);
            for (const o of t) s.delete(o);
            r.oncomplete = () => n(), r.onerror = () => i(r.error), r.onabort = () => i(r.error);
          });
        }
        async clearAll() {
          this._dbPromise !== void 0 && ((await this._dbPromise).close(), this._dbPromise = void 0), await new Promise((t, e) => {
            const n = indexedDB.deleteDatabase(a0l);
            n.onsuccess = () => t(), n.onerror = () => e(n.error), n.onblocked = () => e(new Error("PR lifecycle cache delete blocked: another window has it open"));
          });
        }
      };
    }
  }),
  _Me,
  Q4e = L({
    "PullRequestRepositoryService.contract.js"() {
      "use strict";

      E(), kt(), _Me = gl("pullRequestRepositoryService");
    }
  }),
  xle,
  vfs,
  dTe = L({
    "prLifecycleStore.js"() {
      "use strict";

      E(), qt(), Xn(), Ve(), kt(), Un(), bs(), i7(), gfs(), _a(), Bjf(), bd(), uI(), sU(), nS(), dPi(), Mf0(), Q4e(), xle = gl("prLifecycleStore"), vfs = class extends at {
        constructor(t, e, n, i) {
          super(), this._pullRequestRepositoryService = t, this._experimentService = e, this._hostService = n, this._privateInferenceEnablementService = i, this._entries = new Map(), this._pollUrlByKey = new Map(), this._appliedUpdatedAtMsByKey = new Map(), this._subscriberCounts = new Map(), this._burstTimers = this._register(new ua()), this._firstFetchBatcher = this._register(new BYt(r => r, r => {
            this._fetchBatch(r, {
              skipCache: !1
            });
          })), this._pollInFlight = !1, this._consecutivePollFailures = 0, this._onDidChangeLifecycle = this._register(new Ze()), this.onDidChangeLifecycle = this._onDidChangeLifecycle.event, this._idbCache = this._createIdbCache(), this._register(this._pullRequestRepositoryService.onDidApplyPullRequestMetadata(({
            prUrl: r,
            metadata: s
          }) => this._ingestMetadata(r, s))), this._register(this._hostService.onDidChangeFocus(r => this._onDidChangeFocus(r))), this._hydrateFromCache();
        }
        _createIdbCache() {
          return new $jf();
        }
        dispose() {
          this._pollTimer !== void 0 && (clearTimeout(this._pollTimer), this._pollTimer = void 0, this._pollTimerFireAtMs = void 0), super.dispose();
        }
        getLifecycle(t) {
          return this._entries.get(ap(t)) ?? _kl;
        }
        _keyFor(t) {
          const e = ap(t);
          return e && !this._pollUrlByKey.has(e) && this._pollUrlByKey.set(e, t.trim()), e;
        }
        subscribe(t) {
          const e = this._keyFor(t);
          if (!e) return {
            dispose: () => {}
          };
          this._subscriberCounts.set(e, (this._subscriberCounts.get(e) ?? 0) + 1);
          const n = this._entries.get(e);
          (!n || n.kind !== "known") && this._firstFetchBatcher.schedule(e), this._ensurePollTimer();
          let i = !1;
          return {
            dispose: () => {
              if (i) return;
              i = !0;
              const r = this._subscriberCounts.get(e) ?? 0;
              r <= 1 ? this._subscriberCounts.delete(e) : this._subscriberCounts.set(e, r - 1);
            }
          };
        }
        refreshNow(t, e) {
          const n = this._keyFor(t);
          n && this._fetchBatch([n], {
            skipCache: e?.skipCache === !0
          });
        }
        refreshUnmergedNow(t, e) {
          const n = new Set();
          for (const i of t) {
            const r = this._keyFor(i);
            r && !Lms(this._entries.get(r)) && n.add(r);
          }
          this._fetchBatch([...n], {
            skipCache: e?.skipCache === !0
          });
        }
        startBurst(t, e) {
          const n = new Set();
          for (const a of typeof t == "string" ? [t] : t) {
            const l = this._keyFor(a);
            l && (this._cancelBurst(l), Lms(this._entries.get(l)) || n.add(l));
          }
          if (n.size === 0) return;
          const i = {
              skipCache: e?.skipCache === !0
            },
            r = () => void this._fetchBatch([...n], i);
          r();
          const s = i0l(this._config().localAgentPrBurstBumpOffsetsMs),
            o = new Pt();
          for (const a of s) $l(r, a, o);
          $l(() => {
            for (const a of [...n]) this._burstTimers.deleteAndDispose(a);
          }, (s[s.length - 1] ?? 0) + 1e3, o);
          for (const a of n) this._burstTimers.set(a, On(() => {
            n.delete(a), n.size === 0 && o.dispose();
          }));
        }
        applyOptimistic(t, e) {
          const n = this._keyFor(t);
          if (!n) return;
          const i = this._entries.get(n),
            r = i?.kind === "known" || i?.kind === "stale" ? i.title : void 0;
          this._apply(n, {
            kind: "known",
            status: e,
            title: r,
            fetchedAt: Date.now(),
            source: "optimistic"
          });
        }
        async prunePersistedCache() {
          await this._idbCache.clearAll();
          const t = [...this._entries.keys()];
          this._entries.clear(), this._appliedUpdatedAtMsByKey.clear();
          for (const e of t) this._onDidChangeLifecycle.fire(e);
        }
        _ingestMetadata(t, e) {
          this._ingestStatusSource(t, e, e.mergeStatusDegradedByRateLimit === !0, e.updatedAt);
        }
        _ingestStatus(t, e) {
          this._ingestStatusSource(t, e, e.degradedByRateLimit === !0, e.updatedAt);
        }
        _ingestStatusSource(t, e, n, i) {
          const r = this._keyFor(t);
          if (!r) return;
          const s = lVe(e);
          if (s === void 0) return;
          const o = this._entries.get(r),
            a = e.title?.trim() || (o?.kind === "known" || o?.kind === "stale" ? o.title : void 0),
            l = i !== void 0 ? Date.parse(i) : NaN,
            c = this._appliedUpdatedAtMsByKey.get(r);
          if (Number.isFinite(l) && c !== void 0 && l < c) return;
          const u = n ? {
            kind: "stale",
            status: s,
            title: a,
            fetchedAt: Date.now(),
            reason: "rate_limited"
          } : {
            kind: "known",
            status: s,
            title: a,
            fetchedAt: Date.now(),
            source: "scm"
          };
          this._apply(r, u) && Number.isFinite(l) && this._appliedUpdatedAtMsByKey.set(r, Math.max(c ?? l, l));
        }
        _apply(t, e) {
          const n = qp0(this._entries.get(t), e, Date.now());
          return n === void 0 ? !1 : (this._entries.set(t, n), n.kind === "known" && n.source === "scm" && this._idbCache.save({
            prUrl: this._pollUrlByKey.get(t) ?? t,
            status: n.status,
            fetchedAt: n.fetchedAt
          }).catch(() => {}), this._onDidChangeLifecycle.fire(t), !0);
        }
        async _hydrateFromCache() {
          try {
            const t = await this._idbCache.loadAll();
            for (const e of t) this._apply(this._keyFor(e.prUrl), {
              kind: "stale",
              status: e.status,
              fetchedAt: e.fetchedAt,
              reason: "cache"
            });
          } catch {}
        }
        _config() {
          return mfs(this._experimentService);
        }
        _steadyPollIntervalMs() {
          return this._config().localAgentPrHeaderBatchPollIntervalMs;
        }
        _ensurePollTimer() {
          if (this._pollTimer !== void 0 || this._store.isDisposed) return;
          const t = this._currentPollDelayMs();
          this._pollTimerFireAtMs = Date.now() + t, this._pollTimer = setTimeout(() => {
            this._pollTimer = void 0, this._pollTimerFireAtMs = void 0, this._pollTick();
          }, t);
        }
        _honorRateLimitFloorOnArmedTimer() {
          this._pollTimer === void 0 || this._pollTimerFireAtMs === void 0 || this._rateLimitFloorUntilMs === void 0 || this._rateLimitFloorUntilMs <= this._pollTimerFireAtMs || (clearTimeout(this._pollTimer), this._pollTimer = void 0, this._pollTimerFireAtMs = void 0, this._ensurePollTimer());
        }
        _currentPollDelayMs() {
          const t = this._config(),
            e = this._steadyPollIntervalMs(),
            n = Tf0({
              baseIntervalMs: e,
              consecutiveFailures: this._consecutivePollFailures,
              multiplier: t.cloudAgentPrErrorBackoffMultiplier,
              maxBackoffMs: t.cloudAgentPrStatePollMaxBackoffMs,
              rateLimitFloorMs: this._rateLimitFloorRemainingMs()
            });
          return Cf0({
            backoffDelayMs: n,
            baseIntervalMs: e,
            focused: this._hostService.hasFocus
          });
        }
        _onDidChangeFocus(t) {
          t && this._subscriberCounts.size !== 0 && (this._pollTimer !== void 0 && (clearTimeout(this._pollTimer), this._pollTimer = void 0), this._pollTick());
        }
        _rateLimitFloorRemainingMs() {
          if (this._rateLimitFloorUntilMs === void 0) return;
          const t = this._rateLimitFloorUntilMs - Date.now();
          if (t > 0) return t;
          this._rateLimitFloorUntilMs = void 0;
        }
        async _pollTick() {
          if (this._pollInFlight) {
            this._ensurePollTimer();
            return;
          }
          const t = [...this._subscriberCounts.keys()].filter(n => !Lms(this._entries.get(n)));
          if (t.length === 0) {
            this._subscriberCounts.size > 0 && this._ensurePollTimer();
            return;
          }
          this._pollInFlight = !0;
          const e = this._rateLimitFloorUntilMs;
          try {
            (await this._fetchBatch(t, {
              skipCache: !1
            })) ? (this._consecutivePollFailures = 0, this._rateLimitFloorUntilMs === e && (this._rateLimitFloorUntilMs = void 0)) : this._consecutivePollFailures += 1;
          } finally {
            this._pollInFlight = !1, this._subscriberCounts.size > 0 && this._ensurePollTimer();
          }
        }
        async _fetchBatch(t, e) {
          if (t.length === 0 || !dL(this._privateInferenceEnablementService, "scm-integration")) return !0;
          let n = !0;
          for (let i = 0; i < t.length; i += wti) {
            const r = t.slice(i, i + wti),
              s = r.map(o => this._pollUrlByKey.get(o) ?? o);
            try {
              const o = await this._pullRequestRepositoryService.getPullRequestStatusBatch(s, {
                skipCache: e.skipCache,
                callsite: "pr_status_poll"
              });
              for (const a of s) {
                const l = o.get(a);
                l !== void 0 && this._ingestStatus(a, l);
              }
            } catch (o) {
              n = !1;
              const a = this._noteRateLimitFloor(o);
              for (const l of r) {
                const c = this._entries.get(l);
                c?.kind === "known" && c.source === "scm" && this._apply(l, {
                  kind: "stale",
                  status: c.status,
                  title: c.title,
                  fetchedAt: c.fetchedAt,
                  reason: "fetch_error"
                });
              }
              if (a) break;
            }
          }
          return n;
        }
        _noteRateLimitFloor(t) {
          if (!Ojf(t)) return !1;
          const e = Fjf(t, Date.now());
          return e === void 0 || (this._rateLimitFloorUntilMs = this._rateLimitFloorUntilMs === void 0 ? e : Math.max(this._rateLimitFloorUntilMs, e), this._honorRateLimitFloorOnArmedTimer()), !0;
        }
        _cancelBurst(t) {
          this._burstTimers.deleteAndDispose(t);
        }
      }, vfs = Ae([F(0, _Me), F(1, Pr), F(2, Ec), F(3, zT)], vfs), Cn(xle, vfs, 1, 1);
    }
  });
function l0l(t, e) {
  return {
    model: t,
    parameters: e.parameterValues.map(n => ({
      id: n.id,
      value: n.value
    }))
  };
}
function Df0(t, e) {
  const n = t.variants.filter(r => r.legacySlug === t.name),
    i = n.length === 1 ? n[0] : x0n(t, e);
  return i === void 0 ? void 0 : l0l(t, i);
}
function Hjf(t, e, n) {
  if (e === t.name) return Df0(t, n);
  const i = WEa(t, e, n);
  if (i !== void 0) return l0l(t, i);
  const r = e.toLowerCase(),
    s = r.includes("-xhigh") || r.includes("extra-high") ? "extra-high" : r.includes("-high") ? "high" : r.includes("-low") ? "low" : r.includes("-medium") ? "medium" : void 0,
    o = r.includes("-fast"),
    a = r.includes("-thinking"),
    l = r.includes("-max") ? "max" : void 0,
    c = t.variants.filter(d => {
      const h = new Map(d.parameterValues.map(b => [b.id, b.value])),
        p = h.get("fast");
      if (p !== void 0 && p === "true" !== o) return !1;
      const f = h.get("thinking");
      if (f !== void 0 && f === "true" !== a) return !1;
      const g = h.get("reasoning");
      if (s && g !== s) return !1;
      const _ = h.get("effort");
      return !(l && _ !== l);
    });
  if (c.length === 0) return;
  const u = (n ? c.find(d => d.isDefaultMaxConfig) : c.find(d => d.isDefaultNonMaxConfig)) ?? c.find(d => d.isMaxMode === n) ?? c[0];
  if (u) return l0l(t, u);
}
function Wjf(t, e) {
  const n = e.find(i => i.idAliases?.includes(t));
  return n ? n.name : FMf(e) ? "default" : t;
}
function Nf0(t, e) {
  const n = t?.modelName;
  if (!n) return;
  const i = e.find(c => c.name === n),
    r = e.find(c => c.serverModelName === n),
    s = e.find(c => c.legacySlugs?.includes(n)),
    o = s ? Hjf(s, n, t?.maxMode ?? !1) : void 0,
    l = (o?.model ?? i ?? r ?? s)?.name ?? Wjf(n, e);
  return {
    modelName: l,
    maxMode: t?.maxMode ?? !1,
    selectedModels: [{
      modelId: l,
      parameters: o?.parameters ?? []
    }]
  };
}
function Lf0(t, e) {
  if (!t?.modelId) return;
  const n = e.find(l => l.name === t.modelId),
    i = e.find(l => l.serverModelName === t.modelId),
    r = e.find(l => l.legacySlugs?.includes(t.modelId)),
    s = r ? Hjf(r, t.modelId, t.maxMode) : void 0,
    o = s?.model ?? n ?? i ?? r,
    a = o?.name ?? Wjf(t.modelId, e);
  return {
    modelName: a,
    maxMode: t.maxMode,
    selectedModels: [{
      modelId: a,
      parameters: o === void 0 && a === "default" ? [] : t.parameters.length > 0 ? t.parameters.map(l => ({
        id: l.id,
        value: l.value
      })) : s?.parameters ?? []
    }]
  };
}