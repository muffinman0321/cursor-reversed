var require_mime_db = __commonJS({
  "../../node_modules/.pnpm/mime-db@1.54.0/node_modules/mime-db/index.js"(exports2, module2) {
    module2.exports = require_db();
  }
});
var require_mimeScore = __commonJS({
  "../../node_modules/.pnpm/mime-types@3.0.1/node_modules/mime-types/mimeScore.js"(exports2, module2) {
    var FACET_SCORES = {
      "prs.": 100,
      "x-": 200,
      "x.": 300,
      "vnd.": 400,
      default: 900
    };
    var SOURCE_SCORES = {
      nginx: 10,
      apache: 20,
      iana: 40,
      default: 30
    };
    var TYPE_SCORES = {
      application: 1,
      font: 2,
      default: 0
    };
    module2.exports = function mimeScore(mimeType, source = "default") {
      if (mimeType === "application/octet-stream") {
        return 0;
      }
      const [type2, subtype] = mimeType.split("/");
      const facet = subtype.replace(/(\.|x-).*/, "$1");
      const facetScore = FACET_SCORES[facet] || FACET_SCORES.default;
      const sourceScore = SOURCE_SCORES[source] || SOURCE_SCORES.default;
      const typeScore = TYPE_SCORES[type2] || TYPE_SCORES.default;
      const lengthScore = 1 - mimeType.length / 100;
      return facetScore + sourceScore + typeScore + lengthScore;
    };
  }
});
var require_mime_types = __commonJS({
  "../../node_modules/.pnpm/mime-types@3.0.1/node_modules/mime-types/index.js"(exports2) {
    "use strict";

    var db = require_mime_db();
    var extname6 = require("path").extname;
    var mimeScore = require_mimeScore();
    var EXTRACT_TYPE_REGEXP = /^\s*([^;\s]*)(?:;|\s|$)/;
    var TEXT_TYPE_REGEXP = /^text\//i;
    exports2.charset = charset2;
    exports2.charsets = {
      lookup: charset2
    };
    exports2.contentType = contentType;
    exports2.extension = extension4;
    exports2.extensions = Object.create(null);
    exports2.lookup = lookup4;
    exports2.types = Object.create(null);
    exports2._extensionConflicts = [];
    populateMaps(exports2.extensions, exports2.types);
    function charset2(type2) {
      if (!type2 || typeof type2 !== "string") {
        return false;
      }
      var match2 = EXTRACT_TYPE_REGEXP.exec(type2);
      var mime2 = match2 && db[match2[1].toLowerCase()];
      if (mime2 && mime2.charset) {
        return mime2.charset;
      }
      if (match2 && TEXT_TYPE_REGEXP.test(match2[1])) {
        return "UTF-8";
      }
      return false;
    }
    function contentType(str3) {
      if (!str3 || typeof str3 !== "string") {
        return false;
      }
      var mime2 = str3.indexOf("/") === -1 ? exports2.lookup(str3) : str3;
      if (!mime2) {
        return false;
      }
      if (mime2.indexOf("charset") === -1) {
        var charset3 = exports2.charset(mime2);
        if (charset3) mime2 += "; charset=" + charset3.toLowerCase();
      }
      return mime2;
    }
    function extension4(type2) {
      if (!type2 || typeof type2 !== "string") {
        return false;
      }
      var match2 = EXTRACT_TYPE_REGEXP.exec(type2);
      var exts = match2 && exports2.extensions[match2[1].toLowerCase()];
      if (!exts || !exts.length) {
        return false;
      }
      return exts[0];
    }
    function lookup4(path57) {
      if (!path57 || typeof path57 !== "string") {
        return false;
      }
      var extension5 = extname6("x." + path57).toLowerCase().slice(1);
      if (!extension5) {
        return false;
      }
      return exports2.types[extension5] || false;
    }
    function populateMaps(extensions, types3) {
      Object.keys(db).forEach(function forEachMimeType(type2) {
        var mime2 = db[type2];
        var exts = mime2.extensions;
        if (!exts || !exts.length) {
          return;
        }
        extensions[type2] = exts;
        for (var i = 0; i < exts.length; i++) {
          var extension5 = exts[i];
          types3[extension5] = _preferredType(extension5, types3[extension5], type2);
          const legacyType = _preferredTypeLegacy(extension5, types3[extension5], type2);
          if (legacyType !== types3[extension5]) {
            exports2._extensionConflicts.push([extension5, legacyType, types3[extension5]]);
          }
        }
      });
    }
    function _preferredType(ext2, type0, type1) {
      var score0 = type0 ? mimeScore(type0, db[type0].source) : 0;
      var score1 = type1 ? mimeScore(type1, db[type1].source) : 0;
      return score0 > score1 ? type0 : type1;
    }
    function _preferredTypeLegacy(ext2, type0, type1) {
      var SOURCE_RANK = ["nginx", "apache", void 0, "iana"];
      var score0 = type0 ? SOURCE_RANK.indexOf(db[type0].source) : 0;
      var score1 = type1 ? SOURCE_RANK.indexOf(db[type1].source) : 0;
      if (exports2.types[extension4] !== "application/octet-stream" && (score0 > score1 || score0 === score1 && exports2.types[extension4]?.slice(0, 12) === "application/")) {
        return type0;
      }
      return score0 > score1 ? type0 : type1;
    }
  }
});
function detectImageMimeType(bytes, filePath) {
  const result = (0, import_image_type.default)(bytes);
  if (result?.mime) {
    return result.mime;
  }
  return filePath ? imageMimeTypeFromPath(filePath) : void 0;
}
function imageMimeTypeFromPath(filePath) {
  const mimeType = (0, import_mime_types.lookup)(filePath);
  if (mimeType && typeof mimeType === "string" && mimeType.startsWith("image/")) {
    return mimeType;
  }
  const ext2 = filePath.toLowerCase().match(/\.([^.]+)$/)?.[1];
  if (ext2) {
    const fallbackMap = {
      avif: "image/avif",
      heic: "image/heic",
      heif: "image/heif"
    };
    if (fallbackMap[ext2]) return fallbackMap[ext2];
  }
  return void 0;
}
var import_image_type, import_mime_types;
var init_image_utils = __esm({
  "../agent/dist/tools/core/read/image-utils.js"() {
    "use strict";

    import_image_type = __toESM(require_image_type(), 1);
    import_mime_types = __toESM(require_mime_types(), 1);
  }
});
function isNetworkCommand(command) {
  const normalizedCommand = command.trim().toLowerCase();
  return NETWORK_COMMANDS.some(networkCmd => normalizedCommand.startsWith(networkCmd.toLowerCase()));
}
function analyzeFailure(exitCode, stderr, command) {
  const s3 = stderr || "";
  if (command && isNetworkCommand(command)) {
    return "network";
  }
  const looksNetwork = /connection refused|network is unreachable|no route to host|timeout|could not resolve host|name or service not known|temporary failure in name resolution|connection timed out|connection reset by peer|host unreachable/i.test(s3);
  if (looksNetwork) return "network";
  const looksSandbox = (exitCode ?? -1) !== 0 && /operation not permitted|EPERM|EACCES/i.test(s3);
  return looksSandbox ? "sandbox" : "unknown";
}
var NETWORK_COMMANDS;
var init_retry_helpers = __esm({
  "../agent/dist/tools/core/shell/retry-helpers.js"() {
    "use strict";

    NETWORK_COMMANDS = ["curl", "wget", "ping", "nslookup", "dig", "host", "traceroute", "telnet", "nc", "netcat", "ifconfig", "ip", "iwconfig", "iwlist", "arp", "route", "iptables", "ufw", "firewall-cmd", "ss", "netstat", "lsof", "tcpdump", "wireshark", "tshark", "nmap", "masscan", "zmap", "ssh", "scp", "rsync", "git", "pip", "apt", "yum", "brew", "docker", "kubectl", "aws", "gcloud", "az", "terraform", "ansible", "mvn", "gradle", "composer", "cargo", "go", "nuget", "gem", "bundle", "npm install", "yarn install", "pnpm install", "pip install", "apt install", "yum install", "brew install", "docker pull", "docker push", "git clone", "git pull", "git push", "git fetch", "ssh", "scp", "rsync"];
  }
});
function formatCompletionMessage(isAborted4, executionTimeMs) {
  if (isAborted4) {
    return executionTimeMs !== void 0 ? `Command aborted after ${executionTimeMs} ms.` : "Command aborted.";
  }
  return executionTimeMs !== void 0 ? `Command completed in ${executionTimeMs} ms.` : "Command completed.";
}
function formatMemoryLimit(memoryLimitBytes) {
  const bytes = Number(memoryLimitBytes);
  if (!(bytes > 0)) {
    return "";
  }
  const size = bytes < 1024 ** 3 ? `${Math.round(bytes / 1024 ** 2)} MB` : `${Number((bytes / 1024 ** 3).toFixed(1))} GB`;
  return ` (${size} limit)`;
}
function formatShellOomKill(oomKill) {
  const limit = formatMemoryLimit(oomKill.memoryLimitBytes);
  switch (oomKill.kind) {
    case ShellOomKill_Kind.COMMAND_KILLED:
      return `This command was killed because the machine ran out of memory${limit}. Use less memory: ${MEMORY_ADVICE}.`;
    case ShellOomKill_Kind.COMMAND_FAILED:
      return `A process on this machine was killed for running out of memory${limit} while this command ran, which may be why it failed. It may have been one of this command's subprocesses or a process started by another command, such as a background shell. If it was yours, use less memory: ${MEMORY_ADVICE}.`;
    case ShellOomKill_Kind.UNCONFIRMED:
      return `This command was killed by signal 9 (SIGKILL), possibly because the machine ran out of memory${limit}. If nothing else killed it, use less memory: ${MEMORY_ADVICE}.`;
    default:
      return void 0;
  }
}
function formatShellStateMessage(signal, workingDirectory) {
  if (signal === "SIGTERM") {
    return `The previous shell command aborted, so on the next invocation of this tool, a new shell will be started at the project root.`;
  }
  let msg = `Shell state (cwd, env vars) persists for subsequent calls.`;
  if (workingDirectory?.trim()) {
    msg += ` Current directory: ${workingDirectory}`;
  }
  return msg;
}
function formatOutputLocationSummary(outputLocation) {
  const totalSize = Number(outputLocation.sizeBytes);
  const lineCount = Number(outputLocation.lineCount);
  const sizeStr = totalSize >= 1024 ? `${(totalSize / 1024).toFixed(1)} KB` : `${totalSize} bytes`;
  return `${outputLocation.filePath} (${sizeStr}, ${lineCount} lines)`;
}
function formatShellResultMinimal(result) {
  if (result.outputLocation) {
    let formatted2 = `Exit code: ${result.exitCode}
`;
    if (result.executionTimeMs !== void 0) {
      formatted2 += `Runtime: ${result.executionTimeMs} ms
`;
    }
    formatted2 += `Output written to: ${formatOutputLocationSummary(result.outputLocation)}`;
    return formatted2;
  }
  const combinedResult = truncateOutput(result.combinedOutput, SHELL_CHAR_HARD_LIMIT, true);
  let formatted = `Exit code: ${result.exitCode}
`;
  if (result.executionTimeMs !== void 0) {
    formatted += `Runtime: ${result.executionTimeMs} ms
`;
  }
  formatted += `Output:
${combinedResult.output}`;
  return formatted;
}
function formatShellResult(result) {
  if (result.useMinimalHarness) {
    return formatShellResultMinimal(result);
  }
  if (result.outputLocation) {
    const isAborted5 = result.signal === "SIGTERM";
    let resultString = `Exit code: ${result.exitCode}

`;
    resultString += `Command output has been written to: ${formatOutputLocationSummary(result.outputLocation)}

`;
    resultString += `${formatCompletionMessage(isAborted5, result.executionTimeMs)}

`;
    resultString += formatShellStateMessage(result.signal, result.workingDirectory);
    resultString += formatSandboxingReminder(result.exitCode, result.combinedOutput, result.sandboxPolicy, result.command);
    return resultString;
  }
  const combinedResult = truncateOutput(result.combinedOutput, SHELL_CHAR_HARD_LIMIT, true);
  const isTruncated = combinedResult.truncated;
  const isAborted4 = result.signal === "SIGTERM";
  let formatted = `Exit code: ${result.exitCode}

`;
  formatted += `Command output${isTruncated ? ` (truncated to ${SHELL_CHAR_HARD_LIMIT} characters)` : ""}:

`;
  formatted += `\`\`\`
${combinedResult.output}
\`\`\`

`;
  formatted += `${formatCompletionMessage(isAborted4, result.executionTimeMs)}

`;
  formatted += formatShellStateMessage(result.signal, result.workingDirectory);
  formatted += formatSandboxingReminder(result.exitCode, result.combinedOutput, result.sandboxPolicy, result.command);
  return formatted;
}
function formatSandboxingReminder(exitCode, output, sandboxPolicy, command) {
  if (!sandboxPolicy) {
    return "";
  }
  if (sandboxPolicy.type === SandboxPolicy_Type.INSECURE_NONE) {
    if (sandboxPolicy.allowlistEscalated) {
      return "\n\nThis command ran outside the sandbox (no restrictions) because it matched the user's command allowlist.";
    }
    return "";
  }
  const isReadonly = sandboxPolicy.type === SandboxPolicy_Type.WORKSPACE_READONLY;
  const hasWorkspaceReadBoundary = sandboxPolicy.readBoundary === SandboxPolicy_ReadBoundaryMode.WORKSPACE;
  const hasNetworkAllowlist2 = sandboxPolicy.networkAccess === true && sandboxPolicy.networkPolicy?.allow !== void 0 && sandboxPolicy.networkPolicy.allow.length > 0;
  let resultString = "";
  resultString += `

SANDBOXING: This command ran in a sandbox with the following restrictions:`;
  if (isReadonly) {
    resultString += hasWorkspaceReadBoundary ? `
- Filesystem: Read-only access limited to the workspace directory and explicitly allowed paths` : `
- Filesystem: Read-only access to the filesystem (no file modifications allowed)`;
  } else if (sandboxPolicy.type === SandboxPolicy_Type.WORKSPACE_READWRITE) {
    resultString += hasWorkspaceReadBoundary ? `
- Filesystem: Read access limited to the workspace directory and explicitly allowed paths; write access limited to permitted writable paths
- Temp files: /tmp is not accessible; $TMPDIR is a persistent per-project temp dir` : `
- Filesystem: Write access limited to the workspace directory, read access to the rest of the filesystem`;
  }
  if (sandboxPolicy.networkAccess !== void 0) {
    if (sandboxPolicy.networkAccess) {
      if (hasNetworkAllowlist2) {
        resultString += `
- Network access: Limited (allowlist only)`;
      } else {
        resultString += `
- Network access: Allowed (unrestricted)`;
      }
    } else {
      resultString += `
- Network access: Blocked`;
    }
  }
  const hasNetworkRestriction = sandboxPolicy.networkAccess !== true || hasNetworkAllowlist2;
  const commandFailed = exitCode !== 0;
  let failureKind;
  if (commandFailed) {
    failureKind = analyzeFailure(exitCode, output, command);
  }
  if (commandFailed && failureKind === "sandbox" && !isReadonly) {
    resultString += `

The command likely failed due to sandbox restrictions (permission denied or access error). You should re-run with required_permissions: ["all"] to run outside the sandbox entirely. Don't needlessly ask for permission.`;
  } else if (commandFailed && failureKind === "network") {
    resultString += `

The command likely failed due to network restrictions. You should re-run with required_permissions: ["full_network"] to enable network access. Don't needlessly ask for permission.`;
  } else if (!isReadonly) {
    const missingPerms = [];
    if (hasNetworkRestriction) missingPerms.push('"full_network"');
    if (missingPerms.length > 0) {
      const example = `[${missingPerms[0]}]`;
      resultString += `
If you think the command failed due to sandbox restrictions, re-run with the required_permissions that you need (such as ${example}) or use required_permissions: ["all"] to run outside the sandbox entirely. Don't needlessly ask for permission.`;
    } else {
      resultString += `
If you think the command failed due to sandbox restrictions, re-run with required_permissions: ["all"] to run outside the sandbox entirely. Don't needlessly ask for permission.`;
    }
  }
  return resultString;
}
function formatTimeoutResult(partialOutput, command, outputLocation, elapsedMs2) {
  const truncatedOutput = truncateOutput(partialOutput, SHELL_CHAR_HARD_LIMIT, true);
  const isTruncated = truncatedOutput.truncated;
  let formatted = elapsedMs2 !== void 0 && elapsedMs2 > 0 ? `Command timed out after ${elapsedMs2} ms.

` : `Command timed out.

`;
  if (outputLocation) {
    formatted += `Command output has been written to: ${formatOutputLocationSummary(outputLocation)}

`;
  } else if (partialOutput.length > 0) {
    formatted += `Partial output before timeout${isTruncated ? ` (truncated to ${SHELL_CHAR_HARD_LIMIT} characters)` : ""}:

`;
    formatted += `\`\`\`
${truncatedOutput.output}
\`\`\`

`;
  }
  formatted += `The command "${command}" did not complete within the timeout period. The shell has been terminated.

`;
  formatted += `On the next invocation of this tool, a new shell will be started at the project root.`;
  return formatted;
}
function formatShellPartialOutputSection(partialOutput, options2) {
  if (partialOutput.length === 0) {
    return options2.emptyMessage ?? "";
  }
  const truncatedOutput = truncateOutput(partialOutput, SHELL_CHAR_HARD_LIMIT, true);
  const isTruncated = truncatedOutput.truncated;
  return `${options2.heading}${isTruncated ? options2.truncatedSuffix ?? " (truncated)" : ""}:

\`\`\`
${truncatedOutput.output}
\`\`\``;
}
function formatShellMissingExitDisplay(interleavedOutput) {
  const partialSection = formatShellPartialOutputSection(interleavedOutput, {
    heading: "Output collected before the stream closed",
    truncatedSuffix: ` (truncated to ${SHELL_CHAR_HARD_LIMIT} characters)`
  });
  if (partialSection.length === 0) {
    return SHELL_MISSING_EXIT_ERROR_MESSAGE;
  }
  return `${SHELL_MISSING_EXIT_ERROR_MESSAGE}

${partialSection}`;
}
function formatShellSpawnEnoentError(args) {
  const likelyCause = args.workingDirectory !== void 0 && args.workingDirectory.length > 0 ? `the working directory ${args.workingDirectory} does not exist` : "the shell's working directory no longer exists, for example because an earlier command deleted it";
  return `${args.spawnError}. The command did not run. This usually means ${likelyCause}. Re-run the command with working_directory set to an existing directory.`;
}
function formatUserManuallyBackgroundedToolMessage(toolNoun, elapsedMs2, options2) {
  const elapsedText = elapsedMs2 !== void 0 ? ` after ${elapsedMs2}ms` : "";
  const awaitGuidance = options2?.discourageAwait === true ? " Do NOT await it; either continue with other work or end your turn." : "";
  return `The user manually backgrounded the ${toolNoun}${elapsedText}.${awaitGuidance}`;
}
function formatAutoBackgroundedForInterruptionToolMessage(toolNoun, elapsedMs2) {
  const elapsedText = elapsedMs2 !== void 0 ? ` after ${elapsedMs2}ms` : "";
  return `The ${toolNoun} was automatically backgrounded${elapsedText} because the user interrupted the chat. Consider killing the shell command if it should no longer run after the user's interruption.`;
}
function formatBackgroundedResult(partialOutput, shellId, outputPath, pid, msToWait, backgroundReason, options2) {
  if (msToWait !== void 0) {
    const intro = backgroundReason === ShellBackgroundReason.USER_REQUEST ? `${options2?.autoBackgroundedForInterruption === true ? formatAutoBackgroundedForInterruptionToolMessage("command", msToWait) : formatUserManuallyBackgroundedToolMessage("command", msToWait, options2)}
` : `The command did not complete in ${msToWait}ms and was sent to the background.
`;
    let formatted2 = intro;
    formatted2 += `Shell ID: ${shellId}
`;
    if (pid !== void 0 && pid !== 0) {
      formatted2 += `PID: ${pid}
`;
    }
    formatted2 += `The output is being written to ${outputPath}. Don't mention Shell ID to the user.

`;
    formatted2 += formatShellPartialOutputSection(partialOutput, {
      heading: "Output collected before backgrounding",
      truncatedSuffix: " (truncated)",
      emptyMessage: "No output was collected before backgrounding."
    });
    return formatted2;
  }
  let formatted = `Command exceeded block_until_ms and was moved to background.

`;
  const partialOutputSection = formatShellPartialOutputSection(partialOutput, {
    heading: "Output before backgrounding",
    truncatedSuffix: ` (truncated to ${SHELL_CHAR_HARD_LIMIT} characters)`,
    emptyMessage: "No output before backgrounding."
  });
  if (partialOutputSection.length > 0) {
    formatted += `${partialOutputSection}

`;
  }
  formatted += `Shell ID: ${shellId}
`;
  if (pid !== void 0 && pid !== 0) {
    formatted += `PID: ${pid}
`;
  }
  formatted += `Output will continue to be written to ${outputPath}. Don't mention Shell ID to the user.`;
  return formatted;
}
function formatExecutionTimeoutResult(timeout2) {
  const message = buildToolCallExecutionTimedOutMessage({
    toolName: "shell",
    executionTimeoutMs: timeout2.timeoutMs
  });
  return timeout2.command.length > 0 ? `${message}

Command: ${timeout2.command}` : message;
}
function renderShellResultToString(shellResult, options2 = {}) {
  const {
    result,
    sandboxPolicy,
    isBackground,
    terminalsFolder
  } = shellResult;
  if (isBackground) {
    switch (result.case) {
      case "success":
        {
          const {
            shellId,
            pid
          } = result.value;
          const outputPath = terminalsFolder ? `${terminalsFolder}/${shellId}.txt` : `<terminals_folder>/${shellId}.txt`;
          let message = `Background command started successfully.
Shell ID: ${shellId}
`;
          if (pid !== void 0 && pid !== 0) {
            message += `PID: ${pid}
`;
          }
          message += `Command: ${result.value.command}
Output will be written to ${outputPath}. Don't mention Shell ID to the user.`;
          return message;
        }
      case "failure":
        return result.value.stderr || result.value.stdout;
      case "rejected":
        return "Background command rejected by user";
      case "permissionDenied":
        return result.value.isReadonly ? ASK_MODE_MODEL_ERROR : `Permission denied: ${result.value.error}`;
      case "timeout":
        return formatExecutionTimeoutResult(result.value);
      case "spawnError":
        if (result.value.error.startsWith(SHELL_MISSING_EXIT_ERROR_MESSAGE)) {
          return result.value.error;
        }
        return result.value.command.length > 0 ? `Error: Command failed to spawn: ${result.value.error}

Command: ${result.value.command}` : `Error: Command failed to spawn: ${result.value.error}`;
      case void 0:
        return "Unknown error";
      default:
        {
          const _exhaustiveCheck = result;
          throw new Error(`Unhandled result case: ${_exhaustiveCheck}`);
        }
    }
  }
  switch (result.case) {
    case "success":
    case "failure":
      {
        const shellId = result.case === "success" ? result.value.shellId : void 0;
        const pid = result.case === "success" ? result.value.pid : void 0;
        const msToWait = result.case === "success" ? result.value.msToWait : void 0;
        const backgroundReason = result.case === "success" ? result.value.backgroundReason : void 0;
        const {
          interleavedOutput
        } = result.value;
        if (shellId !== void 0 && shellId !== 0) {
          const outputPath = terminalsFolder ? `${terminalsFolder}/${shellId}.txt` : `<terminals_folder>/${shellId}.txt`;
          return formatBackgroundedResult(interleavedOutput ?? "", shellId, outputPath, pid, msToWait, backgroundReason, {
            discourageAwait: options2.discourageAwait,
            autoBackgroundedForInterruption: options2.autoBackgroundedForInterruption
          });
        }
        const abortReason2 = result.case === "failure" ? result.value.abortReason : void 0;
        const aborted2 = result.case === "failure" && result.value.aborted;
        const wasTimeout = abortReason2 === ShellAbortReason.TIMEOUT;
        const wasAborted = abortReason2 === ShellAbortReason.USER_ABORT || aborted2 && abortReason2 === void 0;
        if (wasTimeout) {
          return formatTimeoutResult(interleavedOutput ?? "", result.value.command, result.value.outputLocation, result.value.executionTime);
        }
        const formatted = options2.promptVersion === "dsv3-1018" ? formatShellResultDsv3({
          combinedOutput: interleavedOutput ?? "",
          exitCode: result.value.exitCode,
          outputLocation: result.value.outputLocation,
          command: result.value.command,
          workingDirectory: result.value.workingDirectory,
          signal: result.value.signal,
          sandboxPolicy
        }, result.value.command, {
          includeSandboxReminder: options2.sandboxPromptEnabled
        }) : formatShellResult({
          combinedOutput: interleavedOutput ?? "",
          exitCode: result.value.exitCode,
          outputLocation: result.value.outputLocation,
          sandboxPolicy,
          command: result.value.command,
          signal: result.value.signal,
          workingDirectory: result.value.workingDirectory,
          executionTimeMs: result.value.localExecutionTimeMs != null ? result.value.localExecutionTimeMs : result.value.executionTime,
          useMinimalHarness: options2.useMinimalHarness
        });
        const text4 = wasAborted ? `Command was aborted by the user.
${formatted}` : formatted;
        const oomKill = result.case === "failure" ? result.value.oomKill : void 0;
        const oomKillNote = oomKill === void 0 ? void 0 : formatShellOomKill(oomKill);
        return oomKillNote === void 0 ? text4 : `${text4}

${oomKillNote}`;
      }
    case "timeout":
      return formatExecutionTimeoutResult(result.value);
    case "spawnError":
      if (result.value.error.startsWith(SHELL_MISSING_EXIT_ERROR_MESSAGE)) {
        return result.value.error;
      }
      return result.value.command.length > 0 ? `Error: Command failed to spawn: ${result.value.error}

Command: ${result.value.command}` : `Error: Command failed to spawn: ${result.value.error}`;
    case "rejected":
      return `Rejected: ${result.value.reason}`;
    case "permissionDenied":
      return result.value.isReadonly ? ASK_MODE_MODEL_ERROR : `Permission denied: ${result.value.error}`;
    case void 0:
      return "Unknown error";
    default:
      {
        const _exhaustiveCheck = result;
        throw new Error(`Unhandled result case: ${_exhaustiveCheck}`);
      }
  }
}
function formatShellResultDsv3(result, originalCommand, options2) {
  const executedCommand = result.command ?? originalCommand;
  const currentWorkingDirectory = result.workingDirectory;
  const outputWithCommand = `${executedCommand}
${result.combinedOutput.replace(/\n+$/, "")}`;
  const isTruncated = outputWithCommand.length > SHELL_CHAR_HARD_LIMIT;
  const displayedOutput = isTruncated ? outputWithCommand.slice(0, SHELL_CHAR_HARD_LIMIT) : outputWithCommand;
  let formatted = `Exit code: ${result.exitCode}

`;
  if (result.outputLocation) {
    formatted += `Command output has been written to: ${formatOutputLocationSummary(result.outputLocation)}

`;
  } else {
    formatted += `Command output${isTruncated ? ` (truncated to ${SHELL_CHAR_HARD_LIMIT} characters)` : ""}:

`;
    formatted += `\`\`\`
${displayedOutput}
\`\`\`

`;
  }
  formatted += `Command ${result.signal === "SIGTERM" ? "aborted" : "completed"}.

`;
  if (result.signal === "SIGTERM") {
    formatted += `The previous shell command aborted, so on the next invocation of this tool, a new shell will be started at the project root.`;
  } else {
    formatted += `The previous shell command ended, so on the next invocation of this tool, you will be reusing the shell.`;
    formatted += currentWorkingDirectory?.trim() ? `

On the next terminal tool call, the directory of the shell will already be ${currentWorkingDirectory}.` : "";
  }
  if (options2?.includeSandboxReminder) {
    formatted += formatSandboxingReminder(result.exitCode, result.combinedOutput, result.sandboxPolicy, result.command);
  }
  return formatted;
}
var SHELL_CHAR_HARD_LIMIT, SHELL_MISSING_EXIT_ERROR_MESSAGE, MEMORY_ADVICE;
var init_formatters2 = __esm({
  "../agent/dist/tools/core/shell/formatters.js"() {
    "use strict";

    init_sandbox_pb();
    init_shell_exec_pb();
    init_common4();
    init_tool_execution_timeout();
    init_retry_helpers();
    SHELL_CHAR_HARD_LIMIT = 2e4;
    SHELL_MISSING_EXIT_ERROR_MESSAGE = "The shell command returned no exit status, so its result is unknown \u2014 do not assume it ran or succeeded. If this repeats, the execution environment may need to be restarted.";
    MEMORY_ADVICE = "run fewer jobs in parallel, process data in smaller batches, or stop background processes you no longer need";
  }
});
var __protoPackage132, RestartReason;
var init_pod_daemon_pb = __esm({
  "../proto/dist/generated/anyrun/v1/pod_daemon_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage132 = "anyrun.v1.";
    RestartReason = enumType2(proto3, __protoPackage132, "RestartReason", [[0, "UNSPECIFIED"], [1, "PROCESS_EXITED"], [2, "HEALTH_CHECK_FAILED"]], 1);
  }
});
var __protoPackage133, __protoMessage3127, PrivateWorkerWaitReason, ClonePurpose, PodIdentity, PodEvent, LifecycleProcessRestarted, LifecycleProcessExited, SpanStarted, SpanEnded, WaitingForWorkerStatus, HydrationProgress, PodErrorEvent, FeatureOutput, FeatureExitCode, BuildStepStarted, BuildStatusLine, InternalBuildMessage, ImagePullStarted, ImagePullLayerUpdate, ProgressDetail, ImagePullStatusUpdate, ImagePullCompleted, InstallCommand, CloneStarted, CloneCompleted;