async runModelOnlyStep(e, t, r, n, s, o, i, a, c, l, u) {
          const d = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const p = Nce(d, (0, Ju.VI)(e.withName("runModelOnlyStep")), !1),
              m = p.ctx,
              h = id(m);
            n.lastStepInvocationId = h, p.span.setAttribute("invocationId", h), Uce.info(m, "Running model-only step");
            const f = performance.now(),
              g = 0 === t.steps.length,
              y = !this.responseComparisonModelStepStarted;
            this.responseComparisonModelStepStarted = !0;
            const w = new RW(yG(this.interactionListener, n.getPrivacyMode()), t, h, void 0, this.config.thinkingStyle, u?.singleMessageLoopDetection ?? Fp(this.config), this.createAfterAgentThoughtCallback(h, a)),
              v = await t.userMessage.get(m),
              _ = n.resolveStepMode(v),
              b = performance.now(),
              S = s({
                resourceAccessor: this.resourceAccessor,
                stateHandler: n,
                agentSessionId: this.config.agentSessionId,
                mcpTools: o,
                repositoryInfos: i,
                blobStore: n.getBlobStore(),
                mode: _,
                loggingContext: m,
                requestContext: a,
                fileOperationLockManager: c,
                smartModeClassifierMode: this.config.smartModeClassifierMode,
                smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
                autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
              });
            m.get(Kd)?.("toolsBuildMs", performance.now() - b);
            const k = this.promptMessageReadCache.unwrap(r.getMessages());
            if (g) {
              qce(m, k, h);
              const e = performance.now() - f;
              wle.histogram(m, e), m.get(zd)?.(e);
            }
            yae({
              ctx: m,
              mcpTools: o,
              requestContext: a,
              messages: k,
              selectedContext: v.selectedContext,
              userInfoDisplayOptions: this.config.userInfoDisplayOptions,
              agentTokenLimit: this.config.agentTokenLimit,
              readToolName: S.getTool("READ")?.name,
              invocationId: h,
              modelInfo: this.config.modelInfo,
              featureFlags: this.config.featureFlags,
              stateHandler: n,
              mcpMetaToolServerCount: E2(S),
              messageTokenEstimates: this.promptMessageReadCache.tokenEstimates,
              skillCatalogToolBudget: wae(S, this.config.userInfoDisplayOptions)
            });
            let x = void 0 === this.config.agentResponseComparison ? void 0 : [...k],
              E = void 0 === this.config.agentResponseComparison ? void 0 : Object.freeze(Rz(S.getStaticTools(), S.getDescriptionProps()));
            y && void 0 !== x && void 0 !== E && (await this.preparePendingAgentResponseComparison({
              ctx: m,
              parentInvocationId: h,
              messages: x,
              tools: E,
              privacyMode: n.getPrivacyMode()
            }));
            const [I, T] = m.withCancel(),
              C = function (e, t) {
                const r = e?.idleModelSamplePreemption;
                if (!(void 0 === e || void 0 === r || r.graceMs < 0)) return new Ine({
                  signal: e,
                  policy: r,
                  cancel: t
                });
              }(this.conversationActionReceiver.getContextInjectionToolSignal?.(), T),
              P = void 0 === C ? I : function (e, t) {
                return e.with(Sne, t);
              }(I, e => C.observeChunk(e));
            let A;
            C?.start();
            try {
              A = r.executeModelStreamOnly(Mle(P, u), n, w, S.getToolExecutionSet(), S.getDescriptionProps(), void 0);
            } catch (e) {
              throw C?.stop(), await this.cancelPendingAgentResponseComparison(), e;
            }
            const R = 1 === this.config.maxSteps,
              M = n.tokenDetails,
              J = n.shouldSuppressSelfSummaryAfterInputLimitFailure(M.usedTokens);
            if (!R && !n.tokenDetailsStaleAfterSummarization && !J && this.orchestrator.shouldStartBackgroundSummarization(M, r.getMessages(), m)) {
              const e = Ge(M.usedTokens, M.maxTokens, this.config.backgroundSummarizationProps);
              Uce.info(m, "Mid-loop background summarization trigger (model-stream-only): checking persist threshold", {
                usedTokens: M.usedTokens,
                maxTokens: M.maxTokens,
                unusedTokens: M.maxTokens - M.usedTokens,
                wouldMeetPersistThreshold: e,
                triggerThreshold: $e(M.maxTokens, this.config.backgroundSummarizationProps),
                backgroundSummarizationConfig: this.config.backgroundSummarizationProps,
                persistConfig: {
                  unusedTokensThreshold: this.config.backgroundSummarizationProps.unusedTokensThresholdToPersistBackgroundSummarization,
                  unusedPercentTokensThreshold: this.config.backgroundSummarizationProps.unusedPercentTokensThresholdToPersistBackgroundSummarization
                }
              }), await this.orchestrator.handleSummarization(m, n, r, this.interactionListener, this.config, a, {
                backgroundSummarizationMode: Fe.Background,
                settledMessageCount: k.length,
                triggerReason: "approaching_token_limit",
                currentInvocationId: h,
                resourceAccessor: this.resourceAccessor,
                tools: S.getStaticTools(),
                descriptionProps: S.getDescriptionProps(),
                extraT: {
                  repositoryInfos: i,
                  shouldQueryProd: a.repositoryInfoShouldQueryProd,
                  stateHandler: n,
                  modelVendor: this.config.modelInfo?.vendor,
                  enableToolArgPreservation: !0 === this.config.enableToolArgPreservation,
                  enableHookAdditionalContext: !0 === this.config.featureFlags?.enableHookAdditionalContext,
                  enableAgentStoreConflictNoticeCollector: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
                  enableAgentStoreConflictNotices: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
                  writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
                  onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
                  workspacePaths: a.env?.workspacePaths,
                  userAutoRunInstructions: await this.getUserPermissionsFileAutoRunInstructions(m, a),
                  projectAutoRunInstructions: this.getProjectPermissionsFileAutoRunInstructions(a),
                  cursorRules: D9(a, this.config.nonFileRules, this.config.featureFlags),
                  agentSkills: a.agentSkills ?? []
                },
                automationTriggerContext: this.getAutomationTriggerContext(r.getMessages())
              });
            }
            let O, B, D, q, N;
            const F = async (e, t) => {
              await this.cancelPendingAgentResponseComparison();
              const r = e.preemptedAfterMs ?? 0;
              return Uce.info(m, "Model sample preempted by pending steer", {
                invocationId: h,
                phase: e.phase,
                preemptedAfterMs: r,
                rejectedAfterCancel: t,
                graceMs: this.conversationActionReceiver.getContextInjectionToolSignal?.()?.idleModelSamplePreemption?.graceMs
              }), gle.increment(m, 1, {
                phase: e.phase
              }), yle.histogram(m, r), {
                toolCallDescriptors: [],
                responseMessages: [],
                steerPreemptedIdleSample: !0
              };
            };
            try {
              [O, B, D, q, N] = await Promise.all([A.response, A.extendedUsage, A.usage, A.toolCallDescriptors, A.invocationId, w.consumeStream(P, this.tapAgentResponseComparisonWarmup(m, A.fullStream, x, E), t)]);
            } catch (e) {
              if (!0 === C?.preempted) return await F(C, !0);
              throw await this.cancelPendingAgentResponseComparison(), e;
            } finally {
              C?.stop();
            }
            if (!0 === C?.preempted) return await F(C, !1);
            N !== h && Uce.error(m, "Invocation ID mismatch. Bug in executeModelStreamOnly", void 0, {
              initialInvocationId: h,
              finalInvocationId: N
            }), Uce.debug(m, "Setting token details for client token ring (model-stream-only)", {
              usedTokens: D.totalTokens,
              maxTokens: B.maxTokens,
              inputTokens: B.inputTokens,
              outputTokens: B.outputTokens,
              cacheReadTokens: B.cacheReadTokens,
              cacheWriteTokens: B.cacheWriteTokens
            });
            const U = pae(m, this.config, n, {
              messages: k,
              tools: S.getStaticTools(),
              descriptionProps: S.getDescriptionProps(),
              totalUsedTokens: D.totalTokens,
              maxTokens: B.maxTokens
            });
            if (n.setTokenDetails(q$(n.getPrivacyMode(), {
              usedTokens: D.totalTokens,
              maxTokens: B.maxTokens,
              breakdown: U.breakdown,
              promptContextUsageTree: U.promptContextUsageTree
            })), O.error || m.signal.aborted) {
              if (await this.cancelPendingAgentResponseComparison(), !0 !== this.config.skipErrorStateCheckpoint && !Rle(O.error, u)) {
                t.appendPromptMessages(Dt(O.messages, n.getPrivacyMode()));
                const e = await n.computeNewStructure(m);
                l && (await l(m, e));
              }
              throw O.error ?? new Qu.T("User aborted request", Xu.C.Canceled);
            }
            n.addTurnUsage({
              inputTokens: B.inputTokens,
              outputTokens: B.outputTokens,
              cacheReadTokens: B.cacheReadTokens,
              cacheWriteTokens: B.cacheWriteTokens,
              reasoningTokens: B.reasoningTokens
            }), this.longReasoningStepAttemptUsage = {
              reasoningTokens: B.reasoningTokens
            };
            const L = void 0 !== S.getTool("SEND_MESSAGE");
            if (await this.maybeRetryProjectCoordinatorWithoutSendMessage({
              ctx: m,
              turn: t,
              hasToolCall: q.length > 0,
              hasSendMessageCapability: L,
              isProjectCoordinator: hH(n),
              isSimulatedUserMessage: !0 === v.isSimulatedMsg,
              visibilityReminderAlreadyInjected: L && Tee(k),
              replyToMessageSender: q.length > 0 ? void 0 : await this.replyToMessageSender(m, t, v),
              mode: _,
              stoppedStep: {
                messages: O.messages,
                privacyMode: n.getPrivacyMode()
              },
              maxOutputTokenRetryDebug: u
            }), 0 === q.length && void 0 !== x && void 0 !== E) try {
              await this.enqueueAgentResponseComparisonIfEligible({
                ctx: m,
                parentInvocationId: N,
                responseMessages: O.messages,
                messages: x,
                tools: E,
                privacyMode: n.getPrivacyMode()
              });
            } finally {
              x = void 0, E = void 0;
            }
            0 === q.length && (await this.finalizePendingAgentResponseComparison(!0));
            const $ = function (e, t) {
              const r = _se(Sz(Bse(t)));
              let n = 0;
              for (const t of e) void 0 !== r[Tse(t)] && (n += 1);
              return n;
            }(q, S.getToolExecutionSet());
            return $ > 0 && (await w.sendToolRequestsListed(m, $)), {
              toolCallDescriptors: q,
              responseMessages: O.messages
            };
          } catch (e) {
            d.error = e, d.hasError = !0;
          } finally {
            Fce(d);
          }
        }