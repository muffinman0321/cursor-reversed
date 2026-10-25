class Bo {
        constructor(e) {
          this.options = e, this.sessions = new Map(), this.hostedChildByIdentity = new Map(), this.mintInFlightByIdentity = new Map(), this.backgroundRuns = new Map(), this.backgroundPromises = new Set(), this.interruptedBackgroundRunKeys = new Set(), this.activeForegroundExecutions = new Map(), this.pendingForegroundBackgroundToolCallIds = new Set(), this.lifecycleStore = new n.VMj(), this.storeMounts = new Co({
            resolveMounter: () => (this.options.resolveLocalSubagentStoreMounter ?? ro.ux)(),
            resolveParentStoreId: (e, t) => {
              const r = this.sessions.get(e)?.hosted?.resumedDescendant?.parentSessionId?.trim();
              return r || t.parentConversationId?.trim() || this.options.parentConversationId;
            }
          }), this.childCompletions = new io({
            isTrackedSpawner: e => this.sessions.has(e) || this.ownSessionCollectEnabled && e === this.options.parentConversationId
          }), this.ownSessionCollectEnabled = !1, this.fallbackLocalRunSlots = new Wt(), this.turnAbortRequestedAgentIds = new Set(), this.localSpawnMetrics = new Ao(e.metrics, () => e.getLocalSubagentSpawnSurfaceKind?.() ?? "agent"), this.durableInvocations = new so({
            enabled: !0 === e.subagentsAsSessions,
            parentSessionId: e.parentConversationId,
            rootSessionId: e.rootSessionId ?? e.parentConversationId,
            ...(void 0 === e.getRootSessionId ? {} : {
              getRootSessionId: e.getRootSessionId
            }),
            store: e.durableSubagentInvocations,
            ...(void 0 === e.findExistingChildSessionId ? {} : {
              findExistingChildSessionId: e.findExistingChildSessionId
            }),
            isValidChildSessionId: pr
          });
        }
        getOwnSessionChildCollectControl() {
          return {
            enableCollect: () => {
              this.ownSessionCollectEnabled = !0;
            },
            collectAvailableChildCompletions: e => this.childCompletions.collectAvailableChildCompletions(this.options.parentConversationId, e),
            cleanup: () => {
              this.ownSessionCollectEnabled = !1, this.childCompletions.cleanupChildCompletionState(this.options.parentConversationId);
            }
          };
        }
        tryAcquireLocalRunSlot() {
          return (this.options.getLocalRunSlots?.() ?? this.fallbackLocalRunSlots).tryAcquire(gr(this.options.localSubagentLimits?.maxRunning, 32));
        }
        async createOrResumeSession(e, t) {
          const r = yr(t.environment);
          return fr(t), this.localSpawnMetrics.createOrResume(e, t, "local" === r && !Ys(t), async () => {
            const n = t.forkAgentId?.trim() ?? "";
            if (this.durableInvocations.clearReplayForExplicitContinuation(t), t.resumeAgentId && n) throw new Error("Cannot set both resumeAgentId and forkAgentId for the same subagent request.");
            if ("cloud" === r) {
              const r = this.requireCloudSubagentRunner(),
                n = Er(t);
              n || this.throwIfFollowupTargetsBusyRun(t);
              const s = Io(t, this.options),
                o = await r.createOrResumeCloudSubagent(e, s);
              return n && this.detachBusyCloudRunForInterrupt(t), !0 === r.ownsCloudChildLifecycle && this.options.emitSubagentStarted?.({
                turnId: this.options.getParentActiveTurnId?.()?.trim() || "",
                parentToolCallId: t.toolCallId.trim(),
                childSessionId: o,
                rootSessionId: s.rootParentConversationId?.trim() || ko(this.options)
              }), o;
            }
            if (n && (n !== (t.parentConversationId?.trim() ?? "") || n !== this.options.parentConversationId)) throw new Error("Forking an existing child is not supported in headless subagents; only self-forking the running parent is supported.");
            if (n && !0 !== this.options.subagentsAsSessions) throw new Error("Self-forking requires subagentsAsSessions in headless subagents.");
            const s = _r(t),
              o = void 0 === s ? void 0 : this.mintInFlightByIdentity.get(s);
            if (void 0 !== o) return await o;
            const i = void 0 === s ? void 0 : this.hostedChildByIdentity.get(s),
              a = await this.durableInvocations.findIndexedReplayChild(t, void 0 !== i && this.sessions.has(i)),
              c = i ?? (0, y.randomUUID)(),
              l = await this.durableInvocations.claim({
                args: t,
                proposedChildSessionId: c,
                ...(void 0 === a ? {} : {
                  indexedChildSessionId: a
                })
              }),
              u = l?.claimedChildSessionId;
            let d = l?.replayResumeAgentId;
            void 0 === l && (d = a), void 0 !== d && (t = new lr.Pw({
              ...t,
              resumeAgentId: d
            }), this.durableInvocations.rememberVerifiedReplayChild(d));
            const p = t.resumeAgentId;
            if (p && function (e) {
              if (!pr(e)) throw new Error(`Invalid resumeAgentId format: ${e}`);
            }(p), p && !t.prompt) return p;
            if (void 0 === d && (Er(t) ? await this.interruptBusyLocalBackgroundRun(t) : this.throwIfFollowupTargetsBusyRun(t)), p && this.sessions.has(p)) {
              const r = this.sessions.get(p);
              return void 0 !== r?.hosted?.resumedDescendant && (await this.revalidateCachedResumedDescendant(e, p, t)), p;
            }
            if (!0 === this.options.subagentsAsSessions) {
              const r = void 0 !== p && void 0 === d && void 0 === u;
              return this.createOrResumeHostedChildSession(e, t, p, u, r);
            }
            const m = p ?? (0, y.randomUUID)(),
              h = Ls(m),
              f = this.createTranscriptWriter(m, h, t);
            return this.sessions.set(m, {
              store: h,
              toolCallId: t.toolCallId,
              ...(void 0 === f ? {} : {
                transcriptWriter: f
              })
            }), this.childCompletions.registerParentChildLink(m, t.parentConversationId), m;
          });
        }
        createTranscriptWriter(e, t, r) {
          return Ws({
            spec: this.options.subagentTranscripts,
            conversationId: e,
            parentConversationId: r.parentConversationId?.trim() || this.options.parentConversationId,
            blobStore: t.getBlobStore()
          });
        }
        async createOrResumeHostedChildSession(e, t, r, n, s) {
          const o = _r(t);
          if (void 0 !== o) {
            const i = this.hostedChildByIdentity.get(o);
            if (void 0 !== i && this.sessions.has(i)) return i;
            const a = this.mintInFlightByIdentity.get(o);
            if (void 0 !== a) return a;
            const c = (async () => {
              const i = n ?? r ?? this.hostedChildByIdentity.get(o) ?? (0, y.randomUUID)();
              return this.sessions.has(i) ? this.hostedChildByIdentity.set(o, i) : await this.mintHostedChildSession(e, i, t, s), i;
            })();
            this.mintInFlightByIdentity.set(o, c);
            try {
              return await c;
            } finally {
              this.mintInFlightByIdentity.get(o) === c && this.mintInFlightByIdentity.delete(o);
            }
          }
          const i = n ?? r ?? (0, y.randomUUID)();
          return this.sessions.has(i) || (await this.mintHostedChildSession(e, i, t, s)), i;
        }
        async mintHostedChildSession(e, t, r, n) {
          const s = this.options.createChildSession;
          if (void 0 === s) throw new Error("subagentsAsSessions requires createChildSession to be configured");
          const o = ko(this.options),
            i = r.toolCallId.trim(),
            a = function (e) {
              if (void 0 !== e) return {
                interactionPolicy: fo(e)
              };
            }(this.options.childInteractionPolicy),
            c = (r.forkAgentId?.trim() ?? "").length > 0,
            l = this.options.getLatestParentCheckpoint,
            u = this.options.getParentBlobStore;
          let d;
          if (c && void 0 === l) throw new Error("Self-forking requires getLatestParentCheckpoint to be configured.");
          if (c && void 0 !== l && (d = l().clone()), c && void 0 === u) throw new Error("Self-forking requires getParentBlobStore to be configured.");
          const p = this.durableInvocations.takeVerifiedReplayChild(t),
            m = await s(e, {
              sessionId: t,
              ...(void 0 === d ? {} : {
                initialHistory: d
              }),
              ...(void 0 === a ? {} : {
                sessionOptions: a
              })
            }, {
              parent: {
                parentSessionId: this.options.parentConversationId,
                parentToolCallId: i,
                rootSessionId: o
              },
              ...(p ? {
                adoptVerifiedDurableChild: !0
              } : {}),
              ...(n ? {
                requireExistingChild: !0
              } : {})
            }, c ? u?.() : void 0),
            h = fo(m.interactionPolicy ?? this.options.childInteractionPolicy),
            f = m.resumedDescendant;
          let g = m.transcriptWriter;
          void 0 === g && void 0 === f && (g = this.createTranscriptWriter(t, m.store, r)), void 0 === g && void 0 !== f && (g = Ws({
            spec: this.options.subagentTranscripts,
            conversationId: t,
            parentConversationId: f.parentSessionId,
            blobStore: m.store.getBlobStore()
          })), this.sessions.set(t, {
            store: m.store,
            toolCallId: r.toolCallId,
            hosted: {
              interactionListener: m.interactionListener,
              appendConversationState: m.appendConversationState,
              beginBlobReadSummary: m.beginBlobReadSummary,
              appendTurnStarted: m.appendTurnStarted,
              appendTurnCompleted: m.appendTurnCompleted,
              appendTurnSettledByError: m.appendTurnSettledByError,
              appendTurnCancelled: m.appendTurnCancelled,
              appendTurnInteractionsSuperseded: m.appendTurnInteractionsSuperseded,
              setActiveTurnId: m.setActiveTurnId,
              interactionPolicy: h,
              subagentExecutor: m.subagentExecutor,
              subagentAwaitExecutor: m.subagentAwaitExecutor,
              forceBackgroundSubagentExecutor: m.forceBackgroundSubagentExecutor,
              subagentCollectControl: m.subagentCollectControl,
              ...(void 0 === f ? {} : {
                resumedDescendant: f
              }),
              ...(void 0 === m.tryClaimHostedTaskRun ? {} : {
                tryClaimHostedTaskRun: m.tryClaimHostedTaskRun,
                isHostedTaskRunClaimed: m.isHostedTaskRunClaimed,
                abortHostedTaskRunClaim: m.abortHostedTaskRunClaim,
                setHostedTaskRunPhase: m.setHostedTaskRunPhase
              }),
              ...(void 0 === m.readHostedTaskSettings ? {} : {
                readHostedTaskSettings: m.readHostedTaskSettings,
                recordHostedTaskSettings: m.recordHostedTaskSettings
              }),
              ...(void 0 === m.surfaceInteraction ? {} : {
                surfaceInteraction: m.surfaceInteraction
              }),
              ...(void 0 === m.surfaceHostQuestion ? {} : {
                surfaceHostQuestion: m.surfaceHostQuestion
              })
            },
            ...(void 0 === g ? {} : {
              transcriptWriter: g
            })
          }), this.childCompletions.registerParentChildLink(t, r.parentConversationId);
          const y = _r(r);
          void 0 !== y && this.hostedChildByIdentity.set(y, t), void 0 === f && this.options.emitSubagentStarted?.({
            turnId: this.options.getParentActiveTurnId?.()?.trim() || "",
            parentToolCallId: i,
            childSessionId: t,
            rootSessionId: o
          });
        }
        async runSession(e, t, r, n) {
          return this.localSpawnMetrics.run(e, r, () => this.durableInvocations.runOnce(r, () => this.runSessionOnce(e, t, r, n)));
        }
        async runSessionOnce(e, t, r, s) {
          fr(r);
          const o = yr(r.environment);
          if ("local" === o && Ys(r)) return Zs(this, r.resumeAgentId, e);
          if ("local" === o) {
            const e = this.durableInvocations.completedOutcome({
              parentToolCallId: r.toolCallId,
              childSessionId: t
            });
            if (void 0 !== e) return e;
          }
          let i = () => {},
            a = () => {};
          const c = e => {
            a = r => {
              e.replacementClaimed = r, r.then(r => {
                r && this.markReplacedBackgroundRun(t, e);
              });
            };
          };
          let l;
          if ("cloud" === o) {
            const e = this.requireCloudSubagentRunner();
            l = n => e.runCloudSubagent(n, t, Io(r, this.options));
          } else {
            const s = this.sessions.get(t);
            if (!s) return {
              status: "error",
              error: `Subagent session not found: ${t}`
            };
            const o = s.hosted?.resumedDescendant;
            if (void 0 !== o && (0, n.UOG)(r.prompt)) {
              const e = s.hosted?.readHostedTaskSettings?.();
              if (void 0 === e) return this.removeCollectLinkUnlessBackgroundRun(t), {
                status: "error",
                error: Mo(t)
              };
              r = new lr.Pw({
                ...r,
                subagentType: e.subagentType,
                modelId: e.modelId,
                modelParameters: [...e.modelParameters],
                readonly: e.readonly || r.readonly
              });
            }
            let c;
            const u = s.hosted?.tryClaimHostedTaskRun;
            let d, p;
            try {
              if ((0, n.UOG)(r.prompt) && void 0 !== u) {
                const l = s.hosted?.abortHostedTaskRunClaim;
                if (Er(r) && !0 === s.hosted?.isHostedTaskRunClaimed?.() && void 0 !== l && (e.signal.aborted || (d = Promise.withResolvers(), await async function (e, t) {
                  if (t.aborted) return;
                  const r = Promise.withResolvers(),
                    n = () => {
                      r.resolve();
                    };
                  t.addEventListener("abort", n, {
                    once: !0
                  });
                  try {
                    await Promise.race([e, r.promise]);
                  } finally {
                    t.removeEventListener("abort", n);
                  }
                }(l(d.promise), e.signal)), e.signal.aborted)) return this.removeCollectLinkUnlessBackgroundRun(t), {
                  status: "aborted",
                  error: "Subagent was aborted"
                };
                if (c = u(e => {
                  void 0 !== e?.replacementClaimed && a(e.replacementClaimed), i();
                }), void 0 === c) return this.removeCollectLinkUnlessBackgroundRun(t), {
                  status: "error",
                  error: n.y7k
                };
                void 0 === o && s.hosted?.recordHostedTaskSettings?.({
                  subagentType: r.subagentType,
                  readonly: r.readonly,
                  modelId: r.modelId,
                  modelParameters: r.modelParameters
                });
              }
              if ((0, n.UOG)(r.prompt) && (p = this.tryAcquireLocalRunSlot(), void 0 === p)) return c?.(), {
                status: "error",
                error: (0, n.QCH)({
                  maxRunning: gr(this.options.localSubagentLimits?.maxRunning, 32)
                })
              };
              d?.resolve(!0);
            } finally {
              d?.resolve(!1);
            }
            const m = p;
            l = async e => {
              try {
                const n = this.options.getParentEffectiveMaxMode?.(r.parentConversationId?.trim() || this.options.parentConversationId);
                return await this.executeSubagent(e, t, r, {
                  ...s,
                  parentMaxMode: n
                });
              } catch (t) {
                return e.signal.aborted ? {
                  status: "aborted",
                  error: "Subagent was aborted"
                } : {
                  status: "error",
                  error: t instanceof Error ? t.message : String(t)
                };
              } finally {
                m?.(), c?.();
              }
            };
          }
          if (r.runInBackground) {
            const [s, o] = e.withDetached().withCancel();
            i = o;
            const a = this.registerBackgroundRun(t, l(s), r, o);
            c(a);
            const u = await this.ensureBackgroundTranscriptPath(e, t);
            a.transcriptPath = u;
            const d = {
              status: "background",
              backgroundReason: n.qLf.AGENT_REQUEST,
              ...(void 0 === u ? {} : {
                transcriptPath: u
              }),
              toolCallCount: 0
            };
            return await this.durableInvocations.markCompleted(r, t, d), d;
          }
          const [u, d] = e.withDetached().withCancel();
          i = d;
          let p = !1;
          const m = () => {
            p || d();
          };
          e.signal.addEventListener("abort", m, {
            once: !0
          }), e.signal.aborted && m();
          const h = l(u),
            f = Promise.withResolvers(),
            g = r.toolCallId.trim(),
            y = () => {
              this.options.cancelBubbledInteractionToParent?.({
                childSessionId: t,
                parentToolCallId: g
              }, "Subagent force-backgrounded; cancelling pending bubbled interaction");
            },
            w = {
              requestBackground: () => (p || (p = !0, y(), e.signal.removeEventListener("abort", m), f.resolve()), !0)
            };
          g && this.activeForegroundExecutions.set(g, w), this.activeForegroundExecutions.set(t, w);
          const v = !!g && this.pendingForegroundBackgroundToolCallIds.delete(g),
            _ = this.pendingForegroundBackgroundToolCallIds.delete(t);
          (v || _) && w.requestBackground();
          try {
            const s = await Promise.race([h.then(e => ({
              case: "completed",
              outcome: e
            })), f.promise.then(() => ({
              case: "backgrounded"
            }))]);
            if ("backgrounded" === s.case) {
              y();
              const s = u.signal.aborted || this.turnAbortRequestedAgentIds.has(t) ? void 0 : this.registerBackgroundRun(t, h, r, d);
              void 0 !== s && c(s), void 0 !== s || this.isBackgroundRunBusy(t) || this.childCompletions.removeParentChildLink(t);
              const o = await this.ensureBackgroundTranscriptPath(e, t);
              void 0 !== s && (s.transcriptPath = o);
              const i = {
                status: "background",
                backgroundReason: n.qLf.USER_REQUEST,
                ...(void 0 === o ? {} : {
                  transcriptPath: o
                }),
                toolCallCount: 0
              };
              return await this.durableInvocations.markCompleted(r, t, i), i;
            }
            return this.isBackgroundRunBusy(t) || this.childCompletions.removeParentChildLink(t), await this.durableInvocations.markCompleted(r, t, s.outcome), s.outcome;
          } finally {
            g && this.activeForegroundExecutions.get(g) === w && this.activeForegroundExecutions.delete(g), this.activeForegroundExecutions.get(t) === w && this.activeForegroundExecutions.delete(t), p || e.signal.removeEventListener("abort", m);
          }
        }
        async ensureBackgroundTranscriptPath(e, t) {
          return this.sessions.get(t)?.transcriptWriter?.ensureTranscriptFile(e);
        }
        releaseSession(e) {
          if (this.lifecycleStore.release(e), this.isBackgroundRunBusy(e)) return void this.childCompletions.deferCleanup(e);
          this.childCompletions.cleanupChildCompletionState(e), this.sessions.get(e)?.hosted?.subagentCollectControl?.cleanup();
          const t = this.sessions.get(e);
          void 0 === t?.hosted && this.sessions.delete(e);
        }
        async forceBackgroundByToolCallId(e) {
          const t = e.trim();
          if (!t) return new lr.a3({
            status: lr.jh.NOT_FOUND
          });
          const r = this.activeForegroundExecutions.get(t);
          let n;
          if (r) n = r.requestBackground() ? lr.jh.ACCEPTED : lr.jh.NOT_FOUND;else {
            if (this.pendingForegroundBackgroundToolCallIds.size >= 100) {
              const e = this.pendingForegroundBackgroundToolCallIds.values().next().value;
              void 0 !== e && this.pendingForegroundBackgroundToolCallIds.delete(e);
            }
            this.pendingForegroundBackgroundToolCallIds.add(t), n = lr.jh.ACCEPTED;
          }
          return new lr.a3({
            status: n
          });
        }
        isBackgroundRunBusy(e) {
          return this.lifecycleStore.isBusy(e) || this.backgroundRuns.has(e);
        }
        isHostedTaskRunClaimed(e) {
          return !0 === this.sessions.get(e)?.hosted?.isHostedTaskRunClaimed?.();
        }
        getTrackedBackgroundRun(e) {
          return this.backgroundRuns.get(e);
        }
        throwIfFollowupTargetsBusyRun(e) {
          if (xr(e) && (this.isBackgroundRunBusy(e.resumeAgentId) || this.isHostedTaskRunClaimed(e.resumeAgentId))) throw new Error(n.y7k);
        }
        async interruptBusyLocalBackgroundRun(e) {
          const t = e.resumeAgentId,
            r = t ? this.backgroundRuns.get(t) : void 0;
          if (t && void 0 !== r) this.interruptedBackgroundRunKeys.add(br(t, r.runId)), this.lifecycleStore.abort(t), await r.promise;else if (xr(e) && this.isBackgroundRunBusy(e.resumeAgentId)) throw new Error(n.y7k);
        }
        markReplacedBackgroundRun(e, t) {
          this.interruptedBackgroundRunKeys.add(br(e, t.runId)), this.childCompletions.releaseLinkedChild(e);
        }
        detachBusyCloudRunForInterrupt(e) {
          const t = e.resumeAgentId,
            r = t ? this.backgroundRuns.get(t) : void 0;
          t && void 0 !== r && (this.backgroundRuns.delete(t), this.lifecycleStore.finishRun(t, r.runId));
        }
        requireCloudSubagentRunner() {
          if (void 0 !== this.options.getParentToolRestriction?.()) throw new Error("A turn that restricts its tools cannot start a cloud subagent.");
          const e = this.options.cloudSubagentsUnavailableReason?.();
          if (void 0 !== e) throw new Error(e);
          if (void 0 === this.options.cloudSubagentRunner) throw new Error("Cloud subagent runner is not available.");
          return this.options.cloudSubagentRunner;
        }
        registerBackgroundRun(e, t, r, s) {
          const o = function (e, t) {
              const r = e.prompt?.trim();
              if (r) {
                const e = r.indexOf("\n");
                return (-1 === e ? r : r.slice(0, e)).slice(0, 80);
              }
              return `Subagent ${t.slice(0, 8)}`;
            }(r, e),
            i = "cloud" !== yr(r.environment),
            a = this.lifecycleStore.startRun(e, {
              abort: s
            }),
            c = t.catch(e => ({
              status: "error",
              error: e instanceof Error ? e.message : String(e)
            })),
            l = {
              runId: a,
              promise: c
            };
          return this.backgroundRuns.set(e, l), this.backgroundPromises.add(c), i && (this.childCompletions.registerParentChildLink(e, r.parentConversationId), this.options.backgroundWorkRegistry.upsertWork({
            id: e,
            kind: "subagent",
            state: "running",
            ownerId: this.options.parentConversationId,
            abort: s,
            metadata: (0, n.zyy)({
              title: o,
              startTimeMs: Date.now()
            })
          })), c.then(async t => {
            const n = l.replacementClaimed;
            void 0 !== n && (await n), this.lifecycleStore.finishRun(e, a);
            const s = this.interruptedBackgroundRunKeys.delete(br(e, a)),
              c = this.backgroundRuns.get(e);
            if (c?.runId === a) {
              if (this.backgroundRuns.delete(e), i) {
                if (!s) {
                  this.childCompletions.enqueueChildCompletion(e, t) || this.options.backgroundWorkRegistry.enqueue({
                    conversationId: this.options.parentConversationId,
                    id: e,
                    source: "subagent",
                    payload: {
                      taskId: e,
                      toolCallId: r.toolCallId || void 0,
                      kind: "subagent",
                      status: wr(t),
                      title: o,
                      detail: vr(t),
                      reason: "task_finished"
                    }
                  });
                }
                this.options.backgroundWorkRegistry.clearWork(e);
              }
              this.maybeCleanupReleasedChildCompletionState(e);
            }
            return t;
          }).finally(() => this.backgroundPromises.delete(c)), l;
        }
        async executeSubagent(e, t, r, s) {
          if (!(0, n.UOG)(r.prompt)) return {
            status: "completed",
            toolCallCount: 0
          };
          await this.localSpawnMetrics.recordStoreInheritance(e, r, () => this.storeMounts.applyForRun(e, t, r));
          try {
            const n = await async function (e, t, r) {
              return new lr.Pw({
                ...t,
                prompt: await kr({
                  ctx: e,
                  args: t,
                  resolveRequiredGlobalCommands: r.resolveRequiredGlobalCommands,
                  parentConversationId: r.parentConversationId,
                  rootSessionId: r.rootSessionId
                })
              });
            }(e, r, {
              ...this.options,
              rootSessionId: ko(this.options)
            });
            return n.continuationConfig ? await async function (e, t, r, n, s) {
              const o = n.collectBackgroundChildren ? s.hostedCollectControl : void 0;
              o?.enableCollect();
              try {
                const i = n.maxLoops > 0 ? n.maxLoops : Number.POSITIVE_INFINITY;
                let a = await ao(e, t, r, n, i, s);
                if (!n.collectBackgroundChildren || "completed" !== a.status) return a;
                const c = 500;
                for (let l = 0; l < c; l++) {
                  if (e.signal.aborted) return {
                    status: "aborted",
                    error: "Subagent was aborted"
                  };
                  let c;
                  try {
                    c = await (o ?? s).collectAvailableChildCompletions(e.signal);
                  } catch {
                    return {
                      status: "aborted",
                      error: "Subagent was aborted"
                    };
                  }
                  if (0 === c.length) return a;
                  const l = Ir([...c], n.childrenCompletedMessageTemplate);
                  if (a = await ao(e, t, new lr.Pw({
                    ...r,
                    prompt: l,
                    resumeAgentId: t,
                    runInBackground: !1
                  }), n, i, s), "completed" !== a.status) return a;
                }
                return a;
              } finally {
                o?.cleanup();
              }
            }(e, t, n, n.continuationConfig, {
              runTurn: (e, r) => this.executeSubagentTurn(e, t, r, s),
              collectAvailableChildCompletions: e => this.childCompletions.collectAvailableChildCompletions(t, e),
              ...(void 0 === s.hosted?.subagentCollectControl ? {} : {
                hostedCollectControl: s.hosted.subagentCollectControl
              })
            }) : await this.executeSubagentTurn(e, t, n, s);
          } finally {
            s.hosted?.setHostedTaskRunPhase?.("finishing"), await this.storeMounts.clearAfterRun(e, t);
          }
        }
        async executeSubagentTurn(e, t, r, s) {
          const o = new n.nRD();
          let a = 0,
            c = n.yWW,
            l = 0;
          const u = s.hosted,
            d = {
              sendUpdate: async (e, n) => {
                o.onUpdate(n), "toolCallStarted" === n.message.case && (a += 1), void 0 !== u && (await u.interactionListener.sendUpdate(e, n)), void 0 !== this.options.onInteractionUpdate && (await this.options.onInteractionUpdate(t, n, r.toolCallId || void 0));
              },
              query: async (e, n) => void 0 === u ? function (e) {
                const t = e.query.case;
                switch (t) {
                  case "webSearchRequestQuery":
                    return ar.x1.webSearchRejected(e.id, "Web search is not supported in headless subagent");
                  case "webFetchRequestQuery":
                    return ar.x1.webFetchRejected(e.id, "Web fetch is not supported in headless subagent");
                  case "switchModeRequestQuery":
                    return ar.x1.switchModeRejected(e.id, "Subagent mode switches are not supported in headless mode");
                  case "askQuestionInteractionQuery":
                    {
                      const t = new cr.tz({
                        result: {
                          case: "rejected",
                          value: new cr.ox({
                            reason: "Interactive questions are not supported in headless subagent mode"
                          })
                        }
                      });
                      return ar.x1.askQuestion(e.id, t);
                    }
                  default:
                    throw new Error(`Unhandled interaction query type in headless subagent: ${String(t)}`);
                }
              }(n) : _o(e, {
                policy: u.interactionPolicy,
                query: n,
                correlation: {
                  childSessionId: t,
                  parentToolCallId: r.toolCallId.trim()
                },
                bubbleToParent: (e, t, r) => {
                  const n = this.options.bubbleInteractionToParent;
                  if (void 0 === n) throw new Error("BUBBLE_TO_PARENT requires bubbleInteractionToParent to be configured");
                  return n(e, t, r);
                },
                ...(void 0 === this.options.getParentActiveTurnId ? {} : {
                  parentHasActiveTurn: () => "" !== (this.options.getParentActiveTurnId?.()?.trim() ?? "")
                }),
                ...(void 0 === u.surfaceInteraction ? {} : {
                  surfaceToUser: u.surfaceInteraction
                })
              })
            },
            p = this.options.getResources({
              agentId: t,
              parentAgentId: r.parentConversationId,
              askHostQuestion: (e, n) => void 0 === u ? Promise.resolve((0, no.sJ)(n, ho)) : async function (e, t) {
                return So(e, {
                  ...t,
                  kind: t.question.case,
                  reject: e => (0, no.sJ)(t.question, e)
                });
              }(e, {
                question: n,
                correlation: {
                  childSessionId: t,
                  parentToolCallId: r.toolCallId.trim()
                },
                bubbleToParent: (e, t, r) => {
                  const n = this.options.bubbleHostQuestionToParent;
                  if (void 0 === n) throw new Error("Bubbling a Host question requires bubbleHostQuestionToParent");
                  return n(e, t, r);
                },
                ...(void 0 === this.options.getParentActiveTurnId ? {} : {
                  parentHasActiveTurn: () => "" !== (this.options.getParentActiveTurnId?.()?.trim() ?? "")
                }),
                ...(void 0 === u.surfaceHostQuestion ? {} : {
                  surfaceToUser: u.surfaceHostQuestion
                })
              }),
              ...(void 0 === u?.subagentExecutor ? {} : {
                childSubagentExecutor: u.subagentExecutor
              }),
              ...(void 0 === u?.subagentAwaitExecutor ? {} : {
                childSubagentAwaitExecutor: u.subagentAwaitExecutor
              }),
              ...(void 0 === u?.forceBackgroundSubagentExecutor ? {} : {
                childForceBackgroundSubagentExecutor: u.forceBackgroundSubagentExecutor
              })
            }),
            m = this.options.getParentRequestContext?.(),
            h = void 0 === m ? void 0 : Rs(m),
            f = this.options.getParentRequestContextDecoration?.();
          void 0 !== h && (0, Ns.P7)(h, f);
          const g = (0, Ns.DS)(Ms(p, h), f),
            w = r.readonly ? (0, n.uaw)(g) : g,
            v = await this.durableInvocations.createConversationAction(r, t, s.store.getConversationState(), function (e) {
              return e.resumeAgentId && e.mode === ur.FL.UNSPECIFIED && !e.readonly ? st.xyI.UNSPECIFIED : e.mode === ur.FL.PLAN ? st.xyI.PLAN : e.readonly ? st.xyI.ASK : st.xyI.AGENT;
            }(r)),
            _ = this.options.getParentRetryStallSettings?.(),
            b = this.options.getParentSubagentModelSettings?.(),
            S = this.options.getParentBlobEncryptionKey?.(),
            k = this.options.getParentClientTurnSettings?.(),
            I = this.options.getParentTurnLineage?.(),
            x = u?.resumedDescendant?.taskLineage(),
            E = function (e, t, r, n) {
              const s = (0, Re.RE)(e) ?? r?.requestId;
              let o = (0, Re.nH)(e) ?? r?.rootParentRequestId ?? s;
              return void 0 !== n && void 0 === o && (o = n.rootSessionId), {
                subagentTypeName: t.subagentType || void 0,
                parentAgentToolCallId: t.toolCallId || void 0,
                directMetaParentChildSubagent: !0 === t.directMetaParentChildSubagent,
                parentRequestId: n?.parentRequestId ?? s,
                rootParentRequestId: o
              };
            }(e, r, I, void 0 === x ? void 0 : {
              parentRequestId: x.parentRequestId,
              rootSessionId: ko(this.options)
            }),
            C = this.options.getParentToolRestriction?.(),
            T = this.options.getParentCustomSubagents?.(),
            P = this.options.getParentProjectFolder?.();
          void 0 !== h && Bs(h, T, P), await async function (e) {
            const {
                ctx: t,
                action: r,
                resources: s,
                notesSessionId: o,
                parentRequestContext: a,
                parentCustomSubagents: c,
                parentProjectFolder: l
              } = e,
              u = (0, i.tK)(r);
            if (void 0 === u || void 0 !== u.requestContext) return;
            const d = {
              childSessionId: o,
              actionCase: r.action.case,
              usedParentRequestContext: void 0 !== a
            };
            try {
              let e;
              if (void 0 !== a) e = Rs(a);else {
                const r = s.get(n.MZM);
                if (void 0 === r) return void Js.warn(t, "Hosted child turn runs without request context: executor missing", d);
                const i = await r.execute(t, new Ss._K({
                  notesSessionId: o
                }));
                if (e = "success" === i.result.case ? i.result.value.requestContext : void 0, void 0 === e) return void Js.warn(t, "Hosted child turn runs without request context: executor returned none", {
                  ...d,
                  resultCase: i.result.case
                });
              }
              Bs(e, c, l), u.requestContext = e;
            } catch (e) {
              Js.warn(t, "Hosted child turn runs without request context: fetch failed", {
                ...d,
                error: String(e)
              });
            }
          }({
            ctx: e,
            action: v,
            resources: w,
            notesSessionId: t,
            ...(void 0 === h ? {} : {
              parentRequestContext: h
            }),
            ...(void 0 === T ? {} : {
              parentCustomSubagents: T
            }),
            ...(void 0 === P ? {} : {
              parentProjectFolder: P
            })
          });
          const A = this.options.getParentRequestContextBlobTransportSettings?.(),
            {
              requestedModel: J,
              modelDetails: R,
              lastTurnModel: B
            } = await Jr({
              ctx: e,
              subagentArgs: r,
              parentMaxMode: s.parentMaxMode,
              retrySettings: _,
              requestContextBlobTransport: A,
              ...(void 0 === b ? {} : {
                subagentModelSettings: b
              }),
              ...(void 0 === S ? {} : {
                blobEncryptionKey: S
              }),
              ...(void 0 === k ? {} : {
                clientTurnSettings: k
              }),
              ...(void 0 === C ? {} : {
                toolRestriction: C
              }),
              ...(void 0 === T ? {} : {
                customSubagents: T
              }),
              ...(void 0 === P ? {} : {
                projectFolder: P
              }),
              ...(void 0 === h ? {} : {
                requestContext: h
              }),
              ...(void 0 === f?.smartModeClassifierAutoModeEnabled ? {} : {
                subagentSmartModeAutoRun: f.smartModeClassifierAutoModeEnabled
              }),
              resolveSavedModelParameters: this.options.resolveSavedModelParameters,
              parentConversationId: this.options.parentConversationId,
              rootSessionId: ko(this.options)
            }),
            M = void 0 === u ? void 0 : (0, y.randomUUID)(),
            q = M ?? (0, y.randomUUID)(),
            O = {
              ...B,
              requestId: q,
              ...(void 0 === E.parentRequestId ? {} : {
                parentRequestId: E.parentRequestId
              }),
              ...(void 0 === E.rootParentRequestId ? {} : {
                rootParentRequestId: E.rootParentRequestId
              })
            };
          e.signal.throwIfAborted();
          const D = new lo({
              ctx: e,
              onAbortRequested: () => this.turnAbortRequestedAgentIds.add(t)
            }),
            N = t => {
              if (void 0 !== u && void 0 !== M && D.claimSettle()) try {
                t(u, M);
              } catch (t) {
                Ro.warn(e, "Hosted child turn settle append failed", {
                  turnId: M,
                  error: String(t)
                });
              }
            },
            U = () => {
              const e = r.toolCallId.trim();
              e && this.options.cancelBubbledInteractionToParent?.({
                childSessionId: t,
                parentToolCallId: e
              }, "Subagent was aborted; cancelling pending bubbled interaction");
            };
          let F = !1;
          const $ = async t => {
            s.hosted?.setHostedTaskRunPhase?.("endingTurn");
            try {
              await s.transcriptWriter?.writeTurnEnded(e, s.store.getConversationState(), t);
            } finally {
              s.hosted?.setHostedTaskRunPhase?.("running");
            }
          };
          try {
            void 0 !== u && void 0 !== M && (u.appendTurnStarted(M, function (e, t) {
              return void 0 === t ? e : {
                ...e,
                requestContextDecoration: t
              };
            }(O, f), D.abortTurn, function (e) {
              return e.get(Me);
            }(e)), u.setActiveTurnId(M));
            const i = u?.beginBlobReadSummary(D.turnCtx) ?? {
              ctx: D.turnCtx,
              finish: () => {}
            };
            try {
              const e = Be(i.ctx, {
                requestId: q,
                parentRequestId: E.parentRequestId,
                rootParentRequestId: E.rootParentRequestId
              });
              await $s({
                ctx: e,
                adapter: this.options.adapter,
                conversationState: s.store.getConversationState(),
                action: v,
                interactionListener: d,
                resources: w,
                blobStore: s.store.getBlobStore(),
                checkpointHandler: {
                  handleCheckpoint: async (e, n, i) => {
                    c = o.snapshot(), l = a, "ineligible_terminal_turn" === i?.resumeEligibility && (F = !0);
                    const d = (0, zr.ks)(n);
                    await s.store.handleCheckpoint(e, d), await this.durableInvocations.markCheckpointed(r, t), u?.appendConversationState(d), s.transcriptWriter?.writeFromState(e, d);
                  },
                  getLatestCheckpoint: () => s.store.getConversationState()
                },
                runOptions: {
                  conversationId: t,
                  conversationGroupId: ko(this.options),
                  generationUUID: q,
                  ...E,
                  selectedSubagentModels: [...(b?.selectedSubagentModels ?? [])],
                  subagentModelOverrides: [...(b?.subagentModelOverrides ?? [])],
                  privateInferenceTurnedOffModelIds: [...(b?.privateInferenceTurnedOffModelIds ?? [])],
                  enableAgentRetries: _?.enableAgentRetries ?? !1,
                  fixedRetryDelayMs: _?.fixedRetryDelayMs,
                  endlessRetries: _?.endlessRetries,
                  stallDetectorConfig: _?.stallDetectorConfig,
                  isRunningInTest: _?.isRunningInTest,
                  ...A,
                  headers: (0, ir.Pb)(k?.headers, (0, ir.jz)(S)),
                  maxSteps: k?.maxSteps,
                  canCreateCloudSubagents: k?.canCreateCloudSubagents,
                  localLoopGateEnabled: k?.localLoopGateEnabled,
                  replaceRe2js: k?.replaceRe2js,
                  startedAsNewProject: k?.startedAsNewProject,
                  firstProjectOnboarding: k?.firstProjectOnboarding,
                  harness: k?.harness,
                  clientSupportsInlineImages: k?.clientSupportsInlineImages,
                  clientSupportsPreviewCard: k?.clientSupportsPreviewCard,
                  clientSupportsSendToUser: k?.clientSupportsSendToUser,
                  clientSupportsRoutedModelUpdate: k?.clientSupportsRoutedModelUpdate,
                  toolRestriction: C,
                  ...(void 0 === T ? {} : {
                    customSubagents: [...T]
                  }),
                  ...(void 0 === P ? {} : {
                    projectFolder: P
                  }),
                  onRetryStarting: async (e, t) => {
                    t.isResume ? (o.restore(c), a = l) : (o.restore(n.yWW), a = 0, c = n.yWW, l = 0), void 0 !== u && void 0 !== M && u.appendTurnInteractionsSuperseded(M, t.isResume ? {
                      case: "resumeFromCheckpoint",
                      value: t.conversationState
                    } : {
                      case: "replayActionFromState",
                      value: t.conversationState
                    });
                  },
                  ...(void 0 === J ? {} : {
                    requestedModel: J
                  })
                },
                modelDetails: R,
                conversationActionManager: D.conversationActionManager
              });
            } finally {
              i.finish();
            }
            return D.isAborted() ? (N((e, t) => e.appendTurnCancelled(t, D.abortReason ?? "Subagent was aborted", D.abortInitiatedBy)), U(), await $({
              status: "aborted"
            }), {
              status: "aborted",
              error: "Subagent was aborted"
            }) : (N((e, t) => e.appendTurnCompleted(t)), await $({
              status: "success"
            }), {
              status: "completed",
              finalMessage: o.finalize(),
              toolCallCount: a
            });
          } catch (e) {
            return D.isAborted() ? (N((t, r) => t.appendTurnCancelled(r, D.abortReason ?? (e instanceof Error ? e.message : "Subagent was aborted"), D.abortInitiatedBy)), U(), await $({
              status: "aborted"
            }), {
              status: "aborted",
              error: "Subagent was aborted"
            }) : F ? (o.restore(c), a = l, N((e, t) => e.appendTurnCompleted(t)), await $({
              status: "success"
            }), {
              status: "completed",
              finalMessage: o.finalize(),
              toolCallCount: a
            }) : (N((t, r) => t.appendTurnSettledByError(r, e)), await $({
              status: "error",
              error: e instanceof Error ? e.message : String(e)
            }), {
              status: "error",
              error: e instanceof Error ? e.message : String(e)
            });
          } finally {
            if (D.dispose(), this.turnAbortRequestedAgentIds.delete(t), void 0 !== u && void 0 !== M) try {
              u.setActiveTurnId(void 0);
            } catch (t) {
              Ro.warn(e, "Clearing hosted child active turn failed", {
                turnId: M,
                error: String(t)
              });
            }
          }
        }
        removeCollectLinkUnlessBackgroundRun(e) {
          this.isBackgroundRunBusy(e) || this.childCompletions.removeParentChildLink(e);
        }
        maybeCleanupReleasedChildCompletionState(e) {
          this.childCompletions.hasDeferredCleanup(e) && !this.isBackgroundRunBusy(e) && (this.childCompletions.cleanupChildCompletionState(e), this.sessions.get(e)?.hosted?.subagentCollectControl?.cleanup());
        }
        async revalidateCachedResumedDescendant(e, t, r) {
          const n = this.options.createChildSession;
          if (void 0 === n) throw this.sessions.delete(t), new Error("subagentsAsSessions requires createChildSession to be configured");
          try {
            await n(e, {
              sessionId: t
            }, {
              parent: {
                parentSessionId: this.options.parentConversationId,
                parentToolCallId: r.toolCallId.trim(),
                rootSessionId: ko(this.options)
              },
              requireExistingChild: !0
            });
          } catch (e) {
            throw this.sessions.delete(t), e;
          }
        }
      }