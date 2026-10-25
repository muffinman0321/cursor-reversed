function Of0(t, e) {
  const n = t.fixupModelConfigForCurrentFlag(e),
    i = t.resolveCloudMaxMode(n),
    r = {
      ...n,
      maxMode: i
    },
    s = r.selectedModels?.[0];
  if (s === void 0) return {
    effectiveModelConfig: r,
    requestedModel: void 0
  };
  const o = t.resolveModelParametersForSubmission(s.modelId, s.parameters, i);
  return {
    effectiveModelConfig: r,
    requestedModel: new mD({
      modelId: s.modelId,
      maxMode: i,
      parameters: o.map(a => new F3({
        id: a.id,
        value: a.value
      }))
    })
  };
}
async function c0l(t, e, n) {
  const {
    effectiveModelConfig: i,
    requestedModel: r
  } = Of0(t, n);
  return r !== void 0 ? {
    requestedModel: r,
    legacyModelDetails: void 0
  } : {
    requestedModel: void 0,
    legacyModelDetails: await Ff0(e, i)
  };
}
async function Ff0(t, e) {
  const n = await t.getModelDetails({
    specificModelField: "background-composer"
  });
  return e.modelName && (n.modelName = e.modelName), n.maxMode = e.maxMode, n;
}
var Bf0 = L({
    "cloudAgentModelUtils.js"() {
      "use strict";

      E(), Rt(), pZ(), B4e();
    }
  }),
  Gjf,
  qjf,
  Uf0 = L({
    "cloudConversationPromptTurns.js"() {
      "use strict";

      E(), Su(), e7(), O2n(), Gjf = 64, qjf = class {
        constructor(t, e, n) {
          this._getLedger = t, this._readCachedBlob = e, this._onError = n, this._isPromptByTurnKey = new Map(), this._listeners = new Set(), this._version = 0, this._running = !1, this._resumed = !1;
        }
        countBefore(t) {
          const e = this._read(),
            n = this._getLedger();
          if (e === void 0 || n === void 0) return 0;
          let i = e.promptTurns.length;
          for (let r = e.windowStart; t !== void 0 && r < n.turns.length; r++) {
            const s = RG(n.turns[r]);
            if (s === t) return i;
            const o = this._isPromptByTurnKey.get(s);
            if (o === void 0) break;
            i += o ? 1 : 0;
          }
          return e.promptTurns.length;
        }
        turnIndexOf(t) {
          return this._read()?.promptTurns[t];
        }
        subscribe(t) {
          return this._listeners.add(t), this.resume(), () => {
            this._listeners.delete(t);
          };
        }
        resume() {
          this._resumed = !0, this._run();
        }
        _read() {
          const t = this._getLedger();
          if (t === void 0) return;
          const {
              turns: e,
              floor: n,
              windowStart: i
            } = t,
            r = this._snapshot,
            s = r?.turns === e && r.windowStart === i;
          if (s && r.version === this._version) return r;
          let o = s ? r.classifiedFrom : i;
          const a = [];
          for (; o > n;) {
            const l = this._isPromptByTurnKey.get(RG(e[o - 1]));
            if (l === void 0) break;
            o--, l && a.push(o - n);
          }
          return this._snapshot = {
            turns: e,
            windowStart: i,
            version: this._version,
            classifiedFrom: o,
            promptTurns: [...a.reverse(), ...(s ? r.promptTurns : [])]
          }, this._snapshot;
        }
        async _isPromptTurn(t) {
          const e = await this._readCachedBlob(t);
          if (e === void 0) return;
          const n = vW.fromBinary(e).turn;
          if (n.case !== "agentConversationTurn" || n.value.userMessage.length === 0) return !1;
          const i = await this._readCachedBlob(n.value.userMessage);
          return i === void 0 ? void 0 : RRf(Qk.fromBinary(i));
        }
        async _run() {
          if (!this._running) {
            this._running = !0;
            try {
              for (; this._listeners.size > 0;) {
                this._resumed = !1;
                const t = this._getLedger(),
                  e = this._read();
                if (t === void 0 || e === void 0 || e.classifiedFrom <= t.floor) return;
                const n = t.turns.slice(Math.max(t.floor, e.classifiedFrom - Gjf), e.classifiedFrom),
                  i = await Promise.all(n.map(r => this._isPromptTurn(r)));
                n.forEach((r, s) => {
                  const o = i[s];
                  o !== void 0 && this._isPromptByTurnKey.set(RG(r), o);
                }), this._version++;
                for (const r of [...this._listeners]) r();
                if (i.includes(void 0) && !this._resumed) return;
              }
            } catch (t) {
              this._onError(t);
            } finally {
              this._running = !1;
            }
          }
        }
      };
    }
  });
