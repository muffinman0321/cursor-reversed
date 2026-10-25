var yHh,
  SHh,
  kHh,
  wHh,
  CHh,
  THh,
  Y2o,
  j3_ = W({
    "subagentExecutor.js"() {
      "use strict";

      I(), _Z(), GS(), Eq(), Stt(), yHh = 100, SHh = 100, kHh = "watchVideo", wHh = 5, CHh = 35 * 1024 * 1024, THh = 32, Y2o = class {
        constructor(e, t = () => !1, n, i, r) {
          this.subagentComposerService = e, this.isSubagentInterruptEnabled = t, this.cloudSubagentRunner = n, this.experimentService = i, this.backgroundSubagentStopHook = r, this.handles = new Map(), this.activeForegroundExecutions = new Map(), this.pendingForegroundBackgroundToolCallIds = new Set(), this.backgroundRunOrdinalByAgent = new Map(), this.interruptedBackgroundRunKeys = new Set(), this.pendingIdempotentReplayAgentIds = new Set(), this.runningLocalSubagentRunCount = 0;
        }
        async createOrResumeSession(e, t) {
          let n, i;
          try {
            if (this.isAwaitBackgroundMode(t)) return t.resumeAgentId;
            const r = await this.withReplayResumeTarget(t);
            if (t = r.args, r.idempotentReplayResume) {
              if (t.resumeAgentId) {
                if (!this.pendingIdempotentReplayAgentIds.has(t.resumeAgentId) && this.pendingIdempotentReplayAgentIds.size >= SHh) {
                  const a = this.pendingIdempotentReplayAgentIds.values().next().value;
                  a !== void 0 && this.pendingIdempotentReplayAgentIds.delete(a);
                }
                this.pendingIdempotentReplayAgentIds.add(t.resumeAgentId), i = t.resumeAgentId;
              }
            } else await this.handleRunningBackgroundResume(t);
            if (this.isCloudEnvironment(t)) {
              const a = await this.requireCloudSubagentRunner().createOrResumeCloudSubagent(this.toSubagentExecutorArgs(t, e, r));
              return this.subagentComposerService.linkParentToSubagent(t.toolCallId, a, t.parentConversationId), a;
            }
            const s = await this.subagentComposerService.createOrResumeSubagent(this.toSubagentExecutorArgs(t, e, r));
            return n = s.data.composerId, this.handles.set(n, s), n;
          } catch (r) {
            throw i && this.pendingIdempotentReplayAgentIds.delete(i), this.toHostError(r, n ?? t.resumeAgentId);
          }
        }
        async withReplayResumeTarget(e) {
          if (e.resumeAgentId || e.forkAgentId || !e.toolCallId || this.isCloudEnvironment(e)) return {
            args: e
          };
          const t = e.parentConversationId?.trim(),
            n = await this.subagentComposerService.findSubagentForToolCall(e.toolCallId, t || void 0);
          return n ? {
            args: {
              ...e,
              resumeAgentId: n
            },
            idempotentReplayResume: !0
          } : {
            args: e
          };
        }
        async replayRunningBackgroundHandoff(e, t) {
          if (this.pendingIdempotentReplayAgentIds.delete(e) && this.subagentComposerService.isRunningInBackground({
            composerId: e
          })) return this.handles.delete(e), {
            status: "background",
            backgroundReason: t.runInBackground ? ebe.AGENT_REQUEST : ebe.USER_REQUEST,
            transcriptPath: await this.resolveBackgroundTranscriptPath(e, void 0),
            toolCallCount: 0
          };
        }
        async handleRunningBackgroundResume(e) {
          if (this.isQueueableResumeMode(e) && this.subagentComposerService.isRunningInBackground({
            composerId: e.resumeAgentId
          })) if (e.interrupt === !0 && this.isSubagentInterruptEnabled()) {
            const t = e.parentConversationId ?? "",
              n = this.cloudSubagentRunner?.isCloudSubagentOwnedByParent(e.resumeAgentId, t) === !0;
            let i = await this.subagentComposerService.canInterruptSubagentTree({
              composerId: e.resumeAgentId,
              parentConversationId: t
            });
            if (!i && n && (i = !0), !i) throw new Error(P3n);
            const r = this.currentBackgroundRunKey(e.resumeAgentId);
            r && this.interruptedBackgroundRunKeys.add(r), n && this.cloudSubagentRunner?.markAsInterrupted(e.resumeAgentId), this.subagentComposerService.interruptSubagentTree(e.resumeAgentId);
          } else throw new Error(P3n);
        }
        async runSession(e, t, n, i) {
          try {
            if (this.isAwaitBackgroundMode(n)) return this.awaitBackgroundSubagent(n.resumeAgentId, e.signal);
            const r = await this.replayRunningBackgroundHandoff(t, n);
            if (r) return r;
            if (this.isCloudEnvironment(n)) return this.runCloudSession(e, t, n);
            const s = this.handles.get(t);
            if (!s) return {
              status: "error",
              error: `Composer not found for run: ${t}`
            };
            const o = {
                args: n,
                startTimeMs: Date.now()
              },
              a = this.toSubagentExecutorArgs(n, e),
              c = n.continuationConfig,
              l = this.tryAcquireLocalRunSlot({
                bypassCap: n.interrupt === !0 && !!n.resumeAgentId
              });
            if (l === void 0) return {
              status: "error",
              error: bi_({
                maxRunning: this.getMaxRunningLocalSubagents()
              })
            };
            const u = {
              parentComposerId: a.parentConversationId,
              toolCallId: n.toolCallId
            };
            if (n.runInBackground) {
              const x = new AbortController(),
                A = {
                  ...a,
                  abortSignal: x.signal
                },
                M = (c ? this.subagentComposerService.runWithContinuation(A, s, c) : this.subagentComposerService.runSubagentWithHandle(A, s)).finally(l);
              return this.handoffToBackground(t, n.toolCallId, M, x, ebe.AGENT_REQUEST, u, o);
            }
            const h = new AbortController();
            let p = !1;
            const g = () => {
              p || h.abort();
            };
            e.signal.addEventListener("abort", g, {
              once: !0
            }), e.signal.aborted && g();
            const f = {
                ...a,
                abortSignal: h.signal
              },
              v = (c ? this.subagentComposerService.runWithContinuation(f, s, c) : this.subagentComposerService.runSubagentWithHandle(f, s)).finally(l);
            let b;
            const y = new Promise(x => {
                b = x;
              }),
              w = {
                requestBackground: () => p || h.signal.aborted ? !1 : (p = !0, e.signal.removeEventListener("abort", g), b?.(), !0)
              },
              E = n.toolCallId;
            E && this.subagentComposerService.isLongRunningJobsEnabled() && (this.activeForegroundExecutions.set(E, w), this.pendingForegroundBackgroundToolCallIds.delete(E) && w.requestBackground());
            try {
              const x = await Promise.race([v.then(M => ({
                kind: "completed",
                result: M
              })), y.then(() => ({
                kind: "backgrounded"
              }))]);
              if (x.kind === "backgrounded") return this.handoffToBackground(t, E, v, h, ebe.USER_REQUEST, u, o);
              const A = x.result;
              return A.success ? {
                status: "completed",
                finalMessage: A.finalMessage,
                toolCallCount: A.toolCallCount ?? 0
              } : {
                status: "error",
                error: A.error ?? "Unknown subagent error"
              };
            } finally {
              E && this.activeForegroundExecutions.get(E) === w && this.activeForegroundExecutions.delete(E), p || e.signal.removeEventListener("abort", g), this.handles.delete(t);
            }
          } catch (r) {
            throw this.pendingIdempotentReplayAgentIds.delete(t), this.toHostError(r, t);
          }
        }
        releaseSession(e) {
          this.handles.delete(e), this.pendingIdempotentReplayAgentIds.delete(e);
        }
        async runCloudSession(e, t, n) {
          const i = this.requireCloudSubagentRunner(),
            r = {
              args: n,
              startTimeMs: Date.now()
            },
            s = this.toSubagentExecutorArgs(n, e),
            o = {
              parentComposerId: n.parentConversationId,
              toolCallId: n.toolCallId,
              suppressTranscriptPath: !0
            };
          if (n.runInBackground) {
            const b = new AbortController(),
              y = {
                ...s,
                abortSignal: b.signal
              },
              w = i.runCloudSubagent(t, y);
            return this.handoffToBackground(t, n.toolCallId, w, b, ebe.AGENT_REQUEST, o, r);
          }
          const a = new AbortController();
          let c = !1;
          const l = () => {
            c || a.abort();
          };
          e.signal.addEventListener("abort", l, {
            once: !0
          }), e.signal.aborted && l();
          const u = {
              ...s,
              abortSignal: a.signal
            },
            h = i.runCloudSubagent(t, u);
          let p;
          const g = new Promise(b => {
              p = b;
            }),
            f = {
              requestBackground: () => c || a.signal.aborted ? !1 : (c = !0, e.signal.removeEventListener("abort", l), p?.(), !0)
            },
            v = n.toolCallId;
          v && this.subagentComposerService.isLongRunningJobsEnabled() && (this.activeForegroundExecutions.set(v, f), this.pendingForegroundBackgroundToolCallIds.delete(v) && f.requestBackground());
          try {
            const b = await Promise.race([h.then(w => ({
              kind: "completed",
              result: w
            })), g.then(() => ({
              kind: "backgrounded"
            }))]);
            if (b.kind === "backgrounded") return this.handoffToBackground(t, v, h, a, ebe.USER_REQUEST, o, r);
            const y = b.result;
            return vHh(y);
          } finally {
            v && this.activeForegroundExecutions.get(v) === f && this.activeForegroundExecutions.delete(v), c || e.signal.removeEventListener("abort", l);
          }
        }
        forceBackgroundByToolCallId(e) {
          const t = this.activeForegroundExecutions.get(e);
          let n;
          if (t) n = t.requestBackground() === !0 ? Vwt.ACCEPTED : Vwt.NOT_FOUND;else {
            if (this.pendingForegroundBackgroundToolCallIds.size >= yHh) {
              const i = this.pendingForegroundBackgroundToolCallIds.values().next().value;
              i !== void 0 && this.pendingForegroundBackgroundToolCallIds.delete(i);
            }
            this.pendingForegroundBackgroundToolCallIds.add(e), n = Vwt.ACCEPTED;
          }
          return new Sji({
            status: n
          });
        }
        async handoffToBackground(e, t, n, i, r, s, o) {
          const a = this.nextBackgroundRunKey(e),
            c = n.catch(u => {
              const h = Rg(u);
              return console.error("[subagentExecutor] Background subagent failed", {
                agentId: e,
                toolCallId: t,
                errorType: u instanceof Error ? u.name : "unknown",
                errorMessage: h
              }), {
                success: !1,
                composerId: e,
                error: h
              };
            });
          this.subagentComposerService.registerBackgroundPromise({
            composerId: e,
            promise: c,
            abortController: i,
            metadata: s
          }), t !== void 0 ? c.then(u => {
            const h = this.interruptedBackgroundRunKeys.delete(a);
            !u.success && !h && !this.subagentComposerService.hasQueuedResumePending({
              composerId: e
            }) && this.subagentComposerService.notifyBackgroundFailure({
              toolCallId: t,
              error: u.error ?? "Unknown subagent error",
              parentComposerId: s?.parentComposerId
            });
          }) : c.finally(() => {
            this.interruptedBackgroundRunKeys.delete(a);
          });
          const l = this.backgroundSubagentStopHook;
          return l && t && o && c.then(u => l.run(H3_({
            agentId: e,
            toolCallId: t,
            parentComposerId: s?.parentComposerId ?? o.args.parentConversationId ?? "",
            launch: o,
            result: u,
            aborted: i.signal.aborted
          }))), this.handles.delete(e), {
            status: "background",
            backgroundReason: r,
            transcriptPath: await this.resolveBackgroundTranscriptPath(e, s),
            toolCallCount: 0
          };
        }
        async resolveBackgroundTranscriptPath(e, t) {
          if (t?.suppressTranscriptPath !== !0) return t?.transcriptPath ?? (await this.subagentComposerService.resolveBackgroundTranscriptPath(e));
        }
        isCloudEnvironment(e) {
          return e.environment === coe.CLOUD;
        }
        requireCloudSubagentRunner() {
          if (!this.cloudSubagentRunner) throw new Error("Cloud subagent runner is not available.");
          return this.cloudSubagentRunner;
        }
        nextBackgroundRunKey(e) {
          const t = (this.backgroundRunOrdinalByAgent.get(e) ?? 0) + 1;
          return this.backgroundRunOrdinalByAgent.set(e, t), `${e}:${t}`;
        }
        currentBackgroundRunKey(e) {
          const t = this.backgroundRunOrdinalByAgent.get(e);
          return t === void 0 ? void 0 : `${e}:${t}`;
        }
        isQueueableResumeMode(e) {
          return !!(e.resumeAgentId && typeof e.prompt == "string" && e.prompt.trim().length > 0);
        }
        isAwaitBackgroundMode(e) {
          if (!this.subagentComposerService.isLongRunningJobsEnabled() || !!!(e.resumeAgentId && (typeof e.prompt != "string" || e.prompt.trim().length === 0) && e.readonly === !0 && e.runInBackground !== !0)) return !1;
          if ((e.parentConversationId ?? "").trim().length === 0) throw new Error(`Missing parentConversationId for subagent await/status check (subagentId: ${e.resumeAgentId})`);
          return !0;
        }
        async awaitBackgroundSubagent(e, t) {
          const n = {
            status: "error",
            error: "Await timed out while task is still running"
          };
          if (t.aborted) return n;
          if (!this.subagentComposerService.isRunningInBackground({
            composerId: e
          })) return {
            status: "error",
            error: "No running background subagent found for given id"
          };
          try {
            const i = await this.subagentComposerService.waitForBackgroundSubagent({
              composerId: e,
              abortSignal: t
            });
            return i.success ? {
              status: "completed",
              finalMessage: i.finalMessage,
              toolCallCount: i.toolCallCount ?? 0
            } : {
              status: "error",
              error: i.error ?? "Unknown subagent error"
            };
          } catch (i) {
            if (t.aborted) return n;
            throw i;
          }
        }
        toSubagentExecutorArgs(e, t, n) {
          return this.validateWatchVideoAttachments(e), K2o(e, t, n);
        }
        validateWatchVideoAttachments(e) {
          if (e.subagentType !== kHh || e.selectedContext === void 0) return;
          const t = e.selectedContext.selectedVideos ?? [],
            n = this.getGeminiVideoAttachmentConfigParam("localMaxVideoAttachmentsPerRequest", wHh);
          if (t.length > n) {
            const s = n === 1 ? "1 file" : `${n} files`;
            throw new Error(`Video attachments are limited to ${s}.`);
          }
          const i = this.getGeminiVideoAttachmentConfigParam("localMaxTotalInlineVideoBytesPerRequest", CHh);
          if (G3_(e.selectedContext) > i) throw new Error(`Video attachments exceed maximum total inline size of ${i} bytes (${Math.round(i / 1024 / 1024)}MB).`);
        }
        getGeminiVideoAttachmentConfigParam(e, t) {
          return this.experimentService?.getDynamicConfigParam("gemini_video_attachment_config", e, {
            disableExposureLog: !1
          }) ?? t;
        }
        getMaxRunningLocalSubagents() {
          const e = this.experimentService?.getDynamicConfigParam("local_subagent_limits", "maxRunning", {
            disableExposureLog: !1
          });
          return typeof e == "number" && Number.isFinite(e) && e >= 1 ? Math.floor(e) : THh;
        }
        tryAcquireLocalRunSlot(e) {
          if (e?.bypassCap !== !0 && this.runningLocalSubagentRunCount >= this.getMaxRunningLocalSubagents()) return;
          this.runningLocalSubagentRunCount += 1;
          let t = !1;
          return () => {
            t || (t = !0, this.runningLocalSubagentRunCount -= 1);
          };
        }
        toHostError(e, t) {
          const n = e instanceof Error ? e.message : String(e);
          return new lbo(n, {
            agentId: t,
            cause: e
          });
        }
      };
    }
  }),
  X2o,
  EHh = W({
    "codebaseReference.js"() {
      "use strict";

      I(), nt(), X2o = vn("codebaseReferenceService");
    }
  }),
  nYt,
  O4n = W({
    "agentSkills.js"() {
      "use strict";

      I(), nt(), nYt = vn("agentSkillsService");
    }
  }),
  ior,
  Z2o = W({
    "trackedStateSnapshotService.js"() {
      "use strict";

      I(), nt(), ior = vn("trackedStateSnapshotService");
    }
  }),
  FTt,
  iYt = W({
    "conversationSearch.js"() {
      "use strict";

      I(), nt(), FTt = Zu("conversationSearchService");
    }
  });
