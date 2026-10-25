async runModelOnlyStep(e, t, r, n, o, s, i, a, l, c, u) {
          const d = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const p = HAe(d, (0, ph.VI)(e.withName("runModelOnlyStep")), !1),
              h = p.ctx,
              m = Bh(h);
            n.lastStepInvocationId = m, p.span.setAttribute("invocationId", m), GAe.info(h, "Running model-only step");
            const f = performance.now(),
              g = 0 === t.steps.length,
              y = !this.responseComparisonModelStepStarted;
            this.responseComparisonModelStepStarted = !0;
            const v = new fV(BW(this.interactionListener, n.getPrivacyMode()), t, m, void 0, this.config.thinkingStyle, u?.singleMessageLoopDetection ?? Sf(this.config), this.createAfterAgentThoughtCallback(m, a)),
              w = await t.userMessage.get(h),
              b = n.resolveStepMode(w),
              _ = performance.now(),
              S = o({
                resourceAccessor: this.resourceAccessor,
                stateHandler: n,
                agentSessionId: this.config.agentSessionId,
                mcpTools: s,
                repositoryInfos: i,
                blobStore: n.getBlobStore(),
                mode: b,
                loggingContext: h,
                requestContext: a,
                fileOperationLockManager: l,
                smartModeClassifierMode: this.config.smartModeClassifierMode,
                smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
                autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
              });
            h.get(Cm)?.("toolsBuildMs", performance.now() - _);
            const x = this.promptMessageReadCache.unwrap(r.getMessages());
            if (g) {
              zAe(h, x, m);
              const e = performance.now() - f;
              TPe.histogram(h, e), h.get(km)?.(e);
            }
            CIe({
              ctx: h,
              mcpTools: s,
              requestContext: a,
              messages: x,
              selectedContext: w.selectedContext,
              userInfoDisplayOptions: this.config.userInfoDisplayOptions,
              agentTokenLimit: this.config.agentTokenLimit,
              readToolName: S.getTool("READ")?.name,
              invocationId: m,
              modelInfo: this.config.modelInfo,
              featureFlags: this.config.featureFlags,
              stateHandler: n,
              mcpMetaToolServerCount: Jme(S),
              messageTokenEstimates: this.promptMessageReadCache.tokenEstimates,
              skillCatalogToolBudget: IIe(S, this.config.userInfoDisplayOptions)
            });
            let k = void 0 === this.config.agentResponseComparison ? void 0 : [...x],
              T = void 0 === this.config.agentResponseComparison ? void 0 : Object.freeze(fY(S.getStaticTools(), S.getDescriptionProps()));
            y && void 0 !== k && void 0 !== T && (await this.preparePendingAgentResponseComparison({
              ctx: h,
              parentInvocationId: m,
              messages: k,
              tools: T,
              privacyMode: n.getPrivacyMode()
            }));
            const [E, C] = h.withCancel(),
              I = function (e, t) {
                const r = e?.idleModelSamplePreemption;
                if (!(void 0 === e || void 0 === r || r.graceMs < 0)) return new Bke({
                  signal: e,
                  policy: r,
                  cancel: t
                });
              }(this.conversationActionReceiver.getContextInjectionToolSignal?.(), C),
              A = void 0 === I ? E : function (e, t) {
                return e.with(Nke, t);
              }(E, e => I.observeChunk(e));
            let P;
            I?.start();
            try {
              P = r.executeModelStreamOnly(BPe(A, u), n, v, S.getToolExecutionSet(), S.getDescriptionProps(), void 0);
            } catch (e) {
              throw I?.stop(), await this.cancelPendingAgentResponseComparison(), e;
            }
            const M = 1 === this.config.maxSteps,
              R = n.tokenDetails,
              O = n.shouldSuppressSelfSummaryAfterInputLimitFailure(R.usedTokens);
            if (!M && !n.tokenDetailsStaleAfterSummarization && !O && this.orchestrator.shouldStartBackgroundSummarization(R, r.getMessages(), h)) {
              const e = Jt(R.usedTokens, R.maxTokens, this.config.backgroundSummarizationProps);
              GAe.info(h, "Mid-loop background summarization trigger (model-stream-only): checking persist threshold", {
                usedTokens: R.usedTokens,
                maxTokens: R.maxTokens,
                unusedTokens: R.maxTokens - R.usedTokens,
                wouldMeetPersistThreshold: e,
                triggerThreshold: qt(R.maxTokens, this.config.backgroundSummarizationProps),
                backgroundSummarizationConfig: this.config.backgroundSummarizationProps,
                persistConfig: {
                  unusedTokensThreshold: this.config.backgroundSummarizationProps.unusedTokensThresholdToPersistBackgroundSummarization,
                  unusedPercentTokensThreshold: this.config.backgroundSummarizationProps.unusedPercentTokensThresholdToPersistBackgroundSummarization
                }
              }), await this.orchestrator.handleSummarization(h, n, r, this.interactionListener, this.config, a, {
                backgroundSummarizationMode: Ut.Background,
                settledMessageCount: x.length,
                triggerReason: "approaching_token_limit",
                currentInvocationId: m,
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
                  userAutoRunInstructions: await this.getUserPermissionsFileAutoRunInstructions(h, a),
                  projectAutoRunInstructions: this.getProjectPermissionsFileAutoRunInstructions(a),
                  cursorRules: Xve(a, this.config.nonFileRules, this.config.featureFlags),
                  agentSkills: a.agentSkills ?? []
                },
                automationTriggerContext: this.getAutomationTriggerContext(r.getMessages())
              });
            }
            let D, N, F, L, U;
            const B = async (e, t) => {
              await this.cancelPendingAgentResponseComparison();
              const r = e.preemptedAfterMs ?? 0;
              return GAe.info(h, "Model sample preempted by pending steer", {
                invocationId: m,
                phase: e.phase,
                preemptedAfterMs: r,
                rejectedAfterCancel: t,
                graceMs: this.conversationActionReceiver.getContextInjectionToolSignal?.()?.idleModelSamplePreemption?.graceMs
              }), xPe.increment(h, 1, {
                phase: e.phase
              }), kPe.histogram(h, r), {
                toolCallDescriptors: [],
                responseMessages: [],
                steerPreemptedIdleSample: !0
              };
            };
            try {
              [D, N, F, L, U] = await Promise.all([P.response, P.extendedUsage, P.usage, P.toolCallDescriptors, P.invocationId, v.consumeStream(A, this.tapAgentResponseComparisonWarmup(h, P.fullStream, k, T), t)]);
            } catch (e) {
              if (!0 === I?.preempted) return await B(I, !0);
              throw await this.cancelPendingAgentResponseComparison(), e;
            } finally {
              I?.stop();
            }
            if (!0 === I?.preempted) return await B(I, !1);
            U !== m && GAe.error(h, "Invocation ID mismatch. Bug in executeModelStreamOnly", void 0, {
              initialInvocationId: m,
              finalInvocationId: U
            }), GAe.debug(h, "Setting token details for client token ring (model-stream-only)", {
              usedTokens: F.totalTokens,
              maxTokens: N.maxTokens,
              inputTokens: N.inputTokens,
              outputTokens: N.outputTokens,
              cacheReadTokens: N.cacheReadTokens,
              cacheWriteTokens: N.cacheWriteTokens
            });
            const $ = SIe(h, this.config, n, {
              messages: x,
              tools: S.getStaticTools(),
              descriptionProps: S.getDescriptionProps(),
              totalUsedTokens: F.totalTokens,
              maxTokens: N.maxTokens
            });
            if (n.setTokenDetails(sH(n.getPrivacyMode(), {
              usedTokens: F.totalTokens,
              maxTokens: N.maxTokens,
              breakdown: $.breakdown,
              promptContextUsageTree: $.promptContextUsageTree
            })), D.error || h.signal.aborted) {
              if (await this.cancelPendingAgentResponseComparison(), !0 !== this.config.skipErrorStateCheckpoint && !UPe(D.error, u)) {
                t.appendPromptMessages(Nr(D.messages, n.getPrivacyMode()));
                const e = await n.computeNewStructure(h);
                c && (await c(h, e));
              }
              throw D.error ?? new Mh("User aborted request", Ih.Canceled);
            }
            n.addTurnUsage({
              inputTokens: N.inputTokens,
              outputTokens: N.outputTokens,
              cacheReadTokens: N.cacheReadTokens,
              cacheWriteTokens: N.cacheWriteTokens,
              reasoningTokens: N.reasoningTokens
            }), this.longReasoningStepAttemptUsage = {
              reasoningTokens: N.reasoningTokens
            };
            const q = void 0 !== S.getTool("SEND_MESSAGE");
            if (await this.maybeRetryProjectCoordinatorWithoutSendMessage({
              ctx: h,
              turn: t,
              hasToolCall: L.length > 0,
              hasSendMessageCapability: q,
              isProjectCoordinator: XV(n),
              isSimulatedUserMessage: !0 === w.isSimulatedMsg,
              visibilityReminderAlreadyInjected: q && j_e(x),
              replyToMessageSender: L.length > 0 ? void 0 : await this.replyToMessageSender(h, t, w),
              mode: b,
              stoppedStep: {
                messages: D.messages,
                privacyMode: n.getPrivacyMode()
              },
              maxOutputTokenRetryDebug: u
            }), 0 === L.length && void 0 !== k && void 0 !== T) try {
              await this.enqueueAgentResponseComparisonIfEligible({
                ctx: h,
                parentInvocationId: U,
                responseMessages: D.messages,
                messages: k,
                tools: T,
                privacyMode: n.getPrivacyMode()
              });
            } finally {
              k = void 0, T = void 0;
            }
            0 === L.length && (await this.finalizePendingAgentResponseComparison(!0));
            const j = function (e, t) {
              const r = OTe(iY(YTe(t)));
              let n = 0;
              for (const t of e) void 0 !== r[$Te(t)] && (n += 1);
              return n;
            }(L, S.getToolExecutionSet());
            return j > 0 && (await v.sendToolRequestsListed(h, j)), {
              toolCallDescriptors: L,
              responseMessages: D.messages
            };
          } catch (e) {
            d.error = e, d.hasError = !0;
          } finally {
            WAe(d);
          }
        }