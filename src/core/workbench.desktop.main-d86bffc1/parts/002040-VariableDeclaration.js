var MFo,
  Nqh,
  Oqh,
  L4_ = W({
    "cloudAgentPrStatePoller.js"() {
      "use strict";

      I(), gn(), we(), Rp(), x4_(), dYt(), SFo(), Pqh(), N2(), CQi(), Bv(), MFo = 5, Nqh = 5 * 6e4, Oqh = class {
        constructor(e, t, n, i, r, s, o) {
          this._aiService = e, this._structuredLogService = t, this._cacheService = n, this._getTarget = i, this._pullRequestRepositoryService = r, this._experimentService = s, this._onPullRequestStateResolved = o, this._timers = new fo(), this._burstExtraTimeouts = new fo(), this._burstCancel = new Map(), this._inFlightFetches = new Map(), this._cacheHydrated = new Set(), this._consecutiveFailures = new Map(), this._lastRichFetchAtMs = new Map(), this._fetchedAtRowUpdatedAtMs = new Map(), this._stopped = new Set(), this._fetchGenerationByAgent = new Map();
        }
        _prPollingConfig() {
          return Eqh(this._experimentService);
        }
        _steadyPollIntervalMs() {
          return this._prPollingConfig().cloudAgentPrStatePollIntervalMs;
        }
        _nextFetchGeneration(e) {
          const t = (this._fetchGenerationByAgent.get(e) ?? 0) + 1;
          return this._fetchGenerationByAgent.set(e, t), t;
        }
        _isLatestFetchGeneration(e, t) {
          return this._fetchGenerationByAgent.get(e) === t;
        }
        _isRichRefreshDue(e) {
          const t = this._lastRichFetchAtMs.get(e);
          return t === void 0 || Date.now() - t >= Nqh;
        }
        _burstBumpOffsetsMs() {
          return Iqh(this._prPollingConfig().cloudAgentPrBurstBumpOffsetsMs);
        }
        start(e) {
          this._stopped.delete(e), !this._timers.has(e) && (this._cacheHydrated.has(e) || (this._cacheHydrated.add(e), this._hydrateFromCache(e)), this._fetch(e, {
            includeScmMetadata: !0
          }));
        }
        startBurst(e, t) {
          this._stopped.delete(e), this._cancelBurst(e);
          const n = new We();
          let i = !1;
          const r = () => {
            i || this._fetch(e, {
              suppressFollowingPoll: !0,
              skipDetailedStatusCache: t?.skipCache === !0,
              replaceInFlight: t?.skipCache === !0,
              includeScmMetadata: !0
            });
          };
          r();
          const s = this._burstBumpOffsetsMs();
          for (const a of s) n.add(nl(r, a));
          n.add(nl(() => {
            this._cancelBurst(e);
          }, A4_(s)));
          const o = () => {
            i = !0, this._burstExtraTimeouts.deleteAndDispose(e), this._burstCancel.delete(e), this._stopped.has(e) || this._schedule(e, this._steadyPollIntervalMs());
          };
          this._burstCancel.set(e, o), this._burstExtraTimeouts.set(e, n);
        }
        refreshNow(e, t) {
          this._stopped.delete(e), this._fetch(e, {
            suppressFollowingPoll: !0,
            skipDetailedStatusCache: t?.skipCache === !0,
            replaceInFlight: t?.skipCache === !0,
            includeScmMetadata: !0
          });
        }
        cancelBurst(e) {
          this._cancelBurst(e);
        }
        _cancelBurst(e) {
          this._burstCancel.get(e)?.();
        }
        _schedule(e, t) {
          this._stopped.has(e) || (this._timers.deleteAndDispose(e), this._timers.set(e, nl(() => {
            this._timers.deleteAndDispose(e), this._fetch(e, {
              steadyTick: !0
            });
          }, t)));
        }
        async _hydrateFromCache(e) {
          try {
            const t = await this._cacheService.loadPrState(e);
            if (t && !Lqh(t)) {
              const n = this._getTarget(e);
              n && !n.isDisposed && n.pullRequestState.value === void 0 && n.pullRequestState.set({
                type: "resolved",
                value: t
              });
            }
          } catch {
            console.warn(`[PrStatePoller] Cache load failed for agent ${e}`);
          }
        }
        stop(e) {
          this._stopped.add(e), this._clearAgentState(e);
        }
        pause(e) {
          this._stopped.delete(e), this._clearAgentState(e);
        }
        _clearAgentState(e) {
          this._timers.deleteAndDispose(e), this._consecutiveFailures.delete(e), this._lastRichFetchAtMs.delete(e), this._fetchedAtRowUpdatedAtMs.delete(e), this._nextFetchGeneration(e);
          const t = this._inFlightFetches.get(e);
          t && (t.abortController.abort(), this._inFlightFetches.delete(e));
        }
        async prefetch(e, t, n, i) {
          try {
            const r = await this._cacheService.loadPrState(e);
            if (r && !Lqh(r)) return;
            const s = await this._fetchState(e, t, n, i, {
              includeScmMetadata: !1
            });
            if (!s || i?.aborted || this._stopped.has(e) || this._timers.has(e) || this._inFlightFetches.has(e)) return;
            this._cacheService.savePrState(e, s);
          } catch (r) {
            if (i?.aborted) return;
            kQi(r) || this._structuredLogService.warn("background_composer", "CloudAgentPrStatePoller: prefetch failed", {
              agentId: e,
              error: r instanceof Error ? r : void 0
            });
          }
        }
        dispose() {
          for (const e of [...this._burstCancel.keys()]) this._stopped.add(e), this._cancelBurst(e);
          this._timers.dispose(), this._burstExtraTimeouts.dispose();
          for (const e of this._inFlightFetches.values()) e.abortController.abort();
          this._inFlightFetches.clear(), this._fetchGenerationByAgent.clear(), this._consecutiveFailures.clear(), this._lastRichFetchAtMs.clear(), this._stopped.clear();
        }
        async _fetchScmMetadata(e, t) {
          const [n] = await this._pullRequestRepositoryService.getPullRequestMetadataBatch([e], {
            skipCache: t?.skipCache === !0,
            callsite: "cloud_agent_pr_state"
          });
          return n;
        }
        async _fetch(e, t) {
          const n = this._inFlightFetches.get(e),
            i = !t?.suppressFollowingPoll,
            r = t?.skipDetailedStatusCache ?? !0,
            s = t?.includeScmMetadata === !0 || this._isRichRefreshDue(e);
          if (n !== void 0 && t?.replaceInFlight !== !0 && (!r || n.skipDetailedStatusCache) && (!s || n.includeScmMetadata) && n) return n.shouldScheduleFollowing ||= i, n.promise;
          n?.abortController.abort();
          const a = this._nextFetchGeneration(e),
            c = {
              shouldScheduleFollowing: i
            },
            l = new AbortController(),
            u = this._runFetch(e, c, {
              fetchGeneration: a,
              skipDetailedStatusCache: r,
              includeScmMetadata: s,
              steadyTick: t?.steadyTick === !0,
              signal: l.signal
            }).finally(() => {
              this._inFlightFetches.get(e)?.promise === u && this._inFlightFetches.delete(e);
            });
          return this._inFlightFetches.set(e, {
            promise: u,
            abortController: l,
            skipDetailedStatusCache: r,
            includeScmMetadata: s,
            get shouldScheduleFollowing() {
              return c.shouldScheduleFollowing;
            },
            set shouldScheduleFollowing(h) {
              c.shouldScheduleFollowing = h;
            }
          }), u;
        }
        async _runFetch(e, t, n) {
          if (this._stopped.has(e)) return;
          const i = this._getTarget(e);
          if (!i || i.isDisposed) {
            this.pause(e);
            return;
          }
          const r = i.streamCoveredRowUpdatedAtMs;
          try {
            const s = this._getCurrentResolvedPrState(i),
              o = n?.includeScmMetadata === !0,
              a = n.steadyTick === !0 && r !== void 0 && r === this._fetchedAtRowUpdatedAtMs.get(e);
            if (a && !(o && s?.prUrl)) {
              t.shouldScheduleFollowing && this._schedule(e, this._steadyPollIntervalMs());
              return;
            }
            const c = await this._fetchStates(e, i.knownPrUrl, i.knownBranchName, n.signal, {
              skipDetailedStatusCache: n?.skipDetailedStatusCache === !0,
              includeScmMetadata: o,
              isProjectRoot: i.isProjectRoot === !0,
              preserveRichFieldsFrom: o ? void 0 : s,
              reuseDiffsFrom: a ? s : void 0
            });
            if (n.signal.aborted || i.isDisposed || this._stopped.has(e) || !this._isLatestFetchGeneration(e, n.fetchGeneration)) return;
            this._fetchedAtRowUpdatedAtMs.set(e, r), o && this._lastRichFetchAtMs.set(e, Date.now());
            const l = c[0];
            if (!l) {
              const u = i.pullRequestState.value;
              if (u?.type === "resolved" && u.value !== void 0) {
                t.shouldScheduleFollowing && this._schedule(e, this._steadyPollIntervalMs());
                return;
              }
              const h = i.applyResolvedPullRequestStates?.([]);
              (h === !0 || h === void 0 && u?.type !== "resolved") && (h === void 0 && i.pullRequestState.set({
                type: "resolved",
                value: void 0
              }), this._onPullRequestStateResolved?.(e, void 0, c)), t.shouldScheduleFollowing && this._schedule(e, this._steadyPollIntervalMs());
              return;
            }
            if (this._consecutiveFailures.set(e, 0), o) {
              const u = i.applyResolvedPullRequestStates?.(c);
              (u === !0 || u === void 0 && !yFo(s, l)) && (u === void 0 && i.pullRequestState.set({
                type: "resolved",
                value: l
              }), this._cacheService.savePrState(e, l), this._onPullRequestStateResolved?.(e, l, c));
            } else yFo(s, l) || (i.pullRequestState.set({
              type: "resolved",
              value: l
            }), this._cacheService.savePrState(e, l), this._onPullRequestStateResolved?.(e, l));
            if (o && c.every(D4_)) {
              this.stop(e);
              return;
            }
            t.shouldScheduleFollowing && this._schedule(e, this._steadyPollIntervalMs());
          } catch (s) {
            if (n.signal.aborted || !this._isLatestFetchGeneration(e, n.fetchGeneration)) return;
            const o = wQi(s);
            if (o === "expected-transient-not-found" ? this._structuredLogService.debug("background_composer", "CloudAgentPrStatePoller: diff not available yet", {
              agentId: e
            }) : yQi(s) ? this._structuredLogService.debug("background_composer", "CloudAgentPrStatePoller: Failed to fetch pull request state", {
              agentId: e,
              error: s
            }) : (console.error(`[PrStatePoller] Error fetching PR state for agent ${e}:`, s), this._structuredLogService.warn("background_composer", "CloudAgentPrStatePoller: Failed to fetch pull request state", {
              agentId: e,
              error: s instanceof Error ? s : void 0
            })), o === "terminal") {
              this.stop(e);
              return;
            }
            const a = (this._consecutiveFailures.get(e) ?? 0) + 1;
            if (this._consecutiveFailures.set(e, a), !t.shouldScheduleFollowing) return;
            this._scheduleAfterFetchFailure(e, s);
          }
        }
        _scheduleAfterFetchFailure(e, t) {
          const n = this._consecutiveFailures.get(e) ?? 1;
          n >= MFo && this._consecutiveFailures.set(e, 0), this._schedule(e, this._computeAfterFetchFailureDelayMs({
            error: t,
            consecutiveFailures: n
          }));
        }
        _computeAfterFetchFailureDelayMs(e) {
          const t = this._steadyPollIntervalMs(),
            n = e.randomFn ?? Math.random;
          let i;
          if (e.consecutiveFailures >= MFo) i = t;else {
            const r = this._prPollingConfig();
            i = xqh({
              baseIntervalMs: t,
              consecutiveFailures: e.consecutiveFailures,
              multiplier: r.cloudAgentPrErrorBackoffMultiplier,
              maxBackoffMs: r.cloudAgentPrStatePollMaxBackoffMs
            }) + n() * 1e4;
          }
          return jnt(e.error) ? Math.max(i, yko({
            error: e.error,
            normalIntervalMs: t,
            randomFn: n
          })) : i;
        }
        async _fetchStates(e, t, n, i, r) {
          const s = r?.includeScmMetadata === !0,
            o = await this._fetchState(e, t, n, i, {
              skipDetailedStatusCache: r?.skipDetailedStatusCache === !0,
              includeScmMetadata: s,
              preserveRichFieldsFrom: r?.preserveRichFieldsFrom,
              reuseDiffsFrom: r?.reuseDiffsFrom
            });
          if (!o) return [];
          if (!s) return [o];
          if (r?.isProjectRoot === !0) return [o];
          const a = await this._fetchAdditionalPullRequestStates({
            agentId: e,
            primaryPrUrl: o.prUrl?.trim(),
            signal: i,
            skipDetailedStatusCache: r?.skipDetailedStatusCache === !0,
            includeScmMetadata: !0
          });
          return [o, ...a];
        }
        _getCurrentResolvedPrState(e) {
          return e.pullRequestState.value?.type === "resolved" ? e.pullRequestState.value.value : void 0;
        }
        async _fetchState(e, t, n, i, r) {
          const s = r?.reuseDiffsFrom;
          if (s?.prUrl) {
            const b = await this._fetchScmMetadata(s.prUrl, {
                skipCache: r?.skipDetailedStatusCache === !0
              }),
              y = this._buildState(s.prUrl, n, {}, b);
            return y && {
              ...y,
              diffs: s.diffs,
              fileContentsOmitted: s.fileContentsOmitted
            };
          }
          const o = await this._aiService.backgroundComposerClient(),
            a = r?.includeScmMetadata === !0,
            c = i ? {
              signal: i
            } : void 0,
            [l, u] = await Promise.all([o.getBackgroundComposerPullRequest(new zOn({
              bcId: e
            }), c), o.getOptimizedDiffDetails(new UOn({
              bcId: e,
              excludeBeforeAfterDiffs: !1
            }), c)]);
          if (i?.aborted) return;
          const h = l.prUrl || t;
          let p;
          if (h && a && (p = await this._fetchScmMetadata(h, {
            skipCache: r?.skipDetailedStatusCache === !0
          })), i?.aborted) return;
          const g = this._buildState(h, n, u, p);
          if (!g) return;
          const f = r?.preserveRichFieldsFrom;
          return !a && !!f?.prUrl?.trim() && f.prUrl.trim() === g.prUrl?.trim() && f ? this._preserveRichFields(f, g) : g;
        }
        _preserveRichFields(e, t) {
          return {
            ...e,
            prUrl: t.prUrl ?? e.prUrl,
            repoUrl: t.repoUrl ?? e.repoUrl,
            branchName: t.branchName || e.branchName,
            baseBranch: t.baseBranch || e.baseBranch,
            diffs: t.diffs,
            fileContentsOmitted: t.fileContentsOmitted
          };
        }
        async _fetchAdditionalPullRequestStates(e) {
          const t = await this._aiService.backgroundComposerClient?.();
          if (!t?.getBackgroundComposerInfo) return [];
          let n;
          try {
            n = (await t.getBackgroundComposerInfo(new Y8e({
              bcId: e.agentId
            }), e.signal ? {
              signal: e.signal
            } : void 0)).composer?.prs ?? [];
          } catch (s) {
            return e.signal?.aborted ? [] : (this._structuredLogService.warn("background_composer", "CloudAgentPrStatePoller: Failed to fetch additional pull requests", {
              agentId: e.agentId,
              error: s instanceof Error ? s : void 0
            }), []);
          }
          if (e.signal?.aborted) return [];
          const i = new Set();
          e.primaryPrUrl && i.add(e.primaryPrUrl);
          const r = [];
          for (const s of n) {
            if (e.signal?.aborted) break;
            const o = s.prUrl?.trim();
            if (!(!o || i.has(o))) {
              i.add(o);
              try {
                const a = await this._fetchStateForComposerPr({
                  agentId: e.agentId,
                  prUrl: o,
                  pr: s,
                  signal: e.signal,
                  skipDetailedStatusCache: e.skipDetailedStatusCache === !0,
                  includeScmMetadata: e.includeScmMetadata === !0
                });
                a && r.push(a);
              } catch (a) {
                if (e.signal?.aborted) break;
                this._structuredLogService.warn("background_composer", "CloudAgentPrStatePoller: Failed to fetch additional pull request state", {
                  agentId: e.agentId,
                  prUrl: o,
                  error: a instanceof Error ? a : void 0
                });
              }
            }
          }
          return r;
        }
        async _fetchStateForComposerPr(e) {
          const {
              agentId: t,
              prUrl: n,
              pr: i,
              signal: r
            } = e,
            s = await this._aiService.backgroundComposerClient(),
            o = RCt(n),
            a = e.includeScmMetadata === !0,
            c = r ? {
              signal: r
            } : void 0,
            l = await s.getOptimizedDiffDetails(new UOn({
              bcId: t,
              excludeBeforeAfterDiffs: !1,
              branchName: i.branchName || void 0,
              repoUrl: o
            }), c);
          if (r?.aborted) return;
          const u = a ? await this._fetchScmMetadata(n, {
            skipCache: e.skipDetailedStatusCache === !0
          }) : void 0;
          if (!r?.aborted) return this._buildState(n, i.branchName || void 0, l, u);
        }
        _buildState(e, t, n, i) {
          const r = n.diff?.diffs ?? [],
            s = I4_(r, {
              onExpensiveDiffSkipped: (a, c) => this._structuredLogService.debug("background_composer", "CloudAgentPrStatePoller: skipped expensive PR diff to avoid blocking the UI thread", {
                prUrl: e,
                path: c.path,
                reason: a.reason,
                originalLength: a.originalLength,
                modifiedLength: a.modifiedLength
              })
            });
          if (s.length === 0 && !e) return;
          const o = nFo(e, i, void 0);
          return {
            ...o,
            prUrl: e,
            repoUrl: RCt(e),
            branchName: o?.branchName || t || "",
            baseBranch: o?.baseBranch ?? "",
            diffs: s,
            fileContentsOmitted: n.diff?.fileContentsOmitted
          };
        }
      };
    }
  });
