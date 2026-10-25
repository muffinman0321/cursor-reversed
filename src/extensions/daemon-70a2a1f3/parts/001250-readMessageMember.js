function readMessageMember(message, localName) {
  let current = message;
  while (current !== null) {
    const descriptor = Object.getOwnPropertyDescriptor(current, localName);
    if (descriptor !== void 0) {
      return descriptor.get !== void 0 ? descriptor.get.call(message) : descriptor.value;
    }
    current = Object.getPrototypeOf(current);
  }
  return void 0;
}
function detachUnknownFieldBytesDeep(message) {
  detachUnknownFieldBytesAt(message);
  for (const member of message.getType().fields.byMember()) {
    const value = readMessageMember(message, member.localName);
    if (member.kind === "oneof") {
      if (value !== null && typeof value === "object" && "value" in value) {
        visitNestedMessageValue(value.value);
      }
      continue;
    }
    if (member.repeated && Array.isArray(value)) {
      for (const item of value) {
        visitNestedMessageValue(item);
      }
      continue;
    }
    if (member.kind === "map" && value !== null && typeof value === "object") {
      for (const item of Object.values(value)) {
        visitNestedMessageValue(item);
      }
      continue;
    }
    visitNestedMessageValue(value);
  }
}
function detachUnknownFieldBytesAt(message) {
  const bin = message.getType().runtime.bin;
  const unknownFields = bin.listUnknownFields(message);
  if (unknownFields.length === 0) {
    return;
  }
  const detached = unknownFields.map(uf => ({
    no: uf.no,
    wireType: uf.wireType,
    data: uf.data.slice()
  }));
  bin.discardUnknownFields(message);
  for (const uf of detached) {
    bin.onUnknownField(message, uf.no, uf.wireType, uf.data);
  }
}
function visitNestedMessageValue(value) {
  if (isProtoMessage(value)) {
    detachUnknownFieldBytesDeep(value);
  }
}
function isProtoMessage(value) {
  return typeof value === "object" && value !== null && typeof value.clone === "function" && typeof value.getType === "function";
}
function cloneSessionParent(parent) {
  return {
    ...parent
  };
}
function cloneAgentHostSession(session) {
  return {
    ...session,
    ...(session.parent === void 0 ? {} : {
      parent: cloneSessionParent(session.parent)
    }),
    ...(session.updatedAt === void 0 ? {} : {
      updatedAt: session.updatedAt.clone()
    }),
    ...(session.workspace === void 0 ? {} : {
      workspace: cloneAgentHostWorkspace(session.workspace)
    }),
    queuedTurnIds: [...session.queuedTurnIds]
  };
}
function cloneAgentHostWorkspace(workspace) {
  return {
    ...workspace,
    workspacePaths: [...workspace.workspacePaths]
  };
}
function cloneSessionValue(value) {
  return {
    session: cloneAgentHostSession(value.session)
  };
}
function cloneWatchSessionsEvent(event) {
  switch (event.event.case) {
    case "snapshot":
      return {
        event: {
          case: "snapshot",
          value: {
            sessions: event.event.value.sessions.map(cloneAgentHostSession)
          }
        }
      };
    case "added":
      return {
        event: {
          case: "added",
          value: cloneSessionValue(event.event.value)
        }
      };
    case "updated":
      return {
        event: {
          case: "updated",
          value: cloneSessionValue(event.event.value)
        }
      };
    case "deleted":
      return {
        event: {
          case: "deleted",
          value: {
            sessionId: event.event.value.sessionId
          }
        }
      };
    default:
      {
        const _exhaustive = event.event;
        return _exhaustive;
      }
  }
}
function cloneAgentHostBackgroundWork(work) {
  return {
    ...work,
    metadata: work.metadata === void 0 ? void 0 : {
      ...work.metadata
    }
  };
}
var init_proto_clone = __esm({
  "../agent-host/dist/session-core/proto-clone.js"() {
    "use strict";
  }
});
function asksTheSameThing(a, b2) {
  if (a.case !== "interactionQuery" || b2.case !== "interactionQuery") {
    return false;
  }
  return InteractionQuery.equals(new InteractionQuery({
    query: a.value.query
  }), new InteractionQuery({
    query: b2.value.query
  }));
}
function expectedInteractionResponseCase(query) {
  const queryCase = query.query.case;
  if (queryCase === void 0) {
    return void 0;
  }
  const queryField = InteractionQuery.fields.list().find(field2 => field2.localName === queryCase);
  if (queryField === void 0) {
    return void 0;
  }
  return InteractionResponse.fields.find(queryField.no)?.localName;
}
function hasInteractionVerdict(response) {
  const answer = response.result;
  switch (answer.case) {
    case "askQuestionInteractionResponse":
    case "createPlanRequestResponse":
      return answer.value.result?.result.case !== void 0;
    case "webSearchRequestResponse":
    case "webFetchRequestResponse":
    case "switchModeRequestResponse":
    case "setupVmEnvironmentResult":
    case "prManagementResult":
    case "mcpAuthRequestResponse":
    case "generateImageRequestResponse":
    case "replaceEnvResult":
    case "connectScmRequestResponse":
      return answer.value.result.case !== void 0;
    case void 0:
      return false;
    default:
      {
        const _exhaustive = answer;
        return _exhaustive;
      }
  }
}
function approvedMcpAuthServerIdentifier(query, response) {
  if (query.query.case !== "mcpAuthRequestQuery" || response.result.case !== "mcpAuthRequestResponse" || response.result.value.result.case !== "approved") {
    return void 0;
  }
  const serverIdentifier = query.query.value.args?.serverIdentifier.trim() ?? "";
  return serverIdentifier.length > 0 ? serverIdentifier : void 0;
}
function refuseAnswer(question, answer) {
  switch (question.case) {
    case "interactionQuery":
      {
        if (answer.case !== "responded") {
          return `A ${answer.case} answer does not answer an agent query`;
        }
        return refuseQueryResponse(question.value, answer.value);
      }
    case "execApproval":
      {
        if (answer.case !== "execApproval") {
          return `A ${answer.case} answer does not answer an exec approval`;
        }
        const offered = new Set(question.value.offeredAllowlistEntries);
        const notOffered = answer.value.allowlistEntries.filter(entry => !offered.has(entry));
        if (notOffered.length > 0) {
          return `Always allow names entries the approval did not offer: ${notOffered.join(", ")}`;
        }
        return void 0;
      }
    case "mcpElicitation":
      {
        if (answer.case !== "mcpElicitation") {
          return `A ${answer.case} answer does not answer an MCP form`;
        }
        if (answer.value.action === McpElicitationResponse_Action.UNSPECIFIED) {
          return "MCP form answer carries no action";
        }
        return void 0;
      }
    default:
      {
        const _exhaustive = question;
        return _exhaustive;
      }
  }
}
function refuseQueryResponse(query, response) {
  if (response.id !== query.id) {
    return `Interaction response ID ${response.id} does not match query ID ${query.id}`;
  }
  const expectedCase = expectedInteractionResponseCase(query);
  if (response.result.case !== expectedCase) {
    return `Interaction response ${response.result.case ?? "<empty>"} does not answer a ${query.query.case ?? "<unknown>"} query (expected ${expectedCase ?? "<empty>"})`;
  }
  if (!hasInteractionVerdict(response)) {
    return `Interaction response ${response.result.case ?? "<empty>"} carries no answer`;
  }
  return void 0;
}
function failClosedAnswer(question, reason) {
  if (question.case !== "interactionQuery") {
    return rejectHostQuestion(question, reason);
  }
  const response = createFailClosedInteractionResponse(question.value, reason);
  return response === void 0 ? void 0 : {
    case: "responded",
    value: response
  };
}
function rejectHostQuestion(question, reason) {
  switch (question.case) {
    case "execApproval":
      return {
        case: "execApproval",
        value: new AgentHostApprovalResult({
          approved: false,
          reason
        })
      };
    case "mcpElicitation":
      return {
        case: "mcpElicitation",
        value: new McpElicitationResponse({
          action: McpElicitationResponse_Action.CANCEL
        })
      };
    default:
      {
        const _exhaustive = question;
        return _exhaustive;
      }
  }
}
function questionKind(question) {
  return question.case === "interactionQuery" ? question.value.query.case : question.case;
}
function toInteractionError(reason) {
  if (reason instanceof Error) {
    return reason;
  }
  return new Error(typeof reason === "string" && reason.length > 0 ? reason : "Agent host interaction was cancelled");
}
var logger116, INTERACTION_KEY_REUSE_METRIC, AgentHostInvalidInteractionResponseError, AgentHostInteractionRegistry;
var init_interaction_registry = __esm({
  "../agent-host/dist/session-core/interaction-registry.js"() {
    "use strict";

    init_dist7();
    init_dist();
    init_agent_host_pb();
    init_agent_pb();
    init_async_event_fanout();
    init_bubbled_subagent_request_id();
    init_proto_clone();
    logger116 = createLogger("agent-host:interactions");
    INTERACTION_KEY_REUSE_METRIC = "agent_host.interaction.key_reuse";
    AgentHostInvalidInteractionResponseError = class extends Error {
      constructor(message) {
        super(message);
        this.code = "INTERACTION_RESPONSE_INVALID";
        this.name = "AgentHostInvalidInteractionResponseError";
      }
    };
    AgentHostInteractionRegistry = class {
      constructor(events, callbacks) {
        this.events = events;
        this.callbacks = callbacks;
        this.pending = new Map();
        this.resolved = new Map();
        this.watchers = new AsyncEventFanout();
        this.closed = false;
        events.setPendingInteractionsSource(() => this.pendingAwaitingInputs());
      }
      async query(ctx, turnId, query, options2) {
        const answer = await this.hold(ctx, turnId, {
          case: "interactionQuery",
          value: query
        }, {
          interactionId: options2?.interactionId ?? `${turnId}:${query.id}`,
          requestId: options2?.requestId ?? String(query.id)
        });
        if (answer.case !== "responded") {
          throw new Error(`Agent query ${query.id} settled with a ${answer.case} answer`);
        }
        return answer.value;
      }
      async askHostQuestion(ctx, turnId, question, key) {
        if (this.pending.has(key.interactionId) || this.resolved.has(key.interactionId)) {
          throw new Error(`Host question key ${key.interactionId} is already in use`);
        }
        const answer = await this.hold(ctx, turnId, question, key);
        if (answer.case === "responded") {
          throw new Error(`Host question ${key.interactionId} settled with an agent response`);
        }
        return answer;
      }
      respond(interactionId, response) {
        return this.accept(interactionId, {
          case: "responded",
          value: response
        });
      }
      respondToHostQuestion(interactionId, answer) {
        return this.accept(interactionId, answer);
      }
      async hold(ctx, turnId, question, key) {
        if (this.closed) {
          throw new Error("Agent host interaction registry is closed");
        }
        const baseInteractionId = key.interactionId;
        const interactionId = this.keyFor(baseInteractionId, question);
        const {
          requestId
        } = key;
        const keys = {
          baseInteractionId,
          interactionId
        };
        const resolved = this.resolved.get(interactionId);
        if (resolved !== void 0) {
          this.reportKeyReuse(ctx, question, "replayed", keys);
          if (resolved.case === "responded") {
            return cloneOneofArm(resolved.answer);
          }
          throw resolved.error;
        }
        const existing = this.pending.get(interactionId);
        if (existing !== void 0) {
          this.reportKeyReuse(ctx, question, "joined", keys);
          return existing.promise;
        }
        if (interactionId !== baseInteractionId) {
          this.reportKeyReuse(ctx, question, "reassigned", keys);
        }
        const deferred = Promise.withResolvers();
        const eventId = this.events.appendTurnAwaitingInput(turnId, requestId, interactionId, question);
        this.pending.set(interactionId, {
          eventId,
          turnId,
          requestId,
          question: cloneOneofArm(question),
          promise: deferred.promise,
          resolve: deferred.resolve,
          reject: deferred.reject
        });
        this.callbacks?.onAwaitingInputStarted?.();
        this.emitState();
        const onAbort = () => {
          this.rejectInteraction(interactionId, "cancelled", toInteractionError(ctx.signal.reason));
        };
        if (ctx.signal.aborted) {
          onAbort();
        } else {
          ctx.signal.addEventListener("abort", onAbort, {
            once: true
          });
        }
        try {
          return await deferred.promise;
        } finally {
          ctx.signal.removeEventListener("abort", onAbort);
          this.callbacks?.onAwaitingInputEnded?.();
        }
      }
      accept(interactionId, answer) {
        const pending = this.pending.get(interactionId);
        if (pending === void 0) {
          return this.resolved.has(interactionId) ? AgentHostInteractionResponseStatus.ALREADY_RESOLVED : AgentHostInteractionResponseStatus.NOT_FOUND;
        }
        const refusal = refuseAnswer(pending.question, answer);
        if (refusal !== void 0) {
          throw new AgentHostInvalidInteractionResponseError(refusal);
        }
        const acceptedAnswer = cloneOneofArm(answer);
        this.pending.delete(interactionId);
        this.resolved.set(interactionId, {
          question: pending.question,
          case: "responded",
          answer: acceptedAnswer
        });
        this.events.appendInteractionResolved(pending.turnId, interactionId, acceptedAnswer);
        this.emitState();
        pending.resolve(acceptedAnswer);
        if (pending.question.case === "interactionQuery" && acceptedAnswer.case === "responded") {
          this.callbacks?.onInteractionResponded?.(pending.question.value, acceptedAnswer.value);
        }
        return AgentHostInteractionResponseStatus.ACCEPTED;
      }
      cancelTurn(turnId, reason, options2) {
        const reasonError = toInteractionError(reason);
        const bubbledReason = options2?.bubbledReason;
        for (const [interactionId, pending] of [...this.pending]) {
          if (pending.turnId !== turnId) {
            continue;
          }
          if (bubbledReason !== void 0 && isBubbledSubagentRequestId(pending.requestId)) {
            this.rejectInteraction(interactionId, "cancelled", bubbledReason);
            continue;
          }
          this.rejectInteraction(interactionId, "cancelled", reasonError);
        }
      }
      settleRejectByRequestId(args) {
        const rejectReason = typeof args.reason === "string" && args.reason.length > 0 ? args.reason : "Subagent force-backgrounded; cancelling pending bubbled interaction";
        for (const [interactionId, pending] of [...this.pending]) {
          if (pending.requestId !== args.requestId) {
            continue;
          }
          this.settleRejectInteraction(interactionId, rejectReason);
        }
      }
      watch(ctx) {
        return this.watchers.drain(ctx, () => {
          const queue = {
            events: new AsyncEventBuffer(),
            notify: void 0
          };
          this.watchers.add(queue);
          return {
            queue,
            initial: () => {
              if (this.closed) {
                return [];
              }
              return [{
                event: {
                  case: "snapshot",
                  value: {
                    interactions: this.snapshot()
                  }
                }
              }];
            }
          };
        });
      }
      close(reason = "Agent host interaction registry closed") {
        if (this.closed) {
          return [];
        }
        this.closed = true;
        const turnIds = new Set();
        for (const [interactionId, pending] of this.pending) {
          turnIds.add(pending.turnId);
          this.rejectInteraction(interactionId, "cancelled", toInteractionError(reason));
        }
        this.watchers.close();
        return [...turnIds];
      }
      keyFor(base, question) {
        for (let n = 0;; n++) {
          const key = n === 0 ? base : `${base}#${n}`;
          const holder = this.pending.get(key)?.question ?? this.resolved.get(key)?.question;
          if (holder === void 0 || asksTheSameThing(holder, question)) {
            return key;
          }
        }
      }
      reportKeyReuse(ctx, question, outcome, keys) {
        const queryCase = questionKind(question) ?? "unknown";
        const fields = {
          ...keys,
          queryCase,
          outcome
        };
        if (outcome === "reassigned") {
          logger116.warn(ctx, "Interaction key held by a different question; asking under a new key", fields);
        } else {
          logger116.info(ctx, "Interaction key reused by the same question", fields);
        }
        try {
          this.callbacks?.onInteractionKeyReuse?.({
            outcome,
            queryCase
          });
        } catch (error3) {
          logger116.warn(ctx, "Interaction key reuse report failed", {
            error: String(error3)
          });
        }
      }
      collectPendingEntries() {
        return [...this.pending].map(([interactionId, pending]) => ({
          interactionId,
          turnId: pending.turnId,
          question: pending.question
        }));
      }
      cloneSnapshotEntries(entries) {
        return entries.map(entry => ({
          interactionId: entry.interactionId,
          turnId: entry.turnId,
          question: cloneOneofArm(entry.question)
        }));
      }
      snapshot() {
        return this.cloneSnapshotEntries(this.collectPendingEntries());
      }
      pendingAwaitingInputs() {
        return [...this.pending].map(([interactionId, pending]) => ({
          eventId: pending.eventId,
          turnId: pending.turnId,
          requestId: pending.requestId,
          interactionId,
          question: cloneOneofArm(pending.question)
        }));
      }
      emitState() {
        if (this.closed || this.watchers.size === 0) {
          return;
        }
        const base = this.collectPendingEntries();
        this.watchers.forEach(queue => {
          queue.events.push({
            event: {
              case: "state",
              value: {
                interactions: this.cloneSnapshotEntries(base)
              }
            }
          });
          this.watchers.wake(queue);
        });
      }
      settleRejectInteraction(interactionId, rejectReason) {
        const pending = this.pending.get(interactionId);
        if (pending === void 0) {
          return;
        }
        const answer = failClosedAnswer(pending.question, rejectReason);
        if (answer !== void 0) {
          this.accept(interactionId, answer);
          return;
        }
        this.rejectInteraction(interactionId, "cancelled", new Error(rejectReason));
      }
      rejectInteraction(interactionId, resolutionCase, error3) {
        const pending = this.pending.get(interactionId);
        if (pending === void 0) {
          return;
        }
        this.pending.delete(interactionId);
        this.resolved.set(interactionId, {
          question: pending.question,
          case: resolutionCase,
          error: error3
        });
        if (resolutionCase === "cancelled") {
          this.events.appendInteractionResolved(pending.turnId, interactionId, {
            case: "cancelled",
            value: {
              reason: error3.message
            }
          });
        } else {
          this.events.appendInteractionResolved(pending.turnId, interactionId, {
            case: "failed",
            value: {
              error: error3.message
            }
          });
        }
        this.emitState();
        pending.reject(error3);
      }
    };
  }
});
function toHookSource(source) {
  switch (source) {
    case "user":
      return AgentHostApprovalHookSource.USER;
    case "project":
      return AgentHostApprovalHookSource.PROJECT;
    case "enterprise":
      return AgentHostApprovalHookSource.ENTERPRISE;
    case "team":
      return AgentHostApprovalHookSource.TEAM;
    default:
      return void 0;
  }
}
function toBlockReason(reason) {
  if (reason === "outOfWorkspace") {
    return AgentHostApprovalBlockReason.OUT_OF_WORKSPACE;
  }
  if (reason === "protectedConfig") {
    return AgentHostApprovalBlockReason.PROTECTED_CONFIG;
  }
  if (reason === "workspaceWrite") {
    return AgentHostApprovalBlockReason.WORKSPACE_WRITE;
  }
  return void 0;
}
function toWriteDetails(operation) {
  const blockReason = toBlockReason(operation.details.blockReason);
  return new AgentHostApprovalWriteDetails({
    path: operation.details.path,
    reason: operation.details.reason,
    isNewFile: operation.details.isNewFile,
    diffString: operation.details.diffString,
    ...(operation.details.before === void 0 ? {} : {
      before: operation.details.before
    }),
    ...(operation.details.after === void 0 ? {} : {
      after: operation.details.after
    }),
    ...(blockReason === void 0 ? {} : {
      blockReason
    })
  });
}
function toShellDetails(operation) {
  const hookSource = toHookSource(operation.details.hookSource);
  return new AgentHostApprovalShellDetails({
    command: operation.details.command,
    workingDirectory: operation.details.workingDirectory,
    timeout: operation.details.timeout,
    ...(operation.details.reason === void 0 ? {} : {
      reason: operation.details.reason
    }),
    ...(operation.details.isSandboxAvailable === void 0 ? {} : {
      isSandboxAvailable: operation.details.isSandboxAvailable
    }),
    ...(operation.details.isSandboxEnabled === void 0 ? {} : {
      isSandboxEnabled: operation.details.isSandboxEnabled
    }),
    ...(operation.details.canAllowlist === void 0 ? {} : {
      canAllowlist: operation.details.canAllowlist
    }),
    notAllowedCommands: operation.details.notAllowedCommands ?? [],
    suggestedAllowlistEntries: operation.details.suggestedAllowlistEntries ?? [],
    ...(operation.details.smartModeApprovalReason === void 0 ? {} : {
      smartModeApprovalReason: operation.details.smartModeApprovalReason
    }),
    ...(operation.details.smartModeApprovalRequestId === void 0 ? {} : {
      smartModeApprovalRequestId: operation.details.smartModeApprovalRequestId
    }),
    ...(hookSource === void 0 ? {} : {
      hookSource
    })
  });
}
function toMcpDetails(operation) {
  const hookSource = toHookSource(operation.details.hookSource);
  return new AgentHostApprovalMcpDetails({
    name: operation.details.name,
    toolName: operation.details.toolName,
    providerIdentifier: operation.details.providerIdentifier,
    args: operation.details.args,
    ...(operation.details.source === void 0 ? {} : {
      source: operation.details.source
    }),
    ...(operation.details.reason === void 0 ? {} : {
      reason: operation.details.reason
    }),
    ...(operation.details.canAllowlist === void 0 ? {} : {
      canAllowlist: operation.details.canAllowlist
    }),
    ...(operation.details.smartModeApprovalReason === void 0 ? {} : {
      smartModeApprovalReason: operation.details.smartModeApprovalReason
    }),
    ...(operation.details.smartModeApprovalRequestId === void 0 ? {} : {
      smartModeApprovalRequestId: operation.details.smartModeApprovalRequestId
    }),
    ...(hookSource === void 0 ? {} : {
      hookSource
    })
  });
}
function toOperationMessage(operation) {
  switch (operation.type) {
    case OperationType.Write:
      return new AgentHostApprovalOperation({
        type: AgentHostApprovalOperationType.WRITE,
        details: {
          case: "write",
          value: toWriteDetails(operation)
        }
      });
    case OperationType.Shell:
      return new AgentHostApprovalOperation({
        type: AgentHostApprovalOperationType.SHELL,
        details: {
          case: "shell",
          value: toShellDetails(operation)
        }
      });
    case OperationType.Delete:
      return new AgentHostApprovalOperation({
        type: AgentHostApprovalOperationType.DELETE,
        details: {
          case: "delete",
          value: new AgentHostApprovalDeleteDetails({
            path: operation.details.path
          })
        }
      });
    case OperationType.Mcp:
      return new AgentHostApprovalOperation({
        type: AgentHostApprovalOperationType.MCP,
        details: {
          case: "mcp",
          value: toMcpDetails(operation)
        }
      });
    default:
      {
        const exhaustive = operation;
        return exhaustive;
      }
  }
}
function toApprovalRequest(operation) {
  return new AgentHostApprovalRequest({
    toolCallId: operation.toolCallId ?? "",
    operation: toOperationMessage(operation)
  });
}
function toReadApprovalRequest(operation) {
  return new AgentHostApprovalRequest({
    toolCallId: operation.toolCallId ?? "",
    operation: new AgentHostApprovalOperation({
      type: AgentHostApprovalOperationType.READ,
      details: {
        case: "read",
        value: new AgentHostApprovalReadDetails({
          path: operation.details.path,
          ...(operation.details.reason === void 0 ? {} : {
            reason: operation.details.reason
          })
        })
      }
    })
  });
}
var init_approval_request_map = __esm({
  "../agent-host/dist/factory/approval-request-map.js"() {
    "use strict";

    init_dist30();
    init_agent_host_pb();
  }
});
function createInteractionApprovalHandler(askHostQuestion) {
  return async operation => {
    const request3 = operation.type === OperationType.Read ? toReadApprovalRequest(operation) : toApprovalRequest(operation);
    request3.offeredAllowlistEntries = offeredAllowlistEntries(request3.operation);
    const question = {
      case: "execApproval",
      value: request3
    };
    const answer = await askHostQuestion(createContext(), question).catch(error3 => rejectHostQuestion(question, `The approval ended without an answer: ${errorMessage(error3)}`));
    if (answer.case !== "execApproval") {
      return {
        approved: false,
        reason: "The approval was answered with a different kind of answer"
      };
    }
    if (answer.value.approved) {
      return {
        approved: true
      };
    }
    return answer.value.reason === void 0 ? {
      approved: false
    } : {
      approved: false,
      reason: answer.value.reason
    };
  };
}
function createInteractionElicitationHandler(askHostQuestion) {
  return async (serverName, toolName, toolCallId, request3, signal) => {
    const question = {
      case: "mcpElicitation",
      value: new AgentHostMcpElicitationRequest({
        serverName,
        toolName,
        ...(toolCallId === void 0 ? {} : {
          toolCallId
        }),
        elicitation: new McpElicitationRequest({
          message: request3.message,
          requestedSchemaJson: JSON.stringify(request3.requestedSchema)
        })
      })
    };
    const answer = await askHostQuestion(signal === void 0 ? createContext() : contextAbortedBy(signal), question).catch(error3 => rejectHostQuestion(question, `The form ended without an answer: ${errorMessage(error3)}`));
    if (answer.case !== "mcpElicitation") {
      return {
        action: "cancel"
      };
    }
    switch (answer.value.action) {
      case McpElicitationResponse_Action.ACCEPT:
        {
          const content = answer.value.content?.toJson();
          return typeof content === "object" && content !== null && !Array.isArray(content) ? {
            action: "accept",
            content
          } : {
            action: "accept"
          };
        }
      case McpElicitationResponse_Action.DECLINE:
        return {
          action: "decline"
        };
      default:
        return {
          action: "cancel"
        };
    }
  };
}
function contextAbortedBy(signal) {
  const [ctx, cancel] = createContext().withCancel();
  if (signal.aborted) {
    cancel(signal.reason);
  } else {
    signal.addEventListener("abort", () => cancel(signal.reason), {
      once: true
    });
  }
  return ctx;
}
function offeredAllowlistEntries(operation) {
  const details = operation?.details;
  switch (details?.case) {
    case "shell":
      return details.value.canAllowlist === true ? details.value.notAllowedCommands.filter(command => !isTerminalShellInterpreterAllowlistCandidate(command)) : [];
    case "mcp":
      {
        if (details.value.canAllowlist !== true) {
          return [];
        }
        const server = details.value.providerIdentifier.trim().toLowerCase();
        const tool = details.value.toolName.trim().toLowerCase();
        const usable = name17 => name17.length > 0 && name17.length <= 256 && !/[:*]/.test(name17);
        return usable(server) && usable(tool) ? [`${server}:${tool}`] : [];
      }
    default:
      return [];
  }
}
var init_approval_interactions = __esm({
  "../agent-host/dist/factory/approval-interactions.js"() {
    "use strict";

    init_dist();
    init_dist30();
    init_agent_host_pb();
    init_dist3();
    init_error_message();
    init_interaction_registry();
    init_approval_request_map();
  }
});
var HARNESS_INTERFACE_REVISION, HARNESS_CAPABILITIES, HARNESS_REQUIRED_CAPABILITIES, HARNESS_FAILURE_METADATA, HARNESS_LOOP_FAILURE, HARNESS_LOG_LEVELS;
var init_api_constants = __esm({
  "../agent-host/dist/harness/api-constants.js"() {
    "use strict";

    HARNESS_INTERFACE_REVISION = 2;
    HARNESS_CAPABILITIES = {
      managedLocalRun: "managed-local-run",
      seamRunOptions: "seam-run-options"
    };
    HARNESS_REQUIRED_CAPABILITIES = [HARNESS_CAPABILITIES.managedLocalRun];
    HARNESS_FAILURE_METADATA = "x-agent-harness-failure";
    HARNESS_LOOP_FAILURE = "loop";
    HARNESS_LOG_LEVELS = ["debug", "info", "warn", "error"];
  }
});
var host_natives_default;
var init_host_natives = __esm({
  "../agent-host/dist/harness/host-natives.json"() {
    host_natives_default = {
      $schema: "./host-natives.schema.json",
      $comment: "Host-provided natives of the agent harness. A packed generation bundles every JavaScript dependency (its own @anysphere/proto, agent-core, chat-inference, prompt-jsx, connect, protobuf ...); only `node:` builtins and the native addons listed here are `require`d from the host, by the entry and by the worker threads it starts. These are exactly the N-API addons the harness dlopens: tree-sitter and tree-sitter-bash for shell command parsing, tree-chunk-napi for semantic-search chunking, and @napi-rs/canvas, which pdfjs loads in the PDF worker for the DOMMatrix it evaluates at module scope. The list is what a generation may require from its host, not what every host ships: a built host (the extension, Remote SSH, the dev extension host) serves only what cursor-agent-exec's shared native payload carries (`sharedNativeRuntime.packageNames` in its webpack config), and a native the host lacks fails when required, as it does in the host's own loop. The whichlang language-detection addon is reachable only through the @anysphere/agent all-modules barrel, which the harness entry does not import, and better-sqlite3 is host-only (agent store); neither is served. (Its package name is spelled out nowhere in this file on purpose: the agent-host-daemon bundle embeds this registry and its build refuses any mention of that addon.) A generation whose manifest names a native outside this list is refused by the loader before its entry is evaluated.",
      natives: ["@anysphere/tree-chunk-napi", "@napi-rs/canvas", "tree-sitter", "tree-sitter-bash"]
    };
  }
});
function moduleNotFound(message) {
  return Object.assign(new Error(message), {
    code: "MODULE_NOT_FOUND"
  });
}
function packageNameOf(specifier) {
  const parts = specifier.split("/");
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}
function isPlainSegment(segment) {
  return segment !== "" && segment !== "." && segment !== ".." && !/[\\\u0000-\u001f\u007f]/.test(segment);
}
function isHostProvidedNative(specifier, natives = HOST_PROVIDED_NATIVES) {
  const name17 = packageNameOf(specifier);
  if (!natives.includes(name17)) {
    return false;
  }
  const subpath = specifier.slice(name17.length);
  return subpath === "" || subpath.startsWith("/") && subpath.slice(1).split("/").every(isPlainSegment);
}
function workerNativesKey(generationDir) {
  return `agent-harness:host-natives:${fs19.realpathSync(generationDir)}`;
}
function hostNativeFilename(paths, specifier) {
  const name17 = packageNameOf(specifier);
  const file = Object.hasOwn(paths, name17) ? paths[name17] : void 0;
  if (file === void 0) {
    throw moduleNotFound(`agent harness: this host does not serve native "${name17}"`);
  }
  return specifier === name17 ? file : (0, import_node_module.createRequire)(file).resolve(specifier);
}
function unsupportedNatives(declared, {
  provided = HOST_PROVIDED_NATIVES
} = {}) {
  return declared.filter(name17 => !isHostProvidedNative(name17, provided));
}
var fs19, import_node_module, HOST_PROVIDED_NATIVES;
var init_host_natives2 = __esm({
  "../agent-host/dist/harness/host-natives.js"() {
    "use strict";

    fs19 = __toESM(require("node:fs"), 1);
    import_node_module = require("node:module");
    init_host_natives();
    HOST_PROVIDED_NATIVES = host_natives_default.natives;
  }
});
function isWindowsReservedName(name17) {
  return WINDOWS_RESERVED_DEVICE.test(name17) || WINDOWS_FORBIDDEN_CHARS.test(name17) || name17.endsWith(".") || name17.endsWith(" ");
}
function isPlainFileName(name17) {
  return name17.length > 0 && name17.length <= MANIFEST_LIMITS.name && !CONTROL_CHAR.test(name17) && !name17.includes("/") && !name17.includes("\\") && name17 !== "." && name17 !== ".." && name17 !== "__proto__" && name17 !== MANIFEST_FILE && !isWindowsReservedName(name17);
}
function isNativeBinaryName(name17) {
  return NATIVE_BINARY_NAME.test(name17);
}
function jsonDepth(value, limit) {
  let depth = 0;
  let frontier = [value];
  while (frontier.length > 0 && depth < limit + 1) {
    depth += 1;
    const next = [];
    for (const item of frontier) {
      if (Array.isArray(item)) {
        for (const child of item) {
          next.push(child);
        }
      } else if (typeof item === "object" && item !== null) {
        for (const child of Object.values(item)) {
          next.push(child);
        }
      }
    }
    frontier = next;
  }
  return depth;
}
function sha256Hex3(bytes) {
  return crypto6.createHash("sha256").update(bytes).digest("hex");
}
function generationHashOf(files) {
  const hash = crypto6.createHash("sha256");
  for (const name17 of Object.keys(files).sort()) {
    hash.update(`${name17}
${files[name17].sha256}
`);
  }
  return hash.digest("hex");
}
function parseClientVersion(value) {
  const match2 = CLIENT_VERSION.exec(value);
  if (match2 === null) {
    return void 0;
  }
  const [, major2, minor, patch, pre, prePatch] = match2;
  return {
    major: Number(major2),
    minor: Number(minor),
    patch: Number(patch),
    pre: pre === void 0 ? void 0 : [Number(pre), Number(prePatch ?? 0)]
  };
}
function compareClientVersions(a, b2) {
  const release = a.major - b2.major || a.minor - b2.minor || a.patch - b2.patch;
  if (release !== 0) {
    return release;
  }
  if (a.pre === void 0 || b2.pre === void 0) {
    return (a.pre === void 0 ? 1 : 0) - (b2.pre === void 0 ? 1 : 0);
  }
  return a.pre[0] - b2.pre[0] || a.pre[1] - b2.pre[1];
}
function parseClientRange(range2) {
  return parseClientVersion(range2.startsWith(">=") ? range2.slice(2) : range2);
}
function describeIssues(issues) {
  return issues.map(issue2 => issue2.path.length === 0 ? issue2.message : `${issue2.path.join(".")}: ${issue2.message}`).join("; ");
}
function parseManifest2(parsed, where) {
  const result = manifestSchema.safeParse(parsed);
  if (!result.success) {
    throw new ManifestError(`${where}: ${describeIssues(result.error.issues)}`, "schema");
  }
  return result.data;
}