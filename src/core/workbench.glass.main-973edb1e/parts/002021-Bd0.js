function Bd0(t) {
  switch (t) {
    case Zgn.SHELL:
      return "shell";
    case Zgn.SUBAGENT:
      return "subagent";
    default:
      return;
  }
}
function Ud0(t) {
  switch (t) {
    case cyt.SUCCESS:
      return "success";
    case cyt.ABORTED:
      return "aborted";
    case cyt.ERROR:
    default:
      return "error";
  }
}
function jd0(t, e) {
  const n = Bd0(e.kind);
  if (n === void 0) return;
  const i = {
    composerId: t,
    taskId: e.taskId,
    kind: n,
    status: Ud0(e.status),
    title: e.title
  };
  return e.detail && (i.detail = e.detail), e.outputPath && (i.outputPath = e.outputPath), e.toolCallId && (i.toolCallId = e.toolCallId), e.reason === mBt.TASK_PROGRESS ? i.reason = "task_progress" : e.reason === mBt.TASK_FINISHED && (i.reason = "task_finished"), n === "subagent" && (i.subagentId = e.subagentId || e.taskId), i;
}
var eBf,
  tBf,
  nBf,
  $d0 = L({
    "agentHostCompletionMirror.js"() {
      "use strict";

      E(), fo(), Xn(), Ve(), I$(), Su(), Dte(), eBf = 5, tBf = 16, nBf = class {
        constructor(t, e, n, i) {
          this._providerService = t, this._backgroundWorkService = e, this._logService = n, this._watches = new Map(), this._cursorBySession = new Map(), this._restartDelays = new ua(), this._restartAttempts = new Map(), this._store = new Pt(), this._nextGeneration = 1, this._disposed = !1, this._restartDelayMs = i?.restartDelayMs ?? 250, this._maxRestartAttempts = i?.maxRestartAttempts ?? eBf, this._waitForCompletionDelivery = i?.waitForCompletionDelivery, this._onSubagentCompletion = i?.onSubagentCompletion;
        }
        ensureWatch(t) {
          this._disposed || this._watches.has(t) || this._restartDelays.has(t) || this._startWatch(t);
        }
        start(t) {
          this._disposed || (this._cancelRestart(t), this._restartAttempts.delete(t), this._stopWatch(t), this._startWatch(t));
        }
        stop(t) {
          this._cancelRestart(t), this._restartAttempts.delete(t), this._cursorBySession.delete(t), this._stopWatch(t);
        }
        stopAll() {
          for (const t of [...this._watches.keys(), ...this._restartDelays.keys(), ...this._cursorBySession.keys()]) this.stop(t);
        }
        dispose() {
          this._disposed = !0, this.stopAll(), this._restartDelays.dispose(), this._store.dispose();
        }
        _startWatch(t) {
          this._cancelRestart(t);
          const e = this._nextGeneration++,
            n = new Al(),
            i = {
              generation: e,
              cancellation: n,
              cancelSubscription: void 0,
              completionDeliveryOwnership: void 0
            };
          this._watches.set(t, i), (async () => {
            let r = !1,
              s;
            try {
              const o = new Qze({
                sessionId: t,
                lastEventId: this._cursorBySession.get(t) ?? 0n,
                backgroundTaskCompletionsOnly: !0
              }).toBinary();
              for (s = this._providerService.attachSession(o)[Symbol.asyncIterator](), i.cancelSubscription = n.token.onCancellationRequested(() => {
                s?.return?.();
              }); !n.token.isCancellationRequested;) {
                const a = s.next();
                if (!this._isCurrentGeneration(t, e, n)) break;
                i.completionDeliveryOwnership ??= this._backgroundWorkService.acquireHostCompletionDelivery(t);
                const l = await a;
                if (!this._isCurrentGeneration(t, e, n) || l.done) break;
                const c = q4e.fromBinary(l.value);
                if (c.event.case !== "backgroundTaskCompleted") {
                  this._cursorBySession.set(t, c.eventId);
                  continue;
                }
                const u = this._waitForCompletionDelivery?.(t, c.eventId);
                if (u !== void 0 && (await QE(u, n.token), !this._isCurrentGeneration(t, e, n))) break;
                this._cursorBySession.set(t, c.eventId), this._restartAttempts.delete(t);
                const d = c.event.value.completion;
                if (d === void 0) continue;
                const h = jd0(t, d);
                h !== void 0 && (h.kind === "subagent" && h.reason !== "task_progress" && this._onSubagentCompletion?.(h), this._backgroundWorkService.enqueue({
                  conversationId: t,
                  id: h.taskId,
                  source: h.kind,
                  payload: h
                }));
              }
            } catch (o) {
              n.token.isCancellationRequested || (this._logService.warn("[AgentHostCompletionMirror] completion watch failed", o), r = !0);
            } finally {
              i.completionDeliveryOwnership?.dispose(), i.completionDeliveryOwnership = void 0, i.cancelSubscription?.dispose(), i.cancelSubscription = void 0, await s?.return?.();
              const o = this._isCurrentGeneration(t, e, n);
              n.dispose(), o && (this._watches.delete(t), r && !this._disposed ? this._scheduleRestart(t) : this._restartAttempts.delete(t));
            }
          })();
        }
        _isCurrentGeneration(t, e, n) {
          const i = this._watches.get(t);
          return !this._disposed && i !== void 0 && i.generation === e && i.cancellation === n && !n.token.isCancellationRequested;
        }
        _stopWatch(t) {
          const e = this._watches.get(t);
          e && (e.completionDeliveryOwnership?.dispose(), e.completionDeliveryOwnership = void 0, e.cancellation.cancel(), e.cancelSubscription?.dispose(), e.cancelSubscription = void 0, e.cancellation.dispose(), this._watches.delete(t));
        }
        _scheduleRestart(t) {
          if (this._disposed || this._restartDelays.has(t) || this._watches.has(t)) return;
          const e = (this._restartAttempts.get(t) ?? 0) + 1;
          if (e > this._maxRestartAttempts) {
            this._logService.warn(`[AgentHostCompletionMirror] giving up restart for session ${t} after ${this._maxRestartAttempts} attempts`), this._restartAttempts.delete(t);
            return;
          }
          this._restartAttempts.set(t, e);
          const n = Math.min(2 ** (e - 1), tBf),
            i = this._restartDelayMs * n,
            r = $l(() => {
              this._restartDelays.deleteAndDispose(t), !(this._disposed || this._watches.has(t)) && this._startWatch(t);
            }, i, this._store);
          this._restartDelays.set(t, r);
        }
        _cancelRestart(t) {
          this._restartDelays.deleteAndDispose(t);
        }
      };
    }
  }),
  iBf = {};
