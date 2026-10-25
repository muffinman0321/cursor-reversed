var Zzh,
  JFo,
  e3o,
  Qzh,
  t3o,
  Jzh,
  eKh,
  tKh,
  nKh,
  iKh,
  rKh,
  wYt,
  Car,
  n3o,
  sKh,
  oKh,
  aKh = W({
    "projectWorkerMembership.js"() {
      "use strict";

      I(), Sc(), fm(), gn(), Ov(), ii(), Ct(), we(), eo(), Rp(), Bv(), CQi(), Zzh = 1e3, JFo = 20, e3o = 1e4, Qzh = 3e4, t3o = 5 * 6e4, Jzh = 2 * e3o, eKh = 1e3, tKh = 2 * t3o, nKh = 30 * 6e4, iKh = 10, rKh = Symbol("membership-only-hydration"), wYt = new Map(), Car = {
        resolution: "pending",
        workerIds: [],
        optimisticWorkerIds: [],
        placementByWorkerId: wYt
      }, n3o = new WeakMap(), sKh = class extends Ee {
        constructor(e) {
          super(), this.managerBcId = e, this.flight = this._register(new MTe()), this.changeEmitter = this._register(new be()), this.onDidChange = this.changeEmitter.event, this.reconciler = ZFo(), this.membershipSnapshot = Car, this.hydrationFingerprintByWorkerId = new Map(), this.subscriberCount = 0, this.refreshQueued = !1, this.failures = 0, this.nextRetryAtMs = 0, this.suspended = !1, this.lastAccessedAtMs = Date.now(), this.lastFetchCompletedAtMs = 0, this.subscribedAtMs = 0, this.stallReportedAtMs = 0;
        }
        fireDidChange() {
          this.changeEmitter.fire();
        }
        dispose() {
          this.abortController?.abort(), super.dispose();
        }
      }, oKh = class extends Ee {
        constructor(e, t, n) {
          super(), this.listScope = e, this.structuredLogService = t, this.options = n, this.entries = this._register(new fo()), this.dispatchRefreshes = this._register(new fo()), this.requestSemaphore = new l7e(4), this.activeAttempts = new Set();
        }
        getSnapshot(e) {
          const t = this.entries.get(e);
          return t ? (t.lastAccessedAtMs = Date.now(), t.membershipSnapshot) : Car;
        }
        getManagerIds(e) {
          const t = [];
          for (const [n, i] of this.entries) i.membershipSnapshot.workerIds.includes(e) && t.push(n);
          return t;
        }
        subscribe(e, t) {
          const n = this.getOrCreateEntry(e),
            i = n.subscriberCount++ === 0,
            r = n.onDidChange(t);
          return i && (n.subscribedAtMs = Date.now(), n.stallReportedAtMs = 0, this.refresh(e, "initial")), en(() => {
            r.dispose(), n.subscriberCount = Math.max(0, n.subscriberCount - 1), n.lastAccessedAtMs = Date.now(), n.subscriberCount === 0 && (n.subscribedAtMs = 0, n.abortController?.abort(), n.abortController = void 0, n.flight.invalidate(), n.refreshQueued = !1, this.prune());
          });
        }
        refreshSubscribed(e) {
          e === "poll" && this.reportStalledSubscriptions();
          for (const [t, n] of this.entries) n.subscriberCount > 0 && this.refresh(t, e);
        }
        requestDispatchRefresh(e) {
          const t = this.entries.get(e);
          t === void 0 || t.subscriberCount === 0 || this.dispatchRefreshes.has(e) || this.dispatchRefreshes.set(e, nl(() => {
            this.dispatchRefreshes.deleteAndDispose(e), (this.entries.get(e)?.subscriberCount ?? 0) > 0 && this.refresh(e, "dispatch");
          }, eKh));
        }
        reconnect() {
          for (const e of this.entries.values()) e.abortController?.abort(), e.flight.invalidate();
          this.refreshSubscribed("reconnect");
        }
        recordAdd(e, t) {
          const n = this.getOrCreateEntry(e);
          n.suspended = !1, n.nextRetryAtMs = 0, n.reconciler = s8_(n.reconciler, t), this.publishSnapshot(n);
        }
        settleAdd(e, t, n, i) {
          const r = this.entries.get(e);
          r && (r.reconciler = o8_(r.reconciler, t, n), this.publishSnapshot(r), n === "succeeded" && r.subscriberCount > 0 && this.refresh(e, i));
        }
        recordRemove(e, t) {
          const n = this.entries.get(e);
          n && (n.reconciler = a8_(n.reconciler, t), this.publishSnapshot(n));
        }
        settleRemove(e, t, n) {
          const i = this.entries.get(e);
          i && (i.reconciler = c8_(i.reconciler, t, n), this.publishSnapshot(i), n === "succeeded" && i.subscriberCount > 0 && this.refresh(e, "unparent"));
        }
        reset(e) {
          const t = [...this.entries.values()].filter(i => i.subscriberCount > 0);
          t.length > 0 && (this.structuredLogService.warn("background_composer", "Project worker membership reset", {
            reason: e,
            subscribedCount: t.length,
            resolvedCount: t.filter(i => i.membershipSnapshot.resolution === "resolved").length
          }), this.options.incrementMetric?.({
            stat: "glass.project_worker_membership.reset",
            tags: {
              reason: e
            }
          })), this.options.clearWorkerStatusSeeds(), this.dispatchRefreshes.clearAndDisposeAll();
          const n = Date.now();
          for (const i of this.entries.values()) i.abortController?.abort(), i.abortController = void 0, i.flight.invalidate(), i.refreshQueued = !1, i.failures = 0, i.nextRetryAtMs = 0, i.suspended = !1, i.lastFetchCompletedAtMs = 0, i.subscribedAtMs = i.subscriberCount > 0 ? n : 0, i.lastOutcome = void 0, i.lastErrorCode = void 0, i.stallReportedAtMs = 0, i.reconciler = ZFo(), i.hydrationFingerprintByWorkerId.clear(), this.publishSnapshot(i);
        }
        isAuthoritativeMember(e, t) {
          const n = this.entries.get(e);
          if (!n || n.reconciler.latestSnapshotComplete === void 0) return;
          const i = u8_(n.reconciler).has(t);
          if (!(!n.reconciler.latestSnapshotComplete && !i)) return i;
        }
        async refresh(e, t) {
          const n = this.getOrCreateEntry(e);
          if (!(n.suspended || Date.now() < n.nextRetryAtMs) && !(t === "poll" && n.lastFetchCompletedAtMs !== 0 && Date.now() - n.lastFetchCompletedAtMs < this.options.getMinPollIntervalMs())) {
            if (n.flight.isInFlight) {
              t !== "poll" && (n.refreshQueued = !0);
              return;
            }
            try {
              await n.flight.run(async i => {
                const r = zn(),
                  s = this.listScope.captureScope(),
                  o = n.reconciler.latestObservationSequence,
                  a = new AbortController();
                n.abortController?.abort(), n.abortController = a;
                const c = {
                  queuedAtMs: Date.now(),
                  permitAcquiredAtMs: void 0
                };
                n.currentAttempt = c, this.activeAttempts.add(c);
                try {
                  const l = await this.requestSemaphore.withSemaphore(() => (c.permitAcquiredAtMs = Date.now(), this.options.fetchWorkers(e, AbortSignal.any([a.signal, AbortSignal.timeout(Jzh)]), r)));
                  if (i.throwIfStale(), !this.listScope.isCurrentScope(s)) throw new Ml();
                  const u = n.reconciler.latestSnapshotComplete;
                  n.reconciler = l8_(n.reconciler, o, l);
                  const h = new Map();
                  for (const p of l) {
                    const g = p.workerBcId.trim();
                    g && (h.set(g, p.status), p.status !== yo.UNSPECIFIED && this.options.setWorkerStatusSeed(e, g, p.status));
                  }
                  n.failures = 0, n.nextRetryAtMs = 0, n.lastFetchCompletedAtMs = Date.now(), n.lastOutcome = "succeeded", n.lastErrorCode = void 0, n.stallReportedAtMs = 0, this.publishSnapshot(n, u !== n.reconciler.latestSnapshotComplete), this.reconcileWorkerHydrations(n, h), n.reconciler.latestSnapshotComplete === !1 && this.structuredLogService.warn("background_composer", "Project worker membership snapshot reached the server cap", {
                    requestId: r,
                    managerBcId: e
                  });
                } catch (l) {
                  if (!i.isCurrent() || !this.listScope.isCurrentScope(s)) {
                    n.currentAttempt === c && (n.lastOutcome = "discarded");
                    return;
                  }
                  if (Ia(l) || l instanceof Wo && l.code === ps.Canceled) {
                    n.lastOutcome = "canceled";
                    return;
                  }
                  n.failures++;
                  const u = W0t(l) && !(l instanceof Wo && l.code === ps.NotFound),
                    h = l instanceof Wo ? ps[l.code] : l instanceof Error ? l.name : "unknown";
                  if (n.lastOutcome = u ? "suspended" : "failed", n.lastErrorCode = h, u) {
                    const g = n.membershipSnapshot.workerIds.length;
                    n.reconciler = ZFo(), n.suspended = !0, this.publishSnapshot(n), this.structuredLogService.error("background_composer", "Project worker membership suspended after a permanent error", l instanceof Error ? l : void 0, {
                      requestId: r,
                      managerBcId: e,
                      reason: t,
                      code: h,
                      clearedWorkerCount: g
                    }), this.options.incrementMetric?.({
                      stat: "glass.project_worker_membership.suspended",
                      tags: {
                        code: h
                      }
                    });
                  }
                  const p = jnt(l) ? yko({
                    error: l,
                    normalIntervalMs: Qzh
                  }) : ZXe(n.failures - 1, e3o, t3o);
                  n.nextRetryAtMs = Date.now() + p, this.structuredLogService.warn("background_composer", "Failed to refresh Project worker membership", {
                    requestId: r,
                    managerBcId: e,
                    reason: t,
                    backoffMs: p,
                    error: l instanceof Error ? l : void 0
                  });
                } finally {
                  this.activeAttempts.delete(c), n.currentAttempt === c && (n.currentAttempt = void 0), n.abortController === a && (n.abortController = void 0);
                }
              });
            } catch (i) {
              if (!Ia(i) && !(i instanceof Wo && i.code === ps.Canceled)) throw i;
            } finally {
              n.refreshQueued && n.subscriberCount > 0 && !n.flight.isInFlight && !n.suspended && (n.refreshQueued = !1, this.refresh(e, "manual"));
            }
          }
        }
        reportStalledSubscriptions() {
          const e = Date.now(),
            t = Math.max(tKh, 2 * this.options.getMinPollIntervalMs());
          let n = 0,
            i = !1;
          const r = [];
          for (const [l, u] of this.entries) {
            if (u.subscriberCount === 0) continue;
            n++;
            const h = e - Math.max(u.lastFetchCompletedAtMs, u.subscribedAtMs);
            h < t || (r.push({
              managerBcId: l,
              entry: u,
              stalledForMs: h,
              reason: p8_(u, e)
            }), (u.stallReportedAtMs === 0 || e - u.stallReportedAtMs >= nKh) && (i = !0));
          }
          if (!i) return;
          r.sort((l, u) => u.stalledForMs - l.stalledForMs);
          const s = new Map();
          for (const {
            entry: l,
            reason: u
          } of r) l.stallReportedAtMs = e, s.set(u, (s.get(u) ?? 0) + 1);
          let o = 0,
            a = 0,
            c = 0;
          for (const l of this.activeAttempts) l.permitAcquiredAtMs === void 0 ? a++ : (o++, c = Math.max(c, e - l.permitAcquiredAtMs));
          this.structuredLogService.warn("background_composer", "Project worker membership stalled", {
            subscribedCount: n,
            stalledCount: r.length,
            oldestStalledForMs: r[0].stalledForMs,
            thresholdMs: t,
            suspendedCount: s.get("suspended") ?? 0,
            waitingForPermitCount: s.get("waiting-for-permit") ?? 0,
            inFlightCount: s.get("in-flight") ?? 0,
            backoffCount: s.get("backoff") ?? 0,
            notRefreshingCount: s.get("not-refreshing") ?? 0,
            permitsHeld: o,
            requestsWaitingForPermit: a,
            oldestPermitHeldMs: c,
            stalledProjects: JSON.stringify(r.slice(0, iKh).map(({
              managerBcId: l,
              entry: u,
              stalledForMs: h,
              reason: p
            }) => ({
              managerBcId: l,
              reason: p,
              stalledForMs: h,
              resolution: u.membershipSnapshot.resolution,
              workerCount: u.membershipSnapshot.workerIds.length,
              attemptAgeMs: u.currentAttempt === void 0 ? void 0 : e - u.currentAttempt.queuedAtMs,
              failures: u.failures,
              lastOutcome: u.lastOutcome,
              lastErrorCode: u.lastErrorCode
            })))
          });
          for (const [l, u] of s) this.options.incrementMetric?.({
            stat: "glass.project_worker_membership.stalled",
            value: u,
            tags: {
              reason: l
            }
          });
        }
        reconcileWorkerHydrations(e, t) {
          for (const n of e.membershipSnapshot.workerIds) {
            const i = e.hydrationFingerprintByWorkerId.get(n),
              r = t.get(n),
              s = this.options.isWorkerHydrated?.(n) ?? !0;
            if (r === void 0) {
              (i === void 0 || !s) && (e.hydrationFingerprintByWorkerId.set(n, rKh), this.options.hydrateWorker(n));
              continue;
            }
            (i === void 0 || i !== r || !s) && (e.hydrationFingerprintByWorkerId.set(n, r), this.options.hydrateWorker(n));
          }
        }
        publishSnapshot(e, t = !1) {
          const n = e.reconciler.latestSnapshotComplete === void 0 ? "pending" : "resolved",
            i = Yzh(e.reconciler),
            r = [...e.reconciler.additionsByWorkerId.keys()],
            s = e.reconciler.serverPlacementByWorkerId,
            o = e.membershipSnapshot;
          if (o.resolution === n && Xzh(o.workerIds, i) && Xzh(o.optimisticWorkerIds, r) && h8_(o.placementByWorkerId ?? wYt, s)) {
            t && (e.fireDidChange(), this.options.onMembershipChanged({
              managerBcId: e.managerBcId,
              changedWorkerIds: []
            }));
            return;
          }
          const a = new Set(i);
          for (const l of e.hydrationFingerprintByWorkerId.keys()) a.has(l) || e.hydrationFingerprintByWorkerId.delete(l);
          const c = {
            resolution: n,
            workerIds: i,
            optimisticWorkerIds: r,
            placementByWorkerId: s
          };
          e.membershipSnapshot = c, e.fireDidChange(), this.options.onMembershipChanged({
            managerBcId: e.managerBcId,
            changedWorkerIds: d8_(o, c)
          });
        }
        getOrCreateEntry(e) {
          const t = this.entries.get(e);
          if (t) return t;
          const n = JFo - 1;
          this.prune(n);
          const i = new sKh(e);
          return this.entries.set(e, i), i;
        }
        prune(e = JFo) {
          const t = [...this.entries].filter(([, n]) => !m8_(n)).sort(([, n], [, i]) => n.lastAccessedAtMs - i.lastAccessedAtMs);
          for (; this.entries.size > e && t.length > 0;) {
            const n = t.shift();
            n && this.entries.deleteAndDispose(n[0]);
          }
        }
      };
    }
  });
