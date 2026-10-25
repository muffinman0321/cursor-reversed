async maybeInjectPreFinalConflictBarrier(e, t, r) {
          let n;
          try {
            n = this.resourceAccessor.get(GW.YhQ);
          } catch {
            n = void 0;
          }
          if (void 0 === n) return !1;
          const o = () => !0 === e.signal?.aborted;
          if (o()) return !1;
          const s = async t => {
            if (0 !== t.length) try {
              await (0, GW.eG3)(n, e, t, void 0 !== this.config.conversationId ? {
                conversationId: this.config.conversationId
              } : void 0);
            } catch (t) {
              GAe.warn(e, "Conflict barrier release failed", {
                error: t
              });
            }
          };
          try {
            const i = await (0, GW.e7l)(n, e, {
                ...(void 0 !== this.config.conversationId ? {
                  conversationId: this.config.conversationId
                } : {})
              }),
              a = "timed-out" === i.kind ? "true" : "false";
            if ("mount-passive" === i.kind) return SPe.increment(e, 1, {
              outcome: "mount_passive",
              timed_out: a
            }), !1;
            const l = "completed" === i.kind || "timed-out" === i.kind ? i.reminder : void 0,
              c = "completed" === i.kind || "timed-out" === i.kind ? i.events.map(e => e.eventId) : [];
            if (o()) return await s(c), !1;
            if (void 0 === l || 0 === l.length) return SPe.increment(e, 1, {
              outcome: "checked",
              timed_out: a
            }), !1;
            const u = (0, QW.Mw)(l);
            try {
              await t.appendMessages(Nr([{
                role: "user",
                content: `<system_reminder>\n${u}\n</system_reminder>`
              }], r));
            } catch (e) {
              throw await s(c), e;
            }
            try {
              await (0, GW.uwM)(n, e, c, void 0 !== this.config.conversationId ? {
                conversationId: this.config.conversationId
              } : void 0);
            } catch (t) {
              GAe.warn(e, "Conflict barrier ack failed", {
                error: t
              }), await s(c);
            }
            return SPe.increment(e, 1, {
              outcome: "rescued",
              timed_out: a
            }), GAe.info(e, "Local-sync conflict turn-end barrier injected", {
              eventCount: c.length,
              timedOut: "timed-out" === i.kind
            }), !0;
          } catch (t) {
            return SPe.increment(e, 1, {
              outcome: "error",
              timed_out: "false"
            }), GAe.warn(e, "Conflict turn-end barrier failed", {
              error: t
            }), !1;
          }
        }
        async createCliReflectGeneralFollowUpTurn(e, t, r, n, o, s) {
          const i = new X.RGk({
            text: n,
            messageId: (0, Ah.randomUUID)(),
            isSimulatedMsg: !0
          });
          cke(i), await this.interactionListener.sendUpdate(e, wW(je.userMessageAppended(i), t.getPrivacyMode()));
          const a = await t.createAgentTurn(e, i, o, this.config, this.resourceAccessor);
          if (this.config.immediatelyUpdateStateOnNewTurn) if (this.config.fireAndForgetCheckpoints) t.computeNewStructure(e).then(async t => {
            s && (await s(e, t));
          }).catch(t => {
            GAe.error(e, "Failed to persist checkpoint after creating CLI reflect-general follow-up turn", {
              error: t
            });
          });else {
            const r = await t.computeNewStructure(e);
            s && (await s(e, r));
          }
          return a;
        }
        async shouldDeferProactiveCompaction(e, t) {
          const r = this.config.shouldDeferProactiveCompaction;
          if (void 0 === r || XAe(t)) return !1;
          try {
            const n = await r(e, t);
            return n && GAe.info(e, "[cloud-summarization] Deferring proactive compaction while a background summarization is in flight", {
              usedTokens: t.usedTokens,
              maxTokens: t.maxTokens
            }), n;
          } catch (t) {
            return GAe.warn(e, "[cloud-summarization] Proactive compaction deferral check failed; compacting", {
              error: t
            }), !1;
          }
        }
        markRestoredTokenDetailsStaleAfterCompaction(e, t, r) {
          if (1 === this.config.maxSteps) return;
          if (t.tokenDetailsStaleAfterSummarization) return;
          const n = t.tokenDetails,
            o = r.getMessages();
          if (!this.orchestrator.shouldStartBackgroundSummarization(n, o, e)) return;
          (function (e) {
            const t = e.messageCountAtLastCompaction;
            return !(void 0 === t || e.messages.length < t || e.messages.slice(t).some(e => "assistant" === e.role));
          })({
            messages: o,
            messageCountAtLastCompaction: t.messageCountAtLastCompaction
          }) && (t.tokenDetailsStaleAfterSummarization = !0, GAe.info(e, "[summarization-trigger] Restored token details predate the last compaction (no model call since); suppressing turn-start trigger until fresh usage arrives", {
            restoredUsedTokens: n.usedTokens,
            maxTokens: n.maxTokens,
            messageCountAtLastCompaction: t.messageCountAtLastCompaction,
            messageCount: o.length
          }));
        }
        async maybeAdoptPendingSummary(e, t, r, n) {
          const o = this.config.pendingSummaryStore,
            s = this.config.conversationId;
          if (void 0 === o || void 0 === s) return;
          if (1 === this.config.maxSteps) return;
          if (null !== t.backgroundSummarizationPromiseInfo) return;
          const i = o.claimPendingGeneration?.(s);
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
                if (void 0 === r) return void CEe.increment(t, 1, {
                  model: "none",
                  outcome: "empty"
                });
                IEe.histogram(t, Date.now() - r.createdAtMs, {
                  model: r.modelId ?? "unknown"
                });
                const n = () => {
                  void 0 !== r.summaryLifecycleId && uEe(t, aEe({
                    ...r,
                    summaryLifecycleId: r.summaryLifecycleId,
                    summarizationModelId: r.modelId
                  }), "prefix_invalid");
                };
                if (2 !== r.version) return void CEe.increment(t, 1, {
                  model: r.modelId ?? "unknown",
                  outcome: "rejected_version"
                });
                if (r.messagesSummarizedCount > e.currentMessages.length) return CEe.increment(t, 1, {
                  model: r.modelId,
                  outcome: "rejected_too_few_messages"
                }), n();
                if (!e.stillWarrantsCompaction(r)) return void CEe.increment(t, 1, {
                  model: r.modelId,
                  outcome: "rejected_threshold"
                });
                const o = e.currentMessages.slice(0, r.messagesSummarizedCount);
                if ((await MEe(e.privacyMode, o)) !== r.prefixHashB64) return CEe.increment(t, 1, {
                  model: r.modelId,
                  outcome: "rejected_prefix_mismatch"
                }), EEe.info(t, "[summarization-adopt] Pending summary prefix mismatch; falling back to normal behavior", {
                  messagesSummarizedCount: r.messagesSummarizedCount,
                  currentMessagesCount: e.currentMessages.length,
                  stashAgeMs: Date.now() - r.createdAtMs
                }), n();
                const s = REe({
                  privacyMode: e.privacyMode,
                  record: r,
                  validatedPrefixMessages: o
                });
                return {
                  record: r,
                  result: s,
                  prefixMessages: o
                };
              }({
                ctx: e,
                store: o,
                conversationId: s,
                privacyMode: t.getPrivacyMode(),
                currentMessages: i,
                stillWarrantsCompaction: e => {
                  if (vxe(e)) return !0;
                  const r = t.tokenDetails,
                    n = {
                      ...this.config.backgroundSummarizationProps,
                      usedTokensThresholdToStartBackgroundSummarization: e.usedTokensThresholdToStartBackgroundSummarization ?? this.config.backgroundSummarizationProps.usedTokensThresholdToStartBackgroundSummarization,
                      usedTokensThresholdToPersistBackgroundSummarization: e.usedTokensThresholdToPersistBackgroundSummarization ?? this.config.backgroundSummarizationProps.usedTokensThresholdToPersistBackgroundSummarization
                    };
                  return Jt(r.usedTokens, r.maxTokens, n) || jt(e.startUsedTokens, e.startMaxTokens, n) || YPe(this.promptMessageReadCache.unwrap(i)) >= KAe;
                }
              });
            if (void 0 === l) return;
            const {
              record: c,
              result: u,
              prefixMessages: d
            } = l;
            a = c.modelId, "self" === c.summarizerType && (u.onPersisted = () => t.incrementSelfSummaryCount()), t.setBackgroundSummarizationState({
              kind: "pending_adoption",
              promise: Promise.resolve(u),
              modelId: c.modelId,
              summarizerType: c.summarizerType,
              startInvocationId: c.startInvocationId,
              startUsedTokens: c.startUsedTokens,
              startMaxTokens: c.startMaxTokens,
              triggerReason: c.triggerReason,
              lifecycle: void 0 === c.summaryLifecycleId ? void 0 : aEe({
                summaryLifecycleId: c.summaryLifecycleId,
                summarizationModelId: c.modelId,
                mainModelId: this.config.modelId,
                summarizerType: c.summarizerType
              })
            }, d, {
              cancelled: !1
            }), t.setBackgroundSummarizationHasCompleted(0);
            const p = void 0 !== (await this.orchestrator.handleSummarization(e, t, r, this.interactionListener, this.config, n, {
              backgroundSummarizationMode: Ut.BackgroundAndPersistIfCompleted,
              triggerReason: "pending_summary_adopted",
              currentInvocationId: t.lastStepInvocationId,
              resourceAccessor: this.resourceAccessor
            }));
            CEe.increment(e, 1, {
              model: c.modelId,
              outcome: p ? "adopted" : "persist_declined"
            }), GAe.info(e, p ? "[summarization-adopt] Adopted pending summary" : "[summarization-adopt] Pending summary passed validation but was not persisted", {
              model: c.modelId,
              summarizerType: c.summarizerType,
              messagesSummarizedCount: c.messagesSummarizedCount,
              stashAgeMs: Date.now() - c.createdAtMs
            });
          } catch (r) {
            CEe.increment(e, 1, {
              model: a,
              outcome: "error"
            }), GAe.warn(e, "[summarization-adopt] Failed to adopt pending summary; falling back to normal behavior", {
              error: r
            }), t.clearBackgroundSummarizationState();
          }
        }
        mergeRequestContextTools(e, t) {
          const r = [...e];
          for (const e of t) {
            const t = "_privacyMode" in e ? wC(e, Zt.UNSAFE_ALWAYS_ALLOWED) : e;
            r.some(e => e.name === t.name) || r.push({
              name: t.name,
              providerIdentifier: t.providerIdentifier,
              toolName: t.toolName,
              description: t.description,
              inputSchema: (0, GW.Hvh)(t),
              clientKey: t.providerIdentifier
            });
          }
          return r;
        }
        async executeStepWithMetrics(e, t, r, n, o, s, i, a, l, c, u, d, p) {
          const {
            result: h,
            stepToolCountingState: m,
            toolCallIdentityResolver: f
          } = await this.executeStepWithCommonMetrics(e, t, r, n, o, s, i, a, l, (e, r, d) => this.runStep(e, t, r, n, o, s, i, a, l, c, u, d), d, p);
          return {
            ...h,
            stepToolCountingState: m,
            toolCallIdentityResolver: f
          };
        }
        async buildStepSummarizationContext(e, t, r, n, o, s, i, a) {
          const l = await t.userMessage.get(e),
            {
              tools: c,
              extraT: u,
              descriptionProps: d,
              toolSetHandle: p
            } = await kAe({
              ctx: e,
              config: this.config,
              toolsGenerator: n,
              resourceAccessor: this.resourceAccessor,
              stateHandler: r,
              mode: r.resolveStepMode(l),
              mcpTools: o,
              repositoryInfos: s,
              requestContext: i,
              fileOperationLockManager: a,
              contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
            });
          return {
            tools: c,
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
          QPe.histogram(e, t.toolCallCount, r), t.toolCallCount > 0 && eMe.histogram(e, t.toolCallCount, {
            ...r,
            ...um(e),
            "user.is_dev": Dm(e) ? "true" : "false"
          });
        }
        async executeStepWithCommonMetrics(e, t, r, n, o, s, i, a, l, c, u, d) {
          const p = new TCe(),
            h = ECe(p)(r.wrappedPromptExecutor),
            {
              tools: m,
              extraT: f,
              descriptionProps: g,
              toolCallIdentityResolver: y
            } = await this.buildStepSummarizationContext(e, t, n, o, s, i, a, l),
            v = await this.runWithSummarizationRetry(e, n, r.rootPromptExecutor, a, m, f, g, e => this.runWithMaxTokensRetry(e, r.rootPromptExecutor, (e, t) => (this.longReasoningStepAttemptUsage = void 0, c(e, h, t)), u, d)),
            w = this.longReasoningStepAttemptUsage;
          return this.longReasoningStepAttemptUsage = void 0, void 0 !== w && this.observeLongReasoningReminderCall(e, t, w.reasoningTokens), this.recordStepToolCallMetrics(e, p), {
            result: v,
            stepToolCountingState: p,
            tools: m,
            toolCallIdentityResolver: y
          };
        }
        async applyPostStepProcessing(e, t, r, n, o, s, i) {
          if (o && this.config.reminders && this.config.reminders.length > 0) {
            const t = await Promise.all(n.todos.map(t => t.get(e)));
            n.assertRootPromptBlobsLoadedForFullPromptRead();
            const o = this.promptMessageReadCache.unwrap(r.getMessages());
            await oEe(s, this.config.reminders, t.map(e => lS(e, Zt.UNSAFE_ALWAYS_ALLOWED)), o);
          }
          if (ACe(e) && ICe(s), t.appendPromptMessages(Nr(s, n.getPrivacyMode())), this.applyLongReasoningReminderAfterStep(e, t, r, n.getPrivacyMode(), o), this.config.messageHistoryModifier) {
            n.assertRootPromptBlobsLoadedForFullPromptRead();
            const e = Fr(r.getMessages(), Zt.UNSAFE_ALWAYS_ALLOWED),
              t = this.config.messageHistoryModifier(e);
            t && (n.invalidateRootPromptPrefix(), r.clearMessages(), r.appendMessages(Nr(t, n.getPrivacyMode())));
          }
          let a = Promise.resolve();
          if (this.config.fireAndForgetCheckpoints) a = n.computeNewStructure(e).then(async t => {
            await i(e, t);
          }).catch(t => {
            GAe.error(e, "Failed to persist checkpoint after step", {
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
            o = await r.userMessage.get(e);
          void 0 === t.mode && t.setMode(t.resolveTurnMode(o));
          const s = new dke();
          return e.get(Cm)?.("setupStepMs", performance.now() - n), {
            fileOperationLockManager: s
          };
        }
        async runSingleStep(e, t, r, n, o, s, i, a, l) {
          const c = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const u = HAe(c, (0, ph.VI)(e.withName("runSingleStep")), !1).ctx,
              {
                fileOperationLockManager: d
              } = await this.setupStep(u, r, n);
            try {
              const {
                hasToolCall: e,
                responseMessages: c
              } = await this.executeStepWithMetrics(u, n, {
                wrappedPromptExecutor: t,
                rootPromptExecutor: t
              }, r, o, s, i, a, d, l);
              return await this.applyPostStepProcessing(u, n, t, r, e, c, l), {
                hasToolCall: e
              };
            } finally {
              _Pe.increment(u, 1, {});
            }
          } catch (e) {
            c.error = e, c.hasError = !0;
          } finally {
            WAe(c);
          }
        }
        async buildToolExecutionContext(e, t, r, n, o, s, i, a, l) {
          const c = Bh(e);
          if (void 0 === t.mode) throw new Error("stateHandler.mode must be set before building tool execution context");
          const u = t.mode,
            d = this.config.toolsGenerator({
              resourceAccessor: this.resourceAccessor,
              stateHandler: t,
              agentSessionId: this.config.agentSessionId,
              mcpTools: n,
              repositoryInfos: o,
              blobStore: t.getBlobStore(),
              mode: u,
              loggingContext: e,
              requestContext: s,
              fileOperationLockManager: i,
              smartModeClassifierMode: this.config.smartModeClassifierMode,
              smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
              autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
            }),
            p = d.getStaticTools(),
            h = void 0 === a ? p : p.filter(e => a.has(e.name) || e.name === l),
            m = d.getToolExecutionSet(h),
            f = iY(m),
            g = aY(m),
            y = OTe(f),
            v = {
              allTools: hY(f)
            },
            w = await this.getUserPermissionsFileAutoRunInstructions(e, s),
            b = this.getProjectPermissionsFileAutoRunInstructions(s),
            _ = {
              repositoryInfos: o,
              shouldQueryProd: s.repositoryInfoShouldQueryProd,
              stateHandler: t,
              strictArgParsing: !0 === this.config.strictArgParsing,
              modelVendor: this.config.modelInfo?.vendor,
              enableToolArgPreservation: !0 === this.config.enableToolArgPreservation,
              enableHookAdditionalContext: !0 === this.config.featureFlags?.enableHookAdditionalContext,
              enableAgentStoreConflictNoticeCollector: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
              enableAgentStoreConflictNotices: !0 === this.config.featureFlags?.enableAgentStoreConflictNotices,
              writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
              onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
              workspacePaths: s.env?.workspacePaths,
              userAutoRunInstructions: w,
              projectAutoRunInstructions: b,
              cursorRules: Xve(s, this.config.nonFileRules, this.config.featureFlags),
              agentSkills: s.agentSkills ?? [],
              contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
            },
            S = new fV(BW(this.interactionListener, t.getPrivacyMode()), r, c, void 0, this.config.thinkingStyle, Sf(this.config), this.createAfterAgentThoughtCallback(c, s));
          return {
            toolMap: y,
            interactionHandler: S,
            extraT: _,
            renderProps: v,
            directDynamicToolNames: g,
            recordToolCallResult: S.recordToolCallResult.bind(S)
          };
        }
        async buildDeferredToolExecutionContext(e, t, r, n, o, s, i, a) {
          const l = r.turns[r.turns.length - 1];
          if (!l) throw new Error("No turns in conversation state");
          const c = await l.get(e);
          if (!(c instanceof lke)) throw new Error("Expected last turn to be an agent turn");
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
                    if ("persistSubagentState" === t) return (t, n, o, s) => (r.push({
                      type: "persistSubagentState",
                      subagentId: n,
                      subagentType: o,
                      state: s
                    }), e.persistSubagentState(t, n, o, s));
                    if ("setPlan" === t) return t => (r.push({
                      type: "setPlan",
                      plan: void 0 === t ? void 0 : jz(t, Zt.UNSAFE_ALWAYS_ALLOWED)
                    }), e.setPlan(t));
                    if ("setMode" === t) return t => (r.push({
                      type: "setMode",
                      mode: t
                    }), e.setMode(t));
                    if ("setTodos" === t) return t => (r.push({
                      type: "setTodos",
                      todos: t.map(e => lS(e, Zt.UNSAFE_ALWAYS_ALLOWED))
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
                      path: t.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)
                    }), e.recordReadPath(t));
                    if ("markAskQuestionCompleted" === t) return t => (r.push({
                      type: "markAskQuestionCompleted",
                      originalToolCallId: t
                    }), e.markAskQuestionCompleted(t));
                    const o = Reflect.get(e, t, n);
                    return "function" == typeof o ? o.bind(e) : o;
                  }
                });
              return {
                stateHandler: n,
                toolCallRecorder: {
                  recordToolCall(e, t) {
                    r.push({
                      type: "recordToolCall",
                      toolCall: xj(e, Zt.UNSAFE_ALWAYS_ALLOWED),
                      toolCallId: t
                    });
                  },
                  async recordPendingToolCall(e, r, n) {
                    await t.upsertToolCall(e, r, n);
                  },
                  async upsertToolCall(e, t, n) {
                    r.push({
                      type: "recordToolCall",
                      toolCall: xj(t, Zt.UNSAFE_ALWAYS_ALLOWED),
                      toolCallId: n
                    });
                  }
                },
                stateOps: r
              };
            }(r, c),
            h = o.allowedToolNames ? new Set(o.allowedToolNames) : void 0,
            m = function (e, t) {
              return void 0 !== e.effectiveNativeToolCall && !0 === t?.has(e.toolName) ? e.effectiveNativeToolCall.toolName : void 0;
            }(t, h),
            f = this.mergeRequestContextTools(n, s.tools),
            g = await this.buildToolExecutionContext(e, u, d, f, s.repositoryInfo, s, i, h, m);
          return void 0 === h || h.has(g.toolMap[t.toolName]?.name ?? t.toolName) || g.directDynamicToolNames.has($Te(t)) || GAe.warn(e, a, {
            toolCallId: t.toolCallId,
            toolName: t.toolName,
            allowedToolCount: h.size
          }), o.stepReadPathDedup ??= new Set(), g.extraT.stepReadPathDedup = o.stepReadPathDedup, {
            stateOps: p,
            ...g
          };
        }
        async runModelStep(e, t, r, n, o, s, i, a, l) {
          const c = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const u = HAe(c, (0, ph.VI)(e.withName("runModelStep")), !1).ctx,
              {
                fileOperationLockManager: d
              } = await this.setupStep(u, r, n),
              {
                toolCallDescriptors: p,
                responseMessages: h,
                availableToolNames: m,
                steerPreemptedIdleSample: f
              } = await this.executeModelStepWithMetrics(u, n, {
                wrappedPromptExecutor: t,
                rootPromptExecutor: t
              }, r, o, s, i, a, d, l);
            return {
              toolCallDescriptors: p,
              splitStepData: {
                modelResponseMessages: h,
                requestContext: a,
                allowedToolNames: m,
                ...(!0 === f ? {
                  steerPreemptedIdleSample: !0
                } : {})
              }
            };
          } catch (e) {
            c.error = e, c.hasError = !0;
          } finally {
            WAe(c);
          }
        }
        async executeToolCall(e, t, r, n, o, s, i) {
          const {
              stateOps: a,
              toolMap: l,
              interactionHandler: c,
              extraT: u,
              recordToolCallResult: d,
              renderProps: p,
              directDynamicToolNames: h
            } = await this.buildDeferredToolExecutionContext(e, t, r, n, o, s, i, "Rejected deferred split-step tool call outside model-visible tool allowlist"),
            m = await JTe(e, t, l, c, u, d, p, void 0, void 0, h);
          return {
            toolCallId: t.toolCallId,
            resultMessage: m,
            stateOps: a
          };
        }
        async prepareSubagent(e, t, r, n, o, s, i) {
          const {
              toolMap: a,
              extraT: l
            } = await this.buildDeferredToolExecutionContext(e, t, r, n, o, s, i, "Rejected deferred split-step subagent preparation outside model-visible tool allowlist"),
            c = $Te(t),
            u = a[c];
          if (void 0 === u) throw new Error(`Tool not found: ${c}`);
          if (void 0 === u.prepareSubagent) throw new Error(`Tool does not support subagent preparation: ${c}`);
          return await u.prepareSubagent(e.with(Rh, nY(u, c)), qTe(t), {
            toolCallId: t.toolCallId,
            ...l
          });
        }
        async finalizeStep(e, t, r, n, o, s) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = HAe(i, (0, ph.VI)(e.withName("finalizeStep")), !1).ctx,
              l = o.turns[o.turns.length - 1];
            if (!l) return {
              state: await o.computeNewStructure(a),
              hasToolCall: !1
            };
            const c = await l.get(a);
            if (!(c instanceof lke)) throw new Error("Expected last turn to be an agent turn");
            const u = [...t.modelResponseMessages, ...r.map(e => e.resultMessage)],
              d = r.length > 0;
            for (const e of function (e) {
              return e.flatMap(e => e.stateOps ?? []);
            }(r)) await bPe(a, o, c, e);
            try {
              await this.applyPostStepProcessing(a, c, n, o, d, u, s);
              return {
                state: await o.computeNewStructure(a),
                hasToolCall: d
              };
            } finally {
              _Pe.increment(a, 1, {});
            }
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            WAe(i);
          }
        }
        async executeModelStepWithMetrics(e, t, r, n, o, s, i, a, l, c) {
          const {
            result: u,
            tools: d
          } = await this.executeStepWithCommonMetrics(e, t, r, n, o, s, i, a, l, (e, r, u) => this.runModelOnlyStep(e, t, r, n, o, s, i, a, l, c, u));
          return {
            ...u,
            availableToolNames: d.map(e => e.name)
          };
        }