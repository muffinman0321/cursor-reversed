var Q$f,
  R0l,
  P0l,
  Z$f,
  M0l,
  J$f,
  eHf,
  tHf,
  nHf,
  iHf,
  rHf,
  CIt,
  Ffs,
  D0l,
  sHf,
  oHf,
  N0l = L({
    "projectWorkerMembership.js"() {
      "use strict";

      E(), _a(), Gd(), Xn(), Kg(), bi(), qt(), Ve(), ta(), Hu(), pf(), Nss(), Q$f = 1e3, R0l = 20, P0l = 1e4, Z$f = 3e4, M0l = 5 * 6e4, J$f = 2 * P0l, eHf = 1e3, tHf = 2 * M0l, nHf = 30 * 6e4, iHf = 10, rHf = Symbol("membership-only-hydration"), CIt = new Map(), Ffs = {
        resolution: "pending",
        workerIds: [],
        optimisticWorkerIds: [],
        placementByWorkerId: CIt
      }, D0l = new WeakMap(), sHf = class extends at {
        constructor(t) {
          super(), this.managerBcId = t, this.flight = this._register(new hJ()), this.changeEmitter = this._register(new Ze()), this.onDidChange = this.changeEmitter.event, this.reconciler = x0l(), this.membershipSnapshot = Ffs, this.hydrationFingerprintByWorkerId = new Map(), this.subscriberCount = 0, this.refreshQueued = !1, this.failures = 0, this.nextRetryAtMs = 0, this.suspended = !1, this.lastAccessedAtMs = Date.now(), this.lastFetchCompletedAtMs = 0, this.subscribedAtMs = 0, this.stallReportedAtMs = 0;
        }
        fireDidChange() {
          this.changeEmitter.fire();
        }
        dispose() {
          this.abortController?.abort(), super.dispose();
        }
      }, oHf = class extends at {
        constructor(t, e, n) {
          super(), this.listScope = t, this.structuredLogService = e, this.options = n, this.entries = this._register(new ua()), this.dispatchRefreshes = this._register(new ua()), this.requestSemaphore = new cat(4), this.activeAttempts = new Set();
        }
        getSnapshot(t) {
          const e = this.entries.get(t);
          return e ? (e.lastAccessedAtMs = Date.now(), e.membershipSnapshot) : Ffs;
        }
        getManagerIds(t) {
          const e = [];
          for (const [n, i] of this.entries) i.membershipSnapshot.workerIds.includes(t) && e.push(n);
          return e;
        }
        subscribe(t, e) {
          const n = this.getOrCreateEntry(t),
            i = n.subscriberCount++ === 0,
            r = n.onDidChange(e);
          return i && (n.subscribedAtMs = Date.now(), n.stallReportedAtMs = 0, this.refresh(t, "initial")), On(() => {
            r.dispose(), n.subscriberCount = Math.max(0, n.subscriberCount - 1), n.lastAccessedAtMs = Date.now(), n.subscriberCount === 0 && (n.subscribedAtMs = 0, n.abortController?.abort(), n.abortController = void 0, n.flight.invalidate(), n.refreshQueued = !1, this.prune());
          });
        }
        refreshSubscribed(t) {
          t === "poll" && this.reportStalledSubscriptions();
          for (const [e, n] of this.entries) n.subscriberCount > 0 && this.refresh(e, t);
        }
        requestDispatchRefresh(t) {
          const e = this.entries.get(t);
          e === void 0 || e.subscriberCount === 0 || this.dispatchRefreshes.has(t) || this.dispatchRefreshes.set(t, $l(() => {
            this.dispatchRefreshes.deleteAndDispose(t), (this.entries.get(t)?.subscriberCount ?? 0) > 0 && this.refresh(t, "dispatch");
          }, eHf));
        }
        reconnect() {
          for (const t of this.entries.values()) t.abortController?.abort(), t.flight.invalidate();
          this.refreshSubscribed("reconnect");
        }
        recordAdd(t, e) {
          const n = this.getOrCreateEntry(t);
          n.suspended = !1, n.nextRetryAtMs = 0, n.reconciler = Yg0(n.reconciler, e), this.publishSnapshot(n);
        }
        settleAdd(t, e, n, i) {
          const r = this.entries.get(t);
          r && (r.reconciler = Xg0(r.reconciler, e, n), this.publishSnapshot(r), n === "succeeded" && r.subscriberCount > 0 && this.refresh(t, i));
        }
        recordRemove(t, e) {
          const n = this.entries.get(t);
          n && (n.reconciler = Qg0(n.reconciler, e), this.publishSnapshot(n));
        }
        settleRemove(t, e, n) {
          const i = this.entries.get(t);
          i && (i.reconciler = Zg0(i.reconciler, e, n), this.publishSnapshot(i), n === "succeeded" && i.subscriberCount > 0 && this.refresh(t, "unparent"));
        }
        reset(t) {
          const e = [...this.entries.values()].filter(i => i.subscriberCount > 0);
          e.length > 0 && (this.structuredLogService.warn("background_composer", "Project worker membership reset", {
            reason: t,
            subscribedCount: e.length,
            resolvedCount: e.filter(i => i.membershipSnapshot.resolution === "resolved").length
          }), this.options.incrementMetric?.({
            stat: "glass.project_worker_membership.reset",
            tags: {
              reason: t
            }
          })), this.options.clearWorkerStatusSeeds(), this.dispatchRefreshes.clearAndDisposeAll();
          const n = Date.now();
          for (const i of this.entries.values()) i.abortController?.abort(), i.abortController = void 0, i.flight.invalidate(), i.refreshQueued = !1, i.failures = 0, i.nextRetryAtMs = 0, i.suspended = !1, i.lastFetchCompletedAtMs = 0, i.subscribedAtMs = i.subscriberCount > 0 ? n : 0, i.lastOutcome = void 0, i.lastErrorCode = void 0, i.stallReportedAtMs = 0, i.reconciler = x0l(), i.hydrationFingerprintByWorkerId.clear(), this.publishSnapshot(i);
        }
        isAuthoritativeMember(t, e) {
          const n = this.entries.get(t);
          if (!n || n.reconciler.latestSnapshotComplete === void 0) return;
          const i = ev0(n.reconciler).has(e);
          if (!(!n.reconciler.latestSnapshotComplete && !i)) return i;
        }
        async refresh(t, e) {
          const n = this.getOrCreateEntry(t);
          if (!(n.suspended || Date.now() < n.nextRetryAtMs) && !(e === "poll" && n.lastFetchCompletedAtMs !== 0 && Date.now() - n.lastFetchCompletedAtMs < this.options.getMinPollIntervalMs())) {
            if (n.flight.isInFlight) {
              e !== "poll" && (n.refreshQueued = !0);
              return;
            }
            try {
              await n.flight.run(async i => {
                const r = xi(),
                  s = this.listScope.captureScope(),
                  o = n.reconciler.latestObservationSequence,
                  a = new AbortController();
                n.abortController?.abort(), n.abortController = a;
                const l = {
                  queuedAtMs: Date.now(),
                  permitAcquiredAtMs: void 0
                };
                n.currentAttempt = l, this.activeAttempts.add(l);
                try {
                  const c = await this.requestSemaphore.withSemaphore(() => (l.permitAcquiredAtMs = Date.now(), this.options.fetchWorkers(t, AbortSignal.any([a.signal, AbortSignal.timeout(J$f)]), r)));
                  if (i.throwIfStale(), !this.listScope.isCurrentScope(s)) throw new Mc();
                  const u = n.reconciler.latestSnapshotComplete;
                  n.reconciler = Jg0(n.reconciler, o, c);
                  const d = new Map();
                  for (const h of c) {
                    const p = h.workerBcId.trim();
                    p && (d.set(p, h.status), h.status !== Io.UNSPECIFIED && this.options.setWorkerStatusSeed(t, p, h.status));
                  }
                  n.failures = 0, n.nextRetryAtMs = 0, n.lastFetchCompletedAtMs = Date.now(), n.lastOutcome = "succeeded", n.lastErrorCode = void 0, n.stallReportedAtMs = 0, this.publishSnapshot(n, u !== n.reconciler.latestSnapshotComplete), this.reconcileWorkerHydrations(n, d), n.reconciler.latestSnapshotComplete === !1 && this.structuredLogService.warn("background_composer", "Project worker membership snapshot reached the server cap", {
                    requestId: r,
                    managerBcId: t
                  });
                } catch (c) {
                  if (!i.isCurrent() || !this.listScope.isCurrentScope(s)) {
                    n.currentAttempt === l && (n.lastOutcome = "discarded");
                    return;
                  }
                  if (Ra(c) || c instanceof Ts && c.code === tr.Canceled) {
                    n.lastOutcome = "canceled";
                    return;
                  }
                  n.failures++;
                  const u = Tat(c) && !(c instanceof Ts && c.code === tr.NotFound),
                    d = c instanceof Ts ? tr[c.code] : c instanceof Error ? c.name : "unknown";
                  if (n.lastOutcome = u ? "suspended" : "failed", n.lastErrorCode = d, u) {
                    const p = n.membershipSnapshot.workerIds.length;
                    n.reconciler = x0l(), n.suspended = !0, this.publishSnapshot(n), this.structuredLogService.error("background_composer", "Project worker membership suspended after a permanent error", c instanceof Error ? c : void 0, {
                      requestId: r,
                      managerBcId: t,
                      reason: e,
                      code: d,
                      clearedWorkerCount: p
                    }), this.options.incrementMetric?.({
                      stat: "glass.project_worker_membership.suspended",
                      tags: {
                        code: d
                      }
                    });
                  }
                  const h = zTt(c) ? prl({
                    error: c,
                    normalIntervalMs: Z$f
                  }) : g$e(n.failures - 1, P0l, M0l);
                  n.nextRetryAtMs = Date.now() + h, this.structuredLogService.warn("background_composer", "Failed to refresh Project worker membership", {
                    requestId: r,
                    managerBcId: t,
                    reason: e,
                    backoffMs: h,
                    error: c instanceof Error ? c : void 0
                  });
                } finally {
                  this.activeAttempts.delete(l), n.currentAttempt === l && (n.currentAttempt = void 0), n.abortController === a && (n.abortController = void 0);
                }
              });
            } catch (i) {
              if (!Ra(i) && !(i instanceof Ts && i.code === tr.Canceled)) throw i;
            } finally {
              n.refreshQueued && n.subscriberCount > 0 && !n.flight.isInFlight && !n.suspended && (n.refreshQueued = !1, this.refresh(t, "manual"));
            }
          }
        }
        reportStalledSubscriptions() {
          const t = Date.now(),
            e = Math.max(tHf, 2 * this.options.getMinPollIntervalMs());
          let n = 0,
            i = !1;
          const r = [];
          for (const [c, u] of this.entries) {
            if (u.subscriberCount === 0) continue;
            n++;
            const d = t - Math.max(u.lastFetchCompletedAtMs, u.subscribedAtMs);
            d < e || (r.push({
              managerBcId: c,
              entry: u,
              stalledForMs: d,
              reason: iv0(u, t)
            }), (u.stallReportedAtMs === 0 || t - u.stallReportedAtMs >= nHf) && (i = !0));
          }
          if (!i) return;
          r.sort((c, u) => u.stalledForMs - c.stalledForMs);
          const s = new Map();
          for (const {
            entry: c,
            reason: u
          } of r) c.stallReportedAtMs = t, s.set(u, (s.get(u) ?? 0) + 1);
          let o = 0,
            a = 0,
            l = 0;
          for (const c of this.activeAttempts) c.permitAcquiredAtMs === void 0 ? a++ : (o++, l = Math.max(l, t - c.permitAcquiredAtMs));
          this.structuredLogService.warn("background_composer", "Project worker membership stalled", {
            subscribedCount: n,
            stalledCount: r.length,
            oldestStalledForMs: r[0].stalledForMs,
            thresholdMs: e,
            suspendedCount: s.get("suspended") ?? 0,
            waitingForPermitCount: s.get("waiting-for-permit") ?? 0,
            inFlightCount: s.get("in-flight") ?? 0,
            backoffCount: s.get("backoff") ?? 0,
            notRefreshingCount: s.get("not-refreshing") ?? 0,
            permitsHeld: o,
            requestsWaitingForPermit: a,
            oldestPermitHeldMs: l,
            stalledProjects: JSON.stringify(r.slice(0, iHf).map(({
              managerBcId: c,
              entry: u,
              stalledForMs: d,
              reason: h
            }) => ({
              managerBcId: c,
              reason: h,
              stalledForMs: d,
              resolution: u.membershipSnapshot.resolution,
              workerCount: u.membershipSnapshot.workerIds.length,
              attemptAgeMs: u.currentAttempt === void 0 ? void 0 : t - u.currentAttempt.queuedAtMs,
              failures: u.failures,
              lastOutcome: u.lastOutcome,
              lastErrorCode: u.lastErrorCode
            })))
          });
          for (const [c, u] of s) this.options.incrementMetric?.({
            stat: "glass.project_worker_membership.stalled",
            value: u,
            tags: {
              reason: c
            }
          });
        }
        reconcileWorkerHydrations(t, e) {
          for (const n of t.membershipSnapshot.workerIds) {
            const i = t.hydrationFingerprintByWorkerId.get(n),
              r = e.get(n),
              s = this.options.isWorkerHydrated?.(n) ?? !0;
            if (r === void 0) {
              (i === void 0 || !s) && (t.hydrationFingerprintByWorkerId.set(n, rHf), this.options.hydrateWorker(n));
              continue;
            }
            (i === void 0 || i !== r || !s) && (t.hydrationFingerprintByWorkerId.set(n, r), this.options.hydrateWorker(n));
          }
        }
        publishSnapshot(t, e = !1) {
          const n = t.reconciler.latestSnapshotComplete === void 0 ? "pending" : "resolved",
            i = Y$f(t.reconciler),
            r = [...t.reconciler.additionsByWorkerId.keys()],
            s = t.reconciler.serverPlacementByWorkerId,
            o = t.membershipSnapshot;
          if (o.resolution === n && Ofs(o.workerIds, i) && Ofs(o.optimisticWorkerIds, r) && X$f(o.placementByWorkerId ?? CIt, s)) {
            e && (t.fireDidChange(), this.options.onMembershipChanged({
              managerBcId: t.managerBcId,
              changedWorkerIds: []
            }));
            return;
          }
          const a = new Set(i);
          for (const c of t.hydrationFingerprintByWorkerId.keys()) a.has(c) || t.hydrationFingerprintByWorkerId.delete(c);
          const l = {
            resolution: n,
            workerIds: i,
            optimisticWorkerIds: r,
            placementByWorkerId: s
          };
          t.membershipSnapshot = l, t.fireDidChange(), this.options.onMembershipChanged({
            managerBcId: t.managerBcId,
            changedWorkerIds: nv0(o, l)
          });
        }
        getOrCreateEntry(t) {
          const e = this.entries.get(t);
          if (e) return e;
          const n = R0l - 1;
          this.prune(n);
          const i = new sHf(t);
          return this.entries.set(t, i), i;
        }
        prune(t = R0l) {
          const e = [...this.entries].filter(([, n]) => !rv0(n)).sort(([, n], [, i]) => n.lastAccessedAtMs - i.lastAccessedAtMs);
          for (; this.entries.size > t && e.length > 0;) {
            const n = e.shift();
            n && this.entries.deleteAndDispose(n[0]);
          }
        }
      };
    }
  });