function N4_(e, t) {
  const n = e?.trim(),
    i = t?.trim();
  if (!n || !i) return !1;
  if (n === i) return !0;
  const r = fTe(n),
    s = fTe(i);
  return !!(r && r === s);
}
function DFo(e) {
  if (!e.prUrl?.trim()) return !1;
  const t = K4n(e);
  return t !== void 0 && !mjh(t);
}
function O4_(e, t) {
  return e.find(DFo) ?? t ?? e[0];
}
function Fqh(e) {
  const t = e.candidates.find(DFo);
  if (t?.prUrl?.trim()) return t.prUrl.trim();
  const n = e.currentPrUrl?.trim(),
    i = e.candidates.some(r => r.prUrl?.trim());
  if (n && i) {
    const r = e.candidates.find(s => N4_(s.prUrl, n));
    if (r === void 0 || DFo(r)) return n;
  }
  return O4_(e.candidates, e.fallback)?.prUrl?.trim();
}
function Bqh(e) {
  return e?.flatMap(t => {
    const n = t.pullRequestState.value;
    return n?.type === "resolved" && n.value ? [n.value] : [];
  }) ?? [];
}
var F4_ = W({
  "pullRequestStateIdentity.js"() {
    "use strict";

    I(), Il(), yye();
  }
});
function Uqh(e) {
  return yqt(e) || e instanceof Wo && e.code === ps.Unavailable;
}
function $qh(e, t, n) {
  const i = M7e(e, t) ?? n;
  return i === void 0 ? void 0 : t + i;
}
var Hqh = W({
    "scmRateLimit.js"() {
      "use strict";

      I(), fm(), Bv();
    }
  }),
  HTt,
  eUn = W({
    "microtaskBatcher.js"() {
      "use strict";

      I(), gn(), we(), HTt = class extends Ee {
        constructor(e, t) {
          super(), this._keyOf = e, this._flush = t, this._pending = new Map(), this._scheduled = !1;
        }
        schedule(e) {
          return this._store.isDisposed ? Promise.resolve() : (this._pending.set(this._keyOf(e), e), this._deferred === void 0 && (this._deferred = new $p()), this._scheduled || (this._scheduled = !0, queueMicrotask(() => void this._run())), this._deferred.p);
        }
        async _run() {
          this._scheduled = !1;
          const e = this._deferred;
          this._deferred = void 0;
          const t = [...this._pending.values()];
          this._pending.clear();
          try {
            !this._store.isDisposed && t.length > 0 && (await this._flush(t));
          } finally {
            e?.complete();
          }
        }
      };
    }
  }),
  PFo,
  Wqh,
  I$e,
  Gqh,
  jqh,
  B4_ = W({
    "prLifecycleIdbCache.js"() {
      "use strict";

      I(), yye(), PFo = "glassPrLifecycleCache", Wqh = 1, I$e = "lifecycle", Gqh = 720 * 60 * 60 * 1e3, jqh = class {
        _getDb() {
          return this._dbPromise || (this._dbPromise = new Promise((e, t) => {
            const n = indexedDB.open(PFo, Wqh);
            n.onupgradeneeded = () => {
              const i = n.result;
              i.objectStoreNames.contains(I$e) || i.createObjectStore(I$e);
            }, n.onsuccess = () => e(n.result), n.onerror = () => t(n.error);
          })), this._dbPromise;
        }
        async loadAll() {
          const e = await this._getDb(),
            t = await new Promise((s, o) => {
              const c = e.transaction(I$e, "readonly").objectStore(I$e).getAll();
              c.onsuccess = () => s(c.result ?? []), c.onerror = () => o(c.error);
            }),
            n = Date.now() - Gqh,
            i = [],
            r = [];
          for (const s of t) pjh(s.status) && s.fetchedAt >= n ? i.push(s) : r.push(s.prUrl);
          return r.length > 0 && this._deleteMany(r).catch(() => {}), i;
        }
        async save(e) {
          const t = await this._getDb();
          await new Promise((n, i) => {
            const r = t.transaction(I$e, "readwrite");
            r.objectStore(I$e).put(e, e.prUrl), r.oncomplete = () => n(), r.onerror = () => i(r.error), r.onabort = () => i(r.error);
          });
        }
        async _deleteMany(e) {
          const t = await this._getDb();
          await new Promise((n, i) => {
            const r = t.transaction(I$e, "readwrite"),
              s = r.objectStore(I$e);
            for (const o of e) s.delete(o);
            r.oncomplete = () => n(), r.onerror = () => i(r.error), r.onabort = () => i(r.error);
          });
        }
        async clearAll() {
          this._dbPromise !== void 0 && ((await this._dbPromise).close(), this._dbPromise = void 0), await new Promise((e, t) => {
            const n = indexedDB.deleteDatabase(PFo);
            n.onsuccess = () => e(), n.onerror = () => t(n.error), n.onblocked = () => t(new Error("PR lifecycle cache delete blocked: another window has it open"));
          });
        }
      };
    }
  }),
  bYt,
  tUn = W({
    "PullRequestRepositoryService.contract.js"() {
      "use strict";

      I(), nt(), bYt = Zu("pullRequestRepositoryService");
    }
  }),
  x$e,
  rar,
  WTt = W({
    "prLifecycleStore.js"() {
      "use strict";

      I(), Ct(), gn(), we(), nt(), Mn(), Ks(), yye(), Pqh(), Sc(), Hqh(), Ul(), qE(), t9(), N2(), eUn(), B4_(), tUn(), x$e = Zu("prLifecycleStore"), rar = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._pullRequestRepositoryService = e, this._experimentService = t, this._hostService = n, this._privateInferenceEnablementService = i, this._entries = new Map(), this._pollUrlByKey = new Map(), this._appliedUpdatedAtMsByKey = new Map(), this._subscriberCounts = new Map(), this._burstTimers = this._register(new fo()), this._firstFetchBatcher = this._register(new HTt(r => r, r => {
            this._fetchBatch(r, {
              skipCache: !1
            });
          })), this._pollInFlight = !1, this._consecutivePollFailures = 0, this._onDidChangeLifecycle = this._register(new be()), this.onDidChangeLifecycle = this._onDidChangeLifecycle.event, this._idbCache = this._createIdbCache(), this._register(this._pullRequestRepositoryService.onDidApplyPullRequestMetadata(({
            prUrl: r,
            metadata: s
          }) => this._ingestMetadata(r, s))), this._register(this._hostService.onDidChangeFocus(r => this._onDidChangeFocus(r))), this._hydrateFromCache();
        }
        _createIdbCache() {
          return new jqh();
        }
        dispose() {
          this._pollTimer !== void 0 && (clearTimeout(this._pollTimer), this._pollTimer = void 0, this._pollTimerFireAtMs = void 0), super.dispose();
        }
        getLifecycle(e) {
          return this._entries.get(Sw(e)) ?? gjh;
        }
        _keyFor(e) {
          const t = Sw(e);
          return t && !this._pollUrlByKey.has(t) && this._pollUrlByKey.set(t, e.trim()), t;
        }
        subscribe(e) {
          const t = this._keyFor(e);
          if (!t) return {
            dispose: () => {}
          };
          this._subscriberCounts.set(t, (this._subscriberCounts.get(t) ?? 0) + 1);
          const n = this._entries.get(t);
          (!n || n.kind !== "known") && this._firstFetchBatcher.schedule(t), this._ensurePollTimer();
          let i = !1;
          return {
            dispose: () => {
              if (i) return;
              i = !0;
              const r = this._subscriberCounts.get(t) ?? 0;
              r <= 1 ? this._subscriberCounts.delete(t) : this._subscriberCounts.set(t, r - 1);
            }
          };
        }
        refreshNow(e, t) {
          const n = this._keyFor(e);
          n && this._fetchBatch([n], {
            skipCache: t?.skipCache === !0
          });
        }
        refreshUnmergedNow(e, t) {
          const n = new Set();
          for (const i of e) {
            const r = this._keyFor(i);
            r && !Por(this._entries.get(r)) && n.add(r);
          }
          this._fetchBatch([...n], {
            skipCache: t?.skipCache === !0
          });
        }
        startBurst(e, t) {
          const n = new Set();
          for (const a of typeof e == "string" ? [e] : e) {
            const c = this._keyFor(a);
            c && (this._cancelBurst(c), Por(this._entries.get(c)) || n.add(c));
          }
          if (n.size === 0) return;
          const i = {
              skipCache: t?.skipCache === !0
            },
            r = () => void this._fetchBatch([...n], i);
          r();
          const s = Iqh(this._config().localAgentPrBurstBumpOffsetsMs),
            o = new We();
          for (const a of s) nl(r, a, o);
          nl(() => {
            for (const a of [...n]) this._burstTimers.deleteAndDispose(a);
          }, (s[s.length - 1] ?? 0) + 1e3, o);
          for (const a of n) this._burstTimers.set(a, en(() => {
            n.delete(a), n.size === 0 && o.dispose();
          }));
        }
        applyOptimistic(e, t) {
          const n = this._keyFor(e);
          if (!n) return;
          const i = this._entries.get(n),
            r = i?.kind === "known" || i?.kind === "stale" ? i.title : void 0;
          this._apply(n, {
            kind: "known",
            status: t,
            title: r,
            fetchedAt: Date.now(),
            source: "optimistic"
          });
        }
        async prunePersistedCache() {
          await this._idbCache.clearAll();
          const e = [...this._entries.keys()];
          this._entries.clear(), this._appliedUpdatedAtMsByKey.clear();
          for (const t of e) this._onDidChangeLifecycle.fire(t);
        }
        _ingestMetadata(e, t) {
          this._ingestStatusSource(e, t, t.mergeStatusDegradedByRateLimit === !0, t.updatedAt);
        }
        _ingestStatus(e, t) {
          this._ingestStatusSource(e, t, t.degradedByRateLimit === !0, t.updatedAt);
        }
        _ingestStatusSource(e, t, n, i) {
          const r = this._keyFor(e);
          if (!r) return;
          const s = K4n(t);
          if (s === void 0) return;
          const o = this._entries.get(r),
            a = t.title?.trim() || (o?.kind === "known" || o?.kind === "stale" ? o.title : void 0),
            c = i !== void 0 ? Date.parse(i) : NaN,
            l = this._appliedUpdatedAtMsByKey.get(r);
          if (Number.isFinite(c) && l !== void 0 && c < l) return;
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
          this._apply(r, u) && Number.isFinite(c) && this._appliedUpdatedAtMsByKey.set(r, Math.max(l ?? c, c));
        }
        _apply(e, t) {
          const n = D9_(this._entries.get(e), t, Date.now());
          return n === void 0 ? !1 : (this._entries.set(e, n), n.kind === "known" && n.source === "scm" && this._idbCache.save({
            prUrl: this._pollUrlByKey.get(e) ?? e,
            status: n.status,
            fetchedAt: n.fetchedAt
          }).catch(() => {}), this._onDidChangeLifecycle.fire(e), !0);
        }
        async _hydrateFromCache() {
          try {
            const e = await this._idbCache.loadAll();
            for (const t of e) this._apply(this._keyFor(t.prUrl), {
              kind: "stale",
              status: t.status,
              fetchedAt: t.fetchedAt,
              reason: "cache"
            });
          } catch {}
        }
        _config() {
          return Eqh(this._experimentService);
        }
        _steadyPollIntervalMs() {
          return this._config().localAgentPrHeaderBatchPollIntervalMs;
        }
        _ensurePollTimer() {
          if (this._pollTimer !== void 0 || this._store.isDisposed) return;
          const e = this._currentPollDelayMs();
          this._pollTimerFireAtMs = Date.now() + e, this._pollTimer = setTimeout(() => {
            this._pollTimer = void 0, this._pollTimerFireAtMs = void 0, this._pollTick();
          }, e);
        }
        _honorRateLimitFloorOnArmedTimer() {
          this._pollTimer === void 0 || this._pollTimerFireAtMs === void 0 || this._rateLimitFloorUntilMs === void 0 || this._rateLimitFloorUntilMs <= this._pollTimerFireAtMs || (clearTimeout(this._pollTimer), this._pollTimer = void 0, this._pollTimerFireAtMs = void 0, this._ensurePollTimer());
        }
        _currentPollDelayMs() {
          const e = this._config(),
            t = this._steadyPollIntervalMs(),
            n = M4_({
              baseIntervalMs: t,
              consecutiveFailures: this._consecutivePollFailures,
              multiplier: e.cloudAgentPrErrorBackoffMultiplier,
              maxBackoffMs: e.cloudAgentPrStatePollMaxBackoffMs,
              rateLimitFloorMs: this._rateLimitFloorRemainingMs()
            });
          return R4_({
            backoffDelayMs: n,
            baseIntervalMs: t,
            focused: this._hostService.hasFocus
          });
        }
        _onDidChangeFocus(e) {
          e && this._subscriberCounts.size !== 0 && (this._pollTimer !== void 0 && (clearTimeout(this._pollTimer), this._pollTimer = void 0), this._pollTick());
        }
        _rateLimitFloorRemainingMs() {
          if (this._rateLimitFloorUntilMs === void 0) return;
          const e = this._rateLimitFloorUntilMs - Date.now();
          if (e > 0) return e;
          this._rateLimitFloorUntilMs = void 0;
        }
        async _pollTick() {
          if (this._pollInFlight) {
            this._ensurePollTimer();
            return;
          }
          const e = [...this._subscriberCounts.keys()].filter(n => !Por(this._entries.get(n)));
          if (e.length === 0) {
            this._subscriberCounts.size > 0 && this._ensurePollTimer();
            return;
          }
          this._pollInFlight = !0;
          const t = this._rateLimitFloorUntilMs;
          try {
            (await this._fetchBatch(e, {
              skipCache: !1
            })) ? (this._consecutivePollFailures = 0, this._rateLimitFloorUntilMs === t && (this._rateLimitFloorUntilMs = void 0)) : this._consecutivePollFailures += 1;
          } finally {
            this._pollInFlight = !1, this._subscriberCounts.size > 0 && this._ensurePollTimer();
          }
        }
        async _fetchBatch(e, t) {
          if (e.length === 0 || !XD(this._privateInferenceEnablementService, "scm-integration")) return !0;
          let n = !0;
          for (let i = 0; i < e.length; i += qwn) {
            const r = e.slice(i, i + qwn),
              s = r.map(o => this._pollUrlByKey.get(o) ?? o);
            try {
              const o = await this._pullRequestRepositoryService.getPullRequestStatusBatch(s, {
                skipCache: t.skipCache,
                callsite: "pr_status_poll"
              });
              for (const a of s) {
                const c = o.get(a);
                c !== void 0 && this._ingestStatus(a, c);
              }
            } catch (o) {
              n = !1;
              const a = this._noteRateLimitFloor(o);
              for (const c of r) {
                const l = this._entries.get(c);
                l?.kind === "known" && l.source === "scm" && this._apply(c, {
                  kind: "stale",
                  status: l.status,
                  title: l.title,
                  fetchedAt: l.fetchedAt,
                  reason: "fetch_error"
                });
              }
              if (a) break;
            }
          }
          return n;
        }
        _noteRateLimitFloor(e) {
          if (!Uqh(e)) return !1;
          const t = $qh(e, Date.now());
          return t === void 0 || (this._rateLimitFloorUntilMs = this._rateLimitFloorUntilMs === void 0 ? t : Math.max(this._rateLimitFloorUntilMs, t), this._honorRateLimitFloorOnArmedTimer()), !0;
        }
        _cancelBurst(e) {
          this._burstTimers.deleteAndDispose(e);
        }
      }, rar = re([C(0, bYt), C(1, zr), C(2, ec), C(3, A1)], rar), un(x$e, rar, 1, 1);
    }
  });
