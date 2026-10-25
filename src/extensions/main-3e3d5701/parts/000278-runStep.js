async runStep(e, t, r, n, s, o, i, a, c, l, u, d) {
          const p = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const m = Nce(p, (0, Ju.VI)(e.withName("runStep")), !1),
              h = m.ctx,
              f = id(h);
            n.lastStepInvocationId = f, m.span.setAttribute("invocationId", f), Uce.info(h, "Running step");
            const g = performance.now(),
              y = 0 === t.steps.length,
              w = !this.responseComparisonModelStepStarted;
            this.responseComparisonModelStepStarted = !0;
            const v = new RW(yG(this.interactionListener, n.getPrivacyMode()), t, f, void 0, this.config.thinkingStyle, d?.singleMessageLoopDetection ?? Fp(this.config), this.createAfterAgentThoughtCallback(f, a)),
              _ = await t.userMessage.get(h),
              b = n.resolveStepMode(_),
              S = performance.now(),
              k = s({
                resourceAccessor: this.resourceAccessor,
                stateHandler: n,
                agentSessionId: this.config.agentSessionId,
                mcpTools: o,
                repositoryInfos: i,
                blobStore: n.getBlobStore(),
                mode: b,
                loggingContext: h,
                requestContext: a,
                fileOperationLockManager: c,
                smartModeClassifierMode: this.config.smartModeClassifierMode,
                smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
                autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
              });
            h.get(Kd)?.("toolsBuildMs", performance.now() - S);
            const x = this.promptMessageReadCache.unwrap(r.getMessages());
            if (y) {
              qce(h, x, f);
              const e = performance.now() - g;
              wle.histogram(h, e), h.get(zd)?.(e);
            }
            yae({
              ctx: h,
              mcpTools: o,
              requestContext: a,
              messages: x,
              selectedContext: _.selectedContext,
              userInfoDisplayOptions: this.config.userInfoDisplayOptions,
              agentTokenLimit: this.config.agentTokenLimit,
              readToolName: k.getTool("READ")?.name,
              invocationId: f,
              modelInfo: this.config.modelInfo,
              featureFlags: this.config.featureFlags,
              stateHandler: n,
              mcpMetaToolServerCount: E2(k),
              messageTokenEstimates: this.promptMessageReadCache.tokenEstimates,
              skillCatalogToolBudget: wae(k, this.config.userInfoDisplayOptions)
            });
            const E = await this.getUserPermissionsFileAutoRunInstructions(h, a),
              I = this.getProjectPermissionsFileAutoRunInstructions(a);
            let T,
              C,
              P,
              A = void 0 === this.config.agentResponseComparison ? void 0 : [...x],
              R = void 0 === this.config.agentResponseComparison ? void 0 : Object.freeze(Rz(k.getStaticTools(), k.getDescriptionProps()));
            w && void 0 !== A && void 0 !== R && (await this.preparePendingAgentResponseComparison({
              ctx: h,
              parentInvocationId: f,
              messages: A,
              tools: R,
              privacyMode: n.getPrivacyMode()
            }));
            try {
              T = r.executeToolStream(Mle(h, d), n, v, k.getToolExecutionSet(), {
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
                userAutoRunInstructions: E,
                projectAutoRunInstructions: I,
                cursorRules: D9(a, this.config.nonFileRules, this.config.featureFlags),
                agentSkills: a.agentSkills ?? [],
                contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
              }, v.recordToolCallResult.bind(v), k.getDescriptionProps(), 1 === this.config.maxSteps ? void 0 : async e => {
                const t = Date.now(),
                  r = k.getToolExecutionSet(),
                  s = r.modelVisibleTools.map(e => e.name),
                  o = (e ?? []).map(e => function (e, t) {
                    try {
                      const r = JSON.parse(e),
                        n = {
                          ...(r.providerOptions?.cursor?.pendingToolExecutionContracts ?? {})
                        };
                      if (Array.isArray(r.content)) for (const e of r.content) Nse(e) && (n[e.toolCallId] = Lse({
                        toolCallId: e.toolCallId,
                        toolName: e.toolName,
                        args: e.args,
                        resolveIdentity: t.resolveIdentity,
                        toolExecutionSet: t.toolExecutionSet,
                        allowedToolNames: t.allowedToolNames
                      }));
                      const s = r.providerOptions?.cursor?.pendingToolCallStartedAtMs;
                      return r.providerOptions = {
                        ...r.providerOptions,
                        cursor: {
                          ...r.providerOptions?.cursor,
                          ...(void 0 !== t.pendingToolCallStartedAtMs ? {
                            pendingToolCallStartedAtMs: s ?? t.pendingToolCallStartedAtMs
                          } : {}),
                          pendingToolExecutionContracts: n
                        }
                      }, JSON.stringify(r);
                    } catch {
                      return e;
                    }
                  }(e, {
                    resolveIdentity: e => k.resolveToolCallIdentity(e),
                    toolExecutionSet: r,
                    allowedToolNames: s,
                    pendingToolCallStartedAtMs: t
                  }));
                if (C = o, this.config.fireAndForgetCheckpoints) P = n.computeNewStructure(h).then(async e => {
                  e.pendingToolCalls = o.map(e => bt(e, Ye.CODE, "pendingToolCalls", Vc.Y.UNSPECIFIED)), l && (await l(h, e));
                }).catch(e => {
                  Uce.error(h, "Failed to persist checkpoint with pending tool calls", {
                    error: e
                  });
                });else {
                  const e = await n.computeNewStructure(h);
                  e.pendingToolCalls = o.map(e => bt(e, Ye.CODE, "pendingToolCalls", Vc.Y.UNSPECIFIED)), l && (await l(h, e));
                }
              });
            } catch (e) {
              throw await this.cancelPendingAgentResponseComparison(), e;
            }
            const M = n.tokenDetails,
              J = 1 === this.config.maxSteps,
              O = n.shouldSuppressSelfSummaryAfterInputLimitFailure(M.usedTokens),
              B = !J && !n.tokenDetailsStaleAfterSummarization && !O && this.orchestrator.shouldStartBackgroundSummarization(M, r.getMessages(), h),
              D = async (e, t) => {
                const s = t ?? M;
                Uce.info(h, "[summarization-trigger] Triggering background summarization since we are below free token threshold", {
                  usedTokens: s.usedTokens,
                  maxTokens: s.maxTokens,
                  backgroundSummarizationConfig: this.config.backgroundSummarizationProps
                }), await this.orchestrator.handleSummarization(h, n, r, this.interactionListener, this.config, a, {
                  backgroundSummarizationMode: Fe.Background,
                  canStartBackgroundSummary: e,
                  launchTokenDetails: t,
                  settledMessageCount: x.length,
                  triggerReason: "approaching_token_limit",
                  currentInvocationId: f,
                  resourceAccessor: this.resourceAccessor,
                  tools: k.getStaticTools(),
                  descriptionProps: k.getDescriptionProps(),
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
                    userAutoRunInstructions: E,
                    projectAutoRunInstructions: I,
                    cursorRules: D9(a, this.config.nonFileRules, this.config.featureFlags),
                    agentSkills: a.agentSkills ?? []
                  },
                  automationTriggerContext: this.getAutomationTriggerContext(r.getMessages())
                });
              };
            B && (await D());
            let q,
              N = !1;
            const F = e => {
                Uce.warn(h, "Failed to start response-time background summarization", {
                  error: e
                });
              },
              U = T.extendedUsage.then(e => {
                const t = this.config.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization,
                  r = () => !N && !h.signal.aborted && !J && null === n.backgroundSummarizationPromiseInfo && (this.config.selfSummaryConfig?.canUseSelfSummary?.() ?? !1) && this.config.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization === t && !n.shouldSuppressSelfSummaryAfterInputLimitFailure(e.inputTokens + e.outputTokens) && je(e.inputTokens, e.maxTokens, {
                    usedTokensThresholdToStartBackgroundSummarization: t
                  });
                if (r()) return q = D(r, {
                  usedTokens: e.inputTokens + e.outputTokens,
                  maxTokens: e.maxTokens
                }).catch(F), q;
              }).catch(F);
            let $, j, G, z;
            try {
              [$, j, G, z] = await Promise.all([T.response, T.extendedUsage, T.usage, T.invocationId, v.consumeStream(h, this.tapAgentResponseComparisonWarmup(h, T.fullStream, A, R), t), U]);
            } catch (e) {
              throw N = !0, await this.cancelPendingAgentResponseComparison(), e instanceof Q && void 0 !== C && (await P, await this.checkpointToolResultsCompletedBeforeDeferral({
                ctx: h,
                stateHandler: n,
                pendingToolCalls: C,
                completedToolResults: Qne(e),
                onStateUpdate: l
              })), e;
            } finally {
              N = !0, await q;
            }
            z !== f && Uce.error(h, "Invocation ID mismatch. Bug in executeToolStream", void 0, {
              initialInvocationId: f,
              finalInvocationId: z
            }), Uce.debug(h, "Setting token details for client token ring", {
              usedTokens: G.totalTokens,
              maxTokens: j.maxTokens,
              inputTokens: j.inputTokens,
              outputTokens: j.outputTokens,
              cacheReadTokens: j.cacheReadTokens,
              cacheWriteTokens: j.cacheWriteTokens
            });
            const W = pae(h, this.config, n, {
              messages: x,
              tools: k.getStaticTools(),
              descriptionProps: k.getDescriptionProps(),
              totalUsedTokens: G.totalTokens,
              maxTokens: j.maxTokens
            });
            if (n.setTokenDetails(q$(n.getPrivacyMode(), {
              usedTokens: G.totalTokens,
              maxTokens: j.maxTokens,
              breakdown: W.breakdown,
              promptContextUsageTree: W.promptContextUsageTree
            })), $.error || h.signal.aborted) {
              if (await this.cancelPendingAgentResponseComparison(), !0 !== this.config.skipErrorStateCheckpoint && !Rle($.error, d)) {
                t.appendPromptMessages(Dt($.messages, n.getPrivacyMode()));
                const e = await n.computeNewStructure(h);
                l && (await l(h, e));
              }
              throw $.error ?? new Qu.T("User aborted request", Xu.C.Canceled);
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
            const H = Yce($.messages),
              K = void 0 !== k.getTool("SEND_MESSAGE"),
              V = hH(n),
              Y = K && Tee(x),
              X = H ? void 0 : await this.replyToMessageSender(h, t, _),
              Z = !0 === X?.answered;
            if (await this.maybeRetryProjectCoordinatorWithoutSendMessage({
              ctx: h,
              turn: t,
              hasToolCall: H,
              hasSendMessageCapability: K,
              isProjectCoordinator: V,
              isSimulatedUserMessage: !0 === _.isSimulatedMsg,
              visibilityReminderAlreadyInjected: Y,
              replyToMessageSender: X,
              mode: b,
              stoppedStep: {
                messages: $.messages,
                privacyMode: n.getPrivacyMode()
              },
              maxOutputTokenRetryDebug: d
            }), !H && void 0 !== A && void 0 !== R) try {
              await this.enqueueAgentResponseComparisonIfEligible({
                ctx: h,
                parentInvocationId: z,
                responseMessages: $.messages,
                messages: A,
                tools: R,
                privacyMode: n.getPrivacyMode()
              });
            } finally {
              A = void 0, R = void 0;
            }
            if (j) {
              let e = "userMessage";
              for (const t of $.messages) if ("assistant" === t.role && Array.isArray(t.content)) {
                for (const r of t.content) if ("tool-call" === r.type) {
                  e = r.toolName;
                  break;
                }
                if ("userMessage" !== e) break;
              }
              const r = {
                toolCallName: e
              };
              $le.histogram(h, j.outputTokens, r), jle.histogram(h, j.cacheWriteTokens, r);
              let n = "userMessage";
              if (t.steps.length > 0) {
                const e = t.steps[t.steps.length - 1],
                  r = await e.get(h);
                if ("toolCall" === r.message.case) {
                  const e = r.message.value.tool.case;
                  void 0 !== e && (n = e.replace("ToolCall", "").replace(/_/g, "-"));
                }
              }
              const s = {
                toolCallName: n
              };
              Gle.histogram(h, j.inputTokens, s), zle.histogram(h, j.cacheReadTokens, s);
            }
            const ee = K && V && (t.hasSendMessageCall() || Y || !0 === _.isSimulatedMsg),
              te = d?.emptyResponseRetryTurnBudget;
            if (!H && Ule($.messages)) {
              const e = r.getMessages(),
                t = k.getTool("TASK")?.name ?? (void 0 !== this.config.modelInfo ? bK(this.config.modelInfo) : void 0),
                s = qt(e, Xe.UNSAFE_ALWAYS_ALLOWED),
                o = function (e, t, r) {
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
                }(s, t, k),
                i = e.length,
                a = e.at(-1),
                c = a?.role ?? "unknown";
              let l = 0;
              for (const e of $.messages) if ("assistant" === e.role && Array.isArray(e.content)) for (const t of e.content) "reasoning" === t.type && "text" in t && "string" == typeof t.text && (l += t.text.length);
              const p = {
                outputTokens: j.outputTokens,
                inputTokens: j.inputTokens,
                invocationId: f,
                earlyStopDebug: {
                  hasThinkingContent: l > 0,
                  thinkingChars: l,
                  lastExecutorMsgRole: c,
                  executorMessageCount: i,
                  previousQueuedMessageSource: u ?? "none",
                  actionClass: this.actionClass,
                  maxOutputTokenRetry: d ?? {
                    didAddOutputTokenReminder: !1,
                    outputTokenLimitRetryCount: 0
                  }
                }
              };
              let m;
              "assistant" === c && Uce.warn(h, "nal.empty_response.sent_assistant_message", p), "tool" === c && Uce.warn(h, "nal.empty_response.sent_tool", p), l > 0 && Uce.warn(h, "nal.empty_response.received_only_thinking", p), 0 === j.outputTokens && Uce.warn(h, "nal.empty_response.received_no_output_tokens", p), Uce.warn(h, "nal.empty_response", p), m = void 0 !== this.emptyResponseRetryAction ? this.emptyResponseRetryAction : "tool" === c ? "retry_tool_result" : "user" === c ? "retry_user_msg" : 0 === j.outputTokens ? "retry_no_output_tokens" : l > 0 ? "retry_thinking_only" : "fallthrough";
              const g = void 0 === a ? void 0 : qt([a], Xe.UNSAFE_ALWAYS_ALLOWED)[0],
                y = "retry_user_msg" === m && void 0 !== g && CH(g) && !(void 0 !== MH(g)),
                w = function (e) {
                  for (let t = e.length - 1; t >= 0; t -= 1) {
                    const r = e[t];
                    if ("tool" !== r?.role) break;
                    const n = r.providerOptions?.cursor?.highLevelToolCallResult;
                    if (!1 !== n?.isError) return !0;
                  }
                  return !1;
                }(s),
                v = !0 === this.config.featureFlags?.enableEmptyResponseRetry,
                _ = !0 === this.config.featureFlags?.glassMetaParentAgent,
                S = b === L.xyI.MULTITASK,
                x = !0 === d?.didRetryAfterEmptyResponse,
                E = (d?.retryLoopIteration ?? 0) >= Fle - 1,
                I = te?.retriesUsed ?? 0,
                T = void 0 !== te && I >= 3,
                C = v && !_ && !S && !x && !E && !T && !y && !ee && !Z && void 0 === this.emptyResponseRetryAction && "fallthrough" !== m,
                P = "retry_user_msg" !== m && !o,
                A = {
                  retryAction: m,
                  isRetryEnabled: v,
                  isMetaParentAgent: _,
                  isMultitaskMode: S,
                  isTrailingTaskToolCall: o,
                  isTrailingNotificationUserMsg: y,
                  hasSendMessageCapability: K,
                  hasTrailingToolFailure: w,
                  sendMessageCallRequirementSatisfied: ee,
                  repliedToMessageSender: Z,
                  alreadyRetried: x,
                  isLastRetryLoopIteration: E,
                  turnRetriesUsed: I,
                  turnBudgetExhausted: T,
                  maxEmptyResponseRetriesPerTurn: 3
                };
              if (Uce.warn(h, "nal.empty_response.retry_dry_run", {
                ...p,
                retryInfo: A,
                shouldRetry: C
              }), Ile.increment(h, 1, {
                retryAction: m,
                didRetry: C ? "true" : "false"
              }), C) throw await this.cancelPendingAgentResponseComparison(), new Ble(m, P, void 0, o ? void 0 : {
                messages: $.messages,
                privacyMode: n.getPrivacyMode()
              });
              T && Uce.warn(h, "nal.empty_response.turn_budget_exceeded", {
                ...p,
                retryInfo: A
              }), Uce.warn(h, "nal.empty_response.did_not_retry", {
                ...p,
                retryInfo: A
              });
            }
            return {
              hasToolCall: H,
              responseMessages: $.messages
            };
          } catch (e) {
            p.error = e, p.hasError = !0;
          } finally {
            Fce(p);
          }
        }
        async runWithMaxTokensRetry(e, t, r, n, s) {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = Nce(o, (0, Ju.VI)(e.withName("runWithMaxTokensRetry")), !1).ctx;
            let c,
              l,
              u,
              d = !1,
              p = 0,
              m = !1,
              h = !1,
              f = !1;
            const g = Fp(this.config),
              y = "retry_once" === g?.responseAction,
              w = e => {
                void 0 !== c && void 0 !== l && Np(g?.reporting, {
                  loopKind: c,
                  evidenceFingerprint: l,
                  mitigation: "single_message_retry",
                  stage: e
                });
              },
              v = (e, t) => function (e, t, r, n) {
                Cle.increment(e, 1, {
                  outcome: t,
                  loop_kind: r ?? "unknown",
                  looped_again_action: n
                });
              }(a, e, t, g?.loopedAgainAction ?? "fail"),
              _ = void 0 !== s && s.repliesKept < 1;
            for (let e = 0; e < Fle; e++) {
              let o;
              const b = {
                didAddOutputTokenReminder: d,
                outputTokenLimitRetryCount: p,
                didRetryAfterEmptyResponse: h,
                didRetryAfterProviderDecodeError: f,
                retryLoopIteration: e,
                emptyResponseRetryTurnBudget: n,
                singleMessageLoopDetection: m && _ && "keep" === g?.loopedAgainAction ? Jle(g, e => {
                  o ??= e;
                }) : g
              };
              try {
                const e = await r(a, b);
                return void 0 !== o ? (void 0 !== s && (s.repliesKept += 1), v("kept", o.loopKind), w("kept"), dp(a, $ce.applied(void 0, {
                  log: {
                    loop_kind: o.loopKind
                  }
                })), Uce.warn(a, "Single-message loop detected again after retry; keeping the reply", {
                  loopKind: o.loopKind,
                  repetitions: o.repetitions,
                  period: o.period
                })) : m && v("recovered", c), f && Ale(a, "recovered"), e;
              } catch (e) {
                if (void 0 !== o && (e instanceof ic || e instanceof Ble && !h || Rle(e, b))) throw v("looped_again", o.loopKind), w("looped_again"), Uce.warn(a, "Single-message loop detected again after retry", {
                  loopKind: o.loopKind,
                  repetitions: o.repetitions,
                  period: o.period
                }), new Up({
                  loopType: "singleMessage",
                  loopKind: o.loopKind,
                  repetitions: o.repetitions,
                  period: o.period,
                  evidenceFingerprint: o.evidenceFingerprint
                });
                if (e instanceof ic) p += 1, d ? Uce.info(a, "Hit max tokens error, but already added reminder") : (d = !0, t.appendMessages(Dt([{
                  role: "user",
                  content: "<system_reminder>Your response was cut off because it exceeded the output token limit. Please break your work into smaller pieces. Continue from where you left off.</system_reminder>"
                }], Vc.Y.UNSPECIFIED)), Uce.info(a, "Hit max tokens error, added reminder"));else if (e instanceof Ble && !h) {
                  h = !0, void 0 !== n && (n.retriesUsed += 1);
                  const r = void 0 !== e.stoppedStep && !0 === this.config.featureFlags?.emptyResponseRetryKeepsStoppedStep && (!Ule(i = e.stoppedStep.messages) || i.some(e => "assistant" === e.role && Array.isArray(e.content) && e.content.some(e => "reasoning" === e.type && e.text.trim().length > 0))) ? e.stoppedStep : void 0;
                  if (void 0 !== r && t.appendMessages(Dt(r.messages, r.privacyMode)), e.needsContinuationMessage || void 0 !== r) {
                    const r = e.continuationMessage ?? ("retry_missing_send_message" === e.retryAction ? Cee() : {
                      role: "user",
                      content: "<system_reminder>Please continue. Respond to the user or make tool calls.</system_reminder>"
                    });
                    t.appendMessages(Dt([r], Vc.Y.UNSPECIFIED));
                  }
                  Uce.info(a, "nal.empty_response.retrying", {
                    retryAction: e.retryAction,
                    needsContinuationMessage: e.needsContinuationMessage,
                    keptStoppedStep: void 0 !== r,
                    turnRetriesUsed: n?.retriesUsed,
                    maxEmptyResponseRetriesPerTurn: 3
                  });
                } else if (y && e instanceof Up && "singleMessage" === e.loopType) {
                  if (m) throw v("looped_again", e.singleMessageLoopKind), w("looped_again"), c = e.singleMessageLoopKind, Uce.warn(a, "Single-message loop detected again after retry", {
                    loopKind: e.singleMessageLoopKind,
                    repetitions: e.repetitions,
                    period: e.period
                  }), e;
                  m = !0, c = e.singleMessageLoopKind, l = e.evidenceFingerprint, v("retried", c), w("applied"), dp(a, Lce.applied(void 0, {
                    log: {
                      loop_kind: c ?? "single_message_multi_line"
                    }
                  }));
                  const r = Yp({
                    kind: e.singleMessageLoopKind ?? "single_message_multi_line"
                  });
                  t.appendMessages(Dt([r], Vc.Y.UNSPECIFIED)), Uce.info(a, "Single-message loop detected, added reminder and retrying", {
                    loopKind: e.singleMessageLoopKind,
                    repetitions: e.repetitions,
                    period: e.period
                  });
                } else {
                  if (!Rle(e, b)) throw zc(e) && Ale(a, f ? "failed_again" : "ineligible"), m && w("failed"), e;
                  f = !0, Ale(a, "retried"), Uce.info(a, "Provider rejected sampled output before any tool ran; retrying step");
                }
                u = e;
              }
            }
            throw m && (v("exhausted", c), w("exhausted")), new Dle("step-retries", {
              cause: u
            });
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            Fce(o);
          }
          var i;
        }