async function jf0(t) {
  const {
    handle: e,
    hydratedConversationMap: n,
    isStale: i
  } = t;
  if (i()) return;
  const r = $f0(e, n);
  if (r.length <= _fs) return [];
  const s = t.budget ?? cls(),
    o = [];
  for (let a = 0; a < r.length; a += _fs) {
    if (a > 0 && s.shouldYield() && (await s.yieldNow(), i())) {
      zjf(e, o, n);
      return;
    }
    const l = Jc(e.data.conversationMap),
      c = {};
    let u = 0;
    for (const d of r.slice(a, a + _fs)) l[d] === void 0 && (c[d] = n[d], o.push(d), u++);
    u > 0 && e.setData("conversationMap", c);
  }
  return o;
}
function zjf(t, e, n) {
  if (e.length === 0) return;
  const i = Jc(t.data.conversationMap),
    r = Vjf(t),
    s = {};
  let o = 0;
  for (const a of e) !r.has(a) && i[a] === n[a] && (s[a] = void 0, o++);
  o > 0 && t.setData("conversationMap", s);
}
function $f0(t, e) {
  const n = Jc(t.data.conversationMap),
    i = Vjf(t),
    r = [];
  for (const s of Object.keys(e)) n[s] === void 0 && !i.has(s) && r.push(s);
  return r;
}
function Vjf(t) {
  const e = new Set();
  for (const n of Jc(t.data.fullConversationHeadersOnly)) e.add(n.bubbleId);
  return e;
}
var _fs,
  Hf0 = L({
    "cloudAgentHydratedBubbleLanding.js"() {
      "use strict";

      E(), D1(), S$(), _fs = 64;
    }
  });
