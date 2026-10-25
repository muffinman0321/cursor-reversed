async runStep(e, t, r, n, s, o, a, l, u, p, m, h) {
          const f = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const y = FP(f, (0, d.VI)(e.withName("runStep")), !1),
              w = y.ctx,
              v = (0, hn.uw)(w);
            n.lastStepInvocationId = v, y.span.setAttribute("invocationId", v), LP.info(w, "Running step");
            const _ = performance.now(),
              b = 0 === t.steps.length,
              S = !this.responseComparisonModelStepStarted;
            this.responseComparisonModelStepStarted = !0;
            const k = new mn((0, We.F)(this.interactionListener, n.getPrivacyMode()), t, v, void 0, this.config.thinkingStyle, h?.singleMessageLoopDetection ?? _e(this.config), this.createAfterAgentThoughtCallback(v, l)),
              I = await t.userMessage.get(w),
              x = n.resolveStepMode(I),
              E = performance.now(),
              C = s({
                resourceAccessor: this.resourceAccessor,
                stateHandler: n,
                agentSessionId: this.config.agentSessionId,
                mcpTools: o,
                repositoryInfos: a,
                blobStore: n.getBlobStore(),
                mode: x,
                loggingContext: w,
                requestContext: l,
                fileOperationLockManager: u,
                smartModeClassifierMode: this.config.smartModeClassifierMode,
                smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
                autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
              });
            w.get(O.zo)?.("toolsBuildMs", performance.now() - E);
            const T = this.promptMessageReadCache.unwrap(r.getMessages());
            if (b) {
              UP(w, T, v);
              const e = performance.now() - _;
              _A.histogram(w, e), w.get(O.$d)?.(e);
            }
            gT({
              ctx: w,
              mcpTools: o,
              requestContext: l,
              messages: T,
              selectedContext: I.selectedContext,
              userInfoDisplayOptions: this.config.userInfoDisplayOptions,
              agentTokenLimit: this.config.agentTokenLimit,
              readToolName: C.getTool("READ")?.name,
              invocationId: v,
              modelInfo: this.config.modelInfo,
              featureFlags: this.config.featureFlags,
              stateHandler: n,
              mcpMetaToolServerCount: wh(C),
              messageTokenEstimates: this.promptMessageReadCache.tokenEstimates,
              skillCatalogToolBudget: yT(C, this.config.userInfoDisplayOptions)
            });
            const P = await this.getUserPermissionsFileAutoRunInstructions(w, l),
              A = this.getProjectPermissionsFileAutoRunInstructions(l);
            let J,
              R,
              q,
              D = void 0 === this.config.agentResponseComparison ? void 0 : [...T],
              N = void 0 === this.config.agentResponseComparison ? void 0 : Object.freeze(pr(C.getStaticTools(), C.getDescriptionProps()));
            S && void 0 !== D && void 0 !== N && (await this.preparePendingAgentResponseComparison({
              ctx: w,
              parentInvocationId: v,
              messages: D,
              tools: N,
              privacyMode: n.getPrivacyMode()
            }));
            try {
              J = r.executeToolStream(MA(w, h), n, k, C.getToolExecutionSet(), {
                repositoryInfos: a,
                shouldQueryProd: l.repositoryInfoShouldQueryProd,
                stateHandler: n,
                strictArgParsing: !0 === this.config.strictArgParsing,
                modelVendor: this.config.modelInfo?.vendor,
                enableToolArgPreservation: !0 === this.config.enableToolArgPreservation,
                enableHookAdditionalContext: !0 === this.config.featureFlags?.enableHookAdditionalContext,
                enableAgentStoreConflictNoticeCollector: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
                enableAgentStoreConflictNotices: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
                writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
                onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
                workspacePaths: l.env?.workspacePaths,
                userAutoRunInstructions: P,
                projectAutoRunInstructions: A,
                cursorRules: qw(l, this.config.nonFileRules, this.config.featureFlags),
                agentSkills: l.agentSkills ?? [],
                contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
              }, k.recordToolCallResult.bind(k), C.getDescriptionProps(), 1 === this.config.maxSteps ? void 0 : async e => {
                const t = Date.now(),
                  r = C.getToolExecutionSet(),
                  s = r.modelVisibleTools.map(e => e.name),
                  o = (e ?? []).map(e => function (e, t) {
                    try {
                      const r = JSON.parse(e),
                        n = {
                          ...(r.providerOptions?.cursor?.pendingToolExecutionContracts ?? {})
                        };
                      if (Array.isArray(r.content)) for (const e of r.content) Ox(e) && (n[e.toolCallId] = Ux({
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
                    resolveIdentity: e => C.resolveToolCallIdentity(e),
                    toolExecutionSet: r,
                    allowedToolNames: s,
                    pendingToolCallStartedAtMs: t
                  }));
                if (R = o, this.config.fireAndForgetCheckpoints) q = n.computeNewStructure(w).then(async e => {
                  e.pendingToolCalls = o.map(e => (0, g.cZ)(e, g.po.CODE, "pendingToolCalls", Ye.Y.UNSPECIFIED)), p && (await p(w, e));
                }).catch(e => {
                  LP.error(w, "Failed to persist checkpoint with pending tool calls", {
                    error: e
                  });
                });else {
                  const e = await n.computeNewStructure(w);
                  e.pendingToolCalls = o.map(e => (0, g.cZ)(e, g.po.CODE, "pendingToolCalls", Ye.Y.UNSPECIFIED)), p && (await p(w, e));
                }
              });
            } catch (e) {
              throw await this.cancelPendingAgentResponseComparison(), e;
            }
            const U = n.tokenDetails,
              F = 1 === this.config.maxSteps,
              $ = n.shouldSuppressSelfSummaryAfterInputLimitFailure(U.usedTokens),
              L = !F && !n.tokenDetailsStaleAfterSummarization && !$ && this.orchestrator.shouldStartBackgroundSummarization(U, r.getMessages(), w),
              j = async (e, t) => {
                const s = t ?? U;
                LP.info(w, "[summarization-trigger] Triggering background summarization since we are below free token threshold", {
                  usedTokens: s.usedTokens,
                  maxTokens: s.maxTokens,
                  backgroundSummarizationConfig: this.config.backgroundSummarizationProps
                }), await this.orchestrator.handleSummarization(w, n, r, this.interactionListener, this.config, l, {
                  backgroundSummarizationMode: c.X.Background,
                  canStartBackgroundSummary: e,
                  launchTokenDetails: t,
                  settledMessageCount: T.length,
                  triggerReason: "approaching_token_limit",
                  currentInvocationId: v,
                  resourceAccessor: this.resourceAccessor,
                  tools: C.getStaticTools(),
                  descriptionProps: C.getDescriptionProps(),
                  extraT: {
                    repositoryInfos: a,
                    shouldQueryProd: l.repositoryInfoShouldQueryProd,
                    stateHandler: n,
                    strictArgParsing: !0 === this.config.strictArgParsing,
                    modelVendor: this.config.modelInfo?.vendor,
                    enableToolArgPreservation: !0 === this.config.enableToolArgPreservation,
                    enableHookAdditionalContext: !0 === this.config.featureFlags?.enableHookAdditionalContext,
                    enableAgentStoreConflictNoticeCollector: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
                    enableAgentStoreConflictNotices: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
                    writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
                    onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
                    workspacePaths: l.env?.workspacePaths,
                    userAutoRunInstructions: P,
                    projectAutoRunInstructions: A,
                    cursorRules: qw(l, this.config.nonFileRules, this.config.featureFlags),
                    agentSkills: l.agentSkills ?? []
                  },
                  automationTriggerContext: this.getAutomationTriggerContext(r.getMessages())
                });
              };
            L && (await j());
            let G,
              z = !1;
            const H = e => {
                LP.warn(w, "Failed to start response-time background summarization", {
                  error: e
                });
              },
              W = J.extendedUsage.then(e => {
                const t = this.config.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization,
                  r = () => !z && !w.signal.aborted && !F && null === n.backgroundSummarizationPromiseInfo && (this.config.selfSummaryConfig?.canUseSelfSummary?.() ?? !1) && this.config.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization === t && !n.shouldSuppressSelfSummaryAfterInputLimitFailure(e.inputTokens + e.outputTokens) && (0, c.Xx)(e.inputTokens, e.maxTokens, {
                    usedTokensThresholdToStartBackgroundSummarization: t
                  });
                if (r()) return G = j(r, {
                  usedTokens: e.inputTokens + e.outputTokens,
                  maxTokens: e.maxTokens
                }).catch(H), G;
              }).catch(H);
            let K, V, Y, Z;
            try {
              [K, V, Y, Z] = await Promise.all([J.response, J.extendedUsage, J.usage, J.invocationId, k.consumeStream(w, this.tapAgentResponseComparisonWarmup(w, J.fullStream, D, N), t), W]);
            } catch (e) {
              throw z = !0, await this.cancelPendingAgentResponseComparison(), e instanceof i.l4 && void 0 !== R && (await q, await this.checkpointToolResultsCompletedBeforeDeferral({
                ctx: w,
                stateHandler: n,
                pendingToolCalls: R,
                completedToolResults: VI(e),
                onStateUpdate: p
              })), e;
            } finally {
              z = !0, await G;
            }
            Z !== v && LP.error(w, "Invocation ID mismatch. Bug in executeToolStream", void 0, {
              initialInvocationId: v,
              finalInvocationId: Z
            }), LP.debug(w, "Setting token details for client token ring", {
              usedTokens: Y.totalTokens,
              maxTokens: V.maxTokens,
              inputTokens: V.inputTokens,
              outputTokens: V.outputTokens,
              cacheReadTokens: V.cacheReadTokens,
              cacheWriteTokens: V.cacheWriteTokens
            });
            const Q = dT(w, this.config, n, {
              messages: T,
              tools: C.getStaticTools(),
              descriptionProps: C.getDescriptionProps(),
              totalUsedTokens: Y.totalTokens,
              maxTokens: V.maxTokens
            });
            if (n.setTokenDetails((0, Ze.zcK)(n.getPrivacyMode(), {
              usedTokens: Y.totalTokens,
              maxTokens: V.maxTokens,
              breakdown: Q.breakdown,
              promptContextUsageTree: Q.promptContextUsageTree
            })), K.error || w.signal.aborted) {
              if (await this.cancelPendingAgentResponseComparison(), !0 !== this.config.skipErrorStateCheckpoint && !BA(K.error, h)) {
                t.appendPromptMessages((0, g.hr)(K.messages, n.getPrivacyMode()));
                const e = await n.computeNewStructure(w);
                p && (await p(w, e));
              }
              throw K.error ?? new B.T("User aborted request", M.C.Canceled);
            }
            n.addTurnUsage({
              inputTokens: V.inputTokens,
              outputTokens: V.outputTokens,
              cacheReadTokens: V.cacheReadTokens,
              cacheWriteTokens: V.cacheWriteTokens,
              reasoningTokens: V.reasoningTokens
            }), this.longReasoningStepAttemptUsage = {
              reasoningTokens: V.reasoningTokens
            };
            const X = QP(K.messages),
              ee = void 0 !== C.getTool("SEND_MESSAGE"),
              te = Zn(n),
              re = ee && Cb(T),
              ne = X ? void 0 : await this.replyToMessageSender(w, t, I),
              se = !0 === ne?.answered;
            if (await this.maybeRetryProjectCoordinatorWithoutSendMessage({
              ctx: w,
              turn: t,
              hasToolCall: X,
              hasSendMessageCapability: ee,
              isProjectCoordinator: te,
              isSimulatedUserMessage: !0 === I.isSimulatedMsg,
              visibilityReminderAlreadyInjected: re,
              replyToMessageSender: ne,
              mode: x,
              stoppedStep: {
                messages: K.messages,
                privacyMode: n.getPrivacyMode()
              },
              maxOutputTokenRetryDebug: h
            }), !X && void 0 !== D && void 0 !== N) try {
              await this.enqueueAgentResponseComparisonIfEligible({
                ctx: w,
                parentInvocationId: Z,
                responseMessages: K.messages,
                messages: D,
                tools: N,
                privacyMode: n.getPrivacyMode()
              });
            } finally {
              D = void 0, N = void 0;
            }
            if (V) {
              let e = "userMessage";
              for (const t of K.messages) if ("assistant" === t.role && Array.isArray(t.content)) {
                for (const r of t.content) if ("tool-call" === r.type) {
                  e = r.toolName;
                  break;
                }
                if ("userMessage" !== e) break;
              }
              const r = {
                toolCallName: e
              };
              GA.histogram(w, V.outputTokens, r), zA.histogram(w, V.cacheWriteTokens, r);
              let n = "userMessage";
              if (t.steps.length > 0) {
                const e = t.steps[t.steps.length - 1],
                  r = await e.get(w);
                if ("toolCall" === r.message.case) {
                  const e = r.message.value.tool.case;
                  void 0 !== e && (n = e.replace("ToolCall", "").replace(/_/g, "-"));
                }
              }
              const s = {
                toolCallName: n
              };
              HA.histogram(w, V.inputTokens, s), WA.histogram(w, V.cacheReadTokens, s);
            }
            const oe = ee && te && (t.hasSendMessageCall() || re || !0 === I.isSimulatedMsg),
              ie = h?.emptyResponseRetryTurnBudget;
            if (!X && LA(K.messages)) {
              const e = r.getMessages(),
                t = C.getTool("TASK")?.name ?? (void 0 !== this.config.modelInfo ? ao(this.config.modelInfo) : void 0),
                s = (0, g.eb)(e, g.P$.UNSAFE_ALWAYS_ALLOWED),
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
                }(s, t, C),
                i = e.length,
                a = e.at(-1),
                c = a?.role ?? "unknown";
              let l = 0;
              for (const e of K.messages) if ("assistant" === e.role && Array.isArray(e.content)) for (const t of e.content) "reasoning" === t.type && "text" in t && "string" == typeof t.text && (l += t.text.length);
              const u = {
                outputTokens: V.outputTokens,
                inputTokens: V.inputTokens,
                invocationId: v,
                earlyStopDebug: {
                  hasThinkingContent: l > 0,
                  thinkingChars: l,
                  lastExecutorMsgRole: c,
                  executorMessageCount: i,
                  previousQueuedMessageSource: m ?? "none",
                  actionClass: this.actionClass,
                  maxOutputTokenRetry: h ?? {
                    didAddOutputTokenReminder: !1,
                    outputTokenLimitRetryCount: 0
                  }
                }
              };
              let d;
              "assistant" === c && LP.warn(w, "nal.empty_response.sent_assistant_message", u), "tool" === c && LP.warn(w, "nal.empty_response.sent_tool", u), l > 0 && LP.warn(w, "nal.empty_response.received_only_thinking", u), 0 === V.outputTokens && LP.warn(w, "nal.empty_response.received_no_output_tokens", u), LP.warn(w, "nal.empty_response", u), d = void 0 !== this.emptyResponseRetryAction ? this.emptyResponseRetryAction : "tool" === c ? "retry_tool_result" : "user" === c ? "retry_user_msg" : 0 === V.outputTokens ? "retry_no_output_tokens" : l > 0 ? "retry_thinking_only" : "fallthrough";
              const p = void 0 === a ? void 0 : (0, g.eb)([a], g.P$.UNSAFE_ALWAYS_ALLOWED)[0],
                f = "retry_user_msg" === d && void 0 !== p && ms(p) && !(void 0 !== ys(p)),
                y = function (e) {
                  for (let t = e.length - 1; t >= 0; t -= 1) {
                    const r = e[t];
                    if ("tool" !== r?.role) break;
                    const n = r.providerOptions?.cursor?.highLevelToolCallResult;
                    if (!1 !== n?.isError) return !0;
                  }
                  return !1;
                }(s),
                _ = !0 === this.config.featureFlags?.enableEmptyResponseRetry,
                b = !0 === this.config.featureFlags?.glassMetaParentAgent,
                S = x === ts.xyI.MULTITASK,
                k = !0 === h?.didRetryAfterEmptyResponse,
                I = (h?.retryLoopIteration ?? 0) >= $A - 1,
                E = ie?.retriesUsed ?? 0,
                T = void 0 !== ie && E >= 3,
                P = _ && !b && !S && !k && !I && !T && !f && !oe && !se && void 0 === this.emptyResponseRetryAction && "fallthrough" !== d,
                A = "retry_user_msg" !== d && !o,
                J = {
                  retryAction: d,
                  isRetryEnabled: _,
                  isMetaParentAgent: b,
                  isMultitaskMode: S,
                  isTrailingTaskToolCall: o,
                  isTrailingNotificationUserMsg: f,
                  hasSendMessageCapability: ee,
                  hasTrailingToolFailure: y,
                  sendMessageCallRequirementSatisfied: oe,
                  repliedToMessageSender: se,
                  alreadyRetried: k,
                  isLastRetryLoopIteration: I,
                  turnRetriesUsed: E,
                  turnBudgetExhausted: T,
                  maxEmptyResponseRetriesPerTurn: 3
                };
              if (LP.warn(w, "nal.empty_response.retry_dry_run", {
                ...u,
                retryInfo: J,
                shouldRetry: P
              }), TA.increment(w, 1, {
                retryAction: d,
                didRetry: P ? "true" : "false"
              }), P) throw await this.cancelPendingAgentResponseComparison(), new DA(d, A, void 0, o ? void 0 : {
                messages: K.messages,
                privacyMode: n.getPrivacyMode()
              });
              T && LP.warn(w, "nal.empty_response.turn_budget_exceeded", {
                ...u,
                retryInfo: J
              }), LP.warn(w, "nal.empty_response.did_not_retry", {
                ...u,
                retryInfo: J
              });
            }
            return {
              hasToolCall: X,
              responseMessages: K.messages
            };
          } catch (e) {
            f.error = e, f.hasError = !0;
          } finally {
            $P(f);
          }
        }
        async runWithMaxTokensRetry(e, t, r, n, s) {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = FP(o, (0, d.VI)(e.withName("runWithMaxTokensRetry")), !1).ctx;
            let c,
              u,
              p,
              m = !1,
              h = 0,
              f = !1,
              y = !1,
              w = !1;
            const v = _e(this.config),
              _ = "retry_once" === v?.responseAction,
              b = e => {
                void 0 !== c && void 0 !== u && ve(v?.reporting, {
                  loopKind: c,
                  evidenceFingerprint: u,
                  mitigation: "single_message_retry",
                  stage: e
                });
              },
              S = (e, t) => function (e, t, r, n) {
                AA.increment(e, 1, {
                  outcome: t,
                  loop_kind: r ?? "unknown",
                  looped_again_action: n
                });
              }(a, e, t, v?.loopedAgainAction ?? "fail"),
              k = void 0 !== s && s.repliesKept < 1;
            for (let e = 0; e < $A; e++) {
              let o;
              const d = {
                didAddOutputTokenReminder: m,
                outputTokenLimitRetryCount: h,
                didRetryAfterEmptyResponse: y,
                didRetryAfterProviderDecodeError: w,
                retryLoopIteration: e,
                emptyResponseRetryTurnBudget: n,
                singleMessageLoopDetection: f && k && "keep" === v?.loopedAgainAction ? qA(v, e => {
                  o ??= e;
                }) : v
              };
              try {
                const e = await r(a, d);
                return void 0 !== o ? (void 0 !== s && (s.repliesKept += 1), S("kept", o.loopKind), b("kept"), j(a, GP.applied(void 0, {
                  log: {
                    loop_kind: o.loopKind
                  }
                })), LP.warn(a, "Single-message loop detected again after retry; keeping the reply", {
                  loopKind: o.loopKind,
                  repetitions: o.repetitions,
                  period: o.period
                })) : f && S("recovered", c), w && RA(a, "recovered"), e;
              } catch (e) {
                if (void 0 !== o && (e instanceof l.YE || e instanceof DA && !y || BA(e, d))) throw S("looped_again", o.loopKind), b("looped_again"), LP.warn(a, "Single-message loop detected again after retry", {
                  loopKind: o.loopKind,
                  repetitions: o.repetitions,
                  period: o.period
                }), new be({
                  loopType: "singleMessage",
                  loopKind: o.loopKind,
                  repetitions: o.repetitions,
                  period: o.period,
                  evidenceFingerprint: o.evidenceFingerprint
                });
                if (e instanceof l.YE) h += 1, m ? LP.info(a, "Hit max tokens error, but already added reminder") : (m = !0, t.appendMessages((0, g.hr)([{
                  role: "user",
                  content: "<system_reminder>Your response was cut off because it exceeded the output token limit. Please break your work into smaller pieces. Continue from where you left off.</system_reminder>"
                }], Ye.Y.UNSPECIFIED)), LP.info(a, "Hit max tokens error, added reminder"));else if (e instanceof DA && !y) {
                  y = !0, void 0 !== n && (n.retriesUsed += 1);
                  const r = void 0 !== e.stoppedStep && !0 === this.config.featureFlags?.emptyResponseRetryKeepsStoppedStep && (!LA(i = e.stoppedStep.messages) || i.some(e => "assistant" === e.role && Array.isArray(e.content) && e.content.some(e => "reasoning" === e.type && e.text.trim().length > 0))) ? e.stoppedStep : void 0;
                  if (void 0 !== r && t.appendMessages((0, g.hr)(r.messages, r.privacyMode)), e.needsContinuationMessage || void 0 !== r) {
                    const r = e.continuationMessage ?? ("retry_missing_send_message" === e.retryAction ? Tb() : {
                      role: "user",
                      content: "<system_reminder>Please continue. Respond to the user or make tool calls.</system_reminder>"
                    });
                    t.appendMessages((0, g.hr)([r], Ye.Y.UNSPECIFIED));
                  }
                  LP.info(a, "nal.empty_response.retrying", {
                    retryAction: e.retryAction,
                    needsContinuationMessage: e.needsContinuationMessage,
                    keptStoppedStep: void 0 !== r,
                    turnRetriesUsed: n?.retriesUsed,
                    maxEmptyResponseRetriesPerTurn: 3
                  });
                } else if (_ && e instanceof be && "singleMessage" === e.loopType) {
                  if (f) throw S("looped_again", e.singleMessageLoopKind), b("looped_again"), c = e.singleMessageLoopKind, LP.warn(a, "Single-message loop detected again after retry", {
                    loopKind: e.singleMessageLoopKind,
                    repetitions: e.repetitions,
                    period: e.period
                  }), e;
                  f = !0, c = e.singleMessageLoopKind, u = e.evidenceFingerprint, S("retried", c), b("applied"), j(a, jP.applied(void 0, {
                    log: {
                      loop_kind: c ?? "single_message_multi_line"
                    }
                  }));
                  const r = $e({
                    kind: e.singleMessageLoopKind ?? "single_message_multi_line"
                  });
                  t.appendMessages((0, g.hr)([r], Ye.Y.UNSPECIFIED)), LP.info(a, "Single-message loop detected, added reminder and retrying", {
                    loopKind: e.singleMessageLoopKind,
                    repetitions: e.repetitions,
                    period: e.period
                  });
                } else {
                  if (!BA(e, d)) throw (0, l.sf)(e) && RA(a, w ? "failed_again" : "ineligible"), f && b("failed"), e;
                  w = !0, RA(a, "retried"), LP.info(a, "Provider rejected sampled output before any tool ran; retrying step");
                }
                p = e;
              }
            }
            throw f && (S("exhausted", c), b("exhausted")), new NA("step-retries", {
              cause: p
            });
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            $P(o);
          }
          var i;
        }