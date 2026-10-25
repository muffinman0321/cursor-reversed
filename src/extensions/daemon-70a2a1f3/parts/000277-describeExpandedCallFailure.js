function describeExpandedCallFailure(ctx, message, expansion, route) {
  if (!BODY_REJECTION_PATTERN.test(message)) {
    return message;
  }
  expansionOutcomes.increment(ctx, 1, {
    route,
    outcome: "server_rejected_body"
  });
  return `${message}

The request carried ${expansion.bytes} bytes of file contents substituted from ${expansion.paths} "${SYMBOLIC_PATH_ARGUMENT_PREFIX}/abs/path" argument(s), and the server appears to have rejected the request body as too large. Do not retry the same call: pass a smaller file or a range of it, or use a tool that accepts a path or upload instead.`;
}
function describeExpandedFiles(expansion) {
  return expansion.files.map(file => `"${SYMBOLIC_PATH_ARGUMENT_PREFIX}${file.path}" was replaced with the contents of ${file.path} (${file.bytes} bytes) before the call.`).join("\n");
}
function annotateExpandedCallResult(ctx, result, expansion, route) {
  const annotated = result.clone();
  if (annotated.result.case === "success") {
    annotated.result.value.content.push(new McpToolResultContentItem({
      content: {
        case: "text",
        value: new McpTextContent({
          text: describeExpandedFiles(expansion)
        })
      }
    }));
  } else if (annotated.result.case === "error") {
    annotated.result.value.error = describeExpandedCallFailure(ctx, annotated.result.value.error, expansion, route);
  }
  return annotated;
}
var SYMBOLIC_PATH_ARGUMENT_PREFIX, SYMBOLIC_PATH_ARGUMENT_MAX_FILE_BYTES, SYMBOLIC_PATH_ARGUMENTS_MAX_TOTAL_BYTES, SYMBOLIC_PATH_ARGUMENTS_MAX_COUNT, expansionOutcomes, expansionBytes, describeReads, expansionPaths, SymbolicPathReadError, BODY_REJECTION_PATTERN, SymbolicPathExpandingMcpExecutor;
var init_symbolic_path_args = __esm({
  "../agent-exec/dist/symbolic-path-args.js"() {
    "use strict";

    init_dist2();
    init_dist4();
    init_mcp_exec_pb();
    init_read_exec_pb();
    init_dist3();
    init_esm2();
    init_read();
    SYMBOLIC_PATH_ARGUMENT_PREFIX = "$file:";
    SYMBOLIC_PATH_ARGUMENT_MAX_FILE_BYTES = MAX_TEXT_SIZE;
    SYMBOLIC_PATH_ARGUMENTS_MAX_TOTAL_BYTES = 16 * 1024 * 1024;
    SYMBOLIC_PATH_ARGUMENTS_MAX_COUNT = 4;
    expansionOutcomes = createCounter("mcp.symbolic_args.expansion", {
      description: "Outcome of late-binding $file:/abs/path MCP argument expansion at the executor boundary",
      labelNames: ["route", "outcome"]
    });
    expansionBytes = createHistogram("mcp.symbolic_args.bytes", {
      description: "Total bytes substituted into one MCP tool call by $file:/abs/path arguments",
      labelNames: ["route"]
    });
    describeReads = createCounter("mcp.symbolic_args.describe", {
      description: "Per-file $file:/abs/path describe reads: `vm_digest` when the read executor hashed the file where it lives, `outdated_executor` when it returned the text instead (it predates $file: expansion, so the call is refused)",
      labelNames: ["source"]
    });
    expansionPaths = createHistogram("mcp.symbolic_args.paths", {
      description: "Number of distinct $file:/abs/path arguments expanded in one MCP tool call",
      labelNames: ["route"]
    });
    SymbolicPathReadError = class extends Error {
      constructor(failure2) {
        super(failure2.message);
        this.failure = failure2;
      }
    };
    BODY_REJECTION_PATTERN = /\b413\b|payload too large|request entity too large|body.*too large|too large.*body|ECONNRESET|EPIPE|socket hang up|max(?:imum)? (?:body|payload|request|content) (?:size|length)/i;
    SymbolicPathExpandingMcpExecutor = class {
      constructor(inner, getReadExecutor) {
        this.inner = inner;
        this.getReadExecutor = getReadExecutor;
      }
      isBackendRouted(providerIdentifier) {
        return this.inner.isBackendRouted?.(providerIdentifier) ?? false;
      }
      async execute(ctx, args, options2) {
        if (args.symbolicPathArguments.length === 0) {
          return this.inner.execute(ctx, args, options2);
        }
        const outcome = await expandSymbolicPathArguments(ctx, args, {
          route: "local",
          getReadExecutor: this.getReadExecutor
        });
        if (outcome.kind === "none") {
          return this.inner.execute(ctx, args, options2);
        }
        if (outcome.kind === "failed") {
          return outcome.result;
        }
        let result;
        try {
          result = await this.inner.execute(ctx, outcome.expansion.args, options2);
        } catch (error3) {
          if (error3 instanceof Error) {
            error3.message = describeExpandedCallFailure(ctx, error3.message, outcome.expansion, "local");
          }
          throw error3;
        }
        return annotateExpandedCallResult(ctx, result, outcome.expansion, "local");
      }
    };
  }
});
var miniSweAgentBashExecutorResource;
var init_mini_swe_agent_bash = __esm({
  "../agent-exec/dist/mini-swe-agent-bash.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    miniSweAgentBashExecutorResource = createResource(RESOURCE_NAMES.miniSweAgentBashExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("miniSweAgentBashArgs"), createClientDeserializer("miniSweAgentBashResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("miniSweAgentBashArgs"), createClientSerializer("miniSweAgentBashResult")));
    });
  }
});
var piBashExecutorResource;
var init_pi_bash = __esm({
  "../agent-exec/dist/pi-bash.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    piBashExecutorResource = createResource(RESOURCE_NAMES.piBashExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("piBashArgs"), createClientDeserializer("piBashResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piBashArgs"), createClientSerializer("piBashResult")));
    });
  }
});
var piEditExecutorResource;
var init_pi_edit = __esm({
  "../agent-exec/dist/pi-edit.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    piEditExecutorResource = createResource(RESOURCE_NAMES.piEditExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("piEditArgs"), createClientDeserializer("piEditResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piEditArgs"), createClientSerializer("piEditResult")));
    });
  }
});
var piFindExecutorResource;
var init_pi_find = __esm({
  "../agent-exec/dist/pi-find.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    piFindExecutorResource = createResource(RESOURCE_NAMES.piFindExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("piFindArgs"), createClientDeserializer("piFindResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piFindArgs"), createClientSerializer("piFindResult")));
    });
  }
});
var piGrepExecutorResource;
var init_pi_grep = __esm({
  "../agent-exec/dist/pi-grep.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    piGrepExecutorResource = createResource(RESOURCE_NAMES.piGrepExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("piGrepArgs"), createClientDeserializer("piGrepResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piGrepArgs"), createClientSerializer("piGrepResult")));
    });
  }
});
var piLsExecutorResource;
var init_pi_ls = __esm({
  "../agent-exec/dist/pi-ls.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    piLsExecutorResource = createResource(RESOURCE_NAMES.piLsExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("piLsArgs"), createClientDeserializer("piLsResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piLsArgs"), createClientSerializer("piLsResult")));
    });
  }
});
var piReadExecutorResource;
var init_pi_read = __esm({
  "../agent-exec/dist/pi-read.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    piReadExecutorResource = createResource(RESOURCE_NAMES.piReadExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("piReadArgs"), createClientDeserializer("piReadResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piReadArgs"), createClientSerializer("piReadResult")));
    });
  }
});
var piWriteExecutorResource;
var init_pi_write = __esm({
  "../agent-exec/dist/pi-write.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    piWriteExecutorResource = createResource(RESOURCE_NAMES.piWriteExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("piWriteArgs"), createClientDeserializer("piWriteResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piWriteArgs"), createClientSerializer("piWriteResult")));
    });
  }
});
var shellExecutorResource;
var init_shell = __esm({
  "../agent-exec/dist/shell.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    shellExecutorResource = createResource(RESOURCE_NAMES.shellExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("shellArgs"), createClientDeserializer("shellResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("shellArgs"), createClientSerializer("shellResult")));
    });
  }
});
var shellStreamExecutorResource;
var init_shell_stream = __esm({
  "../agent-exec/dist/shell-stream.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    shellStreamExecutorResource = createResource(RESOURCE_NAMES.shellStreamExecutor, execManager => new StreamExecutorResource(execManager, createServerSerializer("shellStreamArgs"), createClientDeserializer("shellStream")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledStreamExecHandler(implementation, createServerDeserializer("shellStreamArgs"), createClientSerializer("shellStream")));
    });
  }
});
var writeExecutorResource;
var init_write = __esm({
  "../agent-exec/dist/write.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    writeExecutorResource = createResource(RESOURCE_NAMES.writeExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("writeArgs"), createClientDeserializer("writeResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("writeArgs"), createClientSerializer("writeResult")));
    });
  }
});
function createReadonlyShellPermissionDenied(errorMessage4, args) {
  return new ShellPermissionDenied({
    command: args.command ?? "",
    workingDirectory: args.workingDirectory ?? "",
    error: errorMessage4,
    isReadonly: true
  });
}
function createReadonlyShellExecutor(errorMessage4) {
  return {
    async execute(_ctx, args) {
      return new ShellResult({
        result: {
          case: "permissionDenied",
          value: createReadonlyShellPermissionDenied(errorMessage4, args)
        }
      });
    }
  };
}
function createReadonlyShellStreamExecutor(errorMessage4) {
  return {
    async *execute(_ctx, args) {
      yield new ShellStream({
        event: {
          case: "permissionDenied",
          value: createReadonlyShellPermissionDenied(errorMessage4, args)
        }
      });
    }
  };
}
function createReadonlyBackgroundShellExecutor(errorMessage4) {
  return {
    async execute(_ctx, args) {
      return new BackgroundShellSpawnResult({
        result: {
          case: "permissionDenied",
          value: createReadonlyShellPermissionDenied(errorMessage4, args)
        }
      });
    }
  };
}
function createReadonlyWriteExecutor(errorMessage4) {
  return {
    async execute(_ctx, args) {
      return new WriteResult({
        result: {
          case: "permissionDenied",
          value: new WritePermissionDenied({
            path: args.path,
            error: errorMessage4,
            isReadonly: true
          })
        }
      });
    }
  };
}
function createReadonlyDeleteExecutor(errorMessage4) {
  return {
    async execute(_ctx, args) {
      return new DeleteResult({
        result: {
          case: "permissionDenied",
          value: new DeletePermissionDenied({
            path: args.path,
            clientVisibleError: errorMessage4,
            isReadonly: true
          })
        }
      });
    }
  };
}
function createReadonlyMcpExecutor(errorMessage4) {
  return {
    async execute(_ctx, args) {
      return new McpResult({
        result: {
          case: "permissionDenied",
          value: new McpPermissionDenied({
            error: `${errorMessage4} Tool: ${args.name}`,
            isReadonly: true
          })
        }
      });
    }
  };
}
function createReadonlyWriteBackgroundShellStdinExecutor(errorMessage4) {
  return {
    async execute(_ctx, _args) {
      return new WriteShellStdinResult({
        result: {
          case: "error",
          value: new WriteShellStdinError({
            error: errorMessage4
          })
        }
      });
    }
  };
}
function buildReadonlyResourceEntries(args) {
  const localEntries = [[writeExecutorResource, createReadonlyWriteExecutor(args.errorMessage)], [deleteExecutorResource, createReadonlyDeleteExecutor(args.errorMessage)], [mcpExecutorResource, createReadonlyMcpExecutor(args.errorMessage)]];
  if (args.wrapShell) {
    localEntries.push([shellExecutorResource, createReadonlyShellExecutor(args.errorMessage)], [shellStreamExecutorResource, createReadonlyShellStreamExecutor(args.errorMessage)], [backgroundShellExecutorResource, createReadonlyBackgroundShellExecutor(args.errorMessage)]);
  }
  if (args.includeWriteBackgroundShellStdin) {
    localEntries.push([writeBackgroundShellInputExecutorResource, createReadonlyWriteBackgroundShellStdinExecutor(args.errorMessage)]);
  }
  return localEntries;
}
function createReadonlyResourceAccessor(baseAccessor, wrapShell) {
  return new CombinedResourceAccessor(baseAccessor, buildReadonlyResourceEntries({
    errorMessage: READONLY_WRITE_ERROR_MESSAGE,
    wrapShell,
    includeWriteBackgroundShellStdin: false
  }));
}
function createListableReadonlyResourceAccessor(baseAccessor) {
  return new ListableCombinedResourceAccessor(baseAccessor, buildReadonlyResourceEntries({
    errorMessage: READONLY_SDK_ERROR_MESSAGE,
    wrapShell: true,
    includeWriteBackgroundShellStdin: true
  }));
}
var READONLY_WRITE_ERROR_MESSAGE, READONLY_SDK_ERROR_MESSAGE;
var init_readonly_resource_accessor = __esm({
  "../agent-exec/dist/readonly-resource-accessor.js"() {
    "use strict";

    init_background_shell_exec_pb();
    init_delete_exec_pb();
    init_mcp_exec_pb();
    init_shell_exec_pb();
    init_write_exec_pb();
    init_background_shell();
    init_delete();
    init_mcp2();
    init_resource_provider();
    init_shell();
    init_shell_stream();
    init_write();
    READONLY_WRITE_ERROR_MESSAGE = "This operation is not allowed in readonly mode. The subagent was launched with readonly: true, which restricts write operations.";
    READONLY_SDK_ERROR_MESSAGE = "This operation is not allowed in readonly mode. The subagent was launched with readonly: true, which restricts shell, write, delete, and MCP operations.";
  }
});
var recordScreenExecutorResource;
var init_record_screen = __esm({
  "../agent-exec/dist/record-screen.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    recordScreenExecutorResource = createResource(RESOURCE_NAMES.recordScreenExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("recordScreenArgs"), createClientDeserializer("recordScreenResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("recordScreenArgs"), createClientSerializer("recordScreenResult")));
    });
  }
});
var requestContextExecutorResource;
var init_request_context = __esm({
  "../agent-exec/dist/request-context.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    requestContextExecutorResource = createResource(RESOURCE_NAMES.requestContextExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("requestContextArgs"), createClientDeserializer("requestContextResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("requestContextArgs"), createClientSerializer("requestContextResult")));
    });
  }
});
function partitionRequestContext(requestContext) {
  const dynamicContext = requestContext.clone();
  dynamicContext.rules = [];
  dynamicContext.nonFileRules = [];
  dynamicContext.cloudRule = void 0;
  dynamicContext.agentSkills = [];
  dynamicContext.skillOptions = void 0;
  dynamicContext.customSubagents = [];
  dynamicContext.tools = [];
  dynamicContext.mcpInstructions = [];
  dynamicContext.mcpFileSystemOptions = void 0;
  dynamicContext.mcpMetaToolOptions = void 0;
  return {
    dynamicContext,
    rules: new RequestContextRulesPart({
      rules: requestContext.rules.map(rule => rule.clone()),
      nonFileRules: requestContext.nonFileRules.map(rule => rule.clone()),
      cloudRule: requestContext.cloudRule
    }),
    skills: new RequestContextSkillsPart({
      agentSkills: requestContext.agentSkills.map(skill => skill.clone()),
      skillOptions: requestContext.skillOptions?.clone()
    }),
    subagents: new RequestContextSubagentsPart({
      customSubagents: requestContext.customSubagents.map(subagent => subagent.clone())
    }),
    mcps: new RequestContextMcpsPart({
      tools: requestContext.tools.map(tool => tool.clone()),
      mcpInstructions: requestContext.mcpInstructions.map(instruction => instruction.clone()),
      mcpFileSystemOptions: requestContext.mcpFileSystemOptions?.clone(),
      mcpMetaToolOptions: requestContext.mcpMetaToolOptions?.clone()
    })
  };
}
var init_request_context_parts = __esm({
  "../agent-exec/dist/request-context-parts.js"() {
    "use strict";

    init_request_context_exec_pb();
  }
});
var shellAllowlistPrecheckExecutorResource;
var init_shell_allowlist_precheck = __esm({
  "../agent-exec/dist/shell-allowlist-precheck.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    init_shell_allowlist_precheck_exec_pb();
    shellAllowlistPrecheckExecutorResource = createResource(RESOURCE_NAMES.shellAllowlistPrecheckExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("shellAllowlistPrecheckArgs"), createClientDeserializer("shellAllowlistPrecheckResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("shellAllowlistPrecheckArgs"), createClientSerializer("shellAllowlistPrecheckResult")));
    });
  }
});
var forceBackgroundShellExecutorResource;
var init_shell_control = __esm({
  "../agent-exec/dist/shell-control.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    forceBackgroundShellExecutorResource = createResource(RESOURCE_NAMES.forceBackgroundShellExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("forceBackgroundShellArgs"), createClientDeserializer("forceBackgroundShellResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("forceBackgroundShellArgs"), createClientSerializer("forceBackgroundShellResult")));
    });
  }
});
function setShellHookApprovalRequirement(args, requirement) {
  if (requirement === void 0) {
    args.hookApprovalRequirement = void 0;
    return;
  }
  args.hookApprovalRequirement = new ShellHookApprovalRequirement(requirement);
}
function getShellHookApprovalRequirement(args) {
  return args.hookApprovalRequirement;
}
function createForcePromptHookApprovalRequirement(reason) {
  return new ShellHookApprovalRequirement({
    kind: ShellHookApprovalRequirement_Kind.FORCE_PROMPT,
    reason
  });
}
function isForcePromptHookApprovalRequirement(requirement) {
  return requirement?.kind === ShellHookApprovalRequirement_Kind.FORCE_PROMPT;
}
var init_shell_hook_approval = __esm({
  "../agent-exec/dist/shell-hook-approval.js"() {
    "use strict";

    init_shell_exec_pb();
  }
});
var smartModeClassifierExecutorResource;
var init_smart_mode_classifier2 = __esm({
  "../agent-exec/dist/smart-mode-classifier.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    init_smart_mode_classifier_exec_pb();
    smartModeClassifierExecutorResource = createResource(RESOURCE_NAMES.smartModeClassifierExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("smartModeClassifierArgs"), createClientDeserializer("smartModeClassifierResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("smartModeClassifierArgs"), createClientSerializer("smartModeClassifierResult")));
    });
  }
});
var ContextInjectionLedger;
var init_context_injection = __esm({
  "../agent-core/dist/conversation-actions/context-injection.js"() {
    "use strict";

    ContextInjectionLedger = class {
      constructor(runId, options2) {
        this.runId = runId;
        this.entries = new Map();
        this.order = [];
        this.runEnded = false;
        this.generateDeliveryBatchId = options2?.generateDeliveryBatchId ?? (() => crypto.randomUUID());
        this.now = options2?.now ?? (() => Date.now());
        this.onStateChange = options2?.onStateChange;
      }
      admit(request3) {
        if (request3.injectionId === "") {
          return {
            kind: "rejected",
            reason: "empty_injection_id"
          };
        }
        const existing = this.entries.get(request3.injectionId);
        if (existing !== void 0) {
          return {
            kind: "duplicate",
            state: existing.state
          };
        }
        if (request3.expectedRunId !== this.runId) {
          return {
            kind: "rejected",
            reason: "run_mismatch"
          };
        }
        if (this.runEnded) {
          if (request3.source === "user") {
            this.record(request3, {
              kind: "queued_for_next_turn"
            });
            return {
              kind: "queued_for_next_turn"
            };
          }
          this.record(request3, {
            kind: "rejected",
            reason: "run_ended"
          });
          return {
            kind: "rejected",
            reason: "run_ended"
          };
        }
        this.record(request3, {
          kind: "queued"
        });
        return {
          kind: "queued"
        };
      }
      cancel(injectionId) {
        const entry = this.entries.get(injectionId);
        if (entry === void 0 || entry.state.kind !== "queued" || entry.claimedBatchId !== void 0) {
          return false;
        }
        this.transition(entry, {
          kind: "cancelled"
        });
        return true;
      }
      claimBatch(source) {
        for (const entry of this.entries.values()) {
          if (entry.source === source && entry.claimedBatchId !== void 0) {
            return void 0;
          }
        }
        const claimable = this.order.map(id => this.entries.get(id)).filter(entry => entry !== void 0 && entry.source === source && entry.state.kind === "queued" && entry.claimedBatchId === void 0);
        if (claimable.length === 0) {
          return void 0;
        }
        const deliveryBatchId = this.generateDeliveryBatchId();
        for (const entry of claimable) {
          entry.claimedBatchId = deliveryBatchId;
        }
        return {
          deliveryBatchId,
          source,
          injections: claimable.map(entry => ({
            injectionId: entry.injectionId,
            payload: entry.payload
          }))
        };
      }
      ackDelivered(deliveryBatchId, step) {
        const deliveredAtMs = this.now();
        for (const entry of this.entries.values()) {
          if (entry.claimedBatchId === deliveryBatchId) {
            entry.claimedBatchId = void 0;
            this.transition(entry, {
              kind: "delivered",
              step,
              deliveryBatchId,
              deliveredAtMs
            });
          }
        }
      }
      ackDeliveredInjection(injectionId, step) {
        const entry = this.entries.get(injectionId);
        if (entry === void 0 || entry.claimedBatchId === void 0) {
          return;
        }
        const deliveryBatchId = entry.claimedBatchId;
        entry.claimedBatchId = void 0;
        this.transition(entry, {
          kind: "delivered",
          step,
          deliveryBatchId,
          deliveredAtMs: this.now()
        });
      }
      failDeliveredInjection(injectionId) {
        const entry = this.entries.get(injectionId);
        if (entry === void 0 || entry.state.kind !== "delivered") {
          return false;
        }
        if (entry.source === "user") {
          this.transition(entry, {
            kind: "queued_for_next_turn"
          });
        } else {
          this.transition(entry, {
            kind: "rejected",
            reason: "run_ended"
          });
        }
        return true;
      }
      retagQueuedUserInjectionsToNextTurn() {
        const converted = [];
        for (const id of this.order) {
          const entry = this.entries.get(id);
          if (entry === void 0 || entry.source !== "user" || entry.state.kind !== "queued" || entry.claimedBatchId !== void 0) {
            continue;
          }
          this.transition(entry, {
            kind: "queued_for_next_turn"
          });
          converted.push(entry.injectionId);
        }
        return converted;
      }
      endRun(options2) {
        const retagClaimed = options2?.retagClaimed ?? true;
        this.runEnded = true;
        for (const entry of this.entries.values()) {
          if (entry.state.kind !== "queued") {
            continue;
          }
          if (!retagClaimed && entry.claimedBatchId !== void 0) {
            continue;
          }
          entry.claimedBatchId = void 0;
          if (entry.source === "user") {
            this.transition(entry, {
              kind: "queued_for_next_turn"
            });
          } else {
            this.transition(entry, {
              kind: "rejected",
              reason: "run_ended"
            });
          }
        }
      }
      getState(injectionId) {
        return this.entries.get(injectionId)?.state;
      }
      oldestPendingAdmittedAtMs(source) {
        for (const id of this.order) {
          const entry = this.entries.get(id);
          if (entry !== void 0 && entry.source === source && entry.state.kind === "queued" && entry.claimedBatchId === void 0 && entry.admittedAtMs !== void 0) {
            return entry.admittedAtMs;
          }
        }
        return void 0;
      }
      pendingCount(source) {
        let count2 = 0;
        for (const entry of this.entries.values()) {
          if (entry.state.kind === "queued" && entry.claimedBatchId === void 0 && (source === void 0 || entry.source === source)) {
            count2++;
          }
        }
        return count2;
      }
      record(request3, state) {
        const entry = {
          injectionId: request3.injectionId,
          source: request3.source,
          payload: request3.payload,
          state,
          ...(state.kind === "queued" ? {
            admittedAtMs: this.now()
          } : {})
        };
        this.entries.set(request3.injectionId, entry);
        this.order.push(request3.injectionId);
        this.onStateChange?.(request3.injectionId, state);
      }
      transition(entry, state) {
        entry.state = state;
        this.onStateChange?.(entry.injectionId, state);
      }
    };
  }
});
var logger9, ControlledConversationActionManager;
var init_controlled3 = __esm({
  "../agent-core/dist/conversation-actions/controlled.js"() {
    "use strict";

    init_dist();
    init_agent_pb();
    init_dist3();
    logger9 = createLogger("ControlledConversationActionManager");
    ControlledConversationActionManager = class {
      get signal() {
        return this.abortController.signal;
      }
      get abortRequested() {
        return this.abortCalled;
      }
      constructor() {
        this.abortCallbacks = [];
        this.abortController = new AbortController();
        this.acceptsActions = true;
        this.disposed = false;
        this.abortStarted = false;
        this.abortCalled = false;
        this.runActive = false;
        this.unprocessedUserMessages = [];
        this.clientStream = createWritableIterable();
      }
      addAbortCallback(callback) {
        this.abortCallbacks.push(callback);
      }
      abort(reason, options2) {
        this.abortCalled = true;
        const alreadyAborted = this.abortController.signal.aborted;
        if (alreadyAborted || this.abortStarted) {
          return;
        }
        const interruptedPendingToolCallResolutions = options2?.interruptedPendingToolCallResolutions;
        this.abortStarted = true;
        if (!this.runActive) {
          this.abortController.abort(reason);
          for (const callback of this.abortCallbacks) {
            callback();
          }
          this.abortCallbacks.length = 0;
          return;
        }
        const abortController = this.abortController;
        const abortCallbacks = [...this.abortCallbacks];
        this.abortCallbacks.length = 0;
        void this.submitConversationAction(new ConversationAction({
          action: {
            case: "cancelAction",
            value: new CancelAction({
              reason,
              interruptedPendingToolCallResolutions
            })
          }
        })).catch(() => void 0).finally(() => {
          abortController.abort(reason);
          for (const callback of abortCallbacks) {
            callback();
          }
          if (this.abortController === abortController) {
            const lateCallbacks = [...this.abortCallbacks];
            this.abortCallbacks.length = 0;
            for (const callback of lateCallbacks) {
              callback();
            }
          }
        });
      }
      async submitConversationAction(conversationAction) {
        if (!this.acceptsActions) {
          throw new WriteIterableClosedError("ControlledConversationActionManager is not accepting actions");
        }
        if (conversationAction.action.case === "userMessageAction") {
          const userMessage = conversationAction.action.value.userMessage;
          if (userMessage) {
            this.unprocessedUserMessages.push(userMessage);
          }
        }
        await this.clientStream.write(conversationAction);
      }
      queueFollowUpUserMessage(userMessage) {
        if (this.disposed || this.abortStarted) {
          throw new WriteIterableClosedError("ControlledConversationActionManager run was aborted or disposed");
        }
        this.unprocessedUserMessages.push(userMessage);
      }
      async enqueueReplayableConversationAction(conversationAction) {
        if (conversationAction.action.case !== "asyncAskQuestionCompletionAction") {
          throw new TypeError("Only asyncAskQuestionCompletionAction can use enqueue acknowledgement");
        }
        if (!this.acceptsActions) {
          throw new WriteIterableClosedError("ControlledConversationActionManager is not accepting actions");
        }
        void this.clientStream.write(conversationAction).catch(() => void 0);
      }
      markMessageAsProcessed(userMessage) {
        this.unprocessedUserMessages = this.unprocessedUserMessages.filter(msg => msg.messageId !== userMessage.messageId);
      }
      requeueMessage(userMessage) {
        if (!this.unprocessedUserMessages.some(msg => msg.messageId === userMessage.messageId)) {
          this.unprocessedUserMessages.unshift(userMessage);
        }
      }
      getUnprocessedUserMessages() {
        return [...this.unprocessedUserMessages];
      }
      hasUnprocessedMessages() {
        return this.unprocessedUserMessages.length > 0;
      }
      close() {
        this.acceptsActions = false;
        this.clientStream.close();
      }
      reopen() {
        if (this.disposed || this.acceptsActions) {
          return;
        }
        this.resetStream();
      }
      resetStream() {
        if (this.disposed) {
          throw new WriteIterableClosedError("ControlledConversationActionManager disposed");
        }
        this.acceptsActions = false;
        this.clientStream.close();
        this.clientStream = createWritableIterable();
        this.acceptsActions = true;
        this.abortController = new AbortController();
        this.abortStarted = false;
        for (const userMessage of this.unprocessedUserMessages) {
          void this.clientStream.write(new ConversationAction({
            action: {
              case: "userMessageAction",
              value: new UserMessageAction({
                userMessage
              })
            }
          })).catch(() => void 0);
        }
      }
      async run(ctx, outputStream) {
        const stream3 = this.clientStream;
        this.runActive = true;
        try {
          for await (const action of stream3) {
            try {
              await outputStream.write(action);
            } catch (error3) {
              logger9.error(ctx, "Error writing conversation action", error3);
            }
          }
        } catch (error3) {
          if (!(error3 instanceof WriteIterableClosedError)) {
            throw error3;
          }
        } finally {
          if (this.clientStream === stream3) {
            this.runActive = false;
          }
        }
      }
      dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        this.abortCallbacks.length = 0;
        this.acceptsActions = false;
        this.clientStream.throw(new WriteIterableClosedError("ControlledConversationActionManager disposed"));
      }
    };
  }
});
function isIntentionalAbortReason(reason) {
  return typeof reason === "object" && reason !== null && "intentional" in reason && reason.intentional === true;
}
var logger10, QUEUE_DEPTH_WARNING_THRESHOLD, PENDING_STEER_FALLBACK_DEADLINE_MS, NoopConversationActionReceiver, ConversationActionMailboxOverflowError, BoundedConversationActionMailbox, RemoteConversationActionManager;