var Rzh,
  Sar,
  H8,
  qFo,
  Mzh,
  zFo = W({
    "cloudEnvironmentLogService.js"() {
      "use strict";

      I(), we(), gn(), Mn(), nt(), pU_(), _U_(), Tzh(), eh(), Bv(), jr(), L1(), GU_(), Rzh = 300 * 1e3, Sar = Zu("cloudEnvironmentLogService"), H8 = class extends Ee {
        constructor(e, t) {
          super(), this._aiService = e, this._environmentService = t, this._records = new Map(), this._references = new Mzh(n => this._ensureRecord(n), n => this._ensureAttached(n), (n, i) => this._releaseRecord(n, i));
        }
        getState(e) {
          const t = this._references.acquire(e);
          let n = !1;
          return {
            get value() {
              return t.object.reactive.value;
            },
            onChange(i) {
              return t.object.reactive.onChange(i);
            },
            dispose: () => {
              n || (n = !0, t.dispose());
            }
          };
        }
        getStartupLoadingState(e) {
          const t = this._references.acquire(e),
            n = new yzt([t.object.reactive], r => r.startupLoadingState);
          let i = !1;
          return {
            get value() {
              return n.value;
            },
            onChange(r) {
              return n.onChange(r);
            },
            dispose: () => {
              i || (i = !0, Mk(n, t));
            }
          };
        }
        peekState(e) {
          return this._records.get(e)?.reactive.value;
        }
        peekWaterfallState(e) {
          return this._records.get(e)?.reactive.value.waterfallState;
        }
        peekWaterfallDebugLog(e) {
          return this._records.get(e)?.waterfallDebugLog ?? [];
        }
        listActiveBcIds() {
          return [...this._records.keys()];
        }
        injectSimulatedWaterfall(e, t) {
          const n = this._ensureRecord(e),
            i = vU_(t);
          this._clearSimulationTimers(n);
          const r = n.reactive.value.waterfallState;
          n.reactive.set({
            ...n.reactive.value,
            waterfallState: lzh(),
            isSimulatingWaterfall: !0
          });
          const s = new Map();
          for (const c of i) {
            const l = s.get(c.atMs);
            l ? l.push(c) : s.set(c.atMs, [c]);
          }
          let o = 0;
          for (const [c, l] of s) {
            o = Math.max(o, c);
            const u = setTimeout(() => {
              if (n.simulationTimers.delete(u), this._records.get(e) !== n) return;
              const h = n.reactive.value;
              let p = h.waterfallState;
              for (const g of l) p = uzh(p, g.update);
              n.reactive.set({
                ...h,
                waterfallState: p
              });
            }, c);
            n.simulationTimers.add(u);
          }
          const a = setTimeout(() => {
            n.simulationTimers.delete(a), this._records.get(e) === n && n.reactive.set({
              ...n.reactive.value,
              waterfallState: r,
              isSimulatingWaterfall: !1
            });
          }, o + H8.SIMULATION_RESTORE_DELAY_MS);
          n.simulationTimers.add(a);
        }
        _clearSimulationTimers(e) {
          for (const t of e.simulationTimers) clearTimeout(t);
          e.simulationTimers.clear();
        }
        _ensureRecord(e) {
          const t = this._records.get(e);
          if (t) return t;
          const n = {
            bcId: e,
            createdAtMs: Date.now(),
            receivedAnyResponse: !1,
            missingComposerAttempts: 0,
            reactive: new zd({
              bcId: e,
              startupLoadingState: RU_(),
              waterfallState: lzh(),
              isSimulatingWaterfall: !1,
              currentSetupPhase: void 0
            }),
            seenEventIds: new Set(),
            lastNonDockerBuildEventId: void 0,
            lastDockerBuildEventId: void 0,
            disposeTimer: new IE(),
            detachTimer: new IE(),
            simulationTimers: new Set(),
            waterfallDebugLog: [],
            pendingLogUpdates: []
          };
          return this._records.set(e, n), n;
        }
        setMachineLogAttachPredicate(e) {
          this._machineLogAttachPredicate = e;
        }
        _ensureAttached(e) {
          if (e.disposeTimer.cancel(), e.detachTimer.cancel(), e.attachPromise || this._machineLogAttachPredicate?.(e.bcId) === !1) return;
          const t = new AbortController();
          e.attachAbortController = t, e.attachPromise = this._attachLoop(e, t.signal).finally(() => {
            e.attachAbortController === t && this._detach(e);
          });
        }
        _detach(e) {
          e.attachAbortController?.abort(), e.attachAbortController = void 0, e.attachPromise = void 0, this._flushPendingLogUpdatesNow(e);
        }
        _releaseRecord(e, t) {
          t.detachTimer.cancelAndSet(() => {
            this._records.get(e) === t && this._detach(t);
          }, H8.DETACH_DELAY_MS), t.disposeTimer.cancelAndSet(() => {
            this._records.get(e) === t && (this._detach(t), this._records.delete(e), this._clearSimulationTimers(t), t.disposeTimer.dispose(), t.detachTimer.dispose());
          }, H8.RECORD_DISPOSE_DELAY_MS);
        }
        async _attachLoop(e, t) {
          for (; !t.aborted;) {
            if (this._machineLogAttachPredicate?.(e.bcId) === !1) return;
            try {
              const n = this._aiService.backgroundComposerSyncClient,
                i = e.lastNonDockerBuildEventId,
                r = e.lastDockerBuildEventId,
                s = n.attachBackgroundComposerLogs({
                  bcId: e.bcId,
                  lastEventId: i,
                  lastDockerBuildEventId: r
                }, {
                  signal: t
                });
              let o = 0;
              for await (const a of s) o += 1, e.receivedAnyResponse = !0, e.pendingLogUpdates.push({
                event: a.event
              }), this._scheduleLogFlush(e);
              if (this._flushPendingLogUpdatesNow(e), t.aborted || !jU_({
                setupComplete: this._isSetupStreamComplete(e),
                eventsReceived: o
              })) return;
              await this._sleep(H8.REATTACH_DELAY_MS, t);
            } catch (n) {
              if (t.aborted) return;
              if (wQi(n) === "terminal") {
                if (hc_(n) && VU_({
                  receivedAnyResponse: e.receivedAnyResponse,
                  recordAgeMs: Date.now() - e.createdAtMs
                })) {
                  const r = Math.min(H8.REATTACH_DELAY_MS * 2 ** e.missingComposerAttempts, H8.MISSING_COMPOSER_MAX_RETRY_DELAY_MS);
                  e.missingComposerAttempts += 1, await this._sleep(r, t);
                  continue;
                }
                return;
              }
              await this._sleep(H8.REATTACH_DELAY_MS, t);
            }
          }
        }
        _isSetupStreamComplete(e) {
          const {
            waterfallState: t,
            startupLoadingState: n
          } = e.reactive.value;
          if (t.spans.length > 0) {
            const i = bzh(t);
            return Azh({
              hasWaterfallSpans: !0,
              waterfallComplete: i.isComplete,
              waterfallFailed: i.overallStatus === "failed",
              legacyStartupCompleted: !1
            });
          }
          return Azh({
            hasWaterfallSpans: !1,
            waterfallComplete: !1,
            waterfallFailed: !1,
            legacyStartupCompleted: n.substates.completion.startupCompleted === !0 || n.status === "completed"
          });
        }
        _scheduleLogFlush(e) {
          const t = Date.now();
          e.firstPendingLogAtMs ??= t;
          const n = e.firstPendingLogAtMs + H8.LOG_FLUSH_MAX_WAIT_MS,
            i = Math.max(0, Math.min(H8.LOG_FLUSH_QUIET_MS, n - t));
          e.logFlushTimer !== void 0 && clearTimeout(e.logFlushTimer), e.logFlushTimer = setTimeout(() => {
            if (e.logFlushTimer = void 0, e.firstPendingLogAtMs = void 0, this._records.get(e.bcId) !== e) return;
            const r = e.pendingLogUpdates.splice(0, e.pendingLogUpdates.length);
            r.length > 0 && this._applyLogUpdates(e, r);
          }, i);
        }
        _flushPendingLogUpdatesNow(e) {
          e.logFlushTimer !== void 0 && (clearTimeout(e.logFlushTimer), e.logFlushTimer = void 0), e.firstPendingLogAtMs = void 0;
          const t = e.pendingLogUpdates.splice(0, e.pendingLogUpdates.length);
          t.length > 0 && this._records.get(e.bcId) === e && this._applyLogUpdates(e, t);
        }
        _recordWaterfallDebugEntry(e, t) {
          if (this._environmentService.isBuilt) return;
          const n = Date.now();
          let i, r;
          if (t.waterfallUpdate) {
            const s = t.waterfallUpdate;
            i = `waterfall:${s.update?.case ?? "unknown"}`, r = s;
          } else if (t.event) {
            i = `pod:${t.event.payload?.case ?? "unknown"}`;
            const s = t.event.payload;
            r = s?.case === "spanStarted" || s?.case === "spanEnded" ? {
              creationTimestamp: String(t.event.creationTimestamp),
              ...s.value
            } : s?.case === "installCommand" ? {
              creationTimestamp: String(t.event.creationTimestamp),
              name: s.value.name,
              isSystem: s.value.isSystem
            } : {
              creationTimestamp: String(t.event.creationTimestamp)
            };
          } else return;
          e.waterfallDebugLog.push({
            arrivedAtMs: n,
            eventId: t.eventId,
            kind: i,
            detail: r
          }), e.waterfallDebugLog.length > qFo && e.waterfallDebugLog.splice(0, e.waterfallDebugLog.length - qFo);
        }
        _applyLogUpdates(e, t) {
          const n = e.reactive.value;
          let i = n.startupLoadingState,
            r = n.waterfallState;
          for (const o of t) if (o.event) {
            this._recordWaterfallDebugEntry(e, o.event);
            const a = o.event.eventId;
            (a === void 0 || !e.seenEventIds.has(a)) && (a !== void 0 && e.seenEventIds.add(a), a !== void 0 && a.startsWith("docker-build:") ? e.lastDockerBuildEventId = a : e.lastNonDockerBuildEventId = a), o.event.event && (i = HU_(i, o.event.event, o.event.eventId));
            const c = o.event.waterfallUpdate;
            c && (r = uzh(r, c));
          }
          const s = WU_(i);
          e.reactive.set({
            bcId: n.bcId,
            startupLoadingState: i,
            waterfallState: r,
            isSimulatingWaterfall: n.isSimulatingWaterfall,
            currentSetupPhase: s !== void 0 ? qU_(s) : void 0
          });
        }
        async _sleep(e, t) {
          await new Promise(n => {
            const i = setTimeout(() => {
                t.removeEventListener("abort", r), n();
              }, e),
              r = () => {
                clearTimeout(i), t.removeEventListener("abort", r), n();
              };
            t.addEventListener("abort", r, {
              once: !0
            });
          });
        }
        dispose() {
          const e = [];
          for (const t of this._records.values()) this._clearSimulationTimers(t), e.push(t.disposeTimer, t.detachTimer);
          try {
            Mk(...e);
          } finally {
            for (const t of this._records.values()) this._detach(t);
            this._records.clear(), super.dispose();
          }
        }
      }, H8.RECORD_DISPOSE_DELAY_MS = 240 * 1e3, H8.DETACH_DELAY_MS = 100, H8.REATTACH_DELAY_MS = 1e3, H8.MISSING_COMPOSER_MAX_RETRY_DELAY_MS = 15e3, H8.SIMULATION_RESTORE_DELAY_MS = 3e4, H8.LOG_FLUSH_QUIET_MS = 150, H8.LOG_FLUSH_MAX_WAIT_MS = 400, H8 = re([C(0, ju), C(1, nr)], H8), un(Sar, H8, 1, 1), qFo = 4e3, Mzh = class extends K5e {
        constructor(e, t, n) {
          super(), this.ensureRecord = e, this.attach = t, this.releaseRecord = n;
        }
        createReferencedObject(e) {
          const t = this.ensureRecord(e);
          return this.attach(t), t;
        }
        destroyReferencedObject(e, t) {
          this.releaseRecord(e, t);
        }
      };
    }
  }),
  Dzh,
  zU_ = W({
    "cloudAgentRepositorySnapshot.js"() {
      "use strict";

      I(), Mir(), L1(), Dzh = class {
        constructor(e) {
          this.selectedTeamId = e, this.authenticationEpoch = 0, this.revision = 0, this.mutableSnapshot = new zd(void 0), this.snapshot = this.mutableSnapshot;
        }
        captureScope() {
          return Object.freeze({
            authenticationEpoch: this.authenticationEpoch,
            selectedTeamId: this.selectedTeamId
          });
        }
        invalidateAuthentication(e) {
          this.authenticationEpoch++, this.selectedTeamId = e, this.mutableSnapshot.set(void 0);
        }
        updateSelectedTeam(e) {
          return this.selectedTeamId === e ? !1 : (this.selectedTeamId = e, this.mutableSnapshot.set(void 0), !0);
        }
        isCurrentScope(e) {
          return e.authenticationEpoch === this.authenticationEpoch && e.selectedTeamId === this.selectedTeamId;
        }
        publish(e, t) {
          if (!this.isCurrentScope(e)) return !1;
          const n = Object.freeze({
            authenticationEpoch: e.authenticationEpoch,
            selectedTeamId: e.selectedTeamId,
            revision: ++this.revision,
            candidates: Object.freeze(t.map(i => Object.freeze({
              conversationId: i.conversationId,
              title: i.title,
              recency: i.recency,
              isArchived: i.isArchived,
              branches: i.branches
            })).sort((i, r) => r.recency - i.recency).slice(0, FFh))
          });
          return this.mutableSnapshot.set(n), !0;
        }
      };
    }
  }),
  Pzh,
  KFo,
  Lzh = W({
    "followupComposeWake.js"() {
      "use strict";

      I(), Rp(), Pzh = 12e4, KFo = class {
        constructor() {
          this._sentAtMs = new Map();
        }
        forgetAll() {
          this._sentAtMs.clear();
        }
        send(e) {
          const t = e.bcId.trim();
          if (t.length === 0) return;
          const n = Date.now(),
            i = this._sentAtMs.get(t);
          i !== void 0 && n - i < Pzh || (this._sentAtMs.set(t, n), e.wake(new Fdo({
            bcId: t,
            reason: ddo.FOLLOWUP_COMPOSE
          })).then(r => {
            (!(r instanceof Bdo) || !r.signaled) && this._sentAtMs.get(t) === n && this._sentAtMs.delete(t);
          }, r => {
            this._sentAtMs.get(t) === n && this._sentAtMs.delete(t), e.onError?.(r);
          }));
        }
      };
    }
  });
