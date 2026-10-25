var Tms,
  BBf = L({
    "createPlanIdentity.js"() {
      "use strict";

      E(), Tms = new Map();
    }
  }),
  UBf,
  mh0 = L({
    "createPlanToolCallHandler.js"() {
      "use strict";

      E(), Lu(), og(), AF(), C2(), Pie(), BB(), BBf(), UBf = class {
        constructor(t) {
          this.context = t, this.pendingQueue = new Map(), this.scanInvalidatedToolCalls = new Set();
        }
        getToolFormer() {
          const e = this.context.composerDataHandle.data.capabilities.find(n => n.type === lo.TOOL_FORMER);
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        convertTodoStatus(t) {
          switch (t) {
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
        shouldAutoOpenPlanEditor(t) {
          const e = this.context.instantiationService.invokeFunction(n => n.get(Uy));
          return e.isFocused(t) || e.isPrevBubbleFocused(t);
        }
        isBackendControlledPlanComposer() {
          return this.context.composerDataHandle.data.createdFromBackgroundAgent?.bcId !== void 0;
        }
        async handlePartialToolCall(t, e) {
          await this.handleToolCallStarted(t, e);
        }
        async handleToolCallDelta(t, e, n) {}
        async handleToolCallStarted(t, e) {
          const i = (this.pendingQueue.get(e) ?? Promise.resolve()).then(() => this.processToolCallStarted(t, e));
          this.pendingQueue.set(e, i);
          try {
            await i;
          } finally {
            this.pendingQueue.get(e) === i && this.pendingQueue.delete(e);
          }
        }
        async processToolCallStarted(t, e) {
          const n = t.tool.value,
            i = this.context.instantiationService.invokeFunction(S => S.get(z4)),
            r = this.getToolFormer(),
            s = n.args,
            o = new Kbt({
              plan: s?.plan,
              overview: s?.overview,
              todos: s?.todos?.map(S => new lM({
                id: S.id,
                content: S.content,
                status: this.convertTodoStatus(S.status),
                dependencies: S.dependencies
              })),
              name: s?.name,
              isProject: s?.isProject,
              phases: s?.phases?.map(S => ({
                name: S.name,
                todos: S.todos?.map(k => new lM({
                  id: k.id,
                  content: k.content,
                  status: this.convertTodoStatus(k.status),
                  dependencies: k.dependencies
                })) || []
              }))
            }),
            a = r.getOrCreateBubbleId({
              toolCallId: e,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: St.CREATE_PLAN,
              name: "create_plan",
              params: {
                case: "createPlanParams",
                value: o
              },
              toolCall: t
            }),
            l = this.context.composerDataHandle.data.composerId;
          this.scanInvalidatedToolCalls.has(e) || (this.scanInvalidatedToolCalls.add(e), i.notifyPlanToolAttached(l));
          const u = r.getBubbleData(a)?.additionalData,
            d = u?.hasOpenedEditor === !0,
            h = u?.planId,
            p = u?.planUri,
            f = s?.name,
            g = this.isBackendControlledPlanComposer(),
            _ = s?.plan || "",
            b = s?.overview || "",
            y = s?.todos?.map(S => ({
              id: S.id || "",
              content: S.content,
              status: "pending",
              dependencies: S.dependencies || []
            })) || [];
          try {
            if (g) return;
            if (p) {
              if (_) {
                const S = Gae(p),
                  k = s?.phases?.map(w => ({
                    name: w.name,
                    todos: w.todos?.map(T => ({
                      id: T.id || "",
                      content: T.content,
                      status: "pending",
                      dependencies: T.dependencies || []
                    })) || []
                  }));
                await i.updatePlanByUriDirty(S, f, b, y, _, l, s?.isProject, k);
              }
            } else if (f && _) {
              let S = h;
              const k = s?.phases?.map(I => ({
                  name: I.name,
                  todos: I.todos?.map(A => ({
                    id: A.id || "",
                    content: A.content,
                    status: "pending",
                    dependencies: A.dependencies || []
                  })) || []
                })),
                w = await KSl(e, async () => {
                  const I = await i.createPlanFile(l, f, b, y, _, s?.isProject, k),
                    A = await i.getRegistryEntry(I);
                  return {
                    planUri: I,
                    planId: A?.id
                  };
                }),
                T = w.planUri;
              if (S = w.planId, r.setBubbleData(a, {
                params: o,
                additionalData: {
                  planId: S,
                  planUri: T.toString(),
                  hasOpenedEditor: !0
                }
              }), S && i.notifyPlanIdentityAttached(S, T), !d && this.shouldAutoOpenPlanEditor(l)) try {
                await i.openPlanInEditor(T, {
                  stealFocus: !1,
                  composerId: l
                });
              } catch (I) {
                console.error("[CreatePlanToolCallHandler] Failed to open plan editor during streaming:", I);
              }
            }
          } catch (S) {
            console.error("[CreatePlanToolCallHandler] Failed to create/update plan file during streaming:", S);
          }
        }
        async handleToolCallCompleted(t, e) {
          const i = (this.pendingQueue.get(e) ?? Promise.resolve()).then(() => this.processToolCallCompleted(t, e));
          this.pendingQueue.set(e, i);
          try {
            await i;
          } finally {
            this.pendingQueue.get(e) === i && this.pendingQueue.delete(e);
          }
        }
        async processToolCallCompleted(t, e) {
          const n = t.tool.value,
            i = this.context.instantiationService.invokeFunction(f => f.get(z4)),
            r = await Promise.resolve().then(() => (Ss(), Dnm)),
            s = this.context.instantiationService.invokeFunction(f => f.get(r.IAnalyticsService)),
            o = this.context.instantiationService.invokeFunction(f => f.get(TX)),
            a = this.getToolFormer(),
            l = a.getBubbleIdByToolCallId(e);
          if (!l) throw new Error(`Bubble not found for tool call id ${e}`);
          const c = this.context.composerDataHandle,
            u = c.data.composerId,
            d = c.data;
          if (!d) throw new Error(`Composer not found for composer id ${u}`);
          this.scanInvalidatedToolCalls.has(e) || i.notifyPlanToolAttached(u), this.scanInvalidatedToolCalls.delete(e);
          const h = n.args;
          if (!h || !h.plan) throw new Error(`Plan args not found for tool call id ${e}`);
          const p = new Kbt({
            plan: h?.plan,
            overview: h?.overview,
            todos: h?.todos?.map(f => new lM({
              id: f.id,
              content: f.content,
              status: this.convertTodoStatus(f.status),
              dependencies: f.dependencies
            })),
            name: h?.name,
            isProject: h?.isProject,
            phases: h?.phases?.map(f => ({
              name: f.name,
              todos: f.todos?.map(g => new lM({
                id: g.id,
                content: g.content,
                status: this.convertTodoStatus(g.status),
                dependencies: g.dependencies
              })) || []
            }))
          });
          if (n.result?.result?.case === "success") {
            const g = a.getBubbleData(l)?.additionalData,
              _ = g?.hasOpenedEditor === !0;
            let b = g?.planId,
              S = g?.planUri ?? n.result?.planUri;
            if (this.isBackendControlledPlanComposer()) {
              if (S && !_) try {
                const I = Gae(S);
                this.shouldAutoOpenPlanEditor(u) && (await i.openPlanInEditor(I, {
                  stealFocus: !1,
                  composerId: u
                }));
              } catch (I) {
                console.error("[CreatePlanToolCallHandler] Failed to open backend-controlled plan file:", I);
              }
              if (S && !b) try {
                const I = Gae(S);
                b = (await i.getRegistryEntry(I))?.id;
              } catch (I) {
                console.error("[CreatePlanToolCallHandler] Failed to resolve backend-controlled plan id:", I);
              }
            } else if (S) {
              const I = h.name || void 0,
                A = h.overview || "",
                P = h.todos?.map(N => ({
                  id: N.id || "",
                  content: N.content,
                  status: "pending",
                  dependencies: N.dependencies || []
                })) || [],
                M = h?.phases?.map(N => ({
                  name: N.name,
                  todos: N.todos?.map(O => ({
                    id: O.id || "",
                    content: O.content,
                    status: "pending",
                    dependencies: O.dependencies || []
                  })) || []
                }));
              try {
                const N = Gae(S);
                if (await i.updatePlanByUriDirty(N, I, A, P, h.plan, u, h?.isProject, M), await i.savePlanModel(N), b || (b = (await i.getRegistryEntry(N))?.id), !_ && this.shouldAutoOpenPlanEditor(u)) try {
                  await i.openPlanInEditor(N, {
                    stealFocus: !1,
                    composerId: u
                  });
                } catch (O) {
                  console.error("[CreatePlanToolCallHandler] Failed to open plan editor on completion:", O);
                }
              } catch (N) {
                console.error("[CreatePlanToolCallHandler] Failed to update plan file:", N);
              }
            } else {
              const I = h.name || void 0,
                A = h.overview || "",
                P = h.todos?.map(M => ({
                  id: M.id || "",
                  content: M.content,
                  status: "pending",
                  dependencies: M.dependencies || []
                })) || [];
              try {
                const M = h?.phases?.map(O => ({
                    name: O.name,
                    todos: O.todos?.map(U => ({
                      id: U.id || "",
                      content: U.content,
                      status: "pending",
                      dependencies: U.dependencies || []
                    })) || []
                  })),
                  N = await KSl(e, async () => {
                    const O = await i.createPlanFile(u, I || i.getPlanTitle(h.plan), A, P, h.plan, h?.isProject, M),
                      U = await i.getRegistryEntry(O);
                    return {
                      planUri: O,
                      planId: U?.id
                    };
                  });
                if (S = N.planUri.toString(), b = N.planId, !_ && this.shouldAutoOpenPlanEditor(u)) try {
                  await i.openPlanInEditor(N.planUri, {
                    stealFocus: !1,
                    composerId: u
                  });
                } catch (O) {
                  console.error("[CreatePlanToolCallHandler] Failed to open plan editor on completion create:", O);
                }
              } catch (M) {
                console.error("[CreatePlanToolCallHandler] Failed to create plan file:", M);
              }
            }
            if (a.setBubbleData(l, {
              params: p,
              additionalData: {
                planId: b,
                planUri: S,
                hasOpenedEditor: !0
              }
            }), b && S) try {
              i.notifyPlanIdentityAttached(b, Gae(S));
            } catch {}
            s.trackEvent("composer.plan_mode.plan_created", {
              iteration_number: 1,
              model: d.modelConfig?.modelName || "unknown",
              composerId: u,
              invocationID: d?.latestChatGenerationUUID
            });
            const w = o.getPlanReviewModelForBubble(c, l);
            if (w) {
              try {
                s.trackEvent("composer.agent_trajectory_stopped", {
                  composerId: u,
                  invocationID: d?.latestChatGenerationUUID,
                  toolCallId: e,
                  stop_category: "needs_user_approval",
                  stop_source: "other",
                  reason_code: "plan.needs_approval"
                });
              } catch {}
              w.setStatus(fv.REQUESTED);
            }
            const T = new CBt({
              result: {
                case: "rejected",
                value: {}
              }
            });
            a.handleToolResult(new O3({
              tool: St.CREATE_PLAN,
              toolCallId: e,
              result: {
                case: "createPlanResult",
                value: T
              }
            }), e, !0);
          } else if (n.result?.result?.case === "error") {
            const f = n.result.result.value,
              b = a.getBubbleData(l)?.additionalData?.planUri;
            if (b) try {
              const {
                  parsePlanUriString: y
                } = await Promise.resolve().then(() => (BB(), oXm)),
                S = y(b);
              i.discardPlanModel(S);
            } catch (y) {
              console.error("[CreatePlanToolCallHandler] Failed to discard streamed plan model after error:", y);
            }
            a.setBubbleData(l, {
              status: "error",
              additionalData: {
                status: "error"
              }
            }), a.handleToolResult(new O3({
              tool: St.CREATE_PLAN,
              toolCallId: e,
              error: {
                clientVisibleErrorMessage: "Plan creation failed",
                modelVisibleErrorMessage: `Plan creation failed: ${f.error}`,
                actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: f.error
              }
            }), e, !0);
          }
        }
      };
    }
  }),
  jBf,
  fh0 = L({
    "createPlanQueryHandler.js"() {
      "use strict";

      E(), AF(), C2(), BB(), og(), oyt(), BBf(), jBf = class {
        constructor(t) {
          this.context = t;
        }
        shouldAutoOpenPlanEditor(t) {
          const e = this.context.instantiationService.invokeFunction(n => n.get(Uy));
          return e.isFocused(t) || e.isPrevBubbleFocused(t);
        }
        getToolFormer() {
          const e = this.context.composerDataHandle.data.capabilities.find(n => n.type === lo.TOOL_FORMER);
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        async handleCreatePlanRequest(t) {
          const e = this.context.instantiationService.invokeFunction(h => h.get(z4)),
            n = this.context.composerDataHandle.data.composerId,
            i = t.toolCallId,
            r = t.args,
            s = this.getToolFormer(),
            o = s.getBubbleIdByToolCallId(i),
            a = o ? s.getBubbleData(o) : void 0,
            l = a?.additionalData,
            c = l?.planId,
            u = l?.planUri;
          let d;
          if (u) {
            const h = Gae(u);
            if (d = h.fsPath, o && !c) {
              const p = await e.getRegistryEntry(h);
              s.setBubbleData(o, {
                additionalData: {
                  ...a?.additionalData,
                  planId: p?.id,
                  planUri: h.toString()
                }
              });
            }
          } else try {
            const h = r?.name || void 0,
              p = r?.overview || "",
              f = r?.todos?.map(y => ({
                id: y.id || "",
                content: y.content,
                status: "pending",
                dependencies: []
              })) || [],
              g = h ?? e.getPlanTitle(r?.plan ?? ""),
              _ = await KSl(i, async () => {
                const y = await e.createPlanFile(n, g, p, f, r?.plan ?? ""),
                  S = await e.getRegistryEntry(y);
                return {
                  planUri: y,
                  planId: S?.id ?? c
                };
              }),
              b = _.planUri;
            if (d = b.fsPath, o && s.setBubbleData(o, {
              additionalData: {
                ...a?.additionalData,
                planId: _.planId ?? c,
                planUri: b.toString(),
                hasOpenedEditor: !0
              }
            }), this.shouldAutoOpenPlanEditor(n)) try {
              await e.openPlanInEditor(b, {
                stealFocus: !1,
                composerId: n
              });
            } catch (y) {
              console.error("[CreatePlanQueryHandler] Failed to open plan editor in fallback path:", y);
            }
          } catch (h) {
            console.error("[CreatePlanQueryHandler] Failed to create plan file in fallback path:", h);
          }
          return new lTr({
            result: new syt({
              result: {
                case: "success",
                value: new bsi()
              },
              planUri: d ?? ""
            })
          });
        }
      };
    }
  }),
  gh0 = L({
    "index.js"() {
      "use strict";

      E(), mh0(), fh0();
    }
  }),
  $Bf,
  vh0 = L({
    "askQuestionToolCallHandler.js"() {
      "use strict";

      E(), _a(), og(), Lu(), YKt(), m2n(), $Bf = class {
        constructor(t) {
          this.context = t;
        }
        getToolFormer() {
          const e = this.context.composerDataHandle.data.capabilities.find(n => n.type === lo.TOOL_FORMER);
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        linkAsyncCompletionToOriginal(t, e, n) {
          const i = n.args?.asyncOriginalToolCallId;
          if (!i) return;
          const r = t.getBubbleIdByToolCallId(i);
          if (!r) return;
          const s = t.getBubbleData(r),
            o = n.result?.result;
          if (o?.case !== "rejected" || !Sbd(o.value.reason)) {
            t.setBubbleData(r, {
              additionalData: {
                ...s?.additionalData,
                answerBubbleId: e
              }
            });
            return;
          }
          const a = mNo(o.value.reason)?.kind ?? "timeout";
          t.setBubbleData(r, {
            status: "cancelled",
            additionalData: {
              ...s?.additionalData,
              status: "cancelled",
              answerBubbleId: e,
              skipReason: a
            }
          }), t.removePendingDecisionForToolCall(i);
        }
        async handlePartialToolCall(t, e) {
          const n = t.tool.value,
            i = this.getToolFormer();
          if (n.args) {
            const r = n.args,
              s = r?.title || "",
              o = r?.questions || [];
            let a = i.getBubbleIdByToolCallId(e);
            a || (a = i.getOrCreateBubbleId({
              toolCallId: e,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: St.ASK_QUESTION,
              name: "ask_question",
              params: void 0,
              toolCall: t
            }));
            const u = i.getBubbleData(a)?.params?.questions?.length ?? 0,
              d = Math.max(0, Math.min(u, o.length));
            for (let p = d; p < o.length; p++) {
              const f = o.slice(0, p + 1),
                g = new BAe({
                  title: s,
                  questions: f.map(_ => ({
                    id: _.id,
                    prompt: _.prompt,
                    allowMultiple: _.allowMultiple ?? !1,
                    options: _.options.map(b => ({
                      id: b.id,
                      label: b.label
                    }))
                  }))
                });
              i.setBubbleData(a, {
                params: g
              });
            }
            const h = Ivl(new BAe({
              title: s,
              questions: o.map(p => ({
                id: p.id,
                prompt: p.prompt,
                allowMultiple: p.allowMultiple ?? !1,
                options: p.options.map(f => ({
                  id: f.id,
                  label: f.label
                }))
              })),
              runAsync: r?.runAsync ?? !1
            }));
            i.setBubbleData(a, {
              params: h
            });
          } else i.getOrCreateBubbleId({
            toolCallId: e,
            toolIndex: 0,
            modelCallId: "",
            toolCallType: St.ASK_QUESTION,
            name: "ask_question",
            params: void 0,
            toolCall: t
          });
        }
        async handleToolCallDelta(t, e, n) {}
        async handleToolCallStarted(t, e) {
          const n = t.tool.value,
            i = this.getToolFormer(),
            r = n.args,
            s = r?.title || "",
            o = r?.questions || [],
            a = r?.asyncOriginalToolCallId,
            l = Ivl(new BAe({
              title: s,
              questions: o.map(d => ({
                id: d.id,
                prompt: d.prompt,
                allowMultiple: d.allowMultiple ?? !1,
                options: d.options.map(h => ({
                  id: h.id,
                  label: h.label
                }))
              })),
              runAsync: r?.runAsync ?? !1
            })),
            c = i.getOrCreateBubbleId({
              toolCallId: e,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: St.ASK_QUESTION,
              name: "ask_question",
              params: {
                case: "askQuestionParams",
                value: l
              },
              toolCall: t
            });
          if (n.result && n.result.result.case !== void 0 && n.result.result.case !== "async" && n.result) {
            const {
              AskQuestionResult: d,
              AskQuestionResult_Answer: h
            } = await Promise.resolve().then(() => (Lu(), xBo));
            let p;
            n.result.result.case === "success" && (p = new d({
              answers: n.result.result.value.answers.map(_ => new h({
                questionId: _.questionId,
                selectedOptionIds: _.selectedOptionIds,
                freeformText: _.freeformText
              }))
            }));
            const f = i.getBubbleData(c);
            !(f?.tool === St.ASK_QUESTION && f.additionalData?.resultProvenance === "unconfirmed-cloud-submission") && (!p || !qbe(p)) && f?.tool === St.ASK_QUESTION && f.result && qbe(f.result) && (p = f.result), i.setBubbleData(c, {
              params: l,
              result: p,
              additionalData: {
                status: "submitted",
                resultProvenance: void 0
              }
            }), a && this.linkAsyncCompletionToOriginal(i, c, n);
            return;
          }
          i.setBubbleData(c, {
            params: l
          });
        }
        async handleToolCallCompleted(t, e) {
          const n = t.tool.value,
            i = this.getToolFormer(),
            r = i.getBubbleIdByToolCallId(e);
          if (!r) return;
          const s = n.result?.result;
          if (s?.case === void 0) return;
          const o = i.getBubbleData(r),
            l = !(o?.tool === St.ASK_QUESTION && o.additionalData?.resultProvenance === "unconfirmed-cloud-submission") && o?.tool === St.ASK_QUESTION && o.result && qbe(o.result) ? o.result : void 0;
          let c,
            u = "submitted",
            d;
          switch (s.case) {
            case "success":
              {
                c = new Vde({
                  answers: s.value.answers.map(p => ({
                    questionId: p.questionId,
                    selectedOptionIds: p.selectedOptionIds,
                    freeformText: p.freeformText
                  }))
                });
                break;
              }
            case "async":
              {
                c = new Vde({
                  isAsync: !0
                }), u = "pending";
                break;
              }
            case "rejected":
              {
                const p = s.value.reason;
                c = new Vde({
                  answers: []
                }), u = "cancelled", Sbd(p) ? d = mNo(p)?.kind ?? "timeout" : d = "user", this.linkAsyncCompletionToOriginal(i, r, n);
                break;
              }
            case "error":
              {
                if (l) {
                  i.setBubbleData(r, {
                    status: "completed",
                    result: l,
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
          const h = s.case === "success" || s.case === "rejected" && d === "user";
          if (l && (!c || !qbe(c))) {
            i.setBubbleData(r, {
              status: "completed",
              result: l,
              additionalData: {
                ...o?.additionalData,
                status: "submitted"
              }
            }), h && Pds(i, r);
            return;
          }
          i.setBubbleData(r, {
            status: "completed",
            result: c,
            additionalData: {
              status: u,
              resultProvenance: void 0,
              ...(d !== void 0 ? {
                skipReason: d
              } : {})
            }
          }), h && Pds(i, r);
        }
      };
    }
  }),
  HBf,
  WBf,
  _h0 = L({
    "askQuestionQueryHandler.js"() {
      "use strict";

      E(), Su(), Wgn(), og(), Lu(), Xn(), Ve(), jm(), xV(), Hl(), ju(), Ss(), m2n(), YKt(), HBf = 3e4, WBf = class {
        constructor(t) {
          this.context = t, this.isDisposed = !1, this.disposedPromise = new Promise(e => {
            this.resolveDisposed = e;
          }), this.waiters = new Map();
        }
        armAnswerDeliveryWatchdog(t, e, n) {
          this.deliveryWatchdogs ??= new ua(), this.deliveryWatchdogs.set(n, $l(() => {
            this.deliveryWatchdogs?.deleteAndDispose(n), this.redeliverUndeliveredAnswer(t, e, n);
          }, this.context.answerDeliveryWatchdogMs ?? HBf));
        }
        async redeliverUndeliveredAnswer(t, e, n) {
          if (this.isDisposed || this.context.conversationActionManager.signal.aborted) return;
          const i = t.getBubbleData(e);
          if (i?.tool !== St.ASK_QUESTION || i.additionalData?.completionDelivered === !0 || zEt(i) !== "submitted" || !VEt(t, e, n)) return;
          const r = i.params,
            s = i.result;
          if (!(!r || !s || !qbe(s))) try {
            const o = this.context.instantiationService.invokeFunction(l => l.get(L0)),
              {
                resume: a
              } = KKt({
                handle: this.context.composerDataHandle,
                composerChatService: o
              });
            this.getStructuredLogService()?.warn("composer", "AskQuestionQueryHandler: no completion echo for answered ask_question; redelivering", {
              toolCallId: n
            }), await a(Nvl(n, r, s));
          } catch (o) {
            this.getStructuredLogService()?.error("composer", "AskQuestionQueryHandler: no-echo answer redelivery failed", o instanceof Error ? o : void 0, {
              toolCallId: n
            });
          }
        }
        getToolFormer() {
          const e = this.context.composerDataHandle.data.capabilities.find(n => n.type === lo.TOOL_FORMER);
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        getComposerDataService() {
          return this.context.instantiationService.invokeFunction(t => t.get(no));
        }
        getAnalyticsService() {
          return this.context.instantiationService.invokeFunction(t => t.get(Zr));
        }
        getStructuredLogService() {
          try {
            return this.context.instantiationService.invokeFunction(t => t.get(qh));
          } catch {
            return;
          }
        }
        async handleAskQuestionRequest(t) {
          if (this.isDisposed) return this.createDisposedResponse();
          const e = this.getToolFormer(),
            n = this.context.composerDataHandle.data.composerId,
            i = t.args,
            r = t.toolCallId,
            s = Ivl(new BAe({
              title: i?.title ?? "",
              questions: (i?.questions ?? []).map(a => ({
                id: a.id,
                prompt: a.prompt,
                allowMultiple: a.allowMultiple ?? !1,
                options: a.options.map(l => ({
                  id: l.id,
                  label: l.label
                }))
              })),
              runAsync: i?.runAsync ?? !1
            }));
          return (await Si0({
            capability: e,
            toolCallId: r,
            stopWaiting: this.disposedPromise,
            read: () => this.isDisposed ? this.createDisposedResponse() : this.handleAskQuestionRequestWithDecisionLock(e, n, r, s)
          })) ?? this.createDisposedResponse();
        }
        createDisposedResponse() {
          return new Gtt({
            result: wRi("Agent run ended before questionnaire decision registration")
          });
        }
        handleAskQuestionRequestWithDecisionLock(t, e, n, i) {
          const r = t.getOrCreateBubbleId({
              toolCallId: n,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: St.ASK_QUESTION,
              name: "ask_question",
              params: {
                case: "askQuestionParams",
                value: i
              }
            }),
            s = t.getBubbleData(r),
            o = zEt(s);
          if (o !== "submitted" && o !== "cancelled" ? t.setBubbleData(r, {
            params: i,
            status: "loading",
            additionalData: {
              status: "pending"
            }
          }) : t.setBubbleData(r, {
            params: i,
            status: "loading"
          }), this.context.trackTrajectoryStopped?.({
            composerId: e,
            invocationID: this.context.generationUUID,
            toolCallId: n,
            stop_category: "needs_user_approval",
            stop_source: "other",
            reason_code: "questionnaire.needs_input"
          }), o === "submitted") {
            const a = s?.result;
            if (a && qbe(a)) return this.settleSupersededAskQuestionRequest(n), this.convertToAgentResult(a);
          }
          if (o === "cancelled") {
            this.settleSupersededAskQuestionRequest(n);
            const a = wRi("User cancelled questionnaire");
            return new Gtt({
              result: a
            });
          }
          return this.settleSupersededAskQuestionRequest(n), t.setBubbleData(r, {
            params: i,
            status: "completed",
            additionalData: {
              status: "pending"
            },
            userDecision: void 0
          }), this.setGeneratingState(e, !1), new Promise(a => {
            let l = !1;
            const c = d => {
                l || (l = !0, this.waiters.delete(n), this.trackAnalytics(e, i, !1, !1), this.setGeneratingState(e, !0), a(new Gtt({
                  result: new kve({
                    result: {
                      case: "rejected",
                      value: new Csi({
                        reason: d
                      })
                    }
                  })
                })));
              },
              u = () => {
                const d = t.addPendingDecision(r, St.ASK_QUESTION, n, h => {
                  if (l) return;
                  if (!h) {
                    c("User cancelled questionnaire"), t.setBubbleData(r, {
                      additionalData: {
                        status: "cancelled"
                      }
                    });
                    return;
                  }
                  const p = wi0({
                    params: i,
                    bubble: t.getBubbleData(r)
                  });
                  if (!p) {
                    if (t.setBubbleData(r, {
                      userDecision: void 0,
                      status: "completed",
                      additionalData: {
                        status: "pending"
                      }
                    }), t.getBubbleData(r)?.userDecision !== void 0) return;
                    this.waiters.get(n)?.disposeDecision(), queueMicrotask(() => {
                      l || this.isDisposed || (this.waiters.delete(n), u());
                    });
                    return;
                  }
                  t.setBubbleData(r, {
                    status: "completed",
                    result: p,
                    additionalData: {
                      status: "submitted"
                    }
                  });
                  const f = i.questions?.every(g => (p.answers?.find(b => b.questionId === g.id)?.selectedOptionIds?.length ?? 0) > 0) ?? !1;
                  l = !0, this.waiters.delete(n), this.trackAnalytics(e, i, !0, f), this.setGeneratingState(e, !0), this.armAnswerDeliveryWatchdog(t, r, n), a(this.convertToAgentResult(p));
                }, !0);
                l ? d() : this.waiters.set(n, {
                  rejectSuperseded: c,
                  disposeDecision: d
                });
              };
            u();
          });
        }
        settleSupersededAskQuestionRequest(t) {
          const e = this.waiters.get(t);
          e?.rejectSuperseded("Superseded by a resumed ask_question request"), e?.disposeDecision(), this.waiters.delete(t);
        }
        convertToAgentResult(t) {
          return !t || t.answers.length === 0 ? new Gtt({
            result: new kve({
              result: {
                case: "success",
                value: new wsi({
                  answers: []
                })
              }
            })
          }) : new Gtt({
            result: new kve({
              result: {
                case: "success",
                value: new wsi({
                  answers: t.answers.map(e => new _jo({
                    questionId: e.questionId,
                    selectedOptionIds: e.selectedOptionIds,
                    freeformText: e.freeformText
                  }))
                })
              }
            })
          });
        }
        trackAnalytics(t, e, n, i) {
          try {
            const s = this.getComposerDataService().getComposerData(this.context.composerDataHandle);
            this.getAnalyticsService().trackEvent("ask_question_invoked", {
              number_of_questions: e?.questions?.length ?? 0,
              submitted: n,
              all_questions_answered: i,
              model: s?.modelConfig?.modelName
            });
          } catch {}
        }
        getLastAiBubbleId(t) {
          const n = this.getComposerDataService().getComposerData(this.context.composerDataHandle);
          if (n) return [...(n.fullConversationHeadersOnly ?? [])].reverse().find(i => i.type === qr.AI)?.bubbleId;
        }
        setGeneratingState(t, e) {
          const n = this.getLastAiBubbleId(t);
          if (!n) return;
          const i = this.getComposerDataService(),
            s = i.getComposerData(this.context.composerDataHandle)?.generatingBubbleIds ?? [],
            o = s.includes(n);
          e && !o ? i.updateComposerData(this.context.composerDataHandle, {
            generatingBubbleIds: [...s, n]
          }) : !e && o && i.updateComposerData(this.context.composerDataHandle, {
            generatingBubbleIds: s.filter(a => a !== n)
          }), i.updateComposerDataSetStore(this.context.composerDataHandle, a => a("status", e ? "generating" : "completed"));
        }
        dispose() {
          if (this.isDisposed) return;
          this.isDisposed = !0, this.resolveDisposed(), this.deliveryWatchdogs?.dispose();
          const t = [...this.waiters.values()];
          this.waiters.clear();
          for (const e of t) e.rejectSuperseded("Agent run ended before questionnaire completion"), e.disposeDecision();
        }
      };
    }
  }),
  Y2i = L({
    "index.js"() {
      "use strict";

      E(), vh0(), _h0(), YKt(), m2n();
    }
  });