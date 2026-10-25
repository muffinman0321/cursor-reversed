_hasLiveTurn(e) {
      const t = e.chatGenerationUUID;
      return e.status === "generating" || e.conversationActionManager !== void 0 || t !== void 0 && this._aiService.streamingAbortControllers.has(t);
    }
    async runSubscriptionNotificationAction(e, t, n) {
      if (t.length === 0 || n?.abortSignal?.aborted === !0) return "skipped";
      const i = e.composerId,
        r = this._composerDataService.getComposerData(e);
      if (r === void 0) return "skipped";
      if (this._hasLiveTurn(r) || this._composerDataService.getIsBlockingUserDecision(e) || this._composerUtilsService.getHasPendingQuestionnaireAwaitingInput(e)) return "busy";
      const s = new T1({
          action: {
            case: "subscriptionNotificationAction",
            value: new geo({
              notifications: [...t],
              sendToInteractionListener: !0
            })
          }
        }),
        o = new AbortController();
      this._subscriptionWakeupAbortControllers.set(i, o);
      const a = n?.abortSignal,
        c = () => o.abort(a?.reason);
      a?.addEventListener("abort", c, {
        once: !0
      });
      try {
        return await this._runWakeupAction(Vh(), e, {
          spanName: "dispatchSubscriptionNotificationAction",
          action: s,
          messageId: `subscription-notification-${zn()}`,
          abortController: o,
          skipOn: "abort",
          appendedMessageIsDelivered: !0,
          finalizeStatusOnFailure: !0,
          prepare: async l => (await UNe(this._asyncOperationRegistry, i, "request_context_provider_wait", () => this._waitForPushRequestContextProviderRegistration(l), {
            enteredAt: Date.now()
          }), {}),
          buildHooks: ({
            createEmptyAiBubble: l,
            kickoffMessageId: u
          }) => ({
            onInteractionUpdate: h => {
              h.message.case === "userMessageAppended" && (this._composerDataService.updateComposerDataSetStore(e, p => {
                p("status", "generating");
              }), this.handleUserMessageAppended(h.message.value, i, l, u, void 0)), this._fireInteractionUpdates(i, [h]);
            }
          })
        });
      } finally {
        a?.removeEventListener("abort", c), this._subscriptionWakeupAbortControllers.get(i) === o && this._subscriptionWakeupAbortControllers.delete(i);
      }
    }
    silenceBackgroundCompletionsForArchivedComposer(e) {
      this._backgroundWorkService.muteComposerCompletions(e), this.cancelBackgroundCompletionAction(e);
    }
    _syncBackgroundShellComposerPins() {
      const e = new Set();
      for (const t of this._backgroundWorkService.backgroundWorkItems.value) t.kind === "shell" && e.add(t.composerId);
      for (const t of this._backgroundShellComposerPins.keys()) e.has(t) || this._backgroundShellComposerPins.delete(t);
      for (const t of e) {
        if (this._backgroundShellComposerPins.has(t)) continue;
        const n = this._composerDataService.getHandleIfLoaded(t);
        n && this._backgroundShellComposerPins.set(t, n);
      }
    }
    async _retryBackgroundCompletions(e, t) {
      if (this._completionDispatchInFlightComposerIds.has(e) || (await this._maybeDispatchBackgroundCompletions(e), this._backgroundWorkService.hasPendingCompletions(e))) return;
      const n = this._composerDataService.getHandleIfLoaded(e);
      n && this._composerDataService.updateComposerBubble(n, t, {
        errorDetails: void 0
      });
    }
    _ownsBackgroundCompletion(e) {
      return nir({
        isGlass: !!this._environmentService.isGlass,
        currentWorkspaceId: this._workspaceContextService.getWorkspace().id,
        composerWorkspaceIdentifier: e
      });
    }
    _dropUserCancelledSubagentWakeups(e) {
      const t = [],
        n = [];
      for (const i of e) Z7S(i.payload) ? t.push(i.id) : n.push(i);
      return t.length > 0 && this._backgroundWorkService.nack(t, {
        requeue: !1
      }), n;
    }
    _requeueBackgroundCompletionWakeups(e, t) {
      const n = this._composerDataService.getComposerData(e),
        i = Wzn(n) ? this._dropUserCancelledSubagentWakeups(t) : [...t];
      return i.length > 0 && this._backgroundWorkService.nack(i.map(r => r.id), {
        requeue: !0
      }), {
        kept: i,
        composerData: n
      };
    }
    async _maybeDispatchBackgroundCompletions(e) {
      if (!this._ownsBackgroundCompletion(this._composerDataService.getComposerDataIfLoaded(e)?.workspaceIdentifier)) return;
      const t = this._experimentService.checkFeatureGate("long_running_jobs", {
          disableExposureLog: !1
        }),
        n = this._completionDispatchInFlightComposerIds.has(e),
        i = this._backgroundWorkService.hasPendingCompletions(e);
      if (n || !i) return;
      const r = this._composerDataService.getHandleIfLoaded(e);
      if (!r) return;
      const s = this._composerDataService.getComposerData(r);
      if (s?.isArchived === !0) {
        this.silenceBackgroundCompletionsForArchivedComposer(e);
        return;
      }
      if (s?.isNAL === !0) {
        this._completionDispatchInFlightComposerIds.add(e);
        try {
          for (; this._backgroundWorkService.hasPendingCompletions(e);) {
            const o = this._composerDataService.getHandleIfLoaded(e);
            if (!o) return;
            const a = this._composerDataService.getComposerData(o);
            if (a?.isArchived === !0) {
              this.silenceBackgroundCompletionsForArchivedComposer(e);
              return;
            }
            if (a?.isNAL !== !0 || this._hasLiveTurn(a) || this._composerDataService.getIsBlockingUserDecision(o) || this._composerUtilsService.getHasPendingQuestionnaireAwaitingInput(o) || !this._ownsBackgroundCompletion(a.workspaceIdentifier)) return;
            const c = this._backgroundWorkService.pull(e);
            if (c.length === 0) return;
            const l = this._pendingAwaitTaskIdsByComposerId.get(e) ?? new Set(),
              u = c.filter(b => (t || b.source === "interactive-child" || b.payload.notificationContext === "user_driven_interactive_child") && !l.has(b.payload.taskId.trim())),
              h = new Set(u.map(b => b.id)),
              p = c.filter(b => !h.has(b.id));
            if (this._backgroundWorkService.nack(p.map(b => b.id), {
              requeue: !0
            }), u.length === 0) return;
            let g = u;
            if (Wzn(a) && (g = this._dropUserCancelledSubagentWakeups(u)), g.length === 0) return;
            const f = Wzn(a),
              v = g.map(b => b.payload);
            u7S({
              composerDataHandle: o,
              composerDataService: this._composerDataService,
              completions: v
            });
            try {
              const b = this._composerDataService.getComposerData(o)?.conversationState,
                y = V7S(b),
                w = this._buildBackgroundTaskCompletionAction(v, y),
                E = v.map(A => d$S([A]));
              if ((await this._runBackgroundTaskCompletionAction(Vh(), o, w, E)) === "completed") {
                this._backgroundWorkService.ack(g.map(M => M.id));
                const A = g.map(M => M.payload.outputPath).filter(M => M !== void 0 && Kal(M)).sort();
                await this._commitPairedCloudChildInboxCursor(o, A);
              } else if (this._composerDataService.getComposerData(o)?.isArchived === !0) {
                this.silenceBackgroundCompletionsForArchivedComposer(e);
                return;
              } else {
                this._requeueBackgroundCompletionWakeups(o, g);
                return;
              }
            } catch (b) {
              if (this._composerDataService.getComposerData(o)?.isArchived === !0) {
                this.silenceBackgroundCompletionsForArchivedComposer(e), USm(b) && this._finalizeStatusAfterFailedBackgroundCompletion(o, "user");
                return;
              }
              if (USm(b)) {
                const D = this._composerDataService.getComposerData(o);
                this._finalizeStatusAfterFailedBackgroundCompletion(o, D?.abortReason === "remote_control" ? "remote_control" : "user");
                const {
                  kept: L,
                  composerData: O
                } = this._requeueBackgroundCompletionWakeups(o, g);
                this._structuredLogService.info("composer", "Background task completion dispatch aborted by user; requeued", {
                  composerId: e,
                  completionTaskIds: L.map(F => F.payload.taskId),
                  dispatchableCount: L.length,
                  status: O?.status
                });
                return;
              }
              const {
                  kept: y,
                  composerData: w
                } = this._requeueBackgroundCompletionWakeups(o, g),
                E = b instanceof Error ? b : new Error(String(b));
              this._structuredLogService.error("composer", "Background task completion dispatch failed", E, {
                composerId: e,
                completionTaskIds: y.map(D => D.payload.taskId),
                dispatchableCount: y.length,
                modelName: a.modelConfig?.modelName,
                maxMode: a.modelConfig?.maxMode,
                status: w?.status
              }), this._structuredLogService.info("composer", "Requeued background task completions after failed dispatch", {
                composerId: e,
                completionTaskIds: y.map(D => D.payload.taskId)
              });
              const x = this._composerDataService.getComposerData(o),
                A = x?.status === "aborted" && x.abortReason === "error",
                M = Wzn(x) && !f;
              if (!A && !M) {
                const D = b instanceof Uit,
                  L = D ? b.displayInfo : void 0,
                  O = L?.title ?? "Error resuming chat",
                  F = L?.detail ?? "A background task finished, but the chat couldn't resume. Try again in a moment.",
                  H = {
                    ...Ef(),
                    type: kr.AI,
                    text: "",
                    createdAt: new Date().toISOString(),
                    errorDetails: {
                      title: O,
                      message: F,
                      requestId: z7S(E),
                      stackTrace: E.stack,
                      isRetryable: D || K7S(E),
                      extraButtons: [{
                        id: "retry-background-completion",
                        label: "Resume",
                        variant: "primary",
                        callback: () => {
                          this._retryBackgroundCompletions(e, H.bubbleId);
                        }
                      }]
                    }
                  };
                await this._composerDataService.appendComposerBubbles(o, [H]), this._composerViewsService.triggerScrollToBottom(o), vir({
                  composerHandle: o,
                  isGlass: !!this._environmentService.isGlass,
                  composerDataService: this._composerDataService,
                  composerViewsService: this._composerViewsService,
                  glassActiveAgentService: this._glassActiveAgentService
                }), D && this._extensionHostExitAlertService.reportStoppedAgent(e);
              }
              this._finalizeStatusAfterFailedBackgroundCompletion(o, "error");
              return;
            }
          }
        } finally {
          this._completionDispatchInFlightComposerIds.delete(e), this._backgroundWorkService.hasPendingCompletions(e) || this.runIdleHooks(e);
        }
      }
    }
    async _runGoalContinuationAction(e, t, n, i) {
      const r = t.composerId,
        s = this._composerDataService.getComposerData(t)?.conversationState?.goalState?.continuationCount ?? 0;
      return this._runWakeupAction(e, t, {
        spanName: "dispatchGoalContinuationAtIdle",
        action: new T1({
          action: {
            case: "goalContinuationAction",
            value: new feo()
          }
        }),
        messageId: zn(),
        abortController: i,
        skipOn: "abort",
        finalizeStatusOnFailure: !0,
        prepare: async o => (await UNe(this._asyncOperationRegistry, r, "request_context_provider_wait", () => this._waitForPushRequestContextProviderRegistration(o), {
          enteredAt: Date.now()
        }), {}),
        buildHooks: ({
          createEmptyAiBubble: o,
          kickoffMessageId: a
        }) => ({
          onInteractionUpdate: c => {
            c.message.case === "userMessageAppended" && this.handleUserMessageAppended(c.message.value, r, o, a), this._fireInteractionUpdates(r, [c]);
          }
        }),
        beforeClaim: () => this._getGoalReconciliationCandidate(t)?.goalId === n.goalId,
        afterCompleted: async () => {
          await Promise.all([this._composerDataService.manuallyPersistComposer(r), this._composerDataService.saveComposers()]), await this._storageService.flush();
        },
        afterSettled: ({
          isCompleted: o,
          isAborted: a,
          errored: c
        }) => {
          !o || a || c || (this._composerDataService.getComposerData(t)?.conversationState?.goalState?.continuationCount ?? 0) <= s || this.runIdleHooks(r);
        }
      });
    }
    pauseGoalForUserInterrupt(e) {
      try {
        const t = this._composerDataService.getHandleIfLoaded(e);
        if (t === void 0) return;
        const n = this._composerDataService.getComposerData(t)?.conversationState,
          i = n?.goalState;
        if (n === void 0 || i === void 0 || i.status !== iTe.ACTIVE) return;
        const r = new ig({
          ...n,
          goalState: WSm(i)
        });
        this._composerDataService.updateComposerData(t, {
          conversationState: r
        }, void 0, {
          reason: "goal_mutation",
          hostOwned: "unknown"
        }), (async () => {
          try {
            await this._composerDataService.manuallyPersistComposerOrThrow(e), await this._storageService.flush();
          } catch (s) {
            this._structuredLogService.warn("composer", "pauseGoalForUserInterrupt: persist failed", {
              composerId: e,
              error: String(s)
            });
          }
        })();
      } catch (t) {
        this._structuredLogService.warn("composer", "pauseGoalForUserInterrupt failed; leaving the goal active", {
          composerId: e,
          error: String(t)
        });
      }
    }
    async pauseGoal(e) {
      await this._writeGoalState(e, t => t.status === iTe.ACTIVE ? {
        next: WSm(t)
      } : void 0);
    }
    async resumeGoal(e) {
      if (!(await this._writeGoalState(e, i => i.status === iTe.PAUSED ? {
        next: m$S(i)
      } : void 0, {
        resumeAbortedComposer: !0
      }))) return;
      this._composerDataService.getHandleIfLoaded(e)?.data.status !== "generating" && this.runIdleHooks(e);
    }
    async clearGoal(e) {
      await this._writeGoalState(e, () => ({
        next: void 0
      }));
    }
    async updateGoalObjective(e, t) {
      const n = t.trim();
      if (n.length === 0) throw new Error("A goal needs an objective");
      await this._writeGoalState(e, i => i.objective === n ? void 0 : {
        next: new s2n({
          ...i,
          objective: n
        })
      }, {
        reconcileActiveGoalAfterWrite: !0
      });
    }
    async _writeGoalState(e, t, n) {
      const i = this._composerDataService.getHandleIfLoaded(e);
      if (i === void 0) throw new Error(`Composer ${e} is not loaded`);
      const r = this._composerDataService.getComposerData(i),
        s = r?.conversationState,
        o = s?.goalState;
      if (s === void 0 || o === void 0) return !1;
      const a = t(o);
      if (a === void 0) return !1;
      const c = new ig({
          ...s,
          goalState: a.next
        }),
        l = r?.status === "generating",
        u = this._pendingGoalMutations.get(e),
        h = l ? {
          baselineGoalId: u?.baselineGoalId ?? o.goalId,
          baselineObjective: u?.baselineObjective ?? o.objective,
          baselineStatus: u?.baselineStatus ?? o.status,
          nextGoalState: a.next
        } : void 0;
      h !== void 0 && this._pendingGoalMutations.set(e, h);
      const p = (r?._checkpointEpoch ?? 0) + 1,
        g = r?.status,
        f = r?.abortReason,
        v = n?.resumeAbortedComposer === !0 && g === "aborted" && f === "user";
      l || this._goalReconciler.cancel(e), this._composerDataService.updateComposerData(i, {
        conversationState: c,
        ...(l ? {} : {
          _checkpointEpoch: p
        }),
        ...(v ? {
          status: "completed",
          abortReason: void 0
        } : {})
      }, void 0, {
        reason: "goal_mutation",
        hostOwned: "unknown"
      });
      try {
        await this._composerDataService.manuallyPersistComposerOrThrow(e), await this._storageService.flush();
      } catch (b) {
        if (h === void 0 || this._pendingGoalMutations.get(e) === h) {
          h !== void 0 && (u === void 0 ? this._pendingGoalMutations.delete(e) : this._pendingGoalMutations.set(e, u));
          const y = this._composerDataService.getComposerData(i)?.conversationState;
          this._composerDataService.updateComposerData(i, {
            conversationState: new ig({
              ...(y ?? s),
              goalState: o
            }),
            ...(v ? {
              status: g,
              abortReason: f
            } : {})
          }, void 0, {
            reason: "goal_mutation",
            hostOwned: "unknown"
          });
        }
        try {
          await this._composerDataService.manuallyPersistComposerOrThrow(e), await this._storageService.flush();
        } catch (y) {
          this._structuredLogService.warn("composer", "goal mutation rollback persist failed", {
            composerId: e,
            error: String(y)
          });
        }
        throw !l && o.status === iTe.ACTIVE && this.runIdleHooks(e), b;
      }
      return !l && n?.reconcileActiveGoalAfterWrite === !0 && a.next?.status === iTe.ACTIVE && this.runIdleHooks(e), !0;
    }
    _idleHooks() {
      return [{
        name: "checkGoal",
        run: e => this._goalReconciler.reconcile(e),
        cancel: e => this._goalReconciler.cancel(e)
      }];
    }
    async runIdleHooks(e) {
      this._backgroundWorkService.hasPendingCompletions(e) && (await this._maybeDispatchBackgroundCompletions(e));
      for (const t of this._idleHooks()) await t.run(e);
    }
    cancelIdleHooks(e) {
      for (const t of this._idleHooks()) t.cancel(e);
    }
    prewarmAgentHostSession(e) {
      this._agentHostService.prewarmSession(e), this._prewarmLegacyExecHosts("submit");
    }
    async runSendPrewarm(e, t) {
      const n = async i => {
        if (t.aborted) return;
        let r;
        const s = new Promise(o => {
          r = o;
        });
        t.addEventListener("abort", r, {
          once: !0
        });
        try {
          await Promise.race([i(), s]);
        } catch {} finally {
          t.removeEventListener("abort", r);
        }
      };
      await Promise.all([n(() => this._aiService.getModelDetails({
        composerId: e
      })), this._cursorAgentHostEnablementService.isCursorAgentHostEnabled() ? void 0 : n(() => this._agentClientService.prewarm()), n(() => this._prewarmComposerForSend(e, t))]);
    }
    async _prewarmComposerForSend(e, t) {
      const n = this._composerDataService.getComposerDataIfLoaded(e);
      if (!this._ownsBackgroundCompletion(n?.workspaceIdentifier) || n !== void 0 && WG(n)) return;
      await this._composerDataService.getComposerHandleById(e);
      const i = this._composerDataService.getComposerDataIfLoaded(e);
      t.aborted || i === void 0 || WG(i) || (this._agentHostService.prewarmSession(e, "focus"), this._prewarmLegacyExecHosts("focus"));
    }
    _prewarmLegacyExecHosts(e) {
      if (!this._cursorAgentHostEnablementService.isCursorAgentHostEnabled() && this._legacyExecHostPrewarm === void 0) try {
        const t = this._extensionService.startMissingLocalExtensionHosts().then(() => {
          this._metricsService.increment({
            stat: "cursor.agent_exec.host_prewarm",
            tags: {
              outcome: "ready",
              trigger: e
            }
          });
        }, () => {
          this._metricsService.increment({
            stat: "cursor.agent_exec.host_prewarm",
            tags: {
              outcome: "failed",
              trigger: e
            }
          });
        }).finally(() => {
          this._legacyExecHostPrewarm === t && (this._legacyExecHostPrewarm = void 0);
        });
        this._legacyExecHostPrewarm = t;
      } catch {}
    }
    _finalizeStatusAfterFailedBackgroundCompletion(e, t) {
      const n = this._composerDataService.getComposerData(e);
      n?.status !== "generating" || n.chatGenerationUUID || this._composerDataService.updateComposerDataSetStore(e, i => {
        i("status", "aborted"), i("abortReason", t), i("generatingBubbleIds", []);
      });
    }
    _handleAwaitCompletionSuppressionUpdate(e, t) {
      const n = t.message.case;
      if (n !== "toolCallStarted" && n !== "toolCallCompleted") return;
      const i = t.message.value.toolCall;
      if (!i || i.tool.case !== "awaitToolCall") return;
      const r = i.tool.value.args?.taskId?.trim() ?? "";
      if (r.length === 0) return;
      let s = this._pendingAwaitTaskIdsByComposerId.get(e);
      if (s || (s = new Set(), this._pendingAwaitTaskIdsByComposerId.set(e, s)), n === "toolCallStarted") {
        s.add(r);
        return;
      }
      s.delete(r), s.size === 0 && this._pendingAwaitTaskIdsByComposerId.delete(e);
      const o = i.tool.value.result?.result;
      RJv(o).case === "complete" && this._backgroundWorkService.suppress(e, r), this._maybeDispatchBackgroundCompletions(e);
    }
    async getAgentStreamResponse(e, t) {
      var n = [];
      try {
        const s = g7(n, qv(e.withName("getAgentStreamResponse"))),
          {
            modelDetails: o,
            generationUUID: a,
            composerHandle: c,
            abortController: l,
            conversationState: u,
            historyRewrite: h,
            headers: p,
            onFirstToken: g,
            onHeader: f,
            onConnectionStateChange: v,
            conversationActionOverride: b,
            onUndeliveredAskQuestionActions: y,
            interruptedPendingToolCallResolutions: w,
            diffTabGitAction: E,
            selectedContextOverride: x,
            onNetworkPhaseStart: A,
            onPreSendTimings: M,
            onRequestContextBytes: D,
            onRequestContextForOutcome: L,
            onStreamSetupTimings: O,
            onFirstMessage: F,
            onFirstMessageNetwork: H,
            onFirstNonHeartbeatResponse: B,
            onTtftBreakdown: G,
            onGatewayRequest: j,
            onTurnRuntimeSelected: q,
            parentAgentToolCallIdOverride: z,
            beforeSubmitPromptHookAdditionalContexts: Y,
            customModeIntent: Z
          } = t,
          X = c.composerId,
          K = sTt(s.ctx, {
            requestId: a,
            composerId: X
          });
        await this.streamFromAgentBackend(K, {
          modelDetails: o,
          generationUUID: a,
          composerHandle: c,
          abortController: l,
          conversationState: u,
          historyRewrite: h,
          headers: p,
          onFirstToken: g,
          onHeader: f,
          onConnectionStateChange: v,
          conversationActionOverride: b,
          onUndeliveredAskQuestionActions: y,
          interruptedPendingToolCallResolutions: w,
          diffTabGitAction: E,
          selectedContextOverride: x,
          onNetworkPhaseStart: A,
          onPreSendTimings: M,
          onRequestContextBytes: D,
          onRequestContextForOutcome: L,
          onStreamSetupTimings: O,
          onFirstMessage: F,
          onFirstMessageNetwork: H,
          onFirstNonHeartbeatResponse: B,
          onTtftBreakdown: G,
          onGatewayRequest: j,
          onTurnRuntimeSelected: q,
          parentAgentToolCallIdOverride: z,
          beforeSubmitPromptHookAdditionalContexts: Y,
          customModeIntent: Z
        });
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Cj(n, i, r);
      }
    }
    handleUserMessageAppended(e, t, n, i, r) {
      const s = e.userMessage;
      if (!s) return;
      const o = this._composerDataService.getHandleIfLoaded(t),
        a = o ? this._composerDataService.getLoadedConversation(o) : [],
        c = ait(s.simulatedMsgReason) ? s.simulatedMsgReason : void 0,
        l = s.isSimulatedMsg === !0 && c !== void 0 ? T5n(s.simulatedMessageMetadata, r) ?? XJi(s.simulatedMessageMetadata, {
          includeWhenEmpty: !0,
          defaultToEmpty: !0
        }) : void 0,
        u = Avt(s.messageId),
        h = s.isSimulatedMsg === !0 && c !== void 0,
        p = h || s.isSimulatedMsg === !0 && u,
        g = Yqt(void 0, s),
        f = {
          ...Ef(),
          type: kr.HUMAN,
          text: s.text,
          richText: Iva(s.richText, s.text),
          createdAt: new Date().toISOString(),
          serverBubbleId: s.messageId,
          ...(p ? {
            isSimulatedMsg: !0,
            ...(h ? {
              simulatedMsgReason: c,
              ...(l !== void 0 && {
                simulatedMessageMetadata: l
              })
            } : {})
          } : {}),
          ...(g !== void 0 ? {
            eventNotification: g
          } : {})
        };
      if (u) {
        const w = o !== void 0 && a.some(E => E.bubbleId === s.messageId || E.serverBubbleId === s.messageId);
        if (o && !w && this._composerDataService.appendComposerBubbles(o, [f]), o) {
          const E = o.data.subagentInfo;
          E !== void 0 && E.sideChatBoundaryInjected !== !0 && this._composerDataService.updateComposerDataSetStore(o, x => x("subagentInfo", {
            ...E,
            sideChatBoundaryInjected: !0
          }));
        }
        return;
      }
      if (a.length >= 1 && a.length <= 2 && a.every(w => w.type === kr.AI && (!w.text || w.text.trim() === ""))) {
        o && (this._composerDataService.appendComposerBubbles(o, [f]), this._composerDataService.updateComposerDataSetStore(o, w => w("fullConversationHeadersOnly", E => {
          const x = E.findIndex(D => D.bubbleId === f.bubbleId);
          if (x === -1) return E;
          const A = E[x],
            M = E.filter((D, L) => L !== x);
          return [A, ...M];
        })));
        return;
      }
      let b;
      for (const w of a) if (w.type === kr.HUMAN && w.serverBubbleId === s.messageId) {
        b = w;
        break;
      }
      if (b === void 0 && i !== void 0 && s.messageId === i && (b = a.find(w => w.type === kr.HUMAN && w.bubbleId === i)), b) {
        if (o) {
          const w = Iva(s.richText, s.text, b.richText);
          this._composerDataService.updateComposerBubble(o, b.bubbleId, {
            serverBubbleId: b.serverBubbleId ?? s.messageId,
            isOptimistic: !1,
            text: s.text.length > 0 ? s.text : b.text,
            richText: w,
            isSimulatedMsg: b.isSimulatedMsg || s.isSimulatedMsg,
            simulatedMsgReason: ait(s.simulatedMsgReason) ? s.simulatedMsgReason : b.simulatedMsgReason,
            simulatedMessageMetadata: T5n(s.simulatedMessageMetadata, b.simulatedMessageMetadata) ?? T5n(void 0, r),
            ...(g !== void 0 ? {
              eventNotification: g
            } : {})
          });
        }
        return;
      }
      const y = (() => {
        const w = a.findIndex(E => E.type === kr.HUMAN && !E.serverBubbleId && E.isOptimistic === !0 && E.bubbleId === s.messageId);
        if (w !== -1) return w;
        for (let E = a.length - 1; E >= 0; E -= 1) {
          const x = a[E];
          if (x.type === kr.HUMAN && !x.serverBubbleId && x.text === s.text) return E;
        }
        return -1;
      })();
      if (y !== -1 && o) {
        const w = a[y],
          E = Iva(s.richText, s.text, w.richText);
        this._composerDataService.updateComposerBubble(o, w.bubbleId, {
          serverBubbleId: s.messageId,
          isOptimistic: !1,
          text: s.text.length > 0 ? s.text : w.text,
          richText: E,
          isSimulatedMsg: w.isSimulatedMsg || s.isSimulatedMsg,
          simulatedMsgReason: ait(s.simulatedMsgReason) ? s.simulatedMsgReason : w.simulatedMsgReason,
          simulatedMessageMetadata: T5n(s.simulatedMessageMetadata, w.simulatedMessageMetadata) ?? T5n(void 0, r),
          ...(g !== void 0 ? {
            eventNotification: g
          } : {})
        }), a.slice(y + 1).some(A => A.type === kr.AI) || n();
        return;
      }
      o && (this._composerDataService.appendComposerBubbles(o, [f]), this._composerViewsService.triggerScrollToBottom(o)), n();
    }
    async *handleCloudAgentInteractionUpdates({
      ctx: e,
      interactionUpdates: t,
      composerDataHandle: n,
      abortController: i,
      createEmptyAiBubble: r,
      bcId: s,
      composerId: o
    }) {
      const a = new crt(this._instantiationService, n, n.data.conversationActionManager, n.data.chatGenerationUUID);
      let c = 0,
        l;
      try {
        for await (const u of t) {
          if (c++, i.signal.throwIfAborted(), !u.interactionUpdate) {
            const p = new Error("Interaction update is missing interaction update");
            throw this._structuredLogService.error("background_composer", "Interaction update is missing interaction update", p, {
              bcId: s,
              composerId: o,
              offsetKey: u.offsetKey
            }), p;
          }
          const h = u.interactionUpdate;
          if (this._handleAwaitCompletionSuppressionUpdate(o, h), this._fireInteractionUpdates(o, [h]), h.message.case === "stepStarted") {
            if (l) {
              const p = l.interactionUpdate?.message;
              if (p?.case !== "stepStarted") throw new Error("Last step started update is not a step started update");
              if (p.value.stepId === h.message.value.stepId) throw this._structuredLogService.warn("background_composer", "Duplicate step-started event", {
                bcId: s,
                composerId: o,
                stepId: Number(h.message.value.stepId),
                offsetKey: u.offsetKey
              }), new iir(u.offsetKey);
            }
            l = u;
          }
          if (h.message.case !== "turnEnded") {
            if (h.message.case === "postRequestPrompt") {
              const p = h.message.value,
                g = this._composerDataService.getLastBubble(n);
              g && this._composerDataService.updateComposerDataSetStore(n, f => f("conversationMap", g.bubbleId, "errorDetails", {
                title: p.title,
                message: p.message,
                requestId: "",
                error: new Mb({
                  error: uo.CUSTOM_MESSAGE,
                  details: new KXe({
                    title: p.title,
                    detail: p.message,
                    showRequestId: !1,
                    additionalInfo: {
                      hideIcon: "true",
                      hideKeybindings: "true"
                    }
                  })
                }),
                extraButtons: [{
                  label: p.buttonLabel,
                  variant: "primary",
                  callback: () => {
                    this._openerService.open(Ae.parse(p.buttonUrl));
                  }
                }]
              }));
              continue;
            }
            if (h.message.case === "feedbackRequest") {
              const {
                requestId: p,
                canonicalModelName: g,
                categories: f,
                categoryGroups: v,
                title: b,
                negativeTitle: y,
                commentPlaceholder: w
              } = h.message.value;
              this._composerDataService.updateComposerDataSetStore(n, E => {
                E("feedbackRequest", {
                  requestId: p,
                  canonicalModelName: g,
                  categories: f.map(x => ({
                    id: x.id,
                    label: x.label
                  })),
                  categoryGroups: v.map(x => ({
                    id: x.id,
                    prompt: x.prompt,
                    categories: x.categories.map(A => ({
                      id: A.id,
                      label: A.label
                    }))
                  })),
                  title: b,
                  negativeTitle: y,
                  commentPlaceholder: w
                });
              });
              continue;
            }
            if (h.message.case === "userMessageAppended") {
              this.handleUserMessageAppended(h.message.value, o, r, n.data.createdFromBackgroundAgent?.kickoffMessageId);
              continue;
            }
            await a.sendUpdate(e, h);
          }
        }
      } catch (u) {
        throw u instanceof iir ? (this._structuredLogService.debug("background_composer", "Duplicate step-started event detected, restarting stream", {
          bcId: s,
          composerId: o,
          offsetKey: u.offsetKey
        }), u) : (this._structuredLogService.debug("composer", "Error streaming from background agent", {
          errorMessage: u instanceof Error ? u.message : String(u),
          bcId: s,
          composerId: o
        }), u);
      } finally {
        a.dispose();
      }
      if (i.signal.aborted && i.signal.throwIfAborted(), c !== 0) throw new Error(`Stream ended unexpectedly with ${c} updates received`);
    }
    handleConversationCheckpoint(e, t, n, i, r) {
      if (i !== void 0 && i !== (t.data._checkpointEpoch ?? 0)) return;
      const s = this._pendingGoalMutations.get(t.composerId),
        o = s === void 0 ? e : g$S(e, s);
      s !== void 0 && o === void 0 && this._pendingGoalMutations.delete(t.composerId);
      const a = o ?? e,
        c = a.tokenDetails,
        l = cOh(c),
        u = uOh(c),
        h = Date.now(),
        p = lOh(c, n?.modelName !== "default");
      this._composerDataService.updateComposerDataSetStore(t, g => {
        p && (g("contextUsagePercent", p.contextUsagePercent), g("contextTokensUsed", p.contextTokensUsed), g("contextTokenLimit", p.contextTokenLimit)), l !== void 0 ? g("promptTokenBreakdown", l) : c !== void 0 && g("promptTokenBreakdown", void 0), u !== void 0 ? g("promptContextUsageTree", u) : c !== void 0 && g("promptContextUsageTree", void 0), g("conversationState", a), g("conversationCheckpointLastUpdatedAt", h);
      }, {
        reason: "agent_checkpoint",
        hostOwned: "unknown",
        span: r === void 0 ? void 0 : mZ(r)
      });
    }
    getModeFromComposerMode(e) {
      return cpe(e);
    }
    async resolveRewindConversationState(e, t, n) {
      const i = t.composerId;
      let r;
      const s = await S7S(e, {
        bubble: n,
        conversationHeaders: t.data.fullConversationHeadersOnly,
        conversationState: t.data.conversationState,
        blobStore: {
          getBlob: (o, a) => {
            const c = new AN(this._storageService, i);
            return r ??= this._agentHostProviderService.hasProvider() ? EOo(i, this._agentHostService, c) : c, r.getBlob(o, a);
          }
        }
      });
      if (s.kind === "missing") throw this._structuredLogService.warn("composer", "Refusing to rewind: no conversation state for the edited message", {
        composerId: i,
        bubbleId: n.bubbleId,
        reason: s.reason,
        hasStampedSnapshotId: (n.conversationStateBlobIdHex?.length ?? 0) > 0,
        conversationTurnCount: t.data.conversationState.turns.length
      }), new ECt("[composer] cannot resubmit this message: its conversation state is unavailable", {
        errorType: "non_retriable",
        errorCode: "composer_rewind_anchor_missing"
      });
      return s.conversationState;
    }
    async summarize(e, t) {
      const n = e.composerId,
        i = this._composerIdToAccessor.get(n);
      if (!i) throw new Error(`No resource accessor found for composer: ${n}`);
      await this._agentService.summarize(Vh(), {
        composerId: n,
        resourceAccessor: i,
        abortController: t,
        onCheckpoint: r => {
          this.handleConversationCheckpoint(r, e, void 0, void 0);
        },
        onTurnRuntimeSelected: this._turnRuntimeRecorder(e, e.data.subagentInfo !== void 0)
      });
    }