async runStep(e, t, r, n, o, s, i, a, l, c, u, d) {
          const p = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const h = HAe(p, (0, ph.VI)(e.withName("runStep")), !1),
              m = h.ctx,
              f = Bh(m);
            n.lastStepInvocationId = f, h.span.setAttribute("invocationId", f), GAe.info(m, "Running step");
            const g = performance.now(),
              y = 0 === t.steps.length,
              v = !this.responseComparisonModelStepStarted;
            this.responseComparisonModelStepStarted = !0;
            const w = new fV(BW(this.interactionListener, n.getPrivacyMode()), t, f, void 0, this.config.thinkingStyle, d?.singleMessageLoopDetection ?? Sf(this.config), this.createAfterAgentThoughtCallback(f, a)),
              b = await t.userMessage.get(m),
              _ = n.resolveStepMode(b),
              S = performance.now(),
              x = o({
                resourceAccessor: this.resourceAccessor,
                stateHandler: n,
                agentSessionId: this.config.agentSessionId,
                mcpTools: s,
                repositoryInfos: i,
                blobStore: n.getBlobStore(),
                mode: _,
                loggingContext: m,
                requestContext: a,
                fileOperationLockManager: l,
                smartModeClassifierMode: this.config.smartModeClassifierMode,
                smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
                autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
              });
            m.get(Cm)?.("toolsBuildMs", performance.now() - S);
            const k = this.promptMessageReadCache.unwrap(r.getMessages());
            if (y) {
              zAe(m, k, f);
              const e = performance.now() - g;
              TPe.histogram(m, e), m.get(km)?.(e);
            }
            CIe({
              ctx: m,
              mcpTools: s,
              requestContext: a,
              messages: k,
              selectedContext: b.selectedContext,
              userInfoDisplayOptions: this.config.userInfoDisplayOptions,
              agentTokenLimit: this.config.agentTokenLimit,
              readToolName: x.getTool("READ")?.name,
              invocationId: f,
              modelInfo: this.config.modelInfo,
              featureFlags: this.config.featureFlags,
              stateHandler: n,
              mcpMetaToolServerCount: Jme(x),
              messageTokenEstimates: this.promptMessageReadCache.tokenEstimates,
              skillCatalogToolBudget: IIe(x, this.config.userInfoDisplayOptions)
            });
            const T = await this.getUserPermissionsFileAutoRunInstructions(m, a),
              E = this.getProjectPermissionsFileAutoRunInstructions(a);
            let C,
              I,
              A,
              P = void 0 === this.config.agentResponseComparison ? void 0 : [...k],
              M = void 0 === this.config.agentResponseComparison ? void 0 : Object.freeze(fY(x.getStaticTools(), x.getDescriptionProps()));
            v && void 0 !== P && void 0 !== M && (await this.preparePendingAgentResponseComparison({
              ctx: m,
              parentInvocationId: f,
              messages: P,
              tools: M,
              privacyMode: n.getPrivacyMode()
            }));
            try {
              C = r.executeToolStream(BPe(m, d), n, w, x.getToolExecutionSet(), {
                repositoryInfos: i,
                shouldQueryProd: a.repositoryInfoShouldQueryProd,
                stateHandler: n,
                strictArgParsing: !0 === this.config.strictArgParsing,
                modelVendor: this.config.modelInfo?.vendor,
                enableToolArgPreservation: !0 === this.config.enableToolArgPreservation,
                enableHookAdditionalContext: !0 === this.config.featureFlags?.enableHookAdditionalContext,
                enableAgentStoreConflictNoticeCollector: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
                enableAgentStoreConflictNotices: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
                writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
                onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
                workspacePaths: a.env?.workspacePaths,
                userAutoRunInstructions: T,
                projectAutoRunInstructions: E,
                cursorRules: Xve(a, this.config.nonFileRules, this.config.featureFlags),
                agentSkills: a.agentSkills ?? [],
                contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
              }, w.recordToolCallResult.bind(w), x.getDescriptionProps(), 1 === this.config.maxSteps ? void 0 : async e => {
                const t = Date.now(),
                  r = x.getToolExecutionSet(),
                  o = r.modelVisibleTools.map(e => e.name),
                  s = (e ?? []).map(e => function (e, t) {
                    try {
                      const r = JSON.parse(e),
                        n = {
                          ...(r.providerOptions?.cursor?.pendingToolExecutionContracts ?? {})
                        };
                      if (Array.isArray(r.content)) for (const e of r.content) ZTe(e) && (n[e.toolCallId] = eEe({
                        toolCallId: e.toolCallId,
                        toolName: e.toolName,
                        args: e.args,
                        resolveIdentity: t.resolveIdentity,
                        toolExecutionSet: t.toolExecutionSet,
                        allowedToolNames: t.allowedToolNames
                      }));
                      const o = r.providerOptions?.cursor?.pendingToolCallStartedAtMs;
                      return r.providerOptions = {
                        ...r.providerOptions,
                        cursor: {
                          ...r.providerOptions?.cursor,
                          ...(void 0 !== t.pendingToolCallStartedAtMs ? {
                            pendingToolCallStartedAtMs: o ?? t.pendingToolCallStartedAtMs
                          } : {}),
                          pendingToolExecutionContracts: n
                        }
                      }, JSON.stringify(r);
                    } catch {
                      return e;
                    }
                  }(e, {
                    resolveIdentity: e => x.resolveToolCallIdentity(e),
                    toolExecutionSet: r,
                    allowedToolNames: o,
                    pendingToolCallStartedAtMs: t
                  }));
                if (I = s, this.config.fireAndForgetCheckpoints) A = n.computeNewStructure(m).then(async e => {
                  e.pendingToolCalls = s.map(e => br(e, Vt.CODE, "pendingToolCalls", bd.UNSPECIFIED)), c && (await c(m, e));
                }).catch(e => {
                  GAe.error(m, "Failed to persist checkpoint with pending tool calls", {
                    error: e
                  });
                });else {
                  const e = await n.computeNewStructure(m);
                  e.pendingToolCalls = s.map(e => br(e, Vt.CODE, "pendingToolCalls", bd.UNSPECIFIED)), c && (await c(m, e));
                }
              });
            } catch (e) {
              throw await this.cancelPendingAgentResponseComparison(), e;
            }
            const R = n.tokenDetails,
              O = 1 === this.config.maxSteps,
              D = n.shouldSuppressSelfSummaryAfterInputLimitFailure(R.usedTokens),
              N = !O && !n.tokenDetailsStaleAfterSummarization && !D && this.orchestrator.shouldStartBackgroundSummarization(R, r.getMessages(), m),
              F = async (e, t) => {
                const o = t ?? R;
                GAe.info(m, "[summarization-trigger] Triggering background summarization since we are below free token threshold", {
                  usedTokens: o.usedTokens,
                  maxTokens: o.maxTokens,
                  backgroundSummarizationConfig: this.config.backgroundSummarizationProps
                }), await this.orchestrator.handleSummarization(m, n, r, this.interactionListener, this.config, a, {
                  backgroundSummarizationMode: Ut.Background,
                  canStartBackgroundSummary: e,
                  launchTokenDetails: t,
                  settledMessageCount: k.length,
                  triggerReason: "approaching_token_limit",
                  currentInvocationId: f,
                  resourceAccessor: this.resourceAccessor,
                  tools: x.getStaticTools(),
                  descriptionProps: x.getDescriptionProps(),
                  extraT: {
                    repositoryInfos: i,
                    shouldQueryProd: a.repositoryInfoShouldQueryProd,
                    stateHandler: n,
                    strictArgParsing: !0 === this.config.strictArgParsing,
                    modelVendor: this.config.modelInfo?.vendor,
                    enableToolArgPreservation: !0 === this.config.enableToolArgPreservation,
                    enableHookAdditionalContext: !0 === this.config.featureFlags?.enableHookAdditionalContext,
                    enableAgentStoreConflictNoticeCollector: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
                    enableAgentStoreConflictNotices: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
                    writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
                    onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
                    workspacePaths: a.env?.workspacePaths,
                    userAutoRunInstructions: T,
                    projectAutoRunInstructions: E,
                    cursorRules: Xve(a, this.config.nonFileRules, this.config.featureFlags),
                    agentSkills: a.agentSkills ?? []
                  },
                  automationTriggerContext: this.getAutomationTriggerContext(r.getMessages())
                });
              };
            N && (await F());
            let L,
              U = !1;
            const B = e => {
                GAe.warn(m, "Failed to start response-time background summarization", {
                  error: e
                });
              },
              $ = C.extendedUsage.then(e => {
                const t = this.config.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization,
                  r = () => !U && !m.signal.aborted && !O && null === n.backgroundSummarizationPromiseInfo && (this.config.selfSummaryConfig?.canUseSelfSummary?.() ?? !1) && this.config.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization === t && !n.shouldSuppressSelfSummaryAfterInputLimitFailure(e.inputTokens + e.outputTokens) && jt(e.inputTokens, e.maxTokens, {
                    usedTokensThresholdToStartBackgroundSummarization: t
                  });
                if (r()) return L = F(r, {
                  usedTokens: e.inputTokens + e.outputTokens,
                  maxTokens: e.maxTokens
                }).catch(B), L;
              }).catch(B);
            let q, j, J, z;
            try {
              [q, j, J, z] = await Promise.all([C.response, C.extendedUsage, C.usage, C.invocationId, w.consumeStream(m, this.tapAgentResponseComparisonWarmup(m, C.fullStream, P, M), t), $]);
            } catch (e) {
              throw U = !0, await this.cancelPendingAgentResponseComparison(), e instanceof Ke && void 0 !== I && (await A, await this.checkpointToolResultsCompletedBeforeDeferral({
                ctx: m,
                stateHandler: n,
                pendingToolCalls: I,
                completedToolResults: uTe(e),
                onStateUpdate: c
              })), e;
            } finally {
              U = !0, await L;
            }
            z !== f && GAe.error(m, "Invocation ID mismatch. Bug in executeToolStream", void 0, {
              initialInvocationId: f,
              finalInvocationId: z
            }), GAe.debug(m, "Setting token details for client token ring", {
              usedTokens: J.totalTokens,
              maxTokens: j.maxTokens,
              inputTokens: j.inputTokens,
              outputTokens: j.outputTokens,
              cacheReadTokens: j.cacheReadTokens,
              cacheWriteTokens: j.cacheWriteTokens
            });
            const H = SIe(m, this.config, n, {
              messages: k,
              tools: x.getStaticTools(),
              descriptionProps: x.getDescriptionProps(),
              totalUsedTokens: J.totalTokens,
              maxTokens: j.maxTokens
            });
            if (n.setTokenDetails(sH(n.getPrivacyMode(), {
              usedTokens: J.totalTokens,
              maxTokens: j.maxTokens,
              breakdown: H.breakdown,
              promptContextUsageTree: H.promptContextUsageTree
            })), q.error || m.signal.aborted) {
              if (await this.cancelPendingAgentResponseComparison(), !0 !== this.config.skipErrorStateCheckpoint && !UPe(q.error, d)) {
                t.appendPromptMessages(Nr(q.messages, n.getPrivacyMode()));
                const e = await n.computeNewStructure(m);
                c && (await c(m, e));
              }
              throw q.error ?? new Mh("User aborted request", Ih.Canceled);
            }
            n.addTurnUsage({
              inputTokens: j.inputTokens,
              outputTokens: j.outputTokens,
              cacheReadTokens: j.cacheReadTokens,
              cacheWriteTokens: j.cacheWriteTokens,
              reasoningTokens: j.reasoningTokens
            }), this.longReasoningStepAttemptUsage = {
              reasoningTokens: j.reasoningTokens
            };
            const W = nPe(q.messages),
              G = void 0 !== x.getTool("SEND_MESSAGE"),
              Y = XV(n),
              V = G && j_e(k),
              K = W ? void 0 : await this.replyToMessageSender(m, t, b),
              Z = !0 === K?.answered;
            if (await this.maybeRetryProjectCoordinatorWithoutSendMessage({
              ctx: m,
              turn: t,
              hasToolCall: W,
              hasSendMessageCapability: G,
              isProjectCoordinator: Y,
              isSimulatedUserMessage: !0 === b.isSimulatedMsg,
              visibilityReminderAlreadyInjected: V,
              replyToMessageSender: K,
              mode: _,
              stoppedStep: {
                messages: q.messages,
                privacyMode: n.getPrivacyMode()
              },
              maxOutputTokenRetryDebug: d
            }), !W && void 0 !== P && void 0 !== M) try {
              await this.enqueueAgentResponseComparisonIfEligible({
                ctx: m,
                parentInvocationId: z,
                responseMessages: q.messages,
                messages: P,
                tools: M,
                privacyMode: n.getPrivacyMode()
              });
            } finally {
              P = void 0, M = void 0;
            }
            if (j) {
              let e = "userMessage";
              for (const t of q.messages) if ("assistant" === t.role && Array.isArray(t.content)) {
                for (const r of t.content) if ("tool-call" === r.type) {
                  e = r.toolName;
                  break;
                }
                if ("userMessage" !== e) break;
              }
              const r = {
                toolCallName: e
              };
              VPe.histogram(m, j.outputTokens, r), KPe.histogram(m, j.cacheWriteTokens, r);
              let n = "userMessage";
              if (t.steps.length > 0) {
                const e = t.steps[t.steps.length - 1],
                  r = await e.get(m);
                if ("toolCall" === r.message.case) {
                  const e = r.message.value.tool.case;
                  void 0 !== e && (n = e.replace("ToolCall", "").replace(/_/g, "-"));
                }
              }
              const o = {
                toolCallName: n
              };
              ZPe.histogram(m, j.inputTokens, o), XPe.histogram(m, j.cacheReadTokens, o);
            }
            const Q = G && Y && (t.hasSendMessageCall() || V || !0 === b.isSimulatedMsg),
              ee = d?.emptyResponseRetryTurnBudget;
            if (!W && GPe(q.messages)) {
              const e = r.getMessages(),
                t = x.getTool("TASK")?.name ?? (void 0 !== this.config.modelInfo ? oZ(this.config.modelInfo) : void 0),
                o = Fr(e, Zt.UNSAFE_ALWAYS_ALLOWED),
                s = function (e, t, r) {
                  if (void 0 === t) return !1;
                  const n = e.at(-1);
                  if ("assistant" !== n?.role || !Array.isArray(n.content)) return !1;
                  for (const e of n.content) if ("tool-call" === e?.type) {
                    if (e.toolName === t) return !0;
                    if ("TASK" === r?.resolveToolCallIdentity({
                      toolName: e.toolName,
                      args: e.args
                    })?.toolIdentifier) return !0;
                  }
                  return !1;
                }(o, t, x),
                i = e.length,
                a = e.at(-1),
                l = a?.role ?? "unknown";
              let c = 0;
              for (const e of q.messages) if ("assistant" === e.role && Array.isArray(e.content)) for (const t of e.content) "reasoning" === t.type && "text" in t && "string" == typeof t.text && (c += t.text.length);
              const p = {
                outputTokens: j.outputTokens,
                inputTokens: j.inputTokens,
                invocationId: f,
                earlyStopDebug: {
                  hasThinkingContent: c > 0,
                  thinkingChars: c,
                  lastExecutorMsgRole: l,
                  executorMessageCount: i,
                  previousQueuedMessageSource: u ?? "none",
                  actionClass: this.actionClass,
                  maxOutputTokenRetry: d ?? {
                    didAddOutputTokenReminder: !1,
                    outputTokenLimitRetryCount: 0
                  }
                }
              };
              let h;
              "assistant" === l && GAe.warn(m, "nal.empty_response.sent_assistant_message", p), "tool" === l && GAe.warn(m, "nal.empty_response.sent_tool", p), c > 0 && GAe.warn(m, "nal.empty_response.received_only_thinking", p), 0 === j.outputTokens && GAe.warn(m, "nal.empty_response.received_no_output_tokens", p), GAe.warn(m, "nal.empty_response", p), h = void 0 !== this.emptyResponseRetryAction ? this.emptyResponseRetryAction : "tool" === l ? "retry_tool_result" : "user" === l ? "retry_user_msg" : 0 === j.outputTokens ? "retry_no_output_tokens" : c > 0 ? "retry_thinking_only" : "fallthrough";
              const g = void 0 === a ? void 0 : Fr([a], Zt.UNSAFE_ALWAYS_ALLOWED)[0],
                y = "retry_user_msg" === h && void 0 !== g && pK(g) && !(void 0 !== gK(g)),
                v = function (e) {
                  for (let t = e.length - 1; t >= 0; t -= 1) {
                    const r = e[t];
                    if ("tool" !== r?.role) break;
                    const n = r.providerOptions?.cursor?.highLevelToolCallResult;
                    if (!1 !== n?.isError) return !0;
                  }
                  return !1;
                }(o),
                w = !0 === this.config.featureFlags?.enableEmptyResponseRetry,
                b = !0 === this.config.featureFlags?.glassMetaParentAgent,
                S = _ === X.xyI.MULTITASK,
                k = !0 === d?.didRetryAfterEmptyResponse,
                T = (d?.retryLoopIteration ?? 0) >= WPe - 1,
                E = ee?.retriesUsed ?? 0,
                C = void 0 !== ee && E >= 3,
                I = w && !b && !S && !k && !T && !C && !y && !Q && !Z && void 0 === this.emptyResponseRetryAction && "fallthrough" !== h,
                A = "retry_user_msg" !== h && !s,
                P = {
                  retryAction: h,
                  isRetryEnabled: w,
                  isMetaParentAgent: b,
                  isMultitaskMode: S,
                  isTrailingTaskToolCall: s,
                  isTrailingNotificationUserMsg: y,
                  hasSendMessageCapability: G,
                  hasTrailingToolFailure: v,
                  sendMessageCallRequirementSatisfied: Q,
                  repliedToMessageSender: Z,
                  alreadyRetried: k,
                  isLastRetryLoopIteration: T,
                  turnRetriesUsed: E,
                  turnBudgetExhausted: C,
                  maxEmptyResponseRetriesPerTurn: 3
                };
              if (GAe.warn(m, "nal.empty_response.retry_dry_run", {
                ...p,
                retryInfo: P,
                shouldRetry: I
              }), OPe.increment(m, 1, {
                retryAction: h,
                didRetry: I ? "true" : "false"
              }), I) throw await this.cancelPendingAgentResponseComparison(), new jPe(h, A, void 0, s ? void 0 : {
                messages: q.messages,
                privacyMode: n.getPrivacyMode()
              });
              C && GAe.warn(m, "nal.empty_response.turn_budget_exceeded", {
                ...p,
                retryInfo: P
              }), GAe.warn(m, "nal.empty_response.did_not_retry", {
                ...p,
                retryInfo: P
              });
            }
            return {
              hasToolCall: W,
              responseMessages: q.messages
            };
          } catch (e) {
            p.error = e, p.hasError = !0;
          } finally {
            WAe(p);
          }
        }
        async runWithMaxTokensRetry(e, t, r, n, o) {
          const s = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = HAe(s, (0, ph.VI)(e.withName("runWithMaxTokensRetry")), !1).ctx;
            let l,
              c,
              u,
              d = !1,
              p = 0,
              h = !1,
              m = !1,
              f = !1;
            const g = Sf(this.config),
              y = "retry_once" === g?.responseAction,
              v = e => {
                void 0 !== l && void 0 !== c && _f(g?.reporting, {
                  loopKind: l,
                  evidenceFingerprint: c,
                  mitigation: "single_message_retry",
                  stage: e
                });
              },
              w = (e, t) => function (e, t, r, n) {
                NPe.increment(e, 1, {
                  outcome: t,
                  loop_kind: r ?? "unknown",
                  looped_again_action: n
                });
              }(a, e, t, g?.loopedAgainAction ?? "fail"),
              b = void 0 !== o && o.repliesKept < 1;
            for (let e = 0; e < WPe; e++) {
              let s;
              const _ = {
                didAddOutputTokenReminder: d,
                outputTokenLimitRetryCount: p,
                didRetryAfterEmptyResponse: m,
                didRetryAfterProviderDecodeError: f,
                retryLoopIteration: e,
                emptyResponseRetryTurnBudget: n,
                singleMessageLoopDetection: h && b && "keep" === g?.loopedAgainAction ? $Pe(g, e => {
                  s ??= e;
                }) : g
              };
              try {
                const e = await r(a, _);
                return void 0 !== s ? (void 0 !== o && (o.repliesKept += 1), w("kept", s.loopKind), v("kept"), zm(a, VAe.applied(void 0, {
                  log: {
                    loop_kind: s.loopKind
                  }
                })), GAe.warn(a, "Single-message loop detected again after retry; keeping the reply", {
                  loopKind: s.loopKind,
                  repetitions: s.repetitions,
                  period: s.period
                })) : h && w("recovered", l), f && LPe(a, "recovered"), e;
              } catch (e) {
                if (void 0 !== s && (e instanceof jc || e instanceof jPe && !m || UPe(e, _))) throw w("looped_again", s.loopKind), v("looped_again"), GAe.warn(a, "Single-message loop detected again after retry", {
                  loopKind: s.loopKind,
                  repetitions: s.repetitions,
                  period: s.period
                }), new xf({
                  loopType: "singleMessage",
                  loopKind: s.loopKind,
                  repetitions: s.repetitions,
                  period: s.period,
                  evidenceFingerprint: s.evidenceFingerprint
                });
                if (e instanceof jc) p += 1, d ? GAe.info(a, "Hit max tokens error, but already added reminder") : (d = !0, t.appendMessages(Nr([{
                  role: "user",
                  content: "<system_reminder>Your response was cut off because it exceeded the output token limit. Please break your work into smaller pieces. Continue from where you left off.</system_reminder>"
                }], bd.UNSPECIFIED)), GAe.info(a, "Hit max tokens error, added reminder"));else if (e instanceof jPe && !m) {
                  m = !0, void 0 !== n && (n.retriesUsed += 1);
                  const r = void 0 !== e.stoppedStep && !0 === this.config.featureFlags?.emptyResponseRetryKeepsStoppedStep && (!GPe(i = e.stoppedStep.messages) || i.some(e => "assistant" === e.role && Array.isArray(e.content) && e.content.some(e => "reasoning" === e.type && e.text.trim().length > 0))) ? e.stoppedStep : void 0;
                  if (void 0 !== r && t.appendMessages(Nr(r.messages, r.privacyMode)), e.needsContinuationMessage || void 0 !== r) {
                    const r = e.continuationMessage ?? ("retry_missing_send_message" === e.retryAction ? J_e() : {
                      role: "user",
                      content: "<system_reminder>Please continue. Respond to the user or make tool calls.</system_reminder>"
                    });
                    t.appendMessages(Nr([r], bd.UNSPECIFIED));
                  }
                  GAe.info(a, "nal.empty_response.retrying", {
                    retryAction: e.retryAction,
                    needsContinuationMessage: e.needsContinuationMessage,
                    keptStoppedStep: void 0 !== r,
                    turnRetriesUsed: n?.retriesUsed,
                    maxEmptyResponseRetriesPerTurn: 3
                  });
                } else if (y && e instanceof xf && "singleMessage" === e.loopType) {
                  if (h) throw w("looped_again", e.singleMessageLoopKind), v("looped_again"), l = e.singleMessageLoopKind, GAe.warn(a, "Single-message loop detected again after retry", {
                    loopKind: e.singleMessageLoopKind,
                    repetitions: e.repetitions,
                    period: e.period
                  }), e;
                  h = !0, l = e.singleMessageLoopKind, c = e.evidenceFingerprint, w("retried", l), v("applied"), zm(a, YAe.applied(void 0, {
                    log: {
                      loop_kind: l ?? "single_message_multi_line"
                    }
                  }));
                  const r = Of({
                    kind: e.singleMessageLoopKind ?? "single_message_multi_line"
                  });
                  t.appendMessages(Nr([r], bd.UNSPECIFIED)), GAe.info(a, "Single-message loop detected, added reminder and retrying", {
                    loopKind: e.singleMessageLoopKind,
                    repetitions: e.repetitions,
                    period: e.period
                  });
                } else {
                  if (!UPe(e, _)) throw gd(e) && LPe(a, f ? "failed_again" : "ineligible"), h && v("failed"), e;
                  f = !0, LPe(a, "retried"), GAe.info(a, "Provider rejected sampled output before any tool ran; retrying step");
                }
                u = e;
              }
            }
            throw h && (w("exhausted", l), v("exhausted")), new JPe("step-retries", {
              cause: u
            });
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            WAe(s);
          }
          var i;
        }