function PB_(e) {
  switch (e) {
    case MGt.SHELL:
      return "shell";
    case MGt.SUBAGENT:
      return "subagent";
    default:
      return;
  }
}
function LB_(e) {
  switch (e) {
    case htt.SUCCESS:
      return "success";
    case htt.ABORTED:
      return "aborted";
    case htt.ERROR:
    default:
      return "error";
  }
}
function NB_(e, t) {
  const n = PB_(t.kind);
  if (n === void 0) return;
  const i = {
    composerId: e,
    taskId: t.taskId,
    kind: n,
    status: LB_(t.status),
    title: t.title
  };
  return t.detail && (i.detail = t.detail), t.outputPath && (i.outputPath = t.outputPath), t.toolCallId && (i.toolCallId = t.toolCallId), t.reason === Skt.TASK_PROGRESS ? i.reason = "task_progress" : t.reason === Skt.TASK_FINISHED && (i.reason = "task_finished"), n === "subagent" && (i.subagentId = t.subagentId || t.taskId), i;
}
var CWh,
  TWh,
  EWh,
  OB_ = W({
    "agentHostCompletionMirror.js"() {
      "use strict";

      I(), Lr(), gn(), we(), ej(), Md(), Eq(), CWh = 5, TWh = 16, EWh = class {
        constructor(e, t, n, i) {
          this._providerService = e, this._backgroundWorkService = t, this._logService = n, this._watches = new Map(), this._cursorBySession = new Map(), this._restartDelays = new fo(), this._restartAttempts = new Map(), this._store = new We(), this._nextGeneration = 1, this._disposed = !1, this._restartDelayMs = i?.restartDelayMs ?? 250, this._maxRestartAttempts = i?.maxRestartAttempts ?? CWh, this._waitForCompletionDelivery = i?.waitForCompletionDelivery, this._onSubagentCompletion = i?.onSubagentCompletion;
        }
        ensureWatch(e) {
          this._disposed || this._watches.has(e) || this._restartDelays.has(e) || this._startWatch(e);
        }
        start(e) {
          this._disposed || (this._cancelRestart(e), this._restartAttempts.delete(e), this._stopWatch(e), this._startWatch(e));
        }
        stop(e) {
          this._cancelRestart(e), this._restartAttempts.delete(e), this._cursorBySession.delete(e), this._stopWatch(e);
        }
        stopAll() {
          for (const e of [...this._watches.keys(), ...this._restartDelays.keys(), ...this._cursorBySession.keys()]) this.stop(e);
        }
        dispose() {
          this._disposed = !0, this.stopAll(), this._restartDelays.dispose(), this._store.dispose();
        }
        _startWatch(e) {
          this._cancelRestart(e);
          const t = this._nextGeneration++,
            n = new So(),
            i = {
              generation: t,
              cancellation: n,
              cancelSubscription: void 0,
              completionDeliveryOwnership: void 0
            };
          this._watches.set(e, i), (async () => {
            let r = !1,
              s;
            try {
              const o = new y$e({
                sessionId: e,
                lastEventId: this._cursorBySession.get(e) ?? 0n,
                backgroundTaskCompletionsOnly: !0
              }).toBinary();
              for (s = this._providerService.attachSession(o)[Symbol.asyncIterator](), i.cancelSubscription = n.token.onCancellationRequested(() => {
                s?.return?.();
              }); !n.token.isCancellationRequested;) {
                const a = s.next();
                if (!this._isCurrentGeneration(e, t, n)) break;
                i.completionDeliveryOwnership ??= this._backgroundWorkService.acquireHostCompletionDelivery(e);
                const c = await a;
                if (!this._isCurrentGeneration(e, t, n) || c.done) break;
                const l = wEe.fromBinary(c.value);
                if (l.event.case !== "backgroundTaskCompleted") {
                  this._cursorBySession.set(e, l.eventId);
                  continue;
                }
                const u = this._waitForCompletionDelivery?.(e, l.eventId);
                if (u !== void 0 && (await Pk(u, n.token), !this._isCurrentGeneration(e, t, n))) break;
                this._cursorBySession.set(e, l.eventId), this._restartAttempts.delete(e);
                const h = l.event.value.completion;
                if (h === void 0) continue;
                const p = NB_(e, h);
                p !== void 0 && (p.kind === "subagent" && p.reason !== "task_progress" && this._onSubagentCompletion?.(p), this._backgroundWorkService.enqueue({
                  conversationId: e,
                  id: p.taskId,
                  source: p.kind,
                  payload: p
                }));
              }
            } catch (o) {
              n.token.isCancellationRequested || (this._logService.warn("[AgentHostCompletionMirror] completion watch failed", o), r = !0);
            } finally {
              i.completionDeliveryOwnership?.dispose(), i.completionDeliveryOwnership = void 0, i.cancelSubscription?.dispose(), i.cancelSubscription = void 0, await s?.return?.();
              const o = this._isCurrentGeneration(e, t, n);
              n.dispose(), o && (this._watches.delete(e), r && !this._disposed ? this._scheduleRestart(e) : this._restartAttempts.delete(e));
            }
          })();
        }
        _isCurrentGeneration(e, t, n) {
          const i = this._watches.get(e);
          return !this._disposed && i !== void 0 && i.generation === t && i.cancellation === n && !n.token.isCancellationRequested;
        }
        _stopWatch(e) {
          const t = this._watches.get(e);
          t && (t.completionDeliveryOwnership?.dispose(), t.completionDeliveryOwnership = void 0, t.cancellation.cancel(), t.cancelSubscription?.dispose(), t.cancelSubscription = void 0, t.cancellation.dispose(), this._watches.delete(e));
        }
        _scheduleRestart(e) {
          if (this._disposed || this._restartDelays.has(e) || this._watches.has(e)) return;
          const t = (this._restartAttempts.get(e) ?? 0) + 1;
          if (t > this._maxRestartAttempts) {
            this._logService.warn(`[AgentHostCompletionMirror] giving up restart for session ${e} after ${this._maxRestartAttempts} attempts`), this._restartAttempts.delete(e);
            return;
          }
          this._restartAttempts.set(e, t);
          const n = Math.min(2 ** (t - 1), TWh),
            i = this._restartDelayMs * n,
            r = nl(() => {
              this._restartDelays.deleteAndDispose(e), !(this._disposed || this._watches.has(e)) && this._startWatch(e);
            }, i, this._store);
          this._restartDelays.set(e, r);
        }
        _cancelRestart(e) {
          this._restartDelays.deleteAndDispose(e);
        }
      };
    }
  }),
  IWh = {};
