var init_report_bugfix_results = __esm({
  "../agent/dist/tools/bugbot/autofix-result/report-bugfix-results.js"() {
    "use strict";

    init_dist17();
    init_dist();
    init_report_bugfix_results_tool_pb();
    init_zod();
    init_common4();
    init_common14();
    __addDisposableResource72 = function (env, value, async) {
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
    __disposeResources72 = (function (SuppressedError2) {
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
    reportBugfixResultsSchemaTowardsModel = external_exports.object({
      results: external_exports.array(external_exports.object({
        bug_id: external_exports.string().describe("The bug ID as provided in the bug list"),
        bug_title: external_exports.string().describe("The exact bug title as provided in the bug list"),
        verdict: external_exports.enum(["fixed", "false_positive", "could_not_fix", "resolved_by_other_fix"]).describe("The verdict for this bug"),
        explanation: external_exports.string().describe("A single concise sentence explaining the resolution or why it wasn't resolved"),
        severity: external_exports.enum(["high", "medium", "low"]).optional().describe("The severity of the bug as provided in the bug list (high, medium, or low)")
      })).describe("Results for each bug, in the same order as in the bug list")
    });
    reportBugfixResultsSchemaForParsing = external_exports.object({
      results: external_exports.array(bugfixResultItemSchema)
    });
    createReportBugfixResultsTool = (_resourceAccessor, promptVersion = "latest") => {
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource72(env_1, createSpan(parentCtx.withName("reportBugfixResultsExecute")), false);
          const results = rawArgs.results.map(createBugfixResultItem);
          const baseToolCall = new ReportBugfixResultsToolCall({
            args: new ReportBugfixResultsArgs(),
            result: void 0
          });
          const execResult = await interactionHandler.executeToolCall(spanCtxt.ctx, createReportBugfixResultsToolCall(baseToolCall), meta.toolCallId, async _ctx => {
            return new ReportBugfixResultsResult({
              result: {
                case: "success",
                value: new ReportBugfixResultsSuccess({
                  results
                })
              }
            });
          }, result => createReportBugfixResultsToolCall(new ReportBugfixResultsToolCall({
            ...baseToolCall,
            result
          })));
          return execResult;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources72(env_1);
        }
      };
      const render2 = async (_ctx, execResult, _props) => {
        const result = execResult.result;
        switch (result?.case) {
          case "success":
            {
              const resultItems = result.value.results;
              let message = "Bugfix results recorded successfully.\n\n";
              for (const item of resultItems) {
                const emoji2 = bugfixVerdictToEmoji(item.verdict);
                const label = bugfixVerdictToLabel(item.verdict);
                const severityTag = formatSeverityTag(item.severity);
                message += `- ${emoji2} ${label}: **${severityTag}${item.bugTitle}**
`;
              }
              return createStringResult(message.trim());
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
      const name17 = getToolName(promptVersion);
      return createZodAgentTool("REPORT_BUGFIX_RESULTS", {
        name: name17,
        contextType: {
          type: "static"
        },
        descriptionGenerator: _props => `Report the results of the bugfix analysis. Call this tool ONCE when you have finished analyzing and fixing all bugs.

You MUST call this tool to report your findings. After calling this tool, output the string "Done" exactly and nothing else.

For each bug in the list, provide:
- bug_id: The exact bug ID from the bug list
- bug_title: The exact bug title from the bug list
- verdict: One of "fixed", "false_positive", "could_not_fix", or "resolved_by_other_fix"
- explanation: A single concise sentence explaining the resolution
- severity: The severity of the bug as provided in the bug list (if provided)`,
        parameters: reportBugfixResultsSchemaTowardsModel,
        execute: withSafeParsedArgs(reportBugfixResultsSchemaForParsing, execute, createReportBugfixResultsToolCall(new ReportBugfixResultsToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createReportBugfixResultsToolCall(new ReportBugfixResultsToolCall({
            result: new ReportBugfixResultsResult({
              result: {
                case: "error",
                value: new ReportBugfixResultsError({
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
var blameByFilePathDuration, parametersSchema2;
var init_blame_by_file_path_bugbot = __esm({
  "../agent/dist/tools/bugbot/blame/blame-by-file-path-bugbot.js"() {
    "use strict";

    init_dist17();
    init_dist4();
    init_zod();
    init_common4();
    blameByFilePathDuration = createHistogram("bugbot.context.get_blame_by_file_path.duration_ms", {
      description: "Latency of CursorBlame file path lookups in milliseconds",
      labelNames: []
    });
    parametersSchema2 = external_exports.object({
      file_path: external_exports.string().describe("The repository-relative path of the file to look up Cursor Blame data for (as shown in the diff)."),
      start_line: external_exports.number().int().positive().optional().describe("Optional start line number to narrow the blame lookup to a specific range within the file."),
      end_line: external_exports.number().int().positive().optional().describe("Optional end line number to narrow the blame lookup to a specific range within the file. Defaults to start_line if start_line is provided.")
    });
  }
});
var logger89, parametersSchema3;
var init_grep_bugbot = __esm({
  "../agent/dist/tools/bugbot/grep/grep-bugbot.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_dist();
    init_zod();
    init_common4();
    logger89 = createLogger("tools/grep-bugbot");
    parametersSchema3 = external_exports.object({
      pattern: external_exports.string().describe("The regular expression pattern to search for in file contents"),
      path: external_exports.string().optional().describe("File or directory to search in. Defaults to repository root.")
    });
  }
});
var parametersSchema4, LsToolCallTimeoutError;
var init_ls_bugbot = __esm({
  "../agent/dist/tools/bugbot/ls/ls-bugbot.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_zod();
    init_common4();
    init_formatters();
    init_core2();
    parametersSchema4 = external_exports.object({
      target_directory: external_exports.string().describe('The repository-relative path of the directory to list (e.g. "src/components"). Use "." or "" for the repository root.')
    });
    LsToolCallTimeoutError = class extends CustomToolCallError {
      constructor(directoryTreeRoot) {
        const message = "The operation timed out";
        super(ToolErrorClassification.TIMEOUT, {
          clientVisibleErrorMessage: message,
          modelVisibleErrorMessage: message,
          error: message
        });
        this.directoryTreeRoot = directoryTreeRoot;
      }
    };
    LsToolCallTimeoutError.telemetryName = "LsToolCallTimeoutError";
  }
});
var logger90, parametersSchema5;
var init_read_bugbot = __esm({
  "../agent/dist/tools/bugbot/read/read-bugbot.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_dist();
    init_zod();
    init_common4();
    logger90 = createLogger("tools/read-bugbot");
    parametersSchema5 = external_exports.object({
      path: external_exports.string().describe("The repository-relative path of the file to read (as shown in the diff)."),
      offset: external_exports.number().optional().describe("The 1-indexed line number to start reading from. Only provide if the file is too large to read at once."),
      limit: external_exports.number().optional().describe("The number of lines to read. Only provide if the file is too large to read at once.")
    });
  }
});
function createRecordScreenToolCall(recordScreenTool) {
  return new ToolCall({
    tool: {
      case: "recordScreenToolCall",
      value: recordScreenTool
    }
  });
}
function trackRecordScreenResult(ctx, mode, toolCallId, result) {
  const contextFields = {
    requestId: getRequestId(ctx),
    parentRequestId: getParentRequestId(ctx),
    rootParentRequestId: getRootParentRequestId(ctx),
    conversationId: getConversationId(ctx),
    requestModelName: ctx.get(requestModelNameKey),
    isSubagent: getIsSubagentFromContext(ctx)
  };
  const value = result.result;
  switch (value.case) {
    case "startSuccess":
      getAgentEventTracker(ctx).trackRecordScreenExecution(ctx, {
        toolCallId,
        mode: modeStringToAnalytics(mode),
        result: "start_success",
        priorRecordingCancelled: value.value.wasPriorRecordingCancelled,
        requestedFilenameRejected: false,
        ...contextFields
      });
      return;
    case "saveSuccess":
      getAgentEventTracker(ctx).trackRecordScreenExecution(ctx, {
        toolCallId,
        mode: modeStringToAnalytics(mode),
        result: "save_success",
        recordingDurationMs: Number(value.value.recordingDurationMs),
        priorRecordingCancelled: false,
        requestedFilenameRejected: value.value.requestedFilePathRejectedReason !== void 0,
        ...contextFields
      });
      return;
    case "discardSuccess":
      getAgentEventTracker(ctx).trackRecordScreenExecution(ctx, {
        toolCallId,
        mode: modeStringToAnalytics(mode),
        result: "discard_success",
        priorRecordingCancelled: false,
        requestedFilenameRejected: false,
        ...contextFields
      });
      return;
    case "failure":
      getAgentEventTracker(ctx).trackRecordScreenExecution(ctx, {
        toolCallId,
        mode: modeStringToAnalytics(mode),
        result: "failure",
        priorRecordingCancelled: false,
        requestedFilenameRejected: false,
        ...contextFields
      });
      return;
    case void 0:
      return;
  }
}
var __addDisposableResource73, __disposeResources73, parametersSchema6, modeStringToEnum, modeStringToAnalytics, getFilePathRejectedReasonString, createRecordScreenTool;
var init_record_screen4 = __esm({
  "../agent/dist/tools/cloud-agents/record-screen/record-screen.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_record_screen_exec_pb();
    init_record_screen_tool_pb();
    init_zod();
    init_event_tracking();
    init_request_id();
    init_common4();
    __addDisposableResource73 = function (env, value, async) {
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
    __disposeResources73 = (function (SuppressedError2) {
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
    parametersSchema6 = external_exports.object({
      mode: external_exports.enum(["START_RECORDING", "SAVE_RECORDING", "DISCARD_RECORDING"]).describe("Recording mode: START_RECORDING to begin, SAVE_RECORDING to stop and save, DISCARD_RECORDING to discard"),
      save_as_filename: external_exports.string().optional().describe("Custom filename for the saved recording. Only use when mode=SAVE_RECORDING (ignored for other modes). Use to specify a human readable name describing the contents of the screen recording. Do not include slashes or file extension (absolute path and correct extension are automatically added).")
    });
    modeStringToEnum = mode => {
      switch (mode) {
        case "START_RECORDING":
          return RecordingMode.START_RECORDING;
        case "SAVE_RECORDING":
          return RecordingMode.SAVE_RECORDING;
        case "DISCARD_RECORDING":
          return RecordingMode.DISCARD_RECORDING;
        default:
          return RecordingMode.UNSPECIFIED;
      }
    };
    modeStringToAnalytics = mode => {
      switch (mode) {
        case "START_RECORDING":
          return "start";
        case "SAVE_RECORDING":
          return "save";
        case "DISCARD_RECORDING":
          return "discard";
      }
    };
    getFilePathRejectedReasonString = reason => {
      switch (reason) {
        case RequestedFilePathRejectedReason.SLASHES_NOT_ALLOWED:
          return "slashes not allowed in filename";
        case RequestedFilePathRejectedReason.UNSPECIFIED:
          return "unspecified reason";
        default:
          {
            const _exhaustiveCheck = reason;
            return `unknown reason: ${_exhaustiveCheck}`;
          }
      }
    };
    createRecordScreenTool = (resourceAccessor, promptVersion) => {
      const recordScreenExecutor = resourceAccessor.get(recordScreenExecutorResource);
      promptVersion = promptVersion ?? "latest";
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource73(env_1, createSpan(parentCtx.withName("recordScreenExecute")), false);
          const args = new RecordScreenArgs({
            mode: modeStringToEnum(rawArgs.mode),
            toolCallId: meta.toolCallId,
            saveAsFilename: rawArgs.save_as_filename
          });
          const recordScreenTool = new RecordScreenToolCall({
            args,
            result: void 0
          });
          const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createRecordScreenToolCall(recordScreenTool), meta.toolCallId, async ctx => {
            const execId = generateSeededUuid(meta.toolCallId);
            let execResult;
            try {
              execResult = await recordScreenExecutor.execute(ctx, args, {
                execId,
                hookContextCollector: meta.hookContextCollector
              });
            } catch (error3) {
              trackRecordScreenResult(ctx, rawArgs.mode, meta.toolCallId, new RecordScreenResult({
                result: {
                  case: "failure",
                  value: {
                    error: error3 instanceof Error ? error3.message : String(error3)
                  }
                }
              }));
              throw error3;
            }
            trackRecordScreenResult(ctx, rawArgs.mode, meta.toolCallId, execResult);
            switch (execResult.result.case) {
              case "startSuccess":
              case "saveSuccess":
              case "discardSuccess":
                return execResult;
              case "failure":
                throw new Error(execResult.result.value.error);
              default:
                throw new Error(`Unexpected result case: ${execResult.result.case}`);
            }
          }, result2 => createRecordScreenToolCall(new RecordScreenToolCall({
            ...recordScreenTool,
            result: result2
          })), meta.hookContextCollector);
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources73(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        if (!result.result.case) {
          return createStringResult("Unknown error", true);
        }
        switch (result.result.case) {
          case "startSuccess":
            {
              let message = "Screen recording started successfully";
              if (result.result.value.wasPriorRecordingCancelled) {
                message += " (prior ongoing recording was cancelled and discarded).";
              } else {
                message += ".";
              }
              if (result.result.value.wasSaveAsFilenameIgnored) {
                message += "\nNote: save_as_filename argument was ignored. save_as_filename should be specified when recording is saved, not started.";
              }
              return createStringResult(message);
            }
          case "saveSuccess":
            {
              const saveResult = result.result.value;
              const demoPath = saveResult.path;
              let message = `Screen recording saved successfully: ${demoPath}
`;
              if (saveResult.requestedFilePathRejectedReason !== void 0) {
                const reason = getFilePathRejectedReasonString(saveResult.requestedFilePathRejectedReason);
                message = `Requested save_as_filename is invalid (${reason}).
${message}`;
              }
              return createStringResult(message);
            }
          case "discardSuccess":
            return createStringResult("Screen recording discarded successfully");
          case "failure":
            return createStringResult(`Error: ${result.result.value.error}`, true);
          default:
            {
              const _exhaustiveCheck = result.result;
              throw new Error(`Unhandled result case: ${_exhaustiveCheck}`);
            }
        }
      };
      const name17 = "RecordScreen";
      const description3 = "Control screen recording on the VM. This tool is useful for demonstrating GUI-based changes or working manual tests to the user. Do not use for non-GUI based testing (i.e. tests run through shell commands).";
      return createZodAgentTool("RECORD_SCREEN", {
        name: name17,
        descriptionGenerator: _props => description3,
        parameters: parametersSchema6,
        execute: withSafeParsedArgs(parametersSchema6, execute, createRecordScreenToolCall(new RecordScreenToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createRecordScreenToolCall(new RecordScreenToolCall({
            result: new RecordScreenResult({
              result: {
                case: "failure",
                value: {
                  error: errorMessage4
                }
              }
            })
          }));
        }
      });
    };
  }
});
var parametersSchema7;
var init_reflect2 = __esm({
  "../agent/dist/tools/cloud-agents/reflect.js"() {
    "use strict";

    init_dist17();
    init_zod();
    init_common4();
    parametersSchema7 = external_exports.object({
      unexpected_action_outcomes: external_exports.string().describe("(1-2 sentences) Look through each action you have tried so far, and identify what changed from the screenshot before the action to the screenshot after the action, if anything. You must look at past screenshots yourself to determine what the results were. Then, in a few words, analyze each case where the action did *not* have the desired effect (e.g. a click or scroll that did not change the page at all). NEVER rely on past commentary, you MUST analyze the screenshots yourself. For each surprising observation, analyze why it might have happened, now that you are looking at it closely. Common cases: 1. Popups/models: If a step didn't produce the expected result, a common cause is that there was a popup or modal elsewhere on the page that blocked the action you were trying to take. 2. Scrolling in a page region: If a scroll step didn't work as intended, the most common cause (if a popup didn't block the action entirely) is that you were trying to scroll in a specific region of the page. To do that, you must position the cursor in that region (ideally on the scrollbar associated with that region) and then scroll an appropriate amount. For smaller regions, you usually want to scroll a smaller amount (1 or 2 mouse wheel units). 3. State already set: Sometimes clicking on an element has no effect because the page already is in the desired state. For instance, in Google Sheets, clicking a sheet that is already selected has no visible effect."),
      relevant_instructions: external_exports.string().describe("(brief bullet points) Go through the instructions you've been given and highlight specific details that are relevant to the current situation."),
      scenario_analysis: external_exports.string().describe("(1-2 sentences) Identify possible scenarios that you might be in. Start with scenarios explicitly referenced in the instructions or memories, then go through any relevant general scenarios applicable to your current task (e.g. scenario where the next item cannot be found, or where the tab is not loading). For each scenario, briefly imagine the case where you are in that scenario, and the case where you are not."),
      critical_synthesis: external_exports.string().describe("(1 sentence) Based on all of your analysis so far, reflect on whether you are on the right track to achieve your task, or have already completed it. If the task is not complete, how can you update your approach to be more effective and efficient?"),
      next_steps: external_exports.string().describe("Your decision for how to proceed based on your analysis. Can be one of: 1. 'Continue with the current approach' 2. 'Try [new idea for what to do next]' 3. 'Give up' 4. 'Task is complete (<confidence_score>%)' ")
    });
  }
});
function createReflectGeneralToolCall(reflectTool) {
  return new ToolCall({
    tool: {
      case: "reflectToolCall",
      value: reflectTool
    }
  });
}
function createReflectGeneralParametersSchema(overrides) {
  const shape = {};
  for (const [fieldName, defaultDescription] of Object.entries(REFLECT_GENERAL_FIELD_DESCRIPTIONS)) {
    const overrideDescription = overrides?.fieldDescriptions?.[fieldName];
    if (overrideDescription === null) {
      continue;
    }
    shape[fieldName] = external_exports.string().describe(overrideDescription || defaultDescription);
  }
  return external_exports.object(shape);
}
function resultToString(result, resultSuffix) {
  const appendSuffix = text4 => `${text4}${resultSuffix ?? ""}`;
  switch (result.result.case) {
    case "success":
      return appendSuffix("Reflection completed successfully. Now in your next step you must NOT use the `Reflect` tool as you cannot use two `Reflect` tools in a row.");
    case "error":
      return appendSuffix(`Error: ${result.result.value.error}`);
    case void 0:
      return appendSuffix("Unknown error");
    default:
      {
        const _exhaustive = result.result;
        throw new Error(`Unhandled result case: ${_exhaustive}`);
      }
  }
}
var __addDisposableResource74, __disposeResources74, REFLECT_GENERAL_TOOL_IDENTIFIER, REFLECT_GENERAL_FIELD_DESCRIPTIONS, REFLECT_GENERAL_TOOL_DESCRIPTION, createReflectGeneralTool;