function Q2o(e) {
  return e < 0 ? "never" : e < 6e4 ? "lt_60s" : e < 9e5 ? "lt_15m" : e < 72e5 ? "lt_2h" : "gte_2h";
}
function IHh(e, t) {
  return {
    phase: e,
    registration_state: t?.state ?? "unknown",
    reason: t?.reason ?? "unknown",
    ms_since_last_register_bucket: Q2o(t?.msSinceLastChange ?? -1)
  };
}
var rYt,
  F4n,
  EEe,
  J2o = W({
    "agentProviderWaitTimeout.js"() {
      "use strict";

      I(), rYt = 3e4, F4n = 5e3, EEe = 9;
    }
  }),
  eOo,
  V3_ = W({
    "counterObservable.js"() {
      "use strict";

      I(), Nhe(), eOo = class {
        constructor() {
          this._count = new S8(), this._count.set(0);
        }
        get value() {
          return this._count;
        }
        getCurrentCount() {
          const e = this._count.getState();
          return e.state === "fulfilled" ? e.value : 0;
        }
        createLease() {
          this._count.set(this.getCurrentCount() + 1);
          let e = !1;
          return {
            dispose: () => {
              e || (e = !0, this._count.set(Math.max(0, this.getCurrentCount() - 1)));
            }
          };
        }
        createDelayedLease(e) {
          let t,
            n = !1;
          const i = setTimeout(() => {
            n || (t = this.createLease());
          }, e);
          return {
            dispose: () => {
              n || (n = !0, clearTimeout(i), t?.dispose());
            }
          };
        }
        clear() {
          this._count.clear();
        }
      };
    }
  });
