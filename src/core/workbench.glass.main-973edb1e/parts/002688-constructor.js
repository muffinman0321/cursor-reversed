constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
          super(t, e, n), this.workspaceContextService = i, this.languageService = r, this.composerModesService = s, this.composerUtilsService = o, this.composerChatService = a, this.contextKeyService = l, this.commandService = c, this.toolCallHumanReviewService = u, this.composerPlanService = d, this.pendingApprovalRegistry = h, this._structuredLogService = p, this.analyticsService = f, this.reactiveStorageService = g, this._composerLogService = _, this.priority = 1, this.type = lo.TOOL_FORMER, this.name = "Tool Former", this.schema = kZa, this._disposableStore = new Pt(), this.switchModeTimeouts = this._register(new ua()), this.mcpAuthTimeouts = this._register(new ua()), this.toolCategories = new Map([["file_modification", new Set([St.EDIT_FILE, St.EDIT_FILE_V2])]]), this._toolCallIdToBubbleId = new Map(), this.newToolCallBubbleIdSources = [], [this.pendingDecisions, this.setPendingDecisions] = jFe({
            userInteractionBubbleIds: [],
            pendingDecisions: {}
          }), [this.shouldShowCancelAndResume, this.setShouldShowCancelAndResume] = jFe(!1), [this.isCurrentlyRunningTerminalInForeground, this.setIsCurrentlyRunningTerminalInForeground] = jFe(!1), this._isBlockingUserDecision = Mx(b => {
            this._disposableStore.add({
              dispose: b
            });
            const y = vt(() => {
              const S = this.pendingDecisions(),
                k = S.userInteractionBubbleIds;
              return k.length === 0 ? !1 : k.some(w => S.pendingDecisions[w]?.blocking);
            });
            return () => this._disposableStore.isDisposed ? !1 : y();
          });
        }
        isMcpAuthBlockingEnabled() {
          return this.reactiveStorageService.applicationUserPersistentStorage.composerState.mcpAuthBlocking ?? !0;
        }
        getToolCategory(t) {
          for (const [e, n] of this.toolCategories) if (n.has(t)) return e;
        }
        areToolsSimilar(t, e) {
          if (t === e) return !0;
          const n = this.getToolCategory(t),
            i = this.getToolCategory(e);
          return n !== void 0 && n === i;
        }
        silentOnBeforeSubmitChat(t) {
          return !0;
        }
        async onBeforeSubmitChat(t) {
          const e = this.composerDataService.getComposerData(this.getComposerHandle());
          if (!e) return;
          const n = t.submitChatProps.extra?.isResume;
          this.setLoadingToolsToCancelled({
            preservePendingApprovals: n
          }), this.clearShowCancelAndResume();
          const i = this.composerDataService.getLastBubble(this.getComposerHandle()),
            r = this.pendingDecisions(),
            s = t.submitChatProps.extra?.conversationActionOverride,
            o = this.takeAskQuestionIdsSkippedForInFlightSubmit(),
            a = !n && !s,
            l = a && o ? [...o] : [];
          if (!n) {
            const h = this.collectBlockingAskQuestionToolCallIds({
              rejectOtherBlocking: !0
            });
            (!a || o === void 0) && l.push(...h);
          }
          const c = !e.createdFromBackgroundAgent?.bcId;
          if (!n && o === void 0 && !s && c) for (const h of this.getOrphanedPendingAskQuestionToolCallIds()) this.rejectToolCall(h, {
            skipReason: "user"
          });
          if (l.length > 0) {
            const {
              AskQuestionResult_Answer: h
            } = await Promise.resolve().then(() => (Lu(), xBo));
            for (const p of l) {
              const f = this.getBubbleIdByToolCallId(p),
                g = f ? this.getBubbleData(f) : void 0;
              let _ = g?.tool === St.ASK_QUESTION && g.result && qbe(g.result) ? g.result : void 0;
              if (s && !_ && f) {
                const b = this.getBubbleData(f),
                  y = b?.additionalData && "currentSelections" in b.additionalData ? b.additionalData.currentSelections : void 0,
                  S = b?.params && "questions" in b.params ? b.params.questions : [];
                if (S.length > 0) {
                  const k = S.map(T => new h({
                      questionId: T.id,
                      selectedOptionIds: y?.[T.id] ?? []
                    })),
                    w = new Vde({
                      answers: k
                    });
                  if (qbe(w)) {
                    _ = w;
                    const T = this.getBubbleData(f)?.additionalData || {};
                    this.setBubbleData(f, {
                      result: _,
                      additionalData: {
                        ...T,
                        status: "submitted",
                        currentSelections: y ?? {}
                      }
                    });
                  }
                }
              }
              if (_ || !s) {
                if (!f) {
                  this._structuredLogService.warn("composer", "Could not find bubbleId for questionnaire tool call", {
                    toolCallId: p
                  }), this.rejectToolCall(p);
                  continue;
                }
                const b = this.getBubbleData(f);
                if (!b) {
                  this._structuredLogService.warn("composer", "Could not find bubble data for questionnaire tool call", {
                    bubbleId: f
                  }), this.rejectToolCall(p);
                  continue;
                }
                if (s && _) {
                  const y = new O3({
                    tool: St.ASK_QUESTION,
                    toolCallId: p,
                    toolIndex: b.toolIndex ?? 0,
                    modelCallId: b.modelCallId ?? p,
                    result: {
                      case: "askQuestionResult",
                      value: _
                    }
                  });
                  this.acceptToolCall(p), this.handleToolResult(y, p, !0);
                }
                if (!s) {
                  const S = b.params?.runAsync ?? !1;
                  if (e.conversationActionManager && !S) {
                    const k = t.submitChatProps.text;
                    if (k && k.trim().length > 0) {
                      const w = new FI({
                        action: {
                          case: "userMessageAction",
                          value: new h6e({
                            userMessage: new Qk({
                              text: k,
                              richText: t.submitChatProps.extra?.richText,
                              messageId: t.humanBubbleId,
                              mode: ZCe(e.unifiedMode)
                            }),
                            interruptedPendingToolCallResolutions: this.composerChatService.consumePendingInterruptedToolCallResolutions(e.composerId)
                          })
                        }
                      });
                      let T = !1;
                      const I = M => {
                          T || (T = !0, this._structuredLogService.error("composer", "[ToolFormer] Failed to submit ask_question interrupt follow-up", M instanceof Error ? M : new Error(String(M)), {
                            composerId: e.composerId,
                            toolCallId: p,
                            messageId: t.humanBubbleId,
                            actionCase: w.action.case
                          }), this.composerDataService.updateComposerDataSetStore(this.getComposerHandle(), N => N("status", "aborted")));
                        },
                        A = e.conversationActionManager.submitConversationAction(w);
                      return A.catch(I).finally(() => {
                        for (const M of l) this.rejectToolCall(M, {
                          skipReason: "user"
                        });
                      }), (await Xd(A.then(() => !1, M => (I(M), !0)), 0)) ? !1 : (this.composerDataService.updateComposerDataSetStore(this.getComposerHandle(), M => M("status", "generating")), !0);
                    }
                  }
                  this.rejectToolCall(p, {
                    skipReason: "user"
                  });
                }
              } else this.rejectToolCall(p);
            }
          }
          if (i?.type === qr.AI) return;
          const u = {},
            d = [];
          Object.entries(r.pendingDecisions).forEach(([h, p]) => {
            const f = p;
            f.blocking || (u[h] = f, d.push(h));
          }), this.setPendingDecisions({
            userInteractionBubbleIds: d,
            pendingDecisions: u
          });
        }
        dispose() {
          this.toolCallHumanReviewService.cleanUpReviewModels(this.composerId), this.pendingApprovalRegistry.cleanupComposer(this.composerId), this._disposableStore.dispose(), this.shouldShowCancelAndResumeTimeout && (clearTimeout(this.shouldShowCancelAndResumeTimeout), this.shouldShowCancelAndResumeTimeout = void 0), this.setPendingDecisions({
            userInteractionBubbleIds: [],
            pendingDecisions: {}
          }), this.setShouldShowCancelAndResume(!1), super.dispose();
        }
        getBubbleData(t) {
          const e = this.getComposerHandleIfLoaded();
          return e ? this.composerDataService.getComposerBubble(e, t)?.toolFormerData : void 0;
        }
        getBubbleDataAsPlainText(t) {
          const e = this.getBubbleData(t);
          if (!e) return "";
          switch (e.tool) {
            case St.EDIT_FILE:
              {
                const n = e.additionalData?.codeblockId,
                  i = e.params?.relativeWorkspacePath;
                if (n === void 0 || i === void 0) return "";
                const r = this.workspaceContextService.resolveRelativePath(i),
                  o = this.composerDataService.getComposerBubble(this.getComposerHandle(), t)?.codeBlocks?.find(l => l.uri === r && !l.unregistered && l.codeblockId === n);
                return o ? `\`\`\`${(this.languageService.getLanguageName(o.languageId ?? "") ?? "plaintext").toLowerCase()}:${i}
${o.content}
\`\`\`` : "";
              }
            case St.RUN_TERMINAL_COMMAND_V2:
              return `\`\`\`bash
${e.params?.command || ""}
\`\`\``;
            case St.READ_FILE:
              return "";
            case St.READ_SEMSEARCH_FILES:
              return "Search files...";
          }
          return "Ran tool";
        }
        setBubbleData(t, e, n) {
          try {
            this.setBubbleDataOrThrow(t, e, n);
          } catch (i) {
            this._structuredLogService.error("composer", "[ToolFormer] Failed to set bubble data", i instanceof Error ? i : new Error(String(i)), {
              composerId: this.composerId,
              bubbleId: t
            });
          }
        }
        setBubbleDataOrThrow(t, e, n) {
          this.composerDataService.updateComposerBubbleSetStore(this.getComposerHandle(), t, i => {
            let r = !1;
            i(s => (r = s !== void 0 && s.isPlaceholder !== !0, s)), r && i("toolFormerData", s => n?.mergeAdditionalData === !1 ? {
              ...s,
              ...e
            } : Qus(s, e));
          });
        }
        stopGeneratingForUserInteractionTool(t, e) {
          const n = this.composerDataService.getComposerData(this.getComposerHandle());
          if (!n) return;
          this.setBubbleData(t, {
            status: "completed"
          });
          const i = [...(n.fullConversationHeadersOnly ?? [])].reverse().find(r => r.type === qr.AI)?.bubbleId;
          i && this.composerDataService.updateComposerData(this.getComposerHandle(), {
            generatingBubbleIds: n.generatingBubbleIds?.filter(r => r !== i) ?? []
          }), this.composerDataService.updateComposerDataSetStore(this.getComposerHandle(), r => r("status", "completed"));
        }
        getBubbleByShortToolCallReferenceId(t) {
          if (!mZl.test(t)) return;
          const e = this.composerDataService.getLoadedConversation(this.getComposerHandle());
          let n;
          for (const i of e) {
            const r = i.toolFormerData;
            if (r && PIw(r.toolCallId) === t) {
              if (n) return;
              n = {
                bubbleId: i.bubbleId,
                bubbleData: r
              };
            }
          }
          return n;
        }
        getBubbleDataByToolCallId(t) {
          const e = this.getBubbleIdByToolCallId(t);
          if (e) return this.getBubbleData(e);
        }
        getBubbleIdByToolCallId(t) {
          const e = this.getHeaderBubbleIdByToolCallId(t);
          return e !== void 0 && this.getBubbleData(e)?.tool === St.ASK_QUESTION ? kRi(this, t)?.bubbleId ?? e : e;
        }
        getHeaderBubbleIdByToolCallId(t) {
          const e = this.getComposerHandleIfLoaded();
          if (!e) return;
          const n = this._toolCallIdToBubbleId.get(t);
          if (n !== void 0) {
            const r = this.composerDataService.getComposerBubbleIndex(e, n);
            if ((r >= 0 ? e.data.fullConversationHeadersOnly[r] : void 0)?.grouping?.toolCallId === t) return n;
            this._toolCallIdToBubbleId.delete(t);
          }
          const i = LPf(e.data.fullConversationHeadersOnly, t);
          return i !== void 0 && this._toolCallIdToBubbleId.set(t, i), i;
        }
        async getHydratedBubbleByToolCallId(t) {
          const e = this.getBubbleIdByToolCallId(t);
          if (!e) return;
          const n = this.getBubbleData(e);
          if (n?.toolCallId === t) return {
            bubbleId: e,
            bubbleData: n
          };
          const r = (await CDf(this.composerDataService, this.getComposerHandle(), e))?.toolFormerData;
          if (r?.toolCallId !== t) {
            this._toolCallIdToBubbleId.delete(t);
            return;
          }
          return {
            bubbleId: e,
            bubbleData: r
          };
        }
        setNewToolCallBubbleIdSource(t) {
          return this.newToolCallBubbleIdSources.push(t), On(() => {
            const e = this.newToolCallBubbleIdSources.lastIndexOf(t);
            e !== -1 && this.newToolCallBubbleIdSources.splice(e, 1);
          });
        }
        resolveNewToolCallBubbleId(t) {
          const e = this.newToolCallBubbleIdSources.at(-1)?.(t);
          if (!(e === void 0 || this.composerDataService.getComposerBubbleUntracked(this.getComposerHandle(), e) !== void 0)) return e;
        }
        createBubbleFromToolCall({
          toolCallId: t,
          toolIndex: e,
          modelCallId: n,
          toolCallType: i,
          params: r,
          rawArgs: s,
          name: o,
          toolCall: a
        }) {
          const l = this.composerDataService.getComposerData(this.getComposerHandle());
          if (!l) throw new Error("[composer] Composer data not found");
          const c = l.isNAL,
            u = r?.value ? this.createInitialDataForTool(i, r) : void 0;
          let d, h;
          c || (h = {
            ...Q_(),
            codeBlocks: [],
            type: qr.AI,
            text: ""
          });
          const p = c ? [] : [h];
          Am(() => {
            const g = this.composerDataService.getLastBubble(this.getComposerHandle());
            if (!c && g && g.text === "" && g.capabilityType === void 0) d = g, this.composerDataService.updateComposerBubble(this.getComposerHandle(), g.bubbleId, {
              codeBlocks: [],
              capabilityType: lo.TOOL_FORMER,
              toolFormerData: {
                tool: i,
                toolCallId: t,
                toolIndex: e,
                modelCallId: n,
                status: "loading",
                rawArgs: s,
                name: o,
                ...u,
                toolCall: a
              }
            });else {
              const _ = this.resolveNewToolCallBubbleId(t);
              d = {
                ...Q_(),
                ...(_ !== void 0 ? {
                  bubbleId: _
                } : {}),
                codeBlocks: [],
                type: qr.AI,
                text: "",
                capabilityType: lo.TOOL_FORMER,
                toolFormerData: {
                  tool: i,
                  toolIndex: e,
                  modelCallId: n,
                  toolCallId: t,
                  status: "loading",
                  rawArgs: s,
                  name: o,
                  ...u,
                  toolCall: a
                }
              }, p.unshift(d);
            }
            this.composerDataService.appendComposerBubbles(this.getComposerHandle(), p), this.composerDataService.updateComposerDataSetStore(this.getComposerHandle(), _ => _("generatingBubbleIds", c ? [] : [h.bubbleId]));
          });
          const f = d.bubbleId;
          return this._toolCallIdToBubbleId.set(t, f), this.pendingApprovalRegistry.signalBubbleCreated(l.composerId, t), f;
        }
        getOrCreateBubbleId({
          toolCallId: t,
          toolIndex: e,
          modelCallId: n,
          toolCallType: i,
          params: r,
          rawArgs: s,
          name: o,
          toolCall: a
        }) {
          const l = this.getBubbleIdByToolCallId(t);
          if (l) {
            const c = this.getBubbleData(l);
            return c?.tool === St.ASK_QUESTION && c?.additionalData && "status" in c.additionalData && (c.additionalData.status === "submitted" || c.additionalData.status === "cancelled") || this.setBubbleData(l, {
              ...(s ? {
                rawArgs: s
              } : {}),
              ...(o ? {
                name: o
              } : {}),
              ...(r?.value ? this.createInitialDataForTool(i, r) : {}),
              ...(a ? {
                toolCall: a
              } : {})
            }), this.pendingApprovalRegistry.signalBubbleCreated(this.composerId, t), l;
          }
          return this.createBubbleFromToolCall({
            toolCallId: t,
            toolIndex: e,
            modelCallId: n,
            toolCallType: i,
            params: r,
            rawArgs: s,
            name: o,
            toolCall: a
          });
        }
        shouldAutoRun_eitherUseAllowlistOrRunEverythingMode() {
          return kR().isDisabledByAdmin ? !1 : this.composerModesService.getComposerAutoRun(this.composerId) ?? !1;
        }
        isAutoRunDisabledByAdmin() {
          return kR().isDisabledByAdmin;
        }
        shouldAutoRun_runEverythingMode() {
          return kR().isDisabledByAdmin ? !1 : this.shouldAutoRun_eitherUseAllowlistOrRunEverythingMode() && (this.composerModesService.getComposerFullAutoRun(this.composerId) ?? !1);
        }
        shouldAutoRun_autoReviewMode() {
          return kR().isDisabledByAdmin ? !1 : this.composerModesService.getComposerSmartModeAutoRun(this.composerId) ?? !1;
        }
        handleInitialToolCall({
          toolCallId: t,
          toolIndex: e,
          modelCallId: n,
          toolCallType: i,
          params: r,
          rawArgs: s,
          name: o,
          toolCall: a
        }) {
          if (!this.composerDataService.getComposerData(this.getComposerHandle())) throw new Error("[composer] Composer data not found");
          const c = this.getOrCreateBubbleId({
            toolCallId: t,
            toolIndex: e,
            modelCallId: n,
            toolCallType: i,
            params: r,
            rawArgs: s ?? "",
            name: o,
            toolCall: a
          });
          return Promise.resolve(c);
        }
        addPendingDecision(t, e, n, i, r = !0) {
          if (this._store.isDisposed) return i(!1), () => {};
          const s = this.getBubbleData(t)?.userDecision,
            o = IIw(s, i);
          if (o !== void 0) return o;
          const a = this.composerDataService.getComposerData(this.getComposerHandle());
          if (a?.subagentInfo?.parentComposerId && a?.subagentInfo?.parentBubbleId) {
            const l = a.subagentInfo.parentBubbleId,
              c = this.composerDataService.getHandleIfLoaded(a.subagentInfo.parentComposerId),
              d = (c ? this.composerDataService.getComposerBubble(c, l) : void 0)?.toolFormerData?.toolCallId,
              h = c ? this.composerDataService.getToolFormer(c) : void 0;
            if (h && d) return h.addPendingDecision(l, e, d, p => {
              i(p), p ? this.acceptToolCall(n) : this.rejectToolCall(n);
            }, r);
          }
          return this.setPendingDecisions(l => ({
            userInteractionBubbleIds: [...l.userInteractionBubbleIds, t],
            pendingDecisions: {
              ...l.pendingDecisions,
              [t]: {
                decide: i,
                toolCallId: n,
                clientSideTool: e,
                accept: () => this.acceptToolCall(n),
                reject: () => this.rejectToolCall(n),
                blocking: r,
                startedAt: Date.now()
              }
            }
          })), this.composerUtilsService.runCapabilitiesForProcess(this.getComposerHandle(), "add-pending-action", {
            composerId: this.composerId,
            humanBubbleId: "",
            parentSpanCtx: Lde
          }).catch(l => {
            this._structuredLogService.error("composer", "Failed to run add-pending-action capabilities", l instanceof Error ? l : new Error(String(l)), {
              composerId: this.composerId,
              toolCallId: n
            });
          }), e === St.SWITCH_MODE && (this.switchModeTimeouts.has(n) || this.switchModeTimeouts.set(n, $l(() => {
            const l = this.pendingDecisions().pendingDecisions;
            Object.values(l).some(u => u.toolCallId === n) && this.rejectToolCall(n, {
              skipReason: "timeout"
            }), this.switchModeTimeouts.deleteAndDispose(n);
          }, zkv))), e === St.MCP_AUTH && !this.isMcpAuthBlockingEnabled() && (this.mcpAuthTimeouts.has(n) || this.mcpAuthTimeouts.set(n, $l(() => {
            const l = this.pendingDecisions().pendingDecisions;
            Object.values(l).some(u => u.toolCallId === n) && !this.isMcpAuthBlockingEnabled() && this.rejectToolCall(n, {
              skipReason: "timeout"
            }), this.mcpAuthTimeouts.deleteAndDispose(n);
          }, SYl))), () => {
            this.setPendingDecisions(l => {
              const {
                  userInteractionBubbleIds: c,
                  pendingDecisions: u
                } = l,
                {
                  [t]: d,
                  ...h
                } = u;
              return {
                userInteractionBubbleIds: c.filter(p => p !== t),
                pendingDecisions: h
              };
            });
          };
        }
        getPendingDecisionBubbleIdForToolCall(t) {
          return Object.entries(this.pendingDecisions().pendingDecisions).find(([, e]) => e.toolCallId === t)?.[0];
        }
        getBubbleIdsByToolCallId(t) {
          const e = this.getComposerHandleIfLoaded();
          return e ? OPf(Jc(e.data.fullConversationHeadersOnly), t) : [];
        }
        removePendingDecisionForToolCall(t) {
          const e = Object.entries(this.pendingDecisions().pendingDecisions).find(([, i]) => i.toolCallId === t);
          if (!e) return;
          const [n] = e;
          this.setPendingDecisions(i => {
            const {
              [n]: r,
              ...s
            } = i.pendingDecisions;
            return {
              userInteractionBubbleIds: i.userInteractionBubbleIds.filter(o => o !== n),
              pendingDecisions: s
            };
          });
        }
        decisionBubbleIdForToolCall(t) {
          return this.getPendingDecisionBubbleIdForToolCall(t) ?? this.getBubbleIdByToolCallId(t);
        }
        acceptToolCall(t) {
          this.switchModeTimeouts.deleteAndDispose(t), this.mcpAuthTimeouts.deleteAndDispose(t);
          const e = this.decisionBubbleIdForToolCall(t),
            n = e ? this.pendingDecisions().pendingDecisions[e] : void 0;
          if (e) {
            const i = this.getBubbleData(e);
            i?.tool === St.MCP || i?.tool === St.CALL_MCP_TOOL || i?.tool === St.MCP_AUTH ? this.setBubbleData(e, {
              userDecision: "accepted",
              status: "loading",
              additionalData: {
                status: "loading"
              }
            }) : this.setBubbleData(e, {
              userDecision: "accepted"
            }), this.toolCallHumanReviewService.getReviewModelForBubble(this.getComposerHandle(), e)?.completeWithRunAction();
          }
          if (n && e) {
            const i = e;
            n.decide(!0), this.setPendingDecisions(r => {
              const {
                  userInteractionBubbleIds: s,
                  pendingDecisions: o
                } = r,
                {
                  [i]: a,
                  ...l
                } = o;
              return {
                userInteractionBubbleIds: s.filter(c => c !== i),
                pendingDecisions: l
              };
            });
          }
        }
        rejectToolCall(t, e) {
          this.switchModeTimeouts.deleteAndDispose(t), this.mcpAuthTimeouts.deleteAndDispose(t);
          const n = this.decisionBubbleIdForToolCall(t),
            i = n ? this.pendingDecisions().pendingDecisions[n] : void 0;
          if (i && n) {
            const r = n;
            i.decide(!1), this.setPendingDecisions(s => {
              const {
                  userInteractionBubbleIds: o,
                  pendingDecisions: a
                } = s,
                {
                  [r]: l,
                  ...c
                } = a;
              return {
                userInteractionBubbleIds: o.filter(u => u !== r),
                pendingDecisions: c
              };
            });
          }
          if (n) {
            const r = this.getComposerHandleIfLoaded(),
              s = this.getBubbleData(n);
            s?.tool === St.MCP || s?.tool === St.CALL_MCP_TOOL || s?.tool === St.MCP_AUTH ? (this.setBubbleData(n, {
              userDecision: "rejected",
              status: "cancelled",
              additionalData: {
                status: "cancelled",
                skipReason: e?.skipReason
              }
            }), (r ? this.toolCallHumanReviewService.getMCPReviewModelForBubble(r, n) : void 0)?.reset(), !i && s?.tool !== St.MCP_AUTH && this.cancel()) : s?.tool === St.RUN_TERMINAL_COMMAND_V2 ? (this.setBubbleData(n, {
              userDecision: "rejected",
              status: "cancelled",
              additionalData: {
                ...s.additionalData,
                status: "cancelled"
              }
            }), (r ? this.toolCallHumanReviewService.getTerminalReviewModelForBubble(r, n) : void 0)?.reset()) : s?.tool === St.EDIT_FILE || s?.tool === St.EDIT_FILE_V2 ? (this.setBubbleData(n, {
              userDecision: "rejected",
              status: "cancelled"
            }), (r ? this.toolCallHumanReviewService.getEditReviewModelForBubble(r, n) : void 0)?.reset()) : s?.tool === St.ASK_QUESTION ? (i || !Mvl(s)) && this.setBubbleData(n, {
              userDecision: "rejected",
              status: "cancelled",
              additionalData: {
                ...s.additionalData,
                status: "cancelled",
                skipReason: e?.skipReason
              }
            }) : s?.tool === St.WEB_FETCH ? (this.setBubbleData(n, {
              userDecision: "rejected",
              status: "cancelled"
            }), (r ? this.toolCallHumanReviewService.getWebFetchReviewModelForBubble(r, n) : void 0)?.reset()) : s?.tool === St.SWITCH_MODE ? this.setBubbleData(n, {
              userDecision: "rejected",
              status: "cancelled",
              additionalData: {
                ...s.additionalData,
                skipReason: e?.skipReason
              }
            }) : this.setBubbleData(n, {
              userDecision: "rejected",
              status: "cancelled"
            });
          }
        }
        rejectPendingDecisionForBubbleId(t) {
          const e = this.pendingDecisions().pendingDecisions[t];
          e && this.rejectToolCall(e.toolCallId, {
            skipReason: "user"
          });
        }
        skipBlockingAskQuestionsForUserSubmit(t) {
          if (t?.isResume || t?.conversationActionOverride) return this.askQuestionIdsSkippedForInFlightSubmit = void 0, [];
          const e = this.getComposerHandleIfLoaded();
          if (!e) return [];
          const n = this.composerDataService.getComposerData(e);
          if (!n) return [];
          const i = this.collectBlockingAskQuestionToolCallIds();
          if (!n.createdFromBackgroundAgent?.bcId) for (const s of this.getOrphanedPendingAskQuestionToolCallIds()) this.rejectToolCall(s, {
            skipReason: "user"
          });
          for (const s of i) {
            const o = this.getBubbleIdByToolCallId(s),
              a = o ? this.getBubbleData(o) : void 0;
            o && a?.tool === St.ASK_QUESTION && this.setBubbleData(o, {
              additionalData: {
                ...a.additionalData,
                status: "cancelled",
                skipReason: "user"
              }
            });
          }
          return this.askQuestionIdsSkippedForInFlightSubmit = i.length > 0 ? i : void 0, i;
        }
        rejectAskQuestionsSkippedForUnsentSubmit(t) {
          if (this.askQuestionIdsSkippedForInFlightSubmit === t) {
            this.askQuestionIdsSkippedForInFlightSubmit = void 0;
            for (const e of t) this.rejectToolCall(e, {
              skipReason: "user"
            });
          }
        }
        takeAskQuestionIdsSkippedForInFlightSubmit() {
          const t = this.askQuestionIdsSkippedForInFlightSubmit;
          return this.askQuestionIdsSkippedForInFlightSubmit = void 0, t;
        }
        collectBlockingAskQuestionToolCallIds(t) {
          const e = [];
          for (const [n, i] of Object.entries(this.pendingDecisions().pendingDecisions)) {
            if (!i.blocking) continue;
            this.getBubbleData(n)?.tool === St.ASK_QUESTION ? e.push(i.toolCallId) : t?.rejectOtherBlocking && this.rejectToolCall(i.toolCallId);
          }
          return e;
        }
        rejectAllPendingUserDecisions() {
          const t = new Set([...Object.values(this.pendingDecisions().pendingDecisions).map(r => r.toolCallId), ...this.getOrphanedPendingAskQuestionToolCallIds()]),
            e = this.composerDataService.getComposerData(this.getComposerHandle()),
            n = e?.subagentInfo?.parentComposerId,
            i = e?.subagentInfo?.parentBubbleId;
          if (n && i) {
            const r = this.composerDataService.getHandleIfLoaded(n);
            (r ? this.composerDataService.getToolFormer(r) : void 0)?.rejectPendingDecisionForBubbleId(i);
          }
          for (const r of t) this.rejectToolCall(r, {
            skipReason: "user"
          });
        }
        getPendingUserDecisionGroup() {
          return () => {
            const t = this.pendingDecisions(),
              e = [...t.userInteractionBubbleIds].reverse();
            if (e.length === 0) {
              const r = this.getLatestAnswerableAskQuestionDecision(t);
              return r ? [r] : [];
            }
            const n = e.map(r => t.pendingDecisions[r]).filter(r => r !== void 0 && r.clientSideTool === St.RUN_TERMINAL_COMMAND_V2);
            if (n.length > 0) return n;
            const i = [];
            for (const r of e) {
              const s = t.pendingDecisions[r];
              if (s) if (i.length === 0 || this.areToolsSimilar(i[i.length - 1].clientSideTool, s.clientSideTool)) i.push(s);else break;
            }
            return i;
          };
        }
        getLatestAnswerableAskQuestionDecision(t) {
          const e = this.getComposerHandleIfLoaded();
          if (!e) {
            this._latestAnswerableAskCache = void 0;
            return;
          }
          const n = this.composerDataService.getComposerDataVersion(e),
            i = this._latestAnswerableAskCache;
          if (i !== void 0 && i.pendingDecisions === t && i.dataVersion === n) return this.trackAskQuestionStatus(i.surfacedBubble), i.result;
          const {
            result: r,
            surfacedBubble: s
          } = ws(() => this.computeLatestAnswerableAskQuestionDecision(e));
          return this.trackAskQuestionStatus(s), this._latestAnswerableAskCache = n === void 0 ? void 0 : {
            pendingDecisions: t,
            dataVersion: n,
            result: r,
            surfacedBubble: s
          }, r;
        }
        trackAskQuestionStatus(t) {
          const e = t?.toolFormerData;
          e?.tool === St.ASK_QUESTION && e.additionalData?.status;
        }
        getOrphanedPendingAskQuestionToolCallIds() {
          const t = new Set(Object.values(this.pendingDecisions().pendingDecisions).map(n => n.toolCallId)),
            e = [];
          for (const n of this.composerDataService.getLoadedConversation(this.getComposerHandle())) {
            const i = n.toolFormerData;
            if (i?.tool !== St.ASK_QUESTION || i.status === "loading") continue;
            const r = i.toolCallId;
            !r || t.has(r) || (i.additionalData?.status ?? "pending") === "pending" && VEt(this, n.bubbleId, r) && e.push(r);
          }
          return e;
        }
        computeLatestAnswerableAskQuestionDecision(t) {
          const e = ERi(t);
          if (!e?.bubbleData.params) return {
            result: void 0,
            surfacedBubble: void 0
          };
          const {
            toolCallId: n
          } = e;
          return {
            result: {
              blocking: !0,
              decide: () => {},
              accept: () => this.acceptToolCall(n),
              reject: () => this.rejectToolCall(n, {
                skipReason: "user"
              }),
              toolCallId: n,
              clientSideTool: St.ASK_QUESTION,
              startedAt: 0
            },
            surfacedBubble: this.composerDataService.getComposerBubble(t, e.bubbleId)
          };
        }
        getIsBlockingUserDecision() {
          return this._isBlockingUserDecision;
        }
        restorePendingDecisionsForUnansweredQuestionnaires() {}
        handleToolResult(t, e, n = !0) {
          const i = this.getBubbleIdByToolCallId(e);
          if (!i) return;
          const r = this.getBubbleData(i);
          r && (n && this.clearShowCancelAndResume(), Am(() => this._handleToolResultInner(t, r, i, n)));
        }