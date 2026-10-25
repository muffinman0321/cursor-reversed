var Tor,
  uGh = W({
    "createPlanIdentity.js"() {
      "use strict";

      I(), Tor = new Map();
    }
  }),
  dGh,
  u5_ = W({
    "createPlanToolCallHandler.js"() {
      "use strict";

      I(), uu(), qm(), ZG(), WI(), one(), wF(), uGh(), dGh = class {
        constructor(e) {
          this.context = e, this.pendingQueue = new Map(), this.scanInvalidatedToolCalls = new Set();
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        convertTodoStatus(e) {
          switch (e) {
            case 1:
              return "pending";
            case 2:
              return "in_progress";
            case 3:
              return "completed";
            case 4:
              return "cancelled";
            default:
              return "pending";
          }
        }
        shouldAutoOpenPlanEditor(e) {
          const t = this.context.instantiationService.invokeFunction(n => n.get(v_));
          return t.isFocused(e) || t.isPrevBubbleFocused(e);
        }
        isBackendControlledPlanComposer() {
          return this.context.composerDataHandle.data.createdFromBackgroundAgent?.bcId !== void 0;
        }
        async handlePartialToolCall(e, t) {
          await this.handleToolCallStarted(e, t);
        }
        async handleToolCallDelta(e, t, n) {}
        async handleToolCallStarted(e, t) {
          const i = (this.pendingQueue.get(t) ?? Promise.resolve()).then(() => this.processToolCallStarted(e, t));
          this.pendingQueue.set(t, i);
          try {
            await i;
          } finally {
            this.pendingQueue.get(t) === i && this.pendingQueue.delete(t);
          }
        }
        async processToolCallStarted(e, t) {
          const n = e.tool.value,
            i = this.context.instantiationService.invokeFunction(E => E.get(gz)),
            r = this.getToolFormer(),
            s = n.args,
            o = new vet({
              plan: s?.plan,
              overview: s?.overview,
              todos: s?.todos?.map(E => new Dx({
                id: E.id,
                content: E.content,
                status: this.convertTodoStatus(E.status),
                dependencies: E.dependencies
              })),
              name: s?.name,
              isProject: s?.isProject,
              phases: s?.phases?.map(E => ({
                name: E.name,
                todos: E.todos?.map(x => new Dx({
                  id: x.id,
                  content: x.content,
                  status: this.convertTodoStatus(x.status),
                  dependencies: x.dependencies
                })) || []
              }))
            }),
            a = r.getOrCreateBubbleId({
              toolCallId: t,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: ct.CREATE_PLAN,
              name: "create_plan",
              params: {
                case: "createPlanParams",
                value: o
              },
              toolCall: e
            }),
            c = this.context.composerDataHandle.data.composerId;
          this.scanInvalidatedToolCalls.has(t) || (this.scanInvalidatedToolCalls.add(t), i.notifyPlanToolAttached(c));
          const u = r.getBubbleData(a)?.additionalData,
            h = u?.hasOpenedEditor === !0,
            p = u?.planId,
            g = u?.planUri,
            f = s?.name,
            v = this.isBackendControlledPlanComposer(),
            b = s?.plan || "",
            y = s?.overview || "",
            w = s?.todos?.map(E => ({
              id: E.id || "",
              content: E.content,
              status: "pending",
              dependencies: E.dependencies || []
            })) || [];
          try {
            if (v) return;
            if (g) {
              if (b) {
                const E = gZ(g),
                  x = s?.phases?.map(A => ({
                    name: A.name,
                    todos: A.todos?.map(M => ({
                      id: M.id || "",
                      content: M.content,
                      status: "pending",
                      dependencies: M.dependencies || []
                    })) || []
                  }));
                await i.updatePlanByUriDirty(E, f, y, w, b, c, s?.isProject, x);
              }
            } else if (f && b) {
              let E = p;
              const x = s?.phases?.map(D => ({
                  name: D.name,
                  todos: D.todos?.map(L => ({
                    id: L.id || "",
                    content: L.content,
                    status: "pending",
                    dependencies: L.dependencies || []
                  })) || []
                })),
                A = await FOo(t, async () => {
                  const D = await i.createPlanFile(c, f, y, w, b, s?.isProject, x),
                    L = await i.getRegistryEntry(D);
                  return {
                    planUri: D,
                    planId: L?.id
                  };
                }),
                M = A.planUri;
              if (E = A.planId, r.setBubbleData(a, {
                params: o,
                additionalData: {
                  planId: E,
                  planUri: M.toString(),
                  hasOpenedEditor: !0
                }
              }), E && i.notifyPlanIdentityAttached(E, M), !h && this.shouldAutoOpenPlanEditor(c)) try {
                await i.openPlanInEditor(M, {
                  stealFocus: !1,
                  composerId: c
                });
              } catch (D) {
                console.error("[CreatePlanToolCallHandler] Failed to open plan editor during streaming:", D);
              }
            }
          } catch (E) {
            console.error("[CreatePlanToolCallHandler] Failed to create/update plan file during streaming:", E);
          }
        }
        async handleToolCallCompleted(e, t) {
          const i = (this.pendingQueue.get(t) ?? Promise.resolve()).then(() => this.processToolCallCompleted(e, t));
          this.pendingQueue.set(t, i);
          try {
            await i;
          } finally {
            this.pendingQueue.get(t) === i && this.pendingQueue.delete(t);
          }
        }
        async processToolCallCompleted(e, t) {
          const n = e.tool.value,
            i = this.context.instantiationService.invokeFunction(f => f.get(gz)),
            r = await Promise.resolve().then(() => (ea(), bUu)),
            s = this.context.instantiationService.invokeFunction(f => f.get(r.IAnalyticsService)),
            o = this.context.instantiationService.invokeFunction(f => f.get(yz)),
            a = this.getToolFormer(),
            c = a.getBubbleIdByToolCallId(t);
          if (!c) throw new Error(`Bubble not found for tool call id ${t}`);
          const l = this.context.composerDataHandle,
            u = l.data.composerId,
            h = l.data;
          if (!h) throw new Error(`Composer not found for composer id ${u}`);
          this.scanInvalidatedToolCalls.has(t) || i.notifyPlanToolAttached(u), this.scanInvalidatedToolCalls.delete(t);
          const p = n.args;
          if (!p || !p.plan) throw new Error(`Plan args not found for tool call id ${t}`);
          const g = new vet({
            plan: p?.plan,
            overview: p?.overview,
            todos: p?.todos?.map(f => new Dx({
              id: f.id,
              content: f.content,
              status: this.convertTodoStatus(f.status),
              dependencies: f.dependencies
            })),
            name: p?.name,
            isProject: p?.isProject,
            phases: p?.phases?.map(f => ({
              name: f.name,
              todos: f.todos?.map(v => new Dx({
                id: v.id,
                content: v.content,
                status: this.convertTodoStatus(v.status),
                dependencies: v.dependencies
              })) || []
            }))
          });
          if (n.result?.result?.case === "success") {
            const v = a.getBubbleData(c)?.additionalData,
              b = v?.hasOpenedEditor === !0;
            let y = v?.planId,
              E = v?.planUri ?? n.result?.planUri;
            if (this.isBackendControlledPlanComposer()) {
              if (E && !b) try {
                const D = gZ(E);
                this.shouldAutoOpenPlanEditor(u) && (await i.openPlanInEditor(D, {
                  stealFocus: !1,
                  composerId: u
                }));
              } catch (D) {
                console.error("[CreatePlanToolCallHandler] Failed to open backend-controlled plan file:", D);
              }
              if (E && !y) try {
                const D = gZ(E);
                y = (await i.getRegistryEntry(D))?.id;
              } catch (D) {
                console.error("[CreatePlanToolCallHandler] Failed to resolve backend-controlled plan id:", D);
              }
            } else if (E) {
              const D = p.name || void 0,
                L = p.overview || "",
                O = p.todos?.map(H => ({
                  id: H.id || "",
                  content: H.content,
                  status: "pending",
                  dependencies: H.dependencies || []
                })) || [],
                F = p?.phases?.map(H => ({
                  name: H.name,
                  todos: H.todos?.map(B => ({
                    id: B.id || "",
                    content: B.content,
                    status: "pending",
                    dependencies: B.dependencies || []
                  })) || []
                }));
              try {
                const H = gZ(E);
                if (await i.updatePlanByUriDirty(H, D, L, O, p.plan, u, p?.isProject, F), await i.savePlanModel(H), y || (y = (await i.getRegistryEntry(H))?.id), !b && this.shouldAutoOpenPlanEditor(u)) try {
                  await i.openPlanInEditor(H, {
                    stealFocus: !1,
                    composerId: u
                  });
                } catch (B) {
                  console.error("[CreatePlanToolCallHandler] Failed to open plan editor on completion:", B);
                }
              } catch (H) {
                console.error("[CreatePlanToolCallHandler] Failed to update plan file:", H);
              }
            } else {
              const D = p.name || void 0,
                L = p.overview || "",
                O = p.todos?.map(F => ({
                  id: F.id || "",
                  content: F.content,
                  status: "pending",
                  dependencies: F.dependencies || []
                })) || [];
              try {
                const F = p?.phases?.map(B => ({
                    name: B.name,
                    todos: B.todos?.map(G => ({
                      id: G.id || "",
                      content: G.content,
                      status: "pending",
                      dependencies: G.dependencies || []
                    })) || []
                  })),
                  H = await FOo(t, async () => {
                    const B = await i.createPlanFile(u, D || i.getPlanTitle(p.plan), L, O, p.plan, p?.isProject, F),
                      G = await i.getRegistryEntry(B);
                    return {
                      planUri: B,
                      planId: G?.id
                    };
                  });
                if (E = H.planUri.toString(), y = H.planId, !b && this.shouldAutoOpenPlanEditor(u)) try {
                  await i.openPlanInEditor(H.planUri, {
                    stealFocus: !1,
                    composerId: u
                  });
                } catch (B) {
                  console.error("[CreatePlanToolCallHandler] Failed to open plan editor on completion create:", B);
                }
              } catch (F) {
                console.error("[CreatePlanToolCallHandler] Failed to create plan file:", F);
              }
            }
            if (a.setBubbleData(c, {
              params: g,
              additionalData: {
                planId: y,
                planUri: E,
                hasOpenedEditor: !0
              }
            }), y && E) try {
              i.notifyPlanIdentityAttached(y, gZ(E));
            } catch {}
            s.trackEvent("composer.plan_mode.plan_created", {
              iteration_number: 1,
              model: h.modelConfig?.modelName || "unknown",
              composerId: u,
              invocationID: h?.latestChatGenerationUUID
            });
            const A = o.getPlanReviewModelForBubble(l, c);
            if (A) {
              try {
                s.trackEvent("composer.agent_trajectory_stopped", {
                  composerId: u,
                  invocationID: h?.latestChatGenerationUUID,
                  toolCallId: t,
                  stop_category: "needs_user_approval",
                  stop_source: "other",
                  reason_code: "plan.needs_approval"
                });
              } catch {}
              A.setStatus(pg.REQUESTED);
            }
            const M = new Mkt({
              result: {
                case: "rejected",
                value: {}
              }
            });
            a.handleToolResult(new PR({
              tool: ct.CREATE_PLAN,
              toolCallId: t,
              result: {
                case: "createPlanResult",
                value: M
              }
            }), t, !0);
          } else if (n.result?.result?.case === "error") {
            const f = n.result.result.value,
              y = a.getBubbleData(c)?.additionalData?.planUri;
            if (y) try {
              const {
                  parsePlanUriString: w
                } = await Promise.resolve().then(() => (wF(), IJd)),
                E = w(y);
              i.discardPlanModel(E);
            } catch (w) {
              console.error("[CreatePlanToolCallHandler] Failed to discard streamed plan model after error:", w);
            }
            a.setBubbleData(c, {
              status: "error",
              additionalData: {
                status: "error"
              }
            }), a.handleToolResult(new PR({
              tool: ct.CREATE_PLAN,
              toolCallId: t,
              error: {
                clientVisibleErrorMessage: "Plan creation failed",
                modelVisibleErrorMessage: `Plan creation failed: ${f.error}`,
                actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: f.error
              }
            }), t, !0);
          }
        }
      };
    }
  }),
  hGh,
  d5_ = W({
    "createPlanQueryHandler.js"() {
      "use strict";

      I(), ZG(), WI(), wF(), qm(), Awt(), uGh(), hGh = class {
        constructor(e) {
          this.context = e;
        }
        shouldAutoOpenPlanEditor(e) {
          const t = this.context.instantiationService.invokeFunction(n => n.get(v_));
          return t.isFocused(e) || t.isPrevBubbleFocused(e);
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        async handleCreatePlanRequest(e) {
          const t = this.context.instantiationService.invokeFunction(p => p.get(gz)),
            n = this.context.composerDataHandle.data.composerId,
            i = e.toolCallId,
            r = e.args,
            s = this.getToolFormer(),
            o = s.getBubbleIdByToolCallId(i),
            a = o ? s.getBubbleData(o) : void 0,
            c = a?.additionalData,
            l = c?.planId,
            u = c?.planUri;
          let h;
          if (u) {
            const p = gZ(u);
            if (h = p.fsPath, o && !l) {
              const g = await t.getRegistryEntry(p);
              s.setBubbleData(o, {
                additionalData: {
                  ...a?.additionalData,
                  planId: g?.id,
                  planUri: p.toString()
                }
              });
            }
          } else try {
            const p = r?.name || void 0,
              g = r?.overview || "",
              f = r?.todos?.map(w => ({
                id: w.id || "",
                content: w.content,
                status: "pending",
                dependencies: []
              })) || [],
              v = p ?? t.getPlanTitle(r?.plan ?? ""),
              b = await FOo(i, async () => {
                const w = await t.createPlanFile(n, v, g, f, r?.plan ?? ""),
                  E = await t.getRegistryEntry(w);
                return {
                  planUri: w,
                  planId: E?.id ?? l
                };
              }),
              y = b.planUri;
            if (h = y.fsPath, o && s.setBubbleData(o, {
              additionalData: {
                ...a?.additionalData,
                planId: b.planId ?? l,
                planUri: y.toString(),
                hasOpenedEditor: !0
              }
            }), this.shouldAutoOpenPlanEditor(n)) try {
              await t.openPlanInEditor(y, {
                stealFocus: !1,
                composerId: n
              });
            } catch (w) {
              console.error("[CreatePlanQueryHandler] Failed to open plan editor in fallback path:", w);
            }
          } catch (p) {
            console.error("[CreatePlanQueryHandler] Failed to create plan file in fallback path:", p);
          }
          return new aGi({
            result: new ltt({
              result: {
                case: "success",
                value: new TNn()
              },
              planUri: h ?? ""
            })
          });
        }
      };
    }
  }),
  h5_ = W({
    "index.js"() {
      "use strict";

      I(), u5_(), d5_();
    }
  }),
  pGh,
  p5_ = W({
    "askQuestionToolCallHandler.js"() {
      "use strict";

      I(), Sc(), qm(), uu(), dKt(), lKt(), pGh = class {
        constructor(e) {
          this.context = e;
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        linkAsyncCompletionToOriginal(e, t, n) {
          const i = n.args?.asyncOriginalToolCallId;
          if (!i) return;
          const r = e.getBubbleIdByToolCallId(i);
          if (!r) return;
          const s = e.getBubbleData(r),
            o = n.result?.result;
          if (o?.case !== "rejected" || !ycl(o.value.reason)) {
            e.setBubbleData(r, {
              additionalData: {
                ...s?.additionalData,
                answerBubbleId: t
              }
            });
            return;
          }
          const a = $ms(o.value.reason)?.kind ?? "timeout";
          e.setBubbleData(r, {
            status: "cancelled",
            additionalData: {
              ...s?.additionalData,
              status: "cancelled",
              answerBubbleId: t,
              skipReason: a
            }
          }), e.removePendingDecisionForToolCall(i);
        }
        async handlePartialToolCall(e, t) {
          const n = e.tool.value,
            i = this.getToolFormer();
          if (n.args) {
            const r = n.args,
              s = r?.title || "",
              o = r?.questions || [];
            let a = i.getBubbleIdByToolCallId(t);
            a || (a = i.getOrCreateBubbleId({
              toolCallId: t,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: ct.ASK_QUESTION,
              name: "ask_question",
              params: void 0,
              toolCall: e
            }));
            const u = i.getBubbleData(a)?.params?.questions?.length ?? 0,
              h = Math.max(0, Math.min(u, o.length));
            for (let g = h; g < o.length; g++) {
              const f = o.slice(0, g + 1),
                v = new tbe({
                  title: s,
                  questions: f.map(b => ({
                    id: b.id,
                    prompt: b.prompt,
                    allowMultiple: b.allowMultiple ?? !1,
                    options: b.options.map(y => ({
                      id: y.id,
                      label: y.label
                    }))
                  }))
                });
              i.setBubbleData(a, {
                params: v
              });
            }
            const p = EDo(new tbe({
              title: s,
              questions: o.map(g => ({
                id: g.id,
                prompt: g.prompt,
                allowMultiple: g.allowMultiple ?? !1,
                options: g.options.map(f => ({
                  id: f.id,
                  label: f.label
                }))
              })),
              runAsync: r?.runAsync ?? !1
            }));
            i.setBubbleData(a, {
              params: p
            });
          } else i.getOrCreateBubbleId({
            toolCallId: t,
            toolIndex: 0,
            modelCallId: "",
            toolCallType: ct.ASK_QUESTION,
            name: "ask_question",
            params: void 0,
            toolCall: e
          });
        }
        async handleToolCallDelta(e, t, n) {}
        async handleToolCallStarted(e, t) {
          const n = e.tool.value,
            i = this.getToolFormer(),
            r = n.args,
            s = r?.title || "",
            o = r?.questions || [],
            a = r?.asyncOriginalToolCallId,
            c = EDo(new tbe({
              title: s,
              questions: o.map(h => ({
                id: h.id,
                prompt: h.prompt,
                allowMultiple: h.allowMultiple ?? !1,
                options: h.options.map(p => ({
                  id: p.id,
                  label: p.label
                }))
              })),
              runAsync: r?.runAsync ?? !1
            })),
            l = i.getOrCreateBubbleId({
              toolCallId: t,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: ct.ASK_QUESTION,
              name: "ask_question",
              params: {
                case: "askQuestionParams",
                value: c
              },
              toolCall: e
            });
          if (n.result && n.result.result.case !== void 0 && n.result.result.case !== "async" && n.result) {
            const {
              AskQuestionResult: h,
              AskQuestionResult_Answer: p
            } = await Promise.resolve().then(() => (uu(), uWs));
            let g;
            n.result.result.case === "success" && (g = new h({
              answers: n.result.result.value.answers.map(b => new p({
                questionId: b.questionId,
                selectedOptionIds: b.selectedOptionIds,
                freeformText: b.freeformText
              }))
            }));
            const f = i.getBubbleData(l);
            !(f?.tool === ct.ASK_QUESTION && f.additionalData?.resultProvenance === "unconfirmed-cloud-submission") && (!g || !uae(g)) && f?.tool === ct.ASK_QUESTION && f.result && uae(f.result) && (g = f.result), i.setBubbleData(l, {
              params: c,
              result: g,
              additionalData: {
                status: "submitted",
                resultProvenance: void 0
              }
            }), a && this.linkAsyncCompletionToOriginal(i, l, n);
            return;
          }
          i.setBubbleData(l, {
            params: c
          });
        }
        async handleToolCallCompleted(e, t) {
          const n = e.tool.value,
            i = this.getToolFormer(),
            r = i.getBubbleIdByToolCallId(t);
          if (!r) return;
          const s = n.result?.result;
          if (s?.case === void 0) return;
          const o = i.getBubbleData(r),
            c = !(o?.tool === ct.ASK_QUESTION && o.additionalData?.resultProvenance === "unconfirmed-cloud-submission") && o?.tool === ct.ASK_QUESTION && o.result && uae(o.result) ? o.result : void 0;
          let l,
            u = "submitted",
            h;
          switch (s.case) {
            case "success":
              {
                l = new dte({
                  answers: s.value.answers.map(g => ({
                    questionId: g.questionId,
                    selectedOptionIds: g.selectedOptionIds,
                    freeformText: g.freeformText
                  }))
                });
                break;
              }
            case "async":
              {
                l = new dte({
                  isAsync: !0
                }), u = "pending";
                break;
              }
            case "rejected":
              {
                const g = s.value.reason;
                l = new dte({
                  answers: []
                }), u = "cancelled", ycl(g) ? h = $ms(g)?.kind ?? "timeout" : h = "user", this.linkAsyncCompletionToOriginal(i, r, n);
                break;
              }
            case "error":
              {
                if (c) {
                  i.setBubbleData(r, {
                    status: "completed",
                    result: c,
                    additionalData: {
                      ...o?.additionalData,
                      status: "submitted"
                    }
                  });
                  return;
                }
                i.setBubbleData(r, {
                  status: "error",
                  result: void 0,
                  additionalData: {
                    status: "error",
                    resultProvenance: void 0
                  }
                });
                return;
              }
            default:
              return s;
          }
          const p = s.case === "success" || s.case === "rejected" && h === "user";
          if (c && (!l || !uae(l))) {
            i.setBubbleData(r, {
              status: "completed",
              result: c,
              additionalData: {
                ...o?.additionalData,
                status: "submitted"
              }
            }), p && Fir(i, r);
            return;
          }
          i.setBubbleData(r, {
            status: "completed",
            result: l,
            additionalData: {
              status: u,
              resultProvenance: void 0,
              ...(h !== void 0 ? {
                skipReason: h
              } : {})
            }
          }), p && Fir(i, r);
        }
      };
    }
  }),
  mGh,
  gGh,
  m5_ = W({
    "askQuestionQueryHandler.js"() {
      "use strict";

      I(), Md(), SGt(), qm(), uu(), gn(), we(), em(), sae(), rl(), Nu(), ea(), lKt(), dKt(), mGh = 3e4, gGh = class {
        constructor(e) {
          this.context = e, this.isDisposed = !1, this.disposedPromise = new Promise(t => {
            this.resolveDisposed = t;
          }), this.waiters = new Map();
        }
        armAnswerDeliveryWatchdog(e, t, n) {
          this.deliveryWatchdogs ??= new fo(), this.deliveryWatchdogs.set(n, nl(() => {
            this.deliveryWatchdogs?.deleteAndDispose(n), this.redeliverUndeliveredAnswer(e, t, n);
          }, this.context.answerDeliveryWatchdogMs ?? mGh));
        }
        async redeliverUndeliveredAnswer(e, t, n) {
          if (this.isDisposed || this.context.conversationActionManager.signal.aborted) return;
          const i = e.getBubbleData(t);
          if (i?.tool !== ct.ASK_QUESTION || i.additionalData?.completionDelivered === !0 || Fit(i) !== "submitted" || !Bit(e, t, n)) return;
          const r = i.params,
            s = i.result;
          if (!(!r || !s || !uae(s))) try {
            const o = this.context.instantiationService.invokeFunction(c => c.get($R)),
              {
                resume: a
              } = Nir({
                handle: this.context.composerDataHandle,
                composerChatService: o
              });
            this.getStructuredLogService()?.warn("composer", "AskQuestionQueryHandler: no completion echo for answered ask_question; redelivering", {
              toolCallId: n
            }), await a(MDo(n, r, s));
          } catch (o) {
            this.getStructuredLogService()?.error("composer", "AskQuestionQueryHandler: no-echo answer redelivery failed", o instanceof Error ? o : void 0, {
              toolCallId: n
            });
          }
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        getComposerDataService() {
          return this.context.instantiationService.invokeFunction(e => e.get(Qs));
        }
        getAnalyticsService() {
          return this.context.instantiationService.invokeFunction(e => e.get(Yo));
        }
        getStructuredLogService() {
          try {
            return this.context.instantiationService.invokeFunction(e => e.get(Yh));
          } catch {
            return;
          }
        }
        async handleAskQuestionRequest(e) {
          if (this.isDisposed) return this.createDisposedResponse();
          const t = this.getToolFormer(),
            n = this.context.composerDataHandle.data.composerId,
            i = e.args,
            r = e.toolCallId,
            s = EDo(new tbe({
              title: i?.title ?? "",
              questions: (i?.questions ?? []).map(a => ({
                id: a.id,
                prompt: a.prompt,
                allowMultiple: a.allowMultiple ?? !1,
                options: a.options.map(c => ({
                  id: c.id,
                  label: c.label
                }))
              })),
              runAsync: i?.runAsync ?? !1
            }));
          return (await eD_({
            capability: t,
            toolCallId: r,
            stopWaiting: this.disposedPromise,
            read: () => this.isDisposed ? this.createDisposedResponse() : this.handleAskQuestionRequestWithDecisionLock(t, n, r, s)
          })) ?? this.createDisposedResponse();
        }
        createDisposedResponse() {
          return new D8e({
            result: L6n("Agent run ended before questionnaire decision registration")
          });
        }
        handleAskQuestionRequestWithDecisionLock(e, t, n, i) {
          const r = e.getOrCreateBubbleId({
              toolCallId: n,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: ct.ASK_QUESTION,
              name: "ask_question",
              params: {
                case: "askQuestionParams",
                value: i
              }
            }),
            s = e.getBubbleData(r),
            o = Fit(s);
          if (o !== "submitted" && o !== "cancelled" ? e.setBubbleData(r, {
            params: i,
            status: "loading",
            additionalData: {
              status: "pending"
            }
          }) : e.setBubbleData(r, {
            params: i,
            status: "loading"
          }), this.context.trackTrajectoryStopped?.({
            composerId: t,
            invocationID: this.context.generationUUID,
            toolCallId: n,
            stop_category: "needs_user_approval",
            stop_source: "other",
            reason_code: "questionnaire.needs_input"
          }), o === "submitted") {
            const a = s?.result;
            if (a && uae(a)) return this.settleSupersededAskQuestionRequest(n), this.convertToAgentResult(a);
          }
          if (o === "cancelled") {
            this.settleSupersededAskQuestionRequest(n);
            const a = L6n("User cancelled questionnaire");
            return new D8e({
              result: a
            });
          }
          return this.settleSupersededAskQuestionRequest(n), e.setBubbleData(r, {
            params: i,
            status: "completed",
            additionalData: {
              status: "pending"
            },
            userDecision: void 0
          }), this.setGeneratingState(t, !1), new Promise(a => {
            let c = !1;
            const l = h => {
                c || (c = !0, this.waiters.delete(n), this.trackAnalytics(t, i, !1, !1), this.setGeneratingState(t, !0), a(new D8e({
                  result: new Coe({
                    result: {
                      case: "rejected",
                      value: new DNn({
                        reason: h
                      })
                    }
                  })
                })));
              },
              u = () => {
                const h = e.addPendingDecision(r, ct.ASK_QUESTION, n, p => {
                  if (c) return;
                  if (!p) {
                    l("User cancelled questionnaire"), e.setBubbleData(r, {
                      additionalData: {
                        status: "cancelled"
                      }
                    });
                    return;
                  }
                  const g = nD_({
                    params: i,
                    bubble: e.getBubbleData(r)
                  });
                  if (!g) {
                    if (e.setBubbleData(r, {
                      userDecision: void 0,
                      status: "completed",
                      additionalData: {
                        status: "pending"
                      }
                    }), e.getBubbleData(r)?.userDecision !== void 0) return;
                    this.waiters.get(n)?.disposeDecision(), queueMicrotask(() => {
                      c || this.isDisposed || (this.waiters.delete(n), u());
                    });
                    return;
                  }
                  e.setBubbleData(r, {
                    status: "completed",
                    result: g,
                    additionalData: {
                      status: "submitted"
                    }
                  });
                  const f = i.questions?.every(v => (g.answers?.find(y => y.questionId === v.id)?.selectedOptionIds?.length ?? 0) > 0) ?? !1;
                  c = !0, this.waiters.delete(n), this.trackAnalytics(t, i, !0, f), this.setGeneratingState(t, !0), this.armAnswerDeliveryWatchdog(e, r, n), a(this.convertToAgentResult(g));
                }, !0);
                c ? h() : this.waiters.set(n, {
                  rejectSuperseded: l,
                  disposeDecision: h
                });
              };
            u();
          });
        }
        settleSupersededAskQuestionRequest(e) {
          const t = this.waiters.get(e);
          t?.rejectSuperseded("Superseded by a resumed ask_question request"), t?.disposeDecision(), this.waiters.delete(e);
        }
        convertToAgentResult(e) {
          return !e || e.answers.length === 0 ? new D8e({
            result: new Coe({
              result: {
                case: "success",
                value: new MNn({
                  answers: []
                })
              }
            })
          }) : new D8e({
            result: new Coe({
              result: {
                case: "success",
                value: new MNn({
                  answers: e.answers.map(t => new KQs({
                    questionId: t.questionId,
                    selectedOptionIds: t.selectedOptionIds,
                    freeformText: t.freeformText
                  }))
                })
              }
            })
          });
        }
        trackAnalytics(e, t, n, i) {
          try {
            const s = this.getComposerDataService().getComposerData(this.context.composerDataHandle);
            this.getAnalyticsService().trackEvent("ask_question_invoked", {
              number_of_questions: t?.questions?.length ?? 0,
              submitted: n,
              all_questions_answered: i,
              model: s?.modelConfig?.modelName
            });
          } catch {}
        }
        getLastAiBubbleId(e) {
          const n = this.getComposerDataService().getComposerData(this.context.composerDataHandle);
          if (n) return [...(n.fullConversationHeadersOnly ?? [])].reverse().find(i => i.type === kr.AI)?.bubbleId;
        }
        setGeneratingState(e, t) {
          const n = this.getLastAiBubbleId(e);
          if (!n) return;
          const i = this.getComposerDataService(),
            s = i.getComposerData(this.context.composerDataHandle)?.generatingBubbleIds ?? [],
            o = s.includes(n);
          t && !o ? i.updateComposerData(this.context.composerDataHandle, {
            generatingBubbleIds: [...s, n]
          }) : !t && o && i.updateComposerData(this.context.composerDataHandle, {
            generatingBubbleIds: s.filter(a => a !== n)
          }), i.updateComposerDataSetStore(this.context.composerDataHandle, a => a("status", t ? "generating" : "completed"));
        }
        dispose() {
          if (this.isDisposed) return;
          this.isDisposed = !0, this.resolveDisposed(), this.deliveryWatchdogs?.dispose();
          const e = [...this.waiters.values()];
          this.waiters.clear();
          for (const t of e) t.rejectSuperseded("Agent run ended before questionnaire completion"), t.disposeDecision();
        }
      };
    }
  }),
  Eor = W({
    "index.js"() {
      "use strict";

      I(), p5_(), m5_(), dKt(), lKt();
    }
  });