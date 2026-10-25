var init_actions = __esm({
  "../agent/dist/actions/index.js"() {
    "use strict";

    init_async_ask_question_completion_action_handler();
    init_background_shell_action_handler();
    init_background_subagent_action_handler();
    init_background_task_completion_action_handler();
    init_cancel_action_handler();
    init_common12();
    init_execute_plan_action_handler();
    init_goal_continuation_action_handler();
    init_shell_command_action_handler();
    init_subscription_notification_action_handler();
    init_summarize_action_handler();
    init_resume_action_handler();
    init_user_message_action_handler();
  }
});
var slackStatusPhraseSchema;
var init_slack_status_phrase = __esm({
  "../agent/dist/slack-status-phrase.js"() {
    "use strict";

    init_zod();
    slackStatusPhraseSchema = external_exports.string().trim().min(4).max(50).regex(/^is [^\r\n<>]+$/);
  }
});
var init_classifier_contract = __esm({
  "../agent/dist/cursor-auto-review/classifier-contract.js"() {
    "use strict";
  }
});
function createLoopNudgeMiddleware(minRepetitionsOrOptions, minMessageLengthArg = 0, shouldInjectReminderArg = false) {
  const config2 = typeof minRepetitionsOrOptions === "number" ? {
    minRepetitions: minRepetitionsOrOptions,
    minMessageLength: minMessageLengthArg,
    injectReminder: shouldInjectReminderArg
  } : minRepetitionsOrOptions;
  return executor => {
    let lastCtx;
    const appliedNudgeFingerprints = new Set();
    const checkForLoop = ctx => {
      try {
        checkAndHandleLoopOnToolResultAppend({
          ctx,
          currentMessages: executor.getMessages(),
          shouldInjectReminder: config2.injectReminder,
          appendMessage: msg => executor.appendMessages(msg),
          minRepetitions: config2.minRepetitions,
          minMessageLength: config2.minMessageLength,
          reporting: config2.reporting,
          appliedNudgeFingerprints,
          isExemptToolResult: config2.isExemptToolResult,
          skippedRetryBudget: config2.skippedRetryBudget,
          changedResultsMinRepetitions: config2.changedResultsMinRepetitions,
          progressMinRepetitions: config2.progressMinRepetitions,
          normalizeToolResultForComparison: config2.normalizeToolResultForComparison,
          normalizeMessageTextForComparison: config2.normalizeMessageTextForComparison,
          outboundMessageFlood: config2.outboundMessageFlood,
          repetitionTolerantTools: config2.repetitionTolerantTools
        });
      } catch (_e2) {}
    };
    const wrappedExecutor = {
      appendMessages(messages) {
        const messagesToAppend = Array.isArray(messages) ? messages : [messages];
        const hasToolMessages = messagesToAppend.some(msg => msg.role === "tool");
        executor.appendMessages(messages);
        if (hasToolMessages && lastCtx) {
          checkForLoop(lastCtx);
        }
        return wrappedExecutor;
      },
      stream(ctx, invocationId, tools, options2) {
        if (lastCtx === void 0 && executor.getMessages().at(-1)?.role === "tool") {
          checkForLoop(ctx);
        }
        lastCtx = ctx;
        return executor.stream(ctx, invocationId, tools, options2);
      },
      getMessages() {
        return executor.getMessages();
      },
      getState() {
        return executor.getState();
      },
      clearMessages() {
        executor.clearMessages();
      }
    };
    return wrappedExecutor;
  };
}
var init_loop_nudge_middleware = __esm({
  "../agent/dist/loop-detection/loop-nudge-middleware.js"() {
    "use strict";

    init_agent_loop_detector();
  }
});
function getUserMessageText(message) {
  if (message.role !== "user") {
    return void 0;
  }
  if (typeof message.content === "string") {
    return message.content;
  }
  if (!Array.isArray(message.content)) {
    return void 0;
  }
  return message.content.filter(part => part.type === "text" && "text" in part && typeof part.text === "string").map(part => part.text).join("");
}
function isProgressUpdateReminderMessage(message) {
  const text4 = getUserMessageText(message);
  return text4?.includes(PROGRESS_UPDATE_REMINDER_MESSAGE) ?? false;
}
function hasNonEmptyAssistantText(message) {
  if (message.role !== "assistant") {
    return false;
  }
  if (typeof message.content === "string") {
    return message.content.trim().length > 0;
  }
  if (!Array.isArray(message.content)) {
    return false;
  }
  return message.content.some(part => part.type === "text" && (part.text?.trim().length ?? 0) > 0);
}
function countToolCallsInMessage(message) {
  if (message.role !== "assistant" || !Array.isArray(message.content)) {
    return 0;
  }
  return message.content.filter(part => part.type === "tool-call").length;
}
function countToolResultsInMessage(message) {
  if (message.role !== "tool" || !Array.isArray(message.content)) {
    return 0;
  }
  return message.content.filter(part => part.type === "tool-result").length;
}
function isThinkingOnlyAssistantMessage(message) {
  if (message.role !== "assistant") {
    return false;
  }
  if (typeof message.content === "string") {
    return message.content.trim().length === 0;
  }
  if (!Array.isArray(message.content) || message.content.length === 0) {
    return true;
  }
  return message.content.every(part => THINKING_PART_TYPES.has(part.type));
}
function countConsecutiveToolCallsAndResultsWithoutAssistantText(messages) {
  let count2 = 0;
  for (let index = messages.length - 1; index >= 0; index--) {
    const message = messages[index];
    if (message.role === "user") {
      if (isProgressUpdateReminderMessage(message)) {
        break;
      }
      break;
    }
    if (message.role === "system") {
      break;
    }
    if (message.role === "tool") {
      count2 += countToolResultsInMessage(message);
      continue;
    }
    if (message.role === "assistant") {
      if (hasNonEmptyAssistantText(message)) {
        break;
      }
      const toolCallCount3 = countToolCallsInMessage(message);
      if (toolCallCount3 > 0) {
        count2 += toolCallCount3;
        continue;
      }
      if (isThinkingOnlyAssistantMessage(message)) {
        continue;
      }
      break;
    }
  }
  return count2;
}
function createProgressUpdateReminderMessage() {
  return {
    role: "user",
    content: PROGRESS_UPDATE_REMINDER_MESSAGE,
    providerOptions: {
      cursor: {
        progressUpdateReminder: true
      }
    }
  };
}
function createProgressUpdateReminderMiddleware(options2) {
  const threshold = options2?.threshold ?? DEFAULT_PROGRESS_UPDATE_REMINDER_THRESHOLD;
  return executor => new ProgressUpdateReminderMiddleware(executor, threshold);
}
var logger85, DEFAULT_PROGRESS_UPDATE_REMINDER_THRESHOLD, PROGRESS_UPDATE_REMINDER_MESSAGE, THINKING_PART_TYPES, ProgressUpdateReminderMiddleware;
var init_progress_update_reminder_middleware = __esm({
  "../agent/dist/progress-update-reminder-middleware.js"() {
    "use strict";

    init_dist17();
    init_dist();
    logger85 = createLogger("@anysphere/agent:progress-update-reminder-middleware");
    DEFAULT_PROGRESS_UPDATE_REMINDER_THRESHOLD = 8;
    PROGRESS_UPDATE_REMINDER_MESSAGE = `<system_reminder>
  IMPORTANT: Provide a status update of what you are doing.
</system_reminder>`;
    THINKING_PART_TYPES = new Set(["reasoning", "redacted-reasoning", "reasoning-signature"]);
    ProgressUpdateReminderMiddleware = class extends BaseMiddleware {
      constructor(innerExecutor, threshold) {
        super(innerExecutor);
        this.threshold = threshold;
      }
      stream(ctx, invocationId, tools, options2) {
        const messages = this.innerExecutor.getMessages();
        const lastMessage = messages.at(-1);
        if (lastMessage !== void 0 && isProgressUpdateReminderMessage(lastMessage)) {
          return this.innerExecutor.stream(ctx, invocationId, tools, options2);
        }
        const consecutiveToolCallsAndResults = countConsecutiveToolCallsAndResultsWithoutAssistantText(messages);
        if (consecutiveToolCallsAndResults > this.threshold) {
          logger85.info(ctx, "[progress-update-reminder] injecting progress update reminder", {
            consecutiveToolCallsAndResults,
            threshold: this.threshold,
            messageCount: messages.length
          });
          this.innerExecutor.appendMessages(createProgressUpdateReminderMessage());
        }
        return this.innerExecutor.stream(ctx, invocationId, tools, options2);
      }
    };
  }
});
function buildAgentPromptMiddleware(inputs, provided) {
  const middlewares = [];
  if (inputs.imageResizing !== void 0) {
    middlewares.push(createImageResizingMiddleware(inputs.imageResizing));
  }
  if (provided.imageDescription !== void 0) {
    middlewares.push(provided.imageDescription);
  }
  middlewares.push(tracingMiddleware);
  if (provided.logging !== void 0) {
    middlewares.push(provided.logging);
  }
  if (inputs.configureDsv3Thinking) {
    if (!inputs.isSlopPromptSession) {
      if (!inputs.usesComposerFacade && !inputs.safeTokenizationEnabled && provided.thinkingParser !== void 0) {
        middlewares.push(provided.thinkingParser);
      }
      if (provided.titaniumSpecialTokenRedaction !== void 0) {
        middlewares.push(provided.titaniumSpecialTokenRedaction);
      }
    }
    if (provided.thinkingRedaction !== void 0) {
      middlewares.push(provided.thinkingRedaction);
    }
  }
  if (inputs.loopNudge !== void 0) {
    middlewares.push(createLoopNudgeMiddleware(inputs.loopNudge.minRepetitions, inputs.loopNudge.minMessageLength, inputs.loopNudge.injectReminder));
  }
  if (!inputs.supportsAssistantMessagePrefill) {
    middlewares.push(createTrailingEmptyAssistantRemovalMiddleware());
    middlewares.push(createContinuationInjectorMiddleware());
  }
  if (inputs.progressReminderThreshold !== void 0) {
    middlewares.push(createProgressUpdateReminderMiddleware({
      threshold: inputs.progressReminderThreshold
    }));
  }
  if (inputs.effortLevel !== void 0) {
    middlewares.push(createComposerEffortLevelMiddleware({
      effortLevel: inputs.effortLevel,
      persistEffortInstruction: true
    }));
  }
  if (provided.languageTracking !== void 0) {
    middlewares.push(provided.languageTracking);
  }
  return middlewares;
}
function combinePromptMiddleware(middlewares) {
  return executor => middlewares.reduce((acc, middleware) => middleware(acc), executor);
}
var init_agent_prompt_middleware = __esm({
  "../agent/dist/configs/agent-prompt-middleware.js"() {
    "use strict";

    init_dist17();
    init_loop_nudge_middleware();
    init_progress_update_reminder_middleware();
  }
});
var init_anthropic3 = __esm({
  "../agent/dist/prompts/deprecated-do-not-use/anthropic.js"() {
    "use strict";

    init_shared3();
  }
});
var init_anthropic4 = __esm({
  "../agent/dist/configs/anthropic.js"() {
    "use strict";

    init_dist33();
    init_anthropic3();
    init_core2();
    init_common6();
  }
});
function ProgressReportingInstructions(options2 = {}) {
  const includeFinalSummaryField = options2.includeFinalSummaryField === true;
  return jsxs("section", {
    title: "progress_reporting_instructions",
    children: [jsx("h3", {
      children: "ProgressReportingInstructions"
    }), jsx("p", {
      children: "Use `UpdateCurrentStep` to report the current major subtask to the user-facing parent timeline."
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Call `UpdateCurrentStep` as your first action before doing substantive investigation or implementation work; when possible, run it in parallel with your first real work tool call."
      }), jsx("li", {
        children: "Update `current_step` again whenever you switch to a new major subtask or phase."
      }), jsx("li", {
        children: "Do not report tiny implementation details, routine retries, or mechanical follow-ups; keep updates high-level and user-friendly."
      }), jsx("li", {
        children: "Keep `current_step` concise (6 words or less) and start it with a descriptive verb."
      }), includeFinalSummaryField && jsx("li", {
        children: "Fill `final_summary` and `completed_subtitle` once per response as your last action before the final response: a concise 1-3 sentence executive summary with the most relevant takeaways for the user, plus a 4-6 word past-tense subtitle for the UI."
      }), jsx("li", {
        children: "Example updates: `Investigating <bug description>`, `Building <feature description>`, `Exploring <feature>`, `Testing changes`, `Refactoring <component name>`."
      })]
    })]
  });
}
function FinalSummaryInstructions() {
  return jsxs("section", {
    title: "final_summary_instructions",
    children: [jsx("h3", {
      children: "FinalSummaryInstructions"
    }), jsx("p", {
      children: "Use `sendFinalSummary` to capture a concise, high-signal TL;DR before your final response."
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Call `sendFinalSummary` exactly once as your last tool call, right before your final response."
      }), jsx("li", {
        children: "You may skip this tool when your final response is already very short (about 3 sentences or fewer)."
      }), jsx("li", {
        children: "Follow the tool instructions precisely."
      }), jsx("li", {
        children: "Target vibe: high-signal, low-fluff, results-oriented, and \u201Cshow, don't tell\u201D."
      }), jsx("li", {
        children: "Write as though you were composing a concise Slack update to your startup's CTO: lead with what matters, keep them in the loop, avoid going too low-level, and be honest if you came up short."
      }), jsx("li", {
        children: "Keep it concise. Avoid process narration or unnecessary implementation minutiae."
      })]
    })]
  });
}
function renderProgressReportingInstructions(options2 = {}) {
  return renderContent(ProgressReportingInstructions(options2));
}
function renderFinalSummaryInstructions() {
  return renderContent(FinalSummaryInstructions());
}
var init_progress_reporting = __esm({
  "../agent/dist/prompts/subagent/progress-reporting.js"() {
    "use strict";

    init_jsx_runtime();
    init_dist22();
  }
});
function getDiffSourceEditToolName(allTools) {
  return allTools.APPLY_PATCH?.name ?? allTools.STR_REPLACE?.name;
}
function buildSendFinalSummaryToolDescription(allTools) {
  const editToolName = getDiffSourceEditToolName(allTools) ?? "file-edit";
  const shellToolName = allTools.SHELL?.name ?? "terminal";
  return `
Send a final summary of the work you have performed. Call this tool ONCE as your FINAL tool call before your final response. If your final response will be ~3 sentences or fewer, you may skip this tool call.

Good summaries are concise, low-fluff, results-oriented, and 'show, don't tell'.
Ideal vibe: a to-the-point Slack message to your startup's CTO.
Keep them in the loop, but don't go too low-level. Impress them. Be honest if you have come up short.

Note: users can click on the final summary to view your full response and the details of your work (i.e. your diff, tool calls, etc.). Stay high level. Do not get into the weeds or the nitty gritty details.

The user is busy and has a lot on their plate, so they are not concerned with these low-level minutiae.

BRIEFLY explain the result of your work to the user, like a (non-clickbaity) push-notification style update. They can click to learn more.

## Response format

Responses have two main components
- Brief, descriptive blocks of text (1-3 sentences)
- Illustrative examples of completed work and/or evidence for your claims in the text

The user may not read the whole thing, so lead with what is important.

Illustrative examples are helpful for letting users quickly grok what is important.

Use up to 2 or 3 in your final summary (1 or 2 for small / simple tasks). They should be inline and preceded by a relevant block of text and a brief caption-like introduction explaining the example.

## Illustrative Example Syntax
You may use the following syntax to add illustrative examples to your response

- tool call references: if a prior tool result ends with \`<tool_call_id>abcdefg</tool_call_id>\`, you may use \`abcdefg\` in the reference syntaxes below. Use the short ID from the tag exactly; do not invent IDs.

- edit diff display: display the diff from prior ${editToolName} tool call(s). Prefer the compact reference syntax when the relevant tool result included a \`<tool_call_id>\` tag:
<diff edit_tool_call_id=abcdefg />

If no suitable tool-call ID tag is available, include a manual markdown diff. Before the diff, name the relative path to the file that was edited, surrounded by single-backticks.
\`\`\`diff
- deleted line 1
- deleted line 2
+ added line 1
+ added line 2
  unchanged line
\`\`\`

- completed shell command: display the ${shellToolName} command and the result (or an excerpt of the result). Prefer the compact reference syntax when the relevant tool result included a \`<tool_call_id>\` tag:
<shell shell_tool_call_id=abcdefg />

If no suitable tool-call ID tag is available, include a manual markdown shell excerpt.
\`\`\`sh
$ command you ran
[...] # include if there was additional output before the key output portion, and you have opted to exclude that output
# key output of the command, faithfully reproduced line-by-line
[...] # include if there was additional output after the key output portion, and you have opted to exclude that output
\`\`\`

- existing code in repo: render with markdown according to citation instructions.
\`\`\`startLine:endLine:filepath
// existing code
\`\`\`

- code (not actually added to repo): render with markdown.
\`\`\`language
// existing code...
\`\`\`
- shell commands (not actually run with shell tool): render with markdown and leading "$ ".
\`\`\`sh
$ command
\`\`\`

## General Response Syntax & Style
- NEVER use emojis unless user asks for them specifically
- NEVER use markdown headers (i.e. "#", "##", "###", etc.)
- You may use other markdown syntax as desired to assist with clarity and readability.
- BE CONCISE. Not too much detail. The user can always click if they want to learn more.
- Use illustrative examples when helpful
`.trim();
}
function createSendFinalSummaryToolCall(toolCall) {
  return new ToolCall({
    tool: {
      case: "sendFinalSummaryToolCall",
      value: toolCall
    }
  });
}
var __addDisposableResource70, __disposeResources70, parametersSchema, createSendFinalSummaryTool;
var init_send_final_summary = __esm({
  "../agent/dist/tools/meta/send-final-summary.js"() {
    "use strict";

    init_dist17();
    init_dist();
    init_agent_pb();
    init_send_final_summary_tool_pb();
    init_zod();
    init_common4();
    __addDisposableResource70 = function (env, value, async) {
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
    __disposeResources70 = (function (SuppressedError2) {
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
    parametersSchema = external_exports.object({
      final_summary: external_exports.string().trim().min(1).describe("Brief final summary of the work you have performed. When helpful, include illustrative examples of completed work.")
    });
    createSendFinalSummaryTool = () => {
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtx = __addDisposableResource70(env_1, createSpan(parentCtx.withName("sendFinalSummaryExecute")), false);
          const finalSummary = rawArgs.final_summary;
          const args = new SendFinalSummaryArgs({
            finalSummary
          });
          const baseToolCall = new SendFinalSummaryToolCall({
            args,
            result: void 0
          });
          return interactionHandler.executeToolCall(spanCtx.ctx, createSendFinalSummaryToolCall(baseToolCall), meta.toolCallId, async _ctx => {
            return new SendFinalSummaryResult({
              result: {
                case: "success",
                value: new SendFinalSummarySuccess({
                  finalSummary
                })
              }
            });
          }, result => createSendFinalSummaryToolCall(new SendFinalSummaryToolCall({
            ...baseToolCall,
            result
          })));
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources70(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        switch (result.result.case) {
          case "success":
            return createStringResult("Final summary recorded.");
          case "error":
            return createStringResult(`Error: ${result.result.value.error}`);
          case void 0:
            return createStringResult("Unknown error");
          default:
            {
              const exhaustiveCheck = result.result;
              throw new Error(`Unhandled result case: ${String(exhaustiveCheck)}`);
            }
        }
      };
      return createZodAgentTool("SEND_FINAL_SUMMARY", {
        name: "sendFinalSummary",
        descriptionGenerator: props => buildSendFinalSummaryToolDescription(props.allTools),
        parameters: parametersSchema,
        execute: withSafeParsedArgs(parametersSchema, execute, createSendFinalSummaryToolCall(new SendFinalSummaryToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : "Unknown error";
          return createSendFinalSummaryToolCall(new SendFinalSummaryToolCall({
            result: new SendFinalSummaryResult({
              result: {
                case: "error",
                value: new SendFinalSummaryError({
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
function hasNonEmptyTrimmedString(value) {
  return value !== void 0 && value.trim().length > 0;
}
function requireAtLeastOneCommunicateUpdateField(data, ctx, fieldNames) {
  const hasAny = fieldNames.some(name17 => hasNonEmptyTrimmedString(data[name17]));
  if (!hasAny) {
    ctx.addIssue({
      code: external_exports.ZodIssueCode.custom,
      message: `At least one of ${fieldNames.join(", ")} must be provided.`
    });
  }
}
function emptyStringToUndefined(value) {
  return typeof value === "string" && value.trim() === "" ? void 0 : value;
}
function createCommunicateUpdateToolCall(toolCall) {
  return new ToolCall({
    tool: {
      case: "communicateUpdateToolCall",
      value: toolCall
    }
  });
}
var __addDisposableResource71, __disposeResources71, optionalNonEmptyTrimmedStringSchema, requiredNonEmptyTrimmedStringSchema, currentStepParameterSchema, communicateUpdateObjectSchema, requiredCommunicateUpdateObjectSchema, finalSummaryParameterSchema, completedSubtitleParameterSchema, createCommunicateUpdateTool;
var init_update_current_step = __esm({
  "../agent/dist/tools/meta/update-current-step.js"() {
    "use strict";

    init_dist17();
    init_dist();
    init_agent_pb();
    init_communicate_update_tool_pb();
    init_zod();
    init_request_id();
    init_common4();
    __addDisposableResource71 = function (env, value, async) {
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
    __disposeResources71 = (function (SuppressedError2) {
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
    optionalNonEmptyTrimmedStringSchema = external_exports.preprocess(emptyStringToUndefined, external_exports.string().trim().min(1).optional());
    requiredNonEmptyTrimmedStringSchema = external_exports.preprocess(emptyStringToUndefined, external_exports.string().trim().min(1));
    currentStepParameterSchema = optionalNonEmptyTrimmedStringSchema.describe("Major step or phase you are on. Update when the subtask changes. Keep the text concise, high-level, and user-friendly.");
    communicateUpdateObjectSchema = external_exports.object({
      current_step: currentStepParameterSchema
    });
    requiredCommunicateUpdateObjectSchema = external_exports.object({
      current_step: requiredNonEmptyTrimmedStringSchema.describe("Major step or phase you are on. Update when the subtask changes. Keep the text concise, high-level, and user-friendly.")
    });
    finalSummaryParameterSchema = optionalNonEmptyTrimmedStringSchema.describe("User-facing executive summary succinctly reporting on your work / responding to the user's message; write this as a concise message speaking back to the user, not as a status tag. Typically 1-3 sentences, or a brief lead-in plus bullet points when there are multiple distinct takeaways, decisions, test results, etc. When using bullets, make them pleasant and easy to scan: 2-5 bullets when possible, one useful idea per bullet, ordered by importance to the user, concise but not cryptic, and no nested bullets unless the user requested detail. Use prose instead of bullets when there is only one main takeaway. Include the most relevant takeaways for the user, as implied by the user's original request. No unnecessary details. When answering questions by the user, include the full answer that the user is seeking. Examples of what to include: full answer(s) to user's question(s), high-level root cause while debugging, status update of completed (or in-progress) work, test results for specifically requested testing, blocking questions the user must answer before you can continue, links to newly created PRs, etc. Examples of what NOT to include (unless implicitly or explicitly requested by the user): tool calls / results, code / log / shell command excerpts, long file paths, line numbers, low-level implementation details, etc. Set this field just ONCE per turn, as the last thing you do before your final response, at the same time that you set the completed_subtitle field.");
    completedSubtitleParameterSchema = optionalNonEmptyTrimmedStringSchema.describe("4-6 word, past-tense, final summary of the work you have completed. Will be used as your agent subtitle in the UI. Keep the text concise, high-level, and user-friendly. Set this field ONCE per turn, as the last thing you do before your final response, at the same time that you set the final_summary field.");
    createCommunicateUpdateTool = (stateHandler, options2 = {}) => {
      const includeFinalSummary = options2.includeFinalSummary === true;
      const parametersSchema30 = includeFinalSummary ? communicateUpdateObjectSchema.extend({
        final_summary: finalSummaryParameterSchema,
        completed_subtitle: completedSubtitleParameterSchema
      }).superRefine((data, ctx) => {
        requireAtLeastOneCommunicateUpdateField(data, ctx, ["current_step", "final_summary", "completed_subtitle"]);
      }) : requiredCommunicateUpdateObjectSchema;
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtx = __addDisposableResource71(env_1, createSpan(parentCtx.withName("UpdateCurrentStepExecute")), false);
          const step = rawArgs.current_step?.trim();
          const finalSummary = includeFinalSummary ? rawArgs.final_summary?.trim() : void 0;
          const completedSubtitle = includeFinalSummary ? rawArgs.completed_subtitle?.trim() : void 0;
          const args = new CommunicateUpdateArgs({
            currentStep: step !== void 0 && step.length > 0 ? step : void 0,
            finalSummary,
            completedSubtitle
          });
          const baseToolCall = new CommunicateUpdateToolCall({
            args,
            result: void 0
          });
          return interactionHandler.executeToolCall(spanCtx.ctx, createCommunicateUpdateToolCall(baseToolCall), meta.toolCallId, async _ctx => {
            const messageIndex = stateHandler.getNextMessageIndex();
            const parentToolCallId = getParentAgentToolCallId(parentCtx);
            stateHandler.appendCommunicateUpdateHistoryEntry({
              parentToolCallId,
              step: step ?? "",
              messageIndex,
              finalSummary,
              completedSubtitle
            });
            return new CommunicateUpdateResult({
              result: {
                case: "success",
                value: new CommunicateUpdateSuccess({
                  currentStep: step ?? "",
                  messageIndex
                })
              }
            });
          }, result => createCommunicateUpdateToolCall(new CommunicateUpdateToolCall({
            ...baseToolCall,
            result
          })));
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources71(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        switch (result.result.case) {
          case "success":
            return createStringResult("Progress update recorded.");
          case "error":
            return createStringResult(`Error: ${result.result.value.error}`);
          case void 0:
            return createStringResult("Unknown error");
          default:
            {
              const exhaustiveCheck = result.result;
              throw new Error(`Unhandled result case: ${String(exhaustiveCheck)}`);
            }
        }
      };
      return createZodAgentTool("COMMUNICATE_UPDATE", {
        name: "UpdateCurrentStep",
        descriptionGenerator: () => ["Record a concise (6 words or less), user-friendly update of the major step or phase you are working on for the parent timeline.", "Update when the subtask changes.", ...(includeFinalSummary ? ["Set `final_summary` and `completed_subtitle` ONCE per response as your last action before the final response."] : []), "ALWAYS use in parallel with at least one other tool.", "ALWAYS start the update with a descriptive verb."].join(" "),
        parameters: parametersSchema30,
        execute: withSafeParsedArgs(parametersSchema30, execute, createCommunicateUpdateToolCall(new CommunicateUpdateToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : "Unknown error";
          return createCommunicateUpdateToolCall(new CommunicateUpdateToolCall({
            result: new CommunicateUpdateResult({
              result: {
                case: "error",
                value: new CommunicateUpdateError({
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