function q3_(e) {
  ror = e;
}
function z3_() {
  return ror;
}
function K3_() {
  return new Error(PHh);
}
function Y3_(e) {
  return e?.aborted ? Promise.reject(e.reason ?? new Error("Aborted")) : new Promise((t, n) => {
    let i;
    const r = () => {
      clearTimeout(i), e?.removeEventListener("abort", r), n(e?.reason ?? new Error("Aborted"));
    };
    i = setTimeout(() => {
      e?.removeEventListener("abort", r), t();
    }, DHh), e?.addEventListener("abort", r, {
      once: !0
    });
  });
}
function xHh() {
  const e = k(12212, null),
    t = k(12213, null),
    n = new Mb({
      error: uo.EXTENSION_HOST_TIMEOUT,
      details: {
        title: e,
        detail: t,
        isRetryable: !1,
        shouldShowImmediateError: !0,
        buttons: [{
          label: k(12214, null),
          action: {
            case: "reloadWindow",
            value: new Own()
          }
        }]
      }
    });
  return new Wo(e, ps.DeadlineExceeded, void 0, [n]);
}
function AHh() {
  const e = k(12215, null),
    t = k(12216, null),
    n = new Mb({
      error: uo.EXTENSION_HOST_TIMEOUT,
      details: {
        title: e,
        detail: t,
        isRetryable: !1,
        shouldShowImmediateError: !0,
        buttons: [{
          label: k(12217, null),
          action: {
            case: "reloadWindow",
            value: new Own()
          }
        }]
      }
    });
  return new Wo(e, ps.DeadlineExceeded, void 0, [n]);
}
function X3_(e) {
  const t = e.message;
  if (t.value !== void 0 && "toolCallId" in t.value) return t.value.toolCallId;
}