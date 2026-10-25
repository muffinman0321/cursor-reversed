function CB_(e, t) {
  const n = t.kind === IKt.SHELL ? "shell" : t.kind === IKt.SUBAGENT ? "subagent" : void 0;
  if (n === void 0) return;
  const i = PJv(t.metadata),
    r = {
      id: t.id,
      kind: n,
      composerId: t.ownerId || e,
      title: i.title ?? t.id
    };
  return i.startTimeMs !== void 0 && (r.startTimeMs = i.startTimeMs), n === "subagent" && (r.subagentComposerId = t.id), r;
}
var rWh,
  sWh,
  oWh,
  TB_ = W({
    "agentHostBackgroundWorkMirror.js"() {
      "use strict";

      I(), Lr(), gn(), we(), _Z(), ej(), rWh = 5, sWh = 16, oWh = class {
        constructor(e, t, n, i = 250, r = rWh) {
          this._providerService = e, this._backgroundWorkService = t, this._logService = n, this._restartDelayMs = i, this._maxRestartAttempts = r, this._hostWorkIdsBySession = new Map(), this._watches = new Map(), this._restartDelays = new fo(), this._restartAttempts = new Map(), this._nextGeneration = 1, this._disposed = !1;
        }
        ensureWatch(e) {
          this._disposed || this._watches.has(e) || this._restartDelays.has(e) || this._startWatch(e);
        }
        start(e) {
          this._disposed || (this._cancelRestart(e), this._restartAttempts.delete(e), this._stopWatch(e, {
            clearTray: !0,
            markMirrorInactive: !1
          }), this._startWatch(e));
        }
        stop(e) {
          this._cancelRestart(e), this._restartAttempts.delete(e), this._stopWatch(e, {
            clearTray: !0,
            clearLifecycleSubagents: !0,
            markMirrorInactive: !0
          });
        }
        stopAll() {
          for (const e of [...this._watches.keys(), ...this._hostWorkIdsBySession.keys(), ...this._restartDelays.keys()]) this.stop(e);
        }
        dispose() {
          this._disposed = !0, this.stopAll(), this._restartDelays.dispose();
        }
        _startWatch(e) {
          this._cancelRestart(e);
          const t = this._nextGeneration++,
            n = new So(),
            i = {
              generation: t,
              cancellation: n,
              cancelSubscription: void 0
            };
          this._watches.set(e, i), this._backgroundWorkService.setHostSessionMirrorActive(e, !0), this._clearSessionTrayRows(e, {
            clearLifecycleSubagents: !1
          });
          const r = new Frr({
              sessionId: e
            }).toBinary(),
            s = this._providerService.watchSessionBackgroundWork(r)[Symbol.asyncIterator]();
          i.cancelSubscription = n.token.onCancellationRequested(() => {
            s.return?.();
          }), (async () => {
            let o = !1;
            try {
              for (; !n.token.isCancellationRequested;) {
                const a = await s.next();
                if (!this._isCurrentGeneration(e, t, n) || a.done) break;
                const c = Brr.fromBinary(a.value);
                if (!(c.event.case !== "snapshot" && c.event.case !== "state")) {
                  if (!this._isCurrentGeneration(e, t, n)) break;
                  this._restartAttempts.delete(e), this._applyHostBackgroundWork(e, c.event.value.work);
                }
              }
            } catch (a) {
              n.token.isCancellationRequested || (this._logService.warn("[AgentHostBackgroundWorkMirror] background-work watch failed", a), o = !0);
            } finally {
              i.cancelSubscription?.dispose(), i.cancelSubscription = void 0, await s.return?.();
              const a = this._isCurrentGeneration(e, t, n);
              n.dispose(), a && (this._watches.delete(e), this._clearSyncedHostBackgroundWork(e), o && !this._disposed ? this._scheduleRestart(e) : (this._restartAttempts.delete(e), this._backgroundWorkService.setHostSessionMirrorActive(e, !1)));
            }
          })();
        }
        _isCurrentGeneration(e, t, n) {
          const i = this._watches.get(e);
          return !this._disposed && i !== void 0 && i.generation === t && i.cancellation === n && !n.token.isCancellationRequested;
        }
        _applyHostBackgroundWork(e, t) {
          const n = this._hostWorkIdsBySession.get(e) ?? new Set(),
            i = [],
            r = new Set();
          for (const s of t) {
            const o = CB_(e, s);
            o && (i.push(o), r.add(o.id));
          }
          this._backgroundWorkService.replaceSessionBackgroundWork(e, n, i), this._hostWorkIdsBySession.set(e, r);
        }
        _clearSyncedHostBackgroundWork(e) {
          const t = this._hostWorkIdsBySession.get(e) ?? new Set();
          t.size > 0 && this._backgroundWorkService.replaceSessionBackgroundWork(e, t, []);
        }
        _clearSessionTrayRows(e, t) {
          const n = this._hostWorkIdsBySession.get(e) ?? new Set(),
            i = new Set(n);
          for (const r of this._backgroundWorkService.getComposerBackgroundWork(e)) !t.clearLifecycleSubagents && r.kind === "subagent" && !n.has(r.id) || i.add(r.id);
          i.size > 0 && this._backgroundWorkService.replaceSessionBackgroundWork(e, i, []), this._hostWorkIdsBySession.delete(e);
        }
        _stopWatch(e, t) {
          const n = this._watches.get(e);
          n && (n.cancelSubscription?.dispose(), n.cancelSubscription = void 0, n.cancellation.cancel(), n.cancellation.dispose(), this._watches.delete(e)), t.clearTray && (t.clearLifecycleSubagents ? this._clearSessionTrayRows(e, {
            clearLifecycleSubagents: !0
          }) : this._clearSyncedHostBackgroundWork(e)), t.markMirrorInactive && this._backgroundWorkService.setHostSessionMirrorActive(e, !1);
        }
        _scheduleRestart(e) {
          if (this._disposed || this._restartDelays.has(e) || this._watches.has(e)) return;
          const t = (this._restartAttempts.get(e) ?? 0) + 1;
          if (t > this._maxRestartAttempts) {
            this._logService.warn(`[AgentHostBackgroundWorkMirror] giving up restart for session ${e} after ${this._maxRestartAttempts} attempts`), this._restartAttempts.delete(e), this._backgroundWorkService.setHostSessionMirrorActive(e, !1);
            return;
          }
          this._restartAttempts.set(e, t), this._backgroundWorkService.setHostSessionMirrorActive(e, !0);
          const n = Math.min(2 ** (t - 1), sWh),
            i = this._restartDelayMs * n;
          this._restartDelays.set(e, nl(() => {
            this._restartDelays.deleteAndDispose(e), !(this._disposed || this._watches.has(e)) && this._startWatch(e);
          }, i));
        }
        _cancelRestart(e) {
          this._restartDelays.deleteAndDispose(e);
        }
      };
    }
  });
