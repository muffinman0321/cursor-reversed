handleThinkingDelta(t, n, i, r) {
          const s = n.length === 0;
          this.cancelUnfinishedToolCalls(), this.notifyFirstTokenIfNeeded();
          const o = this.composerDataService,
            a = o.getComposerData(this.composerDataHandle);
          if (a) {
            if (!s && i === void 0 && this.currentThinkingBubbleId !== void 0) {
              const c = a.fullConversationHeadersOnly;
              if (c[c.length - 1]?.bubbleId === this.currentThinkingBubbleId) {
                const u = a.conversationMap[this.currentThinkingBubbleId];
                if (FGh(u)) {
                  this.thinkingWordStreamer || (this.thinkingWordStreamer = new YOo(h => this.appendThinkingText(h))), this.thinkingWordStreamer.enqueue(n);
                  return;
                }
              }
            }
            bh(() => {
              const c = this.getLastInFlightBubble();
              let l;
              if (c === void 0 || !FGh(c)) {
                this.thinkingWordStreamer && this.thinkingWordStreamer.flush();
                const h = K5_(r),
                  p = this.claimLiveStepBubbleId(),
                  g = p === void 0 ? h : {
                    ...h,
                    bubbleId: p
                  };
                l = g.bubbleId, o.appendComposerBubbles(this.composerDataHandle, [g], bTe(t)), o.updateComposerDataSetStore(this.composerDataHandle, f => f("generatingBubbleIds", [g.bubbleId]));
              } else l = c.bubbleId;
              this.currentThinkingBubbleId = l;
              const u = Z5_(i);
              o.updateComposerBubbleSetStore(this.composerDataHandle, l, h => h("thinkingStyle", p => p ?? u)), s ? o.updateComposerBubbleSetStore(this.composerDataHandle, l, h => h("thinking", p => Y5_(p))) : (this.thinkingWordStreamer || (this.thinkingWordStreamer = new YOo(h => this.appendThinkingText(h))), this.thinkingWordStreamer.enqueue(n));
            });
          }
        }
        emitAfterModelThought(t, n) {
          const i = this.instantiationService.invokeFunction(g => g.get(U8));
          if (!i.hasHookForStep(Au.afterAgentThought)) return;
          const r = this.instantiationService.invokeFunction(g => g.get(Jy)),
            s = this.composerDataService,
            o = s.getComposerData(this.composerDataHandle),
            a = o?.latestChatGenerationUUID ?? o?.chatGenerationUUID ?? "",
            c = s.getComposerBubble(this.composerDataHandle, t),
            l = c?.thinking?.text ?? "",
            u = o?.modelConfig,
            h = r.getHookModelString(u),
            p = r.getHookModelFields(u);
          c?.thinkingDurationMs === void 0 && i.executeHookForStep(Au.afterAgentThought, {
            conversation_id: this.composerDataHandle.data.composerId,
            generation_id: a,
            text: l,
            duration_ms: n,
            model: h,
            ...p
          }).catch(g => {
            console.error("[composer] error executing afterAgentThought hook", g);
          });
        }
        handleThinkingCompleted(t) {
          const n = t.message;
          n.case === "thinkingCompleted" && bh(() => {
            this.thinkingWordStreamer && this.thinkingWordStreamer.flush();
            const i = this.composerDataService,
              r = this.getLastInFlightBubble();
            if (r?.capabilityType !== fs.THINKING) return;
            const s = r.bubbleId,
              o = n.value.thinkingDurationMs;
            this.emitAfterModelThought(s, o), i.updateComposerBubbleSetStore(this.composerDataHandle, s, a => a("thinkingDurationMs", o)), i.updateComposerDataSetStore(this.composerDataHandle, a => a("generatingBubbleIds", []));
          });
        }
        handleSummaryStarted(t) {
          const n = this.composerDataService;
          if (!n.getComposerData(this.composerDataHandle)) return;
          const r = this.getLastInFlightBubble();
          if (r?.capabilityType === fs.SUMMARIZATION) {
            n.updateComposerDataSetStore(this.composerDataHandle, o => o("generatingBubbleIds", [r.bubbleId]));
            return;
          }
          const s = {
            ...Ef(),
            type: kr.AI,
            text: "",
            capabilityType: fs.SUMMARIZATION
          };
          bh(() => {
            n.appendComposerBubbles(this.composerDataHandle, [s], bTe(t)), n.updateComposerDataSetStore(this.composerDataHandle, o => o("generatingBubbleIds", [s.bubbleId]));
          });
        }
        handleSummaryCompleted(t, n, i) {
          const r = this.composerDataService,
            s = this.getLastInFlightBubble();
          s?.capabilityType === fs.SUMMARIZATION && (n && r.updateComposerBubble(this.composerDataHandle, s.bubbleId, {
            text: n
          }, bTe(t)), !(i === !0 && this.composerDataHandle.data.manualSummarization?.bubbleId === s.bubbleId) && r.updateComposerDataSetStore(this.composerDataHandle, o => {
            o("generatingBubbleIds", []);
          }));
        }
        enqueuePostTurnEndedWork(t) {
          this.postTurnEndedWorkQueue.push(t);
        }
        async flushPostTurnEndedWork(t) {
          const n = this.postTurnEndedWorkQueue;
          this.postTurnEndedWorkQueue = [];
          for (const i of n) try {
            await i();
          } catch (r) {
            console.error("Error executing post-turn-ended work:", r);
          }
        }
        isTranscriptVisibleForPacing() {
          try {
            return this.transcriptVisibilityService ??= this.instantiationService.invokeFunction(t => t.get(vqt)), this.transcriptVisibilityService.isTranscriptVisible(this.composerDataHandle.data.composerId);
          } catch {
            return !1;
          }
        }
        isQueuedPromptNewRequestIdEnabled() {
          try {
            return this.instantiationService.invokeFunction(n => n.get(zr)).checkFeatureGate("agent_queued_prompt_new_request_id", {
              disableExposureLog: !1
            });
          } catch {
            return !1;
          }
        }
        getTextDeltaPacingOptions() {
          const t = {
            targetCharsPerFrame: 24,
            maxLagFrames: 8,
            barrierMaxWaitMs: 250
          };
          try {
            const i = this.instantiationService.invokeFunction(a => a.get(zr)).getDynamicConfig("text_delta_pacing_config", {
                disableExposureLog: !1
              }),
              r = typeof i.targetCharsPerFrame == "number" && i.targetCharsPerFrame > 0 ? i.targetCharsPerFrame : t.targetCharsPerFrame,
              s = typeof i.maxLagFrames == "number" && i.maxLagFrames >= 1 ? i.maxLagFrames : t.maxLagFrames,
              o = typeof i.barrierMaxWaitMs == "number" && i.barrierMaxWaitMs > 0 ? i.barrierMaxWaitMs : t.barrierMaxWaitMs;
            return {
              targetCharsPerFrame: r,
              maxLagFrames: s,
              barrierMaxWaitMs: o
            };
          } catch {
            return t;
          }
        }
        async sendUpdate(t, n) {
          if (this.disposed) return;
          const i = Tsh(this.composerDataHandle);
          if (i === void 0) {
            this.hooks.onInteractionUpdateDropped?.(n, "composer_not_loaded");
            return;
          }
          const r = n.message.case,
            s = r === "postRequestPrompt" || r === "grokBotNudge" || r === "feedbackRequest" || r === "responseComparison" || r === "contextInjectionState",
            o = i.chatGenerationUUID,
            a = i.latestChatGenerationUUID;
          if (r === "responseComparison" && this.responseComparisonGenerationId !== void 0 && a !== this.responseComparisonGenerationId) {
            this.hooks.onInteractionUpdateDropped?.(n, "generation_uuid_mismatch");
            return;
          }
          if (this.generationUUID !== void 0 && o !== this.generationUUID && (!s || o !== void 0 && !(r === "grokBotNudge"))) {
            this.hooks.onInteractionUpdateDropped?.(n, "generation_uuid_mismatch");
            return;
          }
          this.hooks.onInteractionUpdate?.(n);
          const c = i.composerId;
          if (this.asyncOperationRegistry.enter(c, "capability_process_stream"), this.shouldTraceInteractionUpdate(n)) {
            const v = {
              composerId: i.composerId,
              generationUUID: this.generationUUID
            };
            if (r === "toolCallStarted" || r === "toolCallCompleted" || r === "toolCallDelta" || r === "partialToolCall") {
              const b = n.message.value.callId;
              if (v.toolCallId = b, r !== "toolCallDelta") {
                const y = n.message.value.toolCall,
                  w = y?.tool?.case;
                w && (v.toolName = w);
                const E = this.getMcpToolCallTelemetry(y);
                E && (v["mcp.server.identifier"] = E.serverIdentifier, v["mcp.tool.name"] = E.toolName), r === "toolCallCompleted" && y && this.addToolCallSizeBreadcrumbData(v, y);
              }
            }
            nue({
              category: "agent.update",
              message: r,
              level: "info",
              data: v
            });
          }
          if (this.notifyBeforeUpdate(), n.message.case === "textDelta") {
            try {
              const v = KGh(n.message.value);
              if (v !== void 0 && this.isAutoRoutingResultDisplayEnabled()) {
                this.handleRoutedModel(v);
                return;
              }
              qGh(n.message.value) && this.notifyFirstTokenIfNeeded();
              const b = dit({
                kind: "interaction",
                update: n
              });
              b.startedAtMs !== this.lastEnqueuedTextStartedAtMs && (this.textDeltaCoalescer.flush(), this.lastEnqueuedTextStartedAtMs = b.startedAtMs), this.textDeltaCoalescer.enqueue({
                ctx: t,
                timing: b
              }, n.message.value.text);
            } finally {
              this.notifyAfterUpdate(), this.asyncOperationRegistry.exit(c, "capability_process_stream");
            }
            return;
          }
          const l = this.shouldTraceInteractionUpdate(n) ? qv(t.withName(`AgentResponseAdapter.${r}`)) : void 0;
          if (l && (l.span.setAttribute("agent.update.case", r ?? "unknown"), r === "toolCallStarted" || r === "toolCallCompleted")) {
            l.span.setAttribute("agent.tool_call_id", n.message.value.callId);
            const v = n.message.value.toolCall;
            l.span.setAttribute("tool.name", v?.tool.case ?? "unknown");
            const b = this.getMcpToolCallTelemetry(v);
            b && (l.span.setAttribute("mcp.server.identifier", b.serverIdentifier), l.span.setAttribute("mcp.tool.name", b.toolName));
          }
          const u = l?.ctx ?? t,
            h = this.isLiveRowKeysEnabled() ? this.getToolFormerIfPresent()?.setNewToolCallBubbleIdSource(v => this.claimLiveToolBubbleId(v)) : void 0;
          try {
            switch (r !== "tokenDelta" && r !== "heartbeat" && (await this.textDeltaCoalescer.flushGracefully(), r !== "partialToolCall" && this.partialToolCallCoalescer.flush()), n.message.case) {
              case "thinkingDelta":
                {
                  this.handleThinkingDelta(u, n.message.value.text, n.message.value.thinkingStyle, dit({
                    kind: "interaction",
                    update: n
                  }));
                  break;
                }
              case "thinkingCompleted":
                {
                  this.handleThinkingCompleted(n);
                  break;
                }
              case "toolCallStarted":
                await this.handleToolCallStarted(u, n), this.stampToolCallTiming(n);
                break;
              case "toolCallCompleted":
                await this.handleToolCallCompleted(u, n), this.stampToolCallTiming(n), this.learnCompletedToolStepIndex(n.message.value.callId);
                break;
              case "partialToolCall":
                await this.handlePartialToolCall(u, n), this.stampToolCallTiming(n);
                break;
              case "toolCallDelta":
                await this.handleToolCallDelta(u, n);
                break;
              case "userMessageAppended":
                {
                  const v = n.message.value.userMessage,
                    b = v?.messageId;
                  if (b && (this.liveTurnUserMessageId = b), this.conversationActionManager && b && this.conversationActionManager.markMessageAsProcessed(v), b) {
                    const y = this.composerDataService,
                      w = y.getComposerCapability(this.composerDataHandle, fs.QUEUING),
                      E = w?.getSteerItemByMessageId(b);
                    E && (w?.markSteerDeliveryConfirmed(b), y.getComposerBubbleUntracked(this.composerDataHandle, b) || (await this.instantiationService.invokeFunction(M => M.get($R)).appendQueuedHumanMessage(this.composerDataHandle, E.query, {
                      richText: E.richText,
                      contextOverride: E.contextOverride,
                      bubbleId: b
                    })));
                    const x = y.getComposerBubbleUntracked(this.composerDataHandle, b);
                    if (x) {
                      const A = TTe(this.composerDataHandle.data.conversationState);
                      v !== void 0 && this.stampBubbleTiming(b, dit({
                        kind: "user",
                        userMessage: v
                      })), y.updateComposerBubbleSetStore(this.composerDataHandle, b, M => {
                        M("conversationState", A), x.isOptimistic === !0 && M("isOptimistic", !1);
                      });
                    } else this.instantiationService.invokeFunction(M => M.get(Gn)).warn("[AgentResponseAdapter] Skipping conversationState snapshot for unloaded user message bubble", {
                      composerId: this.composerDataHandle.composerId,
                      messageId: b
                    });
                  }
                  break;
                }
              case "contextInjectionState":
                {
                  const v = n.message.value,
                    b = v.state?.state.case;
                  if (v.injectionId && b !== void 0) {
                    const w = this.composerDataService.getComposerCapability(this.composerDataHandle, fs.QUEUING),
                      E = {
                        queued: "queued",
                        delivered: "delivered",
                        queuedForNextTurn: "queued_for_next_turn",
                        cancelled: "cancelled",
                        rejected: "rejected"
                      }[b];
                    w?.applyContextInjectionAck(v.injectionId, E);
                  }
                  break;
                }
              case "tokenDelta":
                break;
              case "summary":
                break;
              case "summaryStarted":
                {
                  this.handleSummaryStarted(u);
                  break;
                }
              case "summaryCompleted":
                {
                  this.handleSummaryCompleted(u, n.message.value.hookMessage, n.message.value.failed);
                  break;
                }
              case "heartbeat":
                break;
              case "shellOutputDelta":
                break;
              case "turnEnded":
                {
                  const v = this.composerDataService,
                    b = n.message.value;
                  (b.inputTokens !== void 0 || b.outputTokens !== void 0 || b.cacheReadTokens !== void 0 || b.cacheWriteTokens !== void 0) && v.updateComposerDataSetStore(this.composerDataHandle, F => {
                    F("turnTokenUsage", {
                      inputTokens: Number(b.inputTokens ?? BigInt(0)),
                      outputTokens: Number(b.outputTokens ?? BigInt(0)),
                      cacheReadTokens: Number(b.cacheReadTokens ?? BigInt(0)),
                      cacheWriteTokens: Number(b.cacheWriteTokens ?? BigInt(0))
                    });
                  });
                  const y = v.getComposerCapability(this.composerDataHandle, fs.QUEUING),
                    w = y?.getQueueItemsReactive() ?? [],
                    E = mXi(w),
                    x = E && this.composerDataHandle.data.editingQueueItemId === E.id,
                    A = y?.isDebugReproWaitingAfterTurnEnds() === !0;
                  if (E && !x && !A) {
                    const F = this.instantiationService.invokeFunction(H => H.get(rpe)).isCursorAgentHostEnabled();
                    if (YGh({
                      isLocalMode: Dc.localMode,
                      isAgentHostEnabled: F,
                      isNewRequestIdGateEnabled: () => this.isQueuedPromptNewRequestIdEnabled()
                    })) {
                      const H = this.instantiationService.invokeFunction(Y => Y.get($R)),
                        B = this.instantiationService.invokeFunction(Y => Y.get(S4)),
                        G = E.extras?.contextOverride,
                        j = zn(),
                        q = xZ(E.extras.simulatedMsgReason, E.extras.simulatedMessageMetadata, {
                          includeEmptyMetadata: !0,
                          defaultToEmptyMetadata: !0
                        });
                      y?.removeFromQueue(E.id), H.appendQueuedHumanMessage(this.composerDataHandle, E.query, {
                        richText: E.extras.richText,
                        contextOverride: G,
                        bubbleId: j,
                        simulatedMsgReason: E.extras.simulatedMsgReason,
                        sentByVoiceCall: E.extras.sentByVoiceCall,
                        simulatedMessageMetadata: E.extras.simulatedMessageMetadata
                      });
                      const z = await B.buildComposerSelectedContext(u, this.composerDataHandle, {
                        diffTabGitAction: E.extras.diffTabGitAction,
                        trackSubmittedSlashSubjects: E.extras.simulatedMsgReason === void 0
                      });
                      v.updateComposerDataSetStore(this.composerDataHandle, Y => {
                        Y("generatingBubbleIds", []);
                      });
                      try {
                        this.conversationActionManager.queueFollowUpUserMessage(new o0({
                          text: E.query,
                          richText: E.extras.richText,
                          messageId: j,
                          selectedContext: z,
                          ...(q ?? {}),
                          sentByVoiceCall: E.extras.sentByVoiceCall
                        }));
                      } catch (Y) {
                        if (!(Y instanceof Ehe)) throw Y;
                        this.instantiationService.invokeFunction(Z => Z.get(Yh)).warn("composer", "Queued follow-up not handed off: run aborted or disposed during the turn-end handoff", {
                          composerId: c,
                          requestId: this.generationUUID,
                          bubbleId: j
                        });
                      }
                      break;
                    }
                  }
                  v.updateComposerDataSetStore(this.composerDataHandle, F => {
                    F("status", "completed"), F("generatingBubbleIds", []), F("chatGenerationUUID", void 0);
                  }), await this.maybeSurfaceCanvas();
                  const M = this.instantiationService.invokeFunction(F => F.get(HR)),
                    D = v.getLastHumanBubbleId(this.composerDataHandle),
                    L = v.getLastAiBubble(this.composerDataHandle),
                    O = L?.bubbleId;
                  if (D && O) {
                    var p = [];
                    try {
                      const F = zOo(p, zFt({
                        parentSpanContext: bTe(u),
                        name: "chatStreamFinishedCapabilities"
                      }));
                      $ir(F, {
                        requestId: this.generationUUID,
                        composerId: c
                      }), await M.runCapabilitiesForProcess(this.composerDataHandle, "chat-stream-finished", {
                        composerId: c,
                        humanBubbleId: D,
                        aiBubbleId: O,
                        startTime: void 0,
                        parentSpanCtx: F
                      }).catch(H => {
                        console.error("[AgentResponseAdapter] error running capabilities for chat-stream-finished", H);
                      });
                    } catch (F) {
                      var g = F,
                        f = !0;
                    } finally {
                      KOo(p, g, f);
                    }
                  }
                  this.hasReceivedFirstToken && D !== void 0 && L !== void 0 && L.errorDetails === void 0 ? this.refreshUsageStatusAfterSuccessfulForegroundTurn() : this.instantiationService.invokeFunction(H => H.get(U0t)).refetch(!0);
                  break;
                }
              case "stepStarted":
                break;
              case "toolRequestsListed":
                break;
              case "stepCompleted":
                {
                  const v = n.message.case === "stepCompleted" ? n.message.value : void 0;
                  if (v) {
                    const b = this.composerDataService,
                      y = b.getLastAiBubble(this.composerDataHandle);
                    if (y) {
                      const w = this.pendingRoutedModelLabel;
                      b.updateComposerBubbleSetStore(this.composerDataHandle, y.bubbleId, E => {
                        E("turnDurationMs", Number(v.stepDurationMs)), w !== void 0 && E("routedModelLabel", w);
                      });
                    }
                  }
                  break;
                }
              case "routedModel":
                {
                  this.handleRoutedModel(n.message.value.displayName);
                  break;
                }
              case "feedbackRequest":
                {
                  const v = this.composerDataService,
                    {
                      requestId: b,
                      canonicalModelName: y,
                      categories: w,
                      categoryGroups: E,
                      title: x,
                      negativeTitle: A,
                      commentPlaceholder: M
                    } = n.message.value;
                  v.updateComposerDataSetStore(this.composerDataHandle, D => {
                    D("feedbackRequest", {
                      requestId: b,
                      canonicalModelName: y,
                      categories: w.map(L => ({
                        id: L.id,
                        label: L.label
                      })),
                      categoryGroups: E.map(L => ({
                        id: L.id,
                        prompt: L.prompt,
                        categories: L.categories.map(O => ({
                          id: O.id,
                          label: O.label
                        }))
                      })),
                      title: x,
                      negativeTitle: A,
                      commentPlaceholder: M
                    });
                  });
                  break;
                }
              case "responseComparison":
                {
                  this.handleResponseComparison(n);
                  break;
                }
              case "postRequestPrompt":
                {
                  const v = this.composerDataService,
                    b = this.instantiationService.invokeFunction(w => w.get(zs)),
                    y = v.getLastBubble(this.composerDataHandle);
                  if (y) {
                    const w = n.message.value;
                    v.updateComposerBubble(this.composerDataHandle, y.bubbleId, {
                      errorDetails: {
                        title: w.title,
                        message: w.message,
                        requestId: "",
                        error: new Mb({
                          error: uo.CUSTOM_MESSAGE,
                          details: new KXe({
                            title: w.title,
                            detail: w.message,
                            showRequestId: !1,
                            additionalInfo: {
                              hideIcon: "true",
                              hideKeybindings: "true"
                            }
                          })
                        }),
                        extraButtons: [{
                          label: w.buttonLabel,
                          variant: "primary",
                          callback: () => {
                            b.open(Ae.parse(w.buttonUrl));
                          }
                        }]
                      }
                    });
                  }
                  break;
                }
              case "grokBotNudge":
                {
                  const v = this.instantiationService.invokeFunction(w => w.get(Xs)).getCurrentAuthId();
                  if (!(v !== void 0 && this.instantiationService.invokeFunction(w => w.get(w8)).isInitializedForIdentity(v)) || !this.instantiationService.invokeFunction(w => w.get(zr)).getExperimentParam(k5h, "enabled", {
                    disableExposureLog: !1
                  })) break;
                  _L_(this.composerDataHandle.composerId, {
                    job: n.message.value.job,
                    description: n.message.value.description,
                    showNumber: n.message.value.showNumber
                  });
                  break;
                }
              case "activeBranchChange":
                {
                  const v = n.message.value.branchName;
                  if (v.length === 0) break;
                  let b = n.message.value.path.trim() || void 0;
                  if (!b) {
                    const E = this.composerDataHandle.data.workspaceIdentifier;
                    E && hp(E) && (b = this.scmService.getRepository(E.uri)?.provider.rootUri?.fsPath);
                  }
                  if (!b) break;
                  const y = this.composerDataService,
                    w = EFn(this.composerDataHandle, E => y.getHandleIfLoaded(E));
                  y.updateComposerData(w, {
                    trackedGitRepos: Ytt(b, v, Date.now(), w.data.trackedGitRepos)
                  });
                  break;
                }
              case void 0:
                break;
              default:
                {
                  const v = n.message;
                  break;
                }
            }
          } catch (v) {
            console.error("[AgentResponseStateMachine] Error processing update:", v);
          } finally {
            h?.dispose(), l?.[Symbol.dispose](), this.notifyAfterUpdate(), this.asyncOperationRegistry.exit(c, "capability_process_stream");
          }
        }
        async answerHostQuestion(t, n) {
          switch (n.case) {
            case "execApproval":
              return {
                case: "execApproval",
                value: await this.hostApprovalQueryHandler.handleExecApproval(t, n.value)
              };
            case "mcpElicitation":
              return {
                case: "mcpElicitation",
                value: await this.hostApprovalQueryHandler.handleMcpElicitation(t, n.value)
              };
          }
        }
        async query(t, n) {
          switch (n.query.case) {
            case "webSearchRequestQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing web search query payload");
                const r = await this.handleWebSearchRequest(i);
                return r.result.case === "approved" ? $M.webSearchApproved(n.id) : $M.webSearchRejected(n.id, r.result.value?.reason);
              }
            case "webFetchRequestQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing web fetch query payload");
                const r = await this.handleWebFetchRequest(i);
                return r.result.case === "approved" ? $M.webFetchApproved(n.id) : $M.webFetchRejected(n.id, r.result.value?.reason);
              }
            case "askQuestionInteractionQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing ask question query payload");
                const r = await this.handleAskQuestionRequest(i);
                return $M.askQuestion(n.id, r.result);
              }
            case "switchModeRequestQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing switch mode query payload");
                const r = await this.handleSwitchModeRequest(i);
                return r.result.case === "approved" ? $M.switchModeApproved(n.id) : $M.switchModeRejected(n.id, r.result.value?.reason);
              }
            case "createPlanRequestQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing create plan query payload");
                const r = await this.handleCreatePlanRequest(i);
                return $M.createPlan(n.id, r.result);
              }
            case "mcpAuthRequestQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing MCP auth query payload");
                const r = await this.handleMcpAuthRequest(i);
                return r.result.case === "approved" ? $M.mcpAuthApproved(n.id) : $M.mcpAuthRejected(n.id, r.result.value?.reason);
              }
            case "connectScmRequestQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing connect SCM query payload");
                const r = await this.handleConnectScmRequest(i);
                switch (r.result.case) {
                  case "approved":
                    return $M.connectScmApproved(n.id);
                  case "failed":
                    return $M.connectScmFailed(n.id, r.result.value?.error);
                  default:
                    return $M.connectScmRejected(n.id, r.result.value?.reason);
                }
              }
            case "setupVmEnvironmentArgs":
              return $M.setupVmEnvironment(n.id, new ONn({
                result: {
                  case: "success",
                  value: new uGi({})
                }
              }));
            case "prManagementRequestQuery":
              return $M.prManagement(n.id, cn_());
            case "generateImageRequestQuery":
              return $M.generateImageApproved(n.id, n.query.value.args?.description);
            case "replaceEnvArgs":
              return $M.replaceEnv(n.id, new UNn({
                result: {
                  case: "failure",
                  value: new gGi({
                    errorMessage: "Environment replacement is not supported in the IDE client",
                    setupLogs: ""
                  })
                }
              }));
            default:
              {
                if (n.query.case !== void 0) {
                  const i = n.query;
                }
                throw new Error("Unhandled interaction query type");
              }
          }
        }
        async handleAskQuestionRequest(t) {
          return this.askQuestionQueryHandler.handleAskQuestionRequest(t);
        }
        async handleSwitchModeRequest(t) {
          return this.switchModeQueryHandler.handleSwitchModeRequest(t);
        }
        async handleCreatePlanRequest(t) {
          return this.createPlanQueryHandler.handleCreatePlanRequest(t);
        }
        async handleWebSearchRequest(t) {
          return this.webSearchQueryHandler.handleWebSearchRequest(t);
        }
        async handleWebFetchRequest(t) {
          return this.webFetchQueryHandler.handleWebFetchRequest(t);
        }
        async handleMcpAuthRequest(t) {
          return this.mcpAuthQueryHandler.handleMcpAuthRequest(t);
        }
        async handleConnectScmRequest(t) {
          return this.connectScmQueryHandler.handleConnectScmRequest(t);
        }