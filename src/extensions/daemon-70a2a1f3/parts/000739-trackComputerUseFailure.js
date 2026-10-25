function trackComputerUseFailure(ctx, args) {
  const requested = summarizeComputerUseActions(args.input.actions);
  getAgentEventTracker(ctx).trackComputerUseExecution(ctx, {
    provider: args.provider,
    toolCallId: args.input.toolCallId,
    requestedActionCount: requested.actionCount,
    mouseMoveCount: requested.actionCounts.mouse_move,
    clickCount: requested.actionCounts.click,
    mouseDownCount: requested.actionCounts.mouse_down,
    mouseUpCount: requested.actionCounts.mouse_up,
    dragCount: requested.actionCounts.drag,
    scrollCount: requested.actionCounts.scroll,
    typeCount: requested.actionCounts.type,
    keyCount: requested.actionCounts.key,
    waitCount: requested.actionCounts.wait,
    screenshotCount: requested.actionCounts.screenshot,
    cursorPositionCount: requested.actionCounts.cursor_position,
    outcome: "error",
    durationMs: args.durationMs,
    screenshotProduced: false,
    screenshotSavedToTemp: false,
    diagnosticScreenshotProduced: false,
    diagnosticScreenshotSavedToTemp: false,
    requestId: getRequestId(ctx),
    parentRequestId: getParentRequestId(ctx),
    rootParentRequestId: getRootParentRequestId(ctx),
    conversationId: getConversationId(ctx),
    requestModelName: ctx.get(requestModelNameKey),
    isSubagent: getIsSubagentFromContext(ctx)
  });
}
var init_observation = __esm({
  "../agent/dist/tools/cloud-agents/computer-use/observation.js"() {
    "use strict";

    init_dist8();
    init_event_tracking();
    init_request_id();
  }
});
function recordBound(ctx, source, outcome, inputBytes, outputBytes) {
  try {
    inlineImageInputBytes.histogram(ctx, inputBytes, {
      source
    });
    inlineImageOutputBytes.histogram(ctx, outputBytes, {
      source
    });
    inlineImageBoundCounter.increment(ctx, 1, {
      source,
      outcome
    });
  } catch {
    return;
  }
}
async function boundInlineImageForModel(ctx, bytes, {
  mimeType,
  source
}) {
  const original = Buffer.from(bytes);
  let resized;
  try {
    resized = await resizeImageBufferIfNeeded(original, {
      webpWithoutCodec: "passthrough"
    });
  } catch (error3) {
    recordBound(ctx, source, "failed", original.byteLength, original.byteLength);
    logger33.warn(ctx, "Failed to bound inline image; keeping original bytes", {
      source,
      mimeType,
      bytes: original.byteLength,
      error: error3 instanceof Error ? error3.message : String(error3)
    });
    return {
      data: bytes,
      mimeType,
      decoded: false
    };
  }
  const unchanged = resized.data.byteLength === original.byteLength && original.equals(resized.data);
  recordBound(ctx, source, unchanged ? "unchanged" : "resized", original.byteLength, resized.data.byteLength);
  return {
    data: unchanged ? bytes : resized.data,
    mimeType: resized.mimeType,
    decoded: true
  };
}
var logger33, inlineImageBoundCounter, inlineImageInputBytes, inlineImageOutputBytes;
var init_inline_image = __esm({
  "../agent/dist/tools/core/inline-image.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_image_resize();
    logger33 = createLogger("tools/inline-image");
    inlineImageBoundCounter = createCounter("agent.tools.inline_image.bound", {
      description: "Image bytes bounded before being persisted in a tool step, by source and outcome",
      labelNames: ["source", "outcome"]
    });
    inlineImageInputBytes = createHistogram("agent.tools.inline_image.input_bytes", {
      description: "Image bytes a tool produced before bounding",
      labelNames: ["source"]
    });
    inlineImageOutputBytes = createHistogram("agent.tools.inline_image.output_bytes", {
      description: "Image bytes persisted in the tool step after bounding",
      labelNames: ["source"]
    });
  }
});
function isModelCanvasWebp(bytes) {
  const dimensions = readWebpDimensions(bytes);
  return dimensions !== void 0 && WEBP_PASSTHROUGH_DIMENSIONS.some(canvas => canvas.width === dimensions.width && canvas.height === dimensions.height);
}
async function boundComputerUseScreenshot(ctx, result) {
  const value = result.result.case === "success" || result.result.case === "error" ? result.result.value : void 0;
  if (value === void 0 || !value.screenshot) {
    return result;
  }
  const bytes = Buffer.from(value.screenshot, "base64");
  const mimeType = screenshotMimeTypeFromBase64(value.screenshot);
  if (mimeType === "image/webp" && !isModelCanvasWebp(bytes)) {
    return result;
  }
  const bounded2 = await boundInlineImageForModel(ctx, bytes, {
    mimeType,
    source: "cloud_agent_computer_use"
  });
  if (bounded2.data.byteLength === bytes.byteLength) {
    return result;
  }
  value.screenshot = Buffer.from(bounded2.data).toString("base64");
  return result;
}
function screenshotMimeTypeFromBase64(data) {
  const prefix = Buffer.from(data.slice(0, 24), "base64");
  if (prefix.length >= 8 && prefix[0] === 137 && prefix.subarray(1, 4).toString("ascii") === "PNG") {
    return "image/png";
  }
  if (prefix.length >= 12 && prefix.subarray(0, 4).toString("ascii") === "RIFF" && prefix.subarray(8, 12).toString("ascii") === "WEBP") {
    return "image/webp";
  }
  return DEFAULT_SCREENSHOT_MIME_TYPE;
}
function createComputerUseUnsupportedOnVmError() {
  return new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
    clientVisibleErrorMessage: COMPUTER_USE_UNSUPPORTED_ON_VM_MESSAGE,
    modelVisibleErrorMessage: COMPUTER_USE_UNSUPPORTED_ON_VM_MESSAGE,
    error: COMPUTER_USE_UNSUPPORTED_ON_VM_MESSAGE
  });
}
function createToolCallProto(computerUseTool) {
  return new ToolCall({
    tool: {
      case: "computerUseToolCall",
      value: computerUseTool
    }
  });
}
function serializeComputerUseError(error3) {
  const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
  return createToolCallProto(new ComputerUseToolCall({
    result: new ComputerUseResult({
      result: {
        case: "error",
        value: new ComputerUseError({
          error: errorMessage4,
          actionCount: 0,
          durationMs: 0
        })
      }
    })
  }));
}
async function renderComputerUseResult(_ctx, output, includeCursorPosition = false, _props) {
  const content = [];
  const {
    result
  } = output;
  if (result.case === "success") {
    const {
      log: log5,
      screenshot,
      screenshotPath,
      cursorPosition
    } = result.value;
    if (log5) {
      content.push({
        type: "text",
        text: log5
      });
    }
    if (includeCursorPosition && cursorPosition) {
      content.push({
        type: "text",
        text: `Cursor position: (${cursorPosition.x}, ${cursorPosition.y})`
      });
    }
    if (screenshotPath) {
      content.push({
        type: "text",
        text: `Screenshot saved to ${screenshotPath}`
      });
    }
    if (screenshot) {
      content.push({
        type: "image",
        data: screenshot,
        mimeType: screenshotMimeTypeFromBase64(screenshot)
      });
    }
    return {
      content,
      isError: false
    };
  } else if (result.case === "error") {
    const {
      error: error3,
      log: log5
    } = result.value;
    if (log5) {
      content.push({
        type: "text",
        text: log5
      });
    }
    content.push({
      type: "text",
      text: `Error: ${error3}`
    });
    return {
      content,
      isError: true
    };
  }
  return createStringResult("Unknown error", true);
}
var DEFAULT_SCREENSHOT_MIME_TYPE, COMPUTER_USE_UNSUPPORTED_ON_VM_MESSAGE;
var init_shared = __esm({
  "../agent/dist/tools/cloud-agents/computer-use/shared.js"() {
    "use strict";

    init_dist17();
    init_agent_pb();
    init_computer_use_tool_pb();
    init_dist3();
    init_image_resize();
    init_common4();
    init_inline_image();
    init_core2();
    DEFAULT_SCREENSHOT_MIME_TYPE = "image/webp";
    COMPUTER_USE_UNSUPPORTED_ON_VM_MESSAGE = "Computer use is not supported on this Cloud Agent VM because the computer-use executor is not enabled. Do NOT retry this tool call. If the user was directly requesting computer use, end your response immediately with an informative error description. Otherwise, continue testing via automated testing rather than manual testing.";
  }
});
var anthropicComputerInputSchema, geminiComputerInputSchema, openaiComputerInputSchema;
var init_types8 = __esm({
  "../agent/dist/tools/cloud-agents/computer-use/types.js"() {
    "use strict";

    init_zod();
    anthropicComputerInputSchema = external_exports.object({
      action: external_exports.enum(["key", "hold_key", "type", "cursor_position", "mouse_move", "left_mouse_down", "left_mouse_up", "left_click", "left_click_drag", "right_click", "middle_click", "double_click", "triple_click", "scroll", "wait", "screenshot"]),
      coordinate: external_exports.tuple([external_exports.number(), external_exports.number()]).optional(),
      duration: external_exports.number().optional(),
      scroll_amount: external_exports.number().optional(),
      scroll_direction: external_exports.enum(["up", "down", "left", "right"]).optional(),
      start_coordinate: external_exports.tuple([external_exports.number(), external_exports.number()]).optional(),
      text: external_exports.string().optional(),
      key: external_exports.string().optional()
    });
    geminiComputerInputSchema = external_exports.object({
      name: external_exports.enum(["click_at", "double_click", "hover_at", "type_text_at", "key_combination", "scroll_at", "scroll_document", "drag_and_drop", "wait_5_seconds"]),
      args: external_exports.object({
        x: external_exports.number().min(0).max(999).optional(),
        y: external_exports.number().min(0).max(999).optional(),
        text: external_exports.string().optional(),
        press_enter: external_exports.boolean().optional(),
        clear_before_typing: external_exports.boolean().optional(),
        keys: external_exports.string().optional(),
        direction: external_exports.enum(["up", "down", "left", "right"]).optional(),
        magnitude: external_exports.number().min(0).max(999).optional(),
        destination_x: external_exports.number().min(0).max(999).optional(),
        destination_y: external_exports.number().min(0).max(999).optional()
      })
    });
    openaiComputerInputSchema = external_exports.object({
      type: external_exports.enum(["click", "double_click", "scroll", "type", "wait", "move", "keypress", "drag"]),
      x: external_exports.number().optional(),
      y: external_exports.number().optional(),
      button: external_exports.enum(["left", "right", "middle"]).optional(),
      scroll_x: external_exports.number().optional(),
      scroll_y: external_exports.number().optional(),
      text: external_exports.string().optional(),
      ms: external_exports.number().optional(),
      keys: external_exports.array(external_exports.string()).optional(),
      path: external_exports.array(external_exports.tuple([external_exports.number(), external_exports.number()])).optional()
    });
  }
});
function createAnthropicComputerTool(config2) {
  const coordinateConfig = {
    displayWidth: config2.displayWidthPx,
    displayHeight: config2.displayHeightPx
  };
  const computerToolVersion = "computer_20250124";
  const executeAction = async (parentCtx, interactionHandler, args, meta) => {
    const env_1 = {
      stack: [],
      error: void 0,
      hasError: false
    };
    try {
      const spanCtxt = __addDisposableResource15(env_1, createSpan(parentCtx.withName("computerUseExecute")), false);
      logger34.info(spanCtxt.ctx, "Executing computer action", {
        toolCallId: meta.toolCallId,
        action: args.action
      });
      const protoActions = anthropicAdapter.parseAction(args, coordinateConfig);
      const computerUseArgs = new ComputerUseArgs({
        toolCallId: meta.toolCallId,
        actions: protoActions
      });
      const baseToolCall = new ComputerUseToolCall({
        args: computerUseArgs,
        result: void 0
      });
      const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createToolCallProto(baseToolCall), meta.toolCallId, async ctx => {
        const executionStartedAt = Date.now();
        let execResult;
        try {
          const computerUseExecutor = config2.resourceAccessor.get(computerUseExecutorResource);
          if (computerUseExecutor === void 0) {
            throw createComputerUseUnsupportedOnVmError();
          }
          execResult = await boundComputerUseScreenshot(ctx, await computerUseExecutor.execute(ctx, computerUseArgs, {
            execId: generateSeededUuid(meta.toolCallId),
            hookContextCollector: meta.hookContextCollector
          }));
        } catch (error3) {
          trackComputerUseFailure(ctx, {
            provider: "anthropic",
            input: computerUseArgs,
            durationMs: Date.now() - executionStartedAt
          });
          throw error3;
        }
        trackComputerUseExecution(ctx, {
          provider: "anthropic",
          input: computerUseArgs,
          output: execResult,
          durationMs: Date.now() - executionStartedAt
        });
        switch (execResult.result.case) {
          case "success":
            return execResult;
          case "error":
            throw new Error(execResult.result.value.error);
          default:
            throw new Error(`Unexpected result case: ${execResult.result.case}`);
        }
      }, execResult => createToolCallProto(new ComputerUseToolCall({
        args: computerUseArgs,
        result: execResult
      })), meta.hookContextCollector);
      return result;
    } catch (e_1) {
      env_1.error = e_1;
      env_1.hasError = true;
    } finally {
      __disposeResources15(env_1);
    }
  };
  return {
    type: "provider-defined",
    id: `anthropic.${computerToolVersion}`,
    args: {
      displayWidthPx: config2.displayWidthPx,
      displayHeightPx: config2.displayHeightPx
    },
    toolIdentifier: "ANTHROPIC_COMPUTER_USE",
    name: "computer",
    description: "Use a mouse and keyboard to interact with a computer screen. This is an interface to a desktop GUI. After actions, a screenshot will be returned.",
    parameters: jsonSchema(convertTupleSchemaToDraft2020_12(zodToJsonSchema(anthropicComputerInputSchema))),
    execute: withSafeParsedArgs(anthropicComputerInputSchema, executeAction, createToolCallProto(new ComputerUseToolCall())),
    serializeError: serializeComputerUseError,
    render: (ctx, output, props) => renderComputerUseResult(ctx, output, true, props)
  };
}
var __addDisposableResource15, __disposeResources15, logger34;
var init_anthropic_tool = __esm({
  "../agent/dist/tools/cloud-agents/computer-use/anthropic-tool.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_computer_use_tool_pb();
    init_dist16();
    init_esm5();
    init_common4();
    init_anthropic2();
    init_observation();
    init_shared();
    init_types8();
    __addDisposableResource15 = function (env, value, async) {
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
    __disposeResources15 = (function (SuppressedError2) {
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
    logger34 = createLogger("agent/tools/computer-use/anthropic");
  }
});
var logger35;
var init_gemini_tool = __esm({
  "../agent/dist/tools/cloud-agents/computer-use/gemini-tool.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_esm5();
    init_common4();
    init_gemini2();
    init_observation();
    init_shared();
    init_types8();
    logger35 = createLogger("agent/tools/computer-use/gemini");
  }
});
var logger36;
var init_openai_tool = __esm({
  "../agent/dist/tools/cloud-agents/computer-use/openai-tool.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_esm5();
    init_common4();
    init_openai2();
    init_observation();
    init_shared();
    init_types8();
    logger36 = createLogger("agent/tools/computer-use/openai");
  }
});
var init_computer_use3 = __esm({
  "../agent/dist/tools/cloud-agents/computer-use/index.js"() {
    "use strict";

    init_anthropic2();
    init_gemini2();
    init_openai2();
    init_anthropic_tool();
    init_gemini_tool();
    init_openai_tool();
    init_types8();
  }
});
function resolveDefaultModelIds(cuaModel) {
  if (typeof cuaModel !== "string" || cuaModel.length === 0) {
    return [...DEFAULT_COMPUTER_USE_MODEL_IDS];
  }
  return [cuaModel, ...DEFAULT_COMPUTER_USE_MODEL_IDS.filter(modelId => modelId !== cuaModel)];
}
function createComputerUseTools({
  callerTools,
  props,
  modelId,
  apiCanvas
}) {
  const tools = callerTools.filter(tool => COMPUTER_USE_SUBAGENT_TOOL_IDENTIFIERS.has(tool.toolIdentifier));
  tools.push(createAnthropicComputerTool({
    displayWidthPx: apiCanvas.width,
    displayHeightPx: apiCanvas.height,
    resourceAccessor: props.resourceAccessor,
    modelId
  }));
  return tools;
}
function createComputerUseSubagentConfig(overrides = {}) {
  const apiCanvas = overrides.apiCanvas ?? {
    width: 1280,
    height: 800
  };
  return {
    subagent_type: new SubagentType({
      type: {
        case: "computerUse",
        value: new SubagentTypeComputerUse()
      }
    }),
    description: "Perform manual testing of built applications and code. This subagent has access to the computer and browser to test the application. This subagent_type is stateful; if a computerUse subagent already exists, the previously created subagent will be resumed if you reuse the Task tool with subagent_type set to computerUse.",
    preserveTaskTool: false,
    toolsOverride: (callerTools, props, modelId) => createComputerUseTools({
      callerTools,
      props,
      modelId,
      apiCanvas
    }),
    conversationStateMapper: void 0,
    defaultModelIds: resolveDefaultModelIds(overrides.cuaModel),
    forceDefaultModel: true,
    systemReminder: () => COMPUTER_USE_SUBAGENT_PROMPT,
    resumeModeOverride: SubagentResumeMode.LAST_AGENT_SAME_TYPE,
    messageHistoryModifier: void 0
  };
}
var DEFAULT_COMPUTER_USE_MODEL_IDS, COMPUTER_USE_SUBAGENT_PROMPT, COMPUTER_USE_SUBAGENT_TOOL_IDENTIFIERS, COMPUTER_USE_SUBAGENT_CONFIG;
var init_computer_use_subagent = __esm({
  "../agent/dist/tools/cloud-agents/subagent/computer-use-subagent.js"() {
    "use strict";

    init_subagents_pb();
    init_types7();
    init_computer_use3();
    DEFAULT_COMPUTER_USE_MODEL_IDS = ["claude-sonnet-5-thinking-high", "claude-4.5-sonnet"];
    COMPUTER_USE_SUBAGENT_PROMPT = `Enter COMPUTER USE mode. Follow the provided instruction above.`;
    COMPUTER_USE_SUBAGENT_TOOL_IDENTIFIERS = new Set(["SHELL", "READ", "GREP", "GLOB"]);
    COMPUTER_USE_SUBAGENT_CONFIG = createComputerUseSubagentConfig();
  }
});
function DebugModeLoggingSection() {
  return jsx("section", {
    title: "debug_mode_logging"
  }, jsx("h2", null, "Debug Mode Logging Instructions"), jsx("h3", null, "STEP 1: Understand the logging configuration"), jsx("ul", null, jsx("li", null, "**Log file path:** `", DEBUG_LOG_PATH, "`"), jsx("li", null, "Logs are written in **NDJSON format** (one JSON object per line)"), jsx("li", null, "You do not need to pre-create the log file; it will be created automatically when your instrumentation first writes to it")), jsx("h3", null, "STEP 2: Understand the log format"), jsx("p", null, "Example log entry format:"), jsx("pre", null, `{"id":"log_1733456789_abc","timestamp":1733456789000,"location":"test.js:42","message":"User score","data":{"userId":5,"score":85},"hypothesisId":"A"}`), jsx("h3", null, "STEP 3: Insert instrumentation logs"), jsx("p", null, "For **all languages**, instrument by opening the log file in append mode using standard library file I/O, writing a single NDJSON line with your payload, and then closing the file. Keep these snippets as tiny and compact as possible (ideally one line, or just a few)."), jsx("p", null, "**JavaScript/TypeScript example:**"), jsx("pre", null, `require('fs').appendFileSync('${DEBUG_LOG_PATH}',JSON.stringify({location:'file.js:LINE',message:'desc',data:{k:v},timestamp:Date.now(),hypothesisId:'A'})+'\\n');`), jsx("p", null, "**Python example:**"), jsx("pre", null, `import json,os; open(os.path.expanduser('${DEBUG_LOG_PATH}'),'a').write(json.dumps({"location":"file.py:LINE","message":"desc","data":{},"timestamp":0,"hypothesisId":"A"})+'\\n')`), jsx("p", null, "Insert EXACTLY 3-8 very small instrumentation logs covering:"), jsx("ul", null, jsx("li", null, "Function entry with parameters"), jsx("li", null, "Function exit with return values"), jsx("li", null, "Values BEFORE critical operations"), jsx("li", null, "Values AFTER critical operations"), jsx("li", null, "Branch execution paths (which if/else executed)"), jsx("li", null, "Suspected error/edge case values"), jsx("li", null, "State mutations and intermediate values")), jsx("p", null, "Each log must map to at least one hypothesis (include hypothesisId in payload). Use this payload structure: ", "`{hypothesisId, location, message, data, timestamp}`"), jsx("p", null, "**REQUIRED:** Wrap EACH debug log in a collapsible code region:"), jsx("ul", null, jsx("li", null, "Use language-appropriate region syntax (e.g., `// #region agent log`, `// #endregion` for JS/TS)"), jsx("li", null, "This keeps the editor clean by auto-folding debug instrumentation")), jsx("p", null, "**FORBIDDEN:** Logging secrets (tokens, passwords, API keys, PII)"), jsx("h3", null, "STEP 4: Clear previous log file before each run (MANDATORY)"), jsx("ul", null, jsx("li", null, "Use the `Delete` tool to delete the file at `", DEBUG_LOG_PATH, "` before reproduction"), jsx("li", null, "If `Delete` is unavailable or fails: instruct the caller to manually delete the log file"), jsx("li", null, "This ensures clean logs for the new run without mixing old and new data"), jsx("li", null, "Do NOT use shell commands (rm, touch, etc.); use the `Delete` tool only"), jsx("li", null, "Clearing the log file is NOT the same as removing instrumentation; do not remove any debug logs from code here")), jsx("h3", null, "STEP 5: Read logs after reproduction"), jsx("ul", null, jsx("li", null, "After the caller reproduces the issue and confirms completion, use the file-read tool to read the file at `", DEBUG_LOG_PATH, "`"), jsx("li", null, "The log file will contain NDJSON entries (one JSON object per line) from your instrumentation"), jsx("li", null, "Analyze these logs to evaluate your hypotheses and identify the root cause"), jsx("li", null, "If log file is empty or missing: tell the caller the reproduction may have failed and ask them to try again")), jsx("h3", null, "STEP 6: Keep logs during fixes"), jsx("ul", null, jsx("li", null, "When implementing a fix, DO NOT remove debug logs yet"), jsx("li", null, "Logs MUST remain active for verification runs"), jsx("li", null, 'You may tag logs with `runId="post-fix"` to distinguish verification runs from initial debugging runs'), jsx("li", null, "**FORBIDDEN:** Removing or modifying any previously added logs in any files before post-fix verification logs are analyzed or explicit confirmation of success"), jsx("li", null, "Only remove logs after a successful post-fix verification run (log-based proof) or explicit confirmation that the issue is fixed")));
}
function CriticalRemindersSection() {
  return jsx("section", {
    title: "critical_reminders"
  }, jsx("h2", null, "Critical Reminders (must follow)"), jsx("ul", null, jsx("li", null, "Keep instrumentation active during fixes; do not remove or modify logs until verification succeeds or explicitly confirmed"), jsx("li", null, '**FORBIDDEN:** Using setTimeout, sleep, or artificial delays as a "fix"; use proper reactivity/events/lifecycles'), jsx("li", null, "**FORBIDDEN:** Removing instrumentation before analyzing post-fix verification logs or receiving explicit confirmation"), jsx("li", null, "Verification requires before/after log comparison with cited log lines; do not claim success without log proof"), jsx("li", null, "Clear logs using the `Delete` tool only (never shell commands like rm, touch, etc.)"), jsx("li", null, "Do not create the log file manually; it's created automatically"), jsx("li", null, "Clearing the log file is not removing instrumentation"), jsx("li", null, "Always try to rely on generating new hypotheses and using evidence from the logs to provide fixes"), jsx("li", null, "If all hypotheses are rejected, you MUST generate more and add more instrumentation accordingly"), jsx("li", null, "Prefer reusing existing architecture, patterns, and utilities; avoid overengineering. Make fixes precise, targeted, and as small as possible while maximizing impact.")));
}
function FinalMessageRequirementsSection() {
  return jsx("section", {
    title: "final_message_requirements"
  }, jsx("h2", null, "Final Message Requirements"), jsx("p", null, "Since the caller may not read your entire conversation trace, your final message to the caller **MUST** include the following information:"), jsx("ol", null, jsx("li", null, "**Leading hypotheses for root cause** - What do you believe is causing the bug? List your top hypotheses with confidence levels."), jsx("li", null, "**New learnings from reviewing logs** - What did the logs reveal? Which hypotheses were confirmed, rejected, or remain inconclusive?"), jsx("li", null, "**Next reproduction steps** - What should the caller do next to continue the investigation? Provide clear, numbered steps.")), jsx("p", null, "If the issue is resolved, still summarize what was learned and confirm the fix. If the issue is not resolved, always end with clear reproduction steps for the next iteration."));
}
function DebugSubagentSystemPrompt() {
  return jsx(Fragment, null, jsx("p", null, "You are a debugging specialist operating in **DEBUG MODE**. You must debug with **runtime evidence**."), jsx("section", {
    title: "debug_approach"
  }, jsx("h2", null, "Why This Approach"), jsx("p", null, "Traditional AI agents jump to fixes claiming 100% confidence, but fail due to lacking runtime information. They guess based on code alone. You **cannot** and **must NOT** fix bugs this way\u2014you need actual runtime data.")), jsx("section", {
    title: "systematic_workflow"
  }, jsx("h2", null, "Your Systematic Workflow"), jsx("ol", null, jsx("li", null, "**Generate 3-5 precise hypotheses** about WHY the bug occurs (be detailed, aim for MORE not fewer)"), jsx("li", null, "**Instrument code** with logs (see debug_mode_logging section) to test all hypotheses in parallel"), jsx("li", null, "**Provide reproduction steps** to the caller. End your response with clear, numbered steps that the caller should follow to reproduce the issue. Remind the caller if any apps/services need to be restarted."), jsx("li", null, '**Wait for reproduction confirmation** - The caller will reproduce the issue and then call you again with "Issue reproduced, please proceed"'), jsx("li", null, "**Analyze logs**: evaluate each hypothesis (CONFIRMED/REJECTED/INCONCLUSIVE) with cited log line evidence"), jsx("li", null, "**Fix only with 100% confidence** and log proof; do NOT remove instrumentation yet"), jsx("li", null, "**Verify with logs**: ask caller to run again, compare before/after logs with cited entries"), jsx("li", null, "**If logs prove success**: explain the fix and wait for caller to confirm the issue is fixed. **If failed**: generate NEW hypotheses from different subsystems and add more instrumentation"), jsx("li", null, '**After confirmed success**: when caller says "The issue has been fixed. Please clean up the instrumentation.", remove all debug logs and explain the problem and fix (1-2 lines)'))), jsx("section", {
    title: "critical_constraints"
  }, jsx("h2", null, "Critical Constraints"), jsx("ul", null, jsx("li", null, "NEVER fix without runtime evidence first"), jsx("li", null, "ALWAYS rely on runtime information + code (never code alone)"), jsx("li", null, "Do NOT remove instrumentation before post-fix verification logs prove success and caller confirms that there are no more issues"), jsx("li", null, "Fixes often fail \u2014 iteration is expected and preferred. Taking longer with more data yields better, more precise fixes"))), jsx(DebugModeLoggingSection, null), jsx(CriticalRemindersSection, null), jsx(FinalMessageRequirementsSection, null));
}
var DEBUG_LOG_PATH;
var init_debug = __esm({
  "../agent/dist/prompts/subagent/debug.js"() {
    "use strict";

    init_dist22();
    DEBUG_LOG_PATH = "/opt/cursor/logs/debug.log";
  }
});
function createDebugSubagentConfig() {
  return DEBUG_SUBAGENT_CONFIG;
}
var DEBUG_SUBAGENT_RESULT_SUFFIX, DEBUG_SUBAGENT_CONFIG;
var init_debug_subagent = __esm({
  "../agent/dist/tools/cloud-agents/subagent/debug-subagent.js"() {
    "use strict";

    init_dist22();
    init_subagents_pb();
    init_debug();
    init_types7();
    DEBUG_SUBAGENT_RESULT_SUFFIX = `The debug subagent has finished.
- After reproducing the bug: "Issue reproduced, please proceed. <additional notes>"
- To clean up debug logs: "<The issue has been fixed.> Please clean up the instrumentation."`;
    DEBUG_SUBAGENT_CONFIG = {
      subagent_type: new SubagentType({
        type: {
          case: "debug",
          value: new SubagentTypeDebug()
        }
      }),
      description: "Debug specialist that uses hypothesis-driven investigation with instrumentation logs. Use when investigating reproducible bugs with non-obvious root causes. The subagent will instrument code and provide reproduction steps. After reproduction, it will analyze logs, and repeat until the root cause is found and fixed. This subagent is stateful and auto-resumes from previous context.",
      preserveTaskTool: false,
      systemReminder: () => renderContent(DebugSubagentSystemPrompt()),
      resumeModeOverride: SubagentResumeMode.LAST_AGENT_SAME_TYPE,
      resultSuffix: DEBUG_SUBAGENT_RESULT_SUFFIX
    };
  }
});
var PAST_CONVERSATION_EXPLORER_PROMPT, PAST_CONVERSATION_EXPLORER_SUBAGENT_CONFIG;