function scanHistoryThroughTurnColumns(tags, turnIds, histories, start, end, turnId) {
  let started = false;
  let settled = false;
  let history;
  for (let i = start; i < end; i++) {
    const tag = tags[i];
    if (tag === SESSION_EVENT_TAG.CONVERSATION_STATE || tag === SESSION_EVENT_TAG.TURN_INTERACTIONS_SUPERSEDED) {
      const next = histories[i];
      if (next !== void 0) {
        history = next;
      }
      continue;
    }
    if (tag === SESSION_EVENT_TAG.TURN_STARTED && turnIds[i] === turnId) {
      started = true;
      continue;
    }
    if (tag === SESSION_EVENT_TAG.TURN_SETTLED && turnIds[i] === turnId) {
      settled = true;
      break;
    }
  }
  return classifyHistoryScan(started, settled, history);
}
function findLatestConversationStateIndex(tags, start, end) {
  let latest = -1;
  for (let i = start; i < end; i++) {
    if (tags[i] === SESSION_EVENT_TAG.CONVERSATION_STATE) {
      latest = i - start;
    }
  }
  return latest;
}
var SESSION_EVENT_TAG, SessionEventColumns;
var init_session_event_soa = __esm({
  "../agent-host/dist/session-core/session-event-soa.js"() {
    "use strict";

    SESSION_EVENT_TAG = {
      OTHER: 0,
      CONVERSATION_STATE: 1,
      TURN_INTERACTIONS_SUPERSEDED: 2,
      TURN_STARTED: 3,
      TURN_SETTLED: 4,
      BACKGROUND_TASK_COMPLETED: 5
    };
    SessionEventColumns = class {
      constructor() {
        this.start = 0;
        this.end = 0;
        this.tags = new Uint8Array(0);
        this.turnIds = [];
        this.histories = [];
        this.retainedTurns = new Map();
      }
      get length() {
        return this.end - this.start;
      }
      append(event) {
        this.ensureTagCapacity(this.end + 1);
        const index = this.end;
        this.tags[index] = tagOfSessionEvent(event);
        if (index === this.turnIds.length) {
          this.turnIds.push(turnIdOfSessionEvent(event));
          this.histories.push(historyOfSessionEvent(event));
        } else {
          this.turnIds[index] = turnIdOfSessionEvent(event);
          this.histories[index] = historyOfSessionEvent(event);
        }
        this.retainTurn(index, event.eventId);
        this.end = index + 1;
      }
      replaceHistory(logicalIndex, history) {
        if (logicalIndex >= 0 && logicalIndex < this.length) {
          this.histories[this.start + logicalIndex] = history;
        }
      }
      evictOldest(count2) {
        if (count2 <= 0) {
          return;
        }
        if (count2 > this.length) {
          throw new Error(`SessionEventColumns.evictOldest count ${count2} exceeds length ${this.length}`);
        }
        const evictFrom = this.start;
        for (let i = 0; i < count2; i++) {
          const index = evictFrom + i;
          this.releaseTurn(index);
          this.tags[index] = SESSION_EVENT_TAG.OTHER;
          this.turnIds[index] = void 0;
          this.histories[index] = void 0;
        }
        this.start = evictFrom + count2;
      }
      maybeCompact(threshold) {
        if (threshold <= 0 || this.start < threshold) {
          return;
        }
        const nextLength = this.end - this.start;
        this.tags = this.tags.slice(this.start, this.end);
        this.turnIds.splice(0, this.start);
        this.histories.splice(0, this.start);
        this.start = 0;
        this.end = nextLength;
      }
      scanHistoryThroughTurn(turnId) {
        return scanHistoryThroughTurnColumns(this.tags, this.turnIds, this.histories, this.start, this.end, turnId);
      }
      findLatestConversationStateLogicalIndex() {
        return findLatestConversationStateIndex(this.tags, this.start, this.end);
      }
      hasRetainedTurn(turnId) {
        return this.retainedTurns.has(turnId);
      }
      turnSettledEventId(turnId) {
        return this.retainedTurns.get(turnId)?.settledEventId;
      }
      retainTurn(index, eventId) {
        const turnId = this.turnBoundaryTurnId(index);
        if (turnId === void 0) {
          return;
        }
        const retained = this.retainedTurns.get(turnId) ?? {
          references: 0,
          settledEventId: void 0
        };
        retained.references += 1;
        if (this.tags[index] === SESSION_EVENT_TAG.TURN_SETTLED) {
          retained.settledEventId = eventId;
        }
        this.retainedTurns.set(turnId, retained);
      }
      releaseTurn(index) {
        const turnId = this.turnBoundaryTurnId(index);
        const retained = turnId === void 0 ? void 0 : this.retainedTurns.get(turnId);
        if (turnId === void 0 || retained === void 0) {
          return;
        }
        retained.references -= 1;
        if (retained.references === 0) {
          this.retainedTurns.delete(turnId);
        }
      }
      turnBoundaryTurnId(index) {
        const tag = this.tags[index];
        return tag === SESSION_EVENT_TAG.TURN_STARTED || tag === SESSION_EVENT_TAG.TURN_SETTLED ? this.turnIds[index] : void 0;
      }
      ensureTagCapacity(needed) {
        if (needed <= this.tags.length) {
          return;
        }
        let capacity = this.tags.length === 0 ? 16 : this.tags.length;
        while (capacity < needed) {
          capacity *= 2;
        }
        const next = new Uint8Array(capacity);
        next.set(this.tags);
        this.tags = next;
      }
    };
  }
});
function toTurnError(error3) {
  if (!(error3 instanceof AgentError)) {
    return void 0;
  }
  const displayInfo = error3.displayInfo;
  return {
    kind: error3.kind,
    title: displayInfo?.title,
    detail: displayInfo?.detail,
    isRetryable: displayInfo?.isRetryable,
    connectCode: displayInfo?.connectCode,
    inferenceRequestErrorType: displayInfo?.inferenceRequestErrorType,
    requestId: error3.requestId,
    errorDetails: displayInfo?.errorDetails,
    action: error3 instanceof ActionRequiredError ? error3.action : void 0
  };
}
var init_turn_error = __esm({
  "../agent-host/dist/session-core/turn-error.js"() {
    "use strict";

    init_dist9();
  }
});
function normalizeMaxInMemoryEvents(maxInMemoryEvents) {
  if (maxInMemoryEvents === void 0 || !Number.isFinite(maxInMemoryEvents)) {
    return void 0;
  }
  const floored = Math.floor(maxInMemoryEvents);
  if (floored < 1) {
    return void 0;
  }
  return floored;
}
function reuseEqualBlobRefs(next, previous) {
  for (let i = 0; i < next.length; i++) {
    const ref = next[i];
    if (i < previous.length && (ref === previous[i] || Buffer.compare(ref, previous[i]) === 0)) {
      next[i] = previous[i];
    } else if (ref.byteLength !== ref.buffer.byteLength) {
      next[i] = new Uint8Array(ref);
    }
  }
}
function reuseEqualTokenDetails(next, previous) {
  const nodes = next.tokenDetails?.promptContextUsageTree?.nodes;
  const previousNodes = previous.tokenDetails?.promptContextUsageTree?.nodes;
  if (nodes !== void 0 && previousNodes !== void 0) {
    reuseEqualMessages(nodes, previousNodes);
  }
  const categories = next.tokenDetails?.breakdown?.categories;
  const previousCategories = previous.tokenDetails?.breakdown?.categories;
  if (categories !== void 0 && previousCategories !== void 0) {
    reuseEqualMessages(categories, previousCategories);
  }
}
function reuseEqualMessages(next, previous) {
  const shared = Math.min(next.length, previous.length);
  for (let i = 0; i < shared; i++) {
    if (isSameMessage(next[i], previous[i])) {
      next[i] = previous[i];
    }
  }
}
function reuseEqualMessageValues(next, previous) {
  for (const key of Object.keys(next)) {
    if (Object.hasOwn(previous, key) && isSameMessage(next[key], previous[key])) {
      next[key] = previous[key];
    }
  }
}
function isSameMessage(next, previous) {
  return next.equals(previous) && !hasUnknownFields(next) && !hasUnknownFields(previous);
}
function hasUnknownFields(message) {
  return message.getType().runtime.bin.listUnknownFields(message).length > 0;
}
function isPrefixOf(prefix, items) {
  return prefix.length <= items.length && prefix.every((value, i) => value === items[i]);
}
function prefixAccessor(field2) {
  return {
    configurable: true,
    enumerable: true,
    get() {
      const prefix = this[LIST_PREFIXES][field2];
      return prefix === void 0 ? [] : prefix.list.latest.slice(0, prefix.length);
    },
    set(value) {
      Object.defineProperty(this, field2, {
        configurable: true,
        enumerable: true,
        writable: true,
        value
      });
    }
  };
}
function createPrefixView(state, prefixes) {
  const view = Object.create(Object.getPrototypeOf(state), Object.getOwnPropertyDescriptors(state));
  Object.defineProperty(view, LIST_PREFIXES, {
    value: prefixes
  });
  for (const [field2, accessor] of PREFIX_ACCESSORS) {
    if (prefixes[field2] !== void 0) {
      Object.defineProperty(view, field2, accessor);
    }
  }
  return view;
}
function stringArraysEqual(next, previous) {
  return next.length === previous.length && next.every((value, i) => value === previous[i]);
}
function throwClassicHistoryThroughTurnError(turnId, status) {
  if (status === "missing_history") {
    throw new Error(`Missing fork history for agent host turn: ${turnId}`);
  }
  if (status === "missing_start") {
    throw new Error(`Agent host turn has no forkable history: ${turnId}`);
  }
  throw new Error(`Agent host turn not found: ${turnId}`);
}
function completionWakeupKey(completion) {
  return `${completion.taskId}\0${completion.toolCallId}\0${completion.reason}`;
}
var AgentHostSessionEventCursorTooOldError, AgentHostSessionForkHistoryUnavailableError, NOOP_OVERFLOW_SINK, DEFAULT_SUBAGENT_SESSION_EVENT_LOG_MAX_IN_MEMORY_EVENTS, AgentHostSessionEventLog, PREFIX_VIEW_FIELDS, LIST_PREFIXES, PREFIX_ACCESSORS;
var init_session_event_log = __esm({
  "../agent-host/dist/session-core/session-event-log.js"() {
    "use strict";

    init_dist9();
    init_agent_host_pb();
    init_error_message();
    init_proto_clone();
    init_retained_window_buffer();
    init_running_turn_replay();
    init_session_event_soa();
    init_turn_error();
    AgentHostSessionEventCursorTooOldError = class extends Error {
      constructor(args) {
        super(`Agent host session event cursor too old: requested lastEventId=${args.requestedLastEventId === void 0 ? "<start>" : args.requestedLastEventId.toString()}, firstRetainedEventId=${args.firstRetainedEventId.toString()}`);
        this.code = "SESSION_EVENT_CURSOR_TOO_OLD";
        this.name = "AgentHostSessionEventCursorTooOldError";
        this.requestedLastEventId = args.requestedLastEventId;
        this.firstRetainedEventId = args.firstRetainedEventId;
      }
    };
    AgentHostSessionForkHistoryUnavailableError = class extends Error {
      constructor(args) {
        super(args.detail ?? `Agent host fork history unavailable for turn ${args.turnId}: required events were evicted (firstRetainedEventId=${args.firstRetainedEventId.toString()}) and no durable spill restored them`);
        this.code = "SESSION_FORK_HISTORY_UNAVAILABLE";
        this.name = "AgentHostSessionForkHistoryUnavailableError";
        this.turnId = args.turnId;
        this.firstRetainedEventId = args.firstRetainedEventId;
      }
    };
    NOOP_OVERFLOW_SINK = {
      onEvict: () => {}
    };
    DEFAULT_SUBAGENT_SESSION_EVENT_LOG_MAX_IN_MEMORY_EVENTS = 1e5;
    AgentHostSessionEventLog = class {
      constructor(options2 = {}) {
        this.events = new RetainedWindowBuffer();
        this.columns = new SessionEventColumns();
        this.runningTurn = new RunningTurnReplay();
        this.waiters = new Set();
        this.nextEventId = BigInt(1);
        this.firstRetainedEventId = BigInt(1);
        this.completionsAwaitingWakeupTurn = new Map();
        this.closed = false;
        this.lastConversationStateEventId = BigInt(-1);
        this.growingLists = new Map();
        this.maxInMemoryEvents = normalizeMaxInMemoryEvents(options2.maxInMemoryEvents);
        this.overflowSink = options2.overflowSink ?? NOOP_OVERFLOW_SINK;
      }
      getLastEventId() {
        return this.nextEventId - BigInt(1);
      }
      getFirstRetainedEventId() {
        return this.firstRetainedEventId;
      }
      getInMemoryEventCount() {
        return this.events.length;
      }
      getPhysicalBufferLength() {
        return this.events.physicalLength;
      }
      getPhysicalLiveEventCount() {
        return this.events.liveCount;
      }
      setOnAppend(onAppend) {
        this.onAppend = onAppend;
      }
      setPendingInteractionsSource(source) {
        this.pendingInteractions = source;
      }
      close() {
        if (this.closed) {
          return;
        }
        this.closed = true;
        this.notifyWaiters();
      }
      appendInteractionUpdate(update) {
        this.append({
          eventId: this.nextEventId,
          event: {
            case: "interactionUpdate",
            value: update
          }
        });
      }
      appendConversationState(state) {
        const previous = this.lastConversationState;
        reuseEqualBlobRefs(state.rootPromptMessagesJson, previous?.rootPromptMessagesJson ?? []);
        reuseEqualBlobRefs(state.turns, previous?.turns ?? []);
        if (previous !== void 0) {
          reuseEqualMessages(state.turnTimings, previous.turnTimings);
          reuseEqualMessageValues(state.fileStatesV2, previous.fileStatesV2);
          reuseEqualTokenDetails(state, previous);
          if (stringArraysEqual(state.readPaths, previous.readPaths)) {
            state.readPaths = previous.readPaths;
          }
          this.replaceWithPrefixView(this.lastConversationStateEventId, previous, state);
        }
        this.lastConversationState = state;
        this.lastConversationStateEventId = this.nextEventId;
        this.append({
          eventId: this.nextEventId,
          event: {
            case: "conversationState",
            value: state
          }
        });
      }
      appendTurnInteractionsSuperseded(turnId, continuation) {
        switch (continuation.case) {
          case "replayActionFromState":
            this.append({
              eventId: this.nextEventId,
              event: {
                case: "turnInteractionsSuperseded",
                value: {
                  turnId,
                  continuation: {
                    case: "replayActionFromState",
                    value: cloneConversationState(continuation.value)
                  }
                }
              }
            });
            return;
          case "resumeFromCheckpoint":
            this.append({
              eventId: this.nextEventId,
              event: {
                case: "turnInteractionsSuperseded",
                value: {
                  turnId,
                  continuation: {
                    case: "resumeFromCheckpoint",
                    value: cloneConversationState(continuation.value)
                  }
                }
              }
            });
            return;
          default:
            {
              const _exhaustive = continuation;
              void _exhaustive;
              return;
            }
        }
      }
      appendTurnStarted(turnId) {
        this.append({
          eventId: this.nextEventId,
          event: {
            case: "turnStarted",
            value: {
              turnId
            }
          }
        });
      }
      appendTurnAwaitingInput(turnId, requestId, interactionId, question) {
        const eventId = this.nextEventId;
        this.append({
          eventId,
          event: {
            case: "turnAwaitingInput",
            value: {
              turnId,
              requestId,
              interactionId,
              question
            }
          }
        });
        return eventId;
      }
      appendInteractionResolved(turnId, interactionId, resolution) {
        this.append({
          eventId: this.nextEventId,
          event: {
            case: "interactionResolved",
            value: {
              turnId,
              interactionId,
              resolution
            }
          }
        });
      }
      appendTurnCompleted(turnId) {
        this.append({
          eventId: this.nextEventId,
          event: {
            case: "turnSettled",
            value: {
              turnId,
              outcome: AgentHostTurnOutcome.COMPLETED
            }
          }
        });
      }
      appendTurnSettledByError(turnId, error3) {
        if (error3 instanceof MaxStepsReachedError) {
          this.append({
            eventId: this.nextEventId,
            event: {
              case: "turnSettled",
              value: {
                turnId,
                outcome: AgentHostTurnOutcome.INTERRUPTED,
                detail: error3.message,
                interruptedBy: AgentHostTurnInterruptInitiator.HOST,
                stopReason: AgentHostTurnStopReason.MAX_STEPS_REACHED
              }
            }
          });
          return AgentHostTurnOutcome.INTERRUPTED;
        }
        this.append({
          eventId: this.nextEventId,
          event: {
            case: "turnSettled",
            value: {
              turnId,
              outcome: AgentHostTurnOutcome.FAILED,
              detail: errorMessage(error3),
              error: toTurnError(error3)
            }
          }
        });
        return AgentHostTurnOutcome.FAILED;
      }
      appendTurnCancelled(turnId, reason, interruptedBy) {
        this.append({
          eventId: this.nextEventId,
          event: {
            case: "turnSettled",
            value: {
              turnId,
              outcome: AgentHostTurnOutcome.INTERRUPTED,
              detail: reason,
              interruptedBy
            }
          }
        });
      }
      appendSubagentStarted(args) {
        this.append({
          eventId: this.nextEventId,
          event: {
            case: "subagentStarted",
            value: {
              turnId: args.turnId,
              parentToolCallId: args.parentToolCallId,
              childSessionId: args.childSessionId,
              rootSessionId: args.rootSessionId
            }
          }
        });
      }
      appendBackgroundTaskCompleted(completion) {
        this.completionsAwaitingWakeupTurn.set(this.nextEventId, completionWakeupKey(completion));
        this.append({
          eventId: this.nextEventId,
          event: {
            case: "backgroundTaskCompleted",
            value: {
              completion
            }
          }
        });
      }
      markBackgroundTaskCompletionsWoken(completions) {
        const wokenKeys = new Set(completions.map(completionWakeupKey));
        for (const [eventId, key] of this.completionsAwaitingWakeupTurn) {
          if (wokenKeys.has(key)) {
            this.completionsAwaitingWakeupTurn.delete(eventId);
          }
        }
      }
      hasRetainedTurn(turnId) {
        return this.columns.hasRetainedTurn(turnId);
      }
      findTurnSettled(turnId) {
        const eventId = this.columns.turnSettledEventId(turnId);
        return eventId === void 0 ? void 0 : this.findEventById(eventId);
      }
      getSessionHistoryThroughTurn(turnId) {
        const fromMemory = this.columns.scanHistoryThroughTurn(turnId);
        if (fromMemory.status === "ok") {
          return cloneConversationState(fromMemory.history);
        }
        if (fromMemory.status === "in_progress") {
          throw new Error(`Agent host turn is still in progress: ${turnId}`);
        }
        if (this.firstRetainedEventId > BigInt(1)) {
          const spilled = this.overflowSink.readEvictedRange?.({
            fromEventId: BigInt(1),
            toEventIdExclusive: this.firstRetainedEventId
          });
          if (spilled !== void 0) {
            const merged = spilled.concat(this.events.toArray());
            const fromSpill = scanHistoryThroughTurnAos(merged, turnId);
            if (fromSpill.status === "ok") {
              return cloneConversationState(fromSpill.history);
            }
            if (fromSpill.status === "in_progress") {
              throw new Error(`Agent host turn is still in progress: ${turnId}`);
            }
            throwClassicHistoryThroughTurnError(turnId, fromSpill.status);
          }
          throw new AgentHostSessionForkHistoryUnavailableError({
            turnId,
            firstRetainedEventId: this.firstRetainedEventId,
            detail: fromMemory.status === "missing_history" ? `Missing fork history for agent host turn: ${turnId} (required conversationState was evicted; firstRetainedEventId=${this.firstRetainedEventId.toString()})` : void 0
          });
        }
        throwClassicHistoryThroughTurnError(turnId, fromMemory.status);
      }
      async *subscribe(ctx, lastEventId, options2) {
        const completionsOnly = options2?.backgroundTaskCompletionsOnly === true;
        if (completionsOnly) {
          yield* this.streamFrom(ctx, (lastEventId ?? BigInt(0)) + BigInt(1), lastEventId, true);
          return;
        }
        if (lastEventId !== void 0) {
          yield* this.subscribeFromCursor(ctx, lastEventId);
          return;
        }
        yield* this.subscribeFromLatestCheckpoint(ctx, options2?.turnId);
      }
      async *subscribeFromCursor(ctx, lastEventId) {
        this.assertCursorRetained(lastEventId);
        yield* this.streamFrom(ctx, lastEventId + BigInt(1), lastEventId, false);
      }
      async *subscribeFromLatestCheckpoint(ctx, turnId) {
        const latestCheckpoint = this.findLatestConversationStateEvent();
        if (latestCheckpoint === void 0) {
          yield* this.streamFrom(ctx, this.firstRetainedEventId, void 0, false);
          return;
        }
        const runningTurn = this.runningTurn.replay();
        const turnSettled = turnId === void 0 ? void 0 : this.findTurnSettled(turnId);
        yield latestCheckpoint;
        if (turnSettled !== void 0 && turnSettled.eventId < latestCheckpoint.eventId) {
          yield {
            ...turnSettled,
            eventId: latestCheckpoint.eventId
          };
        }
        yield* runningTurn;
        yield* this.pendingAwaitingInputBefore(latestCheckpoint.eventId);
        yield* this.streamFrom(ctx, latestCheckpoint.eventId + BigInt(1), void 0, false);
      }
      *pendingAwaitingInputBefore(checkpointEventId) {
        for (const pending of this.pendingInteractions?.() ?? []) {
          if (pending.eventId >= checkpointEventId) {
            continue;
          }
          yield {
            eventId: checkpointEventId,
            event: {
              case: "turnAwaitingInput",
              value: {
                turnId: pending.turnId,
                requestId: pending.requestId,
                interactionId: pending.interactionId,
                question: pending.question
              }
            }
          };
        }
      }
      async *streamFrom(ctx, startEventId, requestedLastEventId, completionsOnly) {
        let nextEventId = startEventId;
        if (nextEventId > this.nextEventId) {
          nextEventId = this.firstRetainedEventId;
        }
        while (!ctx.signal.aborted) {
          if (nextEventId < this.firstRetainedEventId) {
            if (completionsOnly) {
              nextEventId = this.firstRetainedEventId;
              continue;
            }
            throw new AgentHostSessionEventCursorTooOldError({
              requestedLastEventId,
              firstRetainedEventId: this.firstRetainedEventId
            });
          }
          const nextEvent = this.findEventById(nextEventId);
          if (nextEvent !== void 0) {
            nextEventId = nextEvent.eventId + BigInt(1);
            if (!completionsOnly || this.completionsAwaitingWakeupTurn.has(nextEvent.eventId)) {
              yield nextEvent;
            }
            continue;
          }
          if (this.closed) {
            return;
          }
          await this.waitForEvent(ctx);
        }
      }
      findLatestConversationStateEvent() {
        const index = this.columns.findLatestConversationStateLogicalIndex();
        if (index < 0) {
          return void 0;
        }
        return this.events.at(index);
      }
      assertCursorRetained(lastEventId) {
        const requestedExclusiveStart = (lastEventId ?? BigInt(0)) + BigInt(1);
        if (requestedExclusiveStart < this.firstRetainedEventId) {
          throw new AgentHostSessionEventCursorTooOldError({
            requestedLastEventId: lastEventId,
            firstRetainedEventId: this.firstRetainedEventId
          });
        }
      }
      findEventById(eventId) {
        if (eventId < this.firstRetainedEventId || eventId >= this.nextEventId) {
          return void 0;
        }
        const offset = Number(eventId - this.firstRetainedEventId);
        const event = this.events.at(offset);
        if (event !== void 0 && event.eventId === eventId) {
          return event;
        }
        for (const candidate of this.events.values()) {
          if (candidate.eventId === eventId) {
            return candidate;
          }
        }
        return void 0;
      }
      replaceWithPrefixView(eventId, previous, next) {
        const offset = Number(eventId - this.firstRetainedEventId);
        const stored = this.events.at(offset);
        if (stored?.eventId !== eventId || stored.event.value !== previous) {
          return;
        }
        const prefixes = this.advanceGrowingLists(previous, next);
        if (prefixes === void 0) {
          return;
        }
        const view = createPrefixView(previous, prefixes);
        this.events.replace(offset, {
          eventId,
          event: {
            case: "conversationState",
            value: view
          }
        });
        this.columns.replaceHistory(offset, view);
      }
      advanceGrowingLists(previous, next) {
        const prefixes = {};
        for (const field2 of PREFIX_VIEW_FIELDS) {
          const items = previous[field2];
          const extended = next[field2];
          if (items.length === 0 || !isPrefixOf(items, extended)) {
            this.growingLists.delete(field2);
            continue;
          }
          let list2 = this.growingLists.get(field2);
          if (list2?.latest !== items) {
            list2 = {
              latest: items
            };
            this.growingLists.set(field2, list2);
          }
          list2.latest = extended;
          prefixes[field2] = {
            list: list2,
            length: items.length
          };
        }
        return Object.keys(prefixes).length > 0 ? prefixes : void 0;
      }
      append(event) {
        this.nextEventId += BigInt(1);
        this.events.push(event);
        this.columns.append(event);
        this.runningTurn.note(event);
        this.enforceInMemoryCap();
        this.onAppend?.(event);
        this.notifyWaiters();
      }
      enforceInMemoryCap() {
        const max = this.maxInMemoryEvents;
        if (max === void 0) {
          return;
        }
        const evictedEvents = this.events.enforceCap(max);
        if (evictedEvents.length === 0) {
          return;
        }
        this.columns.evictOldest(evictedEvents.length);
        for (const event of evictedEvents) {
          this.completionsAwaitingWakeupTurn.delete(event.eventId);
        }
        this.firstRetainedEventId = this.events.first()?.eventId ?? this.nextEventId;
        try {
          this.overflowSink.onEvict({
            evictedEvents,
            firstRetainedEventId: this.firstRetainedEventId
          });
        } finally {
          this.events.maybeCompact(max);
          this.columns.maybeCompact(max);
        }
      }
      notifyWaiters() {
        const waiters = Array.from(this.waiters);
        this.waiters.clear();
        for (const notify of waiters) {
          notify();
        }
      }
      waitForEvent(ctx) {
        return new Promise(resolve31 => {
          if (ctx.signal.aborted || this.closed) {
            resolve31();
            return;
          }
          const cleanup = () => {
            this.waiters.delete(onEvent);
            ctx.signal.removeEventListener("abort", onAbort);
          };
          const onEvent = () => {
            cleanup();
            resolve31();
          };
          const onAbort = () => {
            cleanup();
            resolve31();
          };
          this.waiters.add(onEvent);
          ctx.signal.addEventListener("abort", onAbort, {
            once: true
          });
        });
      }
    };
    PREFIX_VIEW_FIELDS = ["rootPromptMessagesJson", "turns", "turnTimings"];
    LIST_PREFIXES = Symbol("listPrefixes");
    PREFIX_ACCESSORS = new Map(PREFIX_VIEW_FIELDS.map(field2 => [field2, prefixAccessor(field2)]));
  }
});
var NOOP_LOGGER;
var init_noop_logger = __esm({
  "../agent-host/dist/network/noop-logger.js"() {
    "use strict";

    NOOP_LOGGER = {
      debug: () => {},
      info: () => {},
      warn: () => {},
      error: () => {},
      trace: () => {}
    };
  }
});
function resolveBackendUrl(override) {
  if (override) {
    return override;
  }
  const envEndpoint = process.env.CURSOR_API_ENDPOINT;
  if (envEndpoint) {
    return envEndpoint;
  }
  return DEFAULT_AGENT_HOST_API_ENDPOINT;
}
function buildHeadlessCreds(backendUrl, agentBackendUrl) {
  return {
    backendUrl,
    repoBackendUrl: backendUrl,
    geoCppBackendUrl: backendUrl,
    cppConfigBackendUrl: backendUrl,
    cmdkBackendUrl: backendUrl,
    telemBackendUrl: backendUrl,
    originBackendUrl: backendUrl,
    bcProxyUrl: backendUrl,
    agentBackendUrlNonPrivacy: {
      default: agentBackendUrl
    }
  };
}
function isTokenExpiringSoon2(token) {
  try {
    const base64Payload = token.split(".")[1];
    const payloadBuffer = Buffer.from(base64Payload, "base64");
    const decoded = JSON.parse(payloadBuffer.toString());
    if (typeof decoded.exp !== "number") {
      return true;
    }
    const currentTime = Math.floor(Date.now() / 1e3);
    return decoded.exp - currentTime < 300;
  } catch {
    return true;
  }
}
function createHeadlessAgentHostNetworkPlatform(options2) {
  return new HeadlessAgentHostNetworkPlatform(options2);
}
var DEFAULT_AGENT_HOST_API_ENDPOINT, SimpleDisposable, HeadlessAgentHostNetworkPlatform;