var init_remote2 = __esm({
  "../agent-core/dist/conversation-actions/remote.js"() {
    "use strict";

    init_dist();
    init_context_injection();
    logger10 = createLogger("RemoteConversationActionManager");
    QUEUE_DEPTH_WARNING_THRESHOLD = 3;
    PENDING_STEER_FALLBACK_DEADLINE_MS = 5 * 60 * 1e3;
    NoopConversationActionReceiver = class {
      async pop(_ctx) {
        return void 0;
      }
      async peek(_ctx) {
        return void 0;
      }
    };
    ConversationActionMailboxOverflowError = class extends Error {
      constructor() {
        super(...arguments);
        this.name = "ConversationActionMailboxOverflowError";
      }
    };
    BoundedConversationActionMailbox = class {
      constructor(maxActions) {
        this.maxActions = maxActions;
        this.queue = [];
      }
      get length() {
        return this.queue.length;
      }
      push(message) {
        if (this.interceptor?.(message) === true) {
          return false;
        }
        if (this.queue.length >= this.maxActions) {
          throw new ConversationActionMailboxOverflowError("Conversation action mailbox limit exceeded");
        }
        this.queue.push(message);
        return true;
      }
      setInterceptor(interceptor) {
        this.interceptor = interceptor;
        const pendingMessages = [...this.queue];
        this.clear();
        for (const message of pendingMessages) {
          if (!interceptor(message)) {
            this.queue.push(message);
          }
        }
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
    };
    RemoteConversationActionManager = class {
      constructor(listenerCtx, mailbox, cancel, options2) {
        this.mailbox = mailbox;
        this.cancel = cancel;
        this.transformedActions = new WeakMap();
        this.injectionDeliveryBuffer = [];
        this.injectionAdmittedListeners = new Set();
        this.listenerCtx = listenerCtx;
        this.subagentCanceler = options2?.subagentCanceler;
        this.sideChannelHandlers = options2?.sideChannelHandlers ?? {};
        this.transform = options2?.transform;
        this.contextInjectionOptions = options2?.contextInjection;
        if (this.contextInjectionOptions !== void 0) {
          this.injectionLedger = new ContextInjectionLedger(this.contextInjectionOptions.activeRunId, {
            onStateChange: this.contextInjectionOptions.onInjectionStateChange
          });
        }
        mailbox.setInterceptor(message => this.handleImmediateAction(message));
      }
      endRun() {
        this.injectionLedger?.endRun({
          retagClaimed: false
        });
        this.resyncOverduePendingSteerFallback();
      }
      resyncOverduePendingSteerFallback() {
        const oldestAdmittedAtMs = this.injectionLedger?.oldestPendingAdmittedAtMs("user");
        if (this.overduePendingSteerTimer !== void 0) {
          clearTimeout(this.overduePendingSteerTimer);
          this.overduePendingSteerTimer = void 0;
        }
        if (oldestAdmittedAtMs === void 0) {
          return;
        }
        const fireInMs = Math.max(0, oldestAdmittedAtMs + PENDING_STEER_FALLBACK_DEADLINE_MS - Date.now());
        const timer2 = setTimeout(() => {
          this.overduePendingSteerTimer = void 0;
          const converted = this.injectionLedger?.retagQueuedUserInjectionsToNextTurn() ?? [];
          if (converted.length > 0) {
            logger10.info(this.listenerCtx, "Overdue pending context injections converted to queued follow-ups", {
              convertedInjectionIds: converted
            });
          }
        }, fireInMs);
        timer2.unref?.();
        this.overduePendingSteerTimer = timer2;
      }
      handleImmediateAction(message) {
        if (message.action.case === "cancelAction") {
          const reason = message.action.value.reason || "unknown";
          logger10.info(this.listenerCtx, `Cancel action received`, {
            reason
          });
          const excludeToolCallIds = [...new Set([...(message.action.value.interruptedPendingToolCallResolutions?.resolutions.filter(resolution => resolution.resolution.case === "taskResult").map(resolution => resolution.toolCallId) ?? [])])];
          this.mailbox.clear();
          this.injectionDeliveryBuffer.length = 0;
          this.injectionLedger?.endRun();
          this.resyncOverduePendingSteerFallback();
          this.subagentCanceler?.cancelAll({
            intentional: true,
            reason: "cancel action",
            excludeToolCallIds
          });
          this.cancel();
          return true;
        }
        if (message.action.case === "cancelSubagentAction") {
          const subagentId = message.action.value.subagentId;
          if (subagentId && this.subagentCanceler) {
            this.subagentCanceler.cancel(subagentId);
          }
          return true;
        }
        if (message.action.case === "injectContextAction") {
          this.handleInjectContext(message, message.action.value);
          return true;
        }
        if (message.action.case === "backgroundShellAction" || message.action.case === "backgroundSubagentAction") {
          const actionCase = message.action.case;
          const toolCallId = message.action.value.toolCallId;
          const handler = this.sideChannelHandlers[actionCase];
          if (toolCallId && handler) {
            void handler(toolCallId).catch(error3 => {
              logger10.error(this.listenerCtx, `Error in side-channel handler for ${actionCase}`, error3);
            });
            return true;
          }
        }
        return false;
      }
      handleInjectContext(envelope, action) {
        if (this.injectionLedger === void 0 || this.contextInjectionOptions === void 0) {
          logger10.info(this.listenerCtx, "InjectContextAction received without context-injection support; dropping", {
            injectionId: action.injectionId
          });
          return;
        }
        if (action.payload.case === "systemContext") {
          logger10.info(this.listenerCtx, "System context injection rejected", {
            injectionId: action.injectionId,
            producer: action.payload.value.producer
          });
          this.contextInjectionOptions.onInjectionStateChange?.(action.injectionId, {
            kind: "rejected",
            reason: "producer_not_allowlisted"
          });
          return;
        }
        if (action.payload.case !== "userContext" || action.payload.value.userMessage === void 0) {
          logger10.info(this.listenerCtx, "Context injection rejected: missing user payload", {
            injectionId: action.injectionId
          });
          this.contextInjectionOptions.onInjectionStateChange?.(action.injectionId, {
            kind: "rejected",
            reason: "invalid_payload"
          });
          return;
        }
        const admission = this.injectionLedger.admit({
          injectionId: action.injectionId,
          expectedRunId: action.expectedRunId,
          source: "user",
          payload: {
            envelope,
            userContext: action.payload.value
          }
        });
        logger10.info(this.listenerCtx, "Context injection admission", {
          injectionId: action.injectionId,
          expectedRunId: action.expectedRunId,
          admission: admission.kind,
          ...(admission.kind === "rejected" ? {
            reason: admission.reason
          } : {})
        });
        if (admission.kind === "queued") {
          this.resyncOverduePendingSteerFallback();
          for (const listener of this.injectionAdmittedListeners) {
            try {
              listener();
            } catch (error3) {
              logger10.error(this.listenerCtx, "Error in injection-admitted listener", error3);
            }
          }
        }
        if (admission.kind === "rejected") {
          this.contextInjectionOptions.onInjectionStateChange?.(action.injectionId, {
            kind: "rejected",
            reason: admission.reason
          });
        }
      }
      cancelInjection(injectionId) {
        const cancelled = this.injectionLedger?.cancel(injectionId) ?? false;
        if (cancelled) {
          this.resyncOverduePendingSteerFallback();
        }
        return cancelled;
      }
      getInjectionState(injectionId) {
        return this.injectionLedger?.getState(injectionId);
      }
      peekIsClaimedInjection() {
        return this.injectionDeliveryBuffer[0] !== void 0;
      }
      failConsumedInjectionDelivery() {
        const injectionId = this.lastConsumedInjectionId;
        this.lastConsumedInjectionId = void 0;
        if (injectionId === void 0) {
          return false;
        }
        const reverted = this.injectionLedger?.failDeliveredInjection(injectionId) ?? false;
        if (reverted) {
          logger10.info(this.listenerCtx, "Consumed injection reverted after turn-build failure", {
            injectionId
          });
        }
        return reverted;
      }
      getContextInjectionToolSignal() {
        const ledger = this.injectionLedger;
        if (ledger === void 0) {
          return void 0;
        }
        return {
          hasPendingUserInjections: () => ledger.pendingCount("user") > 0,
          onUserInjectionAdmitted: listener => {
            this.injectionAdmittedListeners.add(listener);
            return () => {
              this.injectionAdmittedListeners.delete(listener);
            };
          }
        };
      }
      claimPendingInjectionsIfIdle() {
        if (this.injectionLedger === void 0 || this.mailbox.length > 0 || this.injectionDeliveryBuffer.length > 0) {
          return;
        }
        const batch = this.injectionLedger.claimBatch("user");
        if (batch === void 0) {
          return;
        }
        batch.injections.forEach(injection => {
          const {
            envelope,
            userContext
          } = injection.payload;
          this.injectionDeliveryBuffer.push({
            injectionId: injection.injectionId,
            action: {
              _privacyMode: envelope._privacyMode,
              triggeringAuthId: envelope.triggeringAuthId,
              triggeringUserInfo: envelope.triggeringUserInfo,
              action: {
                case: "userMessageAction",
                value: {
                  _privacyMode: envelope._privacyMode,
                  userMessage: userContext.userMessage,
                  requestContext: userContext.requestContext,
                  prependUserMessages: []
                }
              }
            }
          });
        });
        logger10.info(this.listenerCtx, "Context injection batch claimed", {
          deliveryBatchId: batch.deliveryBatchId,
          batchSize: batch.injections.length
        });
        this.resyncOverduePendingSteerFallback();
      }
      async pop(_ctx) {
        const bufferedEntry = this.injectionDeliveryBuffer.shift();
        if (bufferedEntry !== void 0) {
          this.injectionLedger?.ackDeliveredInjection(bufferedEntry.injectionId, this.contextInjectionOptions?.currentStep?.() ?? 0);
          this.lastConsumedInjectionId = bufferedEntry.injectionId;
          return bufferedEntry.action;
        }
        this.lastConsumedInjectionId = void 0;
        const queueDepthBefore = this.mailbox.length;
        const popped = this.mailbox.shift();
        const queueDepthAfter = this.mailbox.length;
        if (popped?.action.case === "userMessageAction" && queueDepthBefore >= QUEUE_DEPTH_WARNING_THRESHOLD) {
          logger10.info(this.listenerCtx, "conversation_action_queue_dequeue", {
            queueDepthBefore,
            queueDepthAfter,
            actionCase: popped.action.case,
            userMessageId: popped.action.value.userMessage?.messageId
          });
        }
        if (popped === void 0) {
          this.claimPendingInjectionsIfIdle();
          return this.injectionDeliveryBuffer[0] !== void 0 ? this.pop(_ctx) : void 0;
        }
        return await this.transformOnce(popped);
      }
      async peek(_ctx) {
        if (this.injectionDeliveryBuffer[0] !== void 0) {
          return this.injectionDeliveryBuffer[0].action;
        }
        const peeked = this.mailbox.peek();
        if (peeked !== void 0) {
          return await this.transformOnce(peeked);
        }
        this.claimPendingInjectionsIfIdle();
        return this.injectionDeliveryBuffer.at(0)?.action;
      }
      push(message) {
        const queueDepthBefore = this.mailbox.length;
        const userMessageId = message.action.case === "userMessageAction" ? message.action.value.userMessage?.messageId : void 0;
        const prependUserMessagesCount = message.action.case === "userMessageAction" ? message.action.value.prependUserMessages?.length ?? 0 : 0;
        if (!this.mailbox.push(message)) {
          return;
        }
        const queueDepthAfter = this.mailbox.length;
        if (prependUserMessagesCount > 0 || queueDepthAfter >= QUEUE_DEPTH_WARNING_THRESHOLD) {
          logger10.info(this.listenerCtx, "conversation_action_queue_enqueue", {
            queueDepthBefore,
            queueDepthAfter,
            actionCase: message.action.case,
            userMessageId,
            prependUserMessagesCount
          });
        }
      }
      transformOnce(message) {
        if (this.transform === void 0) {
          return Promise.resolve(message);
        }
        const existing = this.transformedActions.get(message);
        if (existing !== void 0) {
          return existing;
        }
        const transformed = this.transform(message);
        this.transformedActions.set(message, transformed);
        return transformed;
      }
    };
  }
});
var init_steer_outbox = __esm({
  "../agent-core/dist/conversation-actions/steer-outbox.js"() {
    "use strict";
  }
});
var init_conversation_step_timing = __esm({
  "../agent-core/dist/conversation-step-timing.js"() {
    "use strict";
  }
});
function normalizePatternValue(value) {
  const normalized = value.trim().toLowerCase();
  if (normalized.startsWith("[") && normalized.endsWith("]")) {
    return normalized.slice(1, -1);
  }
  return normalized;
}
function tryParseUrl(url2) {
  const trimmed = url2.trim();
  if (trimmed.length === 0) {
    return void 0;
  }
  const urlToParse = trimmed.includes("://") ? trimmed : `https://${trimmed}`;
  try {
    return new URL(urlToParse);
  } catch {
    return void 0;
  }
}
function tryParseIpv4(input) {
  const parts = input.split(".");
  if (parts.length !== 4) {
    return void 0;
  }
  let value = BIGINT_ZERO;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) {
      return void 0;
    }
    const octet = Number(part);
    if (!Number.isInteger(octet) || octet < 0 || octet > 255) {
      return void 0;
    }
    value = value << BIGINT_EIGHT | BigInt(octet);
  }
  return {
    version: 4,
    value
  };
}
function parseIpv6Groups(part) {
  if (part.length === 0) {
    return [];
  }
  const groups = [];
  const segments = part.split(":");
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];
    if (segment.length === 0) {
      return void 0;
    }
    if (segment.includes(".")) {
      if (i !== segments.length - 1) {
        return void 0;
      }
      const ipv42 = tryParseIpv4(segment);
      if (!ipv42) {
        return void 0;
      }
      groups.push(Number(ipv42.value >> BIGINT_SIXTEEN & IPV4_LOW_HEXTET_MASK));
      groups.push(Number(ipv42.value & IPV4_LOW_HEXTET_MASK));
      continue;
    }
    if (!/^[0-9a-f]{1,4}$/i.test(segment)) {
      return void 0;
    }
    groups.push(Number.parseInt(segment, 16));
  }
  return groups;
}
function tryParseIpv6(input) {
  const normalized = normalizePatternValue(input);
  if (normalized.length === 0 || normalized.includes(":::")) {
    return void 0;
  }
  const doubleColonIndex = normalized.indexOf("::");
  if (doubleColonIndex === -1) {
    const groups2 = parseIpv6Groups(normalized);
    if (!groups2 || groups2.length !== 8) {
      return void 0;
    }
    return {
      version: 6,
      value: groups2.reduce((acc, group) => acc << BIGINT_SIXTEEN | BigInt(group), BIGINT_ZERO)
    };
  }
  if (normalized.indexOf("::", doubleColonIndex + 1) !== -1) {
    return void 0;
  }
  const leftPart = normalized.slice(0, doubleColonIndex);
  const rightPart = normalized.slice(doubleColonIndex + 2);
  const leftGroups = parseIpv6Groups(leftPart);
  const rightGroups = parseIpv6Groups(rightPart);
  if (!leftGroups || !rightGroups) {
    return void 0;
  }
  const totalGroups = leftGroups.length + rightGroups.length;
  if (totalGroups > 7) {
    return void 0;
  }
  const groups = [...leftGroups, ...new Array(8 - totalGroups).fill(0), ...rightGroups];
  return {
    version: 6,
    value: groups.reduce((acc, group) => acc << BIGINT_SIXTEEN | BigInt(group), BIGINT_ZERO)
  };
}
function tryParseIpAddress(input) {
  return tryParseIpv4(input) ?? tryParseIpv6(input);
}
function matchesCidrPattern(host, pattern) {
  const slashIndex = pattern.lastIndexOf("/");
  if (slashIndex <= 0 || slashIndex === pattern.length - 1) {
    return false;
  }
  const network = tryParseIpAddress(pattern.slice(0, slashIndex));
  const hostIp = tryParseIpAddress(host);
  if (!network || !hostIp || network.version !== hostIp.version) {
    return false;
  }
  const prefixLength = Number(pattern.slice(slashIndex + 1));
  const totalBits = network.version === 4 ? 32 : 128;
  if (!Number.isInteger(prefixLength) || prefixLength < 0 || prefixLength > totalBits) {
    return false;
  }
  const shift = BigInt(totalBits - prefixLength);
  return hostIp.value >> shift === network.value >> shift;
}
function matchesDomainPattern(domain, pattern) {
  const normalizedDomain = normalizePatternValue(domain);
  const normalizedPattern = normalizePatternValue(pattern);
  if (normalizedPattern === "*") {
    return true;
  }
  if (normalizedPattern.includes("/")) {
    return matchesCidrPattern(normalizedDomain, normalizedPattern);
  }
  if (normalizedPattern.startsWith("*.")) {
    const suffix = normalizedPattern.slice(2);
    return normalizedDomain === suffix || normalizedDomain.endsWith(`.${suffix}`);
  }
  return normalizedDomain === normalizedPattern;
}
function isDomainAllowedByPatterns(domain, allowedDomains) {
  return allowedDomains.some(pattern => matchesDomainPattern(domain, pattern));
}
function isUrlAllowedByPatterns(url2, allowedDomains) {
  const parsed = tryParseUrl(url2);
  if (!parsed) {
    return false;
  }
  return isDomainAllowedByPatterns(parsed.hostname, allowedDomains);
}
var BIGINT_ZERO, BIGINT_EIGHT, BIGINT_SIXTEEN, IPV4_LOW_HEXTET_MASK;
var init_domain_utils = __esm({
  "../agent-core/dist/domain-utils.js"() {
    "use strict";

    BIGINT_ZERO = BigInt(0);
    BIGINT_EIGHT = BigInt(8);
    BIGINT_SIXTEEN = BigInt(16);
    IPV4_LOW_HEXTET_MASK = BigInt(65535);
  }
});
function goalWorkedMs(goalState) {
  return Number(goalState?.activeDurationMs ?? BigInt(0));
}
function goalElapsedMsFrom(accruedMs, accrualAnchorMs, nowMs) {
  if (accrualAnchorMs === void 0) {
    return accruedMs;
  }
  return accruedMs + Math.max(0, nowMs - accrualAnchorMs);
}
function goalElapsedMs(goalState, nowMs) {
  const anchorMs = goalState?.lastAccruedAtMs;
  return goalElapsedMsFrom(goalWorkedMs(goalState), anchorMs === void 0 ? void 0 : Number(anchorMs), nowMs);
}
function goalClockOnActivation(goalState, nowMs) {
  return {
    activeDurationMs: goalState?.activeDurationMs ?? BigInt(0),
    lastAccruedAtMs: BigInt(nowMs)
  };
}
function goalClockOnDeactivation(goalState, nowMs) {
  return {
    activeDurationMs: BigInt(goalElapsedMs(goalState, nowMs)),
    lastAccruedAtMs: void 0
  };
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isNonBlockingPendingMessage(value) {
  if (!isRecord(value)) {
    return false;
  }
  if (value.role === "assistant") {
    if (typeof value.content === "string") {
      return true;
    }
    return Array.isArray(value.content) && !value.content.some(part => isRecord(part) && part.type === "tool-call");
  }
  return value.role === "tool" && Array.isArray(value.content) && value.content.every(part => isRecord(part) && part.type === "tool-result" && typeof part.toolCallId === "string" && typeof part.toolName === "string");
}
function hasBlockingPendingToolCalls(pendingMessages) {
  return pendingMessages.some(pendingMessage => {
    try {
      return !isNonBlockingPendingMessage(JSON.parse(pendingMessage));
    } catch {
      return true;
    }
  });
}
function isGoalStateShapeValid(goalState, identity) {
  return goalState !== void 0 && isGoalIdentityValid(goalState, identity) && goalState.status === GOAL_STATUS_ACTIVE && GOAL_ID_PATTERN.test(goalState.goalId);
}
function isGoalIdentityValid(goalState, identity) {
  return goalState.agentSessionId === void 0 ? goalState.conversationId === identity.conversationId : isGoalOwnerValid(goalState, identity.agentSessionId);
}
function isGoalOwnerValid(goalState, agentSessionId) {
  if (goalState.agentSessionId === void 0) {
    return true;
  }
  return goalState.agentSessionId.length > 0 && agentSessionId !== void 0 && agentSessionId.length > 0 && goalState.agentSessionId === agentSessionId;
}
function evaluateGoalContinuation(snapshot) {
  const goalState = snapshot.goalState;
  if (!snapshot.featureEnabled || !isGoalStateShapeValid(goalState, {
    conversationId: snapshot.conversationId,
    agentSessionId: snapshot.agentSessionId
  }) || hasBlockingPendingToolCalls(snapshot.pendingToolCallMessages)) {
    return void 0;
  }
  return {
    goalId: goalState.goalId
  };
}
var GOAL_STATUS_ACTIVE, GOAL_ID_PATTERN;
var init_goal_continuation = __esm({
  "../agent-core/dist/goal-continuation.js"() {
    "use strict";

    GOAL_STATUS_ACTIVE = 1;
    GOAL_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  }
});
function buildGoalPursuitGuidelines(toolNames2 = {}) {
  const {
    todoWriteToolName,
    updateGoalToolName
  } = toolNames2;
  const progressVisibility = todoWriteToolName === void 0 ? "If the next work is meaningfully multi-step, keep a concise plan tied to the real objective and update it as steps complete or the next best action changes. Skip planning overhead for trivial one-step progress, and do not treat a plan update as a substitute for doing the work." : `If ${todoWriteToolName} is available and the next work is meaningfully multi-step, use it to show a concise plan tied to the real objective. Keep the plan current as steps complete or the next best action changes. Skip planning overhead for trivial one-step progress, and do not treat a plan update as a substitute for doing the work.`;
  const updateGoalGuidance = updateGoalToolName === void 0 ? "Do not mark a goal complete merely because you are stopping work." : `If the objective is achieved, call ${updateGoalToolName} with status "complete" so usage accounting is preserved.

Do not call ${updateGoalToolName} unless the goal is complete or the user paused the goal and wants to resume. Do not mark a goal complete merely because you are stopping work.`;
  return `Continuation behavior:
- This goal persists across turns. Ending this turn does not require shrinking the objective to what fits now.
- Keep the full objective intact. If it cannot be finished now, make concrete progress toward the real requested end state, leave the goal active, and do not redefine success around a smaller or easier task.
- Temporary rough edges are acceptable while the work is moving in the right direction. Completion still requires the requested end state to be true and verified.

Work from evidence:
Use the current working tree and external state as authoritative. Previous conversation context can help locate relevant work, but inspect the current state before relying on it. Improve, replace, or remove existing work as needed to satisfy the actual objective.

Progress visibility:
${progressVisibility}

Fidelity:
- Optimize each turn for movement toward the requested end state, not for the smallest stable-looking subset or easiest passing change.
- Do not substitute a narrower, safer, smaller, merely compatible, or easier-to-test solution because it is more likely to pass current tests.
- Treat alignment as movement toward the requested end state. An edit is aligned only if it makes the requested final state more true; useful-looking behavior that preserves a different end state is misaligned.

Completion audit:
Before deciding that the goal is achieved, treat completion as unproven and verify it against the actual current state:
- Derive concrete requirements from the objective and any referenced files, plans, specifications, issues, or user instructions.
- Preserve the original scope; do not redefine success around the work that already exists.
- For every explicit requirement, numbered item, named artifact, command, test, gate, invariant, and deliverable, identify the authoritative evidence that would prove it, then inspect the relevant current-state sources: files, command output, test results, PR state, rendered artifacts, runtime behavior, or other authoritative evidence.
- For each item, determine whether the evidence proves completion, contradicts completion, shows incomplete work, is too weak or indirect to verify completion, or is missing.
- Match the verification scope to the requirement's scope; do not use a narrow check to support a broad claim.
- Treat tests, manifests, verifiers, green checks, and search results as evidence only after confirming they cover the relevant requirement.
- Treat uncertain or indirect evidence as not achieved; gather stronger evidence or continue the work.
- The audit must prove completion, not merely fail to find obvious remaining work.

Do not rely on intent, partial progress, memory of earlier work, or a plausible final answer as proof of completion. Marking the goal complete is a claim that the full objective has been finished and can withstand requirement-by-requirement scrutiny. Only mark the goal achieved when current evidence proves every requirement has been satisfied and no required work remains. If the evidence is incomplete, weak, indirect, merely consistent with completion, or leaves any requirement missing, incomplete, or unverified, keep working instead of marking the goal complete. ${updateGoalGuidance}`;
}
var init_goal_pursuit_guidelines = __esm({
  "../agent-core/dist/goal-pursuit-guidelines.js"() {
    "use strict";
  }
});
async function queryWebSearch(listener, ctx, args) {
  const resp = await listener.query(ctx, new InteractionQuery({
    query: {
      case: "webSearchRequestQuery",
      value: new WebSearchRequestQuery({
        args
      })
    }
  }));
  if (resp.result.case !== "webSearchRequestResponse" || !resp.result.value) {
    throw new Error(`Unexpected response for web search query: ${resp.result.case}`);
  }
  return resp.result.value;
}
async function queryWebFetch(listener, ctx, args, options2) {
  const queryOptions = typeof options2 === "boolean" ? {
    skipApproval: options2
  } : options2 ?? {};
  const resp = await listener.query(ctx, new InteractionQuery({
    query: {
      case: "webFetchRequestQuery",
      value: new WebFetchRequestQuery({
        args,
        skipApproval: queryOptions.skipApproval ?? false,
        smartModeApproval: queryOptions.smartModeApproval
      })
    }
  }));
  if (resp.result.case !== "webFetchRequestResponse" || !resp.result.value) {
    throw new Error(`Unexpected response for web fetch query: ${resp.result.case}`);
  }
  return resp.result.value;
}
async function queryAskQuestion(listener, ctx, args, toolCallId) {
  const resp = await listener.query(ctx, new InteractionQuery({
    query: {
      case: "askQuestionInteractionQuery",
      value: new AskQuestionInteractionQuery({
        args,
        toolCallId
      })
    }
  }));
  if (resp.result.case !== "askQuestionInteractionResponse" || !resp.result.value) {
    throw new Error(`Unexpected response for ask question query: ${resp.result.case}`);
  }
  return resp.result.value;
}
async function querySwitchMode(listener, ctx, args) {
  const resp = await listener.query(ctx, new InteractionQuery({
    query: {
      case: "switchModeRequestQuery",
      value: new SwitchModeRequestQuery({
        args
      })
    }
  }));
  if (resp.result.case !== "switchModeRequestResponse" || !resp.result.value) {
    throw new Error(`Unexpected response for switch mode query: ${resp.result.case}`);
  }
  return resp.result.value;
}
async function queryCreatePlan(listener, ctx, args, toolCallId) {
  const resp = await listener.query(ctx, new InteractionQuery({
    query: {
      case: "createPlanRequestQuery",
      value: new CreatePlanRequestQuery({
        args,
        toolCallId
      })
    }
  }));
  if (resp.result.case !== "createPlanRequestResponse" || !resp.result.value) {
    throw new Error(`Unexpected response for create plan query: ${resp.result.case}`);
  }
  return resp.result.value;
}
async function querySetupVmEnvironment(listener, ctx, args) {
  const resp = await listener.query(ctx, new InteractionQuery({
    query: {
      case: "setupVmEnvironmentArgs",
      value: args
    }
  }));
  if (resp.result.case !== "setupVmEnvironmentResult" || !resp.result.value) {
    throw new Error(`Unexpected response for setup VM environment query: ${resp.result.case}`);
  }
  return resp.result.value;
}
async function queryReplaceEnv(listener, ctx, args) {
  const resp = await listener.query(ctx, new InteractionQuery({
    query: {
      case: "replaceEnvArgs",
      value: args
    }
  }));
  if (resp.result.case !== "replaceEnvResult" || !resp.result.value) {
    throw new Error(`Unexpected response for replace env query: ${resp.result.case}`);
  }
  return resp.result.value;
}
async function queryMcpAuth(listener, ctx, args) {
  const resp = await listener.query(ctx, new InteractionQuery({
    query: {
      case: "mcpAuthRequestQuery",
      value: new McpAuthRequestQuery({
        args
      })
    }
  }));
  if (resp.result.case !== "mcpAuthRequestResponse" || !resp.result.value) {
    throw new Error(`Unexpected response for MCP auth query: ${resp.result.case}`);
  }
  return resp.result.value;
}
async function queryConnectScm(listener, ctx, args) {
  const resp = await listener.query(ctx, new InteractionQuery({
    query: {
      case: "connectScmRequestQuery",
      value: new ConnectScmRequestQuery({
        args
      })
    }
  }));
  if (resp.result.case !== "connectScmRequestResponse" || !resp.result.value) {
    throw new Error(`Unexpected response for connect SCM query: ${resp.result.case}`);
  }
  return resp.result.value;
}
var DeferredInteractionResponseError, Responses;