var pGc = class extends lie {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(t, {}, n), this.composerEventService = i, this.composerChatService = r, this.configurationService = s, this.composerContextService = o, this.gitActionStatusService = a, this.composerAgentService = l, this.experimentService = c, this.backgroundComposerDataService = u, this.structuredLogService = d, this.priority = 100, this.type = lo.QUEUING, this.name = ons[lo.QUEUING], this.schema = {}, this.inFlightDispatchItemIds = new Set(), this.steerGateExposureLogged = !1, this.steerDegradedRunIds = new Set(), this.steerEscalatedRunIds = new Set(), this.queueMessageDefaultBehavior = this.configurationService.getValue(dW), this.queueManualSendBehavior = this.configurationService.getValue(xAe), this._register(this.configurationService.onDidChangeConfiguration(h => {
      h.affectsConfiguration(dW) && (this.queueMessageDefaultBehavior = this.configurationService.getValue(dW)), h.affectsConfiguration(xAe) && (this.queueManualSendBehavior = this.configurationService.getValue(xAe));
    })), this.discardOrphanedDispatchRows(), this.reconcileSteerItemsWhenIdle(), this._register(this.composerEventService.onDidFinishStreamChatForWorkspace(h => {
      h.composerId === this.composerId && (h.isAborted || h.isErrored) && (this.reconcileOngoingGitActionFromQueue(), this.reconcileSteerItemsWhenIdle());
    }));
  }
  getQueueItems() {
    return this.composerDataService.getHandleIfLoaded(this.composerId)?.data?.queueItems ?? [];
  }
  setQueueItems(t) {
    const e = this.composerDataService.getHandleIfLoaded(this.composerId);
    e && (this.composerDataService.updateComposerData(e, {
      queueItems: t
    }), this.composerDataService.manuallyPersistComposer(this.composerId));
  }
  toComposerQueueItem(t) {
    const e = t.simulatedMsgReason,
      n = Vls(t.diffTabGitAction);
    return {
      id: t.id,
      query: t.query,
      delivery: t.delivery,
      extras: {
        richText: t.richText,
        contextOverride: t.contextOverride,
        checkoutToBranch: t.checkoutToBranch,
        skipFocusAfterSubmission: t.skipFocusAfterSubmission,
        modelOverride: t.modelOverride,
        maxModeOverride: t.maxModeOverride,
        unifiedModeOverride: t.unifiedModeOverride,
        ...(n !== void 0 && {
          diffTabGitAction: n
        }),
        ...(e !== void 0 && e !== Ou.UNSPECIFIED && {
          simulatedMsgReason: e
        }),
        ...(t.sentByVoiceCall === !0 && {
          sentByVoiceCall: !0
        }),
        ...(t.preservesDraft === !0 && {
          _internalPreserveDraft: !0
        }),
        ...(t.simulatedMessageMetadata !== void 0 && {
          simulatedMessageMetadata: t.simulatedMessageMetadata
        }),
        queuedAtMs: t.queuedAtMs
      }
    };
  }
  toSerializedQueueItem(t, e) {
    const n = t.extras.simulatedMsgReason;
    return {
      id: e,
      query: t.query,
      richText: t.extras.richText,
      contextOverride: t.extras.contextOverride,
      checkoutToBranch: t.extras.checkoutToBranch,
      skipFocusAfterSubmission: t.extras.skipFocusAfterSubmission,
      modelOverride: t.extras.modelOverride,
      maxModeOverride: t.extras.maxModeOverride,
      unifiedModeOverride: t.extras.unifiedModeOverride,
      ...(t.extras.diffTabGitAction !== void 0 && {
        diffTabGitAction: t.extras.diffTabGitAction
      }),
      ...(n !== void 0 && n !== Ou.UNSPECIFIED && {
        simulatedMsgReason: n
      }),
      ...(t.extras.sentByVoiceCall === !0 && {
        sentByVoiceCall: !0
      }),
      ...(t.extras._internalPreserveDraft === !0 && {
        preservesDraft: !0
      }),
      ...(t.extras.simulatedMessageMetadata !== void 0 && {
        simulatedMessageMetadata: t.extras.simulatedMessageMetadata
      }),
      queuedAtMs: t.extras.queuedAtMs ?? Date.now()
    };
  }
  getKeybinding(t) {
    switch (t) {
      case "stop-and-send":
        switch (this.queueMessageDefaultBehavior) {
          case "stop-and-send":
            return " \u23CE";
          case "send":
          case "queue":
          case "steer":
            return vr ? " \u2318\u23CE" : " Ctrl\u23CE";
        }
        break;
      case "send":
      case "queue":
      case "steer":
        {
          switch (this.queueMessageDefaultBehavior) {
            case "stop-and-send":
              return vr ? " \u2318\u23CE" : " Ctrl\u23CE";
            case "send":
            case "queue":
            case "steer":
              return " \u23CE";
          }
          break;
        }
      default:
        return "";
    }
  }
  getQueueMessageBehavior(t) {
    const e = Bgl({
      newMessageBehavior: this.queueMessageDefaultBehavior,
      manualSendBehavior: this.queueManualSendBehavior,
      isAlternate: t !== void 0 && JRn(t)
    });
    return {
      behavior: e.behavior,
      isModifierOverride: e.isAlternate
    };
  }
  async onStartSubmitChatReturnShouldStop(t) {
    if (t.submitChatProps.extra?.ignoreQueuing) return {
      shouldStop: !1,
      reason: "Ignore queuing"
    };
    const e = t.submitChatProps.extra?.modifierKeyStatus,
      n = this.getQueueMessageBehavior(e),
      i = n.isModifierOverride,
      r = this.composerDataService.getHandleIfLoaded(this.composerId),
      s = r?.data,
      o = t.submitChatProps.extra?.simulatedMsgReason !== void 0,
      a = t.submitChatProps.extra?._internalPreserveDraft === !0,
      l = t.submitChatProps.extra?.preferSteer === !0 && !i,
      c = ZRf({
        newMessageBehavior: this.queueMessageDefaultBehavior,
        manualSendBehavior: this.queueManualSendBehavior,
        isAlternate: i,
        isSimulatedSubmission: o,
        isSteeringAvailable: (n.behavior === "steer" || l) && this.isSteeringAvailable(),
        preferSteerForPrimary: l,
        mustPreserveQueue: this.isSummarizationGenerationInFlight()
      }),
      u = t.submitChatProps.extra?.simulatedMsgReason;
    if (zCi(u) && this.gitActionStatusService.setOngoingGitAction(this.composerId, u, {
      prUrl: Kls(t.submitChatProps.extra?.diffTabGitAction)
    }), c === "stop-and-send" && e !== void 0) {
      const g = s && !a ? HV(s) : void 0;
      return g && r && (this.removeFromQueue(g.targetId), this.clearEditingState(r)), {
        shouldStop: !1,
        reason: "Stop and send"
      };
    }
    if (t.submitChatProps.extra?.bubbleId) return {
      shouldStop: !1,
      reason: "Bubble ID found"
    };
    if (!s) return {
      shouldStop: !1,
      reason: "Composer not found"
    };
    const d = this.getQueueItems(),
      h = this.composerDataService.getIsBlockingUserDecision(r),
      p = ERi(r) !== void 0;
    if ((h || p) && d.length === 0) return {
      shouldStop: !1,
      reason: "Waiting for user decision and no items in queue"
    };
    const f = a ? void 0 : HV(s);
    if (s.status === "generating") {
      const g = t.submitChatProps.extra?.modelOverride ?? s.modelConfig?.modelName,
        _ = t.submitChatProps.extra?.maxModeOverride ?? s.modelConfig?.maxMode,
        b = t.submitChatProps.extra?.unifiedModeOverride ?? s.unifiedMode,
        y = t.submitChatProps.extra?.contextOverride ?? s.context,
        S = {
          query: t.submitChatProps.text,
          extras: {
            ...(t.submitChatProps.extra ?? {}),
            contextOverride: SS(y),
            modelOverride: g,
            maxModeOverride: _,
            unifiedModeOverride: b
          }
        },
        k = f ? this.requeueEditedItem(f, S) : this.addToQueue(S);
      return a || this.clearInputAfterQueueCapture(r), c === "steer" && k !== void 0 && (await this.promoteQueueItemToSteer(k)), {
        shouldStop: !0,
        reason: f ? "Re-queuing edited item" : "Composer is generating"
      };
    }
    return f ? (this.removeFromQueue(f.targetId), this.clearEditingState(r), {
      shouldStop: !1,
      reason: "Submitting edited queue item"
    }) : d.length === 0 ? {
      shouldStop: !1,
      reason: "No items in queue"
    } : {
      shouldStop: !1,
      reason: "No reason to stop"
    };
  }
  async onChatStreamFinished(t) {
    this.isFinishedTurnDiffTabGitAction(t) && this.gitActionStatusService.clearAllOngoingGitActions(this.composerId), this.holdQueuedDiffTabGitActions(), this.tryDispatchNextQueueItem();
  }
  async onComposerDone(t) {
    this.reconcileOngoingGitActionFromQueue(), this.reconcileSteerItemsWhenIdle();
  }
  holdQueuedDiffTabGitActions() {
    for (const t of this.getQueueItems()) zCi(t.simulatedMsgReason) && this.gitActionStatusService.setOngoingGitAction(this.composerId, t.simulatedMsgReason, {
      prUrl: Kls(t.diffTabGitAction)
    });
  }
  isFinishedTurnDiffTabGitAction(t) {
    const e = this.getComposerHandleIfLoaded();
    if (!e || !t.humanBubbleId) return !1;
    const n = this.composerDataService.getComposerBubble(e, t.humanBubbleId)?.simulatedMsgReason;
    return zCi(n);
  }
  reconcileOngoingGitActionFromQueue() {
    this.gitActionStatusService.clearAllOngoingGitActions(this.composerId), this.holdQueuedDiffTabGitActions();
  }
  getSteerableCloudBcId(t) {
    if (t === void 0 || t.conversationActionManager !== void 0) return;
    const e = mG(t) ? t.createdFromBackgroundAgent?.bcId : void 0;
    return e === void 0 ? void 0 : this.backgroundComposerDataService.data.backgroundComposers.find(i => i.bcId === e)?.status === Io.RUNNING ? e : void 0;
  }
  isSteeringFeatureEnabled() {
    return this.experimentService.checkFeatureGate("agent_context_injection", {
      disableExposureLog: !0
    });
  }
  isSteerQueuedMessagesPreferred() {
    return this.queueManualSendBehavior === "steer";
  }
  isSteeringAvailable() {
    const t = this.getComposerHandleIfLoaded(),
      e = t ? this.composerDataService.getComposerData(t) : void 0,
      n = !this.isSummarizationGenerationInFlight() && (e?.status === "generating" && e.conversationActionManager instanceof Gze && !this.steerDegradedRunIds.has(e.conversationActionManager.getGenerationUUID()) || this.getSteerableCloudBcId(e) !== void 0);
    return n && !this.steerGateExposureLogged ? (this.steerGateExposureLogged = !0, this.experimentService.checkFeatureGate("agent_context_injection", {
      disableExposureLog: !1
    })) : n && this.experimentService.checkFeatureGate("agent_context_injection", {
      disableExposureLog: !0
    });
  }
  async sendQueueItemPreferringSteer(t) {
    if (this.isSteeringAvailable() && (await this.promoteQueueItemToSteer(t))) return;
    const e = this.getQueueItems().find(n => n.id === t && YFe(n));
    e !== void 0 && (await this.submitQueueItem(this.toComposerQueueItem(e)));
  }
  async promoteFirstQueueItemToSteer() {
    const t = kis(this.getQueueItems());
    return t ? this.promoteQueueItemToSteer(t.id) : !1;
  }
  async handleEmptyPromptEnter() {
    const t = this.getQueueItems();
    return t.length === 0 ? !1 : (t[0]?.delivery !== void 0 || this.isSteerQueuedMessagesPreferred() && this.isSteeringAvailable() && (await this.promoteFirstQueueItemToSteer()) || (await this.submitFirstQueueItem()), !0);
  }
  async promoteQueueItemToSteer(t) {
    if (!this.isSteeringAvailable()) return this.structuredLogService.warn("composer", "Steer promotion refused: steering unavailable at click time", {
      itemId: t
    }), !1;
    const e = this.getComposerHandleIfLoaded();
    if (!e) return this.structuredLogService.warn("composer", "Steer promotion refused: composer not loaded", {
      itemId: t
    }), !1;
    const n = this.composerDataService.getComposerData(e),
      i = this.getSteerableCloudBcId(n);
    if (i !== void 0) {
      const l = this.getQueueItems().find(u => u.id === t && YFe(u));
      if (!l || n?.editingQueueItemId === l.id || this.isSummarizationGenerationInFlight()) return this.structuredLogService.warn("composer", "Cloud steer promotion refused", {
        itemId: t,
        bcId: i,
        itemFound: l !== void 0,
        editing: n?.editingQueueItemId === l?.id,
        summarizing: this.isSummarizationGenerationInFlight()
      }), !1;
      this.structuredLogService.info("composer", "Cloud steer promotion dispatching", {
        itemId: t,
        bcId: i
      });
      const c = this.toComposerQueueItem(l);
      this.setItemDelivery(c.id, {
        kind: "promoting_to_steer",
        injectionId: c.id,
        expectedRunId: "",
        messageId: c.id
      });
      try {
        await this.composerChatService.appendQueuedHumanMessage(e, c.query, {
          ...c.extras,
          bubbleId: c.id,
          steerIntent: !0
        }), await this.composerChatService.submitChatMaybeAbortCurrent(this.composerId, c.query, {
          ...c.extras,
          ignoreQueuing: !0,
          skipClearInput: !0,
          isAutoQueuedDispatch: !0,
          steerIntent: !0,
          forceBubbleId: c.id
        });
      } catch (u) {
        return this.removeOptimisticSteerBubble(c.id), this.structuredLogService.warn("composer", "Cloud steer dispatch failed; keeping item queued", {
          itemId: t,
          bcId: i,
          error: u instanceof Error ? u.message : String(u)
        }), this.setItemDelivery(c.id, void 0), !1;
      }
      return this.removeFromQueue(c.id), !0;
    }
    const r = n?.conversationActionManager;
    if (n?.status !== "generating" || !(r instanceof Gze) || this.isSummarizationGenerationInFlight()) return !1;
    const s = r.getGenerationUUID();
    if (n.chatGenerationUUID !== s) return !1;
    const o = this.getQueueItems().find(l => l.id === t && YFe(l));
    if (!o || n.editingQueueItemId === o.id) return !1;
    const a = xi();
    this.setItemDelivery(o.id, {
      kind: "promoting_to_steer",
      injectionId: o.id,
      expectedRunId: s,
      messageId: a
    });
    try {
      await this.composerChatService.appendQueuedHumanMessage(e, o.query, {
        richText: o.richText,
        contextOverride: o.contextOverride,
        unifiedModeOverride: o.unifiedModeOverride,
        bubbleId: a,
        steerIntent: !0,
        sentByVoiceCall: o.sentByVoiceCall
      });
    } catch {}
    try {
      const l = {
          context: o.contextOverride,
          text: o.query
        },
        c = this.composerAgentService.getResourceAccessor(this.composerId)?.get(gPe),
        [u, d] = await Promise.all([this.composerAgentService.buildComposerSelectedContext(Yp(), e, {
          bubble: l,
          diffTabGitAction: Vls(o.diffTabGitAction),
          disableIdeState: !0
        }), c?.execute(Yp(), new Utt({})).catch(() => {}) ?? Promise.resolve(void 0)]),
        h = d?.result.case === "success" ? d.result.value.requestContext : void 0,
        p = this.composerDataService.getComposerData(e);
      if (p?.status !== "generating" || p.chatGenerationUUID !== s || p.conversationActionManager !== r) return this.removeOptimisticSteerBubble(a), this.setItemDelivery(o.id, void 0), !1;
      const f = new FI({
        action: {
          case: "injectContextAction",
          value: new evn({
            injectionId: o.id,
            expectedRunId: s,
            payload: {
              case: "userContext",
              value: new DTr({
                userMessage: new Qk({
                  text: o.query,
                  richText: o.richText,
                  messageId: a,
                  selectedContext: u,
                  mode: ZCe(o.unifiedModeOverride ?? p.unifiedMode),
                  sentByVoiceCall: o.sentByVoiceCall
                }),
                requestContext: h
              })
            }
          })
        }
      });
      try {
        await r.submitConversationAction(f);
      } catch {
        try {
          await r.submitConversationAction(f);
        } catch {
          return !1;
        }
      }
      return !0;
    } catch {
      return this.removeOptimisticSteerBubble(a), this.setItemDelivery(o.id, void 0), !1;
    }
  }
  applyContextInjectionAck(t, e) {
    const n = this.getQueueItems().find(r => rKi(r)?.injectionId === t),
      i = n === void 0 ? void 0 : rKi(n);
    if (!(!n || !i)) switch (A2k(e)) {
      case "confirm_steering":
        this.setItemDelivery(n.id, {
          ...i,
          kind: "steer",
          state: "queued"
        });
        break;
      case "complete_delivered":
        {
          const r = this.getComposerHandleIfLoaded();
          r && this.composerDataService.getComposerBubble(r, i.messageId) === void 0 && this.composerChatService.appendQueuedHumanMessage(r, n.query, {
            richText: n.richText,
            contextOverride: n.contextOverride,
            unifiedModeOverride: n.unifiedModeOverride,
            bubbleId: i.messageId,
            steerIntent: !0
          }).catch(() => {}), this.removeFromQueue(n.id);
          break;
        }
      case "revert_to_followup":
        {
          if (e === "queued_for_next_turn" && (this.steerDegradedRunIds.add(i.expectedRunId), this.structuredLogService.info("composer", "Steer fell back to a queued follow-up; run marked steer-degraded", {
            injectionId: t,
            expectedRunId: i.expectedRunId
          })), this.removeOptimisticSteerBubble(i.messageId), this.setItemDelivery(n.id, void 0), e === "queued_for_next_turn") {
            const r = this.getComposerHandleIfLoaded(),
              s = r ? this.composerDataService.getComposerData(r) : void 0,
              o = this.getQueueItems().find(a => a.id === n.id);
            s?.status === "generating" && s.chatGenerationUUID === i.expectedRunId && !this.steerEscalatedRunIds.has(i.expectedRunId) && o !== void 0 && (this.steerEscalatedRunIds.add(i.expectedRunId), this.structuredLogService.info("composer", "Steer fell back mid-run; escalating to interrupt send-now", {
              injectionId: t,
              expectedRunId: i.expectedRunId
            }), this.submitQueueItem(this.toComposerQueueItem(o)).catch(a => {
              this.structuredLogService.warn("composer", "Interrupt escalation of a fallen-back steer failed", {
                itemId: n.id,
                error: a instanceof Error ? a.message : String(a)
              });
            }));
          }
          break;
        }
    }
  }
  removeOptimisticSteerBubble(t) {
    const e = this.getComposerHandleIfLoaded();
    e && this.composerDataService.getComposerBubble(e, t) !== void 0 && this.composerDataService.deleteComposerBubbles(e, [t]);
  }
  getSteerItemByMessageId(t) {
    return this.getQueueItems().find(e => rKi(e)?.messageId === t);
  }
  markSteerDeliveryConfirmed(t) {
    const e = this.getQueueItems().find(i => rKi(i)?.messageId === t),
      n = e === void 0 ? void 0 : rKi(e);
    e === void 0 || n === void 0 || n.serverConfirmed === !0 || this.setItemDelivery(e.id, {
      ...n,
      serverConfirmed: !0
    });
  }
  setItemDelivery(t, e) {
    const n = this.getQueueItems().map(i => i.id === t ? {
      ...i,
      delivery: e
    } : i);
    this.setQueueItems(n);
  }
  reconcileSteerItemsWhenIdle() {
    const t = this.getComposerHandleIfLoaded();
    if (!(!t || this.composerDataService.getComposerData(t)?.status === "generating")) for (const n of this.getQueueItems()) {
      if (n.delivery === void 0) continue;
      if (n.delivery.kind === "dispatching") {
        if (this.inFlightDispatchItemIds.has(n.id)) continue;
        this.discardOrphanedDispatchRow(n.id);
        continue;
      }
      R2k({
        serverConfirmed: n.delivery.serverConfirmed === !0
      }) === "complete" ? this.removeFromQueue(n.id) : (this.removeOptimisticSteerBubble(n.delivery.messageId), this.setItemDelivery(n.id, void 0));
    }
  }
  tryDispatchNextQueueItem() {
    const t = this.getComposerHandleIfLoaded();
    if (!t) return;
    this.reconcileSteerItemsWhenIdle();
    const e = this.composerDataService.getComposerData(t),
      n = this.getQueueItems(),
      i = qIb({
        composerStatus: e?.status,
        queueItems: n,
        editingQueueItemId: e?.editingQueueItemId,
        debugReproWaitingForUser: e !== void 0 && JLl(e)
      });
    i.shouldDispatch && this.dispatchQueueItemKeepingRowUntilOwned(this.toComposerQueueItem(i.item)).catch(r => {
      this.structuredLogService.warn("composer", "Queued dispatch bookkeeping failed", {
        composerId: this.composerId,
        itemId: i.item.id,
        error: r instanceof Error ? r.message : String(r)
      });
    });
  }
  isDebugReproWaitingAfterTurnEnds() {
    const t = this.getComposerHandleIfLoaded(),
      e = t ? this.composerDataService.getComposerData(t) : void 0;
    return e !== void 0 && JLl({
      unifiedMode: e.unifiedMode,
      status: e.status === "aborted" ? "aborted" : "completed",
      fullConversationHeadersOnly: e.fullConversationHeadersOnly,
      conversationMap: e.conversationMap
    });
  }
  retryDispatchHeldForDebugRepro() {
    const t = this.getComposerHandleIfLoaded(),
      e = t ? this.composerDataService.getComposerData(t) : void 0;
    if (e === void 0) return;
    const n = qIb({
      composerStatus: e.status,
      queueItems: this.getQueueItems(),
      editingQueueItemId: e.editingQueueItemId ?? HV(e)?.targetId,
      debugReproWaitingForUser: JLl({
        unifiedMode: "debug",
        status: e.status,
        fullConversationHeadersOnly: e.fullConversationHeadersOnly,
        conversationMap: e.conversationMap
      })
    });
    !n.shouldDispatch && n.heldForDebugRepro === !0 && this.tryDispatchNextQueueItem();
  }
  discardOrphanedDispatchRows() {
    for (const t of this.getQueueItems()) t.delivery?.kind === "dispatching" && !this.inFlightDispatchItemIds.has(t.id) && this.discardOrphanedDispatchRow(t.id);
  }
  discardOrphanedDispatchRow(t) {
    this.structuredLogService.warn("composer", "Discarding a queue row left by an interrupted dispatch", {
      composerId: this.composerId,
      itemId: t
    }), this.removeFromQueue(t);
  }
  async dispatchQueueItemKeepingRowUntilOwned(t) {
    let e = !1;
    this.inFlightDispatchItemIds.add(t.id);
    try {
      this.setItemDelivery(t.id, {
        kind: "dispatching",
        hostLock: !0
      }), await this.composerChatService.trySubmitQueuedItem(this.composerId, t.query, {
        ...t.extras,
        ignoreQueuing: !0,
        skipClearInput: !0,
        isAutoQueuedDispatch: !0
      }, () => {
        e = !0;
        try {
          this.removeFromQueue(t.id);
        } catch (n) {
          this.structuredLogService.warn("composer", "Failed to remove a dispatched queue row", {
            composerId: this.composerId,
            itemId: t.id,
            error: n instanceof Error ? n.message : String(n)
          });
        }
      }), e || (this.structuredLogService.warn("composer", "Queued dispatch never reached the transcript; keeping item queued", {
        composerId: this.composerId,
        itemId: t.id
      }), this.setItemDelivery(t.id, void 0));
    } catch (n) {
      this.structuredLogService.warn("composer", "Queued dispatch failed; keeping item queued", {
        composerId: this.composerId,
        itemId: t.id,
        ownedMessage: e,
        error: n instanceof Error ? n.message : String(n)
      }), e || this.setItemDelivery(t.id, void 0);
    } finally {
      this.retryRemovalOfDispatchedRow(t.id, e), this.inFlightDispatchItemIds.delete(t.id);
    }
    return e;
  }
  retryRemovalOfDispatchedRow(t, e) {
    if (!(!e || !this.getQueueItems().some(n => n.id === t))) try {
      this.removeFromQueue(t);
    } catch (n) {
      this.structuredLogService.warn("composer", "Retrying removal of a dispatched queue row failed", {
        composerId: this.composerId,
        itemId: t,
        error: n instanceof Error ? n.message : String(n)
      });
    }
  }
  async submitFirstQueueItem() {
    const t = kis(this.getQueueItems());
    t !== void 0 && (await this.submitQueueItem(this.toComposerQueueItem(t)));
  }
  async submitQueueItem(t) {
    const e = this.getQueueItems().find(n => n.id === t.id);
    t.delivery !== void 0 || e?.delivery !== void 0 || this.isSummarizationGenerationInFlight() || (await this.dispatchQueueItemKeepingRowUntilOwned(t));
  }
  saveEditedItemBackToQueue(t) {
    const e = this.getComposerHandleIfLoaded(),
      n = e ? HV(e.data) : void 0;
    !e || !n || (this.requeueEditedItem(n, t), this.clearInputAfterQueueCapture(e));
  }
  requeueEditedItem(t, e) {
    if (!this.isValidQueueItem(e)) return;
    const n = this.getQueueItems(),
      i = n.findIndex(o => o.id === t.targetId),
      r = this.toSerializedQueueItem(e, t.targetId),
      s = [...n];
    return i === -1 ? s.push(r) : s[i] = r, this.setQueueItems(s), t.targetId;
  }
  clearInputAfterQueueCapture(t) {
    const e = t.data.browserConnection;
    this.composerDataService.updateComposerData(t, {
      text: "",
      richText: "",
      browserConnection: e
    }), this.clearEditingState(t), this.composerContextService.resetContext(t), this.composerEventService.fireShouldForceText({
      composerId: this.composerId
    });
  }
  isSummarizationGenerationInFlight() {
    const t = this.getComposerHandleIfLoaded();
    if (!t) return !1;
    const e = this.composerDataService.getComposerData(t);
    if (e?.status !== "generating") return !1;
    const n = e.manualSummarization?.bubbleId;
    if (n === void 0) return !1;
    const i = e.generatingBubbleIds ?? [];
    return i.length > 0 && i.every(r => r === n);
  }
  addToQueue(t) {
    if (!this.isValidQueueItem(t)) return;
    const e = xi(),
      n = this.toSerializedQueueItem(t, e),
      i = this.getQueueItems();
    return this.setQueueItems([...i, n]), e;
  }
  getQueueItemsReactive() {
    return this.getQueueItems().map(t => this.toComposerQueueItem(t));
  }
  removeFromQueue(t, e) {
    const n = this.getQueueItems(),
      i = n.findIndex(a => a.id === t);
    if (i === -1) return;
    const r = n[i],
      s = [...n.slice(0, i), ...n.slice(i + 1)];
    this.setQueueItems(s);
    const o = this.composerDataService.getHandleIfLoaded(this.composerId);
    o?.data.editingQueueItemId === t && this.clearEditingState(o), e?.isUserDiscard && zCi(r.simulatedMsgReason) && (this.gitActionStatusService.clearOngoingGitAction(this.composerId, {
      prUrl: Kls(r.diffTabGitAction)
    }), this.holdQueuedDiffTabGitActions());
  }
  updateQueueItem(t, e) {
    const n = this.getQueueItems();
    n.some(i => i.id === t) && this.setQueueItems(n.map(i => i.id === t ? {
      ...i,
      ...e,
      sentByVoiceCall: void 0
    } : i));
  }
  reorderQueue(t, e) {
    const n = this.getQueueItems();
    if (t === e || t < 0 || t >= n.length || e < 0 || e > n.length) return;
    const i = [...n],
      [r] = i.splice(t, 1),
      s = e > t ? e - 1 : e;
    i.splice(s, 0, r), this.setQueueItems(i);
  }
  reorderQueueById(t, e, n) {
    const i = this.getQueueItems(),
      r = i.findIndex(a => a.id === t);
    if (r === -1) return;
    const s = [...i],
      [o] = s.splice(r, 1);
    if (e === null) n ? s.push(o) : s.unshift(o);else {
      const a = s.findIndex(l => l.id === e);
      if (a === -1) s.push(o);else {
        const l = n ? a + 1 : a;
        s.splice(l, 0, o);
      }
    }
    this.setQueueItems(s);
  }
  isValidQueueItem(t) {
    const e = t.query.trim() !== "",
      n = XCi(t.extras.contextOverride);
    return e || n;
  }
  clearEditingState(t) {
    this.composerDataService.updateComposerData(t, {
      editingQueueItemId: void 0,
      ...f3n()
    });
  }
  dispose() {
    super.dispose();
  }
};
pGc = Ae([dZl(), F(2, no), F(3, Xb), F(4, L0), F(5, fi), F(6, gle), F(7, HIn), F(8, s5), F(9, Pr), F(10, RA), F(11, qh)], pGc), dTt(lo.QUEUING, pGc), E(), _i(), Hu(), og(), aI(), qu(), Su(), E(), _i(), ut(), E();
var mGc = () => {};
vs(), Ve(), bi(), Sn(), ta(), kt(), kc(), Ja(), Hm(), jc(), s_(), j1(), U2i(), Rs(), qf(), mI(), jB(), OE(), wr(), KXl(), FB(), PJ(), Vg(), ju(), Hl(), Zus(), vTt(), AF(), ME(), t7(), C2(), Gd(), RJ(), Ss(), Gs(), jm(), bs(), Yy(), CTe(), Qqe(), S_(), E();
function AnI(t) {
  const e = t.composerModelConfig,
    i = e !== void 0 && (e.modelName.trim() !== "" || Array.isArray(e.selectedModels) && e.selectedModels.length > 0) ? e : t.fallbackComposerModelConfig,
    r = Array.isArray(i.selectedModels) && i.selectedModels.length > 0 ? i.selectedModels[0] : void 0;
  return {
    modelName: (r?.modelId ?? i.modelName.split(",")[0]?.trim() ?? "default") || "default",
    maxMode: !0,
    selectedModels: r ? [r] : void 0
  };
}
cI();