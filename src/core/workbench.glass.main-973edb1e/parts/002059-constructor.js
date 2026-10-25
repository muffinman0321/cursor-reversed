constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
          super(), this._composerDataService = t, this._aiService = e, this._modelConfigService = n, this._instantiationService = i, this._structuredLogService = r, this._metricsService = s, this._workspaceContextService = o, this._pathService = a, this._backgroundWorkService = l, this._experimentService = c, this._fileService = u, this._globalCommandsService = d, this._pendingApprovalRegistry = h, this._lifecycleStore = new gtf({
            onStateChange: ({
              sessionId: p,
              nextState: f
            }) => {
              this._syncBackgroundWorkRegistration(p, f);
            },
            onQueuedRunReady: ({
              sessionId: p,
              sourceRunId: f,
              queuedResume: g
            }) => {
              this._startQueuedResumeRunFromLifecycle(p, f, g);
            }
          }), this._backgroundPromises = new Map(), this._backgroundAbortControllers = new Map(), this._terminationReasonByComposerId = new Map(), this._deferredCompletionByRunKey = new Map(), this._localRunAborts = new Map(), this._register(this._backgroundWorkService.registerSubagentKiller(async p => {
            if (!wc(p)) {
              const f = this._lifecycleStore.getState(p),
                g = this._composerDataService.getHandleIfLoaded(p),
                _ = g ? this._composerDataService.getComposerData(g) : void 0,
                b = _?.chatGenerationUUID !== void 0 && this._aiService.streamingAbortControllers.has(_.chatGenerationUUID);
              if (f.status === "idle" && !this._backgroundPromises.has(p) && !b && !this._localRunAborts.has(p)) return !1;
            }
            return await this.stopSubagentTree(p), !0;
          }));
        }
        dispose() {
          try {
            for (const t of this._localRunAborts.values()) t.abort();
            this._localRunAborts.clear();
            for (const {
              abortController: t
            } of this._backgroundAbortControllers.values()) t.abort();
            this._backgroundAbortControllers.clear();
            for (const t of this._backgroundPromises.values()) {
              if (t.settled) {
                this._resolveBackgroundWaiters(t);
                continue;
              }
              const e = t.waiters;
              if (!e || e.size === 0) continue;
              t.waiters = void 0;
              const n = new Error("Subagent host disposed before the background subagent settled");
              for (const i of e) i.reject(n);
            }
            this._backgroundPromises.clear(), this._deferredCompletionByRunKey.clear();
          } finally {
            super.dispose();
          }
        }
        isLongRunningJobsEnabled() {
          return this._experimentService.checkFeatureGate("long_running_jobs", {
            disableExposureLog: !1
          });
        }
        async _waitForParentTaskBubbleIfPossible(t) {
          const e = Ele(t.parentConversationId),
            n = Ele(t.toolCallId);
          if (!e || !n) return;
          const i = this._composerDataService.getHandleIfLoaded(e);
          if (i !== void 0 && (this._composerDataService.loadComposerCapabilities?.(i), this._composerDataService.getComposerCapability(i, lo.TOOL_FORMER)?.getBubbleIdByToolCallId(n) !== void 0)) {
            this._pendingApprovalRegistry.signalBubbleCreated(e, n);
            return;
          }
          await this._pendingApprovalRegistry.waitForBubbleCreation(e, n);
        }
        async createOrResumeSubagent(t) {
          const e = {
              mode: t.resumeAgentId ? "resume" : t.forkAgentId ? "fork" : "create",
              surfaceKind: C3f({
                parentConversationId: t.parentConversationId.trim(),
                parentComposer: this._composerDataService.getHandleIfLoaded(t.parentConversationId.trim())?.data,
                getComposer: i => this._composerDataService.getHandleIfLoaded(i)?.data
              })
            },
            n = performance.now();
          try {
            const i = await this._createOrResumeSubagentSpawn(t, e);
            return ubl(this._metricsService, {
              phase: "total",
              mode: e.mode,
              surfaceKind: e.surfaceKind,
              durationMs: performance.now() - n,
              outcome: "ok"
            }), i;
          } catch (i) {
            throw ubl(this._metricsService, {
              phase: "total",
              mode: e.mode,
              surfaceKind: e.surfaceKind,
              durationMs: performance.now() - n,
              outcome: Ra(i) ? "aborted" : "error"
            }), i;
          }
        }
        async _createOrResumeSubagentSpawn(t, e) {
          let n;
          const i = t.resumeAgentId || void 0,
            r = i ? this._beginLocalRunAbort(i) : void 0;
          if (i && r?.signal.aborted) {
            const c = await this._composerDataService.getComposerHandleById(i);
            if (c) return c;
            throw new Ile("Subagent was aborted by the user", i);
          }
          let s = i;
          const o = await this._prependRequiredGlobalCommandPrompt(t);
          if (await this._waitForParentTaskBubbleIfPossible(t), i && r?.signal.aborted) {
            const c = await this._composerDataService.getComposerHandleById(i);
            if (c) return c;
            throw new Ile("Subagent was aborted by the user", i);
          }
          const a = t.parentConversationId.trim(),
            l = a ? this._composerDataService.getHandleIfLoaded(a) : void 0;
          try {
            const c = this._resolveInheritedGitWorktree(t);
            if (t.resumeAgentId) {
              if (t.forkAgentId) throw new Ile("Cannot set both resumeAgentId and forkAgentId for the same subagent request.", t.resumeAgentId);
              s = t.resumeAgentId;
              const u = await this._composerDataService.getComposerHandleById(s);
              if (!u) throw new Ile(`Composer not found for resume: ${s}`, s);
              if (this.isLongRunningJobsEnabled()) {
                const p = u.data.subagentInfo?.parentComposerId?.trim();
                if (!a) throw new Ile(`Subagent parent mismatch for resume: requested=<missing>, actual=${p ?? "<missing>"}`, s);
                if (p && p !== a) throw new Ile(`Subagent parent mismatch for resume: requested=${a}, actual=${p}`, s);
              }
              n = u;
              const d = this._resolveTaskDescriptionTitle(t),
                h = RBf(n.data.subagentInfo, t.toolCallId);
              (d || h) && this._composerDataService.updateComposerDataSetStore(n, p => {
                d && p("name", d), h && p("subagentInfo", h);
              }), this.isLongRunningJobsEnabled() && !n.data.subagentInfo?.parentComposerId && a && this._composerDataService.updateComposerDataSetStore(n, p => {
                p("subagentInfo", {
                  ...(n.data.subagentInfo ?? {}),
                  parentComposerId: a
                });
              }), c && !n.data.gitWorktree && this._composerDataService.updateComposerDataSetStore(n, p => {
                p("gitWorktree", {
                  ...c
                });
              }), t.idempotentReplayResume || (await this._appendPromptBubbles(n, {
                prompt: o,
                toolCallId: t.toolCallId,
                parentComposerId: t.parentConversationId
              }));
            } else {
              if (s = xi(), this._beginLocalRunAbort(s).signal.aborted) throw new Ile("Subagent was aborted by the user", s);
              const d = this._resolveTaskDescriptionTitle(t),
                h = ch0(t);
              let p;
              if (t.forkAgentId) {
                const _ = await this._composerDataService.getComposerHandleById(t.forkAgentId);
                if (!_) throw new Ile(`Fork source subagent not found: ${t.forkAgentId}`, s);
                this._assertCanForkDirectChild({
                  forkAgentId: t.forkAgentId,
                  parentComposerId: a,
                  forkSourceHandle: _,
                  newComposerId: s
                }), p = await this._instantiationService.invokeFunction(y => y.get(FM)).deepCloneComposer(_.data, s, {
                  skipCapabilities: !0
                }), lh0(p, t.toolCallId), p.modelConfig = {
                  modelName: t.modelId,
                  maxMode: p.modelConfig?.maxMode === !0
                }, p.unifiedMode = h, p.subagentComposerIds = [], p.name = void 0, p.subtitle = void 0, p.chatGenerationUUID = void 0, p.latestChatGenerationUUID = void 0;
              } else {
                const _ = this._modelConfigService.getModelConfig("composer"),
                  b = typeof this._modelConfigService.fixupModelConfigForCurrentFlag == "function" ? this._modelConfigService.fixupModelConfigForCurrentFlag({
                    modelName: t.modelId,
                    maxMode: _.maxMode === !0
                  }) : void 0,
                  y = A9f(b?.selectedModels ?? [], b?.selectedModels?.[0]?.modelId ?? t.modelId, t.modelParameters),
                  S = {
                    modelName: y[0]?.modelId ?? t.modelId,
                    maxMode: _.maxMode === !0,
                    ...(y.length ? {
                      selectedModels: y.map(k => ({
                        modelId: k.modelId,
                        parameters: (k.parameters ?? []).map(w => ({
                          ...w
                        }))
                      }))
                    } : {})
                  };
                p = zIn(c, wF(S, s, h));
              }
              l?.data.workspaceIdentifier && !p.workspaceIdentifier && (p.workspaceIdentifier = l.data.workspaceIdentifier);
              const f = mbe(this._instantiationService, s, {
                forceCapabilities: [lo.TOOL_FORMER, lo.THINKING, lo.QUEUING, lo.CHIMES, lo.NOTIFICATIONS]
              });
              if (p.capabilities = f, this.isLongRunningJobsEnabled()) {
                if (!a) throw new Ile(`Missing parentConversationId for subagent spawn (toolCallId: ${t.toolCallId})`, s);
                const _ = t.forkAgentId ? p.fullConversationHeadersOnly?.length ?? 0 : 0,
                  b = this._deriveLineageFromParent(l);
                p.subagentInfo = {
                  subagentType: Qse.TASK,
                  parentComposerId: a,
                  conversationLengthAtSpawn: _,
                  ...(t.forkAgentId ? {
                    forkedFromComposerId: t.forkAgentId
                  } : {}),
                  additionalData: {},
                  subagentTypeName: t.subagentType,
                  toolCallId: t.toolCallId,
                  toolCallIdHistory: [t.toolCallId],
                  rootParentConversationId: t.rootParentConversationId,
                  ...b
                };
              } else if (a) {
                const _ = t.forkAgentId ? p.fullConversationHeadersOnly?.length ?? 0 : 0,
                  b = this._deriveLineageFromParent(l);
                p.subagentInfo = {
                  subagentType: Qse.TASK,
                  parentComposerId: a,
                  conversationLengthAtSpawn: _,
                  ...(t.forkAgentId ? {
                    forkedFromComposerId: t.forkAgentId
                  } : {}),
                  additionalData: {},
                  subagentTypeName: t.subagentType,
                  toolCallId: t.toolCallId,
                  toolCallIdHistory: [t.toolCallId],
                  rootParentConversationId: t.rootParentConversationId,
                  ...b
                };
              } else if (t.forkAgentId) throw new Ile(`Missing parentConversationId for fork request (forkAgentId: ${t.forkAgentId})`, s);
              d && (p.name = d);
              const g = await this._composerDataService.appendSubComposer(p);
              if (!g) throw new Ile("Failed to create subagent composer", s);
              n = g, await this._appendPromptBubbles(n, {
                prompt: o,
                toolCallId: t.toolCallId,
                parentComposerId: t.parentConversationId,
                simulatedMsgReason: dh0(t.subagentType)
              }), d || this._triggerRenameComposer(n);
            }
          } catch (c) {
            const u = c instanceof Error ? c.message : String(c);
            throw new Ile(u, s ?? xi());
          }
          if (t.environment !== bve.CLOUD) {
            const c = n.data.subagentInfo?.parentComposerId ?? t.parentConversationId,
              u = performance.now();
            try {
              await this._instantiationService.invokeFunction(async d => {
                const h = d.get(sr);
                await gLf({
                  commandService: h,
                  experimentService: this._experimentService,
                  parentConversationId: c,
                  childConversationId: n.data.composerId
                });
              }), ubl(this._metricsService, {
                phase: "store_inherit",
                mode: e.mode,
                surfaceKind: e.surfaceKind,
                durationMs: performance.now() - u,
                outcome: "ok"
              });
            } catch {}
          }
          return n;
        }
        async runSubagentWithHandle(t, e) {
          return this._runSubagent(t, e);
        }
        async resolveBackgroundTranscriptPath(t) {
          return this._resolveAndEnsureTranscriptFile(t);
        }
        getLastTerminationReason(t) {
          return this._terminationReasonByComposerId.get(t);
        }
        async canInterruptSubagentTree({
          composerId: t,
          parentConversationId: e
        }) {
          const n = e.trim();
          if (n.length === 0) return !1;
          const i = this._composerDataService.getHandleIfLoaded(t) ?? (await this._composerDataService.getComposerHandleById(t));
          return i ? i.data.subagentInfo?.parentComposerId?.trim() === n : !1;
        }
        notifyBackgroundFailure({
          toolCallId: t,
          error: e,
          parentComposerId: n
        }) {
          this.markParentTaskBubbleCompleted({
            parentComposerId: n,
            toolCallId: t,
            status: "error",
            error: e
          });
        }
        async markSubagentInterrupted(t) {
          const e = Ele(t.toolCallId);
          if (!e) return !1;
          let n = this._scanLoadedComposersForParentBubbleByToolCallId(e, t.parentComposerId);
          if (!n && (!(await this._composerDataService.getComposerHandleById(t.parentComposerId)) || (n = this._scanLoadedComposersForParentBubbleByToolCallId(e, t.parentComposerId), !n))) return !1;
          await n.toolFormer.getHydratedBubbleByToolCallId(e), n = this._scanLoadedComposersForParentBubbleByToolCallId(e, t.parentComposerId);
          const i = n?.toolFormer.getBubbleData(n.bubbleId);
          if (!n || !yLf(i)) return !1;
          n.toolFormer.setBubbleData(n.bubbleId, SLf());
          const r = this._composerDataService.getHandleIfLoaded(t.subagentComposerId) ?? (await this._composerDataService.getComposerHandleById(t.subagentComposerId));
          return r && (r.data.status === "generating" || (r.data.generatingBubbleIds?.length ?? 0) > 0) && this._composerDataService.updateComposerDataSetStore(r, s => {
            s("status", "none"), s("generatingBubbleIds", []);
          }), !0;
        }
        markParentTaskBubbleCompleted(t) {
          const e = Ele(t.toolCallId);
          if (!e) return !1;
          const n = this._scanLoadedComposersForParentBubbleByToolCallId(e, t.parentComposerId);
          if (!n) return !1;
          switch (t.status) {
            case "success":
              return n.toolFormer.setBubbleData(n.bubbleId, {
                status: "completed",
                additionalData: {
                  status: "success",
                  terminationReason: "completed",
                  backgroundCompletionStatus: "success"
                }
              }), !0;
            case "aborted":
              return n.toolFormer.setBubbleData(n.bubbleId, {
                status: "cancelled",
                additionalData: {
                  status: "cancelled",
                  terminationReason: "aborted",
                  backgroundCompletionStatus: "aborted"
                }
              }), !0;
            case "error":
              {
                const i = t.error || "Subagent failed in background.";
                return n.toolFormer.setBubbleData(n.bubbleId, {
                  status: "error",
                  error: new yve({
                    clientVisibleErrorMessage: i
                  }),
                  additionalData: {
                    status: "error",
                    terminationReason: "error",
                    backgroundCompletionStatus: "error"
                  }
                }), !0;
              }
            default:
              return t.status;
          }
        }
        _markSubagentParentTaskBubbleCancelled(t, e) {
          const n = this._backgroundPromises.get(t)?.metadata,
            i = e?.data.subagentInfo,
            r = Ele(i?.toolCallId ?? n?.toolCallId),
            s = (r ? this._scanLoadedComposersForParentBubbleByToolCallId(r, i?.parentComposerId ?? n?.parentComposerId) : void 0) ?? this._scanLoadedComposersForParentBubbleBySubagentId(t);
          if (!s) return;
          const o = s.toolFormer.getBubbleData(s.bubbleId);
          yLf(o) && s.toolFormer.setBubbleData(s.bubbleId, SLf());
        }
        registerBackgroundPromise({
          composerId: t,
          promise: e,
          abortController: n,
          metadata: i
        }) {
          const r = this._lifecycleStore.startRun(t, {
              abort: n ? () => n.abort() : void 0
            }),
            {
              parentComposerId: s,
              title: o
            } = i ?? {},
            a = Ele(o) ?? this._resolveBackgroundSubagentTitleFromToolCallId(i?.toolCallId, s),
            l = a ?? "Background subagent",
            c = i && {
              ...i,
              ...(a ? {
                title: a
              } : {})
            };
          if (s) {
            const g = this._backgroundWorkService.backgroundWorkItems.value.find(_ => _.kind === "subagent" && _.id === t)?.startTimeMs;
            this._backgroundWorkService.upsertSubagentWork({
              id: t,
              kind: "subagent",
              composerId: s,
              title: l,
              startTimeMs: g ?? Date.now(),
              subagentComposerId: t
            });
          }
          const u = {
              runId: r,
              promise: e,
              metadata: c,
              disposition: "deliver",
              settled: !1
            },
            d = () => u.disposition === "suppress",
            h = g => u.disposition === "cancel" ? {
              success: !1,
              composerId: t,
              error: "Subagent was aborted by the user",
              terminationReason: "aborted"
            } : g,
            p = () => {
              this._backgroundPromises.get(t)?.runId === r && this._backgroundPromises.delete(t), this._backgroundAbortControllers.get(t)?.runId === r && this._backgroundAbortControllers.delete(t), this._lifecycleStore.finishRun(t, r), this._releaseLifecycleIfIdle(t);
            },
            f = async g => {
              try {
                if (d()) {
                  this._dropDeferredSubagentCompletion(t, r);
                  return;
                }
                this.hasQueuedResumePending({
                  composerId: t
                }) ? this._storeDeferredSubagentCompletion(t, r, g) : (this._dropDeferredSubagentCompletion(t, r), await this._enqueueSubagentCompletion(g, c).catch(() => {}));
              } finally {
                this._resolveBackgroundWaiters(u), p();
              }
            };
          e.then(g => {
            const _ = h(g);
            u.settled = !0, u.result = _, f(_);
          }, g => {
            u.settled = !0, u.result = h({
              success: !1,
              composerId: t,
              error: "Background subagent promise rejected",
              terminationReason: "error"
            }), f(u.result);
          }), this._backgroundPromises.set(t, u), n && this._backgroundAbortControllers.set(t, {
            runId: r,
            abortController: n
          });
        }
        async _enqueueSubagentCompletion(t, e) {
          if (!this.isLongRunningJobsEnabled()) return;
          const i = this._composerDataService.getHandleIfLoaded(t.composerId),
            r = this._backgroundWorkService.backgroundWorkItems.value.find(_ => _.kind === "subagent" && _.id === t.composerId),
            s = i?.data.subagentInfo?.parentComposerId,
            o = t.success ? "success" : t.terminationReason === "aborted" ? "aborted" : "error",
            a = t.success ? t.finalMessage : t.error,
            l = Ele(r?.title),
            c = Ele(e?.title) ?? (l === "Background subagent" ? void 0 : l) ?? this._resolveBackgroundSubagentTitle(i) ?? "Background subagent",
            u = await this._resolveBackgroundOutputPath(t.composerId, e),
            d = e?.toolCallId ?? i?.data.subagentInfo?.toolCallId,
            h = e?.parentComposerId ?? i?.data.subagentInfo?.parentComposerId;
          this.markParentTaskBubbleCompleted({
            parentComposerId: h,
            toolCallId: d,
            status: o,
            ...(o === "error" ? {
              error: a
            } : {})
          });
          const p = {
              taskId: t.composerId,
              kind: "subagent",
              status: o,
              title: c,
              ...(a ? {
                detail: a
              } : {}),
              ...(u ? {
                outputPath: u
              } : {}),
              subagentId: t.composerId,
              ...(d ? {
                toolCallId: d
              } : {}),
              reason: "task_finished"
            },
            f = e?.parentComposerId ?? r?.composerId ?? s ?? t.composerId;
          if (!f) return;
          const g = {
            composerId: f,
            ...p
          };
          this._backgroundWorkService.enqueue({
            conversationId: f,
            id: g.taskId,
            source: "subagent",
            payload: g
          });
        }
        async _resolveBackgroundOutputPath(t, e) {
          if (e?.suppressTranscriptPath !== !0) return e?.transcriptPath ?? (await this.resolveBackgroundTranscriptPath(t).catch(() => {}));
        }
        _deferredCompletionKey(t, e) {
          return `${t}:${e}`;
        }
        _markBackgroundCompletionsSuppressedForTree(t) {
          const e = this._backgroundPromises.get(t);
          e && (e.disposition = "suppress");
          const n = this._composerDataService.getHandleIfLoaded(t);
          if (!n) return;
          const i = this._composerDataService.getComposerData(n);
          if (i) for (const r of i.subagentComposerIds ?? []) this._markBackgroundCompletionsSuppressedForTree(r);
        }
        _storeDeferredSubagentCompletion(t, e, n) {
          this._deferredCompletionByRunKey.set(this._deferredCompletionKey(t, e), n);
        }
        _takeDeferredSubagentCompletion(t, e) {
          const n = this._deferredCompletionKey(t, e),
            i = this._deferredCompletionByRunKey.get(n);
          return this._deferredCompletionByRunKey.delete(n), i;
        }
        _dropDeferredSubagentCompletion(t, e) {
          this._deferredCompletionByRunKey.delete(this._deferredCompletionKey(t, e));
        }
        isRunningInBackground({
          composerId: t
        }) {
          return this._lifecycleStore.isBusy(t) || this._backgroundPromises.has(t);
        }
        hasQueuedResumePending({
          composerId: t
        }) {
          return this._lifecycleStore.getState(t).status === "runningWithQueuedResume";
        }
        enqueueOrMergeResumePrompt({
          composerId: t,
          prompt: e,
          toolCallId: n,
          parentConversationId: i,
          subagentType: r,
          modelId: s,
          credentials: o,
          readonly: a,
          mode: l,
          continuationConfig: c,
          selectedContext: u
        }) {
          const d = this._lifecycleStore.getState(t),
            h = d.status === "running" || d.status === "runningWithQueuedResume" ? d.runId : this._backgroundPromises.get(t)?.runId;
          this._lifecycleStore.queueResume(t, {
            queuedResume: {
              prompt: e,
              toolCallIds: [n],
              runToolCallId: n,
              parentConversationId: i,
              subagentType: r,
              modelId: s,
              credentials: o,
              readonly: a,
              mode: l,
              continuationConfig: c,
              selectedContext: u
            },
            targetRunId: h,
            mergeQueuedResume: (p, f) => {
              const g = SMk({
                existingPrompt: p.prompt,
                newPrompt: f.prompt
              });
              return {
                ...f,
                prompt: g,
                parentConversationId: p.parentConversationId,
                credentials: p.credentials ?? f.credentials,
                selectedContext: uh0(p.selectedContext, f.selectedContext),
                toolCallIds: p.toolCallIds.includes(f.runToolCallId) ? p.toolCallIds : [...p.toolCallIds, f.runToolCallId]
              };
            }
          }), this._linkParentToSubagent(n, t, i);
        }
        async waitForBackgroundSubagent({
          composerId: t,
          abortSignal: e
        }) {
          const n = this.isLongRunningJobsEnabled(),
            i = this._backgroundPromises.get(t);
          if (i) {
            if (n) {
              const s = await this._waitForBackgroundEntry(i, e);
              return await this._flushTranscriptAfterAwaitCompletion(s.composerId || t), s;
            }
            const r = await i.promise;
            return this._backgroundPromises.get(t) === i && this._backgroundPromises.delete(t), await this._flushTranscriptAfterAwaitCompletion(r.composerId || t), r;
          }
          for (const [r, s] of this._backgroundPromises) {
            const o = this._composerDataService.getHandleIfLoaded(r) ?? (await this._composerDataService.getComposerHandleById(r));
            if (o && o.data.subagentInfo?.parentComposerId === t) {
              if (n) {
                const l = await this._waitForBackgroundEntry(s, e);
                return await this._flushTranscriptAfterAwaitCompletion(l.composerId || r), l;
              }
              const a = await s.promise;
              return this._backgroundPromises.get(r) === s && this._backgroundPromises.delete(r), await this._flushTranscriptAfterAwaitCompletion(a.composerId || r), a;
            }
          }
          return {
            success: !0,
            composerId: t
          };
        }
        async awaitBackgroundSubagentBounded({
          composerId: t,
          timeoutMs: e,
          abortSignal: n
        }) {
          const i = await this._findBackgroundEntryForAwait(t),
            r = i?.agentId ?? t;
          if (!i) return {
            status: "notFound",
            agentId: r
          };
          const s = await this._waitForBackgroundEntryBounded(i.entry, e, n);
          if (s.status === "stillRunning") {
            await this._flushTranscriptAfterAwaitCompletion(r);
            const c = await this._resolveBackgroundOutputPath(r, i.entry.metadata);
            return {
              status: "stillRunning",
              agentId: r,
              transcriptPath: c
            };
          }
          const o = s.result,
            a = o.composerId || r;
          await this._flushTranscriptAfterAwaitCompletion(a);
          const l = await this._resolveBackgroundOutputPath(a, i.entry.metadata);
          return {
            status: "completed",
            result: o,
            transcriptPath: l
          };
        }
        _resolveBackgroundWaiters(t) {
          const e = t.waiters;
          if (!e || e.size === 0) return;
          t.waiters = void 0;
          const n = t.result;
          if (!n) {
            const i = new Error("Background subagent settled without a result");
            for (const r of e) r.reject(i);
            return;
          }
          for (const i of e) i.resolve(n);
        }
        async _findBackgroundEntryForAwait(t) {
          const e = this._backgroundPromises.get(t);
          if (e) return {
            agentId: t,
            entry: e
          };
          for (const [n, i] of this._backgroundPromises) {
            const r = this._composerDataService.getHandleIfLoaded(n) ?? (await this._composerDataService.getComposerHandleById(n));
            if (r && r.data.subagentInfo?.parentComposerId === t) return {
              agentId: n,
              entry: i
            };
          }
        }
        _waitForBackgroundEntryBounded(t, e, n) {
          return t.settled ? t.result ? Promise.resolve({
            status: "completed",
            result: t.result
          }) : Promise.resolve({
            status: "completed",
            result: {
              success: !1,
              composerId: "",
              error: "Background subagent settled without a result",
              terminationReason: "error"
            }
          }) : n?.aborted ? Promise.reject(new Error("aborted")) : e <= 0 ? Promise.resolve({
            status: "stillRunning"
          }) : new Promise((i, r) => {
            let s = !1,
              o,
              a;
            const l = {
                resolve: h => u({
                  status: "completed",
                  result: h
                }),
                reject: d
              },
              c = () => {
                o !== void 0 && (clearTimeout(o), o = void 0), n && a && n.removeEventListener("abort", a), t.waiters?.delete(l);
              },
              u = h => {
                s || (s = !0, c(), i(h));
              };
            function d(h) {
              s || (s = !0, c(), r(h));
            }
            if (a = () => d(new Error("aborted")), n?.addEventListener("abort", a, {
              once: !0
            }), n?.aborted) {
              d(new Error("aborted"));
              return;
            }
            t.waiters || (t.waiters = new Set()), t.waiters.add(l), o = setTimeout(() => {
              u({
                status: "stillRunning"
              });
            }, e);
          });
        }
        async _flushTranscriptAfterAwaitCompletion(t) {
          if (t.trim().length === 0) return;
          const e = this._instantiationService.invokeFunction(r => r.get(s5)),
            n = 1500;
          let i;
          try {
            await Promise.race([e.flushTranscriptForConversation(t), new Promise((r, s) => {
              i = setTimeout(() => {
                s(new Error(`Timed out flushing transcript after ${n}ms`));
              }, n);
            })]);
          } catch (r) {
            console.warn("[subagentComposerService] Failed to flush transcript after Await completion", {
              conversationId: t,
              error: r
            });
          } finally {
            i !== void 0 && clearTimeout(i);
          }
        }
        _waitForBackgroundEntry(t, e) {
          return t.settled ? t.result ? Promise.resolve(t.result) : Promise.resolve({
            success: !1,
            composerId: "",
            error: "Background subagent settled without a result",
            terminationReason: "error"
          }) : e?.aborted ? Promise.reject(new Error("aborted")) : new Promise((n, i) => {
            let r = !1;
            const s = () => {
                e && c && e.removeEventListener("abort", c);
              },
              o = u => {
                r || (r = !0, s(), n(u));
              },
              a = u => {
                r || (r = !0, s(), i(u));
              },
              l = {
                resolve: o,
                reject: a
              };
            let c;
            if (e && (c = () => {
              t.waiters?.delete(l) && a(new Error("aborted"));
            }, e.addEventListener("abort", c, {
              once: !0
            }), e.aborted)) {
              a(new Error("aborted"));
              return;
            }
            t.waiters || (t.waiters = new Set()), t.waiters.add(l);
          });
        }
        cancelSubagentTree(t) {
          this._cancelSubagentTree(t, {
            markParentTaskBubbleCancelled: !0,
            abortLocalRuns: !0
          });
        }
        async stopSubagentTree(t) {
          const e = await this._loadSubagentTreeForStop(t);
          try {
            if (!wc(t)) {
              await this._interruptAgentHostSessionTree(t), this.cancelSubagentTree(t);
              return;
            }
            const i = await this._instantiationService.invokeFunction(r => r.get(oa)).abortCloudAgent(t);
            this._cancelSubagentTree(t, {
              markParentTaskBubbleCancelled: !0,
              abortLocalRuns: !0,
              externallyPausedCloudAgentId: i === "server-confirmed" ? t : void 0
            });
          } finally {
            e.clear();
          }
        }
        async _loadSubagentTreeForStop(t) {
          const n = new Map(),
            i = new Set(),
            r = [t];
          for (; r.length > 0 && i.size < 256;) {
            const s = r.shift();
            if (i.has(s)) continue;
            i.add(s);
            let o = this._composerDataService.getHandleIfLoaded(s);
            if (!o && !wc(s)) try {
              o = await this._composerDataService.getComposerHandleById(s);
            } catch (l) {
              this._structuredLogService.warn("background_composer", "SubagentComposerService: failed to load subagent composer for stop cascade", {
                composerId: s,
                error: l instanceof Error ? l.message : String(l)
              });
              continue;
            }
            if (!o) continue;
            n.set(s, o);
            const a = this._composerDataService.getComposerData(o);
            for (const l of a?.subagentComposerIds ?? []) r.push(l);
          }
          return n;
        }
        async _interruptAgentHostSessionTree(t) {
          try {
            const {
              IAgentHostService: e
            } = await Promise.resolve().then(() => (dPn(), USl));
            await this._instantiationService.invokeFunction(i => i.get(e)).interruptTurn(new uMe({
              sessionId: t,
              sessionTree: !0,
              reason: "Subagent tree stopped by user"
            }).toBinary());
          } catch (e) {
            this._structuredLogService.warn("background_composer", "SubagentComposerService: agent host session-tree interrupt failed", {
              composerId: t,
              error: e instanceof Error ? e.message : String(e)
            });
          }
        }
        _beginLocalRunAbort(t) {
          const e = this._localRunAborts.get(t);
          if (e?.signal.aborted) return e;
          const n = new AbortController();
          return this._localRunAborts.set(t, n), n;
        }
        _abortLocalRun(t) {
          const e = this._localRunAborts.get(t);
          if (e) {
            e.abort();
            return;
          }
          if (this._hasAbortableLocalRun(t)) return;
          const n = new AbortController();
          n.abort(), this._localRunAborts.set(t, n);
        }
        _consumeAbortedLocalRun(t) {
          return this._localRunAborts.get(t)?.signal.aborted ? (this._localRunAborts.delete(t), !0) : !1;
        }
        _releaseLocalRunAbort(t, e) {
          this._localRunAborts.get(t) === e && this._localRunAborts.delete(t);
        }
        _hasAbortableLocalRun(t) {
          const e = this._localRunAborts.get(t);
          if (e && !e.signal.aborted || this._backgroundAbortControllers.has(t)) return !0;
          const n = this._composerDataService.getHandleIfLoaded(t),
            i = n ? this._composerDataService.getComposerData(n)?.chatGenerationUUID : void 0;
          return i !== void 0 && this._aiService.streamingAbortControllers.has(i);
        }