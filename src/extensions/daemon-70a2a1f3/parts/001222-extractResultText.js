function extractResultText(output) {
  const value = output.result.value;
  if (value !== void 0 && value !== null && typeof value === "object") {
    if ("output" in value && typeof value.output === "string") {
      return value.output;
    }
    if ("error" in value && typeof value.error === "string") {
      return value.error;
    }
    if ("reason" in value && typeof value.reason === "string") {
      return value.reason;
    }
  }
  return "Pi tool returned no result.";
}
function renderPiResult(output) {
  return createStringResult(extractResultText(output), output.result.case === "error");
}
async function renderPiRead(_ctx, output, _props) {
  return renderPiResult(output);
}
async function renderPiBash(_ctx, output, _props) {
  return renderPiResult(output);
}
async function renderPiEdit(_ctx, output, _props) {
  return renderPiResult(output);
}
async function renderPiWrite(_ctx, output, _props) {
  return renderPiResult(output);
}
async function renderPiGrep(_ctx, output, _props) {
  return renderPiResult(output);
}
async function renderPiFind(_ctx, output, _props) {
  return renderPiResult(output);
}
async function renderPiLs(_ctx, output, _props) {
  return renderPiResult(output);
}
function errorText(error3) {
  return error3 instanceof Error ? error3.message : "Unknown Pi tool error";
}
function createToolCall(caseName, value) {
  return new ToolCall({
    tool: {
      case: caseName,
      value
    }
  });
}
function createPiReadTool(resourceAccessor) {
  const executor = resourceAccessor.get(piReadExecutorResource);
  return createZodAgentTool("PI_READ", {
    name: "pi_read",
    descriptionGenerator: () => "Read the contents of a file using pi-compatible semantics.",
    parameters: readSchema,
    execute: withSafeParsedArgs(readSchema, async (parentCtx, interactionHandler, rawArgs, meta) => {
      const env_1 = {
        stack: [],
        error: void 0,
        hasError: false
      };
      try {
        const span = __addDisposableResource110(env_1, createSpan(parentCtx.withName("piReadExecute")), false);
        const args = new PiReadToolArgs({
          path: maybeRedirectWorktriesPath(rawArgs.path),
          offset: rawArgs.offset,
          limit: rawArgs.limit
        });
        const result = await interactionHandler.executeToolCall(span.ctx, createToolCall("piReadToolCall", new PiReadToolCall({
          args
        })), meta.toolCallId, async ctx => {
          const execResult = await executor.execute(ctx, new PiReadExecArgs(args), {
            execId: generateSeededUuid(meta.toolCallId),
            hookContextCollector: meta.hookContextCollector
          });
          return toPiReadToolResult(execResult);
        }, result2 => createToolCall("piReadToolCall", new PiReadToolCall({
          args,
          result: result2
        })), meta.hookContextCollector);
        return result;
      } catch (e_1) {
        env_1.error = e_1;
        env_1.hasError = true;
      } finally {
        __disposeResources110(env_1);
      }
    }, createToolCall("piReadToolCall", new PiReadToolCall())),
    render: renderPiRead,
    serializeError: error3 => createToolCall("piReadToolCall", new PiReadToolCall({
      result: {
        result: {
          case: "error",
          value: new PiReadToolError({
            error: errorText(error3)
          })
        }
      }
    }))
  });
}
function createPiBashTool(resourceAccessor) {
  const executor = resourceAccessor.get(piBashExecutorResource);
  return createZodAgentTool("PI_BASH", {
    name: "pi_bash",
    descriptionGenerator: () => "Execute a bash command using pi-compatible output and timeout semantics.",
    parameters: bashSchema,
    execute: withSafeParsedArgs(bashSchema, async (parentCtx, interactionHandler, rawArgs, meta) => {
      const env_2 = {
        stack: [],
        error: void 0,
        hasError: false
      };
      try {
        const span = __addDisposableResource110(env_2, createSpan(parentCtx.withName("piBashExecute")), false);
        const args = new PiBashToolArgs(rawArgs);
        return await interactionHandler.executeToolCall(span.ctx, createToolCall("piBashToolCall", new PiBashToolCall({
          args
        })), meta.toolCallId, async ctx => toPiBashToolResult(await executor.execute(ctx, new PiBashExecArgs(args), {
          execId: generateSeededUuid(meta.toolCallId),
          hookContextCollector: meta.hookContextCollector
        })), result => createToolCall("piBashToolCall", new PiBashToolCall({
          args,
          result
        })), meta.hookContextCollector);
      } catch (e_2) {
        env_2.error = e_2;
        env_2.hasError = true;
      } finally {
        __disposeResources110(env_2);
      }
    }, createToolCall("piBashToolCall", new PiBashToolCall())),
    render: renderPiBash,
    serializeError: error3 => createToolCall("piBashToolCall", new PiBashToolCall({
      result: {
        result: {
          case: "error",
          value: new PiBashToolError({
            error: errorText(error3)
          })
        }
      }
    }))
  });
}
function createPiEditTool(resourceAccessor) {
  const executor = resourceAccessor.get(piEditExecutorResource);
  return createZodAgentTool("PI_EDIT", {
    name: "pi_edit",
    descriptionGenerator: () => "Edit a single file using pi-compatible exact text replacements.",
    parameters: editSchema,
    execute: withSafeParsedArgs(editSchema, async (parentCtx, interactionHandler, rawArgs, meta) => {
      const env_3 = {
        stack: [],
        error: void 0,
        hasError: false
      };
      try {
        const span = __addDisposableResource110(env_3, createSpan(parentCtx.withName("piEditExecute")), false);
        const args = new PiEditToolArgs({
          path: maybeRedirectWorktriesPath(rawArgs.path),
          edits: rawArgs.edits.map(edit => new PiEditReplacement(edit))
        });
        return await interactionHandler.executeToolCall(span.ctx, createToolCall("piEditToolCall", new PiEditToolCall({
          args
        })), meta.toolCallId, async ctx => toPiEditToolResult(await executor.execute(ctx, new PiEditExecArgs(args), {
          execId: generateSeededUuid(meta.toolCallId),
          hookContextCollector: meta.hookContextCollector
        })), result => createToolCall("piEditToolCall", new PiEditToolCall({
          args,
          result
        })), meta.hookContextCollector);
      } catch (e_3) {
        env_3.error = e_3;
        env_3.hasError = true;
      } finally {
        __disposeResources110(env_3);
      }
    }, createToolCall("piEditToolCall", new PiEditToolCall())),
    render: renderPiEdit,
    serializeError: error3 => createToolCall("piEditToolCall", new PiEditToolCall({
      result: {
        result: {
          case: "error",
          value: new PiEditToolError({
            error: errorText(error3)
          })
        }
      }
    }))
  });
}
function createPiWriteTool(resourceAccessor) {
  const executor = resourceAccessor.get(piWriteExecutorResource);
  return createZodAgentTool("PI_WRITE", {
    name: "pi_write",
    descriptionGenerator: () => "Write content to a file using pi-compatible semantics.",
    parameters: writeSchema,
    execute: withSafeParsedArgs(writeSchema, async (parentCtx, interactionHandler, rawArgs, meta) => {
      const env_4 = {
        stack: [],
        error: void 0,
        hasError: false
      };
      try {
        const span = __addDisposableResource110(env_4, createSpan(parentCtx.withName("piWriteExecute")), false);
        const args = new PiWriteToolArgs({
          path: maybeRedirectWorktriesPath(rawArgs.path),
          content: rawArgs.content
        });
        return await interactionHandler.executeToolCall(span.ctx, createToolCall("piWriteToolCall", new PiWriteToolCall({
          args
        })), meta.toolCallId, async ctx => toPiWriteToolResult(await executor.execute(ctx, new PiWriteExecArgs(args), {
          execId: generateSeededUuid(meta.toolCallId),
          hookContextCollector: meta.hookContextCollector
        })), result => createToolCall("piWriteToolCall", new PiWriteToolCall({
          args,
          result
        })), meta.hookContextCollector);
      } catch (e_4) {
        env_4.error = e_4;
        env_4.hasError = true;
      } finally {
        __disposeResources110(env_4);
      }
    }, createToolCall("piWriteToolCall", new PiWriteToolCall())),
    render: renderPiWrite,
    serializeError: error3 => createToolCall("piWriteToolCall", new PiWriteToolCall({
      result: {
        result: {
          case: "error",
          value: new PiWriteToolError({
            error: errorText(error3)
          })
        }
      }
    }))
  });
}
function createPiGrepTool(resourceAccessor) {
  const executor = resourceAccessor.get(piGrepExecutorResource);
  return createZodAgentTool("PI_GREP", {
    name: "pi_grep",
    descriptionGenerator: () => "Search file contents for a pattern using pi-compatible grep semantics.",
    parameters: grepSchema,
    execute: withSafeParsedArgs(grepSchema, async (parentCtx, interactionHandler, rawArgs, meta) => {
      const env_5 = {
        stack: [],
        error: void 0,
        hasError: false
      };
      try {
        const span = __addDisposableResource110(env_5, createSpan(parentCtx.withName("piGrepExecute")), false);
        const args = new PiGrepToolArgs({
          ...rawArgs,
          path: rawArgs.path ? maybeRedirectWorktriesPath(rawArgs.path) : void 0
        });
        return await interactionHandler.executeToolCall(span.ctx, createToolCall("piGrepToolCall", new PiGrepToolCall({
          args
        })), meta.toolCallId, async ctx => toPiGrepToolResult(await executor.execute(ctx, new PiGrepExecArgs(args), {
          execId: generateSeededUuid(meta.toolCallId),
          hookContextCollector: meta.hookContextCollector
        })), result => createToolCall("piGrepToolCall", new PiGrepToolCall({
          args,
          result
        })), meta.hookContextCollector);
      } catch (e_5) {
        env_5.error = e_5;
        env_5.hasError = true;
      } finally {
        __disposeResources110(env_5);
      }
    }, createToolCall("piGrepToolCall", new PiGrepToolCall())),
    render: renderPiGrep,
    serializeError: error3 => createToolCall("piGrepToolCall", new PiGrepToolCall({
      result: {
        result: {
          case: "error",
          value: new PiGrepToolError({
            error: errorText(error3)
          })
        }
      }
    }))
  });
}
function createPiFindTool(resourceAccessor) {
  const executor = resourceAccessor.get(piFindExecutorResource);
  return createZodAgentTool("PI_FIND", {
    name: "pi_find",
    descriptionGenerator: () => "Search for files by glob pattern using pi-compatible find semantics.",
    parameters: findSchema,
    execute: withSafeParsedArgs(findSchema, async (parentCtx, interactionHandler, rawArgs, meta) => {
      const env_6 = {
        stack: [],
        error: void 0,
        hasError: false
      };
      try {
        const span = __addDisposableResource110(env_6, createSpan(parentCtx.withName("piFindExecute")), false);
        const args = new PiFindToolArgs({
          ...rawArgs,
          path: rawArgs.path ? maybeRedirectWorktriesPath(rawArgs.path) : void 0
        });
        return await interactionHandler.executeToolCall(span.ctx, createToolCall("piFindToolCall", new PiFindToolCall({
          args
        })), meta.toolCallId, async ctx => toPiFindToolResult(await executor.execute(ctx, new PiFindExecArgs(args), {
          execId: generateSeededUuid(meta.toolCallId),
          hookContextCollector: meta.hookContextCollector
        })), result => createToolCall("piFindToolCall", new PiFindToolCall({
          args,
          result
        })), meta.hookContextCollector);
      } catch (e_6) {
        env_6.error = e_6;
        env_6.hasError = true;
      } finally {
        __disposeResources110(env_6);
      }
    }, createToolCall("piFindToolCall", new PiFindToolCall())),
    render: renderPiFind,
    serializeError: error3 => createToolCall("piFindToolCall", new PiFindToolCall({
      result: {
        result: {
          case: "error",
          value: new PiFindToolError({
            error: errorText(error3)
          })
        }
      }
    }))
  });
}
function createPiLsTool(resourceAccessor) {
  const executor = resourceAccessor.get(piLsExecutorResource);
  return createZodAgentTool("PI_LS", {
    name: "pi_ls",
    descriptionGenerator: () => "List directory contents using pi-compatible flat listing semantics.",
    parameters: lsSchema,
    execute: withSafeParsedArgs(lsSchema, async (parentCtx, interactionHandler, rawArgs, meta) => {
      const env_7 = {
        stack: [],
        error: void 0,
        hasError: false
      };
      try {
        const span = __addDisposableResource110(env_7, createSpan(parentCtx.withName("piLsExecute")), false);
        const args = new PiLsToolArgs({
          ...rawArgs,
          path: rawArgs.path ? maybeRedirectWorktriesPath(rawArgs.path) : void 0
        });
        return await interactionHandler.executeToolCall(span.ctx, createToolCall("piLsToolCall", new PiLsToolCall({
          args
        })), meta.toolCallId, async ctx => toPiLsToolResult(await executor.execute(ctx, new PiLsExecArgs(args), {
          execId: generateSeededUuid(meta.toolCallId),
          hookContextCollector: meta.hookContextCollector
        })), result => createToolCall("piLsToolCall", new PiLsToolCall({
          args,
          result
        })), meta.hookContextCollector);
      } catch (e_7) {
        env_7.error = e_7;
        env_7.hasError = true;
      } finally {
        __disposeResources110(env_7);
      }
    }, createToolCall("piLsToolCall", new PiLsToolCall())),
    render: renderPiLs,
    serializeError: error3 => createToolCall("piLsToolCall", new PiLsToolCall({
      result: {
        result: {
          case: "error",
          value: new PiLsToolError({
            error: errorText(error3)
          })
        }
      }
    }))
  });
}
function toPiReadToolResult(result) {
  switch (result.result.case) {
    case "success":
      return new PiReadToolResult({
        result: {
          case: "success",
          value: new PiReadToolSuccess(result.result.value)
        }
      });
    case "error":
      return new PiReadToolResult({
        result: {
          case: "error",
          value: new PiReadToolError(result.result.value)
        }
      });
    default:
      throw new ToolCallError({
        error: "Unknown Pi_read result",
        clientVisibleErrorMessage: "Unknown Pi_read result",
        modelVisibleErrorMessage: "Unknown Pi_read result"
      });
  }
}
function toPiBashToolResult(result) {
  switch (result.result.case) {
    case "success":
      return new PiBashToolResult({
        result: {
          case: "success",
          value: new PiBashToolSuccess(result.result.value)
        }
      });
    case "error":
      return new PiBashToolResult({
        result: {
          case: "error",
          value: new PiBashToolError(result.result.value)
        }
      });
    default:
      throw new Error("Unknown Pi_bash result");
  }
}
function toPiEditToolResult(result) {
  switch (result.result.case) {
    case "success":
      return new PiEditToolResult({
        result: {
          case: "success",
          value: new PiEditToolSuccess(result.result.value)
        }
      });
    case "error":
      return new PiEditToolResult({
        result: {
          case: "error",
          value: new PiEditToolError(result.result.value)
        }
      });
    case "rejected":
      return new PiEditToolResult({
        result: {
          case: "rejected",
          value: new PiEditToolRejected(result.result.value)
        }
      });
    default:
      throw new Error("Unknown Pi_edit result");
  }
}
function toPiWriteToolResult(result) {
  switch (result.result.case) {
    case "success":
      return new PiWriteToolResult({
        result: {
          case: "success",
          value: new PiWriteToolSuccess(result.result.value)
        }
      });
    case "error":
      return new PiWriteToolResult({
        result: {
          case: "error",
          value: new PiWriteToolError(result.result.value)
        }
      });
    case "rejected":
      return new PiWriteToolResult({
        result: {
          case: "rejected",
          value: new PiWriteToolRejected(result.result.value)
        }
      });
    default:
      throw new Error("Unknown Pi_write result");
  }
}
function toPiGrepToolResult(result) {
  switch (result.result.case) {
    case "success":
      return new PiGrepToolResult({
        result: {
          case: "success",
          value: new PiGrepToolSuccess(result.result.value)
        }
      });
    case "error":
      return new PiGrepToolResult({
        result: {
          case: "error",
          value: new PiGrepToolError(result.result.value)
        }
      });
    default:
      throw new Error("Unknown Pi_grep result");
  }
}
function toPiFindToolResult(result) {
  switch (result.result.case) {
    case "success":
      return new PiFindToolResult({
        result: {
          case: "success",
          value: new PiFindToolSuccess(result.result.value)
        }
      });
    case "error":
      return new PiFindToolResult({
        result: {
          case: "error",
          value: new PiFindToolError(result.result.value)
        }
      });
    default:
      throw new Error("Unknown Pi_find result");
  }
}
function toPiLsToolResult(result) {
  switch (result.result.case) {
    case "success":
      return new PiLsToolResult({
        result: {
          case: "success",
          value: new PiLsToolSuccess(result.result.value)
        }
      });
    case "error":
      return new PiLsToolResult({
        result: {
          case: "error",
          value: new PiLsToolError(result.result.value)
        }
      });
    default:
      throw new Error("Unknown Pi_ls result");
  }
}
var __addDisposableResource110, __disposeResources110, editReplacementSchema, readSchema, bashSchema, editSchema, writeSchema, grepSchema, findSchema, lsSchema;
var init_pi_tools = __esm({
  "../agent/dist/tools/pi/pi-tools.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_pi_bash_exec_pb();
    init_pi_bash_tool_pb();
    init_pi_edit_exec_pb();
    init_pi_edit_tool_pb();
    init_pi_find_exec_pb();
    init_pi_find_tool_pb();
    init_pi_grep_exec_pb();
    init_pi_grep_tool_pb();
    init_pi_ls_exec_pb();
    init_pi_ls_tool_pb();
    init_pi_read_exec_pb();
    init_pi_read_tool_pb();
    init_pi_write_exec_pb();
    init_pi_write_tool_pb();
    init_zod();
    init_common4();
    init_worktree_paths();
    __addDisposableResource110 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources110 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    editReplacementSchema = external_exports.object({
      oldText: external_exports.string().describe("Exact text for one targeted replacement. It must be unique in the original file and must not overlap with any other edits[].oldText in the same call."),
      newText: external_exports.string().describe("Replacement text for this targeted edit.")
    });
    readSchema = external_exports.object({
      path: external_exports.string().describe("Path to the file to read (relative or absolute)"),
      offset: external_exports.number().optional().describe("Line number to start reading from (1-indexed)"),
      limit: external_exports.number().optional().describe("Maximum number of lines to read")
    });
    bashSchema = external_exports.object({
      command: external_exports.string().describe("Bash command to execute"),
      timeout: external_exports.number().optional().describe("Timeout in seconds (optional, no default timeout)")
    });
    editSchema = external_exports.object({
      path: external_exports.string().describe("Path to the file to edit (relative or absolute)"),
      edits: external_exports.array(editReplacementSchema).describe("One or more targeted replacements.")
    });
    writeSchema = external_exports.object({
      path: external_exports.string().describe("Path to the file to write (relative or absolute)"),
      content: external_exports.string().describe("Content to write to the file")
    });
    grepSchema = external_exports.object({
      pattern: external_exports.string().describe("Search pattern (regex or literal string)"),
      path: external_exports.string().optional().describe("Directory or file to search (default: current directory)"),
      glob: external_exports.string().optional().describe("Filter files by glob pattern, e.g. '*.ts' or '**/*.spec.ts'"),
      ignoreCase: external_exports.boolean().optional().describe("Case-insensitive search (default: false)"),
      literal: external_exports.boolean().optional().describe("Treat pattern as literal string instead of regex (default: false)"),
      context: external_exports.number().optional().describe("Number of lines to show before and after each match (default: 0)"),
      limit: external_exports.number().optional().describe("Maximum number of matches to return (default: 100)")
    });
    findSchema = external_exports.object({
      pattern: external_exports.string().describe("Glob pattern to match files, e.g. '*.ts', '**/*.json', or 'src/**/*.spec.ts'"),
      path: external_exports.string().optional().describe("Directory to search in (default: current directory)"),
      limit: external_exports.number().optional().describe("Maximum number of results (default: 1000)")
    });
    lsSchema = external_exports.object({
      path: external_exports.string().optional().describe("Directory to list (default: current directory)"),
      limit: external_exports.number().optional().describe("Maximum number of entries to return (default: 500)")
    });
  }
});
var init_pi2 = __esm({
  "../agent/dist/tools/pi/index.js"() {
    "use strict";

    init_pi_tools();
  }
});
function createConnectScmToolCall(connectScmTool) {
  return new ToolCall({
    tool: {
      case: "connectScmToolCall",
      value: connectScmTool
    }
  });
}
function createGithubTarget(args) {
  const repository = args.githubRepo ? (() => {
    const [owner, repo] = args.githubRepo.split("/");
    return new ConnectScmGithubRepository({
      owner,
      repo
    });
  })() : void 0;
  return new ConnectScmGithub({
    repository,
    gheApplication: args.gheApplication
  });
}
function createTarget(rawArgs, gheApplication) {
  const instanceId = rawArgs.instance_id?.trim() || void 0;
  switch (rawArgs.provider ?? "github") {
    case "gitlab":
      return {
        case: "gitlab",
        value: new ConnectScmGitlab({
          instanceId
        })
      };
    case "bitbucket":
      return {
        case: "bitbucket",
        value: new ConnectScmBitbucket({
          instanceId
        })
      };
    case "azure_devops":
      return {
        case: "azureDevops",
        value: new ConnectScmAzureDevops()
      };
    case "github":
      return {
        case: "github",
        value: createGithubTarget({
          githubRepo: rawArgs.github_repo,
          gheApplication: instanceId ?? gheApplication
        })
      };
  }
}
function withConnectScmArgs(error3, args) {
  connectScmArgsByError.set(error3, args);
  return error3;
}
function withScmTarget(result, args) {
  const target = args?.target;
  if (target?.case !== void 0) {
    result.scmTarget = formatConnectScmTarget({
      targetCase: target.case,
      instanceId: target.case === "github" ? target.value.gheApplication : target.case === "azureDevops" ? void 0 : target.value.instanceId
    });
  }
  return result;
}
function getConnectScmToolName(allTools) {
  return allTools.CONNECT_SCM?.name ?? "ConnectScm";
}
function resultToString13(result, toolName, label) {
  switch (result.result.case) {
    case "success":
      return `Successfully connected the user's ${label} account. Source-control-dependent features (such as PR review) are now available.`;
    case "error":
      {
        const error3 = result.result.value.error;
        const authorizationWasUnderway = error3.includes(`Connecting ${label} timed out`) || error3.includes(`Connecting ${label} was canceled`);
        const recoveryHint = authorizationWasUnderway ? ` The user may still be completing authorization in their browser; if they later say they finished connecting, call ${toolName} again to re-check (it completes instantly when the connection exists).` : ` If the user says they have connected ${label} since, call ${toolName} again to re-check (it completes instantly when the connection exists).`;
        return `${label} could not be connected: ${error3}. Report the failure and continue without ${label} for this conversation.${recoveryHint}`;
      }
    case "rejected":
      if (isConnectScmPromptedReason(result.result.value.reason)) {
        return `The Connect ${label} card is now in this chat. If the request reached you from another agent, tell that agent in one line that the user needs to open this chat to connect ${label}, since it cannot see the card. If you have not said why ${label} is needed, say it in one line. End your turn without asking anything else. When the user connects, a "Connected ${label}" message arrives: then retry what was blocked once, and if it fails again (including a worker that cannot reach the repository), tell the user what still blocks it instead of retrying. If they skip, "Skipped connecting ${label}" arrives: then continue without ${label} and don't offer again.`;
      }
      return `The user chose to skip connecting ${label}. Don't offer again on your own; only call ${toolName} again if the user explicitly asks. Continue without ${label} for now.`;
    case void 0:
      return `Unknown error while connecting ${label}`;
    default:
      {
        const _exhaustiveCheck = result.result;
        throw new Error(`Unhandled result case: ${String(_exhaustiveCheck)}`);
      }
  }
}
var __addDisposableResource111, __disposeResources111, CONNECT_SCM_PROVIDERS, githubRepoSchema, parametersSchema28, projectCoordinatorParametersSchema, connectScmArgsByError, createConnectScmTool;