async function Wf0(t, e, n, i, r, s) {
  const o = xi(),
    a = new AbortController(),
    l = r ? AbortSignal.any([r, a.signal]) : a.signal,
    c = n.beginWriteFence(t);
  try {
    const u = await n.listBlobs(t);
    if (l.aborted) return;
    const d = await e.backgroundComposerClient();
    if (l.aborted) return;
    const h = TLf(u),
      p = RLf(s, {
        disableExposureLog: !0
      }),
      f = d.streamConversation(new cCi({
        bcId: t,
        purpose: tCi.PREWARM,
        filterHeavyStepData: !0,
        shouldSendPrefetchedBlobsFirst: !0,
        prefetchOnlyLastStepPerTurn: !0,
        maxBlobsAfterPrefetch: 30,
        ...PLf(p),
        preFetchedBlobIds: h.preFetchedBlobIds,
        preFetchedBlobFilter: h.preFetchedBlobFilter
      }), {
        signal: l,
        headers: bh(o)
      });
    for await (const g of f) {
      if (l.aborted) return;
      switch (g.message.case) {
        case "prefetchedBlobs":
          Kjf(t, n, g.message.value.preFetchedBlobs, c);
          break;
        case "initialState":
          {
            Kjf(t, n, g.message.value.preFetchedBlobs, c);
            const _ = g.message.value.cloudAgentState,
              b = _?.conversationState ?? new mg(),
              y = _?.lastInteractionUpdateOffsetKey;
            if (y) {
              const S = await n.getPersistedOffsetKey(t).catch(() => {});
              if (l.aborted) return;
              S !== void 0 && n.armStateOffsetWatermark({
                agentId: t,
                offsetKey: S,
                fence: c
              }), S !== void 0 && ole(y, S) < 0 ? i.info("background_composer", "prefetchAndCacheConversation: skipping save, cache holds a newer offsetKey", {
                bcId: t,
                requestId: o
              }) : n.saveState(t, b, y, c);
            }
            i.info("background_composer", "prefetchAndCacheConversation: got initial state, returning", {
              bcId: t,
              requestId: o
            });
            return;
          }
        case "cloudAgentStateWithIdAndOffset":
        case "interactionUpdateWithOffset":
        case "interactionQueryWithOffset":
        case "workflowStatusWithOffset":
        case "transientErrorWithOffset":
        case "streamSignal":
        case "devBannerMessage":
        case "workerLifecycleEventWithOffset":
        case "readOnlySharedPodLifecycleEventWithOffset":
        case "streamHeartbeat":
        case "interactionSettledWithOffset":
        case void 0:
          break;
        default:
          {
            const _ = g.message;
            break;
          }
      }
    }
  } finally {
    a.abort();
  }
}
function Kjf(t, e, n, i) {
  for (const r of n) e.setBlob(t, r.id, r.value, i);
}
var Gf0 = L({
  "cloudAgentStreamPrefetch.js"() {
    "use strict";

    E(), Hu(), Su(), ta(), fT(), iKt(), ELf(), s2i();
  }
});
function qf0(t, e) {
  if (t?.status === void 0 || DA(t.status)) return !1;
  const n = Math.max(t.rowUpdatedAtMs ?? 0, t.updatedAt ?? 0, t.lastMessageActivityAtMs ?? 0);
  return n > 0 && n + Qjf <= e;
}
var Yjf,
  Xjf,
  Qjf,
  Zjf,
  Jjf,
  e$f,
  t$f,
  zf0 = L({
    "cloudAgentPrewarmReference.js"() {
      "use strict";

      E(), Ns(), Xn(), Ve(), pf(), Qpe(), Gf0(), Yjf = 300 * 1e3, Xjf = 300 * 1e3, Qjf = 300 * 1e3, Zjf = 3, Jjf = class {
        constructor(t = Zjf) {
          if (this.maxConcurrency = t, this.queued = [], this.running = 0, this.nextSequence = 0, this.disposed = !1, t < 1) throw new Error("Cloud agent prewarm concurrency must be positive");
        }
        schedule(t, e) {
          if (this.disposed) throw new Error("Cloud agent prewarm scheduler has been disposed");
          const n = {
            sequence: this.nextSequence++,
            priority: t,
            run: e
          };
          return this.queued.push(n), this.consume(), On(() => {
            const i = this.queued.indexOf(n);
            i !== -1 && this.queued.splice(i, 1);
          });
        }
        consume() {
          for (; !this.disposed && this.running < this.maxConcurrency && this.queued.length > 0;) {
            let t = 0;
            for (let i = 1; i < this.queued.length; i++) {
              const r = this.queued[i],
                s = this.queued[t];
              (r.priority > s.priority || r.priority === s.priority && r.sequence < s.sequence) && (t = i);
            }
            const [e] = this.queued.splice(t, 1);
            this.running++;
            let n;
            try {
              n = e.run();
            } catch {
              this.didFinishPrewarm();
              continue;
            }
            n.then(() => this.didFinishPrewarm(), () => this.didFinishPrewarm());
          }
        }
        didFinishPrewarm() {
          this.running--, this.consume();
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.queued.length = 0);
        }
      }, e$f = class extends Rpn {
        constructor(t, e) {
          super(), this.createReference = t, this.activeReferences = new Set(), this.referencedObjectsByAgentId = new Map(), this.pendingDisposals = new Map(), this.pendingDisposalTimers = new ua(), this.cacheClearListener = e(() => this.disposeAll());
        }
        createReferencedObject(t) {
          const e = this.pendingDisposals.get(t);
          if (e !== void 0) return this.pendingDisposalTimers.deleteAndDispose(t), this.pendingDisposals.delete(t), this.referencedObjectsByAgentId.set(t, e), e;
          const n = this.createReference(t);
          return this.referencedObjectsByAgentId.set(t, n), n;
        }
        destroyReferencedObject(t, e) {
          this.pendingDisposals.set(t, e), this.pendingDisposalTimers.set(t, $l(() => {
            this.pendingDisposals.get(t) === e && (this.pendingDisposals.delete(t), this.pendingDisposalTimers.deleteAndDispose(t), this.referencedObjectsByAgentId.get(t) === e && this.referencedObjectsByAgentId.delete(t), e.dispose());
          }, 0));
        }
        acquireDisposable(t) {
          const e = this.acquire(t);
          this.activeReferences.add(e);
          let n = !1;
          return {
            dispose: () => {
              n || (n = !0, this.activeReferences.delete(e), e.dispose());
            }
          };
        }
        cancelPrefetch(t) {
          this.referencedObjectsByAgentId.get(t)?.cancelPrefetch();
        }
        preemptHeavyPrefetches(t) {
          for (const [e, n] of this.referencedObjectsByAgentId) e !== t && n.preemptHeavyPrefetch();
        }
        disposeAll() {
          for (const t of [...this.activeReferences]) t.dispose();
          this.activeReferences.clear();
          for (const [t, e] of this.pendingDisposals) this.pendingDisposalTimers.deleteAndDispose(t), this.referencedObjectsByAgentId.get(t) === e && this.referencedObjectsByAgentId.delete(t), e.dispose();
          this.pendingDisposals.clear(), this.pendingDisposalTimers.clearAndDisposeAll(), this.referencedObjectsByAgentId.clear();
        }
        dispose() {
          this.cacheClearListener.dispose(), this.disposeAll(), this.pendingDisposalTimers.dispose();
        }
      }, t$f = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
          super(), this.agentId = t, this.aiService = e, this.cloudAgentCacheService = n, this.structuredLogService = i, this.prStatePoller = r, this.cursorServerUrlWarmupService = s, this.getConnectionTokenAgentId = o, this.getCloudAgent = a, this.hasServerAgentList = l, this.prewarmScheduler = c, this.focus = u, this.onDidPrefetchConversationState = d, this.experimentService = h, this.disposed = !1, this.prefetchScheduledTask = this._register(new ei()), this.prefetchPollTimer = this._register(new JE()), this.missedPollWhileUnfocused = !1, this.ensureConnectionToken(), this.startPrefetch(), this.prefetchPollTimer.cancelAndSet(() => this.onPollTick(), Xjf, Ut), this._register(u.onDidChangeFocus(p => this.onDidChangeFocus(p)));
        }
        onPollTick() {
          this.focus.hasFocus ? this.startPrefetch() && (this.missedPollWhileUnfocused = !1) : this.missedPollWhileUnfocused = !0;
        }
        onDidChangeFocus(t) {
          t && this.missedPollWhileUnfocused && this.startPrefetch() && (this.missedPollWhileUnfocused = !1);
        }
        ensureConnectionToken() {
          this.cursorServerUrlWarmupService.ensureConnectionToken(this.getConnectionTokenAgentId(), {
            usePrivateWorker: this.getCloudAgent()?.usePrivateWorker
          });
        }
        async isUnchangedSince(t) {
          return (await this.hasServerAgentList()) && qf0(this.getCloudAgent(), t);
        }
        async prefetchIfStale(t) {
          const e = await this.cloudAgentCacheService.getStateSavedAt(this.agentId).catch(() => {});
          if (t.signal.aborted) return;
          const n = e !== void 0 && (await this.isUnchangedSince(e)),
            i = e === void 0 || Date.now() - e > Yjf && !n;
          if (t.signal.aborted) return;
          const r = this.getCloudAgent();
          await x_.settled([i ? Wf0(this.agentId, this.aiService, this.cloudAgentCacheService, this.structuredLogService, t.signal, this.experimentService) : Promise.resolve(), n ? Promise.resolve() : this.prStatePoller.prefetch(this.agentId, r?.prUrl, r?.branchName, t.signal)]), !this.disposed && this.onDidPrefetchConversationState();
        }
        async runPrefetch(t) {
          try {
            await this.prefetchIfStale(t);
          } catch (e) {
            if (!t.signal.aborted) {
              const n = {
                agentId: this.agentId,
                error: e instanceof Error ? e : void 0
              };
              arl(e) === "debug" ? this.structuredLogService.debug("background_composer", "CloudAgentRepository: prefetch failed", n) : this.structuredLogService.warn("background_composer", "CloudAgentRepository: prefetch failed", n);
            }
          } finally {
            this.prefetchAbortController === t && (this.prefetchScheduledTask.clear(), this.prefetchAbortController = void 0);
          }
        }
        startPrefetch() {
          if (this.disposed || this.prefetchAbortController !== void 0) return !1;
          const t = new AbortController();
          this.prefetchAbortController = t;
          const e = this.getCloudAgent(),
            n = e?.updatedAt ?? e?.createdAt ?? 0;
          return this.prefetchScheduledTask.value = this.prewarmScheduler.schedule(n, () => this.runPrefetch(t)), !0;
        }
        cancelPrefetch() {
          const t = this.prefetchAbortController;
          t && (this.prefetchScheduledTask.clear(), t.abort(), this.prefetchAbortController = void 0);
        }
        preemptHeavyPrefetch() {
          this.cancelPrefetch();
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.cancelPrefetch(), super.dispose());
        }
      };
    }
  });
