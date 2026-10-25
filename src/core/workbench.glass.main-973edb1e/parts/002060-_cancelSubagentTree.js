_cancelSubagentTree(t, e) {
          e.abortLocalRuns && !wc(t) && this._abortLocalRun(t);
          const n = this._backgroundPromises.get(t);
          e.markParentTaskBubbleCancelled && n && n.disposition !== "suppress" && (n.disposition = "cancel"), this._lifecycleStore.abort(t), this._lifecycleStore.clearQueuedResume(t), this._releaseLifecycleIfIdle(t);
          const i = this._abortComposerRun(t);
          wc(t) && t !== e.externallyPausedCloudAgentId && !i && this._pauseCloudSubagent(t);
          const r = this._composerDataService.getHandleIfLoaded(t);
          if (e.markParentTaskBubbleCancelled && this._markSubagentParentTaskBubbleCancelled(t, r), !r) return;
          const s = this._composerDataService.getComposerData(r);
          if (!s) return;
          const o = [...(s.subagentComposerIds ?? [])];
          this._composerDataService.rejectAllPendingUserDecisions(r), s.hasBlockingPendingActions && this._composerDataService.updateComposerDataSetStore(r, a => {
            a("hasBlockingPendingActions", !1);
          });
          for (const a of o) this._cancelSubagentTree(a, {
            markParentTaskBubbleCancelled: e.markParentTaskBubbleCancelled,
            abortLocalRuns: e.abortLocalRuns === !0 || e.abortChildLocalRuns === !0,
            externallyPausedCloudAgentId: e.externallyPausedCloudAgentId
          }), this._lifecycleStore.clearQueuedResume(a), this._releaseLifecycleIfIdle(a);
        }
        interruptSubagentTree(t) {
          this._markBackgroundCompletionsSuppressedForTree(t), this._cancelSubagentTree(t, {
            markParentTaskBubbleCancelled: !1
          }), this._detachChatGenerationForInterruptedTree(t);
        }
        _detachChatGenerationForInterruptedTree(t) {
          const e = this._composerDataService.getHandleIfLoaded(t);
          e?.data.chatGenerationUUID !== void 0 && this._composerDataService.updateComposerDataSetStore(e, i => {
            i("chatGenerationUUID", void 0);
          });
          const n = e ? this._composerDataService.getComposerData(e) : void 0;
          for (const i of n?.subagentComposerIds ?? []) this._detachChatGenerationForInterruptedTree(i);
        }
        async _appendPromptBubbles(t, e) {
          const n = xi(),
            i = xi(),
            r = ile(e.simulatedMsgReason, e.simulatedMessageMetadata);
          await this._composerDataService.appendComposerBubbles(t, [{
            ...Q_(),
            bubbleId: n,
            type: qr.HUMAN,
            text: e.prompt,
            richText: e.prompt,
            createdAt: new Date().toISOString(),
            ...(e.toolCallId ? {
              subagentSpawnTaskToolCallId: e.toolCallId
            } : {}),
            ...(r ?? {})
          }, {
            ...Q_(),
            bubbleId: i,
            type: qr.AI,
            text: "",
            richText: "",
            createdAt: new Date().toISOString()
          }]), this._linkParentToSubagent(e.toolCallId, t.data.composerId, e.parentComposerId);
        }
        async _prependRequiredGlobalCommandPrompt(t) {
          if (t.subagentType !== "best-of-n-runner" || t.prompt.includes("--- Cursor Command: worktree ---")) return t.prompt;
          const n = (await this._globalCommandsService.getGlobalCommands()).find(r => r.name === "worktree");
          return n?.content ? `${`<cursor_commands>
--- Cursor Command: worktree ---
${n.content}
--- End Command ---
</cursor_commands>`}

${t.prompt}` : t.prompt;
        }
        _deriveLineageFromParent(t) {
          if (!t) return {};
          const e = this._composerDataService.getComposerData(t),
            n = e?.chatGenerationUUID ?? e?.latestChatGenerationUUID;
          if (!n) return {};
          const i = e?.subagentInfo?.rootParentRequestId ?? e?.subagentInfo?.parentRequestId ?? n;
          return {
            parentRequestId: n,
            rootParentRequestId: i
          };
        }
        _assertCanForkDirectChild(t) {
          const {
              forkAgentId: e,
              parentComposerId: n,
              forkSourceHandle: i,
              newComposerId: r
            } = t,
            s = i.data.subagentInfo?.parentComposerId?.trim();
          if (!n) throw new Ile(`Fork requires parentConversationId (forkAgentId: ${e})`, r);
          if (n !== e) {
            if (!s) throw new Ile(`Fork source is not a direct child of parent ${n}: ${e}`, r);
            if (s !== n) throw new Ile(`Fork source ${e} is not a direct child of parent ${n}`, r);
          }
        }
        async _runSubagent(t, e, n) {
          const i = performance.now(),
            r = e.data.composerId;
          if (this._consumeAbortedLocalRun(r)) return this._terminationReasonByComposerId.set(r, "aborted"), this._cancelSubagentTree(r, {
            markParentTaskBubbleCancelled: !0,
            abortChildLocalRuns: !0
          }), {
            success: !1,
            composerId: r,
            error: "Subagent was aborted by the user",
            terminationReason: "aborted"
          };
          this._terminationReasonByComposerId.delete(r);
          const s = this._beginLocalRunAbort(r),
            [o, a] = this._aiService.registerNewGeneration({
              generationUUID: xi(),
              metadata: {
                type: "composer",
                textDescription: t.prompt,
                isNAL: !0
              }
            }),
            l = () => {
              a.abort();
            };
          s.signal.addEventListener("abort", l), s.signal.aborted && a.abort();
          let c, u;
          t.abortSignal && (c = () => {
            a.abort();
          }, t.abortSignal.addEventListener("abort", c));
          try {
            var d = [];
            try {
              const f = e.data.subagentInfo?.parentComposerId ?? t.parentConversationId,
                g = f ? this._composerDataService.getHandleIfLoaded(f) : void 0,
                _ = g ? this._composerDataService.getComposerData(g)?.modelConfig?.maxMode ?? !1 : !1,
                b = e.data.modelConfig,
                y = g ? this._composerDataService.getComposerData(g)?.modelConfig : void 0,
                S = (() => {
                  const oe = b?.modelName?.trim() ?? "";
                  if (oe.length > 0 && oe !== "default") return oe;
                  const le = b?.selectedModels?.[0]?.modelId?.trim() ?? "";
                  if (le.length > 0 && le !== "default") return le;
                })(),
                k = (t.modelId ?? "").trim(),
                w = (() => {
                  const oe = new Set(),
                    le = ce => {
                      const ae = ce?.trim() ?? "";
                      ae.length > 0 && ae !== "default" && oe.add(ae);
                    };
                  le(y?.modelName);
                  for (const ce of y?.selectedModels ?? []) le(ce.modelId);
                  return [...oe];
                })(),
                T = t.resumeAgentId !== void 0 && k.length > 0 && w.some(oe => k === oe || k.startsWith(`${oe}-`)),
                A = t.resumeAgentId !== void 0 && S !== void 0 && (k.length === 0 || T) ? S : t.modelId,
                M = (typeof this._modelConfigService.fixupModelConfigForCurrentFlag == "function" ? this._modelConfigService.fixupModelConfigForCurrentFlag({
                  modelName: A,
                  maxMode: _
                }) : void 0)?.selectedModels ?? [],
                N = b?.selectedModels ?? [],
                O = M.length > 0 && N.length === M.length && N.every((oe, le) => oe.modelId === M[le]?.modelId),
                U = A9f(O ? N : M, M[0]?.modelId ?? A, k === A ? t.modelParameters : void 0),
                j = U.length > 0 ? {
                  maxMode: _,
                  selectedModels: U.map(oe => ({
                    modelId: oe.modelId,
                    parameters: (oe.parameters ?? []).map(le => ({
                      ...le
                    }))
                  }))
                } : {
                  modelName: A,
                  maxMode: _
                },
                $ = U[0];
              b?.maxMode === _ && ($ !== void 0 ? b?.selectedModels?.[0]?.modelId === $.modelId && yd0(b?.selectedModels?.[0]?.parameters, $.parameters) : b?.modelName === A && (b?.selectedModels?.length ?? 0) === 0) || (typeof this._modelConfigService.setModelConfigForComposer == "function" ? this._modelConfigService.setModelConfigForComposer(e, j) : this._composerDataService.updateComposerDataSetStore(e, oe => {
                oe("modelConfig", {
                  ...(b ?? {}),
                  ...j,
                  ...(U.length > 0 ? {} : {
                    selectedModels: void 0
                  })
                });
              }));
              const W = new Ff({
                  modelName: A,
                  maxMode: _,
                  ...ah0(t.credentials)
                }),
                K = this._composerDataService.getComposerData(e)?.conversationState ?? new mg(),
                G = this._composerDataService.getLoadedConversation(e).length;
              this._composerDataService.updateComposerDataSetStore(e, oe => {
                oe("status", "generating"), oe("chatGenerationUUID", o), oe("latestChatGenerationUUID", o);
              });
              const Y = QPf(t.context ?? Yp(), this._structuredLogService, this._metricsService),
                Q = MBf(d, Oy(Y.withName("subagent.request"))),
                X = QKt(Q.ctx, {
                  requestId: o,
                  composerId: r
                }),
                ee = this._instantiationService.invokeFunction(oe => oe.get(s5));
              u = this._instantiationService.invokeFunction(oe => W_l({
                composerEventService: oe.get(Xb),
                isGlass: !!oe.get(cs).isGlass,
                generationUUID: o,
                workspaceIdentifier: _w(this._workspaceContextService.getWorkspace()),
                origin: "subagent"
              }));
              const te = t.selectedContext === void 0 ? void 0 : await (async () => {
                const [{
                    processClientSubagentVideoAttachments: oe
                  }, {
                    IAgentClientService: le
                  }, {
                    IEverythingProviderService: ce
                  }] = await Promise.all([Promise.resolve().then(() => (mLf(), lLf)), Promise.resolve().then(() => (sVe(), p4f)), Promise.resolve().then(() => (Kae(), Vsf))]),
                  ae = this._workspaceContextService.getWorkspace(),
                  de = ae.folders.map(fe => fe.uri.fsPath),
                  ue = (await SX(ae, this._pathService)).fsPath,
                  pe = [];
                ue.length > 0 && pe.push(MT(ue, "uploads"), MT(ue, "attachments"));
                for (const fe of de) fe.length > 0 && pe.push(MT(fe, "uploads"), MT(fe, "attachments"));
                const me = g ? uLf(this._composerDataService.getLoadedConversation(g)) : [];
                return this._instantiationService.invokeFunction(fe => oe({
                  ctx: X,
                  subagentType: t.subagentType,
                  selectedContext: t.selectedContext,
                  conversationId: t.parentConversationId,
                  privacyMode: fe.get(ts).granularPrivacyModeRawEnum(),
                  experimentService: this._experimentService,
                  fileService: this._fileService,
                  agentClientService: fe.get(le),
                  everythingProviderService: fe.get(ce),
                  notificationService: fe.get($r),
                  structuredLogService: this._structuredLogService,
                  allowedPrefixes: pe,
                  userAttachedVideoPaths: me
                }));
              })();
              u.markSent(), await ee.getAgentStreamResponse(X, {
                modelDetails: W,
                generationUUID: o,
                composerHandle: e,
                abortController: a,
                startTime: i,
                conversationState: K,
                selectedContextOverride: te,
                parentAgentToolCallIdOverride: t.toolCallId
              }), a.signal.throwIfAborted(), e.data.chatGenerationUUID === o && (this._composerDataService.updateComposerDataSetStore(e, oe => {
                oe("status", n?.deferCompletedStatus ? "generating" : "completed"), oe("chatGenerationUUID", void 0), oe("generatingBubbleIds", []);
              }), this._terminationReasonByComposerId.set(r, "completed")), this._aiService.streamingAbortControllers.delete(o);
              const re = this._extractFinalAssistantMessage(e),
                se = this._countToolCallsSince(e, G);
              return u?.finish({
                composerId: r,
                isCompleted: !0,
                isAborted: !1,
                isErrored: !1,
                diffEvents: [],
                startTime: i,
                generationUUID: o
              }), {
                success: !0,
                composerId: r,
                finalMessage: re,
                toolCallCount: se,
                terminationReason: "completed"
              };
            } catch (f) {
              var h = f,
                p = !0;
            } finally {
              DBf(d, h, p);
            }
          } catch (f) {
            const g = e.data.chatGenerationUUID === o;
            g && this._composerDataService.updateComposerDataSetStore(e, b => {
              b("status", "aborted"), b("chatGenerationUUID", void 0), b("generatingBubbleIds", []);
            }), this._aiService.streamingAbortControllers.delete(o);
            const _ = a.signal.aborted && !(f instanceof KEt) ? "aborted" : "error";
            return g && this._terminationReasonByComposerId.set(r, _), u?.finish({
              composerId: r,
              isCompleted: !1,
              isAborted: _ === "aborted",
              isErrored: _ === "error",
              diffEvents: [],
              startTime: i,
              generationUUID: o
            }), _ === "aborted" ? {
              success: !1,
              composerId: r,
              error: "Subagent was aborted by the user",
              terminationReason: _
            } : {
              success: !1,
              composerId: r,
              error: f instanceof Error ? f.message : String(f),
              terminationReason: _
            };
          } finally {
            if (s.signal.removeEventListener("abort", l), this._releaseLocalRunAbort(r, s), this._aiService.removeInprogressAIGeneration(o), t.abortSignal && c && t.abortSignal.removeEventListener("abort", c), t.environment !== bve.CLOUD && n?.clearAgentStoreInheritanceOnFinish !== !1) try {
              await this._instantiationService.invokeFunction(async f => {
                const g = f.get(sr);
                await vLf({
                  commandService: g,
                  experimentService: this._experimentService,
                  childConversationId: r
                });
              });
            } catch {}
          }
        }
        async runWithContinuation(t, e, n) {
          const i = e.data.composerId,
            r = n.maxLoops > 0 ? n.maxLoops : 1 / 0,
            s = {
              ...t,
              runInBackground: !1
            };
          let o;
          this._composerDataService.updateComposerDataSetStore(e, a => {
            a("isContinuationInProgress", !0);
          });
          try {
            let a = await this._runContinuationLoop(s, e, n, r);
            if (n.collectBackgroundChildren && a.success) {
              this._markComposerAsGenerating(e);
              const l = 500;
              for (let c = 0; c < l; c++) {
                if (t.abortSignal.aborted) {
                  a = {
                    success: !1,
                    composerId: i,
                    error: "Aborted while collecting child results",
                    terminationReason: "aborted"
                  };
                  break;
                }
                const u = await this._collectAvailableChildren(i);
                if (u.length === 0) break;
                const d = this._buildChildrenCompletedMessage(u, n.childrenCompletedMessageTemplate);
                if (await this._appendPromptBubbles(e, {
                  prompt: d,
                  toolCallId: t.toolCallId,
                  parentComposerId: t.parentConversationId,
                  ...this._getContinuationSimulatedMessageFields(n)
                }), a = await this._runContinuationLoop({
                  ...s,
                  prompt: d,
                  resumeAgentId: i
                }, e, n, r), !a.success) break;
              }
            }
            return o = a, a;
          } catch (a) {
            return o = {
              success: !1,
              composerId: i,
              error: a instanceof Error ? a.message : String(a),
              terminationReason: t.abortSignal.aborted ? "aborted" : "error"
            }, o;
          } finally {
            if (this._finalizeComposerAfterContinuation(e, o ?? {
              success: !1,
              composerId: i,
              error: "Subagent continuation exited unexpectedly",
              terminationReason: "error"
            }), t.environment !== bve.CLOUD) try {
              await this._instantiationService.invokeFunction(async a => {
                const l = a.get(sr);
                await vLf({
                  commandService: l,
                  experimentService: this._experimentService,
                  childConversationId: i
                });
              });
            } catch {}
          }
        }
        async _runContinuationLoop(t, e, n, i) {
          const r = e.data.composerId;
          let s = 0,
            o,
            a;
          for (let l = 0; l < i; l++) {
            if (l === 0) a = await this._runSubagent(t, e, {
              deferCompletedStatus: !0,
              clearAgentStoreInheritanceOnFinish: !1
            });else {
              if (!(await oh0(t.abortSignal, n.continuationRoundDelayMs))) return {
                success: !1,
                composerId: r,
                error: "Aborted while waiting for next continuation round",
                terminationReason: "aborted"
              };
              const h = this._computeContinuationNudge(n, s, o);
              await this._appendPromptBubbles(e, {
                prompt: h,
                toolCallId: t.toolCallId,
                parentComposerId: t.parentConversationId,
                ...this._getContinuationSimulatedMessageFields(n)
              }), a = await this._runSubagent({
                ...t,
                prompt: h,
                resumeAgentId: r
              }, e, {
                deferCompletedStatus: !0,
                clearAgentStoreInheritanceOnFinish: !1
              });
            }
            if (!a.success) return a;
            const c = a.toolCallCount ?? 0,
              u = a.finalMessage ?? "";
            if (o && u.includes(o)) break;
            if (c > 0) {
              this._markComposerAsGenerating(e), s = 0, o = void 0;
              continue;
            }
            s++, s >= n.idleThreshold ? o = `DONE_${this._randomHex(4)}` : o = void 0, this._markComposerAsGenerating(e);
          }
          return a ?? {
            success: !1,
            composerId: r,
            error: "No iterations ran",
            terminationReason: "error"
          };
        }
        _markComposerAsGenerating(t) {
          this._composerDataService.updateComposerDataSetStore(t, e => {
            e("status", "generating");
          });
        }
        _finalizeComposerAfterContinuation(t, e) {
          if (t.data.chatGenerationUUID !== void 0) return;
          const n = e.terminationReason ?? (e.success ? "completed" : "error");
          this._terminationReasonByComposerId.set(t.data.composerId, n), this._composerDataService.updateComposerDataSetStore(t, i => {
            i("status", n === "completed" ? "completed" : "aborted"), i("chatGenerationUUID", void 0), i("generatingBubbleIds", []), i("isContinuationInProgress", !1);
          });
        }
        _computeContinuationNudge(t, e, n) {
          return e >= t.idleThreshold && n ? t.escapeMessageTemplate.replace("{idle_count}", String(e)).replace("{escape_token}", n) : t.nudgeMessage;
        }
        _getContinuationSimulatedMessageFields(t) {
          const e = t,
            n = {};
          return e.simulatedMsgReason !== void 0 && (n.simulatedMsgReason = e.simulatedMsgReason), e.simulatedMessageMetadata !== void 0 && (n.simulatedMessageMetadata = e.simulatedMessageMetadata), n;
        }
        async _startQueuedResumeRunFromLifecycle(t, e, n) {
          const i = this._lifecycleStore.getState(t);
          if (i.status === "idle") {
            this._dropDeferredSubagentCompletion(t, e);
            return;
          }
          if (i.runId !== e) {
            this._dropDeferredSubagentCompletion(t, e);
            return;
          }
          const r = await this._startQueuedResumeRun(t, e, n);
          if (r.started) {
            this._dropDeferredSubagentCompletion(t, e);
            return;
          }
          const s = this._lifecycleStore.getState(t);
          if (s.status === "idle") {
            this._dropDeferredSubagentCompletion(t, e);
            return;
          }
          if (s.runId !== e) {
            this._dropDeferredSubagentCompletion(t, e);
            return;
          }
          const o = this._takeDeferredSubagentCompletion(t, e),
            a = r.error ? {
              success: !1,
              composerId: t,
              error: r.error,
              terminationReason: "error"
            } : o;
          a && (await this._enqueueSubagentCompletion(a)), this._lifecycleStore.finishRun(t, e), this._releaseLifecycleIfIdle(t);
        }
        async _startQueuedResumeRun(t, e, n) {
          const i = this._composerDataService.getHandleIfLoaded(t) ?? (await this._composerDataService.getComposerHandleById(t));
          if (!i) {
            const r = `Subagent composer not found for queued resume: ${t}`;
            return this._notifyQueuedResumeFailure(n, r), {
              started: !1,
              error: r
            };
          }
          try {
            const r = this._resolveTaskDescriptionTitle({
                resumeAgentId: t,
                toolCallId: n.runToolCallId,
                parentConversationId: n.parentConversationId
              }),
              s = RBf(i.data.subagentInfo, n.runToolCallId);
            (r || s) && this._composerDataService.updateComposerDataSetStore(i, u => {
              r && u("name", r), s && u("subagentInfo", s);
            }), await this._appendPromptBubbles(i, {
              prompt: n.prompt,
              toolCallId: n.runToolCallId,
              parentComposerId: n.parentConversationId
            });
            const o = this._lifecycleStore.getState(t);
            if (o.status === "idle") return {
              started: !1
            };
            if (o.runId !== e) return {
              started: !1
            };
            const a = new AbortController(),
              l = {
                abortSignal: a.signal,
                toolCallId: n.runToolCallId,
                parentConversationId: n.parentConversationId,
                subagentType: n.subagentType,
                modelId: n.modelId,
                credentials: n.credentials,
                prompt: n.prompt,
                readonly: n.readonly,
                resumeAgentId: t,
                runInBackground: !0,
                continuationConfig: n.continuationConfig,
                selectedContext: n.selectedContext
              },
              c = (n.continuationConfig ? this.runWithContinuation(l, i, n.continuationConfig) : this.runSubagentWithHandle(l, i)).catch(u => {
                const d = u instanceof Error ? u.message : String(u);
                return {
                  success: !1,
                  composerId: t,
                  error: d,
                  terminationReason: "error"
                };
              });
            return this.registerBackgroundPromise({
              composerId: t,
              promise: c,
              abortController: a
            }), c.then(u => {
              u.success || this._notifyQueuedResumeFailure(n, u.error ?? "Unknown subagent error");
            }), {
              started: !0
            };
          } catch (r) {
            const s = r instanceof Error ? r.message : String(r);
            return this._notifyQueuedResumeFailure(n, s), {
              started: !1,
              error: s
            };
          }
        }
        _syncBackgroundWorkRegistration(t, e = mtf()) {
          if (e.status === "running" || e.status === "runningWithQueuedResume") {
            const n = this._composerDataService.getHandleIfLoaded(t),
              i = n?.data.subagentInfo?.parentComposerId ?? t,
              r = this._resolveBackgroundSubagentTitle(n) ?? "Background subagent",
              s = this._backgroundWorkService.backgroundWorkItems.value.find(o => o.kind === "subagent" && o.id === t)?.startTimeMs;
            this._backgroundWorkService.upsertSubagentWork({
              id: t,
              kind: "subagent",
              composerId: i,
              title: r,
              startTimeMs: s ?? Date.now(),
              subagentComposerId: t
            });
            return;
          }
          this._backgroundWorkService.clearSubagentWork(t);
        }
        _resolveBackgroundSubagentTitle(t) {
          const e = t?.data.subagentInfo?.toolCallId,
            n = t?.data.subagentInfo?.parentComposerId,
            i = this._resolveBackgroundSubagentTitleFromToolCallId(e, n);
          if (i) return i;
          const r = Ele(t?.data.name);
          if (r && r !== t?.data.composerId) return r;
        }
        _resolveBackgroundSubagentTitleFromToolCallId(t, e) {
          if (t) {
            const n = this._scanLoadedComposersForParentBubbleByToolCallId(t, e),
              r = n?.toolFormer.getBubbleData(n.bubbleId)?.params,
              s = this._extractTaskTitleFromParams(r);
            if (s) return s;
            const o = typeof r?.prompt == "string" ? r.prompt.trim() : typeof r?.value?.prompt == "string" ? r.value.prompt.trim() : void 0;
            if (o && o.length > 0) return C0(o)[0];
          }
        }
        _releaseLifecycleIfIdle(t) {
          this._backgroundPromises.has(t) || this._lifecycleStore.getState(t).status !== "idle" || this._lifecycleStore.release(t);
        }
        _abortComposerRun(t) {
          let e = !1;
          const n = this._backgroundAbortControllers.get(t);
          n && (n.abortController.abort(), this._backgroundAbortControllers.delete(t), e = !0);
          const i = this._composerDataService.getHandleIfLoaded(t);
          if (!i) return e;
          const r = this._composerDataService.getComposerData(i);
          if (!r?.chatGenerationUUID) return e;
          const s = this._aiService.streamingAbortControllers.get(r.chatGenerationUUID);
          return s && (s.abort(), this._aiService.streamingAbortControllers.delete(r.chatGenerationUUID), e = !0), e;
        }
        async _pauseCloudSubagent(t) {
          try {
            await E9f(this._aiService.backgroundComposerSyncClient, t);
          } catch (e) {
            this._structuredLogService.warn("background_composer", "SubagentComposerService: failed to pause cloud subagent", {
              composerId: t,
              error: e instanceof Error ? e.message : String(e)
            });
          }
        }
        _notifyQueuedResumeFailure(t, e) {
          for (const n of t.toolCallIds) this.notifyBackgroundFailure({
            toolCallId: n,
            error: e,
            parentComposerId: t.parentConversationId
          });
        }
        async _findChildEntries(t) {
          const e = [];
          for (const [n, i] of this._backgroundPromises) {
            const r = this._composerDataService.getHandleIfLoaded(n) ?? (await this._composerDataService.getComposerHandleById(n));
            r && r.data.subagentInfo?.parentComposerId === t && e.push({
              childId: n,
              entry: i
            });
          }
          return e;
        }
        async _collectAvailableChildren(t) {
          const e = [],
            n = await this._findChildEntries(t);
          if (n.length === 0) return e;
          let i = n.filter(s => s.entry.settled);
          const r = n.filter(s => !s.entry.settled);
          i.length === 0 && r.length > 0 && (await Promise.race(r.map(s => s.entry.promise.catch(() => {}))), i = n.filter(s => s.entry.settled));
          for (const s of i) {
            const o = s.entry.result ?? (await s.entry.promise);
            this._backgroundPromises.get(s.childId) === s.entry && this._backgroundPromises.delete(s.childId), e.push({
              agentId: o.composerId ?? s.childId,
              success: o.success,
              finalMessage: o.success ? o.finalMessage ?? "" : o.error ?? "Unknown error"
            });
          }
          return e;
        }
        _buildChildrenCompletedMessage(t, e) {
          const n = t.map(i => {
            const r = i.success ? "SUCCESS" : "FAILED";
            return `## Agent ${i.agentId} -- ${r}

${i.finalMessage}`;
          }).join(`

---

`);
          return e.replace("{summaries}", n);
        }
        _randomHex(t) {
          const e = new Uint8Array(t);
          return crypto.getRandomValues(e), Array.from(e, n => n.toString(16).padStart(2, "0")).join("");
        }
        async _resolveAndEnsureTranscriptFile(t) {
          try {
            const e = this._workspaceContextService.getWorkspace(),
              n = await Dze(e, this._pathService),
              r = (await this._composerDataService.getComposerHandleById(t))?.data.subagentInfo?.parentComposerId,
              s = r ? TIf({
                transcriptsDir: n,
                parentConversationId: r,
                conversationId: t
              }) : CIf(n, t);
            try {
              const o = st.joinPath(s, "..");
              await this._fileService.createFolder(o);
            } catch {}
            try {
              (await this._fileService.exists(s)) || (await this._fileService.writeFile(s, Ar.fromString("")));
            } catch {}
            return s.fsPath;
          } catch {
            return;
          }
        }
        _countToolCallsSince(t, e) {
          const n = this._composerDataService.getLoadedConversation(t);
          let i = 0;
          for (let r = e; r < n.length; r++) n[r].toolFormerData?.tool && i++;
          return i;
        }
        _extractFinalAssistantMessage(t) {
          const e = this._composerDataService.getLoadedConversation(t);
          return qhs(e);
        }
        resolveTaskDescriptionTitle(t) {
          return this._resolveTaskDescriptionTitle({
            toolCallId: t.toolCallId,
            parentConversationId: t.parentComposerId
          });
        }
        async resolveTaskLaunchMetadata(t) {
          let e = this._scanLoadedComposersForParentBubbleByToolCallId(t.toolCallId, t.parentComposerId);
          if (!e) {
            if (!(await this._composerDataService.getComposerHandleById(t.parentComposerId))) return {};
            e = this._scanLoadedComposersForParentBubbleByToolCallId(t.toolCallId, t.parentComposerId);
          }
          if (!e) return {};
          const n = await e.toolFormer.getHydratedBubbleByToolCallId(t.toolCallId);
          return this._extractTaskLaunchMetadataFromParams(n?.bubbleData.params);
        }
        _extractTaskLaunchMetadataFromParams(t) {
          let e = t;
          if (typeof e == "object" && e !== null && "value" in e && (e = e.value), typeof e != "object" || e === null) return {};
          const n = "model" in e && typeof e.model == "string" ? e.model.trim() : "",
            i = "name" in e && typeof e.name == "string" ? e.name.trim() : "",
            r = "subagentType" in e && typeof e.subagentType == "string" ? e.subagentType.trim() : "",
            s = i || (r !== "unspecified" && r !== "custom" && r !== "unknown" ? r : "");
          return {
            ...(n ? {
              modelId: n
            } : {}),
            ...(s ? {
              subagentTypeName: s
            } : {})
          };
        }
        _resolveTaskDescriptionTitle(t) {
          const e = this._scanLoadedComposersForParentBubbleByToolCallId(t.toolCallId, t.parentConversationId),
            n = e?.toolFormer.getBubbleData(e.bubbleId);
          return this._extractTaskTitleFromParams(n?.params);
        }
        _extractTaskTitleFromParams(t) {
          const e = t,
            n = typeof e?.description == "string" ? e.description.trim() : typeof e?.value?.description == "string" ? e.value.description.trim() : void 0;
          if (!(!n || n.length === 0)) return n;
        }
        _triggerRenameComposer(t) {
          this._instantiationService.invokeFunction(n => n.get(L0)).renameComposerIfNeeded(t).catch(n => {
            console.error("[subagentComposerService] Error renaming subagent composer:", n);
          });
        }
        linkParentToSubagent(t, e, n) {
          this._linkParentToSubagent(t, e, n);
        }
        async linkParentToSubagentWhenReady(t) {
          const e = Ele(t.toolCallId),
            n = Ele(t.subagentComposerId),
            i = Ele(t.parentComposerId);
          if (!e || !n || !i || t.timeoutMs <= 0) return !1;
          let r = !1;
          const s = async () => {
            const u = this._composerDataService.getHandleIfLoaded(i) ?? (await this._composerDataService.getComposerHandleById(i));
            if (r) return !1;
            u && this._composerDataService.loadComposerCapabilities?.(u);
            const d = this._scanLoadedComposersForParentBubbleByToolCallId(e, i);
            if (!d) return !1;
            const h = await d.toolFormer.getHydratedBubbleByToolCallId(e);
            return h?.bubbleData.tool !== St.TASK_V2 || h.bubbleData.toolCallId !== e || r ? !1 : this._linkParentToSubagentVerified(e, n, i);
          };
          let o;
          const a = new Promise(u => {
              o = u;
            }),
            l = this._pendingApprovalRegistry.onBubbleCreated(u => {
              u.composerId === i && u.toolCallId === e && o?.();
            }),
            c = async () => (await s()) ? !0 : (this._pendingApprovalRegistry.hasCreatedBubble({
              composerId: i,
              toolCallId: e
            }) || (await a), s());
          try {
            return (await Xd(c().catch(() => !1), t.timeoutMs, () => {
              r = !0;
            })) === !0;
          } finally {
            l.dispose();
          }
        }
        async findSubagentForToolCall(t, e) {
          const n = e?.trim();
          let i = this._scanLoadedComposersForParentBubbleByToolCallId(t, n);
          !i && n && (await this._composerDataService.getComposerHandleById(n)) && (i = this._scanLoadedComposersForParentBubbleByToolCallId(t, n));
          const r = i ? (await i.toolFormer.getHydratedBubbleByToolCallId(t))?.bubbleData : void 0,
            s = [],
            o = r?.additionalData?.subagentComposerId,
            a = [];
          for (const l of this._composerDataService.getLoadedComposers()) {
            const c = this._composerDataService.getHandleIfLoaded(l);
            c?.data.subagentInfo?.toolCallId === t && (n && c.data.subagentInfo?.parentComposerId !== n || a.push(l));
          }
          if (n && a.length > 0) s.push(...a);else {
            o && s.push(o);
            for (const l of a) l !== o && s.push(l);
          }
          for (const l of s) if (await this._composerDataService.getComposerHandleById(l)) return l;
        }