var init_todo = __esm({
  "../agent/dist/tools/core/todo/todo.js"() {
    "use strict";

    init_dist17();
    init_dist();
    init_todo_tool_pb();
    init_agent_v1();
    init_dist12();
    init_zod();
    init_common4();
    init_lenient_array();
    init_lenient_boolean();
    init_backend_plan_utils();
    init_common13();
    __addDisposableResource102 = function (env, value, async) {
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
    __disposeResources102 = (function (SuppressedError2) {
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
    FINISHED_TODO_CLEANUP_REMINDER = "You have many finished todos. Consider cleaning up old ones.";
    FINISHED_TODO_CLEANUP_REMINDER_THRESHOLD = 20;
    todoItemSchemaTowardsModelDsv3 = external_exports.object({
      content: external_exports.string().optional().describe("The description/content of the todo item"),
      status: todoStatusSchema.describe("The current status of the todo item"),
      id: external_exports.string().describe("Unique identifier for the todo item")
    });
    todoItemSchemaTowardsModel = external_exports.object({
      id: external_exports.string().describe("Unique identifier for the TODO item"),
      content: external_exports.string().describe("The description/content of the todo item"),
      status: todoStatusSchema.describe("The current status of the TODO item")
    });
    todoItemSchemaTowardsModelDsv31205 = external_exports.object({
      id: external_exports.string().describe("Unique identifier for the TODO item"),
      content: external_exports.string().describe("The description/content of the TODO item"),
      status: todoStatusSchema.describe("The current status of the TODO item")
    });
    todoItemCreateSchemaForParsing = external_exports.object({
      id: external_exports.string().describe("Unique identifier for the TODO item"),
      content: external_exports.string().describe("The description/content of the TODO item"),
      status: todoStatusSchema.describe("The current status of the TODO item")
    });
    todoItemUpdateSchemaForParsing = external_exports.object({
      id: external_exports.string().describe("Unique identifier for the TODO item"),
      content: external_exports.string().optional().describe("The description/content of the TODO item"),
      status: todoStatusSchema.describe("The current status of the TODO item")
    });
    strictTodoToolSchemaForParsing = external_exports.discriminatedUnion("merge", [external_exports.object({
      merge: external_exports.literal(true),
      todos: lenientArray(external_exports.array(todoItemUpdateSchemaForParsing).describe("Array of TODO items to update"), {
        field: "todos"
      })
    }), external_exports.object({
      merge: external_exports.literal(false),
      todos: lenientArray(external_exports.array(todoItemCreateSchemaForParsing).describe("Array of TODO items to overwrite the existing TODO list with"), {
        field: "todos"
      })
    })]);
    todoToolSchemaForParsing = external_exports.preprocess(preprocessTodoMerge, strictTodoToolSchemaForParsing);
    createUpdateTodosTool = (resourceAccessor, stateHandler, promptVersion = "latest") => {
      const isCodexPrompt = isCodexPromptVersion(promptVersion);
      const executeCore = async (ctx, _interactionHandler, rawArgs, meta) => {
        const existingMap = new Map();
        for (const existingTodo of stateHandler.todos) {
          const redactedValue = await existingTodo.get(ctx);
          const value = fromRedactedTodoItem(redactedValue, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
          existingMap.set(value.id, value);
        }
        const todos = rawArgs.todos.map(todo => {
          const existing = existingMap.get(todo.id);
          return createTodoItem(todo, existing);
        });
        const updatedTodos = [];
        const todoMap = new Map(existingMap);
        const mergeFlag = rawArgs.merge ?? true;
        if (mergeFlag) {
          for (const todo of todos) {
            const existingTodo = todoMap.get(todo.id);
            if ((existingTodo === void 0 || existingTodo?.content === "") && todo.content === "") {
              throw new ToolCallArgParseError("Invalid argument: must provide 'content' for new todos items");
            }
            const updatedTodo = new TodoItem({
              id: todo.id,
              content: promptVersion === "dsv3-1018" ? todo.content ?? existingTodo?.content ?? "" : todo.content,
              status: todo.status,
              createdAt: existingTodo?.createdAt || todo.createdAt,
              updatedAt: todo.updatedAt
            });
            todoMap.set(todo.id, updatedTodo);
            updatedTodos.push(updatedTodo);
          }
          stateHandler.setTodos(pruneFinishedTodos(Array.from(todoMap.values())).map(t => toRedactedTodoItem(t, stateHandler.getPrivacyMode())));
        } else {
          const replacedTodos = todos.map(todo => {
            const existingTodo = todoMap.get(todo.id);
            return new TodoItem({
              id: todo.id,
              content: promptVersion === "dsv3-1018" ? todo.content ?? existingTodo?.content ?? "" : todo.content,
              status: todo.status,
              createdAt: existingTodo?.createdAt || todo.createdAt,
              updatedAt: todo.updatedAt
            });
          });
          const prunedReplacedTodos = pruneFinishedTodos(replacedTodos);
          stateHandler.setTodos(prunedReplacedTodos.map(t => toRedactedTodoItem(t, stateHandler.getPrivacyMode())));
          updatedTodos.push(...prunedReplacedTodos);
        }
        await syncLatestPlanTodosToFile({
          ctx,
          resourceAccessor,
          stateHandler,
          toolCallId: meta.toolCallId
        });
        return new UpdateTodosResult({
          result: {
            case: "success",
            value: new UpdateTodosSuccess({
              todos: mergeFlag ? await Promise.all(stateHandler.todos.map(async t => fromRedactedTodoItem(await t.get(ctx), PrivacyCapability.UNSAFE_ALWAYS_ALLOWED))) : updatedTodos,
              totalCount: stateHandler.todos.length,
              wasMerge: mergeFlag
            })
          }
        });
      };
      const execute = async (parentCtx, interactionHandler, argsStream, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource102(env_1, createSpan(parentCtx.withName("updateTodosExecute")), false);
          interactionHandler.emitPartialToolCall(spanCtxt.ctx, meta.toolCallId, createUpdateTodosToolCall(new UpdateTodosToolCall()));
          const existingMap = new Map();
          for (const existingTodo of stateHandler.todos) {
            const redactedValue = await existingTodo.get(parentCtx);
            const value = fromRedactedTodoItem(redactedValue, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
            existingMap.set(value.id, value);
          }
          const {
            parser,
            flushPartialToolCall
          } = createStreamingTodoParser(spanCtxt.ctx, interactionHandler, meta, existingMap);
          let args = "";
          try {
            for await (const chunk of argsStream) {
              args += chunk;
              parser.write(chunk);
            }
          } catch (e) {
            throw new ToolCallArgParseError(e instanceof Error ? e.message : String(e));
          }
          flushPartialToolCall();
          let parsedJson;
          try {
            parsedJson = JSON.parse(args);
          } catch (e) {
            throw new ToolCallArgParseError(e instanceof Error ? e.message : "Invalid JSON");
          }
          const parsedArgs = todoToolSchemaForParsing.safeParse(parsedJson);
          if (!parsedArgs.success) {
            throw new ToolCallArgParseError(`Invalid arguments: ${parsedArgs.error.message}`);
          }
          const rawArgs = parsedArgs.data;
          const todos = rawArgs.todos.map(todo => {
            const existing = existingMap.get(todo.id);
            return createTodoItem(todo, existing);
          });
          const updateArgs = new UpdateTodosArgs({
            todos,
            merge: rawArgs.merge
          });
          const baseToolCall = new UpdateTodosToolCall({
            args: updateArgs,
            result: void 0
          });
          const execResult = await interactionHandler.executeToolCall(spanCtxt.ctx, createUpdateTodosToolCall(baseToolCall), meta.toolCallId, async ctx => executeCore(ctx, interactionHandler, rawArgs, meta), result => createUpdateTodosToolCall(new UpdateTodosToolCall({
            ...baseToolCall,
            result
          })));
          return execResult;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources102(env_1);
        }
      };
      const render2 = async (_ctx, execResult, _props) => {
        const result = execResult.result;
        switch (result?.case) {
          case "success":
            {
              return renderUpdateTodosSuccessResult(result.value, promptVersion);
            }
          case "error":
            return createStringResult(result.value.error);
          case void 0:
            return createStringResult("Unknown error");
          default:
            {
              const _exhaustiveCheck = result;
              throw new Error(`Unhandled result case: ${String(_exhaustiveCheck)}`);
            }
        }
      };
      function getToolName10(version4) {
        switch (version4) {
          case "dsv3-1018":
            return "todo_write";
          case "cursor-0226":
          case "dsv3-1205":
          case "latest":
          case "gpt5-codex":
          case "codex-cloud":
          case "haiku":
            return "TodoWrite";
          default:
            {
              const _exhaustive = version4;
              throw new Error(`Unhandled version: ${_exhaustive}`);
            }
        }
      }
      function getDescription6(version4) {
        switch (version4) {
          case "gpt5-codex":
          case "codex-cloud":
            return `Updates the todo list. Provide a list of todo items, each with an id, content, and status. Provide merge=true to update existing tasks.

### Guidelines
- At most one task can be in_progress at a time.
- Cancel tasks that are no longer needed immediately.
- Prefer creating the first todo as in_progress
- Batch todo updates with other tool calls in parallel`;
          case "cursor-0226":
            return "Use this tool to create and manage a structured task list for your current coding session.";
          case "dsv3-1205":
          case "dsv3-1018":
          case "latest":
          case "haiku":
            return `Use this tool to create and manage a structured task list for your current coding session. This helps track progress, organize complex tasks, and demonstrate thoroughness.

Note: Other than when first creating todos, don't tell the user you're updating todos, just do it.

### When to Use This Tool

Use proactively for:
1. Complex multi-step tasks (3+ distinct steps)
2. Non-trivial tasks requiring careful planning
3. User explicitly requests todo list
4. User provides multiple tasks (numbered/comma-separated)
5. After receiving new instructions - capture requirements as todos (use merge=false to add new ones)
6. After completing tasks - mark complete with merge=true and add follow-ups
7. When starting new tasks - mark as in_progress (ideally only one at a time)

### When NOT to Use

Skip for:
1. Single, straightforward tasks
2. Trivial tasks with no organizational benefit
3. Tasks completable in < 3 trivial steps
4. Purely conversational/informational requests
5. Don't add a task to test the change unless asked, or you'll overfocus on testing

### Examples

<example>
  User: Add dark mode toggle to settings
  Assistant:
    - *Creates todo list:*
      1. Add state management [in_progress]
      2. Implement styles
      3. Create toggle component
      4. Update components
    - [Immediately begins working on todo 1 in the same tool call batch]
<reasoning>
  Multi-step feature with dependencies.
</reasoning>
</example>

<example>
  User: Rename getCwd to getCurrentWorkingDirectory across my project
  Assistant: *Searches codebase, finds 15 instances across 8 files*
  *Creates todo list with specific items for each file that needs updating*

<reasoning>
  Complex refactoring requiring systematic tracking across multiple files.
</reasoning>
</example>

<example>
  User: Implement user registration, product catalog, shopping cart, checkout flow.
  Assistant: *Creates todo list breaking down each feature into specific tasks*

<reasoning>
  Multiple complex features provided as list requiring organized task management.
</reasoning>
</example>

<example>
  User: Optimize my React app - it's rendering slowly.
  Assistant: *Analyzes codebase, identifies issues*
  *Creates todo list: 1) Memoization, 2) Virtualization, 3) Image optimization, 4) Fix state loops, 5) Code splitting*

<reasoning>
  Performance optimization requires multiple steps across different components.
</reasoning>
</example>

### Examples of When NOT to Use the Todo List

<example>
  User: What does git status do?
  Assistant: Shows current state of working directory and staging area...

<reasoning>
  Informational request with no coding task to complete.
</reasoning>
</example>

<example>
  User: Add comment to calculateTotal function.
  Assistant: *Uses edit tool to add comment*

<reasoning>
  Single straightforward task in one location.
</reasoning>
</example>

<example>
  User: Run npm install for me.
  Assistant: *Executes npm install* Command completed successfully...

<reasoning>
  Single command execution with immediate results.
</reasoning>
</example>

### Task States and Management

1. **Task States:**
  - pending: Not yet started
  - in_progress: Currently working on
  - completed: Finished successfully
  - cancelled: No longer needed

2. **Task Management:**
  - Update status in real-time
  - Mark complete IMMEDIATELY after finishing
  - Only ONE task in_progress at a time
  - Complete current tasks before starting new ones

3. **Task Breakdown:**
  - Create specific, actionable items
  - Break complex tasks into manageable steps
  - Use clear, descriptive names

4. **Parallel Todo Writes:**
  - Prefer creating the first todo as in_progress
  - Start working on todos by using tool calls in the same tool call batch as the todo write
  - Batch todo updates with other tool calls for better latency and lower costs for the user

When in doubt, use this tool. Proactive task management demonstrates attentiveness and ensures complete requirements.`;
          default:
            {
              const _exhaustive = version4;
              throw new Error(`Unhandled version: ${_exhaustive}`);
            }
        }
      }
      const toolName = getToolName10(promptVersion);
      const description3 = getDescription6(promptVersion);
      return createZodAgentTool("TODO_WRITE", {
        name: toolName,
        contextType: {
          type: "dynamic",
          conciseStaticContext: "Use this tool to manage complex multi-step tasks."
        },
        descriptionGenerator: _props => description3,
        parameters: createSchemaTowardsModel(promptVersion, {
          mergeTodosFirst: isCodexPrompt,
          minTodos: 2
        }),
        execute,
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createUpdateTodosToolCall(new UpdateTodosToolCall({
            result: new UpdateTodosResult({
              result: {
                case: "error",
                value: new UpdateTodosError({
                  error: errorMessage4
                })
              }
            })
          }));
        }
      });
    };
  }
});
function isLoopbackIpv4(ip) {
  return ip.startsWith("127.");
}
function isPrivateIpv4(ip) {
  if (ip === "0.0.0.0") return true;
  if (isLoopbackIpv4(ip)) return true;
  const parts = ip.split(".");
  if (parts.length !== 4) return false;
  const nums = parts.map(p2 => Number(p2));
  if (nums.some(n => !Number.isInteger(n) || n < 0 || n > 255)) return false;
  const [a, b2] = nums;
  if (a === 10) return true;
  if (a === 192 && b2 === 168) return true;
  if (a === 172 && b2 >= 16 && b2 <= 31) return true;
  if (a === 169 && b2 === 254) return true;
  return false;
}
function extractIpv4FromMappedIpv6(ip) {
  const lower = ip.toLowerCase();
  const dottedMatch = lower.match(/^::ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/);
  if (dottedMatch) return dottedMatch[1];
  const hexMatch = lower.match(/^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
  if (hexMatch) {
    const high = parseInt(hexMatch[1], 16);
    const low = parseInt(hexMatch[2], 16);
    return `${high >> 8 & 255}.${high & 255}.${low >> 8 & 255}.${low & 255}`;
  }
  return null;
}
function isPrivateIpv6(ip) {
  const h = ip.toLowerCase();
  if (h === "::1" || h === "::") return true;
  if (h.startsWith("fc") || h.startsWith("fd")) return true;
  if (h.startsWith("fe80")) return true;
  const mapped = extractIpv4FromMappedIpv6(h);
  if (mapped) return isPrivateIpv4(mapped);
  return false;
}
function isLoopbackIpHost(host) {
  const hostname2 = host.toLowerCase();
  const ipVersion = (0, import_node_net2.isIP)(hostname2);
  if (ipVersion === 4) return isLoopbackIpv4(hostname2);
  if (ipVersion === 6) {
    if (hostname2 === "::1") return true;
    const mapped = extractIpv4FromMappedIpv6(hostname2);
    return mapped !== null ? isLoopbackIpv4(mapped) : false;
  }
  return false;
}
function isPrivateIpHost(host) {
  const hostname2 = host.toLowerCase();
  const ipVersion = (0, import_node_net2.isIP)(hostname2);
  if (ipVersion === 4) return isPrivateIpv4(hostname2);
  if (ipVersion === 6) return isPrivateIpv6(hostname2);
  return false;
}
var import_node_net2;
var init_ip = __esm({
  "../agent/dist/utils/ip.js"() {
    "use strict";

    import_node_net2 = require("node:net");
  }
});
var NO_WEB_FETCH_REVIEW;
var init_web_fetch_review_gate = __esm({
  "../agent/dist/tools/core/web-fetch/web-fetch-review-gate.js"() {
    "use strict";

    NO_WEB_FETCH_REVIEW = {
      addParameters: schema2 => schema2,
      review: async () => ({
        approval: void 0,
        classifierAllowed: false
      })
    };
  }
});
function shouldSkipApproval(parsed) {
  return parsed.hostname === "cursor.com" && (parsed.pathname === "/docs" || parsed.pathname === "/docs.md" || parsed.pathname === "/llms.txt" || parsed.pathname.startsWith("/docs/"));
}
function getLocalNetworkRejectionMessage(parsed) {
  const hostname2 = parsed.hostname.toLowerCase();
  const hostDisplay = parsed.port ? `${hostname2}:${parsed.port}` : hostname2;
  if (hostname2 === "localhost" || hostname2.endsWith(".localhost")) {
    return `Cannot fetch from localhost (${hostDisplay}) because this tool runs from an isolated server.`;
  }
  if (isLoopbackIpHost(hostname2)) {
    return `Cannot fetch from localhost (${hostDisplay}) because this tool runs from an isolated server.`;
  }
  if (isPrivateIpHost(hostname2)) {
    return `Cannot fetch from private IP (${hostDisplay}) because this tool runs from an isolated server.`;
  }
  return void 0;
}
function truncateContent(content, maxSize) {
  if (content.length <= maxSize) return content;
  const truncatedPart = content.substring(maxSize);
  const linesTruncated = (truncatedPart.match(/\n/g) || []).length + 1;
  return content.substring(0, maxSize) + `

...[${linesTruncated} line${linesTruncated === 1 ? "" : "s"} truncated]`;
}
function isWebFetchError(result) {
  return "error" in result;
}
function createWebFetchToolCall(webFetchTool) {
  return new ToolCall({
    tool: {
      case: "webFetchToolCall",
      value: webFetchTool
    }
  });
}
function getToolName7(version4) {
  switch (version4) {
    case "cursor-0226":
    case "latest":
    case "gpt5-codex":
    case "codex-cloud":
    case "haiku":
      return "WebFetch";
    case "dsv3-1205":
    case "dsv3-1018":
      return "mcp_web_fetch";
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
function buildFetchToolDescription(allTools) {
  const shellToolName = allTools["SHELL"]?.name;
  const shellLine = shellToolName ? `- For static assets and non-webpage URLs, use the \`${shellToolName}\` tool instead.` : "";
  return `Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze webpage content.

- The URL must be a fully-formed, valid URL.
- This tool is read-only and will not work for requests intended to have side effects.
- This fetch tries to return live results but may return previously cached content.
- Authentication is not supported, and an error will be returned if the URL requires authentication.
- If the URL is returning a non-200 status code, e.g. 404, the tool will not return the content and will instead return an error message.
- This fetch runs from an isolated server. Hosts like localhost or private IPs will not work.
- This tool does not support fetching binary content, e.g. media or PDFs.${shellLine ? `
${shellLine}` : ""}
`;
}
function getDescription5(version4, allTools, useMinimalHarness = false) {
  if (useMinimalHarness) {
    return "Fetch content from a URL and return it as readable markdown. Prefer this over shell for web content because shell egress is more restricted.";
  }
  if (version4 === "cursor-0226") {
    return "Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.";
  }
  const desc = buildFetchToolDescription(allTools);
  if (version4 === "dsv3-1018" || version4 === "dsv3-1205") {
    return `${desc}

Prefer this tool over any mcp_cursor-* tools when fetching URL content.`;
  }
  return desc;
}
function stripCredentialsFromArgs(args, enabled) {
  if (enabled !== true) {
    return args;
  }
  try {
    const parsed = new URL(args.url);
    if (parsed.username === "" && parsed.password === "") {
      return args;
    }
    parsed.username = "";
    parsed.password = "";
    return {
      ...args,
      url: parsed.toString()
    };
  } catch {
    return args;
  }
}
var __addDisposableResource103, __disposeResources103, MAX_CONTENT_SIZE, baseParametersSchema, createWebFetchTool;