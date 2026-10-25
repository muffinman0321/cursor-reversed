handleThinkingDelta(e, n, i, r) {
          const s = n.length === 0;
          this.cancelUnfinishedToolCalls(), this.notifyFirstTokenIfNeeded();
          const o = this.composerDataService,
            a = o.getComposerData(this.composerDataHandle);
          if (a) {
            if (!s && i === void 0 && this.currentThinkingBubbleId !== void 0) {
              const l = a.fullConversationHeadersOnly;
              if (l[l.length - 1]?.bubbleId === this.currentThinkingBubbleId) {
                const u = a.conversationMap[this.currentThinkingBubbleId];
                if (d7f(u)) {
                  this.thinkingWordStreamer || (this.thinkingWordStreamer = new okl(d => this.appendThinkingText(d))), this.thinkingWordStreamer.enqueue(n);
                  return;
                }
              }
            }
            Am(() => {
              const l = this.getLastInFlightBubble();
              let c;
              if (l === void 0 || !d7f(l)) {
                this.thinkingWordStreamer && this.thinkingWordStreamer.flush();
                const d = Zh0(r),
                  h = this.claimLiveStepBubbleId(),
                  p = h === void 0 ? d : {
                    ...d,
                    bubbleId: h
                  };
                c = p.bubbleId, o.appendComposerBubbles(this.composerDataHandle, [p], BFe(e)), o.updateComposerDataSetStore(this.composerDataHandle, f => f("generatingBubbleIds", [p.bubbleId]));
              } else c = l.bubbleId;
              this.currentThinkingBubbleId = c;
              const u = tp0(i);
              o.updateComposerBubbleSetStore(this.composerDataHandle, c, d => d("thinkingStyle", h => h ?? u)), s ? o.updateComposerBubbleSetStore(this.composerDataHandle, c, d => d("thinking", h => Jh0(h))) : (this.thinkingWordStreamer || (this.thinkingWordStreamer = new okl(d => this.appendThinkingText(d))), this.thinkingWordStreamer.enqueue(n));
            });
          }
        }
        emitAfterModelThought(e, n) {
          const i = this.instantiationService.invokeFunction(p => p.get(PV));
          if (!i.hasHookForStep(qd.afterAgentThought)) return;
          const r = this.instantiationService.invokeFunction(p => p.get(Om)),
            s = this.composerDataService,
            o = s.getComposerData(this.composerDataHandle),
            a = o?.latestChatGenerationUUID ?? o?.chatGenerationUUID ?? "",
            l = s.getComposerBubble(this.composerDataHandle, e),
            c = l?.thinking?.text ?? "",
            u = o?.modelConfig,
            d = r.getHookModelString(u),
            h = r.getHookModelFields(u);
          l?.thinkingDurationMs === void 0 && i.executeHookForStep(qd.afterAgentThought, {
            conversation_id: this.composerDataHandle.data.composerId,
            generation_id: a,
            text: c,
            duration_ms: n,
            model: d,
            ...h
          }).catch(p => {
            console.error("[composer] error executing afterAgentThought hook", p);
          });
        }
        handleThinkingCompleted(e) {
          const n = e.message;
          n.case === "thinkingCompleted" && Am(() => {
            this.thinkingWordStreamer && this.thinkingWordStreamer.flush();
            const i = this.composerDataService,
              r = this.getLastInFlightBubble();
            if (r?.capabilityType !== lo.THINKING) return;
            const s = r.bubbleId,
              o = n.value.thinkingDurationMs;
            this.emitAfterModelThought(s, o), i.updateComposerBubbleSetStore(this.composerDataHandle, s, a => a("thinkingDurationMs", o)), i.updateComposerDataSetStore(this.composerDataHandle, a => a("generatingBubbleIds", []));
          });
        }
        handleSummaryStarted(e) {
          const n = this.composerDataService;
          if (!n.getComposerData(this.composerDataHandle)) return;
          const r = this.getLastInFlightBubble();
          if (r?.capabilityType === lo.SUMMARIZATION) {
            n.updateComposerDataSetStore(this.composerDataHandle, o => o("generatingBubbleIds", [r.bubbleId]));
            return;
          }
          const s = {
            ...Q_(),
            type: qr.AI,
            text: "",
            capabilityType: lo.SUMMARIZATION
          };
          Am(() => {
            n.appendComposerBubbles(this.composerDataHandle, [s], BFe(e)), n.updateComposerDataSetStore(this.composerDataHandle, o => o("generatingBubbleIds", [s.bubbleId]));
          });
        }
        handleSummaryCompleted(e, n, i) {
          const r = this.composerDataService,
            s = this.getLastInFlightBubble();
          s?.capabilityType === lo.SUMMARIZATION && (n && r.updateComposerBubble(this.composerDataHandle, s.bubbleId, {
            text: n
          }, BFe(e)), !(i === !0 && this.composerDataHandle.data.manualSummarization?.bubbleId === s.bubbleId) && r.updateComposerDataSetStore(this.composerDataHandle, o => {
            o("generatingBubbleIds", []);
          }));
        }
        enqueuePostTurnEndedWork(e) {
          this.postTurnEndedWorkQueue.push(e);
        }
        async flushPostTurnEndedWork(e) {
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
            return this.transcriptVisibilityService ??= this.instantiationService.invokeFunction(e => e.get(aAn)), this.transcriptVisibilityService.isTranscriptVisible(this.composerDataHandle.data.composerId);
          } catch {
            return !1;
          }
        }
        isQueuedPromptNewRequestIdEnabled() {
          try {
            return this.instantiationService.invokeFunction(n => n.get(Pr)).checkFeatureGate("agent_queued_prompt_new_request_id", {
              disableExposureLog: !1
            });
          } catch {
            return !1;
          }
        }
        getTextDeltaPacingOptions() {
          const e = {
            targetCharsPerFrame: 24,
            maxLagFrames: 8,
            barrierMaxWaitMs: 250
          };
          try {
            const i = this.instantiationService.invokeFunction(a => a.get(Pr)).getDynamicConfig("text_delta_pacing_config", {
                disableExposureLog: !1
              }),
              r = typeof i.targetCharsPerFrame == "number" && i.targetCharsPerFrame > 0 ? i.targetCharsPerFrame : e.targetCharsPerFrame,
              s = typeof i.maxLagFrames == "number" && i.maxLagFrames >= 1 ? i.maxLagFrames : e.maxLagFrames,
              o = typeof i.barrierMaxWaitMs == "number" && i.barrierMaxWaitMs > 0 ? i.barrierMaxWaitMs : e.barrierMaxWaitMs;
            return {
              targetCharsPerFrame: r,
              maxLagFrames: s,
              barrierMaxWaitMs: o
            };
          } catch {
            return e;
          }
        }
        async sendUpdate(e, n) {
          if (this.disposed) return;
          const i = UB(this.composerDataHandle);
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
          const l = i.composerId;
          if (this.asyncOperationRegistry.enter(l, "capability_process_stream"), this.shouldTraceInteractionUpdate(n)) {
            const g = {
              composerId: i.composerId,
              generationUUID: this.generationUUID
            };
            if (r === "toolCallStarted" || r === "toolCallCompleted" || r === "toolCallDelta" || r === "partialToolCall") {
              const _ = n.message.value.callId;
              if (g.toolCallId = _, r !== "toolCallDelta") {
                const b = n.message.value.toolCall,
                  y = b?.tool?.case;
                y && (g.toolName = y);
                const S = this.getMcpToolCallTelemetry(b);
                S && (g["mcp.server.identifier"] = S.serverIdentifier, g["mcp.tool.name"] = S.toolName), r === "toolCallCompleted" && b && this.addToolCallSizeBreadcrumbData(g, b);
              }
            }
            Pke({
              category: "agent.update",
              message: r,
              level: "info",
              data: g
            });
          }
          if (this.notifyBeforeUpdate(), n.message.case === "textDelta") {
            try {
              const g = k7f(n.message.value);
              if (g !== void 0 && this.isAutoRoutingResultDisplayEnabled()) {
                this.handleRoutedModel(g);
                return;
              }
              y7f(n.message.value) && this.notifyFirstTokenIfNeeded();
              const _ = fEt({
                kind: "interaction",
                update: n
              });
              _.startedAtMs !== this.lastEnqueuedTextStartedAtMs && (this.textDeltaCoalescer.flush(), this.lastEnqueuedTextStartedAtMs = _.startedAtMs), this.textDeltaCoalescer.enqueue({
                ctx: e,
                timing: _
              }, n.message.value.text);
            } finally {
              this.notifyAfterUpdate(), this.asyncOperationRegistry.exit(l, "capability_process_stream");
            }
            return;
          }
          const c = this.shouldTraceInteractionUpdate(n) ? Oy(e.withName(`AgentResponseAdapter.${r}`)) : void 0;
          if (c && (c.span.setAttribute("agent.update.case", r ?? "unknown"), r === "toolCallStarted" || r === "toolCallCompleted")) {
            c.span.setAttribute("agent.tool_call_id", n.message.value.callId);
            const g = n.message.value.toolCall;
            c.span.setAttribute("tool.name", g?.tool.case ?? "unknown");
            const _ = this.getMcpToolCallTelemetry(g);
            _ && (c.span.setAttribute("mcp.server.identifier", _.serverIdentifier), c.span.setAttribute("mcp.tool.name", _.toolName));
          }
          const u = c?.ctx ?? e,
            d = this.isLiveRowKeysEnabled() ? this.getToolFormerIfPresent()?.setNewToolCallBubbleIdSource(g => this.claimLiveToolBubbleId(g)) : void 0;
          try {
            switch (r !== "tokenDelta" && r !== "heartbeat" && (await this.textDeltaCoalescer.flushGracefully(), r !== "partialToolCall" && this.partialToolCallCoalescer.flush()), n.message.case) {
              case "thinkingDelta":
                {
                  this.handleThinkingDelta(u, n.message.value.text, n.message.value.thinkingStyle, fEt({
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
                  const g = n.message.value.userMessage,
                    _ = g?.messageId;
                  if (_ && (this.liveTurnUserMessageId = _), this.conversationActionManager && _ && this.conversationActionManager.markMessageAsProcessed(g), _) {
                    const b = this.composerDataService,
                      y = b.getComposerCapability(this.composerDataHandle, lo.QUEUING),
                      S = y?.getSteerItemByMessageId(_);
                    S && (y?.markSteerDeliveryConfirmed(_), b.getComposerBubbleUntracked(this.composerDataHandle, _) || (await this.instantiationService.invokeFunction(T => T.get(L0)).appendQueuedHumanMessage(this.composerDataHandle, S.query, {
                      richText: S.richText,
                      contextOverride: S.contextOverride,
                      bubbleId: _
                    })));
                    const k = b.getComposerBubbleUntracked(this.composerDataHandle, _);
                    if (k) {
                      const w = HFe(this.composerDataHandle.data.conversationState);
                      g !== void 0 && this.stampBubbleTiming(_, fEt({
                        kind: "user",
                        userMessage: g
                      })), b.updateComposerBubbleSetStore(this.composerDataHandle, _, T => {
                        T("conversationState", w), k.isOptimistic === !0 && T("isOptimistic", !1);
                      });
                    } else this.instantiationService.invokeFunction(T => T.get(Ni)).warn("[AgentResponseAdapter] Skipping conversationState snapshot for unloaded user message bubble", {
                      composerId: this.composerDataHandle.composerId,
                      messageId: _
                    });
                  }
                  break;
                }
              case "contextInjectionState":
                {
                  const g = n.message.value,
                    _ = g.state?.state.case;
                  if (g.injectionId && _ !== void 0) {
                    const y = this.composerDataService.getComposerCapability(this.composerDataHandle, lo.QUEUING),
                      S = {
                        queued: "queued",
                        delivered: "delivered",
                        queuedForNextTurn: "queued_for_next_turn",
                        cancelled: "cancelled",
                        rejected: "rejected"
                      }[_];
                    y?.applyContextInjectionAck(g.injectionId, S);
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
                  const g = this.composerDataService,
                    _ = n.message.value;
                  (_.inputTokens !== void 0 || _.outputTokens !== void 0 || _.cacheReadTokens !== void 0 || _.cacheWriteTokens !== void 0) && g.updateComposerDataSetStore(this.composerDataHandle, M => {
                    M("turnTokenUsage", {
                      inputTokens: Number(_.inputTokens ?? BigInt(0)),
                      outputTokens: Number(_.outputTokens ?? BigInt(0)),
                      cacheReadTokens: Number(_.cacheReadTokens ?? BigInt(0)),
                      cacheWriteTokens: Number(_.cacheWriteTokens ?? BigInt(0))
                    });
                  });
                  const b = g.getComposerCapability(this.composerDataHandle, lo.QUEUING),
                    y = b?.getQueueItemsReactive() ?? [],
                    S = kis(y),
                    k = S && this.composerDataHandle.data.editingQueueItemId === S.id,
                    w = b?.isDebugReproWaitingAfterTurnEnds() === !0;
                  if (S && !k && !w) {
                    const M = this.instantiationService.invokeFunction(N => N.get(Sie)).isCursorAgentHostEnabled();
                    if (w7f({
                      isLocalMode: Rl.localMode,
                      isAgentHostEnabled: M,
                      isNewRequestIdGateEnabled: () => this.isQueuedPromptNewRequestIdEnabled()
                    })) {
                      const N = this.instantiationService.invokeFunction(W => W.get(L0)),
                        O = this.instantiationService.invokeFunction(W => W.get(s5)),
                        U = S.extras?.contextOverride,
                        j = xi(),
                        $ = ile(S.extras.simulatedMsgReason, S.extras.simulatedMessageMetadata, {
                          includeEmptyMetadata: !0,
                          defaultToEmptyMetadata: !0
                        });
                      b?.removeFromQueue(S.id), N.appendQueuedHumanMessage(this.composerDataHandle, S.query, {
                        richText: S.extras.richText,
                        contextOverride: U,
                        bubbleId: j,
                        simulatedMsgReason: S.extras.simulatedMsgReason,
                        sentByVoiceCall: S.extras.sentByVoiceCall,
                        simulatedMessageMetadata: S.extras.simulatedMessageMetadata
                      });
                      const H = await O.buildComposerSelectedContext(u, this.composerDataHandle, {
                        diffTabGitAction: S.extras.diffTabGitAction,
                        trackSubmittedSlashSubjects: S.extras.simulatedMsgReason === void 0
                      });
                      g.updateComposerDataSetStore(this.composerDataHandle, W => {
                        W("generatingBubbleIds", []);
                      });
                      try {
                        this.conversationActionManager.queueFollowUpUserMessage(new Qk({
                          text: S.query,
                          richText: S.extras.richText,
                          messageId: j,
                          selectedContext: H,
                          ...($ ?? {}),
                          sentByVoiceCall: S.extras.sentByVoiceCall
                        }));
                      } catch (W) {
                        if (!(W instanceof mCe)) throw W;
                        this.instantiationService.invokeFunction(z => z.get(qh)).warn("composer", "Queued follow-up not handed off: run aborted or disposed during the turn-end handoff", {
                          composerId: l,
                          requestId: this.generationUUID,
                          bubbleId: j
                        });
                      }
                      break;
                    }
                  }
                  g.updateComposerDataSetStore(this.composerDataHandle, M => {
                    M("status", "completed"), M("generatingBubbleIds", []), M("chatGenerationUUID", void 0);
                  }), await this.maybeSurfaceCanvas();
                  const T = this.instantiationService.invokeFunction(M => M.get(FM)),
                    I = g.getLastHumanBubbleId(this.composerDataHandle),
                    A = g.getLastAiBubble(this.composerDataHandle),
                    P = A?.bubbleId;
                  if (I && P) {
                    var h = [];
                    try {
                      const M = rkl(h, s9t({
                        parentSpanContext: BFe(u),
                        name: "chatStreamFinishedCapabilities"
                      }));
                      Dds(M, {
                        requestId: this.generationUUID,
                        composerId: l
                      }), await T.runCapabilitiesForProcess(this.composerDataHandle, "chat-stream-finished", {
                        composerId: l,
                        humanBubbleId: I,
                        aiBubbleId: P,
                        startTime: void 0,
                        parentSpanCtx: M
                      }).catch(N => {
                        console.error("[AgentResponseAdapter] error running capabilities for chat-stream-finished", N);
                      });
                    } catch (M) {
                      var p = M,
                        f = !0;
                    } finally {
                      skl(h, p, f);
                    }
                  }
                  this.hasReceivedFirstToken && I !== void 0 && A !== void 0 && A.errorDetails === void 0 ? this.refreshUsageStatusAfterSuccessfulForegroundTurn() : this.instantiationService.invokeFunction(N => N.get(v$)).refetch(!0);
                  break;
                }
              case "stepStarted":
                break;
              case "toolRequestsListed":
                break;
              case "stepCompleted":
                {
                  const g = n.message.case === "stepCompleted" ? n.message.value : void 0;
                  if (g) {
                    const _ = this.composerDataService,
                      b = _.getLastAiBubble(this.composerDataHandle);
                    if (b) {
                      const y = this.pendingRoutedModelLabel;
                      _.updateComposerBubbleSetStore(this.composerDataHandle, b.bubbleId, S => {
                        S("turnDurationMs", Number(g.stepDurationMs)), y !== void 0 && S("routedModelLabel", y);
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
                  const g = this.composerDataService,
                    {
                      requestId: _,
                      canonicalModelName: b,
                      categories: y,
                      categoryGroups: S,
                      title: k,
                      negativeTitle: w,
                      commentPlaceholder: T
                    } = n.message.value;
                  g.updateComposerDataSetStore(this.composerDataHandle, I => {
                    I("feedbackRequest", {
                      requestId: _,
                      canonicalModelName: b,
                      categories: y.map(A => ({
                        id: A.id,
                        label: A.label
                      })),
                      categoryGroups: S.map(A => ({
                        id: A.id,
                        prompt: A.prompt,
                        categories: A.categories.map(P => ({
                          id: P.id,
                          label: P.label
                        }))
                      })),
                      title: k,
                      negativeTitle: w,
                      commentPlaceholder: T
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
                  const g = this.composerDataService,
                    _ = this.instantiationService.invokeFunction(y => y.get(oc)),
                    b = g.getLastBubble(this.composerDataHandle);
                  if (b) {
                    const y = n.message.value;
                    g.updateComposerBubble(this.composerDataHandle, b.bubbleId, {
                      errorDetails: {
                        title: y.title,
                        message: y.message,
                        requestId: "",
                        error: new Mb({
                          error: ko.CUSTOM_MESSAGE,
                          details: new O$e({
                            title: y.title,
                            detail: y.message,
                            showRequestId: !1,
                            additionalInfo: {
                              hideIcon: "true",
                              hideKeybindings: "true"
                            }
                          })
                        }),
                        extraButtons: [{
                          label: y.buttonLabel,
                          variant: "primary",
                          callback: () => {
                            _.open(st.parse(y.buttonUrl));
                          }
                        }]
                      }
                    });
                  }
                  break;
                }
              case "grokBotNudge":
                {
                  const g = this.instantiationService.invokeFunction(y => y.get(ts)).getCurrentAuthId();
                  if (!(g !== void 0 && this.instantiationService.invokeFunction(y => y.get(AO)).isInitializedForIdentity(g)) || !this.instantiationService.invokeFunction(y => y.get(Pr)).getExperimentParam(YDf, "enabled", {
                    disableExposureLog: !1
                  })) break;
                  Os0(this.composerDataHandle.composerId, {
                    job: n.message.value.job,
                    description: n.message.value.description,
                    showNumber: n.message.value.showNumber
                  });
                  break;
                }
              case "activeBranchChange":
                {
                  const g = n.message.value.branchName;
                  if (g.length === 0) break;
                  let _ = n.message.value.path.trim() || void 0;
                  if (!_) {
                    const S = this.composerDataHandle.data.workspaceIdentifier;
                    S && Kl(S) && (_ = this.scmService.getRepository(S.uri)?.provider.rootUri?.fsPath);
                  }
                  if (!_) break;
                  const b = this.composerDataService,
                    y = nTi(this.composerDataHandle, S => b.getHandleIfLoaded(S));
                  b.updateComposerData(y, {
                    trackedGitRepos: Hae(_, g, Date.now(), y.data.trackedGitRepos)
                  });
                  break;
                }
              case void 0:
                break;
              default:
                {
                  const g = n.message;
                  break;
                }
            }
          } catch (g) {
            console.error("[AgentResponseStateMachine] Error processing update:", g);
          } finally {
            d?.dispose(), c?.[Symbol.dispose](), this.notifyAfterUpdate(), this.asyncOperationRegistry.exit(l, "capability_process_stream");
          }
        }
        async answerHostQuestion(e, n) {
          switch (n.case) {
            case "execApproval":
              return {
                case: "execApproval",
                value: await this.hostApprovalQueryHandler.handleExecApproval(e, n.value)
              };
            case "mcpElicitation":
              return {
                case: "mcpElicitation",
                value: await this.hostApprovalQueryHandler.handleMcpElicitation(e, n.value)
              };
          }
        }
        async query(e, n) {
          switch (n.query.case) {
            case "webSearchRequestQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing web search query payload");
                const r = await this.handleWebSearchRequest(i);
                return r.result.case === "approved" ? cL.webSearchApproved(n.id) : cL.webSearchRejected(n.id, r.result.value?.reason);
              }
            case "webFetchRequestQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing web fetch query payload");
                const r = await this.handleWebFetchRequest(i);
                return r.result.case === "approved" ? cL.webFetchApproved(n.id) : cL.webFetchRejected(n.id, r.result.value?.reason);
              }
            case "askQuestionInteractionQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing ask question query payload");
                const r = await this.handleAskQuestionRequest(i);
                return cL.askQuestion(n.id, r.result);
              }
            case "switchModeRequestQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing switch mode query payload");
                const r = await this.handleSwitchModeRequest(i);
                return r.result.case === "approved" ? cL.switchModeApproved(n.id) : cL.switchModeRejected(n.id, r.result.value?.reason);
              }
            case "createPlanRequestQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing create plan query payload");
                const r = await this.handleCreatePlanRequest(i);
                return cL.createPlan(n.id, r.result);
              }
            case "mcpAuthRequestQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing MCP auth query payload");
                const r = await this.handleMcpAuthRequest(i);
                return r.result.case === "approved" ? cL.mcpAuthApproved(n.id) : cL.mcpAuthRejected(n.id, r.result.value?.reason);
              }
            case "connectScmRequestQuery":
              {
                const i = n.query.value;
                if (!i) throw new Error("Missing connect SCM query payload");
                const r = await this.handleConnectScmRequest(i);
                switch (r.result.case) {
                  case "approved":
                    return cL.connectScmApproved(n.id);
                  case "failed":
                    return cL.connectScmFailed(n.id, r.result.value?.error);
                  default:
                    return cL.connectScmRejected(n.id, r.result.value?.reason);
                }
              }
            case "setupVmEnvironmentArgs":
              return cL.setupVmEnvironment(n.id, new xsi({
                result: {
                  case: "success",
                  value: new uTr({})
                }
              }));
            case "prManagementRequestQuery":
              return cL.prManagement(n.id, X2k());
            case "generateImageRequestQuery":
              return cL.generateImageApproved(n.id, n.query.value.args?.description);
            case "replaceEnvArgs":
              return cL.replaceEnv(n.id, new Nsi({
                result: {
                  case: "failure",
                  value: new mTr({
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
        async handleAskQuestionRequest(e) {
          return this.askQuestionQueryHandler.handleAskQuestionRequest(e);
        }
        async handleSwitchModeRequest(e) {
          return this.switchModeQueryHandler.handleSwitchModeRequest(e);
        }
        async handleCreatePlanRequest(e) {
          return this.createPlanQueryHandler.handleCreatePlanRequest(e);
        }
        async handleWebSearchRequest(e) {
          return this.webSearchQueryHandler.handleWebSearchRequest(e);
        }
        async handleWebFetchRequest(e) {
          return this.webFetchQueryHandler.handleWebFetchRequest(e);
        }
        async handleMcpAuthRequest(e) {
          return this.mcpAuthQueryHandler.handleMcpAuthRequest(e);
        }
        async handleConnectScmRequest(e) {
          return this.connectScmQueryHandler.handleConnectScmRequest(e);
        }