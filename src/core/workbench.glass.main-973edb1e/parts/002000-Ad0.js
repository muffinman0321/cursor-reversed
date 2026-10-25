function Ad0(t, e) {
  const n = e.kind === x2n.SHELL ? "shell" : e.kind === x2n.SUBAGENT ? "subagent" : void 0;
  if (n === void 0) return;
  const i = SAk(e.metadata),
    r = {
      id: e.id,
      kind: n,
      composerId: e.ownerId || t,
      title: i.title ?? e.id
    };
  return i.startTimeMs !== void 0 && (r.startTimeMs = i.startTimeMs), n === "subagent" && (r.subagentComposerId = e.id), r;
}
var N9f,
  L9f,
  O9f,
  Rd0 = L({
    "agentHostBackgroundWorkMirror.js"() {
      "use strict";

      E(), fo(), Xn(), Ve(), uie(), I$(), N9f = 5, L9f = 16, O9f = class {
        constructor(t, e, n, i = 250, r = N9f) {
          this._providerService = t, this._backgroundWorkService = e, this._logService = n, this._restartDelayMs = i, this._maxRestartAttempts = r, this._hostWorkIdsBySession = new Map(), this._watches = new Map(), this._restartDelays = new ua(), this._restartAttempts = new Map(), this._nextGeneration = 1, this._disposed = !1;
        }
        ensureWatch(t) {
          this._disposed || this._watches.has(t) || this._restartDelays.has(t) || this._startWatch(t);
        }
        start(t) {
          this._disposed || (this._cancelRestart(t), this._restartAttempts.delete(t), this._stopWatch(t, {
            clearTray: !0,
            markMirrorInactive: !1
          }), this._startWatch(t));
        }
        stop(t) {
          this._cancelRestart(t), this._restartAttempts.delete(t), this._stopWatch(t, {
            clearTray: !0,
            clearLifecycleSubagents: !0,
            markMirrorInactive: !0
          });
        }
        stopAll() {
          for (const t of [...this._watches.keys(), ...this._hostWorkIdsBySession.keys(), ...this._restartDelays.keys()]) this.stop(t);
        }
        dispose() {
          this._disposed = !0, this.stopAll(), this._restartDelays.dispose();
        }
        _startWatch(t) {
          this._cancelRestart(t);
          const e = this._nextGeneration++,
            n = new Al(),
            i = {
              generation: e,
              cancellation: n,
              cancelSubscription: void 0
            };
          this._watches.set(t, i), this._backgroundWorkService.setHostSessionMirrorActive(t, !0), this._clearSessionTrayRows(t, {
            clearLifecycleSubagents: !1
          });
          const r = new Uhs({
              sessionId: t
            }).toBinary(),
            s = this._providerService.watchSessionBackgroundWork(r)[Symbol.asyncIterator]();
          i.cancelSubscription = n.token.onCancellationRequested(() => {
            s.return?.();
          }), (async () => {
            let o = !1;
            try {
              for (; !n.token.isCancellationRequested;) {
                const a = await s.next();
                if (!this._isCurrentGeneration(t, e, n) || a.done) break;
                const l = jhs.fromBinary(a.value);
                if (!(l.event.case !== "snapshot" && l.event.case !== "state")) {
                  if (!this._isCurrentGeneration(t, e, n)) break;
                  this._restartAttempts.delete(t), this._applyHostBackgroundWork(t, l.event.value.work);
                }
              }
            } catch (a) {
              n.token.isCancellationRequested || (this._logService.warn("[AgentHostBackgroundWorkMirror] background-work watch failed", a), o = !0);
            } finally {
              i.cancelSubscription?.dispose(), i.cancelSubscription = void 0, await s.return?.();
              const a = this._isCurrentGeneration(t, e, n);
              n.dispose(), a && (this._watches.delete(t), this._clearSyncedHostBackgroundWork(t), o && !this._disposed ? this._scheduleRestart(t) : (this._restartAttempts.delete(t), this._backgroundWorkService.setHostSessionMirrorActive(t, !1)));
            }
          })();
        }
        _isCurrentGeneration(t, e, n) {
          const i = this._watches.get(t);
          return !this._disposed && i !== void 0 && i.generation === e && i.cancellation === n && !n.token.isCancellationRequested;
        }
        _applyHostBackgroundWork(t, e) {
          const n = this._hostWorkIdsBySession.get(t) ?? new Set(),
            i = [],
            r = new Set();
          for (const s of e) {
            const o = Ad0(t, s);
            o && (i.push(o), r.add(o.id));
          }
          this._backgroundWorkService.replaceSessionBackgroundWork(t, n, i), this._hostWorkIdsBySession.set(t, r);
        }
        _clearSyncedHostBackgroundWork(t) {
          const e = this._hostWorkIdsBySession.get(t) ?? new Set();
          e.size > 0 && this._backgroundWorkService.replaceSessionBackgroundWork(t, e, []);
        }
        _clearSessionTrayRows(t, e) {
          const n = this._hostWorkIdsBySession.get(t) ?? new Set(),
            i = new Set(n);
          for (const r of this._backgroundWorkService.getComposerBackgroundWork(t)) !e.clearLifecycleSubagents && r.kind === "subagent" && !n.has(r.id) || i.add(r.id);
          i.size > 0 && this._backgroundWorkService.replaceSessionBackgroundWork(t, i, []), this._hostWorkIdsBySession.delete(t);
        }
        _stopWatch(t, e) {
          const n = this._watches.get(t);
          n && (n.cancelSubscription?.dispose(), n.cancelSubscription = void 0, n.cancellation.cancel(), n.cancellation.dispose(), this._watches.delete(t)), e.clearTray && (e.clearLifecycleSubagents ? this._clearSessionTrayRows(t, {
            clearLifecycleSubagents: !0
          }) : this._clearSyncedHostBackgroundWork(t)), e.markMirrorInactive && this._backgroundWorkService.setHostSessionMirrorActive(t, !1);
        }
        _scheduleRestart(t) {
          if (this._disposed || this._restartDelays.has(t) || this._watches.has(t)) return;
          const e = (this._restartAttempts.get(t) ?? 0) + 1;
          if (e > this._maxRestartAttempts) {
            this._logService.warn(`[AgentHostBackgroundWorkMirror] giving up restart for session ${t} after ${this._maxRestartAttempts} attempts`), this._restartAttempts.delete(t), this._backgroundWorkService.setHostSessionMirrorActive(t, !1);
            return;
          }
          this._restartAttempts.set(t, e), this._backgroundWorkService.setHostSessionMirrorActive(t, !0);
          const n = Math.min(2 ** (e - 1), L9f),
            i = this._restartDelayMs * n;
          this._restartDelays.set(t, $l(() => {
            this._restartDelays.deleteAndDispose(t), !(this._disposed || this._watches.has(t)) && this._startWatch(t);
          }, i));
        }
        _cancelRestart(t) {
          this._restartDelays.deleteAndDispose(t);
        }
      };
    }
  });
