function createReadLintsToolCall2(readLintsTool) {
  return new ToolCall({
    tool: {
      case: "readLintsToolCall",
      value: readLintsTool
    }
  });
}
function createSuccessResult4(fileDiagnostics, totalDiagnostics) {
  return new ReadLintsToolResult({
    result: {
      case: "success",
      value: new ReadLintsToolSuccess({
        fileDiagnostics,
        totalFiles: fileDiagnostics.length,
        totalDiagnostics
      })
    }
  });
}
function createErrorResult3(error3) {
  return new ReadLintsToolResult({
    result: {
      case: "error",
      value: new ReadLintsToolError({
        errorMessage: error3
      })
    }
  });
}
var __addDisposableResource96, __disposeResources96, logger100, readLintsParametersSchema, STALE_LINTS_REMINDER, createReadLintsTool;
var init_read_lints = __esm({
  "../agent/dist/tools/core/read-lints.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_diagnostics_exec_pb();
    init_read_lints_tool_pb();
    init_utils_pb();
    init_zod();
    init_overridable_config();
    init_common4();
    init_lenient_array();
    __addDisposableResource96 = function (env, value, async) {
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
    __disposeResources96 = (function (SuppressedError2) {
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
    logger100 = createLogger("@anysphere/agent/tools/read-lints");
    readLintsParametersSchema = external_exports.object({
      paths: lenientArray(external_exports.array(external_exports.string()), {
        field: "paths",
        primitiveItems: true
      }).optional().describe("Optional. An array of paths to files or directories to read linter errors for. You can use either relative paths in the workspace or absolute paths. If provided, returns diagnostics for the specified files/directories only. If not provided, returns diagnostics for all files in the workspace.")
    }).passthrough();
    STALE_LINTS_REMINDER = 'Lints marked "stale" were computed on an older version of the file, and may be outdated.';
    createReadLintsTool = (resourceAccessor, promptVersion, options2) => {
      promptVersion = promptVersion ?? "latest";
      const executor = resourceAccessor.get(diagnosticsExecutorResource);
      const fileOperationLockManager = options2?.fileOperationLockManager;
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource96(env_1, createSpan(parentCtx.withName("readLintsExecute")), false);
          const rawArgsWithExtra = rawArgs;
          if (rawArgsWithExtra.offset !== void 0 || rawArgsWithExtra.limit !== void 0) {
            logger100.info(spanCtxt.ctx, "ReadLints called with offset or limit", {
              offset: rawArgsWithExtra.offset,
              limit: rawArgsWithExtra.limit,
              paths: rawArgs.paths,
              toolCallId: meta.toolCallId
            });
          }
          const toolArgs2 = new ReadLintsToolArgs({
            paths: rawArgs.paths
          });
          const baseToolCall = new ReadLintsToolCall({
            args: toolArgs2,
            result: void 0
          });
          const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createReadLintsToolCall2(baseToolCall), meta.toolCallId, async ctx => {
            const fileDiagnosticsResults = [];
            let totalDiagnostics = 0;
            const paths = rawArgs.paths || [];
            const errors = [];
            let hasTimeoutError = false;
            let hasNonTimeoutError = false;
            for (const path57 of paths) {
              const env_2 = {
                stack: [],
                error: void 0,
                hasError: false
              };
              try {
                const _lockHandle = __addDisposableResource96(env_2, fileOperationLockManager === void 0 ? void 0 : await fileOperationLockManager.waitForLock(ctx, path57), false);
                const abortController = new AbortController();
                try {
                  const timeoutId = setTimeout(() => {
                    abortController.abort();
                  }, READ_LINT_TIMEOUT_MS(spanCtxt.ctx));
                  let result2;
                  try {
                    const execArgs = new DiagnosticsArgs({
                      path: path57,
                      toolCallId: meta.toolCallId
                    });
                    result2 = await executor.execute(ctx, execArgs, {
                      execId: generateSeededUuid(`${meta.toolCallId}-readlints-${path57}`),
                      hookContextCollector: meta.hookContextCollector
                    });
                  } finally {
                    clearTimeout(timeoutId);
                  }
                  if (abortController.signal.aborted) {
                    const errorMessage4 = `Failed to get diagnostics for ${path57}: Request timed out after 10 seconds`;
                    errors.push(errorMessage4);
                    hasTimeoutError = true;
                    logger100.error(spanCtxt.ctx, "ReadLintsTool aborted", errorMessage4);
                    continue;
                  }
                  if (result2.result.case === "success") {
                    const success = result2.result.value;
                    const diagnosticItems = success.diagnostics.filter(diag => diag.severity === DiagnosticSeverity.ERROR || diag.severity === DiagnosticSeverity.WARNING).map(diag => new DiagnosticItem({
                      severity: diag.severity,
                      range: new DiagnosticRange({
                        start: new Position({
                          line: diag.range?.start?.line ?? 0,
                          column: diag.range?.start?.column ?? 0
                        }),
                        end: new Position({
                          line: diag.range?.end?.line ?? 0,
                          column: diag.range?.end?.column ?? 0
                        })
                      }),
                      message: diag.message,
                      source: diag.source,
                      code: diag.code,
                      isStale: diag.isStale ?? false
                    }));
                    fileDiagnosticsResults.push(new FileDiagnostics({
                      path: success.path,
                      diagnostics: diagnosticItems,
                      diagnosticsCount: diagnosticItems.length
                    }));
                    totalDiagnostics += diagnosticItems.length;
                  } else {
                    let errorMessage4 = `Failed to get diagnostics for ${path57}: `;
                    switch (result2.result.case) {
                      case "error":
                        errorMessage4 += result2.result.value.error;
                        break;
                      case "rejected":
                        errorMessage4 += `Rejected - ${result2.result.value.reason}`;
                        break;
                      case "fileNotFound":
                        errorMessage4 += "File not found";
                        break;
                      case "permissionDenied":
                        errorMessage4 += "Permission denied";
                        break;
                      default:
                        errorMessage4 += "Unknown error";
                    }
                    errors.push(errorMessage4);
                    hasNonTimeoutError = true;
                    logger100.error(spanCtxt.ctx, "ReadLintsTool error message", errorMessage4);
                  }
                } catch (error3) {
                  let errorMessage4 = `Failed to get diagnostics for ${path57}: `;
                  if (error3 instanceof Error && error3.name === "AbortError" && abortController.signal.aborted) {
                    errorMessage4 += "Request timed out after 10 seconds";
                    hasTimeoutError = true;
                  } else {
                    errorMessage4 += error3 instanceof Error ? error3.message : String(error3);
                    hasNonTimeoutError = true;
                  }
                  errors.push(errorMessage4);
                  logger100.error(spanCtxt.ctx, "ReadLintsTool error", error3);
                }
              } catch (e_2) {
                env_2.error = e_2;
                env_2.hasError = true;
              } finally {
                __disposeResources96(env_2);
              }
            }
            if (fileDiagnosticsResults.length > 0) {
              return createSuccessResult4(fileDiagnosticsResults, totalDiagnostics);
            } else if (errors.length > 0) {
              const joinedErrors = errors.join("; ");
              if (hasTimeoutError && !hasNonTimeoutError) {
                throw new ToolTimeoutError({
                  clientVisibleErrorMessage: joinedErrors,
                  modelVisibleErrorMessage: joinedErrors,
                  error: joinedErrors
                });
              }
              throw new ToolCallUnexpectedEnvironmentError(joinedErrors);
            } else if (paths.length === 0) {
              return createSuccessResult4([], 0);
            } else {
              throw new ToolCallUnexpectedEnvironmentError("No diagnostics found for the specified paths");
            }
          }, result2 => createReadLintsToolCall2(new ReadLintsToolCall({
            ...baseToolCall,
            result: result2
          })), meta.hookContextCollector);
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources96(env_1);
        }
      };
      const render2 = async (_ctx, {
        result
      }, _props) => {
        switch (result.case) {
          case "success":
            {
              const value = result.value;
              if (value.totalDiagnostics === 0) {
                return createStringResult("No linter errors found.");
              }
              const output = [];
              let hasStaleLints = false;
              const useNewFormatting = promptVersion !== "dsv3-1018";
              const linePrefix = useNewFormatting ? "L" : "Line ";
              for (const fileDiag of value.fileDiagnostics) {
                if (fileDiag.diagnosticsCount > 0) {
                  output.push(`
${fileDiag.path} (${fileDiag.diagnosticsCount} error${fileDiag.diagnosticsCount > 1 ? "s" : ""}):`);
                  for (const diag of fileDiag.diagnostics) {
                    const severity = diag.severity === DiagnosticSeverity.ERROR ? "ERROR" : diag.severity === DiagnosticSeverity.WARNING ? "WARNING" : diag.severity === DiagnosticSeverity.INFORMATION ? "INFO" : "HINT";
                    const staleSuffix = diag.isStale === true && useNewFormatting ? ", stale" : "";
                    if (diag.isStale === true) {
                      hasStaleLints = true;
                    }
                    output.push(`  [${severity}] ${linePrefix}${diag.range?.start?.line ?? 0}:${diag.range?.start?.column ?? 0} - ${diag.message}${diag.source ? ` (${diag.source})` : ""}${staleSuffix}`);
                  }
                }
              }
              const rendered = createStringResult(`Found ${value.totalDiagnostics} linter error${value.totalDiagnostics > 1 ? "s" : ""} in ${value.totalFiles} file${value.totalFiles > 1 ? "s" : ""}:${output.join("\n")}`);
              if (hasStaleLints && promptVersion !== "dsv3-1018") {
                return appendSystemReminder(rendered, STALE_LINTS_REMINDER);
              }
              return rendered;
            }
          case "error":
            return createStringResult(`Error: ${result.value.errorMessage}`);
          case void 0:
            return createStringResult("Unknown error");
          default:
            {
              const _exhaustiveCheck = result;
              throw new Error(`Unhandled result case: ${_exhaustiveCheck}`);
            }
        }
      };
      const toolName = promptVersion === "dsv3-1018" ? "read_lints" : "ReadLints";
      function getDescription6(version4) {
        switch (version4) {
          case "cursor-0226":
            return "Read and display linter errors from the current workspace. You can provide paths to specific files or directories, or omit the argument to get diagnostics for all files.";
          case "gpt5-codex":
          case "codex-cloud":
            return `Read linter warnings/errors. Only includes IDE diagnostics, which can occasionally be outdated. Optional paths array limits scope. Skip for unchanged files and ignore issues that existed before your changes.`;
          default:
            return `Read and display linter errors from the current workspace. You can provide paths to specific files or directories, or omit the argument to get diagnostics for all files.

- If a file path is provided, returns diagnostics for that file only
- If a directory path is provided, returns diagnostics for all files within that directory
- If no path is provided, returns diagnostics for all files in the workspace
- This tool can return linter errors that were already present before your edits, so avoid calling it with a very wide scope of files
- NEVER call this tool on a file unless you've edited it or are about to edit it`;
        }
      }
      const description3 = getDescription6(promptVersion);
      return createZodAgentTool("READ_LINTS", {
        name: toolName,
        contextType: {
          type: "dynamic",
          conciseStaticContext: "Check for linter errors after substantive edits."
        },
        descriptionGenerator: _props => description3,
        parameters: readLintsParametersSchema,
        execute: withSafeParsedArgs(readLintsParametersSchema, execute, createReadLintsToolCall2(new ReadLintsToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createReadLintsToolCall2(new ReadLintsToolCall({
            result: createErrorResult3(errorMessage4)
          }));
        }
      });
    };
  }
});
function toProtoFinding(f2) {
  return new RecordCiInvestigationFinding({
    checkName: f2.checkName,
    detailsUrl: f2.detailsUrl,
    tldr: f2.tldr,
    rootCause: f2.rootCause,
    failingSignal: f2.failingSignal,
    suggestedNextStep: f2.suggestedNextStep,
    diffRelation: f2.diffRelation,
    diffRelationEvidence: f2.diffRelationEvidence,
    flakeAssessment: f2.flakeAssessment,
    flakeEvidence: f2.flakeEvidence,
    rerunAvailable: f2.rerunAvailable,
    rerunEvidence: f2.rerunEvidence,
    recommendedAction: f2.recommendedAction,
    recommendedActionEvidence: f2.recommendedActionEvidence,
    confidence: f2.confidence
  });
}
function toProtoOverall(o) {
  return new RecordCiInvestigationOverall({
    summary: o.summary,
    themes: o.themes ?? [],
    recommendedAction: o.recommendedAction,
    recommendedActionEvidence: o.recommendedActionEvidence,
    checkKeys: o.checkKeys ?? []
  });
}
function createRecordCiInvestigationFindingsToolCall(toolCall) {
  return new ToolCall({
    tool: {
      case: "recordCiInvestigationFindingsToolCall",
      value: toolCall
    }
  });
}
function resultToString8(result) {
  switch (result.result.case) {
    case "success":
      return result.result.value.message;
    case "error":
      return `Error recording CI findings: ${result.result.value.error}`;
    case void 0:
      return "Unknown CI investigation findings result";
    default:
      {
        const _exhaustive = result.result;
        throw new Error(`Unhandled result case: ${String(_exhaustive)}`);
      }
  }
}
var __addDisposableResource97, __disposeResources97, findingSchema, overallSchema, parametersSchema24, createRecordCiInvestigationFindingsTool;
var init_record_ci_investigation_findings = __esm({
  "../agent/dist/tools/core/record-ci-investigation-findings.js"() {
    "use strict";

    init_dist17();
    init_dist();
    init_agent_pb();
    init_record_ci_investigation_findings_tool_pb();
    init_zod();
    init_common4();
    __addDisposableResource97 = function (env, value, async) {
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
    __disposeResources97 = (function (SuppressedError2) {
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
    findingSchema = external_exports.object({
      checkName: external_exports.string().min(1),
      detailsUrl: external_exports.string().optional(),
      tldr: external_exports.string().min(1),
      rootCause: external_exports.string().optional(),
      failingSignal: external_exports.string().optional(),
      suggestedNextStep: external_exports.string().optional(),
      diffRelation: external_exports.enum(["related", "unrelated", "unknown"]).optional(),
      diffRelationEvidence: external_exports.string().optional(),
      flakeAssessment: external_exports.enum(["likely", "unlikely", "unknown"]).optional(),
      flakeEvidence: external_exports.string().optional(),
      rerunAvailable: external_exports.boolean().optional(),
      rerunEvidence: external_exports.string().optional(),
      recommendedAction: external_exports.enum(["fix", "rerun", "wait", "ignore", "ask", "investigate"]).optional(),
      recommendedActionEvidence: external_exports.string().optional(),
      confidence: external_exports.enum(["high", "medium", "low"]).optional()
    });
    overallSchema = external_exports.object({
      summary: external_exports.string().min(1),
      themes: external_exports.array(external_exports.string()).optional(),
      recommendedAction: external_exports.enum(["fix", "rerun", "wait", "ignore", "ask", "investigate"]).optional(),
      recommendedActionEvidence: external_exports.string().optional(),
      checkKeys: external_exports.array(external_exports.string()).optional()
    });
    parametersSchema24 = external_exports.object({
      findings: external_exports.array(findingSchema).min(1).describe("One entry per failing CI check investigated. checkName and detailsUrl must match the check identity from the prompt verbatim."),
      overall: overallSchema.optional().describe("Optional cross-check summary when multiple checks were investigated in one turn.")
    });
    createRecordCiInvestigationFindingsTool = () => {
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource97(env_1, createSpan(parentCtx.withName("recordCiInvestigationFindingsExecute")), false);
          const args = new RecordCiInvestigationFindingsArgs({
            findings: rawArgs.findings.map(toProtoFinding),
            overall: rawArgs.overall ? toProtoOverall(rawArgs.overall) : void 0,
            toolCallId: meta.toolCallId
          });
          const baseToolCall = new RecordCiInvestigationFindingsToolCall({
            args,
            result: void 0
          });
          return interactionHandler.executeToolCall(spanCtxt.ctx, createRecordCiInvestigationFindingsToolCall(baseToolCall), meta.toolCallId, async () => new RecordCiInvestigationFindingsResult({
            result: {
              case: "success",
              value: new RecordCiInvestigationFindingsSuccess({
                message: "Recorded CI investigation findings for the Checks panel."
              })
            }
          }), result => createRecordCiInvestigationFindingsToolCall(new RecordCiInvestigationFindingsToolCall({
            ...baseToolCall,
            result
          })));
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources97(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        return createStringResult(resultToString8(result));
      };
      return createZodAgentTool("RECORD_CI_INVESTIGATION_FINDINGS", {
        name: "record_ci_investigation_findings",
        descriptionGenerator: () => "Record structured CI investigation results for the Checks panel after subagent investigation completes. Call once per investigation turn with one finding per failing check and an optional overall summary. Does not modify the repo or storage; findings are read from this tool call by the UI.",
        parameters: parametersSchema24,
        execute: withSafeParsedArgs(parametersSchema24, execute, createRecordCiInvestigationFindingsToolCall(new RecordCiInvestigationFindingsToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createRecordCiInvestigationFindingsToolCall(new RecordCiInvestigationFindingsToolCall({
            result: new RecordCiInvestigationFindingsResult({
              result: {
                case: "error",
                value: new RecordCiInvestigationFindingsError({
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
function createSearchConversationsToolCall(searchConversationsTool) {
  return new ToolCall({
    tool: {
      case: "searchConversationsToolCall",
      value: searchConversationsTool
    }
  });
}
function formatConversationSearchHit(hit, index) {
  const updatedAt = hit.updatedAtMs === BigInt(0) ? "unknown" : new Date(Number(hit.updatedAtMs)).toISOString();
  const source = CONVERSATION_SEARCH_SOURCE_LABELS[hit.source] ?? "unknown";
  const lines2 = [`${index + 1}. [${source}] "${hit.title}" (id: ${hit.conversationId}, updated: ${updatedAt})`];
  if (hit.snippet !== void 0 && hit.snippet.length > 0) {
    lines2.push(`   snippet: ${hit.snippet}`);
  }
  return lines2.join("\n");
}
function formatConversationSearchSuccess(success) {
  const lines2 = success.hits.length === 0 ? ["No matching conversations found."] : [`Found ${success.hits.length} conversation${success.hits.length === 1 ? "" : "s"}:`, ...success.hits.map((hit, index) => formatConversationSearchHit(hit, index))];
  if (success.truncated) {
    lines2.push("Additional matches were omitted because the result limit was reached.");
  }
  if (success.rebuilding) {
    lines2.push("The conversation search index is rebuilding; results may be incomplete.");
  }
  if (success.partial) {
    lines2.push("Search stopped early; partial results were returned.");
  }
  return lines2.join("\n");
}
function formatConversationSearchResult(result) {
  switch (result.result.case) {
    case "success":
      return formatConversationSearchSuccess(result.result.value);
    case "error":
      return `Conversation search failed: ${result.result.value.error}`;
    case void 0:
      return "Conversation search returned no result.";
    default:
      {
        const _exhaustiveCheck = result.result;
        throw new Error(`Unhandled result case: ${_exhaustiveCheck}`);
      }
  }
}
var __addDisposableResource98, __disposeResources98, parametersSchema25, CONVERSATION_SEARCH_SOURCE_LABELS, createSearchConversationsTool;
var init_search_conversations = __esm({
  "../agent/dist/tools/core/search-conversations/search-conversations.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_conversation_search_exec_pb();
    init_search_conversations_tool_pb();
    init_zod();
    init_common4();
    __addDisposableResource98 = function (env, value, async) {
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
    __disposeResources98 = (function (SuppressedError2) {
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
    parametersSchema25 = external_exports.object({
      query: external_exports.string().min(1).describe("One or two keywords, or a short exact phrase in quotes, to search for in conversation titles and visible user/assistant message text. Every unquoted keyword must match the same conversation; use separate searches for additional keywords."),
      limit: external_exports.number().int().min(1).max(100).optional().describe("Maximum number of conversation results to return (1-100). Defaults to 20.")
    });
    CONVERSATION_SEARCH_SOURCE_LABELS = {
      [ConversationSearchSource.UNSPECIFIED]: "unknown",
      [ConversationSearchSource.LOCAL]: "local",
      [ConversationSearchSource.CLOUD_CACHE]: "cloud-cache"
    };
    createSearchConversationsTool = resourceAccessor => {
      const conversationSearchExecutor = resourceAccessor.get(conversationSearchExecutorResource);
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource98(env_1, createSpan(parentCtx.withName("searchConversationsExecute")), false);
          const args = new ConversationSearchArgs({
            query: rawArgs.query,
            toolCallId: meta.toolCallId,
            limit: rawArgs.limit
          });
          const baseToolCall = new SearchConversationsToolCall({
            args
          });
          return await interactionHandler.executeToolCall(spanCtxt.ctx, createSearchConversationsToolCall(baseToolCall), meta.toolCallId, async ctx => {
            const execId = generateSeededUuid(meta.toolCallId);
            const execResult = await conversationSearchExecutor.execute(ctx, args, {
              execId,
              hookContextCollector: meta.hookContextCollector
            });
            switch (execResult.result.case) {
              case "success":
                return execResult;
              case "error":
                {
                  const error3 = execResult.result.value.error;
                  throw new ToolCallError({
                    clientVisibleErrorMessage: error3,
                    modelVisibleErrorMessage: error3,
                    error: error3
                  });
                }
              default:
                throw new Error(`Unexpected result case: ${execResult.result.case}`);
            }
          }, result => createSearchConversationsToolCall(new SearchConversationsToolCall({
            ...baseToolCall,
            result
          })), meta.hookContextCollector);
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources98(env_1);
        }
      };
      return createZodAgentTool("SEARCH_CONVERSATIONS", {
        name: "SearchConversations",
        descriptionGenerator: _props => "Search a fast local index of the user's local conversations and cached cloud agent conversations. Every unquoted keyword must match the same conversation, so queries with many keywords often return no results; run several searches with 1\u20132 keywords each instead. Use quotes only for a short exact phrase. Returns conversation IDs, titles, and short snippets\u2014not full transcripts. Some cloud agent conversations may not be searchable.",
        parameters: parametersSchema25,
        execute: withSafeParsedArgs(parametersSchema25, execute, createSearchConversationsToolCall(new SearchConversationsToolCall())),
        render: async (_ctx, result, _props) => createStringResult(formatConversationSearchResult(result)),
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof ToolCallError ? error3.modelVisibleErrorMessage : "Conversation search failed";
          return createSearchConversationsToolCall(new SearchConversationsToolCall({
            result: new ConversationSearchResult({
              result: {
                case: "error",
                value: new ConversationSearchError({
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