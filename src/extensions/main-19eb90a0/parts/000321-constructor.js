constructor(e, t, r, n, s, o) {
          this.config = e, this.resourceAccessor = t, this.interactionListener = r, this.summarizationHandler = n, this.conversationActionReceiver = s, this.orchestrator = o, this.cachedAutomationTriggerContext = null, this.promptMessageReadCache = new bT(() => !0 === this.config.featureFlags?.enablePromptMessageReadCache), this.responseComparisonSequence = 0, this.responseComparisonPendingUiAttempted = !1, this.responseComparisonModelStepStarted = !1, this.responseComparisonWarmupsInTurn = 0;
        }
        resolveWriteBarrierTimeoutMs() {
          return fP(this.config);
        }
        getAutomationTriggerContext(e) {
          if (void 0 === this.config.automationInstructions) return;
          if (null !== this.cachedAutomationTriggerContext) return this.cachedAutomationTriggerContext;
          const t = Gw(e);
          return this.cachedAutomationTriggerContext = t, t;
        }
        getUserPermissionsFileAutoRunInstructions(e, t) {
          return gP(e, this.config, t);
        }
        getProjectPermissionsFileAutoRunInstructions(e) {
          return yP(e);
        }
        observeLongReasoningReminderCall(e, t, r) {
          const n = this.config.longReasoningReminder;
          if (void 0 === n) return;
          const s = t.getPendingLongReasoningReminder(),
            o = function (e, t, r) {
              const n = void 0 !== r,
                s = n && Number.isFinite(r) && r >= e.thresholdTokens;
              return void 0 !== t ? {
                nextPending: {
                  remainingDelayCalls: Math.max(0, t.remainingDelayCalls - 1)
                },
                opportunity: n,
                scheduled: !1,
                coalesced: s && e.enabled
              } : e.enabled && s ? {
                nextPending: {
                  remainingDelayCalls: e.delayCalls
                },
                opportunity: n,
                scheduled: !0,
                coalesced: !1
              } : {
                nextPending: void 0,
                opportunity: n,
                scheduled: !1,
                coalesced: !1
              };
            }(n, s, r);
          if (o.opportunity && void 0 !== r && (function (e, t, r) {
            dI(e, t, "opportunity"), lI.histogram(e, r, {
              arm: t.arm
            });
          }(e, n, r), !t.hasLoggedLongReasoningReminderExposure())) {
            t.markLongReasoningReminderExposureLogged();
            try {
              n.onFirstEligibleOpportunity?.();
            } catch (t) {
              LP.warn(e, "Long-reasoning reminder exposure hook failed open", {
                error: t
              });
            }
          }
          o.scheduled && dI(e, n, "scheduled"), o.coalesced && dI(e, n, "coalesced"), s?.remainingDelayCalls !== o.nextPending?.remainingDelayCalls && t.setPendingLongReasoningReminder(o.nextPending);
        }
        applyLongReasoningReminderAfterStep(e, t, r, n, s) {
          const o = this.config.longReasoningReminder,
            i = t.getPendingLongReasoningReminder();
          if (void 0 !== o && void 0 !== i) return s ? void (i.remainingDelayCalls > 0 || (r.appendMessages((0, g.hr)([{
            role: "user",
            content: `<system_reminder>${(0, yt.Mw)(o.reminderText)}</system_reminder>`
          }], n)), t.setPendingLongReasoningReminder(void 0), dI(e, o, "injected"))) : (t.setPendingLongReasoningReminder(void 0), void dI(e, o, "expired"));
        }
        tapAgentResponseComparisonWarmup(e, t, r, n) {
          const s = this.config.agentResponseComparison;
          if (void 0 === s?.warm || void 0 === r || void 0 === n || void 0 === this.pendingResponseComparison) return t;
          const o = () => this.maybeWarmAgentResponseComparison(e, s, r, n);
          return async function* () {
            let e = !1;
            for await (const r of t) e || "text-delta" !== r.type || (e = !0, o()), yield r;
          }();
        }
        maybeWarmAgentResponseComparison(e, t, r, n) {
          const s = this.pendingResponseComparison;
          void 0 === s || void 0 === t.warm || this.responseComparisonWarmupsInTurn >= 5 || (this.responseComparisonWarmupsInTurn += 1, t.warm({
            ctx: e,
            selection: s.preparedAttempt.selection,
            messages: r,
            tools: n
          }).catch(t => {
            LP.warn(e, "Agent response comparison warmup failed open", {
              error: t
            });
          }));
        }
        async preparePendingAgentResponseComparison(e) {
          const t = this.config.agentResponseComparison;
          if (this.responseComparisonPendingUiAttempted || !0 !== t?.supportsPendingUi || void 0 === t.preselect || void 0 === this.interactionListener.enqueuePostTurnEndedWork || e.privacyMode !== Ye.Y.USAGE_CODEBASE_TRAINING_ALLOWED) return;
          let r;
          this.responseComparisonPendingUiAttempted = !0;
          try {
            r = await t.preselect({
              isByok: (0, O.o8)(e.ctx),
              isSubagent: (0, O.jg)(e.ctx)
            });
          } catch (t) {
            return void LP.warn(e.ctx, "Agent response comparison preselection failed open", {
              error: t
            });
          }
          if (void 0 === r) return;
          const n = {
            kind: "awaiting-parent",
            ...e,
            preparedAttempt: r,
            comparisonId: (0, J.randomUUID)(),
            alternateInvocationId: (0, hn.uw)(e.ctx)
          };
          this.pendingResponseComparison = n;
          try {
            await this.sendAgentResponseComparisonEvent({
              ctx: e.ctx,
              privacyMode: e.privacyMode,
              comparisonId: n.comparisonId,
              event: {
                case: "started",
                value: new ts.mue({
                  displayOrder: "parent-first" === r.selection.displayOrder ? ts.$rl.PARENT_FIRST : ts.$rl.ALTERNATE_FIRST,
                  parentInvocationId: e.parentInvocationId,
                  alternateInvocationId: n.alternateInvocationId,
                  parentResponse: "",
                  comparisonConfigId: r.selection.comparisonConfigId,
                  alternateModelId: VP(r.selection)
                })
              }
            });
          } catch (t) {
            this.pendingResponseComparison = void 0, LP.warn(e.ctx, "Agent response comparison pending update failed open", {
              error: t
            });
          }
        }
        async finalizePendingAgentResponseComparison(e) {
          const t = this.pendingResponseComparison;
          void 0 !== t && (e && "parent-ready" === t.kind ? (this.pendingResponseComparison = void 0, this.interactionListener.enqueuePostTurnEndedWork?.(() => this.runAgentResponseComparison({
            ctx: t.ctx,
            parentInvocationId: t.parentInvocationId,
            parentResponse: t.parentResponse,
            messages: t.messages,
            tools: t.tools,
            privacyMode: t.privacyMode,
            selection: t.preparedAttempt.selection,
            preparedAttempt: t.preparedAttempt,
            pendingUi: !0,
            comparisonId: t.comparisonId,
            alternateInvocationId: t.alternateInvocationId
          }))) : await this.cancelPendingAgentResponseComparison());
        }
        async cancelPendingAgentResponseComparison(e = ts.Yzv.CANCELLED) {
          const t = this.pendingResponseComparison;
          if (void 0 !== t) {
            this.pendingResponseComparison = void 0;
            try {
              await this.sendAgentResponseComparisonEvent({
                ctx: t.ctx,
                privacyMode: t.privacyMode,
                comparisonId: t.comparisonId,
                event: {
                  case: "skipped",
                  value: new ts.TNM({
                    reason: e
                  })
                }
              });
            } catch (e) {
              LP.warn(t.ctx, "Agent response comparison skip update failed open", {
                error: e
              });
            }
          }
        }
        async checkpointToolResultsCompletedBeforeDeferral({
          ctx: e,
          stateHandler: t,
          pendingToolCalls: r,
          completedToolResults: n,
          onStateUpdate: s
        }) {
          if (0 !== n.length && void 0 !== s) try {
            const o = await t.computeNewStructure(e);
            o.pendingToolCalls = [...r, ...n.map(e => JSON.stringify(e))].map(e => (0, g.cZ)(e, g.po.CODE, "pendingToolCalls", Ye.Y.UNSPECIFIED)), await s(e, o);
          } catch (t) {
            LP.error(e, "Failed to checkpoint tool results completed before the deferred interaction", {
              error: t
            });
          }
        }
        async enqueueAgentResponseComparisonIfEligible(e) {
          const t = this.config.agentResponseComparison;
          if (void 0 === t || void 0 === this.interactionListener.enqueuePostTurnEndedWork) return;
          if (t.supportsPendingUi && this.responseComparisonPendingUiAttempted) {
            const t = this.pendingResponseComparison;
            if (void 0 === t) return;
            if (e.privacyMode !== Ye.Y.USAGE_CODEBASE_TRAINING_ALLOWED || QP(e.responseMessages)) return void (await this.cancelPendingAgentResponseComparison());
            let r;
            for (let t = e.responseMessages.length - 1; t >= 0; t--) {
              const n = e.responseMessages[t];
              if ("assistant" === n?.role) {
                r = n;
                break;
              }
            }
            const n = void 0 === r ? void 0 : ZP(r);
            return void 0 !== n && t.preparedAttempt.isParentLengthEligible(n) ? void (this.pendingResponseComparison = {
              ...t,
              kind: "parent-ready",
              parentInvocationId: e.parentInvocationId,
              parentResponse: n,
              messages: e.messages,
              tools: e.tools
            }) : void (await this.cancelPendingAgentResponseComparison());
          }
          if (e.privacyMode !== Ye.Y.USAGE_CODEBASE_TRAINING_ALLOWED) return void (this.responseComparisonCandidate = void 0);
          if (QP(e.responseMessages)) return void (this.responseComparisonCandidate = void 0);
          let r;
          for (let t = e.responseMessages.length - 1; t >= 0; t--) {
            const n = e.responseMessages[t];
            if ("assistant" === n?.role) {
              r = n;
              break;
            }
          }
          const n = void 0 === r ? void 0 : ZP(r);
          if (void 0 === n || 0 === n.length) return void (this.responseComparisonCandidate = void 0);
          const s = ++this.responseComparisonSequence;
          this.responseComparisonCandidate = {
            ctx: e.ctx,
            parentInvocationId: e.parentInvocationId,
            responseText: n,
            messages: e.messages,
            tools: e.tools,
            privacyMode: e.privacyMode,
            sequence: s
          }, this.interactionListener.enqueuePostTurnEndedWork(() => this.runPendingAgentResponseComparison(t, s));
        }
        async runPendingAgentResponseComparison(e, t) {
          const r = this.responseComparisonCandidate;
          if (void 0 === r || r.sequence !== t) return;
          if (this.responseComparisonCandidate = void 0, r.privacyMode !== Ye.Y.USAGE_CODEBASE_TRAINING_ALLOWED) return;
          let n;
          try {
            n = await e.resolve({
              responseText: r.responseText,
              isByok: (0, O.o8)(r.ctx),
              isSubagent: (0, O.jg)(r.ctx)
            });
          } catch (e) {
            return void LP.warn(r.ctx, "Agent response comparison selection failed open", {
              error: e
            });
          }
          void 0 !== n && (await this.runAgentResponseComparison({
            ctx: r.ctx,
            parentInvocationId: r.parentInvocationId,
            parentResponse: r.responseText,
            messages: r.messages,
            tools: r.tools,
            privacyMode: r.privacyMode,
            selection: n.selection,
            preparedAttempt: n,
            pendingUi: !1
          }));
        }
        async runAgentResponseComparison(e) {
          const t = this.config.agentResponseComparison;
          if (void 0 === t) return;
          if (e.privacyMode !== Ye.Y.USAGE_CODEBASE_TRAINING_ALLOWED) return;
          const r = e.comparisonId ?? (0, J.randomUUID)(),
            n = e.alternateInvocationId ?? (0, hn.uw)(e.ctx),
            s = e.ctx.withTimeout(6e4),
            o = async (t, n = s) => {
              await this.sendAgentResponseComparisonEvent({
                ctx: n,
                privacyMode: e.privacyMode,
                comparisonId: r,
                event: t
              });
            };
          let i;
          try {
            let r = e.selection;
            if (void 0 !== t.refineSelection) try {
              const n = await t.refineSelection({
                ctx: s,
                parentResponse: e.parentResponse,
                messages: e.messages,
                selection: r
              });
              if (void 0 === n) return void (await o({
                case: "skipped",
                value: new ts.TNM({
                  reason: ts.Yzv.CANCELLED
                })
              }));
              r = n;
            } catch (t) {
              LP.warn(e.ctx, "Agent response comparison selection refinement failed open", {
                error: t
              });
            }
            e.pendingUi || (await o({
              case: "started",
              value: new ts.mue({
                displayOrder: "parent-first" === r.displayOrder ? ts.$rl.PARENT_FIRST : ts.$rl.ALTERNATE_FIRST,
                parentInvocationId: e.parentInvocationId,
                alternateInvocationId: n,
                parentResponse: e.parentResponse,
                comparisonConfigId: r.comparisonConfigId,
                alternateModelId: VP(r)
              })
            })), i = t.execute({
              ctx: s,
              selection: r,
              messages: e.messages,
              tools: e.tools,
              invocationId: n
            });
            let a = !1,
              c = !1,
              l = 0;
            const u = [];
            for await (const t of i.fullStream) if ("tool-call-streaming-start" !== t.type && "tool-call-delta" !== t.type && "tool-call" !== t.type) {
              if (!a && !c && "text-delta" === t.type) {
                if (l += t.textDelta.length, l > e.preparedAttempt.maxResponseChars) {
                  c = !0, u.length = 0;
                  continue;
                }
                u.push(t.textDelta);
              }
            } else a = !0;
            const d = await i.response;
            if (a || QP(d.messages)) return void (await o({
              case: "skipped",
              value: new ts.TNM({
                reason: ts.Yzv.ALTERNATE_TOOL_CALL
              })
            }));
            if (void 0 !== d.error) throw d.error;
            if (c) return void (await o({
              case: "skipped",
              value: new ts.TNM({
                reason: ts.Yzv.CANCELLED
              })
            }));
            const p = u.join("");
            if (0 === p.trim().length) throw new Error("Alternate response completed without text");
            if (!e.preparedAttempt.hasSufficientCharacterDiff(e.parentResponse, p)) return void (await o({
              case: "skipped",
              value: new ts.TNM({
                reason: ts.Yzv.CANCELLED
              })
            }));
            if (!e.pendingUi && !(await e.preparedAttempt.commitCooldown())) return void (await o({
              case: "skipped",
              value: new ts.TNM({
                reason: ts.Yzv.CANCELLED
              })
            }));
            if (e.pendingUi && (await o({
              case: "started",
              value: new ts.mue({
                displayOrder: "parent-first" === r.displayOrder ? ts.$rl.PARENT_FIRST : ts.$rl.ALTERNATE_FIRST,
                parentInvocationId: e.parentInvocationId,
                alternateInvocationId: n,
                parentResponse: e.parentResponse,
                comparisonConfigId: r.comparisonConfigId,
                alternateModelId: VP(r)
              })
            })), await o({
              case: "textDelta",
              value: new ts.c0E({
                text: p
              })
            }), e.pendingUi && !(await e.preparedAttempt.commitCooldown())) return void (await o({
              case: "skipped",
              value: new ts.TNM({
                reason: ts.Yzv.CANCELLED
              })
            }));
            await o({
              case: "completed",
              value: new ts.q8c()
            });
          } catch (t) {
            const r = e.ctx.signal.aborted ? ts.Yzv.CANCELLED : s.signal.aborted ? ts.Yzv.TIMEOUT : ts.Yzv.INFERENCE_ERROR;
            try {
              await o({
                case: "skipped",
                value: new ts.TNM({
                  reason: r
                })
              }, e.ctx);
            } catch (r) {
              LP.warn(e.ctx, "Agent response comparison failed open", {
                error: t,
                sendError: r
              });
            }
          } finally {
            void 0 !== i && Promise.allSettled([i.response, i.usage, i.extendedUsage, i.providerMetadata, i.invocationId]);
          }
        }
        async sendAgentResponseComparisonEvent(e) {
          await this.interactionListener.sendUpdate(e.ctx, (0, Ze.btc)(new ts.Uq({
            message: {
              case: "responseComparison",
              value: new ts.Cnm({
                comparisonId: e.comparisonId,
                event: e.event
              })
            }
          }), e.privacyMode));
        }
        createAfterAgentThoughtCallback(e, t) {
          return async (r, n) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const o = FP(s, (0, d.VI)(r.withName("agent.lifecycleHook.afterAgentThought")), !1);
              await async function (e) {
                const {
                    ctx: t,
                    text: r,
                    durationMs: n,
                    requestContext: s,
                    options: o
                  } = e,
                  i = Ot(o, "afterAgentThought");
                if (!i) return;
                const {
                    conversationId: a,
                    generationId: c
                  } = Dt(t, s),
                  l = performance.now();
                try {
                  const e = new vt.Mq({
                    request: new vt.Kw({
                      request: {
                        case: "afterAgentThought",
                        value: new _t.AL({
                          text: r,
                          durationMs: void 0 !== n ? BigInt(n) : void 0,
                          conversationId: a,
                          generationId: c,
                          model: s.model ?? o.model,
                          ...Rt(s, o)
                        })
                      }
                    })
                  });
                  await i.execute(t, e);
                  const u = Math.round(performance.now() - l);
                  At(t, u, "afterAgentThought", "success"), se(t).trackHookExecuted(t, {
                    hookStep: "afterAgentThought",
                    hookSource: "remote",
                    hookType: "afterAgentThought",
                    status: "success",
                    latencyMs: u,
                    failClosed: !1
                  });
                } catch (e) {
                  const r = Math.round(performance.now() - l),
                    n = Jt(e);
                  At(t, r, "afterAgentThought", "failure"), se(t).trackHookExecuted(t, {
                    hookStep: "afterAgentThought",
                    hookSource: "remote",
                    hookType: "afterAgentThought",
                    status: n ? "timeout" : "failed",
                    latencyMs: r,
                    failClosed: !1,
                    timedOut: n
                  }), Et.warn(t, "afterAgentThought hook execution failed", {
                    toolCallId: s.toolCallId,
                    error: e instanceof Error ? e.message : String(e),
                    durationMs: r
                  });
                }
              }({
                ctx: o.ctx,
                text: n.text,
                durationMs: n.durationMs,
                requestContext: {
                  toolCallId: `after-agent-thought:${this.config.conversationId ?? e}:${e}:v1`,
                  conversationId: this.config.conversationId,
                  generationId: e,
                  model: this.config.modelId,
                  modelId: this.config.model?.mcid,
                  modelParams: void 0 !== this.config.model?.parameters ? [...this.config.model.parameters] : void 0
                },
                options: {
                  resourceAccessor: this.resourceAccessor,
                  enableExecuteHookExec: this.config.enableExecuteHookExec,
                  configuredSteps: t.hooksConfig?.configuredSteps,
                  model: this.config.modelId,
                  modelId: this.config.model?.mcid,
                  modelParams: void 0 !== this.config.model?.parameters ? [...this.config.model.parameters] : void 0
                }
              });
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              $P(s);
            }
          };
        }
        async replyToMessageSender(e, t, r) {
          const n = this.config.frameMessageSender;
          if (void 0 === r.sender || void 0 === n) return;
          const s = (0, Ze.Pj2)(r, g.P$.UNSAFE_ALWAYS_ALLOWED).sender;
          if (void 0 !== s && n(s)) {
            for (let r = t.steps.length - 1; r >= 0; r--) {
              const n = await t.steps[r].get(e);
              if ("toolCall" !== n.message.case) continue;
              const o = n.message.value.tool;
              if ("sendToAgentToolCall" !== o.case || !OA(o.value.args?.agentId ?? "", s)) return {
                sender: s,
                answered: !1
              };
              const i = o.value.result?.result;
              return {
                sender: s,
                answered: "success" === i?.case && "progress" !== i.value.deliveredAs
              };
            }
            return {
              sender: s,
              answered: !1
            };
          }
        }
        async maybeRetryProjectCoordinatorWithoutSendMessage(e) {
          if (e.hasToolCall || !e.hasSendMessageCapability || !e.isProjectCoordinator || e.isSimulatedUserMessage || e.turn.hasSendMessageCall() || !0 === e.replyToMessageSender?.answered) return;
          if (e.visibilityReminderAlreadyInjected) {
            const t = void 0 !== e.replyToMessageSender,
              r = !0 === this.config.featureFlags?.emptyResponseRetryKeepsStoppedStep;
            return LP.warn(e.ctx, "nal.project_send_message_missing_after_reminder", {
              awaitingMessageSenderAnswer: t,
              keepsResponse: r
            }), void PA.increment(e.ctx, 1, {
              awaitingMessageSenderAnswer: t ? "true" : "false",
              keepsResponse: r ? "true" : "false"
            });
          }
          const t = !0 === e.maxOutputTokenRetryDebug?.didRetryAfterEmptyResponse,
            r = (e.maxOutputTokenRetryDebug?.retryLoopIteration ?? 0) >= $A - 1,
            n = !0 === this.config.featureFlags?.enableEmptyResponseRetry && e.mode !== ts.xyI.MULTITASK && !t && !r,
            s = {
              alreadyRetried: t,
              isLastRetryLoopIteration: r,
              shouldRetry: n,
              awaitingMessageSenderAnswer: void 0 !== e.replyToMessageSender
            };
          if (LP.warn(e.ctx, "nal.project_send_message_missing", s), TA.increment(e.ctx, 1, {
            retryAction: "retry_missing_send_message",
            didRetry: n ? "true" : "false"
          }), !n) return;
          await this.cancelPendingAgentResponseComparison();
          const o = e.replyToMessageSender?.sender;
          throw new DA("retry_missing_send_message", !0, void 0 === o ? void 0 : Tb(`<system_reminder>${Km((i = o).displayName.trim() || i.id)} has not received your answer. When the work is done, send the result with SendToAgent to agent_id \`${Km(i.id)}\`; if you are waiting on a worker, end your turn and answer when it reports.</system_reminder>`), e.stoppedStep);
          var i;
        }