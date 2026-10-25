var init_blob_reference_metadata = __esm({
  "../proto/dist/generated/agent/v1/blob_reference_metadata.js"() {
    "use strict";

    init_agent_pb();
    init_request_context_exec_pb();
    init_selected_context_pb();
    init_todo_tool_pb();
    BLOB_REFERENCE_METADATA_BY_MESSAGE_ID = {
      "agent.v1.AgentConversationTurnStructure": {
        messageType: "agent.v1.AgentConversationTurnStructure",
        fields: [{
          protoFieldName: "user_message",
          localFieldName: "userMessage",
          fieldNumber: 1,
          blobReferenceType: "agent.v1.UserMessage"
        }, {
          protoFieldName: "steps",
          localFieldName: "steps",
          fieldNumber: 2,
          blobReferenceType: "agent.v1.ConversationStep"
        }]
      },
      "agent.v1.ConversationStateStructure": {
        messageType: "agent.v1.ConversationStateStructure",
        fields: [{
          protoFieldName: "root_prompt_messages_json",
          localFieldName: "rootPromptMessagesJson",
          fieldNumber: 1,
          blobReferenceType: "json"
        }, {
          protoFieldName: "todos",
          localFieldName: "todos",
          fieldNumber: 3,
          blobReferenceType: "agent.v1.TodoItem"
        }, {
          protoFieldName: "summary",
          localFieldName: "summary",
          fieldNumber: 6,
          blobReferenceType: "agent.v1.ConversationSummary"
        }, {
          protoFieldName: "plan",
          localFieldName: "plan",
          fieldNumber: 7,
          blobReferenceType: "agent.v1.ConversationPlan"
        }, {
          protoFieldName: "turns",
          localFieldName: "turns",
          fieldNumber: 8,
          blobReferenceType: "agent.v1.ConversationTurnStructure"
        }, {
          protoFieldName: "summary_archive",
          localFieldName: "summaryArchive",
          fieldNumber: 11,
          blobReferenceType: "agent.v1.ConversationSummaryArchive"
        }, {
          protoFieldName: "file_states",
          localFieldName: "fileStates",
          fieldNumber: 12,
          blobReferenceType: "agent.v1.FileState"
        }, {
          protoFieldName: "summary_archives",
          localFieldName: "summaryArchives",
          fieldNumber: 13,
          blobReferenceType: "agent.v1.ConversationSummaryArchive"
        }, {
          protoFieldName: "subagent_state_refs",
          localFieldName: "subagentStateRefs",
          fieldNumber: 31,
          blobReferenceType: "agent.v1.SubagentPersistedState"
        }]
      },
      "agent.v1.ConversationSummaryArchive": {
        messageType: "agent.v1.ConversationSummaryArchive",
        fields: [{
          protoFieldName: "summarized_messages",
          localFieldName: "summarizedMessages",
          fieldNumber: 1,
          blobReferenceType: "json"
        }, {
          protoFieldName: "summary_message",
          localFieldName: "summaryMessage",
          fieldNumber: 4,
          blobReferenceType: "json"
        }]
      },
      "agent.v1.ExtraContextEntry": {
        messageType: "agent.v1.ExtraContextEntry",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 2,
          blobReferenceType: "string"
        }]
      },
      "agent.v1.FileStateStructure": {
        messageType: "agent.v1.FileStateStructure",
        fields: [{
          protoFieldName: "content",
          localFieldName: "content",
          fieldNumber: 1,
          blobReferenceType: "string"
        }, {
          protoFieldName: "initial_content",
          localFieldName: "initialContent",
          fieldNumber: 2,
          blobReferenceType: "string"
        }]
      },
      "agent.v1.GetBlobArgs": {
        messageType: "agent.v1.GetBlobArgs",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.InvocationContext": {
        messageType: "agent.v1.InvocationContext",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 10,
          blobReferenceType: "agent.v1.InvocationContext"
        }]
      },
      "agent.v1.PreFetchedBlob": {
        messageType: "agent.v1.PreFetchedBlob",
        fields: [{
          protoFieldName: "id",
          localFieldName: "id",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.ReadSuccess": {
        messageType: "agent.v1.ReadSuccess",
        fields: [{
          protoFieldName: "output_blob_id",
          localFieldName: "outputBlobId",
          fieldNumber: 7,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.ReadToolSuccess": {
        messageType: "agent.v1.ReadToolSuccess",
        fields: [{
          protoFieldName: "data_blob_id",
          localFieldName: "dataBlobId",
          fieldNumber: 9,
          blobReferenceType: "bytes"
        }, {
          protoFieldName: "content_blob_id",
          localFieldName: "contentBlobId",
          fieldNumber: 10,
          blobReferenceType: "string"
        }]
      },
      "agent.v1.RequestContextPartReferences": {
        messageType: "agent.v1.RequestContextPartReferences",
        fields: [{
          protoFieldName: "rules_blob_id",
          localFieldName: "rulesBlobId",
          fieldNumber: 1,
          blobReferenceType: "agent.v1.RequestContextRulesPart"
        }, {
          protoFieldName: "skills_blob_id",
          localFieldName: "skillsBlobId",
          fieldNumber: 3,
          blobReferenceType: "agent.v1.RequestContextSkillsPart"
        }, {
          protoFieldName: "subagents_blob_id",
          localFieldName: "subagentsBlobId",
          fieldNumber: 5,
          blobReferenceType: "agent.v1.RequestContextSubagentsPart"
        }, {
          protoFieldName: "mcps_blob_id",
          localFieldName: "mcpsBlobId",
          fieldNumber: 7,
          blobReferenceType: "agent.v1.RequestContextMcpsPart"
        }]
      },
      "agent.v1.SelectedDocument": {
        messageType: "agent.v1.SelectedDocument",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.SelectedDocument.BlobIdWithData": {
        messageType: "agent.v1.SelectedDocument.BlobIdWithData",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.SelectedExternalLink": {
        messageType: "agent.v1.SelectedExternalLink",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 6,
          blobReferenceType: "string"
        }]
      },
      "agent.v1.SelectedGitPRDiffSelection": {
        messageType: "agent.v1.SelectedGitPRDiffSelection",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 6,
          blobReferenceType: "agent.v1.SelectedGitPRDiffSelection"
        }]
      },
      "agent.v1.SelectedImage": {
        messageType: "agent.v1.SelectedImage",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.SelectedImage.BlobIdWithData": {
        messageType: "agent.v1.SelectedImage.BlobIdWithData",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.SelectedPullRequest": {
        messageType: "agent.v1.SelectedPullRequest",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 7,
          blobReferenceType: "agent.v1.SelectedPullRequest"
        }]
      },
      "agent.v1.SelectedVideo": {
        messageType: "agent.v1.SelectedVideo",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.SelectedVideo.BlobIdWithData": {
        messageType: "agent.v1.SelectedVideo.BlobIdWithData",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.SetBlobArgs": {
        messageType: "agent.v1.SetBlobArgs",
        fields: [{
          protoFieldName: "blob_id",
          localFieldName: "blobId",
          fieldNumber: 1,
          blobReferenceType: "bytes"
        }]
      },
      "agent.v1.ShellConversationTurnStructure": {
        messageType: "agent.v1.ShellConversationTurnStructure",
        fields: [{
          protoFieldName: "shell_command",
          localFieldName: "shellCommand",
          fieldNumber: 1,
          blobReferenceType: "agent.v1.ShellCommand"
        }, {
          protoFieldName: "shell_output",
          localFieldName: "shellOutput",
          fieldNumber: 2,
          blobReferenceType: "agent.v1.ShellOutput"
        }]
      },
      "agent.v1.TruncatedToolCall": {
        messageType: "agent.v1.TruncatedToolCall",
        fields: [{
          protoFieldName: "original_step_blob_id",
          localFieldName: "originalStepBlobId",
          fieldNumber: 1,
          blobReferenceType: "agent.v1.ConversationStep"
        }]
      },
      "agent.v1.UserMessage": {
        messageType: "agent.v1.UserMessage",
        fields: [{
          protoFieldName: "conversation_state_blob_id",
          localFieldName: "conversationStateBlobId",
          fieldNumber: 10,
          blobReferenceType: "agent.v1.ConversationStateStructure"
        }, {
          protoFieldName: "text_blob_id",
          localFieldName: "textBlobId",
          fieldNumber: 18,
          blobReferenceType: "string"
        }, {
          protoFieldName: "rich_text_blob_id",
          localFieldName: "richTextBlobId",
          fieldNumber: 19,
          blobReferenceType: "string"
        }]
      }
    };
    BLOB_REFERENCE_MESSAGE_TYPE_BY_NAME = {
      "agent.v1.ConversationPlan": ConversationPlan,
      "agent.v1.ConversationStateStructure": ConversationStateStructure,
      "agent.v1.ConversationStep": ConversationStep,
      "agent.v1.ConversationSummary": ConversationSummary,
      "agent.v1.ConversationSummaryArchive": ConversationSummaryArchive,
      "agent.v1.ConversationTurnStructure": ConversationTurnStructure,
      "agent.v1.FileState": FileState,
      "agent.v1.InvocationContext": InvocationContext,
      "agent.v1.RequestContextMcpsPart": RequestContextMcpsPart,
      "agent.v1.RequestContextRulesPart": RequestContextRulesPart,
      "agent.v1.RequestContextSkillsPart": RequestContextSkillsPart,
      "agent.v1.RequestContextSubagentsPart": RequestContextSubagentsPart,
      "agent.v1.SelectedGitPRDiffSelection": SelectedGitPRDiffSelection,
      "agent.v1.SelectedPullRequest": SelectedPullRequest,
      "agent.v1.ShellCommand": ShellCommand,
      "agent.v1.ShellOutput": ShellOutput,
      "agent.v1.SubagentPersistedState": SubagentPersistedState,
      "agent.v1.TodoItem": TodoItem,
      "agent.v1.UserMessage": UserMessage
    };
  }
});
async function collectReachableBlobClosure(root, readBlob, options2 = {}) {
  const blobs = new Map();
  const failures = [];
  const failedHexes = new Set();
  const decodedHexes = new Set();
  function recordFailure(blobIdHex, kind, detail) {
    if (failedHexes.has(blobIdHex)) {
      return;
    }
    failedHexes.add(blobIdHex);
    failures.push({
      blobIdHex,
      kind,
      ...(detail === void 0 ? {} : {
        detail
      })
    });
  }
  async function fetchValidated(blobId) {
    const hex = toHex(blobId);
    const cached2 = blobs.get(hex);
    if (cached2 !== void 0) {
      return cached2;
    }
    if (failedHexes.has(hex)) {
      return void 0;
    }
    let bytes;
    try {
      bytes = await readBlob(blobId);
    } catch (error3) {
      recordFailure(hex, "read-error", error3 instanceof Error ? error3.message : String(error3));
      return void 0;
    }
    if (bytes === void 0) {
      recordFailure(hex, "missing");
      return void 0;
    }
    const beforeHash = options2.yieldIfNeeded?.();
    if (beforeHash !== void 0) {
      await beforeHash;
    }
    const actualHex = toHex(await getBlobId(bytes));
    if (actualHex !== hex) {
      recordFailure(hex, "hash-mismatch", `bytes hash to ${actualHex}`);
      return void 0;
    }
    blobs.set(hex, bytes);
    return bytes;
  }
  async function visitBlob(blobId, referenced) {
    if (blobId.length === 0) {
      return;
    }
    const bytes = await fetchValidated(blobId);
    if (bytes === void 0 || !isProtoBlobReferenceTypeName(referenced)) {
      return;
    }
    const type2 = BLOB_REFERENCE_MESSAGE_TYPE_BY_NAME[referenced];
    if (!canReachBlobs(type2)) {
      return;
    }
    const hex = toHex(blobId);
    if (decodedHexes.has(hex)) {
      return;
    }
    decodedHexes.add(hex);
    const beforeDecode = options2.yieldIfNeeded?.();
    if (beforeDecode !== void 0) {
      await beforeDecode;
    }
    let node;
    try {
      node = type2.fromBinary(bytes);
    } catch (error3) {
      recordFailure(hex, "undecodable", `${referenced}: ${error3 instanceof Error ? error3.message : String(error3)}`);
      return;
    }
    await visitMessage(node);
  }
  async function visitMessage(message) {
    const type2 = message.getType();
    const referencedTypes = new Map(getBlobReferenceMessageMetadata(type2.typeName)?.fields.map(field2 => [field2.localFieldName, field2.blobReferenceType]));
    const values = new Map(Object.entries(message));
    for (const field2 of type2.fields.list()) {
      const value = fieldValue(values, field2);
      if (value === void 0) {
        continue;
      }
      const referenced = referencedTypes.get(field2.localName);
      if (referenced !== void 0) {
        for (const blobId of valuesOf(value, isBytes)) {
          await visitBlob(blobId, referenced);
        }
      } else if (embeddedMessageType(field2) !== void 0) {
        for (const nested of valuesOf(value, isMessage2)) {
          await visitMessage(nested);
        }
      }
    }
  }
  await visitMessage(root);
  return {
    blobs,
    failures
  };
}
function fieldValue(values, field2) {
  if (field2.oneof === void 0) {
    return values.get(field2.localName);
  }
  const group = values.get(field2.oneof.localName);
  return isOneofGroup(group) && group.case === field2.localName ? group.value : void 0;
}
function valuesOf(value, is2) {
  if (is2(value)) {
    return [value];
  }
  if (Array.isArray(value)) {
    return value.filter(is2);
  }
  if (typeof value === "object" && value !== null) {
    return Object.values(value).filter(is2);
  }
  return [];
}
function embeddedMessageType(field2) {
  if (field2.kind === "message") {
    return field2.T;
  }
  if (field2.kind === "map" && field2.V.kind === "message") {
    return field2.V.T;
  }
  return void 0;
}
function isBytes(value) {
  return value instanceof Uint8Array;
}
function isMessage2(value) {
  return value instanceof Message;
}
function isOneofGroup(value) {
  return typeof value === "object" && value !== null && "case" in value;
}
function canReachBlobs(type2, visiting = new Set()) {
  const known = reachability.get(type2.typeName);
  if (known !== void 0) {
    return known;
  }
  if (visiting.has(type2.typeName)) {
    return false;
  }
  visiting.add(type2.typeName);
  const reaches = getBlobReferenceMessageMetadata(type2.typeName) !== void 0 || type2.fields.list().some(field2 => {
    const nested = embeddedMessageType(field2);
    return nested !== void 0 && canReachBlobs(nested, visiting);
  });
  visiting.delete(type2.typeName);
  if (reaches || visiting.size === 0) {
    reachability.set(type2.typeName, reaches);
  }
  return reaches;
}
var reachability;
var init_reachable_blobs = __esm({
  "../agent-host/dist/storage/reachable-blobs.js"() {
    "use strict";

    init_dist5();
    init_blob_reference_metadata();
    init_esm2();
    reachability = new Map();
  }
});
async function openOrMigrateHostSession(args) {
  const startedAt = performance.now();
  if (!isPathSafeSessionId(args.sessionId)) {
    return {
      kind: "unavailable",
      cause: "unsafe-session-id"
    };
  }
  if (args.storage.hasSessionStore(args.sessionId)) {
    const committed = await openCommittedHostSession(args, startedAt);
    if (committed !== void 0) {
      return committed;
    }
  }
  let history = args.initialHistory ?? (args.allowCreate === true ? new ConversationStateStructure().toBinary() : void 0);
  if (history === void 0) {
    return {
      kind: "unavailable",
      cause: "no-history"
    };
  }
  for (let pass = 1;; pass++) {
    const walked = await walkSeedClosure(history, args);
    if (walked.kind !== "walked") {
      return walked;
    }
    if (args.readCurrentHistory !== void 0) {
      const confirmed = await confirmHistoryStillCurrent(history, args.readCurrentHistory);
      if (confirmed.kind === "failed") {
        return confirmed;
      }
      if (confirmed.kind === "moved") {
        if (confirmed.fresh === void 0 || pass >= SEED_PASSES || args.admitSeedHistory?.(confirmed.fresh) === false) {
          return {
            kind: "unavailable",
            cause: "history-moved"
          };
        }
        history = confirmed.fresh;
        continue;
      }
    }
    return seedFromWalk(history, walked.closure, args, startedAt);
  }
}
async function walkSeedClosure(history, args) {
  let rootState;
  try {
    rootState = ConversationStateStructure.fromBinary(history);
  } catch (error3) {
    return {
      kind: "failed",
      cause: "undecodable-history",
      error: error3
    };
  }
  const closure = await collectReachableBlobClosure(rootState, args.legacyGetBlob ?? rejectLegacyReads);
  if (closure.failures.length > 0) {
    return args.legacyGetBlob === void 0 ? {
      kind: "unavailable",
      cause: "no-legacy-reader"
    } : {
      kind: "failed",
      cause: "closure",
      failures: closure.failures
    };
  }
  return {
    kind: "walked",
    closure
  };
}
async function confirmHistoryStillCurrent(history, readCurrentHistory) {
  let fresh;
  try {
    fresh = await readCurrentHistory();
  } catch (error3) {
    return {
      kind: "failed",
      cause: "history-read",
      error: error3
    };
  }
  if (fresh !== void 0 && bytesEqual(fresh, history)) {
    return {
      kind: "current"
    };
  }
  return {
    kind: "moved",
    fresh
  };
}
async function seedFromWalk(history, closure, args, startedAt) {
  const manifest = {
    manifestVersion: HOST_SESSION_MANIFEST_VERSION,
    sessionId: args.sessionId,
    latestRootBlobIdHex: toHex(await getBlobId(history)),
    origin: closure.blobs.size === 0 ? "host-native" : "migrated-from-renderer-cas",
    createdAtMs: Date.now(),
    migratedBlobCount: closure.blobs.size
  };
  const seeded = seedSessionStore(args.storage, manifest, withRootRow(closure.blobs, manifest, history), args.onSeedFailure ?? "keep");
  switch (seeded.kind) {
    case "failed":
      return seeded;
    case "peer-committed":
      return reconcileCommittedStore(seeded.store, seeded.manifest, args.initialHistory === void 0 || history === args.initialHistory ? args : {
        ...args,
        initialHistory: history
      }, startedAt);
    case "seeded":
      return {
        kind: "seeded",
        store: hydrate(seeded.store, manifest, args, startedAt),
        migratedBlobCount: closure.blobs.size
      };
  }
}
function withRootRow(pieces, manifest, rootBytes) {
  return new Map([...pieces, [manifest.latestRootBlobIdHex, rootBytes]]);
}
function seedSessionStore(storage, manifest, pieces, onSeedFailure) {
  let store;
  try {
    const seeded = storage.openSessionStore(manifest.sessionId);
    store = seeded;
    const outcome = commitRoot(seeded, {
      expectRoot: void 0,
      pieces,
      manifest
    });
    if (outcome.committed) {
      return {
        kind: "seeded",
        store: seeded
      };
    }
    if (outcome.onDisk === void 0) {
      throw new Error(`Session ${manifest.sessionId} has no manifest yet its seed was refused`);
    }
    return {
      kind: "peer-committed",
      store: seeded,
      manifest: outcome.onDisk
    };
  } catch (error3) {
    if (store === void 0 || onSeedFailure === "keep") {
      store?.close();
      return {
        kind: "failed",
        cause: "seed",
        error: error3
      };
    }
    try {
      reclaimUncommittedSeed(storage, manifest.sessionId, store);
    } catch (removeError) {
      return {
        kind: "failed",
        cause: "seed",
        error: new AggregateError([error3, removeError], `Seeding host session ${manifest.sessionId} failed and the directory the seed created could not be removed`)
      };
    }
    return {
      kind: "failed",
      cause: "seed",
      error: error3
    };
  }
}
function reclaimUncommittedSeed(storage, sessionId, store) {
  let stillManifestLess;
  try {
    stillManifestLess = store.created && store.transaction(() => readManifest(store) === void 0);
  } catch {
    stillManifestLess = false;
  }
  store.close();
  if (stillManifestLess) {
    storage.deleteSessionDir(sessionId);
  }
}
async function openCommittedHostSession(args, startedAt) {
  let store;
  try {
    store = args.storage.openSessionStore(args.sessionId);
  } catch (error3) {
    if (error3 instanceof AgentHostStoreNotAFileError) {
      return {
        kind: "failed",
        cause: "not-a-file",
        error: error3
      };
    }
    throw error3;
  }
  let manifest;
  try {
    manifest = readManifest(store);
  } catch (error3) {
    store.close();
    reportHydrateFault(args, error3, startedAt);
    throw error3;
  }
  if (manifest === void 0) {
    store.close();
    return void 0;
  }
  return reconcileCommittedStore(store, manifest, args, startedAt);
}
async function reconcileCommittedStore(store, manifest, args, startedAt) {
  let decision;
  try {
    decision = await decideReconciliation(store, manifest, args);
  } catch (error3) {
    store.close();
    reportHydrateFault(args, error3, startedAt);
    throw error3;
  }
  if (decision.kind === "diverged") {
    store.close();
    return decision;
  }
  return {
    kind: "opened",
    store: hydrate(store, decision.manifest, args, startedAt),
    reconciliation: decision.reconciliation
  };
}
async function decideReconciliation(store, manifest, args) {
  const history = args.initialHistory ?? args.surfaceHistory;
  const hydrateAt = (current2, reconciliation) => ({
    kind: "hydrate",
    manifest: current2,
    reconciliation
  });
  if (history === void 0) {
    return hydrateAt(manifest, "not-compared");
  }
  let current = manifest;
  for (let pass = 1; pass <= COMPARE_PASSES + 1; pass++) {
    const hostRoot = store.blobs.get(sessionBlobKey(current.latestRootBlobIdHex));
    if (hostRoot === void 0) {
      return hydrateAt(current, "not-compared");
    }
    const roots = {
      host: hostRoot,
      renderer: history
    };
    const comparison = compareConversationRoots(roots);
    if (comparison === "diverged") {
      return {
        kind: "diverged",
        cause: "roots",
        divergence: {
          hostRootBlobIdHex: current.latestRootBlobIdHex,
          rendererRootBlobIdHex: toHex(await getBlobId(history)),
          ...transcriptTurnCounts(roots)
        }
      };
    }
    if (comparison !== "equal" && args.onCommittedStore === "require-equal") {
      return {
        kind: "diverged",
        cause: "not-equal"
      };
    }
    if (comparison !== "renderer-ahead") {
      return hydrateAt(current, comparison);
    }
    if (pass > COMPARE_PASSES) {
      break;
    }
    const caughtUp = await catchUpToHistory(store, current, history, args);
    if (caughtUp.kind === "root-moved") {
      current = caughtUp.manifest;
      continue;
    }
    if (caughtUp.kind === "caught-up") {
      return hydrateAt(caughtUp.manifest, {
        kind: "caught-up",
        copiedBlobCount: caughtUp.copiedBlobCount
      });
    }
    return caughtUp;
  }
  return {
    kind: "diverged",
    cause: "catch-up",
    error: new Error(`Session ${args.sessionId}: the committed root moved under each of ${COMPARE_PASSES} catch-up passes and is still behind the handed history`)
  };
}
async function catchUpToHistory(store, manifest, history, args) {
  let attempt;
  try {
    attempt = await attemptCatchUp(store, manifest, history, args);
  } catch (error3) {
    return {
      kind: "diverged",
      cause: "catch-up",
      error: error3
    };
  }
  if (attempt.kind !== "refused") {
    return attempt;
  }
  if (attempt.onDisk === void 0) {
    throw new Error(`Session ${manifest.sessionId} lost its manifest while catching up`);
  }
  return {
    kind: "root-moved",
    manifest: attempt.onDisk
  };
}
async function attemptCatchUp(store, manifest, history, args) {
  const copiedHexes = new Set();
  const closure = await collectReachableBlobClosure(ConversationStateStructure.fromBinary(history), async blobId => {
    const hex = toHex(blobId);
    const held = store.blobs.get(sessionBlobKey(hex));
    if (held !== void 0) {
      return held;
    }
    copiedHexes.add(hex);
    return (args.legacyGetBlob ?? rejectLegacyReads)(blobId);
  });
  if (closure.failures.length > 0) {
    return {
      kind: "diverged",
      cause: "closure",
      failures: closure.failures
    };
  }
  const next = {
    ...manifest,
    latestRootBlobIdHex: toHex(await getBlobId(history))
  };
  const copied = new Map([...closure.blobs].filter(([hex]) => copiedHexes.has(hex)));
  const outcome = commitRoot(store, {
    expectRoot: manifest.latestRootBlobIdHex,
    pieces: withRootRow(copied, next, history),
    manifest: next
  });
  if (!outcome.committed) {
    return {
      kind: "refused",
      onDisk: outcome.onDisk
    };
  }
  return {
    kind: "caught-up",
    manifest: next,
    copiedBlobCount: copied.size
  };
}
function hydrate(store, manifest, args, startedAt) {
  try {
    return DurableHostSessionStore.hydrate({
      db: store,
      blobStore: args.mirror === void 0 ? new LocalHostBlobStore(store) : new MirroredHostBlobStore(store, args.mirror, () => args.instruments?.runtimeFault("mirror_write_failed")),
      forkStore: fork => forkHostSession(args, fork),
      manifest,
      expectedSessionId: args.sessionId,
      ...(args.onRootAdvanced === void 0 ? {} : {
        onRootAdvanced: args.onRootAdvanced
      }),
      ...(args.instruments === void 0 ? {} : {
        instruments: args.instruments
      }),
      ...(args.now === void 0 ? {} : {
        now: args.now
      })
    });
  } catch (error3) {
    store.close();
    reportHydrateFault(args, error3, startedAt);
    throw error3;
  }
}
function reportHydrateFault(args, error3, startedAt) {
  const {
    code,
    sqliteErrcode
  } = errorCode(error3);
  args.instruments?.fault({
    kind: "hydrate_failed",
    store: "session",
    sessionId: args.sessionId,
    relPath: args.storage.sessionDbRelPath(args.sessionId),
    durationMs: Math.max(0, performance.now() - startedAt),
    ...(code === void 0 ? {} : {
      code
    }),
    ...(sqliteErrcode === void 0 ? {} : {
      sqliteErrcode
    }),
    error: scrubStorageError(error3, args.storage.storageDir) ?? new Error("Host session hydrate failed")
  });
}
async function forkHostSession(parent, fork) {
  const result = await openOrMigrateHostSession({
    storage: parent.storage,
    sessionId: fork.sessionId,
    initialHistory: fork.history,
    onCommittedStore: "require-equal",
    onSeedFailure: "reclaim-created",
    legacyGetBlob: fork.readParentBlob,
    ...(parent.mirror === void 0 ? {} : {
      mirror: parent.mirror
    }),
    ...(parent.instruments === void 0 ? {} : {
      instruments: parent.instruments
    })
  });
  if (result.kind === "seeded") {
    return result.store;
  }
  if (result.kind === "opened") {
    if (result.reconciliation === "equal") {
      return result.store;
    }
    result.store.dispose();
    throw new Error(`Host session fork ${fork.sessionId} names a committed store that does not hold its history`);
  }
  throw new Error(`Host session fork ${fork.sessionId} could not be seeded from its parent: ${result.kind} (${result.cause})`);
}
var SEED_PASSES, rejectLegacyReads, COMPARE_PASSES;
var init_open_host_session = __esm({
  "../agent-host/dist/storage/open-host-session.js"() {
    "use strict";

    init_dist5();
    init_agent_pb();
    init_conversation_root_compare();
    init_durable_session_store();
    init_instruments();
    init_reachable_blobs();
    init_session_blob_store();
    init_session_id();
    init_session_manifest();
    init_sqlite_store();
    SEED_PASSES = 2;
    rejectLegacyReads = async blobId => {
      throw new Error(`no legacy blob reader to read ${toHex(blobId).slice(0, 12)}\u2026 from`);
    };
    COMPARE_PASSES = 2;
  }
});
function isSessionStoreGone(sessionDbPath) {
  try {
    import_node_fs8.default.statSync(sessionDbPath);
    return false;
  } catch (error3) {
    return errorCode(error3).code === "ENOENT";
  }
}
function sessionMetaFromStore(storage, sessionId) {
  const store = storage.readSessionStore(sessionId);
  try {
    const manifest = readManifest(store);
    if (manifest === void 0) {
      return void 0;
    }
    return sessionMetaFromManifestAndProjection(manifest, readListingProjection(store));
  } finally {
    store.close();
  }
}
var import_node_fs8, import_node_path7, watchSessionsDirRecursively, WATCH_DEBOUNCE_MS, WATCH_REARM_MS, WATCH_REARM_MAX_MS, REVALIDATE_INTERVAL_MS, NO_SIDECAR_FINGERPRINT, ABSENT_SIDECAR_FINGERPRINT, HostSessionCatalogScanner;