constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
          super(), this._composerDataService = e, this._aiService = t, this._modelConfigService = n, this._instantiationService = i, this._structuredLogService = r, this._metricsService = s, this._workspaceContextService = o, this._pathService = a, this._backgroundWorkService = c, this._experimentService = l, this._fileService = u, this._globalCommandsService = h, this._pendingApprovalRegistry = p, this._lifecycleStore = new vch({
            onStateChange: ({
              sessionId: g,
              nextState: f
            }) => {
              this._syncBackgroundWorkRegistration(g, f);
            },
            onQueuedRunReady: ({
              sessionId: g,
              sourceRunId: f,
              queuedResume: v
            }) => {
              this._startQueuedResumeRunFromLifecycle(g, f, v);
            }
          }), this._backgroundPromises = new Map(), this._backgroundAbortControllers = new Map(), this._terminationReasonByComposerId = new Map(), this._deferredCompletionByRunKey = new Map(), this._localRunAborts = new Map(), this._register(this._backgroundWorkService.registerSubagentKiller(async g => {
            if (!Im(g)) {
              const f = this._lifecycleStore.getState(g),
                v = this._composerDataService.getHandleIfLoaded(g),
                b = v ? this._composerDataService.getComposerData(v) : void 0,
                y = b?.chatGenerationUUID !== void 0 && this._aiService.streamingAbortControllers.has(b.chatGenerationUUID);
              if (f.status === "idle" && !this._backgroundPromises.has(g) && !y && !this._localRunAborts.has(g)) return !1;
            }
            return await this.stopSubagentTree(g), !0;
          }));
        }
        dispose() {
          try {
            for (const e of this._localRunAborts.values()) e.abort();
            this._localRunAborts.clear();
            for (const {
              abortController: e
            } of this._backgroundAbortControllers.values()) e.abort();
            this._backgroundAbortControllers.clear();
            for (const e of this._backgroundPromises.values()) {
              if (e.settled) {
                this._resolveBackgroundWaiters(e);
                continue;
              }
              const t = e.waiters;
              if (!t || t.size === 0) continue;
              e.waiters = void 0;
              const n = new Error("Subagent host disposed before the background subagent settled");
              for (const i of t) i.reject(n);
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
        async _waitForParentTaskBubbleIfPossible(e) {
          const t = YZ(e.parentConversationId),
            n = YZ(e.toolCallId);
          if (!t || !n) return;
          const i = this._composerDataService.getHandleIfLoaded(t);
          if (i !== void 0 && (this._composerDataService.loadComposerCapabilities?.(i), this._composerDataService.getComposerCapability(i, fs.TOOL_FORMER)?.getBubbleIdByToolCallId(n) !== void 0)) {
            this._pendingApprovalRegistry.signalBubbleCreated(t, n);
            return;
          }
          await this._pendingApprovalRegistry.waitForBubbleCreation(t, n);
        }
        async createOrResumeSubagent(e) {
          const t = {
              mode: e.resumeAgentId ? "resume" : e.forkAgentId ? "fork" : "create",
              surfaceKind: Y5h({
                parentConversationId: e.parentConversationId.trim(),
                parentComposer: this._composerDataService.getHandleIfLoaded(e.parentConversationId.trim())?.data,
                getComposer: i => this._composerDataService.getHandleIfLoaded(i)?.data
              })
            },
            n = performance.now();
          try {
            const i = await this._createOrResumeSubagentSpawn(e, t);
            return tLo(this._metricsService, {
              phase: "total",
              mode: t.mode,
              surfaceKind: t.surfaceKind,
              durationMs: performance.now() - n,
              outcome: "ok"
            }), i;
          } catch (i) {
            throw tLo(this._metricsService, {
              phase: "total",
              mode: t.mode,
              surfaceKind: t.surfaceKind,
              durationMs: performance.now() - n,
              outcome: Ia(i) ? "aborted" : "error"
            }), i;
          }
        }
        async _createOrResumeSubagentSpawn(e, t) {
          let n;
          const i = e.resumeAgentId || void 0,
            r = i ? this._beginLocalRunAbort(i) : void 0;
          if (i && r?.signal.aborted) {
            const l = await this._composerDataService.getComposerHandleById(i);
            if (l) return l;
            throw new XZ("Subagent was aborted by the user", i);
          }
          let s = i;
          const o = await this._prependRequiredGlobalCommandPrompt(e);
          if (await this._waitForParentTaskBubbleIfPossible(e), i && r?.signal.aborted) {
            const l = await this._composerDataService.getComposerHandleById(i);
            if (l) return l;
            throw new XZ("Subagent was aborted by the user", i);
          }
          const a = e.parentConversationId.trim(),
            c = a ? this._composerDataService.getHandleIfLoaded(a) : void 0;
          try {
            const l = this._resolveInheritedGitWorktree(e);
            if (e.resumeAgentId) {
              if (e.forkAgentId) throw new XZ("Cannot set both resumeAgentId and forkAgentId for the same subagent request.", e.resumeAgentId);
              s = e.resumeAgentId;
              const u = await this._composerDataService.getComposerHandleById(s);
              if (!u) throw new XZ(`Composer not found for resume: ${s}`, s);
              if (this.isLongRunningJobsEnabled()) {
                const g = u.data.subagentInfo?.parentComposerId?.trim();
                if (!a) throw new XZ(`Subagent parent mismatch for resume: requested=<missing>, actual=${g ?? "<missing>"}`, s);
                if (g && g !== a) throw new XZ(`Subagent parent mismatch for resume: requested=${a}, actual=${g}`, s);
              }
              n = u;
              const h = this._resolveTaskDescriptionTitle(e),
                p = nGh(n.data.subagentInfo, e.toolCallId);
              (h || p) && this._composerDataService.updateComposerDataSetStore(n, g => {
                h && g("name", h), p && g("subagentInfo", p);
              }), this.isLongRunningJobsEnabled() && !n.data.subagentInfo?.parentComposerId && a && this._composerDataService.updateComposerDataSetStore(n, g => {
                g("subagentInfo", {
                  ...(n.data.subagentInfo ?? {}),
                  parentComposerId: a
                });
              }), l && !n.data.gitWorktree && this._composerDataService.updateComposerDataSetStore(n, g => {
                g("gitWorktree", {
                  ...l
                });
              }), e.idempotentReplayResume || (await this._appendPromptBubbles(n, {
                prompt: o,
                toolCallId: e.toolCallId,
                parentComposerId: e.parentConversationId
              }));
            } else {
              if (s = zn(), this._beginLocalRunAbort(s).signal.aborted) throw new XZ("Subagent was aborted by the user", s);
              const h = this._resolveTaskDescriptionTitle(e),
                p = s5_(e);
              let g;
              if (e.forkAgentId) {
                const b = await this._composerDataService.getComposerHandleById(e.forkAgentId);
                if (!b) throw new XZ(`Fork source subagent not found: ${e.forkAgentId}`, s);
                this._assertCanForkDirectChild({
                  forkAgentId: e.forkAgentId,
                  parentComposerId: a,
                  forkSourceHandle: b,
                  newComposerId: s
                }), g = await this._instantiationService.invokeFunction(w => w.get(HR)).deepCloneComposer(b.data, s, {
                  skipCapabilities: !0
                }), r5_(g, e.toolCallId), g.modelConfig = {
                  modelName: e.modelId,
                  maxMode: g.modelConfig?.maxMode === !0
                }, g.unifiedMode = p, g.subagentComposerIds = [], g.name = void 0, g.subtitle = void 0, g.chatGenerationUUID = void 0, g.latestChatGenerationUUID = void 0;
              } else {
                const b = this._modelConfigService.getModelConfig("composer"),
                  y = typeof this._modelConfigService.fixupModelConfigForCurrentFlag == "function" ? this._modelConfigService.fixupModelConfigForCurrentFlag({
                    modelName: e.modelId,
                    maxMode: b.maxMode === !0
                  }) : void 0,
                  w = JHh(y?.selectedModels ?? [], y?.selectedModels?.[0]?.modelId ?? e.modelId, e.modelParameters),
                  E = {
                    modelName: w[0]?.modelId ?? e.modelId,
                    maxMode: b.maxMode === !0,
                    ...(w.length ? {
                      selectedModels: w.map(x => ({
                        modelId: x.modelId,
                        parameters: (x.parameters ?? []).map(A => ({
                          ...A
                        }))
                      }))
                    } : {})
                  };
                g = jjt(l, Q5(E, s, p));
              }
              c?.data.workspaceIdentifier && !g.workspaceIdentifier && (g.workspaceIdentifier = c.data.workspaceIdentifier);
              const f = kTe(this._instantiationService, s, {
                forceCapabilities: [fs.TOOL_FORMER, fs.THINKING, fs.QUEUING, fs.CHIMES, fs.NOTIFICATIONS]
              });
              if (g.capabilities = f, this.isLongRunningJobsEnabled()) {
                if (!a) throw new XZ(`Missing parentConversationId for subagent spawn (toolCallId: ${e.toolCallId})`, s);
                const b = e.forkAgentId ? g.fullConversationHeadersOnly?.length ?? 0 : 0,
                  y = this._deriveLineageFromParent(c);
                g.subagentInfo = {
                  subagentType: _he.TASK,
                  parentComposerId: a,
                  conversationLengthAtSpawn: b,
                  ...(e.forkAgentId ? {
                    forkedFromComposerId: e.forkAgentId
                  } : {}),
                  additionalData: {},
                  subagentTypeName: e.subagentType,
                  toolCallId: e.toolCallId,
                  toolCallIdHistory: [e.toolCallId],
                  rootParentConversationId: e.rootParentConversationId,
                  ...y
                };
              } else if (a) {
                const b = e.forkAgentId ? g.fullConversationHeadersOnly?.length ?? 0 : 0,
                  y = this._deriveLineageFromParent(c);
                g.subagentInfo = {
                  subagentType: _he.TASK,
                  parentComposerId: a,
                  conversationLengthAtSpawn: b,
                  ...(e.forkAgentId ? {
                    forkedFromComposerId: e.forkAgentId
                  } : {}),
                  additionalData: {},
                  subagentTypeName: e.subagentType,
                  toolCallId: e.toolCallId,
                  toolCallIdHistory: [e.toolCallId],
                  rootParentConversationId: e.rootParentConversationId,
                  ...y
                };
              } else if (e.forkAgentId) throw new XZ(`Missing parentConversationId for fork request (forkAgentId: ${e.forkAgentId})`, s);
              h && (g.name = h);
              const v = await this._composerDataService.appendSubComposer(g);
              if (!v) throw new XZ("Failed to create subagent composer", s);
              n = v, await this._appendPromptBubbles(n, {
                prompt: o,
                toolCallId: e.toolCallId,
                parentComposerId: e.parentConversationId,
                simulatedMsgReason: a5_(e.subagentType)
              }), h || this._triggerRenameComposer(n);
            }
          } catch (l) {
            const u = l instanceof Error ? l.message : String(l);
            throw new XZ(u, s ?? zn());
          }
          if (e.environment !== coe.CLOUD) {
            const l = n.data.subagentInfo?.parentComposerId ?? e.parentConversationId,
              u = performance.now();
            try {
              await this._instantiationService.invokeFunction(async h => {
                const p = h.get(Wn);
                await G6h({
                  commandService: p,
                  experimentService: this._experimentService,
                  parentConversationId: l,
                  childConversationId: n.data.composerId
                });
              }), tLo(this._metricsService, {
                phase: "store_inherit",
                mode: t.mode,
                surfaceKind: t.surfaceKind,
                durationMs: performance.now() - u,
                outcome: "ok"
              });
            } catch {}
          }
          return n;
        }
        async runSubagentWithHandle(e, t) {
          return this._runSubagent(e, t);
        }
        async resolveBackgroundTranscriptPath(e) {
          return this._resolveAndEnsureTranscriptFile(e);
        }
        getLastTerminationReason(e) {
          return this._terminationReasonByComposerId.get(e);
        }
        async canInterruptSubagentTree({
          composerId: e,
          parentConversationId: t
        }) {
          const n = t.trim();
          if (n.length === 0) return !1;
          const i = this._composerDataService.getHandleIfLoaded(e) ?? (await this._composerDataService.getComposerHandleById(e));
          return i ? i.data.subagentInfo?.parentComposerId?.trim() === n : !1;
        }
        notifyBackgroundFailure({
          toolCallId: e,
          error: t,
          parentComposerId: n
        }) {
          this.markParentTaskBubbleCompleted({
            parentComposerId: n,
            toolCallId: e,
            status: "error",
            error: t
          });
        }
        async markSubagentInterrupted(e) {
          const t = YZ(e.toolCallId);
          if (!t) return !1;
          let n = this._scanLoadedComposersForParentBubbleByToolCallId(t, e.parentComposerId);
          if (!n && (!(await this._composerDataService.getComposerHandleById(e.parentComposerId)) || (n = this._scanLoadedComposersForParentBubbleByToolCallId(t, e.parentComposerId), !n))) return !1;
          await n.toolFormer.getHydratedBubbleByToolCallId(t), n = this._scanLoadedComposersForParentBubbleByToolCallId(t, e.parentComposerId);
          const i = n?.toolFormer.getBubbleData(n.bubbleId);
          if (!n || !z6h(i)) return !1;
          n.toolFormer.setBubbleData(n.bubbleId, K6h());
          const r = this._composerDataService.getHandleIfLoaded(e.subagentComposerId) ?? (await this._composerDataService.getComposerHandleById(e.subagentComposerId));
          return r && (r.data.status === "generating" || (r.data.generatingBubbleIds?.length ?? 0) > 0) && this._composerDataService.updateComposerDataSetStore(r, s => {
            s("status", "none"), s("generatingBubbleIds", []);
          }), !0;
        }
        markParentTaskBubbleCompleted(e) {
          const t = YZ(e.toolCallId);
          if (!t) return !1;
          const n = this._scanLoadedComposersForParentBubbleByToolCallId(t, e.parentComposerId);
          if (!n) return !1;
          switch (e.status) {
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
                const i = e.error || "Subagent failed in background.";
                return n.toolFormer.setBubbleData(n.bubbleId, {
                  status: "error",
                  error: new loe({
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
              return e.status;
          }
        }
        _markSubagentParentTaskBubbleCancelled(e, t) {
          const n = this._backgroundPromises.get(e)?.metadata,
            i = t?.data.subagentInfo,
            r = YZ(i?.toolCallId ?? n?.toolCallId),
            s = (r ? this._scanLoadedComposersForParentBubbleByToolCallId(r, i?.parentComposerId ?? n?.parentComposerId) : void 0) ?? this._scanLoadedComposersForParentBubbleBySubagentId(e);
          if (!s) return;
          const o = s.toolFormer.getBubbleData(s.bubbleId);
          z6h(o) && s.toolFormer.setBubbleData(s.bubbleId, K6h());
        }
        registerBackgroundPromise({
          composerId: e,
          promise: t,
          abortController: n,
          metadata: i
        }) {
          const r = this._lifecycleStore.startRun(e, {
              abort: n ? () => n.abort() : void 0
            }),
            {
              parentComposerId: s,
              title: o
            } = i ?? {},
            a = YZ(o) ?? this._resolveBackgroundSubagentTitleFromToolCallId(i?.toolCallId, s),
            c = a ?? "Background subagent",
            l = i && {
              ...i,
              ...(a ? {
                title: a
              } : {})
            };
          if (s) {
            const v = this._backgroundWorkService.backgroundWorkItems.value.find(b => b.kind === "subagent" && b.id === e)?.startTimeMs;
            this._backgroundWorkService.upsertSubagentWork({
              id: e,
              kind: "subagent",
              composerId: s,
              title: c,
              startTimeMs: v ?? Date.now(),
              subagentComposerId: e
            });
          }
          const u = {
              runId: r,
              promise: t,
              metadata: l,
              disposition: "deliver",
              settled: !1
            },
            h = () => u.disposition === "suppress",
            p = v => u.disposition === "cancel" ? {
              success: !1,
              composerId: e,
              error: "Subagent was aborted by the user",
              terminationReason: "aborted"
            } : v,
            g = () => {
              this._backgroundPromises.get(e)?.runId === r && this._backgroundPromises.delete(e), this._backgroundAbortControllers.get(e)?.runId === r && this._backgroundAbortControllers.delete(e), this._lifecycleStore.finishRun(e, r), this._releaseLifecycleIfIdle(e);
            },
            f = async v => {
              try {
                if (h()) {
                  this._dropDeferredSubagentCompletion(e, r);
                  return;
                }
                this.hasQueuedResumePending({
                  composerId: e
                }) ? this._storeDeferredSubagentCompletion(e, r, v) : (this._dropDeferredSubagentCompletion(e, r), await this._enqueueSubagentCompletion(v, l).catch(() => {}));
              } finally {
                this._resolveBackgroundWaiters(u), g();
              }
            };
          t.then(v => {
            const b = p(v);
            u.settled = !0, u.result = b, f(b);
          }, v => {
            u.settled = !0, u.result = p({
              success: !1,
              composerId: e,
              error: "Background subagent promise rejected",
              terminationReason: "error"
            }), f(u.result);
          }), this._backgroundPromises.set(e, u), n && this._backgroundAbortControllers.set(e, {
            runId: r,
            abortController: n
          });
        }
        async _enqueueSubagentCompletion(e, t) {
          if (!this.isLongRunningJobsEnabled()) return;
          const i = this._composerDataService.getHandleIfLoaded(e.composerId),
            r = this._backgroundWorkService.backgroundWorkItems.value.find(b => b.kind === "subagent" && b.id === e.composerId),
            s = i?.data.subagentInfo?.parentComposerId,
            o = e.success ? "success" : e.terminationReason === "aborted" ? "aborted" : "error",
            a = e.success ? e.finalMessage : e.error,
            c = YZ(r?.title),
            l = YZ(t?.title) ?? (c === "Background subagent" ? void 0 : c) ?? this._resolveBackgroundSubagentTitle(i) ?? "Background subagent",
            u = await this._resolveBackgroundOutputPath(e.composerId, t),
            h = t?.toolCallId ?? i?.data.subagentInfo?.toolCallId,
            p = t?.parentComposerId ?? i?.data.subagentInfo?.parentComposerId;
          this.markParentTaskBubbleCompleted({
            parentComposerId: p,
            toolCallId: h,
            status: o,
            ...(o === "error" ? {
              error: a
            } : {})
          });
          const g = {
              taskId: e.composerId,
              kind: "subagent",
              status: o,
              title: l,
              ...(a ? {
                detail: a
              } : {}),
              ...(u ? {
                outputPath: u
              } : {}),
              subagentId: e.composerId,
              ...(h ? {
                toolCallId: h
              } : {}),
              reason: "task_finished"
            },
            f = t?.parentComposerId ?? r?.composerId ?? s ?? e.composerId;
          if (!f) return;
          const v = {
            composerId: f,
            ...g
          };
          this._backgroundWorkService.enqueue({
            conversationId: f,
            id: v.taskId,
            source: "subagent",
            payload: v
          });
        }
        async _resolveBackgroundOutputPath(e, t) {
          if (t?.suppressTranscriptPath !== !0) return t?.transcriptPath ?? (await this.resolveBackgroundTranscriptPath(e).catch(() => {}));
        }
        _deferredCompletionKey(e, t) {
          return `${e}:${t}`;
        }
        _markBackgroundCompletionsSuppressedForTree(e) {
          const t = this._backgroundPromises.get(e);
          t && (t.disposition = "suppress");
          const n = this._composerDataService.getHandleIfLoaded(e);
          if (!n) return;
          const i = this._composerDataService.getComposerData(n);
          if (i) for (const r of i.subagentComposerIds ?? []) this._markBackgroundCompletionsSuppressedForTree(r);
        }
        _storeDeferredSubagentCompletion(e, t, n) {
          this._deferredCompletionByRunKey.set(this._deferredCompletionKey(e, t), n);
        }
        _takeDeferredSubagentCompletion(e, t) {
          const n = this._deferredCompletionKey(e, t),
            i = this._deferredCompletionByRunKey.get(n);
          return this._deferredCompletionByRunKey.delete(n), i;
        }
        _dropDeferredSubagentCompletion(e, t) {
          this._deferredCompletionByRunKey.delete(this._deferredCompletionKey(e, t));
        }
        isRunningInBackground({
          composerId: e
        }) {
          return this._lifecycleStore.isBusy(e) || this._backgroundPromises.has(e);
        }
        hasQueuedResumePending({
          composerId: e
        }) {
          return this._lifecycleStore.getState(e).status === "runningWithQueuedResume";
        }
        enqueueOrMergeResumePrompt({
          composerId: e,
          prompt: t,
          toolCallId: n,
          parentConversationId: i,
          subagentType: r,
          modelId: s,
          credentials: o,
          readonly: a,
          mode: c,
          continuationConfig: l,
          selectedContext: u
        }) {
          const h = this._lifecycleStore.getState(e),
            p = h.status === "running" || h.status === "runningWithQueuedResume" ? h.runId : this._backgroundPromises.get(e)?.runId;
          this._lifecycleStore.queueResume(e, {
            queuedResume: {
              prompt: t,
              toolCallIds: [n],
              runToolCallId: n,
              parentConversationId: i,
              subagentType: r,
              modelId: s,
              credentials: o,
              readonly: a,
              mode: c,
              continuationConfig: l,
              selectedContext: u
            },
            targetRunId: p,
            mergeQueuedResume: (g, f) => {
              const v = Pi_({
                existingPrompt: g.prompt,
                newPrompt: f.prompt
              });
              return {
                ...f,
                prompt: v,
                parentConversationId: g.parentConversationId,
                credentials: g.credentials ?? f.credentials,
                selectedContext: o5_(g.selectedContext, f.selectedContext),
                toolCallIds: g.toolCallIds.includes(f.runToolCallId) ? g.toolCallIds : [...g.toolCallIds, f.runToolCallId]
              };
            }
          }), this._linkParentToSubagent(n, e, i);
        }
        async waitForBackgroundSubagent({
          composerId: e,
          abortSignal: t
        }) {
          const n = this.isLongRunningJobsEnabled(),
            i = this._backgroundPromises.get(e);
          if (i) {
            if (n) {
              const s = await this._waitForBackgroundEntry(i, t);
              return await this._flushTranscriptAfterAwaitCompletion(s.composerId || e), s;
            }
            const r = await i.promise;
            return this._backgroundPromises.get(e) === i && this._backgroundPromises.delete(e), await this._flushTranscriptAfterAwaitCompletion(r.composerId || e), r;
          }
          for (const [r, s] of this._backgroundPromises) {
            const o = this._composerDataService.getHandleIfLoaded(r) ?? (await this._composerDataService.getComposerHandleById(r));
            if (o && o.data.subagentInfo?.parentComposerId === e) {
              if (n) {
                const c = await this._waitForBackgroundEntry(s, t);
                return await this._flushTranscriptAfterAwaitCompletion(c.composerId || r), c;
              }
              const a = await s.promise;
              return this._backgroundPromises.get(r) === s && this._backgroundPromises.delete(r), await this._flushTranscriptAfterAwaitCompletion(a.composerId || r), a;
            }
          }
          return {
            success: !0,
            composerId: e
          };
        }
        async awaitBackgroundSubagentBounded({
          composerId: e,
          timeoutMs: t,
          abortSignal: n
        }) {
          const i = await this._findBackgroundEntryForAwait(e),
            r = i?.agentId ?? e;
          if (!i) return {
            status: "notFound",
            agentId: r
          };
          const s = await this._waitForBackgroundEntryBounded(i.entry, t, n);
          if (s.status === "stillRunning") {
            await this._flushTranscriptAfterAwaitCompletion(r);
            const l = await this._resolveBackgroundOutputPath(r, i.entry.metadata);
            return {
              status: "stillRunning",
              agentId: r,
              transcriptPath: l
            };
          }
          const o = s.result,
            a = o.composerId || r;
          await this._flushTranscriptAfterAwaitCompletion(a);
          const c = await this._resolveBackgroundOutputPath(a, i.entry.metadata);
          return {
            status: "completed",
            result: o,
            transcriptPath: c
          };
        }
        _resolveBackgroundWaiters(e) {
          const t = e.waiters;
          if (!t || t.size === 0) return;
          e.waiters = void 0;
          const n = e.result;
          if (!n) {
            const i = new Error("Background subagent settled without a result");
            for (const r of t) r.reject(i);
            return;
          }
          for (const i of t) i.resolve(n);
        }
        async _findBackgroundEntryForAwait(e) {
          const t = this._backgroundPromises.get(e);
          if (t) return {
            agentId: e,
            entry: t
          };
          for (const [n, i] of this._backgroundPromises) {
            const r = this._composerDataService.getHandleIfLoaded(n) ?? (await this._composerDataService.getComposerHandleById(n));
            if (r && r.data.subagentInfo?.parentComposerId === e) return {
              agentId: n,
              entry: i
            };
          }
        }
        _waitForBackgroundEntryBounded(e, t, n) {
          return e.settled ? e.result ? Promise.resolve({
            status: "completed",
            result: e.result
          }) : Promise.resolve({
            status: "completed",
            result: {
              success: !1,
              composerId: "",
              error: "Background subagent settled without a result",
              terminationReason: "error"
            }
          }) : n?.aborted ? Promise.reject(new Error("aborted")) : t <= 0 ? Promise.resolve({
            status: "stillRunning"
          }) : new Promise((i, r) => {
            let s = !1,
              o,
              a;
            const c = {
                resolve: p => u({
                  status: "completed",
                  result: p
                }),
                reject: h
              },
              l = () => {
                o !== void 0 && (clearTimeout(o), o = void 0), n && a && n.removeEventListener("abort", a), e.waiters?.delete(c);
              },
              u = p => {
                s || (s = !0, l(), i(p));
              };
            function h(p) {
              s || (s = !0, l(), r(p));
            }
            if (a = () => h(new Error("aborted")), n?.addEventListener("abort", a, {
              once: !0
            }), n?.aborted) {
              h(new Error("aborted"));
              return;
            }
            e.waiters || (e.waiters = new Set()), e.waiters.add(c), o = setTimeout(() => {
              u({
                status: "stillRunning"
              });
            }, t);
          });
        }
        async _flushTranscriptAfterAwaitCompletion(e) {
          if (e.trim().length === 0) return;
          const t = this._instantiationService.invokeFunction(r => r.get(S4)),
            n = 1500;
          let i;
          try {
            await Promise.race([t.flushTranscriptForConversation(e), new Promise((r, s) => {
              i = setTimeout(() => {
                s(new Error(`Timed out flushing transcript after ${n}ms`));
              }, n);
            })]);
          } catch (r) {
            console.warn("[subagentComposerService] Failed to flush transcript after Await completion", {
              conversationId: e,
              error: r
            });
          } finally {
            i !== void 0 && clearTimeout(i);
          }
        }
        _waitForBackgroundEntry(e, t) {
          return e.settled ? e.result ? Promise.resolve(e.result) : Promise.resolve({
            success: !1,
            composerId: "",
            error: "Background subagent settled without a result",
            terminationReason: "error"
          }) : t?.aborted ? Promise.reject(new Error("aborted")) : new Promise((n, i) => {
            let r = !1;
            const s = () => {
                t && l && t.removeEventListener("abort", l);
              },
              o = u => {
                r || (r = !0, s(), n(u));
              },
              a = u => {
                r || (r = !0, s(), i(u));
              },
              c = {
                resolve: o,
                reject: a
              };
            let l;
            if (t && (l = () => {
              e.waiters?.delete(c) && a(new Error("aborted"));
            }, t.addEventListener("abort", l, {
              once: !0
            }), t.aborted)) {
              a(new Error("aborted"));
              return;
            }
            e.waiters || (e.waiters = new Set()), e.waiters.add(c);
          });
        }
        cancelSubagentTree(e) {
          this._cancelSubagentTree(e, {
            markParentTaskBubbleCancelled: !0,
            abortLocalRuns: !0
          });
        }
        async stopSubagentTree(e) {
          const t = await this._loadSubagentTreeForStop(e);
          try {
            if (!Im(e)) {
              await this._interruptAgentHostSessionTree(e), this.cancelSubagentTree(e);
              return;
            }
            const i = await this._instantiationService.invokeFunction(r => r.get($f)).abortCloudAgent(e);
            this._cancelSubagentTree(e, {
              markParentTaskBubbleCancelled: !0,
              abortLocalRuns: !0,
              externallyPausedCloudAgentId: i === "server-confirmed" ? e : void 0
            });
          } finally {
            t.clear();
          }
        }
        async _loadSubagentTreeForStop(e) {
          const n = new Map(),
            i = new Set(),
            r = [e];
          for (; r.length > 0 && i.size < 256;) {
            const s = r.shift();
            if (i.has(s)) continue;
            i.add(s);
            let o = this._composerDataService.getHandleIfLoaded(s);
            if (!o && !Im(s)) try {
              o = await this._composerDataService.getComposerHandleById(s);
            } catch (c) {
              this._structuredLogService.warn("background_composer", "SubagentComposerService: failed to load subagent composer for stop cascade", {
                composerId: s,
                error: c instanceof Error ? c.message : String(c)
              });
              continue;
            }
            if (!o) continue;
            n.set(s, o);
            const a = this._composerDataService.getComposerData(o);
            for (const c of a?.subagentComposerIds ?? []) r.push(c);
          }
          return n;
        }
        async _interruptAgentHostSessionTree(e) {
          try {
            const {
              IAgentHostService: t
            } = await Promise.resolve().then(() => (LOo(), QWh));
            await this._instantiationService.invokeFunction(i => i.get(t)).interruptTurn(new Yit({
              sessionId: e,
              sessionTree: !0,
              reason: "Subagent tree stopped by user"
            }).toBinary());
          } catch (t) {
            this._structuredLogService.warn("background_composer", "SubagentComposerService: agent host session-tree interrupt failed", {
              composerId: e,
              error: t instanceof Error ? t.message : String(t)
            });
          }
        }
        _beginLocalRunAbort(e) {
          const t = this._localRunAborts.get(e);
          if (t?.signal.aborted) return t;
          const n = new AbortController();
          return this._localRunAborts.set(e, n), n;
        }
        _abortLocalRun(e) {
          const t = this._localRunAborts.get(e);
          if (t) {
            t.abort();
            return;
          }
          if (this._hasAbortableLocalRun(e)) return;
          const n = new AbortController();
          n.abort(), this._localRunAborts.set(e, n);
        }
        _consumeAbortedLocalRun(e) {
          return this._localRunAborts.get(e)?.signal.aborted ? (this._localRunAborts.delete(e), !0) : !1;
        }
        _releaseLocalRunAbort(e, t) {
          this._localRunAborts.get(e) === t && this._localRunAborts.delete(e);
        }
        _hasAbortableLocalRun(e) {
          const t = this._localRunAborts.get(e);
          if (t && !t.signal.aborted || this._backgroundAbortControllers.has(e)) return !0;
          const n = this._composerDataService.getHandleIfLoaded(e),
            i = n ? this._composerDataService.getComposerData(n)?.chatGenerationUUID : void 0;
          return i !== void 0 && this._aiService.streamingAbortControllers.has(i);
        }