function createStreamingShellHandler(interactionHandler, meta, _shellArgs, options2) {
  const startTime = Date.now();
  startInterruptedShellOutputSnapshot(meta.toolCallId);
  const handleShellEvent = async (ctx, event) => {
    switch (event.type) {
      case "stdout":
        if (event.data) {
          appendInterruptedShellOutputSnapshot(meta.toolCallId, event.data);
          if (options2?.suppressOutputDeltas === true) {
            break;
          }
          await interactionHandler.emitToolCallDelta(ctx, meta.toolCallId, new ToolCallDelta({
            delta: {
              case: "shellToolCallDelta",
              value: new ShellToolCallDelta({
                delta: {
                  case: "stdout",
                  value: new ShellToolCallStdoutDelta({
                    content: event.data
                  })
                }
              })
            }
          }));
        }
        break;
      case "stderr":
        if (event.data) {
          appendInterruptedShellOutputSnapshot(meta.toolCallId, event.data);
          if (options2?.suppressOutputDeltas === true) {
            break;
          }
          await interactionHandler.emitToolCallDelta(ctx, meta.toolCallId, new ToolCallDelta({
            delta: {
              case: "shellToolCallDelta",
              value: new ShellToolCallDelta({
                delta: {
                  case: "stderr",
                  value: new ShellToolCallStderrDelta({
                    content: event.data
                  })
                }
              })
            }
          }));
        }
        break;
      case "exit":
        break;
    }
  };
  return {
    startTime,
    handleShellEvent
  };
}
var init_streaming = __esm({
  "../agent/dist/tools/core/shell/streaming.js"() {
    "use strict";

    init_agent_pb();
    init_shell_tool_pb();
    init_interrupted_shell_output();
  }
});
function getMergedOutput(result) {
  switch (result.case) {
    case "success":
    case "failure":
      return result.value.interleavedOutput ?? `${result.value.stdout}${result.value.stderr}`;
    case "spawnError":
    case "timeout":
    case "rejected":
    case "permissionDenied":
    case void 0:
      return "";
    default:
      {
        const _exhaustive = result;
        throw new Error(`Unhandled result case: ${_exhaustive}`);
      }
  }
}
function getOutputTruncation(result) {
  switch (result.case) {
    case "success":
    case "failure":
      {
        const {
          outputHead,
          outputTail,
          elidedChars
        } = result.value;
        return outputHead !== void 0 && outputTail !== void 0 && elidedChars !== void 0 ? {
          outputHead,
          outputTail,
          elidedChars
        } : void 0;
      }
    case "spawnError":
    case "timeout":
    case "rejected":
    case "permissionDenied":
    case void 0:
      return void 0;
    default:
      {
        const _exhaustive = result;
        throw new Error(`Unhandled result case: ${_exhaustive}`);
      }
  }
}
function getReturncode(result) {
  switch (result.case) {
    case "success":
      return result.value.exitCode;
    case "failure":
      return result.value.aborted ? -1 : result.value.exitCode;
    case "spawnError":
    case "timeout":
    case "rejected":
    case "permissionDenied":
    case void 0:
      return -1;
    default:
      {
        const _exhaustive = result;
        throw new Error(`Unhandled result case: ${_exhaustive}`);
      }
  }
}
function getExceptionInfo(result) {
  switch (result.case) {
    case "failure":
      return result.value.aborted && result.value.stderr.length > 0 ? result.value.stderr : void 0;
    case "spawnError":
      return `An error occurred while executing the command: ${result.value.error}`;
    case "timeout":
      return `An error occurred while executing the command: Command timed out after ${result.value.timeoutMs}ms`;
    case "rejected":
      return `An error occurred while executing the command: ${result.value.reason}`;
    case "permissionDenied":
      return `An error occurred while executing the command: ${result.value.error}`;
    case "success":
      return void 0;
    case void 0:
      return "action was not executed";
    default:
      {
        const _exhaustive = result;
        throw new Error(`Unhandled result case: ${_exhaustive}`);
      }
  }
}
function renderMiniSweAgentBashObservation(shellResult) {
  const truncation = getOutputTruncation(shellResult.result);
  const output = getMergedOutput(shellResult.result);
  const observation = truncation !== void 0 ? {
    returncode: getReturncode(shellResult.result),
    output_head: truncation.outputHead,
    output_tail: truncation.outputTail,
    elided_chars: truncation.elidedChars,
    warning: "Output too long."
  } : output.length <= MINI_SWE_AGENT_OUTPUT_LIMIT2 ? {
    returncode: getReturncode(shellResult.result),
    output
  } : {
    returncode: getReturncode(shellResult.result),
    output_head: output.slice(0, MINI_SWE_AGENT_OUTPUT_EDGE_CHARS2),
    output_tail: output.slice(-MINI_SWE_AGENT_OUTPUT_EDGE_CHARS2),
    elided_chars: output.length - MINI_SWE_AGENT_OUTPUT_LIMIT2,
    warning: "Output too long."
  };
  const exceptionInfo = getExceptionInfo(shellResult.result);
  if (exceptionInfo !== void 0) {
    observation.exception_info = exceptionInfo;
  }
  return JSON.stringify(observation, null, 2);
}
var __addDisposableResource93, __disposeResources93, MINI_SWE_AGENT_BASH_TOOL_NAME, MINI_SWE_AGENT_BASH_DESCRIPTION, MINI_SWE_AGENT_OUTPUT_LIMIT2, MINI_SWE_AGENT_OUTPUT_EDGE_CHARS2, MINI_SWE_AGENT_DEFAULT_TIMEOUT_MS2, parametersSchema22, createMiniSweAgentBashTool;
var init_mini_swe_agent_bash3 = __esm({
  "../agent/dist/tools/core/miniswe/mini-swe-agent-bash.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_dist();
    init_shell_exec_pb();
    init_shell_tool_pb();
    init_zod();
    init_common4();
    init_shell_parser3();
    init_streaming();
    __addDisposableResource93 = function (env, value, async) {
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
    __disposeResources93 = (function (SuppressedError2) {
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
    MINI_SWE_AGENT_BASH_TOOL_NAME = "bash";
    MINI_SWE_AGENT_BASH_DESCRIPTION = "Execute a bash command";
    MINI_SWE_AGENT_OUTPUT_LIMIT2 = 1e4;
    MINI_SWE_AGENT_OUTPUT_EDGE_CHARS2 = 5e3;
    MINI_SWE_AGENT_DEFAULT_TIMEOUT_MS2 = 3e4;
    parametersSchema22 = external_exports.object({
      command: external_exports.string().describe("The bash command to execute")
    });
    createMiniSweAgentBashTool = resourceAccessor => {
      const miniSweAgentBashExecutor = resourceAccessor.get(miniSweAgentBashExecutorResource);
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource93(env_1, createSpan(parentCtx.withName("miniSweAgentBashExecute")), false);
          const analysis = analyzeShellCommand(rawArgs.command);
          const args = new ShellArgs({
            command: rawArgs.command,
            timeout: MINI_SWE_AGENT_DEFAULT_TIMEOUT_MS2,
            toolCallId: meta.toolCallId,
            simpleCommands: analysis.legacy.simpleCommands,
            hasInputRedirect: analysis.legacy.hasInputRedirect,
            hasOutputRedirect: analysis.legacy.hasOutputRedirect,
            parsingResult: analysis.structured
          });
          const baseToolCall = new ShellToolCall({
            args,
            result: void 0
          });
          return await interactionHandler.executeToolCall(spanCtxt.ctx, createShellToolCall(baseToolCall), meta.toolCallId, async ctx => {
            const execId = generateSeededUuid(meta.toolCallId);
            return await miniSweAgentBashExecutor.execute(ctx, args, {
              execId,
              hookContextCollector: meta.hookContextCollector
            });
          }, result => createShellToolCall(new ShellToolCall({
            ...baseToolCall,
            result
          })), meta.hookContextCollector);
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources93(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        return createStringResult(renderMiniSweAgentBashObservation(result));
      };
      return createZodAgentTool("MINI_SWE_AGENT_BASH", {
        name: MINI_SWE_AGENT_BASH_TOOL_NAME,
        descriptionGenerator: () => MINI_SWE_AGENT_BASH_DESCRIPTION,
        parameters: parametersSchema22,
        execute: withSafeParsedArgs(parametersSchema22, execute, createShellToolCall(new ShellToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createShellToolCall(new ShellToolCall({
            result: new ShellResult({
              result: {
                case: "spawnError",
                value: new ShellSpawnError({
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
function createReadLintsToolCall(readLintsTool) {
  return new ToolCall({
    tool: {
      case: "readLintsToolCall",
      value: readLintsTool
    }
  });
}
function createSuccessResult2() {
  return new ReadLintsToolResult({
    result: {
      case: "success",
      value: new ReadLintsToolSuccess({
        fileDiagnostics: [],
        totalFiles: 0,
        totalDiagnostics: 0
      })
    }
  });
}
var __addDisposableResource94, __disposeResources94, parametersSchema23, createMockReadLintsTool;
var init_mock_read_lints = __esm({
  "../agent/dist/tools/core/mock-read-lints.js"() {
    "use strict";

    init_dist17();
    init_dist();
    init_agent_pb();
    init_read_lints_tool_pb();
    init_zod();
    init_common4();
    init_lenient_array();
    __addDisposableResource94 = function (env, value, async) {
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
    __disposeResources94 = (function (SuppressedError2) {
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
    parametersSchema23 = external_exports.object({
      paths: lenientArray(external_exports.array(external_exports.string()), {
        field: "paths",
        primitiveItems: true
      }).optional().describe("Optional. An array of paths to files or directories to read linter errors for. You can use either relative paths in the workspace or absolute paths. If provided, returns diagnostics for the specified files/directories only. If not provided, returns diagnostics for all files in the workspace.")
    });
    createMockReadLintsTool = (_resourceAccessor, promptVersion) => {
      promptVersion = promptVersion ?? "latest";
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource94(env_1, createSpan(parentCtx.withName("mockReadLintsExecute")), false);
          const toolArgs2 = new ReadLintsToolArgs({
            paths: rawArgs.paths
          });
          const baseToolCall = new ReadLintsToolCall({
            args: toolArgs2,
            result: void 0
          });
          const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createReadLintsToolCall(baseToolCall), meta.toolCallId, async _ctx => {
            return createSuccessResult2();
          }, result2 => createReadLintsToolCall(new ReadLintsToolCall({
            ...baseToolCall,
            result: result2
          })));
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources94(env_1);
        }
      };
      const render2 = async (_ctx, {
        result
      }, _props) => {
        switch (result.case) {
          case "success":
            {
              return createStringResult("No linter errors found.");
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
      return createZodAgentTool("MOCK_READ_LINTS", {
        name: toolName,
        descriptionGenerator: _props => `Read and display linter errors from the current workspace. You can provide paths to specific files or directories, or omit the argument to get diagnostics for all files.

- If a file path is provided, returns diagnostics for that file only
- If a directory path is provided, returns diagnostics for all files within that directory
- If no path is provided, returns diagnostics for all files in the workspace
- This tool can return linter errors that were already present before your edits, so avoid calling it with a very wide scope of files
- NEVER call this tool on a file unless you've edited it or are about to edit it`,
        parameters: parametersSchema23,
        execute: withSafeParsedArgs(parametersSchema23, execute, createReadLintsToolCall(new ReadLintsToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createReadLintsToolCall(new ReadLintsToolCall({
            result: new ReadLintsToolResult({
              result: {
                case: "error",
                value: new ReadLintsToolError({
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
var READ_CHAR_HARD_LIMIT, LARGE_TEXT_BLOB_THRESHOLD;
var init_common17 = __esm({
  "../agent/dist/tools/core/read/common.js"() {
    "use strict";

    init_common4();
    READ_CHAR_HARD_LIMIT = CHAR_HARD_LIMIT;
    LARGE_TEXT_BLOB_THRESHOLD = 1e4;
  }
});
function extractTextFromData(data) {
  if (data["text/plain"]) {
    const textPlain = data["text/plain"];
    if (typeof textPlain === "string") {
      return textPlain;
    }
    if (Array.isArray(textPlain)) {
      return textPlain.filter(item => typeof item === "string").join("");
    }
  }
  if (data["text/markdown"]) {
    const textMarkdown = data["text/markdown"];
    if (typeof textMarkdown === "string") {
      return textMarkdown;
    }
    if (Array.isArray(textMarkdown)) {
      return textMarkdown.filter(item => typeof item === "string").join("");
    }
  }
  return void 0;
}
function extractOutputText(output) {
  if (!output || typeof output !== "object") {
    return void 0;
  }
  if (output.output_type === "error" && output.traceback) {
    const ESC = String.fromCharCode(27);
    const ansiPattern = new RegExp(`${ESC}\\[[0-9;]*m`, "g");
    return output.traceback.map(line => line.replace(ansiPattern, "")).join("\n");
  }
  if ((output.output_type === "execute_result" || output.output_type === "display_data") && output.data && typeof output.data === "object") {
    return extractTextFromData(output.data);
  }
  if (output.text) {
    if (typeof output.text === "string") {
      return output.text;
    }
    if (Array.isArray(output.text)) {
      const stringElements = output.text.filter(item => typeof item === "string");
      if (stringElements.length > 0) {
        return stringElements.join("");
      }
    }
  }
  return void 0;
}
function formatNotebookForLLM(rawContent) {
  const notebook = tryParseNotebook(rawContent);
  if (!notebook) {
    return rawContent;
  }
  const formattedCells = [];
  notebook.cells.forEach((cell, index) => {
    const source = extractCellSource(cell);
    const cellHeader = `
Cell ${index}:`;
    const cellContent = `\`\`\`
${source}\`\`\``;
    const cellParts = [`${cellHeader}
${cellContent}`];
    if (cell.outputs && cell.outputs.length > 0) {
      let outputText = "";
      for (const output of cell.outputs) {
        if (outputText.length >= MAX_OUTPUT_CHARS_PER_CELL) {
          break;
        }
        const extractedText = extractOutputText(output);
        if (extractedText) {
          if (outputText.length > 0 && !outputText.endsWith("\n")) {
            outputText += "\n";
          }
          outputText += extractedText;
        }
      }
      if (outputText.length > 0) {
        const isTruncated = outputText.length > MAX_OUTPUT_CHARS_PER_CELL;
        outputText = outputText.substring(0, MAX_OUTPUT_CHARS_PER_CELL);
        let outputHeader = `Cell ${index} output:`;
        if (isTruncated) {
          outputHeader = `Cell ${index} output (truncated at ${MAX_OUTPUT_CHARS_PER_CELL} chars):`;
        }
        const outputContent = `\`\`\`
${outputText}\`\`\``;
        cellParts.push(`${outputHeader}
${outputContent}`);
      }
    }
    formattedCells.push(cellParts.join("\n\n"));
  });
  if (formattedCells.length === 0) {
    return "Notebook is empty (0 cells)";
  }
  return `${formattedCells.join("\n\n")}

`;
}
var MAX_OUTPUT_CHARS_PER_CELL, isJupyterNotebook2;
var init_notebook_format = __esm({
  "../agent/dist/tools/core/read/notebook-format.js"() {
    "use strict";

    init_notebook_utils();
    MAX_OUTPUT_CHARS_PER_CELL = 2e3;
    isJupyterNotebook2 = isJupyterNotebook;
  }
});
var pdf_exports = {};
__export(pdf_exports, {
  AbortException: () => AbortException,
  AnnotationEditorLayer: () => AnnotationEditorLayer,
  AnnotationEditorParamsType: () => AnnotationEditorParamsType,
  AnnotationEditorType: () => AnnotationEditorType,
  AnnotationEditorUIManager: () => AnnotationEditorUIManager,
  AnnotationLayer: () => AnnotationLayer,
  AnnotationMode: () => AnnotationMode,
  AnnotationType: () => AnnotationType,
  CSSConstants: () => CSSConstants,
  ColorPicker: () => ColorPicker,
  DOMSVGFactory: () => DOMSVGFactory,
  DrawLayer: () => DrawLayer,
  FeatureTest: () => util_FeatureTest,
  GlobalWorkerOptions: () => GlobalWorkerOptions,
  ImageKind: () => util_ImageKind,
  InvalidPDFException: () => InvalidPDFException,
  MathClamp: () => MathClamp,
  OPS: () => OPS,
  OutputScale: () => OutputScale,
  PDFDataRangeTransport: () => PDFDataRangeTransport,
  PDFDateString: () => PDFDateString,
  PDFWorker: () => PDFWorker,
  PasswordResponses: () => PasswordResponses,
  PermissionFlag: () => PermissionFlag,
  PixelsPerInch: () => PixelsPerInch,
  RenderingCancelledException: () => RenderingCancelledException,
  ResponseException: () => ResponseException,
  SignatureExtractor: () => SignatureExtractor,
  SupportedImageMimeTypes: () => SupportedImageMimeTypes,
  TextLayer: () => TextLayer,
  TouchManager: () => TouchManager,
  Util: () => Util,
  VerbosityLevel: () => VerbosityLevel,
  XfaLayer: () => XfaLayer,
  applyOpacity: () => applyOpacity,
  build: () => build,
  createValidAbsoluteUrl: () => createValidAbsoluteUrl,
  fetchData: () => fetchData,
  findContrastColor: () => findContrastColor,
  getDocument: () => getDocument,
  getFilenameFromUrl: () => getFilenameFromUrl,
  getPdfFilenameFromUrl: () => getPdfFilenameFromUrl,
  getRGB: () => getRGB,
  getUuid: () => getUuid,
  getXfaPageViewport: () => getXfaPageViewport,
  isDataScheme: () => isDataScheme,
  isPdfFile: () => isPdfFile,
  isValidExplicitDest: () => isValidExplicitDest,
  noContextMenu: () => noContextMenu,
  normalizeUnicode: () => normalizeUnicode,
  renderRichText: () => renderRichText,
  setLayerDimensions: () => setLayerDimensions,
  shadow: () => shadow,
  stopEvent: () => stopEvent,
  updateUrlHash: () => updateUrlHash,
  version: () => version3
});
function __webpack_require__(moduleId) {
  var cachedModule = __webpack_module_cache__[moduleId];
  if (cachedModule !== void 0) {
    return cachedModule.exports;
  }
  var module2 = __webpack_module_cache__[moduleId] = {
    exports: {}
  };
  __webpack_modules__[moduleId].call(module2.exports, module2, module2.exports, __webpack_require__);
  return module2.exports;
}
function setVerbosityLevel(level) {
  if (Number.isInteger(level)) {
    verbosity = level;
  }
}
function getVerbosityLevel() {
  return verbosity;
}
function info(msg) {
  if (verbosity >= VerbosityLevel.INFOS) {
    console.info(`Info: ${msg}`);
  }
}
function warn(msg) {
  if (verbosity >= VerbosityLevel.WARNINGS) {
    console.warn(`Warning: ${msg}`);
  }
}
function unreachable(msg) {
  throw new Error(msg);
}
function assert3(cond, msg) {
  if (!cond) {
    unreachable(msg);
  }
}
function _isValidProtocol(url2) {
  switch (url2?.protocol) {
    case "http:":
    case "https:":
    case "ftp:":
    case "mailto:":
    case "tel:":
      return true;
    default:
      return false;
  }
}
function createValidAbsoluteUrl(url2, baseUrl = null, options2 = null) {
  if (!url2) {
    return null;
  }
  if (options2 && typeof url2 === "string") {
    if (options2.addDefaultProtocol && url2.startsWith("www.")) {
      const dots = url2.match(/\./g);
      if (dots?.length >= 2) {
        url2 = `http://${url2}`;
      }
    }
    if (options2.tryConvertEncoding) {
      try {
        url2 = stringToUTF8String(url2);
      } catch {}
    }
  }
  const absoluteUrl = baseUrl ? URL.parse(url2, baseUrl) : URL.parse(url2);
  return _isValidProtocol(absoluteUrl) ? absoluteUrl : null;
}
function updateUrlHash(url2, hash, allowRel = false) {
  const res = URL.parse(url2);
  if (res) {
    res.hash = hash;
    return res.href;
  }
  if (allowRel && createValidAbsoluteUrl(url2, "http://example.com")) {
    return url2.split("#", 1)[0] + `${hash ? `#${hash}` : ""}`;
  }
  return "";
}
function shadow(obj, prop, value, nonSerializable = false) {
  Object.defineProperty(obj, prop, {
    value,
    enumerable: !nonSerializable,
    configurable: true,
    writable: false
  });
  return value;
}
function bytesToString(bytes) {
  if (typeof bytes !== "object" || bytes?.length === void 0) {
    unreachable("Invalid argument for bytesToString");
  }
  const length = bytes.length;
  const MAX_ARGUMENT_COUNT = 8192;
  if (length < MAX_ARGUMENT_COUNT) {
    return String.fromCharCode.apply(null, bytes);
  }
  const strBuf = [];
  for (let i = 0; i < length; i += MAX_ARGUMENT_COUNT) {
    const chunkEnd = Math.min(i + MAX_ARGUMENT_COUNT, length);
    const chunk = bytes.subarray(i, chunkEnd);
    strBuf.push(String.fromCharCode.apply(null, chunk));
  }
  return strBuf.join("");
}
function stringToBytes2(str3) {
  if (typeof str3 !== "string") {
    unreachable("Invalid argument for stringToBytes");
  }
  const length = str3.length;
  const bytes = new Uint8Array(length);
  for (let i = 0; i < length; ++i) {
    bytes[i] = str3.charCodeAt(i) & 255;
  }
  return bytes;
}
function string32(value) {
  return String.fromCharCode(value >> 24 & 255, value >> 16 & 255, value >> 8 & 255, value & 255);
}
function isLittleEndian() {
  const buffer8 = new Uint8Array(4);
  buffer8[0] = 1;
  const view32 = new Uint32Array(buffer8.buffer, 0, 1);
  return view32[0] === 1;
}
function isEvalSupported() {
  try {
    new Function("");
    return true;
  } catch {
    return false;
  }
}
function stringToUTF8String(str3) {
  return decodeURIComponent(escape(str3));
}
function normalizeUnicode(str3) {
  if (!NormalizeRegex) {
    NormalizeRegex = /([\u00a0\u00b5\u037e\u0eb3\u2000-\u200a\u202f\u2126\ufb00-\ufb04\ufb06\ufb20-\ufb36\ufb38-\ufb3c\ufb3e\ufb40-\ufb41\ufb43-\ufb44\ufb46-\ufba1\ufba4-\ufba9\ufbae-\ufbb1\ufbd3-\ufbdc\ufbde-\ufbe7\ufbea-\ufbf8\ufbfc-\ufbfd\ufc00-\ufc5d\ufc64-\ufcf1\ufcf5-\ufd3d\ufd88\ufdf4\ufdfa-\ufdfb\ufe71\ufe77\ufe79\ufe7b\ufe7d]+)|(\ufb05+)/gu;
    NormalizationMap = new Map([["\uFB05", "\u017Ft"]]);
  }
  return str3.replaceAll(NormalizeRegex, (_2, p1, p2) => p1 ? p1.normalize("NFKC") : NormalizationMap.get(p2));
}
function getUuid() {
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const buf = new Uint8Array(32);
  crypto.getRandomValues(buf);
  return bytesToString(buf);
}
function _isValidExplicitDest(validRef, validName, dest) {
  if (!Array.isArray(dest) || dest.length < 2) {
    return false;
  }
  const [page, zoom, ...args] = dest;
  if (!validRef(page) && !Number.isInteger(page)) {
    return false;
  }
  if (!validName(zoom)) {
    return false;
  }
  const argsLen = args.length;
  let allowNull = true;
  switch (zoom.name) {
    case "XYZ":
      if (argsLen < 2 || argsLen > 3) {
        return false;
      }
      break;
    case "Fit":
    case "FitB":
      return argsLen === 0;
    case "FitH":
    case "FitBH":
    case "FitV":
    case "FitBV":
      if (argsLen > 1) {
        return false;
      }
      break;
    case "FitR":
      if (argsLen !== 4) {
        return false;
      }
      allowNull = false;
      break;
    default:
      return false;
  }
  for (const arg of args) {
    if (typeof arg === "number" || allowNull && arg === null) {
      continue;
    }
    return false;
  }
  return true;
}
function MathClamp(v2, min, max) {
  return Math.min(Math.max(v2, min), max);
}
function toBase64Util(arr) {
  if (Uint8Array.prototype.toBase64) {
    return arr.toBase64();
  }
  return btoa(bytesToString(arr));
}
function fromBase64Util(str3) {
  if (Uint8Array.fromBase64) {
    return Uint8Array.fromBase64(str3);
  }
  return stringToBytes2(atob(str3));
}
async function fetchData(url2, type2 = "text") {
  if (isValidFetchUrl(url2, document.baseURI)) {
    const response = await fetch(url2);
    if (!response.ok) {
      throw new Error(response.statusText);
    }
    switch (type2) {
      case "arraybuffer":
        return response.arrayBuffer();
      case "blob":
        return response.blob();
      case "json":
        return response.json();
    }
    return response.text();
  }
  return new Promise((resolve31, reject2) => {
    const request3 = new XMLHttpRequest();
    request3.open("GET", url2, true);
    request3.responseType = type2;
    request3.onreadystatechange = () => {
      if (request3.readyState !== XMLHttpRequest.DONE) {
        return;
      }
      if (request3.status === 200 || request3.status === 0) {
        switch (type2) {
          case "arraybuffer":
          case "blob":
          case "json":
            resolve31(request3.response);
            return;
        }
        resolve31(request3.responseText);
        return;
      }
      reject2(new Error(request3.statusText));
    };
    request3.send(null);
  });
}
function isDataScheme(url2) {
  const ii2 = url2.length;
  let i = 0;
  while (i < ii2 && url2[i].trim() === "") {
    i++;
  }
  return url2.substring(i, i + 5).toLowerCase() === "data:";
}
function isPdfFile(filename) {
  return typeof filename === "string" && /\.pdf$/i.test(filename);
}
function getFilenameFromUrl(url2) {
  [url2] = url2.split(/[#?]/, 1);
  return url2.substring(url2.lastIndexOf("/") + 1);
}
function getPdfFilenameFromUrl(url2, defaultFilename = "document.pdf") {
  if (typeof url2 !== "string") {
    return defaultFilename;
  }
  if (isDataScheme(url2)) {
    warn('getPdfFilenameFromUrl: ignore "data:"-URL for performance reasons.');
    return defaultFilename;
  }
  const getURL = urlString => {
    try {
      return new URL(urlString);
    } catch {
      try {
        return new URL(decodeURIComponent(urlString));
      } catch {
        try {
          return new URL(urlString, "https://foo.bar");
        } catch {
          try {
            return new URL(decodeURIComponent(urlString), "https://foo.bar");
          } catch {
            return null;
          }
        }
      }
    }
  };
  const newURL = getURL(url2);
  if (!newURL) {
    return defaultFilename;
  }
  const decode4 = name17 => {
    try {
      let decoded = decodeURIComponent(name17);
      if (decoded.includes("/")) {
        decoded = decoded.split("/").at(-1);
        if (decoded.test(/^\.pdf$/i)) {
          return decoded;
        }
        return name17;
      }
      return decoded;
    } catch {
      return name17;
    }
  };
  const pdfRegex = /\.pdf$/i;
  const filename = newURL.pathname.split("/").at(-1);
  if (pdfRegex.test(filename)) {
    return decode4(filename);
  }
  if (newURL.searchParams.size > 0) {
    const values = Array.from(newURL.searchParams.values()).reverse();
    for (const value of values) {
      if (pdfRegex.test(value)) {
        return decode4(value);
      }
    }
    const keys = Array.from(newURL.searchParams.keys()).reverse();
    for (const key of keys) {
      if (pdfRegex.test(key)) {
        return decode4(key);
      }
    }
  }
  if (newURL.hash) {
    const reFilename = /[^/?#=]+\.pdf\b(?!.*\.pdf\b)/i;
    const hashFilename = reFilename.exec(newURL.hash);
    if (hashFilename) {
      return decode4(hashFilename[0]);
    }
  }
  return defaultFilename;
}
function isValidFetchUrl(url2, baseUrl) {
  const res = baseUrl ? URL.parse(url2, baseUrl) : URL.parse(url2);
  return res?.protocol === "http:" || res?.protocol === "https:";
}
function noContextMenu(e) {
  e.preventDefault();
}
function stopEvent(e) {
  e.preventDefault();
  e.stopPropagation();
}
function deprecated(details) {
  console.log("Deprecated API usage: " + details);
}
function getXfaPageViewport(xfaPage, {
  scale = 1,
  rotation = 0
}) {
  const {
    width,
    height
  } = xfaPage.attributes.style;
  const viewBox = [0, 0, parseInt(width), parseInt(height)];
  return new PageViewport({
    viewBox,
    userUnit: 1,
    scale,
    rotation
  });
}
function getRGB(color) {
  if (color.startsWith("#")) {
    const colorRGB = parseInt(color.slice(1), 16);
    return [(colorRGB & 16711680) >> 16, (colorRGB & 65280) >> 8, colorRGB & 255];
  }
  if (color.startsWith("rgb(")) {
    return color.slice(4, -1).split(",").map(x => parseInt(x));
  }
  if (color.startsWith("rgba(")) {
    return color.slice(5, -1).split(",").map(x => parseInt(x)).slice(0, 3);
  }
  warn(`Not a valid color format: "${color}"`);
  return [0, 0, 0];
}
function getColorValues(colors) {
  const span = document.createElement("span");
  span.style.visibility = "hidden";
  span.style.colorScheme = "only light";
  document.body.append(span);
  for (const name17 of colors.keys()) {
    span.style.color = name17;
    const computedColor = window.getComputedStyle(span).color;
    colors.set(name17, getRGB(computedColor));
  }
  span.remove();
}
function getCurrentTransform(ctx) {
  const {
    a,
    b: b2,
    c,
    d,
    e,
    f: f2
  } = ctx.getTransform();
  return [a, b2, c, d, e, f2];
}
function getCurrentTransformInverse(ctx) {
  const {
    a,
    b: b2,
    c,
    d,
    e,
    f: f2
  } = ctx.getTransform().invertSelf();
  return [a, b2, c, d, e, f2];
}
function setLayerDimensions(div, viewport, mustFlip = false, mustRotate = true) {
  if (viewport instanceof PageViewport) {
    const {
      pageWidth,
      pageHeight
    } = viewport.rawDims;
    const {
      style
    } = div;
    const useRound = util_FeatureTest.isCSSRoundSupported;
    const w2 = `var(--total-scale-factor) * ${pageWidth}px`,
      h = `var(--total-scale-factor) * ${pageHeight}px`;
    const widthStr = useRound ? `round(down, ${w2}, var(--scale-round-x))` : `calc(${w2})`,
      heightStr = useRound ? `round(down, ${h}, var(--scale-round-y))` : `calc(${h})`;
    if (!mustFlip || viewport.rotation % 180 === 0) {
      style.width = widthStr;
      style.height = heightStr;
    } else {
      style.width = heightStr;
      style.height = widthStr;
    }
  }
  if (mustRotate) {
    div.setAttribute("data-main-rotation", viewport.rotation);
  }
}
function applyOpacity(r, g2, b2, opacity) {
  opacity = Math.min(Math.max(opacity ?? 1, 0), 1);
  const white = 255 * (1 - opacity);
  r = Math.round(r * opacity + white);
  g2 = Math.round(g2 * opacity + white);
  b2 = Math.round(b2 * opacity + white);
  return [r, g2, b2];
}