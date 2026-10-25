_hasLiveTurn(t) {
      const e = t.chatGenerationUUID;
      return t.status === "generating" || t.conversationActionManager !== void 0 || e !== void 0 && this._aiService.streamingAbortControllers.has(e);
    }
    async runSubscriptionNotificationAction(t, e, n) {
      if (e.length === 0 || n?.abortSignal?.aborted === !0) return "skipped";
      const i = t.composerId,
        r = this._composerDataService.getComposerData(t);
      if (r === void 0) return "skipped";
      if (this._hasLiveTurn(r) || this._composerDataService.getIsBlockingUserDecision(t) || this._composerUtilsService.getHasPendingQuestionnaireAwaitingInput(t)) return "busy";
      const s = new FI({
          action: {
            case: "subscriptionNotificationAction",
            value: new U$o({
              notifications: [...e],
              sendToInteractionListener: !0
            })
          }
        }),
        o = new AbortController();
      this._subscriptionWakeupAbortControllers.set(i, o);
      const a = n?.abortSignal,
        l = () => o.abort(a?.reason);
      a?.addEventListener("abort", l, {
        once: !0
      });
      try {
        return await this._runWakeupAction(Yp(), t, {
          spanName: "dispatchSubscriptionNotificationAction",
          action: s,
          messageId: `subscription-notification-${xi()}`,
          abortController: o,
          skipOn: "abort",
          appendedMessageIsDelivered: !0,
          finalizeStatusOnFailure: !0,
          prepare: async c => (await Lze(this._asyncOperationRegistry, i, "request_context_provider_wait", () => this._waitForPushRequestContextProviderRegistration(c), {
            enteredAt: Date.now()
          }), {}),
          buildHooks: ({
            createEmptyAiBubble: c,
            kickoffMessageId: u
          }) => ({
            onInteractionUpdate: d => {
              d.message.case === "userMessageAppended" && (this._composerDataService.updateComposerDataSetStore(t, h => {
                h("status", "generating");
              }), this.handleUserMessageAppended(d.message.value, i, c, u, void 0)), this._fireInteractionUpdates(i, [d]);
            }
          })
        });
      } finally {
        a?.removeEventListener("abort", l), this._subscriptionWakeupAbortControllers.get(i) === o && this._subscriptionWakeupAbortControllers.delete(i);
      }
    }
    silenceBackgroundCompletionsForArchivedComposer(t) {
      this._backgroundWorkService.muteComposerCompletions(t), this.cancelBackgroundCompletionAction(t);
    }
    _syncBackgroundShellComposerPins() {
      const t = new Set();
      for (const e of this._backgroundWorkService.backgroundWorkItems.value) e.kind === "shell" && t.add(e.composerId);
      for (const e of this._backgroundShellComposerPins.keys()) t.has(e) || this._backgroundShellComposerPins.delete(e);
      for (const e of t) {
        if (this._backgroundShellComposerPins.has(e)) continue;
        const n = this._composerDataService.getHandleIfLoaded(e);
        n && this._backgroundShellComposerPins.set(e, n);
      }
    }
    async _retryBackgroundCompletions(t, e) {
      if (this._completionDispatchInFlightComposerIds.has(t) || (await this._maybeDispatchBackgroundCompletions(t), this._backgroundWorkService.hasPendingCompletions(t))) return;
      const n = this._composerDataService.getHandleIfLoaded(t);
      n && this._composerDataService.updateComposerBubble(n, e, {
        errorDetails: void 0
      });
    }
    _ownsBackgroundCompletion(t) {
      return Wus({
        isGlass: !!this._environmentService.isGlass,
        currentWorkspaceId: this._workspaceContextService.getWorkspace().id,
        composerWorkspaceIdentifier: t
      });
    }
    _dropUserCancelledSubagentWakeups(t) {
      const e = [],
        n = [];
      for (const i of t) IsI(i.payload) ? e.push(i.id) : n.push(i);
      return e.length > 0 && this._backgroundWorkService.nack(e, {
        requeue: !1
      }), n;
    }
    _requeueBackgroundCompletionWakeups(t, e) {
      const n = this._composerDataService.getComposerData(t),
        i = pKi(n) ? this._dropUserCancelledSubagentWakeups(e) : [...e];
      return i.length > 0 && this._backgroundWorkService.nack(i.map(r => r.id), {
        requeue: !0
      }), {
        kept: i,
        composerData: n
      };
    }
    async _maybeDispatchBackgroundCompletions(t) {
      if (!this._ownsBackgroundCompletion(this._composerDataService.getComposerDataIfLoaded(t)?.workspaceIdentifier)) return;
      const e = this._experimentService.checkFeatureGate("long_running_jobs", {
          disableExposureLog: !1
        }),
        n = this._completionDispatchInFlightComposerIds.has(t),
        i = this._backgroundWorkService.hasPendingCompletions(t);
      if (n || !i) return;
      const r = this._composerDataService.getHandleIfLoaded(t);
      if (!r) return;
      const s = this._composerDataService.getComposerData(r);
      if (s?.isArchived === !0) {
        this.silenceBackgroundCompletionsForArchivedComposer(t);
        return;
      }
      if (s?.isNAL === !0) {
        this._completionDispatchInFlightComposerIds.add(t);
        try {
          for (; this._backgroundWorkService.hasPendingCompletions(t);) {
            const o = this._composerDataService.getHandleIfLoaded(t);
            if (!o) return;
            const a = this._composerDataService.getComposerData(o);
            if (a?.isArchived === !0) {
              this.silenceBackgroundCompletionsForArchivedComposer(t);
              return;
            }
            if (a?.isNAL !== !0 || this._hasLiveTurn(a) || this._composerDataService.getIsBlockingUserDecision(o) || this._composerUtilsService.getHasPendingQuestionnaireAwaitingInput(o) || !this._ownsBackgroundCompletion(a.workspaceIdentifier)) return;
            const l = this._backgroundWorkService.pull(t);
            if (l.length === 0) return;
            const c = this._pendingAwaitTaskIdsByComposerId.get(t) ?? new Set(),
              u = l.filter(_ => (e || _.source === "interactive-child" || _.payload.notificationContext === "user_driven_interactive_child") && !c.has(_.payload.taskId.trim())),
              d = new Set(u.map(_ => _.id)),
              h = l.filter(_ => !d.has(_.id));
            if (this._backgroundWorkService.nack(h.map(_ => _.id), {
              requeue: !0
            }), u.length === 0) return;
            let p = u;
            if (pKi(a) && (p = this._dropUserCancelledSubagentWakeups(u)), p.length === 0) return;
            const f = pKi(a),
              g = p.map(_ => _.payload);
            jrI({
              composerDataHandle: o,
              composerDataService: this._composerDataService,
              completions: g
            });
            try {
              const _ = this._composerDataService.getComposerData(o)?.conversationState,
                b = SsI(_),
                y = this._buildBackgroundTaskCompletionAction(g, b),
                S = g.map(w => $sI([w]));
              if ((await this._runBackgroundTaskCompletionAction(Yp(), o, y, S)) === "completed") {
                this._backgroundWorkService.ack(p.map(T => T.id));
                const w = p.map(T => T.payload.outputPath).filter(T => T !== void 0 && Y_d(T)).sort();
                await this._commitPairedCloudChildInboxCursor(o, w);
              } else if (this._composerDataService.getComposerData(o)?.isArchived === !0) {
                this.silenceBackgroundCompletionsForArchivedComposer(t);
                return;
              } else {
                this._requeueBackgroundCompletionWakeups(o, p);
                return;
              }
            } catch (_) {
              if (this._composerDataService.getComposerData(o)?.isArchived === !0) {
                this.silenceBackgroundCompletionsForArchivedComposer(t), _Rb(_) && this._finalizeStatusAfterFailedBackgroundCompletion(o, "user");
                return;
              }
              if (_Rb(_)) {
                const I = this._composerDataService.getComposerData(o);
                this._finalizeStatusAfterFailedBackgroundCompletion(o, I?.abortReason === "remote_control" ? "remote_control" : "user");
                const {
                  kept: A,
                  composerData: P
                } = this._requeueBackgroundCompletionWakeups(o, p);
                this._structuredLogService.info("composer", "Background task completion dispatch aborted by user; requeued", {
                  composerId: t,
                  completionTaskIds: A.map(M => M.payload.taskId),
                  dispatchableCount: A.length,
                  status: P?.status
                });
                return;
              }
              const {
                  kept: b,
                  composerData: y
                } = this._requeueBackgroundCompletionWakeups(o, p),
                S = _ instanceof Error ? _ : new Error(String(_));
              this._structuredLogService.error("composer", "Background task completion dispatch failed", S, {
                composerId: t,
                completionTaskIds: b.map(I => I.payload.taskId),
                dispatchableCount: b.length,
                modelName: a.modelConfig?.modelName,
                maxMode: a.modelConfig?.maxMode,
                status: y?.status
              }), this._structuredLogService.info("composer", "Requeued background task completions after failed dispatch", {
                composerId: t,
                completionTaskIds: b.map(I => I.payload.taskId)
              });
              const k = this._composerDataService.getComposerData(o),
                w = k?.status === "aborted" && k.abortReason === "error",
                T = pKi(k) && !f;
              if (!w && !T) {
                const I = _ instanceof KEt,
                  A = I ? _.displayInfo : void 0,
                  P = A?.title ?? "Error resuming chat",
                  M = A?.detail ?? "A background task finished, but the chat couldn't resume. Try again in a moment.",
                  N = {
                    ...Q_(),
                    type: qr.AI,
                    text: "",
                    createdAt: new Date().toISOString(),
                    errorDetails: {
                      title: P,
                      message: M,
                      requestId: wsI(S),
                      stackTrace: S.stack,
                      isRetryable: I || CsI(S),
                      extraButtons: [{
                        id: "retry-background-completion",
                        label: "Resume",
                        variant: "primary",
                        callback: () => {
                          this._retryBackgroundCompletions(t, N.bubbleId);
                        }
                      }]
                    }
                  };
                await this._composerDataService.appendComposerBubbles(o, [N]), this._composerViewsService.triggerScrollToBottom(o), ods({
                  composerHandle: o,
                  isGlass: !!this._environmentService.isGlass,
                  composerDataService: this._composerDataService,
                  composerViewsService: this._composerViewsService,
                  glassActiveAgentService: this._glassActiveAgentService
                }), I && this._extensionHostExitAlertService.reportStoppedAgent(t);
              }
              this._finalizeStatusAfterFailedBackgroundCompletion(o, "error");
              return;
            }
          }
        } finally {
          this._completionDispatchInFlightComposerIds.delete(t), this._backgroundWorkService.hasPendingCompletions(t) || this.runIdleHooks(t);
        }
      }
    }
    async _runGoalContinuationAction(t, e, n, i) {
      const r = e.composerId,
        s = this._composerDataService.getComposerData(e)?.conversationState?.goalState?.continuationCount ?? 0;
      return this._runWakeupAction(t, e, {
        spanName: "dispatchGoalContinuationAtIdle",
        action: new FI({
          action: {
            case: "goalContinuationAction",
            value: new j$o()
          }
        }),
        messageId: xi(),
        abortController: i,
        skipOn: "abort",
        finalizeStatusOnFailure: !0,
        prepare: async o => (await Lze(this._asyncOperationRegistry, r, "request_context_provider_wait", () => this._waitForPushRequestContextProviderRegistration(o), {
          enteredAt: Date.now()
        }), {}),
        buildHooks: ({
          createEmptyAiBubble: o,
          kickoffMessageId: a
        }) => ({
          onInteractionUpdate: l => {
            l.message.case === "userMessageAppended" && this.handleUserMessageAppended(l.message.value, r, o, a), this._fireInteractionUpdates(r, [l]);
          }
        }),
        beforeClaim: () => this._getGoalReconciliationCandidate(e)?.goalId === n.goalId,
        afterCompleted: async () => {
          await Promise.all([this._composerDataService.manuallyPersistComposer(r), this._composerDataService.saveComposers()]), await this._storageService.flush();
        },
        afterSettled: ({
          isCompleted: o,
          isAborted: a,
          errored: l
        }) => {
          !o || a || l || (this._composerDataService.getComposerData(e)?.conversationState?.goalState?.continuationCount ?? 0) <= s || this.runIdleHooks(r);
        }
      });
    }
    pauseGoalForUserInterrupt(t) {
      try {
        const e = this._composerDataService.getHandleIfLoaded(t);
        if (e === void 0) return;
        const n = this._composerDataService.getComposerData(e)?.conversationState,
          i = n?.goalState;
        if (n === void 0 || i === void 0 || i.status !== c6e.ACTIVE) return;
        const r = new mg({
          ...n,
          goalState: SRb(i)
        });
        this._composerDataService.updateComposerData(e, {
          conversationState: r
        }, void 0, {
          reason: "goal_mutation",
          hostOwned: "unknown"
        }), (async () => {
          try {
            await this._composerDataService.manuallyPersistComposerOrThrow(t), await this._storageService.flush();
          } catch (s) {
            this._structuredLogService.warn("composer", "pauseGoalForUserInterrupt: persist failed", {
              composerId: t,
              error: String(s)
            });
          }
        })();
      } catch (e) {
        this._structuredLogService.warn("composer", "pauseGoalForUserInterrupt failed; leaving the goal active", {
          composerId: t,
          error: String(e)
        });
      }
    }
    async pauseGoal(t) {
      await this._writeGoalState(t, e => e.status === c6e.ACTIVE ? {
        next: SRb(e)
      } : void 0);
    }
    async resumeGoal(t) {
      if (!(await this._writeGoalState(t, i => i.status === c6e.PAUSED ? {
        next: GsI(i)
      } : void 0, {
        resumeAbortedComposer: !0
      }))) return;
      this._composerDataService.getHandleIfLoaded(t)?.data.status !== "generating" && this.runIdleHooks(t);
    }
    async clearGoal(t) {
      await this._writeGoalState(t, () => ({
        next: void 0
      }));
    }
    async updateGoalObjective(t, e) {
      const n = e.trim();
      if (n.length === 0) throw new Error("A goal needs an objective");
      await this._writeGoalState(t, i => i.objective === n ? void 0 : {
        next: new toi({
          ...i,
          objective: n
        })
      }, {
        reconcileActiveGoalAfterWrite: !0
      });
    }
    async _writeGoalState(t, e, n) {
      const i = this._composerDataService.getHandleIfLoaded(t);
      if (i === void 0) throw new Error(`Composer ${t} is not loaded`);
      const r = this._composerDataService.getComposerData(i),
        s = r?.conversationState,
        o = s?.goalState;
      if (s === void 0 || o === void 0) return !1;
      const a = e(o);
      if (a === void 0) return !1;
      const l = new mg({
          ...s,
          goalState: a.next
        }),
        c = r?.status === "generating",
        u = this._pendingGoalMutations.get(t),
        d = c ? {
          baselineGoalId: u?.baselineGoalId ?? o.goalId,
          baselineObjective: u?.baselineObjective ?? o.objective,
          baselineStatus: u?.baselineStatus ?? o.status,
          nextGoalState: a.next
        } : void 0;
      d !== void 0 && this._pendingGoalMutations.set(t, d);
      const h = (r?._checkpointEpoch ?? 0) + 1,
        p = r?.status,
        f = r?.abortReason,
        g = n?.resumeAbortedComposer === !0 && p === "aborted" && f === "user";
      c || this._goalReconciler.cancel(t), this._composerDataService.updateComposerData(i, {
        conversationState: l,
        ...(c ? {} : {
          _checkpointEpoch: h
        }),
        ...(g ? {
          status: "completed",
          abortReason: void 0
        } : {})
      }, void 0, {
        reason: "goal_mutation",
        hostOwned: "unknown"
      });
      try {
        await this._composerDataService.manuallyPersistComposerOrThrow(t), await this._storageService.flush();
      } catch (_) {
        if (d === void 0 || this._pendingGoalMutations.get(t) === d) {
          d !== void 0 && (u === void 0 ? this._pendingGoalMutations.delete(t) : this._pendingGoalMutations.set(t, u));
          const b = this._composerDataService.getComposerData(i)?.conversationState;
          this._composerDataService.updateComposerData(i, {
            conversationState: new mg({
              ...(b ?? s),
              goalState: o
            }),
            ...(g ? {
              status: p,
              abortReason: f
            } : {})
          }, void 0, {
            reason: "goal_mutation",
            hostOwned: "unknown"
          });
        }
        try {
          await this._composerDataService.manuallyPersistComposerOrThrow(t), await this._storageService.flush();
        } catch (b) {
          this._structuredLogService.warn("composer", "goal mutation rollback persist failed", {
            composerId: t,
            error: String(b)
          });
        }
        throw !c && o.status === c6e.ACTIVE && this.runIdleHooks(t), _;
      }
      return !c && n?.reconcileActiveGoalAfterWrite === !0 && a.next?.status === c6e.ACTIVE && this.runIdleHooks(t), !0;
    }
    _idleHooks() {
      return [{
        name: "checkGoal",
        run: t => this._goalReconciler.reconcile(t),
        cancel: t => this._goalReconciler.cancel(t)
      }];
    }
    async runIdleHooks(t) {
      this._backgroundWorkService.hasPendingCompletions(t) && (await this._maybeDispatchBackgroundCompletions(t));
      for (const e of this._idleHooks()) await e.run(t);
    }
    cancelIdleHooks(t) {
      for (const e of this._idleHooks()) e.cancel(t);
    }
    prewarmAgentHostSession(t) {
      this._agentHostService.prewarmSession(t), this._prewarmLegacyExecHosts("submit");
    }
    async runSendPrewarm(t, e) {
      const n = async i => {
        if (e.aborted) return;
        let r;
        const s = new Promise(o => {
          r = o;
        });
        e.addEventListener("abort", r, {
          once: !0
        });
        try {
          await Promise.race([i(), s]);
        } catch {} finally {
          e.removeEventListener("abort", r);
        }
      };
      await Promise.all([n(() => this._aiService.getModelDetails({
        composerId: t
      })), this._cursorAgentHostEnablementService.isCursorAgentHostEnabled() ? void 0 : n(() => this._agentClientService.prewarm()), n(() => this._prewarmComposerForSend(t, e))]);
    }
    async _prewarmComposerForSend(t, e) {
      const n = this._composerDataService.getComposerDataIfLoaded(t);
      if (!this._ownsBackgroundCompletion(n?.workspaceIdentifier) || n !== void 0 && mG(n)) return;
      await this._composerDataService.getComposerHandleById(t);
      const i = this._composerDataService.getComposerDataIfLoaded(t);
      e.aborted || i === void 0 || mG(i) || (this._agentHostService.prewarmSession(t, "focus"), this._prewarmLegacyExecHosts("focus"));
    }
    _prewarmLegacyExecHosts(t) {
      if (!this._cursorAgentHostEnablementService.isCursorAgentHostEnabled() && this._legacyExecHostPrewarm === void 0) try {
        const e = this._extensionService.startMissingLocalExtensionHosts().then(() => {
          this._metricsService.increment({
            stat: "cursor.agent_exec.host_prewarm",
            tags: {
              outcome: "ready",
              trigger: t
            }
          });
        }, () => {
          this._metricsService.increment({
            stat: "cursor.agent_exec.host_prewarm",
            tags: {
              outcome: "failed",
              trigger: t
            }
          });
        }).finally(() => {
          this._legacyExecHostPrewarm === e && (this._legacyExecHostPrewarm = void 0);
        });
        this._legacyExecHostPrewarm = e;
      } catch {}
    }
    _finalizeStatusAfterFailedBackgroundCompletion(t, e) {
      const n = this._composerDataService.getComposerData(t);
      n?.status !== "generating" || n.chatGenerationUUID || this._composerDataService.updateComposerDataSetStore(t, i => {
        i("status", "aborted"), i("abortReason", e), i("generatingBubbleIds", []);
      });
    }
    _handleAwaitCompletionSuppressionUpdate(t, e) {
      const n = e.message.case;
      if (n !== "toolCallStarted" && n !== "toolCallCompleted") return;
      const i = e.message.value.toolCall;
      if (!i || i.tool.case !== "awaitToolCall") return;
      const r = i.tool.value.args?.taskId?.trim() ?? "";
      if (r.length === 0) return;
      let s = this._pendingAwaitTaskIdsByComposerId.get(t);
      if (s || (s = new Set(), this._pendingAwaitTaskIdsByComposerId.set(t, s)), n === "toolCallStarted") {
        s.add(r);
        return;
      }
      s.delete(r), s.size === 0 && this._pendingAwaitTaskIdsByComposerId.delete(t);
      const o = i.tool.value.result?.result;
      _Ak(o).case === "complete" && this._backgroundWorkService.suppress(t, r), this._maybeDispatchBackgroundCompletions(t);
    }
    async getAgentStreamResponse(t, e) {
      var n = [];
      try {
        const s = CK(n, Oy(t.withName("getAgentStreamResponse"))),
          {
            modelDetails: o,
            generationUUID: a,
            composerHandle: l,
            abortController: c,
            conversationState: u,
            historyRewrite: d,
            headers: h,
            onFirstToken: p,
            onHeader: f,
            onConnectionStateChange: g,
            conversationActionOverride: _,
            onUndeliveredAskQuestionActions: b,
            interruptedPendingToolCallResolutions: y,
            diffTabGitAction: S,
            selectedContextOverride: k,
            onNetworkPhaseStart: w,
            onPreSendTimings: T,
            onRequestContextBytes: I,
            onRequestContextForOutcome: A,
            onStreamSetupTimings: P,
            onFirstMessage: M,
            onFirstMessageNetwork: N,
            onFirstNonHeartbeatResponse: O,
            onTtftBreakdown: U,
            onGatewayRequest: j,
            onTurnRuntimeSelected: $,
            parentAgentToolCallIdOverride: H,
            beforeSubmitPromptHookAdditionalContexts: W,
            customModeIntent: z
          } = e,
          K = l.composerId,
          G = QKt(s.ctx, {
            requestId: a,
            composerId: K
          });
        await this.streamFromAgentBackend(G, {
          modelDetails: o,
          generationUUID: a,
          composerHandle: l,
          abortController: c,
          conversationState: u,
          historyRewrite: d,
          headers: h,
          onFirstToken: p,
          onHeader: f,
          onConnectionStateChange: g,
          conversationActionOverride: _,
          onUndeliveredAskQuestionActions: b,
          interruptedPendingToolCallResolutions: y,
          diffTabGitAction: S,
          selectedContextOverride: k,
          onNetworkPhaseStart: w,
          onPreSendTimings: T,
          onRequestContextBytes: I,
          onRequestContextForOutcome: A,
          onStreamSetupTimings: P,
          onFirstMessage: M,
          onFirstMessageNetwork: N,
          onFirstNonHeartbeatResponse: O,
          onTtftBreakdown: U,
          onGatewayRequest: j,
          onTurnRuntimeSelected: $,
          parentAgentToolCallIdOverride: H,
          beforeSubmitPromptHookAdditionalContexts: W,
          customModeIntent: z
        });
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Wee(n, i, r);
      }
    }
    handleUserMessageAppended(t, e, n, i, r) {
      const s = t.userMessage;
      if (!s) return;
      const o = this._composerDataService.getHandleIfLoaded(e),
        a = o ? this._composerDataService.getLoadedConversation(o) : [],
        l = dEt(s.simulatedMsgReason) ? s.simulatedMsgReason : void 0,
        c = s.isSimulatedMsg === !0 && l !== void 0 ? JIi(s.simulatedMessageMetadata, r) ?? Tas(s.simulatedMessageMetadata, {
          includeWhenEmpty: !0,
          defaultToEmpty: !0
        }) : void 0,
        u = N9t(s.messageId),
        d = s.isSimulatedMsg === !0 && l !== void 0,
        h = d || s.isSimulatedMsg === !0 && u,
        p = QAn(void 0, s),
        f = {
          ...Q_(),
          type: qr.HUMAN,
          text: s.text,
          richText: zGc(s.richText, s.text),
          createdAt: new Date().toISOString(),
          serverBubbleId: s.messageId,
          ...(h ? {
            isSimulatedMsg: !0,
            ...(d ? {
              simulatedMsgReason: l,
              ...(c !== void 0 && {
                simulatedMessageMetadata: c
              })
            } : {})
          } : {}),
          ...(p !== void 0 ? {
            eventNotification: p
          } : {})
        };
      if (u) {
        const y = o !== void 0 && a.some(S => S.bubbleId === s.messageId || S.serverBubbleId === s.messageId);
        if (o && !y && this._composerDataService.appendComposerBubbles(o, [f]), o) {
          const S = o.data.subagentInfo;
          S !== void 0 && S.sideChatBoundaryInjected !== !0 && this._composerDataService.updateComposerDataSetStore(o, k => k("subagentInfo", {
            ...S,
            sideChatBoundaryInjected: !0
          }));
        }
        return;
      }
      if (a.length >= 1 && a.length <= 2 && a.every(y => y.type === qr.AI && (!y.text || y.text.trim() === ""))) {
        o && (this._composerDataService.appendComposerBubbles(o, [f]), this._composerDataService.updateComposerDataSetStore(o, y => y("fullConversationHeadersOnly", S => {
          const k = S.findIndex(I => I.bubbleId === f.bubbleId);
          if (k === -1) return S;
          const w = S[k],
            T = S.filter((I, A) => A !== k);
          return [w, ...T];
        })));
        return;
      }
      let _;
      for (const y of a) if (y.type === qr.HUMAN && y.serverBubbleId === s.messageId) {
        _ = y;
        break;
      }
      if (_ === void 0 && i !== void 0 && s.messageId === i && (_ = a.find(y => y.type === qr.HUMAN && y.bubbleId === i)), _) {
        if (o) {
          const y = zGc(s.richText, s.text, _.richText);
          this._composerDataService.updateComposerBubble(o, _.bubbleId, {
            serverBubbleId: _.serverBubbleId ?? s.messageId,
            isOptimistic: !1,
            text: s.text.length > 0 ? s.text : _.text,
            richText: y,
            isSimulatedMsg: _.isSimulatedMsg || s.isSimulatedMsg,
            simulatedMsgReason: dEt(s.simulatedMsgReason) ? s.simulatedMsgReason : _.simulatedMsgReason,
            simulatedMessageMetadata: JIi(s.simulatedMessageMetadata, _.simulatedMessageMetadata) ?? JIi(void 0, r),
            ...(p !== void 0 ? {
              eventNotification: p
            } : {})
          });
        }
        return;
      }
      const b = (() => {
        const y = a.findIndex(S => S.type === qr.HUMAN && !S.serverBubbleId && S.isOptimistic === !0 && S.bubbleId === s.messageId);
        if (y !== -1) return y;
        for (let S = a.length - 1; S >= 0; S -= 1) {
          const k = a[S];
          if (k.type === qr.HUMAN && !k.serverBubbleId && k.text === s.text) return S;
        }
        return -1;
      })();
      if (b !== -1 && o) {
        const y = a[b],
          S = zGc(s.richText, s.text, y.richText);
        this._composerDataService.updateComposerBubble(o, y.bubbleId, {
          serverBubbleId: s.messageId,
          isOptimistic: !1,
          text: s.text.length > 0 ? s.text : y.text,
          richText: S,
          isSimulatedMsg: y.isSimulatedMsg || s.isSimulatedMsg,
          simulatedMsgReason: dEt(s.simulatedMsgReason) ? s.simulatedMsgReason : y.simulatedMsgReason,
          simulatedMessageMetadata: JIi(s.simulatedMessageMetadata, y.simulatedMessageMetadata) ?? JIi(void 0, r),
          ...(p !== void 0 ? {
            eventNotification: p
          } : {})
        }), a.slice(b + 1).some(w => w.type === qr.AI) || n();
        return;
      }
      o && (this._composerDataService.appendComposerBubbles(o, [f]), this._composerViewsService.triggerScrollToBottom(o)), n();
    }
    async *handleCloudAgentInteractionUpdates({
      ctx: t,
      interactionUpdates: e,
      composerDataHandle: n,
      abortController: i,
      createEmptyAiBubble: r,
      bcId: s,
      composerId: o
    }) {
      const a = new _It(this._instantiationService, n, n.data.conversationActionManager, n.data.chatGenerationUUID);
      let l = 0,
        c;
      try {
        for await (const u of e) {
          if (l++, i.signal.throwIfAborted(), !u.interactionUpdate) {
            const h = new Error("Interaction update is missing interaction update");
            throw this._structuredLogService.error("background_composer", "Interaction update is missing interaction update", h, {
              bcId: s,
              composerId: o,
              offsetKey: u.offsetKey
            }), h;
          }
          const d = u.interactionUpdate;
          if (this._handleAwaitCompletionSuppressionUpdate(o, d), this._fireInteractionUpdates(o, [d]), d.message.case === "stepStarted") {
            if (c) {
              const h = c.interactionUpdate?.message;
              if (h?.case !== "stepStarted") throw new Error("Last step started update is not a step started update");
              if (h.value.stepId === d.message.value.stepId) throw this._structuredLogService.warn("background_composer", "Duplicate step-started event", {
                bcId: s,
                composerId: o,
                stepId: Number(d.message.value.stepId),
                offsetKey: u.offsetKey
              }), new Gus(u.offsetKey);
            }
            c = u;
          }
          if (d.message.case !== "turnEnded") {
            if (d.message.case === "postRequestPrompt") {
              const h = d.message.value,
                p = this._composerDataService.getLastBubble(n);
              p && this._composerDataService.updateComposerDataSetStore(n, f => f("conversationMap", p.bubbleId, "errorDetails", {
                title: h.title,
                message: h.message,
                requestId: "",
                error: new Mb({
                  error: ko.CUSTOM_MESSAGE,
                  details: new O$e({
                    title: h.title,
                    detail: h.message,
                    showRequestId: !1,
                    additionalInfo: {
                      hideIcon: "true",
                      hideKeybindings: "true"
                    }
                  })
                }),
                extraButtons: [{
                  label: h.buttonLabel,
                  variant: "primary",
                  callback: () => {
                    this._openerService.open(st.parse(h.buttonUrl));
                  }
                }]
              }));
              continue;
            }
            if (d.message.case === "feedbackRequest") {
              const {
                requestId: h,
                canonicalModelName: p,
                categories: f,
                categoryGroups: g,
                title: _,
                negativeTitle: b,
                commentPlaceholder: y
              } = d.message.value;
              this._composerDataService.updateComposerDataSetStore(n, S => {
                S("feedbackRequest", {
                  requestId: h,
                  canonicalModelName: p,
                  categories: f.map(k => ({
                    id: k.id,
                    label: k.label
                  })),
                  categoryGroups: g.map(k => ({
                    id: k.id,
                    prompt: k.prompt,
                    categories: k.categories.map(w => ({
                      id: w.id,
                      label: w.label
                    }))
                  })),
                  title: _,
                  negativeTitle: b,
                  commentPlaceholder: y
                });
              });
              continue;
            }
            if (d.message.case === "userMessageAppended") {
              this.handleUserMessageAppended(d.message.value, o, r, n.data.createdFromBackgroundAgent?.kickoffMessageId);
              continue;
            }
            await a.sendUpdate(t, d);
          }
        }
      } catch (u) {
        throw u instanceof Gus ? (this._structuredLogService.debug("background_composer", "Duplicate step-started event detected, restarting stream", {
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
      if (i.signal.aborted && i.signal.throwIfAborted(), l !== 0) throw new Error(`Stream ended unexpectedly with ${l} updates received`);
    }
    handleConversationCheckpoint(t, e, n, i, r) {
      if (i !== void 0 && i !== (e.data._checkpointEpoch ?? 0)) return;
      const s = this._pendingGoalMutations.get(e.composerId),
        o = s === void 0 ? t : qsI(t, s);
      s !== void 0 && o === void 0 && this._pendingGoalMutations.delete(e.composerId);
      const a = o ?? t,
        l = a.tokenDetails,
        c = zRf(l),
        u = KRf(l),
        d = Date.now(),
        h = VRf(l, n?.modelName !== "default");
      this._composerDataService.updateComposerDataSetStore(e, p => {
        h && (p("contextUsagePercent", h.contextUsagePercent), p("contextTokensUsed", h.contextTokensUsed), p("contextTokenLimit", h.contextTokenLimit)), c !== void 0 ? p("promptTokenBreakdown", c) : l !== void 0 && p("promptTokenBreakdown", void 0), u !== void 0 ? p("promptContextUsageTree", u) : l !== void 0 && p("promptContextUsageTree", void 0), p("conversationState", a), p("conversationCheckpointLastUpdatedAt", d);
      }, {
        reason: "agent_checkpoint",
        hostOwned: "unknown",
        span: r === void 0 ? void 0 : Wae(r)
      });
    }
    getModeFromComposerMode(t) {
      return ZCe(t);
    }
    async resolveRewindConversationState(t, e, n) {
      const i = e.composerId;
      let r;
      const s = await QrI(t, {
        bubble: n,
        conversationHeaders: e.data.fullConversationHeadersOnly,
        conversationState: e.data.conversationState,
        blobStore: {
          getBlob: (o, a) => {
            const l = new UD(this._storageService, i);
            return r ??= this._agentHostProviderService.hasProvider() ? FSl(i, this._agentHostService, l) : l, r.getBlob(o, a);
          }
        }
      });
      if (s.kind === "missing") throw this._structuredLogService.warn("composer", "Refusing to rewind: no conversation state for the edited message", {
        composerId: i,
        bubbleId: n.bubbleId,
        reason: s.reason,
        hasStampedSnapshotId: (n.conversationStateBlobIdHex?.length ?? 0) > 0,
        conversationTurnCount: e.data.conversationState.turns.length
      }), new uzt("[composer] cannot resubmit this message: its conversation state is unavailable", {
        errorType: "non_retriable",
        errorCode: "composer_rewind_anchor_missing"
      });
      return s.conversationState;
    }
    async summarize(t, e) {
      const n = t.composerId,
        i = this._composerIdToAccessor.get(n);
      if (!i) throw new Error(`No resource accessor found for composer: ${n}`);
      await this._agentService.summarize(Yp(), {
        composerId: n,
        resourceAccessor: i,
        abortController: e,
        onCheckpoint: r => {
          this.handleConversationCheckpoint(r, t, void 0, void 0);
        },
        onTurnRuntimeSelected: this._turnRuntimeRecorder(t, t.data.subagentInfo !== void 0)
      });
    }