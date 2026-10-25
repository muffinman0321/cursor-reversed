_cancelSubagentTree(e, t) {
          t.abortLocalRuns && !Im(e) && this._abortLocalRun(e);
          const n = this._backgroundPromises.get(e);
          t.markParentTaskBubbleCancelled && n && n.disposition !== "suppress" && (n.disposition = "cancel"), this._lifecycleStore.abort(e), this._lifecycleStore.clearQueuedResume(e), this._releaseLifecycleIfIdle(e);
          const i = this._abortComposerRun(e);
          Im(e) && e !== t.externallyPausedCloudAgentId && !i && this._pauseCloudSubagent(e);
          const r = this._composerDataService.getHandleIfLoaded(e);
          if (t.markParentTaskBubbleCancelled && this._markSubagentParentTaskBubbleCancelled(e, r), !r) return;
          const s = this._composerDataService.getComposerData(r);
          if (!s) return;
          const o = [...(s.subagentComposerIds ?? [])];
          this._composerDataService.rejectAllPendingUserDecisions(r), s.hasBlockingPendingActions && this._composerDataService.updateComposerDataSetStore(r, a => {
            a("hasBlockingPendingActions", !1);
          });
          for (const a of o) this._cancelSubagentTree(a, {
            markParentTaskBubbleCancelled: t.markParentTaskBubbleCancelled,
            abortLocalRuns: t.abortLocalRuns === !0 || t.abortChildLocalRuns === !0,
            externallyPausedCloudAgentId: t.externallyPausedCloudAgentId
          }), this._lifecycleStore.clearQueuedResume(a), this._releaseLifecycleIfIdle(a);
        }
        interruptSubagentTree(e) {
          this._markBackgroundCompletionsSuppressedForTree(e), this._cancelSubagentTree(e, {
            markParentTaskBubbleCancelled: !1
          }), this._detachChatGenerationForInterruptedTree(e);
        }
        _detachChatGenerationForInterruptedTree(e) {
          const t = this._composerDataService.getHandleIfLoaded(e);
          t?.data.chatGenerationUUID !== void 0 && this._composerDataService.updateComposerDataSetStore(t, i => {
            i("chatGenerationUUID", void 0);
          });
          const n = t ? this._composerDataService.getComposerData(t) : void 0;
          for (const i of n?.subagentComposerIds ?? []) this._detachChatGenerationForInterruptedTree(i);
        }
        async _appendPromptBubbles(e, t) {
          const n = zn(),
            i = zn(),
            r = xZ(t.simulatedMsgReason, t.simulatedMessageMetadata);
          await this._composerDataService.appendComposerBubbles(e, [{
            ...Ef(),
            bubbleId: n,
            type: kr.HUMAN,
            text: t.prompt,
            richText: t.prompt,
            createdAt: new Date().toISOString(),
            ...(t.toolCallId ? {
              subagentSpawnTaskToolCallId: t.toolCallId
            } : {}),
            ...(r ?? {})
          }, {
            ...Ef(),
            bubbleId: i,
            type: kr.AI,
            text: "",
            richText: "",
            createdAt: new Date().toISOString()
          }]), this._linkParentToSubagent(t.toolCallId, e.data.composerId, t.parentComposerId);
        }
        async _prependRequiredGlobalCommandPrompt(e) {
          if (e.subagentType !== "best-of-n-runner" || e.prompt.includes("--- Cursor Command: worktree ---")) return e.prompt;
          const n = (await this._globalCommandsService.getGlobalCommands()).find(r => r.name === "worktree");
          return n?.content ? `${`<cursor_commands>
--- Cursor Command: worktree ---
${n.content}
--- End Command ---
</cursor_commands>`}

${e.prompt}` : e.prompt;
        }
        _deriveLineageFromParent(e) {
          if (!e) return {};
          const t = this._composerDataService.getComposerData(e),
            n = t?.chatGenerationUUID ?? t?.latestChatGenerationUUID;
          if (!n) return {};
          const i = t?.subagentInfo?.rootParentRequestId ?? t?.subagentInfo?.parentRequestId ?? n;
          return {
            parentRequestId: n,
            rootParentRequestId: i
          };
        }
        _assertCanForkDirectChild(e) {
          const {
              forkAgentId: t,
              parentComposerId: n,
              forkSourceHandle: i,
              newComposerId: r
            } = e,
            s = i.data.subagentInfo?.parentComposerId?.trim();
          if (!n) throw new XZ(`Fork requires parentConversationId (forkAgentId: ${t})`, r);
          if (n !== t) {
            if (!s) throw new XZ(`Fork source is not a direct child of parent ${n}: ${t}`, r);
            if (s !== n) throw new XZ(`Fork source ${t} is not a direct child of parent ${n}`, r);
          }
        }
        async _runSubagent(e, t, n) {
          const i = performance.now(),
            r = t.data.composerId;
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
              generationUUID: zn(),
              metadata: {
                type: "composer",
                textDescription: e.prompt,
                isNAL: !0
              }
            }),
            c = () => {
              a.abort();
            };
          s.signal.addEventListener("abort", c), s.signal.aborted && a.abort();
          let l, u;
          e.abortSignal && (l = () => {
            a.abort();
          }, e.abortSignal.addEventListener("abort", l));
          try {
            var h = [];
            try {
              const f = t.data.subagentInfo?.parentComposerId ?? e.parentConversationId,
                v = f ? this._composerDataService.getHandleIfLoaded(f) : void 0,
                b = v ? this._composerDataService.getComposerData(v)?.modelConfig?.maxMode ?? !1 : !1,
                y = t.data.modelConfig,
                w = v ? this._composerDataService.getComposerData(v)?.modelConfig : void 0,
                E = (() => {
                  const de = y?.modelName?.trim() ?? "";
                  if (de.length > 0 && de !== "default") return de;
                  const pe = y?.selectedModels?.[0]?.modelId?.trim() ?? "";
                  if (pe.length > 0 && pe !== "default") return pe;
                })(),
                x = (e.modelId ?? "").trim(),
                A = (() => {
                  const de = new Set(),
                    pe = fe => {
                      const me = fe?.trim() ?? "";
                      me.length > 0 && me !== "default" && de.add(me);
                    };
                  pe(w?.modelName);
                  for (const fe of w?.selectedModels ?? []) pe(fe.modelId);
                  return [...de];
                })(),
                M = e.resumeAgentId !== void 0 && x.length > 0 && A.some(de => x === de || x.startsWith(`${de}-`)),
                L = e.resumeAgentId !== void 0 && E !== void 0 && (x.length === 0 || M) ? E : e.modelId,
                F = (typeof this._modelConfigService.fixupModelConfigForCurrentFlag == "function" ? this._modelConfigService.fixupModelConfigForCurrentFlag({
                  modelName: L,
                  maxMode: b
                }) : void 0)?.selectedModels ?? [],
                H = y?.selectedModels ?? [],
                B = F.length > 0 && H.length === F.length && H.every((de, pe) => de.modelId === F[pe]?.modelId),
                G = JHh(B ? H : F, F[0]?.modelId ?? L, x === L ? e.modelParameters : void 0),
                j = G.length > 0 ? {
                  maxMode: b,
                  selectedModels: G.map(de => ({
                    modelId: de.modelId,
                    parameters: (de.parameters ?? []).map(pe => ({
                      ...pe
                    }))
                  }))
                } : {
                  modelName: L,
                  maxMode: b
                },
                q = G[0];
              y?.maxMode === b && (q !== void 0 ? y?.selectedModels?.[0]?.modelId === q.modelId && gB_(y?.selectedModels?.[0]?.parameters, q.parameters) : y?.modelName === L && (y?.selectedModels?.length ?? 0) === 0) || (typeof this._modelConfigService.setModelConfigForComposer == "function" ? this._modelConfigService.setModelConfigForComposer(t, j) : this._composerDataService.updateComposerDataSetStore(t, de => {
                de("modelConfig", {
                  ...(y ?? {}),
                  ...j,
                  ...(G.length > 0 ? {} : {
                    selectedModels: void 0
                  })
                });
              }));
              const Y = new Cf({
                  modelName: L,
                  maxMode: b,
                  ...i5_(e.credentials)
                }),
                X = this._composerDataService.getComposerData(t)?.conversationState ?? new ig(),
                K = this._composerDataService.getLoadedConversation(t).length;
              this._composerDataService.updateComposerDataSetStore(t, de => {
                de("status", "generating"), de("chatGenerationUUID", o), de("latestChatGenerationUUID", o);
              });
              const Q = l3h(e.context ?? Vh(), this._structuredLogService, this._metricsService),
                te = rGh(h, qv(Q.withName("subagent.request"))),
                ee = sTt(te.ctx, {
                  requestId: o,
                  composerId: r
                }),
                ne = this._instantiationService.invokeFunction(de => de.get(S4));
              u = this._instantiationService.invokeFunction(de => MPo({
                composerEventService: de.get(Qy),
                isGlass: !!de.get(nr).isGlass,
                generationUUID: o,
                workspaceIdentifier: fS(this._workspaceContextService.getWorkspace()),
                origin: "subagent"
              }));
              const oe = e.selectedContext === void 0 ? void 0 : await (async () => {
                const [{
                    processClientSubagentVideoAttachments: de
                  }, {
                    IAgentClientService: pe
                  }, {
                    IEverythingProviderService: fe
                  }] = await Promise.all([Promise.resolve().then(() => (H6h(), N6h)), Promise.resolve().then(() => (srt(), F$h)), Promise.resolve().then(() => (yZ(), tph))]),
                  me = this._workspaceContextService.getWorkspace(),
                  Ce = me.folders.map(Ne => Ne.uri.fsPath),
                  ye = (await mH(me, this._pathService)).fsPath,
                  ke = [];
                ye.length > 0 && ke.push(Lw(ye, "uploads"), Lw(ye, "attachments"));
                for (const Ne of Ce) Ne.length > 0 && ke.push(Lw(Ne, "uploads"), Lw(Ne, "attachments"));
                const Re = v ? F6h(this._composerDataService.getLoadedConversation(v)) : [];
                return this._instantiationService.invokeFunction(Ne => de({
                  ctx: ee,
                  subagentType: e.subagentType,
                  selectedContext: e.selectedContext,
                  conversationId: e.parentConversationId,
                  privacyMode: Ne.get(Xs).granularPrivacyModeRawEnum(),
                  experimentService: this._experimentService,
                  fileService: this._fileService,
                  agentClientService: Ne.get(pe),
                  everythingProviderService: Ne.get(fe),
                  notificationService: Ne.get(pi),
                  structuredLogService: this._structuredLogService,
                  allowedPrefixes: ke,
                  userAttachedVideoPaths: Re
                }));
              })();
              u.markSent(), await ne.getAgentStreamResponse(ee, {
                modelDetails: Y,
                generationUUID: o,
                composerHandle: t,
                abortController: a,
                startTime: i,
                conversationState: X,
                selectedContextOverride: oe,
                parentAgentToolCallIdOverride: e.toolCallId
              }), a.signal.throwIfAborted(), t.data.chatGenerationUUID === o && (this._composerDataService.updateComposerDataSetStore(t, de => {
                de("status", n?.deferCompletedStatus ? "generating" : "completed"), de("chatGenerationUUID", void 0), de("generatingBubbleIds", []);
              }), this._terminationReasonByComposerId.set(r, "completed")), this._aiService.streamingAbortControllers.delete(o);
              const le = this._extractFinalAssistantMessage(t),
                ue = this._countToolCallsSince(t, K);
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
                finalMessage: le,
                toolCallCount: ue,
                terminationReason: "completed"
              };
            } catch (f) {
              var p = f,
                g = !0;
            } finally {
              sGh(h, p, g);
            }
          } catch (f) {
            const v = t.data.chatGenerationUUID === o;
            v && this._composerDataService.updateComposerDataSetStore(t, y => {
              y("status", "aborted"), y("chatGenerationUUID", void 0), y("generatingBubbleIds", []);
            }), this._aiService.streamingAbortControllers.delete(o);
            const b = a.signal.aborted && !(f instanceof Uit) ? "aborted" : "error";
            return v && this._terminationReasonByComposerId.set(r, b), u?.finish({
              composerId: r,
              isCompleted: !1,
              isAborted: b === "aborted",
              isErrored: b === "error",
              diffEvents: [],
              startTime: i,
              generationUUID: o
            }), b === "aborted" ? {
              success: !1,
              composerId: r,
              error: "Subagent was aborted by the user",
              terminationReason: b
            } : {
              success: !1,
              composerId: r,
              error: f instanceof Error ? f.message : String(f),
              terminationReason: b
            };
          } finally {
            if (s.signal.removeEventListener("abort", c), this._releaseLocalRunAbort(r, s), this._aiService.removeInprogressAIGeneration(o), e.abortSignal && l && e.abortSignal.removeEventListener("abort", l), e.environment !== coe.CLOUD && n?.clearAgentStoreInheritanceOnFinish !== !1) try {
              await this._instantiationService.invokeFunction(async f => {
                const v = f.get(Wn);
                await j6h({
                  commandService: v,
                  experimentService: this._experimentService,
                  childConversationId: r
                });
              });
            } catch {}
          }
        }
        async runWithContinuation(e, t, n) {
          const i = t.data.composerId,
            r = n.maxLoops > 0 ? n.maxLoops : 1 / 0,
            s = {
              ...e,
              runInBackground: !1
            };
          let o;
          this._composerDataService.updateComposerDataSetStore(t, a => {
            a("isContinuationInProgress", !0);
          });
          try {
            let a = await this._runContinuationLoop(s, t, n, r);
            if (n.collectBackgroundChildren && a.success) {
              this._markComposerAsGenerating(t);
              const c = 500;
              for (let l = 0; l < c; l++) {
                if (e.abortSignal.aborted) {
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
                const h = this._buildChildrenCompletedMessage(u, n.childrenCompletedMessageTemplate);
                if (await this._appendPromptBubbles(t, {
                  prompt: h,
                  toolCallId: e.toolCallId,
                  parentComposerId: e.parentConversationId,
                  ...this._getContinuationSimulatedMessageFields(n)
                }), a = await this._runContinuationLoop({
                  ...s,
                  prompt: h,
                  resumeAgentId: i
                }, t, n, r), !a.success) break;
              }
            }
            return o = a, a;
          } catch (a) {
            return o = {
              success: !1,
              composerId: i,
              error: a instanceof Error ? a.message : String(a),
              terminationReason: e.abortSignal.aborted ? "aborted" : "error"
            }, o;
          } finally {
            if (this._finalizeComposerAfterContinuation(t, o ?? {
              success: !1,
              composerId: i,
              error: "Subagent continuation exited unexpectedly",
              terminationReason: "error"
            }), e.environment !== coe.CLOUD) try {
              await this._instantiationService.invokeFunction(async a => {
                const c = a.get(Wn);
                await j6h({
                  commandService: c,
                  experimentService: this._experimentService,
                  childConversationId: i
                });
              });
            } catch {}
          }
        }
        async _runContinuationLoop(e, t, n, i) {
          const r = t.data.composerId;
          let s = 0,
            o,
            a;
          for (let c = 0; c < i; c++) {
            if (c === 0) a = await this._runSubagent(e, t, {
              deferCompletedStatus: !0,
              clearAgentStoreInheritanceOnFinish: !1
            });else {
              if (!(await n5_(e.abortSignal, n.continuationRoundDelayMs))) return {
                success: !1,
                composerId: r,
                error: "Aborted while waiting for next continuation round",
                terminationReason: "aborted"
              };
              const p = this._computeContinuationNudge(n, s, o);
              await this._appendPromptBubbles(t, {
                prompt: p,
                toolCallId: e.toolCallId,
                parentComposerId: e.parentConversationId,
                ...this._getContinuationSimulatedMessageFields(n)
              }), a = await this._runSubagent({
                ...e,
                prompt: p,
                resumeAgentId: r
              }, t, {
                deferCompletedStatus: !0,
                clearAgentStoreInheritanceOnFinish: !1
              });
            }
            if (!a.success) return a;
            const l = a.toolCallCount ?? 0,
              u = a.finalMessage ?? "";
            if (o && u.includes(o)) break;
            if (l > 0) {
              this._markComposerAsGenerating(t), s = 0, o = void 0;
              continue;
            }
            s++, s >= n.idleThreshold ? o = `DONE_${this._randomHex(4)}` : o = void 0, this._markComposerAsGenerating(t);
          }
          return a ?? {
            success: !1,
            composerId: r,
            error: "No iterations ran",
            terminationReason: "error"
          };
        }
        _markComposerAsGenerating(e) {
          this._composerDataService.updateComposerDataSetStore(e, t => {
            t("status", "generating");
          });
        }
        _finalizeComposerAfterContinuation(e, t) {
          if (e.data.chatGenerationUUID !== void 0) return;
          const n = t.terminationReason ?? (t.success ? "completed" : "error");
          this._terminationReasonByComposerId.set(e.data.composerId, n), this._composerDataService.updateComposerDataSetStore(e, i => {
            i("status", n === "completed" ? "completed" : "aborted"), i("chatGenerationUUID", void 0), i("generatingBubbleIds", []), i("isContinuationInProgress", !1);
          });
        }
        _computeContinuationNudge(e, t, n) {
          return t >= e.idleThreshold && n ? e.escapeMessageTemplate.replace("{idle_count}", String(t)).replace("{escape_token}", n) : e.nudgeMessage;
        }
        _getContinuationSimulatedMessageFields(e) {
          const t = e,
            n = {};
          return t.simulatedMsgReason !== void 0 && (n.simulatedMsgReason = t.simulatedMsgReason), t.simulatedMessageMetadata !== void 0 && (n.simulatedMessageMetadata = t.simulatedMessageMetadata), n;
        }
        async _startQueuedResumeRunFromLifecycle(e, t, n) {
          const i = this._lifecycleStore.getState(e);
          if (i.status === "idle") {
            this._dropDeferredSubagentCompletion(e, t);
            return;
          }
          if (i.runId !== t) {
            this._dropDeferredSubagentCompletion(e, t);
            return;
          }
          const r = await this._startQueuedResumeRun(e, t, n);
          if (r.started) {
            this._dropDeferredSubagentCompletion(e, t);
            return;
          }
          const s = this._lifecycleStore.getState(e);
          if (s.status === "idle") {
            this._dropDeferredSubagentCompletion(e, t);
            return;
          }
          if (s.runId !== t) {
            this._dropDeferredSubagentCompletion(e, t);
            return;
          }
          const o = this._takeDeferredSubagentCompletion(e, t),
            a = r.error ? {
              success: !1,
              composerId: e,
              error: r.error,
              terminationReason: "error"
            } : o;
          a && (await this._enqueueSubagentCompletion(a)), this._lifecycleStore.finishRun(e, t), this._releaseLifecycleIfIdle(e);
        }
        async _startQueuedResumeRun(e, t, n) {
          const i = this._composerDataService.getHandleIfLoaded(e) ?? (await this._composerDataService.getComposerHandleById(e));
          if (!i) {
            const r = `Subagent composer not found for queued resume: ${e}`;
            return this._notifyQueuedResumeFailure(n, r), {
              started: !1,
              error: r
            };
          }
          try {
            const r = this._resolveTaskDescriptionTitle({
                resumeAgentId: e,
                toolCallId: n.runToolCallId,
                parentConversationId: n.parentConversationId
              }),
              s = nGh(i.data.subagentInfo, n.runToolCallId);
            (r || s) && this._composerDataService.updateComposerDataSetStore(i, u => {
              r && u("name", r), s && u("subagentInfo", s);
            }), await this._appendPromptBubbles(i, {
              prompt: n.prompt,
              toolCallId: n.runToolCallId,
              parentComposerId: n.parentConversationId
            });
            const o = this._lifecycleStore.getState(e);
            if (o.status === "idle") return {
              started: !1
            };
            if (o.runId !== t) return {
              started: !1
            };
            const a = new AbortController(),
              c = {
                abortSignal: a.signal,
                toolCallId: n.runToolCallId,
                parentConversationId: n.parentConversationId,
                subagentType: n.subagentType,
                modelId: n.modelId,
                credentials: n.credentials,
                prompt: n.prompt,
                readonly: n.readonly,
                resumeAgentId: e,
                runInBackground: !0,
                continuationConfig: n.continuationConfig,
                selectedContext: n.selectedContext
              },
              l = (n.continuationConfig ? this.runWithContinuation(c, i, n.continuationConfig) : this.runSubagentWithHandle(c, i)).catch(u => {
                const h = u instanceof Error ? u.message : String(u);
                return {
                  success: !1,
                  composerId: e,
                  error: h,
                  terminationReason: "error"
                };
              });
            return this.registerBackgroundPromise({
              composerId: e,
              promise: l,
              abortController: a
            }), l.then(u => {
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
        _syncBackgroundWorkRegistration(e, t = gch()) {
          if (t.status === "running" || t.status === "runningWithQueuedResume") {
            const n = this._composerDataService.getHandleIfLoaded(e),
              i = n?.data.subagentInfo?.parentComposerId ?? e,
              r = this._resolveBackgroundSubagentTitle(n) ?? "Background subagent",
              s = this._backgroundWorkService.backgroundWorkItems.value.find(o => o.kind === "subagent" && o.id === e)?.startTimeMs;
            this._backgroundWorkService.upsertSubagentWork({
              id: e,
              kind: "subagent",
              composerId: i,
              title: r,
              startTimeMs: s ?? Date.now(),
              subagentComposerId: e
            });
            return;
          }
          this._backgroundWorkService.clearSubagentWork(e);
        }
        _resolveBackgroundSubagentTitle(e) {
          const t = e?.data.subagentInfo?.toolCallId,
            n = e?.data.subagentInfo?.parentComposerId,
            i = this._resolveBackgroundSubagentTitleFromToolCallId(t, n);
          if (i) return i;
          const r = YZ(e?.data.name);
          if (r && r !== e?.data.composerId) return r;
        }
        _resolveBackgroundSubagentTitleFromToolCallId(e, t) {
          if (e) {
            const n = this._scanLoadedComposersForParentBubbleByToolCallId(e, t),
              r = n?.toolFormer.getBubbleData(n.bubbleId)?.params,
              s = this._extractTaskTitleFromParams(r);
            if (s) return s;
            const o = typeof r?.prompt == "string" ? r.prompt.trim() : typeof r?.value?.prompt == "string" ? r.value.prompt.trim() : void 0;
            if (o && o.length > 0) return ry(o)[0];
          }
        }
        _releaseLifecycleIfIdle(e) {
          this._backgroundPromises.has(e) || this._lifecycleStore.getState(e).status !== "idle" || this._lifecycleStore.release(e);
        }
        _abortComposerRun(e) {
          let t = !1;
          const n = this._backgroundAbortControllers.get(e);
          n && (n.abortController.abort(), this._backgroundAbortControllers.delete(e), t = !0);
          const i = this._composerDataService.getHandleIfLoaded(e);
          if (!i) return t;
          const r = this._composerDataService.getComposerData(i);
          if (!r?.chatGenerationUUID) return t;
          const s = this._aiService.streamingAbortControllers.get(r.chatGenerationUUID);
          return s && (s.abort(), this._aiService.streamingAbortControllers.delete(r.chatGenerationUUID), t = !0), t;
        }
        async _pauseCloudSubagent(e) {
          try {
            await XHh(this._aiService.backgroundComposerSyncClient, e);
          } catch (t) {
            this._structuredLogService.warn("background_composer", "SubagentComposerService: failed to pause cloud subagent", {
              composerId: e,
              error: t instanceof Error ? t.message : String(t)
            });
          }
        }
        _notifyQueuedResumeFailure(e, t) {
          for (const n of e.toolCallIds) this.notifyBackgroundFailure({
            toolCallId: n,
            error: t,
            parentComposerId: e.parentConversationId
          });
        }
        async _findChildEntries(e) {
          const t = [];
          for (const [n, i] of this._backgroundPromises) {
            const r = this._composerDataService.getHandleIfLoaded(n) ?? (await this._composerDataService.getComposerHandleById(n));
            r && r.data.subagentInfo?.parentComposerId === e && t.push({
              childId: n,
              entry: i
            });
          }
          return t;
        }
        async _collectAvailableChildren(e) {
          const t = [],
            n = await this._findChildEntries(e);
          if (n.length === 0) return t;
          let i = n.filter(s => s.entry.settled);
          const r = n.filter(s => !s.entry.settled);
          i.length === 0 && r.length > 0 && (await Promise.race(r.map(s => s.entry.promise.catch(() => {}))), i = n.filter(s => s.entry.settled));
          for (const s of i) {
            const o = s.entry.result ?? (await s.entry.promise);
            this._backgroundPromises.get(s.childId) === s.entry && this._backgroundPromises.delete(s.childId), t.push({
              agentId: o.composerId ?? s.childId,
              success: o.success,
              finalMessage: o.success ? o.finalMessage ?? "" : o.error ?? "Unknown error"
            });
          }
          return t;
        }
        _buildChildrenCompletedMessage(e, t) {
          const n = e.map(i => {
            const r = i.success ? "SUCCESS" : "FAILED";
            return `## Agent ${i.agentId} -- ${r}

${i.finalMessage}`;
          }).join(`

---

`);
          return t.replace("{summaries}", n);
        }
        _randomHex(e) {
          const t = new Uint8Array(e);
          return crypto.getRandomValues(t), Array.from(t, n => n.toString(16).padStart(2, "0")).join("");
        }
        async _resolveAndEnsureTranscriptFile(e) {
          try {
            const t = this._workspaceContextService.getWorkspace(),
              n = await o$e(t, this._pathService),
              r = (await this._composerDataService.getComposerHandleById(e))?.data.subagentInfo?.parentComposerId,
              s = r ? KE_({
                transcriptsDir: n,
                parentConversationId: r,
                conversationId: e
              }) : xPh(n, e);
            try {
              const o = Ae.joinPath(s, "..");
              await this._fileService.createFolder(o);
            } catch {}
            try {
              (await this._fileService.exists(s)) || (await this._fileService.writeFile(s, Ai.fromString("")));
            } catch {}
            return s.fsPath;
          } catch {
            return;
          }
        }
        _countToolCallsSince(e, t) {
          const n = this._composerDataService.getLoadedConversation(e);
          let i = 0;
          for (let r = t; r < n.length; r++) n[r].toolFormerData?.tool && i++;
          return i;
        }
        _extractFinalAssistantMessage(e) {
          const t = this._composerDataService.getLoadedConversation(e);
          return zLo(t);
        }
        resolveTaskDescriptionTitle(e) {
          return this._resolveTaskDescriptionTitle({
            toolCallId: e.toolCallId,
            parentConversationId: e.parentComposerId
          });
        }
        async resolveTaskLaunchMetadata(e) {
          let t = this._scanLoadedComposersForParentBubbleByToolCallId(e.toolCallId, e.parentComposerId);
          if (!t) {
            if (!(await this._composerDataService.getComposerHandleById(e.parentComposerId))) return {};
            t = this._scanLoadedComposersForParentBubbleByToolCallId(e.toolCallId, e.parentComposerId);
          }
          if (!t) return {};
          const n = await t.toolFormer.getHydratedBubbleByToolCallId(e.toolCallId);
          return this._extractTaskLaunchMetadataFromParams(n?.bubbleData.params);
        }
        _extractTaskLaunchMetadataFromParams(e) {
          let t = e;
          if (typeof t == "object" && t !== null && "value" in t && (t = t.value), typeof t != "object" || t === null) return {};
          const n = "model" in t && typeof t.model == "string" ? t.model.trim() : "",
            i = "name" in t && typeof t.name == "string" ? t.name.trim() : "",
            r = "subagentType" in t && typeof t.subagentType == "string" ? t.subagentType.trim() : "",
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
        _resolveTaskDescriptionTitle(e) {
          const t = this._scanLoadedComposersForParentBubbleByToolCallId(e.toolCallId, e.parentConversationId),
            n = t?.toolFormer.getBubbleData(t.bubbleId);
          return this._extractTaskTitleFromParams(n?.params);
        }
        _extractTaskTitleFromParams(e) {
          const t = e,
            n = typeof t?.description == "string" ? t.description.trim() : typeof t?.value?.description == "string" ? t.value.description.trim() : void 0;
          if (!(!n || n.length === 0)) return n;
        }
        _triggerRenameComposer(e) {
          this._instantiationService.invokeFunction(n => n.get($R)).renameComposerIfNeeded(e).catch(n => {
            console.error("[subagentComposerService] Error renaming subagent composer:", n);
          });
        }
        linkParentToSubagent(e, t, n) {
          this._linkParentToSubagent(e, t, n);
        }
        async linkParentToSubagentWhenReady(e) {
          const t = YZ(e.toolCallId),
            n = YZ(e.subagentComposerId),
            i = YZ(e.parentComposerId);
          if (!t || !n || !i || e.timeoutMs <= 0) return !1;
          let r = !1;
          const s = async () => {
            const u = this._composerDataService.getHandleIfLoaded(i) ?? (await this._composerDataService.getComposerHandleById(i));
            if (r) return !1;
            u && this._composerDataService.loadComposerCapabilities?.(u);
            const h = this._scanLoadedComposersForParentBubbleByToolCallId(t, i);
            if (!h) return !1;
            const p = await h.toolFormer.getHydratedBubbleByToolCallId(t);
            return p?.bubbleData.tool !== ct.TASK_V2 || p.bubbleData.toolCallId !== t || r ? !1 : this._linkParentToSubagentVerified(t, n, i);
          };
          let o;
          const a = new Promise(u => {
              o = u;
            }),
            c = this._pendingApprovalRegistry.onBubbleCreated(u => {
              u.composerId === i && u.toolCallId === t && o?.();
            }),
            l = async () => (await s()) ? !0 : (this._pendingApprovalRegistry.hasCreatedBubble({
              composerId: i,
              toolCallId: t
            }) || (await a), s());
          try {
            return (await op(l().catch(() => !1), e.timeoutMs, () => {
              r = !0;
            })) === !0;
          } finally {
            c.dispose();
          }
        }
        async findSubagentForToolCall(e, t) {
          const n = t?.trim();
          let i = this._scanLoadedComposersForParentBubbleByToolCallId(e, n);
          !i && n && (await this._composerDataService.getComposerHandleById(n)) && (i = this._scanLoadedComposersForParentBubbleByToolCallId(e, n));
          const r = i ? (await i.toolFormer.getHydratedBubbleByToolCallId(e))?.bubbleData : void 0,
            s = [],
            o = r?.additionalData?.subagentComposerId,
            a = [];
          for (const c of this._composerDataService.getLoadedComposers()) {
            const l = this._composerDataService.getHandleIfLoaded(c);
            l?.data.subagentInfo?.toolCallId === e && (n && l.data.subagentInfo?.parentComposerId !== n || a.push(c));
          }
          if (n && a.length > 0) s.push(...a);else {
            o && s.push(o);
            for (const c of a) c !== o && s.push(c);
          }
          for (const c of s) if (await this._composerDataService.getComposerHandleById(c)) return c;
        }