constructor(e, t, r, n, o, s) {
          this.config = e, this.resourceAccessor = t, this.interactionListener = r, this.summarizationHandler = n, this.conversationActionReceiver = o, this.orchestrator = s, this.cachedAutomationTriggerContext = null, this.promptMessageReadCache = new RIe(() => !0 === this.config.featureFlags?.enablePromptMessageReadCache), this.responseComparisonSequence = 0, this.responseComparisonPendingUiAttempted = !1, this.responseComparisonModelStepStarted = !1, this.responseComparisonWarmupsInTurn = 0;
        }
        resolveWriteBarrierTimeoutMs() {
          return _Ae(this.config);
        }
        getAutomationTriggerContext(e) {
          if (void 0 === this.config.automationInstructions) return;
          if (null !== this.cachedAutomationTriggerContext) return this.cachedAutomationTriggerContext;
          const t = awe(e);
          return this.cachedAutomationTriggerContext = t, t;
        }
        getUserPermissionsFileAutoRunInstructions(e, t) {
          return SAe(e, this.config, t);
        }
        getProjectPermissionsFileAutoRunInstructions(e) {
          return xAe(e);
        }
        observeLongReasoningReminderCall(e, t, r) {
          const n = this.config.longReasoningReminder;
          if (void 0 === n) return;
          const o = t.getPendingLongReasoningReminder(),
            s = function (e, t, r) {
              const n = void 0 !== r,
                o = n && Number.isFinite(r) && r >= e.thresholdTokens;
              return void 0 !== t ? {
                nextPending: {
                  remainingDelayCalls: Math.max(0, t.remainingDelayCalls - 1)
                },
                opportunity: n,
                scheduled: !1,
                coalesced: o && e.enabled
              } : e.enabled && o ? {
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
            }(n, o, r);
          if (s.opportunity && void 0 !== r && (function (e, t, r) {
            Mke(e, t, "opportunity"), Ake.histogram(e, r, {
              arm: t.arm
            });
          }(e, n, r), !t.hasLoggedLongReasoningReminderExposure())) {
            t.markLongReasoningReminderExposureLogged();
            try {
              n.onFirstEligibleOpportunity?.();
            } catch (t) {
              GAe.warn(e, "Long-reasoning reminder exposure hook failed open", {
                error: t
              });
            }
          }
          s.scheduled && Mke(e, n, "scheduled"), s.coalesced && Mke(e, n, "coalesced"), o?.remainingDelayCalls !== s.nextPending?.remainingDelayCalls && t.setPendingLongReasoningReminder(s.nextPending);
        }
        applyLongReasoningReminderAfterStep(e, t, r, n, o) {
          const s = this.config.longReasoningReminder,
            i = t.getPendingLongReasoningReminder();
          if (void 0 !== s && void 0 !== i) return o ? void (i.remainingDelayCalls > 0 || (r.appendMessages(Nr([{
            role: "user",
            content: `<system_reminder>${(0, QW.Mw)(s.reminderText)}</system_reminder>`
          }], n)), t.setPendingLongReasoningReminder(void 0), Mke(e, s, "injected"))) : (t.setPendingLongReasoningReminder(void 0), void Mke(e, s, "expired"));
        }
        tapAgentResponseComparisonWarmup(e, t, r, n) {
          const o = this.config.agentResponseComparison;
          if (void 0 === o?.warm || void 0 === r || void 0 === n || void 0 === this.pendingResponseComparison) return t;
          const s = () => this.maybeWarmAgentResponseComparison(e, o, r, n);
          return async function* () {
            let e = !1;
            for await (const r of t) e || "text-delta" !== r.type || (e = !0, s()), yield r;
          }();
        }
        maybeWarmAgentResponseComparison(e, t, r, n) {
          const o = this.pendingResponseComparison;
          void 0 === o || void 0 === t.warm || this.responseComparisonWarmupsInTurn >= 5 || (this.responseComparisonWarmupsInTurn += 1, t.warm({
            ctx: e,
            selection: o.preparedAttempt.selection,
            messages: r,
            tools: n
          }).catch(t => {
            GAe.warn(e, "Agent response comparison warmup failed open", {
              error: t
            });
          }));
        }
        async preparePendingAgentResponseComparison(e) {
          const t = this.config.agentResponseComparison;
          if (this.responseComparisonPendingUiAttempted || !0 !== t?.supportsPendingUi || void 0 === t.preselect || void 0 === this.interactionListener.enqueuePostTurnEndedWork || e.privacyMode !== bd.USAGE_CODEBASE_TRAINING_ALLOWED) return;
          let r;
          this.responseComparisonPendingUiAttempted = !0;
          try {
            r = await t.preselect({
              isByok: Om(e.ctx),
              isSubagent: Nm(e.ctx)
            });
          } catch (t) {
            return void GAe.warn(e.ctx, "Agent response comparison preselection failed open", {
              error: t
            });
          }
          if (void 0 === r) return;
          const n = {
            kind: "awaiting-parent",
            ...e,
            preparedAttempt: r,
            comparisonId: (0, Ah.randomUUID)(),
            alternateInvocationId: Bh(e.ctx)
          };
          this.pendingResponseComparison = n;
          try {
            await this.sendAgentResponseComparisonEvent({
              ctx: e.ctx,
              privacyMode: e.privacyMode,
              comparisonId: n.comparisonId,
              event: {
                case: "started",
                value: new X.mue({
                  displayOrder: "parent-first" === r.selection.displayOrder ? X.$rl.PARENT_FIRST : X.$rl.ALTERNATE_FIRST,
                  parentInvocationId: e.parentInvocationId,
                  alternateInvocationId: n.alternateInvocationId,
                  parentResponse: "",
                  comparisonConfigId: r.selection.comparisonConfigId,
                  alternateModelId: ePe(r.selection)
                })
              }
            });
          } catch (t) {
            this.pendingResponseComparison = void 0, GAe.warn(e.ctx, "Agent response comparison pending update failed open", {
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
        async cancelPendingAgentResponseComparison(e = X.Yzv.CANCELLED) {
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
                  value: new X.TNM({
                    reason: e
                  })
                }
              });
            } catch (e) {
              GAe.warn(t.ctx, "Agent response comparison skip update failed open", {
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
          onStateUpdate: o
        }) {
          if (0 !== n.length && void 0 !== o) try {
            const s = await t.computeNewStructure(e);
            s.pendingToolCalls = [...r, ...n.map(e => JSON.stringify(e))].map(e => br(e, Vt.CODE, "pendingToolCalls", bd.UNSPECIFIED)), await o(e, s);
          } catch (t) {
            GAe.error(e, "Failed to checkpoint tool results completed before the deferred interaction", {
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
            if (e.privacyMode !== bd.USAGE_CODEBASE_TRAINING_ALLOWED || nPe(e.responseMessages)) return void (await this.cancelPendingAgentResponseComparison());
            let r;
            for (let t = e.responseMessages.length - 1; t >= 0; t--) {
              const n = e.responseMessages[t];
              if ("assistant" === n?.role) {
                r = n;
                break;
              }
            }
            const n = void 0 === r ? void 0 : rPe(r);
            return void 0 !== n && t.preparedAttempt.isParentLengthEligible(n) ? void (this.pendingResponseComparison = {
              ...t,
              kind: "parent-ready",
              parentInvocationId: e.parentInvocationId,
              parentResponse: n,
              messages: e.messages,
              tools: e.tools
            }) : void (await this.cancelPendingAgentResponseComparison());
          }
          if (e.privacyMode !== bd.USAGE_CODEBASE_TRAINING_ALLOWED) return void (this.responseComparisonCandidate = void 0);
          if (nPe(e.responseMessages)) return void (this.responseComparisonCandidate = void 0);
          let r;
          for (let t = e.responseMessages.length - 1; t >= 0; t--) {
            const n = e.responseMessages[t];
            if ("assistant" === n?.role) {
              r = n;
              break;
            }
          }
          const n = void 0 === r ? void 0 : rPe(r);
          if (void 0 === n || 0 === n.length) return void (this.responseComparisonCandidate = void 0);
          const o = ++this.responseComparisonSequence;
          this.responseComparisonCandidate = {
            ctx: e.ctx,
            parentInvocationId: e.parentInvocationId,
            responseText: n,
            messages: e.messages,
            tools: e.tools,
            privacyMode: e.privacyMode,
            sequence: o
          }, this.interactionListener.enqueuePostTurnEndedWork(() => this.runPendingAgentResponseComparison(t, o));
        }
        async runPendingAgentResponseComparison(e, t) {
          const r = this.responseComparisonCandidate;
          if (void 0 === r || r.sequence !== t) return;
          if (this.responseComparisonCandidate = void 0, r.privacyMode !== bd.USAGE_CODEBASE_TRAINING_ALLOWED) return;
          let n;
          try {
            n = await e.resolve({
              responseText: r.responseText,
              isByok: Om(r.ctx),
              isSubagent: Nm(r.ctx)
            });
          } catch (e) {
            return void GAe.warn(r.ctx, "Agent response comparison selection failed open", {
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
          if (e.privacyMode !== bd.USAGE_CODEBASE_TRAINING_ALLOWED) return;
          const r = e.comparisonId ?? (0, Ah.randomUUID)(),
            n = e.alternateInvocationId ?? Bh(e.ctx),
            o = e.ctx.withTimeout(6e4),
            s = async (t, n = o) => {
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
                ctx: o,
                parentResponse: e.parentResponse,
                messages: e.messages,
                selection: r
              });
              if (void 0 === n) return void (await s({
                case: "skipped",
                value: new X.TNM({
                  reason: X.Yzv.CANCELLED
                })
              }));
              r = n;
            } catch (t) {
              GAe.warn(e.ctx, "Agent response comparison selection refinement failed open", {
                error: t
              });
            }
            e.pendingUi || (await s({
              case: "started",
              value: new X.mue({
                displayOrder: "parent-first" === r.displayOrder ? X.$rl.PARENT_FIRST : X.$rl.ALTERNATE_FIRST,
                parentInvocationId: e.parentInvocationId,
                alternateInvocationId: n,
                parentResponse: e.parentResponse,
                comparisonConfigId: r.comparisonConfigId,
                alternateModelId: ePe(r)
              })
            })), i = t.execute({
              ctx: o,
              selection: r,
              messages: e.messages,
              tools: e.tools,
              invocationId: n
            });
            let a = !1,
              l = !1,
              c = 0;
            const u = [];
            for await (const t of i.fullStream) if ("tool-call-streaming-start" !== t.type && "tool-call-delta" !== t.type && "tool-call" !== t.type) {
              if (!a && !l && "text-delta" === t.type) {
                if (c += t.textDelta.length, c > e.preparedAttempt.maxResponseChars) {
                  l = !0, u.length = 0;
                  continue;
                }
                u.push(t.textDelta);
              }
            } else a = !0;
            const d = await i.response;
            if (a || nPe(d.messages)) return void (await s({
              case: "skipped",
              value: new X.TNM({
                reason: X.Yzv.ALTERNATE_TOOL_CALL
              })
            }));
            if (void 0 !== d.error) throw d.error;
            if (l) return void (await s({
              case: "skipped",
              value: new X.TNM({
                reason: X.Yzv.CANCELLED
              })
            }));
            const p = u.join("");
            if (0 === p.trim().length) throw new Error("Alternate response completed without text");
            if (!e.preparedAttempt.hasSufficientCharacterDiff(e.parentResponse, p)) return void (await s({
              case: "skipped",
              value: new X.TNM({
                reason: X.Yzv.CANCELLED
              })
            }));
            if (!e.pendingUi && !(await e.preparedAttempt.commitCooldown())) return void (await s({
              case: "skipped",
              value: new X.TNM({
                reason: X.Yzv.CANCELLED
              })
            }));
            if (e.pendingUi && (await s({
              case: "started",
              value: new X.mue({
                displayOrder: "parent-first" === r.displayOrder ? X.$rl.PARENT_FIRST : X.$rl.ALTERNATE_FIRST,
                parentInvocationId: e.parentInvocationId,
                alternateInvocationId: n,
                parentResponse: e.parentResponse,
                comparisonConfigId: r.comparisonConfigId,
                alternateModelId: ePe(r)
              })
            })), await s({
              case: "textDelta",
              value: new X.c0E({
                text: p
              })
            }), e.pendingUi && !(await e.preparedAttempt.commitCooldown())) return void (await s({
              case: "skipped",
              value: new X.TNM({
                reason: X.Yzv.CANCELLED
              })
            }));
            await s({
              case: "completed",
              value: new X.q8c()
            });
          } catch (t) {
            const r = e.ctx.signal.aborted ? X.Yzv.CANCELLED : o.signal.aborted ? X.Yzv.TIMEOUT : X.Yzv.INFERENCE_ERROR;
            try {
              await s({
                case: "skipped",
                value: new X.TNM({
                  reason: r
                })
              }, e.ctx);
            } catch (r) {
              GAe.warn(e.ctx, "Agent response comparison failed open", {
                error: t,
                sendError: r
              });
            }
          } finally {
            void 0 !== i && Promise.allSettled([i.response, i.usage, i.extendedUsage, i.providerMetadata, i.invocationId]);
          }
        }
        async sendAgentResponseComparisonEvent(e) {
          await this.interactionListener.sendUpdate(e.ctx, wW(new X.Uq({
            message: {
              case: "responseComparison",
              value: new X.Cnm({
                comparisonId: e.comparisonId,
                event: e.event
              })
            }
          }), e.privacyMode));
        }
        createAfterAgentThoughtCallback(e, t) {
          return async (r, n) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const s = HAe(o, (0, ph.VI)(r.withName("agent.lifecycleHook.afterAgentThought")), !1);
              await async function (e) {
                const {
                    ctx: t,
                    text: r,
                    durationMs: n,
                    requestContext: o,
                    options: s
                  } = e,
                  i = BG(s, "afterAgentThought");
                if (!i) return;
                const {
                    conversationId: a,
                    generationId: l
                  } = $G(t, o),
                  c = performance.now();
                try {
                  const e = new oe.Mq({
                    request: new oe.Kw({
                      request: {
                        case: "afterAgentThought",
                        value: new TG.AL({
                          text: r,
                          durationMs: void 0 !== n ? BigInt(n) : void 0,
                          conversationId: a,
                          generationId: l,
                          model: o.model ?? s.model,
                          ...NG(o, s)
                        })
                      }
                    })
                  });
                  await i.execute(t, e);
                  const u = Math.round(performance.now() - c);
                  OG(t, u, "afterAgentThought", "success"), lf(t).trackHookExecuted(t, {
                    hookStep: "afterAgentThought",
                    hookSource: "remote",
                    hookType: "afterAgentThought",
                    status: "success",
                    latencyMs: u,
                    failClosed: !1
                  });
                } catch (e) {
                  const r = Math.round(performance.now() - c),
                    n = DG(e);
                  OG(t, r, "afterAgentThought", "failure"), lf(t).trackHookExecuted(t, {
                    hookStep: "afterAgentThought",
                    hookSource: "remote",
                    hookType: "afterAgentThought",
                    status: n ? "timeout" : "failed",
                    latencyMs: r,
                    failClosed: !1,
                    timedOut: n
                  }), AG.warn(t, "afterAgentThought hook execution failed", {
                    toolCallId: o.toolCallId,
                    error: e instanceof Error ? e.message : String(e),
                    durationMs: r
                  });
                }
              }({
                ctx: s.ctx,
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
              o.error = e, o.hasError = !0;
            } finally {
              WAe(o);
            }
          };
        }
        async replyToMessageSender(e, t, r) {
          const n = this.config.frameMessageSender;
          if (void 0 === r.sender || void 0 === n) return;
          const o = Iz(r, Zt.UNSAFE_ALWAYS_ALLOWED).sender;
          if (void 0 !== o && n(o)) {
            for (let r = t.steps.length - 1; r >= 0; r--) {
              const n = await t.steps[r].get(e);
              if ("toolCall" !== n.message.case) continue;
              const s = n.message.value.tool;
              if ("sendToAgentToolCall" !== s.case || !qPe(s.value.args?.agentId ?? "", o)) return {
                sender: o,
                answered: !1
              };
              const i = s.value.result?.result;
              return {
                sender: o,
                answered: "success" === i?.case && "progress" !== i.value.deliveredAs
              };
            }
            return {
              sender: o,
              answered: !1
            };
          }
        }
        async maybeRetryProjectCoordinatorWithoutSendMessage(e) {
          if (e.hasToolCall || !e.hasSendMessageCapability || !e.isProjectCoordinator || e.isSimulatedUserMessage || e.turn.hasSendMessageCall() || !0 === e.replyToMessageSender?.answered) return;
          if (e.visibilityReminderAlreadyInjected) {
            const t = void 0 !== e.replyToMessageSender,
              r = !0 === this.config.featureFlags?.emptyResponseRetryKeepsStoppedStep;
            return GAe.warn(e.ctx, "nal.project_send_message_missing_after_reminder", {
              awaitingMessageSenderAnswer: t,
              keepsResponse: r
            }), void DPe.increment(e.ctx, 1, {
              awaitingMessageSenderAnswer: t ? "true" : "false",
              keepsResponse: r ? "true" : "false"
            });
          }
          const t = !0 === e.maxOutputTokenRetryDebug?.didRetryAfterEmptyResponse,
            r = (e.maxOutputTokenRetryDebug?.retryLoopIteration ?? 0) >= WPe - 1,
            n = !0 === this.config.featureFlags?.enableEmptyResponseRetry && e.mode !== X.xyI.MULTITASK && !t && !r,
            o = {
              alreadyRetried: t,
              isLastRetryLoopIteration: r,
              shouldRetry: n,
              awaitingMessageSenderAnswer: void 0 !== e.replyToMessageSender
            };
          if (GAe.warn(e.ctx, "nal.project_send_message_missing", o), OPe.increment(e.ctx, 1, {
            retryAction: "retry_missing_send_message",
            didRetry: n ? "true" : "false"
          }), !n) return;
          await this.cancelPendingAgentResponseComparison();
          const s = e.replyToMessageSender?.sender;
          throw new jPe("retry_missing_send_message", !0, void 0 === s ? void 0 : J_e(`<system_reminder>${bme((i = s).displayName.trim() || i.id)} has not received your answer. When the work is done, send the result with SendToAgent to agent_id \`${bme(i.id)}\`; if you are waiting on a worker, end your turn and answer when it reports.</system_reminder>`), e.stoppedStep);
          var i;
        }