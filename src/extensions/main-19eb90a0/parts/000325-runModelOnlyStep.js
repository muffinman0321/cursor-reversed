async runModelOnlyStep(e, t, r, n, s, o, i, a, l, u, p) {
          const m = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const h = FP(m, (0, d.VI)(e.withName("runModelOnlyStep")), !1),
              f = h.ctx,
              y = (0, hn.uw)(f);
            n.lastStepInvocationId = y, h.span.setAttribute("invocationId", y), LP.info(f, "Running model-only step");
            const w = performance.now(),
              v = 0 === t.steps.length,
              _ = !this.responseComparisonModelStepStarted;
            this.responseComparisonModelStepStarted = !0;
            const b = new mn((0, We.F)(this.interactionListener, n.getPrivacyMode()), t, y, void 0, this.config.thinkingStyle, p?.singleMessageLoopDetection ?? _e(this.config), this.createAfterAgentThoughtCallback(y, a)),
              S = await t.userMessage.get(f),
              k = n.resolveStepMode(S),
              I = performance.now(),
              x = s({
                resourceAccessor: this.resourceAccessor,
                stateHandler: n,
                agentSessionId: this.config.agentSessionId,
                mcpTools: o,
                repositoryInfos: i,
                blobStore: n.getBlobStore(),
                mode: k,
                loggingContext: f,
                requestContext: a,
                fileOperationLockManager: l,
                smartModeClassifierMode: this.config.smartModeClassifierMode,
                smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
                autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
              });
            f.get(O.zo)?.("toolsBuildMs", performance.now() - I);
            const E = this.promptMessageReadCache.unwrap(r.getMessages());
            if (v) {
              UP(f, E, y);
              const e = performance.now() - w;
              _A.histogram(f, e), f.get(O.$d)?.(e);
            }
            gT({
              ctx: f,
              mcpTools: o,
              requestContext: a,
              messages: E,
              selectedContext: S.selectedContext,
              userInfoDisplayOptions: this.config.userInfoDisplayOptions,
              agentTokenLimit: this.config.agentTokenLimit,
              readToolName: x.getTool("READ")?.name,
              invocationId: y,
              modelInfo: this.config.modelInfo,
              featureFlags: this.config.featureFlags,
              stateHandler: n,
              mcpMetaToolServerCount: wh(x),
              messageTokenEstimates: this.promptMessageReadCache.tokenEstimates,
              skillCatalogToolBudget: yT(x, this.config.userInfoDisplayOptions)
            });
            let C = void 0 === this.config.agentResponseComparison ? void 0 : [...E],
              T = void 0 === this.config.agentResponseComparison ? void 0 : Object.freeze(pr(x.getStaticTools(), x.getDescriptionProps()));
            _ && void 0 !== C && void 0 !== T && (await this.preparePendingAgentResponseComparison({
              ctx: f,
              parentInvocationId: y,
              messages: C,
              tools: T,
              privacyMode: n.getPrivacyMode()
            }));
            const [P, A] = f.withCancel(),
              J = function (e, t) {
                const r = e?.idleModelSamplePreemption;
                if (!(void 0 === e || void 0 === r || r.graceMs < 0)) return new bI({
                  signal: e,
                  policy: r,
                  cancel: t
                });
              }(this.conversationActionReceiver.getContextInjectionToolSignal?.(), A),
              R = void 0 === J ? P : function (e, t) {
                return e.with(yI, t);
              }(P, e => J.observeChunk(e));
            let q;
            J?.start();
            try {
              q = r.executeModelStreamOnly(MA(R, p), n, b, x.getToolExecutionSet(), x.getDescriptionProps(), void 0);
            } catch (e) {
              throw J?.stop(), await this.cancelPendingAgentResponseComparison(), e;
            }
            const D = 1 === this.config.maxSteps,
              N = n.tokenDetails,
              U = n.shouldSuppressSelfSummaryAfterInputLimitFailure(N.usedTokens);
            if (!D && !n.tokenDetailsStaleAfterSummarization && !U && this.orchestrator.shouldStartBackgroundSummarization(N, r.getMessages(), f)) {
              const e = (0, c.rh)(N.usedTokens, N.maxTokens, this.config.backgroundSummarizationProps);
              LP.info(f, "Mid-loop background summarization trigger (model-stream-only): checking persist threshold", {
                usedTokens: N.usedTokens,
                maxTokens: N.maxTokens,
                unusedTokens: N.maxTokens - N.usedTokens,
                wouldMeetPersistThreshold: e,
                triggerThreshold: (0, c.B)(N.maxTokens, this.config.backgroundSummarizationProps),
                backgroundSummarizationConfig: this.config.backgroundSummarizationProps,
                persistConfig: {
                  unusedTokensThreshold: this.config.backgroundSummarizationProps.unusedTokensThresholdToPersistBackgroundSummarization,
                  unusedPercentTokensThreshold: this.config.backgroundSummarizationProps.unusedPercentTokensThresholdToPersistBackgroundSummarization
                }
              }), await this.orchestrator.handleSummarization(f, n, r, this.interactionListener, this.config, a, {
                backgroundSummarizationMode: c.X.Background,
                settledMessageCount: E.length,
                triggerReason: "approaching_token_limit",
                currentInvocationId: y,
                resourceAccessor: this.resourceAccessor,
                tools: x.getStaticTools(),
                descriptionProps: x.getDescriptionProps(),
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
                  userAutoRunInstructions: await this.getUserPermissionsFileAutoRunInstructions(f, a),
                  projectAutoRunInstructions: this.getProjectPermissionsFileAutoRunInstructions(a),
                  cursorRules: qw(a, this.config.nonFileRules, this.config.featureFlags),
                  agentSkills: a.agentSkills ?? []
                },
                automationTriggerContext: this.getAutomationTriggerContext(r.getMessages())
              });
            }
            let F, $, L, j, G;
            const z = async (e, t) => {
              await this.cancelPendingAgentResponseComparison();
              const r = e.preemptedAfterMs ?? 0;
              return LP.info(f, "Model sample preempted by pending steer", {
                invocationId: y,
                phase: e.phase,
                preemptedAfterMs: r,
                rejectedAfterCancel: t,
                graceMs: this.conversationActionReceiver.getContextInjectionToolSignal?.()?.idleModelSamplePreemption?.graceMs
              }), wA.increment(f, 1, {
                phase: e.phase
              }), vA.histogram(f, r), {
                toolCallDescriptors: [],
                responseMessages: [],
                steerPreemptedIdleSample: !0
              };
            };
            try {
              [F, $, L, j, G] = await Promise.all([q.response, q.extendedUsage, q.usage, q.toolCallDescriptors, q.invocationId, b.consumeStream(R, this.tapAgentResponseComparisonWarmup(f, q.fullStream, C, T), t)]);
            } catch (e) {
              if (!0 === J?.preempted) return await z(J, !0);
              throw await this.cancelPendingAgentResponseComparison(), e;
            } finally {
              J?.stop();
            }
            if (!0 === J?.preempted) return await z(J, !1);
            G !== y && LP.error(f, "Invocation ID mismatch. Bug in executeModelStreamOnly", void 0, {
              initialInvocationId: y,
              finalInvocationId: G
            }), LP.debug(f, "Setting token details for client token ring (model-stream-only)", {
              usedTokens: L.totalTokens,
              maxTokens: $.maxTokens,
              inputTokens: $.inputTokens,
              outputTokens: $.outputTokens,
              cacheReadTokens: $.cacheReadTokens,
              cacheWriteTokens: $.cacheWriteTokens
            });
            const H = dT(f, this.config, n, {
              messages: E,
              tools: x.getStaticTools(),
              descriptionProps: x.getDescriptionProps(),
              totalUsedTokens: L.totalTokens,
              maxTokens: $.maxTokens
            });
            if (n.setTokenDetails((0, Ze.zcK)(n.getPrivacyMode(), {
              usedTokens: L.totalTokens,
              maxTokens: $.maxTokens,
              breakdown: H.breakdown,
              promptContextUsageTree: H.promptContextUsageTree
            })), F.error || f.signal.aborted) {
              if (await this.cancelPendingAgentResponseComparison(), !0 !== this.config.skipErrorStateCheckpoint && !BA(F.error, p)) {
                t.appendPromptMessages((0, g.hr)(F.messages, n.getPrivacyMode()));
                const e = await n.computeNewStructure(f);
                u && (await u(f, e));
              }
              throw F.error ?? new B.T("User aborted request", M.C.Canceled);
            }
            n.addTurnUsage({
              inputTokens: $.inputTokens,
              outputTokens: $.outputTokens,
              cacheReadTokens: $.cacheReadTokens,
              cacheWriteTokens: $.cacheWriteTokens,
              reasoningTokens: $.reasoningTokens
            }), this.longReasoningStepAttemptUsage = {
              reasoningTokens: $.reasoningTokens
            };
            const W = void 0 !== x.getTool("SEND_MESSAGE");
            if (await this.maybeRetryProjectCoordinatorWithoutSendMessage({
              ctx: f,
              turn: t,
              hasToolCall: j.length > 0,
              hasSendMessageCapability: W,
              isProjectCoordinator: Zn(n),
              isSimulatedUserMessage: !0 === S.isSimulatedMsg,
              visibilityReminderAlreadyInjected: W && Cb(E),
              replyToMessageSender: j.length > 0 ? void 0 : await this.replyToMessageSender(f, t, S),
              mode: k,
              stoppedStep: {
                messages: F.messages,
                privacyMode: n.getPrivacyMode()
              },
              maxOutputTokenRetryDebug: p
            }), 0 === j.length && void 0 !== C && void 0 !== T) try {
              await this.enqueueAgentResponseComparisonIfEligible({
                ctx: f,
                parentInvocationId: G,
                responseMessages: F.messages,
                messages: C,
                tools: T,
                privacyMode: n.getPrivacyMode()
              });
            } finally {
              C = void 0, T = void 0;
            }
            0 === j.length && (await this.finalizePendingAgentResponseComparison(!0));
            const K = function (e, t) {
              const r = wx(nr(Bx(t)));
              let n = 0;
              for (const t of e) void 0 !== r[xx(t)] && (n += 1);
              return n;
            }(j, x.getToolExecutionSet());
            return K > 0 && (await b.sendToolRequestsListed(f, K)), {
              toolCallDescriptors: j,
              responseMessages: F.messages
            };
          } catch (e) {
            m.error = e, m.hasError = !0;
          } finally {
            $P(m);
          }
        }