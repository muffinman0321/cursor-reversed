function W4_(e, t) {
  const n = e.fixupModelConfigForCurrentFlag(t),
    i = e.resolveCloudMaxMode(n),
    r = {
      ...n,
      maxMode: i
    },
    s = r.selectedModels?.[0];
  if (s === void 0) return {
    effectiveModelConfig: r,
    requestedModel: void 0
  };
  const o = e.resolveModelParametersForSubmission(s.modelId, s.parameters, i);
  return {
    effectiveModelConfig: r,
    requestedModel: new LM({
      modelId: s.modelId,
      maxMode: i,
      parameters: o.map(a => new NM({
        id: a.id,
        value: a.value
      }))
    })
  };
}
async function NFo(e, t, n) {
  const {
    effectiveModelConfig: i,
    requestedModel: r
  } = W4_(e, n);
  return r !== void 0 ? {
    requestedModel: r,
    legacyModelDetails: void 0
  } : {
    requestedModel: void 0,
    legacyModelDetails: await G4_(t, i)
  };
}
async function G4_(e, t) {
  const n = await e.getModelDetails({
    specificModelField: "background-composer"
  });
  return t.modelName && (n.modelName = t.modelName), n.maxMode = t.maxMode, n;
}
var j4_ = W({
    "cloudAgentModelUtils.js"() {
      "use strict";

      I(), mi(), Dq(), Wit();
    }
  }),
  zqh,
  Kqh,
  V4_ = W({
    "cloudConversationPromptTurns.js"() {
      "use strict";

      I(), Md(), h9(), MKt(), zqh = 64, Kqh = class {
        constructor(e, t, n) {
          this._getLedger = e, this._readCachedBlob = t, this._onError = n, this._isPromptByTurnKey = new Map(), this._listeners = new Set(), this._version = 0, this._running = !1, this._resumed = !1;
        }
        countBefore(e) {
          const t = this._read(),
            n = this._getLedger();
          if (t === void 0 || n === void 0) return 0;
          let i = t.promptTurns.length;
          for (let r = t.windowStart; e !== void 0 && r < n.turns.length; r++) {
            const s = k4(n.turns[r]);
            if (s === e) return i;
            const o = this._isPromptByTurnKey.get(s);
            if (o === void 0) break;
            i += o ? 1 : 0;
          }
          return t.promptTurns.length;
        }
        turnIndexOf(e) {
          return this._read()?.promptTurns[e];
        }
        subscribe(e) {
          return this._listeners.add(e), this.resume(), () => {
            this._listeners.delete(e);
          };
        }
        resume() {
          this._resumed = !0, this._run();
        }
        _read() {
          const e = this._getLedger();
          if (e === void 0) return;
          const {
              turns: t,
              floor: n,
              windowStart: i
            } = e,
            r = this._snapshot,
            s = r?.turns === t && r.windowStart === i;
          if (s && r.version === this._version) return r;
          let o = s ? r.classifiedFrom : i;
          const a = [];
          for (; o > n;) {
            const c = this._isPromptByTurnKey.get(k4(t[o - 1]));
            if (c === void 0) break;
            o--, c && a.push(o - n);
          }
          return this._snapshot = {
            turns: t,
            windowStart: i,
            version: this._version,
            classifiedFrom: o,
            promptTurns: [...a.reverse(), ...(s ? r.promptTurns : [])]
          }, this._snapshot;
        }
        async _isPromptTurn(e) {
          const t = await this._readCachedBlob(e);
          if (t === void 0) return;
          const n = LG.fromBinary(t).turn;
          if (n.case !== "agentConversationTurn" || n.value.userMessage.length === 0) return !1;
          const i = await this._readCachedBlob(n.value.userMessage);
          return i === void 0 ? void 0 : q2h(o0.fromBinary(i));
        }
        async _run() {
          if (!this._running) {
            this._running = !0;
            try {
              for (; this._listeners.size > 0;) {
                this._resumed = !1;
                const e = this._getLedger(),
                  t = this._read();
                if (e === void 0 || t === void 0 || t.classifiedFrom <= e.floor) return;
                const n = e.turns.slice(Math.max(e.floor, t.classifiedFrom - zqh), t.classifiedFrom),
                  i = await Promise.all(n.map(r => this._isPromptTurn(r)));
                n.forEach((r, s) => {
                  const o = i[s];
                  o !== void 0 && this._isPromptByTurnKey.set(k4(r), o);
                }), this._version++;
                for (const r of [...this._listeners]) r();
                if (i.includes(void 0) && !this._resumed) return;
              }
            } catch (e) {
              this._onError(e);
            } finally {
              this._running = !1;
            }
          }
        }
      };
    }
  });