fa(iBf, {
  groupHeadersByTurn: () => rBf,
  keyHydratedConversation: () => H2i
});
function rBf(t, e) {
  const n = new Map();
  for (const s of [...e].sort((o, a) => o.turnIndex - a.turnIndex)) for (const o of [...(s.userServerBubbleId === void 0 ? [] : [s.userServerBubbleId]), ...s.stepServerBubbleIds]) n.has(o) || n.set(o, s.turnIndex);
  const i = new Map();
  let r;
  return t.forEach((s, o) => {
    const a = s.serverBubbleId === void 0 ? void 0 : n.get(s.serverBubbleId);
    if (a !== void 0 && (r = a), r === void 0) return;
    let l = i.get(r);
    l === void 0 && (l = [], i.set(r, l)), l.push(o);
  }), i;
}
function H2i(t, e, n) {
  const i = new Map(t.turns.map(f => [f.turnIndex, f])),
    r = brl(t.turns, n),
    s = [...t.conversationHeaders],
    o = new Map(),
    a = new Map(),
    l = new Set(),
    c = new Set();
  for (const [f, g] of rBf(t.conversationHeaders, t.turns)) {
    const _ = i.get(f),
      b = r.get(f),
      y = new Map(_.stepServerBubbleIds.map((P, M) => [P, M])),
      S = P => y.has(P) || P === _.userServerBubbleId,
      k = new Map();
    for (const P of g) {
      const M = t.conversationHeaders[P].serverBubbleId;
      M !== void 0 && S(M) && k.set(M, P);
    }
    const w = g.filter(P => {
        const M = t.conversationHeaders[P].serverBubbleId;
        return M === void 0 || !S(M) || k.get(M) === P;
      }),
      T = w.map(P => t.conversationHeaders[P]),
      I = new Map();
    for (const P of T) {
      const M = P.serverBubbleId === void 0 ? void 0 : y.get(P.serverBubbleId);
      M !== void 0 && Ibe(P.bubbleId) === b && I.set(`${b}#${M}`, P.bubbleId);
    }
    for (const P of g) {
      const M = t.conversationHeaders[P],
        N = M.serverBubbleId;
      if (N === void 0 || !S(N) || k.get(N) === P || Ibe(M.bubbleId) !== b) continue;
      const O = y.get(N);
      O !== void 0 && !I.has(`${b}#${O}`) && I.set(`${b}#${O}`, M.bubbleId), l.add(P), c.add(M.bubbleId);
    }
    const A = tlf({
      turnKey: b,
      userServerBubbleId: _.userServerBubbleId,
      userMessageId: _.userMessageId,
      stepServerBubbleIds: _.stepServerBubbleIds,
      headers: T,
      conversationMap: t.conversationMap,
      recordedToolCallIds: _.recordedToolCallIds,
      hints: e,
      assignedIds: I
    });
    A.headers.forEach((P, M) => {
      const N = T[M];
      s[w[M]] = P, P.bubbleId !== N.bubbleId && (o.set(N.bubbleId, {
        id: P.bubbleId,
        bubble: A.conversationMap[P.bubbleId]
      }), a.set(P.bubbleId, N.bubbleId));
    });
  }
  if (o.size === 0 && l.size === 0) return t;
  const u = new Set([...o.values()].map(f => f.id)),
    d = {};
  for (const [f, g] of Object.entries(t.conversationMap)) {
    if (c.has(f) && u.has(f)) continue;
    const _ = o.get(f);
    _ === void 0 ? d[f] = g : _.bubble !== void 0 && (d[_.id] = _.bubble);
  }
  const h = async f => {
      const g = await t.resolvePlaceholder(a.get(f) ?? f);
      return g === void 0 || g.bubbleId === f ? g : {
        ...g,
        bubbleId: f
      };
    },
    p = l.size === 0 ? s : s.filter((f, g) => !l.has(g));
  return {
    ...t,
    conversationHeaders: p,
    conversationMap: d,
    resolvePlaceholder: h
  };
}
var W2i = L({
  "keyHydratedConversation.js"() {
    "use strict";

    E(), VTt();
  }
});
function sBf() {
  return lBf ??= new aBf(), lBf;
}
var oBf,
  aBf,
  lBf,
  cBf = L({
    "clientRowKeyStore.js"() {
      "use strict";

      E(), VTt(), oBf = 256, aBf = class {
        constructor(t = oBf) {
          this.maxChats = t, this.byChat = new Map();
        }
        get size() {
          return this.byChat.size;
        }
        keying(t) {
          let e = this.byChat.get(t);
          for (e === void 0 ? e = {
            hints: new Erl(),
            turnKeys: new Fss()
          } : this.byChat.delete(t), this.byChat.set(t, e); this.byChat.size > this.maxChats;) this.byChat.delete(this.byChat.keys().next().value);
          return e;
        }
        clear() {
          this.byChat.clear();
        }
      };
    }
  }),
  uBf = {};
