var I$f,
  Dfs,
  NV,
  y0l,
  x$f,
  S0l = L({
    "cloudEnvironmentLogService.js"() {
      "use strict";

      E(), Ve(), Xn(), Un(), kt(), ag0(), hg0(), k$f(), jc(), pf(), ao(), Ug(), Fg0(), I$f = 300 * 1e3, Dfs = gl("cloudEnvironmentLogService"), NV = class extends at {
        constructor(t, e) {
          super(), this._aiService = t, this._environmentService = e, this._records = new Map(), this._references = new x$f(n => this._ensureRecord(n), n => this._ensureAttached(n), (n, i) => this._releaseRecord(n, i));
        }
        getState(t) {
          const e = this._references.acquire(t);
          let n = !1;
          return {
            get value() {
              return e.object.reactive.value;
            },
            onChange(i) {
              return e.object.reactive.onChange(i);
            },
            dispose: () => {
              n || (n = !0, e.dispose());
            }
          };
        }
        getStartupLoadingState(t) {
          const e = this._references.acquire(t),
            n = new I4e([e.object.reactive], r => r.startupLoadingState);
          let i = !1;
          return {
            get value() {
              return n.value;
            },
            onChange(r) {
              return n.onChange(r);
            },
            dispose: () => {
              i || (i = !0, x1(n, e));
            }
          };
        }
        peekState(t) {
          return this._records.get(t)?.reactive.value;
        }
        peekWaterfallState(t) {
          return this._records.get(t)?.reactive.value.waterfallState;
        }
        peekWaterfallDebugLog(t) {
          return this._records.get(t)?.waterfallDebugLog ?? [];
        }
        listActiveBcIds() {
          return [...this._records.keys()];
        }
        injectSimulatedWaterfall(t, e) {
          const n = this._ensureRecord(t),
            i = dg0(e);
          this._clearSimulationTimers(n);
          const r = n.reactive.value.waterfallState;
          n.reactive.set({
            ...n.reactive.value,
            waterfallState: o$f(),
            isSimulatingWaterfall: !0
          });
          const s = new Map();
          for (const l of i) {
            const c = s.get(l.atMs);
            c ? c.push(l) : s.set(l.atMs, [l]);
          }
          let o = 0;
          for (const [l, c] of s) {
            o = Math.max(o, l);
            const u = setTimeout(() => {
              if (n.simulationTimers.delete(u), this._records.get(t) !== n) return;
              const d = n.reactive.value;
              let h = d.waterfallState;
              for (const p of c) h = a$f(h, p.update);
              n.reactive.set({
                ...d,
                waterfallState: h
              });
            }, l);
            n.simulationTimers.add(u);
          }
          const a = setTimeout(() => {
            n.simulationTimers.delete(a), this._records.get(t) === n && n.reactive.set({
              ...n.reactive.value,
              waterfallState: r,
              isSimulatingWaterfall: !1
            });
          }, o + NV.SIMULATION_RESTORE_DELAY_MS);
          n.simulationTimers.add(a);
        }
        _clearSimulationTimers(t) {
          for (const e of t.simulationTimers) clearTimeout(e);
          t.simulationTimers.clear();
        }
        _ensureRecord(t) {
          const e = this._records.get(t);
          if (e) return e;
          const n = {
            bcId: t,
            createdAtMs: Date.now(),
            receivedAnyResponse: !1,
            missingComposerAttempts: 0,
            reactive: new aa({
              bcId: t,
              startupLoadingState: Cg0(),
              waterfallState: o$f(),
              isSimulatingWaterfall: !1,
              currentSetupPhase: void 0
            }),
            seenEventIds: new Set(),
            lastNonDockerBuildEventId: void 0,
            lastDockerBuildEventId: void 0,
            disposeTimer: new ZE(),
            detachTimer: new ZE(),
            simulationTimers: new Set(),
            waterfallDebugLog: [],
            pendingLogUpdates: []
          };
          return this._records.set(t, n), n;
        }
        setMachineLogAttachPredicate(t) {
          this._machineLogAttachPredicate = t;
        }
        _ensureAttached(t) {
          if (t.disposeTimer.cancel(), t.detachTimer.cancel(), t.attachPromise || this._machineLogAttachPredicate?.(t.bcId) === !1) return;
          const e = new AbortController();
          t.attachAbortController = e, t.attachPromise = this._attachLoop(t, e.signal).finally(() => {
            t.attachAbortController === e && this._detach(t);
          });
        }
        _detach(t) {
          t.attachAbortController?.abort(), t.attachAbortController = void 0, t.attachPromise = void 0, this._flushPendingLogUpdatesNow(t);
        }
        _releaseRecord(t, e) {
          e.detachTimer.cancelAndSet(() => {
            this._records.get(t) === e && this._detach(e);
          }, NV.DETACH_DELAY_MS), e.disposeTimer.cancelAndSet(() => {
            this._records.get(t) === e && (this._detach(e), this._records.delete(t), this._clearSimulationTimers(e), e.disposeTimer.dispose(), e.detachTimer.dispose());
          }, NV.RECORD_DISPOSE_DELAY_MS);
        }
        async _attachLoop(t, e) {
          for (; !e.aborted;) {
            if (this._machineLogAttachPredicate?.(t.bcId) === !1) return;
            try {
              const n = this._aiService.backgroundComposerSyncClient,
                i = t.lastNonDockerBuildEventId,
                r = t.lastDockerBuildEventId,
                s = n.attachBackgroundComposerLogs({
                  bcId: t.bcId,
                  lastEventId: i,
                  lastDockerBuildEventId: r
                }, {
                  signal: e
                });
              let o = 0;
              for await (const a of s) o += 1, t.receivedAnyResponse = !0, t.pendingLogUpdates.push({
                event: a.event
              }), this._scheduleLogFlush(t);
              if (this._flushPendingLogUpdatesNow(t), e.aborted || !Bg0({
                setupComplete: this._isSetupStreamComplete(t),
                eventsReceived: o
              })) return;
              await this._sleep(NV.REATTACH_DELAY_MS, e);
            } catch (n) {
              if (e.aborted) return;
              if (Dss(n) === "terminal") {
                if (OLk(n) && Ug0({
                  receivedAnyResponse: t.receivedAnyResponse,
                  recordAgeMs: Date.now() - t.createdAtMs
                })) {
                  const r = Math.min(NV.REATTACH_DELAY_MS * 2 ** t.missingComposerAttempts, NV.MISSING_COMPOSER_MAX_RETRY_DELAY_MS);
                  t.missingComposerAttempts += 1, await this._sleep(r, e);
                  continue;
                }
                return;
              }
              await this._sleep(NV.REATTACH_DELAY_MS, e);
            }
          }
        }
        _isSetupStreamComplete(t) {
          const {
            waterfallState: e,
            startupLoadingState: n
          } = t.reactive.value;
          if (e.spans.length > 0) {
            const i = g$f(e);
            return E$f({
              hasWaterfallSpans: !0,
              waterfallComplete: i.isComplete,
              waterfallFailed: i.overallStatus === "failed",
              legacyStartupCompleted: !1
            });
          }
          return E$f({
            hasWaterfallSpans: !1,
            waterfallComplete: !1,
            waterfallFailed: !1,
            legacyStartupCompleted: n.substates.completion.startupCompleted === !0 || n.status === "completed"
          });
        }
        _scheduleLogFlush(t) {
          const e = Date.now();
          t.firstPendingLogAtMs ??= e;
          const n = t.firstPendingLogAtMs + NV.LOG_FLUSH_MAX_WAIT_MS,
            i = Math.max(0, Math.min(NV.LOG_FLUSH_QUIET_MS, n - e));
          t.logFlushTimer !== void 0 && clearTimeout(t.logFlushTimer), t.logFlushTimer = setTimeout(() => {
            if (t.logFlushTimer = void 0, t.firstPendingLogAtMs = void 0, this._records.get(t.bcId) !== t) return;
            const r = t.pendingLogUpdates.splice(0, t.pendingLogUpdates.length);
            r.length > 0 && this._applyLogUpdates(t, r);
          }, i);
        }
        _flushPendingLogUpdatesNow(t) {
          t.logFlushTimer !== void 0 && (clearTimeout(t.logFlushTimer), t.logFlushTimer = void 0), t.firstPendingLogAtMs = void 0;
          const e = t.pendingLogUpdates.splice(0, t.pendingLogUpdates.length);
          e.length > 0 && this._records.get(t.bcId) === t && this._applyLogUpdates(t, e);
        }
        _recordWaterfallDebugEntry(t, e) {
          if (this._environmentService.isBuilt) return;
          const n = Date.now();
          let i, r;
          if (e.waterfallUpdate) {
            const s = e.waterfallUpdate;
            i = `waterfall:${s.update?.case ?? "unknown"}`, r = s;
          } else if (e.event) {
            i = `pod:${e.event.payload?.case ?? "unknown"}`;
            const s = e.event.payload;
            r = s?.case === "spanStarted" || s?.case === "spanEnded" ? {
              creationTimestamp: String(e.event.creationTimestamp),
              ...s.value
            } : s?.case === "installCommand" ? {
              creationTimestamp: String(e.event.creationTimestamp),
              name: s.value.name,
              isSystem: s.value.isSystem
            } : {
              creationTimestamp: String(e.event.creationTimestamp)
            };
          } else return;
          t.waterfallDebugLog.push({
            arrivedAtMs: n,
            eventId: e.eventId,
            kind: i,
            detail: r
          }), t.waterfallDebugLog.length > y0l && t.waterfallDebugLog.splice(0, t.waterfallDebugLog.length - y0l);
        }
        _applyLogUpdates(t, e) {
          const n = t.reactive.value;
          let i = n.startupLoadingState,
            r = n.waterfallState;
          for (const o of e) if (o.event) {
            this._recordWaterfallDebugEntry(t, o.event);
            const a = o.event.eventId;
            (a === void 0 || !t.seenEventIds.has(a)) && (a !== void 0 && t.seenEventIds.add(a), a !== void 0 && a.startsWith("docker-build:") ? t.lastDockerBuildEventId = a : t.lastNonDockerBuildEventId = a), o.event.event && (i = Lg0(i, o.event.event, o.event.eventId));
            const l = o.event.waterfallUpdate;
            l && (r = a$f(r, l));
          }
          const s = Og0(i);
          t.reactive.set({
            bcId: n.bcId,
            startupLoadingState: i,
            waterfallState: r,
            isSimulatingWaterfall: n.isSimulatingWaterfall,
            currentSetupPhase: s !== void 0 ? jg0(s) : void 0
          });
        }
        async _sleep(t, e) {
          await new Promise(n => {
            const i = setTimeout(() => {
                e.removeEventListener("abort", r), n();
              }, t),
              r = () => {
                clearTimeout(i), e.removeEventListener("abort", r), n();
              };
            e.addEventListener("abort", r, {
              once: !0
            });
          });
        }
        dispose() {
          const t = [];
          for (const e of this._records.values()) this._clearSimulationTimers(e), t.push(e.disposeTimer, e.detachTimer);
          try {
            x1(...t);
          } finally {
            for (const e of this._records.values()) this._detach(e);
            this._records.clear(), super.dispose();
          }
        }
      }, NV.RECORD_DISPOSE_DELAY_MS = 240 * 1e3, NV.DETACH_DELAY_MS = 100, NV.REATTACH_DELAY_MS = 1e3, NV.MISSING_COMPOSER_MAX_RETRY_DELAY_MS = 15e3, NV.SIMULATION_RESTORE_DELAY_MS = 3e4, NV.LOG_FLUSH_QUIET_MS = 150, NV.LOG_FLUSH_MAX_WAIT_MS = 400, NV = Ae([F(0, Ql), F(1, cs)], NV), Cn(Dfs, NV, 1, 1), y0l = 4e3, x$f = class extends Rpn {
        constructor(t, e, n) {
          super(), this.ensureRecord = t, this.attach = e, this.releaseRecord = n;
        }
        createReferencedObject(t) {
          const e = this.ensureRecord(t);
          return this.attach(e), e;
        }
        destroyReferencedObject(t, e) {
          this.releaseRecord(t, e);
        }
      };
    }
  }),
  A$f,
  $g0 = L({
    "cloudAgentRepositorySnapshot.js"() {
      "use strict";

      E(), yds(), Ug(), A$f = class {
        constructor(t) {
          this.selectedTeamId = t, this.authenticationEpoch = 0, this.revision = 0, this.mutableSnapshot = new aa(void 0), this.snapshot = this.mutableSnapshot;
        }
        captureScope() {
          return Object.freeze({
            authenticationEpoch: this.authenticationEpoch,
            selectedTeamId: this.selectedTeamId
          });
        }
        invalidateAuthentication(t) {
          this.authenticationEpoch++, this.selectedTeamId = t, this.mutableSnapshot.set(void 0);
        }
        updateSelectedTeam(t) {
          return this.selectedTeamId === t ? !1 : (this.selectedTeamId = t, this.mutableSnapshot.set(void 0), !0);
        }
        isCurrentScope(t) {
          return t.authenticationEpoch === this.authenticationEpoch && t.selectedTeamId === this.selectedTeamId;
        }
        publish(t, e) {
          if (!this.isCurrentScope(t)) return !1;
          const n = Object.freeze({
            authenticationEpoch: t.authenticationEpoch,
            selectedTeamId: t.selectedTeamId,
            revision: ++this.revision,
            candidates: Object.freeze(e.map(i => Object.freeze({
              conversationId: i.conversationId,
              title: i.title,
              recency: i.recency,
              isArchived: i.isArchived,
              branches: i.branches
            })).sort((i, r) => r.recency - i.recency).slice(0, vPf))
          });
          return this.mutableSnapshot.set(n), !0;
        }
      };
    }
  }),
  R$f,
  k0l,
  P$f = L({
    "followupComposeWake.js"() {
      "use strict";

      E(), Hu(), R$f = 12e4, k0l = class {
        constructor() {
          this._sentAtMs = new Map();
        }
        forgetAll() {
          this._sentAtMs.clear();
        }
        send(t) {
          const e = t.bcId.trim();
          if (e.length === 0) return;
          const n = Date.now(),
            i = this._sentAtMs.get(e);
          i !== void 0 && n - i < R$f || (this._sentAtMs.set(e, n), t.wake(new KVa({
            bcId: e,
            reason: hVa.FOLLOWUP_COMPOSE
          })).then(r => {
            (!(r instanceof YVa) || !r.signaled) && this._sentAtMs.get(e) === n && this._sentAtMs.delete(e);
          }, r => {
            this._sentAtMs.get(e) === n && this._sentAtMs.delete(e), t.onError?.(r);
          }));
        }
      };
    }
  });
