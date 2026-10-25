constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
    super(e, t, n), this.workspaceContextService = i, this.languageService = r, this.composerModesService = s, this.composerUtilsService = o, this.composerChatService = a, this.contextKeyService = c, this.commandService = l, this.toolCallHumanReviewService = u, this.composerPlanService = h, this.pendingApprovalRegistry = p, this._structuredLogService = g, this.analyticsService = f, this.reactiveStorageService = v, this._composerLogService = b, this.priority = 1, this.type = fs.TOOL_FORMER, this.name = "Tool Former", this.schema = fgo, this._disposableStore = new We(), this.switchModeTimeouts = this._register(new fo()), this.mcpAuthTimeouts = this._register(new fo()), this.toolCategories = new Map([["file_modification", new Set([ct.EDIT_FILE, ct.EDIT_FILE_V2])]]), this._toolCallIdToBubbleId = new Map(), this.newToolCallBubbleIdSources = [], [this.pendingDecisions, this.setPendingDecisions] = wTe({
      userInteractionBubbleIds: [],
      pendingDecisions: {}
    }), [this.shouldShowCancelAndResume, this.setShouldShowCancelAndResume] = wTe(!1), [this.isCurrentlyRunningTerminalInForeground, this.setIsCurrentlyRunningTerminalInForeground] = wTe(!1), this._isBlockingUserDecision = kD(y => {
      this._disposableStore.add({
        dispose: y
      });
      const w = He(() => {
        const E = this.pendingDecisions(),
          x = E.userInteractionBubbleIds;
        return x.length === 0 ? !1 : x.some(A => E.pendingDecisions[A]?.blocking);
      });
      return () => this._disposableStore.isDisposed ? !1 : w();
    });
  }
  isMcpAuthBlockingEnabled() {
    return this.reactiveStorageService.applicationUserPersistentStorage.composerState.mcpAuthBlocking ?? !0;
  }
  getToolCategory(e) {
    for (const [t, n] of this.toolCategories) if (n.has(e)) return t;
  }
  areToolsSimilar(e, t) {
    if (e === t) return !0;
    const n = this.getToolCategory(e),
      i = this.getToolCategory(t);
    return n !== void 0 && n === i;
  }
  silentOnBeforeSubmitChat(e) {
    return !0;
  }
  async onBeforeSubmitChat(e) {
    const t = this.composerDataService.getComposerData(this.getComposerHandle());
    if (!t) return;
    const n = e.submitChatProps.extra?.isResume;
    this.setLoadingToolsToCancelled({
      preservePendingApprovals: n
    }), this.clearShowCancelAndResume();
    const i = this.composerDataService.getLastBubble(this.getComposerHandle()),
      r = this.pendingDecisions(),
      s = e.submitChatProps.extra?.conversationActionOverride,
      o = this.takeAskQuestionIdsSkippedForInFlightSubmit(),
      a = !n && !s,
      c = a && o ? [...o] : [];
    if (!n) {
      const p = this.collectBlockingAskQuestionToolCallIds({
        rejectOtherBlocking: !0
      });
      (!a || o === void 0) && c.push(...p);
    }
    const l = !t.createdFromBackgroundAgent?.bcId;
    if (!n && o === void 0 && !s && l) for (const p of this.getOrphanedPendingAskQuestionToolCallIds()) this.rejectToolCall(p, {
      skipReason: "user"
    });
    if (c.length > 0) {
      const {
        AskQuestionResult_Answer: p
      } = await Promise.resolve().then(() => (uu(), uWs));
      for (const g of c) {
        const f = this.getBubbleIdByToolCallId(g),
          v = f ? this.getBubbleData(f) : void 0;
        let b = v?.tool === ct.ASK_QUESTION && v.result && uae(v.result) ? v.result : void 0;
        if (s && !b && f) {
          const y = this.getBubbleData(f),
            w = y?.additionalData && "currentSelections" in y.additionalData ? y.additionalData.currentSelections : void 0,
            E = y?.params && "questions" in y.params ? y.params.questions : [];
          if (E.length > 0) {
            const x = E.map(M => new p({
                questionId: M.id,
                selectedOptionIds: w?.[M.id] ?? []
              })),
              A = new dte({
                answers: x
              });
            if (uae(A)) {
              b = A;
              const M = this.getBubbleData(f)?.additionalData || {};
              this.setBubbleData(f, {
                result: b,
                additionalData: {
                  ...M,
                  status: "submitted",
                  currentSelections: w ?? {}
                }
              });
            }
          }
        }
        if (b || !s) {
          if (!f) {
            this._structuredLogService.warn("composer", "Could not find bubbleId for questionnaire tool call", {
              toolCallId: g
            }), this.rejectToolCall(g);
            continue;
          }
          const y = this.getBubbleData(f);
          if (!y) {
            this._structuredLogService.warn("composer", "Could not find bubble data for questionnaire tool call", {
              bubbleId: f
            }), this.rejectToolCall(g);
            continue;
          }
          if (s && b) {
            const w = new PR({
              tool: ct.ASK_QUESTION,
              toolCallId: g,
              toolIndex: y.toolIndex ?? 0,
              modelCallId: y.modelCallId ?? g,
              result: {
                case: "askQuestionResult",
                value: b
              }
            });
            this.acceptToolCall(g), this.handleToolResult(w, g, !0);
          }
          if (!s) {
            const E = y.params?.runAsync ?? !1;
            if (t.conversationActionManager && !E) {
              const x = e.submitChatProps.text;
              if (x && x.trim().length > 0) {
                const A = new T1({
                  action: {
                    case: "userMessageAction",
                    value: new CLe({
                      userMessage: new o0({
                        text: x,
                        richText: e.submitChatProps.extra?.richText,
                        messageId: e.humanBubbleId,
                        mode: cpe(t.unifiedMode)
                      }),
                      interruptedPendingToolCallResolutions: this.composerChatService.consumePendingInterruptedToolCallResolutions(t.composerId)
                    })
                  }
                });
                let M = !1;
                const D = F => {
                    M || (M = !0, this._structuredLogService.error("composer", "[ToolFormer] Failed to submit ask_question interrupt follow-up", F instanceof Error ? F : new Error(String(F)), {
                      composerId: t.composerId,
                      toolCallId: g,
                      messageId: e.humanBubbleId,
                      actionCase: A.action.case
                    }), this.composerDataService.updateComposerDataSetStore(this.getComposerHandle(), H => H("status", "aborted")));
                  },
                  L = t.conversationActionManager.submitConversationAction(A);
                return L.catch(D).finally(() => {
                  for (const F of c) this.rejectToolCall(F, {
                    skipReason: "user"
                  });
                }), (await op(L.then(() => !1, F => (D(F), !0)), 0)) ? !1 : (this.composerDataService.updateComposerDataSetStore(this.getComposerHandle(), F => F("status", "generating")), !0);
              }
            }
            this.rejectToolCall(g, {
              skipReason: "user"
            });
          }
        } else this.rejectToolCall(g);
      }
    }
    if (i?.type === kr.AI) return;
    const u = {},
      h = [];
    Object.entries(r.pendingDecisions).forEach(([p, g]) => {
      const f = g;
      f.blocking || (u[p] = f, h.push(p));
    }), this.setPendingDecisions({
      userInteractionBubbleIds: h,
      pendingDecisions: u
    });
  }
  dispose() {
    this.toolCallHumanReviewService.cleanUpReviewModels(this.composerId), this.pendingApprovalRegistry.cleanupComposer(this.composerId), this._disposableStore.dispose(), this.shouldShowCancelAndResumeTimeout && (clearTimeout(this.shouldShowCancelAndResumeTimeout), this.shouldShowCancelAndResumeTimeout = void 0), this.setPendingDecisions({
      userInteractionBubbleIds: [],
      pendingDecisions: {}
    }), this.setShouldShowCancelAndResume(!1), super.dispose();
  }
  getBubbleData(e) {
    const t = this.getComposerHandleIfLoaded();
    return t ? this.composerDataService.getComposerBubble(t, e)?.toolFormerData : void 0;
  }
  getBubbleDataAsPlainText(e) {
    const t = this.getBubbleData(e);
    if (!t) return "";
    switch (t.tool) {
      case ct.EDIT_FILE:
        {
          const n = t.additionalData?.codeblockId,
            i = t.params?.relativeWorkspacePath;
          if (n === void 0 || i === void 0) return "";
          const r = this.workspaceContextService.resolveRelativePath(i),
            o = this.composerDataService.getComposerBubble(this.getComposerHandle(), e)?.codeBlocks?.find(c => c.uri === r && !c.unregistered && c.codeblockId === n);
          return o ? `\`\`\`${(this.languageService.getLanguageName(o.languageId ?? "") ?? "plaintext").toLowerCase()}:${i}
${o.content}
\`\`\`` : "";
        }
      case ct.RUN_TERMINAL_COMMAND_V2:
        return `\`\`\`bash
${t.params?.command || ""}
\`\`\``;
      case ct.READ_FILE:
        return "";
      case ct.READ_SEMSEARCH_FILES:
        return "Search files...";
    }
    return "Ran tool";
  }
  setBubbleData(e, t, n) {
    try {
      this.setBubbleDataOrThrow(e, t, n);
    } catch (i) {
      this._structuredLogService.error("composer", "[ToolFormer] Failed to set bubble data", i instanceof Error ? i : new Error(String(i)), {
        composerId: this.composerId,
        bubbleId: e
      });
    }
  }
  setBubbleDataOrThrow(e, t, n) {
    this.composerDataService.updateComposerBubbleSetStore(this.getComposerHandle(), e, i => {
      let r = !1;
      i(s => (r = s !== void 0 && s.isPlaceholder !== !0, s)), r && i("toolFormerData", s => n?.mergeAdditionalData === !1 ? {
        ...s,
        ...t
      } : cir(s, t));
    });
  }
  stopGeneratingForUserInteractionTool(e, t) {
    const n = this.composerDataService.getComposerData(this.getComposerHandle());
    if (!n) return;
    this.setBubbleData(e, {
      status: "completed"
    });
    const i = [...(n.fullConversationHeadersOnly ?? [])].reverse().find(r => r.type === kr.AI)?.bubbleId;
    i && this.composerDataService.updateComposerData(this.getComposerHandle(), {
      generatingBubbleIds: n.generatingBubbleIds?.filter(r => r !== i) ?? []
    }), this.composerDataService.updateComposerDataSetStore(this.getComposerHandle(), r => r("status", "completed"));
  }
  getBubbleByShortToolCallReferenceId(e) {
    if (!$ym.test(e)) return;
    const t = this.composerDataService.getLoadedConversation(this.getComposerHandle());
    let n;
    for (const i of t) {
      const r = i.toolFormerData;
      if (r && n8S(r.toolCallId) === e) {
        if (n) return;
        n = {
          bubbleId: i.bubbleId,
          bubbleData: r
        };
      }
    }
    return n;
  }
  getBubbleDataByToolCallId(e) {
    const t = this.getBubbleIdByToolCallId(e);
    if (t) return this.getBubbleData(t);
  }
  getBubbleIdByToolCallId(e) {
    const t = this.getHeaderBubbleIdByToolCallId(e);
    return t !== void 0 && this.getBubbleData(t)?.tool === ct.ASK_QUESTION ? P6n(this, e)?.bubbleId ?? t : t;
  }
  getHeaderBubbleIdByToolCallId(e) {
    const t = this.getComposerHandleIfLoaded();
    if (!t) return;
    const n = this._toolCallIdToBubbleId.get(e);
    if (n !== void 0) {
      const r = this.composerDataService.getComposerBubbleIndex(t, n);
      if ((r >= 0 ? t.data.fullConversationHeadersOnly[r] : void 0)?.grouping?.toolCallId === e) return n;
      this._toolCallIdToBubbleId.delete(e);
    }
    const i = ZFh(t.data.fullConversationHeadersOnly, e);
    return i !== void 0 && this._toolCallIdToBubbleId.set(e, i), i;
  }
  async getHydratedBubbleByToolCallId(e) {
    const t = this.getBubbleIdByToolCallId(e);
    if (!t) return;
    const n = this.getBubbleData(t);
    if (n?.toolCallId === e) return {
      bubbleId: t,
      bubbleData: n
    };
    const r = (await ZBh(this.composerDataService, this.getComposerHandle(), t))?.toolFormerData;
    if (r?.toolCallId !== e) {
      this._toolCallIdToBubbleId.delete(e);
      return;
    }
    return {
      bubbleId: t,
      bubbleData: r
    };
  }
  setNewToolCallBubbleIdSource(e) {
    return this.newToolCallBubbleIdSources.push(e), en(() => {
      const t = this.newToolCallBubbleIdSources.lastIndexOf(e);
      t !== -1 && this.newToolCallBubbleIdSources.splice(t, 1);
    });
  }
  resolveNewToolCallBubbleId(e) {
    const t = this.newToolCallBubbleIdSources.at(-1)?.(e);
    if (!(t === void 0 || this.composerDataService.getComposerBubbleUntracked(this.getComposerHandle(), t) !== void 0)) return t;
  }
  createBubbleFromToolCall({
    toolCallId: e,
    toolIndex: t,
    modelCallId: n,
    toolCallType: i,
    params: r,
    rawArgs: s,
    name: o,
    toolCall: a
  }) {
    const c = this.composerDataService.getComposerData(this.getComposerHandle());
    if (!c) throw new Error("[composer] Composer data not found");
    const l = c.isNAL,
      u = r?.value ? this.createInitialDataForTool(i, r) : void 0;
    let h, p;
    l || (p = {
      ...Ef(),
      codeBlocks: [],
      type: kr.AI,
      text: ""
    });
    const g = l ? [] : [p];
    bh(() => {
      const v = this.composerDataService.getLastBubble(this.getComposerHandle());
      if (!l && v && v.text === "" && v.capabilityType === void 0) h = v, this.composerDataService.updateComposerBubble(this.getComposerHandle(), v.bubbleId, {
        codeBlocks: [],
        capabilityType: fs.TOOL_FORMER,
        toolFormerData: {
          tool: i,
          toolCallId: e,
          toolIndex: t,
          modelCallId: n,
          status: "loading",
          rawArgs: s,
          name: o,
          ...u,
          toolCall: a
        }
      });else {
        const b = this.resolveNewToolCallBubbleId(e);
        h = {
          ...Ef(),
          ...(b !== void 0 ? {
            bubbleId: b
          } : {}),
          codeBlocks: [],
          type: kr.AI,
          text: "",
          capabilityType: fs.TOOL_FORMER,
          toolFormerData: {
            tool: i,
            toolIndex: t,
            modelCallId: n,
            toolCallId: e,
            status: "loading",
            rawArgs: s,
            name: o,
            ...u,
            toolCall: a
          }
        }, g.unshift(h);
      }
      this.composerDataService.appendComposerBubbles(this.getComposerHandle(), g), this.composerDataService.updateComposerDataSetStore(this.getComposerHandle(), b => b("generatingBubbleIds", l ? [] : [p.bubbleId]));
    });
    const f = h.bubbleId;
    return this._toolCallIdToBubbleId.set(e, f), this.pendingApprovalRegistry.signalBubbleCreated(c.composerId, e), f;
  }
  getOrCreateBubbleId({
    toolCallId: e,
    toolIndex: t,
    modelCallId: n,
    toolCallType: i,
    params: r,
    rawArgs: s,
    name: o,
    toolCall: a
  }) {
    const c = this.getBubbleIdByToolCallId(e);
    if (c) {
      const l = this.getBubbleData(c);
      return l?.tool === ct.ASK_QUESTION && l?.additionalData && "status" in l.additionalData && (l.additionalData.status === "submitted" || l.additionalData.status === "cancelled") || this.setBubbleData(c, {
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
      }), this.pendingApprovalRegistry.signalBubbleCreated(this.composerId, e), c;
    }
    return this.createBubbleFromToolCall({
      toolCallId: e,
      toolIndex: t,
      modelCallId: n,
      toolCallType: i,
      params: r,
      rawArgs: s,
      name: o,
      toolCall: a
    });
  }
  shouldAutoRun_eitherUseAllowlistOrRunEverythingMode() {
    return lE().isDisabledByAdmin ? !1 : this.composerModesService.getComposerAutoRun(this.composerId) ?? !1;
  }
  isAutoRunDisabledByAdmin() {
    return lE().isDisabledByAdmin;
  }
  shouldAutoRun_runEverythingMode() {
    return lE().isDisabledByAdmin ? !1 : this.shouldAutoRun_eitherUseAllowlistOrRunEverythingMode() && (this.composerModesService.getComposerFullAutoRun(this.composerId) ?? !1);
  }
  shouldAutoRun_autoReviewMode() {
    return lE().isDisabledByAdmin ? !1 : this.composerModesService.getComposerSmartModeAutoRun(this.composerId) ?? !1;
  }
  handleInitialToolCall({
    toolCallId: e,
    toolIndex: t,
    modelCallId: n,
    toolCallType: i,
    params: r,
    rawArgs: s,
    name: o,
    toolCall: a
  }) {
    if (!this.composerDataService.getComposerData(this.getComposerHandle())) throw new Error("[composer] Composer data not found");
    const l = this.getOrCreateBubbleId({
      toolCallId: e,
      toolIndex: t,
      modelCallId: n,
      toolCallType: i,
      params: r,
      rawArgs: s ?? "",
      name: o,
      toolCall: a
    });
    return Promise.resolve(l);
  }
  addPendingDecision(e, t, n, i, r = !0) {
    if (this._store.isDisposed) return i(!1), () => {};
    const s = this.getBubbleData(e)?.userDecision,
      o = JUS(s, i);
    if (o !== void 0) return o;
    const a = this.composerDataService.getComposerData(this.getComposerHandle());
    if (a?.subagentInfo?.parentComposerId && a?.subagentInfo?.parentBubbleId) {
      const c = a.subagentInfo.parentBubbleId,
        l = this.composerDataService.getHandleIfLoaded(a.subagentInfo.parentComposerId),
        h = (l ? this.composerDataService.getComposerBubble(l, c) : void 0)?.toolFormerData?.toolCallId,
        p = l ? this.composerDataService.getToolFormer(l) : void 0;
      if (p && h) return p.addPendingDecision(c, t, h, g => {
        i(g), g ? this.acceptToolCall(n) : this.rejectToolCall(n);
      }, r);
    }
    return this.setPendingDecisions(c => ({
      userInteractionBubbleIds: [...c.userInteractionBubbleIds, e],
      pendingDecisions: {
        ...c.pendingDecisions,
        [e]: {
          decide: i,
          toolCallId: n,
          clientSideTool: t,
          accept: () => this.acceptToolCall(n),
          reject: () => this.rejectToolCall(n),
          blocking: r,
          startedAt: Date.now()
        }
      }
    })), this.composerUtilsService.runCapabilitiesForProcess(this.getComposerHandle(), "add-pending-action", {
      composerId: this.composerId,
      humanBubbleId: "",
      parentSpanCtx: oee
    }).catch(c => {
      this._structuredLogService.error("composer", "Failed to run add-pending-action capabilities", c instanceof Error ? c : new Error(String(c)), {
        composerId: this.composerId,
        toolCallId: n
      });
    }), t === ct.SWITCH_MODE && (this.switchModeTimeouts.has(n) || this.switchModeTimeouts.set(n, nl(() => {
      const c = this.pendingDecisions().pendingDecisions;
      Object.values(c).some(u => u.toolCallId === n) && this.rejectToolCall(n, {
        skipReason: "timeout"
      }), this.switchModeTimeouts.deleteAndDispose(n);
    }, t8S))), t === ct.MCP_AUTH && !this.isMcpAuthBlockingEnabled() && (this.mcpAuthTimeouts.has(n) || this.mcpAuthTimeouts.set(n, nl(() => {
      const c = this.pendingDecisions().pendingDecisions;
      Object.values(c).some(u => u.toolCallId === n) && !this.isMcpAuthBlockingEnabled() && this.rejectToolCall(n, {
        skipReason: "timeout"
      }), this.mcpAuthTimeouts.deleteAndDispose(n);
    }, Rhm))), () => {
      this.setPendingDecisions(c => {
        const {
            userInteractionBubbleIds: l,
            pendingDecisions: u
          } = c,
          {
            [e]: h,
            ...p
          } = u;
        return {
          userInteractionBubbleIds: l.filter(g => g !== e),
          pendingDecisions: p
        };
      });
    };
  }
  getPendingDecisionBubbleIdForToolCall(e) {
    return Object.entries(this.pendingDecisions().pendingDecisions).find(([, t]) => t.toolCallId === e)?.[0];
  }
  getBubbleIdsByToolCallId(e) {
    const t = this.getComposerHandleIfLoaded();
    return t ? QFh(xl(t.data.fullConversationHeadersOnly), e) : [];
  }
  removePendingDecisionForToolCall(e) {
    const t = Object.entries(this.pendingDecisions().pendingDecisions).find(([, i]) => i.toolCallId === e);
    if (!t) return;
    const [n] = t;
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
  decisionBubbleIdForToolCall(e) {
    return this.getPendingDecisionBubbleIdForToolCall(e) ?? this.getBubbleIdByToolCallId(e);
  }
  acceptToolCall(e) {
    this.switchModeTimeouts.deleteAndDispose(e), this.mcpAuthTimeouts.deleteAndDispose(e);
    const t = this.decisionBubbleIdForToolCall(e),
      n = t ? this.pendingDecisions().pendingDecisions[t] : void 0;
    if (t) {
      const i = this.getBubbleData(t);
      i?.tool === ct.MCP || i?.tool === ct.CALL_MCP_TOOL || i?.tool === ct.MCP_AUTH ? this.setBubbleData(t, {
        userDecision: "accepted",
        status: "loading",
        additionalData: {
          status: "loading"
        }
      }) : this.setBubbleData(t, {
        userDecision: "accepted"
      }), this.toolCallHumanReviewService.getReviewModelForBubble(this.getComposerHandle(), t)?.completeWithRunAction();
    }
    if (n && t) {
      const i = t;
      n.decide(!0), this.setPendingDecisions(r => {
        const {
            userInteractionBubbleIds: s,
            pendingDecisions: o
          } = r,
          {
            [i]: a,
            ...c
          } = o;
        return {
          userInteractionBubbleIds: s.filter(l => l !== i),
          pendingDecisions: c
        };
      });
    }
  }
  rejectToolCall(e, t) {
    this.switchModeTimeouts.deleteAndDispose(e), this.mcpAuthTimeouts.deleteAndDispose(e);
    const n = this.decisionBubbleIdForToolCall(e),
      i = n ? this.pendingDecisions().pendingDecisions[n] : void 0;
    if (i && n) {
      const r = n;
      i.decide(!1), this.setPendingDecisions(s => {
        const {
            userInteractionBubbleIds: o,
            pendingDecisions: a
          } = s,
          {
            [r]: c,
            ...l
          } = a;
        return {
          userInteractionBubbleIds: o.filter(u => u !== r),
          pendingDecisions: l
        };
      });
    }
    if (n) {
      const r = this.getComposerHandleIfLoaded(),
        s = this.getBubbleData(n);
      s?.tool === ct.MCP || s?.tool === ct.CALL_MCP_TOOL || s?.tool === ct.MCP_AUTH ? (this.setBubbleData(n, {
        userDecision: "rejected",
        status: "cancelled",
        additionalData: {
          status: "cancelled",
          skipReason: t?.skipReason
        }
      }), (r ? this.toolCallHumanReviewService.getMCPReviewModelForBubble(r, n) : void 0)?.reset(), !i && s?.tool !== ct.MCP_AUTH && this.cancel()) : s?.tool === ct.RUN_TERMINAL_COMMAND_V2 ? (this.setBubbleData(n, {
        userDecision: "rejected",
        status: "cancelled",
        additionalData: {
          ...s.additionalData,
          status: "cancelled"
        }
      }), (r ? this.toolCallHumanReviewService.getTerminalReviewModelForBubble(r, n) : void 0)?.reset()) : s?.tool === ct.EDIT_FILE || s?.tool === ct.EDIT_FILE_V2 ? (this.setBubbleData(n, {
        userDecision: "rejected",
        status: "cancelled"
      }), (r ? this.toolCallHumanReviewService.getEditReviewModelForBubble(r, n) : void 0)?.reset()) : s?.tool === ct.ASK_QUESTION ? (i || !ADo(s)) && this.setBubbleData(n, {
        userDecision: "rejected",
        status: "cancelled",
        additionalData: {
          ...s.additionalData,
          status: "cancelled",
          skipReason: t?.skipReason
        }
      }) : s?.tool === ct.WEB_FETCH ? (this.setBubbleData(n, {
        userDecision: "rejected",
        status: "cancelled"
      }), (r ? this.toolCallHumanReviewService.getWebFetchReviewModelForBubble(r, n) : void 0)?.reset()) : s?.tool === ct.SWITCH_MODE ? this.setBubbleData(n, {
        userDecision: "rejected",
        status: "cancelled",
        additionalData: {
          ...s.additionalData,
          skipReason: t?.skipReason
        }
      }) : this.setBubbleData(n, {
        userDecision: "rejected",
        status: "cancelled"
      });
    }
  }
  rejectPendingDecisionForBubbleId(e) {
    const t = this.pendingDecisions().pendingDecisions[e];
    t && this.rejectToolCall(t.toolCallId, {
      skipReason: "user"
    });
  }
  skipBlockingAskQuestionsForUserSubmit(e) {
    if (e?.isResume || e?.conversationActionOverride) return this.askQuestionIdsSkippedForInFlightSubmit = void 0, [];
    const t = this.getComposerHandleIfLoaded();
    if (!t) return [];
    const n = this.composerDataService.getComposerData(t);
    if (!n) return [];
    const i = this.collectBlockingAskQuestionToolCallIds();
    if (!n.createdFromBackgroundAgent?.bcId) for (const s of this.getOrphanedPendingAskQuestionToolCallIds()) this.rejectToolCall(s, {
      skipReason: "user"
    });
    for (const s of i) {
      const o = this.getBubbleIdByToolCallId(s),
        a = o ? this.getBubbleData(o) : void 0;
      o && a?.tool === ct.ASK_QUESTION && this.setBubbleData(o, {
        additionalData: {
          ...a.additionalData,
          status: "cancelled",
          skipReason: "user"
        }
      });
    }
    return this.askQuestionIdsSkippedForInFlightSubmit = i.length > 0 ? i : void 0, i;
  }
  rejectAskQuestionsSkippedForUnsentSubmit(e) {
    if (this.askQuestionIdsSkippedForInFlightSubmit === e) {
      this.askQuestionIdsSkippedForInFlightSubmit = void 0;
      for (const t of e) this.rejectToolCall(t, {
        skipReason: "user"
      });
    }
  }
  takeAskQuestionIdsSkippedForInFlightSubmit() {
    const e = this.askQuestionIdsSkippedForInFlightSubmit;
    return this.askQuestionIdsSkippedForInFlightSubmit = void 0, e;
  }
  collectBlockingAskQuestionToolCallIds(e) {
    const t = [];
    for (const [n, i] of Object.entries(this.pendingDecisions().pendingDecisions)) {
      if (!i.blocking) continue;
      this.getBubbleData(n)?.tool === ct.ASK_QUESTION ? t.push(i.toolCallId) : e?.rejectOtherBlocking && this.rejectToolCall(i.toolCallId);
    }
    return t;
  }
  rejectAllPendingUserDecisions() {
    const e = new Set([...Object.values(this.pendingDecisions().pendingDecisions).map(r => r.toolCallId), ...this.getOrphanedPendingAskQuestionToolCallIds()]),
      t = this.composerDataService.getComposerData(this.getComposerHandle()),
      n = t?.subagentInfo?.parentComposerId,
      i = t?.subagentInfo?.parentBubbleId;
    if (n && i) {
      const r = this.composerDataService.getHandleIfLoaded(n);
      (r ? this.composerDataService.getToolFormer(r) : void 0)?.rejectPendingDecisionForBubbleId(i);
    }
    for (const r of e) this.rejectToolCall(r, {
      skipReason: "user"
    });
  }
  getPendingUserDecisionGroup() {
    return () => {
      const e = this.pendingDecisions(),
        t = [...e.userInteractionBubbleIds].reverse();
      if (t.length === 0) {
        const r = this.getLatestAnswerableAskQuestionDecision(e);
        return r ? [r] : [];
      }
      const n = t.map(r => e.pendingDecisions[r]).filter(r => r !== void 0 && r.clientSideTool === ct.RUN_TERMINAL_COMMAND_V2);
      if (n.length > 0) return n;
      const i = [];
      for (const r of t) {
        const s = e.pendingDecisions[r];
        if (s) if (i.length === 0 || this.areToolsSimilar(i[i.length - 1].clientSideTool, s.clientSideTool)) i.push(s);else break;
      }
      return i;
    };
  }
  getLatestAnswerableAskQuestionDecision(e) {
    const t = this.getComposerHandleIfLoaded();
    if (!t) {
      this._latestAnswerableAskCache = void 0;
      return;
    }
    const n = this.composerDataService.getComposerDataVersion(t),
      i = this._latestAnswerableAskCache;
    if (i !== void 0 && i.pendingDecisions === e && i.dataVersion === n) return this.trackAskQuestionStatus(i.surfacedBubble), i.result;
    const {
      result: r,
      surfacedBubble: s
    } = yr(() => this.computeLatestAnswerableAskQuestionDecision(t));
    return this.trackAskQuestionStatus(s), this._latestAnswerableAskCache = n === void 0 ? void 0 : {
      pendingDecisions: e,
      dataVersion: n,
      result: r,
      surfacedBubble: s
    }, r;
  }
  trackAskQuestionStatus(e) {
    const t = e?.toolFormerData;
    t?.tool === ct.ASK_QUESTION && t.additionalData?.status;
  }
  getOrphanedPendingAskQuestionToolCallIds() {
    const e = new Set(Object.values(this.pendingDecisions().pendingDecisions).map(n => n.toolCallId)),
      t = [];
    for (const n of this.composerDataService.getLoadedConversation(this.getComposerHandle())) {
      const i = n.toolFormerData;
      if (i?.tool !== ct.ASK_QUESTION || i.status === "loading") continue;
      const r = i.toolCallId;
      !r || e.has(r) || (i.additionalData?.status ?? "pending") === "pending" && Bit(this, n.bubbleId, r) && t.push(r);
    }
    return t;
  }
  computeLatestAnswerableAskQuestionDecision(e) {
    const t = Bir(e);
    if (!t?.bubbleData.params) return {
      result: void 0,
      surfacedBubble: void 0
    };
    const {
      toolCallId: n
    } = t;
    return {
      result: {
        blocking: !0,
        decide: () => {},
        accept: () => this.acceptToolCall(n),
        reject: () => this.rejectToolCall(n, {
          skipReason: "user"
        }),
        toolCallId: n,
        clientSideTool: ct.ASK_QUESTION,
        startedAt: 0
      },
      surfacedBubble: this.composerDataService.getComposerBubble(e, t.bubbleId)
    };
  }
  getIsBlockingUserDecision() {
    return this._isBlockingUserDecision;
  }
  restorePendingDecisionsForUnansweredQuestionnaires() {}
  handleToolResult(e, t, n = !0) {
    const i = this.getBubbleIdByToolCallId(t);
    if (!i) return;
    const r = this.getBubbleData(i);
    r && (n && this.clearShowCancelAndResume(), bh(() => this._handleToolResultInner(e, r, i, n)));
  }
  _handleToolResultInner(e, t, n, i) {
    if (e.tool === t.tool && e.result.value !== void 0) {
      let r = e.result.value;
      if (t.tool === ct.ASK_QUESTION) {
        const s = r && typeof r == "object" && "isAsync" in r ? r.isAsync : !1;
        if (t.result) {
          const o = t.result,
            a = r;
          if (o && typeof o == "object" && "answers" in o && a && typeof a == "object" && "answers" in a) {
            const c = o,
              l = a,
              u = uae(c),
              h = uae(l);
            u && !h && (r = o);
          }
        }
        if (i && s) {
          this.setBubbleData(n, {
            status: "completed",
            additionalData: {
              status: "pending"
            },
            attachments: e.attachments ?? t.attachments
          });
          return;
        }
      }
      if (t.tool === ct.TODO_WRITE && i && e.result.value && typeof e.result.value == "object" && "finalTodos" in e.result.value) {
        const o = e.result.value.finalTodos;
        if (o && Array.isArray(o)) {
          const a = this.composerDataService.getComposerData(this.getComposerHandle());
          if (a) {
            const c = a.todos || [],
              l = e8S(c, o),
              u = c.map(b => new Dx({
                id: b.id,
                content: b.content,
                status: b.status,
                dependencies: b.dependencies || []
              }));
            e.result.value.initialTodos = u, l !== a.todos && this.composerDataService.updateComposerData(this.getComposerHandle(), {
              todos: l
            });
            const h = this.composerDataService.getComposerData(this.getComposerHandle());
            let p = !1,
              g,
              f;
            if (h) {
              const b = h.fullConversationHeadersOnly.findIndex(y => y.bubbleId === n);
              if (b !== -1) for (let y = b - 1; y >= 0; y--) {
                const w = h.fullConversationHeadersOnly[y]?.bubbleId;
                if (!w) continue;
                const E = h.conversationMap[w];
                if (E?.type === kr.HUMAN) {
                  if (f = w, p = E.isPlanExecution === !0, p && E.planUri) try {
                    g = gZ(E.planUri);
                  } catch {}
                  break;
                }
              }
            }
            const v = new Map();
            for (const b of l) {
              const y = c.find(w => w.id === b.id);
              (p || y && y.status !== b.status) && v.set(b.id, b.status);
            }
            v.size > 0 && this.composerPlanService.syncTodoUpdatesToFile(a.composerId, v, g).catch(b => {
              this._composerLogService.error("[ToolFormer] Failed to sync todo updates to plan file:", b);
            });
          }
        }
      }
      if (t.tool === ct.FETCH_RULES && i && t.result === void 0) {
        const s = r;
        if (s?.rules.length) for (const [o, a, c] of ZIh(s.rules)) this.analyticsService.trackEvent("rules.attached", {
          source: "tool",
          origin: o,
          plugin: a,
          marketplace: c
        });
      }
      if (t.tool === ct.READ_FILE_V2 && r.images.length > 0 && (r = new JPe({
        ...r,
        images: []
      })), t.tool === ct.MCP && i) {
        const s = t.userDecision === "rejected";
        let o = !1;
        if (r && typeof r == "object" && "result" in r) try {
          const a = JSON.parse(r.result);
          o = a?.rejected === !0 || a?.skipped === !0;
        } catch {}
        if (!s && !o) t.status === "cancelled" ? this.setBubbleData(n, {
          result: r,
          status: "cancelled",
          additionalData: {
            status: "cancelled"
          },
          attachments: e.attachments ?? t.attachments
        }) : this.setBubbleData(n, {
          result: r,
          status: "completed",
          additionalData: {
            status: "success"
          },
          attachments: e.attachments ?? t.attachments
        });else {
          const a = t.additionalData || {};
          this.setBubbleData(n, {
            result: r,
            status: "completed",
            additionalData: a,
            attachments: e.attachments ?? t.attachments
          });
        }
      } else if (t.tool === ct.ASK_QUESTION) {
        const s = i ? "completed" : t.status;
        this.setBubbleData(n, {
          result: r,
          status: s,
          additionalData: t.additionalData,
          attachments: e.attachments ?? t.attachments
        });
      } else {
        const s = i ? "completed" : t.status;
        if (t.tool === ct.TODO_WRITE && e.result.case === "todoWriteResult") {
          if (t.result && "initialTodos" in t.result && Array.isArray(t.result.initialTodos)) e.result.value.initialTodos = t.result.initialTodos;else if (!e.result.value.initialTodos || e.result.value.initialTodos.length === 0) {
            const o = this.composerDataService.getComposerData(this.getComposerHandle());
            if (o) {
              const a = o.todos || [];
              e.result.value.initialTodos = a.map(c => new Dx({
                id: c.id,
                content: c.content,
                status: c.status,
                dependencies: c.dependencies || []
              }));
            }
          }
        }
        if (t.tool === ct.RIPGREP_RAW_SEARCH && i) {
          const o = e.result.value,
            a = ugo(o, t.params);
          if (a) {
            this.setBubbleData(n, {
              result: void 0,
              status: s,
              additionalData: a,
              attachments: e.attachments ?? t.attachments,
              ...(t.toolCall ? {
                toolCall: yKi(t.toolCall)
              } : {})
            });
            return;
          }
        }
        this.setBubbleData(n, {
          result: e.result.value,
          status: s,
          attachments: e.attachments ?? t.attachments
        });
      }
    } else if (t.tool === ct.MCP ? this.setBubbleData(n, {
      status: "error",
      error: e.error,
      additionalData: {
        status: "error"
      }
    }) : t.tool === ct.GET_MCP_TOOLS ? this.setBubbleData(n, {
      error: e.error
    }) : this.setBubbleData(n, {
      status: "error",
      error: e.error
    }), e.tool !== t.tool) throw new iKi({
      clientVisibleErrorMessage: "Invalid tool result",
      modelVisibleErrorMessage: "Invalid tool result",
      actualErrorMessage: "Invalid tool result"
    });
  }
  handleToolError(e) {
    const t = this.composerDataService.getLoadedConversation(this.getComposerHandle());
    for (const n of t) n.toolFormerData?.status !== "completed" && this.setBubbleData(n.bubbleId, {
      additionalData: {
        status: "error"
      }
    });
  }