function g8_(e) {
  const t = [];
  for (const n of e) {
    const i = n.prUrl?.trim();
    i && t.push({
      prUrl: i,
      branchName: n.branchName,
      workerBcId: n.workerBcId?.trim() || void 0,
      repoUrl: RCt(i),
      prStatus: n.prStatus
    });
  }
  return t;
}
function cKh(e, t, n) {
  return e !== void 0 && t - e < n;
}
function lKh(e, t) {
  return e.length === t.length && e.every((n, i) => {
    const r = t[i];
    return r !== void 0 && n.prUrl === r.prUrl && n.branchName === r.branchName && n.workerBcId === r.workerBcId && n.repoUrl === r.repoUrl && n.prStatus === r.prStatus && i3o(n.richStatus, r.richStatus);
  });
}
function i3o(e, t) {
  return e === void 0 || t === void 0 ? e === t : e.title === t.title && e.reviewDecision === t.reviewDecision && e.ciStatus === t.ciStatus && e.mergeableState === t.mergeableState && e.recencyAtMs === t.recencyAtMs && e.createdAt === t.createdAt && e.headRefName === t.headRefName;
}
function f8_(e, t) {
  const n = new Set(e.map(i => i.prUrl));
  return [...new Set(t.map(i => i.prUrl))].filter(i => !n.has(i));
}
var uKh,
  dKh,
  hKh,
  pKh,
  v8_ = W({
    "managerPrSource.js"() {
      "use strict";

      I(), fm(), Ov(), ii(), Ct(), we(), yye(), N2(), eUn(), dYt(), uKh = 20, dKh = 2e4, hKh = class extends Ee {
        constructor() {
          super(...arguments), this.flight = this._register(new MTe()), this.changeEmitter = this._register(new be()), this.onDidChange = this.changeEmitter.event, this.membershipSubscription = this._register(new on()), this.snapshot = {
            kind: "failed"
          }, this.lastOkRows = [], this.subscriberCount = 0, this.refreshQueued = !1, this.queuedRichStatusPrKeys = new Set(), this.lastAccessedAtMs = Date.now();
        }
        fireDidChange() {
          this.changeEmitter.fire();
        }
        dispose() {
          this.abortController?.abort(), super.dispose();
        }
      }, pKh = class extends Ee {
        constructor(e, t) {
          super(), this.structuredLogService = e, this.options = t, this.entries = this._register(new fo()), this.richStatusOverlayByPrKey = new Map(), this.metadataNotificationBatcher = this._register(new HTt(n => n, n => {
            for (const i of n) {
              const r = this.entries.get(i);
              r && r.subscriberCount > 0 && this.applyRichStatusOverlay(r);
            }
          })), this.richStatusRefreshBatcher = this._register(new HTt(n => n, async n => {
            for (const i of n) await this.runRefresh(i, !1);
          })), this._register(this.options.subscribeToMetadataApplications(n => this.onMetadataApplication(n))), this._register(this.options.onDidChangeFocus(n => this.onDidChangeFocus(n)));
        }
        get(e) {
          const t = this.entries.get(e);
          return t ? (t.lastAccessedAtMs = Date.now(), t.snapshot) : {
            kind: "failed"
          };
        }
        hasSubscribers(e) {
          return (this.entries.get(e)?.subscriberCount ?? 0) > 0;
        }
        subscribe(e, t) {
          const n = this.getOrCreateEntry(e),
            i = n.subscriberCount++ === 0,
            r = n.onDidChange(t);
          return i && (n.membershipSubscription.value = this.options.subscribeToMembership(e, () => void this.refresh(e)), this.refresh(e)), en(() => {
            r.dispose(), n.subscriberCount = Math.max(0, n.subscriberCount - 1), n.lastAccessedAtMs = Date.now(), n.subscriberCount === 0 && (n.membershipSubscription.clear(), n.abortController?.abort(), n.abortController = void 0, n.flight.invalidate(), n.refreshQueued = !1, n.queuedRichStatusPrKeys.clear(), this.prune());
          });
        }
        refresh(e) {
          return this.runRefresh(e, !0);
        }
        refreshSubscribedIfStale() {
          const e = Date.now(),
            t = this.options.getMinSafetyRefreshIntervalMs();
          for (const [n, i] of this.entries) i.subscriberCount === 0 || cKh(i.lastRowFetchStartedAtMs, e, t) || this.refresh(n);
        }
        refreshRichStatus(e, t) {
          const n = this.entries.get(e);
          if (!n || n.subscriberCount === 0) return Promise.resolve();
          let i = !1;
          for (const r of t) {
            const s = Sw(r);
            s && (n.queuedRichStatusPrKeys.add(s), i = !0);
          }
          return i ? this.richStatusRefreshBatcher.schedule(e) : Promise.resolve();
        }
        async runRefresh(e, t) {
          const n = this.entries.get(e);
          if (!(!n || n.subscriberCount === 0)) {
            if (n.flight.isInFlight) {
              t && (n.refreshQueued = !0);
              return;
            }
            try {
              await n.flight.run(async i => {
                const r = new AbortController();
                n.abortController?.abort(), n.abortController = r;
                try {
                  let s = [],
                    o = [];
                  if (t) {
                    n.lastRowFetchStartedAtMs = Date.now();
                    const u = await this.options.fetchPrs(e, AbortSignal.any([r.signal, AbortSignal.timeout(dKh)]));
                    i.throwIfStale();
                    const h = this.mergeRichStatusOverlay(g8_(u)),
                      p = !lKh(n.lastOkRows, h);
                    s = p ? f8_(n.lastOkRows, h) : [], o = h.filter(f => !f.branchName).map(f => f.prUrl);
                    const g = n.snapshot.kind === "failed";
                    n.lastOkRows = h, n.snapshot = {
                      kind: "ok",
                      rows: h
                    }, (p || g) && n.fireDidChange();
                  }
                  const a = new Set(n.queuedRichStatusPrKeys);
                  n.queuedRichStatusPrKeys.clear();
                  const c = n.lastOkRows.filter(u => a.has(Sw(u.prUrl))).map(u => u.prUrl),
                    l = [...new Set([...s, ...o, ...c])];
                  if (l.length > 0) {
                    let u;
                    try {
                      u = await this.options.seedScmMetadata(l, c.length > 0 ? {
                        skipCache: !0
                      } : void 0);
                    } catch (h) {
                      this.structuredLogService.warn("background_composer", "Failed to seed manager PR metadata", {
                        managerBcId: e,
                        error: h instanceof Error ? h : void 0
                      });
                    }
                    i.throwIfStale(), u !== void 0 && this.stampMetadataBatch(l, u) && this.applyRichStatusOverlay(n);
                  }
                } catch (s) {
                  if (!i.isCurrent() || r.signal.aborted || Ia(s) || s instanceof Wo && s.code === ps.Canceled) return;
                  n.snapshot.kind !== "failed" && (n.snapshot = {
                    kind: "failed"
                  }, n.fireDidChange()), this.structuredLogService.warn("background_composer", "Failed to refresh manager PRs", {
                    managerBcId: e,
                    error: s instanceof Error ? s : void 0
                  });
                } finally {
                  n.abortController === r && (n.abortController = void 0);
                }
              });
            } catch (i) {
              if (!Ia(i) && !(i instanceof Wo && i.code === ps.Canceled)) throw i;
            } finally {
              if ((n.refreshQueued || n.queuedRichStatusPrKeys.size > 0) && n.subscriberCount > 0 && !n.flight.isInFlight) {
                const i = n.refreshQueued;
                n.refreshQueued = !1, this.runRefresh(e, i);
              }
            }
          }
        }
        onDidChangeFocus(e) {
          if (!e) return;
          const t = Date.now(),
            n = this.options.getMinSafetyRefreshIntervalMs();
          for (const [i, r] of this.entries) r.subscriberCount === 0 || cKh(r.lastFocusRichStatusRefreshAtMs, t, n) || (r.lastFocusRichStatusRefreshAtMs = t, this.refreshRichStatus(i, r.lastOkRows.map(s => s.prUrl).filter(s => !Por(this.options.getPrLifecycle(s)))));
        }
        onMetadataApplication(e) {
          const t = Sw(e.prUrl);
          if (!t) return;
          const n = [...this.entries].filter(([, i]) => i.subscriberCount > 0 && i.lastOkRows.some(r => Sw(r.prUrl) === t)).map(([i]) => i);
          if (!(n.length === 0 || !this.stampMetadata(e.prUrl, e.metadata))) for (const i of n) this.metadataNotificationBatcher.schedule(i);
        }
        stampMetadataBatch(e, t) {
          let n = !1;
          for (let i = 0; i < e.length; i++) {
            const r = t[i];
            r && (n = this.stampMetadata(e[i], r) || n);
          }
          return n;
        }
        stampMetadata(e, t) {
          const n = Sw(e),
            i = nFo(e, t, void 0);
          if (!n || !i) return !1;
          const r = Date.parse(t.updatedAt),
            s = Number.isFinite(r) ? r : void 0,
            o = this.richStatusOverlayByPrKey.get(n);
          if (o?.updatedAtMs !== void 0 && (s === void 0 || s < o.updatedAtMs)) return !1;
          const a = {
            title: i.title,
            reviewDecision: i.reviewDecision,
            ciStatus: i.ciStatus,
            mergeableState: i.mergeableState,
            recencyAtMs: i.recencyAtMs,
            createdAt: i.createdAt,
            headRefName: t.headRefName || void 0
          };
          return this.richStatusOverlayByPrKey.set(n, {
            richStatus: a,
            updatedAtMs: s
          }), o === void 0 || !i3o(o.richStatus, a);
        }
        mergeRichStatusOverlay(e) {
          return e.map(t => {
            const n = this.richStatusOverlayByPrKey.get(Sw(t.prUrl));
            if (!n) return t;
            const i = t.branchName || n.richStatus.headRefName || "";
            return i === t.branchName && i3o(t.richStatus, n.richStatus) ? t : {
              ...t,
              branchName: i,
              richStatus: n.richStatus
            };
          });
        }
        applyRichStatusOverlay(e) {
          const t = this.mergeRichStatusOverlay(e.lastOkRows);
          lKh(e.lastOkRows, t) || (e.lastOkRows = t, e.snapshot.kind === "ok" && (e.snapshot = {
            kind: "ok",
            rows: t
          }, e.fireDidChange()));
        }
        getOrCreateEntry(e) {
          const t = this.entries.get(e);
          if (t) return t;
          const n = new hKh();
          return this.entries.set(e, n), this.prune(), n;
        }
        prune() {
          const e = [...this.entries].filter(([, n]) => n.subscriberCount === 0).sort(([, n], [, i]) => n.lastAccessedAtMs - i.lastAccessedAtMs);
          for (; this.entries.size > uKh && e.length > 0;) {
            const n = e.shift();
            n && this.entries.deleteAndDispose(n[0]);
          }
          const t = new Set();
          for (const [, n] of this.entries) for (const i of n.lastOkRows) t.add(Sw(i.prUrl));
          for (const n of this.richStatusOverlayByPrKey.keys()) t.has(n) || this.richStatusOverlayByPrKey.delete(n);
        }
      };
    }
  }),
  mKh = {};