function EB_(e, t) {
  const {
    question: n
  } = t;
  switch (n.case) {
    case void 0:
      return;
    case "interactionQuery":
      {
        const i = n.value;
        return async r => ({
          case: "interactionResponse",
          value: await e.interactionListener.query(r, i)
        });
      }
    default:
      return async i => {
        if (e.interactionListener.answerHostQuestion === void 0) throw new Error("This surface cannot show a Host question");
        return e.interactionListener.answerHostQuestion(i, n);
      };
  }
}
function aWh(e, t) {
  const {
    question: n
  } = e;
  switch (n.case) {
    case "interactionQuery":
      {
        const i = Aah(n.value, t);
        return i === void 0 ? void 0 : {
          case: "interactionResponse",
          value: i
        };
      }
    case "execApproval":
      return {
        case: "execApproval",
        value: new vTt({
          approved: !1,
          reason: t
        })
      };
    case "mcpElicitation":
      return {
        case: "mcpElicitation",
        value: new Xit({
          action: _Tt.CANCEL
        })
      };
    default:
      return;
  }
}
var cWh,
  lWh,
  uWh,
  SOo,
  por,
  mor = W({
    "agentHostInteractionMirror.js"() {
      "use strict";

      I(), iH(), YD(), ej(), gn(), we(), cWh = 250, lWh = "The user was not shown this request because the approval prompt failed", uWh = "The user was not shown this request because the interaction watch failed", SOo = class extends vb {
        constructor(e) {
          super("Another client answered this interaction."), this.resolution = e;
        }
      }, por = class {
        constructor(e, t, n, i) {
          this.sessionId = e, this.providerService = t, this.logService = n, this.onDidClose = i, this.projection = new Osh(), this.live = new Map(), this.actionable = new Map(), this.prompts = new Map(), this.requestedInteractions = new Map(), this.watchFailureResponses = new Set(), this.retryTimer = new on(), this.watchFailureState = "canRetry", this.disposed = !1;
        }
        bindSurface(e) {
          this.surface = {
            ctx: e.ctx,
            interactionListener: e.interactionListener,
            onSurfaceFailure: e.onSurfaceFailure
          }, this.watchFailureState = "canRetry", this.ensureWatch();
          for (const t of this.actionable.values()) this.startPrompt(t);
        }
        observeSessionEvent(e) {
          if (e.event.case === "turnAwaitingInput") {
            const t = new o4n({
              interactionId: e.event.value.interactionId,
              turnId: e.event.value.turnId,
              question: e.event.value.question
            });
            this.requestedInteractions.set(t.interactionId, t), this.applyChanges(this.projection.observeRequest(t.interactionId)), this.watchFailureState === "unavailable" && !this.surfaceLeavesPending() && this.failCloseInteraction(t);
          } else if (e.event.case === "interactionResolved") {
            const {
              interactionId: t,
              resolution: n
            } = e.event.value;
            this.requestedInteractions.delete(t), this.cancelPrompt(t, n), this.applyChanges(this.projection.observeResolution(t));
          }
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.retryTimer.dispose(), this.clearPending(), this.iterator?.return?.(), this.iterator = void 0, this.requestedInteractions.clear());
        }
        ensureWatch() {
          if (this.disposed || this.iterator !== void 0 || this.watchFailureState === "unavailable") return;
          const e = this.providerService.watchSessionInteractions(new Nrr({
            sessionId: this.sessionId
          }).toBinary())[Symbol.asyncIterator]();
          this.iterator = e;
          const t = () => this.disposed || this.iterator !== e;
          (async () => {
            let n = !1,
              i = !1;
            try {
              for (;;) {
                const r = await e.next();
                if (t()) return;
                if (r.done) {
                  i = !0;
                  break;
                }
                const s = Orr.fromBinary(r.value);
                if (!(s.event.case !== "snapshot" && s.event.case !== "state")) {
                  this.live.clear();
                  for (const o of s.event.value.interactions) this.live.set(o.interactionId, o);
                  this.applyChanges(this.projection.replacePending(s.event.value.interactions));
                }
              }
            } catch (r) {
              if (t()) return;
              n = !0, this.logService.warn("[AgentHostInteractionMirror] interaction watch failed", {
                sessionId: this.sessionId,
                error: r
              });
            } finally {
              await e.return?.(), t() || (this.iterator = void 0, n && this.watchFailureState === "retryUsed" && (this.watchFailureState = "unavailable", this.surfaceLeavesPending() ? this.logService.warn("[AgentHostInteractionMirror] interaction watch unavailable; leaving the projected turn's interactions pending", {
                sessionId: this.sessionId
              }) : this.failCloseKnownInteractions()), this.live.clear(), this.clearPending(), i ? (this.retryTimer.dispose(), this.disposed = !0, this.onDidClose?.()) : n && this.watchFailureState === "canRetry" && (this.watchFailureState = "retryUsed", this.retryTimer.value = nl(() => {
                this.retryTimer.clear(), this.ensureWatch();
              }, cWh)));
            }
          })();
        }
        applyChanges(e) {
          for (const t of e) {
            if (t.case === "activate") {
              const n = new o4n(t.interaction);
              this.actionable.set(n.interactionId, n), this.startPrompt(n);
              continue;
            }
            this.actionable.delete(t.interactionId), this.requestedInteractions.has(t.interactionId) || this.cancelPrompt(t.interactionId);
          }
        }
        clearPending() {
          this.applyChanges(this.projection.clearPending());
          for (const e of [...this.prompts.keys()]) this.cancelPrompt(e);
        }
        cancelPrompt(e, t) {
          const n = this.prompts.get(e);
          if (n === void 0) return;
          this.prompts.delete(e);
          const i = t !== void 0 && t.case !== "cancelled" && t.case !== "failed" && t.case !== void 0;
          n(i ? new SOo(t) : new vb("Host interaction is no longer pending."));
        }
        startPrompt(e) {
          const t = this.surface,
            n = t === void 0 ? void 0 : EB_(t, e);
          if (t === void 0 || n === void 0 || this.prompts.has(e.interactionId)) return;
          const [i, r] = t.ctx.withCancel();
          this.prompts.set(e.interactionId, r);
          const s = (o, a) => {
            this.logService.warn(`[AgentHostInteractionMirror] projected surface ${a}; leaving the interaction pending`, {
              sessionId: this.sessionId,
              interactionId: e.interactionId,
              error: o
            }), this.prompts.delete(e.interactionId);
          };
          (async () => {
            let o;
            try {
              o = await n(i);
            } catch (l) {
              if (i.signal.aborted) return;
              if (t.onSurfaceFailure === "leavePending") {
                s(l, "could not answer");
                return;
              }
              const u = aWh(e, lWh);
              if (u === void 0) {
                this.logService.warn("[AgentHostInteractionMirror] surface interaction query failed with no safe fallback; interrupting turn", l), this.interruptTurn(e.turnId);
                return;
              }
              this.logService.warn("[AgentHostInteractionMirror] surface interaction query failed; sending fail-closed response", l), o = u;
            }
            const a = await this.providerService.respondToInteraction(new r4n({
                sessionId: this.sessionId,
                interactionId: e.interactionId,
                answer: o
              }).toBinary()),
              c = s4n.fromBinary(a).status;
            c !== fTt.ACCEPTED && c !== fTt.ALREADY_RESOLVED && this.logService.warn("[AgentHostInteractionMirror] agent host rejected interaction response", {
              sessionId: this.sessionId,
              interactionId: e.interactionId,
              status: c
            });
          })().catch(o => {
            if (!i.signal.aborted) {
              if (t.onSurfaceFailure === "leavePending") {
                s(o, "could not deliver its answer");
                return;
              }
              this.logService.warn("[AgentHostInteractionMirror] responding to host interaction failed", {
                sessionId: this.sessionId,
                interactionId: e.interactionId,
                error: o
              }), this.interruptTurn(e.turnId);
            }
          });
        }
        surfaceLeavesPending() {
          return this.surface?.onSurfaceFailure === "leavePending";
        }
        failCloseKnownInteractions() {
          for (const e of this.live.values()) this.failCloseInteraction(e);
          for (const e of this.requestedInteractions.values()) this.failCloseInteraction(e);
        }
        failCloseInteraction(e) {
          if (this.watchFailureResponses.has(e.interactionId)) return;
          this.watchFailureResponses.add(e.interactionId);
          const t = aWh(e, uWh);
          if (t === void 0) {
            this.logService.warn("[AgentHostInteractionMirror] interaction watch failed with no safe fallback; interrupting turn", {
              sessionId: this.sessionId,
              interactionId: e.interactionId
            }), this.interruptTurn(e.turnId);
            return;
          }
          (async () => {
            const n = await this.providerService.respondToInteraction(new r4n({
                sessionId: this.sessionId,
                interactionId: e.interactionId,
                answer: t
              }).toBinary()),
              i = s4n.fromBinary(n).status;
            i === fTt.ACCEPTED || i === fTt.ALREADY_RESOLVED || (this.logService.warn("[AgentHostInteractionMirror] agent host rejected fail-closed interaction response; interrupting turn", {
              sessionId: this.sessionId,
              interactionId: e.interactionId,
              status: i
            }), await this.interruptTurn(e.turnId));
          })().catch(n => {
            this.logService.warn("[AgentHostInteractionMirror] responding to interaction after watch failure failed; interrupting turn", {
              sessionId: this.sessionId,
              interactionId: e.interactionId,
              error: n
            }), this.interruptTurn(e.turnId);
          });
        }
        async interruptTurn(e) {
          try {
            await this.providerService.interruptTurn(new Yit({
              sessionId: this.sessionId,
              turnId: e,
              reason: "Interaction surface failed",
              initiatedBy: pae.CLIENT_ERROR
            }).toBinary());
          } catch (t) {
            this.logService.warn("[AgentHostInteractionMirror] interrupting failed interaction turn failed", {
              sessionId: this.sessionId,
              turnId: e,
              error: t
            });
          }
        }
      };
    }
  });