function sv0(t) {
  const e = [];
  for (const n of t) {
    const i = n.prUrl?.trim();
    i && e.push({
      prUrl: i,
      branchName: n.branchName,
      workerBcId: n.workerBcId?.trim() || void 0,
      repoUrl: rTt(i),
      prStatus: n.prStatus
    });
  }
  return e;
}
function aHf(t, e, n) {
  return t !== void 0 && e - t < n;
}
function lHf(t, e) {
  return t.length === e.length && t.every((n, i) => {
    const r = e[i];
    return r !== void 0 && n.prUrl === r.prUrl && n.branchName === r.branchName && n.workerBcId === r.workerBcId && n.repoUrl === r.repoUrl && n.prStatus === r.prStatus && L0l(n.richStatus, r.richStatus);
  });
}
function L0l(t, e) {
  return t === void 0 || e === void 0 ? t === e : t.title === e.title && t.reviewDecision === e.reviewDecision && t.ciStatus === e.ciStatus && t.mergeableState === e.mergeableState && t.recencyAtMs === e.recencyAtMs && t.createdAt === e.createdAt && t.headRefName === e.headRefName;
}
function ov0(t, e) {
  const n = new Set(t.map(i => i.prUrl));
  return [...new Set(e.map(i => i.prUrl))].filter(i => !n.has(i));
}
var cHf,
  uHf,
  dHf,
  hHf,
  av0 = L({
    "managerPrSource.js"() {
      "use strict";

      E(), Gd(), Kg(), bi(), qt(), Ve(), i7(), nS(), dPi(), xlt(), cHf = 20, uHf = 2e4, dHf = class extends at {
        constructor() {
          super(...arguments), this.flight = this._register(new hJ()), this.changeEmitter = this._register(new Ze()), this.onDidChange = this.changeEmitter.event, this.membershipSubscription = this._register(new ei()), this.snapshot = {
            kind: "failed"
          }, this.lastOkRows = [], this.subscriberCount = 0, this.refreshQueued = !1, this.queuedRichStatusPrKeys = new Set(), this.lastAccessedAtMs = Date.now();
        }
        fireDidChange() {
          this.changeEmitter.fire();
        }
        dispose() {
          this.abortController?.abort(), super.dispose();
        }
      }, hHf = class extends at {
        constructor(t, e) {
          super(), this.structuredLogService = t, this.options = e, this.entries = this._register(new ua()), this.richStatusOverlayByPrKey = new Map(), this.metadataNotificationBatcher = this._register(new BYt(n => n, n => {
            for (const i of n) {
              const r = this.entries.get(i);
              r && r.subscriberCount > 0 && this.applyRichStatusOverlay(r);
            }
          })), this.richStatusRefreshBatcher = this._register(new BYt(n => n, async n => {
            for (const i of n) await this.runRefresh(i, !1);
          })), this._register(this.options.subscribeToMetadataApplications(n => this.onMetadataApplication(n))), this._register(this.options.onDidChangeFocus(n => this.onDidChangeFocus(n)));
        }
        get(t) {
          const e = this.entries.get(t);
          return e ? (e.lastAccessedAtMs = Date.now(), e.snapshot) : {
            kind: "failed"
          };
        }
        hasSubscribers(t) {
          return (this.entries.get(t)?.subscriberCount ?? 0) > 0;
        }
        subscribe(t, e) {
          const n = this.getOrCreateEntry(t),
            i = n.subscriberCount++ === 0,
            r = n.onDidChange(e);
          return i && (n.membershipSubscription.value = this.options.subscribeToMembership(t, () => void this.refresh(t)), this.refresh(t)), On(() => {
            r.dispose(), n.subscriberCount = Math.max(0, n.subscriberCount - 1), n.lastAccessedAtMs = Date.now(), n.subscriberCount === 0 && (n.membershipSubscription.clear(), n.abortController?.abort(), n.abortController = void 0, n.flight.invalidate(), n.refreshQueued = !1, n.queuedRichStatusPrKeys.clear(), this.prune());
          });
        }
        refresh(t) {
          return this.runRefresh(t, !0);
        }
        refreshSubscribedIfStale() {
          const t = Date.now(),
            e = this.options.getMinSafetyRefreshIntervalMs();
          for (const [n, i] of this.entries) i.subscriberCount === 0 || aHf(i.lastRowFetchStartedAtMs, t, e) || this.refresh(n);
        }
        refreshRichStatus(t, e) {
          const n = this.entries.get(t);
          if (!n || n.subscriberCount === 0) return Promise.resolve();
          let i = !1;
          for (const r of e) {
            const s = ap(r);
            s && (n.queuedRichStatusPrKeys.add(s), i = !0);
          }
          return i ? this.richStatusRefreshBatcher.schedule(t) : Promise.resolve();
        }
        async runRefresh(t, e) {
          const n = this.entries.get(t);
          if (!(!n || n.subscriberCount === 0)) {
            if (n.flight.isInFlight) {
              e && (n.refreshQueued = !0);
              return;
            }
            try {
              await n.flight.run(async i => {
                const r = new AbortController();
                n.abortController?.abort(), n.abortController = r;
                try {
                  let s = [],
                    o = [];
                  if (e) {
                    n.lastRowFetchStartedAtMs = Date.now();
                    const u = await this.options.fetchPrs(t, AbortSignal.any([r.signal, AbortSignal.timeout(uHf)]));
                    i.throwIfStale();
                    const d = this.mergeRichStatusOverlay(sv0(u)),
                      h = !lHf(n.lastOkRows, d);
                    s = h ? ov0(n.lastOkRows, d) : [], o = d.filter(f => !f.branchName).map(f => f.prUrl);
                    const p = n.snapshot.kind === "failed";
                    n.lastOkRows = d, n.snapshot = {
                      kind: "ok",
                      rows: d
                    }, (h || p) && n.fireDidChange();
                  }
                  const a = new Set(n.queuedRichStatusPrKeys);
                  n.queuedRichStatusPrKeys.clear();
                  const l = n.lastOkRows.filter(u => a.has(ap(u.prUrl))).map(u => u.prUrl),
                    c = [...new Set([...s, ...o, ...l])];
                  if (c.length > 0) {
                    let u;
                    try {
                      u = await this.options.seedScmMetadata(c, l.length > 0 ? {
                        skipCache: !0
                      } : void 0);
                    } catch (d) {
                      this.structuredLogService.warn("background_composer", "Failed to seed manager PR metadata", {
                        managerBcId: t,
                        error: d instanceof Error ? d : void 0
                      });
                    }
                    i.throwIfStale(), u !== void 0 && this.stampMetadataBatch(c, u) && this.applyRichStatusOverlay(n);
                  }
                } catch (s) {
                  if (!i.isCurrent() || r.signal.aborted || Ra(s) || s instanceof Ts && s.code === tr.Canceled) return;
                  n.snapshot.kind !== "failed" && (n.snapshot = {
                    kind: "failed"
                  }, n.fireDidChange()), this.structuredLogService.warn("background_composer", "Failed to refresh manager PRs", {
                    managerBcId: t,
                    error: s instanceof Error ? s : void 0
                  });
                } finally {
                  n.abortController === r && (n.abortController = void 0);
                }
              });
            } catch (i) {
              if (!Ra(i) && !(i instanceof Ts && i.code === tr.Canceled)) throw i;
            } finally {
              if ((n.refreshQueued || n.queuedRichStatusPrKeys.size > 0) && n.subscriberCount > 0 && !n.flight.isInFlight) {
                const i = n.refreshQueued;
                n.refreshQueued = !1, this.runRefresh(t, i);
              }
            }
          }
        }
        onDidChangeFocus(t) {
          if (!t) return;
          const e = Date.now(),
            n = this.options.getMinSafetyRefreshIntervalMs();
          for (const [i, r] of this.entries) r.subscriberCount === 0 || aHf(r.lastFocusRichStatusRefreshAtMs, e, n) || (r.lastFocusRichStatusRefreshAtMs = e, this.refreshRichStatus(i, r.lastOkRows.map(s => s.prUrl).filter(s => !Lms(this.options.getPrLifecycle(s)))));
        }
        onMetadataApplication(t) {
          const e = ap(t.prUrl);
          if (!e) return;
          const n = [...this.entries].filter(([, i]) => i.subscriberCount > 0 && i.lastOkRows.some(r => ap(r.prUrl) === e)).map(([i]) => i);
          if (!(n.length === 0 || !this.stampMetadata(t.prUrl, t.metadata))) for (const i of n) this.metadataNotificationBatcher.schedule(i);
        }
        stampMetadataBatch(t, e) {
          let n = !1;
          for (let i = 0; i < t.length; i++) {
            const r = e[i];
            r && (n = this.stampMetadata(t[i], r) || n);
          }
          return n;
        }
        stampMetadata(t, e) {
          const n = ap(t),
            i = Ums(t, e, void 0);
          if (!n || !i) return !1;
          const r = Date.parse(e.updatedAt),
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
            headRefName: e.headRefName || void 0
          };
          return this.richStatusOverlayByPrKey.set(n, {
            richStatus: a,
            updatedAtMs: s
          }), o === void 0 || !L0l(o.richStatus, a);
        }
        mergeRichStatusOverlay(t) {
          return t.map(e => {
            const n = this.richStatusOverlayByPrKey.get(ap(e.prUrl));
            if (!n) return e;
            const i = e.branchName || n.richStatus.headRefName || "";
            return i === e.branchName && L0l(e.richStatus, n.richStatus) ? e : {
              ...e,
              branchName: i,
              richStatus: n.richStatus
            };
          });
        }
        applyRichStatusOverlay(t) {
          const e = this.mergeRichStatusOverlay(t.lastOkRows);
          lHf(t.lastOkRows, e) || (t.lastOkRows = e, t.snapshot.kind === "ok" && (t.snapshot = {
            kind: "ok",
            rows: e
          }, t.fireDidChange()));
        }
        getOrCreateEntry(t) {
          const e = this.entries.get(t);
          if (e) return e;
          const n = new dHf();
          return this.entries.set(t, n), this.prune(), n;
        }
        prune() {
          const t = [...this.entries].filter(([, n]) => n.subscriberCount === 0).sort(([, n], [, i]) => n.lastAccessedAtMs - i.lastAccessedAtMs);
          for (; this.entries.size > cHf && t.length > 0;) {
            const n = t.shift();
            n && this.entries.deleteAndDispose(n[0]);
          }
          const e = new Set();
          for (const [, n] of this.entries) for (const i of n.lastOkRows) e.add(ap(i.prUrl));
          for (const n of this.richStatusOverlayByPrKey.keys()) e.has(n) || this.richStatusOverlayByPrKey.delete(n);
        }
      };
    }
  }),
  pHf = {};