function u0l(t) {
  return Ibe(t) !== void 0;
}
function Vf0(t, e) {
  const n = Object.keys(t);
  return n.length !== Object.keys(e).length ? !1 : n.every(i => {
    const r = t[i],
      s = e[i];
    return r === s ? !0 : typeof r == "object" && typeof s == "object" && r !== null && s !== null && JSON.stringify(r) === JSON.stringify(s);
  });
}
function Kf0(t) {
  const {
      existingMap: e,
      existingHeaders: n,
      nextMap: i,
      nextHeaders: r
    } = t,
    s = An0(e, i);
  if (!t.upsertKeyedRows) return {
    replacedEntries: s,
    reconciledEntries: {},
    retiredBubbleIds: [],
    headers: r
  };
  const o = {},
    a = {};
  for (const [h, p] of Object.entries(s)) e[h] !== void 0 && u0l(h) ? a[h] = p : o[h] = p;
  const l = new Map();
  for (const h of n) l.set(h.bubbleId, h);
  const c = new Set(),
    u = r.map(h => {
      c.add(h.bubbleId);
      const p = l.get(h.bubbleId);
      return p !== void 0 && u0l(h.bubbleId) && Vf0(p, h) ? p : h;
    }),
    d = n.filter(h => !c.has(h.bubbleId) && i[h.bubbleId] === void 0 && u0l(h.bubbleId)).map(h => h.bubbleId);
  return {
    replacedEntries: o,
    reconciledEntries: a,
    retiredBubbleIds: d,
    headers: u
  };
}
function Yf0(t, e) {
  t.setData("conversationMap", e.replacedEntries);
  for (const [n, i] of Object.entries(e.reconciledEntries)) t.setData("conversationMap", n, xAr(i, {
    key: "bubbleId",
    merge: !0
  }));
  for (const n of e.retiredBubbleIds) t.setData("conversationMap", n, void 0);
  t.setData("fullConversationHeadersOnly", e.headers);
}
var Xf0 = L({
    "cloudCheckpointConversationWrite.js"() {
      "use strict";

      E(), D1(), VTt(), Qpe();
    }
  }),
  bfs,
  n$f,
  d0l = L({
    "connectionTokenProviderService.js"() {
      "use strict";

      E(), Ve(), kCe(), Un(), kt(), bfs = gl("connectionTokenProviderService"), n$f = class extends at {
        constructor() {
          super(...arguments), this.handler = new lV();
        }
        registerHandler(t) {
          return this.handler.set(t);
        }
        async getOrCreateConnectionToken(t, e) {
          return (await b_(this.handler)).getOrCreateConnectionToken(t, e);
        }
        async getOrCreateCursorServerUrl(t, e, n = !0) {
          return (await b_(this.handler)).getOrCreateCursorServerUrl(t, e, n);
        }
        async peekCursorServerUrl(t, e) {
          return (await b_(this.handler)).peekCursorServerUrl(t, e);
        }
      }, Cn(bfs, n$f, 1, 1);
    }
  });
