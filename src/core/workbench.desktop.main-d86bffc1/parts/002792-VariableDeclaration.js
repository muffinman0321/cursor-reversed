var Jfa = class extends Gq {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(e, {}, n), this.composerEventService = i, this.composerChatService = r, this.configurationService = s, this.composerContextService = o, this.gitActionStatusService = a, this.composerAgentService = c, this.experimentService = l, this.backgroundComposerDataService = u, this.structuredLogService = h, this.priority = 100, this.type = fs.QUEUING, this.name = kKi[fs.QUEUING], this.schema = {}, this.inFlightDispatchItemIds = new Set(), this.steerGateExposureLogged = !1, this.steerDegradedRunIds = new Set(), this.steerEscalatedRunIds = new Set(), this.queueMessageDefaultBehavior = this.configurationService.getValue(Qre), this.queueManualSendBehavior = this.configurationService.getValue(uMe), this._register(this.configurationService.onDidChangeConfiguration(p => {
      p.affectsConfiguration(Qre) && (this.queueMessageDefaultBehavior = this.configurationService.getValue(Qre)), p.affectsConfiguration(uMe) && (this.queueManualSendBehavior = this.configurationService.getValue(uMe));
    })), this.discardOrphanedDispatchRows(), this.reconcileSteerItemsWhenIdle(), this._register(this.composerEventService.onDidFinishStreamChatForWorkspace(p => {
      p.composerId === this.composerId && (p.isAborted || p.isErrored) && (this.reconcileOngoingGitActionFromQueue(), this.reconcileSteerItemsWhenIdle());
    }));
  }
  getQueueItems() {
    return this.composerDataService.getHandleIfLoaded(this.composerId)?.data?.queueItems ?? [];
  }
  setQueueItems(e) {
    const t = this.composerDataService.getHandleIfLoaded(this.composerId);
    t && (this.composerDataService.updateComposerData(t, {
      queueItems: e
    }), this.composerDataService.manuallyPersistComposer(this.composerId));
  }
  toComposerQueueItem(e) {
    const t = e.simulatedMsgReason,
      n = mtr(e.diffTabGitAction);
    return {
      id: e.id,
      query: e.query,
      delivery: e.delivery,
      extras: {
        richText: e.richText,
        contextOverride: e.contextOverride,
        checkoutToBranch: e.checkoutToBranch,
        skipFocusAfterSubmission: e.skipFocusAfterSubmission,
        modelOverride: e.modelOverride,
        maxModeOverride: e.maxModeOverride,
        unifiedModeOverride: e.unifiedModeOverride,
        ...(n !== void 0 && {
          diffTabGitAction: n
        }),
        ...(t !== void 0 && t !== Jp.UNSPECIFIED && {
          simulatedMsgReason: t
        }),
        ...(e.sentByVoiceCall === !0 && {
          sentByVoiceCall: !0
        }),
        ...(e.preservesDraft === !0 && {
          _internalPreserveDraft: !0
        }),
        ...(e.simulatedMessageMetadata !== void 0 && {
          simulatedMessageMetadata: e.simulatedMessageMetadata
        }),
        queuedAtMs: e.queuedAtMs
      }
    };
  }
  toSerializedQueueItem(e, t) {
    const n = e.extras.simulatedMsgReason;
    return {
      id: t,
      query: e.query,
      richText: e.extras.richText,
      contextOverride: e.extras.contextOverride,
      checkoutToBranch: e.extras.checkoutToBranch,
      skipFocusAfterSubmission: e.extras.skipFocusAfterSubmission,
      modelOverride: e.extras.modelOverride,
      maxModeOverride: e.extras.maxModeOverride,
      unifiedModeOverride: e.extras.unifiedModeOverride,
      ...(e.extras.diffTabGitAction !== void 0 && {
        diffTabGitAction: e.extras.diffTabGitAction
      }),
      ...(n !== void 0 && n !== Jp.UNSPECIFIED && {
        simulatedMsgReason: n
      }),
      ...(e.extras.sentByVoiceCall === !0 && {
        sentByVoiceCall: !0
      }),
      ...(e.extras._internalPreserveDraft === !0 && {
        preservesDraft: !0
      }),
      ...(e.extras.simulatedMessageMetadata !== void 0 && {
        simulatedMessageMetadata: e.extras.simulatedMessageMetadata
      }),
      queuedAtMs: e.extras.queuedAtMs ?? Date.now()
    };
  }
  getKeybinding(e) {
    switch (e) {
      case "stop-and-send":
        switch (this.queueMessageDefaultBehavior) {
          case "stop-and-send":
            return " \u23CE";
          case "send":
          case "queue":
          case "steer":
            return Di ? " \u2318\u23CE" : " Ctrl\u23CE";
        }
        break;
      case "send":
      case "queue":
      case "steer":
        {
          switch (this.queueMessageDefaultBehavior) {
            case "stop-and-send":
              return Di ? " \u2318\u23CE" : " Ctrl\u23CE";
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
  getQueueMessageBehavior(e) {
    const t = WMo({
      newMessageBehavior: this.queueMessageDefaultBehavior,
      manualSendBehavior: this.queueManualSendBehavior,
      isAlternate: e !== void 0 && Jzt(e)
    });
    return {
      behavior: t.behavior,
      isModifierOverride: t.isAlternate
    };
  }
  async onStartSubmitChatReturnShouldStop(e) {
    if (e.submitChatProps.extra?.ignoreQueuing) return {
      shouldStop: !1,
      reason: "Ignore queuing"
    };
    const t = e.submitChatProps.extra?.modifierKeyStatus,
      n = this.getQueueMessageBehavior(t),
      i = n.isModifierOverride,
      r = this.composerDataService.getHandleIfLoaded(this.composerId),
      s = r?.data,
      o = e.submitChatProps.extra?.simulatedMsgReason !== void 0,
      a = e.submitChatProps.extra?._internalPreserveDraft === !0,
      c = e.submitChatProps.extra?.preferSteer === !0 && !i,
      l = gOh({
        newMessageBehavior: this.queueMessageDefaultBehavior,
        manualSendBehavior: this.queueManualSendBehavior,
        isAlternate: i,
        isSimulatedSubmission: o,
        isSteeringAvailable: (n.behavior === "steer" || c) && this.isSteeringAvailable(),
        preferSteerForPrimary: c,
        mustPreserveQueue: this.isSummarizationGenerationInFlight()
      }),
      u = e.submitChatProps.extra?.simulatedMsgReason;
    if (yFn(u) && this.gitActionStatusService.setOngoingGitAction(this.composerId, u, {
      prUrl: IIo(e.submitChatProps.extra?.diffTabGitAction)
    }), l === "stop-and-send" && t !== void 0) {
      const v = s && !a ? ROe(s) : void 0;
      return v && r && (this.removeFromQueue(v.targetId), this.clearEditingState(r)), {
        shouldStop: !1,
        reason: "Stop and send"
      };
    }
    if (e.submitChatProps.extra?.bubbleId) return {
      shouldStop: !1,
      reason: "Bubble ID found"
    };
    if (!s) return {
      shouldStop: !1,
      reason: "Composer not found"
    };
    const h = this.getQueueItems(),
      p = this.composerDataService.getIsBlockingUserDecision(r),
      g = Bir(r) !== void 0;
    if ((p || g) && h.length === 0) return {
      shouldStop: !1,
      reason: "Waiting for user decision and no items in queue"
    };
    const f = a ? void 0 : ROe(s);
    if (s.status === "generating") {
      const v = e.submitChatProps.extra?.modelOverride ?? s.modelConfig?.modelName,
        b = e.submitChatProps.extra?.maxModeOverride ?? s.modelConfig?.maxMode,
        y = e.submitChatProps.extra?.unifiedModeOverride ?? s.unifiedMode,
        w = e.submitChatProps.extra?.contextOverride ?? s.context,
        E = {
          query: e.submitChatProps.text,
          extras: {
            ...(e.submitChatProps.extra ?? {}),
            contextOverride: PI(w),
            modelOverride: v,
            maxModeOverride: b,
            unifiedModeOverride: y
          }
        },
        x = f ? this.requeueEditedItem(f, E) : this.addToQueue(E);
      return a || this.clearInputAfterQueueCapture(r), l === "steer" && x !== void 0 && (await this.promoteQueueItemToSteer(x)), {
        shouldStop: !0,
        reason: f ? "Re-queuing edited item" : "Composer is generating"
      };
    }
    return f ? (this.removeFromQueue(f.targetId), this.clearEditingState(r), {
      shouldStop: !1,
      reason: "Submitting edited queue item"
    }) : h.length === 0 ? {
      shouldStop: !1,
      reason: "No items in queue"
    } : {
      shouldStop: !1,
      reason: "No reason to stop"
    };
  }
  async onChatStreamFinished(e) {
    this.isFinishedTurnDiffTabGitAction(e) && this.gitActionStatusService.clearAllOngoingGitActions(this.composerId), this.holdQueuedDiffTabGitActions(), this.tryDispatchNextQueueItem();
  }
  async onComposerDone(e) {
    this.reconcileOngoingGitActionFromQueue(), this.reconcileSteerItemsWhenIdle();
  }
  holdQueuedDiffTabGitActions() {
    for (const e of this.getQueueItems()) yFn(e.simulatedMsgReason) && this.gitActionStatusService.setOngoingGitAction(this.composerId, e.simulatedMsgReason, {
      prUrl: IIo(e.diffTabGitAction)
    });
  }
  isFinishedTurnDiffTabGitAction(e) {
    const t = this.getComposerHandleIfLoaded();
    if (!t || !e.humanBubbleId) return !1;
    const n = this.composerDataService.getComposerBubble(t, e.humanBubbleId)?.simulatedMsgReason;
    return yFn(n);
  }
  reconcileOngoingGitActionFromQueue() {
    this.gitActionStatusService.clearAllOngoingGitActions(this.composerId), this.holdQueuedDiffTabGitActions();
  }
  getSteerableCloudBcId(e) {
    if (e === void 0 || e.conversationActionManager !== void 0) return;
    const t = WG(e) ? e.createdFromBackgroundAgent?.bcId : void 0;
    return t === void 0 ? void 0 : this.backgroundComposerDataService.data.backgroundComposers.find(i => i.bcId === t)?.status === yo.RUNNING ? t : void 0;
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
    const e = this.getComposerHandleIfLoaded(),
      t = e ? this.composerDataService.getComposerData(e) : void 0,
      n = !this.isSummarizationGenerationInFlight() && (t?.status === "generating" && t.conversationActionManager instanceof GNe && !this.steerDegradedRunIds.has(t.conversationActionManager.getGenerationUUID()) || this.getSteerableCloudBcId(t) !== void 0);
    return n && !this.steerGateExposureLogged ? (this.steerGateExposureLogged = !0, this.experimentService.checkFeatureGate("agent_context_injection", {
      disableExposureLog: !1
    })) : n && this.experimentService.checkFeatureGate("agent_context_injection", {
      disableExposureLog: !0
    });
  }
  async sendQueueItemPreferringSteer(e) {
    if (this.isSteeringAvailable() && (await this.promoteQueueItemToSteer(e))) return;
    const t = this.getQueueItems().find(n => n.id === e && p0t(n));
    t !== void 0 && (await this.submitQueueItem(this.toComposerQueueItem(t)));
  }
  async promoteFirstQueueItemToSteer() {
    const e = mXi(this.getQueueItems());
    return e ? this.promoteQueueItemToSteer(e.id) : !1;
  }
  async handleEmptyPromptEnter() {
    const e = this.getQueueItems();
    return e.length === 0 ? !1 : (e[0]?.delivery !== void 0 || this.isSteerQueuedMessagesPreferred() && this.isSteeringAvailable() && (await this.promoteFirstQueueItemToSteer()) || (await this.submitFirstQueueItem()), !0);
  }
  async promoteQueueItemToSteer(e) {
    if (!this.isSteeringAvailable()) return this.structuredLogService.warn("composer", "Steer promotion refused: steering unavailable at click time", {
      itemId: e
    }), !1;
    const t = this.getComposerHandleIfLoaded();
    if (!t) return this.structuredLogService.warn("composer", "Steer promotion refused: composer not loaded", {
      itemId: e
    }), !1;
    const n = this.composerDataService.getComposerData(t),
      i = this.getSteerableCloudBcId(n);
    if (i !== void 0) {
      const c = this.getQueueItems().find(u => u.id === e && p0t(u));
      if (!c || n?.editingQueueItemId === c.id || this.isSummarizationGenerationInFlight()) return this.structuredLogService.warn("composer", "Cloud steer promotion refused", {
        itemId: e,
        bcId: i,
        itemFound: c !== void 0,
        editing: n?.editingQueueItemId === c?.id,
        summarizing: this.isSummarizationGenerationInFlight()
      }), !1;
      this.structuredLogService.info("composer", "Cloud steer promotion dispatching", {
        itemId: e,
        bcId: i
      });
      const l = this.toComposerQueueItem(c);
      this.setItemDelivery(l.id, {
        kind: "promoting_to_steer",
        injectionId: l.id,
        expectedRunId: "",
        messageId: l.id
      });
      try {
        await this.composerChatService.appendQueuedHumanMessage(t, l.query, {
          ...l.extras,
          bubbleId: l.id,
          steerIntent: !0
        }), await this.composerChatService.submitChatMaybeAbortCurrent(this.composerId, l.query, {
          ...l.extras,
          ignoreQueuing: !0,
          skipClearInput: !0,
          isAutoQueuedDispatch: !0,
          steerIntent: !0,
          forceBubbleId: l.id
        });
      } catch (u) {
        return this.removeOptimisticSteerBubble(l.id), this.structuredLogService.warn("composer", "Cloud steer dispatch failed; keeping item queued", {
          itemId: e,
          bcId: i,
          error: u instanceof Error ? u.message : String(u)
        }), this.setItemDelivery(l.id, void 0), !1;
      }
      return this.removeFromQueue(l.id), !0;
    }
    const r = n?.conversationActionManager;
    if (n?.status !== "generating" || !(r instanceof GNe) || this.isSummarizationGenerationInFlight()) return !1;
    const s = r.getGenerationUUID();
    if (n.chatGenerationUUID !== s) return !1;
    const o = this.getQueueItems().find(c => c.id === e && p0t(c));
    if (!o || n.editingQueueItemId === o.id) return !1;
    const a = zn();
    this.setItemDelivery(o.id, {
      kind: "promoting_to_steer",
      injectionId: o.id,
      expectedRunId: s,
      messageId: a
    });
    try {
      await this.composerChatService.appendQueuedHumanMessage(t, o.query, {
        richText: o.richText,
        contextOverride: o.contextOverride,
        unifiedModeOverride: o.unifiedModeOverride,
        bubbleId: a,
        steerIntent: !0,
        sentByVoiceCall: o.sentByVoiceCall
      });
    } catch {}
    try {
      const c = {
          context: o.contextOverride,
          text: o.query
        },
        l = this.composerAgentService.getResourceAccessor(this.composerId)?.get(Ibe),
        [u, h] = await Promise.all([this.composerAgentService.buildComposerSelectedContext(Vh(), t, {
          bubble: c,
          diffTabGitAction: mtr(o.diffTabGitAction),
          disableIdeState: !0
        }), l?.execute(Vh(), new I8e({})).catch(() => {}) ?? Promise.resolve(void 0)]),
        p = h?.result.case === "success" ? h.result.value.requestContext : void 0,
        g = this.composerDataService.getComposerData(t);
      if (g?.status !== "generating" || g.chatGenerationUUID !== s || g.conversationActionManager !== r) return this.removeOptimisticSteerBubble(a), this.setItemDelivery(o.id, void 0), !1;
      const f = new T1({
        action: {
          case: "injectContextAction",
          value: new PGt({
            injectionId: o.id,
            expectedRunId: s,
            payload: {
              case: "userContext",
              value: new MGi({
                userMessage: new o0({
                  text: o.query,
                  richText: o.richText,
                  messageId: a,
                  selectedContext: u,
                  mode: cpe(o.unifiedModeOverride ?? g.unifiedMode),
                  sentByVoiceCall: o.sentByVoiceCall
                }),
                requestContext: p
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
  applyContextInjectionAck(e, t) {
    const n = this.getQueueItems().find(r => Bzn(r)?.injectionId === e),
      i = n === void 0 ? void 0 : Bzn(n);
    if (!(!n || !i)) switch (Ht_(t)) {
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
          if (t === "queued_for_next_turn" && (this.steerDegradedRunIds.add(i.expectedRunId), this.structuredLogService.info("composer", "Steer fell back to a queued follow-up; run marked steer-degraded", {
            injectionId: e,
            expectedRunId: i.expectedRunId
          })), this.removeOptimisticSteerBubble(i.messageId), this.setItemDelivery(n.id, void 0), t === "queued_for_next_turn") {
            const r = this.getComposerHandleIfLoaded(),
              s = r ? this.composerDataService.getComposerData(r) : void 0,
              o = this.getQueueItems().find(a => a.id === n.id);
            s?.status === "generating" && s.chatGenerationUUID === i.expectedRunId && !this.steerEscalatedRunIds.has(i.expectedRunId) && o !== void 0 && (this.steerEscalatedRunIds.add(i.expectedRunId), this.structuredLogService.info("composer", "Steer fell back mid-run; escalating to interrupt send-now", {
              injectionId: e,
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
  removeOptimisticSteerBubble(e) {
    const t = this.getComposerHandleIfLoaded();
    t && this.composerDataService.getComposerBubble(t, e) !== void 0 && this.composerDataService.deleteComposerBubbles(t, [e]);
  }
  getSteerItemByMessageId(e) {
    return this.getQueueItems().find(t => Bzn(t)?.messageId === e);
  }
  markSteerDeliveryConfirmed(e) {
    const t = this.getQueueItems().find(i => Bzn(i)?.messageId === e),
      n = t === void 0 ? void 0 : Bzn(t);
    t === void 0 || n === void 0 || n.serverConfirmed === !0 || this.setItemDelivery(t.id, {
      ...n,
      serverConfirmed: !0
    });
  }
  setItemDelivery(e, t) {
    const n = this.getQueueItems().map(i => i.id === e ? {
      ...i,
      delivery: t
    } : i);
    this.setQueueItems(n);
  }
  reconcileSteerItemsWhenIdle() {
    const e = this.getComposerHandleIfLoaded();
    if (!(!e || this.composerDataService.getComposerData(e)?.status === "generating")) for (const n of this.getQueueItems()) {
      if (n.delivery === void 0) continue;
      if (n.delivery.kind === "dispatching") {
        if (this.inFlightDispatchItemIds.has(n.id)) continue;
        this.discardOrphanedDispatchRow(n.id);
        continue;
      }
      Wt_({
        serverConfirmed: n.delivery.serverConfirmed === !0
      }) === "complete" ? this.removeFromQueue(n.id) : (this.removeOptimisticSteerBubble(n.delivery.messageId), this.setItemDelivery(n.id, void 0));
    }
  }
  tryDispatchNextQueueItem() {
    const e = this.getComposerHandleIfLoaded();
    if (!e) return;
    this.reconcileSteerItemsWhenIdle();
    const t = this.composerDataService.getComposerData(e),
      n = this.getQueueItems(),
      i = Hym({
        composerStatus: t?.status,
        queueItems: n,
        editingQueueItemId: t?.editingQueueItemId,
        debugReproWaitingForUser: t !== void 0 && Pra(t)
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
    const e = this.getComposerHandleIfLoaded(),
      t = e ? this.composerDataService.getComposerData(e) : void 0;
    return t !== void 0 && Pra({
      unifiedMode: t.unifiedMode,
      status: t.status === "aborted" ? "aborted" : "completed",
      fullConversationHeadersOnly: t.fullConversationHeadersOnly,
      conversationMap: t.conversationMap
    });
  }
  retryDispatchHeldForDebugRepro() {
    const e = this.getComposerHandleIfLoaded(),
      t = e ? this.composerDataService.getComposerData(e) : void 0;
    if (t === void 0) return;
    const n = Hym({
      composerStatus: t.status,
      queueItems: this.getQueueItems(),
      editingQueueItemId: t.editingQueueItemId ?? ROe(t)?.targetId,
      debugReproWaitingForUser: Pra({
        unifiedMode: "debug",
        status: t.status,
        fullConversationHeadersOnly: t.fullConversationHeadersOnly,
        conversationMap: t.conversationMap
      })
    });
    !n.shouldDispatch && n.heldForDebugRepro === !0 && this.tryDispatchNextQueueItem();
  }
  discardOrphanedDispatchRows() {
    for (const e of this.getQueueItems()) e.delivery?.kind === "dispatching" && !this.inFlightDispatchItemIds.has(e.id) && this.discardOrphanedDispatchRow(e.id);
  }
  discardOrphanedDispatchRow(e) {
    this.structuredLogService.warn("composer", "Discarding a queue row left by an interrupted dispatch", {
      composerId: this.composerId,
      itemId: e
    }), this.removeFromQueue(e);
  }
  async dispatchQueueItemKeepingRowUntilOwned(e) {
    let t = !1;
    this.inFlightDispatchItemIds.add(e.id);
    try {
      this.setItemDelivery(e.id, {
        kind: "dispatching",
        hostLock: !0
      }), await this.composerChatService.trySubmitQueuedItem(this.composerId, e.query, {
        ...e.extras,
        ignoreQueuing: !0,
        skipClearInput: !0,
        isAutoQueuedDispatch: !0
      }, () => {
        t = !0;
        try {
          this.removeFromQueue(e.id);
        } catch (n) {
          this.structuredLogService.warn("composer", "Failed to remove a dispatched queue row", {
            composerId: this.composerId,
            itemId: e.id,
            error: n instanceof Error ? n.message : String(n)
          });
        }
      }), t || (this.structuredLogService.warn("composer", "Queued dispatch never reached the transcript; keeping item queued", {
        composerId: this.composerId,
        itemId: e.id
      }), this.setItemDelivery(e.id, void 0));
    } catch (n) {
      this.structuredLogService.warn("composer", "Queued dispatch failed; keeping item queued", {
        composerId: this.composerId,
        itemId: e.id,
        ownedMessage: t,
        error: n instanceof Error ? n.message : String(n)
      }), t || this.setItemDelivery(e.id, void 0);
    } finally {
      this.retryRemovalOfDispatchedRow(e.id, t), this.inFlightDispatchItemIds.delete(e.id);
    }
    return t;
  }
  retryRemovalOfDispatchedRow(e, t) {
    if (!(!t || !this.getQueueItems().some(n => n.id === e))) try {
      this.removeFromQueue(e);
    } catch (n) {
      this.structuredLogService.warn("composer", "Retrying removal of a dispatched queue row failed", {
        composerId: this.composerId,
        itemId: e,
        error: n instanceof Error ? n.message : String(n)
      });
    }
  }
  async submitFirstQueueItem() {
    const e = mXi(this.getQueueItems());
    e !== void 0 && (await this.submitQueueItem(this.toComposerQueueItem(e)));
  }
  async submitQueueItem(e) {
    const t = this.getQueueItems().find(n => n.id === e.id);
    e.delivery !== void 0 || t?.delivery !== void 0 || this.isSummarizationGenerationInFlight() || (await this.dispatchQueueItemKeepingRowUntilOwned(e));
  }
  saveEditedItemBackToQueue(e) {
    const t = this.getComposerHandleIfLoaded(),
      n = t ? ROe(t.data) : void 0;
    !t || !n || (this.requeueEditedItem(n, e), this.clearInputAfterQueueCapture(t));
  }
  requeueEditedItem(e, t) {
    if (!this.isValidQueueItem(t)) return;
    const n = this.getQueueItems(),
      i = n.findIndex(o => o.id === e.targetId),
      r = this.toSerializedQueueItem(t, e.targetId),
      s = [...n];
    return i === -1 ? s.push(r) : s[i] = r, this.setQueueItems(s), e.targetId;
  }
  clearInputAfterQueueCapture(e) {
    const t = e.data.browserConnection;
    this.composerDataService.updateComposerData(e, {
      text: "",
      richText: "",
      browserConnection: t
    }), this.clearEditingState(e), this.composerContextService.resetContext(e), this.composerEventService.fireShouldForceText({
      composerId: this.composerId
    });
  }
  isSummarizationGenerationInFlight() {
    const e = this.getComposerHandleIfLoaded();
    if (!e) return !1;
    const t = this.composerDataService.getComposerData(e);
    if (t?.status !== "generating") return !1;
    const n = t.manualSummarization?.bubbleId;
    if (n === void 0) return !1;
    const i = t.generatingBubbleIds ?? [];
    return i.length > 0 && i.every(r => r === n);
  }
  addToQueue(e) {
    if (!this.isValidQueueItem(e)) return;
    const t = zn(),
      n = this.toSerializedQueueItem(e, t),
      i = this.getQueueItems();
    return this.setQueueItems([...i, n]), t;
  }
  getQueueItemsReactive() {
    return this.getQueueItems().map(e => this.toComposerQueueItem(e));
  }
  removeFromQueue(e, t) {
    const n = this.getQueueItems(),
      i = n.findIndex(a => a.id === e);
    if (i === -1) return;
    const r = n[i],
      s = [...n.slice(0, i), ...n.slice(i + 1)];
    this.setQueueItems(s);
    const o = this.composerDataService.getHandleIfLoaded(this.composerId);
    o?.data.editingQueueItemId === e && this.clearEditingState(o), t?.isUserDiscard && yFn(r.simulatedMsgReason) && (this.gitActionStatusService.clearOngoingGitAction(this.composerId, {
      prUrl: IIo(r.diffTabGitAction)
    }), this.holdQueuedDiffTabGitActions());
  }
  updateQueueItem(e, t) {
    const n = this.getQueueItems();
    n.some(i => i.id === e) && this.setQueueItems(n.map(i => i.id === e ? {
      ...i,
      ...t,
      sentByVoiceCall: void 0
    } : i));
  }
  reorderQueue(e, t) {
    const n = this.getQueueItems();
    if (e === t || e < 0 || e >= n.length || t < 0 || t > n.length) return;
    const i = [...n],
      [r] = i.splice(e, 1),
      s = t > e ? t - 1 : t;
    i.splice(s, 0, r), this.setQueueItems(i);
  }
  reorderQueueById(e, t, n) {
    const i = this.getQueueItems(),
      r = i.findIndex(a => a.id === e);
    if (r === -1) return;
    const s = [...i],
      [o] = s.splice(r, 1);
    if (t === null) n ? s.push(o) : s.unshift(o);else {
      const a = s.findIndex(c => c.id === t);
      if (a === -1) s.push(o);else {
        const c = n ? a + 1 : a;
        s.splice(c, 0, o);
      }
    }
    this.setQueueItems(s);
  }
  isValidQueueItem(e) {
    const t = e.query.trim() !== "",
      n = qzi(e.extras.contextOverride);
    return t || n;
  }
  clearEditingState(e) {
    this.composerDataService.updateComposerData(e, {
      editingQueueItemId: void 0,
      ...Cjn()
    });
  }
  dispose() {
    super.dispose();
  }
};
Jfa = re([Yfa(), C(2, Qs), C(3, Qy), C(4, $R), C(5, qt), C(6, UZ), C(7, lmo), C(8, S4), C(9, zr), C(10, iE), C(11, Yh)], Jfa), Ztt(fs.QUEUING, Jfa), I(), ti(), Rp(), qm(), $I(), Su(), Md(), I(), ti(), Ve(), I();
var eva = () => {};
Si(), we(), ii(), Qt(), eo(), nt(), lo(), Na(), qp(), eh(), sE(), B0(), cor(), wo(), Vw(), BN(), e9(), WR(), di(), cB(), vz(), If(), Nu(), rl(), lir(), rnt(), ZG(), DA(), p9(), WI(), fm(), fz(), ea(), tr(), em(), Ks(), vR(), G$e(), oNe(), Kw(), I();
function s8S(e) {
  const t = e.composerModelConfig,
    i = t !== void 0 && (t.modelName.trim() !== "" || Array.isArray(t.selectedModels) && t.selectedModels.length > 0) ? t : e.fallbackComposerModelConfig,
    r = Array.isArray(i.selectedModels) && i.selectedModels.length > 0 ? i.selectedModels[0] : void 0;
  return {
    modelName: (r?.modelId ?? i.modelName.split(",")[0]?.trim() ?? "default") || "default",
    maxMode: !0,
    selectedModels: r ? [r] : void 0
  };
}
c0();