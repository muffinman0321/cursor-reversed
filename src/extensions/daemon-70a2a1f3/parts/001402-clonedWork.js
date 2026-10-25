function clonedWork(work) {
  return {
    work: work.map(cloneAgentHostBackgroundWork)
  };
}
var AgentHostBackgroundWorkWatchers;
var init_background_work_watchers = __esm({
  "../agent-host/dist/kernel/background-work-watchers.js"() {
    "use strict";

    init_async_event_fanout();
    init_proto_clone();
    AgentHostBackgroundWorkWatchers = class {
      constructor() {
        this.fanout = new AsyncEventFanout();
      }
      subscribe(ctx, getSnapshot) {
        return this.fanout.drain(ctx, () => {
          const queue = {
            getSnapshot,
            events: new AsyncEventBuffer(),
            notify: void 0
          };
          this.fanout.add(queue);
          return {
            queue,
            initial: () => this.fanout.isClosed ? [] : [{
              event: {
                case: "snapshot",
                value: clonedWork(getSnapshot())
              }
            }]
          };
        });
      }
      emitState() {
        if (this.fanout.isClosed) {
          return;
        }
        this.fanout.forEach(queue => {
          this.fanout.enqueue(queue, {
            event: {
              case: "state",
              value: clonedWork(queue.getSnapshot())
            }
          });
        });
      }
      close() {
        this.fanout.close();
      }
    };
  }
});
var GoalRevision;
var init_goal_revision = __esm({
  "../agent-host/dist/kernel/goal-revision.js"() {
    "use strict";

    GoalRevision = class {
      constructor() {
        this.current = 0;
      }
      startTurn() {
        return {
          basedOn: this.current,
          finished: false
        };
      }
      finishTurn(turnGoalRevision) {
        turnGoalRevision.finished = true;
      }
      isCurrent(turnGoalRevision) {
        return turnGoalRevision.basedOn === this.current;
      }
      advance() {
        this.current += 1;
      }
      acceptTurnChange(turnGoalRevision) {
        this.advance();
        turnGoalRevision.basedOn = this.current;
      }
    };
  }
});
function checkpointWithGoalTokens({
  checkpoint,
  storedState
}) {
  const checkpointGoal = checkpoint.goalState;
  if (checkpointGoal === void 0) {
    return checkpoint;
  }
  const goal = new GoalState({
    ...checkpointGoal,
    contextTokensAdded: goalContextTokensAdded({
      checkpoint,
      checkpointGoal,
      storedState
    })
  });
  if (goal.equals(checkpointGoal)) {
    return checkpoint;
  }
  const next = cloneConversationState(checkpoint);
  next.goalState = goal;
  return next;
}
function goalContextTokensAdded({
  checkpoint,
  checkpointGoal,
  storedState
}) {
  const storedGoal = storedState.goalState;
  if (storedGoal === void 0 || storedGoal.goalId !== checkpointGoal.goalId) {
    return 0n;
  }
  const storedCount = storedGoal.contextTokensAdded ?? 0n;
  const checkpointTokens = checkpoint.tokenDetails?.usedTokens;
  const storedTokens = storedState.tokenDetails?.usedTokens;
  if (!checkpointTokens || !storedTokens) {
    return storedCount;
  }
  const growth = checkpointTokens - storedTokens;
  const activeDuringTurn = storedGoal.status === GoalStatus.ACTIVE || checkpointGoal.status === GoalStatus.ACTIVE;
  return activeDuringTurn && growth > 0 ? storedCount + BigInt(growth) : storedCount;
}
var init_goal_tokens = __esm({
  "../agent-host/dist/kernel/goal-tokens.js"() {
    "use strict";

    init_agent_pb();
    init_goal_tool_pb();
    init_proto_clone();
  }
});
function bubbledSubagentRequestId(correlation) {
  return `${BUBBLED_SUBAGENT_REQUEST_ID_PREFIX}${correlation.childSessionId}:${correlation.parentToolCallId}`;
}
function bubbledSubagentInteractionId(args) {
  return `${args.turnId}:${bubbledSubagentRequestId(args.correlation)}:${args.queryId}:${args.seq}`;
}
function surfacedSubagentRequestId(correlation) {
  return `subagent-surfaced:${correlation.childSessionId}:${correlation.parentToolCallId}`;
}
function surfacedSubagentInteractionId(args) {
  return `${args.turnId}:${surfacedSubagentRequestId(args.correlation)}:${args.queryId}:${args.seq}`;
}
var AgentHostInteractionListener;
var init_interaction_listener2 = __esm({
  "../agent-host/dist/session-core/interaction-listener.js"() {
    "use strict";

    init_bubbled_subagent_request_id();
    init_interaction_errors();
    AgentHostInteractionListener = class {
      constructor(sessionId, events, registry2) {
        this.sessionId = sessionId;
        this.events = events;
        this.registry = registry2;
        this.bubbledInteractionSeq = 0;
        this.hostInteractionSeq = 0;
        this.surfacedInteractionSeq = 0;
      }
      setActiveTurnId(turnId) {
        const previous = this.activeTurnId;
        this.activeTurnId = turnId;
        if (turnId === void 0 && previous !== void 0) {
          this.registry.cancelTurn(previous, new Error("Parent turn ended while interaction was still pending"), {
            bubbledReason: new AgentHostNoActiveParentTurnError(this.sessionId)
          });
        }
      }
      cancelBubbledFromChild(correlation, reason) {
        this.registry.settleRejectByRequestId({
          requestId: bubbledSubagentRequestId(correlation),
          reason: reason ?? "Subagent force-backgrounded; cancelling pending bubbled interaction"
        });
      }
      getActiveTurnId() {
        return this.activeTurnId;
      }
      setUpdateInterceptor(intercept) {
        this.interceptUpdate = intercept;
      }
      async sendUpdate(_ctx, update) {
        if (this.interceptUpdate?.(update) === true) {
          return;
        }
        this.events.appendInteractionUpdate(update);
      }
      async query(ctx, query) {
        const turnId = this.activeTurnId;
        if (turnId === void 0) {
          throw new Error(`Agent host interaction query has no active turn: ${this.sessionId}`);
        }
        return this.registry.query(ctx, turnId, query);
      }
      async queryFromChild(ctx, query, correlation) {
        const {
          turnId,
          key
        } = this.bubbledKey(correlation, query.id);
        return this.registry.query(ctx, turnId, query, key);
      }
      async querySurfacedForSubagent(ctx, query, correlation) {
        const {
          turnId,
          key
        } = this.surfacedKey(correlation, query.id);
        return this.registry.query(ctx, turnId, query, key);
      }
      async askHostQuestion(ctx, question) {
        const turnId = this.activeTurnId;
        if (turnId === void 0) {
          throw new Error(`Agent host question has no active turn: ${this.sessionId}`);
        }
        const seq2 = ++this.hostInteractionSeq;
        return this.registry.askHostQuestion(ctx, turnId, question, {
          requestId: `host:${seq2}`,
          interactionId: `${turnId}:host:${seq2}`
        });
      }
      async askHostQuestionFromChild(ctx, question, correlation) {
        const {
          turnId,
          key
        } = this.bubbledKey(correlation, 0);
        return this.registry.askHostQuestion(ctx, turnId, question, key);
      }
      async askHostQuestionSurfacedForSubagent(ctx, question, correlation) {
        const {
          turnId,
          key
        } = this.surfacedKey(correlation, 0);
        return this.registry.askHostQuestion(ctx, turnId, question, key);
      }
      bubbledKey(correlation, queryId) {
        const turnId = this.activeTurnId;
        if (turnId === void 0) {
          throw new AgentHostNoActiveParentTurnError(this.sessionId);
        }
        const seq2 = ++this.bubbledInteractionSeq;
        return {
          turnId,
          key: {
            requestId: bubbledSubagentRequestId(correlation),
            interactionId: bubbledSubagentInteractionId({
              turnId,
              correlation,
              queryId,
              seq: seq2
            })
          }
        };
      }
      surfacedKey(correlation, queryId) {
        const turnId = this.activeTurnId;
        if (turnId === void 0) {
          throw new Error(`Agent host surfaced interaction has no active child turn: ${this.sessionId}`);
        }
        const seq2 = ++this.surfacedInteractionSeq;
        return {
          turnId,
          key: {
            requestId: surfacedSubagentRequestId(correlation),
            interactionId: surfacedSubagentInteractionId({
              turnId,
              correlation,
              queryId,
              seq: seq2
            })
          }
        };
      }
    };
  }
});
var MAX_UNWATCHED_EVENTS, AgentHostTurnLifecycleWatchers;
var init_turn_lifecycle_watchers = __esm({
  "../agent-host/dist/kernel/turn-lifecycle-watchers.js"() {
    "use strict";

    init_agent_host_pb();
    init_async_event_fanout();
    MAX_UNWATCHED_EVENTS = 256;
    AgentHostTurnLifecycleWatchers = class {
      constructor() {
        this.fanout = new AsyncEventFanout();
        this.unwatched = new AsyncEventBuffer();
      }
      subscribe(ctx) {
        return this.fanout.drain(ctx, () => {
          const queue = {
            events: new AsyncEventBuffer(),
            notify: void 0
          };
          for (let event = this.unwatched.shift(); event !== void 0; event = this.unwatched.shift()) {
            queue.events.push(event);
          }
          this.fanout.add(queue);
          return {
            queue,
            initial: () => [new WatchAgentHostSessionTurnLifecycleEvent({
              event: {
                case: "ready",
                value: new AgentHostTurnLifecycleWatchReady()
              }
            })]
          };
        });
      }
      emit(lifecycle2) {
        if (this.fanout.isClosed) {
          return;
        }
        if (this.fanout.size === 0) {
          if (this.unwatched.length >= MAX_UNWATCHED_EVENTS) {
            this.unwatched.shift();
          }
          this.unwatched.push(this.lifecycleEvent(lifecycle2));
          return;
        }
        this.fanout.forEach(queue => {
          this.fanout.enqueue(queue, this.lifecycleEvent(lifecycle2));
        });
      }
      lifecycleEvent(lifecycle2) {
        return new WatchAgentHostSessionTurnLifecycleEvent({
          event: {
            case: "lifecycle",
            value: lifecycle2.clone()
          }
        });
      }
      close() {
        this.fanout.close();
        this.unwatched = new AsyncEventBuffer();
      }
    };
  }
});
function progressSnapshotFromState(state) {
  const snapshot = new Map();
  for (const [parentToolCallId, turnState] of getScopedCommunicateUpdateEntries(state)) {
    const latestEntry = turnState.history[turnState.history.length - 1];
    snapshot.set(parentToolCallId, {
      latestStep: latestEntry?.step?.trim() || void 0,
      finalSummary: turnState.finalSummary || void 0,
      completedSubtitle: turnState.completedSubtitle || void 0
    });
  }
  return snapshot;
}
function isSamePersistedSubagentProgress(left, right) {
  return left !== void 0 && left.latestStep === right.latestStep && left.finalSummary === right.finalSummary && left.completedSubtitle === right.completedSubtitle;
}
function getScopedCommunicateUpdateState(state, parentToolCallId) {
  const scopedStates = state.communicateUpdateStatesByParentToolCallId;
  if (scopedStates instanceof Map) {
    return scopedStates.get(parentToolCallId);
  }
  return scopedStates?.[parentToolCallId];
}
function getScopedCommunicateUpdateEntries(state) {
  const scopedStates = state.communicateUpdateStatesByParentToolCallId;
  if (scopedStates instanceof Map) {
    return [...scopedStates.entries()];
  }
  return Object.entries(scopedStates ?? {});
}
var __classPrivateFieldGet6, _PersistedSubagentProgressRegistry_byStore, PersistedSubagentProgressRegistry, persistedSubagentProgressRegistry;
var init_persisted_subagent_progress = __esm({
  "../agent-host/dist/factory/persisted-subagent-progress.js"() {
    "use strict";

    __classPrivateFieldGet6 = function (receiver, state, kind, f2) {
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a getter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return kind === "m" ? f2 : kind === "a" ? f2.call(receiver) : f2 ? f2.value : state.get(receiver);
    };
    PersistedSubagentProgressRegistry = class {
      constructor() {
        _PersistedSubagentProgressRegistry_byStore.set(this, new WeakMap());
      }
      mark(store, snapshot) {
        __classPrivateFieldGet6(this, _PersistedSubagentProgressRegistry_byStore, "f").set(store, snapshot);
      }
      get(store, parentToolCallId) {
        return __classPrivateFieldGet6(this, _PersistedSubagentProgressRegistry_byStore, "f").get(store)?.get(parentToolCallId);
      }
    };
    _PersistedSubagentProgressRegistry_byStore = new WeakMap();
    persistedSubagentProgressRegistry = new PersistedSubagentProgressRegistry();
  }
});
function holdActiveTurnMaxMode(session, noteActiveTurnMaxMode, maxMode) {
  session.activeTurnMaxModeHolds += 1;
  noteActiveTurnMaxMode?.(session.sessionId, maxMode);
}
function releaseActiveTurnMaxMode(session, noteActiveTurnMaxMode) {
  session.activeTurnMaxModeHolds = Math.max(0, session.activeTurnMaxModeHolds - 1);
  if (session.activeTurnMaxModeHolds === 0) {
    noteActiveTurnMaxMode?.(session.sessionId, void 0);
  }
}
function finishHostedTaskTurn(session, turnId, noteActiveTurnMaxMode) {
  session.pendingTurns = Math.max(0, session.pendingTurns - 1);
  session.hostedTaskTurnCompleters.get(turnId)?.();
  session.hostedTaskTurnCompleters.delete(turnId);
  session.hostedTaskTurnAborts.delete(turnId);
  session.hostedTaskTurnClientInstanceIds.delete(turnId);
  releaseActiveTurnMaxMode(session, noteActiveTurnMaxMode);
  session.onAwaitingInputChanged?.();
  startNextQueuedTurn(session);
}
function beginHostedTaskTurnChain(session) {
  let completeTurn;
  const turnDone = new Promise(resolve31 => {
    completeTurn = resolve31;
  });
  session.turnChain = session.turnChain.then(() => turnDone, () => turnDone);
  return completeTurn;
}