async function conflictNoticeNoteDeferredEagerWrittenPaths(executor, ctx, writtenPaths, args, options2) {
  if (writtenPaths.length === 0) {
    return;
  }
  await executor.execute(ctx, {
    op: "noteDeferredEagerWrittenPaths",
    writtenPaths,
    ...(args?.conversationId !== void 0 ? {
      conversationId: args.conversationId
    } : {})
  }, options2);
}
var RemoteAgentStoreConflictNoticeStub, agentStoreConflictNoticeExecutorResource;
var init_agent_store_conflict_notice = __esm({
  "../agent-exec/dist/agent-store-conflict-notice.js"() {
    "use strict";

    init_resource_names();
    init_resource_provider();
    RemoteAgentStoreConflictNoticeStub = class {
      async execute(_ctx, args) {
        if (args.op === "ack") {
          return {
            kind: "acked",
            count: 0
          };
        }
        if (args.op === "release") {
          return {
            kind: "released",
            count: 0
          };
        }
        if (args.op === "noteDeferredEagerWrittenPaths") {
          return {
            kind: "noted",
            count: 0
          };
        }
        return {
          kind: "not-applicable"
        };
      }
    };
    agentStoreConflictNoticeExecutorResource = createResource(RESOURCE_NAMES.agentStoreConflictNoticeExecutor, _remote => new RemoteAgentStoreConflictNoticeStub(), (_implementation, _controlled) => {});
  }
});
var init_await_outcome = __esm({
  "../agent-exec/dist/await-outcome.js"() {
    "use strict";
  }
});
var init_background_completion_dispatch = __esm({
  "../agent-exec/dist/background-completion-dispatch.js"() {
    "use strict";
  }
});
var backgroundShellExecutorResource, writeBackgroundShellInputExecutorResource;
var init_background_shell = __esm({
  "../agent-exec/dist/background-shell.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    backgroundShellExecutorResource = createResource(RESOURCE_NAMES.backgroundShellExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("backgroundShellSpawnArgs"), createClientDeserializer("backgroundShellSpawnResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("backgroundShellSpawnArgs"), createClientSerializer("backgroundShellSpawnResult")));
    });
    writeBackgroundShellInputExecutorResource = createResource(RESOURCE_NAMES.writeBackgroundShellInputExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("writeShellStdinArgs"), createClientDeserializer("writeShellStdinResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("writeShellStdinArgs"), createClientSerializer("writeShellStdinResult")));
    });
  }
});
function encodeBackgroundWorkMetadata(metadata) {
  const encoded = {};
  if (typeof metadata.title === "string" && metadata.title.trim().length > 0) {
    encoded.title = metadata.title;
  }
  if (typeof metadata.cwd === "string" && metadata.cwd.trim().length > 0) {
    encoded.cwd = metadata.cwd;
  }
  if (typeof metadata.startTimeMs === "number" && Number.isFinite(metadata.startTimeMs) && metadata.startTimeMs > 0) {
    encoded.startTimeMs = String(Math.floor(metadata.startTimeMs));
  }
  return Object.keys(encoded).length > 0 ? encoded : void 0;
}
var init_background_work_metadata = __esm({
  "../agent-exec/dist/background-work-metadata.js"() {
    "use strict";
  }
});
function mergeWakeup(queue, incoming) {
  if (queue.some(wakeup => wakeup.conversationId === incoming.conversationId && wakeup.id === incoming.id)) {
    return {
      queue: [...queue]
    };
  }
  const ownedIncoming = {
    ...incoming
  };
  if (incoming.groupKey === void 0) {
    return {
      queue: [...queue, ownedIncoming]
    };
  }
  const groupedIndex = queue.findIndex(wakeup => wakeup.conversationId === incoming.conversationId && wakeup.groupKey === incoming.groupKey);
  if (groupedIndex === -1) {
    return {
      queue: [...queue, ownedIncoming]
    };
  }
  const merged = [...queue];
  const replaced = merged[groupedIndex];
  merged[groupedIndex] = ownedIncoming;
  return {
    queue: merged,
    replaced
  };
}
var init_wakeup = __esm({
  "../agent-exec/dist/wakeup/index.js"() {
    "use strict";
  }
});
function toProtoBackgroundTaskCompletionReason(reason) {
  if (reason === void 0) {
    return void 0;
  }
  switch (reason) {
    case "task_finished":
      return BackgroundTaskCompletionReason.TASK_FINISHED;
    case "task_progress":
      return BackgroundTaskCompletionReason.TASK_PROGRESS;
    default:
      {
        const _exhaustive = reason;
        return _exhaustive;
      }
  }
}
function matchesFilter(record3, filter3) {
  if (!filter3) {
    return true;
  }
  if (filter3.kind && record3.kind !== filter3.kind) {
    return false;
  }
  if (filter3.state && record3.state !== filter3.state) {
    return false;
  }
  if (filter3.ownerId && record3.ownerId !== filter3.ownerId) {
    return false;
  }
  return true;
}
var InMemoryLocalWakeupQueue, LEGACY_LOCAL_WAKEUP_CONVERSATION_ID, InMemoryBackgroundWorkRegistry;
var init_background_work_registry = __esm({
  "../agent-exec/dist/background-work-registry.js"() {
    "use strict";

    init_subagents_pb();
    init_wakeup();
    InMemoryLocalWakeupQueue = class {
      constructor() {
        this.pending = [];
        this.inFlightById = new Map();
        this.acceptedKeys = new Set();
        this.suppressedIdsByConversation = new Map();
        this.revision = 0;
      }
      acceptedKey(conversationId, id) {
        return `${conversationId}\0${id}`;
      }
      enqueue(wakeup) {
        const id = wakeup.id.trim();
        const key = this.acceptedKey(wakeup.conversationId, id);
        if (id.length === 0 || this.acceptedKeys.has(key)) {
          return;
        }
        if (this.suppressedIdsByConversation.get(wakeup.conversationId)?.has(id)) {
          return;
        }
        this.acceptedKeys.add(key);
        const {
          queue,
          replaced
        } = mergeWakeup(this.pending, {
          ...wakeup,
          id
        });
        this.pending = queue;
        if (replaced) {
          this.acceptedKeys.delete(this.acceptedKey(replaced.conversationId, replaced.id));
        }
        this.revision++;
      }
      pull(conversationId) {
        const suppressed = this.suppressedIdsByConversation.get(conversationId);
        const pulled = [];
        const rest = [];
        let dropped = 0;
        for (const wakeup of this.pending) {
          if (wakeup.conversationId !== conversationId) {
            rest.push(wakeup);
            continue;
          }
          if (suppressed?.has(wakeup.id)) {
            this.acceptedKeys.delete(this.acceptedKey(conversationId, wakeup.id));
            dropped++;
            continue;
          }
          pulled.push(wakeup);
          this.inFlightById.set(wakeup.id, wakeup);
        }
        if (pulled.length > 0 || dropped > 0) {
          this.pending = rest;
          this.revision++;
        }
        return pulled.map(wakeup => ({
          ...wakeup
        }));
      }
      pullAll() {
        const conversationIds = [...new Set(this.pending.map(wakeup => wakeup.conversationId))];
        return conversationIds.flatMap(conversationId => this.pull(conversationId));
      }
      ack(ids) {
        const acked = [];
        for (const id of ids) {
          const normalizedId = id.trim();
          const wakeup = this.inFlightById.get(normalizedId);
          if (wakeup) {
            this.acceptedKeys.delete(this.acceptedKey(wakeup.conversationId, normalizedId));
            acked.push(wakeup);
          }
          this.inFlightById.delete(normalizedId);
        }
        return acked;
      }
      nack(ids, opts) {
        const requestedIds = new Set(ids.map(id => id.trim()));
        const selected = [];
        for (const [id, wakeup] of this.inFlightById) {
          if (!requestedIds.has(id)) {
            continue;
          }
          selected.push(wakeup);
          this.inFlightById.delete(id);
        }
        if (!opts.requeue) {
          for (const wakeup of selected) {
            this.acceptedKeys.delete(this.acceptedKey(wakeup.conversationId, wakeup.id));
          }
          return;
        }
        if (selected.length === 0) {
          return;
        }
        let requeued = selected;
        for (const pendingWakeup of this.pending) {
          const {
            queue,
            replaced
          } = mergeWakeup(requeued, pendingWakeup);
          requeued = queue;
          if (replaced) {
            this.acceptedKeys.delete(this.acceptedKey(replaced.conversationId, replaced.id));
          }
        }
        this.pending = requeued;
        this.revision++;
      }
      suppress(conversationId, id) {
        const normalizedId = id.trim();
        if (normalizedId.length === 0) {
          return;
        }
        const suppressed = this.suppressedIdsByConversation.get(conversationId) ?? new Set();
        suppressed.add(normalizedId);
        this.suppressedIdsByConversation.set(conversationId, suppressed);
        let changed = false;
        const previousLength = this.pending.length;
        this.pending = this.pending.filter(wakeup => wakeup.conversationId !== conversationId || wakeup.id !== normalizedId);
        if (this.pending.length !== previousLength) {
          this.acceptedKeys.delete(this.acceptedKey(conversationId, normalizedId));
          changed = true;
        }
        const inFlight = this.inFlightById.get(normalizedId);
        if (inFlight && inFlight.conversationId === conversationId) {
          this.inFlightById.delete(normalizedId);
          this.acceptedKeys.delete(this.acceptedKey(conversationId, normalizedId));
          changed = true;
        }
        if (changed) {
          this.revision++;
        }
      }
      unsuppress(conversationId, id) {
        const suppressed = this.suppressedIdsByConversation.get(conversationId);
        if (!suppressed?.delete(id.trim())) {
          return;
        }
        if (suppressed.size === 0) {
          this.suppressedIdsByConversation.delete(conversationId);
        }
      }
      unsuppressId(id) {
        const normalizedId = id.trim();
        for (const conversationId of this.suppressedIdsByConversation.keys()) {
          this.unsuppress(conversationId, normalizedId);
        }
      }
      clear(conversationId) {
        let changed = false;
        const previousPendingLength = this.pending.length;
        this.pending = this.pending.filter(wakeup => wakeup.conversationId !== conversationId);
        if (this.pending.length !== previousPendingLength) {
          changed = true;
        }
        for (const [id, wakeup] of this.inFlightById) {
          if (wakeup.conversationId === conversationId) {
            this.inFlightById.delete(id);
            changed = true;
          }
        }
        const keyPrefix = this.acceptedKey(conversationId, "");
        for (const key of this.acceptedKeys) {
          if (key.startsWith(keyPrefix)) {
            this.acceptedKeys.delete(key);
            changed = true;
          }
        }
        const hadSuppressed = this.suppressedIdsByConversation.delete(conversationId);
        if (changed || hadSuppressed) {
          this.revision++;
        }
      }
      hasPending(conversationId) {
        return conversationId === void 0 ? this.pending.length > 0 : this.pending.some(wakeup => wakeup.conversationId === conversationId);
      }
      hasPendingMatching(conversationId, predicate) {
        return this.pending.some(wakeup => wakeup.conversationId === conversationId && predicate(wakeup.payload));
      }
      getPendingCount() {
        return this.pending.length;
      }
      getUnsettledCount() {
        return this.acceptedKeys.size;
      }
      getRevision() {
        return this.revision;
      }
    };
    LEGACY_LOCAL_WAKEUP_CONVERSATION_ID = "local";
    InMemoryBackgroundWorkRegistry = class {
      constructor() {
        this.records = new Map();
        this.wakeups = new InMemoryLocalWakeupQueue();
      }
      upsertWork(record3) {
        this.records.set(record3.id, record3);
      }
      clearWork(id) {
        const deleted = this.records.delete(id);
        this.wakeups.unsuppressId(id);
        return deleted;
      }
      abortWork(id) {
        const record3 = this.records.get(id);
        if (!record3) {
          return false;
        }
        if (record3.abort) {
          record3.abort();
        }
        this.records.delete(id);
        this.wakeups.unsuppressId(id);
        return true;
      }
      hasRunningWork(filter3) {
        for (const record3 of this.records.values()) {
          if (record3.state !== "running") {
            continue;
          }
          if (matchesFilter(record3, filter3)) {
            return true;
          }
        }
        return false;
      }
      abortAllWork(filter3) {
        let aborted2 = 0;
        for (const record3 of [...this.records.values()]) {
          if (!matchesFilter(record3, filter3)) {
            continue;
          }
          if (record3.abort) {
            record3.abort();
          }
          aborted2++;
          this.records.delete(record3.id);
          this.wakeups.unsuppressId(record3.id);
        }
        return aborted2;
      }
      listWork(filter3) {
        const snapshots = [];
        for (const record3 of this.records.values()) {
          if (!matchesFilter(record3, filter3)) {
            continue;
          }
          snapshots.push({
            id: record3.id,
            kind: record3.kind,
            state: record3.state,
            ownerId: record3.ownerId,
            hasAbort: Boolean(record3.abort),
            metadata: record3.metadata
          });
        }
        return snapshots;
      }
      enqueue(wakeup) {
        this.wakeups.enqueue(wakeup);
      }
      pull(conversationId) {
        return this.wakeups.pull(conversationId);
      }
      ack(ids) {
        return this.wakeups.ack(ids);
      }
      nack(ids, opts) {
        this.wakeups.nack(ids, opts);
      }
      suppress(conversationId, id) {
        this.wakeups.suppress(conversationId, id);
      }
      enqueueCompletion(item) {
        this.enqueue({
          conversationId: LEGACY_LOCAL_WAKEUP_CONVERSATION_ID,
          id: item.taskId,
          payload: item,
          source: item.kind
        });
      }
      drainCompletions() {
        const wakeups = this.wakeups.pullAll();
        this.ack(wakeups.map(wakeup => wakeup.id));
        return wakeups.map(wakeup => wakeup.payload);
      }
      hasPendingCompletions(conversationId) {
        return this.wakeups.hasPending(conversationId);
      }
      markAwaitedCompletion(taskId) {
        this.suppress(LEGACY_LOCAL_WAKEUP_CONVERSATION_ID, taskId);
      }
      getWakeupRevision() {
        return this.wakeups.getRevision();
      }
    };
  }
});
var canvasDiagnosticsExecutorResource;
var init_canvas_diagnostics = __esm({
  "../agent-exec/dist/canvas-diagnostics.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    canvasDiagnosticsExecutorResource = createResource(RESOURCE_NAMES.canvasDiagnosticsExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("canvasDiagnosticsArgs"), createClientDeserializer("canvasDiagnosticsResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("canvasDiagnosticsArgs"), createClientSerializer("canvasDiagnosticsResult")));
    });
  }
});
var init_common = __esm({
  "../agent-exec/dist/common.js"() {
    "use strict";
  }
});
function summarizeComputerUseActions(actions) {
  const actionCounts = {
    mouse_move: 0,
    click: 0,
    mouse_down: 0,
    mouse_up: 0,
    drag: 0,
    scroll: 0,
    type: 0,
    key: 0,
    wait: 0,
    screenshot: 0,
    cursor_position: 0
  };
  for (const action of actions) {
    switch (action.action.case) {
      case "mouseMove":
        actionCounts.mouse_move += 1;
        break;
      case "click":
        actionCounts.click += 1;
        break;
      case "mouseDown":
        actionCounts.mouse_down += 1;
        break;
      case "mouseUp":
        actionCounts.mouse_up += 1;
        break;
      case "drag":
        actionCounts.drag += 1;
        break;
      case "scroll":
        actionCounts.scroll += 1;
        break;
      case "type":
        actionCounts.type += 1;
        break;
      case "key":
        actionCounts.key += 1;
        break;
      case "wait":
        actionCounts.wait += 1;
        break;
      case "screenshot":
        actionCounts.screenshot += 1;
        break;
      case "cursorPosition":
        actionCounts.cursor_position += 1;
        break;
      case void 0:
        break;
    }
  }
  return {
    actionCount: actions.length,
    actionCounts
  };
}
var computerUseExecutorResource;
var init_computer_use = __esm({
  "../agent-exec/dist/computer-use.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    computerUseExecutorResource = createResource(RESOURCE_NAMES.computerUseExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("computerUseArgs"), createClientDeserializer("computerUseResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("computerUseArgs"), createClientSerializer("computerUseResult")));
    });
  }
});
var conversationSearchExecutorResource;
var init_conversation_search = __esm({
  "../agent-exec/dist/conversation-search.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    conversationSearchExecutorResource = createResource(RESOURCE_NAMES.conversationSearchExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("conversationSearchArgs"), createClientDeserializer("conversationSearchResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("conversationSearchArgs"), createClientSerializer("conversationSearchResult")));
    });
  }
});
var deleteExecutorResource;
var init_delete = __esm({
  "../agent-exec/dist/delete.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    deleteExecutorResource = createResource(RESOURCE_NAMES.deleteExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("deleteArgs"), createClientDeserializer("deleteResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("deleteArgs"), createClientSerializer("deleteResult")));
    });
  }
});
var diagnosticsExecutorResource;
var init_diagnostics2 = __esm({
  "../agent-exec/dist/diagnostics.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    diagnosticsExecutorResource = createResource(RESOURCE_NAMES.diagnosticsExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("diagnosticsArgs"), createClientDeserializer("diagnosticsResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("diagnosticsArgs"), createClientSerializer("diagnosticsResult")));
    });
  }
});
var execConversationIdKey, execRequestIdKey, execBrowserOperationSourceKey;
var init_exec_metadata = __esm({
  "../agent-exec/dist/exec-metadata.js"() {
    "use strict";

    init_dist();
    execConversationIdKey = createKey(Symbol("execConversationId"), void 0);
    execRequestIdKey = createKey(Symbol("execRequestId"), void 0);
    execBrowserOperationSourceKey = createKey(Symbol("execBrowserOperationSource"), void 0);
  }
});
var init_execution_timing = __esm({
  "../agent-exec/dist/execution-timing.js"() {
    "use strict";
  }
});
var fetchExecutorResource;
var init_fetch = __esm({
  "../agent-exec/dist/fetch.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    fetchExecutorResource = createResource(RESOURCE_NAMES.fetchExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("fetchArgs"), createClientDeserializer("fetchResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("fetchArgs"), createClientSerializer("fetchResult")));
    });
  }
});
var gitDiffExecutorResource;
var init_git_diff2 = __esm({
  "../agent-exec/dist/git-diff.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    gitDiffExecutorResource = createResource(RESOURCE_NAMES.gitDiffExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("gitDiffRequest"), createClientDeserializer("gitDiffResponse")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("gitDiffRequest"), createClientSerializer("gitDiffResponse")));
    });
  }
});
var grepExecutorResource;
var init_grep = __esm({
  "../agent-exec/dist/grep.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    grepExecutorResource = createResource(RESOURCE_NAMES.grepExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("grepArgs"), createClientDeserializer("grepResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("grepArgs"), createClientSerializer("grepResult")));
    });
  }
});
var HookStep;
var init_hook_step = __esm({
  "../hooks/dist/hook-step.js"() {
    "use strict";

    HookStep = {
      beforeShellExecution: "beforeShellExecution",
      beforeMCPExecution: "beforeMCPExecution",
      afterShellExecution: "afterShellExecution",
      afterMCPExecution: "afterMCPExecution",
      beforeReadFile: "beforeReadFile",
      afterFileEdit: "afterFileEdit",
      beforeTabFileRead: "beforeTabFileRead",
      afterTabFileEdit: "afterTabFileEdit",
      stop: "stop",
      beforeSubmitPrompt: "beforeSubmitPrompt",
      afterAgentResponse: "afterAgentResponse",
      afterAgentThought: "afterAgentThought",
      sessionStart: "sessionStart",
      sessionEnd: "sessionEnd",
      preCompact: "preCompact",
      subagentStart: "subagentStart",
      subagentStop: "subagentStop",
      preToolUse: "preToolUse",
      postToolUse: "postToolUse",
      postToolUseFailure: "postToolUseFailure",
      workspaceOpen: "workspaceOpen"
    };
  }
});
var CLAUDE_EVENT_TO_CURSOR_STEP, CURSOR_STEP_TO_CLAUDE_EVENT, CLAUDE_TOOL_TO_CURSOR_TOOL, UNSUPPORTED_CLAUDE_TOOLS, UNSUPPORTED_CLAUDE_EVENTS;
var init_claude_code_types = __esm({
  "../hooks/dist/claude-code-types.js"() {
    "use strict";

    init_hook_step();
    CLAUDE_EVENT_TO_CURSOR_STEP = {
      PreToolUse: HookStep.preToolUse,
      PermissionRequest: null,
      PostToolUse: HookStep.postToolUse,
      UserPromptSubmit: HookStep.beforeSubmitPrompt,
      Stop: HookStep.stop,
      SubagentStop: HookStep.subagentStop,
      SessionStart: HookStep.sessionStart,
      SessionEnd: HookStep.sessionEnd,
      PreCompact: HookStep.preCompact,
      Notification: null
    };
    CURSOR_STEP_TO_CLAUDE_EVENT = Object.fromEntries(Object.entries(CLAUDE_EVENT_TO_CURSOR_STEP).filter(entry => entry[1] !== null).map(([event, step]) => [step, event]));
    CLAUDE_TOOL_TO_CURSOR_TOOL = {
      Bash: "Shell",
      Read: "Read",
      Write: "Write",
      Edit: "Write",
      Glob: null,
      Grep: "Grep",
      WebFetch: "WebFetch",
      WebSearch: "WebSearch",
      Task: "Task"
    };
    UNSUPPORTED_CLAUDE_TOOLS = ["Glob"];
    UNSUPPORTED_CLAUDE_EVENTS = ["Notification", "PermissionRequest"];
  }
});
function transformToolMatcher(matcher, logger157 = noopLogger) {
  if (!matcher || matcher === "*") {
    return "*";
  }
  const tools = matcher.split("|");
  const transformedTools = [];
  const warnings = [];
  for (const tool of tools) {
    const trimmedTool = tool.trim();
    if (trimmedTool.startsWith("mcp__")) {
      const parts = trimmedTool.split("__");
      if (parts.length >= 3) {
        const toolName = parts.slice(2).join("__");
        transformedTools.push(`MCP:${toolName}`);
        continue;
      }
    }
    const cursorTool = CLAUDE_TOOL_TO_CURSOR_TOOL[trimmedTool];
    if (cursorTool === null) {
      if (UNSUPPORTED_CLAUDE_TOOLS.includes(trimmedTool)) {
        warnings.push(`Tool "${trimmedTool}" is not supported in Cursor and will be ignored`);
      }
      continue;
    }
    if (cursorTool !== void 0) {
      if (!transformedTools.includes(cursorTool)) {
        transformedTools.push(cursorTool);
      }
    } else {
      transformedTools.push(trimmedTool);
    }
  }
  for (const warning of warnings) {
    logger157.warn(warning);
  }
  if (transformedTools.length === 0) {
    return null;
  }
  return transformedTools.join("|");
}
function transformHookScript(claudeScript, matcher) {
  const base = {
    loop_limit: null,
    failClosed: false
  };
  if (matcher && matcher !== "*") {
    base.matcher = matcher;
  }
  if (claudeScript.timeout !== void 0) {
    base.timeout = claudeScript.timeout;
  }
  if (claudeScript.type === "prompt") {
    if (!claudeScript.prompt) {
      return null;
    }
    return {
      type: "prompt",
      prompt: claudeScript.prompt,
      ...base
    };
  }
  if (!claudeScript.command) {
    return null;
  }
  return {
    type: "command",
    command: claudeScript.command,
    ...base
  };
}
function transformHookEntry(entry, event, logger157 = noopLogger) {
  const result = [];
  const usesToolMatcher = event === "PreToolUse" || event === "PostToolUse";
  let effectiveMatcher;
  if (usesToolMatcher) {
    const transformed = transformToolMatcher(entry.matcher, logger157);
    if (transformed === null) {
      logger157.warn(`All tools in matcher "${entry.matcher}" are unsupported, skipping hooks`);
      return [];
    }
    effectiveMatcher = transformed === "*" ? void 0 : transformed;
  } else if (event === "SessionStart" || event === "PreCompact") {
    if (entry.matcher && entry.matcher !== "*" && entry.matcher !== "" && (event === "SessionStart" ? ["startup", "resume", "clear", "compact"].includes(entry.matcher) : ["manual", "auto"].includes(entry.matcher))) {
      logger157.warn(`${event} trigger matcher "${entry.matcher}" is not supported in Cursor, hooks will fire for all triggers`);
    }
    effectiveMatcher = void 0;
  } else {
    effectiveMatcher = void 0;
  }
  for (const claudeScript of entry.hooks) {
    const transformed = transformHookScript(claudeScript, effectiveMatcher);
    if (transformed) {
      result.push(transformed);
    }
  }
  return result;
}
function transformClaudeHooksToConfig(claudeHooks, logger157 = noopLogger) {
  const cursorHooks = {};
  for (const [eventName, entries] of Object.entries(claudeHooks)) {
    const event = eventName;
    if (UNSUPPORTED_CLAUDE_EVENTS.includes(event)) {
      logger157.warn(`Claude Code event "${event}" is not supported in Cursor and will be ignored`);
      continue;
    }
    const cursorStep = CLAUDE_EVENT_TO_CURSOR_STEP[event];
    if (!cursorStep) {
      logger157.warn(`Unknown Claude Code event "${event}", skipping`);
      continue;
    }
    const scripts = [];
    if (Array.isArray(entries)) {
      for (const entry of entries) {
        const transformedScripts = transformHookEntry(entry, event, logger157);
        scripts.push(...transformedScripts);
      }
    } else if (entries !== void 0) {
      logger157.warn(`Claude Code event "${event}" has invalid value (expected array), skipping`);
    }
    if (scripts.length > 0) {
      const existingScripts = cursorHooks[cursorStep] || [];
      cursorHooks[cursorStep] = [...existingScripts, ...scripts];
    }
  }
  return {
    version: 1,
    hooks: cursorHooks
  };
}
function detectHooksSchema(obj) {
  if (typeof obj !== "object" || obj === null) {
    return "unknown";
  }
  const config2 = obj;
  const hooksObj = typeof config2.hooks === "object" && config2.hooks !== null ? config2.hooks : null;
  if (!hooksObj) {
    return "unknown";
  }
  for (const value of Object.values(hooksObj)) {
    if (!Array.isArray(value) || value.length === 0) {
      continue;
    }
    const firstEntry = value[0];
    if (typeof firstEntry !== "object" || firstEntry === null) {
      continue;
    }
    const entry = firstEntry;
    if ("hooks" in entry && Array.isArray(entry.hooks)) {
      return "claude-code";
    }
    if ("command" in entry || "prompt" in entry || "type" in entry) {
      return "cursor";
    }
  }
  return "unknown";
}
var noopLogger;
var init_claude_code_mapper = __esm({
  "../hooks/dist/claude-code-mapper.js"() {
    "use strict";

    init_claude_code_types();
    noopLogger = {
      warn: () => {},
      info: () => {}
    };
  }
});
function extractToolName(step, request3) {
  switch (step) {
    case "beforeShellExecution":
    case "afterShellExecution":
      {
        const shellRequest = request3;
        return shellRequest.command || void 0;
      }
    case "beforeMCPExecution":
    case "afterMCPExecution":
      {
        const mcpRequest = request3;
        return mcpRequest.tool_name ? `MCP:${mcpRequest.tool_name}` : void 0;
      }
    case "beforeReadFile":
      return "Read";
    case "afterFileEdit":
      return "Write";
    case "beforeTabFileRead":
      return "TabRead";
    case "afterTabFileEdit":
      return "TabWrite";
    case "beforeSubmitPrompt":
      return "UserPromptSubmit";
    case "stop":
      return "Stop";
    case "afterAgentResponse":
      return "AgentResponse";
    case "afterAgentThought":
      return "AgentThought";
    case "subagentStart":
      {
        const subagentStartRequest = request3;
        return subagentStartRequest.subagent_type || void 0;
      }
    case "subagentStop":
      {
        const subagentStopRequest = request3;
        return subagentStopRequest.subagent_type || void 0;
      }
    case "preToolUse":
    case "postToolUse":
    case "postToolUseFailure":
      {
        const toolRequest = request3;
        return toolRequest.tool_name || void 0;
      }
    default:
      return void 0;
  }
}
function shouldRunHook(script, toolName) {
  if (!script.matcher || script.matcher === "" || script.matcher === "*") {
    return true;
  }
  if (toolName === void 0) {
    return true;
  }
  try {
    const regex = new RegExp(script.matcher);
    return regex.test(toolName);
  } catch {
    return true;
  }
}
function filterScriptsByMatcher(scripts, toolName) {
  return scripts.filter(script => shouldRunHook(script, toolName));
}
var init_matcher = __esm({
  "../hooks/dist/matcher.js"() {
    "use strict";
  }
});
function validateOptionalString(value, fieldName, errors) {
  if (value !== void 0 && !isString(value)) {
    errors.push(`${fieldName} must be a string if provided`);
  }
}
var isString, isObject, createValidationResult;
var init_base = __esm({
  "../hooks/dist/validators/base.js"() {
    "use strict";

    isString = value => typeof value === "string";
    isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
    createValidationResult = (isValid3, errors = []) => ({
      isValid: isValid3,
      errors
    });
  }
});
var validateBaseHookResponse;
var init_baseHookResponse = __esm({
  "../hooks/dist/validators/baseHookResponse.js"() {
    "use strict";

    init_base();
    validateBaseHookResponse = value => {
      const errors = [];
      if (!isObject(value)) {
        errors.push("Expected an object");
        return createValidationResult(false, errors);
      }
      return createValidationResult(true);
    };
  }
});
var validateAfterAgentResponseResponse;
var init_afterAgentResponseResponse = __esm({
  "../hooks/dist/validators/afterAgentResponseResponse.js"() {
    "use strict";

    init_baseHookResponse();
    validateAfterAgentResponseResponse = value => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      return baseValidation;
    };
  }
});
var validateAfterAgentThoughtResponse;
var init_afterAgentThoughtResponse = __esm({
  "../hooks/dist/validators/afterAgentThoughtResponse.js"() {
    "use strict";

    init_baseHookResponse();
    validateAfterAgentThoughtResponse = value => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      return baseValidation;
    };
  }
});
var validateAfterEditFileResponse;
var init_afterEditFileResponse = __esm({
  "../hooks/dist/validators/afterEditFileResponse.js"() {
    "use strict";

    init_baseHookResponse();
    validateAfterEditFileResponse = value => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      return baseValidation;
    };
  }
});
var validateAfterMCPExecutionResponse;
var init_afterMCPExecutionResponse = __esm({
  "../hooks/dist/validators/afterMCPExecutionResponse.js"() {
    "use strict";

    init_baseHookResponse();
    validateAfterMCPExecutionResponse = value => {
      const base = validateBaseHookResponse(value);
      if (!base.isValid) {
        return base;
      }
      return base;
    };
  }
});
var validateAfterShellExecutionResponse;
var init_afterShellExecutionResponse = __esm({
  "../hooks/dist/validators/afterShellExecutionResponse.js"() {
    "use strict";

    init_baseHookResponse();
    validateAfterShellExecutionResponse = value => {
      const base = validateBaseHookResponse(value);
      if (!base.isValid) {
        return base;
      }
      return base;
    };
  }
});
var validateAfterTabFileEditResponse;
var init_afterTabFileEditResponse = __esm({
  "../hooks/dist/validators/afterTabFileEditResponse.js"() {
    "use strict";

    init_baseHookResponse();
    validateAfterTabFileEditResponse = value => {
      return validateBaseHookResponse(value);
    };
  }
});
var validateBeforeCommandExecutionHookResponse;
var init_beforeCommandExecutionHookResponse = __esm({
  "../hooks/dist/validators/beforeCommandExecutionHookResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validateBeforeCommandExecutionHookResponse = value => {
      const errors = [];
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      if (value.permission !== void 0) {
        const validPermissions = ["allow", "deny", "ask"];
        if (!validPermissions.includes(value.permission)) {
          errors.push(`Invalid permission value. Expected one of: ${validPermissions.join(", ")}, or undefined`);
        }
      }
      if (value.user_message !== void 0 && typeof value.user_message !== "string") {
        errors.push("Invalid user_message value. Expected a string if provided");
      }
      if (value.agent_message !== void 0 && typeof value.agent_message !== "string") {
        errors.push("Invalid agent_message value. Expected a string if provided");
      }
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var validateBeforePromptSubmitResponse;