function Pd0(t, e) {
  const {
    question: n
  } = e;
  switch (n.case) {
    case void 0:
      return;
    case "interactionQuery":
      {
        const i = n.value;
        return async r => ({
          case: "interactionResponse",
          value: await t.interactionListener.query(r, i)
        });
      }
    default:
      return async i => {
        if (t.interactionListener.answerHostQuestion === void 0) throw new Error("This surface cannot show a Host question");
        return t.interactionListener.answerHostQuestion(i, n);
      };
  }
}
function F9f(t, e) {
  const {
    question: n
  } = t;
  switch (n.case) {
    case "interactionQuery":
      {
        const i = xef(n.value, e);
        return i === void 0 ? void 0 : {
          case: "interactionResponse",
          value: i
        };
      }
    case "execApproval":
      return {
        case: "execApproval",
        value: new hYt({
          approved: !1,
          reason: e
        })
      };
    case "mcpElicitation":
      return {
        case: "mcpElicitation",
        value: new W4e({
          action: G4e.CANCEL
        })
      };
    default:
      return;
  }
}
var B9f,
  U9f,
  j9f,
  RSl,
  vms,
  _ms = L({
    "agentHostInteractionMirror.js"() {
      "use strict";

      E(), dV(), TP(), I$(), Xn(), Ve(), B9f = 250, U9f = "The user was not shown this request because the approval prompt failed", j9f = "The user was not shown this request because the interaction watch failed", RSl = class extends IS {
        constructor(t) {
          super("Another client answered this interaction."), this.resolution = t;
        }
      }, vms = class {
        constructor(t, e, n, i) {
          this.sessionId = t, this.providerService = e, this.logService = n, this.onDidClose = i, this.projection = new jZm(), this.live = new Map(), this.actionable = new Map(), this.prompts = new Map(), this.requestedInteractions = new Map(), this.watchFailureResponses = new Set(), this.retryTimer = new ei(), this.watchFailureState = "canRetry", this.disposed = !1;
        }
        bindSurface(t) {
          this.surface = {
            ctx: t.ctx,
            interactionListener: t.interactionListener,
            onSurfaceFailure: t.onSurfaceFailure
          }, this.watchFailureState = "canRetry", this.ensureWatch();
          for (const e of this.actionable.values()) this.startPrompt(e);
        }
        observeSessionEvent(t) {
          if (t.event.case === "turnAwaitingInput") {
            const e = new e2i({
              interactionId: t.event.value.interactionId,
              turnId: t.event.value.turnId,
              question: t.event.value.question
            });
            this.requestedInteractions.set(e.interactionId, e), this.applyChanges(this.projection.observeRequest(e.interactionId)), this.watchFailureState === "unavailable" && !this.surfaceLeavesPending() && this.failCloseInteraction(e);
          } else if (t.event.case === "interactionResolved") {
            const {
              interactionId: e,
              resolution: n
            } = t.event.value;
            this.requestedInteractions.delete(e), this.cancelPrompt(e, n), this.applyChanges(this.projection.observeResolution(e));
          }
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.retryTimer.dispose(), this.clearPending(), this.iterator?.return?.(), this.iterator = void 0, this.requestedInteractions.clear());
        }
        ensureWatch() {
          if (this.disposed || this.iterator !== void 0 || this.watchFailureState === "unavailable") return;
          const t = this.providerService.watchSessionInteractions(new D2n({
            sessionId: this.sessionId
          }).toBinary())[Symbol.asyncIterator]();
          this.iterator = t;
          const e = () => this.disposed || this.iterator !== t;
          (async () => {
            let n = !1,
              i = !1;
            try {
              for (;;) {
                const r = await t.next();
                if (e()) return;
                if (r.done) {
                  i = !0;
                  break;
                }
                const s = t2i.fromBinary(r.value);
                if (!(s.event.case !== "snapshot" && s.event.case !== "state")) {
                  this.live.clear();
                  for (const o of s.event.value.interactions) this.live.set(o.interactionId, o);
                  this.applyChanges(this.projection.replacePending(s.event.value.interactions));
                }
              }
            } catch (r) {
              if (e()) return;
              n = !0, this.logService.warn("[AgentHostInteractionMirror] interaction watch failed", {
                sessionId: this.sessionId,
                error: r
              });
            } finally {
              await t.return?.(), e() || (this.iterator = void 0, n && this.watchFailureState === "retryUsed" && (this.watchFailureState = "unavailable", this.surfaceLeavesPending() ? this.logService.warn("[AgentHostInteractionMirror] interaction watch unavailable; leaving the projected turn's interactions pending", {
                sessionId: this.sessionId
              }) : this.failCloseKnownInteractions()), this.live.clear(), this.clearPending(), i ? (this.retryTimer.dispose(), this.disposed = !0, this.onDidClose?.()) : n && this.watchFailureState === "canRetry" && (this.watchFailureState = "retryUsed", this.retryTimer.value = $l(() => {
                this.retryTimer.clear(), this.ensureWatch();
              }, B9f)));
            }
          })();
        }
        applyChanges(t) {
          for (const e of t) {
            if (e.case === "activate") {
              const n = new e2i(e.interaction);
              this.actionable.set(n.interactionId, n), this.startPrompt(n);
              continue;
            }
            this.actionable.delete(e.interactionId), this.requestedInteractions.has(e.interactionId) || this.cancelPrompt(e.interactionId);
          }
        }
        clearPending() {
          this.applyChanges(this.projection.clearPending());
          for (const t of [...this.prompts.keys()]) this.cancelPrompt(t);
        }
        cancelPrompt(t, e) {
          const n = this.prompts.get(t);
          if (n === void 0) return;
          this.prompts.delete(t);
          const i = e !== void 0 && e.case !== "cancelled" && e.case !== "failed" && e.case !== void 0;
          n(i ? new RSl(e) : new IS("Host interaction is no longer pending."));
        }
        startPrompt(t) {
          const e = this.surface,
            n = e === void 0 ? void 0 : Pd0(e, t);
          if (e === void 0 || n === void 0 || this.prompts.has(t.interactionId)) return;
          const [i, r] = e.ctx.withCancel();
          this.prompts.set(t.interactionId, r);
          const s = (o, a) => {
            this.logService.warn(`[AgentHostInteractionMirror] projected surface ${a}; leaving the interaction pending`, {
              sessionId: this.sessionId,
              interactionId: t.interactionId,
              error: o
            }), this.prompts.delete(t.interactionId);
          };
          (async () => {
            let o;
            try {
              o = await n(i);
            } catch (c) {
              if (i.signal.aborted) return;
              if (e.onSurfaceFailure === "leavePending") {
                s(c, "could not answer");
                return;
              }
              const u = F9f(t, U9f);
              if (u === void 0) {
                this.logService.warn("[AgentHostInteractionMirror] surface interaction query failed with no safe fallback; interrupting turn", c), this.interruptTurn(t.turnId);
                return;
              }
              this.logService.warn("[AgentHostInteractionMirror] surface interaction query failed; sending fail-closed response", c), o = u;
            }
            const a = await this.providerService.respondToInteraction(new pYt({
                sessionId: this.sessionId,
                interactionId: t.interactionId,
                answer: o
              }).toBinary()),
              l = JRi.fromBinary(a).status;
            l !== dYt.ACCEPTED && l !== dYt.ALREADY_RESOLVED && this.logService.warn("[AgentHostInteractionMirror] agent host rejected interaction response", {
              sessionId: this.sessionId,
              interactionId: t.interactionId,
              status: l
            });
          })().catch(o => {
            if (!i.signal.aborted) {
              if (e.onSurfaceFailure === "leavePending") {
                s(o, "could not deliver its answer");
                return;
              }
              this.logService.warn("[AgentHostInteractionMirror] responding to host interaction failed", {
                sessionId: this.sessionId,
                interactionId: t.interactionId,
                error: o
              }), this.interruptTurn(t.turnId);
            }
          });
        }
        surfaceLeavesPending() {
          return this.surface?.onSurfaceFailure === "leavePending";
        }
        failCloseKnownInteractions() {
          for (const t of this.live.values()) this.failCloseInteraction(t);
          for (const t of this.requestedInteractions.values()) this.failCloseInteraction(t);
        }
        failCloseInteraction(t) {
          if (this.watchFailureResponses.has(t.interactionId)) return;
          this.watchFailureResponses.add(t.interactionId);
          const e = F9f(t, j9f);
          if (e === void 0) {
            this.logService.warn("[AgentHostInteractionMirror] interaction watch failed with no safe fallback; interrupting turn", {
              sessionId: this.sessionId,
              interactionId: t.interactionId
            }), this.interruptTurn(t.turnId);
            return;
          }
          (async () => {
            const n = await this.providerService.respondToInteraction(new pYt({
                sessionId: this.sessionId,
                interactionId: t.interactionId,
                answer: e
              }).toBinary()),
              i = JRi.fromBinary(n).status;
            i === dYt.ACCEPTED || i === dYt.ALREADY_RESOLVED || (this.logService.warn("[AgentHostInteractionMirror] agent host rejected fail-closed interaction response; interrupting turn", {
              sessionId: this.sessionId,
              interactionId: t.interactionId,
              status: i
            }), await this.interruptTurn(t.turnId));
          })().catch(n => {
            this.logService.warn("[AgentHostInteractionMirror] responding to interaction after watch failure failed; interrupting turn", {
              sessionId: this.sessionId,
              interactionId: t.interactionId,
              error: n
            }), this.interruptTurn(t.turnId);
          });
        }
        async interruptTurn(t) {
          try {
            await this.providerService.interruptTurn(new uMe({
              sessionId: this.sessionId,
              turnId: t,
              reason: "Interaction surface failed",
              initiatedBy: MJ.CLIENT_ERROR
            }).toBinary());
          } catch (e) {
            this.logService.warn("[AgentHostInteractionMirror] interrupting failed interaction turn failed", {
              sessionId: this.sessionId,
              turnId: t,
              error: e
            });
          }
        }
      };
    }
  });