function KU_(e, t) {
  return t === void 0 ? e : async n => (await e(n)) ?? (await t(n));
}
async function YU_(e, t) {
  try {
    return await t(e);
  } catch {
    const n = Math.random() * Bzh;
    return await new Promise(i => setTimeout(i, Fzh + n)), await t(e);
  }
}
function XU_(e, t) {
  if (!e.data.fullConversationHeadersOnly.some(r => r.bubbleId === t)) return !1;
  const i = e.data.conversationMap[t];
  return i === void 0 || i.isPlaceholder === !0;
}
function Nzh(e, t, n, i = r => new WeakRef(r)) {
  const r = i(t),
    s = t.composerId;
  let o, a, c;
  const l = () => {
      const g = r.deref(),
        f = n.getHandleIfLoaded(s);
      if (g !== void 0 && f === g) return {
        kind: "current",
        handle: g
      };
      const v = f?.data.onPlaceholderDisplayed;
      return f !== void 0 && v !== void 0 && v !== c ? {
        kind: "replaced",
        handle: f,
        resolve: v
      } : {
        kind: "gone"
      };
    },
    u = g => ({
      ...(g ?? {
        ...Ef(),
        text: ""
      }),
      isPlaceholder: !1,
      text: "",
      failedToLoad: !0
    }),
    h = new Map(),
    p = (g, f, v) => {
      const b = new Set(g.data.fullConversationHeadersOnly.map(w => w.bubbleId)),
        y = new Map();
      for (const w of f) {
        if (v?.has(w)) continue;
        const E = g.data.conversationMap[w];
        if (!b.has(w) || E !== void 0 && E.isPlaceholder !== !0) continue;
        const x = (h.get(w) ?? 0) + 1;
        if (x > Uzh) {
          y.set(w, u(E));
          continue;
        }
        h.set(w, x), c(w).catch(() => {});
      }
      y.size !== 0 && bh(() => {
        g.setData("conversationMap", Object.fromEntries(y));
        const w = g.data.fullConversationHeadersOnly;
        for (let E = 0; E < w.length; E++) {
          const x = y.get(w[E].bubbleId);
          x !== void 0 && g.setData("fullConversationHeadersOnly", OG(E, jE(x)));
        }
      });
    };
  return c = g => (a ? a.push(g) : (a = [g], o = (async () => {
    await new Promise(B => setTimeout(B, 0));
    const f = a;
    a = void 0, o = void 0;
    const v = new pA(Ozh);
    let b;
    try {
      b = await Promise.allSettled(f.map(B => v.queue(() => l().kind === "current" ? YU_(B, e) : Promise.resolve(void 0))));
    } finally {
      v.dispose();
    }
    const y = b.map((B, G) => ({
        id: f[G],
        result: B
      })),
      w = l();
    if (w.kind === "replaced") {
      for (const B of f) XU_(w.handle, B) && w.resolve(B).catch(() => {});
      return;
    }
    if (w.kind === "gone") return;
    const E = w.handle,
      x = y.filter(B => B.result.status === "fulfilled" && B.result.value).length,
      A = y.filter(B => B.result.status === "rejected").length;
    A > 0 && console.warn(`[resolvePlaceholder] ${A}/${f.length} placeholders failed after retry`);
    const M = xl(E.data.conversationMap),
      D = {
        ...M
      },
      L = new Map(),
      O = new Set(E.data.fullConversationHeadersOnly.map(B => B.bubbleId));
    for (const {
      id: B,
      result: G
    } of y) {
      if (!O.has(B)) continue;
      const j = D[B];
      if (j !== void 0 && j.isPlaceholder !== !0 && j.failedToLoad !== !0) {
        h.delete(B);
        continue;
      }
      if (G.status === "fulfilled" && G.value) D[B] = G.value, L.set(B, G.value), h.delete(B);else if (G.status === "rejected") {
        const q = u(D[B]);
        D[B] = q, L.set(B, q);
      }
    }
    const F = E.data.fullConversationHeadersOnly.map(B => {
      const G = L.get(B.bubbleId);
      return G ? jE(G) : B;
    });
    QTo({
      conversationMap: D,
      conversationHeaders: F
    });
    const H = {};
    for (const B of Object.keys(D)) D[B] !== M[B] && (H[B] = D[B]);
    bh(() => {
      Object.keys(H).length > 0 && E.setData("conversationMap", H);
      for (let B = 0; B < F.length; B++) {
        const G = F[B];
        L.has(G.bubbleId) && E.setData("fullConversationHeadersOnly", OG(B, G));
      }
    }), p(E, f, new Set(L.keys()));
  })()), o), c;
}
var Ozh,
  Fzh,
  Bzh,
  Uzh,
  ZU_ = W({
    "cloudAgentPlaceholderResolution.js"() {
      "use strict";

      I(), ti(), zy(), gn(), If(), dH(), Ozh = 8, Fzh = 200, Bzh = 300, Uzh = 4;
    }
  });