function Hg0(t, e) {
  return e === void 0 ? t : async n => (await t(n)) ?? (await e(n));
}
async function Wg0(t, e) {
  try {
    return await e(t);
  } catch {
    const n = Math.random() * N$f;
    return await new Promise(i => setTimeout(i, D$f + n)), await e(t);
  }
}
function Gg0(t, e) {
  if (!t.data.fullConversationHeadersOnly.some(r => r.bubbleId === e)) return !1;
  const i = t.data.conversationMap[e];
  return i === void 0 || i.isPlaceholder === !0;
}
function w0l(t, e, n, i = r => new WeakRef(r)) {
  const r = i(e),
    s = e.composerId;
  let o, a, l;
  const c = () => {
      const p = r.deref(),
        f = n.getHandleIfLoaded(s);
      if (p !== void 0 && f === p) return {
        kind: "current",
        handle: p
      };
      const g = f?.data.onPlaceholderDisplayed;
      return f !== void 0 && g !== void 0 && g !== l ? {
        kind: "replaced",
        handle: f,
        resolve: g
      } : {
        kind: "gone"
      };
    },
    u = p => ({
      ...(p ?? {
        ...Q_(),
        text: ""
      }),
      isPlaceholder: !1,
      text: "",
      failedToLoad: !0
    }),
    d = new Map(),
    h = (p, f, g) => {
      const _ = new Set(p.data.fullConversationHeadersOnly.map(y => y.bubbleId)),
        b = new Map();
      for (const y of f) {
        if (g?.has(y)) continue;
        const S = p.data.conversationMap[y];
        if (!_.has(y) || S !== void 0 && S.isPlaceholder !== !0) continue;
        const k = (d.get(y) ?? 0) + 1;
        if (k > L$f) {
          b.set(y, u(S));
          continue;
        }
        d.set(y, k), l(y).catch(() => {});
      }
      b.size !== 0 && Am(() => {
        p.setData("conversationMap", Object.fromEntries(b));
        const y = p.data.fullConversationHeadersOnly;
        for (let S = 0; S < y.length; S++) {
          const k = b.get(y[S].bubbleId);
          k !== void 0 && p.setData("fullConversationHeadersOnly", uJ(S, _R(k)));
        }
      });
    };
  return l = p => (a ? a.push(p) : (a = [p], o = (async () => {
    await new Promise(O => setTimeout(O, 0));
    const f = a;
    a = void 0, o = void 0;
    const g = new Rx(M$f);
    let _;
    try {
      _ = await Promise.allSettled(f.map(O => g.queue(() => c().kind === "current" ? Wg0(O, t) : Promise.resolve(void 0))));
    } finally {
      g.dispose();
    }
    const b = _.map((O, U) => ({
        id: f[U],
        result: O
      })),
      y = c();
    if (y.kind === "replaced") {
      for (const O of f) Gg0(y.handle, O) && y.resolve(O).catch(() => {});
      return;
    }
    if (y.kind === "gone") return;
    const S = y.handle,
      k = b.filter(O => O.result.status === "fulfilled" && O.result.value).length,
      w = b.filter(O => O.result.status === "rejected").length;
    w > 0 && console.warn(`[resolvePlaceholder] ${w}/${f.length} placeholders failed after retry`);
    const T = Jc(S.data.conversationMap),
      I = {
        ...T
      },
      A = new Map(),
      P = new Set(S.data.fullConversationHeadersOnly.map(O => O.bubbleId));
    for (const {
      id: O,
      result: U
    } of b) {
      if (!P.has(O)) continue;
      const j = I[O];
      if (j !== void 0 && j.isPlaceholder !== !0 && j.failedToLoad !== !0) {
        d.delete(O);
        continue;
      }
      if (U.status === "fulfilled" && U.value) I[O] = U.value, A.set(O, U.value), d.delete(O);else if (U.status === "rejected") {
        const $ = u(I[O]);
        I[O] = $, A.set(O, $);
      }
    }
    const M = S.data.fullConversationHeadersOnly.map(O => {
      const U = A.get(O.bubbleId);
      return U ? _R(U) : O;
    });
    yul({
      conversationMap: I,
      conversationHeaders: M
    });
    const N = {};
    for (const O of Object.keys(I)) I[O] !== T[O] && (N[O] = I[O]);
    Am(() => {
      Object.keys(N).length > 0 && S.setData("conversationMap", N);
      for (let O = 0; O < M.length; O++) {
        const U = M[O];
        A.has(U.bubbleId) && S.setData("fullConversationHeadersOnly", uJ(O, U));
      }
    }), h(S, f, new Set(A.keys()));
  })()), o), l;
}
var M$f,
  D$f,
  N$f,
  L$f,
  O$f = L({
    "cloudAgentPlaceholderResolution.js"() {
      "use strict";

      E(), _i(), D1(), Xn(), Vg(), S$(), M$f = 8, D$f = 200, N$f = 300, L$f = 4;
    }
  });