function bms(t) {
  const e = t.at(-1);
  return {
    afterBubbleId: e?.type === qr.HUMAN && !e.serverBubbleId ? void 0 : e?.bubbleId,
    headerCount: t.length
  };
}
function $2i(t, e) {
  if (e === void 0) return;
  const n = e.afterBubbleId === void 0 ? -1 : t.findLastIndex(i => i.bubbleId === e.afterBubbleId);
  return n < 0 ? e.headerCount : n + 1;
}
var PSl = L({
  "agentHostTurnStart.js"() {
    "use strict";

    E(), ju();
  }
});
function $9f(t, e) {
  const n = $2i(t, e) ?? Md0(t);
  return new Set(t.slice(n).filter(i => i.type === qr.HUMAN).map(i => i.bubbleId));
}
function Md0(t) {
  const e = i => t[i].type === qr.HUMAN;
  let n = t.findLastIndex(i => i.type === qr.HUMAN);
  if (n === -1) return t.length;
  for (; n > 0 && e(n - 1);) n--;
  return n;
}
function H9f({
  hydrated: t,
  current: e,
  questionIds: n
}) {
  const i = e.conversationHeaders.filter(c => n.has(c.bubbleId) && e.conversationMap[c.bubbleId] !== void 0),
    r = new Map(i.map(c => [c.bubbleId, c])),
    s = new Map(i.filter(c => c.serverBubbleId).map(c => [c.serverBubbleId, c])),
    o = {
      ...t.conversationMap
    },
    a = new Set(),
    l = t.conversationHeaders.map(c => {
      const u = c.type === qr.HUMAN ? r.get(c.bubbleId) ?? (c.serverBubbleId ? s.get(c.serverBubbleId) : void 0) : void 0;
      return u === void 0 || a.has(u.bubbleId) ? c : (a.add(u.bubbleId), delete o[c.bubbleId], o[u.bubbleId] = e.conversationMap[u.bubbleId], u);
    });
  for (const c of i) a.has(c.bubbleId) || (o[c.bubbleId] = e.conversationMap[c.bubbleId], l.push(c));
  return {
    conversationMap: o,
    conversationHeaders: l
  };
}
var W9f = L({
  "agentHostReplayTranscript.js"() {
    "use strict";

    E(), ju(), PSl();
  }
});
function G9f(t) {
  return t === iTe.RUNNING || t === iTe.AWAITING_INPUT;
}
function q9f(t, e) {
  if (t === void 0 || t === a2.UNSPECIFIED) return;
  const n = MKt(t);
  return n === e ? void 0 : n;
}
function z9f(t, e, n) {
  const i = new Set(t.conversationHeaders.map(u => u.bubbleId)),
    r = e.conversationHeaders.filter(u => u.type === qr.HUMAN && !i.has(u.bubbleId));
  if (r.length === 0) return;
  const s = t.conversationHeaders,
    o = new Set(e.conversationHeaders.map(u => u.bubbleId)),
    a = s.findIndex(u => !o.has(u.bubbleId)),
    l = Math.min(n ?? (a === -1 ? s.length : a), s.length),
    c = {
      ...t.conversationMap
    };
  for (const u of r) c[u.bubbleId] = e.conversationMap[u.bubbleId];
  return {
    conversationMap: c,
    conversationHeaders: [...s.slice(0, l), ...r, ...s.slice(l)]
  };
}
function V9f(t) {
  return t.echoedUserMessage?.messageId.trim() ?? "";
}
function Dd0(t, e) {
  const n = V9f(t);
  return n.length > 0 && e.conversationMap[n] !== void 0;
}
function Nd0(t, e) {
  if (e === void 0) return !1;
  const n = V9f(t);
  return n.length === 0 || e.conversationMap[n] !== void 0;
}
function Ld0(t, e) {
  if (!t || t.modelName !== e.modelName || t.maxMode === !0 != (e.maxMode === !0)) return !1;
  const n = t.selectedModels ?? [],
    i = e.selectedModels ?? [];
  return n.length !== i.length ? !1 : n.every((r, s) => {
    const o = i[s],
      a = r.parameters ?? [],
      l = o.parameters ?? [];
    return r.modelId === o.modelId && a.length === l.length && a.every((c, u) => c.id === l[u].id && c.value === l[u].value);
  });
}
function K9f(t) {
  return t >= 50 ? "50_plus" : t >= 10 ? "10_49" : t >= 5 ? "5_9" : "1_4";
}
function Od0(t) {
  f8(e => {
    e.setFingerprint(["agent-host-watch-deleted-burst"]), e.setLevel("warning"), e.setTag("agent_host.watch_deleted.unknown_bucket", K9f(t.unknownSessionIds.length)), e.setTag("agent_host.watch_deleted.known_bucket", K9f(t.knownSessionIds.length)), e.setTag("agent_host.watch_deleted.discovery_watch_active", String(t.discoveryWatchActive)), e.setTag("agent_host.watch_deleted.snapshot_received", String(t.snapshotReceived)), e.setContext("agent_host_watch_deleted_burst", {
      unknown_count: t.unknownSessionIds.length,
      known_count: t.knownSessionIds.length,
      unknown_loaded_count: t.unknownLoadedCount,
      span_ms: t.spanMs,
      ms_since_discovery_watch_started: t.msSinceDiscoveryWatchStarted,
      ms_since_registration_change: t.msSinceRegistrationChange,
      unknown_session_ids: t.unknownSessionIds.slice(0, DSl),
      known_session_ids: t.knownSessionIds.slice(0, DSl)
    });
    const n = new Error(`Agent host watch deleted burst: ${t.unknownSessionIds.length} unknown / ${t.knownSessionIds.length} known sessions in ${t.spanMs}ms`);
    n.name = "AgentHostWatchDeletedBurst", M3(n);
  });
}