function s2e(e) {
  YFo.fire(e);
}
var YFo,
  QU_,
  $zh = W({
    "chatSwitchPhaseSignal.js"() {
      "use strict";

      I(), Ct(), YFo = new be(), QU_ = YFo.event;
    }
  });
function JU_(e) {
  XFo.fire({
    agentId: e
  });
}
var XFo,
  e8_,
  t8_ = W({
    "cloudTranscriptLiveAttachSignal.js"() {
      "use strict";

      I(), Ct(), XFo = new be(), e8_ = XFo.event;
    }
  }),
  kar,
  Hzh,
  Wzh,
  Gzh,
  jzh,
  n8_ = W({
    "cloudSubagentCompletionLedger.js"() {
      "use strict";

      I(), PM(), lc(), kar = "cloudAgentRepository.subagentDeliveredCompletions", Hzh = 4096, Wzh = mb.enum(["user_driven_interactive_child", "notification_driven_interactive_child"]), Gzh = mb.tuple([mb.string().min(1), mb.object({
        parentToolCallId: mb.string().trim().min(1).optional(),
        turns: mb.number().finite().optional(),
        delivered: mb.boolean().optional(),
        pendingNotificationContexts: mb.array(mb.object({
          followupId: mb.string().trim().min(1),
          context: Wzh
        })).optional()
      })]), jzh = class {
        constructor(e) {
          this._options = e, this._inProgressObserved = new Set();
        }
        _getEntries() {
          return this._entries ??= this._loadEntries(), this._entries;
        }
        _loadEntries() {
          const e = new ug(this._options.maxEntries ?? Hzh);
          try {
            const t = this._options.loadRaw();
            if (t === void 0) return e;
            const n = JSON.parse(t);
            if (!Array.isArray(n)) return e;
            for (const i of n) {
              const r = Gzh.safeParse(i);
              r.success && e.set(r.data[0], r.data[1]);
            }
          } catch {}
          return e;
        }
        _saveEntries() {
          const e = this._entries;
          if (e !== void 0) try {
            this._options.saveRaw(JSON.stringify(e.toJSON()));
          } catch (t) {
            this._options.onSaveError?.(t);
          }
        }
        recordInProgressObserved(e) {
          this._inProgressObserved.add(e);
        }
        forgetInProgressObservation(e) {
          this._inProgressObserved.delete(e);
        }
        reset() {
          this._entries = void 0, this._inProgressObserved.clear();
        }
        recordDelivery(e, t) {
          const n = this._getEntries(),
            i = n.peek(e),
            r = t.parentToolCallId?.trim() || i?.parentToolCallId,
            s = t.observedTurns,
            o = s !== void 0 && (i?.turns === void 0 || s > i.turns) ? s : i?.turns;
          n.set(e, {
            ...(r ? {
              parentToolCallId: r
            } : {}),
            ...(o !== void 0 ? {
              turns: o
            } : {}),
            delivered: !0,
            pendingNotificationContexts: i?.pendingNotificationContexts
          }), this._inProgressObserved.delete(e), this._saveEntries();
        }
        recordPendingNotificationContext(e, t, n) {
          const i = t.trim();
          if (i.length === 0) return;
          const r = this._getEntries(),
            s = r.peek(e);
          r.set(e, {
            ...(s ?? {}),
            pendingNotificationContexts: [...(s?.pendingNotificationContexts ?? []), {
              followupId: i,
              context: n
            }]
          }), this._saveEntries();
        }
        takePendingNotificationContext(e, t) {
          const n = t?.trim();
          if (n === void 0 || n.length === 0) return;
          const i = this._getEntries(),
            r = i.peek(e),
            s = r?.pendingNotificationContexts,
            o = s?.findIndex(l => l.followupId === n);
          if (o === void 0 || o < 0 || s === void 0) return;
          const a = [...s],
            [c] = a.splice(o, 1);
          return i.set(e, {
            ...r,
            pendingNotificationContexts: a
          }), this._saveEntries(), c?.context;
        }
        getVerdict(e, t) {
          if (this._inProgressObserved.has(e)) return "new";
          const n = this._getEntries().peek(e);
          if (n === void 0 || n.delivered !== !0 && n.parentToolCallId === void 0 && n.turns === void 0 && n.pendingNotificationContexts !== void 0) return "unknown";
          const r = t.observedTurns;
          if (r !== void 0 && n.turns !== void 0 && r > n.turns) return "new";
          const s = t.parentToolCallId?.trim();
          return s !== void 0 && s.length > 0 && n.parentToolCallId !== void 0 ? s === n.parentToolCallId ? "delivered" : "new" : "delivered";
        }
      };
    }
  }),
  war,
  Vzh,
  qzh,
  zzh,
  Kzh,
  i8_ = W({
    "pendingCloudModelOverrideStore.js"() {
      "use strict";

      I(), PM(), lc(), war = "cloudAgentRepository.pendingModelOverrides", Vzh = 50, qzh = mb.object({
        modelName: mb.string(),
        maxMode: mb.boolean(),
        selectedModels: mb.array(mb.object({
          modelId: mb.string(),
          parameters: mb.array(mb.object({
            id: mb.string(),
            value: mb.string()
          }))
        })).optional()
      }), zzh = mb.tuple([mb.string().min(1), qzh]), Kzh = class {
        constructor(e) {
          this._options = e;
        }
        _getEntries() {
          return this._entries ??= this._loadEntries(), this._entries;
        }
        _loadEntries() {
          const e = new ug(this._options.maxEntries ?? Vzh);
          try {
            const t = this._options.loadRaw();
            if (t === void 0) return e;
            const n = JSON.parse(t);
            if (!Array.isArray(n)) return e;
            for (const i of n) {
              const r = zzh.safeParse(i);
              r.success && e.set(r.data[0], r.data[1]);
            }
          } catch {}
          return e;
        }
        _saveEntries() {
          const e = this._entries;
          if (e !== void 0) try {
            this._options.saveRaw(JSON.stringify(e.toJSON()));
          } catch (t) {
            this._options.onSaveError?.(t);
          }
        }
        record(e, t) {
          this._getEntries().set(e, {
            modelName: t.modelName,
            maxMode: t.maxMode === !0,
            selectedModels: t.selectedModels == null ? void 0 : t.selectedModels.map(n => ({
              modelId: n.modelId,
              parameters: n.parameters?.map(i => ({
                id: i.id,
                value: i.value
              })) ?? []
            }))
          }), this._saveEntries();
        }
        get(e) {
          return this._getEntries().get(e);
        }
        clear(e) {
          this._getEntries().delete(e) && this._saveEntries();
        }
        clearIfSame(e, t) {
          this._getEntries().peek(e) === t && this.clear(e);
        }
        reset() {
          this._entries = void 0;
        }
      };
    }
  });
