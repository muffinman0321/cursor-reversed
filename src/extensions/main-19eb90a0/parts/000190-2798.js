2798(e, t, r) {
      "use strict";

      r.d(t, {
        y: () => n
      });
      class n {
        constructor(e, t) {
          this.runId = e, this.entries = new Map(), this.order = [], this.runEnded = !1, this.generateDeliveryBatchId = t?.generateDeliveryBatchId ?? (() => crypto.randomUUID()), this.now = t?.now ?? (() => Date.now()), this.onStateChange = t?.onStateChange;
        }
        admit(e) {
          if ("" === e.injectionId) return {
            kind: "rejected",
            reason: "empty_injection_id"
          };
          const t = this.entries.get(e.injectionId);
          return void 0 !== t ? {
            kind: "duplicate",
            state: t.state
          } : e.expectedRunId !== this.runId ? {
            kind: "rejected",
            reason: "run_mismatch"
          } : this.runEnded ? "user" === e.source ? (this.record(e, {
            kind: "queued_for_next_turn"
          }), {
            kind: "queued_for_next_turn"
          }) : (this.record(e, {
            kind: "rejected",
            reason: "run_ended"
          }), {
            kind: "rejected",
            reason: "run_ended"
          }) : (this.record(e, {
            kind: "queued"
          }), {
            kind: "queued"
          });
        }
        cancel(e) {
          const t = this.entries.get(e);
          return void 0 !== t && "queued" === t.state.kind && void 0 === t.claimedBatchId && (this.transition(t, {
            kind: "cancelled"
          }), !0);
        }
        claimBatch(e) {
          for (const t of this.entries.values()) if (t.source === e && void 0 !== t.claimedBatchId) return;
          const t = this.order.map(e => this.entries.get(e)).filter(t => void 0 !== t && t.source === e && "queued" === t.state.kind && void 0 === t.claimedBatchId);
          if (0 === t.length) return;
          const r = this.generateDeliveryBatchId();
          for (const e of t) e.claimedBatchId = r;
          return {
            deliveryBatchId: r,
            source: e,
            injections: t.map(e => ({
              injectionId: e.injectionId,
              payload: e.payload
            }))
          };
        }
        ackDelivered(e, t) {
          const r = this.now();
          for (const n of this.entries.values()) n.claimedBatchId === e && (n.claimedBatchId = void 0, this.transition(n, {
            kind: "delivered",
            step: t,
            deliveryBatchId: e,
            deliveredAtMs: r
          }));
        }
        ackDeliveredInjection(e, t) {
          const r = this.entries.get(e);
          if (void 0 === r || void 0 === r.claimedBatchId) return;
          const n = r.claimedBatchId;
          r.claimedBatchId = void 0, this.transition(r, {
            kind: "delivered",
            step: t,
            deliveryBatchId: n,
            deliveredAtMs: this.now()
          });
        }
        failDeliveredInjection(e) {
          const t = this.entries.get(e);
          return void 0 !== t && "delivered" === t.state.kind && ("user" === t.source ? this.transition(t, {
            kind: "queued_for_next_turn"
          }) : this.transition(t, {
            kind: "rejected",
            reason: "run_ended"
          }), !0);
        }
        retagQueuedUserInjectionsToNextTurn() {
          const e = [];
          for (const t of this.order) {
            const r = this.entries.get(t);
            void 0 !== r && "user" === r.source && "queued" === r.state.kind && void 0 === r.claimedBatchId && (this.transition(r, {
              kind: "queued_for_next_turn"
            }), e.push(r.injectionId));
          }
          return e;
        }
        endRun(e) {
          const t = e?.retagClaimed ?? !0;
          this.runEnded = !0;
          for (const e of this.entries.values()) "queued" === e.state.kind && (t || void 0 === e.claimedBatchId) && (e.claimedBatchId = void 0, "user" === e.source ? this.transition(e, {
            kind: "queued_for_next_turn"
          }) : this.transition(e, {
            kind: "rejected",
            reason: "run_ended"
          }));
        }
        getState(e) {
          return this.entries.get(e)?.state;
        }
        oldestPendingAdmittedAtMs(e) {
          for (const t of this.order) {
            const r = this.entries.get(t);
            if (void 0 !== r && r.source === e && "queued" === r.state.kind && void 0 === r.claimedBatchId && void 0 !== r.admittedAtMs) return r.admittedAtMs;
          }
        }
        pendingCount(e) {
          let t = 0;
          for (const r of this.entries.values()) "queued" !== r.state.kind || void 0 !== r.claimedBatchId || void 0 !== e && r.source !== e || t++;
          return t;
        }
        record(e, t) {
          const r = {
            injectionId: e.injectionId,
            source: e.source,
            payload: e.payload,
            state: t,
            ...("queued" === t.kind ? {
              admittedAtMs: this.now()
            } : {})
          };
          this.entries.set(e.injectionId, r), this.order.push(e.injectionId), this.onStateChange?.(e.injectionId, t);
        }
        transition(e, t) {
          e.state = t, this.onStateChange?.(e.injectionId, t);
        }
      }
    },
    3411(e, t, r) {
      "use strict";

      r.d(t, {
        h: () => a
      });
      var n = r(37949),
        s = r(69584),
        o = r(91434);
      const i = (0, n.h)("ControlledConversationActionManager");
      class a {
        get signal() {
          return this.abortController.signal;
        }
        get abortRequested() {
          return this.abortCalled;
        }
        constructor() {
          this.abortCallbacks = [], this.abortController = new AbortController(), this.acceptsActions = !0, this.disposed = !1, this.abortStarted = !1, this.abortCalled = !1, this.runActive = !1, this.unprocessedUserMessages = [], this.clientStream = (0, o.Jt)();
        }
        addAbortCallback(e) {
          this.abortCallbacks.push(e);
        }
        abort(e, t) {
          this.abortCalled = !0;
          if (this.abortController.signal.aborted || this.abortStarted) return;
          const r = t?.interruptedPendingToolCallResolutions;
          if (this.abortStarted = !0, !this.runActive) {
            this.abortController.abort(e);
            for (const e of this.abortCallbacks) e();
            return void (this.abortCallbacks.length = 0);
          }
          const n = this.abortController,
            o = [...this.abortCallbacks];
          this.abortCallbacks.length = 0, this.submitConversationAction(new s.QFf({
            action: {
              case: "cancelAction",
              value: new s.TTG({
                reason: e,
                interruptedPendingToolCallResolutions: r
              })
            }
          })).catch(() => {}).finally(() => {
            n.abort(e);
            for (const e of o) e();
            if (this.abortController === n) {
              const e = [...this.abortCallbacks];
              this.abortCallbacks.length = 0;
              for (const t of e) t();
            }
          });
        }
        async submitConversationAction(e) {
          if (!this.acceptsActions) throw new o.W2("ControlledConversationActionManager is not accepting actions");
          if ("userMessageAction" === e.action.case) {
            const t = e.action.value.userMessage;
            t && this.unprocessedUserMessages.push(t);
          }
          await this.clientStream.write(e);
        }
        queueFollowUpUserMessage(e) {
          if (this.disposed || this.abortStarted) throw new o.W2("ControlledConversationActionManager run was aborted or disposed");
          this.unprocessedUserMessages.push(e);
        }
        async enqueueReplayableConversationAction(e) {
          if ("asyncAskQuestionCompletionAction" !== e.action.case) throw new TypeError("Only asyncAskQuestionCompletionAction can use enqueue acknowledgement");
          if (!this.acceptsActions) throw new o.W2("ControlledConversationActionManager is not accepting actions");
          this.clientStream.write(e).catch(() => {});
        }
        markMessageAsProcessed(e) {
          this.unprocessedUserMessages = this.unprocessedUserMessages.filter(t => t.messageId !== e.messageId);
        }
        requeueMessage(e) {
          this.unprocessedUserMessages.some(t => t.messageId === e.messageId) || this.unprocessedUserMessages.unshift(e);
        }
        getUnprocessedUserMessages() {
          return [...this.unprocessedUserMessages];
        }
        hasUnprocessedMessages() {
          return this.unprocessedUserMessages.length > 0;
        }
        close() {
          this.acceptsActions = !1, this.clientStream.close();
        }
        reopen() {
          this.disposed || this.acceptsActions || this.resetStream();
        }
        resetStream() {
          if (this.disposed) throw new o.W2("ControlledConversationActionManager disposed");
          this.acceptsActions = !1, this.clientStream.close(), this.clientStream = (0, o.Jt)(), this.acceptsActions = !0, this.abortController = new AbortController(), this.abortStarted = !1;
          for (const e of this.unprocessedUserMessages) this.clientStream.write(new s.QFf({
            action: {
              case: "userMessageAction",
              value: new s.Vtf({
                userMessage: e
              })
            }
          })).catch(() => {});
        }
        async run(e, t) {
          const r = this.clientStream;
          this.runActive = !0;
          try {
            for await (const n of r) try {
              await t.write(n);
            } catch (t) {
              i.error(e, "Error writing conversation action", t);
            }
          } catch (e) {
            if (!(e instanceof o.W2)) throw e;
          } finally {
            this.clientStream === r && (this.runActive = !1);
          }
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.abortCallbacks.length = 0, this.acceptsActions = !1, this.clientStream.throw(new o.W2("ControlledConversationActionManager disposed")));
        }
      }
    },
    98739(e, t, r) {
      "use strict";

      r.d(t, {
        D$: () => u,
        FC: () => l,
        Sc: () => i,
        nb: () => a
      });
      var n = r(37949),
        s = r(2798);
      const o = (0, n.h)("RemoteConversationActionManager");
      Error;
      function i(e) {
        return "object" == typeof e && null !== e && "intentional" in e && !0 === e.intentional;
      }
      class a {
        async pop(e) {}
        async peek(e) {}
      }
      class c extends Error {
        constructor() {
          super(...arguments), this.name = "ConversationActionMailboxOverflowError";
        }
      }
      class l {
        constructor(e) {
          this.maxActions = e, this.queue = [];
        }
        get length() {
          return this.queue.length;
        }
        push(e) {
          if (!0 === this.interceptor?.(e)) return !1;
          if (this.queue.length >= this.maxActions) throw new c("Conversation action mailbox limit exceeded");
          return this.queue.push(e), !0;
        }
        setInterceptor(e) {
          this.interceptor = e;
          const t = [...this.queue];
          this.clear();
          for (const r of t) e(r) || this.queue.push(r);
        }
        shift() {
          return this.queue.shift();
        }
        peek() {
          return this.queue[0];
        }
        clear() {
          this.queue.length = 0;
        }
      }
      class u {
        constructor(e, t, r, n) {
          this.mailbox = t, this.cancel = r, this.transformedActions = new WeakMap(), this.injectionDeliveryBuffer = [], this.injectionAdmittedListeners = new Set(), this.listenerCtx = e, this.subagentCanceler = n?.subagentCanceler, this.sideChannelHandlers = n?.sideChannelHandlers ?? {}, this.transform = n?.transform, this.contextInjectionOptions = n?.contextInjection, void 0 !== this.contextInjectionOptions && (this.injectionLedger = new s.y(this.contextInjectionOptions.activeRunId, {
            onStateChange: this.contextInjectionOptions.onInjectionStateChange
          })), t.setInterceptor(e => this.handleImmediateAction(e));
        }
        endRun() {
          this.injectionLedger?.endRun({
            retagClaimed: !1
          }), this.resyncOverduePendingSteerFallback();
        }
        resyncOverduePendingSteerFallback() {
          const e = this.injectionLedger?.oldestPendingAdmittedAtMs("user");
          if (void 0 !== this.overduePendingSteerTimer && (clearTimeout(this.overduePendingSteerTimer), this.overduePendingSteerTimer = void 0), void 0 === e) return;
          const t = Math.max(0, e + 3e5 - Date.now()),
            r = setTimeout(() => {
              this.overduePendingSteerTimer = void 0;
              const e = this.injectionLedger?.retagQueuedUserInjectionsToNextTurn() ?? [];
              e.length > 0 && o.info(this.listenerCtx, "Overdue pending context injections converted to queued follow-ups", {
                convertedInjectionIds: e
              });
            }, t);
          r.unref?.(), this.overduePendingSteerTimer = r;
        }
        handleImmediateAction(e) {
          if ("cancelAction" === e.action.case) {
            const t = e.action.value.reason || "unknown";
            o.info(this.listenerCtx, "Cancel action received", {
              reason: t
            });
            const r = [...new Set([...(e.action.value.interruptedPendingToolCallResolutions?.resolutions.filter(e => "taskResult" === e.resolution.case).map(e => e.toolCallId) ?? [])])];
            return this.mailbox.clear(), this.injectionDeliveryBuffer.length = 0, this.injectionLedger?.endRun(), this.resyncOverduePendingSteerFallback(), this.subagentCanceler?.cancelAll({
              intentional: !0,
              reason: "cancel action",
              excludeToolCallIds: r
            }), this.cancel(), !0;
          }
          if ("cancelSubagentAction" === e.action.case) {
            const t = e.action.value.subagentId;
            return t && this.subagentCanceler && this.subagentCanceler.cancel(t), !0;
          }
          if ("injectContextAction" === e.action.case) return this.handleInjectContext(e, e.action.value), !0;
          if ("backgroundShellAction" === e.action.case || "backgroundSubagentAction" === e.action.case) {
            const t = e.action.case,
              r = e.action.value.toolCallId,
              n = this.sideChannelHandlers[t];
            if (r && n) return n(r).catch(e => {
              o.error(this.listenerCtx, `Error in side-channel handler for ${t}`, e);
            }), !0;
          }
          return !1;
        }
        handleInjectContext(e, t) {
          if (void 0 === this.injectionLedger || void 0 === this.contextInjectionOptions) return void o.info(this.listenerCtx, "InjectContextAction received without context-injection support; dropping", {
            injectionId: t.injectionId
          });
          if ("systemContext" === t.payload.case) return o.info(this.listenerCtx, "System context injection rejected", {
            injectionId: t.injectionId,
            producer: t.payload.value.producer
          }), void this.contextInjectionOptions.onInjectionStateChange?.(t.injectionId, {
            kind: "rejected",
            reason: "producer_not_allowlisted"
          });
          if ("userContext" !== t.payload.case || void 0 === t.payload.value.userMessage) return o.info(this.listenerCtx, "Context injection rejected: missing user payload", {
            injectionId: t.injectionId
          }), void this.contextInjectionOptions.onInjectionStateChange?.(t.injectionId, {
            kind: "rejected",
            reason: "invalid_payload"
          });
          const r = this.injectionLedger.admit({
            injectionId: t.injectionId,
            expectedRunId: t.expectedRunId,
            source: "user",
            payload: {
              envelope: e,
              userContext: t.payload.value
            }
          });
          if (o.info(this.listenerCtx, "Context injection admission", {
            injectionId: t.injectionId,
            expectedRunId: t.expectedRunId,
            admission: r.kind,
            ...("rejected" === r.kind ? {
              reason: r.reason
            } : {})
          }), "queued" === r.kind) {
            this.resyncOverduePendingSteerFallback();
            for (const e of this.injectionAdmittedListeners) try {
              e();
            } catch (e) {
              o.error(this.listenerCtx, "Error in injection-admitted listener", e);
            }
          }
          "rejected" === r.kind && this.contextInjectionOptions.onInjectionStateChange?.(t.injectionId, {
            kind: "rejected",
            reason: r.reason
          });
        }
        cancelInjection(e) {
          const t = this.injectionLedger?.cancel(e) ?? !1;
          return t && this.resyncOverduePendingSteerFallback(), t;
        }
        getInjectionState(e) {
          return this.injectionLedger?.getState(e);
        }
        peekIsClaimedInjection() {
          return void 0 !== this.injectionDeliveryBuffer[0];
        }
        failConsumedInjectionDelivery() {
          const e = this.lastConsumedInjectionId;
          if (this.lastConsumedInjectionId = void 0, void 0 === e) return !1;
          const t = this.injectionLedger?.failDeliveredInjection(e) ?? !1;
          return t && o.info(this.listenerCtx, "Consumed injection reverted after turn-build failure", {
            injectionId: e
          }), t;
        }
        getContextInjectionToolSignal() {
          const e = this.injectionLedger;
          if (void 0 !== e) return {
            hasPendingUserInjections: () => e.pendingCount("user") > 0,
            onUserInjectionAdmitted: e => (this.injectionAdmittedListeners.add(e), () => {
              this.injectionAdmittedListeners.delete(e);
            })
          };
        }
        claimPendingInjectionsIfIdle() {
          if (void 0 === this.injectionLedger || this.mailbox.length > 0 || this.injectionDeliveryBuffer.length > 0) return;
          const e = this.injectionLedger.claimBatch("user");
          void 0 !== e && (e.injections.forEach(e => {
            const {
              envelope: t,
              userContext: r
            } = e.payload;
            this.injectionDeliveryBuffer.push({
              injectionId: e.injectionId,
              action: {
                _privacyMode: t._privacyMode,
                triggeringAuthId: t.triggeringAuthId,
                triggeringUserInfo: t.triggeringUserInfo,
                action: {
                  case: "userMessageAction",
                  value: {
                    _privacyMode: t._privacyMode,
                    userMessage: r.userMessage,
                    requestContext: r.requestContext,
                    prependUserMessages: []
                  }
                }
              }
            });
          }), o.info(this.listenerCtx, "Context injection batch claimed", {
            deliveryBatchId: e.deliveryBatchId,
            batchSize: e.injections.length
          }), this.resyncOverduePendingSteerFallback());
        }
        async pop(e) {
          const t = this.injectionDeliveryBuffer.shift();
          if (void 0 !== t) return this.injectionLedger?.ackDeliveredInjection(t.injectionId, this.contextInjectionOptions?.currentStep?.() ?? 0), this.lastConsumedInjectionId = t.injectionId, t.action;
          this.lastConsumedInjectionId = void 0;
          const r = this.mailbox.length,
            n = this.mailbox.shift(),
            s = this.mailbox.length;
          return "userMessageAction" === n?.action.case && r >= 3 && o.info(this.listenerCtx, "conversation_action_queue_dequeue", {
            queueDepthBefore: r,
            queueDepthAfter: s,
            actionCase: n.action.case,
            userMessageId: n.action.value.userMessage?.messageId
          }), void 0 === n ? (this.claimPendingInjectionsIfIdle(), void 0 !== this.injectionDeliveryBuffer[0] ? this.pop(e) : void 0) : await this.transformOnce(n);
        }
        async peek(e) {
          if (void 0 !== this.injectionDeliveryBuffer[0]) return this.injectionDeliveryBuffer[0].action;
          const t = this.mailbox.peek();
          return void 0 !== t ? await this.transformOnce(t) : (this.claimPendingInjectionsIfIdle(), this.injectionDeliveryBuffer.at(0)?.action);
        }
        push(e) {
          const t = this.mailbox.length,
            r = "userMessageAction" === e.action.case ? e.action.value.userMessage?.messageId : void 0,
            n = "userMessageAction" === e.action.case ? e.action.value.prependUserMessages?.length ?? 0 : 0;
          if (!this.mailbox.push(e)) return;
          const s = this.mailbox.length;
          (n > 0 || s >= 3) && o.info(this.listenerCtx, "conversation_action_queue_enqueue", {
            queueDepthBefore: t,
            queueDepthAfter: s,
            actionCase: e.action.case,
            userMessageId: r,
            prependUserMessagesCount: n
          });
        }
        transformOnce(e) {
          if (void 0 === this.transform) return Promise.resolve(e);
          const t = this.transformedActions.get(e);
          if (void 0 !== t) return t;
          const r = this.transform(e);
          return this.transformedActions.set(e, r), r;
        }
      }
    },
    25442(e, t, r) {
      "use strict";

      r.d(t, {
        Mc: () => l,
        OV: () => n,
        Wt: () => u,
        e1: () => o,
        fT: () => s,
        qb: () => d
      });
      function n(e, t) {
        const r = e?.lastAccruedAtMs;
        return function (e, t, r) {
          return void 0 === t ? e : e + Math.max(0, r - t);
        }(function (e) {
          return Number(e?.activeDurationMs ?? BigInt(0));
        }(e), void 0 === r ? void 0 : Number(r), t);
      }
      function s(e, t) {
        return {
          activeDurationMs: e?.activeDurationMs ?? BigInt(0),
          lastAccruedAtMs: BigInt(t)
        };
      }
      function o(e, t) {
        return {
          activeDurationMs: BigInt(n(e, t)),
          lastAccruedAtMs: void 0
        };
      }
      function i(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function a(e) {
        return e.some(e => {
          try {
            return !(i(t = JSON.parse(e)) && ("assistant" === t.role ? "string" == typeof t.content || Array.isArray(t.content) && !t.content.some(e => i(e) && "tool-call" === e.type) : "tool" === t.role && Array.isArray(t.content) && t.content.every(e => i(e) && "tool-result" === e.type && "string" == typeof e.toolCallId && "string" == typeof e.toolName)));
          } catch {
            return !0;
          }
          var t;
        });
      }
      const c = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      function l(e, t) {
        return void 0 !== e && u(e, t) && 1 === e.status && c.test(e.goalId);
      }
      function u(e, t) {
        return void 0 === e.agentSessionId ? e.conversationId === t.conversationId : function (e, t) {
          if (void 0 === e.agentSessionId) return !0;
          return e.agentSessionId.length > 0 && void 0 !== t && t.length > 0 && e.agentSessionId === t;
        }(e, t.agentSessionId);
      }
      function d(e) {
        const t = e.goalState;
        if (e.featureEnabled && l(t, {
          conversationId: e.conversationId,
          agentSessionId: e.agentSessionId
        }) && !a(e.pendingToolCallMessages)) return {
          goalId: t.goalId
        };
      }
    },
    38812(e, t, r) {
      "use strict";

      r.d(t, {
        Lm: () => u,
        h8: () => l,
        oF: () => d
      });
      var n = r(68892),
        s = r(48170),
        o = r(76476),
        i = r(23476),
        a = r(37735),
        c = r(39738);
      async function l(e, t) {
        await t.flushPostTurnEndedWork?.(e);
      }
      class u extends Error {
        constructor(e, t = {}) {
          super(e), this.name = "InteractionListenerStreamClosedError", this.cause = t.cause, Object.setPrototypeOf(this, new.target.prototype);
        }
      }
      function d(e, t) {
        switch (e.query.case) {
          case "webSearchRequestQuery":
            return c.x1.webSearchRejected(e.id, t);
          case "webFetchRequestQuery":
            return c.x1.webFetchRejected(e.id, t);
          case "askQuestionInteractionQuery":
            return c.x1.askQuestion(e.id, new n.tz({
              result: {
                case: "rejected",
                value: new n.ox({
                  reason: t
                })
              }
            }));
          case "switchModeRequestQuery":
            return c.x1.switchModeRejected(e.id, t);
          case "createPlanRequestQuery":
            return c.x1.createPlan(e.id, new s.bK({
              result: {
                case: "error",
                value: new s.iY({
                  error: t
                })
              }
            }));
          case "setupVmEnvironmentArgs":
            return c.x1.setupVmEnvironment(e.id, new a.r$({
              result: {
                case: "success",
                value: new a.JH({})
              }
            }));
          case "replaceEnvArgs":
            return c.x1.replaceEnv(e.id, new i.dV({
              result: {
                case: "failure",
                value: new i.uq({
                  errorMessage: t,
                  setupLogs: ""
                })
              }
            }));
          case "prManagementRequestQuery":
            return c.x1.prManagement(e.id, new o.HL({
              result: {
                case: "error",
                value: new o.K$({
                  error: t
                })
              }
            }));
          case "mcpAuthRequestQuery":
            return c.x1.mcpAuthRejected(e.id, t);
          case "connectScmRequestQuery":
            return c.x1.connectScmRejected(e.id, t);
          case "generateImageRequestQuery":
            return c.x1.generateImageRejected(e.id, t);
          case void 0:
            return;
          default:
            return e.query;
        }
      }
      u.telemetryName = "InteractionListenerStreamClosedError";
    },
    39738(e, t, r) {
      "use strict";

      r.d(t, {
        Cz: () => y,
        NN: () => v,
        RM: () => m,
        S_: () => h,
        Wy: () => _,
        ZX: () => p,
        cR: () => w,
        ic: () => g,
        l4: () => d,
        or: () => f
      });
      var n = r(69584),
        s = r(90028),
        o = r(48170),
        i = r(97747),
        a = r(16821),
        c = r(70682),
        l = r(337),
        u = r(32325);
      class d extends Error {
        constructor(e) {
          super(`Deferred interaction response requested for query ${e.id} (${e.query.case ?? "unknown"})`), this.query = e, this.name = "DeferredInteractionResponseError", Object.setPrototypeOf(this, new.target.prototype);
        }
      }
      async function p(e, t, r) {
        const s = await e.query(t, new n.Pd7({
          query: {
            case: "webSearchRequestQuery",
            value: new u.KL({
              args: r
            })
          }
        }));
        if ("webSearchRequestResponse" !== s.result.case || !s.result.value) throw new Error(`Unexpected response for web search query: ${s.result.case}`);
        return s.result.value;
      }
      async function m(e, t, r, s) {
        const o = "boolean" == typeof s ? {
            skipApproval: s
          } : s ?? {},
          i = await e.query(t, new n.Pd7({
            query: {
              case: "webFetchRequestQuery",
              value: new l.Un({
                args: r,
                skipApproval: o.skipApproval ?? !1,
                smartModeApproval: o.smartModeApproval
              })
            }
          }));
        if ("webFetchRequestResponse" !== i.result.case || !i.result.value) throw new Error(`Unexpected response for web fetch query: ${i.result.case}`);
        return i.result.value;
      }
      async function h(e, t, r, s) {
        const o = await e.query(t, new n.Pd7({
          query: {
            case: "askQuestionInteractionQuery",
            value: new n.qZY({
              args: r,
              toolCallId: s
            })
          }
        }));
        if ("askQuestionInteractionResponse" !== o.result.case || !o.result.value) throw new Error(`Unexpected response for ask question query: ${o.result.case}`);
        return o.result.value;
      }
      async function f(e, t, r) {
        const s = await e.query(t, new n.Pd7({
          query: {
            case: "switchModeRequestQuery",
            value: new c.Nc({
              args: r
            })
          }
        }));
        if ("switchModeRequestResponse" !== s.result.case || !s.result.value) throw new Error(`Unexpected response for switch mode query: ${s.result.case}`);
        return s.result.value;
      }
      async function g(e, t, r, s) {
        const i = await e.query(t, new n.Pd7({
          query: {
            case: "createPlanRequestQuery",
            value: new o.vR({
              args: r,
              toolCallId: s
            })
          }
        }));
        if ("createPlanRequestResponse" !== i.result.case || !i.result.value) throw new Error(`Unexpected response for create plan query: ${i.result.case}`);
        return i.result.value;
      }
      async function y(e, t, r) {
        const s = await e.query(t, new n.Pd7({
          query: {
            case: "setupVmEnvironmentArgs",
            value: r
          }
        }));
        if ("setupVmEnvironmentResult" !== s.result.case || !s.result.value) throw new Error(`Unexpected response for setup VM environment query: ${s.result.case}`);
        return s.result.value;
      }
      async function w(e, t, r) {
        const s = await e.query(t, new n.Pd7({
          query: {
            case: "replaceEnvArgs",
            value: r
          }
        }));
        if ("replaceEnvResult" !== s.result.case || !s.result.value) throw new Error(`Unexpected response for replace env query: ${s.result.case}`);
        return s.result.value;
      }
      async function v(e, t, r) {
        const s = await e.query(t, new n.Pd7({
          query: {
            case: "mcpAuthRequestQuery",
            value: new a.uL({
              args: r
            })
          }
        }));
        if ("mcpAuthRequestResponse" !== s.result.case || !s.result.value) throw new Error(`Unexpected response for MCP auth query: ${s.result.case}`);
        return s.result.value;
      }
      async function _(e, t, r) {
        const o = await e.query(t, new n.Pd7({
          query: {
            case: "connectScmRequestQuery",
            value: new s.$1({
              args: r
            })
          }
        }));
        if ("connectScmRequestResponse" !== o.result.case || !o.result.value) throw new Error(`Unexpected response for connect SCM query: ${o.result.case}`);
        return o.result.value;
      }
      const b = {
        webSearchApproved: e => new n.Y5({
          id: e,
          result: {
            case: "webSearchRequestResponse",
            value: new u.lI({
              result: {
                case: "approved",
                value: new u.XJ()
              }
            })
          }
        }),
        webSearchRejected: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "webSearchRequestResponse",
            value: new u.lI({
              result: {
                case: "rejected",
                value: new u.yc({
                  reason: t ?? ""
                })
              }
            })
          }
        }),
        webFetchApproved: e => new n.Y5({
          id: e,
          result: {
            case: "webFetchRequestResponse",
            value: new l.fS({
              result: {
                case: "approved",
                value: new l.Hs()
              }
            })
          }
        }),
        webFetchRejected: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "webFetchRequestResponse",
            value: new l.fS({
              result: {
                case: "rejected",
                value: new l.m$({
                  reason: t ?? ""
                })
              }
            })
          }
        }),
        askQuestion: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "askQuestionInteractionResponse",
            value: new n.zT({
              result: t
            })
          }
        }),
        switchModeApproved: e => new n.Y5({
          id: e,
          result: {
            case: "switchModeRequestResponse",
            value: new c.w$({
              result: {
                case: "approved",
                value: new c.q5()
              }
            })
          }
        }),
        switchModeRejected: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "switchModeRequestResponse",
            value: new c.w$({
              result: {
                case: "rejected",
                value: new c.rA({
                  reason: t ?? ""
                })
              }
            })
          }
        }),
        createPlan: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "createPlanRequestResponse",
            value: new o.gz({
              result: t
            })
          }
        }),
        setupVmEnvironment: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "setupVmEnvironmentResult",
            value: t
          }
        }),
        replaceEnv: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "replaceEnvResult",
            value: t
          }
        }),
        prManagement: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "prManagementResult",
            value: t
          }
        }),
        mcpAuthApproved: e => new n.Y5({
          id: e,
          result: {
            case: "mcpAuthRequestResponse",
            value: new a.h({
              result: {
                case: "approved",
                value: new a.D5()
              }
            })
          }
        }),
        mcpAuthRejected: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "mcpAuthRequestResponse",
            value: new a.h({
              result: {
                case: "rejected",
                value: new a.OI({
                  reason: t ?? "Authentication was rejected"
                })
              }
            })
          }
        }),
        connectScmApproved: e => new n.Y5({
          id: e,
          result: {
            case: "connectScmRequestResponse",
            value: new s.qG({
              result: {
                case: "approved",
                value: new s.O9()
              }
            })
          }
        }),
        connectScmRejected: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "connectScmRequestResponse",
            value: new s.qG({
              result: {
                case: "rejected",
                value: new s.lB({
                  reason: t ?? "Connecting GitHub was skipped"
                })
              }
            })
          }
        }),
        connectScmFailed: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "connectScmRequestResponse",
            value: new s.qG({
              result: {
                case: "failed",
                value: new s.ik({
                  error: t ?? "Failed to connect GitHub"
                })
              }
            })
          }
        }),
        generateImageApproved: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "generateImageRequestResponse",
            value: new i.vW({
              result: {
                case: "approved",
                value: new i.l3({
                  description: t ?? ""
                })
              }
            })
          }
        }),
        generateImageRejected: (e, t) => new n.Y5({
          id: e,
          result: {
            case: "generateImageRequestResponse",
            value: new i.vW({
              result: {
                case: "rejected",
                value: new i.Uq({
                  reason: t ?? ""
                })
              }
            })
          }
        })
      };
      r.d(t, ["x1", 0, b]);
    }