rc(IWh, {
  groupHeadersByTurn: () => xWh,
  keyHydratedConversation: () => H4n
});
function xWh(e, t) {
  const n = new Map();
  for (const s of [...t].sort((o, a) => o.turnIndex - a.turnIndex)) for (const o of [...(s.userServerBubbleId === void 0 ? [] : [s.userServerBubbleId]), ...s.stepServerBubbleIds]) n.has(o) || n.set(o, s.turnIndex);
  const i = new Map();
  let r;
  return e.forEach((s, o) => {
    const a = s.serverBubbleId === void 0 ? void 0 : n.get(s.serverBubbleId);
    if (a !== void 0 && (r = a), r === void 0) return;
    let c = i.get(r);
    c === void 0 && (c = [], i.set(r, c)), c.push(o);
  }), i;
}
function H4n(e, t, n) {
  const i = new Map(e.turns.map(f => [f.turnIndex, f])),
    r = Iko(e.turns, n),
    s = [...e.conversationHeaders],
    o = new Map(),
    a = new Map(),
    c = new Set(),
    l = new Set();
  for (const [f, v] of xWh(e.conversationHeaders, e.turns)) {
    const b = i.get(f),
      y = r.get(f),
      w = new Map(b.stepServerBubbleIds.map((O, F) => [O, F])),
      E = O => w.has(O) || O === b.userServerBubbleId,
      x = new Map();
    for (const O of v) {
      const F = e.conversationHeaders[O].serverBubbleId;
      F !== void 0 && E(F) && x.set(F, O);
    }
    const A = v.filter(O => {
        const F = e.conversationHeaders[O].serverBubbleId;
        return F === void 0 || !E(F) || x.get(F) === O;
      }),
      M = A.map(O => e.conversationHeaders[O]),
      D = new Map();
    for (const O of M) {
      const F = O.serverBubbleId === void 0 ? void 0 : w.get(O.serverBubbleId);
      F !== void 0 && Woe(O.bubbleId) === y && D.set(`${y}#${F}`, O.bubbleId);
    }
    for (const O of v) {
      const F = e.conversationHeaders[O],
        H = F.serverBubbleId;
      if (H === void 0 || !E(H) || x.get(H) === O || Woe(F.bubbleId) !== y) continue;
      const B = w.get(H);
      B !== void 0 && !D.has(`${y}#${B}`) && D.set(`${y}#${B}`, F.bubbleId), c.add(O), l.add(F.bubbleId);
    }
    const L = Jmh({
      turnKey: y,
      userServerBubbleId: b.userServerBubbleId,
      userMessageId: b.userMessageId,
      stepServerBubbleIds: b.stepServerBubbleIds,
      headers: M,
      conversationMap: e.conversationMap,
      recordedToolCallIds: b.recordedToolCallIds,
      hints: t,
      assignedIds: D
    });
    L.headers.forEach((O, F) => {
      const H = M[F];
      s[A[F]] = O, O.bubbleId !== H.bubbleId && (o.set(H.bubbleId, {
        id: O.bubbleId,
        bubble: L.conversationMap[O.bubbleId]
      }), a.set(O.bubbleId, H.bubbleId));
    });
  }
  if (o.size === 0 && c.size === 0) return e;
  const u = new Set([...o.values()].map(f => f.id)),
    h = {};
  for (const [f, v] of Object.entries(e.conversationMap)) {
    if (l.has(f) && u.has(f)) continue;
    const b = o.get(f);
    b === void 0 ? h[f] = v : b.bubble !== void 0 && (h[b.id] = b.bubble);
  }
  const p = async f => {
      const v = await e.resolvePlaceholder(a.get(f) ?? f);
      return v === void 0 || v.bubbleId === f ? v : {
        ...v,
        bubbleId: f
      };
    },
    g = c.size === 0 ? s : s.filter((f, v) => !c.has(v));
  return {
    ...e,
    conversationHeaders: g,
    conversationMap: h,
    resolvePlaceholder: p
  };
}
var W4n = W({
  "keyHydratedConversation.js"() {
    "use strict";

    I(), Vnt();
  }
});
function AWh() {
  return DWh ??= new MWh(), DWh;
}
var RWh,
  MWh,
  DWh,
  PWh = W({
    "clientRowKeyStore.js"() {
      "use strict";

      I(), Vnt(), RWh = 256, MWh = class {
        constructor(e = RWh) {
          this.maxChats = e, this.byChat = new Map();
        }
        get size() {
          return this.byChat.size;
        }
        keying(e) {
          let t = this.byChat.get(e);
          for (t === void 0 ? t = {
            hints: new Lko(),
            turnKeys: new EQi()
          } : this.byChat.delete(e), this.byChat.set(e, t); this.byChat.size > this.maxChats;) this.byChat.delete(this.byChat.keys().next().value);
          return t;
        }
        clear() {
          this.byChat.clear();
        }
      };
    }
  }),
  LWh = {};