function C0l(t) {
  return F$f.has(t) ? "cloud_attach" : "critical";
}
function dVe(t) {
  T0l.fire(t);
}
var F$f,
  T0l,
  B$f,
  E0l = L({
    "chatSwitchPhaseSignal.js"() {
      "use strict";

      E(), qt(), F$f = new Set(["initial_state_wait", "snapshot_hydrate", "drain_buffered"]), T0l = new Ze(), B$f = T0l.event;
    }
  });
function qg0(t) {
  I0l.fire({
    agentId: t
  });
}
var I0l,
  U$f,
  j$f = L({
    "cloudTranscriptLiveAttachSignal.js"() {
      "use strict";

      E(), qt(), I0l = new Ze(), U$f = I0l.event;
    }
  }),
  Nfs,
  $$f,
  H$f,
  W$f,
  G$f,
  zg0 = L({
    "cloudSubagentCompletionLedger.js"() {
      "use strict";

      E(), Ng(), hu(), Nfs = "cloudAgentRepository.subagentDeliveredCompletions", $$f = 4096, H$f = Ko.enum(["user_driven_interactive_child", "notification_driven_interactive_child"]), W$f = Ko.tuple([Ko.string().min(1), Ko.object({
        parentToolCallId: Ko.string().trim().min(1).optional(),
        turns: Ko.number().finite().optional(),
        delivered: Ko.boolean().optional(),
        pendingNotificationContexts: Ko.array(Ko.object({
          followupId: Ko.string().trim().min(1),
          context: H$f
        })).optional()
      })]), G$f = class {
        constructor(t) {
          this._options = t, this._inProgressObserved = new Set();
        }
        _getEntries() {
          return this._entries ??= this._loadEntries(), this._entries;
        }
        _loadEntries() {
          const t = new Mv(this._options.maxEntries ?? $$f);
          try {
            const e = this._options.loadRaw();
            if (e === void 0) return t;
            const n = JSON.parse(e);
            if (!Array.isArray(n)) return t;
            for (const i of n) {
              const r = W$f.safeParse(i);
              r.success && t.set(r.data[0], r.data[1]);
            }
          } catch {}
          return t;
        }
        _saveEntries() {
          const t = this._entries;
          if (t !== void 0) try {
            this._options.saveRaw(JSON.stringify(t.toJSON()));
          } catch (e) {
            this._options.onSaveError?.(e);
          }
        }
        recordInProgressObserved(t) {
          this._inProgressObserved.add(t);
        }
        forgetInProgressObservation(t) {
          this._inProgressObserved.delete(t);
        }
        reset() {
          this._entries = void 0, this._inProgressObserved.clear();
        }
        recordDelivery(t, e) {
          const n = this._getEntries(),
            i = n.peek(t),
            r = e.parentToolCallId?.trim() || i?.parentToolCallId,
            s = e.observedTurns,
            o = s !== void 0 && (i?.turns === void 0 || s > i.turns) ? s : i?.turns;
          n.set(t, {
            ...(r ? {
              parentToolCallId: r
            } : {}),
            ...(o !== void 0 ? {
              turns: o
            } : {}),
            delivered: !0,
            pendingNotificationContexts: i?.pendingNotificationContexts
          }), this._inProgressObserved.delete(t), this._saveEntries();
        }
        recordPendingNotificationContext(t, e, n) {
          const i = e.trim();
          if (i.length === 0) return;
          const r = this._getEntries(),
            s = r.peek(t);
          r.set(t, {
            ...(s ?? {}),
            pendingNotificationContexts: [...(s?.pendingNotificationContexts ?? []), {
              followupId: i,
              context: n
            }]
          }), this._saveEntries();
        }
        takePendingNotificationContext(t, e) {
          const n = e?.trim();
          if (n === void 0 || n.length === 0) return;
          const i = this._getEntries(),
            r = i.peek(t),
            s = r?.pendingNotificationContexts,
            o = s?.findIndex(c => c.followupId === n);
          if (o === void 0 || o < 0 || s === void 0) return;
          const a = [...s],
            [l] = a.splice(o, 1);
          return i.set(t, {
            ...r,
            pendingNotificationContexts: a
          }), this._saveEntries(), l?.context;
        }
        getVerdict(t, e) {
          if (this._inProgressObserved.has(t)) return "new";
          const n = this._getEntries().peek(t);
          if (n === void 0 || n.delivered !== !0 && n.parentToolCallId === void 0 && n.turns === void 0 && n.pendingNotificationContexts !== void 0) return "unknown";
          const r = e.observedTurns;
          if (r !== void 0 && n.turns !== void 0 && r > n.turns) return "new";
          const s = e.parentToolCallId?.trim();
          return s !== void 0 && s.length > 0 && n.parentToolCallId !== void 0 ? s === n.parentToolCallId ? "delivered" : "new" : "delivered";
        }
      };
    }
  }),
  Lfs,
  q$f,
  z$f,
  V$f,
  K$f,
  Vg0 = L({
    "pendingCloudModelOverrideStore.js"() {
      "use strict";

      E(), Ng(), hu(), Lfs = "cloudAgentRepository.pendingModelOverrides", q$f = 50, z$f = Ko.object({
        modelName: Ko.string(),
        maxMode: Ko.boolean(),
        selectedModels: Ko.array(Ko.object({
          modelId: Ko.string(),
          parameters: Ko.array(Ko.object({
            id: Ko.string(),
            value: Ko.string()
          }))
        })).optional()
      }), V$f = Ko.tuple([Ko.string().min(1), z$f]), K$f = class {
        constructor(t) {
          this._options = t;
        }
        _getEntries() {
          return this._entries ??= this._loadEntries(), this._entries;
        }
        _loadEntries() {
          const t = new Mv(this._options.maxEntries ?? q$f);
          try {
            const e = this._options.loadRaw();
            if (e === void 0) return t;
            const n = JSON.parse(e);
            if (!Array.isArray(n)) return t;
            for (const i of n) {
              const r = V$f.safeParse(i);
              r.success && t.set(r.data[0], r.data[1]);
            }
          } catch {}
          return t;
        }
        _saveEntries() {
          const t = this._entries;
          if (t !== void 0) try {
            this._options.saveRaw(JSON.stringify(t.toJSON()));
          } catch (e) {
            this._options.onSaveError?.(e);
          }
        }
        record(t, e) {
          this._getEntries().set(t, {
            modelName: e.modelName,
            maxMode: e.maxMode === !0,
            selectedModels: e.selectedModels == null ? void 0 : e.selectedModels.map(n => ({
              modelId: n.modelId,
              parameters: n.parameters?.map(i => ({
                id: i.id,
                value: i.value
              })) ?? []
            }))
          }), this._saveEntries();
        }
        get(t) {
          return this._getEntries().get(t);
        }
        clear(t) {
          this._getEntries().delete(t) && this._saveEntries();
        }
        clearIfSame(t, e) {
          this._getEntries().peek(t) === e && this.clear(t);
        }
        reset() {
          this._entries = void 0;
        }
      };
    }
  });
