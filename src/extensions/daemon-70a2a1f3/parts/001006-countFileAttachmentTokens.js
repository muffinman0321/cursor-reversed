function countFileAttachmentTokens(selectedContext) {
  let fileAttachmentTokens = 0;
  let fileAttachmentCount = 0;
  if (!selectedContext) {
    return {
      fileAttachmentTokens,
      fileAttachmentCount
    };
  }
  for (const codeSelection of selectedContext.codeSelections) {
    fileAttachmentTokens += estimateRedactedStringTokenCount(codeSelection.path);
    fileAttachmentTokens += estimateRedactedStringTokenCount(codeSelection.content);
    fileAttachmentCount += 1;
  }
  for (const terminal of selectedContext.terminals) {
    fileAttachmentTokens += estimateRedactedStringTokenCount(terminal.content);
    fileAttachmentTokens += estimateRedactedStringTokenCount(terminal.title);
    fileAttachmentCount += 1;
  }
  for (const terminalSelection of selectedContext.terminalSelections) {
    fileAttachmentTokens += estimateRedactedStringTokenCount(terminalSelection.content);
    fileAttachmentTokens += estimateRedactedStringTokenCount(terminalSelection.title);
    fileAttachmentCount += 1;
  }
  for (const file of selectedContext.files) {
    fileAttachmentTokens += estimateRedactedStringTokenCount(file.path);
    fileAttachmentTokens += estimateRedactedStringTokenCount(file.content);
    fileAttachmentCount += 1;
  }
  for (const folder of selectedContext.folders) {
    fileAttachmentTokens += estimateRedactedStringTokenCount(folder.path);
    if (folder.directoryTree) {
      const unwrappedTree = fromRedactedLsDirectoryTreeNode(folder.directoryTree, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
      fileAttachmentTokens += estimateStringTokenCount(JSON.stringify(unwrappedTree));
    }
    fileAttachmentCount += 1;
  }
  return {
    fileAttachmentTokens,
    fileAttachmentCount
  };
}
function estimateRedactedStringTokenCount(str3) {
  if (!str3 || str3.length === 0) {
    return 0;
  }
  return estimateStringTokenCount(str3.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
}
var init_prompt_token_tracking = __esm({
  "../agent/dist/utils/prompt-token-tracking.js"() {
    "use strict";

    init_dist7();
    init_agent_v1();
    init_dist12();
    init_context_processing();
    init_user_info();
    init_event_tracking();
    init_mcp_metrics();
    init_skill_catalog_budget_metrics();
  }
});
var PromptMessageReadCache;
var init_unwrap_prompt_messages = __esm({
  "../agent/dist/utils/unwrap-prompt-messages.js"() {
    "use strict";

    init_dist12();
    PromptMessageReadCache = class {
      constructor(isEnabled = () => true) {
        this.isEnabled = isEnabled;
        this.unwrappedByRedacted = new WeakMap();
        this.estimates = new WeakMap();
      }
      get tokenEstimates() {
        return this.isEnabled() ? this.estimates : void 0;
      }
      unwrap(messages) {
        if (!this.isEnabled()) {
          return messages.map(m2 => fromRedactedCoreMessage(m2, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
        }
        return messages.map(message => {
          const cached2 = this.unwrappedByRedacted.get(message);
          if (cached2 !== void 0) {
            return cached2;
          }
          const unwrapped = fromRedactedCoreMessage(message, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
          this.unwrappedByRedacted.set(message, unwrapped);
          return unwrapped;
        });
      }
    };
  }
});
function getTurnFailureTelemetrySink(ctx) {
  return ctx.get(turnFailureTelemetrySinkKey);
}
var BOOK_AT_ONCE, turnFailureTelemetrySinkKey;
var init_turn_failure_telemetry = __esm({
  "../agent/dist/utils/turn-failure-telemetry.js"() {
    "use strict";

    init_dist();
    BOOK_AT_ONCE = {
      book: emit2 => emit2()
    };
    turnFailureTelemetrySinkKey = createKey(Symbol.for("@anysphere/agent/turnFailureTelemetrySink"), BOOK_AT_ONCE);
  }
});
function preprocessLenientArray(value, options2) {
  if (typeof value !== "string") {
    return value;
  }
  const repair = repairStringifiedArray(value, options2.field, options2.primitiveItems === true);
  return repair.ok ? reportShim(stringifiedArray.applied(repair.value, {
    log: {
      field: options2.field,
      strategy: repair.strategy
    }
  })).value : value;
}
function lenientArray(schema2, options2) {
  return external_exports.preprocess(value => preprocessLenientArray(value, options2), schema2);
}
var stringifiedArray, parseWholeArray, diagnose, decodeLeadingJsonArray, looksMultiItem, repairStringifiedArray;
var init_lenient_array = __esm({
  "../agent/dist/tools/lenient-array.js"() {
    "use strict";

    init_zod();
    init_shim();
    init_dynamic_tool_argument_repair();
    stringifiedArray = defineShim({
      name: "stringified_array"
    });
    parseWholeArray = text4 => {
      if (namesAKeyTwice(text4)) {
        return void 0;
      }
      try {
        const parsed = JSON.parse(text4);
        return Array.isArray(parsed) ? parsed : void 0;
      } catch {
        return void 0;
      }
    };
    diagnose = text4 => {
      if (namesAKeyTwice(text4)) {
        return "duplicate-key";
      }
      try {
        const parsed = JSON.parse(text4);
        return Array.isArray(parsed) ? "unreachable" : `parsed-as-${typeof parsed}`;
      } catch (error3) {
        const message = error3 instanceof Error ? error3.message : "";
        if (/Unexpected end of (JSON input|data)/.test(message)) {
          return "truncated";
        }
        try {
          const requoted = JSON.parse(text4.replace(/'/g, '"'));
          if (Array.isArray(requoted)) {
            return "python-repr";
          }
        } catch {}
        return "corrupt-json";
      }
    };
    decodeLeadingJsonArray = blob => {
      const start = blob.indexOf("[");
      if (start < 0) {
        return void 0;
      }
      let depth = 0;
      for (const token of jsonTokens(blob, start)) {
        if (token.kind !== "punctuation") {
          continue;
        }
        if (token.char === "[" || token.char === "{") {
          depth++;
        } else if ((token.char === "]" || token.char === "}") && --depth === 0) {
          const value = parseWholeArray(blob.slice(start, token.index + 1));
          return value === void 0 ? void 0 : {
            value,
            rest: blob.slice(token.index + 1)
          };
        }
      }
      return void 0;
    };
    looksMultiItem = scalar => /,\s*\S/.test(scalar) || /\n\s*\S/.test(scalar);
    repairStringifiedArray = (value, field2, itemsArePrimitive) => {
      const trimmed = value.trim();
      if (trimmed === "") {
        return {
          ok: false,
          reason: "empty"
        };
      }
      const direct = parseWholeArray(trimmed);
      if (direct !== void 0) {
        return {
          ok: true,
          value: direct,
          strategy: "clean-json"
        };
      }
      const leaks = [...trimmed.matchAll(leakedParameter)];
      if (leaks.length > 0) {
        const names3 = leaks.map(match2 => match2[1]);
        const mine = leaks.filter(match2 => match2[1] === field2);
        if (mine.length === 1 && names3.every(name17 => name17 === field2)) {
          const inner = parseWholeArray((mine[0]?.[2] ?? "").trim());
          if (inner !== void 0) {
            return {
              ok: true,
              value: inner,
              strategy: "strip-leaked-markup"
            };
          }
        }
        return {
          ok: false,
          reason: `leaked-markup-unrecoverable(${[...new Set(names3)].join("|")})`
        };
      }
      if (itemsArePrimitive && !/^[[{]/.test(trimmed)) {
        if (looksMultiItem(trimmed)) {
          return {
            ok: false,
            reason: "scalar-looks-multi-item"
          };
        }
        if (parseWholeArray(`[${trimmed}]`) === void 0) {
          return {
            ok: true,
            value: [value],
            strategy: "wrap-scalar"
          };
        }
      }
      if (trimmed.startsWith("[")) {
        const leading = decodeLeadingJsonArray(trimmed);
        if (leading !== void 0 && /^[\s,\]}]*$/.test(leading.rest)) {
          return {
            ok: true,
            value: leading.value,
            strategy: "drop-contentless-tail"
          };
        }
      }
      return {
        ok: false,
        reason: diagnose(trimmed)
      };
    };
  }
});
function classifyDegenerateAskQuestion(args) {
  if (args.questions.length === 0) {
    return void 0;
  }
  if (args.questions.some(question => question.prompt.trim().length <= MAX_DEGENERATE_PROMPT_LENGTH)) {
    return "short_prompt";
  }
  if (args.questions.some(question => question.options.length > 0 && question.options.every(option => option.label.trim().length <= 1))) {
    return "single_char_options";
  }
  const title = args.title?.trim() ?? "";
  if (title.length > 0 && title.length <= MAX_DEGENERATE_TITLE_LENGTH) {
    return "short_title";
  }
  return void 0;
}
var MAX_DEGENERATE_PROMPT_LENGTH, MAX_DEGENERATE_TITLE_LENGTH;
var init_degenerate = __esm({
  "../agent/dist/tools/core/ask-question/degenerate.js"() {
    "use strict";

    MAX_DEGENERATE_PROMPT_LENGTH = 5;
    MAX_DEGENERATE_TITLE_LENGTH = 5;
  }
});
function buildPlaceholderAskQuestionModelMessage(askQuestionToolName) {
  return `This question was not shown to the user because it looks like a placeholder. Some tools are no longer direct tools; call GetDynamicTools with namespace "cursor" to see them, and invoke them with CallDynamicTool. If you really need the user's input, call ${askQuestionToolName} again with a real prompt and options.`;
}
function alreadyDeliveredAskQuestionResult() {
  return new AskQuestionResult({
    result: {
      case: "rejected",
      value: new AskQuestionRejected({
        reason: ALREADY_DELIVERED_ASK_QUESTION_REASON
      })
    }
  });
}
function shouldReceiptAskQuestionResult(result) {
  if (result === void 0) {
    return false;
  }
  const resultCase = result.result.case;
  if (resultCase === "success" || resultCase === "error") {
    return true;
  }
  if (resultCase === "rejected") {
    return !isAskQuestionAutoAnswerReason(result.result.value.reason);
  }
  return false;
}
async function hasCompletedAskQuestionInCurrentTurn(ctx, stateHandler) {
  if (stateHandler === void 0 || !("turns" in stateHandler)) {
    return false;
  }
  try {
    const lastTurn = await stateHandler.turns.at(-1)?.get(ctx);
    if (!(lastTurn instanceof AgentConversationTurnHandle)) {
      return false;
    }
    for (const stepRef of lastTurn.steps) {
      const step = await stepRef.get(ctx);
      if (step.message.case !== "toolCall" || step.message.value.tool.case !== "askQuestionToolCall") {
        continue;
      }
      if (step.message.value.tool.value.result !== void 0) {
        return true;
      }
    }
  } catch {
    return false;
  }
  return false;
}
async function hasRejectedPlaceholderAskQuestionInCurrentTurn(ctx, stateHandler) {
  if (stateHandler === void 0 || !("turns" in stateHandler)) {
    return false;
  }
  try {
    const lastTurn = await stateHandler.turns.at(-1)?.get(ctx);
    if (!(lastTurn instanceof AgentConversationTurnHandle)) {
      return false;
    }
    for (const stepRef of lastTurn.steps) {
      const step = await stepRef.get(ctx);
      if (step.message.case !== "toolCall" || step.message.value.tool.case !== "askQuestionToolCall") {
        continue;
      }
      const result = step.message.value.tool.value.result?.result;
      if (result?.case !== "error") {
        continue;
      }
      const errorMessage4 = result.value.errorMessage;
      const errorText2 = typeof errorMessage4 === "string" ? errorMessage4 : errorMessage4.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
      if (errorText2 === PLACEHOLDER_ASK_QUESTION_CLIENT_ERROR_MESSAGE) {
        return true;
      }
    }
  } catch {
    return true;
  }
  return false;
}
function createAskQuestionToolCall(askQuestionTool) {
  return new ToolCall({
    tool: {
      case: "askQuestionToolCall",
      value: askQuestionTool
    }
  });
}
function createParametersSchema() {
  const base = {
    title: external_exports.string().optional().describe("Optional title for the questions form"),
    questions: lenientArray(external_exports.array(questionSchema).min(1).describe("Array of questions to present to the user (minimum 1 required)"), {
      field: "questions"
    })
  };
  return external_exports.object(base);
}
function withPreservedRejectReason(result, reason) {
  if (reason === void 0 || reason.trim().length === 0 || result.result.case !== "rejected") {
    return result;
  }
  result.result.value.reason = reason;
  return result;
}
function formatAskQuestionResultAsString(result, askQuestionToolName = "AskQuestion") {
  switch (result.result.case) {
    case "success":
      {
        const answerDescriptions = result.result.value.answers.map(answer => {
          const hasSelectedOptions = answer.selectedOptionIds.length > 0;
          const freeformText = answer.freeformText?.trim();
          const hasFreeformText = freeformText && freeformText.length > 0;
          if (hasSelectedOptions && hasFreeformText) {
            return `Question ${answer.questionId}: Selected option(s) ${answer.selectedOptionIds.join(", ")}, freeform: ${freeformText}`;
          }
          if (hasFreeformText) {
            return `Question ${answer.questionId}: ${freeformText}`;
          }
          if (hasSelectedOptions) {
            return `Question ${answer.questionId}: Selected option(s) ${answer.selectedOptionIds.join(", ")}`;
          }
          return `Question ${answer.questionId}: No answer provided`;
        });
        return `User questions responses:
${answerDescriptions?.join("\n") ?? ""}`;
      }
    case "async":
      return ASK_QUESTION_ASYNC_RESULT_TEXT;
    case "rejected":
      return result.result.value.reason?.trim() || "Questions skipped by the user, continue with the information you already have";
    case "error":
      {
        const errorMessage4 = result.result.value.errorMessage;
        if (errorMessage4 === FIRST_ASK_QUESTION_CLIENT_ERROR_MESSAGE) {
          return `Error: ${FIRST_ASK_QUESTION_MODEL_ERROR_MESSAGE}`;
        }
        if (errorMessage4 === PLACEHOLDER_ASK_QUESTION_CLIENT_ERROR_MESSAGE) {
          return buildPlaceholderAskQuestionModelMessage(askQuestionToolName);
        }
        return `Error: ${errorMessage4}`;
      }
    case void 0:
      return "Unknown error";
    default:
      {
        const _exhaustiveCheck = result.result;
        throw new Error(`Unhandled result case: ${String(_exhaustiveCheck)}`);
      }
  }
}
function movedUsageTools(dynamicTools) {
  return dynamicTools.some(tool => MOVED_TOOL_IDENTIFIERS.has(tool.toolIdentifier));
}
var __addDisposableResource61, __disposeResources61, logger69, askQuestionDegenerate, PLACEHOLDER_ASK_QUESTION_CLIENT_ERROR_MESSAGE, FIRST_ASK_QUESTION_CLIENT_ERROR_MESSAGE, FIRST_ASK_QUESTION_MODEL_ERROR_MESSAGE, ALREADY_DELIVERED_ASK_QUESTION_REASON, questionSchema, aiserverToProtoResult, ASK_QUESTION_ASYNC_RESULT_TEXT, agentToAiserverResult, MOVED_TOOL_IDENTIFIERS, DEFAULT_ASK_QUESTION_TOOL_DESCRIPTION, createAskQuestionTool;
var init_ask_question2 = __esm({
  "../agent/dist/tools/core/ask-question/index.js"() {
    "use strict";

    init_dist7();
    init_dist17();
    init_ask_question();
    init_dist();
    init_dist4();
    init_agent_pb();
    init_ask_question_tool_pb();
    init_tools_pb();
    init_dist12();
    init_jsonparser();
    init_zod();
    init_anti_ask_question_copy();
    init_state();
    init_request_id();
    init_common4();
    init_core2();
    init_lenient_array();
    init_degenerate();
    __addDisposableResource61 = function (env, value, async) {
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
    __disposeResources61 = (function (SuppressedError2) {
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
    logger69 = createLogger("tools/ask-question");
    askQuestionDegenerate = createCounter("ask_question.degenerate", {
      description: "AskQuestion calls whose title, prompt, or options are placeholder-shaped",
      labelNames: ["reason", "vendor", "model", "user.is_dev", "outcome"]
    });
    PLACEHOLDER_ASK_QUESTION_CLIENT_ERROR_MESSAGE = "Placeholder question not shown";
    FIRST_ASK_QUESTION_CLIENT_ERROR_MESSAGE = "Tool call failed";
    FIRST_ASK_QUESTION_MODEL_ERROR_MESSAGE = "Rejected: you must research first (codebase, filesystem, and other tools) before asking the user. Do not use this tool to inquire into details, solicit feedback on suggestions, or ask for confirmations. Only call this again if you absolutely need user input (i.e. you are doing some destructive action, making a major architectural decision, or the user requested it in their workflow). Don't mention this to the user.";
    ALREADY_DELIVERED_ASK_QUESTION_REASON = "The user's answer was already delivered separately; continue with the answers you already have.";
    questionSchema = external_exports.object({
      id: external_exports.string().describe("Unique identifier for this question"),
      prompt: external_exports.string().describe("The question text to display to the user, without the options."),
      options: external_exports.array(external_exports.object({
        id: external_exports.string().describe("Unique identifier for this option"),
        label: external_exports.string().describe("Display text for this option")
      })).min(2).describe("Array of answer options (minimum 2 required)"),
      allow_multiple: external_exports.boolean().optional().describe("If true, user can select multiple options. Defaults to false.")
    });
    aiserverToProtoResult = (result, toolCallId) => {
      const agentResult = new AskQuestionResult();
      if (result?.isAsync) {
        agentResult.result = {
          case: "async",
          value: new AskQuestionAsync({
            interactionId: toolCallId
          })
        };
        return agentResult;
      }
      if (result?.answers && result.answers.length > 0) {
        const success = new AskQuestionSuccess({
          answers: result.answers.map(answer => new AskQuestionSuccess_Answer({
            questionId: answer.questionId,
            selectedOptionIds: answer.selectedOptionIds,
            freeformText: answer.freeformText
          }))
        });
        agentResult.result = {
          case: "success",
          value: success
        };
      } else {
        const rejected = new AskQuestionRejected({
          reason: "Questions skipped by user"
        });
        agentResult.result = {
          case: "rejected",
          value: rejected
        };
      }
      return agentResult;
    };
    ASK_QUESTION_ASYNC_RESULT_TEXT = "Questions have been sent to the user. Their answers will arrive as a later user message.";
    agentToAiserverResult = async result => {
      if (result.result.case === "async") {
        return new AskQuestionResult2({
          isAsync: true
        });
      }
      if (result.result.case === "success") {
        return new AskQuestionResult2({
          answers: result.result.value.answers.map(answer => new AskQuestionResult_Answer({
            questionId: answer.questionId,
            selectedOptionIds: answer.selectedOptionIds,
            freeformText: answer.freeformText
          }))
        });
      }
      return new AskQuestionResult2({});
    };
    MOVED_TOOL_IDENTIFIERS = new Set(["AWAIT", "TODO_WRITE"]);
    DEFAULT_ASK_QUESTION_TOOL_DESCRIPTION = `Collect structured multiple-choice answers from the user. Use this tool only when you are blocked on a decision that is genuinely the user's to make: one you cannot resolve from the request, the code, or sensible defaults.

Usage notes:
- Each question should have at least 2 options for the user to choose from
- Users will always be able to select "Other" to provide custom text input
- Use allow_multiple: true to allow multiple answers to be selected for a question
- If you recommend a specific option, make that the first option in the list and add "(Recommended)" at the end of the label

Prefer this tool over listing options in your final response text (as letters, numbers, bullet points, etc).`;
    createAskQuestionTool = (_resourceAccessor, options2) => {
      const {
        name: name17 = "AskQuestion"
      } = options2;
      const schema2 = createParametersSchema();
      const execute = async (parentCtx, interactionHandler, argsStream, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          let buildQuestion2 = function (q2) {
              if (q2 === null || q2 === void 0 || typeof q2 !== "object") {
                return null;
              }
              const obj = q2;
              if (typeof obj.id !== "string" || typeof obj.prompt !== "string" || !Array.isArray(obj.options)) {
                return null;
              }
              const options3 = [];
              for (const opt of obj.options) {
                if (opt !== null && typeof opt === "object") {
                  const optObj = opt;
                  if (typeof optObj.id === "string" && typeof optObj.label === "string") {
                    options3.push({
                      id: optObj.id,
                      label: optObj.label
                    });
                  }
                }
              }
              if (options3.length < 2) {
                return null;
              }
              return {
                id: obj.id,
                prompt: obj.prompt,
                options: options3,
                allow_multiple: typeof obj.allow_multiple === "boolean" ? obj.allow_multiple : void 0
              };
            },
            emitIncrementalFromSlots2 = function () {
              const ordered = [...questionSlots.entries()].sort((a, b2) => a[0] - b2[0]).map(([, q2]) => q2);
              if (ordered.length <= emittedCount) {
                return;
              }
              const toEmit = ordered.slice(0, emittedCount + 1);
              parsedQuestions.length = 0;
              parsedQuestions.push(...toEmit);
              const incrementalArgs = new AskQuestionArgs({
                title: title ?? "",
                questions: toEmit.map(pq => new AskQuestionArgs_Question({
                  id: pq.id,
                  prompt: pq.prompt,
                  allowMultiple: pq.allow_multiple ?? false,
                  options: pq.options.map(opt => new AskQuestionArgs_Option({
                    id: opt.id,
                    label: opt.label
                  }))
                }))
              });
              if (!bufferPartialToolCalls) {
                interactionHandler.emitPartialToolCall(spanCtxt.ctx, meta.toolCallId, createAskQuestionToolCall(new AskQuestionToolCall({
                  args: incrementalArgs
                })));
              }
              emittedCount = toEmit.length;
            };
          var buildQuestion = buildQuestion2,
            emitIncrementalFromSlots = emitIncrementalFromSlots2;
          const spanCtxt = __addDisposableResource61(env_1, createSpan(parentCtx.withName("askQuestionExecute")), false);
          if (meta.stateHandler.hasCompletedAskQuestion(meta.toolCallId)) {
            return alreadyDeliveredAskQuestionResult();
          }
          const shouldAutoRejectCurrentCall = options2.autoRejectFirstAskQuestion === true && !(await hasCompletedAskQuestionInCurrentTurn(spanCtxt.ctx, meta.stateHandler));
          const mayRejectPlaceholder = movedUsageTools(options2.getDynamicTools?.() ?? []);
          const bufferPartialToolCalls = shouldAutoRejectCurrentCall || mayRejectPlaceholder;
          if (!bufferPartialToolCalls) {
            interactionHandler.emitPartialToolCall(spanCtxt.ctx, meta.toolCallId, createAskQuestionToolCall(new AskQuestionToolCall()));
          }
          let args = "";
          const parsedQuestions = [];
          let title;
          let emittedCount = 0;
          const incrementalJsonParser = new JSONParser({
            emitPartialTokens: true,
            emitPartialValues: true
          });
          const questionSlots = new Map();
          incrementalJsonParser.onValue = ({
            value,
            key,
            stack,
            partial: partial2,
            parent
          }) => {
            if (partial2 === true) return;
            if (stack.length === 1 && key === "title" && typeof value === "string") {
              title = value;
              return;
            }
            const parentKey = stack[stack.length - 1]?.key;
            if (parentKey === "questions" && Array.isArray(parent) && typeof key === "number" && value !== null && typeof value === "object") {
              const built = buildQuestion2(value);
              if (built !== null) {
                questionSlots.set(key, built);
                emitIncrementalFromSlots2();
              }
              return;
            }
            if (stack.length === 1 && key === "questions" && Array.isArray(value)) {
              questionSlots.clear();
              value.forEach((q2, idx) => {
                const built = buildQuestion2(q2);
                if (built !== null) questionSlots.set(idx, built);
              });
              emitIncrementalFromSlots2();
            }
          };
          for await (const chunk of argsStream) {
            args += chunk;
            try {
              incrementalJsonParser.write(chunk);
            } catch {}
          }
          emitIncrementalFromSlots2();
          let parsedArgs;
          try {
            parsedArgs = schema2.safeParse(JSON.parse(args));
          } catch (error3) {
            const errorMessage4 = error3 instanceof Error ? error3.message : "Invalid arguments";
            throw new ToolCallArgParseError(errorMessage4);
          }
          if (!parsedArgs.success) {
            const errorMessages = parsedArgs.error.errors.map(err => {
              const path57 = err.path.length > 0 ? err.path.join(".") : "argument";
              return `${path57}: ${err.message}`;
            });
            const formattedError = `Invalid arguments:
${errorMessages.join("\n")}`;
            throw new ToolCallArgParseError(formattedError);
          }
          const rawArgs = parsedArgs.data;
          const degenerateReason = classifyDegenerateAskQuestion(rawArgs);
          const rejectPlaceholder = degenerateReason !== void 0 && mayRejectPlaceholder && !(await hasRejectedPlaceholderAskQuestionInCurrentTurn(spanCtxt.ctx, meta.stateHandler));
          if (degenerateReason !== void 0) {
            const degenerateTags = {
              reason: degenerateReason,
              vendor: options2.modelInfo?.vendor ?? "unknown",
              model: options2.modelInfo?.modelName ?? "unknown",
              "user.is_dev": getIsDevFromContext(spanCtxt.ctx) ? "true" : "false",
              outcome: rejectPlaceholder ? "rejected_moved_tools" : "shown"
            };
            askQuestionDegenerate.increment(spanCtxt.ctx, 1, degenerateTags);
            logger69.warn(spanCtxt.ctx, "agent.ask_question.degenerate", {
              ...degenerateTags,
              toolCallId: meta.toolCallId,
              reqId: getRequestId(spanCtxt.ctx),
              conversationId: getConversationId(spanCtxt.ctx),
              questionCount: rawArgs.questions.length
            });
          }
          const askQuestionArgs = new AskQuestionArgs({
            title: rawArgs.title ?? "",
            questions: rawArgs.questions.map(q2 => {
              const question = new AskQuestionArgs_Question({
                id: q2.id,
                prompt: q2.prompt,
                allowMultiple: q2.allow_multiple ?? false,
                options: q2.options.map(opt => new AskQuestionArgs_Option({
                  id: opt.id,
                  label: opt.label
                }))
              });
              return question;
            })
          });
          const baseToolCall = new AskQuestionToolCall({
            args: askQuestionArgs,
            result: void 0
          });
          if (rejectPlaceholder) {
            throw new CustomToolCallError(ToolErrorClassification.USER_REJECTED, {
              clientVisibleErrorMessage: PLACEHOLDER_ASK_QUESTION_CLIENT_ERROR_MESSAGE,
              modelVisibleErrorMessage: buildPlaceholderAskQuestionModelMessage(name17),
              error: PLACEHOLDER_ASK_QUESTION_CLIENT_ERROR_MESSAGE
            });
          }
          if (!shouldAutoRejectCurrentCall && (bufferPartialToolCalls || emittedCount < askQuestionArgs.questions.length)) {
            await interactionHandler.emitPartialToolCall(spanCtxt.ctx, meta.toolCallId, createAskQuestionToolCall(baseToolCall));
          }
          if (shouldAutoRejectCurrentCall) {
            throw new CustomToolCallError(ToolErrorClassification.USER_REJECTED, {
              clientVisibleErrorMessage: FIRST_ASK_QUESTION_CLIENT_ERROR_MESSAGE,
              modelVisibleErrorMessage: FIRST_ASK_QUESTION_MODEL_ERROR_MESSAGE,
              error: FIRST_ASK_QUESTION_CLIENT_ERROR_MESSAGE
            });
          }
          await interactionHandler.recordPendingToolCall(spanCtxt.ctx, meta.toolCallId, createAskQuestionToolCall(baseToolCall));
          const askQuestionResponse = await queryAskQuestion(interactionHandler.listener, spanCtxt.ctx, askQuestionArgs, meta.toolCallId);
          if (!askQuestionResponse.result) {
            throw new Error("Missing result in ask question response");
          }
          if (meta.stateHandler.hasCompletedAskQuestion(meta.toolCallId)) {
            return alreadyDeliveredAskQuestionResult();
          }
          const injectedRejectReason = askQuestionResponse.result.result.case === "rejected" ? askQuestionResponse.result.result.value.reason : void 0;
          const aiserverResult = await agentToAiserverResult(askQuestionResponse.result);
          const execResult = await interactionHandler.executeToolCall(spanCtxt.ctx, createAskQuestionToolCall(baseToolCall), meta.toolCallId, async _ctx => {
            return aiserverResult;
          }, result => {
            return createAskQuestionToolCall(new AskQuestionToolCall({
              ...baseToolCall,
              result: withPreservedRejectReason(aiserverToProtoResult(result, meta.toolCallId), injectedRejectReason)
            }));
          });
          const recordedResult = withPreservedRejectReason(aiserverToProtoResult(execResult, meta.toolCallId), injectedRejectReason);
          if (shouldReceiptAskQuestionResult(recordedResult)) {
            meta.stateHandler.markAskQuestionCompleted(meta.toolCallId);
          }
          return recordedResult;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources61(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        return createStringResult(formatAskQuestionResultAsString(result, name17));
      };
      const description3 = options2.useAntiAskQuestionDescription ? buildAntiAskQuestionToolDescription(name17) : DEFAULT_ASK_QUESTION_TOOL_DESCRIPTION;
      return createZodAgentTool("ASK_QUESTION", {
        name: name17,
        contextType: {
          type: "dynamic",
          conciseStaticContext: "Ask the user questions when you need to present options or you are blocked on their decision."
        },
        descriptionGenerator: _props => description3,
        parameters: schema2,
        execute,
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createAskQuestionToolCall(new AskQuestionToolCall({
            result: new AskQuestionResult({
              result: {
                case: "error",
                value: new AskQuestionError({
                  errorMessage: errorMessage4
                })
              }
            })
          }));
        }
      });
    };
  }
});
function isValidAskQuestionCompletion(action) {
  const resultCase = action.result?.result.case;
  return action.originalToolCallId.length > 0 && (resultCase === "success" || resultCase === "rejected" || resultCase === "error");
}
function hasAppliedAskQuestionCompletion(stateHandler, originalToolCallId) {
  return originalToolCallId.length > 0 && stateHandler.hasCompletedAskQuestion(originalToolCallId);
}