function Qf0(t) {
  try {
    const e = JSON.parse(t);
    if (!e || typeof e != "object") return {};
    const n = {};
    for (const [i, r] of Object.entries(e)) r && typeof r == "object" && typeof r.commit == "string" && typeof r.failedAtMs == "number" && (n[i] = {
      commit: r.commit,
      failedAtMs: r.failedAtMs,
      machineKind: r.machineKind === "worker" ? "worker" : "pod"
    });
    return n;
  } catch {
    return {};
  }
}
function Zf0(t) {
  return t instanceof Error && ("code" in t && t.code === tr.NotFound || t.message.startsWith("[not_found]"));
}
var yfs,
  Sfs,
  i$f,
  r$f,
  s$f,
  kfs,
  wfs,
  h0l = L({
    "cursorServerUrlWarmupService.js"() {
      "use strict";

      E(), Gd(), Xn(), Ve(), Un(), kt(), au(), er(), jm(), d0l(), jc(), pf(), fVt(), yfs = "cloudAgentRepository.cursorServerUrlWarmup.failuresByAgent", Sfs = 15e3, i$f = 4, r$f = class extends Error {
        constructor(t, e) {
          super(`Cursor server URL warmup for ${t} skipped after a recent failure; retry after ${e}ms.`), this.name = "CursorServerUrlWarmupThrottledError";
        }
      }, s$f = class extends Error {
        constructor(t, e) {
          super(`Cursor server URL warmup for ${t} skipped: ${e}.`), this.name = "CursorServerUrlWarmupSkippedError";
        }
      }, kfs = Qn("cursorServerUrlWarmupService"), wfs = class extends at {
        constructor(t, e, n, i, r) {
          super(), this.productService = t, this.connectionTokenProviderService = e, this.storageService = n, this.structuredLogService = i, this.aiService = r, this.machineProbes = this._register(new Rx(i$f)), this.pendingMachineProbes = new Map(), this._loggedSkippedFailures = new Set();
        }
        async ensureConnectionToken(t, e) {
          const n = this.productService.commit ?? this.productService.nightlyCommit;
          if (!n) return;
          const i = this._readFailureForAgent(t);
          if (i?.commit === n && (e?.retryAfterFailure !== !0 || Date.now() - i.failedAtMs < Sfs)) {
            const s = `${t}@${i.failedAtMs}`;
            if (this._loggedSkippedFailures.has(s) || (this._loggedSkippedFailures.add(s), this.structuredLogService.info("background_composer", `CursorServerUrlWarmup: skipping warmup after previous failure for ${t}`, {
              agentId: t,
              commit: n,
              failedAtMs: i.failedAtMs,
              retryAfterFailure: e?.retryAfterFailure === !0,
              retryAfterMs: Sfs
            })), Ass(t, i.machineKind), e?.throwOnFailure === !0 && i.machineKind !== "worker") throw new r$f(t, Sfs);
            return;
          }
          const r = await this._classifyMachine(t, n, e?.usePrivateWorker);
          if (r === "unknown" || r === "worker-without-cursor-server") {
            const s = r === "unknown" ? "GetMachine did not report where the agent runs" : "the worker cannot serve cursor-server";
            if (this.structuredLogService.info("background_composer", `CursorServerUrlWarmup: skipping warmup for ${t}; ${s}`, {
              agentId: t,
              commit: n,
              machineKind: r
            }), e?.throwOnFailure === !0 && r === "unknown") throw new s$f(t, s);
            return;
          }
          try {
            r === "worker" ? await (await this.aiService.backgroundComposerClient()).warmCursorServerDownload({
              bcId: t,
              commit: n
            }) : await this.connectionTokenProviderService.getOrCreateCursorServerUrl(t, n, !0), this._clearFailureForAgent(t);
          } catch (s) {
            if (this._recordFailureForAgent(t, n, r), Mss(s) || this.structuredLogService.warn("background_composer", r === "worker" ? `CursorServerUrlWarmup: WarmCursorServerDownload failed for worker-backed ${t}` : `CursorServerUrlWarmup: Shared GetCursorServerUrl failed for ${t}`, s instanceof Error ? s : void 0), e?.throwOnFailure === !0 && r === "pod" && !Zf0(s)) throw s;
          }
        }
        async resolveWorkerWorkspaceRootPath(t, e) {
          const n = tIi(t);
          if (n !== void 0) return n;
          if (cAn(t) !== "pod") return await Xd(this._probeMachine(t), e.timeoutMs), tIi(t);
        }
        async resolveMachineKind(t) {
          const e = cAn(t);
          if (e !== void 0) return e;
          const n = await this._probeMachine(t);
          return n === "unknown" ? void 0 : n;
        }
        async _classifyMachine(t, e, n) {
          const i = await this._readMachineKind(t, e, n);
          return i !== "unknown" && Ass(t, i), i;
        }
        async _readMachineKind(t, e, n) {
          if (n === !1) return "pod";
          const i = await this.connectionTokenProviderService.peekCursorServerUrl(t, e);
          return i !== void 0 ? i.upgradePath ? "worker" : "pod" : this._probeMachine(t);
        }
        _probeMachine(t) {
          const e = this.pendingMachineProbes.get(t);
          if (e !== void 0) return e;
          const n = this.machineProbes.queue(() => this._resolveMachineKind(t)).then(i => (i !== "unknown" && Ass(t, i), i)).finally(() => {
            this.pendingMachineProbes.delete(t);
          });
          return this.pendingMachineProbes.set(t, n), n;
        }
        async _resolveMachineKind(t) {
          try {
            const n = await (await this.aiService.backgroundComposerClient()).getMachine({
              bcId: t
            });
            return Waf(t, Haf(n.machine)), $af(n.machine);
          } catch (e) {
            return Mss(e) || this.structuredLogService.warn("background_composer", `CursorServerUrlWarmup: GetMachine failed for ${t}`, e instanceof Error ? e : void 0), "unknown";
          }
        }
        releaseAgent(t) {
          this._clearFailureForAgent(t);
        }
        _readFailureForAgent(t) {
          return this._readFailuresByAgent()[t];
        }
        _recordFailureForAgent(t, e, n) {
          const i = this._readFailuresByAgent();
          i[t] = {
            commit: e,
            failedAtMs: Date.now(),
            machineKind: n
          }, this._writeFailuresByAgent(i);
        }
        _clearFailureForAgent(t) {
          const e = this._readFailuresByAgent();
          Object.hasOwn(e, t) && (delete e[t], this._writeFailuresByAgent(e));
        }
        _readFailuresByAgent() {
          const t = this.storageService.get(yfs, 0);
          if (!t) return this._failuresByAgentCache = void 0, {};
          if (this._failuresByAgentCache?.raw === t) return this._failuresByAgentCache.failures;
          const e = Qf0(t);
          return this._failuresByAgentCache = {
            raw: t,
            failures: e
          }, e;
        }
        _writeFailuresByAgent(t) {
          if (Object.keys(t).length === 0) {
            this._failuresByAgentCache = void 0, this.storageService.remove(yfs, 0);
            return;
          }
          const e = JSON.stringify(t);
          this._failuresByAgentCache = {
            raw: e,
            failures: t
          }, this.storageService.store(yfs, e, 0, 1);
        }
      }, wfs = Ae([F(0, _c), F(1, bfs), F(2, yi), F(3, qh), F(4, Ql)], wfs), Cn(kfs, wfs, 1);
    }
  }),
  Cfs,
  Tfs,
  Efs,
  Ifs,
  p0l,
  m0l,
  hPi,
  xfs,
  Jf0 = L({
    "waterfall_state_pb.js"() {
      "use strict";

      E(), hr(), lwi(), Cfs = x.makeMessageType("aiserver.v1.WaterfallState", () => [{
        no: 1,
        name: "spans",
        kind: "message",
        T: Tfs,
        repeated: !0
      }]), Tfs = x.makeMessageType("aiserver.v1.WaterfallSpan", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "parent_span_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "phase_type",
        kind: "enum",
        T: x.getEnumType(oL)
      }, {
        no: 11,
        name: "fallback_phase_label",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "start_time",
        kind: "message",
        T: Fs
      }, {
        no: 9,
        name: "end",
        kind: "message",
        T: Efs,
        opt: !0
      }, {
        no: 5,
        name: "logs",
        kind: "message",
        T: hPi,
        repeated: !0
      }, {
        no: 6,
        name: "status",
        kind: "message",
        T: xfs,
        opt: !0
      }, {
        no: 7,
        name: "call_to_action",
        kind: "message",
        T: bHa,
        opt: !0
      }, {
        no: 8,
        name: "span_state",
        kind: "message",
        T: Ifs
      }]), Efs = x.makeMessageType("aiserver.v1.WaterfallSpanEnd", () => [{
        no: 1,
        name: "timestamp",
        kind: "message",
        T: Fs
      }, {
        no: 2,
        name: "end_status",
        kind: "enum",
        T: x.getEnumType(xqt)
      }]), Ifs = x.makeMessageType("aiserver.v1.SpanState", () => [{
        no: 1,
        name: "git_repos_setup",
        kind: "message",
        T: p0l,
        oneof: "span_state"
      }, {
        no: 2,
        name: "git_repo_setup",
        kind: "message",
        T: m0l,
        oneof: "span_state"
      }]), p0l = x.makeMessageType("aiserver.v1.GitReposSetupSpanState", []), m0l = x.makeMessageType("aiserver.v1.GitRepoSetupSpanState", () => [{
        no: 1,
        name: "repo_display_name",
        kind: "scalar",
        T: 9
      }]), hPi = x.makeMessageType("aiserver.v1.WaterfallSpanLog", () => [{
        no: 1,
        name: "timestamp",
        kind: "message",
        T: Fs
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "level",
        kind: "enum",
        T: x.getEnumType(MFe)
      }]), xfs = x.makeMessageType("aiserver.v1.WaterfallSpanStatus", () => [{
        no: 1,
        name: "timestamp",
        kind: "message",
        T: Fs
      }, {
        no: 2,
        name: "status_type",
        kind: "enum",
        T: x.getEnumType(UCt)
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }]);
    }
  });
