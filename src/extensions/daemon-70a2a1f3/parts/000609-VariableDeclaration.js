var init_shell2 = __esm({
  "../hooks-exec/dist/tool-hook-executors/shell.js"() {
    "use strict";

    init_dist8();
    init_dist6();
    init_shell_exec_pb();
    init_generic_hooks();
    init_sandbox();
    init_tool_names();
    init_shell_permission();
    shellHooksConfig = {
      toolName: HooksToolName.Shell,
      createToolInput: args => {
        const cwd = args.workingDirectory || "";
        const timeout2 = args.timeout;
        return {
          command: args.command,
          cwd,
          ...(typeof timeout2 === "number" && timeout2 > 0 && {
            timeout: timeout2
          })
        };
      },
      applyUpdatedInput: (args, updatedInput) => {
        if (typeof updatedInput.command === "string") {
          args.command = updatedInput.command;
        }
        if (typeof updatedInput.cwd === "string") {
          args.workingDirectory = updatedInput.cwd;
        }
        if (typeof updatedInput.timeout === "number" && updatedInput.timeout >= 0) {
          args.timeout = updatedInput.timeout;
        }
      },
      createRejectedResult: (args, reason) => new ShellResult({
        result: {
          case: "rejected",
          value: new ShellRejected({
            command: args.command,
            workingDirectory: args.workingDirectory,
            reason
          })
        }
      }),
      isSuccess: result => {
        if (result.result.case === "success") {
          return true;
        }
        if (result.result.case === "failure" && !result.result.value.aborted) {
          return true;
        }
        return false;
      },
      getErrorMessage: result => {
        switch (result.result.case) {
          case "timeout":
            return `Command timed out after ${result.result.value.timeoutMs}ms`;
          case "spawnError":
            return result.result.value.error || "Failed to spawn command";
          case "failure":
            if (result.result.value.aborted) {
              return "Command was aborted";
            }
            return "Command failed";
          case "rejected":
            return result.result.value.reason || "Command rejected";
          default:
            return "Unknown error";
        }
      },
      getFailureType: result => {
        if (result.result.case === "timeout") {
          return "timeout";
        }
        return "error";
      },
      isInterrupt: result => {
        return result.result.case === "failure" && result.result.value.aborted === true;
      },
      createSuccessOutput: (_args, result) => {
        const output = getOutputFromResult(result);
        const exitCode = result.result.case === "success" ? 0 : 1;
        return {
          output,
          exitCode
        };
      },
      getExtraHookFields: args => {
        const cwd = args.workingDirectory || "";
        return {
          cwd
        };
      },
      runPreExecutionHooks: async params => {
        const {
          args,
          baseHookRequest,
          hookExecutor,
          toolUseId
        } = params;
        const cwd = args.workingDirectory || "";
        setShellHookApprovalRequirement(args, await runBeforeShellExecutionPermissionHook({
          hookExecutor,
          baseHookRequest,
          toolUseId,
          command: args.command,
          cwd,
          sandbox: isSandboxed(args.requestedSandboxPolicy)
        }));
        return void 0;
      },
      runPostExecutionHooks: async params => {
        const {
          args,
          result,
          baseHookRequest,
          hookExecutor,
          executionDurationMs,
          toolUseId
        } = params;
        const output = getOutputFromResult(result);
        await hookExecutor.executeHookForStep(HookStep.afterShellExecution, {
          ...baseHookRequest,
          command: args.command,
          output,
          duration: executionDurationMs,
          sandbox: isSandboxed(args.requestedSandboxPolicy),
          tool_use_id: toolUseId
        });
        return void 0;
      }
    };
    ShellExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, shellHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
var ShellStreamResultCollector, shellStreamHooksConfig, ShellStreamExecutorWithHooks;
var init_shell_stream2 = __esm({
  "../hooks-exec/dist/tool-hook-executors/shell-stream.js"() {
    "use strict";

    init_dist8();
    init_dist6();
    init_shell_exec_pb();
    init_generic_hooks();
    init_sandbox();
    init_tool_names();
    init_shell_permission();
    ShellStreamResultCollector = class {
      constructor() {
        this.output = "";
      }
      onEvent(event) {
        if (event.event.case === "stdout") {
          this.output += event.event.value.data;
        } else if (event.event.case === "stderr") {
          this.output += event.event.value.data;
        } else if (event.event.case === "exit") {
          this.exitEvent = event.event.value;
        }
      }
      getOutput() {
        return this.output;
      }
      isAborted() {
        return this.exitEvent?.aborted ?? false;
      }
      getExitCode() {
        return this.exitEvent?.code ?? 0;
      }
    };
    shellStreamHooksConfig = {
      toolName: HooksToolName.Shell,
      createToolInput: args => {
        const cwd = args.workingDirectory || "";
        const timeout2 = args.timeout;
        return {
          command: args.command,
          cwd,
          ...(typeof timeout2 === "number" && timeout2 > 0 && {
            timeout: timeout2
          })
        };
      },
      applyUpdatedInput: (args, updatedInput) => {
        if (typeof updatedInput.command === "string") {
          args.command = updatedInput.command;
        }
        if (typeof updatedInput.cwd === "string") {
          args.workingDirectory = updatedInput.cwd;
        }
        if (typeof updatedInput.timeout === "number" && updatedInput.timeout >= 0) {
          args.timeout = updatedInput.timeout;
        }
      },
      createRejectedEvent: (args, reason) => new ShellStream({
        event: {
          case: "rejected",
          value: new ShellRejected({
            command: args.command,
            workingDirectory: args.workingDirectory,
            reason
          })
        }
      }),
      createHookContextEvent: contexts => new ShellStream({
        event: {
          case: "hookContext",
          value: new ShellStreamHookContext({
            hookAdditionalContexts: [...contexts]
          })
        }
      }),
      getExtraHookFields: args => {
        const cwd = args.workingDirectory || "";
        return {
          cwd
        };
      },
      createResultCollector: () => new ShellStreamResultCollector(),
      createSuccessOutput: (_args, collector) => ({
        output: collector.getOutput(),
        exitCode: collector.getExitCode()
      }),
      isStreamSuccess: collector => collector.getExitCode() === 0,
      getStreamErrorMessage: (_args, collector) => {
        const output = collector.getOutput().trim();
        return output || `Command failed with exit code ${collector.getExitCode()}`;
      },
      runPreExecutionHooks: async params => {
        const {
          args,
          baseHookRequest,
          hookExecutor,
          toolUseId
        } = params;
        const cwd = args.workingDirectory || "";
        const sandbox = isSandboxed(args.requestedSandboxPolicy);
        setShellHookApprovalRequirement(args, await runBeforeShellExecutionPermissionHook({
          hookExecutor,
          baseHookRequest,
          toolUseId,
          command: args.command,
          cwd,
          sandbox
        }));
      },
      runPostExecutionHooks: async params => {
        const {
          args,
          baseHookRequest,
          hookExecutor,
          collector,
          executionDurationMs,
          toolUseId
        } = params;
        const sandbox = isSandboxed(args.requestedSandboxPolicy);
        await hookExecutor.executeHookForStep(HookStep.afterShellExecution, {
          ...baseHookRequest,
          command: args.command,
          output: collector.getOutput(),
          duration: executionDurationMs,
          sandbox,
          tool_use_id: toolUseId
        });
      }
    };
    ShellStreamExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createStreamingExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, shellStreamHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
var Diff;
var init_base3 = __esm({
  "../../node_modules/.pnpm/diff@8.0.3/node_modules/diff/libesm/diff/base.js"() {
    Diff = class {
      diff(oldStr, newStr, options2 = {}) {
        let callback;
        if (typeof options2 === "function") {
          callback = options2;
          options2 = {};
        } else if ("callback" in options2) {
          callback = options2.callback;
        }
        const oldString = this.castInput(oldStr, options2);
        const newString = this.castInput(newStr, options2);
        const oldTokens = this.removeEmpty(this.tokenize(oldString, options2));
        const newTokens = this.removeEmpty(this.tokenize(newString, options2));
        return this.diffWithOptionsObj(oldTokens, newTokens, options2, callback);
      }
      diffWithOptionsObj(oldTokens, newTokens, options2, callback) {
        var _a18;
        const done = value => {
          value = this.postProcess(value, options2);
          if (callback) {
            setTimeout(function () {
              callback(value);
            }, 0);
            return void 0;
          } else {
            return value;
          }
        };
        const newLen = newTokens.length,
          oldLen = oldTokens.length;
        let editLength = 1;
        let maxEditLength = newLen + oldLen;
        if (options2.maxEditLength != null) {
          maxEditLength = Math.min(maxEditLength, options2.maxEditLength);
        }
        const maxExecutionTime = (_a18 = options2.timeout) !== null && _a18 !== void 0 ? _a18 : Infinity;
        const abortAfterTimestamp = Date.now() + maxExecutionTime;
        const bestPath = [{
          oldPos: -1,
          lastComponent: void 0
        }];
        let newPos = this.extractCommon(bestPath[0], newTokens, oldTokens, 0, options2);
        if (bestPath[0].oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
          return done(this.buildValues(bestPath[0].lastComponent, newTokens, oldTokens));
        }
        let minDiagonalToConsider = -Infinity,
          maxDiagonalToConsider = Infinity;
        const execEditLength = () => {
          for (let diagonalPath = Math.max(minDiagonalToConsider, -editLength); diagonalPath <= Math.min(maxDiagonalToConsider, editLength); diagonalPath += 2) {
            let basePath;
            const removePath = bestPath[diagonalPath - 1],
              addPath = bestPath[diagonalPath + 1];
            if (removePath) {
              bestPath[diagonalPath - 1] = void 0;
            }
            let canAdd = false;
            if (addPath) {
              const addPathNewPos = addPath.oldPos - diagonalPath;
              canAdd = addPath && 0 <= addPathNewPos && addPathNewPos < newLen;
            }
            const canRemove = removePath && removePath.oldPos + 1 < oldLen;
            if (!canAdd && !canRemove) {
              bestPath[diagonalPath] = void 0;
              continue;
            }
            if (!canRemove || canAdd && removePath.oldPos < addPath.oldPos) {
              basePath = this.addToPath(addPath, true, false, 0, options2);
            } else {
              basePath = this.addToPath(removePath, false, true, 1, options2);
            }
            newPos = this.extractCommon(basePath, newTokens, oldTokens, diagonalPath, options2);
            if (basePath.oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
              return done(this.buildValues(basePath.lastComponent, newTokens, oldTokens)) || true;
            } else {
              bestPath[diagonalPath] = basePath;
              if (basePath.oldPos + 1 >= oldLen) {
                maxDiagonalToConsider = Math.min(maxDiagonalToConsider, diagonalPath - 1);
              }
              if (newPos + 1 >= newLen) {
                minDiagonalToConsider = Math.max(minDiagonalToConsider, diagonalPath + 1);
              }
            }
          }
          editLength++;
        };
        if (callback) {
          (function exec2() {
            setTimeout(function () {
              if (editLength > maxEditLength || Date.now() > abortAfterTimestamp) {
                return callback(void 0);
              }
              if (!execEditLength()) {
                exec2();
              }
            }, 0);
          })();
        } else {
          while (editLength <= maxEditLength && Date.now() <= abortAfterTimestamp) {
            const ret = execEditLength();
            if (ret) {
              return ret;
            }
          }
        }
      }
      addToPath(path57, added, removed, oldPosInc, options2) {
        const last = path57.lastComponent;
        if (last && !options2.oneChangePerToken && last.added === added && last.removed === removed) {
          return {
            oldPos: path57.oldPos + oldPosInc,
            lastComponent: {
              count: last.count + 1,
              added,
              removed,
              previousComponent: last.previousComponent
            }
          };
        } else {
          return {
            oldPos: path57.oldPos + oldPosInc,
            lastComponent: {
              count: 1,
              added,
              removed,
              previousComponent: last
            }
          };
        }
      }
      extractCommon(basePath, newTokens, oldTokens, diagonalPath, options2) {
        const newLen = newTokens.length,
          oldLen = oldTokens.length;
        let oldPos = basePath.oldPos,
          newPos = oldPos - diagonalPath,
          commonCount = 0;
        while (newPos + 1 < newLen && oldPos + 1 < oldLen && this.equals(oldTokens[oldPos + 1], newTokens[newPos + 1], options2)) {
          newPos++;
          oldPos++;
          commonCount++;
          if (options2.oneChangePerToken) {
            basePath.lastComponent = {
              count: 1,
              previousComponent: basePath.lastComponent,
              added: false,
              removed: false
            };
          }
        }
        if (commonCount && !options2.oneChangePerToken) {
          basePath.lastComponent = {
            count: commonCount,
            previousComponent: basePath.lastComponent,
            added: false,
            removed: false
          };
        }
        basePath.oldPos = oldPos;
        return newPos;
      }
      equals(left, right, options2) {
        if (options2.comparator) {
          return options2.comparator(left, right);
        } else {
          return left === right || !!options2.ignoreCase && left.toLowerCase() === right.toLowerCase();
        }
      }
      removeEmpty(array3) {
        const ret = [];
        for (let i = 0; i < array3.length; i++) {
          if (array3[i]) {
            ret.push(array3[i]);
          }
        }
        return ret;
      }
      castInput(value, options2) {
        return value;
      }
      tokenize(value, options2) {
        return Array.from(value);
      }
      join(chars) {
        return chars.join("");
      }
      postProcess(changeObjects, options2) {
        return changeObjects;
      }
      get useLongestToken() {
        return false;
      }
      buildValues(lastComponent, newTokens, oldTokens) {
        const components = [];
        let nextComponent;
        while (lastComponent) {
          components.push(lastComponent);
          nextComponent = lastComponent.previousComponent;
          delete lastComponent.previousComponent;
          lastComponent = nextComponent;
        }
        components.reverse();
        const componentLen = components.length;
        let componentPos = 0,
          newPos = 0,
          oldPos = 0;
        for (; componentPos < componentLen; componentPos++) {
          const component = components[componentPos];
          if (!component.removed) {
            if (!component.added && this.useLongestToken) {
              let value = newTokens.slice(newPos, newPos + component.count);
              value = value.map(function (value2, i) {
                const oldValue = oldTokens[oldPos + i];
                return oldValue.length > value2.length ? oldValue : value2;
              });
              component.value = this.join(value);
            } else {
              component.value = this.join(newTokens.slice(newPos, newPos + component.count));
            }
            newPos += component.count;
            if (!component.added) {
              oldPos += component.count;
            }
          } else {
            component.value = this.join(oldTokens.slice(oldPos, oldPos + component.count));
            oldPos += component.count;
          }
        }
        return components;
      }
    };
  }
});
function diffLines(oldStr, newStr, options2) {
  return lineDiff.diff(oldStr, newStr, options2);
}
function tokenize(value, options2) {
  if (options2.stripTrailingCr) {
    value = value.replace(/\r\n/g, "\n");
  }
  const retLines = [],
    linesAndNewlines = value.split(/(\n|\r\n)/);
  if (!linesAndNewlines[linesAndNewlines.length - 1]) {
    linesAndNewlines.pop();
  }
  for (let i = 0; i < linesAndNewlines.length; i++) {
    const line = linesAndNewlines[i];
    if (i % 2 && !options2.newlineIsToken) {
      retLines[retLines.length - 1] += line;
    } else {
      retLines.push(line);
    }
  }
  return retLines;
}
var LineDiff, lineDiff;
var init_line = __esm({
  "../../node_modules/.pnpm/diff@8.0.3/node_modules/diff/libesm/diff/line.js"() {
    init_base3();
    LineDiff = class extends Diff {
      constructor() {
        super(...arguments);
        this.tokenize = tokenize;
      }
      equals(left, right, options2) {
        if (options2.ignoreWhitespace) {
          if (!options2.newlineIsToken || !left.includes("\n")) {
            left = left.trim();
          }
          if (!options2.newlineIsToken || !right.includes("\n")) {
            right = right.trim();
          }
        } else if (options2.ignoreNewlineAtEof && !options2.newlineIsToken) {
          if (left.endsWith("\n")) {
            left = left.slice(0, -1);
          }
          if (right.endsWith("\n")) {
            right = right.slice(0, -1);
          }
        }
        return super.equals(left, right, options2);
      }
    };
    lineDiff = new LineDiff();
  }
});
function structuredPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader, options2) {
  let optionsObj;
  if (!options2) {
    optionsObj = {};
  } else if (typeof options2 === "function") {
    optionsObj = {
      callback: options2
    };
  } else {
    optionsObj = options2;
  }
  if (typeof optionsObj.context === "undefined") {
    optionsObj.context = 4;
  }
  const context2 = optionsObj.context;
  if (optionsObj.newlineIsToken) {
    throw new Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");
  }
  if (!optionsObj.callback) {
    return diffLinesResultToPatch(diffLines(oldStr, newStr, optionsObj));
  } else {
    const {
      callback
    } = optionsObj;
    diffLines(oldStr, newStr, Object.assign(Object.assign({}, optionsObj), {
      callback: diff => {
        const patch = diffLinesResultToPatch(diff);
        callback(patch);
      }
    }));
  }
  function diffLinesResultToPatch(diff) {
    if (!diff) {
      return;
    }
    diff.push({
      value: "",
      lines: []
    });
    function contextLines(lines2) {
      return lines2.map(function (entry) {
        return " " + entry;
      });
    }
    const hunks = [];
    let oldRangeStart = 0,
      newRangeStart = 0,
      curRange = [],
      oldLine = 1,
      newLine = 1;
    for (let i = 0; i < diff.length; i++) {
      const current = diff[i],
        lines2 = current.lines || splitLines2(current.value);
      current.lines = lines2;
      if (current.added || current.removed) {
        if (!oldRangeStart) {
          const prev = diff[i - 1];
          oldRangeStart = oldLine;
          newRangeStart = newLine;
          if (prev) {
            curRange = context2 > 0 ? contextLines(prev.lines.slice(-context2)) : [];
            oldRangeStart -= curRange.length;
            newRangeStart -= curRange.length;
          }
        }
        for (const line of lines2) {
          curRange.push((current.added ? "+" : "-") + line);
        }
        if (current.added) {
          newLine += lines2.length;
        } else {
          oldLine += lines2.length;
        }
      } else {
        if (oldRangeStart) {
          if (lines2.length <= context2 * 2 && i < diff.length - 2) {
            for (const line of contextLines(lines2)) {
              curRange.push(line);
            }
          } else {
            const contextSize = Math.min(lines2.length, context2);
            for (const line of contextLines(lines2.slice(0, contextSize))) {
              curRange.push(line);
            }
            const hunk = {
              oldStart: oldRangeStart,
              oldLines: oldLine - oldRangeStart + contextSize,
              newStart: newRangeStart,
              newLines: newLine - newRangeStart + contextSize,
              lines: curRange
            };
            hunks.push(hunk);
            oldRangeStart = 0;
            newRangeStart = 0;
            curRange = [];
          }
        }
        oldLine += lines2.length;
        newLine += lines2.length;
      }
    }
    for (const hunk of hunks) {
      for (let i = 0; i < hunk.lines.length; i++) {
        if (hunk.lines[i].endsWith("\n")) {
          hunk.lines[i] = hunk.lines[i].slice(0, -1);
        } else {
          hunk.lines.splice(i + 1, 0, "\\ No newline at end of file");
          i++;
        }
      }
    }
    return {
      oldFileName,
      newFileName,
      oldHeader,
      newHeader,
      hunks
    };
  }
}
function formatPatch(patch, headerOptions) {
  if (!headerOptions) {
    headerOptions = INCLUDE_HEADERS;
  }
  if (Array.isArray(patch)) {
    if (patch.length > 1 && !headerOptions.includeFileHeaders) {
      throw new Error("Cannot omit file headers on a multi-file patch. (The result would be unparseable; how would a tool trying to apply the patch know which changes are to which file?)");
    }
    return patch.map(p2 => formatPatch(p2, headerOptions)).join("\n");
  }
  const ret = [];
  if (headerOptions.includeIndex && patch.oldFileName == patch.newFileName) {
    ret.push("Index: " + patch.oldFileName);
  }
  if (headerOptions.includeUnderline) {
    ret.push("===================================================================");
  }
  if (headerOptions.includeFileHeaders) {
    ret.push("--- " + patch.oldFileName + (typeof patch.oldHeader === "undefined" ? "" : "	" + patch.oldHeader));
    ret.push("+++ " + patch.newFileName + (typeof patch.newHeader === "undefined" ? "" : "	" + patch.newHeader));
  }
  for (let i = 0; i < patch.hunks.length; i++) {
    const hunk = patch.hunks[i];
    if (hunk.oldLines === 0) {
      hunk.oldStart -= 1;
    }
    if (hunk.newLines === 0) {
      hunk.newStart -= 1;
    }
    ret.push("@@ -" + hunk.oldStart + "," + hunk.oldLines + " +" + hunk.newStart + "," + hunk.newLines + " @@");
    for (const line of hunk.lines) {
      ret.push(line);
    }
  }
  return ret.join("\n") + "\n";
}
function createTwoFilesPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader, options2) {
  if (typeof options2 === "function") {
    options2 = {
      callback: options2
    };
  }
  if (!(options2 === null || options2 === void 0 ? void 0 : options2.callback)) {
    const patchObj = structuredPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader, options2);
    if (!patchObj) {
      return;
    }
    return formatPatch(patchObj, options2 === null || options2 === void 0 ? void 0 : options2.headerOptions);
  } else {
    const {
      callback
    } = options2;
    structuredPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader, Object.assign(Object.assign({}, options2), {
      callback: patchObj => {
        if (!patchObj) {
          callback(void 0);
        } else {
          callback(formatPatch(patchObj, options2.headerOptions));
        }
      }
    }));
  }
}
function splitLines2(text4) {
  const hasTrailingNl = text4.endsWith("\n");
  const result = text4.split("\n").map(line => line + "\n");
  if (hasTrailingNl) {
    result.pop();
  } else {
    result.push(result.pop().slice(0, -1));
  }
  return result;
}
var INCLUDE_HEADERS;
var init_create = __esm({
  "../../node_modules/.pnpm/diff@8.0.3/node_modules/diff/libesm/patch/create.js"() {
    init_line();
    INCLUDE_HEADERS = {
      includeIndex: true,
      includeUnderline: true,
      includeFileHeaders: true
    };
  }
});
var init_libesm = __esm({
  "../../node_modules/.pnpm/diff@8.0.3/node_modules/diff/libesm/index.js"() {
    init_create();
  }
});
function computeEditHunks(oldContent, newContent) {
  const patch = structuredPatch("", "", oldContent, newContent, "", "", {
    context: 0,
    timeout: DIFF_TIMEOUT_MS
  });
  if (patch === void 0) {
    return [{
      old_string: "",
      new_string: newContent
    }];
  }
  if (patch.hunks.length === 0) {
    return [];
  }
  return patch.hunks.map(hunk => {
    const oldLines = [];
    const newLines = [];
    for (const line of hunk.lines) {
      if (line.startsWith("-")) {
        oldLines.push(line.slice(1));
      } else if (line.startsWith("+")) {
        newLines.push(line.slice(1));
      }
    }
    return {
      old_string: oldLines.join("\n"),
      new_string: newLines.join("\n")
    };
  });
}
function createWriteHooksConfig(hookExecutor, preWriteStateMap) {
  return {
    toolName: HooksToolName.Write,
    getToolCallId: getToolCallIdFromArgs,
    createToolInput: args => ({
      file_path: args.path,
      content: args.fileText
    }),
    applyUpdatedInput: (args, updatedInput) => {
      if (typeof updatedInput.file_path === "string") {
        args.path = updatedInput.file_path;
      }
    },
    createRejectedResult: (args, reason) => new WriteResult({
      result: {
        case: "error",
        value: new WriteError({
          path: args.path,
          error: reason
        })
      }
    }),
    isSuccess: result => result.result.case === "success",
    getErrorMessage: result => {
      if (result.result.case === "error") {
        return result.result.value.error || "Write error";
      }
      return "Unknown error";
    },
    createSuccessOutput: args => ({
      file_path: args.path,
      success: true
    }),
    runPreExecutionHooks: async params => {
      const {
        args,
        toolUseId
      } = params;
      if (hookExecutor.hasHooksForStep?.(HookStep.afterFileEdit) === false) {
        return void 0;
      }
      let contentBeforeWrite;
      let fileTooLarge = false;
      try {
        const stats = await (0, import_promises5.stat)(args.path);
        if (stats.size > DIFF_SIZE_THRESHOLD_BYTES) {
          fileTooLarge = true;
        } else {
          contentBeforeWrite = await readText(args.path);
        }
      } catch (_error) {}
      preWriteStateMap.set(toolUseId, {
        contentBeforeWrite,
        fileTooLarge
      });
      return void 0;
    },
    runCleanup: toolUseId => {
      preWriteStateMap.delete(toolUseId);
    },
    runPostExecutionHooks: async params => {
      const {
        args,
        result,
        baseHookRequest,
        toolUseId
      } = params;
      const preWriteState = preWriteStateMap.get(toolUseId);
      if (result.result.case !== "success" || hookExecutor.hasHooksForStep?.(HookStep.afterFileEdit) === false) {
        return void 0;
      }
      const {
        contentBeforeWrite,
        fileTooLarge
      } = preWriteState ?? {
        fileTooLarge: false
      };
      let edits;
      if (fileTooLarge) {
        edits = [{
          old_string: "",
          new_string: args.fileText
        }];
      } else if (contentBeforeWrite === void 0) {
        edits = [{
          old_string: "",
          new_string: args.fileText
        }];
      } else if (contentBeforeWrite === args.fileText) {
        edits = [];
      } else {
        edits = computeEditHunks(contentBeforeWrite, args.fileText);
      }
      const afterHookRequest = {
        ...baseHookRequest,
        file_path: args.path,
        edits
      };
      const afterHookResponse = await hookExecutor.executeHookForStep(HookStep.afterFileEdit, afterHookRequest);
      if (args.returnFileContentAfterWrite && afterHookResponse !== void 0) {
        const resolvedPath = result.result.value.path;
        try {
          const fileContentAfterHook = await readText(resolvedPath);
          const updatedLines = countLines(fileContentAfterHook);
          const updatedSize = Buffer.byteLength(fileContentAfterHook, "utf8");
          return new WriteResult({
            result: {
              case: "success",
              value: new WriteSuccess({
                ...result.result.value,
                fileContentAfterWrite: fileContentAfterHook,
                linesCreated: updatedLines,
                fileSize: updatedSize
              })
            }
          });
        } catch (_error) {
          return void 0;
        }
      }
      return void 0;
    }
  };
}
var import_promises5, DIFF_SIZE_THRESHOLD_BYTES, DIFF_TIMEOUT_MS, WriteExecutorWithHooks;
var init_write2 = __esm({
  "../hooks-exec/dist/tool-hook-executors/write.js"() {
    "use strict";

    import_promises5 = require("node:fs/promises");
    init_dist6();
    init_write_exec_pb();
    init_dist3();
    init_libesm();
    init_generic_hooks();
    init_tool_names();
    DIFF_SIZE_THRESHOLD_BYTES = 256 * 1024;
    DIFF_TIMEOUT_MS = 50;
    WriteExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        const preWriteStateMap = new Map();
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, createWriteHooksConfig(hookExecutor, preWriteStateMap));
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
var init_tool_hook_executors = __esm({
  "../hooks-exec/dist/tool-hook-executors/index.js"() {
    "use strict";

    init_background_shell2();
    init_computer_use2();
    init_delete2();
    init_diagnostics3();
    init_fetch2();
    init_grep2();
    init_ls2();
    init_mcp4();
    init_mcp_resources();
    init_read2();
    init_record_screen2();
    init_shell2();
    init_shell_stream2();
    init_write2();
  }
});
var ListableHooksResourceAccessor;