function Kg0(t) {
  switch (t) {
    case kqe.CREATED:
    case kqe.ADOPTED:
      return "new_vm";
    case kqe.CREATED_SAME_VM:
      return "same_vm";
    default:
      return;
  }
}
function x0l() {
  return {
    latestObservationSequence: 0,
    serverWorkerIds: [],
    additionsByWorkerId: new Map(),
    removalsByWorkerId: new Map(),
    latestSnapshotComplete: void 0,
    serverPlacementByWorkerId: CIt
  };
}
function Yg0(t, e) {
  const n = e.trim();
  if (!n) return t;
  const i = t.latestObservationSequence + 1,
    r = new Map(t.additionsByWorkerId);
  return r.set(n, {
    sequence: i,
    status: "pending"
  }), {
    ...t,
    latestObservationSequence: i,
    additionsByWorkerId: r
  };
}
function Xg0(t, e, n) {
  const i = t.additionsByWorkerId.get(e);
  if (!i) return t;
  const r = new Map(t.additionsByWorkerId);
  return n === "failed" ? r.delete(e) : r.set(e, {
    ...i,
    status: "settled"
  }), {
    ...t,
    additionsByWorkerId: r
  };
}
function Qg0(t, e) {
  const n = e.trim();
  if (!n) return t;
  const i = t.latestObservationSequence + 1,
    r = new Map(t.additionsByWorkerId);
  r.delete(n);
  const s = new Map(t.removalsByWorkerId);
  return s.set(n, {
    sequence: i,
    status: "pending"
  }), {
    ...t,
    latestObservationSequence: i,
    additionsByWorkerId: r,
    removalsByWorkerId: s
  };
}
function Zg0(t, e, n) {
  const i = t.removalsByWorkerId.get(e);
  if (!i) return t;
  const r = new Map(t.removalsByWorkerId);
  return n === "failed" ? r.delete(e) : r.set(e, {
    ...i,
    status: "settled"
  }), {
    ...t,
    removalsByWorkerId: r
  };
}
function Jg0(t, e, n) {
  const i = n.length < Q$f,
    r = A0l(n.map(u => u.workerBcId)),
    s = i ? r : A0l([...t.serverWorkerIds, ...r]),
    o = new Set(s),
    a = new Map(i ? void 0 : t.serverPlacementByWorkerId);
  for (const u of n) {
    const d = u.workerBcId.trim(),
      h = Kg0(u.spawnKind);
    !d || h === void 0 || a.set(d, h);
  }
  for (const u of a.keys()) o.has(u) || a.delete(u);
  const l = new Map(t.additionsByWorkerId);
  for (const [u, d] of l) !(d.sequence <= e) || d.status === "pending" || (i || o.has(u)) && l.delete(u);
  const c = new Map(t.removalsByWorkerId);
  for (const [u, d] of c) !(d.sequence <= e) || d.status === "pending" || o.has(u) || c.delete(u);
  return {
    ...t,
    serverWorkerIds: s,
    additionsByWorkerId: l,
    removalsByWorkerId: c,
    latestSnapshotComplete: i,
    serverPlacementByWorkerId: a
  };
}
function Y$f(t) {
  return A0l([...t.serverWorkerIds, ...t.additionsByWorkerId.keys()]).filter(e => !t.removalsByWorkerId.has(e));
}
function ev0(t) {
  let e = D0l.get(t);
  return e || (e = new Set(Y$f(t)), D0l.set(t, e)), e;
}
function Ofs(t, e) {
  return t.length === e.length && t.every((n, i) => n === e[i]);
}
function tv0(t, e) {
  return t === e ? !0 : t === void 0 || e === void 0 ? !1 : t.resolution === e.resolution && Ofs(t.workerIds, e.workerIds) && Ofs(t.optimisticWorkerIds, e.optimisticWorkerIds) && X$f(t.placementByWorkerId ?? CIt, e.placementByWorkerId ?? CIt);
}
function nv0(t, e) {
  const n = new Set(t.workerIds),
    i = new Set(e.workerIds),
    r = new Set(t.optimisticWorkerIds),
    s = new Set(e.optimisticWorkerIds),
    o = t.placementByWorkerId ?? CIt,
    a = e.placementByWorkerId ?? CIt;
  return [...new Set([...n, ...i, ...r, ...s, ...o.keys(), ...a.keys()])].filter(c => n.has(c) !== i.has(c) || r.has(c) !== s.has(c) || o.get(c) !== a.get(c));
}
function X$f(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) if (e.get(n) !== i) return !1;
  return !0;
}
function A0l(t) {
  const e = [],
    n = new Set();
  for (const i of t) {
    const r = i.trim();
    !r || n.has(r) || (n.add(r), e.push(r));
  }
  return e;
}
function iv0(t, e) {
  return t.suspended ? "suspended" : t.currentAttempt !== void 0 ? t.currentAttempt.permitAcquiredAtMs === void 0 ? "waiting-for-permit" : "in-flight" : e < t.nextRetryAtMs ? "backoff" : "not-refreshing";
}
function rv0(t) {
  if (t.subscriberCount > 0) return !0;
  for (const e of [t.reconciler.additionsByWorkerId, t.reconciler.removalsByWorkerId]) for (const n of e.values()) if (n.status === "pending") return !0;
  return !1;
}