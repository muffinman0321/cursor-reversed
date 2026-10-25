var X4f,
  Q4f,
  Z4f,
  J4f,
  e9f,
  t9f,
  sSl,
  Vu0 = L({
    "subagentExecutor.js"() {
      "use strict";

      E(), uie(), nT(), Dte(), byt(), X4f = 100, Q4f = 100, Z4f = "watchVideo", J4f = 5, e9f = 35 * 1024 * 1024, t9f = 32, sSl = class {
        constructor(t, e = () => !1, n, i, r) {
          this.subagentComposerService = t, this.isSubagentInterruptEnabled = e, this.cloudSubagentRunner = n, this.experimentService = i, this.backgroundSubagentStopHook = r, this.handles = new Map(), this.activeForegroundExecutions = new Map(), this.pendingForegroundBackgroundToolCallIds = new Set(), this.backgroundRunOrdinalByAgent = new Map(), this.interruptedBackgroundRunKeys = new Set(), this.pendingIdempotentReplayAgentIds = new Set(), this.runningLocalSubagentRunCount = 0;
        }
        async createOrResumeSession(t, e) {
          let n, i;
          try {
            if (this.isAwaitBackgroundMode(e)) return e.resumeAgentId;
            const r = await this.withReplayResumeTarget(e);
            if (e = r.args, r.idempotentReplayResume) {
              if (e.resumeAgentId) {
                if (!this.pendingIdempotentReplayAgentIds.has(e.resumeAgentId) && this.pendingIdempotentReplayAgentIds.size >= Q4f) {
                  const a = this.pendingIdempotentReplayAgentIds.values().next().value;
                  a !== void 0 && this.pendingIdempotentReplayAgentIds.delete(a);
                }
                this.pendingIdempotentReplayAgentIds.add(e.resumeAgentId), i = e.resumeAgentId;
              }
            } else await this.handleRunningBackgroundResume(e);
            if (this.isCloudEnvironment(e)) {
              const a = await this.requireCloudSubagentRunner().createOrResumeCloudSubagent(this.toSubagentExecutorArgs(e, t, r));
              return this.subagentComposerService.linkParentToSubagent(e.toolCallId, a, e.parentConversationId), a;
            }
            const s = await this.subagentComposerService.createOrResumeSubagent(this.toSubagentExecutorArgs(e, t, r));
            return n = s.data.composerId, this.handles.set(n, s), n;
          } catch (r) {
            throw i && this.pendingIdempotentReplayAgentIds.delete(i), this.toHostError(r, n ?? e.resumeAgentId);
          }
        }
        async withReplayResumeTarget(t) {
          if (t.resumeAgentId || t.forkAgentId || !t.toolCallId || this.isCloudEnvironment(t)) return {
            args: t
          };
          const e = t.parentConversationId?.trim(),
            n = await this.subagentComposerService.findSubagentForToolCall(t.toolCallId, e || void 0);
          return n ? {
            args: {
              ...t,
              resumeAgentId: n
            },
            idempotentReplayResume: !0
          } : {
            args: t
          };
        }
        async replayRunningBackgroundHandoff(t, e) {
          if (this.pendingIdempotentReplayAgentIds.delete(t) && this.subagentComposerService.isRunningInBackground({
            composerId: t
          })) return this.handles.delete(t), {
            status: "background",
            backgroundReason: e.runInBackground ? FAe.AGENT_REQUEST : FAe.USER_REQUEST,
            transcriptPath: await this.resolveBackgroundTranscriptPath(t, void 0),
            toolCallCount: 0
          };
        }
        async handleRunningBackgroundResume(t) {
          if (this.isQueueableResumeMode(t) && this.subagentComposerService.isRunningInBackground({
            composerId: t.resumeAgentId
          })) if (t.interrupt === !0 && this.isSubagentInterruptEnabled()) {
            const e = t.parentConversationId ?? "",
              n = this.cloudSubagentRunner?.isCloudSubagentOwnedByParent(t.resumeAgentId, e) === !0;
            let i = await this.subagentComposerService.canInterruptSubagentTree({
              composerId: t.resumeAgentId,
              parentConversationId: e
            });
            if (!i && n && (i = !0), !i) throw new Error(eEi);
            const r = this.currentBackgroundRunKey(t.resumeAgentId);
            r && this.interruptedBackgroundRunKeys.add(r), n && this.cloudSubagentRunner?.markAsInterrupted(t.resumeAgentId), this.subagentComposerService.interruptSubagentTree(t.resumeAgentId);
          } else throw new Error(eEi);
        }
        async runSession(t, e, n, i) {
          try {
            if (this.isAwaitBackgroundMode(n)) return this.awaitBackgroundSubagent(n.resumeAgentId, t.signal);
            const r = await this.replayRunningBackgroundHandoff(e, n);
            if (r) return r;
            if (this.isCloudEnvironment(n)) return this.runCloudSession(t, e, n);
            const s = this.handles.get(e);
            if (!s) return {
              status: "error",
              error: `Composer not found for run: ${e}`
            };
            const o = {
                args: n,
                startTimeMs: Date.now()
              },
              a = this.toSubagentExecutorArgs(n, t),
              l = n.continuationConfig,
              c = this.tryAcquireLocalRunSlot({
                bypassCap: n.interrupt === !0 && !!n.resumeAgentId
              });
            if (c === void 0) return {
              status: "error",
              error: aMk({
                maxRunning: this.getMaxRunningLocalSubagents()
              })
            };
            const u = {
              parentComposerId: a.parentConversationId,
              toolCallId: n.toolCallId
            };
            if (n.runInBackground) {
              const k = new AbortController(),
                w = {
                  ...a,
                  abortSignal: k.signal
                },
                T = (l ? this.subagentComposerService.runWithContinuation(w, s, l) : this.subagentComposerService.runSubagentWithHandle(w, s)).finally(c);
              return this.handoffToBackground(e, n.toolCallId, T, k, FAe.AGENT_REQUEST, u, o);
            }
            const d = new AbortController();
            let h = !1;
            const p = () => {
              h || d.abort();
            };
            t.signal.addEventListener("abort", p, {
              once: !0
            }), t.signal.aborted && p();
            const f = {
                ...a,
                abortSignal: d.signal
              },
              g = (l ? this.subagentComposerService.runWithContinuation(f, s, l) : this.subagentComposerService.runSubagentWithHandle(f, s)).finally(c);
            let _;
            const b = new Promise(k => {
                _ = k;
              }),
              y = {
                requestBackground: () => h || d.signal.aborted ? !1 : (h = !0, t.signal.removeEventListener("abort", p), _?.(), !0)
              },
              S = n.toolCallId;
            S && this.subagentComposerService.isLongRunningJobsEnabled() && (this.activeForegroundExecutions.set(S, y), this.pendingForegroundBackgroundToolCallIds.delete(S) && y.requestBackground());
            try {
              const k = await Promise.race([g.then(T => ({
                kind: "completed",
                result: T
              })), b.then(() => ({
                kind: "backgrounded"
              }))]);
              if (k.kind === "backgrounded") return this.handoffToBackground(e, S, g, d, FAe.USER_REQUEST, u, o);
              const w = k.result;
              return w.success ? {
                status: "completed",
                finalMessage: w.finalMessage,
                toolCallCount: w.toolCallCount ?? 0
              } : {
                status: "error",
                error: w.error ?? "Unknown subagent error"
              };
            } finally {
              S && this.activeForegroundExecutions.get(S) === y && this.activeForegroundExecutions.delete(S), h || t.signal.removeEventListener("abort", p), this.handles.delete(e);
            }
          } catch (r) {
            throw this.pendingIdempotentReplayAgentIds.delete(e), this.toHostError(r, e);
          }
        }
        releaseSession(t) {
          this.handles.delete(t), this.pendingIdempotentReplayAgentIds.delete(t);
        }
        async runCloudSession(t, e, n) {
          const i = this.requireCloudSubagentRunner(),
            r = {
              args: n,
              startTimeMs: Date.now()
            },
            s = this.toSubagentExecutorArgs(n, t),
            o = {
              parentComposerId: n.parentConversationId,
              toolCallId: n.toolCallId,
              suppressTranscriptPath: !0
            };
          if (n.runInBackground) {
            const _ = new AbortController(),
              b = {
                ...s,
                abortSignal: _.signal
              },
              y = i.runCloudSubagent(e, b);
            return this.handoffToBackground(e, n.toolCallId, y, _, FAe.AGENT_REQUEST, o, r);
          }
          const a = new AbortController();
          let l = !1;
          const c = () => {
            l || a.abort();
          };
          t.signal.addEventListener("abort", c, {
            once: !0
          }), t.signal.aborted && c();
          const u = {
              ...s,
              abortSignal: a.signal
            },
            d = i.runCloudSubagent(e, u);
          let h;
          const p = new Promise(_ => {
              h = _;
            }),
            f = {
              requestBackground: () => l || a.signal.aborted ? !1 : (l = !0, t.signal.removeEventListener("abort", c), h?.(), !0)
            },
            g = n.toolCallId;
          g && this.subagentComposerService.isLongRunningJobsEnabled() && (this.activeForegroundExecutions.set(g, f), this.pendingForegroundBackgroundToolCallIds.delete(g) && f.requestBackground());
          try {
            const _ = await Promise.race([d.then(y => ({
              kind: "completed",
              result: y
            })), p.then(() => ({
              kind: "backgrounded"
            }))]);
            if (_.kind === "backgrounded") return this.handoffToBackground(e, g, d, a, FAe.USER_REQUEST, o, r);
            const b = _.result;
            return V4f(b);
          } finally {
            g && this.activeForegroundExecutions.get(g) === f && this.activeForegroundExecutions.delete(g), l || t.signal.removeEventListener("abort", c);
          }
        }
        forceBackgroundByToolCallId(t) {
          const e = this.activeForegroundExecutions.get(t);
          let n;
          if (e) n = e.requestBackground() === !0 ? t7t.ACCEPTED : t7t.NOT_FOUND;else {
            if (this.pendingForegroundBackgroundToolCallIds.size >= X4f) {
              const i = this.pendingForegroundBackgroundToolCallIds.values().next().value;
              i !== void 0 && this.pendingForegroundBackgroundToolCallIds.delete(i);
            }
            this.pendingForegroundBackgroundToolCallIds.add(t), n = t7t.ACCEPTED;
          }
          return new _Er({
            status: n
          });
        }
        async handoffToBackground(t, e, n, i, r, s, o) {
          const a = this.nextBackgroundRunKey(t),
            l = n.catch(u => {
              const d = Gg(u);
              return console.error("[subagentExecutor] Background subagent failed", {
                agentId: t,
                toolCallId: e,
                errorType: u instanceof Error ? u.name : "unknown",
                errorMessage: d
              }), {
                success: !1,
                composerId: t,
                error: d
              };
            });
          this.subagentComposerService.registerBackgroundPromise({
            composerId: t,
            promise: l,
            abortController: i,
            metadata: s
          }), e !== void 0 ? l.then(u => {
            const d = this.interruptedBackgroundRunKeys.delete(a);
            !u.success && !d && !this.subagentComposerService.hasQueuedResumePending({
              composerId: t
            }) && this.subagentComposerService.notifyBackgroundFailure({
              toolCallId: e,
              error: u.error ?? "Unknown subagent error",
              parentComposerId: s?.parentComposerId
            });
          }) : l.finally(() => {
            this.interruptedBackgroundRunKeys.delete(a);
          });
          const c = this.backgroundSubagentStopHook;
          return c && e && o && l.then(u => c.run(Gu0({
            agentId: t,
            toolCallId: e,
            parentComposerId: s?.parentComposerId ?? o.args.parentConversationId ?? "",
            launch: o,
            result: u,
            aborted: i.signal.aborted
          }))), this.handles.delete(t), {
            status: "background",
            backgroundReason: r,
            transcriptPath: await this.resolveBackgroundTranscriptPath(t, s),
            toolCallCount: 0
          };
        }
        async resolveBackgroundTranscriptPath(t, e) {
          if (e?.suppressTranscriptPath !== !0) return e?.transcriptPath ?? (await this.subagentComposerService.resolveBackgroundTranscriptPath(t));
        }
        isCloudEnvironment(t) {
          return t.environment === bve.CLOUD;
        }
        requireCloudSubagentRunner() {
          if (!this.cloudSubagentRunner) throw new Error("Cloud subagent runner is not available.");
          return this.cloudSubagentRunner;
        }
        nextBackgroundRunKey(t) {
          const e = (this.backgroundRunOrdinalByAgent.get(t) ?? 0) + 1;
          return this.backgroundRunOrdinalByAgent.set(t, e), `${t}:${e}`;
        }
        currentBackgroundRunKey(t) {
          const e = this.backgroundRunOrdinalByAgent.get(t);
          return e === void 0 ? void 0 : `${t}:${e}`;
        }
        isQueueableResumeMode(t) {
          return !!(t.resumeAgentId && typeof t.prompt == "string" && t.prompt.trim().length > 0);
        }
        isAwaitBackgroundMode(t) {
          if (!this.subagentComposerService.isLongRunningJobsEnabled() || !!!(t.resumeAgentId && (typeof t.prompt != "string" || t.prompt.trim().length === 0) && t.readonly === !0 && t.runInBackground !== !0)) return !1;
          if ((t.parentConversationId ?? "").trim().length === 0) throw new Error(`Missing parentConversationId for subagent await/status check (subagentId: ${t.resumeAgentId})`);
          return !0;
        }
        async awaitBackgroundSubagent(t, e) {
          const n = {
            status: "error",
            error: "Await timed out while task is still running"
          };
          if (e.aborted) return n;
          if (!this.subagentComposerService.isRunningInBackground({
            composerId: t
          })) return {
            status: "error",
            error: "No running background subagent found for given id"
          };
          try {
            const i = await this.subagentComposerService.waitForBackgroundSubagent({
              composerId: t,
              abortSignal: e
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
            if (e.aborted) return n;
            throw i;
          }
        }
        toSubagentExecutorArgs(t, e, n) {
          return this.validateWatchVideoAttachments(t), rSl(t, e, n);
        }
        validateWatchVideoAttachments(t) {
          if (t.subagentType !== Z4f || t.selectedContext === void 0) return;
          const e = t.selectedContext.selectedVideos ?? [],
            n = this.getGeminiVideoAttachmentConfigParam("localMaxVideoAttachmentsPerRequest", J4f);
          if (e.length > n) {
            const s = n === 1 ? "1 file" : `${n} files`;
            throw new Error(`Video attachments are limited to ${s}.`);
          }
          const i = this.getGeminiVideoAttachmentConfigParam("localMaxTotalInlineVideoBytesPerRequest", e9f);
          if (zu0(t.selectedContext) > i) throw new Error(`Video attachments exceed maximum total inline size of ${i} bytes (${Math.round(i / 1024 / 1024)}MB).`);
        }
        getGeminiVideoAttachmentConfigParam(t, e) {
          return this.experimentService?.getDynamicConfigParam("gemini_video_attachment_config", t, {
            disableExposureLog: !1
          }) ?? e;
        }
        getMaxRunningLocalSubagents() {
          const t = this.experimentService?.getDynamicConfigParam("local_subagent_limits", "maxRunning", {
            disableExposureLog: !1
          });
          return typeof t == "number" && Number.isFinite(t) && t >= 1 ? Math.floor(t) : t9f;
        }
        tryAcquireLocalRunSlot(t) {
          if (t?.bypassCap !== !0 && this.runningLocalSubagentRunCount >= this.getMaxRunningLocalSubagents()) return;
          this.runningLocalSubagentRunCount += 1;
          let e = !1;
          return () => {
            e || (e = !0, this.runningLocalSubagentRunCount -= 1);
          };
        }
        toHostError(t, e) {
          const n = t instanceof Error ? t.message : String(t);
          return new Gel(n, {
            agentId: e,
            cause: t
          });
        }
      };
    }
  }),
  oSl,
  n9f = L({
    "codebaseReference.js"() {
      "use strict";

      E(), kt(), oSl = Qn("codebaseReferenceService");
    }
  }),
  aPn,
  L2i = L({
    "agentSkills.js"() {
      "use strict";

      E(), kt(), aPn = Qn("agentSkillsService");
    }
  }),
  lms,
  aSl = L({
    "trackedStateSnapshotService.js"() {
      "use strict";

      E(), kt(), lms = Qn("trackedStateSnapshotService");
    }
  }),
  Ilt,
  fIt = L({
    "conversationSearch.js"() {
      "use strict";

      E(), kt(), Ilt = gl("conversationSearchService");
    }
  });
function lSl(t) {
  return t < 0 ? "never" : t < 6e4 ? "lt_60s" : t < 9e5 ? "lt_15m" : t < 72e5 ? "lt_2h" : "gte_2h";
}
function i9f(t, e) {
  return {
    phase: t,
    registration_state: e?.state ?? "unknown",
    reason: e?.reason ?? "unknown",
    ms_since_last_register_bucket: lSl(e?.msSinceLastChange ?? -1)
  };
}
var lPn,
  O2i,
  Y4e,
  cSl = L({
    "agentProviderWaitTimeout.js"() {
      "use strict";

      E(), lPn = 3e4, O2i = 5e3, Y4e = 9;
    }
  }),
  uSl,
  Ku0 = L({
    "counterObservable.js"() {
      "use strict";

      E(), kCe(), uSl = class {
        constructor() {
          this._count = new lV(), this._count.set(0);
        }
        get value() {
          return this._count;
        }
        getCurrentCount() {
          const t = this._count.getState();
          return t.state === "fulfilled" ? t.value : 0;
        }
        createLease() {
          this._count.set(this.getCurrentCount() + 1);
          let t = !1;
          return {
            dispose: () => {
              t || (t = !0, this._count.set(Math.max(0, this.getCurrentCount() - 1)));
            }
          };
        }
        createDelayedLease(t) {
          let e,
            n = !1;
          const i = setTimeout(() => {
            n || (e = this.createLease());
          }, t);
          return {
            dispose: () => {
              n || (n = !0, clearTimeout(i), e?.dispose());
            }
          };
        }
        clear() {
          this._count.clear();
        }
      };
    }
  });
function Yu0(t) {
  F2i = t;
}
function Xu0() {
  return F2i;
}
function Qu0(t) {
  cms = t;
}
function Zu0() {
  return cms;
}
function Ju0() {
  return new Error(c9f);
}
function ed0(t) {
  return t?.aborted ? Promise.reject(t.reason ?? new Error("Aborted")) : new Promise((e, n) => {
    let i;
    const r = () => {
      clearTimeout(i), t?.removeEventListener("abort", r), n(t?.reason ?? new Error("Aborted"));
    };
    i = setTimeout(() => {
      t?.removeEventListener("abort", r), e();
    }, l9f), t?.addEventListener("abort", r, {
      once: !0
    });
  });
}
function r9f() {
  const t = D(12212, null),
    e = D(12213, null),
    n = new Mb({
      error: ko.EXTENSION_HOST_TIMEOUT,
      details: {
        title: t,
        detail: e,
        isRetryable: !1,
        shouldShowImmediateError: !0,
        buttons: [{
          label: D(12214, null),
          action: {
            case: "reloadWindow",
            value: new eri()
          }
        }]
      }
    });
  return new Ts(t, tr.DeadlineExceeded, void 0, [n]);
}
function s9f() {
  const t = D(12215, null),
    e = D(12216, null),
    n = new Mb({
      error: ko.EXTENSION_HOST_TIMEOUT,
      details: {
        title: t,
        detail: e,
        isRetryable: !1,
        shouldShowImmediateError: !0,
        buttons: [{
          label: D(12217, null),
          action: {
            case: "reloadWindow",
            value: new eri()
          }
        }]
      }
    });
  return new Ts(t, tr.DeadlineExceeded, void 0, [n]);
}
function td0(t) {
  const e = t.message;
  if (e.value !== void 0 && "toolCallId" in e.value) return e.value.toolCallId;
}