async function q4_(e) {
  const {
    handle: t,
    hydratedConversationMap: n,
    isStale: i
  } = e;
  if (i()) return;
  const r = z4_(t, n);
  if (r.length <= sar) return [];
  const s = e.budget ?? Ler(),
    o = [];
  for (let a = 0; a < r.length; a += sar) {
    if (a > 0 && s.shouldYield() && (await s.yieldNow(), i())) {
      Yqh(t, o, n);
      return;
    }
    const c = xl(t.data.conversationMap),
      l = {};
    let u = 0;
    for (const h of r.slice(a, a + sar)) c[h] === void 0 && (l[h] = n[h], o.push(h), u++);
    u > 0 && t.setData("conversationMap", l);
  }
  return o;
}
function Yqh(e, t, n) {
  if (t.length === 0) return;
  const i = xl(e.data.conversationMap),
    r = Xqh(e),
    s = {};
  let o = 0;
  for (const a of t) !r.has(a) && i[a] === n[a] && (s[a] = void 0, o++);
  o > 0 && e.setData("conversationMap", s);
}
function z4_(e, t) {
  const n = xl(e.data.conversationMap),
    i = Xqh(e),
    r = [];
  for (const s of Object.keys(t)) n[s] === void 0 && !i.has(s) && r.push(s);
  return r;
}
function Xqh(e) {
  const t = new Set();
  for (const n of xl(e.data.fullConversationHeadersOnly)) t.add(n.bubbleId);
  return t;
}
var sar,
  K4_ = W({
    "cloudAgentHydratedBubbleLanding.js"() {
      "use strict";

      I(), zy(), dH(), sar = 64;
    }
  });