function o$f() {
  return new Cfs({
    spans: []
  });
}
function a$f(t, e) {
  switch (e.update.case) {
    case "spanStart":
      return eg0(t, e.update.value, e.timestamp);
    case "spanEnd":
      return tg0(t, e.update.value, e.timestamp);
    case "spanLog":
      return ng0(t, e.update.value);
    case "spanStatusUpdate":
      return ig0(t, e.update.value);
    case "spanUpdate":
      return rg0(t, e.update.value);
    case "sentinel":
      return kIt(t);
    case void 0:
      return kIt(t);
  }
}
function eg0(t, e, n) {
  return e.spanId === "" ? kIt(t) : pPi(t, e.spanId, i => (i.parentSpanId = e.parentSpanId, i.phaseType = e.phaseType, i.fallbackPhaseLabel = e.fallbackPhaseLabel, i.startTime = n, i.end = void 0, i.logs = [], i.status = void 0, i.callToAction = void 0, i.spanState = og0(e) ?? i.spanState, i));
}
function tg0(t, e, n) {
  return e.spanId === "" ? kIt(t) : pPi(t, e.spanId, i => (i.end = new Efs({
    timestamp: n,
    endStatus: e.endStatus
  }), i));
}
function ng0(t, e) {
  return e.spanId === "" ? kIt(t) : pPi(t, e.spanId, n => (n.logs = [...n.logs, new hPi({
    timestamp: e.timestamp,
    message: e.message,
    level: e.level
  })], n));
}
function ig0(t, e) {
  return e.spanId === "" ? kIt(t) : pPi(t, e.spanId, n => (n.status = new xfs({
    timestamp: e.timestamp,
    message: e.message,
    statusType: e.statusType
  }), n.callToAction = e.callToAction === void 0 ? void 0 : l$f(e.callToAction), n));
}
function rg0(t, e) {
  if (e.spanId === "") return kIt(t);
  switch (e.spanUpdate.case) {
    case "genericLog":
      return sg0(t, e.spanId, e.spanUpdate.value);
    case void 0:
      return kIt(t);
  }
}
function sg0(t, e, n) {
  return pPi(t, e, i => (i.logs = [...i.logs, new hPi({
    timestamp: n.timestamp,
    message: n.message,
    level: n.level
  })], i));
}
function pPi(t, e, n) {
  let i = !1;
  const r = t.spans.map(s => s.spanId !== e ? f0l(s) : (i = !0, n(f0l(s))));
  return i || r.push(n(new Tfs({
    spanId: e
  }))), new Cfs({
    spans: r
  });
}
function og0(t) {
  switch (t.spanDetails.case) {
    case "gitReposSetup":
      return new Ifs({
        spanState: {
          case: "gitReposSetup",
          value: new p0l()
        }
      });
    case "gitRepoSetup":
      return new Ifs({
        spanState: {
          case: "gitRepoSetup",
          value: new m0l({
            repoDisplayName: t.spanDetails.value.repoDisplayName
          })
        }
      });
    case void 0:
      return;
  }
}
function kIt(t) {
  return new Cfs({
    spans: t.spans.map(f0l)
  });
}
function f0l(t) {
  return new Tfs({
    spanId: t.spanId,
    parentSpanId: t.parentSpanId,
    phaseType: t.phaseType,
    fallbackPhaseLabel: t.fallbackPhaseLabel,
    startTime: t.startTime,
    end: t.end === void 0 ? void 0 : new Efs({
      timestamp: t.end.timestamp,
      endStatus: t.end.endStatus
    }),
    logs: t.logs.map(e => new hPi({
      timestamp: e.timestamp,
      message: e.message,
      level: e.level
    })),
    status: t.status === void 0 ? void 0 : new xfs({
      timestamp: t.status.timestamp,
      message: t.status.message,
      statusType: t.status.statusType
    }),
    callToAction: t.callToAction === void 0 ? void 0 : l$f(t.callToAction),
    spanState: t.spanState?.clone()
  });
}
function l$f(t) {
  return t.clone();
}
var ag0 = L({
  "waterfallStateReducer.js"() {
    "use strict";

    E(), Jf0();
  }
});
function wPn(t) {
  return Fs.fromDate(new Date(d$f + t));
}
function EX(t, e, n) {
  return {
    atMs: e,
    update: new Aqt({
      timestamp: wPn(e),
      update: {
        case: "spanStart",
        value: new fHa({
          spanId: t,
          parentSpanId: n,
          phaseType: u$f[t] ?? oL.UNSPECIFIED
        })
      }
    })
  };
}
function IX(t, e, n = xqt.SUCCESS) {
  return {
    atMs: e,
    update: new Aqt({
      timestamp: wPn(e),
      update: {
        case: "spanEnd",
        value: new gHa({
          spanId: t,
          endStatus: n
        })
      }
    })
  };
}
function c$f(t, e, n, i) {
  return {
    atMs: e,
    update: new Aqt({
      timestamp: wPn(e),
      update: {
        case: "spanStatusUpdate",
        value: new _Ha({
          spanId: t,
          timestamp: wPn(e),
          statusType: n,
          message: i
        })
      }
    })
  };
}
function M2(t, e, n, i = MFe.INFO) {
  return {
    atMs: e,
    update: new Aqt({
      timestamp: wPn(e),
      update: {
        case: "spanLog",
        value: new vHa({
          spanId: t,
          timestamp: wPn(e),
          message: n,
          level: i
        })
      }
    })
  };
}
function lg0() {
  return [EX(pU, 0), EX("createCloudWorkspace", 0, pU), M2("createCloudWorkspace", 100, "$ python3 -u scripts/setup/cloud_mini_init.py --allocate-workspace"), M2("createCloudWorkspace", 250, "Requesting cloud workspace capacity"), M2("createCloudWorkspace", 450, "Starting Docker service..."), M2("createCloudWorkspace", 550, " * Starting Docker: docker"), M2("createCloudWorkspace", 650, "   ...done."), M2("createCloudWorkspace", 750, "Waiting for Docker to be accessible..."), M2("createCloudWorkspace", 850, "Docker is accessible"), M2("createCloudWorkspace", 950, "Docker start command completed for cloud environment (ready=true)"), IX("createCloudWorkspace", 1e3), EX("restoreWorkspaceFiles", 1e3, pU), M2("restoreWorkspaceFiles", 1100, "$ python3 -u scripts/setup/cloud_mini_init.py --restore-workspace"), M2("restoreWorkspaceFiles", 1250, "Checking workspace snapshot cache"), M2("restoreWorkspaceFiles", 1450, "Restoring filesystem into /workspace"), M2("restoreWorkspaceFiles", 1600, "Hydrating repo files from remote checkpoint"), M2("restoreWorkspaceFiles", 1750, "Writing Cursor project metadata to /home/ubuntu/.cursor/projects/workspace"), M2("restoreWorkspaceFiles", 1850, "Creating /opt/cursor/artifacts/assets"), M2("restoreWorkspaceFiles", 1950, "Workspace restore completed"), IX("restoreWorkspaceFiles", 2e3), EX("setUpRepository", 2e3, pU), M2("setUpRepository", 2300, "$ git fetch --depth=1 origin"), M2("setUpRepository", 2600, "$ git checkout HEAD"), IX("setUpRepository", 3e3), EX("startAgentServices", 3e3, pU), IX("startAgentServices", 4e3), EX("installDependencies", 4e3, pU), M2("installDependencies", 4300, "$ pnpm install --frozen-lockfile"), M2("installDependencies", 4600, "Packages: +1423"), IX("installDependencies", 5e3), EX("runWorkspaceSetup", 5e3, pU), M2("runWorkspaceSetup", 5300, "$ ./scripts/setup.sh"), IX("runWorkspaceSetup", 6e3), EX("installExtensions", 6e3, pU), IX("installExtensions", 6600), EX("completeSetup", 6600, pU), IX("completeSetup", 7600), IX(pU, 8e3)];
}