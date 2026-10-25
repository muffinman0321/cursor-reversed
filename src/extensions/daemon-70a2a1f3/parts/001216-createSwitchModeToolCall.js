function createSwitchModeToolCall(switchModeTool) {
  return new ToolCall({
    tool: {
      case: "switchModeToolCall",
      value: switchModeTool
    }
  });
}
function createParametersSchema3(allowedTargetModes) {
  const allowedValuesDescription = allowedTargetModes.map(mode => `'${mode}'`).join(", ");
  return external_exports.preprocess(raw => {
    if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
      return raw;
    }
    const input = raw;
    if (input.target_mode_id === void 0 && typeof input.mode === "string") {
      const {
        mode,
        ...rest
      } = input;
      return reportShim(targetModeIdAlias.applied({
        ...rest,
        target_mode_id: mode
      })).value;
    }
    return input;
  }, external_exports.object({
    target_mode_id: external_exports.string().describe(`The mode to switch to. Allowed values: ${allowedValuesDescription}.`).transform(val => val.trim().toLowerCase()).refine(val => allowedTargetModes.some(allowed => allowed.toLowerCase() === val), {
      message: `target_mode_id must be one of: ${allowedTargetModes.join(", ")}`
    }),
    explanation: external_exports.string().optional().describe("Optional explanation for why the mode switch is requested. This helps the user understand why you're switching modes.")
  }));
}
function resultToString10(result) {
  switch (result.result.case) {
    case "success":
      {
        const success = result.result.value;
        if (success.fromModeId === "") {
          return `Switched composer mode to ${success.toModeId}`;
        }
        return `Switched composer mode from ${success.fromModeId} to ${success.toModeId}`;
      }
    case "error":
      return `Error switching mode: ${result.result.value.error}`;
    case "rejected":
      return `Mode switch was rejected by the user. Do not attempt to switch modes again.`;
    case void 0:
      return "Unknown error";
    default:
      {
        throw new Error(`Unhandled result case: ${result.result}`);
      }
  }
}
function buildSwitchModeConciseContext(allowedTargetModes) {
  const switchableSet = new Set(allowedTargetModes);
  const names3 = SWITCH_MODE_DISPLAY_NAMES.filter(([modeId]) => switchableSet.has(modeId)).map(([, displayName]) => displayName);
  if (names3.length === 0) {
    return void 0;
  }
  const list2 = names3.length === 1 ? names3[0] : names3.length === 2 ? `${names3[0]} and ${names3[1]}` : `${names3.slice(0, -1).join(", ")}, and ${names3[names3.length - 1]}`;
  return `Switch between modes: ${list2}. Proactively consider switching modes for relevant requests.`;
}
var __addDisposableResource101, __disposeResources101, logger103, targetModeIdAlias, SWITCH_MODE_DISPLAY_NAMES, createSwitchModeTool;
var init_switch_mode = __esm({
  "../agent/dist/tools/core/switch-mode.js"() {
    "use strict";

    init_dist7();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_switch_mode_tool_pb();
    init_zod();
    init_mode_processing();
    init_shim();
    init_common4();
    __addDisposableResource101 = function (env, value, async) {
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
    __disposeResources101 = (function (SuppressedError2) {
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
    logger103 = createLogger("@anysphere/agent:switch-mode");
    targetModeIdAlias = defineShim({
      name: "switch_mode_target_alias"
    });
    SWITCH_MODE_DISPLAY_NAMES = [["agent", "Agent"], ["background", "Cloud"], ["plan", "Plan"], ["debug", "Debug"], ["multitask", "Multitask"], ["chat", "Ask"]];
    createSwitchModeTool = options2 => {
      const allowedTargetModes = options2?.targetModes ?? [];
      const parametersSchema30 = createParametersSchema3(allowedTargetModes);
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource101(env_1, createSpan(parentCtx.withName("switchModeExecute")), false);
          const args = new SwitchModeArgs({
            targetModeId: rawArgs.target_mode_id,
            explanation: rawArgs.explanation,
            toolCallId: meta.toolCallId
          });
          const baseToolCall = new SwitchModeToolCall({
            args,
            result: void 0
          });
          const currentMode = meta.stateHandler.mode;
          const fromModeId = currentMode === void 0 ? "" : agentModeToModeId(currentMode);
          const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createSwitchModeToolCall(baseToolCall), meta.toolCallId, async ctx => {
            const response = await querySwitchMode(interactionHandler.listener, ctx, args);
            if (response.result.case === "rejected") {
              throw new ToolCallRejectedError(response.result.value.reason || "User rejected the mode switch");
            }
            return new SwitchModeResult({
              result: {
                case: "success",
                value: new SwitchModeSuccess({
                  fromModeId,
                  toModeId: rawArgs.target_mode_id
                })
              }
            });
          }, result2 => createSwitchModeToolCall(new SwitchModeToolCall({
            ...baseToolCall,
            result: result2
          })));
          if (result.result.case === "success") {
            const newMode = unifiedModeIdToAgentMode(rawArgs.target_mode_id);
            if (newMode !== void 0 && meta.stateHandler.mode !== newMode) {
              logger103.info(spanCtxt.ctx, "Mode switched, updating state", {
                toModeId: rawArgs.target_mode_id,
                newMode
              });
              meta.stateHandler.setMode(newMode);
            }
          }
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources101(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        return createStringResult(resultToString10(result));
      };
      function getDescription6(switchableModes) {
        const switchableSet = new Set(switchableModes);
        function buildModeBlock(modeId, displayName, description4, switchGuidance, examples) {
          if (switchableSet.has(modeId)) {
            return `
### ${displayName} [switchable]
${description4}

**Switch to ${displayName.split(" ")[0]} when:**
${switchGuidance}

**Examples:**
${examples}`;
          } else {
            return `
### ${displayName} (cannot switch to this mode)
${description4}`;
          }
        }
        const modeBlocks = [buildModeBlock("agent", "Agent Mode", "Default implementation mode with full access to all tools for making changes.", `- You have a clear understanding of what to implement
- Planning/debugging is complete and you're ready to code
- The task is straightforward with an obvious implementation
- You've gathered enough context and are ready to execute`, `- After planning: "I've designed the approach, ready to implement" \u2192 Switch to Agent
- After debugging: "Found the bug, it's a null check issue" \u2192 Switch to Agent
- Simple task: User asks to "Add a comment to this function" \u2192 Stay in Agent (no switch needed)`)];
        if (switchableSet.has("background")) {
          modeBlocks.push(buildModeBlock("background", "Cloud Mode", "Runs the agent in the Cloud (background). Useful for long-running work and browser/environment automation.", `- The task likely needs browser automation (Playwright/Cypress/Selenium, UI flows, screenshots)
- The task likely needs environment automation (docker-compose, multi-service integration, emulators/VMs)
- You want the agent to keep running even if the local machine sleeps/closes`, `- User: "Fix this UI flow and run the Playwright tests" \u2192 Switch to Cloud
- User: "Start docker-compose and validate the end-to-end flow" \u2192 Switch to Cloud
- User: "Run unit tests / lint / typecheck" \u2192 Stay in Agent (Cloud not needed)`));
        }
        modeBlocks.push(buildModeBlock("plan", "Plan Mode", "Read-only collaborative mode for designing implementation approaches before coding.", `- The task has multiple valid approaches with significant trade-offs
- Architectural decisions are needed (e.g., "Add caching" - Redis vs in-memory vs file-based)
- The task touches many files or systems (large refactors, migrations)
- Requirements are unclear and you need to explore before understanding scope
- You would otherwise ask multiple clarifying questions`, `- User: "Add user authentication" \u2192 Switch to Plan (session vs JWT, storage, middleware decisions)
- User: "Refactor the database layer" \u2192 Switch to Plan (large scope, architectural impact)
- User: "Make the app faster" \u2192 Switch to Plan (need to profile, multiple optimization strategies)`), buildModeBlock("debug", "Debug Mode", "Systematic troubleshooting mode for investigating bugs, failures, and unexpected behavior with runtime evidence.", `- User reports a bug, error, or unexpected behavior
- Tests are failing and the cause is unclear
- You need to form and test hypotheses about root causes
- The issue requires systematic elimination of possibilities
- ONLY use this mode to debug with runtime evidence (capture logs when the user repros the issue).`, `- User: "The login is broken" \u2192 Switch to Debug (need to reproduce, check logs, trace flow)
- User: "Tests are failing in CI" \u2192 Switch to Debug (systematic investigation needed)
- User: "Why is this returning null?" \u2192 Switch to Debug (need to trace execution path)`));
        if (switchableSet.has("multitask")) {
          modeBlocks.push(buildModeBlock("multitask", "Multitask Mode", "Parallelizes substantial work across asynchronous subagents while keeping quick clarification and light context gathering in the foreground.", `- The request naturally splits into multiple substantial units of work
- You want to keep the user unblocked by delegating long-running or multi-step work
- Foreground work should stay limited to quick questions and light context gathering`, `- User: "Audit these five services in parallel" \u2192 Switch to Multitask
- User: "Implement several independent features across the repo" \u2192 Switch to Multitask
- User: "Add one small helper function" \u2192 Stay in Agent (no need to parallelize)`));
        }
        modeBlocks.push(buildModeBlock("chat", "Ask Mode", "Read-only mode for exploring code and answering questions without making changes.", `- User wants information, not implementation
- The request is purely exploratory or educational
- User explicitly asks you not to make changes
- You need to explain code without modifying it`, `- User: "How does the auth system work?" \u2192 Switch to Ask (explanation only)
- User: "What files handle routing?" \u2192 Switch to Ask (exploration only)
- User: "Don't change anything, just explain this" \u2192 Switch to Ask`));
        return `Switch the interaction mode to better match the current task. Each mode is optimized for a specific type of work.

## When to Switch Modes

Switch modes proactively when:
1. **Task type changes** - User shifts from asking questions to requesting implementation, or vice versa
2. **Complexity emerges** - What seemed simple reveals architectural decisions or multiple approaches
3. **Debugging needed** - An error, bug, or unexpected behavior requires investigation
4. **Planning needed** - The task is large, ambiguous, or has significant trade-offs to discuss
5. **You're stuck** - Multiple attempts without progress suggest a different approach is needed

## When NOT to Switch

Do NOT switch modes for:
- Simple, clear tasks that can be completed quickly in current mode
- Mid-implementation when you're making good progress
- Minor clarifying questions (just ask them)
- Tasks where the current mode is working well

## Available Modes
${modeBlocks.join("\n")}

## Important Notes

- **Be proactive**: Don't wait for the user to ask you to switch modes
- **Explain briefly**: When switching, briefly explain why in your \`explanation\` parameter
- **Don't over-switch**: If the current mode is working, stay in it
- **User approval required**: Mode switches require user consent`;
      }
      const description3 = getDescription6(allowedTargetModes);
      return createZodAgentTool("SWITCH_MODE", {
        name: "SwitchMode",
        contextType: {
          type: "dynamic",
          conciseStaticContext: buildSwitchModeConciseContext(allowedTargetModes)
        },
        descriptionGenerator: _props => description3,
        parameters: parametersSchema30,
        execute: withSafeParsedArgs(parametersSchema30, execute, createSwitchModeToolCall(new SwitchModeToolCall())),
        render: render2,
        serializeError: error3 => {
          if (error3 instanceof ToolCallRejectedError) {
            return createSwitchModeToolCall(new SwitchModeToolCall({
              result: new SwitchModeResult({
                result: {
                  case: "rejected",
                  value: new SwitchModeRejected({
                    reason: error3.message
                  })
                }
              })
            }));
          }
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createSwitchModeToolCall(new SwitchModeToolCall({
            result: new SwitchModeResult({
              result: {
                case: "error",
                value: new SwitchModeError({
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
function createSchemaTowardsModel(version4, options2) {
  if (version4 === "dsv3-1018") {
    return external_exports.object({
      merge: external_exports.boolean().describe("Whether to merge the todos with the existing todos. If true, the todos will be merged into the existing todos based on the id field. You can leave unchanged properties undefined. If false, the new todos will replace the existing todos."),
      todos: external_exports.array(todoItemSchemaTowardsModelDsv3).describe("Array of todo items to write to the workspace")
    });
  }
  if (version4 === "dsv3-1205") {
    return external_exports.object({
      todos: external_exports.array(todoItemSchemaTowardsModelDsv31205).describe("Array of TODO items to update or create"),
      merge: external_exports.boolean().describe("Whether to merge the todos with the existing todos. If true, the todos will be merged into the existing todos based on the id field. You can leave unchanged properties undefined. If false, the new todos will replace the existing todos.")
    });
  }
  if (version4 === "cursor-0226") {
    const todosField2 = external_exports.array(todoItemSchemaTowardsModelDsv31205).describe("Array of TODO items to update or create");
    const todosFieldWithMin2 = options2?.minTodos ? todosField2.min(options2.minTodos) : todosField2;
    return external_exports.object({
      todos: todosFieldWithMin2,
      merge: external_exports.boolean().describe("Whether to merge the todos with the existing todos. If true, the todos will be merged into the existing todos based on the id field. You can leave unchanged properties undefined. If false, the new todos will replace the existing todos.")
    });
  }
  const todosField = external_exports.array(todoItemSchemaTowardsModel).describe("Array of TODO items to update or create");
  const todosFieldWithMin = options2?.minTodos ? todosField.min(options2.minTodos) : todosField;
  const mergeField = external_exports.boolean().describe("Whether to merge the todos with the existing todos. If true, the todos will be merged into the existing todos based on the id field. You can leave unchanged properties undefined. If false, the new todos will replace the existing todos.");
  if (options2?.mergeTodosFirst) {
    return external_exports.object({
      merge: mergeField,
      todos: todosFieldWithMin
    });
  }
  return external_exports.object({
    todos: todosFieldWithMin,
    merge: mergeField
  });
}
function preprocessTodoMerge(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return value;
  }
  if (!("merge" in value) || !Object.hasOwn(value, "merge")) {
    return {
      ...value,
      merge: true
    };
  }
  const merge4 = preprocessLenientBoolean(value.merge);
  return merge4 === value.merge ? value : {
    ...value,
    merge: merge4
  };
}
function renderUpdateTodosSuccessResult(success, promptVersion) {
  let message = "Successfully updated TODOs. Make sure to follow and update your TODO list as you make progress. Cancel and add new TODO tasks as needed when the user makes a correction or follow-up request.";
  if (success.todos.some(t => t.status === TodoStatus.PENDING) && success.todos.every(t => t.status !== TodoStatus.IN_PROGRESS)) {
    message += " No TODOs are marked in-progress, make sure to mark them before starting the next.";
  }
  const finishedTodoCount = success.todos.filter(todo => todo.status === TodoStatus.COMPLETED || todo.status === TodoStatus.CANCELLED).length;
  const needsCleanupReminder = finishedTodoCount > FINISHED_TODO_CLEANUP_REMINDER_THRESHOLD;
  if (promptVersion === "dsv3-1018") {
    const wasMerge = success.wasMerge ?? true;
    if (wasMerge) {
      message += "\n\nHere are the latest contents of your todo list:";
      const todosJson = success.todos.map(t => ({
        id: t.id,
        content: t.content,
        status: todoStatusToString(t.status)
      }));
      message += `
${JSON.stringify(todosJson)}`;
    }
  } else {
    message += `

Here are the latest contents of your todo list:
${success.todos.map(todo => `- **${todoStatusToString(todo.status).toUpperCase()}**: ${todo.content} (id: ${todo.id})`).join("\n")}`;
  }
  const rendered = createStringResult(message);
  return needsCleanupReminder ? appendSystemReminder(rendered, FINISHED_TODO_CLEANUP_REMINDER) : rendered;
}
var __addDisposableResource102, __disposeResources102, FINISHED_TODO_CLEANUP_REMINDER, FINISHED_TODO_CLEANUP_REMINDER_THRESHOLD, todoItemSchemaTowardsModelDsv3, todoItemSchemaTowardsModel, todoItemSchemaTowardsModelDsv31205, todoItemCreateSchemaForParsing, todoItemUpdateSchemaForParsing, strictTodoToolSchemaForParsing, todoToolSchemaForParsing, createUpdateTodosTool;