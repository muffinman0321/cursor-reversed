class lke extends Nt {
        constructor(e, t, r, n, o, s = void 0) {
          super(), this.blobStore = e, this.serdes = t, this.privacyMode = r, this.turnStructure = n, this.rootPromptBuilder = o, this.blobId = s, this.dirty = !1, this.mutations = 0, this.userMessage = new Lt(t.userMessage, e, n.userMessage), this.steps = n.steps.map(r => new Lt(t.conversationStep, e, r)), this.sendMessageStepIndices = n.sendMessageStepIndices.filter(e => e < this.steps.length), this.appSecretsRequestStepIndices = n.appSecretsRequestStepIndices.filter(e => e < this.steps.length), this.subagentDispatchSteps = n.subagentDispatchSteps.filter(e => e.stepIndex < this.steps.length);
        }
        getInnerStructure() {
          return this.turnStructure;
        }
        hasSendMessageCall() {
          return this.sendMessageStepIndices.length > 0;
        }
        getPendingLongReasoningReminder() {
          const e = this.turnStructure.longReasoningReminder;
          return void 0 === e ? void 0 : {
            remainingDelayCalls: e.remainingDelayCalls
          };
        }
        setPendingLongReasoningReminder(e) {
          this.turnStructure.longReasoningReminder = void 0 === e ? void 0 : new X.Yxp({
            remainingDelayCalls: e.remainingDelayCalls
          }), this.markDirty();
        }
        hasLoggedLongReasoningReminderExposure() {
          return this.turnStructure.longReasoningReminderExposureLogged;
        }
        markLongReasoningReminderExposureLogged() {
          this.turnStructure.longReasoningReminderExposureLogged || (this.turnStructure.longReasoningReminderExposureLogged = !0, this.markDirty());
        }
        setUserMessage(e) {
          this.userMessage.set(e), this.markDirty();
        }
        completeOpenMessageStep(e) {
          const t = this.openMessageStep;
          if (void 0 === t) return;
          const r = t.step.message;
          switch (r.case) {
            case "assistantMessage":
            case "thinkingMessage":
              void 0 === r.value.completedAtMs && (r.value.completedAtMs = e, t.reference.set(t.step), this.markDirty());
              break;
            case "toolCall":
            case void 0:
              break;
            default:
              throw new TypeError(`Unhandled conversation step: ${r}`);
          }
          this.openMessageStep = void 0;
        }
        trackOpenMessageStep(e, t) {
          const r = t.message;
          "assistantMessage" !== r.case && "thinkingMessage" !== r.case || void 0 !== r.value.completedAtMs ? this.openMessageStep = void 0 : this.openMessageStep = {
            reference: e,
            step: t
          };
        }
        pushMessageStep(e) {
          const t = Bj(e, this.privacyMode),
            r = new Ft(this.serdes.conversationStep, this.blobStore, t);
          this.steps.push(r), this.trackOpenMessageStep(r, t);
        }
        serialize() {
          return JSe.serialize(new X.cmU({
            turn: {
              case: "agentConversationTurn",
              value: this.turnStructure
            }
          }));
        }
        appendPromptMessages(e) {
          this.rootPromptBuilder.appendMessages(e);
        }
        createToolCallStep(e, t) {
          const r = void 0 !== t ? {
            ...e,
            toolCallId: t
          } : e;
          return {
            _privacyMode: this.privacyMode,
            message: {
              case: "toolCall",
              value: r
            }
          };
        }
        noteSubagentDispatchStep(e, t) {
          if ("toolCall" !== e.message.case) return;
          const r = function (e, t) {
              const r = e.toolCallId;
              if (void 0 === r || 0 === r.length) return;
              const n = e.tool;
              switch (n.case) {
                case "taskToolCall":
                  {
                    const e = n.value.result?.result;
                    return new X.My2({
                      stepIndex: t,
                      toolCallId: r,
                      tool: X.sYv.TASK,
                      backgrounded: "success" === e?.case && !0 === e.value.isBackground
                    });
                  }
                case "createAgentToolCall":
                  return new X.My2({
                    stepIndex: t,
                    toolCallId: r,
                    tool: X.sYv.CREATE_AGENT,
                    backgrounded: "success" === n.value.result?.result.case
                  });
                case "sendToAgentToolCall":
                  return new X.My2({
                    stepIndex: t,
                    toolCallId: r,
                    tool: X.sYv.SEND_TO_AGENT,
                    backgrounded: "success" === n.value.result?.result.case
                  });
                default:
                  return;
              }
            }(e.message.value, t),
            n = this.subagentDispatchSteps.findIndex(e => e.stepIndex === t);
          void 0 !== r ? -1 === n ? this.subagentDispatchSteps.push(r) : this.subagentDispatchSteps[n] = r : -1 !== n && this.subagentDispatchSteps.splice(n, 1);
        }
        appendToolCallStep(e) {
          const t = this.steps.length;
          (function (e) {
            return "toolCall" === e.message.case && "sendMessageToolCall" === e.message.value.tool.case;
          })(e) && this.sendMessageStepIndices.push(t), function (e) {
            if ("toolCall" !== e.message.case || "mcpToolCall" !== e.message.value.tool.case) return !1;
            const t = e.message.value.tool.value.args;
            return t?.providerIdentifier === iK && t.toolName === aK;
          }(e) && this.appSecretsRequestStepIndices.push(t), this.noteSubagentDispatchStep(e, t), this.steps.push(new Ft(this.serdes.conversationStep, this.blobStore, e)), this.markDirty();
        }
        recordToolCall(e, t) {
          this.completeOpenMessageStep(e.startedAtMs ?? BigInt(Date.now()));
          const r = this.createToolCallStep(e, t);
          this.appendToolCallStep(r);
        }
        async upsertToolCall(e, t, r) {
          this.completeOpenMessageStep(t.startedAtMs ?? BigInt(Date.now()));
          const n = this.createToolCallStep(t, r);
          for (let t = this.steps.length - 1; t >= 0; t--) {
            const o = await this.steps[t].get(e);
            if ("toolCall" === o.message.case && o.message.value.toolCallId === r) return this.steps[t].set(n), this.noteSubagentDispatchStep(n, t), void this.markDirty();
          }
          this.appendToolCallStep(n);
        }
        async settleAsyncAskQuestionSteps(e, t, r) {
          let n = 0;
          for (let o = this.steps.length - 1; o >= 0 && t.size > 0 && !(r.stepReads <= 0); o--) {
            r.stepReads -= 1;
            const s = this.steps[o],
              i = await s.get(e);
            if ("toolCall" !== i.message.case) continue;
            const a = i.message.value,
              l = a.toolCallId ?? "",
              c = t.get(l);
            void 0 !== c && (t.delete(l), "askQuestionToolCall" === a.tool.case && "async" === a.tool.value.result?.result.case && (s.set({
              ...i,
              message: {
                case: "toolCall",
                value: {
                  ...a,
                  tool: {
                    case: "askQuestionToolCall",
                    value: {
                      ...a.tool.value,
                      result: c
                    }
                  }
                }
              }
            }), this.markDirty(), n += 1));
          }
          return n;
        }
        async recordThinking(e, t, r, n, o) {
          if (this.steps.length > 0) {
            const s = this.steps.at(-1),
              i = await s.get(e);
            if ("thinkingMessage" !== i.message.case || void 0 !== i.message.value.completedAtMs || (i.message.value.durationMs ?? 0) > 0) {
              if (0 === t.length) return;
              const e = new X.kJk({
                message: {
                  case: "thinkingMessage",
                  value: new X.qon({
                    text: t,
                    durationMs: r,
                    startedAtMs: n ?? BigInt(Date.now()),
                    completedAtMs: o
                  })
                }
              });
              this.pushMessageStep(e);
            } else {
              const e = {
                _privacyMode: this.privacyMode,
                message: {
                  case: "thinkingMessage",
                  value: {
                    _privacyMode: this.privacyMode,
                    text: i.message.value.text.safeTransform(e => e + t),
                    durationMs: r ?? 0,
                    startedAtMs: i.message.value.startedAtMs ?? n ?? BigInt(Date.now()),
                    completedAtMs: o
                  }
                }
              };
              s.set(e), this.trackOpenMessageStep(s, e);
            }
          } else {
            if (0 === t.length) return;
            const e = new X.kJk({
              message: {
                case: "thinkingMessage",
                value: new X.qon({
                  text: t,
                  durationMs: r,
                  startedAtMs: n ?? BigInt(Date.now()),
                  completedAtMs: o
                })
              }
            });
            this.pushMessageStep(e);
          }
          this.markDirty();
        }
        async recordText(e, t, r, n) {
          if (this.steps.length > 0) {
            const o = this.steps.at(-1),
              s = await o.get(e);
            if ("assistantMessage" === s.message.case && void 0 === s.message.value.completedAtMs) {
              const e = {
                _privacyMode: this.privacyMode,
                message: {
                  case: "assistantMessage",
                  value: {
                    _privacyMode: this.privacyMode,
                    text: s.message.value.text.safeTransform(e => e + t),
                    startedAtMs: s.message.value.startedAtMs ?? r ?? BigInt(Date.now()),
                    completedAtMs: n
                  }
                }
              };
              o.set(e), this.trackOpenMessageStep(o, e);
            } else {
              if (0 === t.length) return;
              const e = new X.kJk({
                message: {
                  case: "assistantMessage",
                  value: new X.Gd6({
                    text: t,
                    startedAtMs: r ?? BigInt(Date.now()),
                    completedAtMs: n
                  })
                }
              });
              this.pushMessageStep(e);
            }
          } else {
            if (0 === t.length) return;
            const e = new X.kJk({
              message: {
                case: "assistantMessage",
                value: new X.Gd6({
                  text: t,
                  startedAtMs: r ?? BigInt(Date.now()),
                  completedAtMs: n
                })
              }
            });
            this.pushMessageStep(e);
          }
          this.markDirty();
        }
        markDirty() {
          this.dirty = !0, this.mutations += 1;
        }
        async writeToBlobStore(e) {
          if (!this.dirty && void 0 !== this.blobId) return this.blobId;
          const t = this.mutations,
            r = [...this.steps],
            n = [...this.sendMessageStepIndices],
            o = [...this.appSecretsRequestStepIndices],
            s = [...this.subagentDispatchSteps],
            i = await this.userMessage.writeToBlobStore(e),
            a = await Promise.all(r.map(t => t.writeToBlobStore(e))),
            l = new X.rq$({
              userMessage: new Uint8Array(i),
              steps: a,
              sendMessageStepIndices: n,
              appSecretsRequestStepIndices: o,
              subagentDispatchSteps: s,
              ...(this.turnStructure.requestId && {
                requestId: this.turnStructure.requestId
              }),
              ...(void 0 !== this.turnStructure.encryptedModel && this.turnStructure.encryptedModel.length > 0 ? {
                encryptedModel: this.turnStructure.encryptedModel
              } : {}),
              ...(void 0 !== this.turnStructure.dynamicToolCount ? {
                dynamicToolCount: this.turnStructure.dynamicToolCount,
                dynamicToolNames: [...this.turnStructure.dynamicToolNames]
              } : {}),
              ...(void 0 !== this.turnStructure.routedModelDisplayName && this.turnStructure.routedModelDisplayName.length > 0 ? {
                routedModelDisplayName: this.turnStructure.routedModelDisplayName
              } : {}),
              ...(void 0 !== this.turnStructure.userMessageId && this.turnStructure.userMessageId.trim().length > 0 ? {
                userMessageId: this.turnStructure.userMessageId.trim()
              } : {}),
              ...(void 0 === this.turnStructure.longReasoningReminder ? {} : {
                longReasoningReminder: new X.Yxp({
                  remainingDelayCalls: this.turnStructure.longReasoningReminder.remainingDelayCalls
                })
              }),
              longReasoningReminderExposureLogged: this.turnStructure.longReasoningReminderExposureLogged
            }),
            c = JSe.serialize(new X.cmU({
              turn: {
                case: "agentConversationTurn",
                value: l
              }
            })),
            u = await ut(c);
          return void 0 !== this.blobId && vK(this.blobId, u) ? (this.mutations === t && (this.dirty = !1), this.blobId) : (Pt(this.blobStore)?.({
            blobId: u,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.ConversationTurnStructure"
            }
          }), await this.blobStore.setBlob(e, u, c), this.mutations === t && (this.turnStructure = l, this.blobId = u, this.dirty = !1), u);
        }
      }
      function cke(e) {
        const t = void 0 !== e.startedAtMs && e.startedAtMs > BigInt(0) ? e.startedAtMs : void 0 !== e.completedAtMs && e.completedAtMs > BigInt(0) ? e.completedAtMs : BigInt(Date.now());
        return e.startedAtMs = t, e.completedAtMs = t, t;
      }