rc(LWh, {
  composerClientRowKeying: () => art,
  isStableStepBubbleIdsEnabled: () => vor
});
function vor(e) {
  try {
    return e.invokeFunction(t => t.get(zr).checkFeatureGate("stable_step_bubble_ids", {
      disableExposureLog: !1
    }));
  } catch {
    return !1;
  }
}
function art(e, t) {
  return vor(e) ? AWh().keying(t) : void 0;
}
var sYt = W({
    "stableStepBubbleIds.js"() {
      "use strict";

      I(), Ks(), PWh();
    }
  }),
  TOo = {};
rc(TOo, {
  HOST_OPEN_HYDRATE_TIMEOUT_MS: () => bor,
  createHostThenMirrorBlobStore: () => EOo,
  hasDurableConversationState: () => G4n,
  hydrateComposerFromHostSession: () => FB_,
  readFirstHostConversationState: () => FWh,
  rendererHasTranscript: () => OWh,
  shouldApplyHostConversationCheckpoint: () => NWh,
  toConversationStateStructure: () => _or
});
function NWh(e, t) {
  return e.turns.length === 0 ? !1 : !OWh(t);
}
function OWh(e) {
  return e.bubbleCount > 0 || G4n(e.conversationState);
}
function G4n(e) {
  const t = _or(e);
  return t !== void 0 && t.toBinary().byteLength > 0;
}
function _or(e) {
  if (e != null) {
    if (zU(e, ig)) return e;
    try {
      const t = new ig(e);
      return ig.equals(e, t) ? t : void 0;
    } catch {
      return;
    }
  }
}
function EOo(e, t, n, i = {
  hostHits: 0,
  mirrorFallbacks: 0,
  mismatches: 0,
  hostOnly: 0,
  hostRpcFailures: 0
}, r) {
  const s = new Map(),
    o = new Map();
  let a = !1;
  const c = (h, p, g) => {
      if (p !== void 0) return i.hostHits++, g === void 0 ? i.hostOnly++ : UWh(p, g) || i.mismatches++, s.set(h, p), p;
      if (g !== void 0) return i.mirrorFallbacks++, s.set(h, g), g;
      throw new Error(`Missing blob ${h} on host session ${e} and renderer mirror`);
    },
    l = async () => {
      const h = [];
      for (const [f, v] of o) {
        if (h.length >= $Wh) break;
        const b = v[0];
        if (b === void 0) {
          o.delete(f);
          continue;
        }
        o.delete(f), h.push({
          hex: f,
          blobId: b.blobId,
          ctx: b.ctx,
          waiters: v
        });
      }
      if (o.size > 0 && u(), h.length === 0) return;
      const [p, g] = await Promise.all([BB_(t, e, h.map(f => f.blobId)), Promise.all(h.map(f => Promise.resolve(n.getBlob(f.ctx, f.blobId)).catch(() => {})))]);
      i.hostRpcFailures += p.errors.length;
      for (const f of p.errors) try {
        r?.(f);
      } catch (v) {
        v instanceof Error && v.name;
      }
      for (const [f, v] of h.entries()) try {
        const b = c(v.hex, p.hits.get(v.hex), g[f]);
        for (const y of v.waiters) y.resolve(b);
      } catch (b) {
        for (const y of v.waiters) y.reject(b);
      }
    },
    u = () => {
      a || (a = !0, queueMicrotask(() => {
        a = !1, l();
      }));
    };
  return {
    stats: i,
    async getBlob(h, p) {
      const g = av(p),
        f = s.get(g);
      return f !== void 0 ? f : new Promise((v, b) => {
        const y = o.get(g);
        if (y !== void 0) {
          y.push({
            blobId: p,
            ctx: h,
            resolve: v,
            reject: b
          });
          return;
        }
        o.set(g, [{
          blobId: p,
          ctx: h,
          resolve: v,
          reject: b
        }]), u();
      });
    }
  };
}
async function FWh(e, t, n = bor, i) {
  if (i?.aborted) return;
  const r = new So(),
    s = () => r.cancel();
  i?.addEventListener("abort", s, {
    once: !0
  });
  try {
    const o = e.attachSession(new y$e({
      sessionId: t
    }).toBinary(), r.token);
    return await op((async () => {
      for await (const c of o) {
        const l = wEe.fromBinary(c);
        if (l.event.case === "conversationState") return l.event.value;
      }
    })(), n);
  } finally {
    i?.removeEventListener("abort", s), r.dispose(!0);
  }
}
async function FB_(e, t, n = bor) {
  const {
    signal: i
  } = t;
  let r = "attach";
  const s = new AbortController();
  try {
    const o = Date.now();
    i?.throwIfAborted();
    const a = await FWh(t.agentHostService, e, n, i);
    if (i?.throwIfAborted(), a === void 0) {
      t.logService.warn(`[hydrateComposerFromHostSession] no conversationState from host attach for ${e}`);
      return;
    }
    if (!NWh(a, t.existingTranscript)) {
      t.logService.info(`[hydrateComposerFromHostSession] attached ${e}; keeping renderer transcript (applied=false hostTurns=${a.turns.length} rendererTurns=${t.existingTranscript.conversationState?.turns.length ?? 0} rendererBubbles=${t.existingTranscript.bubbleCount})`);
      return;
    }
    const c = n - (Date.now() - o);
    if (c <= 0) {
      t.logService.warn(`[hydrateComposerFromHostSession] populate skipped for ${e}: attach exhausted the open-hydrate budget`);
      return;
    }
    r = "populate";
    const l = {
        hostHits: 0,
        mirrorFallbacks: 0,
        mismatches: 0,
        hostOnly: 0,
        hostRpcFailures: 0
      },
      u = EOo(e, t.agentHostService, t.mirror, l, f => {
        t.logService.warn(`[hydrateComposerFromHostSession] host blob RPC failed for ${e}; falling back to renderer mirror`, f);
      }),
      h = art(t.instantiationService, e),
      p = eEe({
        instantiationService: t.instantiationService,
        selectedContextService: t.selectedContextService,
        structuredLogService: t.structuredLogService,
        conversationState: a,
        existingConversationMap: {},
        existingConversationHeaders: [],
        blobStore: u,
        shouldSetServerBubbleId: !0,
        signal: i === void 0 ? s.signal : AbortSignal.any([i, s.signal])
      }, Vh()),
      g = await op(h === void 0 ? p : p.then(f => H4n(f, h.hints, h.turnKeys)), c);
    if (i?.throwIfAborted(), g === void 0) {
      s.abort(), t.logService.warn(`[hydrateComposerFromHostSession] populate timed out for ${e}`);
      return;
    }
    return t.logService.info(`[hydrateComposerFromHostSession] ${e} hostHits=${l.hostHits} mirrorFallbacks=${l.mirrorFallbacks} mismatches=${l.mismatches} hostOnly=${l.hostOnly} hostRpcFailures=${l.hostRpcFailures} applied=true hostTurns=${a.turns.length} rendererTurns=${t.existingTranscript.conversationState?.turns.length ?? 0} rendererBubbles=${t.existingTranscript.bubbleCount}`), {
      checkpoint: a,
      hydrated: g,
      stats: l
    };
  } catch (o) {
    if (s.abort(), i?.aborted === !0) {
      t.logService.info(`[hydrateComposerFromHostSession] ${r} cancelled for ${e}: caller aborted`);
      return;
    }
    t.logService.warn(`[hydrateComposerFromHostSession] ${r} failed for ${e}`, o);
    return;
  }
}
async function BB_(e, t, n) {
  const i = new Map(),
    r = [];
  if (n.length === 0) return {
    hits: i,
    errors: r
  };
  let s = [...n];
  for (; s.length > 0;) {
    let o;
    try {
      o = await BWh(e, t, s, HWh);
    } catch (u) {
      r.push(u);
      break;
    }
    for (const u of o.blobs) i.set(av(u.blobId), u.data);
    for (const u of o.oversizeBlobIds) try {
      const h = await BWh(e, t, [u], 0n);
      for (const p of h.blobs) i.set(av(p.blobId), p.data);
    } catch (h) {
      r.push(h);
    }
    const a = o.remainingBlobIds,
      c = s.length - a.length,
      l = a.length < s.length && c >= 0 && a.every((u, h) => UWh(u, s[c + h]));
    if (a.length > 0 && !l) {
      r.push(new Error("Host blob response remaining ids are not a strict request suffix"));
      break;
    }
    s = [...a];
  }
  return {
    hits: i,
    errors: r
  };
}
async function BWh(e, t, n, i) {
  return MLo.fromBinary(await e.getSessionBlobs(new Hrr({
    sessionId: t,
    blobIds: [...n],
    maxResponseBytes: i
  }).toBinary()));
}
function UWh(e, t) {
  if (e.byteLength !== t.byteLength) return !1;
  for (let n = 0; n < e.byteLength; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
var bor,
  $Wh,
  HWh,
  oYt = W({
    "hydrateComposerFromHostSession.js"() {
      "use strict";

      I(), E1(), Np(), ej(), Md(), yi(), gn(), Lr(), dH(), W4n(), sYt(), bor = 15e3, $Wh = 64, HWh = 4n * 1024n * 1024n;
    }
  });
function UB_(e) {
  const t = e.error,
    n = t?.isRetryable ?? t?.errorDetails?.details?.isRetryable ?? !0;
  return {
    requestId: t?.requestId || e.turnId,
    error: t?.errorDetails,
    title: t?.title,
    message: t?.detail,
    stackTrace: e.detail,
    connectCode: t?.connectCode,
    isRetryable: n,
    resumeOnRetry: n
  };
}
function $B_(e, t) {
  switch (e?.outcome) {
    case jZ.COMPLETED:
      return {
        status: "completed",
        abortReason: void 0
      };
    case jZ.FAILED:
      return {
        status: "aborted",
        abortReason: "error"
      };
    case jZ.INTERRUPTED:
      switch (e.interruptedBy) {
        case pae.USER_STOP:
          return {
            status: "aborted",
            abortReason: t ? "user" : "remote_control"
          };
        case pae.FOLLOW_UP:
          return {
            status: "none",
            abortReason: void 0
          };
        case pae.CLIENT_ERROR:
        case pae.HOST:
          return {
            status: "aborted",
            abortReason: "error"
          };
        case pae.UNSPECIFIED:
        case void 0:
          return {
            status: "aborted",
            abortReason: "user"
          };
        default:
          return {
            status: "aborted",
            abortReason: "error"
          };
      }
    default:
      return {
        status: "none",
        abortReason: void 0
      };
  }
}
function WWh(e, t, n, i) {
  const r = new Set(e.conversationHeaders.map(p => p.bubbleId)),
    s = t.conversationHeaders.filter(p => p.type === kr.HUMAN && !r.has(p.bubbleId));
  if (s.length === 0) return;
  const o = e.conversationHeaders,
    a = new Set([...t.conversationHeaders, ...(i?.unkeyedHeaders ?? [])].map(p => p.bubbleId)),
    c = new Set(s.map(p => i?.turnKeyOf(p.bubbleId) ?? p.bubbleId)),
    l = o.findIndex(p => {
      const g = i?.turnKeyOf(p.bubbleId);
      return !a.has(p.bubbleId) || g !== void 0 && c.has(g);
    }),
    u = Math.min(n ?? (l === -1 ? o.length : l), o.length),
    h = {
      ...e.conversationMap
    };
  for (const p of s) h[p.bubbleId] = t.conversationMap[p.bubbleId];
  return {
    conversationMap: h,
    conversationHeaders: [...o.slice(0, u), ...s, ...o.slice(u)]
  };
}