rc(mKh, {
  CLOUD_AWAITING_TURN_START_GATE: () => F3o,
  CloudAgentRepositoryService: () => VTt,
  ICloudAgentRepositoryService: () => kz,
  MAX_RETIRED_LOADABLE_CLOUD_SUBAGENTS: () => Mar,
  OPTIMISTIC_ABORT_TRANSITION_EXPIRY_MS: () => P3o,
  OPTIMISTIC_SUBMIT_TRANSITION_EXPIRY_MS: () => hUn,
  SERVER_PINNED_BC_IDS_STORAGE_KEY: () => uUn,
  STEER_AFTER_INTERACTION_RESUME_MAX_WAIT_MS: () => M3o,
  applyCloudProjectIdentityToHandle: () => c3o,
  applyCloudReadCursorToHandle: () => rUn,
  buildInitialCloudConversationAction: () => iKt,
  buildLocalToCloudGitTransferFailureMessage: () => lDo,
  buildNoRepoEnvironmentStartingPoint: () => AKh,
  cloudAgentApprovalKindFromProto: () => vKh,
  cloudAgentApprovalStateFromProto: () => s3o,
  cloudAgentPendingApprovalFromProto: () => r3o,
  commitSubmittedCustomModeState: () => Iar,
  isResubmitSkippedForFence: () => m3o,
  resolveCloudAgentCreateBcId: () => gKh,
  resolveCloudAgentCreationSource: () => o3o,
  resolveLocalToCloudStart: () => cDo,
  shouldKeepPendingCloudResubmitForSnapshot: () => EKh,
  validateCloudAgentFollowupStatus: () => sUn,
  validateCloudAgentMessageText: () => EYt,
  validateCloudAgentStartRepoUrl: () => xKh
});
function _8_(e) {
  return e.source === Rc.MAIN_BOT;
}
function b8_(e) {
  return e === "retryable-transport" || e === "retryable-fresh-not-found";
}
function y8_(e, t) {
  const n = t.filter(s => !Im(s));
  let i = 0;
  const r = [];
  for (const s of e) Im(s) ? r.push(s) : i < n.length && r.push(n[i++]);
  return r.push(...n.slice(i)), r;
}
function gKh(e, t = zn) {
  const n = e?.trim();
  return n !== void 0 && n.length > 0 ? n.startsWith("bc-") ? n : `bc-${n}` : `bc-${t()}`;
}
function prt(e) {
  return e === "" ? void 0 : e;
}
function fKh(e) {
  return e > 0 ? e : void 0;
}
function r3o(e, t) {
  const n = e.pullRequest;
  return {
    approvalId: e.approvalId,
    agentId: t,
    kind: vKh(e.kind),
    headline: e.headline,
    operation: e.operation,
    target: e.target,
    expiresAtMs: e.expiresAtMs > 0n ? Number(e.expiresAtMs) : void 0,
    pullRequest: n === void 0 ? void 0 : {
      repository: prt(n.repository),
      number: fKh(n.number),
      title: prt(n.title),
      summary: prt(n.summary),
      baseRef: prt(n.baseRef),
      headRef: prt(n.headRef),
      additions: n.changedFiles > 0 || n.fileEntries.length > 0 ? n.additions : void 0,
      deletions: n.changedFiles > 0 || n.fileEntries.length > 0 ? n.deletions : void 0,
      changedFiles: fKh(n.changedFiles),
      files: n.fileEntries.map(i => ({
        path: i.path,
        additions: i.hasStats ? i.additions : void 0,
        deletions: i.hasStats ? i.deletions : void 0
      })),
      url: prt(n.url),
      author: n.author === void 0 || n.author.login === "" && n.author.displayName === "" ? void 0 : {
        login: n.author.login,
        displayName: n.author.displayName || n.author.login,
        avatarUrl: prt(n.author.avatarUrl)
      },
      mergeMethod: prt(n.mergeMethod)
    }
  };
}
function vKh(e) {
  switch (e) {
    case Nqi.ORIGIN_CONTENTS_WRITE:
      return "origin_contents_write";
    case Nqi.MCP_TOOL:
      return "mcp_tool";
    default:
      return "unknown";
  }
}
function _Kh(e, t) {
  return {
    approvalId: t,
    agentId: e,
    kind: "origin_contents_write",
    headline: "",
    operation: "",
    target: "",
    expiresAtMs: void 0,
    pullRequest: void 0
  };
}
function s3o(e) {
  switch (e) {
    case yCt.PENDING:
      return "pending";
    case yCt.APPROVED:
      return "approved";
    case yCt.DENIED:
      return "denied";
    case yCt.EXPIRED:
      return "expired";
    case yCt.CANCELLED:
      return "cancelled";
    default:
      return;
  }
}
function bKh(e, t) {
  return e.status === t.status && e.workflowStatus === t.workflowStatus && e.isUnread === t.isUnread && e.hasPendingInteraction === t.hasPendingInteraction;
}
function S8_(e) {
  const t = Wo.from(e).code;
  return t === ps.InvalidArgument || t === ps.FailedPrecondition;
}
function k8_(e) {
  for (const t of e.conversationHeaders) if (e.conversationMap[t.bubbleId]?.type === kr.HUMAN) return !0;
  return !1;
}
async function w8_(e) {
  const {
      idleTimeoutMs: t,
      ceilingMs: n
    } = e.windows,
    i = Date.now(),
    r = e.networkInitialState.then(() => "ready");
  let s = !1;
  for (;;) {
    const o = $l(t);
    let a;
    try {
      a = await Promise.race([r, o.then(() => "timeout")]);
    } finally {
      o.cancel();
    }
    if (e.isDisposed()) return "disposed";
    if (a === "ready") return s ? "extended_ready" : "ready";
    const c = Date.now(),
      l = e.stream.getLastStreamActivityAtMs?.();
    if ((l === void 0 ? Number.POSITIVE_INFINITY : Math.max(0, c - l)) >= t) return "idle_timeout";
    if (c - i >= n) return "ceiling";
    s = !0;
  }
}
function C8_(e, t) {
  const n = e.selectedModels?.[0],
    i = t.selectedModels?.[0],
    r = n?.modelId ?? e.modelName,
    s = i?.modelId ?? t.modelName;
  if (r !== s || e.maxMode === !0 != (t.maxMode === !0)) return !1;
  const o = new Map((i?.parameters ?? []).map(a => [a.id, a.value]));
  return (n?.parameters ?? []).every(a => o.get(a.id) === a.value);
}
function o3o({
  isEnvironmentSetupRun: e
}) {
  return e ? Rc.ENVIRONMENT_SETUP_GLASS : Rc.GLASS;
}
function yKh(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function T8_(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function E8_(e) {
  const t = new Uint8Array(16);
  return crypto.getRandomValues(t), new _8({
    id: t,
    value: new BGi({
      plan: e
    }).toBinary()
  });
}
function a3o({
  startTarget: e,
  environmentRepoUrls: t,
  fallbackRepoUrl: n
}) {
  if (e.kind === "privateWorkspace" || e.kind === "repoLessPool" || e.kind === "noRepoEnvironment") return [];
  const i = e.repoConfig?.repos.length ? e.repoConfig.repos.map(r => r.repoUrl) : t?.length ? t : [n];
  return Z1t(i);
}
function GTt(e, t) {
  return Object.is(e.value, t) ? !1 : (e.set(t), !0);
}
function c3o(e, t) {
  if (t.isProject !== !0) return;
  const n = t.name?.trim();
  e.setData({
    isProject: !0,
    ...(n ? {
      name: n
    } : {}),
    projectAppearance: t.projectAppearance,
    projectConversationModel: "sendMessage"
  });
}
function Sye(e, t, n) {
  if (e !== void 0) if (t) {
    if (n?.checkFeatureGate(F3o, {
      disableExposureLog: !0
    }) !== !0) return;
    e.data.cloudAwaitingTurnStart !== !0 && e.setData("cloudAwaitingTurnStart", !0);
  } else e.data.cloudAwaitingTurnStart !== void 0 && e.setData("cloudAwaitingTurnStart", void 0);
}
function rUn(e, t) {
  const n = t.lastReadAtMs;
  n === void 0 || n <= (e.data.lastReadAtMs ?? -1 / 0) || e.setData("lastReadAtMs", n);
}
function l3o(e, t) {
  return e?.icon === t?.icon && e?.colorId === t?.colorId;
}
function kye(e, t) {
  return GTt(e, t), !1;
}
function CYt(e, t) {
  let n = B3o.get(e);
  if (n === void 0) {
    const i = new Map();
    for (const r of e) i.has(r.bcId) || i.set(r.bcId, r);
    n = i, B3o.set(e, n);
  }
  return n.get(t);
}
function u3o(e, t) {
  return e.source !== void 0 && t.excludedHiddenSources.has(e.source) && !t.explicitlyShownBcIds.has(e.bcId);
}
function SKh(e, t) {
  return !t.loadableSubagents.has(e.bcId) && Q1t(e) && !u3o(e, t);
}
function d3o(e) {
  e?.creationAbortController?.abort();
}
function Tar() {
  return new Z$({
    result: {
      case: "approved",
      value: new Mwt()
    }
  });
}
function h3o(e) {
  return new Z$({
    result: {
      case: "rejected",
      value: new Toe({
        reason: e
      })
    }
  });
}
function kKh(e, t) {
  const n = e.hydrationInProgress;
  return n === t ? void 0 : n;
}
function I8_(e) {
  if (e.awaitingForcedUserMessageId === void 0) return !1;
  const t = e.forceSubmitGateArmedAtMs;
  return t === void 0 || Date.now() - t <= N3o;
}
function Ear(e) {
  if (e.delivery === void 0) return e;
  const {
    delivery: t,
    ...n
  } = e;
  return n;
}
function p3o(e) {
  const t = new Set();
  for (const n of e.fullConversationHeadersOnly ?? []) {
    const i = e.conversationMap?.[n.bubbleId];
    i === void 0 || i.type !== kr.HUMAN || i.isOptimistic === !0 || (t.add(n.bubbleId), n.serverBubbleId !== void 0 && t.add(n.serverBubbleId), i.serverBubbleId !== void 0 && t.add(i.serverBubbleId));
  }
  return t;
}
function wKh(e, t) {
  for (const n of e.fullConversationHeadersOnly ?? []) {
    const i = e.conversationMap?.[n.bubbleId];
    if ((n.bubbleId === t || n.serverBubbleId === t || i?.serverBubbleId === t) && i?.type === kr.HUMAN) return !0;
  }
  return !1;
}
function CKh(e) {
  return e?.pendingCreationQueueState?.isCreating === !0 ? "creation_flush" : "user_send_now";
}
function x8_(e) {
  if (e === void 0) return "plain";
  const t = e.subagentParentId?.trim();
  return e.isProject === !0 && !t ? "coordinator" : t || e.managerAgentId?.trim() ? "child" : "plain";
}
function TYt(e, t = Date.now()) {
  return t - e.armedAtMs <= Xmh;
}
function TKh(e, t = Date.now()) {
  return e.submitBlockReleased !== !0 && TYt(e, t);
}
function m3o({
  fence: e,
  resubmitSkippedOffsetKey: t
}) {
  const n = e?.streamOffsetAtSubmit ?? e?.resubmitSkippedOffsetKeyAtSubmit;
  return e !== void 0 && t !== void 0 && (n === void 0 || MZ(t, n) > 0);
}
function EKh({
  fence: e,
  containsDiscardedBubble: t,
  containsAnchor: n,
  now: i = Date.now()
}) {
  return TYt(e, i) && (t || n);
}
function IKh({
  agentState: e,
  resubmitFromMessageId: t,
  willQueue: n = !1
}) {
  if (e === void 0) return;
  const i = e.pendingResubmit;
  if (i !== void 0) {
    if (TKh(i)) {
      if (t !== void 0 || !n) throw new Error("Another edited message is still being resubmitted. Try again in a moment.");
      return;
    }
    t === void 0 && !TYt(i) && delete e.pendingResubmit;
  }
}
function g3o(e, t) {
  return (e.composers ?? []).filter(n => Im(n.composerId)).map(n => new e2n({
    agentId: n.composerId,
    name: n.name ?? t?.(n.composerId) ?? ""
  }));
}
function f3o(e, t) {
  const n = t?.messageId?.trim();
  if (!(n === void 0 || n.length === 0) && e.checkFeatureGate(kko, {
    disableExposureLog: !0
  })) return n;
}
function xKh(e) {
  const t = dM_(e),
    n = Doe(e);
  if (!t || !n || !F8_(n)) throw new Wo("Invalid repository URL. Select a repository with an owner and name.", ps.InvalidArgument);
  return {
    snapshotName: t,
    fullUrl: n
  };
}