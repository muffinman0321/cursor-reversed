var init_delete4 = __esm({
  "../agent/dist/tools/core/delete.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_delete_exec_pb();
    init_delete_tool_pb();
    init_zod();
    init_common4();
    init_core2();
    __addDisposableResource81 = function (env, value, async) {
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
    __disposeResources81 = (function (SuppressedError2) {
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
    DeletePermissionDeniedError = class extends CustomToolCallError {
      constructor(path57, isReadonly) {
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: `Permission denied: ${path57}`,
          clientVisibleErrorMessage: isReadonly ? ASK_MODE_MODEL_ERROR : `Permission denied: ${path57}`,
          modelVisibleErrorMessage: isReadonly ? ASK_MODE_MODEL_ERROR : `Permission denied: ${path57}`
        });
        this.path = path57;
        this.isReadonly = isReadonly;
      }
    };
    DeletePermissionDeniedError.telemetryName = "DeletePermissionDeniedError";
    parametersSchemaLatest = external_exports.object({
      path: external_exports.string().describe("The absolute path of the file to delete")
    });
    parametersSchemaDsv3 = external_exports.object({
      target_file: external_exports.string().describe("The path of the file to delete, relative to the workspace root."),
      explanation: external_exports.string().optional().describe("One sentence explanation as to why this tool is being used, and how it contributes to the goal.")
    });
    createDeleteTool = (resourceAccessor, fileOperationLockManager, stateHandler, promptVersion) => {
      const deleteExecutor = resourceAccessor.get(deleteExecutorResource);
      promptVersion = promptVersion ?? "latest";
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource81(env_1, createSpan(parentCtx.withName("deleteExecute")), false);
          const path57 = "path" in rawArgs ? rawArgs.path : rawArgs.target_file;
          const _lockHandle = __addDisposableResource81(env_1, await fileOperationLockManager.waitForLock(spanCtxt.ctx, path57), false);
          const args = new DeleteArgs({
            path: path57,
            toolCallId: meta.toolCallId
          });
          const baseToolCall = new DeleteToolCall({
            args,
            result: void 0
          });
          const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createDeleteToolCall(baseToolCall), meta.toolCallId, async ctx => {
            const execId = generateSeededUuid(meta.toolCallId);
            const execResult = await deleteExecutor.execute(ctx, args, {
              execId,
              hookContextCollector: meta.hookContextCollector
            });
            switch (execResult.result.case) {
              case "success":
                return execResult;
              case "fileNotFound":
                throw new ToolCallUnexpectedEnvironmentError(`File not found: ${execResult.result.value.path}`);
              case "notFile":
                throw new ToolCallUnexpectedEnvironmentError(`Path is not a file (${execResult.result.value.actualType}): ${execResult.result.value.path}`);
              case "permissionDenied":
                throw new DeletePermissionDeniedError(execResult.result.value.path, execResult.result.value.isReadonly);
              case "fileBusy":
                throw new ToolCallUnexpectedEnvironmentError(`File is busy: ${execResult.result.value.path}`);
              case "rejected":
                throw new ToolCallRejectedError(execResult.result.value.reason || "File deletion rejected");
              case "error":
                throw new Error(`Error deleting file ${execResult.result.value.path}: ${execResult.result.value.error}`);
              default:
                throw new Error(`Unexpected result case: ${execResult.result.case}`);
            }
          }, result2 => createDeleteToolCall(new DeleteToolCall({
            ...baseToolCall,
            result: result2
          })), meta.hookContextCollector);
          if (result.result.case === "success") {
            const prevContent = result.result.value.prevContent;
            void stateHandler.recordFileState(result.result.value.path, void 0, prevContent);
          }
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources81(env_1);
        }
      };
      const render2 = async (_ctx, {
        result
      }, _props) => {
        switch (result.case) {
          case "success":
            {
              return createStringResult(`Successfully deleted file: ${result.value.path} (${Number(result.value.fileSize)} bytes)`);
            }
          case "fileNotFound":
            return createStringResult(`File not found: ${result.value.path}`);
          case "notFile":
            return createStringResult(`Path is not a file (${result.value.actualType}): ${result.value.path}`);
          case "permissionDenied":
            if (result.value.isReadonly) {
              return createStringResult(ASK_MODE_MODEL_ERROR);
            }
            return createStringResult(`Permission denied: ${result.value.path}`);
          case "fileBusy":
            return createStringResult(`File is busy: ${result.value.path}`);
          case "error":
            return createStringResult(`Error deleting file ${result.value.path}: ${result.value.error}`);
          case "rejected":
            return createStringResult(result.value.reason ? `File deletion rejected: ${result.value.reason}` : `File deletion rejected: ${result.value.path}`);
          case void 0:
            return createStringResult("Unknown error");
          default:
            {
              const _exhaustiveCheck = result;
              throw new Error(`Unhandled result case: ${_exhaustiveCheck}`);
            }
        }
      };
      const parametersTowardsModel = toolCallArgsFor(promptVersion);
      function getToolName10(version4) {
        switch (version4) {
          case "dsv3-1018":
            return "delete_file";
          case "cursor-0226":
          case "dsv3-1205":
          case "latest":
          case "gpt5-codex":
          case "codex-cloud":
          case "haiku":
            return "Delete";
          default:
            {
              const _exhaustive = version4;
              throw new Error(`Unhandled version: ${_exhaustive}`);
            }
        }
      }
      function getDescription6(version4) {
        switch (version4) {
          case "dsv3-1018":
            return `Deletes a file at the specified path. The operation will fail gracefully if:
    - The file doesn't exist
    - The operation is rejected for security reasons
    - The file cannot be deleted`;
          case "gpt5-codex":
          case "codex-cloud":
            return `Delete file at specified path relative to workspace root; fails gracefully if file doesn't exist, security rejection, or undeletable.`;
          case "cursor-0226":
          case "dsv3-1205":
          case "latest":
          case "haiku":
            return `Deletes a file at the specified path. The operation will fail gracefully if:
    - The file doesn't exist
    - The operation is rejected for security reasons
    - The file cannot be deleted`;
          default:
            {
              const _exhaustive = version4;
              throw new Error(`Unhandled version: ${_exhaustive}`);
            }
        }
      }
      const name17 = getToolName10(promptVersion);
      const description3 = getDescription6(promptVersion);
      return createZodAgentTool("DELETE", {
        name: name17,
        descriptionGenerator: _props => description3,
        parameters: parametersTowardsModel,
        execute: withSafeParsedArgs(parametersTowardsModel, execute, createDeleteToolCall(new DeleteToolCall())),
        render: render2,
        serializeError: error3 => {
          if (error3 instanceof DeletePermissionDeniedError) {
            return createDeleteToolCall(new DeleteToolCall({
              result: new DeleteResult({
                result: {
                  case: "permissionDenied",
                  value: new DeletePermissionDenied({
                    path: error3.path,
                    isReadonly: error3.isReadonly
                  })
                }
              })
            }));
          }
          if (error3 instanceof ToolCallRejectedError) {
            return createDeleteToolCall(new DeleteToolCall({
              result: new DeleteResult({
                result: {
                  case: "rejected",
                  value: new DeleteRejected({
                    reason: error3.message
                  })
                }
              })
            }));
          }
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createDeleteToolCall(new DeleteToolCall({
            result: new DeleteResult({
              result: {
                case: "error",
                value: new DeleteError({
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
function canon(s3) {
  const nfc = s3.normalize("NFC");
  return nfc.search(PUNCT_EQUIV_RE) === -1 ? nfc : nfc.replace(PUNCT_EQUIV_RE, c => PUNCT_EQUIV[c] ?? c);
}
function peek_next_section(lines2, initialIndex) {
  let index = initialIndex;
  const old = [];
  let delLines = [];
  let insLines = [];
  const chunks = [];
  let mode = "keep";
  while (index < lines2.length) {
    const s3 = lines2[index];
    if (["@@", PATCH_SUFFIX, END_OF_FILE_PREFIX].some(p2 => s3.startsWith(p2.trim()))) {
      break;
    }
    if (s3 === "***") {
      break;
    }
    if (s3.startsWith("***")) {
      if (s3.startsWith("*** Delete File:")) {
        throw new CodexError(`Delete File is not supported for apply_patch. Please use the delete_file tool instead. Be very careful deleting files that have existing code from the user; ask the user for confirmation first!`);
      }
      throw new CodexError(`Unexpected line found in update hunk: '${s3}'. Every line should start with ' ' (context line), '+' (added line), or '-' (removed line)`);
    }
    index += 1;
    const lastMode = mode;
    let line = s3;
    if (line[0] === HUNK_ADD_LINE_PREFIX) {
      mode = "add";
    } else if (line[0] === "-") {
      mode = "delete";
    } else if (line[0] === " ") {
      mode = "keep";
    } else {
      mode = "keep";
      line = ` ${line}`;
    }
    line = line.slice(1);
    if (mode === "keep" && lastMode !== mode) {
      if (insLines.length || delLines.length) {
        chunks.push({
          orig_index: old.length - delLines.length,
          del_lines: delLines,
          ins_lines: insLines
        });
      }
      delLines = [];
      insLines = [];
    }
    if (mode === "delete") {
      delLines.push(line);
      old.push(line);
    } else if (mode === "add") {
      insLines.push(line);
    } else {
      old.push(line);
    }
  }
  if (insLines.length || delLines.length) {
    chunks.push({
      orig_index: old.length - delLines.length,
      del_lines: delLines,
      ins_lines: insLines
    });
  }
  if (index < lines2.length && lines2[index] === END_OF_FILE_PREFIX) {
    index += 1;
    return [old, chunks, index, true];
  }
  return [old, chunks, index, false];
}
function find_context_core(lines2, context2, start) {
  if (context2.length === 0) {
    return [start, 0];
  }
  const searchWithTransform = (transform2, canonicalContext2, fuzz) => {
    const cache2 = new Array(lines2.length);
    for (let i = start; i + context2.length <= lines2.length; i++) {
      for (let j2 = 0; j2 < context2.length; j2++) {
        const idx = i + j2;
        if (cache2[idx] === void 0) {
          cache2[idx] = canon(transform2(lines2[idx]));
        }
      }
      const segment = cache2.slice(i, i + context2.length).join("\n");
      if (segment === canonicalContext2) {
        return [i, fuzz];
      }
    }
    return null;
  };
  const canonicalContext = canon(context2.join("\n"));
  const result1 = searchWithTransform(s3 => s3, canonicalContext, 0);
  if (result1 !== null) {
    return result1;
  }
  const ctxTrimEnd = canon(context2.map(s3 => s3.trimEnd()).join("\n"));
  const result2 = searchWithTransform(s3 => s3.trimEnd(), ctxTrimEnd, 1);
  if (result2 !== null) {
    return result2;
  }
  const ctxTrim = canon(context2.map(s3 => s3.trim()).join("\n"));
  const result3 = searchWithTransform(s3 => s3.trim(), ctxTrim, 100);
  if (result3 !== null) {
    return result3;
  }
  return [-1, 0];
}
function find_context(lines2, context2, start, eof) {
  if (eof) {
    let [newIndex, fuzz] = find_context_core(lines2, context2, lines2.length - context2.length);
    if (newIndex !== -1) {
      return [newIndex, fuzz];
    }
    [newIndex, fuzz] = find_context_core(lines2, context2, start);
    return [newIndex, fuzz + 1e4];
  }
  return find_context_core(lines2, context2, start);
}
var CodexError, ActionType, HUNK_ADD_LINE_PREFIX, PATCH_PREFIX, PATCH_SUFFIX, END_OF_FILE_PREFIX, EOF_MARKER, PUNCT_EQUIV, PUNCT_EQUIV_RE, Parser3;
var init_codex_parser = __esm({
  "../agent/dist/tools/core/edit/codex-parser.js"() {
    "use strict";

    CodexError = class _CodexError extends Error {
      constructor(message) {
        super(message);
        this.name = "CodexError";
        Object.setPrototypeOf(this, _CodexError.prototype);
      }
    };
    (function (ActionType2) {
      ActionType2["ADD"] = "add";
      ActionType2["DELETE"] = "delete";
      ActionType2["UPDATE"] = "update";
    })(ActionType || (ActionType = {}));
    HUNK_ADD_LINE_PREFIX = "+";
    PATCH_PREFIX = "*** Begin Patch";
    PATCH_SUFFIX = "*** End Patch";
    END_OF_FILE_PREFIX = "*** End of File";
    EOF_MARKER = "PATCH";
    PUNCT_EQUIV = {
      "\u2010": "-",
      "\u2011": "-",
      "\u2012": "-",
      "\u2013": "-",
      "\u2014": "-",
      "\u2212": "-",
      "\u201C": '"',
      "\u201D": '"',
      "\u201E": '"',
      "\xAB": '"',
      "\xBB": '"',
      "\u2018": "'",
      "\u2019": "'",
      "\u201B": "'",
      "\xA0": " ",
      "\u202F": " "
    };
    PUNCT_EQUIV_RE = /[\u2010\u2011\u2012\u2013\u2014\u2212\u201C\u201D\u201E\u00AB\u00BB\u2018\u2019\u201B\u00A0\u202F]/g;
    Parser3 = class {
      constructor(lines2) {
        this.index = 0;
        this.fuzz = 0;
        this.lines = lines2;
      }
      is_done(prefixes) {
        if (this.index >= this.lines.length) {
          return true;
        }
        if (prefixes?.some(p2 => this.lines[this.index].startsWith(p2.trim()))) {
          return true;
        }
        return false;
      }
      startswith(prefix) {
        const prefixes = Array.isArray(prefix) ? prefix : [prefix];
        return prefixes.some(p2 => this.lines[this.index].startsWith(p2));
      }
      read_str(prefix = "", returnEverything = false) {
        if (this.index >= this.lines.length) {
          throw new CodexError(`Index: ${this.index} >= ${this.lines.length}`);
        }
        if (this.lines[this.index].startsWith(prefix)) {
          const text4 = returnEverything ? this.lines[this.index] : this.lines[this.index].slice(prefix.length);
          this.index += 1;
          return text4 ?? "";
        }
        return "";
      }
      parse(text4) {
        return this.parse_update_file(text4);
      }
      parse_update_file(text4) {
        const action = {
          type: ActionType.UPDATE,
          chunks: []
        };
        const fileLines = text4.split("\n");
        let index = 0;
        while (!this.is_done([PATCH_SUFFIX, END_OF_FILE_PREFIX])) {
          const defStr = this.read_str("@@ ");
          let sectionStr = "";
          if (!defStr && this.lines[this.index] === "@@") {
            sectionStr = this.lines[this.index];
            this.index += 1;
          }
          if (!(defStr || sectionStr || index === 0)) {
            throw new CodexError(`Expected update hunk to start with a @@ context marker, got: '${this.lines[this.index]}'`);
          }
          if (defStr.trim()) {
            let found = false;
            const canonLocal = s3 => canon(s3);
            if (!fileLines.slice(0, index).some(s3 => canonLocal(s3) === canonLocal(defStr))) {
              for (let i = index; i < fileLines.length; i++) {
                if (canonLocal(fileLines[i]) === canonLocal(defStr)) {
                  index = i + 1;
                  found = true;
                  break;
                }
              }
            }
            if (!found && !fileLines.slice(0, index).some(s3 => canonLocal(s3.trim()) === canonLocal(defStr.trim()))) {
              for (let i = index; i < fileLines.length; i++) {
                if (canonLocal(fileLines[i].trim()) === canonLocal(defStr.trim())) {
                  index = i + 1;
                  this.fuzz += 1;
                  found = true;
                  break;
                }
              }
            }
          }
          const [nextChunkContext, chunks, endPatchIndex, eof] = peek_next_section(this.lines, this.index);
          const [newIndex, fuzz] = find_context(fileLines, nextChunkContext, index, eof);
          if (newIndex === -1) {
            const ctxText = nextChunkContext.join("\n");
            throw new CodexError(`Failed to find context:
${ctxText}`);
          }
          this.fuzz += fuzz;
          for (const ch of chunks) {
            ch.orig_index += newIndex;
            action.chunks.push(ch);
          }
          index = newIndex + nextChunkContext.length;
          this.index = endPatchIndex;
        }
        return action;
      }
      apply_patch(text4, action) {
        const chunks = action.chunks.sort((a, b2) => a.orig_index - b2.orig_index);
        const lines2 = text4.split("\n");
        const newLines = [];
        const citations = [];
        let index = 0;
        let citationIndex = 0;
        let currentCitation = null;
        for (const chunk of chunks) {
          const linesSinceLastDiff = chunk.orig_index - index;
          citationIndex += linesSinceLastDiff;
          if (linesSinceLastDiff <= 5 * 2 && currentCitation !== null) {
            const _lineAdded = linesSinceLastDiff + chunk.ins_lines.length;
            currentCitation.lines.push(...lines2.slice(index, index + linesSinceLastDiff));
            currentCitation.end_line_number = citationIndex + chunk.ins_lines.length + 5 + 1;
          } else {
            if (currentCitation !== null) {
              currentCitation.lines.push(...lines2.slice(index, index + 5));
              citations.push(currentCitation);
            }
            currentCitation = {
              start_line_number: citationIndex - 5 + 1,
              end_line_number: citationIndex + chunk.ins_lines.length + 5 + 1,
              lines: lines2.slice(chunk.orig_index - 5, chunk.orig_index)
            };
          }
          currentCitation.lines.push(...chunk.ins_lines);
          citationIndex += chunk.ins_lines.length;
          newLines.push(...lines2.slice(index, chunk.orig_index));
          newLines.push(...chunk.ins_lines);
          index = chunk.orig_index + chunk.del_lines.length;
        }
        if (currentCitation !== null) {
          currentCitation.lines.push(...lines2.slice(index, index + 5));
          citations.push(currentCitation);
        }
        newLines.push(...lines2.slice(index));
        return {
          newLines,
          citations
        };
      }
    };
  }
});
function createCall(editTool) {
  return new ToolCall({
    tool: {
      case: "editToolCall",
      value: editTool
    }
  });
}
function unwrapFunctionToolPatch(rawText) {
  const trimmed = rawText.trim();
  if (!trimmed.startsWith("{")) {
    return rawText;
  }
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return rawText;
  }
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    return rawText;
  }
  const keys = Object.keys(parsed);
  const patch = parsed.patch;
  return keys.length === 1 && keys[0] === "patch" && typeof patch === "string" ? patch : rawText;
}
var __addDisposableResource82, __disposeResources82, parametersSchema10, description, createApplyPatchTool;