function LFo(e, t) {
  return {
    model: e,
    parameters: t.parameterValues.map(n => ({
      id: n.id,
      value: n.value
    }))
  };
}
function U4_(e, t) {
  const n = e.variants.filter(r => r.legacySlug === e.name),
    i = n.length === 1 ? n[0] : Xxn(e, t);
  return i === void 0 ? void 0 : LFo(e, i);
}
function Vqh(e, t, n) {
  if (t === e.name) return U4_(e, n);
  const i = Vru(e, t, n);
  if (i !== void 0) return LFo(e, i);
  const r = t.toLowerCase(),
    s = r.includes("-xhigh") || r.includes("extra-high") ? "extra-high" : r.includes("-high") ? "high" : r.includes("-low") ? "low" : r.includes("-medium") ? "medium" : void 0,
    o = r.includes("-fast"),
    a = r.includes("-thinking"),
    c = r.includes("-max") ? "max" : void 0,
    l = e.variants.filter(h => {
      const p = new Map(h.parameterValues.map(y => [y.id, y.value])),
        g = p.get("fast");
      if (g !== void 0 && g === "true" !== o) return !1;
      const f = p.get("thinking");
      if (f !== void 0 && f === "true" !== a) return !1;
      const v = p.get("reasoning");
      if (s && v !== s) return !1;
      const b = p.get("effort");
      return !(c && b !== c);
    });
  if (l.length === 0) return;
  const u = (n ? l.find(h => h.isDefaultMaxConfig) : l.find(h => h.isDefaultNonMaxConfig)) ?? l.find(h => h.isMaxMode === n) ?? l[0];
  if (u) return LFo(e, u);
}
function qqh(e, t) {
  const n = t.find(i => i.idAliases?.includes(e));
  return n ? n.name : eBh(t) ? "default" : e;
}
function $4_(e, t) {
  const n = e?.modelName;
  if (!n) return;
  const i = t.find(l => l.name === n),
    r = t.find(l => l.serverModelName === n),
    s = t.find(l => l.legacySlugs?.includes(n)),
    o = s ? Vqh(s, n, e?.maxMode ?? !1) : void 0,
    c = (o?.model ?? i ?? r ?? s)?.name ?? qqh(n, t);
  return {
    modelName: c,
    maxMode: e?.maxMode ?? !1,
    selectedModels: [{
      modelId: c,
      parameters: o?.parameters ?? []
    }]
  };
}
function H4_(e, t) {
  if (!e?.modelId) return;
  const n = t.find(c => c.name === e.modelId),
    i = t.find(c => c.serverModelName === e.modelId),
    r = t.find(c => c.legacySlugs?.includes(e.modelId)),
    s = r ? Vqh(r, e.modelId, e.maxMode) : void 0,
    o = s?.model ?? n ?? i ?? r,
    a = o?.name ?? qqh(e.modelId, t);
  return {
    modelName: a,
    maxMode: e.maxMode,
    selectedModels: [{
      modelId: a,
      parameters: o === void 0 && a === "default" ? [] : e.parameters.length > 0 ? e.parameters.map(c => ({
        id: c.id,
        value: c.value
      })) : s?.parameters ?? []
    }]
  };
}