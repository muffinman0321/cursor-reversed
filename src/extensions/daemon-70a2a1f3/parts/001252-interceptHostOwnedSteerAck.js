function interceptHostOwnedSteerAck(entry, update) {
  if (update.message.case !== "contextInjectionState") {
    return false;
  }
  const {
    injectionId,
    state
  } = update.message.value;
  const steering = getTurnSteering(entry);
  if (steering === void 0 || !steering.hostOwnedSteers.has(injectionId)) {
    return false;
  }
  if (state?.state.case === "delivered") {
    steering.hostDeliveredIds.add(injectionId);
    return false;
  }
  if (state?.state.case === "queuedForNextTurn") {
    steering.hostDeliveredIds.delete(injectionId);
    return true;
  }
  return false;
}
async function waitForActionManagerHandoff(entry) {
  const steering = getTurnSteering(entry);
  if (steering === void 0) {
    return;
  }
  await steering.inFlightHandoff;
}
async function beginSteerHandoff(entry) {
  entry.conversationActionManager.close();
  await waitForActionManagerHandoff(entry);
}
function resolveSendBehavior(session, action, owner = "client") {
  const result = trySteer(session, action, owner);
  if (result.kind === "steered" || result.kind === "duplicate") {
    return {
      kind: "steer",
      turnId: result.turnId
    };
  }
  if (result.kind === "rejected") {
    return {
      kind: "reject",
      reason: result.reason
    };
  }
  return result;
}
function trySteer(session, action, owner = "client") {
  if (!isInjectContextAction(action)) {
    return {
      kind: "enqueue",
      action
    };
  }
  const injection = action.action.value;
  if (injection.payload.case === "systemContext") {
    return {
      kind: "rejected",
      reason: "producer_not_allowlisted"
    };
  }
  if (injection.payload.case !== "userContext" || injection.payload.value.userMessage === void 0) {
    return {
      kind: "rejected",
      reason: "invalid_payload"
    };
  }
  const userAction = userMessageActionFromInjection(action, injection.payload.value.userMessage, injection.payload.value.requestContext);
  if (injection.injectionId === "") {
    return {
      kind: "enqueue",
      action: userAction
    };
  }
  if (session.awaitingInputCount > 0) {
    return {
      kind: "enqueue",
      action: userAction
    };
  }
  const running = findRunningTurn(session, injection.expectedRunId);
  if (running === void 0) {
    return {
      kind: "enqueue",
      action: userAction
    };
  }
  const steering = getTurnSteering(running);
  if (steering === void 0) {
    return {
      kind: "enqueue",
      action: userAction
    };
  }
  const admission = steering.injectionLedger.admit({
    injectionId: injection.injectionId,
    expectedRunId: injection.expectedRunId,
    source: "user",
    payload: action
  });
  if (admission.kind === "duplicate") {
    return {
      kind: "duplicate",
      turnId: running.turnId
    };
  }
  if (admission.kind === "rejected") {
    if (admission.reason === "run_mismatch" || admission.reason === "empty_injection_id") {
      return {
        kind: "enqueue",
        action: userAction
      };
    }
    return {
      kind: "rejected",
      reason: admission.reason
    };
  }
  if (admission.kind === "queued_for_next_turn") {
    return {
      kind: "enqueue",
      action: userAction
    };
  }
  if (owner === "host") {
    steering.hostOwnedSteers.set(injection.injectionId, userAction);
  }
  forwardInjectionToLiveTurn(running, action);
  return {
    kind: "steered",
    turnId: running.turnId
  };
}
function runningSteerTarget(session) {
  for (const entry of session.turns.values()) {
    if (entry.state !== "running" || entry.cancelled) {
      continue;
    }
    return entry.turnId;
  }
  return void 0;
}
function findRunningTurn(session, turnId) {
  const entry = session.turns.get(turnId);
  return entry?.state === "running" && !entry.cancelled ? entry : void 0;
}
function wrapRunWithSteerWriteReceipt(entry) {
  const manager = entry.conversationActionManager;
  const originalRun = manager.run.bind(manager);
  manager.run = (ctx, outputStream) => originalRun(ctx, {
    write: async action => {
      await outputStream.write(action);
      if (action.action.case !== "injectContextAction") {
        return;
      }
      const injectionId = action.action.value.injectionId;
      if (injectionId === "") {
        return;
      }
      getTurnSteering(entry)?.actionManagerAcceptedIds.add(injectionId);
    }
  });
}
function forwardInjectionToLiveTurn(entry, action) {
  const steering = getTurnSteering(entry);
  if (steering === void 0) {
    return;
  }
  const handoff = entry.conversationActionManager.submitConversationAction(action).catch(() => void 0);
  steering.inFlightHandoff = Promise.all([steering.inFlightHandoff, handoff]).then(() => void 0);
}
function userMessageActionFromInjection(envelope, userMessage, requestContext) {
  return new ConversationAction({
    triggeringAuthId: envelope.triggeringAuthId,
    triggeringUserInfo: envelope.triggeringUserInfo,
    action: {
      case: "userMessageAction",
      value: new UserMessageAction({
        userMessage,
        requestContext
      })
    }
  });
}
var steeringByTurn;
var init_turn_steering = __esm({
  "../agent-host/dist/kernel/turn-steering.js"() {
    "use strict";

    init_dist7();
    init_agent_pb();
    steeringByTurn = new WeakMap();
  }
});
function summarizeTurnQueue(session) {
  let runningTurnId;
  for (const entry of session.turns.values()) {
    if (entry.state === "running") {
      runningTurnId = entry.turnId;
      break;
    }
  }
  const queuedTurnIds = session.queuedRunOrder.filter(turnId => {
    const entry = session.turns.get(turnId);
    return entry?.state === "queued" && !entry.cancelled;
  });
  return {
    runningTurnId,
    queuedTurnIds
  };
}
function findRunningTurn2(session) {
  const {
    runningTurnId
  } = summarizeTurnQueue(session);
  return runningTurnId === void 0 ? void 0 : session.turns.get(runningTurnId);
}
function isTurnStopRequested(turnEntry, turnCtx) {
  return turnEntry.cancelled || turnCtx.signal.aborted;
}
function stopSessionTurn(session, turnId, reason, options2) {
  const entry = session.turns.get(turnId);
  if (entry === void 0 || entry.state === "finished" || entry.cancelled) {
    return false;
  }
  entry.cancelled = true;
  entry.cancelledReason = reason;
  entry.cancelledBy = options2?.initiatedBy;
  if (entry.state === "running" && options2?.immediate !== true) {
    entry.conversationActionManager.abort(reason ?? "turn interrupted");
    entry.hardCancelTimer = setTimeout(() => {
      if (entry.state !== "finished") {
        entry.cancelTurn(reason);
      }
    }, SOFT_ABORT_HARD_CANCEL_GRACE_MS);
  } else {
    entry.cancelTurn(reason);
  }
  session.interactionRegistry.cancelTurn(turnId, reason);
  if (entry.state === "queued" && !entry.cancelEventEmitted) {
    entry.cancelEventEmitted = true;
    session.events.appendTurnCancelled(turnId, reason, options2?.initiatedBy);
    abandonQueuedTurn(session, entry);
  }
  return true;
}
function interruptSessionTurn(session, turnId, reason, options2) {
  const entry = session.turns.get(turnId);
  if (entry === void 0 || entry.state !== "running") {
    return interruptHostedTaskTurn(session, turnId, reason, options2);
  }
  return stopSessionTurn(session, turnId, reason, options2);
}
function stopGoalTurn(session, turn, pauseWrite) {
  if (turn?.state === "running" && !turn.cancelled) {
    turn.goalPauseInterruption = {
      beforeOutcome: pauseWrite,
      resumeGoalAfterTurn: false
    };
    interruptSessionTurn(session, turn.turnId, "goal paused", {
      initiatedBy: AgentHostTurnInterruptInitiator.USER_STOP
    });
  }
}
function interruptHostedTaskTurn(session, turnId, reason, options2) {
  const abortTurn = session.hostedTaskTurnAborts.get(turnId);
  if (abortTurn === void 0) {
    return false;
  }
  abortTurn(reason, options2);
  session.interactionRegistry.cancelTurn(turnId, reason);
  return true;
}
function cancelQueuedSessionTurn(session, turnId, reason, options2) {
  const entry = session.turns.get(turnId);
  if (entry === void 0 || entry.state !== "queued") {
    return false;
  }
  return stopSessionTurn(session, turnId, reason, options2);
}
function cancelAllQueuedSessionTurns(session, reason) {
  let cancelledCount = 0;
  for (const turnId of [...session.turns.keys()]) {
    if (cancelQueuedSessionTurn(session, turnId, reason, {
      initiatedBy: AgentHostTurnInterruptInitiator.HOST
    })) {
      cancelledCount += 1;
    }
  }
  return cancelledCount;
}
function stopEveryTurn(session, reason, options2) {
  let stoppedCount = 0;
  for (const turnId of [...session.turns.keys()]) {
    if (stopSessionTurn(session, turnId, reason, options2)) {
      stoppedCount += 1;
    }
  }
  for (const turnId of [...session.hostedTaskTurnAborts.keys()]) {
    if (interruptHostedTaskTurn(session, turnId, reason, options2)) {
      stoppedCount += 1;
    }
  }
  return stoppedCount;
}
function stopAllSessionTurns(session, reason) {
  return stopEveryTurn(session, reason, {
    immediate: true,
    initiatedBy: AgentHostTurnInterruptInitiator.HOST
  });
}
function interruptAllSessionTurns(session, reason, options2) {
  return stopEveryTurn(session, reason, options2);
}
function releaseHostedTaskTurns(session) {
  for (const complete of session.hostedTaskTurnCompleters.values()) {
    complete();
  }
  session.hostedTaskTurnCompleters.clear();
}
function promoteQueuedTurnToRunNext(session, turnId) {
  const entry = session.turns.get(turnId);
  if (entry === void 0 || entry.state !== "queued" || entry.cancelled) {
    return;
  }
  rememberQueuedTurn(session, turnId, true);
}
function queueSessionTurn(args) {
  const {
    ctx,
    request: request3,
    session,
    turnId,
    modelDetails,
    runOptions,
    onSessionUpdated,
    onTurnFinished,
    insertAtHead
  } = args;
  session.pendingTurns += 1;
  const [turnCtx, cancelTurn] = ctx.withDetached().withCancel();
  const namedTurnCtx = turnCtx.withName(`agent_host.${request3.sessionId}.${turnId}`);
  const turnEntry = {
    turnId,
    clientInstanceId: request3.clientInstanceId?.trim() || void 0,
    cancelTurn: reason => {
      if (!namedTurnCtx.signal.aborted) {
        cancelTurn(reason);
      }
    },
    conversationActionManager: new ControlledConversationActionManager(),
    cancelled: false,
    cancelEventEmitted: false,
    state: "queued",
    queuedAction: request3.action
  };
  attachTurnSteering(turnEntry, update => void session.interactionListener.sendUpdate(ctx, update));
  session.turns.set(turnId, turnEntry);
  rememberQueuedTurn(session, turnId, insertAtHead === true);
  queuedTurnStarts.set(turnEntry, {
    ctx,
    request: request3,
    session,
    turnId,
    modelDetails,
    runOptions,
    onSessionUpdated,
    onTurnFinished,
    ...(args.beginSteerHandoff === void 0 ? {} : {
      beginSteerHandoff: args.beginSteerHandoff
    }),
    namedTurnCtx,
    turnEntry
  });
  onSessionUpdated(session);
  startNextQueuedTurn(session);
}
function startNextQueuedTurn(session) {
  if (session.deleted || session.hostedTaskTurnCompleters.size > 0) {
    return;
  }
  const {
    runningTurnId,
    queuedTurnIds
  } = summarizeTurnQueue(session);
  const nextId = queuedTurnIds[0];
  if (runningTurnId !== void 0 || nextId === void 0) {
    return;
  }
  const nextEntry = session.turns.get(nextId);
  const start = nextEntry === void 0 ? void 0 : queuedTurnStarts.get(nextEntry);
  if (start !== void 0) {
    startQueuedTurn(start);
  }
}
function rememberQueuedTurn(session, turnId, atHead) {
  const order = session.queuedRunOrder;
  const existing = order.indexOf(turnId);
  if (existing >= 0) {
    order.splice(existing, 1);
  }
  if (atHead) {
    order.unshift(turnId);
  } else {
    order.push(turnId);
  }
}
function forgetQueuedTurn(session, turnId) {
  const existing = session.queuedRunOrder.indexOf(turnId);
  if (existing >= 0) {
    session.queuedRunOrder.splice(existing, 1);
  }
}
function abandonQueuedTurn(session, entry) {
  forgetQueuedTurn(session, entry.turnId);
  queuedTurnStarts.delete(entry);
  session.finishTurnLifecycle(entry.turnId);
  entry.state = "finished";
  entry.conversationActionManager.dispose();
  session.turns.delete(entry.turnId);
  session.backgroundWorkRegistry.forgetWakeupTurnsForTurn(entry.turnId);
  session.pendingTurns -= 1;
}
function startQueuedTurn(args) {
  const {
    ctx,
    request: request3,
    session,
    turnId,
    modelDetails,
    runOptions,
    onSessionUpdated,
    onTurnFinished,
    namedTurnCtx,
    turnEntry
  } = args;
  const handOffSteering = args.beginSteerHandoff ?? beginSteerHandoff;
  queuedTurnStarts.delete(turnEntry);
  const settleSteering = async () => {
    await handOffSteering(turnEntry);
    const missedSendNow = endTurnSteering(turnEntry);
    if (session.deleted || session.disposing === true) {
      return;
    }
    for (const action of missedSendNow.reverse()) {
      const followUpTurnId = crypto.randomUUID();
      queueSessionTurn({
        ctx,
        request: {
          sessionId: request3.sessionId,
          action,
          requestContextDecoration: request3.requestContextDecoration,
          clientInstanceId: turnEntry.clientInstanceId
        },
        session,
        turnId: followUpTurnId,
        modelDetails,
        runOptions,
        onSessionUpdated,
        ...(onTurnFinished === void 0 ? {} : {
          onTurnFinished
        }),
        ...(args.beginSteerHandoff === void 0 ? {} : {
          beginSteerHandoff: args.beginSteerHandoff
        }),
        insertAtHead: true
      });
    }
  };
  const appendCancelledOnce = reason => {
    if (turnEntry.cancelEventEmitted) {
      return;
    }
    session.events.appendTurnCancelled(turnId, reason, turnEntry.cancelledBy);
    turnEntry.cancelEventEmitted = true;
  };
  forgetQueuedTurn(session, turnId);
  turnEntry.state = "running";
  onSessionUpdated(session);
  let outcome = AgentHostTurnOutcome.INTERRUPTED;
  const runningTurn = session.turnChain.catch(() => void 0).then(async () => {
    if (turnEntry.cancelled || session.deleted) {
      await turnEntry.goalPauseInterruption?.beforeOutcome;
      appendCancelledOnce(turnEntry.cancelledReason);
      return;
    }
    let turnStartedEmitted = false;
    try {
      await runWithSpan(namedTurnCtx.withName("agent_host.turn"), async (runningTurnCtx, span) => {
        span.setAttribute("agent_host.session_id", request3.sessionId);
        span.setAttribute("agent_host.turn_id", turnId);
        const blobReads = session.beginBlobReadSummary(runningTurnCtx);
        try {
          if (request3.baseHistory !== void 0) {
            await session.rebase(blobReads.ctx, request3.baseHistory);
          }
          session.events.appendTurnStarted(turnId);
          turnStartedEmitted = true;
          if (request3.action?.action.case === "backgroundTaskCompletionAction") {
            session.events.markBackgroundTaskCompletionsWoken(request3.action.action.value.completions);
          }
          session.interactionListener.setUpdateInterceptor(update => interceptHostOwnedSteerAck(turnEntry, update));
          await session.run({
            ctx: blobReads.ctx,
            action: request3.action,
            modelDetails,
            turnId,
            clientInstanceId: turnEntry.clientInstanceId,
            runOptions,
            conversationActionManager: turnEntry.conversationActionManager,
            requestContextDecoration: request3.requestContextDecoration
          });
        } finally {
          blobReads.finish();
        }
      });
      await settleSteering();
      await turnEntry.goalPauseInterruption?.beforeOutcome;
      if (isTurnStopRequested(turnEntry, namedTurnCtx)) {
        appendCancelledOnce(turnEntry.cancelledReason ?? (namedTurnCtx.signal.aborted ? "cancelled" : void 0));
        return;
      }
      session.events.appendTurnCompleted(turnId);
      outcome = AgentHostTurnOutcome.COMPLETED;
    } catch (error3) {
      await settleSteering();
      await turnEntry.goalPauseInterruption?.beforeOutcome;
      if (isTurnStopRequested(turnEntry, namedTurnCtx)) {
        appendCancelledOnce(turnEntry.cancelledReason ?? errorMessage(error3));
        return;
      }
      if (!turnStartedEmitted) {
        session.events.appendTurnStarted(turnId);
      }
      outcome = session.events.appendTurnSettledByError(turnId, error3);
      if (outcome === AgentHostTurnOutcome.FAILED) {
        logger118.error(namedTurnCtx, "Agent host turn failed", error3, {
          sessionId: request3.sessionId,
          turnId
        });
      }
    }
  }).finally(() => {
    session.finishTurnLifecycle(turnId);
    turnEntry.state = "finished";
    if (turnEntry.hardCancelTimer !== void 0) {
      clearTimeout(turnEntry.hardCancelTimer);
    }
    turnEntry.conversationActionManager.dispose();
    session.interactionListener.setUpdateInterceptor(void 0);
    session.turns.delete(turnId);
    session.backgroundWorkRegistry.forgetWakeupTurnsForTurn(turnId);
    session.pendingTurns -= 1;
    onSessionUpdated(session);
    onTurnFinished?.(session, outcome, outcome === AgentHostTurnOutcome.INTERRUPTED ? turnEntry.cancelledBy : void 0, turnEntry.goalPauseInterruption);
    startNextQueuedTurn(session);
  });
  session.turnChain = runningTurn;
  void runningTurn.catch(() => void 0);
}
var logger118, queuedTurnStarts;
var init_turn_queue = __esm({
  "../agent-host/dist/kernel/turn-queue.js"() {
    "use strict";

    init_dist7();
    init_dist();
    init_agent_host_pb();
    init_subagent_hosted_turn_control();
    init_error_message();
    init_turn_steering();
    logger118 = createLogger("agent-host:turn");
    queuedTurnStarts = new WeakMap();
  }
});
function wantsSendNow(request3) {
  return request3.delivery === AgentHostSendDelivery.NOW;
}
function sendNowBehavior(getSendNowBehavior) {
  return getSendNowBehavior?.() === "steer" ? "steer" : "interrupt";
}
function userMessageFromAction(action) {
  return action?.action.case === "userMessageAction" ? action.action.value.userMessage : void 0;
}
function actionForSendDelivery(session, request3, getSendNowBehavior, promotedAction) {
  if (wantsSendNow(request3) && sendNowBehavior(getSendNowBehavior) === "steer") {
    const userMessage = userMessageFromAction(promotedAction) ?? userMessageFromAction(request3.action);
    return buildSteerAction({
      text: userMessage?.text ?? "",
      messageId: userMessage?.messageId,
      expectedRunId: runningSteerTarget(session) ?? ""
    });
  }
  return promotedAction ?? request3.action;
}
function tryPreferredSendNowSteer(session, request3, getSendNowBehavior) {
  if (sendNowBehavior(getSendNowBehavior) !== "steer") {
    return void 0;
  }
  const send = resolveSendBehavior(session, actionForSendDelivery(session, request3, getSendNowBehavior), "host");
  if (send.kind === "steer") {
    return {
      turnId: send.turnId,
      deliveredAs: AgentHostSendDelivery.STEERED
    };
  }
  if (send.kind === "reject") {
    throw new Error(`Agent host rejected context injection: ${send.reason}`);
  }
  return void 0;
}
function hasSendNowRequestFields(request3) {
  return request3.delivery !== void 0 || request3.replaceQueuedTurnId !== void 0 && request3.replaceQueuedTurnId !== "";
}
function sendReplacingQueuedTurn(args) {
  const {
    session,
    request: request3,
    turnId,
    host
  } = args;
  const entry = session.turns.get(turnId);
  if (entry?.state === "running" && !entry.cancelled) {
    return {
      turnId,
      deliveredAs: AgentHostSendDelivery.QUEUE
    };
  }
  if (entry?.state !== "queued" || entry.cancelled) {
    return {
      turnId: "",
      deliveredAs: AgentHostSendDelivery.UNSPECIFIED
    };
  }
  if (!wantsSendNow(request3)) {
    return {
      turnId,
      deliveredAs: AgentHostSendDelivery.QUEUE
    };
  }
  if (sendNowBehavior(host.getSendNowBehavior) === "steer") {
    const action = actionForSendDelivery(session, request3, host.getSendNowBehavior, entry.queuedAction);
    const send = resolveSendBehavior(session, action, "host");
    if (send.kind === "steer") {
      cancelQueuedSessionTurn(session, turnId, "replaced by follow-up", {
        initiatedBy: AgentHostTurnInterruptInitiator.FOLLOW_UP
      });
      host.emitSessionUpdated(session);
      return {
        turnId: send.turnId,
        deliveredAs: AgentHostSendDelivery.STEERED
      };
    }
    if (send.kind === "reject") {
      throw new Error(`Agent host rejected context injection: ${send.reason}`);
    }
  }
  const {
    runningTurnId
  } = summarizeTurnQueue(session);
  if (runningTurnId !== void 0) {
    interruptSessionTurn(session, runningTurnId, "send now", {
      initiatedBy: AgentHostTurnInterruptInitiator.FOLLOW_UP
    });
  }
  promoteQueuedTurnToRunNext(session, turnId);
  host.emitSessionUpdated(session);
  return {
    turnId,
    deliveredAs: runningTurnId !== void 0 ? AgentHostSendDelivery.INTERRUPTED : AgentHostSendDelivery.QUEUE
  };
}
function sendInterruptingThenEnqueue(args) {
  const {
    ctx,
    session,
    request: request3,
    turnId,
    host
  } = args;
  const {
    runningTurnId
  } = summarizeTurnQueue(session);
  if (runningTurnId !== void 0) {
    interruptSessionTurn(session, runningTurnId, "send now", {
      initiatedBy: AgentHostTurnInterruptInitiator.FOLLOW_UP
    });
    host.emitSessionUpdated(session);
  }
  const sent = host.enqueueOrStartAction(ctx, {
    ...request3,
    action: actionForSendDelivery(session, request3, host.getSendNowBehavior)
  }, turnId, {
    insertAtHead: true
  });
  return runningTurnId === void 0 ? sent : {
    turnId: sent.turnId,
    deliveredAs: AgentHostSendDelivery.INTERRUPTED
  };
}
var AgentHostSendNowRequiresUserMessageError;
var init_send_now = __esm({
  "../agent-host/dist/kernel/send-now.js"() {
    "use strict";

    init_client4();
    init_action_adapters();
    init_turn_queue();
    init_turn_steering();
    AgentHostSendNowRequiresUserMessageError = class extends Error {
      constructor() {
        super("delivery and replaceQueuedTurnId are only valid on userMessageAction");
        this.code = "SEND_NOW_REQUIRES_USER_MESSAGE";
        this.name = "AgentHostSendNowRequiresUserMessageError";
      }
    };
  }
});
function isInScope(queue, clientInstanceId) {
  return queue.clientInstanceId === void 0 || queue.clientInstanceId === clientInstanceId;
}
var logger119, MAX_PENDING_EVENTS_PER_WATCH, AgentHostTurnWatchOverflowError, AgentHostTurnWatchers;
var init_turn_watchers = __esm({
  "../agent-host/dist/kernel/turn-watchers.js"() {
    "use strict";

    init_dist();
    init_agent_host_pb();
    init_async_event_fanout();
    logger119 = createLogger("agent-host:turn-watchers");
    MAX_PENDING_EVENTS_PER_WATCH = 1024;
    AgentHostTurnWatchOverflowError = class extends Error {
      constructor() {
        super(`Turn watch fell more than ${MAX_PENDING_EVENTS_PER_WATCH} events behind`);
        this.code = "TURN_WATCH_OVERFLOW";
        this.name = "AgentHostTurnWatchOverflowError";
      }
    };
    AgentHostTurnWatchers = class {
      constructor() {
        this.fanout = new AsyncEventFanout();
        this.runningTurnClients = new Map();
      }
      async *subscribe(ctx, request3 = {}) {
        const queue = {
          events: new AsyncEventBuffer(),
          notify: void 0,
          clientInstanceId: request3.clientInstanceId?.trim(),
          overflowed: false
        };
        this.fanout.add(queue);
        try {
          yield {
            event: {
              case: "ready",
              value: {}
            }
          };
          while (!ctx.signal.aborted) {
            const event = queue.events.shift();
            if (event !== void 0) {
              yield event;
              continue;
            }
            if (queue.overflowed) {
              throw new AgentHostTurnWatchOverflowError();
            }
            if (this.fanout.isClosed) {
              return;
            }
            await this.fanout.waitForEvent(ctx, queue);
          }
        } finally {
          this.fanout.delete(queue);
        }
      }
      note(session, event) {
        if (this.fanout.isClosed) {
          return;
        }
        try {
          switch (event.event.case) {
            case "turnStarted":
              this.turnStarted(session, event.event.value);
              return;
            case "turnSettled":
              this.turnSettled(session.sessionId, event.event.value);
              return;
            default:
              return;
          }
        } catch (error3) {
          logger119.error(createContext(), "Turn watchers failed to note a session event", error3, {
            sessionId: session.sessionId
          });
        }
      }
      noteSessionClosed(session, reason) {
        const turns = this.runningTurnClients.get(session.sessionId);
        if (turns === void 0) {
          return;
        }
        for (const turnId of [...turns.keys()]) {
          this.turnSettled(session.sessionId, {
            turnId,
            outcome: AgentHostTurnOutcome.INTERRUPTED,
            detail: reason,
            interruptedBy: AgentHostTurnInterruptInitiator.HOST
          });
        }
      }
      close() {
        this.fanout.close();
      }
      turnStarted(session, started) {
        if (session.deleted) {
          return;
        }
        let turns = this.runningTurnClients.get(session.sessionId);
        if (turns?.has(started.turnId) === true) {
          return;
        }
        const clientInstanceId = this.clientOf(session, started.turnId);
        if (turns === void 0) {
          turns = new Map();
          this.runningTurnClients.set(session.sessionId, turns);
        }
        turns.set(started.turnId, clientInstanceId);
        this.publish(clientInstanceId, {
          sessionId: session.sessionId,
          event: {
            case: "started",
            value: started
          }
        });
      }
      turnSettled(sessionId, settled) {
        const turns = this.runningTurnClients.get(sessionId);
        if (turns === void 0 || !turns.has(settled.turnId)) {
          return;
        }
        const clientInstanceId = turns.get(settled.turnId);
        turns.delete(settled.turnId);
        if (turns.size === 0) {
          this.runningTurnClients.delete(sessionId);
        }
        this.publish(clientInstanceId, {
          sessionId,
          event: {
            case: "settled",
            value: settled
          }
        });
      }
      clientOf(session, turnId) {
        const entry = session.turns.get(turnId);
        return entry !== void 0 ? entry.clientInstanceId : session.hostedTaskTurnClientInstanceIds.get(turnId);
      }
      publish(clientInstanceId, turnEvent) {
        const message = {
          event: {
            case: "turn",
            value: turnEvent
          }
        };
        this.fanout.forEach(queue => {
          if (queue.overflowed || !isInScope(queue, clientInstanceId)) {
            return;
          }
          if (queue.events.length >= MAX_PENDING_EVENTS_PER_WATCH) {
            queue.overflowed = true;
          } else {
            queue.events.push(message);
          }
          this.fanout.wake(queue);
        });
      }
    };
  }
});
var RetainedWindowBuffer;
var init_retained_window_buffer = __esm({
  "../agent-host/dist/session-core/retained-window-buffer.js"() {
    "use strict";

    RetainedWindowBuffer = class {
      constructor() {
        this.items = [];
        this.start = 0;
      }
      get length() {
        return this.items.length - this.start;
      }
      get physicalLength() {
        return this.items.length;
      }
      get liveCount() {
        let live = 0;
        for (let i = this.start; i < this.items.length; i++) {
          if (this.items[i] !== void 0) {
            live++;
          }
        }
        return live;
      }
      push(item) {
        this.items.push(item);
      }
      at(logicalIndex) {
        if (logicalIndex < 0 || logicalIndex >= this.length) {
          return void 0;
        }
        return this.items[this.start + logicalIndex];
      }
      replace(logicalIndex, item) {
        if (logicalIndex >= 0 && logicalIndex < this.length) {
          this.items[this.start + logicalIndex] = item;
        }
      }
      first() {
        return this.at(0);
      }
      last() {
        return this.at(this.length - 1);
      }
      toArray() {
        const length = this.length;
        const retained = new Array(length);
        for (let i = 0; i < length; i++) {
          const item = this.items[this.start + i];
          if (item === void 0) {
            throw new Error("RetainedWindowBuffer retained window is sparse");
          }
          retained[i] = item;
        }
        return retained;
      }
      *values() {
        for (let i = this.start; i < this.items.length; i++) {
          const item = this.items[i];
          if (item === void 0) {
            throw new Error("RetainedWindowBuffer retained window is sparse");
          }
          yield item;
        }
      }
      evictOldest(count2) {
        if (count2 <= 0) {
          return [];
        }
        if (count2 > this.length) {
          throw new Error(`RetainedWindowBuffer.evictOldest count ${count2} exceeds length ${this.length}`);
        }
        const evictFrom = this.start;
        const evicted = new Array(count2);
        for (let i = 0; i < count2; i++) {
          const item = this.items[evictFrom + i];
          if (item === void 0) {
            throw new Error("RetainedWindowBuffer evicted a sparse slot");
          }
          evicted[i] = item;
          this.items[evictFrom + i] = void 0;
        }
        this.start = evictFrom + count2;
        return evicted;
      }
      enforceCap(max) {
        const overflow = this.length - max;
        if (overflow <= 0) {
          return [];
        }
        return this.evictOldest(overflow);
      }
      maybeCompact(threshold) {
        if (threshold <= 0 || this.start < threshold) {
          return;
        }
        this.items = this.items.slice(this.start);
        this.start = 0;
      }
    };
  }
});
var RunningTurnReplay;
var init_running_turn_replay = __esm({
  "../agent-host/dist/session-core/running-turn-replay.js"() {
    "use strict";

    RunningTurnReplay = class {
      constructor() {
        this.atLatestCheckpoint = [];
      }
      note(event) {
        switch (event.event.case) {
          case "turnStarted":
            this.running = {
              turnId: event.event.value.turnId,
              started: event,
              calls: new Map()
            };
            this.atLatestCheckpoint = [];
            return;
          case "turnSettled":
            if (this.running?.turnId === event.event.value.turnId) {
              this.running = void 0;
              this.atLatestCheckpoint = [];
            }
            return;
          case "turnInteractionsSuperseded":
            if (this.running?.turnId === event.event.value.turnId) {
              this.running.calls.clear();
              this.atLatestCheckpoint = this.atLatestCheckpoint.slice(0, 1);
            }
            return;
          case "conversationState":
            this.atLatestCheckpoint = this.snapshot(event.eventId);
            return;
          case "subagentStarted":
            {
              const call = this.running?.calls.get(event.event.value.parentToolCallId);
              if (call !== void 0) {
                call.subagentStarted = event;
              }
              return;
            }
          case "interactionUpdate":
            this.noteInteractionUpdate(event, event.event.value.message);
            return;
        }
      }
      replay() {
        return this.atLatestCheckpoint.filter(frame => {
          if (frame.event.case !== "subagentStarted") {
            return true;
          }
          const call = this.running?.calls.get(frame.event.value.parentToolCallId);
          return call?.completed === void 0;
        });
      }
      snapshot(checkpointEventId) {
        const running = this.running;
        if (running === void 0) {
          return [];
        }
        const noCallOpen = [...running.calls.values()].every(call => call.completed !== void 0);
        if (noCallOpen) {
          running.calls.clear();
        }
        const frames = [running.started];
        for (const call of running.calls.values()) {
          frames.push(call.start);
          if (call.subagentStarted !== void 0) {
            frames.push(call.subagentStarted);
          }
          if (call.completed !== void 0) {
            frames.push(call.completed);
          }
        }
        return frames.map(frame => ({
          ...frame,
          eventId: checkpointEventId
        }));
      }
      noteInteractionUpdate(event, message) {
        const calls = this.running?.calls;
        if (calls === void 0) {
          return;
        }
        switch (message.case) {
          case "partialToolCall":
          case "toolCallStarted":
            {
              const call = calls.get(message.value.callId);
              if (call === void 0) {
                calls.set(message.value.callId, {
                  start: event
                });
              } else {
                call.start = event;
              }
              return;
            }
          case "toolCallCompleted":
            {
              const call = calls.get(message.value.callId);
              if (call !== void 0) {
                call.completed = event;
              }
              return;
            }
        }
      }
    };
  }
});
function tagOfSessionEvent(event) {
  switch (event.event.case) {
    case "conversationState":
      return SESSION_EVENT_TAG.CONVERSATION_STATE;
    case "turnInteractionsSuperseded":
      return SESSION_EVENT_TAG.TURN_INTERACTIONS_SUPERSEDED;
    case "turnStarted":
      return SESSION_EVENT_TAG.TURN_STARTED;
    case "turnSettled":
      return SESSION_EVENT_TAG.TURN_SETTLED;
    case "backgroundTaskCompleted":
      return SESSION_EVENT_TAG.BACKGROUND_TASK_COMPLETED;
    case "interactionUpdate":
    case "turnAwaitingInput":
    case "interactionResolved":
    case "subagentStarted":
      return SESSION_EVENT_TAG.OTHER;
    default:
      {
        const _exhaustive = event.event;
        void _exhaustive;
        return SESSION_EVENT_TAG.OTHER;
      }
  }
}
function turnIdOfSessionEvent(event) {
  switch (event.event.case) {
    case "turnStarted":
    case "turnSettled":
    case "turnAwaitingInput":
    case "interactionResolved":
    case "subagentStarted":
    case "turnInteractionsSuperseded":
      return event.event.value.turnId;
    case "conversationState":
    case "interactionUpdate":
    case "backgroundTaskCompleted":
      return void 0;
    default:
      {
        const _exhaustive = event.event;
        void _exhaustive;
        return void 0;
      }
  }
}
function historyOfSessionEvent(event) {
  if (event.event.case === "conversationState") {
    return event.event.value;
  }
  if (event.event.case === "turnInteractionsSuperseded") {
    const continuation = event.event.value.continuation;
    switch (continuation.case) {
      case "replayActionFromState":
      case "resumeFromCheckpoint":
        return continuation.value;
      case void 0:
        return void 0;
      default:
        {
          const _exhaustive = continuation;
          void _exhaustive;
          return void 0;
        }
    }
  }
  return void 0;
}
function scanHistoryThroughTurnAos(events, turnId) {
  let started = false;
  let settled = false;
  let history;
  for (const event of events) {
    if (event.event.case === "conversationState" || event.event.case === "turnInteractionsSuperseded") {
      const next = historyOfSessionEvent(event);
      if (next !== void 0) {
        history = next;
      }
      continue;
    }
    if (event.event.case === "turnStarted" && event.event.value.turnId === turnId) {
      started = true;
      continue;
    }
    if (event.event.case === "turnSettled" && event.event.value.turnId === turnId) {
      settled = true;
      break;
    }
  }
  return classifyHistoryScan(started, settled, history);
}
function classifyHistoryScan(started, settled, history) {
  if (!settled) {
    if (started) {
      return {
        status: "in_progress"
      };
    }
    return {
      status: "not_found"
    };
  }
  if (!started) {
    return {
      status: "missing_start"
    };
  }
  if (history === void 0) {
    return {
      status: "missing_history"
    };
  }
  return {
    status: "ok",
    history
  };
}