async maybeInjectPreFinalConflictBarrier(e, t, r) {
          let n;
          try {
            n = this.resourceAccessor.get(gt.YhQ);
          } catch {
            n = void 0;
          }
          if (void 0 === n) return !1;
          const s = () => !0 === e.signal?.aborted;
          if (s()) return !1;
          const o = async t => {
            if (0 !== t.length) try {
              await (0, gt.eG3)(n, e, t, void 0 !== this.config.conversationId ? {
                conversationId: this.config.conversationId
              } : void 0);
            } catch (t) {
              LP.warn(e, "Conflict barrier release failed", {
                error: t
              });
            }
          };
          try {
            const i = await (0, gt.e7l)(n, e, {
                ...(void 0 !== this.config.conversationId ? {
                  conversationId: this.config.conversationId
                } : {})
              }),
              a = "timed-out" === i.kind ? "true" : "false";
            if ("mount-passive" === i.kind) return yA.increment(e, 1, {
              outcome: "mount_passive",
              timed_out: a
            }), !1;
            const c = "completed" === i.kind || "timed-out" === i.kind ? i.reminder : void 0,
              l = "completed" === i.kind || "timed-out" === i.kind ? i.events.map(e => e.eventId) : [];
            if (s()) return await o(l), !1;
            if (void 0 === c || 0 === c.length) return yA.increment(e, 1, {
              outcome: "checked",
              timed_out: a
            }), !1;
            const u = (0, yt.Mw)(c);
            try {
              await t.appendMessages((0, g.hr)([{
                role: "user",
                content: `<system_reminder>\n${u}\n</system_reminder>`
              }], r));
            } catch (e) {
              throw await o(l), e;
            }
            try {
              await (0, gt.uwM)(n, e, l, void 0 !== this.config.conversationId ? {
                conversationId: this.config.conversationId
              } : void 0);
            } catch (t) {
              LP.warn(e, "Conflict barrier ack failed", {
                error: t
              }), await o(l);
            }
            return yA.increment(e, 1, {
              outcome: "rescued",
              timed_out: a
            }), LP.info(e, "Local-sync conflict turn-end barrier injected", {
              eventCount: l.length,
              timedOut: "timed-out" === i.kind
            }), !0;
          } catch (t) {
            return yA.increment(e, 1, {
              outcome: "error",
              timed_out: "false"
            }), LP.warn(e, "Conflict turn-end barrier failed", {
              error: t
            }), !1;
          }
        }
        async createCliReflectGeneralFollowUpTurn(e, t, r, n, o, i) {
          const a = new ts.RGk({
            text: n,
            messageId: (0, J.randomUUID)(),
            isSimulatedMsg: !0
          });
          Kk(a), await this.interactionListener.sendUpdate(e, (0, Ze.btc)(s.L.userMessageAppended(a), t.getPrivacyMode()));
          const c = await t.createAgentTurn(e, a, o, this.config, this.resourceAccessor);
          if (this.config.immediatelyUpdateStateOnNewTurn) if (this.config.fireAndForgetCheckpoints) t.computeNewStructure(e).then(async t => {
            i && (await i(e, t));
          }).catch(t => {
            LP.error(e, "Failed to persist checkpoint after creating CLI reflect-general follow-up turn", {
              error: t
            });
          });else {
            const r = await t.computeNewStructure(e);
            i && (await i(e, r));
          }
          return c;
        }
        async shouldDeferProactiveCompaction(e, t) {
          const r = this.config.shouldDeferProactiveCompaction;
          if (void 0 === r || WP(t)) return !1;
          try {
            const n = await r(e, t);
            return n && LP.info(e, "[cloud-summarization] Deferring proactive compaction while a background summarization is in flight", {
              usedTokens: t.usedTokens,
              maxTokens: t.maxTokens
            }), n;
          } catch (t) {
            return LP.warn(e, "[cloud-summarization] Proactive compaction deferral check failed; compacting", {
              error: t
            }), !1;
          }
        }
        markRestoredTokenDetailsStaleAfterCompaction(e, t, r) {
          if (1 === this.config.maxSteps) return;
          if (t.tokenDetailsStaleAfterSummarization) return;
          const n = t.tokenDetails,
            s = r.getMessages();
          if (!this.orchestrator.shouldStartBackgroundSummarization(n, s, e)) return;
          (function (e) {
            const t = e.messageCountAtLastCompaction;
            return !(void 0 === t || e.messages.length < t || e.messages.slice(t).some(e => "assistant" === e.role));
          })({
            messages: s,
            messageCountAtLastCompaction: t.messageCountAtLastCompaction
          }) && (t.tokenDetailsStaleAfterSummarization = !0, LP.info(e, "[summarization-trigger] Restored token details predate the last compaction (no model call since); suppressing turn-start trigger until fresh usage arrives", {
            restoredUsedTokens: n.usedTokens,
            maxTokens: n.maxTokens,
            messageCountAtLastCompaction: t.messageCountAtLastCompaction,
            messageCount: s.length
          }));
        }
        async maybeAdoptPendingSummary(e, t, r, n) {
          const s = this.config.pendingSummaryStore,
            o = this.config.conversationId;
          if (void 0 === s || void 0 === o) return;
          if (1 === this.config.maxSteps) return;
          if (null !== t.backgroundSummarizationPromiseInfo) return;
          const i = s.claimPendingGeneration?.(o);
          if (void 0 !== i) {
            const {
              promiseInfo: e,
              messagesSummarized: r
            } = i;
            return void t.setBackgroundSummarizationState(e, r, {
              cancelled: !1
            });
          }
          let a = "unknown";
          try {
            const i = r.getMessages(),
              l = await async function (e) {
                const {
                    ctx: t
                  } = e,
                  r = await e.store.take(t, e.conversationId);
                if (void 0 === r) return void fE.increment(t, 1, {
                  model: "none",
                  outcome: "empty"
                });
                gE.histogram(t, Date.now() - r.createdAtMs, {
                  model: r.modelId ?? "unknown"
                });
                const n = () => {
                  void 0 !== r.summaryLifecycleId && Vx(t, Hx({
                    ...r,
                    summaryLifecycleId: r.summaryLifecycleId,
                    summarizationModelId: r.modelId
                  }), "prefix_invalid");
                };
                if (2 !== r.version) return void fE.increment(t, 1, {
                  model: r.modelId ?? "unknown",
                  outcome: "rejected_version"
                });
                if (r.messagesSummarizedCount > e.currentMessages.length) return fE.increment(t, 1, {
                  model: r.modelId,
                  outcome: "rejected_too_few_messages"
                }), n();
                if (!e.stillWarrantsCompaction(r)) return void fE.increment(t, 1, {
                  model: r.modelId,
                  outcome: "rejected_threshold"
                });
                const s = e.currentMessages.slice(0, r.messagesSummarizedCount);
                if ((await vE(e.privacyMode, s)) !== r.prefixHashB64) return fE.increment(t, 1, {
                  model: r.modelId,
                  outcome: "rejected_prefix_mismatch"
                }), hE.info(t, "[summarization-adopt] Pending summary prefix mismatch; falling back to normal behavior", {
                  messagesSummarizedCount: r.messagesSummarizedCount,
                  currentMessagesCount: e.currentMessages.length,
                  stashAgeMs: Date.now() - r.createdAtMs
                }), n();
                const o = _E({
                  privacyMode: e.privacyMode,
                  record: r,
                  validatedPrefixMessages: s
                });
                return {
                  record: r,
                  result: o,
                  prefixMessages: s
                };
              }({
                ctx: e,
                store: s,
                conversationId: o,
                privacyMode: t.getPrivacyMode(),
                currentMessages: i,
                stillWarrantsCompaction: e => {
                  if (nk(e)) return !0;
                  const r = t.tokenDetails,
                    n = {
                      ...this.config.backgroundSummarizationProps,
                      usedTokensThresholdToStartBackgroundSummarization: e.usedTokensThresholdToStartBackgroundSummarization ?? this.config.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization,
                      usedTokensThresholdToPersistBackgroundSummarization: e.usedTokensThresholdToPersistBackgroundSummarization ?? this.config.backgroundSummarizationProps.usedTokensThresholdToPersistBackgroundSummarization
                    };
                  return (0, c.rh)(r.usedTokens, r.maxTokens, n) || (0, c.Xx)(e.startUsedTokens, e.startMaxTokens, n) || jA(this.promptMessageReadCache.unwrap(i)) >= zP;
                }
              });
            if (void 0 === l) return;
            const {
              record: u,
              result: d,
              prefixMessages: p
            } = l;
            a = u.modelId, "self" === u.summarizerType && (d.onPersisted = () => t.incrementSelfSummaryCount()), t.setBackgroundSummarizationState({
              kind: "pending_adoption",
              promise: Promise.resolve(d),
              modelId: u.modelId,
              summarizerType: u.summarizerType,
              startInvocationId: u.startInvocationId,
              startUsedTokens: u.startUsedTokens,
              startMaxTokens: u.startMaxTokens,
              triggerReason: u.triggerReason,
              lifecycle: void 0 === u.summaryLifecycleId ? void 0 : Hx({
                summaryLifecycleId: u.summaryLifecycleId,
                summarizationModelId: u.modelId,
                mainModelId: this.config.modelId,
                summarizerType: u.summarizerType
              })
            }, p, {
              cancelled: !1
            }), t.setBackgroundSummarizationHasCompleted(0);
            const m = void 0 !== (await this.orchestrator.handleSummarization(e, t, r, this.interactionListener, this.config, n, {
              backgroundSummarizationMode: c.X.BackgroundAndPersistIfCompleted,
              triggerReason: "pending_summary_adopted",
              currentInvocationId: t.lastStepInvocationId,
              resourceAccessor: this.resourceAccessor
            }));
            fE.increment(e, 1, {
              model: u.modelId,
              outcome: m ? "adopted" : "persist_declined"
            }), LP.info(e, m ? "[summarization-adopt] Adopted pending summary" : "[summarization-adopt] Pending summary passed validation but was not persisted", {
              model: u.modelId,
              summarizerType: u.summarizerType,
              messagesSummarizedCount: u.messagesSummarizedCount,
              stashAgeMs: Date.now() - u.createdAtMs
            });
          } catch (r) {
            fE.increment(e, 1, {
              model: a,
              outcome: "error"
            }), LP.warn(e, "[summarization-adopt] Failed to adopt pending summary; falling back to normal behavior", {
              error: r
            }), t.clearBackgroundSummarizationState();
          }
        }
        mergeRequestContextTools(e, t) {
          const r = [...e];
          for (const e of t) {
            const t = "_privacyMode" in e ? (0, Ze.qQx)(e, g.P$.UNSAFE_ALWAYS_ALLOWED) : e;
            r.some(e => e.name === t.name) || r.push({
              name: t.name,
              providerIdentifier: t.providerIdentifier,
              toolName: t.toolName,
              description: t.description,
              inputSchema: (0, gt.Hvh)(t),
              clientKey: t.providerIdentifier
            });
          }
          return r;
        }
        async executeStepWithMetrics(e, t, r, n, s, o, i, a, c, l, u, d, p) {
          const {
            result: m,
            stepToolCountingState: h,
            toolCallIdentityResolver: f
          } = await this.executeStepWithCommonMetrics(e, t, r, n, s, o, i, a, c, (e, r, d) => this.runStep(e, t, r, n, s, o, i, a, c, l, u, d), d, p);
          return {
            ...m,
            stepToolCountingState: h,
            toolCallIdentityResolver: f
          };
        }
        async buildStepSummarizationContext(e, t, r, n, s, o, i, a) {
          const c = await t.userMessage.get(e),
            {
              tools: l,
              extraT: u,
              descriptionProps: d,
              toolSetHandle: p
            } = await wP({
              ctx: e,
              config: this.config,
              toolsGenerator: n,
              resourceAccessor: this.resourceAccessor,
              stateHandler: r,
              mode: r.resolveStepMode(c),
              mcpTools: s,
              repositoryInfos: o,
              requestContext: i,
              fileOperationLockManager: a,
              contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
            });
          return {
            tools: l,
            extraT: u,
            descriptionProps: d,
            toolCallIdentityResolver: p
          };
        }
        recordStepToolCallMetrics(e, t) {
          const r = {
            hasFailedToolCalls: t.hasFailedToolCalls(),
            hasUnexpectedToolCallErrors: t.hasUnexpectedToolCallErrors(),
            success: "true",
            errorName: "none"
          };
          KA.histogram(e, t.toolCallCount, r), t.toolCallCount > 0 && VA.histogram(e, t.toolCallCount, {
            ...r,
            ...(0, O.Kw)(e),
            "user.is_dev": (0, O.bx)(e) ? "true" : "false"
          });
        }
        async executeStepWithCommonMetrics(e, t, r, n, s, o, i, a, c, l, u, d) {
          const p = new hC(),
            m = fC(p)(r.wrappedPromptExecutor),
            {
              tools: h,
              extraT: f,
              descriptionProps: g,
              toolCallIdentityResolver: y
            } = await this.buildStepSummarizationContext(e, t, n, s, o, i, a, c),
            w = await this.runWithSummarizationRetry(e, n, r.rootPromptExecutor, a, h, f, g, e => this.runWithMaxTokensRetry(e, r.rootPromptExecutor, (e, t) => (this.longReasoningStepAttemptUsage = void 0, l(e, m, t)), u, d)),
            v = this.longReasoningStepAttemptUsage;
          return this.longReasoningStepAttemptUsage = void 0, void 0 !== v && this.observeLongReasoningReminderCall(e, t, v.reasoningTokens), this.recordStepToolCallMetrics(e, p), {
            result: w,
            stepToolCountingState: p,
            tools: h,
            toolCallIdentityResolver: y
          };
        }
        async applyPostStepProcessing(e, t, r, n, s, o, i) {
          if (s && this.config.reminders && this.config.reminders.length > 0) {
            const t = await Promise.all(n.todos.map(t => t.get(e)));
            n.assertRootPromptBlobsLoadedForFullPromptRead();
            const s = this.promptMessageReadCache.unwrap(r.getMessages());
            await jx(o, this.config.reminders, t.map(e => (0, Ze.oaR)(e, g.P$.UNSAFE_ALWAYS_ALLOWED)), s);
          }
          if (wC(e) && yC(o), t.appendPromptMessages((0, g.hr)(o, n.getPrivacyMode())), this.applyLongReasoningReminderAfterStep(e, t, r, n.getPrivacyMode(), s), this.config.messageHistoryModifier) {
            n.assertRootPromptBlobsLoadedForFullPromptRead();
            const e = (0, g.eb)(r.getMessages(), g.P$.UNSAFE_ALWAYS_ALLOWED),
              t = this.config.messageHistoryModifier(e);
            t && (n.invalidateRootPromptPrefix(), r.clearMessages(), r.appendMessages((0, g.hr)(t, n.getPrivacyMode())));
          }
          let a = Promise.resolve();
          if (this.config.fireAndForgetCheckpoints) a = n.computeNewStructure(e).then(async t => {
            await i(e, t);
          }).catch(t => {
            LP.error(e, "Failed to persist checkpoint after step", {
              error: t
            });
          });else {
            const t = await n.computeNewStructure(e);
            await i(e, t);
          }
          this.config.afterStepCheckpoint?.(e, a);
        }
        async setupStep(e, t, r) {
          const n = performance.now(),
            s = await r.userMessage.get(e);
          void 0 === t.mode && t.setMode(t.resolveTurnMode(s));
          const o = new Yk();
          return e.get(O.zo)?.("setupStepMs", performance.now() - n), {
            fileOperationLockManager: o
          };
        }
        async runSingleStep(e, t, r, n, s, o, i, a, c) {
          const l = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const u = FP(l, (0, d.VI)(e.withName("runSingleStep")), !1).ctx,
              {
                fileOperationLockManager: p
              } = await this.setupStep(u, r, n);
            try {
              const {
                hasToolCall: e,
                responseMessages: l
              } = await this.executeStepWithMetrics(u, n, {
                wrappedPromptExecutor: t,
                rootPromptExecutor: t
              }, r, s, o, i, a, p, c);
              return await this.applyPostStepProcessing(u, n, t, r, e, l, c), {
                hasToolCall: e
              };
            } finally {
              gA.increment(u, 1, {});
            }
          } catch (e) {
            l.error = e, l.hasError = !0;
          } finally {
            $P(l);
          }
        }
        async buildToolExecutionContext(e, t, r, n, s, o, i, a, c) {
          const l = (0, hn.uw)(e);
          if (void 0 === t.mode) throw new Error("stateHandler.mode must be set before building tool execution context");
          const u = t.mode,
            d = this.config.toolsGenerator({
              resourceAccessor: this.resourceAccessor,
              stateHandler: t,
              agentSessionId: this.config.agentSessionId,
              mcpTools: n,
              repositoryInfos: s,
              blobStore: t.getBlobStore(),
              mode: u,
              loggingContext: e,
              requestContext: o,
              fileOperationLockManager: i,
              smartModeClassifierMode: this.config.smartModeClassifierMode,
              smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
              autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
            }),
            p = d.getStaticTools(),
            m = void 0 === a ? p : p.filter(e => a.has(e.name) || e.name === c),
            h = d.getToolExecutionSet(m),
            f = nr(h),
            g = sr(h),
            y = wx(f),
            w = {
              allTools: ur(f)
            },
            v = await this.getUserPermissionsFileAutoRunInstructions(e, o),
            _ = this.getProjectPermissionsFileAutoRunInstructions(o),
            b = {
              repositoryInfos: s,
              shouldQueryProd: o.repositoryInfoShouldQueryProd,
              stateHandler: t,
              strictArgParsing: !0 === this.config.strictArgParsing,
              modelVendor: this.config.modelInfo?.vendor,
              enableToolArgPreservation: !0 === this.config.enableToolArgPreservation,
              enableHookAdditionalContext: !0 === this.config.featureFlags?.enableHookAdditionalContext,
              enableAgentStoreConflictNoticeCollector: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
              enableAgentStoreConflictNotices: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
              writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
              onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
              workspacePaths: o.env?.workspacePaths,
              userAutoRunInstructions: v,
              projectAutoRunInstructions: _,
              cursorRules: qw(o, this.config.nonFileRules, this.config.featureFlags),
              agentSkills: o.agentSkills ?? [],
              contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
            },
            S = new mn((0, We.F)(this.interactionListener, t.getPrivacyMode()), r, l, void 0, this.config.thinkingStyle, _e(this.config), this.createAfterAgentThoughtCallback(l, o));
          return {
            toolMap: y,
            interactionHandler: S,
            extraT: b,
            renderProps: w,
            directDynamicToolNames: g,
            recordToolCallResult: S.recordToolCallResult.bind(S)
          };
        }
        async buildDeferredToolExecutionContext(e, t, r, n, s, o, i, a) {
          const c = r.turns[r.turns.length - 1];
          if (!c) throw new Error("No turns in conversation state");
          const l = await c.get(e);
          if (!(l instanceof Wk)) throw new Error("Expected last turn to be an agent turn");
          const {
              stateHandler: u,
              toolCallRecorder: d,
              stateOps: p
            } = function (e, t) {
              const r = [],
                n = new Proxy(e, {
                  get(e, t, n) {
                    if ("setActiveBranchName" === t) return t => (r.push({
                      type: "setActiveBranchName",
                      branchName: t
                    }), e.setActiveBranchName(t));
                    if ("persistSubagentState" === t) return (t, n, s, o) => (r.push({
                      type: "persistSubagentState",
                      subagentId: n,
                      subagentType: s,
                      state: o
                    }), e.persistSubagentState(t, n, s, o));
                    if ("setPlan" === t) return t => (r.push({
                      type: "setPlan",
                      plan: void 0 === t ? void 0 : (0, Ze.xUl)(t, g.P$.UNSAFE_ALWAYS_ALLOWED)
                    }), e.setPlan(t));
                    if ("setMode" === t) return t => (r.push({
                      type: "setMode",
                      mode: t
                    }), e.setMode(t));
                    if ("setTodos" === t) return t => (r.push({
                      type: "setTodos",
                      todos: t.map(e => (0, Ze.oaR)(e, g.P$.UNSAFE_ALWAYS_ALLOWED))
                    }), e.setTodos(t));
                    if ("upsertPlanEntry" === t) return t => (r.push({
                      type: "upsertPlanEntry",
                      entry: t
                    }), e.upsertPlanEntry(t));
                    if ("setGoalState" === t) return t => (r.push({
                      type: "setGoalState",
                      goalState: t
                    }), e.setGoalState(t));
                    if ("appendCommunicateUpdateHistoryEntry" === t) return t => (r.push({
                      type: "appendCommunicateUpdateHistoryEntry",
                      entry: t
                    }), e.appendCommunicateUpdateHistoryEntry(t));
                    if ("recordReadPath" === t) return t => (r.push({
                      type: "recordReadPath",
                      path: t.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)
                    }), e.recordReadPath(t));
                    if ("markAskQuestionCompleted" === t) return t => (r.push({
                      type: "markAskQuestionCompleted",
                      originalToolCallId: t
                    }), e.markAskQuestionCompleted(t));
                    const s = Reflect.get(e, t, n);
                    return "function" == typeof s ? s.bind(e) : s;
                  }
                });
              return {
                stateHandler: n,
                toolCallRecorder: {
                  recordToolCall(e, t) {
                    r.push({
                      type: "recordToolCall",
                      toolCall: (0, Ze.tTx)(e, g.P$.UNSAFE_ALWAYS_ALLOWED),
                      toolCallId: t
                    });
                  },
                  async recordPendingToolCall(e, r, n) {
                    await t.upsertToolCall(e, r, n);
                  },
                  async upsertToolCall(e, t, n) {
                    r.push({
                      type: "recordToolCall",
                      toolCall: (0, Ze.tTx)(t, g.P$.UNSAFE_ALWAYS_ALLOWED),
                      toolCallId: n
                    });
                  }
                },
                stateOps: r
              };
            }(r, l),
            m = s.allowedToolNames ? new Set(s.allowedToolNames) : void 0,
            h = function (e, t) {
              return void 0 !== e.effectiveNativeToolCall && !0 === t?.has(e.toolName) ? e.effectiveNativeToolCall.toolName : void 0;
            }(t, m),
            f = this.mergeRequestContextTools(n, o.tools),
            y = await this.buildToolExecutionContext(e, u, d, f, o.repositoryInfo, o, i, m, h);
          return void 0 === m || m.has(y.toolMap[t.toolName]?.name ?? t.toolName) || y.directDynamicToolNames.has(xx(t)) || LP.warn(e, a, {
            toolCallId: t.toolCallId,
            toolName: t.toolName,
            allowedToolCount: m.size
          }), s.stepReadPathDedup ??= new Set(), y.extraT.stepReadPathDedup = s.stepReadPathDedup, {
            stateOps: p,
            ...y
          };
        }
        async runModelStep(e, t, r, n, s, o, i, a, c) {
          const l = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const u = FP(l, (0, d.VI)(e.withName("runModelStep")), !1).ctx,
              {
                fileOperationLockManager: p
              } = await this.setupStep(u, r, n),
              {
                toolCallDescriptors: m,
                responseMessages: h,
                availableToolNames: f,
                steerPreemptedIdleSample: g
              } = await this.executeModelStepWithMetrics(u, n, {
                wrappedPromptExecutor: t,
                rootPromptExecutor: t
              }, r, s, o, i, a, p, c);
            return {
              toolCallDescriptors: m,
              splitStepData: {
                modelResponseMessages: h,
                requestContext: a,
                allowedToolNames: f,
                ...(!0 === g ? {
                  steerPreemptedIdleSample: !0
                } : {})
              }
            };
          } catch (e) {
            l.error = e, l.hasError = !0;
          } finally {
            $P(l);
          }
        }
        async executeToolCall(e, t, r, n, s, o, i) {
          const {
              stateOps: a,
              toolMap: c,
              interactionHandler: l,
              extraT: u,
              recordToolCallResult: d,
              renderProps: p,
              directDynamicToolNames: m
            } = await this.buildDeferredToolExecutionContext(e, t, r, n, s, o, i, "Rejected deferred split-step tool call outside model-visible tool allowlist"),
            h = await Tx(e, t, c, l, u, d, p, void 0, void 0, m);
          return {
            toolCallId: t.toolCallId,
            resultMessage: h,
            stateOps: a
          };
        }
        async prepareSubagent(e, t, r, n, s, o, i) {
          const {
              toolMap: a,
              extraT: c
            } = await this.buildDeferredToolExecutionContext(e, t, r, n, s, o, i, "Rejected deferred split-step subagent preparation outside model-visible tool allowlist"),
            l = xx(t),
            u = a[l];
          if (void 0 === u) throw new Error(`Tool not found: ${l}`);
          if (void 0 === u.prepareSubagent) throw new Error(`Tool does not support subagent preparation: ${l}`);
          return await u.prepareSubagent(e.with(q, er(u, l)), Ex(t), {
            toolCallId: t.toolCallId,
            ...c
          });
        }
        async finalizeStep(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = FP(i, (0, d.VI)(e.withName("finalizeStep")), !1).ctx,
              c = s.turns[s.turns.length - 1];
            if (!c) return {
              state: await s.computeNewStructure(a),
              hasToolCall: !1
            };
            const l = await c.get(a);
            if (!(l instanceof Wk)) throw new Error("Expected last turn to be an agent turn");
            const u = [...t.modelResponseMessages, ...r.map(e => e.resultMessage)],
              p = r.length > 0;
            for (const e of function (e) {
              return e.flatMap(e => e.stateOps ?? []);
            }(r)) await fA(a, s, l, e);
            try {
              await this.applyPostStepProcessing(a, l, n, s, p, u, o);
              return {
                state: await s.computeNewStructure(a),
                hasToolCall: p
              };
            } finally {
              gA.increment(a, 1, {});
            }
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            $P(i);
          }
        }
        async executeModelStepWithMetrics(e, t, r, n, s, o, i, a, c, l) {
          const {
            result: u,
            tools: d
          } = await this.executeStepWithCommonMetrics(e, t, r, n, s, o, i, a, c, (e, r, u) => this.runModelOnlyStep(e, t, r, n, s, o, i, a, c, l, u));
          return {
            ...u,
            availableToolNames: d.map(e => e.name)
          };
        }