fa(pHf, {
  CLOUD_AWAITING_TURN_START_GATE: () => fwl,
  CloudAgentRepositoryService: () => $Yt,
  ICloudAgentRepositoryService: () => BC,
  MAX_RETIRED_LOADABLE_CLOUD_SUBAGENTS: () => Gfs,
  OPTIMISTIC_ABORT_TRANSITION_EXPIRY_MS: () => dwl,
  OPTIMISTIC_SUBMIT_TRANSITION_EXPIRY_MS: () => kPi,
  SERVER_PINNED_BC_IDS_STORAGE_KEY: () => yPi,
  STEER_AFTER_INTERACTION_RESUME_MAX_WAIT_MS: () => cwl,
  applyCloudProjectIdentityToHandle: () => j0l,
  applyCloudReadCursorToHandle: () => mPi,
  buildInitialCloudConversationAction: () => n2n,
  buildLocalToCloudGitTransferFailureMessage: () => uvl,
  buildNoRepoEnvironmentStartingPoint: () => xHf,
  cloudAgentApprovalKindFromProto: () => gHf,
  cloudAgentApprovalStateFromProto: () => F0l,
  cloudAgentPendingApprovalFromProto: () => O0l,
  commitSubmittedCustomModeState: () => jfs,
  isResubmitSkippedForFence: () => z0l,
  resolveCloudAgentCreateBcId: () => mHf,
  resolveCloudAgentCreationSource: () => B0l,
  resolveLocalToCloudStart: () => cvl,
  shouldKeepPendingCloudResubmitForSnapshot: () => THf,
  validateCloudAgentFollowupStatus: () => fPi,
  validateCloudAgentMessageText: () => xPn,
  validateCloudAgentStartRepoUrl: () => IHf
});
function lv0(t) {
  return t.source === Ll.MAIN_BOT;
}
function cv0(t) {
  return t === "retryable-transport" || t === "retryable-fresh-not-found";
}
function uv0(t, e) {
  const n = e.filter(s => !wc(s));
  let i = 0;
  const r = [];
  for (const s of t) wc(s) ? r.push(s) : i < n.length && r.push(n[i++]);
  return r.push(...n.slice(i)), r;
}
function mHf(t, e = xi) {
  const n = t?.trim();
  return n !== void 0 && n.length > 0 ? n.startsWith("bc-") ? n : `bc-${n}` : `bc-${e()}`;
}
function TIt(t) {
  return t === "" ? void 0 : t;
}
function fHf(t) {
  return t > 0 ? t : void 0;
}
function O0l(t, e) {
  const n = t.pullRequest;
  return {
    approvalId: t.approvalId,
    agentId: e,
    kind: gHf(t.kind),
    headline: t.headline,
    operation: t.operation,
    target: t.target,
    expiresAtMs: t.expiresAtMs > 0n ? Number(t.expiresAtMs) : void 0,
    pullRequest: n === void 0 ? void 0 : {
      repository: TIt(n.repository),
      number: fHf(n.number),
      title: TIt(n.title),
      summary: TIt(n.summary),
      baseRef: TIt(n.baseRef),
      headRef: TIt(n.headRef),
      additions: n.changedFiles > 0 || n.fileEntries.length > 0 ? n.additions : void 0,
      deletions: n.changedFiles > 0 || n.fileEntries.length > 0 ? n.deletions : void 0,
      changedFiles: fHf(n.changedFiles),
      files: n.fileEntries.map(i => ({
        path: i.path,
        additions: i.hasStats ? i.additions : void 0,
        deletions: i.hasStats ? i.deletions : void 0
      })),
      url: TIt(n.url),
      author: n.author === void 0 || n.author.login === "" && n.author.displayName === "" ? void 0 : {
        login: n.author.login,
        displayName: n.author.displayName || n.author.login,
        avatarUrl: TIt(n.author.avatarUrl)
      },
      mergeMethod: TIt(n.mergeMethod)
    }
  };
}
function gHf(t) {
  switch (t) {
    case UJr.ORIGIN_CONTENTS_WRITE:
      return "origin_contents_write";
    case UJr.MCP_TOOL:
      return "mcp_tool";
    default:
      return "unknown";
  }
}
function vHf(t, e) {
  return {
    approvalId: e,
    agentId: t,
    kind: "origin_contents_write",
    headline: "",
    operation: "",
    target: "",
    expiresAtMs: void 0,
    pullRequest: void 0
  };
}
function F0l(t) {
  switch (t) {
    case ezt.PENDING:
      return "pending";
    case ezt.APPROVED:
      return "approved";
    case ezt.DENIED:
      return "denied";
    case ezt.EXPIRED:
      return "expired";
    case ezt.CANCELLED:
      return "cancelled";
    default:
      return;
  }
}
function _Hf(t, e) {
  return t.status === e.status && t.workflowStatus === e.workflowStatus && t.isUnread === e.isUnread && t.hasPendingInteraction === e.hasPendingInteraction;
}
function dv0(t) {
  const e = Ts.from(t).code;
  return e === tr.InvalidArgument || e === tr.FailedPrecondition;
}
function hv0(t) {
  for (const e of t.conversationHeaders) if (t.conversationMap[e.bubbleId]?.type === qr.HUMAN) return !0;
  return !1;
}
async function pv0(t) {
  const {
      idleTimeoutMs: e,
      ceilingMs: n
    } = t.windows,
    i = Date.now(),
    r = t.networkInitialState.then(() => "ready");
  let s = !1;
  for (;;) {
    const o = pd(e);
    let a;
    try {
      a = await Promise.race([r, o.then(() => "timeout")]);
    } finally {
      o.cancel();
    }
    if (t.isDisposed()) return "disposed";
    if (a === "ready") return s ? "extended_ready" : "ready";
    const l = Date.now(),
      c = t.stream.getLastStreamActivityAtMs?.();
    if ((c === void 0 ? Number.POSITIVE_INFINITY : Math.max(0, l - c)) >= e) return "idle_timeout";
    if (l - i >= n) return "ceiling";
    s = !0;
  }
}
function mv0(t, e) {
  const n = t.selectedModels?.[0],
    i = e.selectedModels?.[0],
    r = n?.modelId ?? t.modelName,
    s = i?.modelId ?? e.modelName;
  if (r !== s || t.maxMode === !0 != (e.maxMode === !0)) return !1;
  const o = new Map((i?.parameters ?? []).map(a => [a.id, a.value]));
  return (n?.parameters ?? []).every(a => o.get(a.id) === a.value);
}
function B0l({
  isEnvironmentSetupRun: t
}) {
  return t ? Ll.ENVIRONMENT_SETUP_GLASS : Ll.GLASS;
}
function bHf(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function fv0(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function gv0(t) {
  const e = new Uint8Array(16);
  return crypto.getRandomValues(e), new rV({
    id: e,
    value: new $Tr({
      plan: t
    }).toBinary()
  });
}
function U0l({
  startTarget: t,
  environmentRepoUrls: e,
  fallbackRepoUrl: n
}) {
  if (t.kind === "privateWorkspace" || t.kind === "repoLessPool" || t.kind === "noRepoEnvironment") return [];
  const i = t.repoConfig?.repos.length ? t.repoConfig.repos.map(r => r.repoUrl) : e?.length ? e : [n];
  return UKt(i);
}
function UYt(t, e) {
  return Object.is(t.value, e) ? !1 : (t.set(e), !0);
}
function j0l(t, e) {
  if (e.isProject !== !0) return;
  const n = e.name?.trim();
  t.setData({
    isProject: !0,
    ...(n ? {
      name: n
    } : {}),
    projectAppearance: e.projectAppearance,
    projectConversationModel: "sendMessage"
  });
}
function bMe(t, e, n) {
  if (t !== void 0) if (e) {
    if (n?.checkFeatureGate(fwl, {
      disableExposureLog: !0
    }) !== !0) return;
    t.data.cloudAwaitingTurnStart !== !0 && t.setData("cloudAwaitingTurnStart", !0);
  } else t.data.cloudAwaitingTurnStart !== void 0 && t.setData("cloudAwaitingTurnStart", void 0);
}
function mPi(t, e) {
  const n = e.lastReadAtMs;
  n === void 0 || n <= (t.data.lastReadAtMs ?? -1 / 0) || t.setData("lastReadAtMs", n);
}
function $0l(t, e) {
  return t?.icon === e?.icon && t?.colorId === e?.colorId;
}
function yMe(t, e) {
  return UYt(t, e), !1;
}
function EPn(t, e) {
  let n = gwl.get(t);
  if (n === void 0) {
    const i = new Map();
    for (const r of t) i.has(r.bcId) || i.set(r.bcId, r);
    n = i, gwl.set(t, n);
  }
  return n.get(e);
}
function H0l(t, e) {
  return t.source !== void 0 && e.excludedHiddenSources.has(t.source) && !e.explicitlyShownBcIds.has(t.bcId);
}
function yHf(t, e) {
  return !e.loadableSubagents.has(t.bcId) && jKt(t) && !H0l(t, e);
}
function W0l(t) {
  t?.creationAbortController?.abort();
}
function Bfs() {
  return new CY({
    result: {
      case: "approved",
      value: new BBt()
    }
  });
}
function G0l(t) {
  return new CY({
    result: {
      case: "rejected",
      value: new wve({
        reason: t
      })
    }
  });
}
function SHf(t, e) {
  const n = t.hydrationInProgress;
  return n === e ? void 0 : n;
}
function vv0(t) {
  if (t.awaitingForcedUserMessageId === void 0) return !1;
  const e = t.forceSubmitGateArmedAtMs;
  return e === void 0 || Date.now() - e <= pwl;
}
function Ufs(t) {
  if (t.delivery === void 0) return t;
  const {
    delivery: e,
    ...n
  } = t;
  return n;
}
function q0l(t) {
  const e = new Set();
  for (const n of t.fullConversationHeadersOnly ?? []) {
    const i = t.conversationMap?.[n.bubbleId];
    i === void 0 || i.type !== qr.HUMAN || i.isOptimistic === !0 || (e.add(n.bubbleId), n.serverBubbleId !== void 0 && e.add(n.serverBubbleId), i.serverBubbleId !== void 0 && e.add(i.serverBubbleId));
  }
  return e;
}
function kHf(t, e) {
  for (const n of t.fullConversationHeadersOnly ?? []) {
    const i = t.conversationMap?.[n.bubbleId];
    if ((n.bubbleId === e || n.serverBubbleId === e || i?.serverBubbleId === e) && i?.type === qr.HUMAN) return !0;
  }
  return !1;
}
function wHf(t) {
  return t?.pendingCreationQueueState?.isCreating === !0 ? "creation_flush" : "user_send_now";
}
function _v0(t) {
  if (t === void 0) return "plain";
  const e = t.subagentParentId?.trim();
  return t.isProject === !0 && !e ? "coordinator" : e || t.managerAgentId?.trim() ? "child" : "plain";
}
function IPn(t, e = Date.now()) {
  return e - t.armedAtMs <= Zaf;
}
function CHf(t, e = Date.now()) {
  return t.submitBlockReleased !== !0 && IPn(t, e);
}
function z0l({
  fence: t,
  resubmitSkippedOffsetKey: e
}) {
  const n = t?.streamOffsetAtSubmit ?? t?.resubmitSkippedOffsetKeyAtSubmit;
  return t !== void 0 && e !== void 0 && (n === void 0 || ole(e, n) > 0);
}
function THf({
  fence: t,
  containsDiscardedBubble: e,
  containsAnchor: n,
  now: i = Date.now()
}) {
  return IPn(t, i) && (e || n);
}
function EHf({
  agentState: t,
  resubmitFromMessageId: e,
  willQueue: n = !1
}) {
  if (t === void 0) return;
  const i = t.pendingResubmit;
  if (i !== void 0) {
    if (CHf(i)) {
      if (e !== void 0 || !n) throw new Error("Another edited message is still being resubmitted. Try again in a moment.");
      return;
    }
    e === void 0 && !IPn(i) && delete t.pendingResubmit;
  }
}
function V0l(t, e) {
  return (t.composers ?? []).filter(n => wc(n.composerId)).map(n => new Ysi({
    agentId: n.composerId,
    name: n.name ?? e?.(n.composerId) ?? ""
  }));
}
function K0l(t, e) {
  const n = e?.messageId?.trim();
  if (!(n === void 0 || n.length === 0) && t.checkFeatureGate(Lss, {
    disableExposureLog: !0
  })) return n;
}
function IHf(t) {
  const e = Ln0(t),
    n = EO(t);
  if (!e || !n || !Iv0(n)) throw new Ts("Invalid repository URL. Select a repository with an owner and name.", tr.InvalidArgument);
  return {
    snapshotName: e,
    fullUrl: n
  };
}