function r8_(e) {
  switch (e) {
    case DLe.CREATED:
    case DLe.ADOPTED:
      return "new_vm";
    case DLe.CREATED_SAME_VM:
      return "same_vm";
    default:
      return;
  }
}
function ZFo() {
  return {
    latestObservationSequence: 0,
    serverWorkerIds: [],
    additionsByWorkerId: new Map(),
    removalsByWorkerId: new Map(),
    latestSnapshotComplete: void 0,
    serverPlacementByWorkerId: wYt
  };
}
function s8_(e, t) {
  const n = t.trim();
  if (!n) return e;
  const i = e.latestObservationSequence + 1,
    r = new Map(e.additionsByWorkerId);
  return r.set(n, {
    sequence: i,
    status: "pending"
  }), {
    ...e,
    latestObservationSequence: i,
    additionsByWorkerId: r
  };
}
function o8_(e, t, n) {
  const i = e.additionsByWorkerId.get(t);
  if (!i) return e;
  const r = new Map(e.additionsByWorkerId);
  return n === "failed" ? r.delete(t) : r.set(t, {
    ...i,
    status: "settled"
  }), {
    ...e,
    additionsByWorkerId: r
  };
}
function a8_(e, t) {
  const n = t.trim();
  if (!n) return e;
  const i = e.latestObservationSequence + 1,
    r = new Map(e.additionsByWorkerId);
  r.delete(n);
  const s = new Map(e.removalsByWorkerId);
  return s.set(n, {
    sequence: i,
    status: "pending"
  }), {
    ...e,
    latestObservationSequence: i,
    additionsByWorkerId: r,
    removalsByWorkerId: s
  };
}
function c8_(e, t, n) {
  const i = e.removalsByWorkerId.get(t);
  if (!i) return e;
  const r = new Map(e.removalsByWorkerId);
  return n === "failed" ? r.delete(t) : r.set(t, {
    ...i,
    status: "settled"
  }), {
    ...e,
    removalsByWorkerId: r
  };
}
function l8_(e, t, n) {
  const i = n.length < Zzh,
    r = QFo(n.map(u => u.workerBcId)),
    s = i ? r : QFo([...e.serverWorkerIds, ...r]),
    o = new Set(s),
    a = new Map(i ? void 0 : e.serverPlacementByWorkerId);
  for (const u of n) {
    const h = u.workerBcId.trim(),
      p = r8_(u.spawnKind);
    !h || p === void 0 || a.set(h, p);
  }
  for (const u of a.keys()) o.has(u) || a.delete(u);
  const c = new Map(e.additionsByWorkerId);
  for (const [u, h] of c) !(h.sequence <= t) || h.status === "pending" || (i || o.has(u)) && c.delete(u);
  const l = new Map(e.removalsByWorkerId);
  for (const [u, h] of l) !(h.sequence <= t) || h.status === "pending" || o.has(u) || l.delete(u);
  return {
    ...e,
    serverWorkerIds: s,
    additionsByWorkerId: c,
    removalsByWorkerId: l,
    latestSnapshotComplete: i,
    serverPlacementByWorkerId: a
  };
}
function Yzh(e) {
  return QFo([...e.serverWorkerIds, ...e.additionsByWorkerId.keys()]).filter(t => !e.removalsByWorkerId.has(t));
}
function u8_(e) {
  let t = n3o.get(e);
  return t || (t = new Set(Yzh(e)), n3o.set(e, t)), t;
}
function Xzh(e, t) {
  return e.length === t.length && e.every((n, i) => n === t[i]);
}
function d8_(e, t) {
  const n = new Set(e.workerIds),
    i = new Set(t.workerIds),
    r = new Set(e.optimisticWorkerIds),
    s = new Set(t.optimisticWorkerIds),
    o = e.placementByWorkerId ?? wYt,
    a = t.placementByWorkerId ?? wYt;
  return [...new Set([...n, ...i, ...r, ...s, ...o.keys(), ...a.keys()])].filter(l => n.has(l) !== i.has(l) || r.has(l) !== s.has(l) || o.get(l) !== a.get(l));
}
function h8_(e, t) {
  if (e === t) return !0;
  if (e.size !== t.size) return !1;
  for (const [n, i] of e) if (t.get(n) !== i) return !1;
  return !0;
}
function QFo(e) {
  const t = [],
    n = new Set();
  for (const i of e) {
    const r = i.trim();
    !r || n.has(r) || (n.add(r), t.push(r));
  }
  return t;
}
function p8_(e, t) {
  return e.suspended ? "suspended" : e.currentAttempt !== void 0 ? e.currentAttempt.permitAcquiredAtMs === void 0 ? "waiting-for-permit" : "in-flight" : t < e.nextRetryAtMs ? "backoff" : "not-refreshing";
}
function m8_(e) {
  if (e.subscriberCount > 0) return !0;
  for (const t of [e.reconciler.additionsByWorkerId, e.reconciler.removalsByWorkerId]) for (const n of t.values()) if (n.status === "pending") return !0;
  return !1;
}