Cor,
  lGh,
  c5_ = W({
    "taskToolCallHandler.js"() {
      "use strict";

      I(), ti(), Nu(), qm(), uu(), aye(), Vn(), rl(), rnt(), HZ(), Vw(), eLo(), wor(), C4n(), Cor = class extends Error {
        constructor(e) {
          super(e), this.name = "SubagentBlockedByHookError";
        }
      }, lGh = class {
        constructor(e) {
          this.context = e, this.taskComposerHandles = new Map(), this.subagentMetadata = new Map(), this.deniedToolCallIds = new Set(), this.clientSideSubagentIds = new Set(), this.isDisposed = !1;
        }
        dispose() {
          if (!this.isDisposed) {
            this.isDisposed = !0;
            for (const [e, t] of this.taskComposerHandles) this.disposeNestedTask(e, t);
            this.taskComposerHandles.clear(), this.subagentMetadata.clear(), this.deniedToolCallIds.clear(), this.clientSideSubagentIds.clear();
          }
        }
        disposeNestedTask(e, t) {
          this.taskComposerHandles.delete(e), OO_(t);
        }
        findClientSideSubagentComposerId(e) {
          const t = this.context.instantiationService.invokeFunction(i => i.get(Qs)),
            n = t.getLoadedComposers();
          for (const i of n) {
            const r = t.getHandleIfLoaded(i);
            if (r && t.getComposerData(r)?.subagentInfo?.toolCallId === e) return i;
          }
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        getSubagentTerminationReason(e) {
          return e ? this.context.instantiationService.invokeFunction(n => n.get(Zit)).getLastTerminationReason(e) : void 0;
        }
        getTaskCompletionStatus(e, t) {
          return t?.terminationReason === "aborted" || t?.status === "cancelled" ? "aborted" : e.tool.value.result?.result?.case === "success" ? "completed" : "error";
        }
        getErrorTerminationReason(e) {
          const t = e?.subagentComposerId;
          return this.getSubagentTerminationReason(t) === "aborted" || e?.terminationReason === "aborted" ? "aborted" : "error";
        }
        getTaskSubagentComposerId(e, t) {
          const n = e.tool.value,
            i = n.cloudAgentBcId?.trim();
          if (i) return i;
          const r = n.result?.result?.case === "success" ? n.result.result.value.agentId?.trim() : void 0;
          return r || t || n.args?.agentId?.trim() || void 0;
        }
        getTaskBubbleAdditionalData(e) {
          const {
              toolCall: t,
              status: n,
              terminationReason: i,
              existingAdditionalData: r
            } = e,
            s = this.getTaskSubagentComposerId(t, r?.subagentComposerId);
          return this.existingIfShallowEqual(r, {
            ...r,
            status: n,
            ...(i ? {
              terminationReason: i
            } : {}),
            ...(s ? {
              subagentComposerId: s
            } : {})
          });
        }
        getBackgroundTaskBubbleAdditionalData(e) {
          const t = this.getTaskSubagentComposerId(e.toolCall, e.existingAdditionalData?.subagentComposerId);
          return this.existingIfShallowEqual(e.existingAdditionalData, {
            ...e.existingAdditionalData,
            status: "running",
            backgrounded: !0,
            terminationReason: void 0,
            ...(t ? {
              subagentComposerId: t
            } : {})
          });
        }
        existingIfShallowEqual(e, t) {
          if (e === void 0) return t;
          const n = e,
            i = t,
            r = Object.keys(n),
            s = Object.keys(i);
          if (r.length !== s.length) return t;
          for (const o of s) if (!Object.is(n[o], i[o])) return t;
          return e;
        }
        ensurePlaceholderTaskBubble(e, t) {
          const n = this.getToolFormer();
          n.getBubbleIdByToolCallId(e) || bh(() => {
            const i = n.getOrCreateBubbleId({
              toolCallId: e,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: ct.TASK_V2,
              name: "task_v2",
              params: {
                case: "taskV2Params",
                value: new XUe({
                  description: "",
                  prompt: "",
                  subagentType: "",
                  name: "general-purpose"
                })
              },
              toolCall: t
            });
            n.setBubbleData(i, {
              status: "loading",
              additionalData: {
                status: "loading"
              }
            });
          });
        }
        async handlePartialToolCall(e, t) {
          if (!this.isDisposed) {
            if (!e.tool.value.args) {
              this.ensurePlaceholderTaskBubble(t, e);
              return;
            }
            this.subagentMetadata.has(t) || this.deniedToolCallIds.has(t) || (await this.handleToolCallStarted(e, t));
          }
        }
        async handleToolCallDelta(e, t, n) {
          if (this.isDisposed) return;
          const i = this.context.composerDataHandle.data;
          if (i.createdFromBackgroundAgent !== void 0 && (i.subagentInfo?.toolCallId === n || i.subagentInfo?.toolCallIdHistory?.includes(n) === !0) || this.deniedToolCallIds.has(n) || this.clientSideSubagentIds.has(n)) return;
          if (this.findClientSideSubagentComposerId(n)) {
            this.clientSideSubagentIds.add(n);
            return;
          }
          let s = this.taskComposerHandles.get(n);
          if (!s) {
            const a = this.getToolFormer(),
              c = this.context.instantiationService.invokeFunction(p => p.get(Qs));
            let l = a.getBubbleIdByToolCallId(n);
            if (!l) {
              const p = a.getBubbleDataByToolCallId(n);
              let g;
              p?.params ? g = p.params : g = new XUe({
                description: "",
                prompt: "",
                subagentType: "",
                name: "general-purpose"
              }), l = a.getOrCreateBubbleId({
                toolCallId: n,
                toolIndex: 0,
                modelCallId: "",
                toolCallType: ct.TASK_V2,
                name: "task_v2",
                params: {
                  case: "taskV2Params",
                  value: g
                }
              });
            }
            s = FO_({
              instantiationService: this.context.instantiationService,
              composerDataService: c,
              parentHandle: this.context.composerDataHandle,
              bubbleId: l,
              toolCallId: n,
              conversationActionManager: this.context.conversationActionManager,
              toolFormer: a
            });
            const u = a.getBubbleData(l),
              h = u?.params?.description;
            if (h) {
              s.handle.data.name = h;
              const p = u?.additionalData;
              p && "composerData" in p && p.composerData && a.setBubbleData(l, {
                additionalData: {
                  ...p,
                  composerData: {
                    ...p.composerData,
                    name: h
                  }
                }
              });
            }
            this.taskComposerHandles.set(n, s);
          }
          const o = t.interactionUpdate;
          o && (await s.adapter.sendUpdate(e, o));
        }
        async handleToolCallStarted(e, t, n = !1) {
          if (this.isDisposed) return;
          const i = e.tool.value,
            r = this.getToolFormer(),
            s = i.args,
            o = s?.description || "",
            a = s?.prompt || "",
            c = s?.subagentType,
            l = c?.type.case ?? "unspecified",
            u = s?.model;
          let h;
          c?.type.case === "custom" ? h = c.type.value.name : c?.type.case === "unspecified" || !c ? h = "general-purpose" : h = c.type.case ?? "unknown";
          const p = new XUe({
            description: o,
            prompt: a,
            subagentType: l,
            model: u,
            name: h,
            mode: s?.mode
          });
          let g = r.getBubbleIdByToolCallId(t);
          if (!g) g = bh(() => {
            const v = r.getOrCreateBubbleId({
              toolCallId: t,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: ct.TASK_V2,
              name: "task_v2",
              params: {
                case: "taskV2Params",
                value: p
              },
              toolCall: e
            });
            return r.setBubbleData(v, {
              status: "loading",
              additionalData: this.getTaskBubbleAdditionalData({
                toolCall: e,
                status: "loading"
              })
            }), v;
          });else {
            const v = r.getBubbleData(g)?.additionalData;
            r.setBubbleData(g, {
              status: "loading",
              params: p,
              toolCall: e,
              additionalData: this.getTaskBubbleAdditionalData({
                toolCall: e,
                status: "loading",
                existingAdditionalData: v
              })
            });
          }
          const f = this.subagentMetadata.has(t);
          if (f || this.subagentMetadata.set(t, {
            startTime: Date.now(),
            subagentType: h,
            taskDescription: o,
            taskPrompt: a,
            model: u
          }), !n && !f) try {
            const v = this.context.instantiationService.invokeFunction(b => b.get(U8));
            if (v.hasHookForStep(Au.subagentStart) && !this.hookRan(Au.subagentStart, t)) {
              const b = this.context.composerDataHandle.data,
                y = b.composerId,
                w = this.context.instantiationService.invokeFunction(M => M.get(Jy)),
                E = w.getHookModelString(b.modelConfig),
                x = u ? {} : w.getHookModelFields(b.modelConfig),
                A = await v.executeHookForStep(Au.subagentStart, {
                  conversation_id: y,
                  generation_id: y,
                  model: u || E || "unknown",
                  ...x,
                  subagent_id: t,
                  subagent_type: h,
                  task: a,
                  parent_conversation_id: y,
                  tool_call_id: t,
                  subagent_model: u,
                  is_parallel_worker: !1,
                  git_branch: b.gitWorktree?.branchName
                });
              if (A?.permission === "deny") {
                const M = A.user_message ? `Subagent creation blocked by hook: ${A.user_message}` : "Subagent creation blocked by hook";
                throw console.warn("[TaskToolCallHandler] subagentStart hook denied subagent creation:", M), new Cor(M);
              }
              if (A?.permission === "ask") {
                const M = "The 'ask' permission for subagentStart hooks is not yet implemented. Use 'allow' or 'deny' instead.";
                throw console.warn('[TaskToolCallHandler] subagentStart hook returned unsupported permission "ask"'), new Cor(M);
              }
              this.recordHookRan(Au.subagentStart, t);
            }
          } catch (v) {
            if (v instanceof Cor) throw this.deniedToolCallIds.add(t), this.subagentMetadata.delete(t), g && r.setBubbleData(g, {
              status: "error",
              additionalData: {
                status: "error"
              }
            }), v;
            console.error("[TaskToolCallHandler] Error executing subagentStart hook:", v);
          }
        }
        async handleToolCallCompleted(e, t) {
          if (this.isDisposed) return;
          const n = e.tool.value,
            i = this.getToolFormer();
          let r = i.getBubbleIdByToolCallId(t);
          const s = this.findClientSideSubagentComposerId(t);
          if (s) {
            if (r || (await this.handleToolCallStarted(e, t, !0), r = i.getBubbleIdByToolCallId(t)), r) {
              const E = this.context.instantiationService.invokeFunction(q => q.get(Qs)),
                x = E.getHandleIfLoaded(s),
                A = x ? E.getComposerData(x) : void 0,
                M = n.result?.result?.case === "success",
                D = n.result?.result?.case === "error",
                L = n.result?.result;
              if (L?.case === "success" && L.value.isBackground === !0) {
                const z = L.value.agentId,
                  Y = new ZUe({
                    agentId: z || s,
                    isBackground: !0
                  });
                i.setBubbleData(r, {
                  status: "loading",
                  additionalData: {
                    status: "running",
                    backgrounded: !0,
                    terminationReason: void 0,
                    composerData: A,
                    subagentComposerId: s
                  }
                }), i.handleToolResult(new PR({
                  tool: ct.TASK_V2,
                  toolCallId: t,
                  result: {
                    case: "taskV2Result",
                    value: Y
                  }
                }), t, !1), this.subagentMetadata.delete(t), this.clientSideSubagentIds.delete(t);
                return;
              }
              const O = this.getSubagentTerminationReason(s),
                H = M ? "completed" : D ? O === "aborted" ? "aborted" : "error" : O ?? "error",
                B = H === "completed" ? "completed" : H === "aborted" ? "cancelled" : "error",
                G = H === "completed" ? "success" : H === "aborted" ? "cancelled" : "error";
              if (i.setBubbleData(r, {
                status: B,
                additionalData: {
                  status: G,
                  terminationReason: H,
                  composerData: A,
                  subagentComposerId: s
                }
              }), M) {
                const z = n.result.result.value.agentId,
                  Y = new ZUe({
                    agentId: z || s
                  });
                i.handleToolResult(new PR({
                  tool: ct.TASK_V2,
                  toolCallId: t,
                  result: {
                    case: "taskV2Result",
                    value: Y
                  }
                }), t, !0);
              }
              const j = this.subagentMetadata.get(t);
              if (j) {
                const q = H;
                await this.executeSubagentStopHook(t, j, q, {
                  childConversationId: s
                }), this.subagentMetadata.delete(t);
              }
              this.clientSideSubagentIds.delete(t);
            }
            return;
          }
          const o = this.taskComposerHandles.get(t),
            a = o?.handle.composerId;
          let c;
          o && (c = o.handle.data);
          let l;
          if (!r && c) {
            const E = c.fullConversationHeadersOnly?.[0];
            if (E) {
              const x = c.conversationMap?.[E.bubbleId];
              x?.createdAt && (l = new Date(x.createdAt).getTime());
            }
          }
          if (!r) {
            if (await this.handleToolCallStarted(e, t, !0), r = i.getBubbleIdByToolCallId(t), !r) throw new Error(`Bubble not found for tool call id ${t}`);
            if (l !== void 0) {
              const E = this.subagentMetadata.get(t);
              E && (E.startTime = l);
            }
          }
          const u = this.context.instantiationService.invokeFunction(E => E.get(Qs)),
            h = this.context.instantiationService.invokeFunction(E => E.get(c7e)),
            p = u.getComposerBubble(this.context.composerDataHandle, r);
          if (!p) throw new Error(`Bubble data not found for bubble id ${r}`);
          await h.storeMessage(this.context.composerDataHandle.data.composerId, p);
          const f = i.getBubbleData(r)?.additionalData,
            v = this.getTaskCompletionStatus(e, f);
          o && this.disposeNestedTask(t, o);
          let b = v,
            y,
            w;
          if (b !== "aborted" && n.result?.result?.case === "success") {
            const E = n.result.result.value,
              x = E.agentId,
              A = new ZUe({
                agentId: x,
                isBackground: E.isBackground
              });
            if (E.isBackground === !0) {
              i.setBubbleData(r, {
                status: "loading",
                additionalData: this.getBackgroundTaskBubbleAdditionalData({
                  toolCall: e,
                  existingAdditionalData: f
                })
              }), i.handleToolResult(new PR({
                tool: ct.TASK_V2,
                toolCallId: t,
                result: {
                  case: "taskV2Result",
                  value: A
                }
              }), t, !1), this.subagentMetadata.delete(t);
              return;
            }
            i.setBubbleData(r, {
              status: "completed",
              additionalData: this.getTaskBubbleAdditionalData({
                toolCall: e,
                status: "success",
                terminationReason: "completed",
                existingAdditionalData: f
              })
            }), i.handleToolResult(new PR({
              tool: ct.TASK_V2,
              toolCallId: t,
              result: {
                case: "taskV2Result",
                value: A
              }
            }), t, !0), b = "completed";
          } else if (b !== "aborted" && n.result?.result?.case === "error") {
            const E = n.result.result.value;
            this.getErrorTerminationReason(f) === "aborted" ? (i.setBubbleData(r, {
              status: "cancelled",
              additionalData: this.getTaskBubbleAdditionalData({
                toolCall: e,
                status: "cancelled",
                terminationReason: "aborted",
                existingAdditionalData: f
              })
            }), b = "aborted") : (i.setBubbleData(r, {
              status: "error",
              additionalData: this.getTaskBubbleAdditionalData({
                toolCall: e,
                status: "error",
                terminationReason: "error",
                existingAdditionalData: f
              })
            }), i.handleToolResult(new PR({
              tool: ct.TASK_V2,
              toolCallId: t,
              error: {
                clientVisibleErrorMessage: "Task failed",
                modelVisibleErrorMessage: `Task failed: ${E.error}`,
                actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: E.error
              }
            }), t, !0), b = "error", y = E.error);
          }
          try {
            const E = this.context.instantiationService.invokeFunction(x => x.get(U8));
            if (this.deniedToolCallIds.has(t)) console.log(`[TaskToolCallHandler] Skipping subagentStop hook for denied tool call ${t}`);else if (E.hasHookForStep(Au.subagentStop) && !this.hookRan(Au.subagentStop, t)) {
              const x = this.subagentMetadata.get(t),
                A = this.context.composerDataHandle.data,
                M = A.composerId,
                D = x ? Date.now() - x.startTime : 0,
                L = this.context.instantiationService.invokeFunction(j => j.get(Jy)),
                O = L.getHookModelString(A.modelConfig),
                F = x?.model ? {} : L.getHookModelFields(A.modelConfig);
              let H = 0,
                B = 0;
              const G = [];
              if (c) {
                H = c.fullConversationHeadersOnly?.length ?? 0, B = Object.keys(c.codeBlockData?.codeblockMap ?? {}).length;
                const j = [...(c.fullConversationHeadersOnly ?? [])].reverse().find(q => q.type === kr.AI);
                if (j) {
                  const q = c.conversationMap?.[j.bubbleId];
                  q?.text && (w = q.text);
                }
              }
              await E.executeHookForStep(Au.subagentStop, {
                conversation_id: M,
                generation_id: M,
                model: x?.model || O || "unknown",
                ...F,
                subagent_id: t,
                subagent_type: x?.subagentType ?? "unknown",
                status: b,
                duration_ms: D,
                summary: w,
                parent_conversation_id: M,
                ...(a ? {
                  child_conversation_id: a
                } : {}),
                message_count: H,
                tool_call_count: B,
                error_message: y,
                modified_files: G.length > 0 ? G : void 0,
                git_branch: A.gitWorktree?.branchName,
                loop_count: 0,
                task: x?.taskPrompt,
                description: x?.taskDescription
              }), this.recordHookRan(Au.subagentStop, t);
            }
          } catch (E) {
            console.error("[TaskToolCallHandler] Error executing subagentStop hook:", E);
          }
          this.subagentMetadata.delete(t), this.deniedToolCallIds.delete(t);
        }
        hookRan(e, t) {
          const n = this.context.instantiationService.invokeFunction(i => i.get(_n));
          return j5h(n, {
            parentComposerId: this.context.composerDataHandle.data.composerId,
            toolCallId: t,
            step: e
          });
        }
        recordHookRan(e, t) {
          const n = this.context.instantiationService.invokeFunction(i => i.get(_n));
          V5h(n, {
            parentComposerId: this.context.composerDataHandle.data.composerId,
            toolCallId: t,
            step: e
          });
        }
        async executeSubagentStopHook(e, t, n, i) {
          try {
            const r = this.context.instantiationService.invokeFunction(s => s.get(U8));
            if (r.hasHookForStep(Au.subagentStop) && !this.hookRan(Au.subagentStop, e)) {
              const s = this.context.composerDataHandle.data,
                o = s.composerId,
                a = Date.now() - t.startTime,
                c = this.context.instantiationService.invokeFunction(h => h.get(Jy)),
                l = c.getHookModelString(s.modelConfig),
                u = t.model ? {} : c.getHookModelFields(s.modelConfig);
              await r.executeHookForStep(Au.subagentStop, {
                conversation_id: o,
                generation_id: o,
                model: t.model || l || "unknown",
                ...u,
                subagent_id: e,
                subagent_type: t.subagentType,
                status: n,
                duration_ms: a,
                summary: i?.summary,
                parent_conversation_id: o,
                ...(i?.childConversationId ? {
                  child_conversation_id: i.childConversationId
                } : {}),
                message_count: i?.messageCount ?? 0,
                tool_call_count: i?.toolCallCount ?? 0,
                error_message: i?.errorMessage,
                modified_files: void 0,
                git_branch: s.gitWorktree?.branchName,
                loop_count: 0,
                task: t.taskPrompt,
                description: t.taskDescription
              }), this.recordHookRan(Au.subagentStop, e);
            }
          } catch (r) {
            console.error("[TaskToolCallHandler] Error executing subagentStop hook:", r);
          }
        }
      };
    }
  }),
  l5_ = W({
    "index.js"() {
      "use strict";

      I(), c5_(), C4n();
    }
  })