fa(uBf, {
  composerClientRowKeying: () => gIt,
  isStableStepBubbleIdsEnabled: () => yms
});
function yms(t) {
  try {
    return t.invokeFunction(e => e.get(Pr).checkFeatureGate("stable_step_bubble_ids", {
      disableExposureLog: !1
    }));
  } catch {
    return !1;
  }
}
function gIt(t, e) {
  return yms(t) ? sBf().keying(e) : void 0;
}
var cPn = L({
    "stableStepBubbleIds.js"() {
      "use strict";

      E(), bs(), cBf();
    }
  }),
  NSl = {};
fa(NSl, {
  HOST_OPEN_HYDRATE_TIMEOUT_MS: () => vIt,
  createHostThenMirrorBlobStore: () => FSl,
  hasDurableConversationState: () => G2i,
  hydrateComposerFromHostSession: () => hBf,
  readFirstHostConversationState: () => dBf,
  rendererHasTranscript: () => OSl,
  shouldApplyHostConversationCheckpoint: () => LSl,
  toConversationStateStructure: () => q2i
});
function LSl(t, e) {
  return t.turns.length === 0 ? !1 : !OSl(e);
}
function OSl(t) {
  return t.bubbleCount > 0 || G2i(t.conversationState);
}
function G2i(t) {
  const e = q2i(t);
  return e !== void 0 && e.toBinary().byteLength > 0;
}
function q2i(t) {
  if (t != null) {
    if (gz(t, mg)) return t;
    try {
      const e = new mg(t);
      return mg.equals(t, e) ? e : void 0;
    } catch {
      return;
    }
  }
}
function FSl(t, e, n, i = {
  hostHits: 0,
  mirrorFallbacks: 0,
  mismatches: 0,
  hostOnly: 0,
  hostRpcFailures: 0
}, r) {
  const s = new Map(),
    o = new Map();
  let a = !1;
  const l = (d, h, p) => {
      if (h !== void 0) return i.hostHits++, p === void 0 ? i.hostOnly++ : mBf(h, p) || i.mismatches++, s.set(d, h), h;
      if (p !== void 0) return i.mirrorFallbacks++, s.set(d, p), p;
      throw new Error(`Missing blob ${d} on host session ${t} and renderer mirror`);
    },
    c = async () => {
      const d = [];
      for (const [f, g] of o) {
        if (d.length >= fBf) break;
        const _ = g[0];
        if (_ === void 0) {
          o.delete(f);
          continue;
        }
        o.delete(f), d.push({
          hex: f,
          blobId: _.blobId,
          ctx: _.ctx,
          waiters: g
        });
      }
      if (o.size > 0 && u(), d.length === 0) return;
      const [h, p] = await Promise.all([Hd0(e, t, d.map(f => f.blobId)), Promise.all(d.map(f => Promise.resolve(n.getBlob(f.ctx, f.blobId)).catch(() => {})))]);
      i.hostRpcFailures += h.errors.length;
      for (const f of h.errors) try {
        r?.(f);
      } catch (g) {
        g instanceof Error && g.name;
      }
      for (const [f, g] of d.entries()) try {
        const _ = l(g.hex, h.hits.get(g.hex), p[f]);
        for (const b of g.waiters) b.resolve(_);
      } catch (_) {
        for (const b of g.waiters) b.reject(_);
      }
    },
    u = () => {
      a || (a = !0, queueMicrotask(() => {
        a = !1, c();
      }));
    };
  return {
    stats: i,
    async getBlob(d, h) {
      const p = av(h),
        f = s.get(p);
      return f !== void 0 ? f : new Promise((g, _) => {
        const b = o.get(p);
        if (b !== void 0) {
          b.push({
            blobId: h,
            ctx: d,
            resolve: g,
            reject: _
          });
          return;
        }
        o.set(p, [{
          blobId: h,
          ctx: d,
          resolve: g,
          reject: _
        }]), u();
      });
    }
  };
}
async function dBf(t, e, n = vIt, i) {
  if (i?.aborted) return;
  const r = new Al(),
    s = () => r.cancel();
  i?.addEventListener("abort", s, {
    once: !0
  });
  try {
    const o = t.attachSession(new Qze({
      sessionId: e
    }).toBinary(), r.token);
    return await Xd((async () => {
      for await (const l of o) {
        const c = q4e.fromBinary(l);
        if (c.event.case === "conversationState") return c.event.value;
      }
    })(), n);
  } finally {
    i?.removeEventListener("abort", s), r.dispose(!0);
  }
}
async function hBf(t, e, n = vIt) {
  const {
    signal: i
  } = e;
  let r = "attach";
  const s = new AbortController();
  try {
    const o = Date.now();
    i?.throwIfAborted();
    const a = await dBf(e.agentHostService, t, n, i);
    if (i?.throwIfAborted(), a === void 0) {
      e.logService.warn(`[hydrateComposerFromHostSession] no conversationState from host attach for ${t}`);
      return;
    }
    if (!LSl(a, e.existingTranscript)) {
      e.logService.info(`[hydrateComposerFromHostSession] attached ${t}; keeping renderer transcript (applied=false hostTurns=${a.turns.length} rendererTurns=${e.existingTranscript.conversationState?.turns.length ?? 0} rendererBubbles=${e.existingTranscript.bubbleCount})`);
      return;
    }
    const l = n - (Date.now() - o);
    if (l <= 0) {
      e.logService.warn(`[hydrateComposerFromHostSession] populate skipped for ${t}: attach exhausted the open-hydrate budget`);
      return;
    }
    r = "populate";
    const c = {
        hostHits: 0,
        mirrorFallbacks: 0,
        mismatches: 0,
        hostOnly: 0,
        hostRpcFailures: 0
      },
      u = FSl(t, e.agentHostService, e.mirror, c, f => {
        e.logService.warn(`[hydrateComposerFromHostSession] host blob RPC failed for ${t}; falling back to renderer mirror`, f);
      }),
      d = gIt(e.instantiationService, t),
      h = Hpe({
        instantiationService: e.instantiationService,
        selectedContextService: e.selectedContextService,
        structuredLogService: e.structuredLogService,
        conversationState: a,
        existingConversationMap: {},
        existingConversationHeaders: [],
        blobStore: u,
        shouldSetServerBubbleId: !0,
        signal: i === void 0 ? s.signal : AbortSignal.any([i, s.signal])
      }, Yp()),
      p = await Xd(d === void 0 ? h : h.then(f => H2i(f, d.hints, d.turnKeys)), l);
    if (i?.throwIfAborted(), p === void 0) {
      s.abort(), e.logService.warn(`[hydrateComposerFromHostSession] populate timed out for ${t}`);
      return;
    }
    return e.logService.info(`[hydrateComposerFromHostSession] ${t} hostHits=${c.hostHits} mirrorFallbacks=${c.mirrorFallbacks} mismatches=${c.mismatches} hostOnly=${c.hostOnly} hostRpcFailures=${c.hostRpcFailures} applied=true hostTurns=${a.turns.length} rendererTurns=${e.existingTranscript.conversationState?.turns.length ?? 0} rendererBubbles=${e.existingTranscript.bubbleCount}`), {
      checkpoint: a,
      hydrated: p,
      stats: c
    };
  } catch (o) {
    if (s.abort(), i?.aborted === !0) {
      e.logService.info(`[hydrateComposerFromHostSession] ${r} cancelled for ${t}: caller aborted`);
      return;
    }
    e.logService.warn(`[hydrateComposerFromHostSession] ${r} failed for ${t}`, o);
    return;
  }
}
async function Hd0(t, e, n) {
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
      o = await pBf(t, e, s, gBf);
    } catch (u) {
      r.push(u);
      break;
    }
    for (const u of o.blobs) i.set(av(u.blobId), u.data);
    for (const u of o.oversizeBlobIds) try {
      const d = await pBf(t, e, [u], 0n);
      for (const h of d.blobs) i.set(av(h.blobId), h.data);
    } catch (d) {
      r.push(d);
    }
    const a = o.remainingBlobIds,
      l = s.length - a.length,
      c = a.length < s.length && l >= 0 && a.every((u, d) => mBf(u, s[l + d]));
    if (a.length > 0 && !c) {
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
async function pBf(t, e, n, i) {
  return Nbl.fromBinary(await t.getSessionBlobs(new n2i({
    sessionId: e,
    blobIds: [...n],
    maxResponseBytes: i
  }).toBinary()));
}
function mBf(t, e) {
  if (t.byteLength !== e.byteLength) return !1;
  for (let n = 0; n < t.byteLength; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
var vIt,
  fBf,
  gBf,
  RYt = L({
    "hydrateComposerFromHostSession.js"() {
      "use strict";

      E(), TE(), Ef(), I$(), Su(), hr(), Xn(), fo(), S$(), W2i(), cPn(), vIt = 15e3, fBf = 64, gBf = 4n * 1024n * 1024n;
    }
  });
function Wd0(t) {
  const e = t.error,
    n = e?.isRetryable ?? e?.errorDetails?.details?.isRetryable ?? !0;
  return {
    requestId: e?.requestId || t.turnId,
    error: e?.errorDetails,
    title: e?.title,
    message: e?.detail,
    stackTrace: t.detail,
    connectCode: e?.connectCode,
    isRetryable: n,
    resumeOnRetry: n
  };
}
function Gd0(t, e) {
  switch (t?.outcome) {
    case kle.COMPLETED:
      return {
        status: "completed",
        abortReason: void 0
      };
    case kle.FAILED:
      return {
        status: "aborted",
        abortReason: "error"
      };
    case kle.INTERRUPTED:
      switch (t.interruptedBy) {
        case MJ.USER_STOP:
          return {
            status: "aborted",
            abortReason: e ? "user" : "remote_control"
          };
        case MJ.FOLLOW_UP:
          return {
            status: "none",
            abortReason: void 0
          };
        case MJ.CLIENT_ERROR:
        case MJ.HOST:
          return {
            status: "aborted",
            abortReason: "error"
          };
        case MJ.UNSPECIFIED:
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
function vBf(t, e, n, i) {
  const r = new Set(t.conversationHeaders.map(h => h.bubbleId)),
    s = e.conversationHeaders.filter(h => h.type === qr.HUMAN && !r.has(h.bubbleId));
  if (s.length === 0) return;
  const o = t.conversationHeaders,
    a = new Set([...e.conversationHeaders, ...(i?.unkeyedHeaders ?? [])].map(h => h.bubbleId)),
    l = new Set(s.map(h => i?.turnKeyOf(h.bubbleId) ?? h.bubbleId)),
    c = o.findIndex(h => {
      const p = i?.turnKeyOf(h.bubbleId);
      return !a.has(h.bubbleId) || p !== void 0 && l.has(p);
    }),
    u = Math.min(n ?? (c === -1 ? o.length : c), o.length),
    d = {
      ...t.conversationMap
    };
  for (const h of s) d[h.bubbleId] = e.conversationMap[h.bubbleId];
  return {
    conversationMap: d,
    conversationHeaders: [...o.slice(0, u), ...s, ...o.slice(u)]
  };
}