async function Y4_(e, t, n, i, r, s) {
  const o = zn(),
    a = new AbortController(),
    c = r ? AbortSignal.any([r, a.signal]) : a.signal,
    l = n.beginWriteFence(e);
  try {
    const u = await n.listBlobs(e);
    if (c.aborted) return;
    const h = await t.backgroundComposerClient();
    if (c.aborted) return;
    const p = Q6h(u),
      g = i4h(s, {
        disableExposureLog: !0
      }),
      f = h.streamConversation(new GOn({
        bcId: e,
        purpose: NOn.PREWARM,
        filterHeavyStepData: !0,
        shouldSendPrefetchedBlobsFirst: !0,
        prefetchOnlyLastStepPerTurn: !0,
        maxBlobsAfterPrefetch: 30,
        ...r4h(g),
        preFetchedBlobIds: p.preFetchedBlobIds,
        preFetchedBlobFilter: p.preFetchedBlobFilter
      }), {
        signal: c,
        headers: od(o)
      });
    for await (const v of f) {
      if (c.aborted) return;
      switch (v.message.case) {
        case "prefetchedBlobs":
          Zqh(e, n, v.message.value.preFetchedBlobs, l);
          break;
        case "initialState":
          {
            Zqh(e, n, v.message.value.preFetchedBlobs, l);
            const b = v.message.value.cloudAgentState,
              y = b?.conversationState ?? new ig(),
              w = b?.lastInteractionUpdateOffsetKey;
            if (w) {
              const E = await n.getPersistedOffsetKey(e).catch(() => {});
              if (c.aborted) return;
              E !== void 0 && n.armStateOffsetWatermark({
                agentId: e,
                offsetKey: E,
                fence: l
              }), E !== void 0 && MZ(w, E) < 0 ? i.info("background_composer", "prefetchAndCacheConversation: skipping save, cache holds a newer offsetKey", {
                bcId: e,
                requestId: o
              }) : n.saveState(e, y, w, l);
            }
            i.info("background_composer", "prefetchAndCacheConversation: got initial state, returning", {
              bcId: e,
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
            const b = v.message;
            break;
          }
      }
    }
  } finally {
    a.abort();
  }
}
function Zqh(e, t, n, i) {
  for (const r of n) t.setBlob(e, r.id, r.value, i);
}
var X4_ = W({
  "cloudAgentStreamPrefetch.js"() {
    "use strict";

    I(), Rp(), Md(), eo(), Cw(), b1t(), J6h(), c4n();
  }
});
function Z4_(e, t) {
  if (e?.status === void 0 || mT(e.status)) return !1;
  const n = Math.max(e.rowUpdatedAtMs ?? 0, e.updatedAt ?? 0, e.lastMessageActivityAtMs ?? 0);
  return n > 0 && n + ezh <= t;
}
var Qqh,
  Jqh,
  ezh,
  tzh,
  nzh,
  izh,
  rzh,
  Q4_ = W({
    "cloudAgentPrewarmReference.js"() {
      "use strict";

      I(), ro(), gn(), we(), Bv(), lpe(), X4_(), Qqh = 300 * 1e3, Jqh = 300 * 1e3, ezh = 300 * 1e3, tzh = 3, nzh = class {
        constructor(e = tzh) {
          if (this.maxConcurrency = e, this.queued = [], this.running = 0, this.nextSequence = 0, this.disposed = !1, e < 1) throw new Error("Cloud agent prewarm concurrency must be positive");
        }
        schedule(e, t) {
          if (this.disposed) throw new Error("Cloud agent prewarm scheduler has been disposed");
          const n = {
            sequence: this.nextSequence++,
            priority: e,
            run: t
          };
          return this.queued.push(n), this.consume(), en(() => {
            const i = this.queued.indexOf(n);
            i !== -1 && this.queued.splice(i, 1);
          });
        }
        consume() {
          for (; !this.disposed && this.running < this.maxConcurrency && this.queued.length > 0;) {
            let e = 0;
            for (let i = 1; i < this.queued.length; i++) {
              const r = this.queued[i],
                s = this.queued[e];
              (r.priority > s.priority || r.priority === s.priority && r.sequence < s.sequence) && (e = i);
            }
            const [t] = this.queued.splice(e, 1);
            this.running++;
            let n;
            try {
              n = t.run();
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
      }, izh = class extends K5e {
        constructor(e, t) {
          super(), this.createReference = e, this.activeReferences = new Set(), this.referencedObjectsByAgentId = new Map(), this.pendingDisposals = new Map(), this.pendingDisposalTimers = new fo(), this.cacheClearListener = t(() => this.disposeAll());
        }
        createReferencedObject(e) {
          const t = this.pendingDisposals.get(e);
          if (t !== void 0) return this.pendingDisposalTimers.deleteAndDispose(e), this.pendingDisposals.delete(e), this.referencedObjectsByAgentId.set(e, t), t;
          const n = this.createReference(e);
          return this.referencedObjectsByAgentId.set(e, n), n;
        }
        destroyReferencedObject(e, t) {
          this.pendingDisposals.set(e, t), this.pendingDisposalTimers.set(e, nl(() => {
            this.pendingDisposals.get(e) === t && (this.pendingDisposals.delete(e), this.pendingDisposalTimers.deleteAndDispose(e), this.referencedObjectsByAgentId.get(e) === t && this.referencedObjectsByAgentId.delete(e), t.dispose());
          }, 0));
        }
        acquireDisposable(e) {
          const t = this.acquire(e);
          this.activeReferences.add(t);
          let n = !1;
          return {
            dispose: () => {
              n || (n = !0, this.activeReferences.delete(t), t.dispose());
            }
          };
        }
        cancelPrefetch(e) {
          this.referencedObjectsByAgentId.get(e)?.cancelPrefetch();
        }
        preemptHeavyPrefetches(e) {
          for (const [t, n] of this.referencedObjectsByAgentId) t !== e && n.preemptHeavyPrefetch();
        }
        disposeAll() {
          for (const e of [...this.activeReferences]) e.dispose();
          this.activeReferences.clear();
          for (const [e, t] of this.pendingDisposals) this.pendingDisposalTimers.deleteAndDispose(e), this.referencedObjectsByAgentId.get(e) === t && this.referencedObjectsByAgentId.delete(e), t.dispose();
          this.pendingDisposals.clear(), this.pendingDisposalTimers.clearAndDisposeAll(), this.referencedObjectsByAgentId.clear();
        }
        dispose() {
          this.cacheClearListener.dispose(), this.disposeAll(), this.pendingDisposalTimers.dispose();
        }
      }, rzh = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
          super(), this.agentId = e, this.aiService = t, this.cloudAgentCacheService = n, this.structuredLogService = i, this.prStatePoller = r, this.cursorServerUrlWarmupService = s, this.getConnectionTokenAgentId = o, this.getCloudAgent = a, this.hasServerAgentList = c, this.prewarmScheduler = l, this.focus = u, this.onDidPrefetchConversationState = h, this.experimentService = p, this.disposed = !1, this.prefetchScheduledTask = this._register(new on()), this.prefetchPollTimer = this._register(new CI()), this.missedPollWhileUnfocused = !1, this.ensureConnectionToken(), this.startPrefetch(), this.prefetchPollTimer.cancelAndSet(() => this.onPollTick(), Jqh, rn), this._register(u.onDidChangeFocus(g => this.onDidChangeFocus(g)));
        }
        onPollTick() {
          this.focus.hasFocus ? this.startPrefetch() && (this.missedPollWhileUnfocused = !1) : this.missedPollWhileUnfocused = !0;
        }
        onDidChangeFocus(e) {
          e && this.missedPollWhileUnfocused && this.startPrefetch() && (this.missedPollWhileUnfocused = !1);
        }
        ensureConnectionToken() {
          this.cursorServerUrlWarmupService.ensureConnectionToken(this.getConnectionTokenAgentId(), {
            usePrivateWorker: this.getCloudAgent()?.usePrivateWorker
          });
        }
        async isUnchangedSince(e) {
          return (await this.hasServerAgentList()) && Z4_(this.getCloudAgent(), e);
        }
        async prefetchIfStale(e) {
          const t = await this.cloudAgentCacheService.getStateSavedAt(this.agentId).catch(() => {});
          if (e.signal.aborted) return;
          const n = t !== void 0 && (await this.isUnchangedSince(t)),
            i = t === void 0 || Date.now() - t > Qqh && !n;
          if (e.signal.aborted) return;
          const r = this.getCloudAgent();
          await Lm.settled([i ? Y4_(this.agentId, this.aiService, this.cloudAgentCacheService, this.structuredLogService, e.signal, this.experimentService) : Promise.resolve(), n ? Promise.resolve() : this.prStatePoller.prefetch(this.agentId, r?.prUrl, r?.branchName, e.signal)]), !this.disposed && this.onDidPrefetchConversationState();
        }
        async runPrefetch(e) {
          try {
            await this.prefetchIfStale(e);
          } catch (t) {
            if (!e.signal.aborted) {
              const n = {
                agentId: this.agentId,
                error: t instanceof Error ? t : void 0
              };
              mko(t) === "debug" ? this.structuredLogService.debug("background_composer", "CloudAgentRepository: prefetch failed", n) : this.structuredLogService.warn("background_composer", "CloudAgentRepository: prefetch failed", n);
            }
          } finally {
            this.prefetchAbortController === e && (this.prefetchScheduledTask.clear(), this.prefetchAbortController = void 0);
          }
        }
        startPrefetch() {
          if (this.disposed || this.prefetchAbortController !== void 0) return !1;
          const e = new AbortController();
          this.prefetchAbortController = e;
          const t = this.getCloudAgent(),
            n = t?.updatedAt ?? t?.createdAt ?? 0;
          return this.prefetchScheduledTask.value = this.prewarmScheduler.schedule(n, () => this.runPrefetch(e)), !0;
        }
        cancelPrefetch() {
          const e = this.prefetchAbortController;
          e && (this.prefetchScheduledTask.clear(), e.abort(), this.prefetchAbortController = void 0);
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
function OFo(e) {
  return Woe(e) !== void 0;
}
function J4_(e, t) {
  const n = Object.keys(e);
  return n.length !== Object.keys(t).length ? !1 : n.every(i => {
    const r = e[i],
      s = t[i];
    return r === s ? !0 : typeof r == "object" && typeof s == "object" && r !== null && s !== null && JSON.stringify(r) === JSON.stringify(s);
  });
}
function eU_(e) {
  const {
      existingMap: t,
      existingHeaders: n,
      nextMap: i,
      nextHeaders: r
    } = e,
    s = sM_(t, i);
  if (!e.upsertKeyedRows) return {
    replacedEntries: s,
    reconciledEntries: {},
    retiredBubbleIds: [],
    headers: r
  };
  const o = {},
    a = {};
  for (const [p, g] of Object.entries(s)) t[p] !== void 0 && OFo(p) ? a[p] = g : o[p] = g;
  const c = new Map();
  for (const p of n) c.set(p.bubbleId, p);
  const l = new Set(),
    u = r.map(p => {
      l.add(p.bubbleId);
      const g = c.get(p.bubbleId);
      return g !== void 0 && OFo(p.bubbleId) && J4_(g, p) ? g : p;
    }),
    h = n.filter(p => !l.has(p.bubbleId) && i[p.bubbleId] === void 0 && OFo(p.bubbleId)).map(p => p.bubbleId);
  return {
    replacedEntries: o,
    reconciledEntries: a,
    retiredBubbleIds: h,
    headers: u
  };
}
function tU_(e, t) {
  e.setData("conversationMap", t.replacedEntries);
  for (const [n, i] of Object.entries(t.reconciledEntries)) e.setData("conversationMap", n, uCi(i, {
    key: "bubbleId",
    merge: !0
  }));
  for (const n of t.retiredBubbleIds) e.setData("conversationMap", n, void 0);
  e.setData("fullConversationHeadersOnly", t.headers);
}
var nU_ = W({
    "cloudCheckpointConversationWrite.js"() {
      "use strict";

      I(), zy(), Vnt(), lpe();
    }
  }),
  oar,
  szh,
  FFo = W({
    "connectionTokenProviderService.js"() {
      "use strict";

      I(), we(), Nhe(), Mn(), nt(), oar = Zu("connectionTokenProviderService"), szh = class extends Ee {
        constructor() {
          super(...arguments), this.handler = new S8();
        }
        registerHandler(e) {
          return this.handler.set(e);
        }
        async getOrCreateConnectionToken(e, t) {
          return (await zg(this.handler)).getOrCreateConnectionToken(e, t);
        }
        async getOrCreateCursorServerUrl(e, t, n = !0) {
          return (await zg(this.handler)).getOrCreateCursorServerUrl(e, t, n);
        }
        async peekCursorServerUrl(e, t) {
          return (await zg(this.handler)).peekCursorServerUrl(e, t);
        }
      }, un(oar, szh, 1, 1);
    }
  });
function iU_(e) {
  try {
    const t = JSON.parse(e);
    if (!t || typeof t != "object") return {};
    const n = {};
    for (const [i, r] of Object.entries(t)) r && typeof r == "object" && typeof r.commit == "string" && typeof r.failedAtMs == "number" && (n[i] = {
      commit: r.commit,
      failedAtMs: r.failedAtMs,
      machineKind: r.machineKind === "worker" ? "worker" : "pod"
    });
    return n;
  } catch {
    return {};
  }
}
function rU_(e) {
  return e instanceof Error && ("code" in e && e.code === ps.NotFound || e.message.startsWith("[not_found]"));
}
var aar,
  car,
  ozh,
  azh,
  czh,
  lar,
  uar,
  BFo = W({
    "cursorServerUrlWarmupService.js"() {
      "use strict";

      I(), fm(), gn(), we(), Mn(), nt(), Xa(), Vn(), em(), FFo(), eh(), Bv(), bQi(), aar = "cloudAgentRepository.cursorServerUrlWarmup.failuresByAgent", car = 15e3, ozh = 4, azh = class extends Error {
        constructor(e, t) {
          super(`Cursor server URL warmup for ${e} skipped after a recent failure; retry after ${t}ms.`), this.name = "CursorServerUrlWarmupThrottledError";
        }
      }, czh = class extends Error {
        constructor(e, t) {
          super(`Cursor server URL warmup for ${e} skipped: ${t}.`), this.name = "CursorServerUrlWarmupSkippedError";
        }
      }, lar = vn("cursorServerUrlWarmupService"), uar = class extends Ee {
        constructor(e, t, n, i, r) {
          super(), this.productService = e, this.connectionTokenProviderService = t, this.storageService = n, this.structuredLogService = i, this.aiService = r, this.machineProbes = this._register(new pA(ozh)), this.pendingMachineProbes = new Map(), this._loggedSkippedFailures = new Set();
        }
        async ensureConnectionToken(e, t) {
          const n = this.productService.commit ?? this.productService.nightlyCommit;
          if (!n) return;
          const i = this._readFailureForAgent(e);
          if (i?.commit === n && (t?.retryAfterFailure !== !0 || Date.now() - i.failedAtMs < car)) {
            const s = `${e}@${i.failedAtMs}`;
            if (this._loggedSkippedFailures.has(s) || (this._loggedSkippedFailures.add(s), this.structuredLogService.info("background_composer", `CursorServerUrlWarmup: skipping warmup after previous failure for ${e}`, {
              agentId: e,
              commit: n,
              failedAtMs: i.failedAtMs,
              retryAfterFailure: t?.retryAfterFailure === !0,
              retryAfterMs: car
            })), uko(e, i.machineKind), t?.throwOnFailure === !0 && i.machineKind !== "worker") throw new azh(e, car);
            return;
          }
          const r = await this._classifyMachine(e, n, t?.usePrivateWorker);
          if (r === "unknown" || r === "worker-without-cursor-server") {
            const s = r === "unknown" ? "GetMachine did not report where the agent runs" : "the worker cannot serve cursor-server";
            if (this.structuredLogService.info("background_composer", `CursorServerUrlWarmup: skipping warmup for ${e}; ${s}`, {
              agentId: e,
              commit: n,
              machineKind: r
            }), t?.throwOnFailure === !0 && r === "unknown") throw new czh(e, s);
            return;
          }
          try {
            r === "worker" ? await (await this.aiService.backgroundComposerClient()).warmCursorServerDownload({
              bcId: e,
              commit: n
            }) : await this.connectionTokenProviderService.getOrCreateCursorServerUrl(e, n, !0), this._clearFailureForAgent(e);
          } catch (s) {
            if (this._recordFailureForAgent(e, n, r), kQi(s) || this.structuredLogService.warn("background_composer", r === "worker" ? `CursorServerUrlWarmup: WarmCursorServerDownload failed for worker-backed ${e}` : `CursorServerUrlWarmup: Shared GetCursorServerUrl failed for ${e}`, s instanceof Error ? s : void 0), t?.throwOnFailure === !0 && r === "pod" && !rU_(s)) throw s;
          }
        }
        async resolveWorkerWorkspaceRootPath(e, t) {
          const n = PBn(e);
          if (n !== void 0) return n;
          if (DBn(e) !== "pod") return await op(this._probeMachine(e), t.timeoutMs), PBn(e);
        }
        async resolveMachineKind(e) {
          const t = DBn(e);
          if (t !== void 0) return t;
          const n = await this._probeMachine(e);
          return n === "unknown" ? void 0 : n;
        }
        async _classifyMachine(e, t, n) {
          const i = await this._readMachineKind(e, t, n);
          return i !== "unknown" && uko(e, i), i;
        }
        async _readMachineKind(e, t, n) {
          if (n === !1) return "pod";
          const i = await this.connectionTokenProviderService.peekCursorServerUrl(e, t);
          return i !== void 0 ? i.upgradePath ? "worker" : "pod" : this._probeMachine(e);
        }
        _probeMachine(e) {
          const t = this.pendingMachineProbes.get(e);
          if (t !== void 0) return t;
          const n = this.machineProbes.queue(() => this._resolveMachineKind(e)).then(i => (i !== "unknown" && uko(e, i), i)).finally(() => {
            this.pendingMachineProbes.delete(e);
          });
          return this.pendingMachineProbes.set(e, n), n;
        }
        async _resolveMachineKind(e) {
          try {
            const n = await (await this.aiService.backgroundComposerClient()).getMachine({
              bcId: e
            });
            return oc_(e, ic_(n.machine)), nc_(n.machine);
          } catch (t) {
            return kQi(t) || this.structuredLogService.warn("background_composer", `CursorServerUrlWarmup: GetMachine failed for ${e}`, t instanceof Error ? t : void 0), "unknown";
          }
        }
        releaseAgent(e) {
          this._clearFailureForAgent(e);
        }
        _readFailureForAgent(e) {
          return this._readFailuresByAgent()[e];
        }
        _recordFailureForAgent(e, t, n) {
          const i = this._readFailuresByAgent();
          i[e] = {
            commit: t,
            failedAtMs: Date.now(),
            machineKind: n
          }, this._writeFailuresByAgent(i);
        }
        _clearFailureForAgent(e) {
          const t = this._readFailuresByAgent();
          Object.hasOwn(t, e) && (delete t[e], this._writeFailuresByAgent(t));
        }
        _readFailuresByAgent() {
          const e = this.storageService.get(aar, 0);
          if (!e) return this._failuresByAgentCache = void 0, {};
          if (this._failuresByAgentCache?.raw === e) return this._failuresByAgentCache.failures;
          const t = iU_(e);
          return this._failuresByAgentCache = {
            raw: e,
            failures: t
          }, t;
        }
        _writeFailuresByAgent(e) {
          if (Object.keys(e).length === 0) {
            this._failuresByAgentCache = void 0, this.storageService.remove(aar, 0);
            return;
          }
          const t = JSON.stringify(e);
          this._failuresByAgentCache = {
            raw: t,
            failures: e
          }, this.storageService.store(aar, t, 0, 1);
        }
      }, uar = re([C(0, Ko), C(1, oar), C(2, _n), C(3, Yh), C(4, ju)], uar), un(lar, uar, 1);
    }
  }),
  dar,
  har,
  par,
  mar,
  UFo,
  $Fo,
  nUn,
  gar,
  sU_ = W({
    "waterfall_state_pb.js"() {
      "use strict";

      I(), yi(), j2n(), dar = S.makeMessageType("aiserver.v1.WaterfallState", () => [{
        no: 1,
        name: "spans",
        kind: "message",
        T: har,
        repeated: !0
      }]), har = S.makeMessageType("aiserver.v1.WaterfallSpan", () => [{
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
        T: S.getEnumType(OM)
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
        T: Mr
      }, {
        no: 9,
        name: "end",
        kind: "message",
        T: par,
        opt: !0
      }, {
        no: 5,
        name: "logs",
        kind: "message",
        T: nUn,
        repeated: !0
      }, {
        no: 6,
        name: "status",
        kind: "message",
        T: gar,
        opt: !0
      }, {
        no: 7,
        name: "call_to_action",
        kind: "message",
        T: Too,
        opt: !0
      }, {
        no: 8,
        name: "span_state",
        kind: "message",
        T: mar
      }]), par = S.makeMessageType("aiserver.v1.WaterfallSpanEnd", () => [{
        no: 1,
        name: "timestamp",
        kind: "message",
        T: Mr
      }, {
        no: 2,
        name: "end_status",
        kind: "enum",
        T: S.getEnumType(zwt)
      }]), mar = S.makeMessageType("aiserver.v1.SpanState", () => [{
        no: 1,
        name: "git_repos_setup",
        kind: "message",
        T: UFo,
        oneof: "span_state"
      }, {
        no: 2,
        name: "git_repo_setup",
        kind: "message",
        T: $Fo,
        oneof: "span_state"
      }]), UFo = S.makeMessageType("aiserver.v1.GitReposSetupSpanState", []), $Fo = S.makeMessageType("aiserver.v1.GitRepoSetupSpanState", () => [{
        no: 1,
        name: "repo_display_name",
        kind: "scalar",
        T: 9
      }]), nUn = S.makeMessageType("aiserver.v1.WaterfallSpanLog", () => [{
        no: 1,
        name: "timestamp",
        kind: "message",
        T: Mr
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "level",
        kind: "enum",
        T: S.getEnumType(dTe)
      }]), gar = S.makeMessageType("aiserver.v1.WaterfallSpanStatus", () => [{
        no: 1,
        name: "timestamp",
        kind: "message",
        T: Mr
      }, {
        no: 2,
        name: "status_type",
        kind: "enum",
        T: S.getEnumType(Ttt)
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }]);
    }
  });
function lzh() {
  return new dar({
    spans: []
  });
}
function uzh(e, t) {
  switch (t.update.case) {
    case "spanStart":
      return oU_(e, t.update.value, t.timestamp);
    case "spanEnd":
      return aU_(e, t.update.value, t.timestamp);
    case "spanLog":
      return cU_(e, t.update.value);
    case "spanStatusUpdate":
      return lU_(e, t.update.value);
    case "spanUpdate":
      return uU_(e, t.update.value);
    case "sentinel":
      return drt(e);
    case void 0:
      return drt(e);
  }
}
function oU_(e, t, n) {
  return t.spanId === "" ? drt(e) : iUn(e, t.spanId, i => (i.parentSpanId = t.parentSpanId, i.phaseType = t.phaseType, i.fallbackPhaseLabel = t.fallbackPhaseLabel, i.startTime = n, i.end = void 0, i.logs = [], i.status = void 0, i.callToAction = void 0, i.spanState = hU_(t) ?? i.spanState, i));
}
function aU_(e, t, n) {
  return t.spanId === "" ? drt(e) : iUn(e, t.spanId, i => (i.end = new par({
    timestamp: n,
    endStatus: t.endStatus
  }), i));
}
function cU_(e, t) {
  return t.spanId === "" ? drt(e) : iUn(e, t.spanId, n => (n.logs = [...n.logs, new nUn({
    timestamp: t.timestamp,
    message: t.message,
    level: t.level
  })], n));
}
function lU_(e, t) {
  return t.spanId === "" ? drt(e) : iUn(e, t.spanId, n => (n.status = new gar({
    timestamp: t.timestamp,
    message: t.message,
    statusType: t.statusType
  }), n.callToAction = t.callToAction === void 0 ? void 0 : dzh(t.callToAction), n));
}
function uU_(e, t) {
  if (t.spanId === "") return drt(e);
  switch (t.spanUpdate.case) {
    case "genericLog":
      return dU_(e, t.spanId, t.spanUpdate.value);
    case void 0:
      return drt(e);
  }
}
function dU_(e, t, n) {
  return iUn(e, t, i => (i.logs = [...i.logs, new nUn({
    timestamp: n.timestamp,
    message: n.message,
    level: n.level
  })], i));
}
function iUn(e, t, n) {
  let i = !1;
  const r = e.spans.map(s => s.spanId !== t ? HFo(s) : (i = !0, n(HFo(s))));
  return i || r.push(n(new har({
    spanId: t
  }))), new dar({
    spans: r
  });
}
function hU_(e) {
  switch (e.spanDetails.case) {
    case "gitReposSetup":
      return new mar({
        spanState: {
          case: "gitReposSetup",
          value: new UFo()
        }
      });
    case "gitRepoSetup":
      return new mar({
        spanState: {
          case: "gitRepoSetup",
          value: new $Fo({
            repoDisplayName: e.spanDetails.value.repoDisplayName
          })
        }
      });
    case void 0:
      return;
  }
}
function drt(e) {
  return new dar({
    spans: e.spans.map(HFo)
  });
}
function HFo(e) {
  return new har({
    spanId: e.spanId,
    parentSpanId: e.parentSpanId,
    phaseType: e.phaseType,
    fallbackPhaseLabel: e.fallbackPhaseLabel,
    startTime: e.startTime,
    end: e.end === void 0 ? void 0 : new par({
      timestamp: e.end.timestamp,
      endStatus: e.end.endStatus
    }),
    logs: e.logs.map(t => new nUn({
      timestamp: t.timestamp,
      message: t.message,
      level: t.level
    })),
    status: e.status === void 0 ? void 0 : new gar({
      timestamp: e.status.timestamp,
      message: e.status.message,
      statusType: e.status.statusType
    }),
    callToAction: e.callToAction === void 0 ? void 0 : dzh(e.callToAction),
    spanState: e.spanState?.clone()
  });
}
function dzh(e) {
  return e.clone();
}
var pU_ = W({
  "waterfallStateReducer.js"() {
    "use strict";

    I(), sU_();
  }
});
function yYt(e) {
  return Mr.fromDate(new Date(mzh + e));
}
function _H(e, t, n) {
  return {
    atMs: t,
    update: new Kwt({
      timestamp: yYt(t),
      update: {
        case: "spanStart",
        value: new Soo({
          spanId: e,
          parentSpanId: n,
          phaseType: pzh[e] ?? OM.UNSPECIFIED
        })
      }
    })
  };
}
function bH(e, t, n = zwt.SUCCESS) {
  return {
    atMs: t,
    update: new Kwt({
      timestamp: yYt(t),
      update: {
        case: "spanEnd",
        value: new koo({
          spanId: e,
          endStatus: n
        })
      }
    })
  };
}
function hzh(e, t, n, i) {
  return {
    atMs: t,
    update: new Kwt({
      timestamp: yYt(t),
      update: {
        case: "spanStatusUpdate",
        value: new Coo({
          spanId: e,
          timestamp: yYt(t),
          statusType: n,
          message: i
        })
      }
    })
  };
}
function tI(e, t, n, i = dTe.INFO) {
  return {
    atMs: t,
    update: new Kwt({
      timestamp: yYt(t),
      update: {
        case: "spanLog",
        value: new woo({
          spanId: e,
          timestamp: yYt(t),
          message: n,
          level: i
        })
      }
    })
  };
}
function mU_() {
  return [_H(bB, 0), _H("createCloudWorkspace", 0, bB), tI("createCloudWorkspace", 100, "$ python3 -u scripts/setup/cloud_mini_init.py --allocate-workspace"), tI("createCloudWorkspace", 250, "Requesting cloud workspace capacity"), tI("createCloudWorkspace", 450, "Starting Docker service..."), tI("createCloudWorkspace", 550, " * Starting Docker: docker"), tI("createCloudWorkspace", 650, "   ...done."), tI("createCloudWorkspace", 750, "Waiting for Docker to be accessible..."), tI("createCloudWorkspace", 850, "Docker is accessible"), tI("createCloudWorkspace", 950, "Docker start command completed for cloud environment (ready=true)"), bH("createCloudWorkspace", 1e3), _H("restoreWorkspaceFiles", 1e3, bB), tI("restoreWorkspaceFiles", 1100, "$ python3 -u scripts/setup/cloud_mini_init.py --restore-workspace"), tI("restoreWorkspaceFiles", 1250, "Checking workspace snapshot cache"), tI("restoreWorkspaceFiles", 1450, "Restoring filesystem into /workspace"), tI("restoreWorkspaceFiles", 1600, "Hydrating repo files from remote checkpoint"), tI("restoreWorkspaceFiles", 1750, "Writing Cursor project metadata to /home/ubuntu/.cursor/projects/workspace"), tI("restoreWorkspaceFiles", 1850, "Creating /opt/cursor/artifacts/assets"), tI("restoreWorkspaceFiles", 1950, "Workspace restore completed"), bH("restoreWorkspaceFiles", 2e3), _H("setUpRepository", 2e3, bB), tI("setUpRepository", 2300, "$ git fetch --depth=1 origin"), tI("setUpRepository", 2600, "$ git checkout HEAD"), bH("setUpRepository", 3e3), _H("startAgentServices", 3e3, bB), bH("startAgentServices", 4e3), _H("installDependencies", 4e3, bB), tI("installDependencies", 4300, "$ pnpm install --frozen-lockfile"), tI("installDependencies", 4600, "Packages: +1423"), bH("installDependencies", 5e3), _H("runWorkspaceSetup", 5e3, bB), tI("runWorkspaceSetup", 5300, "$ ./scripts/setup.sh"), bH("runWorkspaceSetup", 6e3), _H("installExtensions", 6e3, bB), bH("installExtensions", 6600), _H("completeSetup", 6600, bB), bH("completeSetup", 7600), bH(bB, 8e3)];
}