function gor(e) {
  const t = e.at(-1);
  return {
    afterBubbleId: t?.type === kr.HUMAN && !t.serverBubbleId ? void 0 : t?.bubbleId,
    headerCount: e.length
  };
}
function $4n(e, t) {
  if (t === void 0) return;
  const n = t.afterBubbleId === void 0 ? -1 : e.findLastIndex(i => i.bubbleId === t.afterBubbleId);
  return n < 0 ? t.headerCount : n + 1;
}
var kOo = W({
  "agentHostTurnStart.js"() {
    "use strict";

    I(), Nu();
  }
});
function dWh(e, t) {
  const n = $4n(e, t) ?? IB_(e);
  return new Set(e.slice(n).filter(i => i.type === kr.HUMAN).map(i => i.bubbleId));
}
function IB_(e) {
  const t = i => e[i].type === kr.HUMAN;
  let n = e.findLastIndex(i => i.type === kr.HUMAN);
  if (n === -1) return e.length;
  for (; n > 0 && t(n - 1);) n--;
  return n;
}
function hWh({
  hydrated: e,
  current: t,
  questionIds: n
}) {
  const i = t.conversationHeaders.filter(l => n.has(l.bubbleId) && t.conversationMap[l.bubbleId] !== void 0),
    r = new Map(i.map(l => [l.bubbleId, l])),
    s = new Map(i.filter(l => l.serverBubbleId).map(l => [l.serverBubbleId, l])),
    o = {
      ...e.conversationMap
    },
    a = new Set(),
    c = e.conversationHeaders.map(l => {
      const u = l.type === kr.HUMAN ? r.get(l.bubbleId) ?? (l.serverBubbleId ? s.get(l.serverBubbleId) : void 0) : void 0;
      return u === void 0 || a.has(u.bubbleId) ? l : (a.add(u.bubbleId), delete o[l.bubbleId], o[u.bubbleId] = t.conversationMap[u.bubbleId], u);
    });
  for (const l of i) a.has(l.bubbleId) || (o[l.bubbleId] = t.conversationMap[l.bubbleId], c.push(l));
  return {
    conversationMap: o,
    conversationHeaders: c
  };
}
var pWh = W({
  "agentHostReplayTranscript.js"() {
    "use strict";

    I(), Nu(), kOo();
  }
});
function mWh(e) {
  return e === SEe.RUNNING || e === SEe.AWAITING_INPUT;
}
function gWh(e, t) {
  if (e === void 0 || e === GE.UNSPECIFIED) return;
  const n = g6n(e);
  return n === t ? void 0 : n;
}
function fWh(e, t, n) {
  const i = new Set(e.conversationHeaders.map(u => u.bubbleId)),
    r = t.conversationHeaders.filter(u => u.type === kr.HUMAN && !i.has(u.bubbleId));
  if (r.length === 0) return;
  const s = e.conversationHeaders,
    o = new Set(t.conversationHeaders.map(u => u.bubbleId)),
    a = s.findIndex(u => !o.has(u.bubbleId)),
    c = Math.min(n ?? (a === -1 ? s.length : a), s.length),
    l = {
      ...e.conversationMap
    };
  for (const u of r) l[u.bubbleId] = t.conversationMap[u.bubbleId];
  return {
    conversationMap: l,
    conversationHeaders: [...s.slice(0, c), ...r, ...s.slice(c)]
  };
}
function vWh(e) {
  return e.echoedUserMessage?.messageId.trim() ?? "";
}
function xB_(e, t) {
  const n = vWh(e);
  return n.length > 0 && t.conversationMap[n] !== void 0;
}
function AB_(e, t) {
  if (t === void 0) return !1;
  const n = vWh(e);
  return n.length === 0 || t.conversationMap[n] !== void 0;
}
function RB_(e, t) {
  if (!e || e.modelName !== t.modelName || e.maxMode === !0 != (t.maxMode === !0)) return !1;
  const n = e.selectedModels ?? [],
    i = t.selectedModels ?? [];
  return n.length !== i.length ? !1 : n.every((r, s) => {
    const o = i[s],
      a = r.parameters ?? [],
      c = o.parameters ?? [];
    return r.modelId === o.modelId && a.length === c.length && a.every((l, u) => l.id === c[u].id && l.value === c[u].value);
  });
}
function _Wh(e) {
  return e >= 50 ? "50_plus" : e >= 10 ? "10_49" : e >= 5 ? "5_9" : "1_4";
}
function MB_(e) {
  f5(t => {
    t.setFingerprint(["agent-host-watch-deleted-burst"]), t.setLevel("warning"), t.setTag("agent_host.watch_deleted.unknown_bucket", _Wh(e.unknownSessionIds.length)), t.setTag("agent_host.watch_deleted.known_bucket", _Wh(e.knownSessionIds.length)), t.setTag("agent_host.watch_deleted.discovery_watch_active", String(e.discoveryWatchActive)), t.setTag("agent_host.watch_deleted.snapshot_received", String(e.snapshotReceived)), t.setContext("agent_host_watch_deleted_burst", {
      unknown_count: e.unknownSessionIds.length,
      known_count: e.knownSessionIds.length,
      unknown_loaded_count: e.unknownLoadedCount,
      span_ms: e.spanMs,
      ms_since_discovery_watch_started: e.msSinceDiscoveryWatchStarted,
      ms_since_registration_change: e.msSinceRegistrationChange,
      unknown_session_ids: e.unknownSessionIds.slice(0, COo),
      known_session_ids: e.knownSessionIds.slice(0, COo)
    });
    const n = new Error(`Agent host watch deleted burst: ${e.unknownSessionIds.length} unknown / ${e.knownSessionIds.length} known sessions in ${e.spanMs}ms`);
    n.name = "AgentHostWatchDeletedBurst", u2(n);
  });
}