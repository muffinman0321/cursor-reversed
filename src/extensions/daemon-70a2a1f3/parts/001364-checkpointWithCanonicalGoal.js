function checkpointWithCanonicalGoal({
  checkpoint,
  storedGoal,
  goalRevision,
  turnGoalRevision
}) {
  const checkpointGoal = checkpoint.goalState;
  if (isSameGoalState(storedGoal, checkpointGoal)) {
    return checkpoint;
  }
  if (goalRevision.isCurrent(turnGoalRevision) || !turnGoalRevision.finished && checkpointGoal?.status === GoalStatus.COMPLETE) {
    goalRevision.acceptTurnChange(turnGoalRevision);
    return checkpoint;
  }
  const checkpointWithStoredGoal = cloneConversationState(checkpoint);
  checkpointWithStoredGoal.goalState = storedGoal;
  return checkpointWithStoredGoal;
}
function pauseGoalAndStopClock(activeGoal) {
  return new GoalState({
    ...activeGoal,
    status: GoalStatus.PAUSED,
    ...goalClockOnDeactivation(activeGoal, Date.now())
  });
}
function resumeGoalAndStartClock(pausedGoal) {
  return new GoalState({
    ...pausedGoal,
    status: GoalStatus.ACTIVE,
    idleContinuationsWithoutToolCalls: 0,
    ...goalClockOnActivation(pausedGoal, Date.now())
  });
}
function writeGoalState(session, newGoal) {
  const checkpointWithNewGoal = cloneConversationState(session.store.getConversationState());
  checkpointWithNewGoal.goalState = newGoal;
  return session.store.handleCheckpoint(createContext(), checkpointWithNewGoal).then(() => {
    session.events.appendConversationState(checkpointWithNewGoal);
    return true;
  }).catch(error3 => {
    logger124.warn(createContext(), "Agent host goal state was not saved", {
      sessionId: session.sessionId,
      error: error3
    });
    return false;
  });
}
var logger124;
var init_goal_continuation2 = __esm({
  "../agent-host/dist/kernel/goal-continuation.js"() {
    "use strict";

    init_dist7();
    init_dist();
    init_agent_pb();
    init_goal_tool_pb();
    init_background_wakeup();
    init_proto_clone();
    logger124 = createLogger("agent-host");
  }
});
async function readSessionBlobs(ctx, blobStore, blobIds, maxResponseBytes) {
  const uniqueIds = dedupeBlobIds(blobIds);
  const blobs = [];
  const missingBlobIds = [];
  const oversizeBlobIds = [];
  let remainingBlobIds = [];
  let responseBytes = BigInt(0);
  for (const [index, blobId] of uniqueIds.entries()) {
    const data = await blobStore.getBlob(ctx, blobId);
    if (data === void 0) {
      missingBlobIds.push(blobId);
      continue;
    }
    const blobBytes = BigInt(data.byteLength);
    if (maxResponseBytes !== void 0 && maxResponseBytes > BigInt(0)) {
      if (blobs.length === 0 && blobBytes > maxResponseBytes) {
        oversizeBlobIds.push(blobId);
        continue;
      }
      if (responseBytes + blobBytes > maxResponseBytes) {
        remainingBlobIds = uniqueIds.slice(index);
        break;
      }
    }
    responseBytes += blobBytes;
    blobs.push({
      blobId: toUint8Array(blobId),
      data: toUint8Array(data)
    });
  }
  return {
    blobs,
    missingBlobIds,
    oversizeBlobIds,
    remainingBlobIds
  };
}
function dedupeBlobIds(blobIds) {
  const seen = new Set();
  const unique = [];
  for (const blobId of blobIds) {
    const key = toHex(blobId);
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    unique.push(blobId);
  }
  return unique;
}
var MAX_SESSION_BLOBS_PER_REQUEST, MAX_SESSION_BLOB_ID_BYTES;
var init_session_blobs = __esm({
  "../agent-host/dist/kernel/session-blobs.js"() {
    "use strict";

    init_dist5();
    MAX_SESSION_BLOBS_PER_REQUEST = 64;
    MAX_SESSION_BLOB_ID_BYTES = 64;
  }
});
function liveSessionFilterIdentity(session, catalog) {
  const workspacePaths = inheritedFilterWorkspacePaths(session, catalog);
  const owner = inheritedFilterOwner(session, catalog);
  return {
    sessionId: session.sessionId,
    workspacePaths: [...workspacePaths],
    ...(owner === void 0 ? {} : {
      owningClientInstanceId: owner
    }),
    ...(session.parent === void 0 ? {} : {
      parent: session.parent
    })
  };
}
function inheritedFilterWorkspacePaths(session, catalog) {
  if (session.sessionOptions !== void 0) {
    return session.sessionOptions.workspacePaths ?? [];
  }
  const persisted = catalog.catalogWorkspaces.get(session.sessionId)?.workspacePaths;
  if (persisted !== void 0) {
    return persisted;
  }
  const parentId = session.parent?.parentSessionId;
  if (parentId === void 0) {
    return [];
  }
  const parent = catalog.sessions.get(parentId);
  if (parent !== void 0) {
    return inheritedFilterWorkspacePaths(parent, catalog);
  }
  return catalog.catalogWorkspaces.get(parentId)?.workspacePaths ?? [];
}
function inheritedFilterOwner(session, catalog) {
  if (session.owningClientInstanceId !== void 0) {
    return session.owningClientInstanceId;
  }
  const persisted = catalog.catalogOwningClientInstanceIds.get(session.sessionId);
  if (persisted !== void 0) {
    return persisted;
  }
  const parentId = session.parent?.parentSessionId;
  if (parentId === void 0) {
    return void 0;
  }
  const parent = catalog.sessions.get(parentId);
  if (parent !== void 0) {
    return inheritedFilterOwner(parent, catalog);
  }
  return catalog.catalogOwningClientInstanceIds.get(parentId);
}
function catalogSessionFilterIdentity(entry, catalog) {
  const owner = entry.owningClientInstanceId ?? catalog.catalogOwningClientInstanceIds.get(entry.sessionId);
  return {
    sessionId: entry.sessionId,
    workspacePaths: entry.workspacePaths ?? catalog.catalogWorkspaces.get(entry.sessionId)?.workspacePaths ?? [],
    ...(owner === void 0 ? {} : {
      owningClientInstanceId: owner
    }),
    ...(entry.parent === void 0 ? {} : {
      parent: entry.parent
    })
  };
}
var init_session_filter_identity = __esm({
  "../agent-host/dist/kernel/session-filter-identity.js"() {
    "use strict";
  }
});
function toSessionRequestedModel(requestedModel) {
  if (requestedModel === void 0 || requestedModel.modelId.trim().length === 0) {
    return void 0;
  }
  return new AgentHostRequestedModel({
    modelId: requestedModel.modelId,
    maxMode: requestedModel.maxMode,
    parameters: requestedModel.parameters.map(({
      id,
      value
    }) => new RequestedModel_ModelParameterValue({
      id,
      value
    }))
  });
}
function adoptRequestedModel(session, requestedModel) {
  if (session.deleted === true || requestedModel === void 0 || requestedModel.modelId.trim().length === 0 || session.lastTurnModel?.requestedModel !== void 0) {
    return;
  }
  session.lastTurnModel = {
    ...session.lastTurnModel,
    requestedModel: new RequestedModel({
      modelId: requestedModel.modelId,
      maxMode: requestedModel.maxMode,
      parameters: requestedModel.parameters
    })
  };
  session.catalogRestoredRequestedModel = true;
}
var init_session_requested_model = __esm({
  "../agent-host/dist/kernel/session-requested-model.js"() {
    "use strict";

    init_agent_host_pb();
    init_requested_model_pb();
  }
});
var AgentHostSessionWatchers;
var init_session_watchers = __esm({
  "../agent-host/dist/kernel/session-watchers.js"() {
    "use strict";

    init_async_event_fanout();
    init_proto_clone();
    AgentHostSessionWatchers = class {
      constructor() {
        this.fanout = new AsyncEventFanout();
      }
      subscribe(ctx, getSnapshot, matches) {
        return this.fanout.drain(ctx, () => {
          const queue = {
            events: new AsyncEventBuffer(),
            notify: void 0,
            matches: matches ?? (() => true),
            announcedIds: new Set(),
            pendingDeletes: new Set(),
            pendingAdds: new Set(),
            snapshotPending: true,
            filtered: matches !== void 0
          };
          this.fanout.add(queue);
          return {
            queue,
            initial: async () => {
              const snapshot = await getSnapshot();
              const published = snapshot.filter(session => !queue.pendingDeletes.has(session.sessionId) && !queue.pendingAdds.has(session.sessionId));
              for (const session of published) {
                queue.announcedIds.add(session.sessionId);
              }
              queue.snapshotPending = false;
              queue.pendingDeletes.clear();
              queue.pendingAdds.clear();
              return [{
                event: {
                  case: "snapshot",
                  value: {
                    sessions: published.map(cloneAgentHostSession)
                  }
                }
              }];
            }
          };
        });
      }
      emitAdded(session, identity) {
        this.fanout.forEach(queue => {
          if (queue.filtered && !queue.matches(identity)) {
            return;
          }
          if (queue.announcedIds.has(session.sessionId)) {
            this.pushSession(queue, "updated", session);
            return;
          }
          queue.announcedIds.add(session.sessionId);
          this.pushSession(queue, "added", session);
        });
      }
      emitUpdated(session, identity) {
        this.fanout.forEach(queue => {
          if (!queue.filtered) {
            this.pushSession(queue, "updated", session);
            return;
          }
          const match2 = queue.matches(identity);
          const announced = queue.announcedIds.has(session.sessionId);
          if (match2 && announced) {
            this.pushSession(queue, "updated", session);
            return;
          }
          if (match2 && !announced) {
            queue.announcedIds.add(session.sessionId);
            this.pushSession(queue, "added", session);
            return;
          }
          if (!match2 && announced) {
            queue.announcedIds.delete(session.sessionId);
            this.pushDeleted(queue, session.sessionId);
          }
        });
      }
      emitDeleted(sessionId) {
        this.fanout.forEach(queue => {
          if (queue.snapshotPending) {
            queue.pendingDeletes.add(sessionId);
          } else if (queue.filtered && !queue.announcedIds.has(sessionId)) {
            return;
          }
          queue.announcedIds.delete(sessionId);
          this.pushDeleted(queue, sessionId);
        });
      }
      pushSession(queue, kind, session) {
        if (kind === "added") {
          if (queue.snapshotPending) {
            queue.pendingAdds.add(session.sessionId);
          }
          this.push(queue, {
            event: {
              case: "added",
              value: {
                session
              }
            }
          });
          return;
        }
        this.push(queue, {
          event: {
            case: "updated",
            value: {
              session
            }
          }
        });
      }
      pushDeleted(queue, sessionId) {
        this.push(queue, {
          event: {
            case: "deleted",
            value: {
              sessionId
            }
          }
        });
      }
      push(queue, event) {
        queue.events.push(cloneWatchSessionsEvent(event));
        this.fanout.wake(queue);
      }
    };
  }
});
function resolveTurnId(ctx, session, proposedTurnId) {
  if (proposedTurnId === void 0 || proposedTurnId === "") {
    return {
      kind: "new",
      turnId: crypto.randomUUID()
    };
  }
  if (!isUuid(proposedTurnId)) {
    logger125.warn(ctx, "Ignored a proposed turn ID that is not a UUID", {
      sessionId: session.sessionId,
      proposedTurnId
    });
    return {
      kind: "new",
      turnId: crypto.randomUUID()
    };
  }
  return isKnownTurnId(session, proposedTurnId) ? {
    kind: "known",
    turnId: proposedTurnId
  } : {
    kind: "new",
    turnId: proposedTurnId
  };
}
function isKnownTurnId(session, turnId) {
  return session.turns.has(turnId) || session.hostedTaskTurnCompleters.has(turnId) || session.events.hasRetainedTurn(turnId);
}
var logger125;
var init_turn_ids = __esm({
  "../agent-host/dist/kernel/turn-ids.js"() {
    "use strict";

    init_dist();
    init_uuid();
    logger125 = createLogger("agent-host:turn-ids");
  }
});
function interruptSessionTree(sessions, sessionId, reason, options2) {
  const subtree = collectSessionSubtree(sessions, sessionId);
  const subtreeIds = new Set(subtree.map(session => session.sessionId));
  for (const owner of subtree) {
    const running = owner.backgroundWorkRegistry.listWork({
      kind: "subagent",
      state: "running"
    });
    for (const work of running) {
      if (subtreeIds.has(work.id) && work.id !== owner.sessionId) {
        owner.backgroundWorkRegistry.suppress(owner.sessionId, work.id);
      }
    }
  }
  let interrupted = false;
  for (const session of subtree) {
    if (interruptAllSessionTurns(session, reason, options2) > 0) {
      interrupted = true;
    }
  }
  for (const session of subtree) {
    const claim = session.hostedTaskRunClaim;
    if (claim === void 0 || session.hostedTaskTurnAborts.size > 0) {
      continue;
    }
    if (claim.phase === "running") {
      claim.abort();
      interrupted = true;
    } else if (claim.phase === "endingTurn") {
      claim.stopAfterTurnEnd = true;
      interrupted = true;
    }
  }
  return interrupted;
}
function collectSessionSubtree(sessions, sessionId) {
  const root = sessions.get(sessionId);
  if (root === void 0 || root.deleted) {
    return [];
  }
  const childrenByParent = new Map();
  for (const session of sessions.values()) {
    const parentSessionId = session.parent?.parentSessionId;
    if (parentSessionId === void 0 || session.deleted) {
      continue;
    }
    const siblings = childrenByParent.get(parentSessionId) ?? [];
    siblings.push(session);
    childrenByParent.set(parentSessionId, siblings);
    const parentSession = sessions.get(parentSessionId);
    const parentIsLive = parentSession !== void 0 && parentSession.deleted !== true;
    if (parentIsLive) {
      continue;
    }
    const rootSessionId = session.parent?.rootSessionId;
    if (rootSessionId === void 0 || rootSessionId === parentSessionId) {
      continue;
    }
    const underRoot = childrenByParent.get(rootSessionId) ?? [];
    underRoot.push(session);
    childrenByParent.set(rootSessionId, underRoot);
  }
  const subtree = [];
  const queue = [root];
  const seen = new Set();
  for (let session = queue.shift(); session !== void 0; session = queue.shift()) {
    if (seen.has(session.sessionId)) {
      continue;
    }
    seen.add(session.sessionId);
    subtree.push(session);
    for (const child of childrenByParent.get(session.sessionId) ?? []) {
      queue.push(child);
    }
  }
  return subtree;
}
function collectRootAndDescendantSessionIds(sessions, rootSessionId) {
  const descendants = [];
  for (const [sessionId, session] of sessions) {
    if (sessionId !== rootSessionId && session.parent?.rootSessionId === rootSessionId && session.deleted !== true) {
      descendants.push(sessionId);
    }
  }
  return [...descendants, rootSessionId];
}
async function ensureChildSessionForReattach(host, ctx, sessionId, parent, adoptVerifiedDurableChild) {
  const preHosted = host.sessions.get(sessionId);
  if (preHosted !== void 0) {
    if (preHosted.deleted === true) {
      return void 0;
    }
    if (parent !== void 0 && isSameParent(preHosted.parent, parent)) {
      return preHosted;
    }
    if (preHosted.parent === void 0 && adoptVerifiedDurableChild) {
      if (parent !== void 0) {
        preHosted.parent = parent;
        host.emitSessionUpdated(preHosted);
      }
      return preHosted;
    }
    return void 0;
  }
  if (!adoptVerifiedDurableChild) {
    return void 0;
  }
  await host.ensureSessionLoaded(ctx, sessionId);
  const session = host.sessions.get(sessionId);
  if (session === void 0 || session.deleted === true) {
    return void 0;
  }
  if (session.parent !== void 0) {
    return parent !== void 0 && isSameParent(session.parent, parent) ? session : void 0;
  }
  if (parent !== void 0) {
    session.parent = parent;
    host.emitSessionUpdated(session);
  }
  return session;
}
async function findModelNamedChild(host, ctx, childId, parent) {
  if (parent === void 0) {
    return void 0;
  }
  const row = await catalogRow(host, ctx, childId);
  let wasHosted = isLiveHosted(host.sessions.get(childId));
  if (row !== void 0 && !wasHosted) {
    const rowInSubtree = await isInCallerSubtree(host, ctx, row.parent, parent);
    if (!rowInSubtree) {
      return void 0;
    }
    wasHosted = isLiveHosted(host.sessions.get(childId));
  }
  await host.ensureSessionLoaded(ctx, childId);
  const session = host.sessions.get(childId);
  const deleted = session?.deleted === true;
  if (session === void 0 || deleted) {
    return void 0;
  }
  if (session.parent !== void 0) {
    const inSubtree = await isInCallerSubtree(host, ctx, session.parent, parent);
    const current = host.sessions.get(childId);
    return inSubtree && current === session && session.deleted !== true ? session : void 0;
  }
  if (wasHosted) {
    return void 0;
  }
  const rowParent = row?.parent;
  if (rowParent !== void 0 && !isSameParent(rowParent, parent)) {
    session.parent = rowParent;
  } else {
    session.parent = parent;
  }
  host.emitSessionUpdated(session);
  return session;
}
function isLiveHosted(session) {
  return session !== void 0 && session.deleted !== true;
}
async function isInCallerSubtree(host, ctx, candidateParent, caller) {
  if (isSameParent(candidateParent, caller)) {
    return true;
  }
  if (host.allowAncestorSubagentFollowups !== true) {
    return false;
  }
  if (candidateParent?.rootSessionId !== caller.rootSessionId) {
    return false;
  }
  const seen = new Set();
  let sessionId = candidateParent.parentSessionId;
  for (let hop = 0; hop < MAX_CALLER_SUBTREE_PARENT_HOPS; hop++) {
    if (seen.has(sessionId)) {
      return false;
    }
    seen.add(sessionId);
    if (sessionId === caller.parentSessionId) {
      return true;
    }
    const ancestor = await parentLinkOf(host, ctx, sessionId);
    if (ancestor === void 0 || ancestor.rootSessionId !== caller.rootSessionId) {
      return false;
    }
    sessionId = ancestor.parentSessionId;
  }
  return false;
}
function isSameParent(candidate, parent) {
  return candidate?.parentSessionId === parent.parentSessionId && candidate.rootSessionId === parent.rootSessionId;
}
function hostedLink(session) {
  if (session.deleted === true) {
    return void 0;
  }
  return session.parent;
}
async function parentLinkOf(host, ctx, sessionId) {
  const current = host.sessions.get(sessionId);
  if (current !== void 0) {
    if (current.deleted === true || current.parent !== void 0) {
      return hostedLink(current);
    }
    const row2 = await catalogRow(host, ctx, sessionId);
    const hostedNow2 = host.sessions.get(sessionId);
    if (hostedNow2 === void 0) {
      return void 0;
    }
    if (hostedNow2.deleted === true || hostedNow2.parent !== void 0) {
      return hostedLink(hostedNow2);
    }
    return row2?.parent;
  }
  const row = await catalogRow(host, ctx, sessionId);
  const hostedNow = host.sessions.get(sessionId);
  if (hostedNow !== void 0) {
    return hostedLink(hostedNow);
  }
  return row?.parent;
}
async function catalogRow(host, ctx, sessionId) {
  const rows = (await host.sessionCatalog?.listSessions(ctx, {
    limit: AGENT_HOST_SESSION_LIST_MAX_LIMIT
  }, entry => entry.sessionId === sessionId)) ?? [];
  return rows.find(entry => entry.sessionId === sessionId);
}
var MAX_CALLER_SUBTREE_PARENT_HOPS;
var init_session_tree = __esm({
  "../agent-host/dist/kernel/session-tree.js"() {
    "use strict";

    init_catalog_session_view();
    init_turn_queue();
    MAX_CALLER_SUBTREE_PARENT_HOPS = 16;
  }
});
function createAgentHost(options2) {
  return new DefaultAgentHost(options2);
}
function getSessionHistoryForFork(source, throughTurnId) {
  if (throughTurnId === void 0) {
    return cloneConversationState(source.store.getConversationState());
  }
  if (throughTurnId.trim().length === 0) {
    throw new Error("throughTurnId cannot be empty");
  }
  return source.events.getSessionHistoryThroughTurn(throughTurnId);
}
function validateSessionId(sessionId) {
  if (sessionId.trim().length === 0) {
    throw new Error("sessionId is required");
  }
  assertPathSafeSessionId(sessionId);
}
var logger126, DefaultAgentHost;